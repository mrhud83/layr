import GameCore
import SwiftUI

@main
struct LayrGamesApp: App {
    @StateObject private var boot = Boot()
    var body: some Scene {
        WindowGroup {
            if let app = boot.app {
                RootView().environmentObject(app)
            } else {
                Text(boot.error).font(.body).foregroundStyle(.white).padding().frame(maxWidth: .infinity, maxHeight: .infinity).background(Color.black)
            }
        }
    }
}

/// Starts the rules. If they cannot be loaded there is no game to show, only the reason.
final class Boot: ObservableObject {
    let app: AppModel?
    let error: String
    init() {
        do { app = try AppModel(); error = "" }
        catch let e { app = nil; error = "Layr Games could not start.\n\n\(e)" }
    }
}

struct RootView: View {
    @EnvironmentObject var app: AppModel
    var body: some View {
        ZStack {
            Backdrop()
            switch app.screen {
            case .title: TitleScreen()
            case .creator: CreatorScreen(profile: app.profile)
            case .safety: SafetyScreen()
            case .setup: SetupScreen(location: app.location)
            case .field: FieldScreen(location: app.location)
            case .journal: JournalScreen()
            case .join: JoinScreen()
            case .lobby:
                if let r = app.room { LobbyScreen(room: r) }
            case .play:
                if let p = app.play { PlayScreen(model: p) }
            }
        }
        .animation(.easeInOut(duration: 0.25), value: app.screen)
        .preferredColorScheme(.dark)
        .statusBarHidden(app.screen == .play)
    }
}

/// Shown once, before the first game.
struct SafetyScreen: View {
    @EnvironmentObject var app: AppModel
    private let points = [
        ("EYES UP", "The game talks to you and taps your hand so you do not need to watch the screen. Look where you are going, not at the phone."),
        ("PICK SAFE GROUND", "Play on open ground you are allowed to be on. No roads, water, drops, building sites or private land inside the field."),
        ("NO GAME IS WORTH IT", "If the game sends you somewhere you should not go, do not go. Stop for traffic, for other people and for anything that looks wrong."),
        ("YOUNGER PLAYERS", "An adult should choose the field and be there for the game."),
    ]
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                Text("BEFORE YOU PLAY").font(.display(24)).tracking(3).foregroundStyle(Pal.bone).padding(.top, 10)
                Rule()
                Panel {
                    VStack(alignment: .leading, spacing: 14) {
                        ForEach(Array(points.enumerated()), id: \.offset) { _, p in
                            VStack(alignment: .leading, spacing: 5) {
                                Caption(p.0)
                                Text(p.1).font(.text(16)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                            }
                        }
                    }
                }
                Button("I UNDERSTAND") { app.agreeToSafety() }.buttonStyle(KeyStyle.gold.asWide().sized(13))
                Button("BACK") { app.pending = nil; app.screen = .title }.buttonStyle(KeyStyle.quiet)
            }
            .padding(16)
        }
    }
}
