import SwiftUI
import GameCore

// The look of every screen: hard edges, two pixel typefaces, a small fixed palette.
// Nothing here is rounded, blurred or faded on purpose.

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xff) / 255, green: Double((hex >> 8) & 0xff) / 255, blue: Double(hex & 0xff) / 255)
    }
    init(ink: RGBA) {
        let p = Ink.parts(ink)
        self.init(red: Double(p.r) / 255, green: Double(p.g) / 255, blue: Double(p.b) / 255)
    }
}

enum Pal {
    static let ink = Color(hex: 0x141021)
    static let night = Color(hex: 0x1f1a33)
    static let slate = Color(hex: 0x3a3357)
    static let bone = Color(hex: 0xf7f3e3)
    static let dim = Color(hex: 0xa8a2c0)
    static let gold = Color(hex: 0xf2b632)
    static let goldDark = Color(hex: 0xa87a1c)
    static let red = Color(hex: 0xe5484d)
    static let redDark = Color(hex: 0x9c2b30)
    static let green = Color(hex: 0x3fbf6a)
    static let blue = Color(hex: 0x3e8ef7)
    static let plastic = Color(hex: 0x8d8aa3)
    static let plasticDark = Color(hex: 0x5f5c75)
    static func team(_ k: Int) -> Color { Color(ink: Art.shared.team(k)) }
}

extension Font {
    /// Headings and labels: the chunky arcade face. Keep it small; it is wide.
    static func arcade(_ size: CGFloat) -> Font { .custom("PressStart2P-Regular", fixedSize: size) }
    /// Sentences: a softer pixel face that stays readable in a paragraph.
    static func pix(_ size: CGFloat) -> Font { .custom("PixelifySans-Regular", size: size) }
}

extension Bitmap {
    var cgImage: CGImage? {
        let data = px.withUnsafeBufferPointer { Data(buffer: $0) }
        guard let provider = CGDataProvider(data: data as CFData) else { return nil }
        return CGImage(width: w, height: h, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: w * 4,
                       space: CGColorSpaceCreateDeviceRGB(),
                       bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.premultipliedLast.rawValue),
                       provider: provider, decode: nil, shouldInterpolate: false, intent: .defaultIntent)
    }
}

/// A piece of pixel art shown with every pixel a crisp square.
struct PixelImage: View {
    let bitmap: Bitmap
    var scale: CGFloat = 3
    var body: some View {
        if let cg = bitmap.cgImage {
            Image(decorative: cg, scale: 1)
                .interpolation(.none)
                .resizable()
                .frame(width: CGFloat(bitmap.w) * scale, height: CGFloat(bitmap.h) * scale)
        }
    }
}

/// A rectangle with one pixel-step taken out of each corner.
struct Notched: InsettableShape {
    var n: CGFloat = 3
    var inset: CGFloat = 0
    func path(in rect: CGRect) -> Path {
        let r = rect.insetBy(dx: inset, dy: inset)
        var p = Path()
        p.move(to: CGPoint(x: r.minX + n, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX - n, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX - n, y: r.minY + n))
        p.addLine(to: CGPoint(x: r.maxX, y: r.minY + n))
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY - n))
        p.addLine(to: CGPoint(x: r.maxX - n, y: r.maxY - n))
        p.addLine(to: CGPoint(x: r.maxX - n, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX + n, y: r.maxY))
        p.addLine(to: CGPoint(x: r.minX + n, y: r.maxY - n))
        p.addLine(to: CGPoint(x: r.minX, y: r.maxY - n))
        p.addLine(to: CGPoint(x: r.minX, y: r.minY + n))
        p.addLine(to: CGPoint(x: r.minX + n, y: r.minY + n))
        p.closeSubpath()
        return p
    }
    func inset(by amount: CGFloat) -> Notched {
        var s = self
        s.inset += amount
        return s
    }
}

/// The window every block of text sits in: dark fill, pale double edge, like a 16-bit menu.
struct Panel<Content: View>: View {
    var fill: Color = Pal.night
    var edge: Color = Pal.bone
    var pad: CGFloat = 12
    @ViewBuilder var content: () -> Content
    var body: some View {
        content()
            .padding(pad)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Notched().fill(fill))
            .overlay(Notched().strokeBorder(edge, lineWidth: 3))
            .padding(3)
            .background(Notched(n: 6).fill(Pal.ink))
    }
}

/// A small heading above a group of controls.
struct Caption: View {
    let text: String
    var color: Color = Pal.gold
    init(_ text: String, color: Color = Pal.gold) { self.text = text; self.color = color }
    var body: some View {
        Text(text).font(.arcade(9)).foregroundStyle(color).frame(maxWidth: .infinity, alignment: .leading)
    }
}

/// A chunky key that sinks when pressed.
struct KeyStyle: ButtonStyle {
    var face: Color = Pal.gold
    var lip: Color = Pal.goldDark
    var text: Color = Pal.ink
    var size: CGFloat = 10
    var wide = false
    func makeBody(configuration: Configuration) -> some View {
        let down = configuration.isPressed
        return configuration.label
            .font(.arcade(size))
            .foregroundStyle(text)
            .multilineTextAlignment(.center)
            .padding(.horizontal, 12)
            .frame(maxWidth: wide ? .infinity : nil, minHeight: 44)
            .background(Notched().fill(face))
            .overlay(Notched().strokeBorder(Pal.ink, lineWidth: 2))
            .offset(y: down ? 4 : 0)
            .background(Notched().fill(lip).overlay(Notched().strokeBorder(Pal.ink, lineWidth: 2)).offset(y: 4))
            .padding(.bottom, 4)
    }
}
extension KeyStyle {
    static var gold: KeyStyle { KeyStyle() }
    static var quiet: KeyStyle { KeyStyle(face: Pal.slate, lip: Pal.ink, text: Pal.bone) }
    static var danger: KeyStyle { KeyStyle(face: Pal.red, lip: Pal.redDark, text: Pal.bone) }
    func asWide(_ on: Bool = true) -> KeyStyle { var s = self; s.wide = on; return s }
    func sized(_ v: CGFloat) -> KeyStyle { var s = self; s.size = v; return s }
}

/// Pick one of a few things: a row of flat blocks, the chosen one lit.
struct Choice<T: Hashable>: View {
    let options: [(T, String)]
    @Binding var pick: T
    var body: some View {
        HStack(spacing: 4) {
            ForEach(Array(options.enumerated()), id: \.offset) { _, o in
                Button { pick = o.0 } label: {
                    Text(o.1)
                        .font(.arcade(8))
                        .lineLimit(2)
                        .minimumScaleFactor(0.6)
                        .multilineTextAlignment(.center)
                        .foregroundStyle(pick == o.0 ? Pal.ink : Pal.bone)
                        .padding(.horizontal, 2)
                        .frame(maxWidth: .infinity, minHeight: 44)
                        .background(pick == o.0 ? Pal.gold : Pal.slate)
                        .overlay(Rectangle().strokeBorder(Pal.ink, lineWidth: 2))
                }
                .buttonStyle(.plain)
            }
        }
    }
}

/// A number with a minus key and a plus key.
struct Dial: View {
    let label: String
    @Binding var value: Int
    let range: ClosedRange<Int>
    var step = 1
    var unit = ""
    var body: some View {
        HStack(spacing: 8) {
            Text(label).font(.pix(17)).foregroundStyle(Pal.bone)
            Spacer(minLength: 4)
            Button("-") { value = max(range.lowerBound, value - step) }.buttonStyle(KeyStyle.quiet)
            Text("\(value)\(unit)").font(.arcade(11)).foregroundStyle(Pal.bone).frame(minWidth: 58)
            Button("+") { value = min(range.upperBound, value + step) }.buttonStyle(KeyStyle.quiet)
        }
    }
}

/// A row of square pips, some lit: used for stats, health and progress.
struct Pips: View {
    let lit: Int
    let of: Int
    var color: Color = Pal.gold
    var size: CGFloat = 9
    var body: some View {
        HStack(spacing: 2) {
            ForEach(0..<max(0, of), id: \.self) { i in
                Rectangle().fill(i < lit ? color : Pal.slate).frame(width: size, height: size)
            }
        }
    }
}

/// A solid arrowhead pointing up; rotate it to point anywhere.
struct ArrowShape: Shape {
    func path(in r: CGRect) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: r.midX, y: r.minY))
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY * 0.62))
        p.addLine(to: CGPoint(x: r.midX + r.width * 0.16, y: r.maxY * 0.62))
        p.addLine(to: CGPoint(x: r.midX + r.width * 0.16, y: r.maxY))
        p.addLine(to: CGPoint(x: r.midX - r.width * 0.16, y: r.maxY))
        p.addLine(to: CGPoint(x: r.midX - r.width * 0.16, y: r.maxY * 0.62))
        p.addLine(to: CGPoint(x: r.minX, y: r.maxY * 0.62))
        p.closeSubpath()
        return p
    }
}

/// A key that reports being held down and let go (for walking in practice mode).
struct HoldKey: View {
    let turn: Double            // which way the arrow on it points, in degrees
    let on: (Bool) -> Void
    @State private var down = false
    var body: some View {
        ArrowShape()
            .fill(Pal.ink)
            .frame(width: 22, height: 22)
            .rotationEffect(.degrees(turn))
            .frame(width: 54, height: 54)
            .background(Notched().fill(down ? Pal.gold : Pal.bone))
            .overlay(Notched().strokeBorder(Pal.ink, lineWidth: 2))
            .contentShape(Rectangle())
            .gesture(
                DragGesture(minimumDistance: 0)
                    .onChanged { _ in if !down { down = true; on(true) } }
                    .onEnded { _ in down = false; on(false) }
            )
    }
}

/// The title bar of an inner screen: a back key and a name.
struct TopBar: View {
    let title: String
    let back: () -> Void
    var body: some View {
        HStack(spacing: 12) {
            Button("BACK", action: back).buttonStyle(KeyStyle.quiet)
            Text(title).font(.arcade(13)).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.6)
            Spacer()
        }
    }
}
