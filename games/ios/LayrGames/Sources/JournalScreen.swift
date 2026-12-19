import GameCore
import SwiftUI

/// Everything the player has done and found: rank, challenges, relics and spirits.
struct JournalScreen: View {
    @EnvironmentObject var app: AppModel
    private var p: ProfileView { app.profile }
    private let grid = Array(repeating: GridItem(.flexible(), spacing: 6), count: 5)

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                TopBar(title: "JOURNAL") { app.screen = .title }
                rank
                challenges
                relics
                spirits
            }
            .padding(16)
        }
    }

    private func total(_ k: String) -> Int { Int(p.totals[k] ?? 0) }

    private var rank: some View {
        let lv = app.level
        return Panel {
            HStack(alignment: .top, spacing: 12) {
                Crest(look: p.look, cls: p.cls, size: 76)
                VStack(alignment: .leading, spacing: 7) {
                    Text(p.name.uppercased()).font(.display(20)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.5)
                    Text("LEVEL \(lv.lv)  ·  \(lv.rank.uppercased())").font(.label(11)).tracking(1.5).foregroundStyle(Pal.gold)
                    Meter(value: lv.need > 0 ? lv.into / lv.need : 0)
                    Text("\(Int(lv.into)) of \(Int(lv.need)) to the next level").font(.text(14)).foregroundStyle(Pal.dim)
                    Text("\(total("games")) games, \(total("wins")) won. \(total("caps")) flags, \(total("tags")) caught. \(String(format: "%.1f", (p.totals["dist"] ?? 0) / 1000)) km on foot.")
                        .font(.text(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    private var challenges: some View {
        Panel {
            VStack(alignment: .leading, spacing: 9) {
                Caption("CHALLENGES  \(p.done.count)/\(app.catalog.challenges.count)")
                ForEach(app.catalog.challenges) { c in
                    let have = min(c.goal, p.totals[c.stat] ?? 0)
                    let done = p.done[c.id] != nil
                    HStack(alignment: .top, spacing: 8) {
                        Diamond().fill(done ? Pal.gold : Pal.slate).frame(width: 12, height: 12).overlay(Diamond().stroke(done ? Pal.goldBright : Pal.steel, lineWidth: 1)).padding(.top, 4)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(c.name).font(.text(17)).foregroundStyle(done ? Pal.goldBright : Pal.bone)
                            Text(c.text).font(.text(14)).foregroundStyle(Pal.dim)
                        }
                        Spacer(minLength: 4)
                        Text("\(Int(have))/\(Int(c.goal))").font(.number(12)).foregroundStyle(Pal.dim)
                    }
                }
            }
        }
    }

    /// The rarest copy found of each relic, or its outline if none has been.
    private func best(_ shape: String) -> Int? {
        (0..<app.catalog.rarity.count).reversed().first { (p.codex["\(shape):\($0)"] ?? 0) > 0 }
    }

    private var relics: some View {
        Panel {
            VStack(alignment: .leading, spacing: 9) {
                Caption("RELICS  \(p.codex.count)/\(app.catalog.relics.count * app.catalog.rarity.count)")
                LazyVGrid(columns: grid, spacing: 6) {
                    ForEach(app.catalog.relics) { r in
                        let rar = best(r.id)
                        VStack(spacing: 5) {
                            Slot(symbol: Icon.relic(r.id), tint: rar.map { Pal.rarity($0) } ?? Pal.steel.opacity(0.5), size: 44)
                            Text(rar == nil ? "?" : r.name.uppercased()).font(.label(8)).tracking(0.5).foregroundStyle(Pal.dim).lineLimit(1).minimumScaleFactor(0.5)
                        }
                    }
                }
                Text("Found while wandering. Each comes in \(app.catalog.rarity.count) grades, from \(app.catalog.rarity.first ?? "") to \(app.catalog.rarity.last ?? "").")
                    .font(.text(14)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var spirits: some View {
        Panel {
            VStack(alignment: .leading, spacing: 9) {
                Caption("SPIRITS  \(p.spirits.count)")
                if p.spirits.isEmpty {
                    Text("None yet. They drift about in Wander and are different every day.").font(.text(15)).foregroundStyle(Pal.dim)
                } else {
                    LazyVGrid(columns: grid, spacing: 6) {
                        ForEach(Array(p.spirits.prefix(36).enumerated()), id: \.offset) { _, s in
                            VStack(spacing: 5) {
                                Slot(symbol: "sparkle", tint: Pal.rarity(s.rar), size: 44)
                                Text(s.name.uppercased()).font(.label(8)).tracking(0.5).foregroundStyle(Pal.dim).lineLimit(1).minimumScaleFactor(0.5)
                            }
                        }
                    }
                }
            }
        }
    }
}
