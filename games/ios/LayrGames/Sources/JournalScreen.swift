import GameCore
import SwiftUI

extension Bitmap {
    /// The same shape in one flat colour: something not found yet.
    func silhouette(_ c: RGBA) -> Bitmap {
        var b = self
        for i in 0..<b.px.count where b.px[i] >> 24 != 0 { b.px[i] = c }
        return b
    }
}

/// Everything the player has done and found: rank, challenges, relics and spirits.
struct JournalScreen: View {
    @EnvironmentObject var app: AppModel
    private var p: ProfileView { app.profile }
    private let grid = Array(repeating: GridItem(.flexible(), spacing: 6), count: 6)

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
                PixelImage(bitmap: app.sprite, scale: 5)
                VStack(alignment: .leading, spacing: 7) {
                    Text(p.name.uppercased()).font(.arcade(13)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.5)
                    Text("LEVEL \(lv.lv)  \(lv.rank.uppercased())").font(.arcade(8)).foregroundStyle(Pal.gold)
                    Pips(lit: lv.need > 0 ? Int(12 * lv.into / lv.need) : 0, of: 12)
                    Text("\(Int(lv.into)) of \(Int(lv.need)) to the next level").font(.pix(15)).foregroundStyle(Pal.dim)
                    Text("\(total("games")) games, \(total("wins")) won. \(total("caps")) flags, \(total("tags")) caught. \(String(format: "%.1f", (p.totals["dist"] ?? 0) / 1000)) km on foot.")
                        .font(.pix(16)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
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
                        Rectangle().fill(done ? Pal.green : Pal.slate).frame(width: 12, height: 12).padding(.top, 3)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(c.name).font(.pix(18)).foregroundStyle(done ? Pal.green : Pal.bone)
                            Text(c.text).font(.pix(15)).foregroundStyle(Pal.dim)
                        }
                        Spacer(minLength: 4)
                        Text("\(Int(have))/\(Int(c.goal))").font(.arcade(8)).foregroundStyle(Pal.dim)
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
                        VStack(spacing: 3) {
                            PixelImage(bitmap: rar.map { Art.shared.sprite(r.id, rar: $0) } ?? Art.shared.sprite(r.id, rar: 0).silhouette(Ink.hex("#3a3357")), scale: 3)
                            Text(rar == nil ? "?" : r.name.uppercased()).font(.arcade(5)).foregroundStyle(Pal.dim).lineLimit(1).minimumScaleFactor(0.5)
                        }
                    }
                }
                Text("Found while wandering. Each comes in \(app.catalog.rarity.count) grades, from \(app.catalog.rarity.first ?? "") to \(app.catalog.rarity.last ?? "").")
                    .font(.pix(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var spirits: some View {
        Panel {
            VStack(alignment: .leading, spacing: 9) {
                Caption("SPIRITS  \(p.spirits.count)")
                if p.spirits.isEmpty {
                    Text("None yet. They drift about in Wander and are different every day.").font(.pix(16)).foregroundStyle(Pal.dim)
                } else {
                    LazyVGrid(columns: grid, spacing: 6) {
                        ForEach(Array(p.spirits.prefix(36).enumerated()), id: \.offset) { _, s in
                            VStack(spacing: 3) {
                                PixelImage(bitmap: Art.shared.spirit(seed: s.seed, rar: s.rar), scale: 3)
                                Text(s.name.uppercased()).font(.arcade(5)).foregroundStyle(Pal.dim).lineLimit(1).minimumScaleFactor(0.5)
                            }
                        }
                    }
                }
            }
        }
    }
}
