import Foundation
import GameCore
import SwiftUI

/// The line to the game server: one WebSocket, reopened by itself whenever it drops.
final class RoomSocket: NSObject, RoomWire, URLSessionWebSocketDelegate {
    var onOpen: (() -> Void)?
    var onText: ((String) -> Void)?
    /// The line dropped. `gone` is true when the server says there is no such game any more.
    var onDown: ((_ gone: Bool) -> Void)?

    private let url: URL
    private lazy var session = URLSession(configuration: .ephemeral, delegate: self, delegateQueue: .main)
    private var task: URLSessionWebSocketTask?
    private var wanted = false
    private var isOpen = false
    private var tries = 0
    private var retry: DispatchWorkItem?
    private var pinger: Timer?

    init(url: URL) { self.url = url }

    func open() { wanted = true; dial() }

    /// Hang up for good.
    func close() {
        wanted = false
        retry?.cancel()
        pinger?.invalidate()
        task?.cancel(with: .normalClosure, reason: nil)
        task = nil
        isOpen = false
        session.invalidateAndCancel()
    }

    func send(_ text: String) {
        guard isOpen, let t = task else { return }
        t.send(.string(text)) { _ in }
    }

    private func dial() {
        guard wanted else { return }
        var req = URLRequest(url: url)
        req.timeoutInterval = 10
        let t = session.webSocketTask(with: req)
        task = t
        t.resume()
        listen(t)
    }

    private func listen(_ t: URLSessionWebSocketTask) {
        t.receive { [weak self] result in
            DispatchQueue.main.async {
                guard let self, t === self.task else { return }
                switch result {
                case .success(let m):
                    if case .string(let s) = m { self.onText?(s) }
                    self.listen(t)
                case .failure:
                    self.dropped(t)
                }
            }
        }
    }

    func urlSession(_ s: URLSession, webSocketTask t: URLSessionWebSocketTask, didOpenWithProtocol p: String?) {
        guard t === task else { return }
        isOpen = true
        tries = 0
        onOpen?()
        // A quiet line can be dead without saying so: ask for a sign of life now and then.
        pinger?.invalidate()
        pinger = Timer.scheduledTimer(withTimeInterval: 20, repeats: true) { [weak self, weak t] _ in
            guard let t else { return }
            t.sendPing { err in
                guard err != nil else { return }
                DispatchQueue.main.async { self?.dropped(t) }
            }
        }
    }
    func urlSession(_ s: URLSession, webSocketTask t: URLSessionWebSocketTask, didCloseWith code: URLSessionWebSocketTask.CloseCode, reason: Data?) {
        dropped(t)
    }
    func urlSession(_ s: URLSession, task t: URLSessionTask, didCompleteWithError error: Error?) {
        if let ws = t as? URLSessionWebSocketTask { dropped(ws) }
    }

    private func dropped(_ t: URLSessionWebSocketTask) {
        guard t === task else { return }
        let gone = (t.response as? HTTPURLResponse)?.statusCode == 404
        task = nil
        isOpen = false
        pinger?.invalidate()
        t.cancel()
        onDown?(gone)
        guard wanted, !gone else { return }
        tries += 1
        let wait = min(8.0, 0.5 * pow(2, Double(tries - 1)))
        let again = DispatchWorkItem { [weak self] in self?.dial() }
        retry = again
        DispatchQueue.main.asyncAfter(deadline: .now() + wait, execute: again)
    }
}

/// A shared game this phone is in: the lobby, the connection behind it, and the moves between
/// the lobby and the game as the server starts and ends games.
final class RoomModel: ObservableObject {
    enum Stage: Equatable {
        case connecting(String)       // not in yet; the words say what is being waited for
        case open
        case failed(String)
    }

    unowned let app: AppModel
    let client: RoomClient
    let hosting: Bool
    private(set) var stage: Stage
    private(set) var code: String
    private let server: String
    private var socket: RoomSocket?
    private var opening: [String: Any]?       // the captain's setup, sent once the lobby is open
    private var shownGame = 0
    private var left = false
    private var misses = 0

    var lobby: Lobby? { client.lobby }

    private init(app: AppModel, server: String, code: String, hosting: Bool, stage: Stage) {
        self.app = app
        self.server = server
        self.code = code
        self.hosting = hosting
        self.stage = stage
        client = RoomClient(local: app.rules, key: app.phoneKey, me: app.profile)
        client.onChange = { [weak self] in self?.changed() }
    }

    /// Open a new game on the server and become its captain.
    static func host(app: AppModel, server: String, config: [String: Any]) -> RoomModel {
        let m = RoomModel(app: app, server: server, code: "", hosting: true, stage: .connecting("Opening a game"))
        m.opening = config
        guard let url = RoomClient.newGameURL(server: server) else { m.fail("That server address cannot be used."); return m }
        var req = URLRequest(url: url)
        req.httpMethod = "POST"
        req.timeoutInterval = 12
        URLSession.shared.dataTask(with: req) { [weak m] data, resp, _ in
            let ok = (resp as? HTTPURLResponse)?.statusCode == 200
            let reply = data.flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] }
            let code = ok ? reply?["code"] as? String : nil
            DispatchQueue.main.async {
                guard let m, !m.left else { return }
                if let code { m.code = code; m.dial() } else { m.fail(RoomModel.unreachable) }
            }
        }.resume()
        m.watchdog()
        return m
    }

    /// Join the game with this code.
    static func join(app: AppModel, server: String, code: String) -> RoomModel {
        let m = RoomModel(app: app, server: server, code: RoomClient.tidy(code: code), hosting: false, stage: .connecting("Joining"))
        guard let url = RoomClient.checkURL(server: server, code: code) else { m.fail("A game code is five letters."); return m }
        var req = URLRequest(url: url)
        req.timeoutInterval = 12
        URLSession.shared.dataTask(with: req) { [weak m] _, resp, _ in
            let status = (resp as? HTTPURLResponse)?.statusCode
            DispatchQueue.main.async {
                guard let m, !m.left else { return }
                switch status {
                case 200: m.dial()
                case 404: m.fail("There is no game with that code.")
                default: m.fail(RoomModel.unreachable)
                }
            }
        }.resume()
        m.watchdog()
        return m
    }

    /// A lobby with nothing behind it, for photographing the screen.
    static func canned(app: AppModel, lobby: String) -> RoomModel {
        let m = RoomModel(app: app, server: "", code: "", hosting: true, stage: .open)
        m.client.connected()
        m.client.receive(lobby)
        return m
    }

    private static let unreachable = "The game server did not answer. Check its address and your connection."

    private func dial() {
        guard let url = RoomClient.socketURL(server: server, code: code) else { fail("That server address cannot be used."); return }
        let s = RoomSocket(url: url)
        s.onOpen = { [weak self] in self?.client.connected() }
        s.onText = { [weak self] text in self?.client.receive(text) }
        s.onDown = { [weak self] gone in self?.down(gone: gone) }
        socket = s
        client.wire = s
        s.open()
    }

    private func down(gone: Bool) {
        client.disconnected()
        if gone { ended("That game has ended."); return }
        if case .connecting = stage {
            misses += 1
            if misses >= 3 { fail(RoomModel.unreachable) }
        }
        objectWillChange.send()
    }

    /// Nobody should be left staring at "Joining" for ever.
    private func watchdog() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 20) { [weak self] in
            guard let self, !self.left, case .connecting = self.stage else { return }
            self.fail(RoomModel.unreachable)
        }
    }

    private func fail(_ why: String) {
        socket?.close()
        socket = nil
        stage = .failed(why)
        objectWillChange.send()
    }

    private func ended(_ why: String) {
        guard !left else { return }
        app.roomEnded(why)
    }

    /// Something arrived from the server, or the line went up or down.
    private func changed() {
        guard !left else { return }
        if client.closed { ended("You are no longer in that game."); return }
        if let l = client.lobby {
            code = l.code
            misses = 0
            if case .connecting = stage { stage = .open }
            if let c = opening, l.iAmCaptain, l.state == "lobby" { opening = nil; client.set(config: c) }
        }
        if client.inGame {
            if shownGame != client.games || app.play == nil {
                shownGame = client.games
                app.enterSharedGame()
            }
        } else if client.setup == nil, app.play?.room === self {
            app.backToLobby()
        }
        objectWillChange.send()
    }

    /// Walk away from the game for good.
    func leave() {
        guard !left else { return }
        left = true
        client.leave()
        // Give the goodbye a moment to go out before hanging up.
        let s = socket
        socket = nil
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) { s?.close() }
    }

    // MARK: what the lobby screen asks

    func bots(on side: Int) -> Int {
        guard let b = lobby?.config?.bots, b.indices.contains(side) else { return 0 }
        return b[side]
    }
    func setBots(_ n: Int, on side: Int) {
        guard let l = lobby, l.iAmCaptain else { return }
        var b = l.config?.bots ?? []
        while b.count < l.sides { b.append(0) }
        guard b.indices.contains(side) else { return }
        b[side] = n
        client.set(bots: b)
    }
    /// The captain has been back to the setup screen: send what they chose.
    func send(config: [String: Any]) { client.set(config: config) }
}
