import Foundation

// Playing with friends. A shared game lives on the game server (games/server); every phone in it
// keeps one connection open. This file is the phone's half of that conversation, with no
// networking in it: the app hands it the text that arrives and sends the text it produces.

public struct LobbyPlayer: Codable, Equatable, Identifiable {
    public var id: String
    public var name: String
    public var cls: String
    public var look: Look
    public var team: Int
    public var on: Bool            // connected right now
    public var waiting: Bool       // arrived mid-game: joins the next one
}

/// What the captain chose, as the server holds it.
public struct RoomConfig: Codable, Equatable {
    public var mode: String
    public var theme: String
    public var diff: String
    public var rules: RuleBook
    public var field: FieldSpec
    public var bots: [Int]         // computer players on each side
    public var practice: Bool      // everyone walks with the thumb stick instead of GPS
}

/// The waiting room: who is here, on which side, and what the captain has set up.
public struct Lobby: Codable, Equatable {
    public var code: String
    public var you: String
    public var captain: String?
    public var state: String       // "lobby", "play" or "over"
    public var players: [LobbyPlayer]
    public var config: RoomConfig?
    public var field: Field?

    public var me: LobbyPlayer? { players.first { $0.id == you } }
    public var iAmCaptain: Bool { captain == you }
    /// How many sides there are to choose between.
    public var sides: Int { config.map { $0.mode == "zombie" ? 2 : max(2, $0.field.teams) } ?? 2 }
}

/// Whatever carries text to the server. The app's socket is one; tests use another.
public protocol RoomWire: AnyObject {
    func send(_ text: String)
}

/// One phone's seat in a shared game. It keeps the latest lobby and the latest view the server
/// sent, and it answers the same calls the rules on the phone answer, so a GameSession can run
/// on top of it without knowing the game is somewhere else.
public final class RoomClient: RulesBackend {
    public static let protocolVersion = 1

    public private(set) var lobby: Lobby?
    /// The game being played. nil while everyone is in the lobby.
    public private(set) var setup: Setup?
    /// Goes up by one each time the server starts a game.
    public private(set) var games = 0
    public private(set) var online = false
    /// The last thing the server refused, in words fit to show.
    public private(set) var problem: String?
    public private(set) var problemCode: String?
    /// The server has closed this seat (the player left, or was dropped).
    public private(set) var closed = false
    /// Called after anything above changes.
    public var onChange: (() -> Void)?
    public weak var wire: RoomWire?

    private let local: RulesBackend
    private let key: String
    private var me: ProfileView
    private let now: () -> Double
    private var setupJSON: [String: Any]?
    private var configJSON: [String: Any]?
    private var latest: [String: Any]?
    private var unseen: [Any] = []           // events that arrived since the session last asked
    private var sentAt = -100.0
    private var sentPos: Pt?

    /// `key` is a long random string this phone keeps: it is how the server knows the same
    /// phone when it reconnects. `local` is the rules on the phone, used for everything that
    /// is not the shared game itself (the catalog, levels, rewards).
    public init(local: RulesBackend, key: String, me: ProfileView, now: @escaping () -> Double = { Date().timeIntervalSinceReferenceDate }) {
        self.local = local; self.key = key; self.me = me; self.now = now
    }

    /// True once a game has started and its first view has arrived.
    public var inGame: Bool { setup != nil && latest != nil }

    // MARK: addresses

    /// Tidy what someone typed into the code box: letters only, capitals, five of them.
    public static func tidy(code: String) -> String {
        String(code.uppercased().filter { $0.isLetter && $0.isASCII }.prefix(5))
    }
    /// Tidy a server address: no spaces, https unless something else was typed, no trailing slash.
    public static func tidy(server: String) -> String {
        var s = server.trimmingCharacters(in: .whitespacesAndNewlines)
        if s.isEmpty { return "" }
        if !s.contains("://") { s = "https://" + s }
        while s.hasSuffix("/") { s.removeLast() }
        return s
    }
    public static func newGameURL(server: String) -> URL? { URL(string: tidy(server: server) + "/new") }
    /// Asks whether a game with this code is open.
    public static func checkURL(server: String, code: String) -> URL? {
        let c = tidy(code: code)
        return c.count == 5 ? URL(string: tidy(server: server) + "/check/" + c) : nil
    }
    public static func socketURL(server: String, code: String) -> URL? {
        let s = tidy(server: server)
        guard s.hasPrefix("http") else { return nil }
        return URL(string: "ws" + s.dropFirst(4) + "/room/" + tidy(code: code))
    }

    // MARK: the connection

    /// The socket has opened: say who this is.
    public func connected() {
        online = true
        say(["t": "hello", "v": RoomClient.protocolVersion, "key": key,
             "name": me.name.isEmpty ? "Player" : me.name, "cls": me.cls,
             "look": ["skin": me.look.skin, "hair": me.look.hair, "hairC": me.look.hairC, "fit": me.look.fit]])
        onChange?()
    }
    public func disconnected() {
        guard online else { return }
        online = false
        onChange?()
    }

    private func say(_ o: [String: Any]) {
        guard let d = try? JSONSerialization.data(withJSONObject: o) else { return }
        wire?.send(String(decoding: d, as: UTF8.self))
    }

    // MARK: the lobby

    public func set(config: [String: Any]) { say(["t": "config", "config": config]) }
    /// Captain only: change how many computer players each side has, leaving the rest alone.
    public func set(bots: [Int]) {
        guard var c = configJSON else { return }
        c["bots"] = bots
        set(config: c)
    }
    public func choose(team: Int) { say(["t": "team", "team": team]) }
    public func start() { problem = nil; say(["t": "start"]) }
    /// Captain only: stop the game now, as a draw.
    public func endGame() { say(["t": "end"]) }
    /// Captain only: take everyone back to the lobby.
    public func again() { say(["t": "again"]) }
    public func leave() { say(["t": "leave"]) }

    // MARK: what arrives

    public func receive(_ text: String) {
        guard let data = text.data(using: .utf8),
              let m = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let t = m["t"] as? String else { return }
        switch t {
        case "lobby":
            guard let l = try? JSONDecoder().decode(Lobby.self, from: data) else { return }
            lobby = l
            configJSON = m["config"] as? [String: Any]
            // Back in the lobby: whatever game there was is finished with.
            if l.state == "lobby" { setup = nil; setupJSON = nil; latest = nil; unseen = [] }
        case "setup":
            guard let s = m["setup"] as? [String: Any],
                  let d = try? JSONSerialization.data(withJSONObject: s),
                  let decoded = try? JSONDecoder().decode(Setup.self, from: d) else { return }
            // A setup that differs from the one in hand is a new game (one started while this
            // phone was out of touch).
            if setup != decoded { games += 1; latest = nil; unseen = []; sentPos = nil }
            setup = decoded; setupJSON = s
        case "view":
            guard setup != nil, let v = m["view"] as? [String: Any] else { return }
            latest = v
            if let ev = v["ev"] as? [Any] {
                unseen.append(contentsOf: ev)
                if unseen.count > 60 { unseen.removeFirst(unseen.count - 60) }
            }
        case "error":
            problem = m["text"] as? String ?? "The server refused that."
            problemCode = m["code"] as? String
        case "closed":
            closed = true
        default:
            return
        }
        onChange?()
    }

    // MARK: standing in for the rules

    public func raw(_ name: String, _ args: [String: Any]) throws -> Data {
        switch name {
        case "step":
            // The server moves the game on; here it is only a matter of handing over the latest
            // view, with each event given exactly once.
            guard var v = latest else { throw RulesError.badReply("waiting for the game") }
            v["ev"] = unseen
            unseen = []
            return try JSONSerialization.data(withJSONObject: v)
        case "pos":
            sendPosition(args)
            return Data("null".utf8)
        case "act":
            say(["t": "act", "a": args])
            return Data("null".utf8)
        case "stop":
            return Data("null".utf8)
        case "finish":
            var a = args
            if let s = setupJSON { a["setup"] = s }
            return try local.raw(name, a)
        default:
            return try local.raw(name, args)
        }
    }

    /// Positions go up when the player has moved a metre, and every few seconds regardless,
    /// never more than twice a second: enough for the game, light on the phone and the server.
    private func sendPosition(_ a: [String: Any]) {
        guard online, let x = a["x"] as? Double, let y = a["y"] as? Double else { return }
        let t = now(), p = Pt(x: x, y: y)
        let moved = sentPos.map { Geo.dist($0, p) >= 1 } ?? true
        guard t - sentAt >= 0.5, moved || t - sentAt >= 3 else { return }
        sentAt = t; sentPos = p
        var m = a
        m["t"] = "pos"
        say(m)
    }
}

public extension GameConfig {
    /// The captain's choices in the form the server takes them.
    func roomConfig(origin: LatLng, catalog: Catalog, bots: [Int]) -> [String: Any] {
        ["mode": mode, "theme": theme, "diff": diff, "rules": ruleChanges, "practice": practice,
         "field": fieldSpec(origin: origin, catalog: catalog).json, "bots": bots]
    }
}
