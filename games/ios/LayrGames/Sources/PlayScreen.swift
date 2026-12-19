import GameCore
import SwiftUI

/// The game itself. The picture fills the screen; everything the player must know is said in
/// one large line, a sound and a tap in the hand, so the phone can mostly stay at their side.
struct PlayScreen: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel

    private var v: GameView? { model.view }
    private var setup: Setup { model.session.setup }
    private var wander: Bool { model.session.isWander }
    private var blink: Bool { Int(model.session.clock * 4) % 2 == 0 }

    var body: some View {
        ZStack {
            GeometryReader { geo in
                picture(geo.size)
                    // The scanner's compass strip runs along its top edge: keep it clear of the notch.
                    .offset(y: model.scanning ? geo.safeAreaInsets.top : 0)
                    .onAppear { model.resize(geo.size) }
                    .onChange(of: geo.size) { _, s in model.resize(s) }
            }
            .ignoresSafeArea()
            if danger { Rectangle().strokeBorder(Pal.red, lineWidth: 10).opacity(blink ? 1 : 0.25).ignoresSafeArea().allowsHitTesting(false) }
            VStack(spacing: 0) {
                top
                Spacer(minLength: 0)
                bottom
            }
            if let v, v.phase == "countdown" { countdown(v) }
            if model.finished && !wander { ResultsCard(model: model) }
            else if model.paused { PauseCard(model: model) }
        }
    }

    private func picture(_ size: CGSize) -> some View {
        Group {
            if let f = model.frame {
                Image(decorative: f, scale: 1)
                    .interpolation(.none)
                    .resizable()
                    .aspectRatio(contentMode: .fill)
                    .frame(width: size.width, height: size.height)
                    .clipped()
            } else {
                Pal.ink
            }
        }
    }

    private var danger: Bool {
        guard let v, v.phase == "play" else { return false }
        return v.me.underFire || v.me.oob > 0 || (v.threat == 3 && v.me.st == "active" && !(v.mode == "zombie" && v.me.team == 1))
    }

    private func countdown(_ v: GameView) -> some View {
        ZStack {
            Text(v.cd > 0 ? "\(Int(v.cd.rounded(.up)))" : "GO").font(.arcade(84)).foregroundStyle(Pal.ink).offset(x: 6, y: 6)
            Text(v.cd > 0 ? "\(Int(v.cd.rounded(.up)))" : "GO").font(.arcade(84)).foregroundStyle(Pal.gold)
        }
        .allowsHitTesting(false)
    }

    // MARK: top of the screen

    private var top: some View {
        VStack(spacing: 6) {
            statusRow
            if let h = model.hud, v?.phase != "countdown" { hudBox(h) }
            if let v, v.phase == "play", !wander { threatRow(v) }
            if let t = model.target, !model.scanning, v?.phase == "play" { targetChip(t) }
            if let g = model.gps { strip(g, Pal.red) }
            if let t = model.trouble { strip(t, Pal.red) }
        }
        .padding(.horizontal, 10)
        .padding(.top, 6)
    }

    private var statusRow: some View {
        HStack(spacing: 8) {
            scoreBox
            Spacer(minLength: 4)
            if !wander && setup.field != nil {
                Button(model.session.wide ? "CLOSE" : "FIELD") { model.toggleWide() }.buttonStyle(KeyStyle.quiet.sized(8))
            }
            Button("MENU") { model.pause(true) }.buttonStyle(KeyStyle.quiet.sized(8))
        }
    }

    @ViewBuilder private var scoreBox: some View {
        if let v {
            HStack(spacing: 10) {
                if v.mode == "ctf" {
                    ForEach(Array(v.score.enumerated()), id: \.offset) { k, n in
                        HStack(spacing: 4) {
                            Rectangle().fill(Pal.team(k)).frame(width: 12, height: 12).overlay(Rectangle().strokeBorder(k == v.me.team ? Pal.bone : Pal.ink, lineWidth: 2))
                            Text("\(n)").font(.arcade(12)).foregroundStyle(Pal.bone)
                        }
                    }
                    Text("TO \(Int(setup.rules.capsToWin ?? 3))").font(.arcade(7)).foregroundStyle(Pal.dim)
                    Text(HUD.time(v.timeLeft)).font(.arcade(11)).foregroundStyle(v.timeLeft < 60 ? Pal.red : Pal.bone)
                } else if v.mode == "zombie", let c = v.count {
                    Text("ALIVE \(c.survivors)").font(.arcade(8)).foregroundStyle(Pal.bone)
                    Text("HORDE \(c.hunters)").font(.arcade(8)).foregroundStyle(Pal.green)
                    Text(HUD.time(v.timeLeft)).font(.arcade(11)).foregroundStyle(Pal.gold)
                } else {
                    Text("\(Int(v.walked)) M").font(.arcade(10)).foregroundStyle(Pal.bone)
                    if model.earned > 0 { Text("+\(Int(model.earned)) XP").font(.arcade(10)).foregroundStyle(Pal.gold) }
                }
            }
            .padding(.horizontal, 10)
            .frame(minHeight: 44)
            .background(Notched().fill(Pal.ink))
        }
    }

    private func moodColor(_ m: HUD.Mood) -> Color {
        switch m {
        case .calm: return Pal.bone
        case .good: return Pal.green
        case .warn: return Pal.gold
        case .bad: return Pal.red
        }
    }

    private func hudBox(_ h: HUD) -> some View {
        Panel(edge: moodColor(h.mood), pad: 10) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .center, spacing: 8) {
                    VStack(alignment: .leading, spacing: 6) {
                        Text(h.headline).font(.arcade(12)).foregroundStyle(moodColor(h.mood)).fixedSize(horizontal: false, vertical: true)
                        if !h.detail.isEmpty { Text(h.detail).font(.pix(17)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true) }
                    }
                    Spacer(minLength: 0)
                    if let c = h.countdown { Text(HUD.time(c)).font(.arcade(20)).foregroundStyle(Pal.bone) }
                }
                if let v { vitals(v) }
                if wander, !model.scanning, let v { quests(v) }
            }
        }
    }

    @ViewBuilder private func vitals(_ v: GameView) -> some View {
        let me = v.me
        let deep = v.mode == "ctf" && setup.rules.depth == "deep"
        if deep || me.shieldT > 0 || me.cloakT > 0 || me.radarT > 0 || me.safeT > 0 {
            HStack(spacing: 8) {
                if deep && me.maxHp > 0 {
                    PixelImage(bitmap: Art.shared.sprite("heart"), scale: 2)
                    Pips(lit: Int((10 * me.hp / me.maxHp).rounded(.up)), of: 10, color: Pal.red)
                }
                if me.shieldT > 0 { tag("SHIELD \(Int(me.shieldT))", Pal.blue) }
                if me.cloakT > 0 { tag("CLOAK \(Int(me.cloakT))", Pal.dim) }
                if me.radarT > 0 { tag("RADAR \(Int(me.radarT))", Pal.green) }
                if me.safeT > 0 { tag("SAFE \(Int(me.safeT))", Pal.gold) }
                if let f = v.foe { tag("\(f.name.uppercased()) \(Int(f.hp))", Pal.red) }
            }
        }
    }
    private func tag(_ s: String, _ c: Color) -> some View {
        Text(s).font(.arcade(7)).foregroundStyle(Pal.ink).padding(.horizontal, 5).padding(.vertical, 4).background(c)
    }

    private func quests(_ v: GameView) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(Array(v.quests.enumerated()), id: \.offset) { _, q in
                HStack(spacing: 6) {
                    Rectangle().fill(q.done ? Pal.green : Pal.slate).frame(width: 9, height: 9)
                    Text(q.text).font(.pix(15)).foregroundStyle(q.done ? Pal.dim : Pal.bone)
                    Spacer(minLength: 0)
                    Text("\(Int(min(q.n, q.goal)))/\(Int(q.goal))").font(.arcade(7)).foregroundStyle(Pal.dim)
                }
            }
        }
    }

    private func threatRow(_ v: GameView) -> some View {
        let hunter = v.mode == "zombie" && v.me.team == 1
        let words = hunter ? ["NO PREY NEAR", "PREY SOMEWHERE NEAR", "PREY IS CLOSE", "PREY IN REACH"] : ["NOBODY NEAR", "SOMEONE IS NEAR", "THEY ARE CLOSE", "RIGHT ON YOU"]
        let colors = [Pal.dim, Pal.gold, Color(hex: 0xf08a3c), Pal.red]
        let b = max(0, min(3, v.threat))
        return HStack(spacing: 8) {
            Pips(lit: b, of: 3, color: hunter ? Pal.green : colors[b], size: 12)
            Text(words[b]).font(.arcade(8)).foregroundStyle(hunter ? Pal.green : colors[b])
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 10)
        .frame(minHeight: 28)
        .background(Pal.ink)
    }

    private func targetChip(_ t: TargetReading) -> some View {
        HStack(spacing: 10) {
            ArrowShape().fill(t.team.map(Pal.team) ?? Pal.bone).frame(width: 22, height: 22).rotationEffect(.degrees(t.turn))
            Text(t.label).font(.arcade(8)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.6)
            Spacer(minLength: 0)
            Text("\(Int(t.metres)) M").font(.arcade(11)).foregroundStyle(Pal.bone)
        }
        .padding(.horizontal, 10)
        .frame(minHeight: 36)
        .background(Pal.ink)
    }

    private func strip(_ s: String, _ c: Color) -> some View {
        Text(s).font(.arcade(8)).foregroundStyle(Pal.bone).padding(8).frame(maxWidth: .infinity, alignment: .leading).background(c)
    }

    // MARK: bottom of the screen

    private var bottom: some View {
        VStack(spacing: 6) {
            messages
            if model.scanning { scanBar }
            if let near = v?.scan.first(where: { $0.near }), model.hud?.canAct ?? true { takeBar(near) }
            if let kind = model.chosen, let item = v?.pack.first(where: { $0.kind == kind }), let v { itemCard(item, v) }
            if model.practice { walkKeys }
            actionBar
        }
        .padding(.horizontal, 10)
        .padding(.bottom, 6)
    }

    private var messages: some View {
        VStack(alignment: .leading, spacing: 3) {
            ForEach(model.session.lines) { l in
                HStack(spacing: 0) {
                    Rectangle().fill(l.tone == "bad" ? Pal.red : l.tone == "good" ? Pal.green : Pal.dim).frame(width: 5)
                    Text(l.text).font(.pix(16)).foregroundStyle(Pal.bone).padding(.horizontal, 8).padding(.vertical, 5)
                    Spacer(minLength: 0)
                }
                .fixedSize(horizontal: false, vertical: true)
                .background(Pal.ink)
            }
        }
    }

    private var scanBar: some View {
        let r = model.reading
        return HStack(spacing: 8) {
            Text(r.left > 0 ? "< \(r.left)" : "   ").font(.arcade(10)).foregroundStyle(Pal.gold)
            Spacer(minLength: 0)
            VStack(spacing: 4) {
                if let m = r.mid {
                    Text((m.name ?? "UNKNOWN SIGNAL").uppercased()).font(.arcade(9)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.6)
                    Text(m.m.map { "\(Int($0)) m away" } ?? (m.name == nil ? "Walk towards it to see what it is" : "Walk towards it")).font(.pix(15)).foregroundStyle(Pal.dim)
                } else {
                    Text(v?.scan.isEmpty ?? true ? "NOTHING IN RANGE" : "TURN TO FIND A SIGNAL").font(.arcade(9)).foregroundStyle(Pal.bone)
                }
            }
            Spacer(minLength: 0)
            Text(r.right > 0 ? "\(r.right) >" : "   ").font(.arcade(10)).foregroundStyle(Pal.gold)
        }
        .padding(10)
        .background(Pal.ink)
    }

    private func takeBar(_ item: ScanItem) -> some View {
        Button { model.take(item) } label: {
            HStack(spacing: 10) {
                PixelImage(bitmap: Art.shared.thing(kind: item.kind, shape: item.shape, rar: item.rar, seed: item.seed), scale: 2)
                Text("TAKE \((item.name ?? "IT").uppercased())").lineLimit(1).minimumScaleFactor(0.6)
            }
        }
        .buttonStyle(KeyStyle(face: Pal.green, lip: Color(hex: 0x24793f), text: Pal.ink).asWide().sized(11))
    }

    private func itemCard(_ item: PackItem, _ v: GameView) -> some View {
        Panel(pad: 10) {
            VStack(alignment: .leading, spacing: 8) {
                Text(item.name.uppercased()).font(.arcade(10)).foregroundStyle(Pal.gold)
                if item.kind == "bomb", let r = model.session.aimRange {
                    Text("Face where it should land. The ring on the map shows the blast.").font(.pix(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 6) {
                        Button("-") { model.aim(by: -5) }.buttonStyle(KeyStyle.quiet)
                        Text("\(Int(r)) M").font(.arcade(11)).foregroundStyle(Pal.bone).frame(minWidth: 54)
                        Button("+") { model.aim(by: 5) }.buttonStyle(KeyStyle.quiet)
                        Button("THROW") { model.throwBomb() }.buttonStyle(KeyStyle.danger.asWide())
                    }
                    Button("PUT IT AWAY") { model.choose(nil) }.buttonStyle(KeyStyle.quiet)
                } else if item.kind == "wire", v.me.fenceA != nil {
                    Text("First post is in. Walk to where the fence should end, then set the second.").font(.pix(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 6) {
                        Button("SET SECOND POST") { model.use("wire") }.buttonStyle(KeyStyle.gold.asWide())
                        Button("PULL IT UP") { model.cancelFence() }.buttonStyle(KeyStyle.quiet)
                    }
                } else {
                    Text(item.hint).font(.pix(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 6) {
                        Button(item.kind == "bomb" ? "AIM" : item.kind == "wire" ? "SET FIRST POST" : "USE") { model.use(item.kind) }
                            .buttonStyle(KeyStyle.gold.asWide())
                            .disabled(!(model.hud?.canAct ?? true))
                        Button("CLOSE") { model.choose(nil) }.buttonStyle(KeyStyle.quiet)
                    }
                }
            }
        }
    }

    private var walkKeys: some View {
        HStack(spacing: 6) {
            HoldKey(turn: -90) { model.walker.turn = $0 ? -1 : 0 }
            HoldKey(turn: 0) { model.walker.forward = $0 ? 1 : 0 }
            HoldKey(turn: 180) { model.walker.forward = $0 ? -1 : 0 }
            HoldKey(turn: 90) { model.walker.turn = $0 ? 1 : 0 }
            Spacer(minLength: 0)
            Text("PRACTICE").font(.arcade(7)).foregroundStyle(Pal.ink).padding(5).background(Pal.gold)
        }
    }

    private var actionBar: some View {
        HStack(alignment: .bottom, spacing: 6) {
            Button(model.scanning ? "MAP" : "SCAN") { model.toggleScan() }
                .buttonStyle(model.scanning ? KeyStyle.quiet.sized(11) : KeyStyle.gold.sized(11))
            if let v { attackKey(v) }
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 5) {
                    ForEach(v?.pack ?? []) { item in
                        Button { model.choose(item.kind) } label: { slot(item) }.buttonStyle(.plain)
                    }
                }
            }
        }
        .padding(8)
        .background(Pal.night)
        .overlay(Rectangle().strokeBorder(Pal.ink, lineWidth: 3))
    }

    @ViewBuilder private func attackKey(_ v: GameView) -> some View {
        let can = (model.hud?.canAct ?? true) && v.phase == "play"
        if v.mode == "zombie" && v.me.team == 0 && !v.me.turned {
            Button(v.me.cool > 0 ? "SHOVE \(Int(v.me.cool.rounded(.up)))" : "SHOVE") { model.strike() }
                .buttonStyle(KeyStyle.danger.sized(10))
                .disabled(!can || v.me.cool > 0).opacity(can && v.me.cool <= 0 ? 1 : 0.45)
        } else if v.mode == "ctf" && setup.rules.depth == "deep" {
            Button("STRIKE") { model.strike() }
                .buttonStyle(KeyStyle.danger.sized(10))
                .disabled(!can || v.foe == nil || v.me.cool > 0).opacity(can && v.foe != nil ? 1 : 0.45)
        }
    }

    private func slot(_ item: PackItem) -> some View {
        PixelImage(bitmap: Art.shared.sprite(item.kind), scale: 3)
            .frame(width: 46, height: 46)
            .background(model.chosen == item.kind ? Pal.gold : Pal.ink)
            .overlay(Rectangle().strokeBorder(Pal.slate, lineWidth: 2))
            .overlay(alignment: .bottomTrailing) {
                if item.n > 1 { Text("\(item.n)").font(.arcade(8)).foregroundStyle(Pal.bone).padding(2).background(Pal.ink) }
            }
    }
}

/// The menu a player can open mid-game.
struct PauseCard: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel
    var body: some View {
        ZStack {
            Pal.ink.opacity(0.8).ignoresSafeArea()
            Panel {
                VStack(alignment: .leading, spacing: 12) {
                    Text(model.practice ? "PAUSED" : "MENU").font(.arcade(14)).foregroundStyle(Pal.bone)
                    if !model.practice && !model.session.isWander {
                        Text("The game carries on while this is open.").font(.pix(16)).foregroundStyle(Pal.gold)
                    }
                    Toggle(isOn: Binding(get: { app.sound.effects }, set: { app.setSound(effects: $0, voice: app.sound.voice) })) {
                        Text("Sound effects").font(.pix(18)).foregroundStyle(Pal.bone)
                    }.tint(Pal.gold)
                    Toggle(isOn: Binding(get: { app.sound.voice }, set: { app.setSound(effects: app.sound.effects, voice: $0) })) {
                        Text("Spoken warnings").font(.pix(18)).foregroundStyle(Pal.bone)
                    }.tint(Pal.gold)
                    Button("BACK TO THE GAME") { model.pause(false) }.buttonStyle(KeyStyle.gold.asWide().sized(11))
                    Button(model.session.isWander ? "END THE WALK" : "QUIT THE GAME") { app.leaveGame() }.buttonStyle(KeyStyle.danger.asWide().sized(11))
                }
            }
            .padding(24)
        }
    }
}

/// What a finished game came to.
struct ResultsCard: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel

    private var title: (String, Color) {
        guard let v = model.view, let r = v.result else { return ("GAME OVER", Pal.bone) }
        if v.mode == "zombie" {
            if r.won { return (v.me.team == 1 && !r.turned ? "THE HORDE WINS" : "RESCUED", Pal.green) }
            return (r.turned ? "YOU TURNED" : v.me.team == 1 ? "THEY GOT AWAY" : "OVERRUN", Pal.red)
        }
        if r.won { return ("VICTORY", Pal.green) }
        return r.draw ? ("A DRAW", Pal.gold) : ("DEFEAT", Pal.red)
    }

    var body: some View {
        ZStack {
            Pal.ink.opacity(0.85).ignoresSafeArea()
            ScrollView {
                Panel(edge: title.1) {
                    VStack(alignment: .leading, spacing: 10) {
                        Text(title.0).font(.arcade(20)).foregroundStyle(title.1)
                        if let v = model.view, v.mode == "ctf" {
                            Text("Final score " + v.score.map(String.init).joined(separator: " - ")).font(.pix(18)).foregroundStyle(Pal.bone)
                        }
                        if let r = model.reward { rewardLines(r) }
                        HStack(spacing: 8) {
                            Button("PLAY AGAIN") { app.again() }.buttonStyle(KeyStyle.gold.asWide().sized(11))
                            Button("HOME") { app.leaveGame() }.buttonStyle(KeyStyle.quiet.sized(11))
                        }
                        .padding(.top, 6)
                    }
                }
                .padding(20)
            }
        }
    }

    @ViewBuilder private func rewardLines(_ r: Reward) -> some View {
        ForEach(Array((r.lines ?? []).enumerated()), id: \.offset) { _, l in
            HStack {
                Text(l.label).font(.pix(17)).foregroundStyle(Pal.bone)
                Spacer()
                Text("+\(Int(l.xp))").font(.arcade(9)).foregroundStyle(Pal.gold)
            }
        }
        ForEach(r.done) { c in
            HStack {
                Text("Challenge: \(c.name)").font(.pix(17)).foregroundStyle(Pal.green)
                Spacer()
                Text("+75").font(.arcade(9)).foregroundStyle(Pal.gold)
            }
        }
        Rectangle().fill(Pal.slate).frame(height: 2)
        HStack {
            Text("EXPERIENCE").font(.arcade(10)).foregroundStyle(Pal.bone)
            Spacer()
            Text("+\(Int(r.total) + 75 * r.done.count)").font(.arcade(14)).foregroundStyle(Pal.gold)
        }
        if r.levelUp > 0 {
            Text("LEVEL \(r.levelUp)! \(app.level.rank.uppercased())").font(.arcade(11)).foregroundStyle(Pal.ink).padding(8).frame(maxWidth: .infinity).background(Pal.gold)
        }
    }
}
