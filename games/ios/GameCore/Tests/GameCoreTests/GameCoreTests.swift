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
