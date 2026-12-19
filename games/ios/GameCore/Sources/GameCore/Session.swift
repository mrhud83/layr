import Foundation

/// Where the app finds the files this package carries.
public enum GameCoreFiles {
    public static var rulesURL: URL? { Bundle.module.url(forResource: "rules", withExtension: "js") }
}

// MARK: - What the captain chose

/// Everything chosen on the setup screen. Saved between games so the last setup comes back.
public struct GameConfig: Codable, Equatable {
    public var mode = "ctf"            // "ctf", "zombie" or "wander"
    public var theme = "realm"
    public var depth = "quick"         // Capture the Flag: "quick" (pure tag) or "deep" (items, health, battles)
    public var diff = "normal"
    public var role = "survivor"       // Zombie: "survivor" or "hunter"
    public var allies = 0
    public var rivals: Int?            // nil: the difficulty decides
    public var size = "M"
    public var shape = "rect"
    public var rot = 0.0
    public var teams = 2
    public var capture = "jail"        // "jail" or "home"
    public var jailTime = 60
    public var capsToWin = 3
    public var minutes = 20            // Capture the Flag: time limit
    public var surviveMinutes = 10     // Zombie: how long until rescue
    public var infect = "timer"        // Zombie: "timer" or "instant"
    public var jailbreak = false
    public var bases: [Pt]?
    public var jail: Pt?
    public var practice = false        // walk with on-screen buttons instead of GPS

    public init() {}

    public func fieldSpec(origin: LatLng, catalog: Catalog) -> FieldSpec {
        let s = catalog.sizes.first { $0.id == size } ?? catalog.sizes.first
        var spec = FieldSpec(origin: origin, shape: shape, w: s?.w ?? 160, h: s?.h ?? 100, rot: rot, teams: mode == "zombie" ? 0 : teams)
        if mode == "ctf", let b = bases, b.count == teams { spec.bases = b }
        spec.jail = jail
        return spec
    }

    /// The rules this setup changes from the defaults.
    public var ruleChanges: [String: Any] {
        if mode == "zombie" {
            return ["surviveTime": surviveMinutes * 60, "infect": infect]
        }
        return ["depth": depth, "capture": capture, "jailTime": jailTime, "respawnTime": jailTime,
                "capsToWin": capsToWin, "timeLimit": minutes * 60, "jailbreak": jailbreak]
    }

    public func startArgs(origin: LatLng, catalog: Catalog, me: ProfileView, seed: Int? = nil, countdown: Int = 5) -> [String: Any] {
        var a: [String: Any] = [
            "mode": mode, "theme": theme, "rules": ruleChanges, "diff": diff, "allies": allies, "role": role, "countdown": countdown,
            "field": fieldSpec(origin: origin, catalog: catalog).json,
            "me": ["name": me.name.isEmpty ? "You" : me.name, "cls": me.cls,
                   "look": ["skin": me.look.skin, "hair": me.look.hair, "hairC": me.look.hairC, "fit": me.look.fit]],
        ]
        if let rivals { a["rivals"] = rivals }
        if let seed { a["seed"] = seed }
        // Boot camp hands you one of everything, so each tool can be tried without hunting for it.
        if diff == "training" {
            if mode == "zombie" { a["kit"] = ["bomb": 1, "wire": 3, "antidote": 1, "cloak": 1, "radar": 1, "decoy": 1, "shield": 1] }
            else if depth == "deep" { a["kit"] = ["bomb": 1, "wire": 3, "cutters": 1, "medkit": 1, "shield": 1, "cloak": 1, "radar": 1, "decoy": 1] }
        }
        return a
    }
}

// MARK: - The saved player

/// The player's saved progress. The rules own its full shape, so it is kept as JSON;
/// `view` holds the parts the screens show.
public final class Profile {
    public private(set) var json: [String: Any]
    public private(set) var view: ProfileView

    public init(json: [String: Any]) throws {
        self.json = json
        view = try Profile.read(json)
    }
    /// Load the saved profile, or start a new one if there is none (or it cannot be read).
    public static func load(from url: URL?, rules: RulesBackend) throws -> Profile {
        if let url, let data = try? Data(contentsOf: url),
           let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let p = try? Profile(json: obj) { return p }
        let data = try rules.raw("newProfile", [:])
        guard let obj = try JSONSerialization.jsonObject(with: data) as? [String: Any] else { throw RulesError.badReply("newProfile") }
        return try Profile(json: obj)
    }
    private static func read(_ json: [String: Any]) throws -> ProfileView {
        try JSONDecoder().decode(ProfileView.self, from: JSONSerialization.data(withJSONObject: json))
    }
    public func replace(_ j: [String: Any]) {
        guard let v = try? Profile.read(j) else { return }
        json = j; view = v
    }
    public func set(name: String, cls: String, look: Look) {
        var j = json
        j["name"] = name; j["cls"] = cls
        j["look"] = ["skin": look.skin, "hair": look.hair, "hairC": look.hairC, "fit": look.fit]
        replace(j)
    }
    public func save(to url: URL) {
        guard let d = try? JSONSerialization.data(withJSONObject: json) else { return }
        try? d.write(to: url, options: .atomic)
    }
    public var hasCharacter: Bool { !view.name.isEmpty }
}

// MARK: - Walking without walking

/// Practice mode: the player is moved by on-screen buttons instead of GPS.
public struct Walker: Equatable {
    public var pos: Pt
    public var heading: Double
    public var forward = 0.0           // -1 (back) ... 1 (ahead)
    public var turn = 0.0              // -1 (left) ... 1 (right)
    public var speed = 4.0             // metres a second: a brisk jog, so a desk game does not drag
    public var turnRate = 120.0        // degrees a second
    public init(pos: Pt, heading: Double = 0) { self.pos = pos; self.heading = heading }
    public mutating func step(_ dt: Double) {
        heading = Geo.norm360(heading + turn * turnRate * dt)
        if forward != 0 { pos = Geo.move(pos, heading, forward * speed * dt) }
    }
}

// MARK: - One game in progress

public struct MessageLine: Equatable, Identifiable {
    public var id: Int
    public var text: String
    public var tone: String
    public var at: Double
}

public struct TargetReading: Equatable {
    public var label: String
    public var metres: Double
    public var turn: Double            // degrees to turn: negative left, positive right
    public var team: Int?
}

/// Runs one game: passes the player's position and taps to the rules, keeps the latest view,
/// and draws the map and scanner. The screen only shows what this hands it.
public final class GameSession {
    public let rules: RulesBackend
    public let catalog: Catalog
    public let setup: Setup
    public let theme: ThemeInfo
    public let player: ProfileView

    public private(set) var view: GameView?
    public private(set) var hud: HUD?
    public private(set) var pos: Pt?
    public private(set) var heading = 0.0
    public private(set) var moving = false
    public private(set) var clock = 0.0
    public private(set) var lines: [MessageLine] = []
    public private(set) var resultJSON: [String: Any]?
    /// Bomb aiming: how far the throw goes. nil when not aiming.
    public var aimRange: Double?
    /// Show the whole field north-up instead of following the player.
    public var wide = false
    public var onEvents: (([GameEvent]) -> Void)?

    private let map: MapRenderer
    private let scanner: ScannerRenderer
    private var lineId = 0
    private var lastMove = -10.0
    private var sprites: [String: Bitmap] = [:]

    public var isWander: Bool { setup.mode == "wander" }
    public var over: Bool { view?.phase == "over" }

    /// Start a Capture the Flag or Zombie game against the computer.
    public static func start(rules: RulesBackend, catalog: Catalog, config: GameConfig, origin: LatLng, player: ProfileView, seed: Int? = nil, countdown: Int = 5) throws -> GameSession {
        let setup: Setup = try rules.call("soloStart", config.startArgs(origin: origin, catalog: catalog, me: player, seed: seed, countdown: countdown))
        return GameSession(rules: rules, catalog: catalog, setup: setup, player: player)
    }
    /// Start wandering from a real-world spot. `profile` carries what has already been found.
    public static func wander(rules: RulesBackend, catalog: Catalog, at: LatLng, profile: Profile, day: Int? = nil) throws -> GameSession {
        var a: [String: Any] = ["lat": at.lat, "lng": at.lng]
        if let save = profile.json["wander"], !(save is NSNull) { a["save"] = save }
        if let day { a["day"] = day }
        let setup: Setup = try rules.call("wanderStart", a)
        return GameSession(rules: rules, catalog: catalog, setup: setup, player: profile.view)
    }

    init(rules: RulesBackend, catalog: Catalog, setup: Setup, player: ProfileView) {
        self.rules = rules; self.catalog = catalog; self.setup = setup; self.player = player
        theme = catalog.theme(setup.theme)
        map = MapRenderer(theme: setup.theme)
        scanner = ScannerRenderer(theme: setup.theme)
    }

    /// Where the player should stand when practising: their own base, or a spot on the field.
    public var practiceStart: Pt {
        guard let f = setup.field else { return .zero }
        if setup.mode == "ctf", let b = f.bases.first { return b }
        return .zero
    }

    public func place(_ p: Pt, heading h: Double, accuracy: Double = 5) {
        if let old = pos, Geo.dist(old, p) > 0.05 { lastMove = clock }
        pos = p; heading = Geo.norm360(h)
        rules.send("pos", ["x": p.x, "y": p.y, "h": heading, "acc": accuracy])
    }
    public func place(_ at: LatLng, heading h: Double, accuracy: Double) {
        place(Geo.toLocal(setup.origin, at), heading: h, accuracy: accuracy)
    }
    public func turn(to h: Double) { heading = Geo.norm360(h) }

    /// Move the game's clock on and read what the player may now see.
    public func tick(_ dt: Double) throws {
        clock += dt
        let data = try rules.raw("step", ["dt": dt])
        let v: GameView
        do { v = try JSONDecoder().decode(GameView.self, from: data) }
        catch { throw RulesError.badReply("step: \(error)") }
        view = v
        hud = HUD(view: v, setup: setup, theme: theme)
        moving = clock - lastMove < 0.5
        for e in v.ev {
            if let b = e.boom { map.boom(b, now: clock) }
            if !e.text.isEmpty { lineId += 1; lines.append(MessageLine(id: lineId, text: e.text, tone: e.tone, at: clock)) }
        }
        lines.removeAll { clock - $0.at > 7 }
        if lines.count > 3 { lines.removeFirst(lines.count - 3) }
        if v.phase == "over", resultJSON == nil,
           let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            resultJSON = obj["result"] as? [String: Any]
        }
        if !v.ev.isEmpty { onEvents?(v.ev) }
    }

    // MARK: taps

    public func take(_ id: String) { rules.send("act", ["t": "pickup", "id": id]) }
    public func strike() { rules.send("act", ["t": "attack"]) }
    public func cancelFence() { rules.send("act", ["t": "fence_cancel"]) }
    /// Use something from the pack. A bomb is aimed first: the first tap starts aiming, `throwBomb` lets go.
    public func use(_ kind: String) {
        if kind == "bomb" { aimRange = aimRange == nil ? 18 : nil; return }
        rules.send("act", ["t": "use", "kind": kind])
    }
    public func throwBomb() {
        guard let r = aimRange else { return }
        rules.send("act", ["t": "use", "kind": "bomb", "brg": heading, "range": r])
        aimRange = nil
    }

    // MARK: what to draw

    private func mySprite(_ v: GameView) -> Bitmap {
        let undead = v.me.turned || (v.mode == "zombie" && v.me.team == 1)
        let key = "\(v.me.team)\(undead)"
        if let s = sprites[key] { return s }
        let s = Art.shared.character(look: player.look, cls: player.cls, team: v.mode == "ctf" ? v.me.team : nil, undead: undead)
        sprites[key] = s
        return s
    }

    /// The ring drawn round the player: how close "close enough" is right now.
    public var reach: Double? {
        guard let v = view else { return nil }
        if v.mode == "ctf" { return setup.rules.tagR }
        if v.mode == "zombie" { return v.me.team == 1 ? setup.rules.biteR : setup.rules.shoveR }
        return nil
    }

    public func mapFrame(w: Int, h: Int) -> Bitmap {
        if map.w != w || map.h != h { map.resize(w: w, h: h) }
        let p = pos ?? .zero
        if let f = setup.field {
            if map.terrain == nil { map.terrain = Terrain(centre: .zero, size: f.radius * 2 + 120, field: f) }
        } else if map.terrain == nil || !(map.terrain?.covers(p, margin: 90) ?? false) {
            map.terrain = Terrain(centre: p, size: 420, field: nil)
        }
        var s = MapScene()
        s.field = setup.field
        s.view = view
        if let v = view, pos != nil {
            s.me = MapScene.Player(pos: p, heading: heading, sprite: mySprite(v), ghost: v.me.cloakT > 0 || v.me.st != "active", carrying: v.me.carrying)
        }
        s.reach = reach
        s.baseR = setup.rules.baseR ?? 10
        if let r = aimRange { s.aim = MapScene.Aim(brg: heading, range: r, r: (setup.rules.bombR ?? 9) * catalog.cls(player.cls).craft) }
        s.now = clock
        s.moving = moving
        if wide, let f = setup.field { map.fit(f) }
        else { map.cam.x = p.x; map.cam.y = p.y; map.cam.rot = heading; map.cam.mpp = isWander ? 0.7 : 0.5; map.cam.anchorY = 0.6 }
        return map.draw(s)
    }

    public func scanFrame(w: Int, h: Int) -> (Bitmap, ScannerRenderer.Reading) {
        if scanner.w != w || scanner.h != h { scanner.resize(w: w, h: h) }
        return scanner.draw(heading: heading, scan: view?.scan ?? [], now: clock)
    }

    /// Which way, and how far, to the thing the player should be walking towards.
    public var targetReading: TargetReading? {
        guard let t = hud?.target, let p = pos else { return nil }
        return TargetReading(label: t.label, metres: Geo.dist(p, t.at), turn: Geo.angDiff(heading, Geo.bearing(p, t.at)), team: t.team)
    }

    // MARK: rewards

    /// A finished game: add what it earned to the profile. Returns nil if there is nothing to add.
    public func finish(into profile: Profile) throws -> Reward? {
        guard let r = resultJSON else { return nil }
        return try bank("finish", ["profile": profile.json, "result": r], into: profile)
    }
    /// Wander: add what was found since the last call to the profile.
    public func bankWander(into profile: Profile) throws -> Reward? {
        guard isWander else { return nil }
        return try bank("wanderBank", ["profile": profile.json], into: profile)
    }
    private func bank(_ name: String, _ args: [String: Any], into profile: Profile) throws -> Reward? {
        let data = try rules.raw(name, args)
        guard let obj = try JSONSerialization.jsonObject(with: data) as? [String: Any] else { throw RulesError.badReply(name) }
        if let p = obj["profile"] as? [String: Any] { profile.replace(p) }
        guard let out = obj["out"], !(out is NSNull) else { return nil }
        return try JSONDecoder().decode(Reward.self, from: JSONSerialization.data(withJSONObject: out))
    }
    public func stop() { rules.send("stop") }
}
