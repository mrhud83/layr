import CoreLocation
import GameCore
import SwiftUI

/// The whole app's state: who the player is, what they last set up, and which screen is showing.
final class AppModel: ObservableObject {
    enum Screen: Equatable { case title, creator, safety, setup, field, play, journal }

    @Published var screen: Screen = .title
    @Published var profile: ProfileView
    @Published var config: GameConfig
    /// The middle of the playing field. nil until the captain (or the GPS) has put it somewhere.
    @Published var origin: LatLng?
    @Published var play: PlayModel?
    @Published var trouble: String?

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

    var level: Level {
        (try? rules.call("level", ["xp": profile.xp])) ?? Level(lv: 1, into: 0, need: 100, rank: "")
    }
    var sprite: Bitmap { Art.shared.character(look: profile.look, cls: profile.cls, team: nil) }

    // MARK: moving between screens

    func pick(_ mode: String) {
        if !store.hasCharacter { pending = mode; screen = .creator; return }
        // The safety notes are shown once, before the first game.
        if !UserDefaults.standard.bool(forKey: "safetySeen") { pending = mode; screen = .safety; return }
        config.mode = mode
        if mode == "zombie" && config.theme == "realm" { config.theme = "waste" }
        location.ask()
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
        screen = .title
    }
    func again() {
        play?.end()
        play = nil
        saveProfile()
        start()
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
        case "play-ctf", "scan-ctf", "over-ctf":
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
}
