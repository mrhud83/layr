import GameCore
import SwiftUI

/// Make or change your character: a name, a class with its own strengths and weak spots,
/// and a coat of arms to be known by.
struct CreatorScreen: View {
    @EnvironmentObject var app: AppModel
    @State private var name: String
    @State private var cls: String
    @State private var look: Look
    @FocusState private var typing: Bool

    init(profile: ProfileView) {
        _name = State(initialValue: profile.name)
        _cls = State(initialValue: profile.cls)
        _look = State(initialValue: profile.look)
    }

    private var info: ClassInfo { app.catalog.cls(cls) }
    private var realm: ThemeInfo { app.catalog.theme("realm") }
    private var ids: [String] { app.catalog.classes.map(\.id) }
    private var blank: Bool { name.trimmingCharacters(in: .whitespaces).isEmpty }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if app.store.hasCharacter { TopBar(title: "Character") { app.screen = .title } }
                else {
                    Text("WHO ARE YOU?").font(.display(26)).tracking(3).foregroundStyle(Pal.bone).frame(maxWidth: .infinity).padding(.top, 10)
                    Rule()
                }
                stage
                namePanel
                classPanel
                armsPanel
                Button("Confirm") { app.saveCharacter(name: name, cls: cls, look: look) }
                    .buttonStyle(KeyStyle.gold.asWide().sized(17))
                    .disabled(blank)
                    .opacity(blank ? 0.4 : 1)
            }
            .padding(18)
        }
        .scrollDismissesKeyboard(.immediately)
    }

    private func step(_ d: Int) {
        guard let i = ids.firstIndex(of: cls) else { return }
        withAnimation(.easeOut(duration: 0.2)) { cls = ids[(i + d + ids.count) % ids.count] }
    }

    /// The character on show, with an arrow either side to change class.
    private var stage: some View {
        HStack {
            RoundKey(symbol: "chevron.left", size: 44, tint: Pal.gold) { step(-1) }
            Spacer()
            VStack(spacing: 10) {
                ZStack {
                    Circle().fill(RadialGradient(colors: [Pal.gold.opacity(0.28), .clear], center: .center, startRadius: 6, endRadius: 110)).frame(width: 220, height: 220)
                    Crest(look: look, cls: cls, size: 150).id(cls)
                }
                .frame(height: 170)
                Text((realm.classes[cls] ?? cls).uppercased()).font(.display(24)).tracking(3).foregroundStyle(Pal.goldBright)
                Text(otherNames).font(.text(13)).foregroundStyle(Pal.dim)
            }
            Spacer()
            RoundKey(symbol: "chevron.right", size: 44, tint: Pal.gold) { step(1) }
        }
    }

    private var otherNames: String {
        app.catalog.themes.filter { $0.id != "realm" }.map { "\($0.classes[cls] ?? cls) in \($0.name)" }.joined(separator: "  ·  ")
    }

    private var namePanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 8) {
                Caption("Name")
                TextField("", text: $name, prompt: Text("Your name").foregroundColor(Pal.steel))
                    .font(.display(22))
                    .foregroundStyle(Pal.bone)
                    .textInputAutocapitalization(.characters)
                    .autocorrectionDisabled()
                    .focused($typing)
                    .submitLabel(.done)
                    .padding(.vertical, 8)
                    .overlay(alignment: .bottom) { Rectangle().fill(typing ? Pal.gold : Pal.steel).frame(height: 1) }
                    .onChange(of: name) { _, v in if v.count > 12 { name = String(v.prefix(12)) } }
            }
        }
    }

    private var classPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 9) {
                Caption("Strengths")
                stat("Toughness", \.hp)
                stat("Strike", \.power)
                stat("Senses", \.senses)
                stat("Stealth", \.loud, flip: true)
                stat("Reach", \.reach)
                stat("Craft", \.craft)
                stat("Pockets", \.carry)
                HStack(alignment: .top, spacing: 8) {
                    Image(systemName: "plus").font(.label(12)).foregroundStyle(Pal.green).padding(.top, 3)
                    Text(info.plus).font(.text(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                }
                .padding(.top, 4)
                HStack(alignment: .top, spacing: 8) {
                    Image(systemName: "minus").font(.label(12)).foregroundStyle(Pal.red).padding(.top, 7)
                    Text(info.minus).font(.text(15)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    /// One stat as a bar, measured against the other classes.
    private func stat(_ label: String, _ key: KeyPath<ClassInfo, Double>, flip: Bool = false) -> some View {
        let all = app.catalog.classes.map { $0[keyPath: key] }
        let lo = all.min() ?? 0, hi = all.max() ?? 1
        var t = hi > lo ? (info[keyPath: key] - lo) / (hi - lo) : 0.5
        if flip { t = 1 - t }
        return HStack(spacing: 10) {
            Text(label.uppercased()).font(.label(10)).tracking(1.5).foregroundStyle(Pal.dim).frame(width: 92, alignment: .leading)
            Meter(value: 0.18 + 0.82 * t)
        }
    }

    private var armsPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 12) {
                Caption("Coat of arms")
                Pick(label: "Shape", names: Crest.shapes, value: $look.hair)
                Pick(label: "Metal", names: Crest.metals.map { $0.0 }, value: $look.skin)
                Pick(label: "Colour", names: Crest.fields.map { $0.0 }, value: $look.hairC)
                Pick(label: "Marking", names: Crest.marks, value: $look.fit)
                Button("Randomize") {
                    withAnimation(.easeOut(duration: 0.2)) {
                        look = Look(skin: Int.random(in: 0..<Crest.metals.count), hair: Int.random(in: 0..<Crest.shapes.count),
                                    hairC: Int.random(in: 0..<Crest.fields.count), fit: Int.random(in: 0..<Crest.marks.count))
                    }
                }
                .buttonStyle(KeyStyle.quiet.sized(13))
            }
        }
    }
}

/// A slider that snaps between a few named choices.
struct Pick: View {
    let label: String
    let names: [String]
    @Binding var value: Int
    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            HStack {
                Text(label.uppercased()).font(.label(10)).tracking(1.5).foregroundStyle(Pal.dim)
                Spacer()
                Text(names[max(0, min(names.count - 1, value))]).font(.display(15)).foregroundStyle(Pal.bone)
            }
            Slider(value: Binding(get: { Double(value) }, set: { value = Int($0.rounded()) }), in: 0...Double(max(1, names.count - 1)), step: 1)
                .tint(Pal.gold)
        }
    }
}
