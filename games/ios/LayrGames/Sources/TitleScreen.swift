import GameCore
import MapKit
import SwiftUI

struct GameCard {
    let mode: String
    let name: String
    let line: String
    let symbol: String
    let tint: Color
    static let all = [
        GameCard(mode: "ctf", name: "Capture the Flag", line: "Steal their banner. Do not be caught on their land.", symbol: "flag.2.crossed.fill", tint: Color(hex: 0xc8443c)),
        GameCard(mode: "zombie", name: "Zombie Apocalypse", line: "Stay alive until rescue. Or join the hunt.", symbol: "moon.haze.fill", tint: Color(hex: 0x6fae5a)),
        GameCard(mode: "wander", name: "Wander", line: "Walk anywhere. Find what is hidden there.", symbol: "safari.fill", tint: Color(hex: 0x5f8fd8)),
    ]
    static func name(_ mode: String) -> String { all.first { $0.mode == mode }?.name ?? mode }
}

/// The front of the app: the world behind, who you are, and three games to choose from.
struct TitleScreen: View {
    @EnvironmentObject var app: AppModel
    @State private var shown = false

    var body: some View {
        ZStack {
            WorldBackdrop(centre: app.me ?? AppModel.practiceGround)
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    masthead
                    player
                    Caption("Choose your game")
                    ForEach(Array(GameCard.all.enumerated()), id: \.offset) { i, g in
                        Button { app.pick(g.mode) } label: { GameBanner(card: g) }
                            .buttonStyle(PressStyle())
                            .opacity(shown ? 1 : 0)
                            .offset(y: shown ? 0 : 18)
                            .animation(.easeOut(duration: 0.45).delay(0.12 + Double(i) * 0.09), value: shown)
                    }
                    Caption("With friends")
                    Button { app.pick("join") } label: {
                        GameBanner(card: GameCard(mode: "join", name: "Join a game", line: "A friend has opened a lobby. Type in their code.", symbol: "person.3.fill", tint: Pal.gold))
                    }
                    .buttonStyle(PressStyle())
                    Text("To open a lobby of your own, choose Capture the Flag or Zombie Apocalypse and pick With friends.")
                        .font(.text(13)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                }
                .padding(18)
            }
        }
        .onAppear { shown = true }
    }

    private var masthead: some View {
        VStack(spacing: 6) {
            Text("LAYR")
                .font(.display(64))
                .tracking(14)
                .foregroundStyle(Pal.goldLine)
                .shadow(color: Pal.gold.opacity(0.5), radius: 18)
                .shadow(color: .black, radius: 2, y: 2)
            Rule()
            Text("THE WORLD IS THE BOARD").font(.label(11)).tracking(4).foregroundStyle(Pal.dim)
        }
        .frame(maxWidth: .infinity)
        .padding(.top, 26)
        .padding(.bottom, 6)
    }

    private var player: some View {
        let lv = app.level
        return Panel {
            if app.store.hasCharacter {
                HStack(alignment: .center, spacing: 14) {
                    Crest(look: app.profile.look, cls: app.profile.cls, size: 70)
                    VStack(alignment: .leading, spacing: 6) {
                        Text(app.profile.name.uppercased()).font(.display(22)).tracking(2).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.5)
                        Text("LEVEL \(lv.lv)  ·  \(lv.rank.uppercased())").font(.label(11)).tracking(1.5).foregroundStyle(Pal.gold)
                        Meter(value: lv.need > 0 ? lv.into / lv.need : 0)
                        HStack(spacing: 8) {
                            Button("Journal") { app.screen = .journal }.buttonStyle(KeyStyle.quiet.sized(13))
                            Button("Change") { app.screen = .creator }.buttonStyle(KeyStyle.quiet.sized(13))
                        }
                        .padding(.top, 2)
                    }
                }
            } else {
                VStack(alignment: .leading, spacing: 10) {
                    Text("A NEW ARRIVAL").font(.display(20)).tracking(2).foregroundStyle(Pal.bone)
                    Text("Choose a name, a class and a coat of arms before your first game.").font(.text(15)).foregroundStyle(Pal.dim)
                    Button("Create your character") { app.screen = .creator }.buttonStyle(KeyStyle.gold.asWide())
                }
            }
        }
    }
}

/// The real world from above, tilted and darkened: the ground every game is played on.
/// What lies under the game: the game's own world built from the real ground, or a picture
/// of the real world itself.
enum MapLook: String, CaseIterable {
    case world, satellite, hybrid, street
    /// The looks that are pictures of the real world, for laying a field out on.
    static let real: [MapLook] = [.satellite, .hybrid, .street]
    var label: String {
        switch self {
        case .world: return "GAME WORLD"
        case .satellite: return "SATELLITE"
        case .hybrid: return "WITH ROADS"
        case .street: return "STREET MAP"
        }
    }
}

extension MapStyle {
    /// The ground as the game shows it. On a phone it has height (hills, buildings, trees)
    /// unless `flat` is asked for. The simulator on a build machine has no graphics card to
    /// draw height with, so it always gets the flat picture.
    static func scene(_ look: MapLook, flat: Bool = false) -> MapStyle {
        #if targetEnvironment(simulator)
        let height = MapStyle.Elevation.flat
        #else
        let height: MapStyle.Elevation = flat ? .flat : .realistic
        #endif
        switch look {
        case .world, .satellite: return .imagery(elevation: height)
        case .hybrid: return .hybrid(elevation: height, pointsOfInterest: .excludingAll, showsTraffic: false)
        case .street: return .standard(elevation: height, emphasis: .muted, pointsOfInterest: .excludingAll, showsTraffic: false)
        }
    }
}

struct WorldBackdrop: View {
    let centre: LatLng
    var body: some View {
        ZStack {
            Map(initialPosition: .camera(MapCamera(centerCoordinate: CLLocationCoordinate2D(latitude: centre.lat, longitude: centre.lng), distance: 1100, heading: 24, pitch: 62)), interactionModes: [])
                .mapStyle(.scene(.satellite))
                .mapControlVisibility(.hidden)
                .saturation(0.55)
                .allowsHitTesting(false)
            Color.black.opacity(0.32)
            LinearGradient(colors: [Pal.ink.opacity(0.9), Pal.ink.opacity(0.1), Pal.ink.opacity(0.92)], startPoint: .top, endPoint: .bottom)
            RadialGradient(colors: [.clear, .black.opacity(0.8)], center: .center, startRadius: 120, endRadius: 520)
            Embers()
        }
        .ignoresSafeArea()
    }
}

/// One game on the title screen: its sign, its name, one line about it.
struct GameBanner: View {
    let card: GameCard
    var body: some View {
        HStack(spacing: 14) {
            ZStack {
                Diamond().fill(RadialGradient(colors: [card.tint.opacity(0.55), .black.opacity(0.85)], center: .center, startRadius: 2, endRadius: 40))
                Diamond().strokeBorder(Pal.goldLine, lineWidth: 1.5)
                Diamond().inset(by: 6).stroke(card.tint.opacity(0.6), lineWidth: 1)
                Image(systemName: card.symbol).font(.system(size: 22, weight: .semibold)).foregroundStyle(Pal.goldBright)
            }
            .frame(width: 66, height: 66)
            VStack(alignment: .leading, spacing: 5) {
                Text(card.name.uppercased()).font(.display(19)).tracking(1.8).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.7)
                Text(card.line).font(.text(14)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true).multilineTextAlignment(.leading)
            }
            Spacer(minLength: 0)
            Image(systemName: "chevron.right").font(.system(size: 14, weight: .semibold)).foregroundStyle(Pal.gold)
        }
        .padding(.vertical, 14)
        .padding(.horizontal, 14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(
            ZStack {
                LinearGradient(colors: [Color.black.opacity(0.82), Color.black.opacity(0.6)], startPoint: .leading, endPoint: .trailing)
                LinearGradient(colors: [card.tint.opacity(0.30), .clear], startPoint: .leading, endPoint: .trailing)
            }
        )
        .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.45), lineWidth: 1))
        .overlay(Brackets(arm: 12).stroke(Pal.gold, lineWidth: 1.5))
    }
}
