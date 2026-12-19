import XCTest
@testable import GameCore

func fixture<T: Decodable>(_ name: String, as type: T.Type = T.self) throws -> T {
    let url = try XCTUnwrap(Bundle.module.url(forResource: name, withExtension: "json", subdirectory: "Fixtures"))
    return try JSONDecoder().decode(T.self, from: Data(contentsOf: url))
}

final class ModelTests: XCTestCase {
    func testEverythingTheRulesSendCanBeRead() throws {
        let cat: Catalog = try fixture("catalog")
        XCTAssertEqual(cat.classes.count, 5)
        XCTAssertEqual(cat.themes.count, 3)
        XCTAssertEqual(cat.theme("neon").teams.count, 4)
        let setup: Setup = try fixture("ctf_setup")
        XCTAssertEqual(setup.field?.bases.count, 2)
        XCTAssertEqual(setup.rules.depth, "deep")
        let v: GameView = try fixture("ctf_view")
        XCTAssertEqual(v.phase, "play")
        XCTAssertEqual(v.mates.count, 2)
        XCTAssertEqual(v.fences.count, 1)
        XCTAssertFalse(v.pack.isEmpty)
        let _: GameView = try fixture("ctf_countdown")
        let _: GameView = try fixture("ctf_caught")
        let _: Setup = try fixture("zombie_setup")
        let z: GameView = try fixture("zombie_view")
        XCTAssertEqual(z.count?.of, 5)
        let ws: Setup = try fixture("wander_setup")
        XCTAssertNil(ws.field)
        let w: GameView = try fixture("wander_view")
        XCTAssertEqual(w.quests.count, 3)
        let _: Field = try fixture("field3")
        let lv: Level = try fixture("level")
        XCTAssertGreaterThan(lv.lv, 1)
        let _: ProfileView = try fixture("profile")
        struct Fin: Decodable { var profile: ProfileView; var out: Reward }
        let fin: Fin = try fixture("finish")
        XCTAssertGreaterThan(fin.out.total, 100)
        XCTAssertGreaterThan(fin.profile.xp, 100)
    }

    func testFieldGeometryAgreesWithTheRules() throws {
        let setup: Setup = try fixture("ctf_setup")
        let f = try XCTUnwrap(setup.field)
        for (k, b) in f.bases.enumerated() { XCTAssertEqual(f.territory(b), k) }
        XCTAssertEqual(f.territory(Pt(x: 500, y: 0)), -1)
        XCTAssertLessThan(f.borderDist(f.jail.pt), 1)
        let f3: Field = try fixture("field3")
        for (k, b) in f3.bases.enumerated() { XCTAssertEqual(f3.territory(b), k) }
        // Each team's land, as an outline: it holds that team's base and none of the others, and stays inside the field.
        for fld in [f, f3] {
            for k in 0..<fld.teams {
                let land = fld.land(k)
                for (j, b) in fld.bases.enumerated() { XCTAssertEqual(Geo.inPoly(b, land), j == k) }
                for p in land.dropFirst() { XCTAssertLessThan(fld.edgeDist(p), 0.5) }
            }
        }
        XCTAssertEqual(f.reach(bearing: f.rot), f.h > f.w ? f.h / 2 : f.w / 2, accuracy: 0.5)
    }

    func testGeo() {
        let o = LatLng(lat: 40.78, lng: -73.96)
        let p = Geo.toLocal(o, LatLng(lat: 40.781, lng: -73.959))
        let back = Geo.toLatLng(o, p)
        XCTAssertEqual(back.lat, 40.781, accuracy: 1e-9)
        XCTAssertEqual(back.lng, -73.959, accuracy: 1e-9)
        XCTAssertEqual(Geo.angDiff(350, 10), 20, accuracy: 1e-9)
        XCTAssertEqual(Geo.bearing(.zero, Pt(x: 1, y: 0)), 90, accuracy: 1e-9)
    }

    func testHeadsUpLines() throws {
        let cat: Catalog = try fixture("catalog")
        let setup: Setup = try fixture("ctf_setup")
        let play = HUD(view: try fixture("ctf_view"), setup: setup, theme: cat.theme("realm"))
        XCTAssertEqual(play.headline, "HOME LAND")
        XCTAssertEqual(play.target?.label, "TIDE BANNER")
        let down = HUD(view: try fixture("ctf_caught"), setup: setup, theme: cat.theme("realm"))
        XCTAssertEqual(down.headline, "DOWN")
        XCTAssertEqual(down.target?.label, "KEEP")
        XCTAssertFalse(down.canAct)
        let cd = HUD(view: try fixture("ctf_countdown"), setup: setup, theme: cat.theme("realm"))
        XCTAssertNotNil(cd.countdown)
        let zs: Setup = try fixture("zombie_setup")
        let z = HUD(view: try fixture("zombie_view"), setup: zs, theme: cat.theme("waste"))
        XCTAssertFalse(z.headline.isEmpty)
        let w = HUD(view: try fixture("wander_view"), setup: try fixture("wander_setup"), theme: cat.theme("realm"))
        XCTAssertEqual(w.target?.label, "WAYSTONE")
        XCTAssertEqual(HUD.time(125), "2:05")
    }
}

final class ScannerTests: XCTestCase {
    func testScannerReadsWhatItIsPointedAt() throws {
        let v: GameView = try fixture("wander_view")
        let strongest = try XCTUnwrap(v.scan.max { $0.sig < $1.sig })
        let on = Scanner.read(heading: strongest.brg, scan: v.scan)
        XCTAssertEqual(on.mid?.id, strongest.id)
        let away = Scanner.read(heading: strongest.brg + 180, scan: v.scan)
        XCTAssertNotEqual(away.mid?.id, strongest.id)
        // Everything is either in view or counted on one side.
        let inView = v.scan.filter { abs(Geo.angDiff(strongest.brg + 180, $0.brg)) <= Scanner.fov / 2 }.count
        XCTAssertEqual(away.left + away.right + inView, v.scan.count)
        XCTAssertEqual(Scanner.read(heading: 0, scan: []), Scanner.Reading())
    }
}

/// Runs the packed rules in Node, so the session layer can be tested where JavaScriptCore is missing.
final class NodeRules: RulesBackend {
    private let proc = Process()
    private let toNode = Pipe()
    private let fromNode = Pipe()
    private var buffer = Data()
    static let script = """
    const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);
    require('readline').createInterface({input:process.stdin}).on('line',l=>{const m=JSON.parse(l);let o;
    try{o=c.LayrRules.call(m.n,JSON.stringify(m.a))}catch(e){o=JSON.stringify({__err:String(e)})}process.stdout.write(o+'\\n')});
    """
    init?() {
        guard let rules = GameCoreFiles.rulesURL else { return nil }
        proc.executableURL = URL(fileURLWithPath: "/usr/bin/env")
        proc.arguments = ["node", "-e", NodeRules.script, rules.path]
        proc.standardInput = toNode
        proc.standardOutput = fromNode
        do { try proc.run() } catch { return nil }
    }
    deinit { proc.terminate() }
    func raw(_ name: String, _ args: [String: Any]) throws -> Data {
        var line = try JSONSerialization.data(withJSONObject: ["n": name, "a": args])
        line.append(0x0a)
        toNode.fileHandleForWriting.write(line)
        while true {
            if let nl = buffer.firstIndex(of: 0x0a) {
                let out = buffer.subdata(in: buffer.startIndex..<nl)
                buffer = buffer.subdata(in: buffer.index(after: nl)..<buffer.endIndex)
                if out.starts(with: Data("{\"__err\"".utf8)) { throw RulesError.script(String(decoding: out, as: UTF8.self)) }
                return out
            }
            let more = fromNode.fileHandleForReading.availableData
            if more.isEmpty { throw RulesError.badReply("node stopped") }
            buffer.append(more)
        }
    }
}

final class SessionTests: XCTestCase {
    func backend() throws -> RulesBackend {
        #if canImport(JavaScriptCore)
        return try RulesEngine()
        #else
        guard let n = NodeRules(), (try? n.raw("catalog", [:])) != nil else { throw XCTSkip("node is not installed") }
        return n
        #endif
    }
    let park = LatLng(lat: 40.7812, lng: -73.9665)

    /// Walk the session's own player by following the arrow the screen would show, the way a person would.
    func autopilot(_ s: GameSession, _ w: inout Walker, dt: Double) {
        if let t = s.targetReading, s.hud?.canAct ?? true || s.hud?.target != nil {
            w.heading = Geo.norm360(w.heading + max(-140 * dt, min(140 * dt, t.turn)))
            w.forward = abs(t.turn) < 60 && t.metres > 1 ? 1 : 0
        } else { w.forward = 0 }
        w.step(dt)
        s.place(w.pos, heading: w.heading)
    }

    func testAWholeCaptureTheFlagGameThroughTheSession() throws {
        let rules = try backend()
        let cat: Catalog = try rules.call("catalog")
        let profile = try Profile.load(from: nil, rules: rules)
        XCTAssertFalse(profile.hasCharacter)
        profile.set(name: "Mike", cls: "tinker", look: Look(skin: 2, hair: 3, hairC: 1, fit: 4))
        XCTAssertTrue(profile.hasCharacter)

        var cfg = GameConfig()
        cfg.depth = "deep"; cfg.diff = "training"; cfg.allies = 1; cfg.capsToWin = 1; cfg.minutes = 6; cfg.practice = true
        let s = try GameSession.start(rules: rules, catalog: cat, config: cfg, origin: park, player: profile.view, seed: 9, countdown: 2)
        XCTAssertEqual(s.setup.rules.capsToWin, 1)
        var said: [String] = []
        s.onEvents = { said += $0.map(\.k) }
        var w = Walker(pos: s.practiceStart, heading: 90)
        s.place(w.pos, heading: w.heading)
        var sawEnemyLand = false, threw = false
        for step in 0..<(8 * 60 * 5) {
            try s.tick(0.2)
            guard let v = s.view else { continue }
            if v.phase == "over" { break }
            if v.phase == "play" {
                autopilot(s, &w, dt: 0.2)
                if step == 40 { XCTAssertFalse(v.pack.isEmpty, "boot camp should hand out a kit"); s.use("bomb"); XCTAssertNotNil(s.aimRange) }
                if step == 45 { s.throwBomb(); threw = true }
                if v.me.zone == 1 { sawEnemyLand = true }
            }
        }
        let v = try XCTUnwrap(s.view)
        print("session game: phase \(v.phase) t \(Int(v.t)) score \(v.score) events \(Set(said).sorted())")
        XCTAssertTrue(threw && said.contains("thrown"), "the bomb should have been thrown")
        XCTAssertTrue(sawEnemyLand, "following the arrow should lead onto enemy land")
        XCTAssertEqual(v.phase, "over")
        let reward = try XCTUnwrap(try s.finish(into: profile))
        XCTAssertGreaterThan(reward.total, 0)
        XCTAssertEqual(profile.view.xp, reward.total + 75 * Double(reward.done.count), "each finished challenge adds 75")
        XCTAssertEqual(profile.view.name, "Mike")
        XCTAssertEqual(profile.view.totals["games"], 1)

        // The profile survives being written to disk and read back.
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("layr-profile-\(UInt32.random(in: 0...UInt32.max)).json")
        profile.save(to: file)
        let again = try Profile.load(from: file, rules: rules)
        XCTAssertEqual(again.view, profile.view)
        try? FileManager.default.removeItem(at: file)
    }

    func testZombieAndWanderThroughTheSession() throws {
        let rules = try backend()
        let cat: Catalog = try rules.call("catalog")
        let profile = try Profile.load(from: nil, rules: rules)
        profile.set(name: "Mike", cls: "scout", look: Look())

        var cfg = GameConfig()
        cfg.mode = "zombie"; cfg.theme = "waste"; cfg.diff = "easy"; cfg.surviveMinutes = 2; cfg.practice = true
        let z = try GameSession.start(rules: rules, catalog: cat, config: cfg, origin: park, player: profile.view, seed: 4, countdown: 1)
        XCTAssertEqual(z.setup.mode, "zombie")
        var w = Walker(pos: z.practiceStart, heading: 0)
        z.place(w.pos, heading: 0)
        for _ in 0..<(4 * 60 * 5) {
            try z.tick(0.2)
            if z.over { break }
            // Run in a wide circle and shove whenever something is on top of us.
            w.forward = 1; w.turn = 0.12; w.step(0.2)
            if let f = z.setup.field, !f.contains(w.pos) { w.pos = .zero }
            z.place(w.pos, heading: w.heading)
            if z.view?.threat == 3 { z.strike() }
        }
        XCTAssertTrue(z.over, "a two-minute game should have ended")
        XCTAssertNotNil(try z.finish(into: profile))
        XCTAssertEqual(profile.view.totals["games"], 1)

        let ws = try GameSession.wander(rules: rules, catalog: cat, at: park, profile: profile, day: 20000)
        XCTAssertTrue(ws.isWander)
        var ww = Walker(pos: .zero, heading: 30)
        ww.speed = 3
        var took = 0
        for _ in 0..<1500 {
            try ws.tick(0.2)
            guard let v = ws.view else { continue }
            // Head for the strongest signal, and take whatever comes within reach.
            if let near = v.scan.first(where: { $0.near }) { ws.take(near.id); took += 1 }
            if let best = v.scan.max(by: { $0.sig < $1.sig }) { ww.heading = best.brg }
            ww.forward = 1; ww.step(0.2)
            ws.place(ww.pos, heading: ww.heading)
        }
        XCTAssertGreaterThan(took, 0, "five minutes of wandering should find something")
        let got = try XCTUnwrap(try ws.bankWander(into: profile))
        XCTAssertGreaterThan(got.total, 0)
        XCTAssertNotNil(profile.json["wander"] as? [String: Any], "what was found should be saved")
        XCTAssertGreaterThan(profile.view.codex.count + profile.view.spirits.count, 0)
    }

}

#if canImport(JavaScriptCore)
final class RulesEngineTests: XCTestCase {
    func testASoloGameRunsInsideTheApp() throws {
        let rules = try RulesEngine()
        let cat: Catalog = try rules.call("catalog")
        XCTAssertEqual(cat.classes.count, 5)
        let spec = FieldSpec(origin: LatLng(lat: 40.7812, lng: -73.9665), w: 160, h: 100, rot: 70, teams: 2)
        let setup: Setup = try rules.call("soloStart", [
            "mode": "ctf", "theme": "realm", "rules": ["depth": "deep"], "field": spec.json, "diff": "easy", "allies": 1, "seed": 5, "countdown": 1,
            "me": ["name": "Mike", "cls": "scout", "look": ["skin": 1, "hair": 1, "hairC": 0, "fit": 0]],
        ])
        let f = try XCTUnwrap(setup.field)
        rules.send("pos", ["x": f.bases[0].x, "y": f.bases[0].y, "h": 0, "acc": 5])
        var v: GameView = try rules.call("step", ["dt": 0.25])
        for _ in 0..<400 { v = try rules.call("step", ["dt": 0.25]) }
        XCTAssertEqual(v.phase, "play")
        XCTAssertEqual(v.mates.count, 1)
        XCTAssertGreaterThan(v.t, 90)
        XCTAssertThrowsError(try rules.raw("no_such_call"))
        // Wander too.
        let ws: Setup = try rules.call("wanderStart", ["lat": 40.7812, "lng": -73.9665, "day": 20000])
        let p = Geo.toLocal(ws.origin, LatLng(lat: 40.7812, lng: -73.9665))
        rules.send("pos", ["x": p.x, "y": p.y])
        let w: GameView = try rules.call("step", ["dt": 0.5])
        XCTAssertEqual(w.mode, "wander")
        XCTAssertFalse(w.scan.isEmpty)
        let prof = try JSONSerialization.jsonObject(with: rules.raw("newProfile"))
        struct Banked: Decodable { var profile: ProfileView }
        let banked: Banked = try rules.call("wanderBank", ["profile": prof])
        XCTAssertEqual(banked.profile.cls, "scout")
    }
}
#endif

/// Playing with friends: the phone's side, fed exactly what the server sent in a short game.
final class RoomTests: XCTestCase {
    final class Wire: RoomWire {
        var sent: [[String: Any]] = []
        func send(_ text: String) {
            if let o = try? JSONSerialization.jsonObject(with: Data(text.utf8)) as? [String: Any] { sent.append(o) }
        }
        func count(_ t: String) -> Int { sent.filter { $0["t"] as? String == t }.count }
    }
    /// Stands in for the rules on the phone where they are not needed.
    final class NoRules: RulesBackend {
        func raw(_ name: String, _ args: [String: Any]) throws -> Data { throw RulesError.badReply(name) }
    }
    func messages() throws -> [String] {
        let url = try XCTUnwrap(Bundle.module.url(forResource: "room_session", withExtension: "json", subdirectory: "Fixtures"))
        let all = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [[String: Any]])
        return try all.map { String(decoding: try JSONSerialization.data(withJSONObject: $0), as: UTF8.self) }
    }
    func type(_ m: String) -> String { ((try? JSONSerialization.jsonObject(with: Data(m.utf8)) as? [String: Any])?["t"] as? String) ?? "" }

    func testAddressesAreTidied() {
        XCTAssertEqual(RoomClient.tidy(code: " bc-df g7x "), "BCDFG")
        XCTAssertEqual(RoomClient.tidy(server: " layr-games.example.workers.dev/ "), "https://layr-games.example.workers.dev")
        XCTAssertEqual(RoomClient.socketURL(server: "https://x.workers.dev", code: "bcdfg")?.absoluteString, "wss://x.workers.dev/room/BCDFG")
        XCTAssertEqual(RoomClient.socketURL(server: "http://localhost:8787/", code: "BCDFG")?.absoluteString, "ws://localhost:8787/room/BCDFG")
        XCTAssertEqual(RoomClient.newGameURL(server: "x.workers.dev")?.absoluteString, "https://x.workers.dev/new")
        XCTAssertEqual(RoomClient.tidy(server: "  "), "")
        XCTAssertEqual(RoomClient.checkURL(server: "x.workers.dev", code: "bcdfg")?.absoluteString, "https://x.workers.dev/check/BCDFG")
        XCTAssertNil(RoomClient.checkURL(server: "x.workers.dev", code: "bcd"))
    }

    func testASharedGameFromLobbyToResultsAndBack() throws {
        let cat: Catalog = try fixture("catalog")
        var profile: ProfileView = try fixture("profile")
        profile.name = "Mike"; profile.cls = "tinker"
        var clock = 100.0
        let wire = Wire()
        let room = RoomClient(local: NoRules(), key: "test-key-123456", me: profile, now: { clock })
        room.wire = wire
        var changes = 0
        room.onChange = { changes += 1 }
        room.connected()
        XCTAssertEqual(wire.sent.first?["t"] as? String, "hello")
        XCTAssertEqual(wire.sent.first?["key"] as? String, "test-key-123456")
        XCTAssertEqual(wire.sent.first?["cls"] as? String, "tinker")

        var session: GameSession?
        var events: [String] = []
        var sawPlay = false
        for m in try messages() {
            room.receive(m)
            if type(m) == "setup" {
                XCTAssertFalse(room.inGame, "a game is not ready until its first view arrives")
                XCTAssertEqual(room.games, 1)
            }
            if session == nil, room.inGame {
                session = try XCTUnwrap(GameSession.shared(room: room, catalog: cat, player: profile))
                XCTAssertEqual(session?.setup.practice, true)
                XCTAssertEqual(session?.team, 0)
                // Desk play starts each player on their own base.
                XCTAssertEqual(session?.practiceStart, session?.setup.field?.bases[0])
            }
            guard let s = session, room.inGame else { continue }
            // The screen ticks faster than views arrive: three ticks to a view.
            for _ in 0..<3 {
                clock += 0.1
                s.place(Pt(x: 20 + clock, y: 5), heading: 250)
                try s.tick(0.1)
                events += (s.view?.ev ?? []).map(\.k)
            }
            if s.view?.phase == "play" { sawPlay = true; XCTAssertFalse(s.hud?.headline.isEmpty ?? true) }
        }
        XCTAssertGreaterThan(changes, 30)
        XCTAssertTrue(sawPlay)
        // Each event reached the session exactly once, however many times it asked.
        XCTAssertEqual(events.filter { $0 == "go" }.count, 1)
        let sentEvents = try messages().reduce(0) { n, m in
            let o = try JSONSerialization.jsonObject(with: Data(m.utf8)) as? [String: Any]
            return n + (((o?["view"] as? [String: Any])?["ev"] as? [Any])?.count ?? 0)
        }
        XCTAssertEqual(events.count, sentEvents)
        // Positions were sent, but far fewer than the ticks that offered them.
        XCTAssertGreaterThan(wire.count("pos"), 5)
        XCTAssertLessThan(wire.count("pos"), 40)
        let s = try XCTUnwrap(session)
        XCTAssertEqual(s.view?.phase, "over")
        XCTAssertNotNil(s.resultJSON)

        // The lobby as the server described it.
        let lobby = try XCTUnwrap(room.lobby)
        XCTAssertEqual(lobby.code, "BCDFG")
        XCTAssertTrue(lobby.iAmCaptain)
        XCTAssertEqual(lobby.players.map(\.name), ["Mike", "Bo"])
        XCTAssertEqual(lobby.players.map(\.team), [0, 1])
        XCTAssertEqual(lobby.config?.bots, [1, 1])
        XCTAssertEqual(lobby.config?.rules.capsToWin, 3)
        XCTAssertEqual(lobby.config?.rules.timeLimit, 1200)
        XCTAssertEqual(lobby.field?.bases.count, 2)
        XCTAssertEqual(lobby.sides, 2)
        // The captain took everyone back to the lobby: the game is put away.
        XCTAssertEqual(lobby.state, "lobby")
        XCTAssertNil(room.setup)
        XCTAssertFalse(room.inGame)
        XCTAssertThrowsError(try room.raw("step", ["dt": 0.1]))

        // Changing the computer players sends the whole setup back with only that changed.
        room.set(bots: [2, 0])
        let changed = try XCTUnwrap(wire.sent.last?["config"] as? [String: Any])
        XCTAssertEqual(changed["bots"] as? [Int], [2, 0])
        XCTAssertEqual(changed["mode"] as? String, lobby.config?.mode)
        XCTAssertNotNil((changed["rules"] as? [String: Any])?["capsToWin"])
        XCTAssertNotNil(changed["field"] as? [String: Any])

        // What the phone says to the server.
        room.choose(team: 1); room.start(); room.again(); room.endGame(); room.leave()
        s.take("12"); s.use("wire")
        XCTAssertEqual(wire.sent.suffix(7).map { $0["t"] as? String }, ["team", "start", "again", "end", "leave", "act", "act"])
        XCTAssertEqual((wire.sent.last?["a"] as? [String: Any])?["kind"] as? String, "wire")
        var cfg = GameConfig()
        cfg.mode = "ctf"; cfg.practice = true
        room.set(config: cfg.roomConfig(origin: LatLng(lat: 40.7812, lng: -73.9665), catalog: cat, bots: [1, 2]))
        let sentConfig = try XCTUnwrap(wire.sent.last?["config"] as? [String: Any])
        XCTAssertEqual(sentConfig["bots"] as? [Int], [1, 2])
        XCTAssertEqual((sentConfig["field"] as? [String: Any])?["teams"] as? Int, 2)

        // Refusals and a dropped line are reported.
        room.receive(#"{"t":"error","code":"full","text":"That game is full."}"#)
        XCTAssertEqual(room.problem, "That game is full.")
        room.disconnected()
        XCTAssertFalse(room.online)
        room.receive("not json")
        room.receive(#"{"t":"closed","why":"left"}"#)
        XCTAssertTrue(room.closed)
    }
}

extension SessionTests {
    /// A shared game's reward is worked out by the rules on the phone, from the server's result.
    func testASharedGameIsRewardedOnThePhone() throws {
        let rules = try backend()
        let cat: Catalog = try rules.call("catalog")
        let profile = try Profile.load(from: nil, rules: rules)
        profile.set(name: "Mike", cls: "tinker", look: Look())
        let room = RoomClient(local: rules, key: "test-key-123456", me: profile.view)
        let url = try XCTUnwrap(Bundle.module.url(forResource: "room_session", withExtension: "json", subdirectory: "Fixtures"))
        let all = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [[String: Any]])
        var session: GameSession?
        var reward: Reward?
        for m in all {
            room.receive(String(decoding: try JSONSerialization.data(withJSONObject: m), as: UTF8.self))
            if session == nil, room.inGame { session = GameSession.shared(room: room, catalog: cat, player: profile.view) }
            guard let s = session, room.inGame else { continue }
            try s.tick(0.1)
            if s.over, reward == nil { reward = try s.finish(into: profile) }
        }
        let r = try XCTUnwrap(reward)
        XCTAssertGreaterThanOrEqual(r.total, 20)          // "Played" at the least
        XCTAssertEqual(profile.view.totals["games"], 1)
        XCTAssertGreaterThan(profile.view.xp, 0)
    }
}
