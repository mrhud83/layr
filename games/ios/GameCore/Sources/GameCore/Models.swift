import Foundation

// The shapes of everything the rules hand to the app. They mirror games/rules/src/api.js.

public struct Look: Codable, Equatable {
    public var skin: Int
    public var hair: Int
    public var hairC: Int
    public var fit: Int
    public init(skin: Int = 1, hair: Int = 1, hairC: Int = 0, fit: Int = 0) { self.skin = skin; self.hair = hair; self.hairC = hairC; self.fit = fit }
}

public struct FieldSpec: Codable, Equatable {
    public var origin: LatLng
    public var shape: String       // "rect" or "round"
    public var w: Double
    public var h: Double
    public var rot: Double         // compass direction of the long axis
    public var teams: Int
    public var bases: [Pt]?
    public var jail: Pt?
    public init(origin: LatLng, shape: String = "rect", w: Double = 160, h: Double = 100, rot: Double = 0, teams: Int = 2) {
        self.origin = origin; self.shape = shape; self.w = w; self.h = h; self.rot = rot; self.teams = teams
    }
    public var json: [String: Any] {
        var d: [String: Any] = ["origin": ["lat": origin.lat, "lng": origin.lng], "shape": shape, "w": w, "h": h, "rot": rot, "teams": teams]
        if let bases { d["bases"] = bases.map { ["x": $0.x, "y": $0.y] } }
        if let jail { d["jail"] = ["x": jail.x, "y": jail.y] }
        return d
    }
}

public struct Jail: Codable, Equatable {
    public var x: Double
    public var y: Double
    public var r: Double
    public var pt: Pt { Pt(x: x, y: y) }
}

public struct Field: Codable, Equatable {
    public var origin: LatLng
    public var shape: String
    public var w: Double
    public var h: Double
    public var rot: Double
    public var teams: Int
    public var boundary: [Pt]
    public var area: Double
    public var bases: [Pt]
    public var jail: Jail

    public func contains(_ p: Pt) -> Bool { Geo.inPoly(p, boundary) }
    public func edgeDist(_ p: Pt) -> Double { Geo.distToPoly(p, boundary) }
    /// Which team's wedge of the field a point falls in (ignores the boundary).
    public func sector(_ p: Pt) -> Int {
        if teams < 2 { return 0 }
        let step = 360.0 / Double(teams)
        let a = Geo.norm360(Geo.bearing(.zero, p) - rot)
        return Int((a / step).rounded()) % teams
    }
    /// Whose land a point is on; -1 outside the field.
    public func territory(_ p: Pt) -> Int { contains(p) ? sector(p) : -1 }
    /// Distance to the nearest line between two territories.
    public func borderDist(_ p: Pt) -> Double {
        if teams < 2 { return .infinity }
        let step = 360.0 / Double(teams)
        let r = hypot(p.x, p.y)
        let a = Geo.norm360(Geo.bearing(.zero, p) - rot)
        var best = Double.infinity
        for k in 0..<teams {
            let d = abs(Geo.angDiff(a, (Double(k) + 0.5) * step))
            if teams == 2 { best = min(best, abs(r * sin(d * .pi / 180))) }
            else if d < 90 { best = min(best, r * sin(d * .pi / 180)) }
            else { best = min(best, r) }
        }
        return best
    }
    /// How far the field stretches from its middle along a compass bearing.
    public func reach(bearing: Double) -> Double {
        var lo = 0.0, hi = radius + 1
        for _ in 0..<18 {
            let m = (lo + hi) / 2
            if contains(Geo.move(.zero, bearing, m)) { lo = m } else { hi = m }
        }
        return lo
    }
    /// The outline of one team's land, for shading it on a map.
    public func land(_ k: Int, step: Double = 2) -> [Pt] {
        guard teams >= 2 else { return boundary }
        let span = 360.0 / Double(teams), from = rot + (Double(k) - 0.5) * span
        var pts = [Pt.zero]
        var a = 0.0
        while a <= span + 1e-9 {
            pts.append(Geo.move(.zero, from + a, reach(bearing: from + a)))
            a += step
        }
        return pts
    }
    /// Radius of a circle that holds the whole field.
    public var radius: Double { shape == "round" ? w / 2 : hypot(w, h) / 2 }
}

/// The handful of rules the screen needs to know (the rest stay inside the rules engine).
public struct RuleBook: Codable, Equatable {
    public var depth: String?
    public var tagR: Double?
    public var grabR: Double?
    public var baseR: Double?
    public var biteR: Double?
    public var battleR: Double?
    public var shoveR: Double?
    public var bombR: Double?
    public var capsToWin: Double?
    public var capture: String?
    public var timeLimit: Double?
    public var surviveTime: Double?
    public var jailTime: Double?
    public var infect: String?
    public var jailbreak: Bool?
}

public struct Setup: Codable, Equatable {
    public var mode: String        // "ctf", "zombie" or "wander"
    public var theme: String
    public var field: Field?
    public var diff: String
    public var origin: LatLng
    public var rules: RuleBook
    /// A shared game played at desks: everyone walks with the thumb stick.
    public var practice: Bool?
}

public struct Me: Codable, Equatable {
    public var id: String
    public var name: String
    public var team: Int
    public var cls: String
    public var st: String          // "active", "captured" or "downed"
    public var x: Double
    public var y: Double
    public var zone: Int
    public var hp: Double
    public var maxHp: Double
    public var jailT: Double
    public var respT: Double
    public var stunT: Double
    public var stunAt: Pt?
    public var safeT: Double
    public var oob: Double
    public var cool: Double
    public var cloakT: Double
    public var shieldT: Double
    public var radarT: Double
    public var bittenT: Double
    public var carrying: Int
    public var fenceA: Pt?
    public var inJail: Bool
    public var inBase: Bool
    public var underFire: Bool
    public var turned: Bool
    public var pt: Pt { Pt(x: x, y: y) }
}

public struct PackItem: Codable, Equatable, Identifiable {
    public var kind: String
    public var n: Int
    public var name: String
    public var hint: String
    public var id: String { kind }
}

public struct Mate: Codable, Equatable {
    public var id: String
    public var name: String
    public var x: Double
    public var y: Double
    public var st: String
    public var cls: String
    public var look: Look?
    public var carrying: Int
    public var bot: Bool
    public var stun: Bool
}

public struct FlagView: Codable, Equatable {
    public var team: Int
    public var state: String       // "home", "carried" or "dropped"
    public var mine: Bool
    public var x: Double?
    public var y: Double?
    public var by: Int
}

public struct ScanItem: Codable, Equatable, Identifiable {
    public var id: String
    public var brg: Double
    public var sig: Double
    public var near: Bool
    public var kind: String?
    public var shape: String?
    public var rar: Int?
    public var seed: Int?
    public var m: Double?
    public var x: Double?
    public var y: Double?
    public var name: String?
}

public struct FenceView: Codable, Equatable {
    public var id: Int
    public var a: Pt
    public var b: Pt
    public var mine: Bool
    public var hp: Int
}
public struct BombView: Codable, Equatable {
    public var x: Double
    public var y: Double
    public var r: Double
    public var t: Double
    public var mine: Bool
}
public struct DecoyView: Codable, Equatable {
    public var x: Double
    public var y: Double
    public var t: Double
}
public struct Foe: Codable, Equatable {
    public var name: String
    public var hp: Double
}
public struct Headcount: Codable, Equatable {
    public var survivors: Int
    public var hunters: Int
    public var crates: Int
    public var of: Int
}
public struct Stats: Codable, Equatable {
    public var tags: Double
    public var caught: Double
    public var caps: Double
    public var grabs: Double
    public var returns: Double
    public var items: Double
    public var dist: Double
    public var hits: Double
    public var downs: Double
    public var bites: Double
    public var crates: Double
    public var stuns: Double
    public var fences: Double
    public var survived: Double
}
public struct GameResult: Codable, Equatable {
    public var won: Bool
    public var draw: Bool
    public var turned: Bool
    public var stats: Stats
    public var t: Double
}
public struct Mark: Codable, Equatable {
    public var id: String
    public var x: Double
    public var y: Double
    public var done: Bool
    public var m: Double
}
public struct Quest: Codable, Equatable {
    public var k: String
    public var goal: Double
    public var n: Double
    public var done: Bool
    public var text: String
}
public struct Boom: Codable, Equatable {
    public var x: Double
    public var y: Double
    public var r: Double
}
public struct GameEvent: Codable, Equatable {
    public var k: String
    public var text: String
    public var sfx: String
    public var tone: String        // "good", "bad" or ""
    public var say: String
    public var boom: Boom?
}

/// Everything one player is allowed to know at one moment.
public struct GameView: Codable, Equatable {
    public var t: Double
    public var phase: String       // "countdown", "play" or "over"
    public var mode: String
    public var cd: Double
    public var timeLeft: Double
    public var hold: Double
    public var score: [Int]
    public var winner: Int?
    public var me: Me
    public var pack: [PackItem]
    public var threat: Int         // 0 nobody near ... 3 danger
    public var mates: [Mate]
    public var flags: [FlagView]
    public var scan: [ScanItem]
    public var fences: [FenceView]
    public var pings: [Pt]
    public var bombs: [BombView]
    public var decoys: [DecoyView]
    public var foe: Foe?
    public var count: Headcount?
    public var inReach: Int
    public var result: GameResult?
    public var marks: [Mark]
    public var quests: [Quest]
    public var walked: Double
    public var ev: [GameEvent]
}

// ---- menus --------------------------------------------------------------------------------

public struct ClassInfo: Codable, Equatable, Identifiable {
    public var id: String
    public var hp: Double
    public var power: Double
    public var senses: Double
    public var loud: Double
    public var reach: Double
    public var craft: Double
    public var carry: Double
    public var plus: String
    public var minus: String
}
public struct ItemInfo: Codable, Equatable {
    public var kind: String
    public var name: String
    public var hint: String
}
public struct ThemeInfo: Codable, Equatable, Identifiable {
    public var id: String
    public var name: String
    public var tag: String
    public var teams: [String]
    public var classes: [String: String]
    public var words: [String: String]
    public var items: [ItemInfo]
}
public struct DifficultyInfo: Codable, Equatable, Identifiable {
    public var id: String
    public var label: String
    public var rivals: Int
    public var horde: Int
}
public struct SizeInfo: Codable, Equatable, Identifiable {
    public var id: String
    public var w: Double
    public var h: Double
    public var label: String
}
public struct Challenge: Codable, Equatable, Identifiable {
    public var id: String
    public var name: String
    public var text: String
    public var stat: String
    public var goal: Double
}
public struct RelicInfo: Codable, Equatable, Identifiable {
    public var id: String
    public var name: String
}
public struct Catalog: Codable, Equatable {
    public var classes: [ClassInfo]
    public var themes: [ThemeInfo]
    public var difficulty: [DifficultyInfo]
    public var sizes: [SizeInfo]
    public var teamColors: [String]
    public var challenges: [Challenge]
    public var rarity: [String]
    public var rarityWord: [String]
    public var relics: [RelicInfo]
    public func theme(_ id: String) -> ThemeInfo { themes.first { $0.id == id } ?? themes[0] }
    public func cls(_ id: String) -> ClassInfo { classes.first { $0.id == id } ?? classes[0] }
}

public struct Level: Codable, Equatable {
    public var lv: Int
    public var into: Double
    public var need: Double
    public var rank: String
    public init(lv: Int, into: Double, need: Double, rank: String) { self.lv = lv; self.into = into; self.need = need; self.rank = rank }
}
public struct XPLine: Codable, Equatable {
    public var label: String
    public var xp: Double
}
/// What a finished game (or a stretch of wandering) earned.
public struct Reward: Codable, Equatable {
    public var total: Double
    public var lines: [XPLine]?
    public var done: [Challenge]
    public var levelUp: Int
}
public struct SpiritEntry: Codable, Equatable {
    public var seed: Int
    public var rar: Int
    public var name: String
}
/// The parts of the saved profile the screens show. The full profile is kept as JSON.
public struct ProfileView: Codable, Equatable {
    public var name: String
    public var cls: String
    public var look: Look
    public var xp: Double
    public var totals: [String: Double]
    public var done: [String: Int]
    public var codex: [String: Int]
    public var spirits: [SpiritEntry]
}
