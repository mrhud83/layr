import CoreLocation
import GameCore
import MapKit
import SwiftUI

/// Where the game server's address is typed in. It only has to be done once.
struct ServerField: View {
    @EnvironmentObject var app: AppModel
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Caption("GAME SERVER")
            TextField("", text: $app.server, prompt: Text("layr-games.yourname.workers.dev").foregroundStyle(Pal.steel))
                .font(.text(16))
                .foregroundStyle(Pal.bone)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
                .keyboardType(.URL)
                .submitLabel(.done)
                .padding(10)
                .background(Color.black.opacity(0.6))
                .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.6), lineWidth: 1))
            Text("The address your game server was given when it was set up. Everyone in a game uses the same one.")
                .font(.text(13)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
        }
    }
}

/// Type in the code the captain reads out.
struct JoinScreen: View {
    @EnvironmentObject var app: AppModel
    @State private var code = ""
    @FocusState private var typing: Bool

    private var ready: Bool { code.count == 5 && !RoomClient.tidy(server: app.server).isEmpty }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                TopBar(title: "JOIN A GAME") { app.joinNote = nil; app.screen = .title }
                Panel {
                    VStack(alignment: .leading, spacing: 12) {
                        Caption("GAME CODE")
                        TextField("", text: $code, prompt: Text("•••••").foregroundStyle(Pal.steel))
                            .font(.display(44))
                            .tracking(12)
                            .multilineTextAlignment(.center)
                            .foregroundStyle(Pal.goldBright)
                            .textInputAutocapitalization(.characters)
                            .autocorrectionDisabled()
                            .keyboardType(.asciiCapable)
                            .submitLabel(.go)
                            .focused($typing)
                            .onChange(of: code) { _, new in
                                let tidy = RoomClient.tidy(code: new)
                                if tidy != new { code = tidy }
                            }
                            .onSubmit { if ready { app.join(code) } }
                            .padding(.vertical, 10)
                            .background(Color.black.opacity(0.6))
                            .overlay(Rectangle().strokeBorder(Pal.goldLine.opacity(0.7), lineWidth: 1))
                        Text("Five letters. The captain's phone shows them at the top of the lobby.")
                            .font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                        if let n = app.joinNote {
                            Text(n).font(.text(15)).foregroundStyle(Pal.gold).fixedSize(horizontal: false, vertical: true)
                        }
                        Button("JOIN") { typing = false; app.join(code) }
                            .buttonStyle(KeyStyle.gold.asWide().sized(14))
                            .disabled(!ready)
                            .opacity(ready ? 1 : 0.4)
                    }
                }
                Panel(fill: Pal.ink, edge: Pal.steel) { ServerField() }
            }
            .padding(16)
        }
        .onAppear { code = app.demoCode ?? "" }
    }
}

/// The waiting room of a shared game: the code to pass round, what the captain set up,
/// who is on which side, and the captain's key to begin.
struct LobbyScreen: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var room: RoomModel

    var body: some View {
        switch room.stage {
        case .connecting(let what): waiting(what, failed: false)
        case .failed(let why): waiting(why, failed: true)
        case .open:
            if let l = room.lobby { open(l) } else { waiting("Joining", failed: false) }
        }
    }

    private func waiting(_ words: String, failed: Bool) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            TopBar(title: "LOBBY") { app.leaveRoom() }
            Panel {
                VStack(alignment: .leading, spacing: 12) {
                    if failed {
                        Caption("NO LUCK", color: Pal.red)
                        Text(words).font(.text(17)).foregroundStyle(Pal.bone).fixedSize(horizontal: false, vertical: true)
                        Button("BACK") { app.leaveRoom() }.buttonStyle(KeyStyle.gold.asWide())
                    } else {
                        HStack(spacing: 12) {
                            ProgressView().tint(Pal.gold)
                            Text(words.uppercased() + (room.code.isEmpty ? "" : "  " + room.code))
                                .font(.display(18)).tracking(2).foregroundStyle(Pal.bone)
                        }
                        Text("Reaching the game server.").font(.text(15)).foregroundStyle(Pal.dim)
                    }
                }
            }
            Spacer()
        }
        .padding(16)
    }

    // MARK: the open lobby

    private func open(_ l: Lobby) -> some View {
        VStack(spacing: 0) {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    TopBar(title: "LOBBY") { app.leaveRoom() }
                    codePanel(l)
                    if let c = l.config { gamePanel(l, c) } else {
                        Panel { Text("The captain is setting the game up.").font(.text(16)).foregroundStyle(Pal.dim) }
                    }
                    if l.config != nil {
                        ForEach(0..<l.sides, id: \.self) { k in sidePanel(l, k) }
                    }
                }
                .padding(16)
            }
            bar(l)
        }
    }

    private func codePanel(_ l: Lobby) -> some View {
        Panel {
            VStack(spacing: 10) {
                Caption("GAME CODE")
                Text(l.code)
                    .font(.display(50))
                    .tracking(14)
                    .foregroundStyle(Pal.goldLine)
                    .shadow(color: Pal.gold.opacity(0.45), radius: 14)
                    .frame(maxWidth: .infinity)
                    .lineLimit(1)
                    .minimumScaleFactor(0.6)
                Text("Friends tap Join a game on the front screen and type these five letters.")
                    .font(.text(14)).foregroundStyle(Pal.dim).multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true)
                ShareLink(item: "Join my Layr game. The code is \(l.code).") {
                    Label("SEND THE CODE", systemImage: "square.and.arrow.up").font(.display(13)).tracking(1.2)
                }
                .buttonStyle(KeyStyle.quiet)
                if !room.client.online {
                    Text("Connection lost. Reconnecting.").font(.text(14)).foregroundStyle(Pal.gold)
                }
            }
            .frame(maxWidth: .infinity)
        }
    }

    private func gamePanel(_ l: Lobby, _ c: RoomConfig) -> some View {
        let theme = app.catalog.theme(c.theme)
        let diff = app.catalog.difficulty.first { $0.id == c.diff }?.label ?? c.diff
        return Panel {
            VStack(alignment: .leading, spacing: 10) {
                Caption("THE GAME")
                Text(GameCard.name(c.mode).uppercased()).font(.display(20)).tracking(1.8).foregroundStyle(Pal.bone)
                Text("\(theme.name)  ·  \(diff)".uppercased()).font(.label(11)).tracking(1.5).foregroundStyle(Pal.gold)
                ForEach(Array(lines(c).enumerated()), id: \.offset) { _, s in
                    Text(s).font(.text(15)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                }
                if let f = l.field {
                    FieldPreview(field: f, look: app.mapLook)
                        .frame(height: 190)
                        .overlay(Rectangle().strokeBorder(Pal.steel.opacity(0.6), lineWidth: 1))
                }
                if c.practice {
                    Text("A desk game: everyone walks with the thumb stick, wherever they are.")
                        .font(.text(14)).foregroundStyle(Pal.gold).fixedSize(horizontal: false, vertical: true)
                }
                if l.iAmCaptain && l.state == "lobby" {
                    Button("CHANGE THE GAME") { app.changeSharedGame() }.buttonStyle(KeyStyle.quiet.asWide())
                }
            }
        }
    }

    /// The captain's rules, in a few plain lines.
    private func lines(_ c: RoomConfig) -> [String] {
        let r = c.rules
        var out: [String] = []
        if c.mode == "zombie" {
            out.append("Rescue arrives in \(Int((r.surviveTime ?? 600) / 60)) minutes. Survivors who last that long win.")
            out.append(r.infect == "instant" ? "A bite turns you at once." : "A bite turns you slowly: find an antidote in time.")
        } else {
            out.append("First to \(Int(r.capsToWin ?? 3)) flags, or the most after \(Int((r.timeLimit ?? 1200) / 60)) minutes.")
            out.append(r.depth == "deep" ? "Full game: health, battles and tools to find." : "Quick play: pure tag.")
            let wait = Int(r.jailTime ?? 60)
            out.append(r.capture == "home" ? "Caught: walk home and wait \(wait) seconds." : "Caught: walk to jail and serve \(wait) seconds.")
        }
        out.append("Field: \(Int(c.field.w)) x \(Int(c.field.h)) m" + (c.field.shape == "round" ? ", round." : "."))
        return out
    }

    private func sideName(_ c: RoomConfig, _ k: Int) -> String {
        if c.mode == "zombie" { return k == 0 ? "Survivors" : "Hunters" }
        let t = app.catalog.theme(c.theme).teams
        return t.indices.contains(k) ? t[k] : "Side \(k + 1)"
    }
    private func sideTint(_ c: RoomConfig, _ k: Int) -> Color {
        c.mode == "zombie" ? (k == 0 ? Pal.bone : Pal.green) : Pal.team(k)
    }

    private func sidePanel(_ l: Lobby, _ k: Int) -> some View {
        let c = l.config!
        let here = l.players.filter { $0.team == k }
        let tint = sideTint(c, k)
        let bots = room.bots(on: k)
        let mine = l.me?.team == k
        return Panel(edge: tint) {
            VStack(alignment: .leading, spacing: 10) {
                HStack(spacing: 8) {
                    Diamond().fill(tint).frame(width: 12, height: 12)
                    Text(sideName(c, k).uppercased()).font(.display(17)).tracking(1.8).foregroundStyle(Pal.bone)
                    Spacer()
                    Text("\(here.count + bots)").font(.number(18)).foregroundStyle(Pal.goldBright)
                }
                if here.isEmpty && bots == 0 {
                    Text("Nobody yet.").font(.text(15)).foregroundStyle(Pal.dim)
                }
                ForEach(here) { p in playerRow(l, p) }
                if l.iAmCaptain && l.state == "lobby" {
                    Dial(label: "Computer players", value: Binding(get: { room.bots(on: k) }, set: { room.setBots($0, on: k) }), range: 0...8)
                } else if bots > 0 {
                    Text(bots == 1 ? "and 1 computer player" : "and \(bots) computer players").font(.text(15)).foregroundStyle(Pal.dim)
                }
                if !mine && l.state == "lobby" {
                    Button("JOIN THIS SIDE") { room.client.choose(team: k) }.buttonStyle(c.mode == "zombie" ? KeyStyle.quiet.asWide().sized(13) : KeyStyle.team(k).asWide().sized(13))
                }
                if c.mode == "zombie" && k == 1 && here.isEmpty && bots == 0 {
                    Text("If nobody chooses to hunt, one player is picked when the game starts.")
                        .font(.text(13)).foregroundStyle(Pal.dim).fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    private func playerRow(_ l: Lobby, _ p: LobbyPlayer) -> some View {
        HStack(spacing: 10) {
            Crest(look: p.look, cls: p.cls, size: 36)
            VStack(alignment: .leading, spacing: 2) {
                Text(p.name.uppercased() + (p.id == l.you ? "  (YOU)" : ""))
                    .font(.display(15)).tracking(1.2).foregroundStyle(Pal.bone).lineLimit(1).minimumScaleFactor(0.6)
                HStack(spacing: 8) {
                    if p.id == l.captain { Text("CAPTAIN").font(.label(10)).tracking(1.5).foregroundStyle(Pal.gold) }
                    if !p.on { Text("AWAY").font(.label(10)).tracking(1.5).foregroundStyle(Pal.red) }
                    if p.waiting { Text("JOINS THE NEXT GAME").font(.label(10)).tracking(1.2).foregroundStyle(Pal.dim) }
                }
            }
            Spacer(minLength: 0)
        }
        .opacity(p.on ? 1 : 0.55)
    }

    // MARK: the bar at the bottom

    private func emptySide(_ l: Lobby) -> String? {
        guard let c = l.config, c.mode == "ctf" else { return nil }
        for k in 0..<l.sides where room.bots(on: k) == 0 && !l.players.contains(where: { $0.team == k && $0.on }) {
            return "Nobody is on \(sideName(c, k)) yet. Wait for a friend, or give that side computer players."
        }
        return nil
    }

    private func bar(_ l: Lobby) -> some View {
        let captain = l.players.first { $0.id == l.captain }?.name ?? "the captain"
        let gap = emptySide(l)
        return VStack(spacing: 8) {
            if let p = room.client.problem { Text(p).font(.text(14)).foregroundStyle(Pal.red).frame(maxWidth: .infinity, alignment: .leading) }
            if l.state != "lobby" {
                Text("A game is under way. You are in the next one.").font(.text(15)).foregroundStyle(Pal.gold).frame(maxWidth: .infinity, alignment: .leading)
            } else if l.iAmCaptain {
                if let gap { Text(gap).font(.text(14)).foregroundStyle(Pal.gold).frame(maxWidth: .infinity, alignment: .leading).fixedSize(horizontal: false, vertical: true) }
                Button("START THE GAME") { room.client.start() }
                    .buttonStyle(KeyStyle.gold.asWide().sized(14))
                    .disabled(gap != nil || l.config == nil)
                    .opacity(gap != nil || l.config == nil ? 0.4 : 1)
            } else {
                Text("Waiting for \(captain) to start the game.").font(.text(15)).foregroundStyle(Pal.bone).frame(maxWidth: .infinity, alignment: .leading)
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 10)
        .padding(.bottom, 8)
        .background(Pal.ink.opacity(0.92))
        .overlay(alignment: .top) { Rectangle().fill(Pal.goldLine).frame(height: 1) }
    }
}

/// The playing field on the real ground, seen from above. Not for touching.
struct FieldPreview: View {
    let field: Field
    let look: MapLook

    private func coord(_ p: Pt) -> CLLocationCoordinate2D {
        let l = Geo.toLatLng(field.origin, p)
        return CLLocationCoordinate2D(latitude: l.lat, longitude: l.lng)
    }
    private var span: Double { max(field.w, field.h) * 1.5 }

    var body: some View {
        Map(initialPosition: .region(MKCoordinateRegion(center: coord(.zero), latitudinalMeters: span, longitudinalMeters: span)), interactionModes: []) {
            if field.teams >= 2 {
                ForEach(0..<field.teams, id: \.self) { k in
                    MapPolygon(coordinates: field.land(k).map(coord)).foregroundStyle(Pal.team(k).opacity(0.25))
                }
                ForEach(0..<field.bases.count, id: \.self) { k in
                    Annotation("", coordinate: coord(field.bases[k])) { Slot(symbol: "flag.fill", tint: Pal.team(k), size: 26) }
                }
            }
            MapPolygon(coordinates: field.boundary.map(coord)).foregroundStyle(Color.clear).stroke(Pal.goldBright, lineWidth: 2)
        }
        .mapStyle(.scene(look, flat: true))
        .mapControlVisibility(.hidden)
        .allowsHitTesting(false)
        .id("\(field.origin.lat),\(field.origin.lng),\(field.w),\(field.h),\(field.rot),\(field.teams),\(look.rawValue)")
    }
}
