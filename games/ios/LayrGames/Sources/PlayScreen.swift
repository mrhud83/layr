import GameCore
import MapKit
import SwiftUI

/// The game itself. The real world, tilted and darkened, is the scene; around its edges sit
/// the player's crest and health, a compass, a small map, and a ring of actions under the thumb.
/// Everything that matters is also said in one large line, a sound and a tap in the hand.
struct PlayScreen: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel

    private var v: GameView? { model.view }
    private var setup: Setup { model.session.setup }
    private var wander: Bool { model.session.isWander }

    var body: some View {
        ZStack {
            // The ordinary map stands in until the game's own world is built, and stays if it cannot be.
            if !model.worldUp {
                WorldMap(model: model, tick: model.camTick, zoom: model.zoom, paused: model.scanning, look: app.mapLook)
                    .equatable()
                    .ignoresSafeArea()
                    .opacity(model.scanning ? 0 : 1)
            }
            if let w = model.world, w.stage != .failed {
                WorldWeb(scene: w)
                    .ignoresSafeArea()
                    .allowsHitTesting(false)
                    .opacity(w.stage == .ready && !model.scanning ? 1 : 0)
            }
            if model.scanning {
                ScannerView(heading: model.heading, scan: v?.scan ?? [], theme: setup.theme, locked: model.reading.mid?.id).ignoresSafeArea()
            }
            Atmosphere(danger: danger, clock: model.session.clock)
            if !showResults {
                VStack(spacing: 0) {
                    top
                    Spacer(minLength: 0)
                    bottom
                }
            }
            if let v, v.phase == "countdown" {
                Burst(title: "Begins in", number: v.cd > 0 ? "\(Int(v.cd.rounded(.up)))" : "GO", size: 220)
            }
            if model.levelled > 0 && !showResults { Burst(title: "Level up", number: "\(model.levelled)", size: 210).offset(y: -30) }
            if model.worldUp, !model.scanning, !showResults, !model.paused, let c = model.world?.credit {
                // Whose map data the world is built from, where the ordinary map shows its own credit.
                Text(c).font(.system(size: 8.5)).foregroundStyle(Pal.bone.opacity(0.6)).shadow(color: .black, radius: 2)
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottom)
                    .padding(.bottom, 4)
                    .allowsHitTesting(false)
            }
            if showResults { ResultsCard(model: model) }
            else if model.paused { PauseCard(model: model) }
        }
        .animation(.easeInOut(duration: 0.3), value: model.scanning)
        .animation(.easeInOut(duration: 0.6), value: model.worldUp)
    }

    private var showResults: Bool { model.finished && !wander }
    private var danger: Bool {
        guard let v, v.phase == "play", v.me.st == "active" else { return false }
        return v.me.underFire || v.me.oob > 0 || (v.threat == 3 && !(v.mode == "zombie" && v.me.team == 1))
    }

    // MARK: top of the screen

    private var top: some View {
        VStack(spacing: 8) {
            HStack(alignment: .top, spacing: 10) {
                portrait
                Spacer(minLength: 4)
                VStack(alignment: .trailing, spacing: 6) {
                    RoundKey(symbol: "line.3.horizontal", size: 36) { model.pause(true) }
                    Button { model.cycleView() } label: {
                        MiniMap(model: model)
                    }
                    .buttonStyle(PressStyle())
                }
            }
            CompassBar(heading: model.heading, target: v?.phase == "play" ? model.target : nil)
            if let h = model.hud, v?.phase != "countdown", !(wander && model.scanning) { objective(h) }
            if let v, v.phase == "play", !wander { awareness(v) }
            if let g = model.gps { note(g) }
            if let t = model.trouble { note(t) }
        }
        .padding(.horizontal, 12)
        .padding(.top, 4)
    }

    /// Top left: who you are and how you are doing.
    private var portrait: some View {
        HStack(alignment: .top, spacing: 10) {
            Crest(look: model.session.player.look, cls: model.session.player.cls, size: 54)
            VStack(alignment: .leading, spacing: 5) {
                Text(model.session.player.name.uppercased()).font(.display(15)).tracking(1.5).foregroundStyle(Pal.bone).lineLimit(1)
                if let v { vitals(v) }
                if let v { score(v) }
            }
            .shadow(color: .black, radius: 3)
        }
    }

    @ViewBuilder private func vitals(_ v: GameView) -> some View {
        let me = v.me
        if v.mode == "ctf" && setup.rules.depth == "deep" && me.maxHp > 0 {
            HStack(spacing: 6) {
                Meter(value: me.hp / me.maxHp, color: Pal.red, height: 8).frame(width: 118)
                Text("\(Int(me.hp))").font(.label(11)).monospacedDigit().foregroundStyle(Pal.bone)
            }
        }
        HStack(spacing: 5) {
            if me.shieldT > 0 { tag("shield.lefthalf.filled", Int(me.shieldT), Pal.blue) }
            if me.cloakT > 0 { tag("eye.slash.fill", Int(me.cloakT), Pal.dim) }
            if me.radarT > 0 { tag("dot.radiowaves.left.and.right", Int(me.radarT), Pal.green) }
            if me.safeT > 0 { tag("hand.raised.fill", Int(me.safeT), Pal.gold) }
        }
    }
    private func tag(_ symbol: String, _ n: Int, _ c: Color) -> some View {
        HStack(spacing: 3) {
            Image(systemName: symbol).font(.system(size: 10, weight: .bold))
            Text("\(n)").font(.label(10)).monospacedDigit()
        }
        .foregroundStyle(c)
        .padding(.horizontal, 5).padding(.vertical, 3)
        .background(Color.black.opacity(0.6))
        .overlay(Rectangle().strokeBorder(c.opacity(0.6), lineWidth: 1))
    }

    @ViewBuilder private func score(_ v: GameView) -> some View {
        HStack(spacing: 9) {
            if v.mode == "ctf" {
                ForEach(Array(v.score.enumerated()), id: \.offset) { k, n in
                    HStack(spacing: 4) {
                        Diamond().fill(Pal.team(k)).frame(width: 10, height: 10)
                            .overlay(Diamond().stroke(k == v.me.team ? Pal.bone : .clear, lineWidth: 1.5))
                        Text("\(n)").font(.number(17)).foregroundStyle(Pal.bone)
                    }
                }
                Text("of \(Int(setup.rules.capsToWin ?? 3))").font(.label(10)).foregroundStyle(Pal.dim)
                Text(HUD.time(v.timeLeft)).font(.label(13)).monospacedDigit().foregroundStyle(v.timeLeft < 60 ? Pal.red : Pal.bone)
            } else if v.mode == "zombie", let c = v.count {
                Label("\(c.survivors)", systemImage: "person.fill").font(.label(12)).foregroundStyle(Pal.bone)
                Label("\(c.hunters)", systemImage: "moon.haze.fill").font(.label(12)).foregroundStyle(Pal.green)
                if c.of > 0 { Label("\(c.crates)/\(c.of)", systemImage: "antenna.radiowaves.left.and.right").font(.label(12)).foregroundStyle(Pal.gold) }
                Text(HUD.time(v.timeLeft)).font(.label(13)).monospacedDigit().foregroundStyle(Pal.goldBright)
            } else {
                Text("\(Int(v.walked)) m").font(.label(13)).monospacedDigit().foregroundStyle(Pal.bone)
                if model.earned > 0 { Text("+\(Int(model.earned)) XP").font(.label(13)).foregroundStyle(Pal.goldBright) }
            }
        }
    }

    private func moodColor(_ m: HUD.Mood) -> Color {
        switch m {
        case .calm: return Pal.bone
        case .good: return Pal.green
        case .warn: return Pal.goldBright
        case .bad: return Pal.red
        }
    }

    /// The one line that says what is going on, set large in the middle.
    private func objective(_ h: HUD) -> some View {
        VStack(spacing: 4) {
            Text(h.headline).font(.display(22)).tracking(2.5).foregroundStyle(moodColor(h.mood)).multilineTextAlignment(.center)
            if !h.detail.isEmpty {
                Text(h.detail).font(.text(15)).foregroundStyle(Pal.bone).multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true)
            }
            if let c = h.countdown { Text(HUD.time(c)).font(.number(34)).foregroundStyle(Pal.bone) }
            if wander, !model.scanning, let v { quests(v) }
        }
        .shadow(color: .black, radius: 4)
        .shadow(color: .black.opacity(0.8), radius: 1, y: 1)
        .padding(.horizontal, 26).padding(.vertical, 10)
        .frame(maxWidth: .infinity)
        .background(
            LinearGradient(stops: [.init(color: .clear, location: 0), .init(color: .black.opacity(0.5), location: 0.28), .init(color: .black.opacity(0.5), location: 0.72), .init(color: .clear, location: 1)], startPoint: .leading, endPoint: .trailing)
                .mask(LinearGradient(stops: [.init(color: .clear, location: 0), .init(color: .black, location: 0.3), .init(color: .black, location: 0.7), .init(color: .clear, location: 1)], startPoint: .top, endPoint: .bottom))
                .padding(.horizontal, -12)
        )
    }

    private func quests(_ v: GameView) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(Array(v.quests.enumerated()), id: \.offset) { _, q in
                HStack(spacing: 7) {
                    Diamond().fill(q.done ? Pal.gold : Color.clear).frame(width: 8, height: 8).overlay(Diamond().stroke(Pal.gold, lineWidth: 1))
                    Text(q.text).font(.text(13)).foregroundStyle(q.done ? Pal.dim : Pal.bone)
                    Text("\(Int(min(q.n, q.goal)))/\(Int(q.goal))").font(.label(11)).monospacedDigit().foregroundStyle(Pal.dim)
                }
            }
        }
        .padding(.top, 6)
    }

    /// How close the nearest opponent is: three diamonds that fill as they close in.
    private func awareness(_ v: GameView) -> some View {
        let hunter = v.mode == "zombie" && v.me.team == 1
        let words = hunter ? ["No prey near", "Prey somewhere near", "Prey is close", "Prey in reach"] : ["Nobody near", "Someone is near", "They are close", "Right on you"]
        let colors = [Pal.dim, Pal.goldBright, Pal.ember, Pal.red]
        let b = max(0, min(3, v.threat))
        let c = hunter ? (b == 0 ? Pal.dim : Pal.green) : colors[b]
        return HStack(spacing: 8) {
            Pips(lit: b, of: 3, color: c, size: 10)
            Text(words[b].uppercased()).font(.label(10)).tracking(2).foregroundStyle(c)
        }
        .padding(.horizontal, 10).padding(.vertical, 5)
        .background(Capsule().fill(Color.black.opacity(0.55)))
    }

    private func note(_ s: String) -> some View {
        Text(s.uppercased()).font(.label(11)).tracking(1.5).foregroundStyle(Pal.bone)
            .padding(.horizontal, 10).padding(.vertical, 6)
            .background(Pal.redDark.opacity(0.9))
            .overlay(Rectangle().strokeBorder(Pal.red, lineWidth: 1))
    }

    // MARK: bottom of the screen

    private var bottom: some View {
        VStack(spacing: 8) {
            messages
            if model.scanning { scanReadout }
            if let near = v?.scan.first(where: { $0.near }), model.hud?.canAct ?? true { takePrompt(near) }
            if let kind = model.chosen, let item = v?.pack.first(where: { $0.kind == kind }), let v { itemCard(item, v) }
            pack
            HStack(alignment: .bottom) {
                if model.practice { Joystick { x, y in model.steer(x, y) } }
                Spacer(minLength: 0)
                actions
            }
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 24)       // leaves the map's credit line showing underneath
    }

    private var messages: some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(model.session.lines) { l in
                HStack(spacing: 0) {
                    Rectangle().fill(l.tone == "bad" ? Pal.red : l.tone == "good" ? Pal.gold : Pal.steel).frame(width: 2)
                    Text(l.text).font(.text(14)).foregroundStyle(Pal.bone).padding(.horizontal, 9).padding(.vertical, 6)
                }
                .fixedSize(horizontal: false, vertical: true)
                .background(Color.black.opacity(0.62))
                .transition(.opacity.combined(with: .move(edge: .leading)))
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .animation(.easeOut(duration: 0.25), value: model.session.lines)
    }

    private var scanReadout: some View {
        let r = model.reading
        return HStack(spacing: 10) {
            HStack(spacing: 3) { Image(systemName: "chevron.left"); Text("\(r.left)") }
                .font(.label(13)).foregroundStyle(Pal.gold).opacity(r.left > 0 ? 1 : 0)
            Spacer(minLength: 0)
            VStack(spacing: 3) {
                if let m = r.mid {
                    Text((m.name ?? "Unknown signal").uppercased()).font(.display(16)).tracking(2).foregroundStyle(Icon.tint(m)).lineLimit(1).minimumScaleFactor(0.6)
                    Text(m.m.map { "\(Int($0)) m away" } ?? (m.name == nil ? "Walk towards it to see what it is" : "Walk towards it")).font(.text(13)).foregroundStyle(Pal.dim)
                } else {
                    Text(v?.scan.isEmpty ?? true ? "NOTHING IN RANGE" : "TURN TO FIND A SIGNAL").font(.display(15)).tracking(2).foregroundStyle(Pal.bone)
                }
            }
            Spacer(minLength: 0)
            HStack(spacing: 3) { Text("\(r.right)"); Image(systemName: "chevron.right") }
                .font(.label(13)).foregroundStyle(Pal.gold).opacity(r.right > 0 ? 1 : 0)
        }
        .padding(.horizontal, 12).padding(.vertical, 9)
        .background(Color.black.opacity(0.6))
        .overlay(Brackets(arm: 8).stroke(Pal.gold, lineWidth: 1))
    }

    private func takePrompt(_ item: ScanItem) -> some View {
        Button { model.take(item) } label: {
            HStack(spacing: 10) {
                Slot(symbol: Icon.thing(item), tint: Icon.tint(item), size: 34)
                Text("Take \(item.name ?? "it")").lineLimit(1).minimumScaleFactor(0.6)
            }
        }
        .buttonStyle(KeyStyle.gold.asWide().sized(15))
    }

    private func itemCard(_ item: PackItem, _ v: GameView) -> some View {
        Panel(pad: 12) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(spacing: 10) {
                    Slot(symbol: Icon.item(item.kind), size: 38)
                    Text(item.name.uppercased()).font(.display(17)).tracking(1.5).foregroundStyle(Pal.goldBright)
                    Spacer()
                    RoundKey(symbol: "xmark", size: 30) { model.choose(nil) }
                }
                if item.kind == "bomb", let r = model.session.aimRange {
                    Text("Face where it should land. The ring on the ground shows the blast.").font(.text(14)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 8) {
                        RoundKey(symbol: "minus", size: 36) { model.aim(by: -5) }
                        Text("\(Int(r)) m").font(.number(18)).foregroundStyle(Pal.bone).frame(minWidth: 58)
                        RoundKey(symbol: "plus", size: 36) { model.aim(by: 5) }
                        Button("Throw") { model.throwBomb() }.buttonStyle(KeyStyle.danger.asWide())
                    }
                } else if item.kind == "wire", v.me.fenceA != nil {
                    Text("First post is in. Walk to where the fence should end, then set the second.").font(.text(14)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 8) {
                        Button("Set second post") { model.use("wire") }.buttonStyle(KeyStyle.gold.asWide().sized(13))
                        Button("Pull it up") { model.cancelFence() }.buttonStyle(KeyStyle.quiet.sized(13))
                    }
                } else {
                    Text(item.hint).font(.text(14)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                    Button(item.kind == "bomb" ? "Aim" : item.kind == "wire" ? "Set first post" : "Use") { model.use(item.kind) }
                        .buttonStyle(KeyStyle.gold.asWide())
                        .disabled(!(model.hud?.canAct ?? true))
                }
            }
        }
    }

    /// What you are carrying: a row of diamonds.
    @ViewBuilder private var pack: some View {
        if let items = v?.pack, !items.isEmpty {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 4) {
                    ForEach(items) { item in
                        Button { model.choose(item.kind) } label: {
                            Slot(symbol: Icon.item(item.kind), size: 48, lit: model.chosen == item.kind, count: item.n)
                        }
                        .buttonStyle(PressStyle())
                    }
                }
                .padding(.vertical, 6)
                .padding(.horizontal, 2)
            }
        }
    }

    /// The ring of actions under the right thumb.
    private var actions: some View {
        ZStack(alignment: .bottomTrailing) {
            Color.clear.frame(width: 150, height: 132)
            ActionKey(symbol: model.scanning ? "map.fill" : "scope", label: model.scanning ? "Map" : "Scan", size: 78, tint: Pal.goldBright) { model.toggleScan() }
            if let v { attack(v).offset(x: -88, y: -4) }
            ActionKey(symbol: model.zoom == 2 ? "location.north.line.fill" : "arrow.up.left.and.arrow.down.right", label: "", size: 42, tint: Pal.bone) { model.cycleView() }
                .offset(x: -64, y: -84)
        }
    }

    @ViewBuilder private func attack(_ v: GameView) -> some View {
        let can = (model.hud?.canAct ?? true) && v.phase == "play"
        if v.mode == "zombie" && v.me.team == 0 && !v.me.turned {
            ActionKey(symbol: "hand.raised.fill", label: v.me.cool > 0 ? "\(Int(v.me.cool.rounded(.up)))" : "Shove", size: 58, tint: Pal.red, off: !can || v.me.cool > 0) { model.strike() }
        } else if v.mode == "ctf" && setup.rules.depth == "deep" {
            ActionKey(symbol: "bolt.fill", label: "Strike", size: 58, tint: Pal.red, off: !can || v.foe == nil || v.me.cool > 0) { model.strike() }
        }
    }
}

/// One round action button with its name underneath.
struct ActionKey: View {
    let symbol: String
    let label: String
    var size: CGFloat = 60
    var tint: Color = Pal.bone
    var off = false
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            ZStack {
                Circle().fill(RadialGradient(colors: [Color(hex: 0x2c2823).opacity(0.95), Color.black.opacity(0.85)], center: .center, startRadius: 2, endRadius: size * 0.6))
                Circle().strokeBorder(tint.opacity(0.9), lineWidth: 1.5)
                Circle().strokeBorder(tint.opacity(0.3), lineWidth: 1).padding(5)
                VStack(spacing: 2) {
                    Image(systemName: symbol).font(.system(size: size * 0.32, weight: .semibold))
                    if !label.isEmpty { Text(label.uppercased()).font(.label(max(8, size * 0.13))).tracking(1) }
                }
                .foregroundStyle(tint)
            }
            .frame(width: size, height: size)
            .contentShape(Circle())
        }
        .buttonStyle(PressStyle())
        .disabled(off)
        .opacity(off ? 0.4 : 1)
    }
}

/// Mood over the scene: darkness at the edges, and a red wash when in danger.
struct Atmosphere: View {
    let danger: Bool
    let clock: Double
    var body: some View {
        ZStack {
            LinearGradient(stops: [.init(color: .black.opacity(0.78), location: 0), .init(color: .clear, location: 0.36), .init(color: .clear, location: 0.6), .init(color: .black.opacity(0.82), location: 1)], startPoint: .top, endPoint: .bottom)
            RadialGradient(colors: [.clear, .black.opacity(0.55)], center: .center, startRadius: 150, endRadius: 520)
            if danger {
                RadialGradient(stops: [.init(color: .clear, location: 0.6), .init(color: Pal.red.opacity(0.7), location: 1)], center: .center, startRadius: 0, endRadius: 540)
                    .opacity(0.6 + 0.4 * sin(clock * 6))
            }
        }
        .ignoresSafeArea()
        .allowsHitTesting(false)
    }
}

/// The scene: the real ground from above and behind, with the game drawn onto it.
/// It is redrawn only when the model says the scene has moved (about three times a second),
/// not on every tick, which keeps the map light.
struct WorldMap: View, Equatable {
    let model: PlayModel
    let tick: Int
    let zoom: Int
    let paused: Bool                         // hidden behind the scanner: leave the camera alone
    let look: MapLook
    @State private var camera: MapCameraPosition = .automatic

    static func == (a: WorldMap, b: WorldMap) -> Bool { a.tick == b.tick && a.zoom == b.zoom && a.paused == b.paused && a.look == b.look }


    var body: some View {
        Map(position: $camera, interactionModes: []) {
            ground
            marks
        }
        .mapStyle(.scene(look))
        .mapControlVisibility(.hidden)
        .saturation(0.7)
        .contrast(1.08)
        .onAppear { camera = model.cameraPosition }
        .onChange(of: tick) { _, _ in if !paused && model.cameraShouldMove() { withAnimation(.linear(duration: 0.32)) { camera = model.cameraPosition } } }
        .onChange(of: zoom) { _, _ in withAnimation(.easeInOut(duration: 0.7)) { camera = model.cameraPosition } }
        .onChange(of: paused) { _, on in if !on { camera = model.cameraPosition } }
    }

    @MapContentBuilder private var ground: some MapContent {
        ForEach(Array(model.lands.enumerated()), id: \.offset) { k, land in
            MapPolygon(coordinates: land).foregroundStyle(Pal.team(k).opacity(0.2))
        }
        ForEach(model.boundary.count > 2 ? [0] : [], id: \.self) { _ in
            MapPolygon(coordinates: model.boundary).foregroundStyle(Color.clear).stroke(Pal.goldBright, lineWidth: 2.5)
        }
        ForEach(model.rings) { r in
            MapCircle(center: r.at, radius: r.radius).foregroundStyle(r.tint.opacity(r.fill)).stroke(r.tint, lineWidth: 1.5)
        }
        ForEach(model.lines) { l in
            MapPolyline(coordinates: l.pts).stroke(l.tint, lineWidth: l.width)
        }
    }

    @MapContentBuilder private var marks: some MapContent {
        ForEach(model.pins) { p in
            Annotation("", coordinate: p.at, anchor: p.kind == .slot || p.kind == .mate ? .bottom : .center) {
                PinView(pin: p, turn: model.arrowTurn)
            }
        }
    }
}

/// How one thing on the map looks.
struct PinView: View {
    let pin: Pin
    let turn: Double
    var body: some View {
        Group {
            switch pin.kind {
            case .slot:
                Slot(symbol: pin.symbol, tint: pin.tint, size: pin.size)
                    .shadow(color: pin.tint.opacity(0.8), radius: 8)
            case .mate:
                Crest(look: pin.look ?? Look(), cls: pin.cls, size: 30)
                    .overlay(alignment: .top) { flag.offset(y: -16) }
            case .me:
                ZStack {
                    Circle().fill(RadialGradient(colors: [pin.tint.opacity(0.55), .clear], center: .center, startRadius: 2, endRadius: 30)).frame(width: 60, height: 60)
                    Circle().fill(Color.black.opacity(0.75)).frame(width: 30, height: 30)
                    Circle().strokeBorder(Pal.goldLine, lineWidth: 2).frame(width: 30, height: 30)
                    ArrowShape().fill(Pal.goldBright).frame(width: 13, height: 15).rotationEffect(.degrees(turn))
                }
                .overlay(alignment: .top) { flag.offset(y: -8) }
            case .ping:
                Circle().fill(Pal.red).frame(width: 12, height: 12).shadow(color: Pal.red, radius: 8)
            }
        }
        .opacity(pin.faded ? 0.45 : 1)
    }
    @ViewBuilder private var flag: some View {
        if pin.carrying >= 0 {
            Image(systemName: "flag.fill").font(.system(size: 16, weight: .bold)).foregroundStyle(Pal.team(pin.carrying)).shadow(color: .black, radius: 2)
        }
    }
}

/// Top right: the whole field (or, when wandering, the ground around you) seen from above.
struct MiniMap: View {
    @ObservedObject var model: PlayModel
    private let side: CGFloat = 96

    var body: some View {
        Canvas { ctx, size in
            let setup = model.session.setup, me = model.me
            let centre = setup.field == nil ? me : Pt.zero
            let span = (setup.field?.radius ?? 130) * 1.12
            let k = Double(size.width) / 2 / span
            func at(_ p: Pt) -> CGPoint { CGPoint(x: Double(size.width) / 2 + (p.x - centre.x) * k, y: Double(size.height) / 2 - (p.y - centre.y) * k) }
            func outline(_ pts: [Pt]) -> Path {
                var path = Path()
                for (i, p) in pts.enumerated() { if i == 0 { path.move(to: at(p)) } else { path.addLine(to: at(p)) } }
                path.closeSubpath()
                return path
            }
            if let f = setup.field {
                if f.teams >= 2 { for t in 0..<f.teams { ctx.fill(outline(f.land(t, step: 6)), with: .color(Pal.team(t).opacity(0.38))) } }
                ctx.stroke(outline(f.boundary), with: .color(Pal.gold), lineWidth: 1)
                if f.teams >= 2 {
                    for (t, b) in f.bases.enumerated() {
                        let c = at(b)
                        ctx.fill(Path(CGRect(x: c.x - 3, y: c.y - 3, width: 6, height: 6)), with: .color(Pal.team(t)))
                    }
                    let j = at(f.jail.pt)
                    ctx.stroke(Path(CGRect(x: j.x - 3, y: j.y - 3, width: 6, height: 6)), with: .color(Pal.bone), lineWidth: 1)
                }
            }
            if let v = model.view {
                for m in v.marks { let c = at(Pt(x: m.x, y: m.y)); ctx.fill(Path(ellipseIn: CGRect(x: c.x - 2.5, y: c.y - 2.5, width: 5, height: 5)), with: .color(m.done ? Pal.steel : Color(hex: 0x7fe0c8))) }
                for s in v.scan { if let x = s.x, let y = s.y { let c = at(Pt(x: x, y: y)); ctx.fill(Path(ellipseIn: CGRect(x: c.x - 2, y: c.y - 2, width: 4, height: 4)), with: .color(Icon.tint(s))) } }
                for fl in v.flags { if let x = fl.x, let y = fl.y, fl.state != "home" { let c = at(Pt(x: x, y: y)); ctx.fill(Diamond().path(in: CGRect(x: c.x - 4, y: c.y - 4, width: 8, height: 8)), with: .color(Pal.team(fl.team))) } }
                for m in v.mates { let c = at(Pt(x: m.x, y: m.y)); ctx.fill(Path(ellipseIn: CGRect(x: c.x - 2.5, y: c.y - 2.5, width: 5, height: 5)), with: .color(Pal.bone)) }
                for q in v.pings { let c = at(q); ctx.fill(Path(ellipseIn: CGRect(x: c.x - 3, y: c.y - 3, width: 6, height: 6)), with: .color(Pal.red)) }
            }
            // You: an arrowhead pointing the way you face.
            let c = at(me)
            var arrow = ArrowShape().path(in: CGRect(x: -5, y: -6, width: 10, height: 12))
            arrow = arrow.applying(CGAffineTransform(rotationAngle: CGFloat(model.heading * .pi / 180))).applying(CGAffineTransform(translationX: c.x, y: c.y))
            ctx.fill(arrow, with: .color(Pal.goldBright))
        }
        .frame(width: side, height: side)
        .background(Color.black.opacity(0.62))
        .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.7), lineWidth: 1))
        .overlay(Brackets(arm: 9).stroke(Pal.gold, lineWidth: 1.5))
        .overlay(alignment: .topLeading) { Text("N").font(.label(9)).foregroundStyle(Pal.gold).padding(4) }
    }
}

/// A strip of compass across the top, with a marker for where you should be heading.
struct CompassBar: View {
    let heading: Double
    let target: TargetReading?
    private let span = 150.0                  // degrees shown across the bar

    var body: some View {
        VStack(spacing: 3) {
            Canvas { ctx, size in
                let ppd = Double(size.width) / span, cx = Double(size.width) / 2
                var a = ((heading - span / 2) / 15).rounded(.up) * 15
                while a <= heading + span / 2 {
                    let x = cx + (a - heading) * ppd, az = Int(Geo.norm360(a).rounded()) % 360
                    let edge = 1 - min(1, abs(a - heading) / (span / 2))
                    if az % 90 == 0 {
                        let letter = ["N", "E", "S", "W"][az / 90]
                        ctx.draw(Text(letter).font(.display(15)).foregroundColor(az == 0 ? Pal.goldBright : Pal.bone.opacity(0.35 + 0.65 * edge)), at: CGPoint(x: x, y: 9))
                    } else {
                        var tick = Path()
                        tick.move(to: CGPoint(x: x, y: az % 45 == 0 ? 3 : 6))
                        tick.addLine(to: CGPoint(x: x, y: 14))
                        ctx.stroke(tick, with: .color(Pal.bone.opacity(0.15 + 0.55 * edge)), lineWidth: 1)
                    }
                    a += 15
                }
                if let t = target {
                    let off = max(-span / 2 + 4, min(span / 2 - 4, t.turn))
                    let x = cx + off * ppd
                    let tint = t.team.map { Pal.team($0) } ?? Pal.goldBright
                    ctx.fill(Diamond().path(in: CGRect(x: x - 6, y: 17, width: 12, height: 12)), with: .color(tint))
                    ctx.stroke(Diamond().path(in: CGRect(x: x - 6, y: 17, width: 12, height: 12)), with: .color(Pal.bone), lineWidth: 1)
                }
                var mid = Path()
                mid.move(to: CGPoint(x: cx, y: 0)); mid.addLine(to: CGPoint(x: cx, y: 4))
                ctx.stroke(mid, with: .color(Pal.goldBright), lineWidth: 2)
            }
            .frame(height: 30)
            .background(LinearGradient(colors: [.clear, Color.black.opacity(0.5), .clear], startPoint: .leading, endPoint: .trailing))
            if let t = target {
                HStack(spacing: 8) {
                    if abs(t.turn) > 75 { Image(systemName: t.turn < 0 ? "arrow.turn.up.left" : "arrow.turn.up.right").font(.system(size: 11, weight: .bold)) }
                    Text(t.label.uppercased()).font(.label(11)).tracking(1.8)
                    Text("\(Int(t.metres)) m").font(.label(12)).monospacedDigit().foregroundStyle(Pal.goldBright)
                }
                .foregroundStyle(Pal.bone)
                .padding(.horizontal, 10).padding(.vertical, 3)
                .background(Capsule().fill(Color.black.opacity(0.55)))
            }
        }
    }
}

/// Practice mode only: a thumb stick that walks you about.
struct Joystick: View {
    let move: (Double, Double) -> Void      // turn (-1 left ... 1 right), walk (-1 back ... 1 ahead)
    @State private var knob: CGSize = .zero
    private let radius: CGFloat = 56
    private let travel: CGFloat = 34

    var body: some View {
        ZStack {
            Circle().fill(Color.black.opacity(0.5))
            Circle().strokeBorder(Pal.steel, lineWidth: 1)
            Circle().strokeBorder(Pal.gold.opacity(0.35), lineWidth: 1).padding(16)
            Circle()
                .fill(RadialGradient(colors: [Pal.goldBright, Pal.goldDark], center: .center, startRadius: 1, endRadius: 22))
                .frame(width: 40, height: 40)
                .offset(knob)
        }
        .frame(width: radius * 2, height: radius * 2)
        .contentShape(Circle())
        .gesture(
            DragGesture(minimumDistance: 0)
                .onChanged { g in
                    var dx = g.location.x - radius, dy = g.location.y - radius
                    let d = max(1, (dx * dx + dy * dy).squareRoot())
                    if d > travel { dx *= travel / d; dy *= travel / d }
                    knob = CGSize(width: dx, height: dy)
                    move(Double(dx / travel), Double(-dy / travel))
                }
                .onEnded { _ in
                    withAnimation(.easeOut(duration: 0.15)) { knob = .zero }
                    move(0, 0)
                }
        )
    }
}

/// The menu a player can open mid-game.
struct PauseCard: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel
    var body: some View {
        ZStack {
            Color.black.opacity(0.78).ignoresSafeArea()
            Panel {
                VStack(alignment: .leading, spacing: 14) {
                    Text(model.practice && !model.shared ? "PAUSED" : "MENU").font(.display(26)).tracking(4).foregroundStyle(Pal.bone).frame(maxWidth: .infinity)
                    Rule()
                    if (!model.practice || model.shared) && !model.session.isWander {
                        Text("The game carries on while this is open.").font(.text(14)).foregroundStyle(Pal.gold)
                    }
                    Caption("MAP")
                    Choice(options: MapLook.allCases.filter { $0 != .world || WorldScene.has(theme: model.session.setup.theme) }.map { ($0, $0.label) }, pick: $app.mapLook)
                    Toggle(isOn: Binding(get: { app.sound.effects }, set: { app.setSound(effects: $0, voice: app.sound.voice) })) {
                        Text("Sound effects").font(.text(16)).foregroundStyle(Pal.bone)
                    }.tint(Pal.gold)
                    Toggle(isOn: Binding(get: { app.sound.voice }, set: { app.setSound(effects: app.sound.effects, voice: $0) })) {
                        Text("Spoken warnings").font(.text(16)).foregroundStyle(Pal.bone)
                    }.tint(Pal.gold)
                    Button("Return to the game") { model.pause(false) }.buttonStyle(KeyStyle.gold.asWide())
                    if let r = model.room, r.lobby?.iAmCaptain == true, !model.finished {
                        Button("End the game for everyone") { r.client.endGame(); model.pause(false) }.buttonStyle(KeyStyle.quiet.asWide())
                    }
                    Button(model.session.isWander ? "End the walk" : model.shared ? "Leave the game" : "Abandon the game") { app.leaveGame() }.buttonStyle(KeyStyle.danger.asWide())
                }
            }
            .padding(26)
        }
    }
}

/// What a finished game came to.
struct ResultsCard: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var model: PlayModel
    @State private var shown = false

    private var title: (String, Color) {
        guard let v = model.view, let r = v.result else { return ("Game over", Pal.bone) }
        if v.mode == "zombie" {
            if r.won { return (v.me.team == 1 && !r.turned ? "The horde wins" : "Rescued", Pal.goldBright) }
            return (r.turned ? "You turned" : v.me.team == 1 ? "They got away" : "Overrun", Pal.red)
        }
        if r.won { return ("Victory", Pal.goldBright) }
        return r.draw ? ("A draw", Pal.bone) : ("Defeat", Pal.red)
    }

    var body: some View {
        ZStack {
            Color.black.opacity(0.8).ignoresSafeArea()
            ScrollView {
                VStack(spacing: 14) {
                    Text(title.0.uppercased()).font(.display(40)).tracking(6).foregroundStyle(title.1)
                        .shadow(color: title.1.opacity(0.6), radius: 16)
                        .scaleEffect(shown ? 1 : 1.25).opacity(shown ? 1 : 0)
                    Rule(color: title.1)
                    if let v = model.view, v.mode == "ctf" {
                        Text("Final score  " + v.score.map(String.init).joined(separator: "  –  ")).font(.text(16)).foregroundStyle(Pal.bone)
                    }
                    if let r = model.reward {
                        if r.levelUp > 0 { Burst(title: "Level up", number: "\(r.levelUp)", size: 170) }
                        Panel { rewardLines(r) }
                    }
                    if let r = model.room {
                        // A shared game: only the captain can call everyone back for another.
                        if r.lobby?.iAmCaptain == true {
                            Button("Back to the lobby") { r.client.again() }.buttonStyle(KeyStyle.gold.asWide())
                        } else {
                            Text("Waiting for the captain to call everyone back to the lobby.")
                                .font(.text(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                        }
                        Button("Leave") { app.leaveGame() }.buttonStyle(KeyStyle.quiet.asWide())
                    } else {
                        HStack(spacing: 10) {
                            Button("Play again") { app.again() }.buttonStyle(KeyStyle.gold.asWide())
                            Button("Home") { app.leaveGame() }.buttonStyle(KeyStyle.quiet)
                        }
                    }
                }
                .padding(24)
                .padding(.top, 30)
            }
        }
        .onAppear { withAnimation(.easeOut(duration: 0.5)) { shown = true } }
    }

    private func rewardLines(_ r: Reward) -> some View {
        VStack(alignment: .leading, spacing: 9) {
            ForEach(Array((r.lines ?? []).enumerated()), id: \.offset) { _, l in
                HStack {
                    Text(l.label).font(.text(15)).foregroundStyle(Pal.bone)
                    Spacer()
                    Text("+\(Int(l.xp))").font(.label(13)).monospacedDigit().foregroundStyle(Pal.gold)
                }
            }
            ForEach(r.done) { c in
                HStack {
                    Diamond().fill(Pal.goldBright).frame(width: 8, height: 8)
                    Text(c.name).font(.text(15)).foregroundStyle(Pal.goldBright)
                    Spacer()
                    Text("+75").font(.label(13)).monospacedDigit().foregroundStyle(Pal.gold)
                }
            }
            Rectangle().fill(Pal.steel.opacity(0.5)).frame(height: 1)
            HStack {
                Text("EXPERIENCE").font(.label(12)).tracking(2.5).foregroundStyle(Pal.dim)
                Spacer()
                Text("+\(Int(r.total) + 75 * r.done.count)").font(.number(24)).foregroundStyle(Pal.goldBright)
            }
            if r.levelUp > 0 {
                Text(app.level.rank.uppercased()).font(.display(15)).tracking(3).foregroundStyle(Pal.gold).frame(maxWidth: .infinity)
            }
        }
    }
}

/// The scanner: hold the phone up and turn. The sky stays put while you move, and anything
/// worth walking to stands on the horizon as a column of light.
struct ScannerView: View {
    let heading: Double
    let scan: [ScanItem]
    let theme: String
    let locked: String?

    private var sky: [Color] {
        switch theme {
        case "neon": return [Color(hex: 0x05030f), Color(hex: 0x1a0b3a), Color(hex: 0x5a1a6e)]
        case "waste": return [Color(hex: 0x0a0805), Color(hex: 0x2a1d0e), Color(hex: 0x6e4a1c)]
        default: return [Color(hex: 0x04060f), Color(hex: 0x0e1836), Color(hex: 0x2c3f6e)]
        }
    }
    private static let stars: [(az: Double, alt: Double, size: Double, phase: Double)] = {
        var seed: UInt64 = 0x9e3779b97f4a7c15
        func next() -> Double {
            seed ^= seed << 13; seed ^= seed >> 7; seed ^= seed << 17
            return Double(seed % 100_000) / 100_000
        }
        return (0..<420).map { _ in (next() * 360, next(), 1.1 + next() * next() * 2.6, next() * 6.28) }
    }()

    /// Where on the screen something at this compass bearing sits, or nil when it is out of view.
    private func x(_ brg: Double, _ w: CGFloat, margin: Double = 0) -> CGFloat? {
        let d = Geo.angDiff(heading, brg)
        guard abs(d) <= Scanner.fov / 2 + margin else { return nil }
        return w / 2 + CGFloat(d / Scanner.fov) * w
    }
    private func ridge(_ az: Double, _ k: Double) -> Double {
        let a = az * .pi / 180
        return 0.5 + 0.22 * sin(a * 3 + k) + 0.16 * sin(a * 7 + k * 2.3) + 0.1 * sin(a * 13 + k * 4.1)
    }

    var body: some View {
        GeometryReader { geo in
            let w = geo.size.width, h = geo.size.height, horizon = h * 0.62
            ZStack {
                LinearGradient(colors: sky, startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.66))
                TimelineView(.animation(minimumInterval: 1 / 20)) { time in
                    Canvas { ctx, size in
                        let now = time.date.timeIntervalSinceReferenceDate
                        for s in Self.stars {
                            guard let sx = x(s.az, w, margin: 2) else { continue }
                            let sy = horizon * CGFloat((1 - s.alt) * 0.98)
                            let glow = 0.45 + 0.55 * sin(now * 1.3 + s.phase)
                            ctx.fill(Path(ellipseIn: CGRect(x: sx, y: sy, width: CGFloat(s.size), height: CGFloat(s.size))), with: .color(Pal.bone.opacity(0.35 + 0.6 * glow * (0.3 + 0.7 * s.alt))))
                        }
                        // Columns of light, behind the hills.
                        for it in scan {
                            guard let bx = x(it.brg, w, margin: 6) else { continue }
                            let tint = Icon.tint(it), half = CGFloat(7 + 16 * it.sig)
                            let beam = Path(CGRect(x: bx - half, y: 0, width: half * 2, height: horizon + 8))
                            ctx.fill(beam, with: .linearGradient(Gradient(colors: [tint.opacity(0), tint.opacity(0.18 + 0.5 * it.sig)]), startPoint: CGPoint(x: bx, y: horizon * 0.12), endPoint: CGPoint(x: bx, y: horizon)))
                            let core = Path(CGRect(x: bx - 1, y: horizon * 0.2, width: 2, height: horizon * 0.8))
                            ctx.fill(core, with: .linearGradient(Gradient(colors: [tint.opacity(0), Pal.bone.opacity(0.55 + 0.4 * sin(now * 3 + it.brg))]), startPoint: CGPoint(x: bx, y: horizon * 0.2), endPoint: CGPoint(x: bx, y: horizon)))
                        }
                        // Two lines of hills that slide past as you turn.
                        for (layer, shade) in [(0.0, Color(hex: 0x0d0f16)), (1.0, Color(hex: 0x050506))] {
                            var hills = Path()
                            hills.move(to: CGPoint(x: 0, y: size.height))
                            var px: CGFloat = 0
                            while px <= w + 4 {
                                let az = heading + Double(px / w - 0.5) * Scanner.fov
                                let lift = ridge(az, layer * 1.7 + 0.4) * (layer == 0 ? 70 : 38)
                                hills.addLine(to: CGPoint(x: px, y: horizon - CGFloat(lift) + CGFloat(layer) * 40))
                                px += 4
                            }
                            hills.addLine(to: CGPoint(x: w, y: size.height))
                            hills.closeSubpath()
                            ctx.fill(hills, with: .color(shade))
                        }
                    }
                }
                // What each column is, standing at its foot.
                ForEach(scan) { it in
                    if let bx = x(it.brg, w) {
                        Slot(symbol: Icon.thing(it), tint: Icon.tint(it), size: CGFloat(34 + 26 * it.sig), lit: it.id == locked)
                            .shadow(color: Icon.tint(it).opacity(0.9), radius: 12)
                            .position(x: bx, y: horizon - 26 - CGFloat((1 - it.sig) * 60))
                    }
                }
                // The sights.
                Brackets(arm: 16).stroke(locked == nil ? Pal.gold.opacity(0.5) : Pal.goldBright, lineWidth: 1.5)
                    .frame(width: 124, height: 150)
                    .position(x: w / 2, y: horizon - 56)
            }
        }
    }
}
