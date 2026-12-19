import CoreLocation
import GameCore
import MapKit
import SwiftUI

/// The captain lays the field on the real world: drag the map under it, turn it,
/// and tap to move a base or the jail.
struct FieldScreen: View {
    @EnvironmentObject var app: AppModel
    @ObservedObject var location: LocationService

    enum Placing: Equatable { case none, base(Int), jail }
    @State private var camera: MapCameraPosition = .automatic
    @State private var centre: CLLocationCoordinate2D?
    @State private var placing: Placing = .none
    @State private var note = ""
    /// A field is laid out on a picture of the real ground, whatever the game itself will show.
    @State private var planLook = MapLook.satellite

    private var origin: LatLng { app.origin ?? AppModel.practiceGround }
    private var field: Field? { app.field(at: origin) }
    private var theme: ThemeInfo { app.catalog.theme(app.config.theme) }

    private func coord(_ p: Pt) -> CLLocationCoordinate2D {
        let l = Geo.toLatLng(origin, p)
        return CLLocationCoordinate2D(latitude: l.lat, longitude: l.lng)
    }

    var body: some View {
        VStack(spacing: 0) {
            TopBar(title: "PLACE THE FIELD") { app.saveConfig(); app.screen = .setup }
                .padding(12)
            map
            controls
        }
        .onAppear { look() }
    }

    private func look() {
        let r = (field?.radius ?? 120) * 2.6
        camera = .region(MKCoordinateRegion(center: CLLocationCoordinate2D(latitude: origin.lat, longitude: origin.lng), latitudinalMeters: r, longitudinalMeters: r))
    }

    private var map: some View {
        let f = field
        return MapReader { proxy in
            Map(position: $camera) {
                if let f {
                    MapPolygon(coordinates: f.boundary.map(coord))
                        .foregroundStyle(Pal.gold.opacity(0.10))
                        .stroke(Pal.goldBright, lineWidth: 2)
                    if f.teams >= 2 {
                        ForEach(0..<f.bases.count, id: \.self) { k in
                            Annotation(theme.teams.indices.contains(k) ? theme.teams[k] : "", coordinate: coord(f.bases[k])) {
                                Slot(symbol: "flag.fill", tint: Pal.team(k), size: 40)
                            }
                        }
                    }
                    Annotation((theme.words["jail"] ?? "jail").capitalized, coordinate: coord(f.jail.pt)) {
                        Slot(symbol: "lock.fill", tint: Pal.bone, size: 36)
                    }
                }
                UserAnnotation()
            }
            .mapStyle(.scene(planLook, flat: true))
            .onMapCameraChange(frequency: .onEnd) { ctx in centre = ctx.region.center }
            .onTapGesture { point in
                guard placing != .none, let c = proxy.convert(point, from: .local) else { return }
                place(Geo.toLocal(origin, LatLng(lat: c.latitude, lng: c.longitude)))
            }
            .overlay { crosshair }
        }
    }

    private var crosshair: some View {
        ZStack {
            Diamond().stroke(Pal.goldBright, lineWidth: 1.5).frame(width: 16, height: 16)
            Rectangle().fill(Pal.goldBright).frame(width: 1, height: 34)
            Rectangle().fill(Pal.goldBright).frame(width: 34, height: 1)
        }
        .allowsHitTesting(false)
    }

    private func place(_ p: Pt) {
        guard let f = field else { return }
        guard f.contains(p), f.edgeDist(p) > 6 else { note = "That spot is outside the field."; return }
        switch placing {
        case .base(let k):
            guard f.territory(p) == k else { note = "A base has to stand on its own team's land."; return }
            var b = f.bases
            b[k] = p
            app.config.bases = b
        case .jail:
            app.config.jail = p
        case .none: break
        }
        note = ""
        placing = .none
    }

    private var controls: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 10) {
                Text(hint).font(.text(15)).foregroundStyle(note.isEmpty ? Pal.bone : Pal.gold).fixedSize(horizontal: false, vertical: true)
                Choice(options: MapLook.real.map { ($0, $0.label) }, pick: $planLook)
                HStack(spacing: 8) {
                    Button("MOVE FIELD TO THE CROSS") {
                        if let c = centre { app.origin = LatLng(lat: c.latitude, lng: c.longitude); note = "" }
                    }
                    .buttonStyle(KeyStyle.gold.asWide())
                    Button("FIND ME") {
                        if let me = app.me { app.origin = app.fieldFrom(me); look() } else { note = "No GPS fix yet." }
                    }
                    .buttonStyle(KeyStyle.quiet)
                }
                HStack(spacing: 8) {
                    Button("TURN LEFT") { app.config.rot = Geo.norm360(app.config.rot - 15); clearSpots() }.buttonStyle(KeyStyle.quiet.asWide())
                    Button("TURN RIGHT") { app.config.rot = Geo.norm360(app.config.rot + 15); clearSpots() }.buttonStyle(KeyStyle.quiet.asWide())
                }
                if app.config.mode == "ctf" {
                    Caption("TAP A KEY, THEN TAP THE MAP")
                    HStack(spacing: 6) {
                        ForEach(0..<app.config.teams, id: \.self) { k in
                            Button("BASE \(k + 1)") { placing = placing == .base(k) ? .none : .base(k) }
                                .buttonStyle(placing == .base(k) ? KeyStyle.gold.asWide().sized(13) : KeyStyle.team(k).asWide().sized(13))
                        }
                        Button("JAIL") { placing = placing == .jail ? .none : .jail }
                            .buttonStyle(placing == .jail ? KeyStyle.gold.asWide() : KeyStyle.quiet.asWide())
                    }
                    if app.config.bases != nil || app.config.jail != nil {
                        Button("PUT THEM BACK") { clearSpots() }.buttonStyle(KeyStyle.quiet)
                    }
                }
                Button("DONE") { app.saveConfig(); app.screen = .setup }.buttonStyle(KeyStyle.gold.asWide().sized(13))
            }
            .padding(12)
        }
        .frame(maxHeight: 330)
        .background(Pal.ink)
        .overlay(alignment: .top) { Rectangle().fill(Pal.goldLine).frame(height: 1) }
    }

    private func clearSpots() { app.config.bases = nil; app.config.jail = nil; placing = .none }

    private var hint: String {
        if !note.isEmpty { return note }
        switch placing {
        case .base(let k): return "Tap the map where base \(k + 1) should stand."
        case .jail: return "Tap the map where the jail should be."
        case .none: return "Drag the map until the cross sits where the middle of the field should be. Pick open ground with no roads, water or fences across it."
        }
    }
}
