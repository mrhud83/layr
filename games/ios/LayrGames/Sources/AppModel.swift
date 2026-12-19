import CoreLocation
import GameCore
import SwiftUI

/// The whole app's state: who the player is, what they last set up, and which screen is showing.
final class AppModel: ObservableObject {
    enum Screen: Equatable { case title, creator, safety, setup, field, play, journal, join, lobby }

    @Published var screen: Screen = .title
    @Published var profile: ProfileView
    @Published var config: GameConfig
    /// The middle of the playing field. nil until the captain (or the GPS) has put it somewhere.
    @Published var origin: LatLng?
    @Published var play: PlayModel?
    @Published var trouble: String?
    /// The shared game this phone is in, from the lobby until it leaves.
    @Published var room: RoomModel?
    /// On the setup screen: set this game up for friends to join rather than to play alone.
    @Published var friends = false
    /// What the join screen has to say about the last try.
    @Published var joinNote: String?
    @Published var mapLook: MapLook { didSet { UserDefaults.standard.set(mapLook.rawValue, forKey: "mapLook") } }
    /// Where the game server is. Typed in once; a build can also carry one (see Config.xcconfig).
    @Published var server: String { didSet { if canSave { UserDefaults.standard.set(server, forKey: "server") } } }
    var demoCode: String?

    let rules: RulesEngine
    let catalog: Catalog
    let store: Profile
    let location = LocationService()
    let sound = Sound()

    /// Somewhere to stand when practising with no GPS at all.
    static let practiceGround = LatLng(lat: 40.7812, lng: -73.9665)

    private static var profileFile: URL {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("profile.json")
    }

    init() throws {
        rules = try RulesEngine()
        catalog = try rules.call("catalog")
        let args = ProcessInfo.processInfo.arguments
        // "-fresh" starts from an empty profile without touching the saved one (used for screenshots).
        store = try Profile.load(from: args.contains("-fresh") ? nil : AppModel.profileFile, rules: rules)
        profile = store.view
        if let d = UserDefaults.standard.data(forKey: "config"), let c = try? JSONDecoder().decode(GameConfig.self, from: d) { config = c } else { config = GameConfig() }
        mapLook = MapLook(rawValue: UserDefaults.standard.string(forKey: "mapLook") ?? "") ?? .satellite
        let built = (Bundle.main.object(forInfoDictionaryKey: "LayrGameServer") as? String) ?? ""
        server = args.contains("-fresh") ? built : UserDefaults.standard.string(forKey: "server") ?? built
        sound.effects = !UserDefaults.standard.bool(forKey: "muteEffects")
        sound.voice = !UserDefaults.standard.bool(forKey: "muteVoice")
        Demo.apply(args, to: self)
    }

    // MARK: saving

    var canSave = !ProcessInfo.processInfo.arguments.contains("-fresh")
    func saveProfile() {
        profile = store.view
        if canSave { store.save(to: AppModel.profileFile) }
    }
    func saveConfig() {
        if canSave, let d = try? JSONEncoder().encode(config) { UserDefaults.standard.set(d, forKey: "config") }
    }
    func setSound(effects: Bool, voice: Bool) {
        sound.effects = effects; sound.voice = voice
        UserDefaults.standard.set(!effects, forKey: "muteEffects")
        UserDefaults.standard.set(!voice, forKey: "muteVoice")
        objectWillChange.send()
    }

    /// A long random name this phone keeps, so the game server knows it again after a dropped
    /// connection. It never leaves the phone except to the game server.
    var phoneKey: String {
        if let k = UserDefaults.standard.string(forKey: "phoneKey"), k.count >= 16 { return k }
        let k = UUID().uuidString + UUID().uuidString
        UserDefaults.standard.set(k, forKey: "phoneKey")
        return k
    }

    var level: Level {
        (try? rules.call("level", ["xp": profile.xp])) ?? Level(lv: 1, into: 0, need: 100, rank: "")
    }

    // MARK: moving between screens

    func pick(_ mode: String) {
        if !store.hasCharacter { pending = mode; screen = .creator; return }
        // The safety notes are shown once, before the first game.
        if !UserDefaults.standard.bool(forKey: "safetySeen") { pending = mode; screen = .safety; return }
        location.ask()
        if mode == "join" { joinNote = nil; screen = .join; return }
        config.mode = mode
        if mode == "zombie" && config.theme == "realm" { config.theme = "waste" }
        screen = .setup
    }
    func agreeToSafety() {
        UserDefaults.standard.set(true, forKey: "safetySeen")
        let m = pending ?? "ctf"
        pending = nil
        pick(m)
    }
    /// The game the player was heading for when they were sent to make a character first.
    var pending: String?

    func saveCharacter(name: String, cls: String, look: Look) {
        store.set(name: name.trimmingCharacters(in: .whitespaces), cls: cls, look: look)
        saveProfile()
        if let m = pending { pending = nil; pick(m) } else { screen = .title }
    }

    // MARK: the field

    var me: LatLng? { location.fix.map { LatLng(lat: $0.coordinate.latitude, lng: $0.coordinate.longitude) } }

    func field(at o: LatLng) -> Field? {
        try? rules.call("field", ["spec": config.fieldSpec(origin: o, catalog: catalog).json])
    }
    /// Lay the field out from where the player stands: their own base under their feet in
    /// Capture the Flag, the middle of the field in Zombie.
    func fieldFrom(_ here: LatLng) -> LatLng {
        guard config.mode == "ctf", let f = field(at: here), let b = f.bases.first else { return here }
        return Geo.toLatLng(here, Pt(x: -b.x, y: -b.y))
    }
    /// The field to play on: the captain's placement if there is one, else laid out from here.
    func resolvedOrigin() -> LatLng? {
        if let o = origin { return o }
        if config.practice { return AppModel.practiceGround }
        return me.map(fieldFrom)
    }

    // MARK: starting and ending games

    func start() {
        trouble = nil
        saveConfig()
        do {
            let s: GameSession
            if config.mode == "wander" {
                guard let at = config.practice ? (me ?? AppModel.practiceGround) : me else { trouble = "Waiting for GPS"; return }
                s = try GameSession.wander(rules: rules, catalog: catalog, at: at, profile: store)
            } else {
                // No field placed by hand: it stretches away from the player in the direction they face.
                if origin == nil && !config.practice && config.mode == "ctf" { config.rot = Geo.norm360(location.heading + 180) }
                guard let o = resolvedOrigin() else { trouble = "Waiting for GPS"; return }
                s = try GameSession.start(rules: rules, catalog: catalog, config: config, origin: o, player: profile, countdown: config.practice ? 3 : 10)
            }
            let p = PlayModel(session: s, app: self, practice: config.practice)
            play = p
            screen = .play
            p.begin()
        } catch {
            trouble = "\(error)"
        }
    }
    func leaveGame() {
        play?.end()
        play = nil
        saveProfile()
        room?.leave()
        room = nil
        screen = .title
    }
    func again() {
        play?.end()
        play = nil
        saveProfile()
        start()
    }

    // MARK: playing with friends

    /// The captain's setup in the form the server takes it, with the field fixed where it now lies.
    private func sharedConfig(bots: [Int]) -> [String: Any]? {
        if origin == nil && !config.practice && config.mode == "ctf" { config.rot = Geo.norm360(location.heading + 180) }
        guard let o = resolvedOrigin() else { return nil }
        origin = o
        let sides = config.mode == "zombie" ? 2 : config.teams
        let b = (0..<sides).map { bots.indices.contains($0) ? bots[$0] : 0 }
        return config.roomConfig(origin: o, catalog: catalog, bots: b)
    }

    /// Open a lobby for the game on the setup screen.
    func host() {
        trouble = nil
        saveConfig()
        guard !RoomClient.tidy(server: server).isEmpty else { trouble = "Type in your game server's address first."; return }
        guard let c = sharedConfig(bots: []) else { trouble = "Waiting for GPS"; return }
        room = RoomModel.host(app: self, server: server, config: c)
        screen = .lobby
    }
    func join(_ code: String) {
        joinNote = nil
        room = RoomModel.join(app: self, server: server, code: code)
        screen = .lobby
    }
    /// Out of the lobby (or out of a try at getting in).
    func leaveRoom() {
        let wasHosting = room?.hosting ?? false
        room?.leave()
        room = nil
        screen = wasHosting ? .setup : .join
    }
    /// The captain goes back to the setup screen with the lobby still open behind them.
    func changeSharedGame() {
        guard let c = room?.lobby?.config else { return }
        config.mode = c.mode; config.theme = c.theme; config.diff = c.diff; config.practice = c.practice
        origin = c.field.origin
        friends = true
        trouble = nil
        screen = .setup
    }
    /// ...and returns with whatever they changed.
    func returnToLobby() {
        guard let r = room else { return }
        saveConfig()
        let had = r.lobby?.config?.bots ?? []
        if let c = sharedConfig(bots: had) { r.send(config: c) }
        screen = .lobby
    }
    /// The server has started a game: go and play it.
    func enterSharedGame() {
        guard let r = room, let s = GameSession.shared(room: r.client, catalog: catalog, player: profile) else { return }
        play?.end()
        let p = PlayModel(session: s, app: self, practice: s.setup.practice ?? false, room: r)
        play = p
        screen = .play
        p.begin()
    }
    /// The captain has taken everyone back to the lobby.
    func backToLobby() {
        play?.end()
        play = nil
        saveProfile()
        screen = .lobby
    }
    /// The game is over for this phone and not by its own choice.
    func roomEnded(_ why: String) {
        play?.end()
        play = nil
        saveProfile()
        room?.leave()
        room = nil
        joinNote = why
        screen = .join
    }
}

/// Launch arguments that jump straight to a screen, so each one can be photographed by a build machine.
/// Example: -fresh -demo play-ctf
enum Demo {
    static func apply(_ args: [String], to app: AppModel) {
        guard let i = args.firstIndex(of: "-demo"), i + 1 < args.count else { return }
        let what = args[i + 1]
        app.store.set(name: "MIKE", cls: "tinker", look: Look(skin: 2, hair: 3, hairC: 1, fit: 4))
        app.profile = app.store.view
        app.config = GameConfig()
        app.config.practice = true
        switch what {
        case "creator": app.screen = .creator
        case "safety": app.screen = .safety
        case "setup-ctf": app.config.mode = "ctf"; app.screen = .setup
        case "setup-zombie": app.config.mode = "zombie"; app.config.theme = "waste"; app.screen = .setup
        case "field": app.config.mode = "ctf"; app.origin = AppModel.practiceGround; app.screen = .field
        case "journal": app.screen = .journal
        case "join": app.server = "layr-games.example.workers.dev"; app.demoCode = "KTMRB"; app.screen = .join
        case "lobby":
            app.config.mode = "ctf"; app.config.depth = "deep"; app.config.practice = false
            app.origin = AppModel.practiceGround
            if let text = Demo.lobby(app) { app.room = RoomModel.canned(app: app, lobby: text); app.screen = .lobby }
        case "play-ctf", "scan-ctf", "over-ctf", "item-ctf":
            app.config.mode = "ctf"; app.config.depth = "deep"; app.config.diff = "training"; app.config.allies = 1
            if what == "over-ctf" { app.config.capsToWin = 1 }
            app.start()
            app.play?.demo = what
        case "play-zombie":
            app.config.mode = "zombie"; app.config.theme = "waste"; app.config.diff = "easy"
            app.start()
            app.play?.demo = what
        case "play-wander", "scan-wander":
            app.config.mode = "wander"
            app.start()
            app.play?.demo = what
        default: break
        }
    }

    /// A lobby as the server would describe it, for the lobby screenshot.
    static func lobby(_ app: AppModel) -> String? {
        guard let o = app.origin, let field = app.field(at: o),
              let fd = try? JSONEncoder().encode(field), let fj = try? JSONSerialization.jsonObject(with: fd) else { return nil }
        func player(_ id: String, _ name: String, _ cls: String, _ team: Int, _ look: [Int], on: Bool = true) -> [String: Any] {
            ["id": id, "name": name, "cls": cls, "team": team, "on": on, "waiting": false,
             "look": ["skin": look[0], "hair": look[1], "hairC": look[2], "fit": look[3]]]
        }
        let m: [String: Any] = [
            "t": "lobby", "v": 1, "code": "KTMRB", "you": "p1", "captain": "p1", "state": "lobby",
            "players": [player("p1", "MIKE", "tinker", 0, [2, 3, 1, 4]), player("p2", "ADA", "scout", 1, [1, 0, 3, 2]),
                        player("p3", "BO", "guard", 0, [3, 2, 0, 1]), player("p4", "INES", "striker", 1, [0, 4, 2, 3], on: false)],
            "config": app.config.roomConfig(origin: o, catalog: app.catalog, bots: [0, 1]),
            "field": fj,
        ]
        guard let d = try? JSONSerialization.data(withJSONObject: m) else { return nil }
        return String(decoding: d, as: UTF8.self)
    }
}
