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
        XCTAssertEqual(Ink.hex("#ff8040"), Ink.rgb(255, 128, 64))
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

final class RenderTests: XCTestCase {
    func testSpritesAreBuiltFromTheArtFile() {
        let art = Art.shared
        let flag = art.sprite("flag", team: 1)
        XCTAssertEqual(flag.w, 16)
        XCTAssertTrue(flag.px.contains(art.team(1)))
        let a = art.character(look: Look(skin: 0, hair: 2, hairC: 3, fit: 1), cls: "guard", team: 0)
        let b = art.character(look: Look(skin: 3, hair: 4, hairC: 1, fit: 5), cls: "striker", team: 1)
        XCTAssertEqual(a.h, 16)
        XCTAssertNotEqual(a, b)
        XCTAssertEqual(art.spirit(seed: 42, rar: 2), art.spirit(seed: 42, rar: 2))
        XCTAssertNotEqual(art.spirit(seed: 42, rar: 2), art.spirit(seed: 43, rar: 2))

        // A sheet of everything, for a person to look at.
        var sheet = Bitmap(w: 16 * 12 + 4, h: 18 * 9, fill: Ink.hex("#1f1a33"))
        let classes = ["guard", "scout", "shadow", "tinker", "striker"]
        for (i, c) in classes.enumerated() {
            for j in 0..<2 { sheet.blit(art.character(look: Look(skin: (i + j * 2) % 5, hair: (i + j) % 5, hairC: (i * 2 + j) % 6, fit: (i + j * 3) % 6), cls: c, team: (i + j) % 4), 2 + i * 18, 2 + j * 18) }
            sheet.blit(art.character(look: Look(skin: i, hair: i, hairC: i, fit: i), cls: c, team: nil, undead: true), 2 + i * 18, 2 + 36)
        }
        for (i, n) in ["flag", "flag2", "base", "jail", "shrine", "shrine_done"].enumerated() { sheet.blit(art.sprite(n, team: i % 4), 96 + (i % 6) * 17, 2 + (i / 6) * 18) }
        for (i, n) in ["bomb", "wire", "cutters", "medkit", "shield", "cloak", "radar", "decoy", "antidote", "crate", "cache", "heart"].enumerated() { sheet.blit(art.sprite(n), 2 + i * 14, 58) }
        for (i, n) in ["coin", "key", "ring", "gem", "scroll", "skull", "idol", "feather", "shell", "mask", "orb", "rune"].enumerated() {
            for r in 0..<3 { sheet.blit(art.sprite(n, rar: [0, 2, 4][r]), 2 + i * 14, 74 + r * 14) }
        }
        for i in 0..<13 { for r in 0..<2 { sheet.blit(art.spirit(seed: 1000 + i * 7 + r * 131, rar: (i + r) % 5), 2 + i * 15, 118 + r * 16) } }
        PNG.save(sheet, "sprites", scale: 4)
    }

    func renderMap(_ name: String, setupName: String, viewName: String, theme: String, headingUp: Bool) throws -> Bitmap {
        let setup: Setup = try fixture(setupName)
        let v: GameView = try fixture(viewName)
        let r = MapRenderer(theme: theme)
        r.resize(w: 131, h: 190)
        let centre = setup.field == nil ? v.me.pt : Pt.zero
        r.terrain = Terrain(centre: centre, size: setup.field.map { $0.radius * 2 + 120 } ?? 400, field: setup.field)
        var s = MapScene()
        s.field = setup.field
        s.view = v
        s.me = MapScene.Player(pos: v.me.pt, heading: 250, sprite: Art.shared.character(look: Look(skin: 1, hair: 2, hairC: 3, fit: 4), cls: v.me.cls, team: v.mode == "ctf" ? v.me.team : nil), ghost: false, carrying: v.me.carrying)
        s.reach = setup.rules.tagR ?? setup.rules.biteR
        s.now = 12.3
        if let f = setup.field, !headingUp { r.fit(f) } else {
            r.cam.x = v.me.x; r.cam.y = v.me.y; r.cam.rot = headingUp ? 250 : 0; r.cam.mpp = 0.55; r.cam.anchorY = 0.6
        }
        if viewName == "ctf_view" { s.aim = MapScene.Aim(brg: 250, range: 20, r: 9); r.boom(Boom(x: 0, y: 20, r: 9), now: 12.0) }
        let b = r.draw(s)
        PNG.save(b, name)
        return b
    }

    func testMapDrawsFieldPlayersAndThings() throws {
        let over = try renderMap("map_ctf_field", setupName: "ctf_setup", viewName: "ctf_view", theme: "realm", headingUp: false)
        let near = try renderMap("map_ctf_play", setupName: "ctf_setup", viewName: "ctf_view", theme: "realm", headingUp: true)
        _ = try renderMap("map_ctf_neon", setupName: "ctf_setup", viewName: "ctf_view", theme: "neon", headingUp: true)
        _ = try renderMap("map_zombie", setupName: "zombie_setup", viewName: "zombie_view", theme: "waste", headingUp: false)
        _ = try renderMap("map_wander", setupName: "wander_setup", viewName: "wander_view", theme: "realm", headingUp: false)
        // The whole-field view shows both teams' tints; the close view is centred on the player.
        let art = Art.shared
        XCTAssertGreaterThan(Set(over.px).count, 20)
        XCTAssertTrue(over.px.contains(art.color("W")), "the boundary wall should be visible")
        XCTAssertTrue(near.px.contains(art.color("K")), "sprites have outlines")
        XCTAssertEqual(over.w, 131)
    }

    func testMapScreenAndFieldCoordinatesRoundTrip() throws {
        let r = MapRenderer()
        r.resize(w: 120, h: 200)
        r.cam.x = 10; r.cam.y = -5; r.cam.rot = 35; r.cam.mpp = 0.7; r.cam.anchorY = 0.6
        let p = Pt(x: 22, y: 14)
        let s = r.toScreen(p)
        let back = r.toWorld(u: Double(s.x) / 120, v: Double(s.y) / 200)
        XCTAssertEqual(back.x, p.x, accuracy: 0.8)
        XCTAssertEqual(back.y, p.y, accuracy: 0.8)
        // Heading-up: something straight ahead is drawn straight above the player.
        let ahead = r.toScreen(Geo.move(Pt(x: 10, y: -5), 35, 30))
        XCTAssertEqual(ahead.x, 60)
        XCTAssertLessThan(ahead.y, 120)
    }

    func testScannerShowsBeamsInTheirDirection() throws {
        let v: GameView = try fixture("wander_view")
        let sc = ScannerRenderer(theme: "realm")
        sc.resize(w: 131, h: 190)
        let strongest = try XCTUnwrap(v.scan.max { $0.sig < $1.sig })
        let (img, reading) = sc.draw(heading: strongest.brg, scan: v.scan, now: 3.2)
        PNG.save(img, "scanner_wander")
        XCTAssertEqual(reading.mid?.id, strongest.id)
        let plain = ScannerRenderer.read(heading: strongest.brg, scan: v.scan)
        XCTAssertEqual(plain.mid?.id, reading.mid?.id)
        XCTAssertEqual(plain.left, reading.left)
        XCTAssertEqual(plain.right, reading.right)
        let (_, away) = sc.draw(heading: strongest.brg + 180, scan: v.scan, now: 3.2)
        XCTAssertNotEqual(away.mid?.id, strongest.id)
        XCTAssertEqual(away.left + away.right + v.scan.filter { abs(Geo.angDiff(strongest.brg + 180, $0.brg)) <= ScannerRenderer.fov / 2 }.count, v.scan.count)
        let c: GameView = try fixture("ctf_view")
        let ctf = ScannerRenderer(theme: "neon")
        ctf.resize(w: 131, h: 190)
        let known = try XCTUnwrap(c.scan.first { $0.kind != nil } ?? c.scan.first)
        PNG.save(ctf.draw(heading: known.brg + 8, scan: c.scan, now: 1).0, "scanner_ctf_neon")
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
        var shots = 0, sawEnemyLand = false, threw = false
        for step in 0..<(8 * 60 * 5) {
            try s.tick(0.2)
            guard let v = s.view else { continue }
            if v.phase == "over" { break }
            if v.phase == "play" {
                autopilot(s, &w, dt: 0.2)
                if step == 40 { XCTAssertFalse(v.pack.isEmpty, "boot camp should hand out a kit"); s.use("bomb"); XCTAssertNotNil(s.aimRange) }
                if step == 45 { PNG.save(s.mapFrame(w: 131, h: 230), "session_aim"); s.throwBomb(); threw = true }
                if v.me.zone == 1 && !sawEnemyLand { sawEnemyLand = true; PNG.save(s.mapFrame(w: 131, h: 230), "session_enemy_land") }
                if v.me.carrying >= 0 && shots == 0 { shots = 1; PNG.save(s.mapFrame(w: 131, h: 230), "session_carrying") }
            }
        }
        let v = try XCTUnwrap(s.view)
        print("session game: phase \(v.phase) t \(Int(v.t)) score \(v.score) events \(Set(said).sorted())")
        XCTAssertTrue(threw && said.contains("thrown"), "the bomb should have been thrown")
        XCTAssertTrue(sawEnemyLand, "following the arrow should lead onto enemy land")
        XCTAssertEqual(v.phase, "over")
        s.wide = true
        PNG.save(s.mapFrame(w: 131, h: 230), "session_over_wide")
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
        for i in 0..<(4 * 60 * 5) {
            try z.tick(0.2)
            if z.over { break }
            // Run in a wide circle and shove whenever something is on top of us.
            w.forward = 1; w.turn = 0.12; w.step(0.2)
            if let f = z.setup.field, !f.contains(w.pos) { w.pos = .zero }
            z.place(w.pos, heading: w.heading)
            if z.view?.threat == 3 { z.strike() }
            if i == 300 { PNG.save(z.mapFrame(w: 131, h: 230), "session_zombie") }
        }
        XCTAssertTrue(z.over, "a two-minute game should have ended")
        XCTAssertNotNil(try z.finish(into: profile))
        XCTAssertEqual(profile.view.totals["games"], 1)

        let ws = try GameSession.wander(rules: rules, catalog: cat, at: park, profile: profile, day: 20000)
        XCTAssertTrue(ws.isWander)
        var ww = Walker(pos: .zero, heading: 30)
        ww.speed = 3
        var took = 0
        for i in 0..<1500 {
            try ws.tick(0.2)
            guard let v = ws.view else { continue }
            // Head for the strongest signal, and take whatever comes within reach.
            if let near = v.scan.first(where: { $0.near }) { ws.take(near.id); took += 1 }
            if let best = v.scan.max(by: { $0.sig < $1.sig }) { ww.heading = best.brg }
            ww.forward = 1; ww.step(0.2)
            ws.place(ww.pos, heading: ww.heading)
            if i == 200 { PNG.save(ws.mapFrame(w: 131, h: 230), "session_wander"); PNG.save(ws.scanFrame(w: 131, h: 230).0, "session_wander_scan") }
        }
        XCTAssertGreaterThan(took, 0, "five minutes of wandering should find something")
        let got = try XCTUnwrap(try ws.bankWander(into: profile))
        XCTAssertGreaterThan(got.total, 0)
        XCTAssertNotNil(profile.json["wander"] as? [String: Any], "what was found should be saved")
        XCTAssertGreaterThan(profile.view.codex.count + profile.view.spirits.count, 0)
    }

    func testMenuArt() {
        for m in ["ctf", "zombie", "wander"] {
            let b = Poster.label(m)
            XCTAssertEqual(b.w, Poster.labelW)
            XCTAssertGreaterThan(Set(b.px).count, 8)
            PNG.save(b, "label_\(m)", scale: 6)
        }
        PNG.save(Poster.icon(), "icon", scale: 32)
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
