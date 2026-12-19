import GameCore
import SwiftUI

struct GameCard {
    let mode: String
    let name: String
    let line: String
    static let all = [
        GameCard(mode: "ctf", name: "CAPTURE\nTHE FLAG", line: "Steal their flag. Do not get caught on their land."),
        GameCard(mode: "zombie", name: "ZOMBIE\nAPOCALYPSE", line: "Stay alive until rescue. Or join the hunt."),
        GameCard(mode: "wander", name: "WANDER", line: "Walk anywhere. Find what is hidden there."),
    ]
    static func name(_ mode: String) -> String {
        (all.first { $0.mode == mode }?.name ?? mode).replacingOccurrences(of: "\n", with: " ")
    }
}

/// The front of the app: who you are, and a shelf of game cartridges to pick from.
struct TitleScreen: View {
    @EnvironmentObject var app: AppModel

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                masthead
                player
                Caption("PICK A GAME")
                ForEach(GameCard.all, id: \.mode) { g in
                    Button { app.pick(g.mode) } label: { Cartridge(card: g) }
                        .buttonStyle(SinkStyle())
                }
                Text("This build is you against the computer. Playing with friends comes next.")
                    .font(.pix(15)).foregroundStyle(Pal.dim)
            }
            .padding(16)
        }
    }

    private var masthead: some View {
        VStack(alignment: .leading, spacing: 8) {
            ZStack(alignment: .topLeading) {
                Text("LAYR").font(.arcade(46)).foregroundStyle(Pal.gold).offset(x: 5, y: 5)
                Text("LAYR").font(.arcade(46)).foregroundStyle(Pal.bone)
            }
            Text("GAMES FOR THE REAL WORLD").font(.arcade(9)).foregroundStyle(Pal.dim)
        }
        .padding(.top, 12)
    }

    private var player: some View {
        let lv = app.level
        return Panel {
            if app.store.hasCharacter {
                HStack(alignment: .top, spacing: 12) {
                    PixelImage(bitmap: app.sprite, scale: 5)
                    VStack(alignment: .leading, spacing: 8) {
                        Text(app.profile.name.uppercased()).font(.arcade(13)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.5)
                        Text("LEVEL \(lv.lv)  \(lv.rank.uppercased())").font(.arcade(8)).foregroundStyle(Pal.gold)
                        Pips(lit: lv.need > 0 ? Int(12 * lv.into / lv.need) : 0, of: 12)
                        HStack(spacing: 8) {
                            Button("JOURNAL") { app.screen = .journal }.buttonStyle(KeyStyle.quiet)
                            Button("CHANGE") { app.screen = .creator }.buttonStyle(KeyStyle.quiet)
                        }
                    }
                }
            } else {
                VStack(alignment: .leading, spacing: 10) {
                    Text("NEW PLAYER").font(.arcade(12)).foregroundStyle(Pal.bone)
                    Text("Make your character first. It takes a minute.").font(.pix(17)).foregroundStyle(Pal.dim)
                    Button("MAKE MY CHARACTER") { app.screen = .creator }.buttonStyle(KeyStyle.gold)
                }
            }
        }
    }
}

/// The whole cartridge sinks a little when pressed.
struct SinkStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.offset(y: configuration.isPressed ? 4 : 0)
    }
}

/// A game, drawn as a cartridge: grey plastic, a painted label, grip ridges.
struct Cartridge: View {
    let card: GameCard
    var body: some View {
        HStack(alignment: .top, spacing: 10) {
            PixelImage(bitmap: Poster.label(card.mode), scale: 2)
                .overlay(Rectangle().strokeBorder(Pal.ink, lineWidth: 2))
            VStack(alignment: .leading, spacing: 6) {
                Text(card.name).font(.arcade(11)).foregroundStyle(Pal.ink).lineSpacing(5)
                Text(card.line).font(.pix(15)).foregroundStyle(Pal.ink).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
        .padding(10)
        .padding(.bottom, 14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Notched(n: 4).fill(Pal.plastic))
        .overlay(alignment: .bottom) { ridges }
        .overlay(Notched(n: 4).strokeBorder(Pal.ink, lineWidth: 3))
        .background(Notched(n: 4).fill(Pal.plasticDark).overlay(Notched(n: 4).strokeBorder(Pal.ink, lineWidth: 3)).offset(y: 6))
        .padding(.bottom, 6)
    }
    private var ridges: some View {
        HStack(spacing: 6) {
            ForEach(0..<9, id: \.self) { _ in Rectangle().fill(Pal.plasticDark).frame(width: 14, height: 8) }
        }
        .padding(.bottom, 6)
    }
}
