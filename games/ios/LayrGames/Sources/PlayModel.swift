import CoreLocation
import GameCore
import MapKit
import SwiftUI
import UIKit

/// Something standing at a point on the map.
struct Pin: Identifiable {
    enum Kind { case slot, mate, me, ping }
    let id: String
    let at: CLLocationCoordinate2D
    var kind = Kind.slot
    var symbol = "questionmark"
    var tint = Pal.goldBright
    var size: CGFloat = 36
    var faded = false
    var look: Look?
    var cls = ""
    var carrying = -1
}
/// A circle on the ground, measured in metres.
struct GroundRing: Identifiable {
    let id: String
    let at: CLLocationCoordinate2D
    let radius: Double
    let tint: Color
    var fill = 0.0
}
/// A line on the ground.
struct GroundLine: Identifiable {
    let id: String
    let pts: [CLLocationCoordinate2D]
    let tint: Color
    var width: CGFloat = 3
}

/// Drives one game while its screen is up: feeds the player's position to the session ten
/// times a second, works out what to put on the map, and turns events into sound.
final class PlayModel: ObservableObject {
    let session: GameSession
    let practice: Bool
    unowned let app: AppModel
    /// The shared game this is part of. nil when playing alone against the computer.
    let room: RoomModel?
    var shared: Bool { room != nil }

    // What the screen shows. Changed together, once a tick.
    private(set) var view: GameView?
    private(set) var hud: HUD?
    private(set) var target: TargetReading?
    private(set) var reading = Scanner.Reading()
    private(set) var reward: Reward?
    private(set) var finished = false
    private(set) var earned = 0.0            // Wander: experience banked on this walk
    private(set) var levelled = 0            // a level just reached, shown for a few seconds
    private(set) var gps: String?            // a note when the position is missing or poor
    private(set) var trouble: String?
    private(set) var pins: [Pin] = []
    private(set) var rings: [GroundRing] = []
    private(set) var lines: [GroundLine] = []
    private(set) var camTick = 0
    /// The game's own 3D world, when that is the map look chosen and the theme has one.
    private(set) var world: WorldScene?
    /// True once the 3D world is standing and is what the player sees.
    var worldUp: Bool { world?.stage == .ready }
    var scanning = false
    var paused = false
    var chosen: String?                      // the pack item whose card is open
    var walker: Walker
    var demo: String?
    /// 0: close behind the player. 1: further back. 2: the whole field from above.
    private(set) var zoom = 0

    // Fixed for the whole game.
    let boundary: [CLLocationCoordinate2D]
    let lands: [[CLLocationCoordinate2D]]

    private var timer: Timer?
    private var last = Date()
    private var beat = 0.0
    private var bankIn = 20.0
    private var levelledUntil = 0.0
    private var ticks = 0
    private var blasts: [(boom: Boom, at: Double)] = []      // explosions still spreading

    init(session: GameSession, app: AppModel, practice: Bool, room: RoomModel? = nil) {
        self.session = session
        self.app = app
        self.practice = practice
        self.room = room
        let start = session.practiceStart
        // Begin facing the middle of the field.
        walker = Walker(pos: start, heading: Geo.dist(start, .zero) > 1 ? Geo.bearing(start, .zero) : 0)
        let origin = session.setup.origin
        func c(_ p: Pt) -> CLLocationCoordinate2D {
            let l = Geo.toLatLng(origin, p)
            return CLLocationCoordinate2D(latitude: l.lat, longitude: l.lng)
        }
        if let f = session.setup.field {
            boundary = f.boundary.map(c)
            lands = f.teams >= 2 ? (0..<f.teams).map { f.land($0).map(c) } : []
        } else {
            boundary = []
            lands = []
        }
        session.onEvents = { [weak self] events in
            guard let self else { return }
            self.app.sound.handle(events)
            for e in events { if let b = e.boom { self.blasts.append((b, self.session.clock)) } }
        }
    }

    func coord(_ p: Pt) -> CLLocationCoordinate2D {
        let l = Geo.toLatLng(session.setup.origin, p)
        return CLLocationCoordinate2D(latitude: l.lat, longitude: l.lng)
    }
    var me: Pt { session.pos ?? .zero }
    var heading: Double { session.heading }

    func begin() {
        app.sound.wake()
        if !practice { app.location.start(); app.location.inGame(true) }
        UIApplication.shared.isIdleTimerDisabled = true
        last = Date()
        let t = Timer(timeInterval: 0.1, repeats: true) { [weak self] _ in self?.tick() }
        RunLoop.main.add(t, forMode: .common)
        timer = t
        tick()
    }
    func end() {
        timer?.invalidate()
        timer = nil
        if session.isWander { bank() }
        session.stop()
        world = nil
        app.location.inGame(false)
        app.sound.sleep()
        UIApplication.shared.isIdleTimerDisabled = false
    }

    private func tick() {
        let now = Date()
        var dt = min(0.3, now.timeIntervalSince(last))
        last = now
        // Alone at a desk, the menu stops the clock. A shared game waits for nobody.
        if paused && practice && !shared { dt = 0 }
        if let r = room { trouble = r.client.online ? nil : "Connection lost. Reconnecting." }
        // A demo that plays itself to the end runs many steps a tick.
        let rounds = demo == "over-ctf" ? 40 : 1
        for _ in 0..<rounds {
            if demo != nil {
                view = session.view
                target = session.targetReading
                autopilot(dt)
            }
            if practice {
                walker.step(dt)
                session.place(walker.pos, heading: walker.heading)
                gps = nil
            } else if let fix = app.location.fix {
                session.place(LatLng(lat: fix.coordinate.latitude, lng: fix.coordinate.longitude), heading: app.location.heading, accuracy: fix.horizontalAccuracy)
                gps = fix.horizontalAccuracy > 25 ? "GPS is weak" : nil
            } else {
                gps = app.location.refused ? "Location is off" : "Waiting for GPS"
            }
            do { try session.tick(dt) } catch { if !shared { trouble = "\(error)" } }
            if session.over { break }
        }
        view = session.view
        hud = session.hud
        target = session.targetReading
        if scanning { reading = Scanner.read(heading: heading, scan: view?.scan ?? []) }
        layout()
        syncWorld()
        pulse(dt)
        if session.over && !finished {
            finished = true
            reward = try? session.finish(into: app.store)
            app.saveProfile()
            let won = view?.result?.won ?? false
            app.sound.play(won ? "score" : "lose")
        }
        if session.isWander {
            bankIn -= dt
            if bankIn <= 0 { bankIn = 20; bank() }
        }
        if levelled > 0 && session.clock > levelledUntil { levelled = 0 }
        ticks += 1
        if ticks % 3 == 0 { camTick += 1 }
        objectWillChange.send()
    }

    /// Everything that goes on the map this tick.
    private func layout() {
        var p: [Pin] = [], r: [GroundRing] = [], l: [GroundLine] = []
        let rules = session.setup.rules
        if let f = session.setup.field, f.teams >= 2 {
            for (k, b) in f.bases.enumerated() {
                r.append(GroundRing(id: "base\(k)", at: coord(b), radius: rules.baseR ?? 10, tint: Pal.team(k), fill: 0.22))
                p.append(Pin(id: "base\(k)", at: coord(b), symbol: "building.columns.fill", tint: Pal.team(k), size: 34))
            }
            r.append(GroundRing(id: "jail", at: coord(f.jail.pt), radius: f.jail.r, tint: Pal.bone, fill: 0.12))
            p.append(Pin(id: "jail", at: coord(f.jail.pt), symbol: "lock.fill", tint: Pal.bone, size: 32))
        }
        if let v = view {
            for m in v.marks {
                p.append(Pin(id: "mark\(m.id)", at: coord(Pt(x: m.x, y: m.y)), symbol: "mappin", tint: m.done ? Pal.steel : Color(hex: 0x7fe0c8), size: 36, faded: m.done))
            }
            for fc in v.fences {
                l.append(GroundLine(id: "fence\(fc.id)", pts: [coord(fc.a), coord(fc.b)], tint: fc.mine ? Pal.goldBright : Pal.red, width: 4))
            }
            if let a = v.me.fenceA { l.append(GroundLine(id: "post", pts: [coord(a), coord(v.me.pt)], tint: Pal.gold.opacity(0.7), width: 2)) }
            for (i, d) in v.decoys.enumerated() { p.append(Pin(id: "decoy\(i)", at: coord(Pt(x: d.x, y: d.y)), symbol: Icon.item("decoy"), tint: Pal.dim, size: 30)) }
            for it in v.scan {
                guard let x = it.x, let y = it.y else { continue }
                p.append(Pin(id: "thing\(it.id)", at: coord(Pt(x: x, y: y)), symbol: Icon.thing(it), tint: Icon.tint(it), size: it.near ? 40 : 32))
            }
            for fl in v.flags {
                guard let x = fl.x, let y = fl.y, fl.state != "carried" else { continue }
                p.append(Pin(id: "flag\(fl.team)", at: coord(Pt(x: x, y: y)), symbol: "flag.fill", tint: Pal.team(fl.team), size: 44))
            }
            for m in v.mates {
                var pin = Pin(id: "mate\(m.id)", at: coord(Pt(x: m.x, y: m.y)), kind: .mate, tint: v.mode == "ctf" ? Pal.team(v.me.team) : Pal.bone, faded: m.st != "active")
                pin.look = m.look; pin.cls = m.cls; pin.carrying = m.carrying
                p.append(pin)
            }
            for (i, b) in v.bombs.enumerated() {
                let at = coord(Pt(x: b.x, y: b.y))
                r.append(GroundRing(id: "bomb\(i)", at: at, radius: b.r, tint: b.mine ? Pal.ember : Pal.red, fill: 0.25))
                p.append(Pin(id: "bomb\(i)", at: at, symbol: "flame.fill", tint: Pal.ember, size: 30))
            }
            blasts.removeAll { session.clock - $0.at > 0.9 }
            for (i, bl) in blasts.enumerated() {
                let age = (session.clock - bl.at) / 0.9
                r.append(GroundRing(id: "blast\(i)", at: coord(Pt(x: bl.boom.x, y: bl.boom.y)), radius: bl.boom.r * (0.3 + 0.7 * min(1, age * 2)), tint: Pal.ember, fill: 0.7 * (1 - age)))
            }
            for (i, q) in v.pings.enumerated() { p.append(Pin(id: "ping\(i)", at: coord(q), kind: .ping, tint: Pal.red)) }
            if session.pos != nil {
                if let reach = session.reach { r.append(GroundRing(id: "reach", at: coord(me), radius: reach, tint: Pal.bone, fill: 0.05)) }
                if let range = session.aimRange {
                    let at = Geo.move(me, heading, range)
                    l.append(GroundLine(id: "aim", pts: [coord(me), coord(at)], tint: Pal.ember, width: 2))
                    r.append(GroundRing(id: "aim", at: coord(at), radius: (rules.bombR ?? 9) * app.catalog.cls(session.player.cls).craft, tint: Pal.ember, fill: 0.3))
                }
                var mine = Pin(id: "me", at: coord(me), kind: .me, tint: v.mode == "ctf" ? Pal.team(v.me.team) : Pal.goldBright, faded: v.me.cloakT > 0 || v.me.st != "active")
                mine.carrying = v.me.carrying
                p.append(mine)
            }
        }
        pins = p; rings = r; lines = l
    }

    /// Start the 3D world when it is wanted, drop it when it is not, and show it the game.
    private func syncWorld() {
        let want = app.mapLook == .world && WorldScene.has(theme: session.setup.theme)
        if want, world == nil {
            let w = WorldScene(setup: session.setup, teamColors: (0..<max(2, session.setup.field?.teams ?? 2)).map { Pal.team($0) })
            w.onChange = { [weak self] in self?.objectWillChange.send() }
            world = w
        }
        if !want, world != nil { world = nil }
        guard let world, let v = view else { return }
        let o = session.setup.origin
        func n(_ d: Double) -> Double { (d * 100).rounded() / 100 }
        func xy(_ c: CLLocationCoordinate2D) -> Pt { Geo.toLocal(o, LatLng(lat: c.latitude, lng: c.longitude)) }
        var state: [String: Any] = ["zoom": zoom, "hidden": scanning]
        state["me"] = [
            "x": n(me.x), "y": n(me.y), "h": n(heading), "show": session.pos != nil,
            "tint": (v.mode == "ctf" ? Pal.team(v.me.team) : Pal.goldBright).hex,
            "faded": v.me.cloakT > 0 || v.me.st != "active",
        ] as [String: Any]
        state["pins"] = pins.filter { $0.kind != .me }.map { p -> [String: Any] in
            let q = xy(p.at)
            return ["id": p.id, "x": n(q.x), "y": n(q.y), "kind": "\(p.kind)", "art": p.artKey, "tint": p.tint.hex, "size": Double(p.size), "faded": p.faded]
        }
        state["rings"] = rings.map { r -> [String: Any] in
            let q = xy(r.at)
            return ["id": r.id, "x": n(q.x), "y": n(q.y), "r": n(r.radius), "tint": r.tint.hex, "fill": n(r.fill)]
        }
        state["lines"] = lines.map { l -> [String: Any] in
            ["id": l.id, "pts": l.pts.map { c -> [Double] in let q = xy(c); return [n(q.x), n(q.y)] }, "tint": l.tint.hex, "w": Double(l.width), "tall": l.id.hasPrefix("fence")]
        }
        world.update(state, pins: pins)
    }

    /// Where the camera should be: behind and above the player, looking the way they face.
    var cameraPosition: MapCameraPosition {
        if zoom == 2, let f = session.setup.field {
            let span = f.radius * 2.7
            return .region(MKCoordinateRegion(center: coord(.zero), latitudinalMeters: span, longitudinalMeters: span))
        }
        let far = zoom == 1
        let look = Geo.move(me, heading, far ? 45 : 22)
        return .camera(MapCamera(centerCoordinate: coord(look), distance: far ? 520 : 250, heading: heading, pitch: far ? 50 : 62))
    }
    private var camAt: Pt?
    private var camHeading = 0.0
    /// True when the player has moved or turned enough for the camera to follow. Standing
    /// still leaves the map alone, which is most of what keeps the phone cool in a long game.
    func cameraShouldMove() -> Bool {
        if let c = camAt, Geo.dist(c, me) < 0.4, abs(Geo.angDiff(camHeading, heading)) < 1.5 { return false }
        camAt = me; camHeading = heading
        return true
    }
    /// How far the player's arrow is turned on screen: straight up unless the map is north-up.
    var arrowTurn: Double { zoom == 2 && session.setup.field != nil ? heading : 0 }

    /// The closer someone is, the faster the phone taps in your hand.
    private func pulse(_ dt: Double) {
        guard let v = view, v.phase == "play", v.threat > 0 else { beat = 0; return }
        beat -= dt
        if beat <= 0 {
            beat = [2.4, 2.4, 1.1, 0.45][min(3, v.threat)]
            app.sound.pulse(strong: v.threat == 3)
        }
    }

    private func bank() {
        if let r = try? session.bankWander(into: app.store), r.total > 0 {
            earned += r.total
            if r.levelUp > 0 { app.sound.play("level"); levelled = r.levelUp; levelledUntil = session.clock + 4 }
            app.saveProfile()
        }
    }

    private func autopilot(_ dt: Double) {
        guard let v = view, v.phase == "play" else { walker.forward = 0; return }
        if demo == "scan-ctf" || demo == "scan-wander" {
            scanning = true
            if let best = v.scan.max(by: { $0.sig < $1.sig }) { walker.heading = Geo.norm360(best.brg + 6) }
            walker.forward = 0
            return
        }
        if demo == "item-ctf" && chosen == nil { chosen = v.pack.first?.kind }
        if let t = target {
            walker.heading = Geo.norm360(walker.heading + max(-140 * dt, min(140 * dt, t.turn)))
            walker.forward = abs(t.turn) < 60 && t.metres > 1 ? 1 : 0
        } else { walker.forward = 1; walker.turn = 0.1 }
    }

    // MARK: taps from the screen

    func steer(_ x: Double, _ y: Double) {
        walker.turn = abs(x) > 0.2 ? x * 0.85 : 0
        walker.forward = abs(y) > 0.15 ? y : 0
    }
    func toggleScan() { scanning.toggle(); session.aimRange = nil; app.sound.play("tap"); objectWillChange.send() }
    func cycleView() {
        zoom = (zoom + 1) % (session.setup.field == nil ? 2 : 3)
        app.sound.play("tap")
        objectWillChange.send()
    }
    func take(_ item: ScanItem) { session.take(item.id) }
    func strike() { session.strike() }
    func use(_ kind: String) {
        session.use(kind)
        if kind != "bomb" { chosen = nil }
        objectWillChange.send()
    }
    func aim(by d: Double) {
        guard let r = session.aimRange else { return }
        session.aimRange = max(5, min(35, r + d))
        objectWillChange.send()
    }
    func throwBomb() { session.throwBomb(); chosen = nil; objectWillChange.send() }
    func cancelFence() { session.cancelFence() }
    func pause(_ on: Bool) { paused = on; objectWillChange.send() }
    func choose(_ kind: String?) { chosen = chosen == kind ? nil : kind; session.aimRange = nil; app.sound.play("tap"); objectWillChange.send() }
}
