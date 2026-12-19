import Foundation

/// Works out, from one view of the game, what the player most needs to know right now:
/// where to walk, and the one line to show in large type. Kept apart from the screen so it can be tested.
public struct HUD: Equatable {
    public enum Mood: String { case calm, good, warn, bad }
    public struct Target: Equatable {
        public var label: String
        public var at: Pt
        public var team: Int?      // tint, when the target belongs to a team
    }
    public var headline = ""
    public var detail = ""
    public var mood = Mood.calm
    public var countdown: Double?      // a clock to show big, when one is running
    public var target: Target?
    public var canAct = true

    public static func time(_ s: Double) -> String {
        let t = max(0, Int(s.rounded(.up)))
        return "\(t / 60):" + (t % 60 < 10 ? "0" : "") + "\(t % 60)"
    }

    public init(view v: GameView, setup: Setup, theme t: ThemeInfo) {
        let me = v.me, f = setup.field
        let word = { (k: String, d: String) in t.words[k] ?? d }
        let base = word("base", "base"), jail = word("jail", "jail"), flag = word("flag", "flag")
        func teamName(_ k: Int) -> String { k >= 0 && k < t.teams.count ? t.teams[k] : "?" }

        if v.phase == "countdown" {
            headline = v.cd > 0 ? "\(Int(v.cd))" : "GO"
            detail = v.mode == "zombie" ? (me.team == 1 ? "You hunt tonight" : "Scatter. They are coming") : "Get ready"
            countdown = v.cd
            return
        }
        if v.phase == "over" { headline = "GAME OVER"; return }

        if v.mode == "wander" {
            let next = v.marks.filter { !$0.done }.min { $0.m < $1.m }
            if let n = next { target = Target(label: "WAYSTONE", at: Pt(x: n.x, y: n.y), team: nil) }
            let near = v.scan.filter { $0.near }.count
            headline = near > 0 ? "SOMETHING IS HERE" : v.scan.isEmpty ? "QUIET GROUND" : "\(v.scan.count) SIGNAL\(v.scan.count == 1 ? "" : "S") NEARBY"
            detail = near > 0 ? "Open the scanner and take it" : v.scan.isEmpty ? "Walk on. The world changes every block" : "Open the scanner and turn to find them"
            mood = near > 0 ? .good : .calm
            return
        }

        if me.stunT > 0 {
            headline = "STAY PUT"; detail = "You can move again in"; countdown = me.stunT; mood = .bad; canAct = false
            if let at = me.stunAt, Geo.dist(at, me.pt) > 9 { detail = "Go back to where you were hit"; target = Target(label: "BACK", at: at, team: nil) }
            return
        }
        if me.st == "captured", let f {
            canAct = false; mood = .bad
            target = Target(label: jail.uppercased(), at: f.jail.pt, team: nil)
            if me.inJail { headline = "IN THE \(jail.uppercased())"; detail = "Free in"; countdown = me.jailT }
            else { headline = "CAUGHT"; detail = "Walk to the \(jail). Your \(Int(me.jailT))s start there" }
            return
        }
        if me.st == "downed", let f {
            canAct = false; mood = .bad
            let home = f.bases[min(max(0, me.team), f.bases.count - 1)]
            target = Target(label: base.uppercased(), at: home, team: me.team)
            if me.inBase { headline = "RECOVERING"; detail = "Back in the game in"; countdown = me.respT }
            else { headline = "DOWN"; detail = "Walk back to your \(base)" }
            return
        }
        if me.oob > 0 { headline = "OUT OF BOUNDS"; detail = "Get back inside in"; countdown = me.oob; mood = .bad; return }

        if v.mode == "zombie" {
            if me.team == 1 {
                if v.hold > 0 { headline = "WAIT"; detail = "You are released in"; countdown = v.hold; mood = .warn; canAct = false; return }
                headline = v.threat >= 2 ? "PREY IS CLOSE" : "HUNT"
                detail = "\(v.count?.survivors ?? 0) still alive. Get within reach to bite"
                mood = v.threat >= 2 ? .good : .calm
            } else {
                if me.bittenT > 0 { headline = "BITTEN"; detail = "Find an antidote before you turn"; countdown = me.bittenT; mood = .bad; return }
                if v.hold > 0 { headline = "RUN AND HIDE"; detail = "The hunters are released in"; countdown = v.hold; mood = .warn; return }
                headline = v.threat == 3 ? "THEY ARE ON YOU" : v.threat == 2 ? "SOMETHING IS NEAR" : "STAY ALIVE"
                detail = v.threat == 3 ? (me.cool <= 0 ? "Shove them back, then run" : "Run") : "Scavenge with the scanner. \(v.count?.crates ?? 0)/\(v.count?.of ?? 0) radio parts"
                mood = v.threat == 3 ? .bad : v.threat == 2 ? .warn : .calm
            }
            return
        }

        // Capture the Flag
        guard let f else { return }
        let home = f.bases[min(max(0, me.team), f.bases.count - 1)]
        if me.carrying >= 0 {
            headline = "YOU HAVE THE \(flag.uppercased())"; detail = "Carry it to your \(base)"; mood = .good
            target = Target(label: base.uppercased(), at: home, team: me.team)
            return
        }
        // Nearest enemy flag still on its stand; otherwise one lying on the ground.
        var best: (d: Double, fl: FlagView)?
        for fl in v.flags where fl.team != me.team {
            guard let x = fl.x, let y = fl.y, fl.state != "carried" else { continue }
            let d = Geo.dist(me.pt, Pt(x: x, y: y))
            if best == nil || d < best!.d { best = (d, fl) }
        }
        if let b = best, let x = b.fl.x, let y = b.fl.y {
            target = Target(label: "\(teamName(b.fl.team).uppercased()) \(flag.uppercased())", at: Pt(x: x, y: y), team: b.fl.team)
        }
        let mine = v.flags.first { $0.team == me.team }
        if me.underFire { headline = "UNDER FIRE"; detail = "Get out or finish it fast"; mood = .bad }
        else if me.zone >= 0 && me.zone != me.team {
            headline = "\(teamName(me.zone).uppercased()) LAND"
            detail = me.safeT > 0 ? "Nobody can catch you for \(Int(me.safeT))s" : "Defenders here can catch you"
            mood = v.threat >= 2 ? .bad : .warn
        } else if mine?.state == "carried" {
            headline = "YOUR \(flag.uppercased()) IS GONE"; detail = "Catch the carrier before they get home"; mood = .bad
        } else if v.threat >= 2 && me.zone == me.team {
            headline = "INTRUDER NEAR"; detail = "Get within reach to catch them"; mood = .warn
        } else {
            headline = me.zone == me.team ? "HOME LAND" : "NO MAN'S LAND"
            detail = "Take their \(flag) and bring it back"
        }
    }
}
