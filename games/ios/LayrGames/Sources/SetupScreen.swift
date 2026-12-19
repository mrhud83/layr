import GameCore
import SwiftUI

/// The captain's table: how hard, which world, which rules, and where the field lies.
struct SetupScreen: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var location: LocationService

    private var cfg: Binding<GameConfig> { $app.config }
    private var mode: String { app.config.mode }
    private var diff: DifficultyInfo { app.catalog.difficulty.first { $0.id == app.config.diff } ?? app.catalog.difficulty[0] }

    var body: some View {
        VStack(spacing: 0) {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    TopBar(title: GameCard.name(mode)) { app.saveConfig(); app.screen = .title }
                    if mode == "wander" { wanderPanel } else {
                        difficultyPanel
                        eraPanel
                        if mode == "ctf" { ctfPanels } else { zombiePanels }
                        fieldPanel
                    }
                    practicePanel
                }
                .padding(16)
            }
            startBar
        }
    }

    // MARK: panels

    private var difficultyPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("HOW HARD")
                Choice(options: app.catalog.difficulty.map { ($0.id, $0.label.uppercased()) }, pick: cfg.diff)
                Text(diffLine).font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
    }
    private var diffLine: String {
        switch app.config.diff {
        case "training": return "Slow, sleepy opponents. In the full game you start with one of every tool to try."
        case "easy": return "Opponents react late and give up the chase early."
        case "normal": return "A fair fight."
        case "hard": return "They move faster than a walk and notice you from far off."
        default: return "They run. They see everything. Bring friends."
        }
    }

    private var eraPanel: some View {
        let t = app.catalog.theme(app.config.theme)
        return Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("WORLD")
                Choice(options: app.catalog.themes.map { ($0.id, $0.name.uppercased()) }, pick: cfg.theme)
                Text(t.tag).font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                if mode == "ctf" {
                    HStack(spacing: 10) {
                        ForEach(0..<min(app.config.teams, t.teams.count), id: \.self) { k in
                            HStack(spacing: 4) {
                                Diamond().fill(Pal.team(k)).frame(width: 10, height: 10)
                                Text(t.teams[k].uppercased()).font(.display(10)).foregroundStyle(Pal.bone)
                            }
                        }
                    }
                }
            }
        }
    }

    @ViewBuilder private var ctfPanels: some View {
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("GAME")
                Choice(options: [("quick", "QUICK PLAY"), ("deep", "FULL GAME")], pick: cfg.depth)
                Text(app.config.depth == "quick"
                     ? "Pure tag. Take their flag, bring it home. Get caught on their land and you sit out."
                     : "Adds health, battles, enemy fire near their flag, and tools to find: bombs, fences, cloaks and more.")
                    .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("SIDES")
                Dial(label: "Territories", value: cfg.teams, range: 2...4)
                Dial(label: "Computer allies", value: cfg.allies, range: 0...5)
                Dial(label: "Rivals per side", value: rivals, range: 1...8)
            }
        }
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("CAPTAIN'S RULES")
                Text("When you are caught").font(.text(16)).foregroundStyle(Pal.bone)
                Choice(options: [("jail", "GO TO JAIL"), ("home", "WALK HOME")], pick: cfg.capture)
                Text(app.config.capture == "jail"
                     ? "Walk to the jail. Your time only starts once you are standing in it."
                     : "Walk back to your own base and wait there before rejoining.")
                    .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                Dial(label: "Time served", value: cfg.jailTime, range: 15...180, step: 15, unit: "s")
                Dial(label: "Flags to win", value: cfg.capsToWin, range: 1...9)
                Dial(label: "Game length", value: cfg.minutes, range: 5...60, step: 5, unit: "m")
                if app.config.capture == "jail" {
                    Toggle(isOn: cfg.jailbreak) { Text("Jailbreaks: a free teammate reaching the jail lets everyone out").font(.text(15)).foregroundStyle(Pal.bone) }
                        .tint(Pal.gold)
                }
            }
        }
    }

    @ViewBuilder private var zombiePanels: some View {
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("YOUR SIDE")
                Choice(options: [("survivor", "SURVIVOR"), ("hunter", "HUNTER")], pick: cfg.role)
                Text(app.config.role == "survivor"
                     ? "Stay alive until rescue. Scavenge radio parts to bring it sooner. You can shove, but not often."
                     : "You are the horde. Get within reach to bite. The bitten turn and join you.")
                    .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                Dial(label: app.config.role == "survivor" ? "Hunters at the start" : "Survivors to catch", value: rivals, range: 1...12)
                Dial(label: app.config.role == "survivor" ? "Survivors with you" : "Hunters with you", value: cfg.allies, range: 0...8)
            }
        }
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("CAPTAIN'S RULES")
                Dial(label: "Rescue arrives in", value: cfg.surviveMinutes, range: 2...30, unit: "m")
                Text("A bite").font(.text(16)).foregroundStyle(Pal.bone)
                Choice(options: [("timer", "TURNS YOU SLOWLY"), ("instant", "TURNS YOU AT ONCE")], pick: cfg.infect)
                Text(app.config.infect == "timer" ? "You have under a minute to find an antidote." : "No second chances.")
                    .font(.text(15)).foregroundStyle(Pal.dim)
            }
        }
    }

    /// Rivals follow the difficulty until the captain picks a number.
    private var rivals: Binding<Int> {
        Binding(
            get: { app.config.rivals ?? (mode == "ctf" ? diff.rivals : app.config.role == "hunter" ? 4 : diff.horde) },
            set: { app.config.rivals = $0 }
        )
    }

    private var fieldPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("FIELD")
                Choice(options: app.catalog.sizes.map { ($0.id, "\($0.id)\n\(Int($0.w)) x \(Int($0.h)) m") }, pick: cfg.size)
                Choice(options: [("rect", "RECTANGLE"), ("round", "ROUND")], pick: cfg.shape)
                Text(fieldLine).font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                Button("PLACE IT ON THE MAP") {
                    if app.origin == nil { app.origin = app.resolvedOrigin() ?? AppModel.practiceGround }
                    app.screen = .field
                }
                .buttonStyle(KeyStyle.quiet.asWide())
                if app.origin != nil {
                    Button("FORGET THAT, USE WHERE I STAND") { app.origin = nil; clearSpots() }.buttonStyle(KeyStyle.quiet.asWide())
                }
            }
        }
        .onChange(of: app.config.size) { _, _ in clearSpots() }
        .onChange(of: app.config.shape) { _, _ in clearSpots() }
        .onChange(of: app.config.teams) { _, _ in clearSpots() }
    }
    private func clearSpots() { app.config.bases = nil; app.config.jail = nil }
    private var fieldLine: String {
        if app.origin != nil { return "The field is where you put it on the map. Leave the field and you are sent to jail." }
        if mode == "ctf" { return "Unless you place it, the field is laid out when you press start: your base under your feet, the field stretching away in the direction you are facing." }
        return "Unless you place it, the field is centred on where you stand."
    }

    private var wanderPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 10) {
                HStack(spacing: 14) {
                    Slot(symbol: "seal.fill", tint: Pal.rarity(4), size: 54)
                    Slot(symbol: "sparkle", tint: Pal.rarity(3), size: 54)
                    Slot(symbol: "mappin", tint: Pal.bone, size: 54)
                }
                Text("No teams, no clock. The world around you is seeded with relics, wandering spirits and waystones, different on every street.")
                    .font(.text(16)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                Text("Relics stay where they are until you take them. Spirits and caches change every day. Three small quests are set each morning.")
                    .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                Text("Open the scanner and turn on the spot to find what is near. You must walk right up to something to take it.")
                    .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var practicePanel: some View {
        Panel(fill: Pal.ink, edge: Pal.steel) {
            Toggle(isOn: cfg.practice) {
                VStack(alignment: .leading, spacing: 4) {
                    Text("PRACTICE AT MY DESK").font(.display(15)).tracking(1.5).foregroundStyle(Pal.bone)
                    Text("Walk with on-screen arrows instead of your legs. For learning the game, not for playing it.")
                        .font(.text(14)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                }
            }
            .tint(Pal.gold)
        }
    }

    // MARK: start

    private var ready: Bool { app.config.practice || location.fix != nil }
    private var gpsLine: String? {
        if app.config.practice { return nil }
        if location.refused { return "Location is switched off for Layr Games. Turn it on in Settings, or practise at your desk." }
        guard let f = location.fix else { return "Finding you... step outside if you are indoors." }
        return f.horizontalAccuracy > 25 ? "GPS is weak here (within \(Int(f.horizontalAccuracy)) m). Open sky helps." : nil
    }

    private var startBar: some View {
        VStack(spacing: 8) {
            if let g = gpsLine { Text(g).font(.text(14)).foregroundStyle(Pal.gold).frame(maxWidth: .infinity, alignment: .leading) }
            if let t = app.trouble { Text(t).font(.text(14)).foregroundStyle(Pal.red).frame(maxWidth: .infinity, alignment: .leading) }
            Button(mode == "wander" ? "START WALKING" : "START") { app.start() }
                .buttonStyle(KeyStyle.gold.asWide().sized(14))
                .disabled(!ready)
                .opacity(ready ? 1 : 0.4)
        }
        .padding(.horizontal, 16)
        .padding(.top, 10)
        .padding(.bottom, 8)
        .background(Pal.ink.opacity(0.92))
        .overlay(alignment: .top) { Rectangle().fill(Pal.goldLine).frame(height: 1) }
    }
}
