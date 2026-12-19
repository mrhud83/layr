import Foundation

/// The pixel art, as written in games/rules/src/art.js and shipped as art.json.
struct ArtData: Decodable {
    var ink: [String: String]
    var skin: [[String]]
    var undead: [String]
    var hair: [[String]]
    var fit: [[String]]
    var rarityInk: [[String]]
    var body: [String]
    var heads: [[String]]
    var gear: [String: [String]]
    var sprites: [String: [String]]
    var ground: [String: [[String]]]
    var sky: [String: [String]]
    var accent: [String: String]
    var teamColors: [String]
}

/// Builds sprites, characters and spirits as bitmaps, and remembers the ones already built.
/// Use from the main thread.
public final class Art {
    public static let shared = Art()

    let data: ArtData
    let ink: [Character: RGBA]
    private var cache: [String: Bitmap] = [:]

    public let teamColors: [RGBA]
    public var skinCount: Int { data.skin.count }
    public var hairCount: Int { data.heads.count }
    public var hairColorCount: Int { data.hair.count }
    public var fitCount: Int { data.fit.count }

    public init() {
        let url = Bundle.module.url(forResource: "art", withExtension: "json")
        let raw = url.flatMap { try? Data(contentsOf: $0) } ?? Data("{}".utf8)
        data = (try? JSONDecoder().decode(ArtData.self, from: raw)) ?? ArtData(ink: [:], skin: [["#e8b48c", "#c48a64"]], undead: ["#9cc26a", "#6a9148"], hair: [["#2b2230", "#15101a"]], fit: [["#5b6078", "#3d4156"]], rarityInk: [["#b08d57", "#7d6038"]], body: [], heads: [[]], gear: [:], sprites: [:], ground: [:], sky: [:], accent: [:], teamColors: ["#e5484d", "#3e8ef7"])
        var m: [Character: RGBA] = [:]
        for (k, v) in data.ink { if let c = k.first { m[c] = Ink.hex(v) } }
        ink = m
        teamColors = data.teamColors.map(Ink.hex)
    }

    public func team(_ k: Int) -> RGBA { k >= 0 && k < teamColors.count ? teamColors[k] : Ink.hex("#c9cbd3") }
    public func color(_ ch: Character) -> RGBA { ink[ch] ?? Ink.hex("#ff00ff") }
    public func accent(_ theme: String) -> RGBA { Ink.hex(data.accent[theme] ?? "#f2b632") }
    public func sky(_ theme: String) -> [RGBA] { (data.sky[theme] ?? data.sky["realm"] ?? ["#0d1030", "#161a4a", "#232a6b", "#f7f3e3", "#0a1a14"]).map(Ink.hex) }
    public func ground(_ theme: String) -> [[RGBA]] { (data.ground[theme] ?? data.ground["realm"] ?? []).map { $0.map(Ink.hex) } }
    public func rarity(_ r: Int) -> (main: RGBA, dark: RGBA) {
        let p = data.rarityInk[max(0, min(data.rarityInk.count - 1, r))]
        return (Ink.hex(p[0]), Ink.hex(p[1]))
    }

    private func paint(_ layers: [[String]], _ dyn: [Character: RGBA]) -> Bitmap {
        let h = layers.first?.count ?? 1
        let w = layers.first?.first?.count ?? 1
        var b = Bitmap(w: w, h: h)
        for rows in layers {
            for (j, row) in rows.enumerated() where j < h {
                for (i, ch) in row.enumerated() where i < w && ch != "." {
                    b[i, j] = dyn[ch] ?? color(ch)
                }
            }
        }
        return b
    }

    /// A fixed sprite, such as "flag" (in a team's colour) or "gem" (in a rarity's colour).
    public func sprite(_ name: String, team: Int? = nil, rar: Int? = nil) -> Bitmap {
        let key = "\(name)|\(team ?? -9)|\(rar ?? -9)"
        if let c = cache[key] { return c }
        var dyn: [Character: RGBA] = [:]
        if let team { dyn["T"] = self.team(team); dyn["t"] = Ink.shade(self.team(team), 0.68) }
        if let rar { let p = rarity(rar); dyn["X"] = p.main; dyn["x"] = p.dark }
        let rows = data.sprites[name] ?? data.sprites["crate"] ?? ["K"]
        let b = paint([rows], dyn)
        cache[key] = b
        return b
    }

    /// A player: their look, what their class wears, their team's colour. Undead turns the skin green.
    public func character(look: Look?, cls: String, team: Int?, undead: Bool = false) -> Bitmap {
        let l = look ?? Look()
        let key = "c|\(l.skin)|\(l.hair)|\(l.hairC)|\(l.fit)|\(cls)|\(team ?? -9)|\(undead)"
        if let c = cache[key] { return c }
        func pair(_ list: [[String]], _ i: Int) -> (RGBA, RGBA) {
            let p = list[((i % list.count) + list.count) % list.count]
            return (Ink.hex(p[0]), Ink.hex(p[1]))
        }
        let skin = undead ? (Ink.hex(data.undead[0]), Ink.hex(data.undead[1])) : pair(data.skin, l.skin)
        let hair = pair(data.hair, l.hairC)
        let fit = undead ? (Ink.hex("#5a6048"), Ink.hex("#40442f")) : pair(data.fit, l.fit)
        let t = team.map { self.team($0) } ?? Ink.hex("#f7f3e3")
        let head = data.heads[((l.hair % data.heads.count) + data.heads.count) % data.heads.count]
        var layers = [head + data.body]
        if let g = data.gear[cls] { layers.append(g) }
        let b = paint(layers, ["S": skin.0, "s": skin.1, "H": hair.0, "h": hair.1, "F": fit.0, "f": fit.1, "T": t, "t": Ink.shade(t, 0.68)])
        cache[key] = b
        return b
    }

    /// A spirit: a small mirrored creature grown from a number. The same number always gives the same creature.
    public func spirit(seed: Int, rar: Int) -> Bitmap {
        let key = "s|\(seed)|\(rar)"
        if let c = cache[key] { return c }
        var r = Mulberry(UInt32(truncatingIfNeeded: seed))
        let n = 12, half = 6
        var cells = [[Int]](repeating: [Int](repeating: 0, count: half), count: n)
        for j in 0..<n {
            for i in 0..<half {
                let edge = hypot((Double(i) - Double(half) + 0.5) / Double(half), (Double(j) - Double(n) / 2 + 0.5) / (Double(n) / 2))
                let on = edge < 0.95 && r.next() < 0.78 - edge * 0.45
                cells[j][i] = on ? (r.next() < 0.3 ? 2 : 1) : 0
            }
        }
        func at(_ i: Int, _ j: Int) -> Int { j < 0 || j >= n || i < 0 || i >= n ? 0 : cells[j][i < half ? i : n - 1 - i] }
        let hues = ["#7fe0c8", "#8fb8ff", "#ffd27a", "#d6a2ff", "#ff9ad8"].map(Ink.hex)
        let body = Ink.mix(rarity(rar).main, hues[max(0, min(4, rar))], 0.6)
        let dark = Ink.shade(body, 0.7), k = color("K")
        var b = Bitmap(w: n + 2, h: n + 2)
        for j in -1...n {
            for i in -1...n {
                let v = at(i, j)
                if v > 0 { b[i + 1, j + 1] = v == 2 ? dark : body }
                else if at(i - 1, j) > 0 || at(i + 1, j) > 0 || at(i, j - 1) > 0 || at(i, j + 1) > 0 { b[i + 1, j + 1] = k }
            }
        }
        let ey = 3 + Int(r.next() * 3)
        b.fill(4, ey + 1, 2, 2, color("W")); b.fill(8, ey + 1, 2, 2, color("W"))
        b[5, ey + 2] = k; b[8, ey + 2] = k
        cache[key] = b
        return b
    }

    /// The sprite for anything the scanner or the codex can name.
    public func thing(kind: String?, shape: String?, rar: Int?, seed: Int?) -> Bitmap {
        switch kind {
        case "relic": return sprite(shape ?? "coin", rar: rar ?? 0)
        case "spirit": return spirit(seed: seed ?? 1, rar: rar ?? 0)
        case "cache": return sprite("cache")
        default: return sprite(kind ?? "crate")
        }
    }
}
