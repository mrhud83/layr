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
            Pal.ink.ignoresSafeArea()
            switch app.screen {
            case .title: TitleScreen()
            case .creator: CreatorScreen(profile: app.profile)
            case .setup: SetupScreen(location: app.location)
            case .field: FieldScreen(location: app.location)
            case .journal: JournalScreen()
            case .play:
                if let p = app.play { PlayScreen(model: p) }
            }
        }
        .preferredColorScheme(.dark)
        .statusBarHidden(app.screen == .play)
    }
}
