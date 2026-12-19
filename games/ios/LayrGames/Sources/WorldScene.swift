import GameCore
import SwiftUI
import UIKit
import WebKit

/// The game's own world: the real ground around the field, rebuilt in the style of the game
/// from open map data (houses, roads, water, woods) and drawn in 3D. The drawing itself is
/// the page and script in the app's World folder (made from games/world); this class hosts
/// them, tells them where the game is, and passes on the state of the game as it changes.
///
/// It can fail: no signal to fetch the map data, or a phone that cannot draw it. Then
/// `stage` becomes `.failed` and the play screen stays on the ordinary map.
final class WorldScene: NSObject, WKNavigationDelegate {
    enum Stage { case building, ready, failed }
    private(set) var stage = Stage.building
    /// Who the map data comes from. Shown on the screen whenever the world is.
    private(set) var credit = ""
    let web: WKWebView
    var onChange: () -> Void = {}

    private let start: [String: Any]
    private var loaded = false
    private var sent = Set<String>()         // pictures already handed over
    private var restarts = 0
    private var attempt = 0

    /// Which of the games' themes have a world of their own.
    static func has(theme: String) -> Bool { theme == "realm" || theme == "waste" }

    init(setup: Setup, teamColors: [Color]) {
        var cfg: [String: Any] = [
            "theme": setup.theme,
            "origin": ["lat": setup.origin.lat, "lng": setup.origin.lng],
            "tier": WorldScene.tier,
        ]
        if let f = setup.field {
            cfg["field"] = [
                "radius": f.radius,
                "boundary": f.boundary.map { [$0.x, $0.y] },
                "lands": f.teams >= 2 ? (0..<f.teams).map { f.land($0).map { [$0.x, $0.y] } } : [],
                "colors": teamColors.map(\.hex),
                "edge": Pal.goldBright.hex,
            ] as [String: Any]
        }
        start = cfg

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(WorldFiles(), forURLScheme: WorldFiles.scheme)
        let ear = Ear()
        config.userContentController.add(ear, name: "layr")
        web = WKWebView(frame: CGRect(x: 0, y: 0, width: 390, height: 844), configuration: config)
        super.init()
        ear.owner = self
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = .black
        web.scrollView.backgroundColor = .black
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.isUserInteractionEnabled = false
        #if DEBUG
        web.isInspectable = true
        #endif
        load()
    }

    /// How much detail to ask for, from how much memory the phone has. The page itself
    /// steps down further if it finds it cannot keep up.
    private static var tier: String {
        #if targetEnvironment(simulator)
        return "low"
        #else
        let gb = Double(ProcessInfo.processInfo.physicalMemory) / 1_073_741_824
        return gb > 7 ? "high" : gb > 3.5 ? "mid" : "low"
        #endif
    }

    private func load() {
        loaded = false
        sent.removeAll()
        attempt += 1
        let mine = attempt
        web.load(URLRequest(url: URL(string: "\(WorldFiles.scheme)://app/world.html")!))
        // No world after this long: stop waiting and play on the ordinary map.
        DispatchQueue.main.asyncAfter(deadline: .now() + 40) { [weak self] in
            guard let self, self.attempt == mine, self.stage == .building else { return }
            self.set(.failed)
        }
    }
    private func set(_ s: Stage) {
        guard stage != s else { return }
        stage = s
        onChange()
    }
    /// The drawing was lost (the phone took the graphics away while locked, or closed the page
    /// to save memory). Build it again, a few times at most.
    private func restart() {
        guard restarts < 3 else { set(.failed); return }
        restarts += 1
        set(.building)
        load()
    }

    private func run(_ call: String, _ value: Any) {
        guard let d = try? JSONSerialization.data(withJSONObject: value) else { return }
        web.evaluateJavaScript("LayrWorld.\(call)(\(String(decoding: d, as: UTF8.self)))", completionHandler: nil)
    }

    /// The game, this instant. Called every tick; the page ignores it when nothing changed.
    func update(_ state: [String: Any], pins: [Pin]) {
        guard loaded, stage != .failed else { return }
        for p in pins where p.kind == .slot || p.kind == .mate {
            let key = p.artKey
            guard !sent.contains(key) else { continue }
            sent.insert(key)
            if let art = WorldScene.picture(of: p) {
                web.evaluateJavaScript("LayrWorld.art('\(key)', 'data:image/png;base64,\(art.png.base64EncodedString())', \(art.size.width), \(art.size.height))", completionHandler: nil)
            }
        }
        run("update", state)
    }

    /// A pin exactly as the ordinary map draws it, as a picture the world can stand on the ground.
    private static func picture(of pin: Pin) -> (png: Data, size: CGSize)? {
        MainActor.assumeIsolated { () -> (png: Data, size: CGSize)? in
            var still = pin
            still.faded = false
            let r = ImageRenderer(content: PinView(pin: still, turn: 0).padding(10))
            r.scale = 3
            guard let image = r.uiImage, let png = image.pngData() else { return nil }
            return (png, image.size)
        }
    }

    // MARK: what the page says

    fileprivate func heard(_ body: Any) {
        guard let m = body as? [String: Any], let t = m["t"] as? String else { return }
        switch t {
        case "loaded":
            loaded = true
            run("start", start)
        case "ready":
            credit = m["credit"] as? String ?? ""
            print("world ready:", m)
            set(.ready)
        case "failed":
            print("world failed:", m["why"] ?? "")
            if stage == .ready { restart() } else { set(.failed) }
        default: break
        }
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { restart() }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { set(.failed) }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { set(.failed) }
}

/// Passes the page's messages on without the web view holding the scene alive.
private final class Ear: NSObject, WKScriptMessageHandler {
    weak var owner: WorldScene?
    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) { owner?.heard(message.body) }
}

/// Hands the page and its script to the web view straight out of the app.
final class WorldFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "layr-world"
    private static let types = ["html": "text/html", "js": "text/javascript", "jpg": "image/jpeg"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        // Only files that sit directly in the World folder, by name.
        guard let url = task.request.url, let type = WorldFiles.types[url.pathExtension],
              let file = Bundle.main.url(forResource: "World", withExtension: nil)?.appendingPathComponent(url.lastPathComponent),
              let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        task.didReceive(URLResponse(url: url, mimeType: type, expectedContentLength: data.count, textEncodingName: "utf-8"))
        task.didReceive(data)
        task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

/// The world on the screen.
struct WorldWeb: UIViewRepresentable {
    let scene: WorldScene
    func makeUIView(context: Context) -> WKWebView { scene.web }
    func updateUIView(_ view: WKWebView, context: Context) {}
}

extension Pin {
    /// Two pins with the same key look the same, so one picture serves both.
    var artKey: String {
        let l = look.map { "\($0.skin).\($0.hair).\($0.hairC).\($0.fit)" } ?? ""
        return "\(kind)|\(symbol)|\(tint.hex)|\(Int(size))|\(l)|\(cls)|\(carrying)"
    }
}

extension Color {
    /// The colour as 0xRRGGBB.
    var hex: Int {
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
        UIColor(self).getRed(&r, green: &g, blue: &b, alpha: &a)
        func c(_ v: CGFloat) -> Int { Int((max(0, min(1, v)) * 255).rounded()) }
        return c(r) << 16 | c(g) << 8 | c(b)
    }
}
