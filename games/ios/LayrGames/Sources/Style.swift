import GameCore
import SwiftUI

// The look of every screen: a dark-fantasy game menu. Smoke and embers behind, thin steel
// lines, gold corner brackets, diamond slots, a flared roman typeface for anything that is a title.

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xff) / 255, green: Double((hex >> 8) & 0xff) / 255, blue: Double(hex & 0xff) / 255)
    }
}

enum Pal {
    static let ink = Color(hex: 0x0b0a09)          // the darkest: page background
    static let night = Color(hex: 0x171513)        // panels
    static let slate = Color(hex: 0x2b2824)        // unlit parts, wells
    static let steel = Color(hex: 0x6e685f)        // hairlines
    static let bone = Color(hex: 0xe9dfcc)         // text
    static let dim = Color(hex: 0x9c9384)          // quieter text
    static let gold = Color(hex: 0xd2ab5e)
    static let goldBright = Color(hex: 0xf4dc9c)
    static let goldDark = Color(hex: 0x6b4a16)
    static let red = Color(hex: 0xd0433a)
    static let redDark = Color(hex: 0x5a1512)
    static let green = Color(hex: 0x58b97a)
    static let blue = Color(hex: 0x4f8fdc)
    static let ember = Color(hex: 0xff8a3c)
    static let teams: [Color] = [Color(hex: 0xc8443c), Color(hex: 0x3f7fd6), Color(hex: 0x3aa06c), Color(hex: 0xd6a32e)]
    static func team(_ k: Int) -> Color { k >= 0 && k < teams.count ? teams[k] : bone }
    /// Common, uncommon, rare, epic, legendary.
    static let rarity: [Color] = [Color(hex: 0xa9a59c), Color(hex: 0x58b97a), Color(hex: 0x4f8fdc), Color(hex: 0xa767e0), Color(hex: 0xf0b84a)]
    static func rarity(_ r: Int?) -> Color { rarity[max(0, min(rarity.count - 1, r ?? 0))] }
    static var goldLine: LinearGradient { LinearGradient(colors: [goldBright, gold, goldDark], startPoint: .top, endPoint: .bottom) }
}

extension Font {
    /// Titles, buttons, names: a flared roman face. Set it in capitals with a little tracking.
    static func display(_ size: CGFloat) -> Font { .custom("Marcellus-Regular", size: size) }
    /// Sentences.
    static func text(_ size: CGFloat) -> Font { .system(size: size) }
    /// Small labels and numbers.
    static func label(_ size: CGFloat) -> Font { .system(size: size, weight: .semibold) }
    /// Numbers. The display face draws 0 and 1 like the letters O and I, so figures use this instead.
    static func number(_ size: CGFloat) -> Font { .system(size: size, weight: .medium, design: .serif).monospacedDigit() }
}

// MARK: - Shapes

struct Diamond: InsettableShape {
    var inset: CGFloat = 0
    func path(in rect: CGRect) -> Path {
        let r = rect.insetBy(dx: inset, dy: inset)
        var p = Path()
        p.move(to: CGPoint(x: r.midX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.midY))
        p.addLine(to: CGPoint(x: r.midX, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX, y: r.midY))
        p.closeSubpath()
        return p
    }
    func inset(by amount: CGFloat) -> Diamond { var s = self; s.inset += amount; return s }
}

/// A rectangle with its corners cut off at an angle.
struct Chamfer: InsettableShape {
    var cut: CGFloat = 9
    var inset: CGFloat = 0
    func path(in rect: CGRect) -> Path {
        let r = rect.insetBy(dx: inset, dy: inset)
        let c = min(cut, min(r.width, r.height) / 2)
        var p = Path()
        p.move(to: CGPoint(x: r.minX + c, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX - c, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.minY + c))
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY - c))
        p.addLine(to: CGPoint(x: r.maxX - c, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX + c, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX, y: r.maxY - c))
        p.addLine(to: CGPoint(x: r.minX, y: r.minY + c))
        p.closeSubpath()
        return p
    }
    func inset(by amount: CGFloat) -> Chamfer { var s = self; s.inset += amount; return s }
}

/// Four corner brackets, the frame's only ornament.
struct Brackets: Shape {
    var arm: CGFloat = 14
    func path(in r: CGRect) -> Path {
        var p = Path()
        let a = min(arm, min(r.width, r.height) / 2)
        let xs: [(CGFloat, CGFloat)] = [(r.minX, 1), (r.maxX, -1)], ys: [(CGFloat, CGFloat)] = [(r.minY, 1), (r.maxY, -1)]
        for (x, sx) in xs {
            for (y, sy) in ys {
                p.move(to: CGPoint(x: x + a * sx, y: y))
                p.addLine(to: CGPoint(x: x, y: y))
                p.addLine(to: CGPoint(x: x, y: y + a * sy))
            }
        }
        return p
    }
}

/// A solid arrowhead pointing up; rotate it to point anywhere.
struct ArrowShape: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.midX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY))
        p.addLine(to: CGPoint(x: r.midX, y: r.maxY - r.height * 0.28))
        p.addLine(to: CGPoint(x: r.minX, y: r.maxY))
        p.closeSubpath()
        return p
    }
}

// MARK: - Backdrop

/// Sparks drifting upward. Sits behind menus and over the game scene.
struct Embers: View {
    var count = 26
    var color: Color = Pal.ember
    var body: some View {
        TimelineView(.animation(minimumInterval: 1.0 / 24.0)) { tl in
            Canvas { ctx, size in
                let t = tl.date.timeIntervalSinceReferenceDate
                ctx.blendMode = .plusLighter
                for i in 0..<count {
                    let a = Double(hash3(i, 1, 7) % 1000) / 1000, b = Double(hash3(i, 2, 7) % 1000) / 1000, c = Double(hash3(i, 3, 7) % 1000) / 1000
                    var y = b - t * (0.012 + c * 0.03)
                    y -= y.rounded(.down)
                    let x = a + sin(t * (0.3 + c) + a * 40) * 0.02
                    let glow = 0.25 + 0.75 * abs(sin(t * (0.8 + c * 1.5) + b * 30))
                    let r = 1.0 + c * 2.2
                    let rect = CGRect(x: x * size.width - r, y: y * size.height - r, width: r * 2, height: r * 2)
                    ctx.fill(Path(ellipseIn: rect.insetBy(dx: -r * 1.6, dy: -r * 1.6)), with: .color(color.opacity(0.10 * glow)))
                    ctx.fill(Path(ellipseIn: rect), with: .color(color.opacity(0.75 * glow)))
                }
            }
        }
        .allowsHitTesting(false)
    }
}

/// What every menu sits on: near-black, lit from above like a hall with one high window.
struct Backdrop: View {
    var body: some View {
        ZStack {
            Pal.ink
            RadialGradient(colors: [Color(hex: 0x3a2c1c).opacity(0.9), Pal.ink.opacity(0)], center: UnitPoint(x: 0.5, y: 0.08), startRadius: 0, endRadius: 520)
            LinearGradient(colors: [.clear, Color.black.opacity(0.7)], startPoint: .center, endPoint: .bottom)
            Embers()
        }
        .ignoresSafeArea()
    }
}

// MARK: - Building blocks

/// The frame a block of content sits in.
struct Panel<Content: View>: View {
    var fill: Color = Pal.night
    var edge: Color = Pal.gold
    var pad: CGFloat = 14
    @ViewBuilder var content: () -> Content
    var body: some View {
        content()
            .padding(pad)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(
                LinearGradient(colors: [fill.opacity(0.94), Color.black.opacity(0.9)], startPoint: .top, endPoint: .bottom)
            )
            .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.45), lineWidth: 1))
            .overlay(Brackets().stroke(edge, lineWidth: 1.5))
    }
}

/// A small heading: a diamond and tracked capitals.
struct Caption: View {
    let text: String
    var color: Color = Pal.gold
    init(_ text: String, color: Color = Pal.gold) { self.text = text; self.color = color }
    var body: some View {
        HStack(spacing: 7) {
            Diamond().fill(color).frame(width: 6, height: 6)
            Text(text.uppercased()).font(.label(11)).tracking(2.2).foregroundStyle(color)
            Rectangle().fill(color.opacity(0.25)).frame(height: 1)
        }
    }
}

/// A line with a diamond in the middle.
struct Rule: View {
    var color: Color = Pal.gold
    var body: some View {
        HStack(spacing: 8) {
            Rectangle().fill(LinearGradient(colors: [.clear, color.opacity(0.7)], startPoint: .leading, endPoint: .trailing)).frame(height: 1)
            Diamond().stroke(color, lineWidth: 1).frame(width: 8, height: 8)
            Rectangle().fill(LinearGradient(colors: [color.opacity(0.7), .clear], startPoint: .leading, endPoint: .trailing)).frame(height: 1)
        }
    }
}

/// A forged button: cut corners, a metal edge, a fill that glows when pressed.
struct KeyStyle: ButtonStyle {
    var face: Color = Color(hex: 0x7a5519)
    var lip: Color = Color(hex: 0x2a1c07)
    var text: Color = Pal.goldBright
    var edge: Color = Pal.gold
    var size: CGFloat = 15
    var wide = false
    func makeBody(configuration: Configuration) -> some View {
        let down = configuration.isPressed
        return configuration.label
            .font(.display(size))
            .tracking(1.6)
            .textCase(.uppercase)
            .foregroundStyle(text)
            .multilineTextAlignment(.center)
            .lineLimit(2)
            .minimumScaleFactor(0.7)
            .padding(.horizontal, 16)
            .frame(maxWidth: wide ? .infinity : nil, minHeight: 46)
            .background(Chamfer().fill(LinearGradient(colors: [face, lip], startPoint: .top, endPoint: .bottom)))
            .overlay(Chamfer().inset(by: 3).stroke(edge.opacity(0.28), lineWidth: 1))
            .overlay(Chamfer().strokeBorder(edge, lineWidth: 1.2))
            .brightness(down ? 0.14 : 0)
            .scaleEffect(down ? 0.98 : 1)
            .animation(.easeOut(duration: 0.12), value: down)
    }
}
extension KeyStyle {
    static var gold: KeyStyle { KeyStyle() }
    static var quiet: KeyStyle { KeyStyle(face: Color(hex: 0x26231f), lip: Color(hex: 0x100f0d), text: Pal.bone, edge: Pal.steel) }
    static var danger: KeyStyle { KeyStyle(face: Color(hex: 0x8a241e), lip: Color(hex: 0x330b09), text: Color(hex: 0xffe1da), edge: Color(hex: 0xd0655b)) }
    static func team(_ k: Int) -> KeyStyle { KeyStyle(face: Pal.team(k).opacity(0.75), lip: Color(hex: 0x100f0d), text: Pal.bone, edge: Pal.team(k)) }
    func asWide(_ on: Bool = true) -> KeyStyle { var s = self; s.wide = on; return s }
    func sized(_ v: CGFloat) -> KeyStyle { var s = self; s.size = v; return s }
}

/// A round control with a symbol on it: back, menu, the steps of a dial.
struct RoundKey: View {
    let symbol: String
    var size: CGFloat = 40
    var tint: Color = Pal.bone
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: size * 0.38, weight: .semibold))
                .foregroundStyle(tint)
                .frame(width: size, height: size)
                .background(Circle().fill(Color.black.opacity(0.55)))
                .overlay(Circle().strokeBorder(Pal.steel, lineWidth: 1))
                .contentShape(Circle())
        }
        .buttonStyle(PressStyle())
    }
}
struct PressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .brightness(configuration.isPressed ? 0.18 : 0)
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .animation(.easeOut(duration: 0.12), value: configuration.isPressed)
    }
}

/// Pick one of a few things: a row of tabs, the chosen one underlined in gold.
struct Choice<T: Hashable>: View {
    let options: [(T, String)]
    @Binding var pick: T
    var body: some View {
        HStack(spacing: 0) {
            ForEach(Array(options.enumerated()), id: \.offset) { _, o in
                let on = pick == o.0
                Button { withAnimation(.easeOut(duration: 0.15)) { pick = o.0 } } label: {
                    VStack(spacing: 6) {
                        Text(o.1.uppercased())
                            .font(.display(13))
                            .tracking(0.8)
                            .lineLimit(2)
                            .minimumScaleFactor(0.6)
                            .multilineTextAlignment(.center)
                            .foregroundStyle(on ? Pal.goldBright : Pal.dim)
                            .frame(maxWidth: .infinity, minHeight: 34)
                        ZStack {
                            Rectangle().fill(on ? Pal.gold : Pal.steel.opacity(0.4)).frame(height: on ? 2 : 1)
                            if on { Diamond().fill(Pal.goldBright).frame(width: 8, height: 8) }
                        }
                        .frame(height: 8)
                    }
                    .padding(.horizontal, 3)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
    }
}

/// A number with a step down and a step up.
struct Dial: View {
    let label: String
    @Binding var value: Int
    let range: ClosedRange<Int>
    var step = 1
    var unit = ""
    var body: some View {
        HStack(spacing: 10) {
            Text(label).font(.text(16)).foregroundStyle(Pal.bone)
            Spacer(minLength: 4)
            RoundKey(symbol: "minus", size: 34) { value = max(range.lowerBound, value - step) }
            Text("\(value)\(unit)").font(.number(18)).foregroundStyle(Pal.goldBright).frame(minWidth: 52)
            RoundKey(symbol: "plus", size: 34) { value = min(range.upperBound, value + step) }
        }
    }
}

/// A thin bar, part filled.
struct Meter: View {
    let value: Double                  // 0 ... 1
    var color: Color = Pal.gold
    var height: CGFloat = 6
    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Rectangle().fill(Color.black.opacity(0.6))
                Rectangle()
                    .fill(LinearGradient(colors: [color, color.opacity(0.65)], startPoint: .top, endPoint: .bottom))
                    .frame(width: g.size.width * CGFloat(max(0, min(1, value))))
            }
            .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.7), lineWidth: 1))
        }
        .frame(height: height)
        .animation(.easeOut(duration: 0.3), value: value)
    }
}

/// A row of small diamonds, some lit.
struct Pips: View {
    let lit: Int
    let of: Int
    var color: Color = Pal.gold
    var size: CGFloat = 9
    var body: some View {
        HStack(spacing: 3) {
            ForEach(0..<max(0, of), id: \.self) { i in
                Diamond().fill(i < lit ? color : Pal.slate).frame(width: size, height: size)
                    .overlay(Diamond().stroke(i < lit ? color : Pal.steel.opacity(0.6), lineWidth: 1))
            }
        }
    }
}

/// The title bar of an inner screen.
struct TopBar: View {
    let title: String
    let back: () -> Void
    var body: some View {
        VStack(spacing: 10) {
            HStack(spacing: 12) {
                RoundKey(symbol: "chevron.left", action: back)
                Text(title.uppercased()).font(.display(22)).tracking(2.5).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.6)
                Spacer()
            }
            Rule()
        }
    }
}

// MARK: - Icons

/// Which symbol stands for each thing in the game.
enum Icon {
    static func item(_ kind: String?) -> String {
        switch kind {
        case "bomb": return "flame.fill"
        case "wire": return "link"
        case "cutters": return "scissors"
        case "medkit": return "cross.case.fill"
        case "shield": return "shield.lefthalf.filled"
        case "cloak": return "eye.slash.fill"
        case "radar": return "dot.radiowaves.left.and.right"
        case "decoy": return "person.2.fill"
        case "antidote": return "cross.vial.fill"
        case "crate": return "antenna.radiowaves.left.and.right"
        case "cache": return "shippingbox.fill"
        case "spirit": return "sparkle"
        case "relic": return "seal.fill"
        default: return "questionmark"
        }
    }
    static func relic(_ shape: String?) -> String {
        switch shape {
        case "coin": return "circle.circle.fill"
        case "key": return "key.fill"
        case "ring": return "circle.dashed"
        case "gem": return "diamond.fill"
        case "scroll": return "scroll.fill"
        case "skull": return "face.dashed.fill"
        case "idol": return "figure.stand"
        case "feather": return "leaf.fill"
        case "shell": return "fossil.shell.fill"
        case "mask": return "theatermasks.fill"
        case "orb": return "globe"
        case "rune": return "hexagon.fill"
        default: return "seal.fill"
        }
    }
    static func thing(_ s: ScanItem) -> String { s.kind == "relic" ? relic(s.shape) : item(s.kind) }
    static func tint(_ s: ScanItem) -> Color { s.kind == "relic" || s.kind == "spirit" ? Pal.rarity(s.rar) : s.kind == nil ? Pal.dim : Pal.goldBright }
    static func cls(_ id: String) -> String {
        switch id {
        case "guard": return "shield.fill"
        case "scout": return "eye.fill"
        case "shadow": return "moon.fill"
        case "tinker": return "hammer.fill"
        case "striker": return "bolt.fill"
        default: return "person.fill"
        }
    }
}

/// A diamond slot with a symbol in it: an item, a relic, a marker on the map.
struct Slot: View {
    let symbol: String
    var tint: Color = Pal.goldBright
    var size: CGFloat = 46
    var lit = false
    var count = 0
    var body: some View {
        ZStack {
            Diamond().fill(LinearGradient(colors: [Color(hex: 0x2c2823), Color(hex: 0x0d0c0b)], startPoint: .top, endPoint: .bottom))
            Diamond().inset(by: size * 0.09).stroke(tint.opacity(0.35), lineWidth: 1)
            Diamond().strokeBorder(lit ? Pal.goldBright : tint.opacity(0.9), lineWidth: lit ? 2 : 1.2)
            Image(systemName: symbol).font(.system(size: size * 0.34, weight: .semibold)).foregroundStyle(tint)
        }
        .frame(width: size, height: size)
        .shadow(color: lit ? Pal.gold.opacity(0.7) : .clear, radius: 6)
        .overlay(alignment: .bottom) {
            if count > 1 {
                Text("\(count)").font(.label(10)).foregroundStyle(Pal.bone).padding(.horizontal, 4).background(Color.black.opacity(0.8)).offset(y: 3)
            }
        }
    }
}

/// A ring of light with a number in it: level up, the countdown.
struct Burst: View {
    let title: String
    let number: String
    var color: Color = Pal.gold
    var size: CGFloat = 190
    @State private var turn = 0.0
    var body: some View {
        ZStack {
            Circle().fill(RadialGradient(colors: [color.opacity(0.45), .clear], center: .center, startRadius: 4, endRadius: size * 0.62))
            Canvas { ctx, s in
                let c = CGPoint(x: s.width / 2, y: s.height / 2)
                for i in 0..<48 {
                    let a = Double(i) / 48 * 2 * .pi, long = i % 4 == 0
                    let r0 = s.width * 0.40, r1 = s.width * (long ? 0.50 : 0.455)
                    var p = Path()
                    p.move(to: CGPoint(x: c.x + cos(a) * r0, y: c.y + sin(a) * r0))
                    p.addLine(to: CGPoint(x: c.x + cos(a) * r1, y: c.y + sin(a) * r1))
                    ctx.stroke(p, with: .color(color.opacity(long ? 0.9 : 0.45)), lineWidth: 1)
                }
            }
            .rotationEffect(.degrees(turn))
            Circle().strokeBorder(color, lineWidth: 1.5).padding(size * 0.11)
            Circle().strokeBorder(color.opacity(0.4), lineWidth: 1).padding(size * 0.15)
            VStack(spacing: 2) {
                if !title.isEmpty { Text(title.uppercased()).font(.display(size * 0.085)).tracking(3).foregroundStyle(Pal.goldBright) }
                Text(number).font(number.allSatisfy(\.isNumber) ? .number(size * 0.36) : .display(size * 0.3)).foregroundStyle(Pal.bone).shadow(color: color, radius: 12)
            }
        }
        .frame(width: size, height: size)
        .onAppear { withAnimation(.linear(duration: 40).repeatForever(autoreverses: false)) { turn = 360 } }
        .allowsHitTesting(false)
    }
}

// MARK: - Crests

/// A player's coat of arms: their class's sign on a field they chose. It stands in for a portrait.
struct Crest: View {
    let look: Look
    let cls: String
    var size: CGFloat = 64

    static let metals: [(String, [Color])] = [
        ("Gold", [Color(hex: 0xf4dc9c), Color(hex: 0xb98a36), Color(hex: 0x6b4a16)]),
        ("Steel", [Color(hex: 0xe8ecef), Color(hex: 0x8f979d), Color(hex: 0x454b50)]),
        ("Bronze", [Color(hex: 0xe9b58a), Color(hex: 0xa5673a), Color(hex: 0x4d2c15)]),
        ("Obsidian", [Color(hex: 0x8a8794), Color(hex: 0x3a3842), Color(hex: 0x131217)]),
        ("Bone", [Color(hex: 0xfaf3e1), Color(hex: 0xc9bea3), Color(hex: 0x7a715c)]),
    ]
    static let shapes = ["Shield", "Lozenge", "Roundel", "Hex", "Banner"]
    static let fields: [(String, Color)] = [
        ("Blood", Color(hex: 0x7a1c18)), ("Midnight", Color(hex: 0x1c2f5e)), ("Forest", Color(hex: 0x1d4a33)),
        ("Royal", Color(hex: 0x4a2470)), ("Ash", Color(hex: 0x33312e)), ("Ember", Color(hex: 0x8a4a12)),
    ]
    static let marks = ["Plain", "Chief", "Pale", "Bend", "Chevron", "Border"]

    private var metal: [Color] { Crest.metals[max(0, min(Crest.metals.count - 1, look.skin))].1 }
    private var field: Color { Crest.fields[max(0, min(Crest.fields.count - 1, look.hairC))].1 }
    private var outline: AnyShape {
        switch max(0, min(Crest.shapes.count - 1, look.hair)) {
        case 1: return AnyShape(Diamond())
        case 2: return AnyShape(Circle())
        case 3: return AnyShape(Chamfer(cut: size * 0.26))
        case 4: return AnyShape(BannerShape())
        default: return AnyShape(ShieldShape())
        }
    }

    var body: some View {
        let edge = LinearGradient(colors: metal, startPoint: .topLeading, endPoint: .bottomTrailing)
        ZStack {
            outline.fill(LinearGradient(colors: [field, field.opacity(0.55)], startPoint: .top, endPoint: .bottom))
            mark.clipShape(outline)
            outline.stroke(edge, lineWidth: max(2, size * 0.055))
            outline.stroke(Color.black.opacity(0.5), lineWidth: 1).padding(size * 0.07)
            Image(systemName: Icon.cls(cls))
                .font(.system(size: size * 0.34, weight: .bold))
                .foregroundStyle(edge)
                .shadow(color: .black.opacity(0.7), radius: 2, y: 1)
        }
        .frame(width: size, height: size)
    }

    /// The second colour laid across the field, in the manner of heraldry.
    @ViewBuilder private var mark: some View {
        let c = metal[1].opacity(0.55)
        switch max(0, min(Crest.marks.count - 1, look.fit)) {
        case 1: VStack(spacing: 0) { Rectangle().fill(c).frame(height: size * 0.3); Spacer(minLength: 0) }
        case 2: Rectangle().fill(c).frame(width: size * 0.3)
        case 3: Rectangle().fill(c).frame(width: size * 0.26, height: size * 1.6).rotationEffect(.degrees(45))
        case 4:
            ZStack {
                Rectangle().fill(c).frame(width: size * 0.2, height: size * 0.75).rotationEffect(.degrees(40)).offset(x: -size * 0.17, y: size * 0.1)
                Rectangle().fill(c).frame(width: size * 0.2, height: size * 0.75).rotationEffect(.degrees(-40)).offset(x: size * 0.17, y: size * 0.1)
            }
        case 5: outline.stroke(c, lineWidth: size * 0.24)
        default: Color.clear
        }
    }
}

struct ShieldShape: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.minX + r.width * 0.08, y: r.minY + r.height * 0.06))
        p.addLine(to: CGPoint(x: r.maxX - r.width * 0.08, y: r.minY + r.height * 0.06))
        p.addLine(to: CGPoint(x: r.maxX - r.width * 0.08, y: r.minY + r.height * 0.5))
        p.addQuadCurve(to: CGPoint(x: r.midX, y: r.maxY - r.height * 0.02), control: CGPoint(x: r.maxX - r.width * 0.1, y: r.maxY - r.height * 0.2))
        p.addQuadCurve(to: CGPoint(x: r.minX + r.width * 0.08, y: r.minY + r.height * 0.5), control: CGPoint(x: r.minX + r.width * 0.1, y: r.maxY - r.height * 0.2))
        p.closeSubpath()
        return p
    }
}
struct BannerShape: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.minX + r.width * 0.14, y: r.minY + r.height * 0.04))
        p.addLine(to: CGPoint(x: r.maxX - r.width * 0.14, y: r.minY + r.height * 0.04))
        p.addLine(to: CGPoint(x: r.maxX - r.width * 0.14, y: r.maxY - r.height * 0.04))
        p.addLine(to: CGPoint(x: r.midX, y: r.maxY - r.height * 0.22))
        p.addLine(to: CGPoint(x: r.minX + r.width * 0.14, y: r.maxY - r.height * 0.04))
        p.closeSubpath()
        return p
    }
}
