import GameCore
import SwiftUI

/// Make or change your character: a name, a look, and a class with its own strengths and weak spots.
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

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                if app.store.hasCharacter { TopBar(title: "CHARACTER") { app.screen = .title } }
                else { Text("WHO ARE YOU?").font(.arcade(14)).foregroundStyle(Pal.bone).padding(.top, 8) }
                portrait
                lookPanel
                classPanel
                Button("SAVE") { app.saveCharacter(name: name, cls: cls, look: look) }
                    .buttonStyle(KeyStyle.gold.asWide().sized(13))
                    .disabled(name.trimmingCharacters(in: .whitespaces).isEmpty)
                    .opacity(name.trimmingCharacters(in: .whitespaces).isEmpty ? 0.4 : 1)
            }
            .padding(16)
        }
        .scrollDismissesKeyboard(.immediately)
    }

    private var portrait: some View {
        Panel {
            HStack(alignment: .center, spacing: 14) {
                HStack(spacing: 6) {
                    PixelImage(bitmap: Art.shared.character(look: look, cls: cls, team: 0), scale: 5)
                    PixelImage(bitmap: Art.shared.character(look: look, cls: cls, team: 1), scale: 3)
                    PixelImage(bitmap: Art.shared.character(look: look, cls: cls, team: nil, undead: true), scale: 3)
                }
                VStack(alignment: .leading, spacing: 6) {
                    Caption("NAME")
                    TextField("", text: $name)
                        .font(.pix(22))
                        .foregroundStyle(Pal.bone)
                        .textInputAutocapitalization(.characters)
                        .autocorrectionDisabled()
                        .focused($typing)
                        .submitLabel(.done)
                        .padding(8)
                        .background(Pal.ink)
                        .overlay(Rectangle().strokeBorder(typing ? Pal.gold : Pal.slate, lineWidth: 2))
                        .onChange(of: name) { _, v in if v.count > 12 { name = String(v.prefix(12)) } }
                }
            }
        }
    }

    private var lookPanel: some View {
        Panel {
            VStack(spacing: 8) {
                Caption("LOOK")
                Cycle(label: "Skin", value: $look.skin, count: Art.shared.skinCount)
                Cycle(label: "Hair", value: $look.hair, count: Art.shared.hairCount)
                Cycle(label: "Hair colour", value: $look.hairC, count: Art.shared.hairColorCount)
                Cycle(label: "Outfit", value: $look.fit, count: Art.shared.fitCount)
            }
        }
    }

    private var classPanel: some View {
        Panel {
            VStack(alignment: .leading, spacing: 10) {
                Caption("CLASS")
                Choice(options: app.catalog.classes.map { ($0.id, (realm.classes[$0.id] ?? $0.id).uppercased()) }, pick: $cls)
                Text("In other eras: \(otherNames)").font(.pix(14)).foregroundStyle(Pal.dim)
                stat("TOUGH", \.hp)
                stat("STRIKE", \.power)
                stat("SENSES", \.senses)
                stat("QUIET", \.loud, flip: true)
                stat("REACH", \.reach)
                stat("CRAFT", \.craft)
                stat("POCKETS", \.carry)
                Text("+ " + info.plus).font(.pix(16)).foregroundStyle(Pal.green).fixedSize(horizontal: false, vertical: true)
                Text("- " + info.minus).font(.pix(16)).foregroundStyle(Pal.red).fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private var otherNames: String {
        app.catalog.themes.filter { $0.id != "realm" }.map { $0.classes[cls] ?? cls }.joined(separator: ", ")
    }

    /// One stat as one to five pips, measured against the other classes.
    private func stat(_ label: String, _ key: KeyPath<ClassInfo, Double>, flip: Bool = false) -> some View {
        let all = app.catalog.classes.map { $0[keyPath: key] }
        let lo = all.min() ?? 0, hi = all.max() ?? 1
        var t = hi > lo ? (info[keyPath: key] - lo) / (hi - lo) : 0.5
        if flip { t = 1 - t }
        return HStack {
            Text(label).font(.arcade(8)).foregroundStyle(Pal.bone).frame(width: 78, alignment: .leading)
            Pips(lit: 1 + Int((t * 4).rounded()), of: 5, size: 12)
            Spacer()
        }
    }
}

/// Step through a short list of choices with two keys.
struct Cycle: View {
    let label: String
    @Binding var value: Int
    let count: Int
    var body: some View {
        HStack(spacing: 8) {
            Text(label).font(.pix(17)).foregroundStyle(Pal.bone)
            Spacer()
            Button("<") { value = (value - 1 + count) % max(1, count) }.buttonStyle(KeyStyle.quiet)
            Text("\(value + 1)/\(count)").font(.arcade(9)).foregroundStyle(Pal.dim).frame(minWidth: 44)
            Button(">") { value = (value + 1) % max(1, count) }.buttonStyle(KeyStyle.quiet)
        }
    }
}
