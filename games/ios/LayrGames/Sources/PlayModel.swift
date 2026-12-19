import CoreGraphics
import GameCore
import SwiftUI
import UIKit

/// Drives one game while its screen is up: feeds the player's position to the session many
/// times a second, redraws the picture, and turns events into sound.
final class PlayModel: ObservableObject {
    let session: GameSession
    let practice: Bool
    unowned let app: AppModel

    // What the screen shows. Changed together, once a frame.
    private(set) var frame: CGImage?
    private(set) var view: GameView?
    private(set) var hud: HUD?
    private(set) var target: TargetReading?
    private(set) var reading = ScannerRenderer.Reading()
    private(set) var reward: Reward?
    private(set) var finished = false
    private(set) var earned = 0.0            // Wander: experience banked on this walk
    private(set) var found = 0
    private(set) var gps: String?            // a note when the position is missing or poor
    private(set) var trouble: String?
    var scanning = false
    var paused = false
    var chosen: String?                      // the pack item whose card is open
    var walker: Walker
    var demo: String?

    /// The picture is drawn small and shown large: this many screen points to each game pixel.
    static let pixel: CGFloat = 3
    var size = (w: 131, h: 284)

    private var timer: Timer?
    private var last = Date()
    private var beat = 0.0
    private var bankIn = 20.0

    init(session: GameSession, app: AppModel, practice: Bool) {
        self.session = session
        self.app = app
        self.practice = practice
        walker = Walker(pos: session.practiceStart, heading: 0)
        if let f = session.setup.field, session.setup.mode == "ctf", f.bases.count > 1 {
            walker.heading = Geo.bearing(f.bases[0], f.bases[1])
        }
        session.onEvents = { [weak self] e in self?.app.sound.handle(e) }
    }

    func begin() {
        app.sound.wake()
        if !practice { app.location.start(); app.location.inGame(true) }
        UIApplication.shared.isIdleTimerDisabled = true
        last = Date()
        let t = Timer(timeInterval: 1.0 / 15.0, repeats: true) { [weak self] _ in self?.tick() }
        RunLoop.main.add(t, forMode: .common)
        timer = t
        tick()
    }
    func end() {
        timer?.invalidate()
        timer = nil
        if session.isWander { bank() }
        session.stop()
        app.location.inGame(false)
        app.sound.sleep()
        UIApplication.shared.isIdleTimerDisabled = false
    }

    private func tick() {
        let now = Date()
        var dt = min(0.25, now.timeIntervalSince(last))
        last = now
        if paused && practice { dt = 0 }
        // A demo that plays itself to the end runs many steps a frame.
        let rounds = demo == "over-ctf" ? 30 : 1
        for _ in 0..<rounds {
            if demo != nil {
                view = session.view
                target = session.targetReading
                autopilot(dt)
            }
            if practice {
                walker.step(dt)
                session.place(walker.pos, heading: walker.heading)
                gps = nil
            } else if let fix = app.location.fix {
                session.place(LatLng(lat: fix.coordinate.latitude, lng: fix.coordinate.longitude), heading: app.location.heading, accuracy: fix.horizontalAccuracy)
                gps = fix.horizontalAccuracy > 25 ? "GPS IS WEAK" : nil
            } else {
                gps = app.location.refused ? "LOCATION IS OFF" : "WAITING FOR GPS"
            }
            do { try session.tick(dt) } catch { trouble = "\(error)" }
            if session.over { break }
        }
        view = session.view
        hud = session.hud
        target = session.targetReading
        if scanning {
            let (img, r) = session.scanFrame(w: size.w, h: size.h)
            frame = img.cgImage
            reading = r
        } else {
            frame = session.mapFrame(w: size.w, h: size.h).cgImage
        }
        pulse(dt)
        if session.over && !finished {
            finished = true
            reward = try? session.finish(into: app.store)
            app.saveProfile()
            let won = view?.result?.won ?? false
            app.sound.play(won ? "score" : "lose")
        }
        if session.isWander {
            bankIn -= dt
            if bankIn <= 0 { bankIn = 20; bank() }
        }
        objectWillChange.send()
    }

    /// The closer someone is, the faster the phone taps in your hand.
    private func pulse(_ dt: Double) {
        guard let v = view, v.phase == "play", v.threat > 0 else { beat = 0; return }
        beat -= dt
        if beat <= 0 {
            beat = [2.4, 2.4, 1.1, 0.45][min(3, v.threat)]
            app.sound.pulse(strong: v.threat == 3)
        }
    }

    private func bank() {
        if let r = try? session.bankWander(into: app.store), r.total > 0 {
            earned += r.total
            if r.levelUp > 0 { app.sound.play("level") }
            app.saveProfile()
        }
    }

    private func autopilot(_ dt: Double) {
        guard let v = view, v.phase == "play" else { walker.forward = 0; return }
        if demo == "scan-ctf" || demo == "scan-wander" {
            scanning = true
            if let best = v.scan.max(by: { $0.sig < $1.sig }) { walker.heading = Geo.norm360(best.brg + 6) }
            walker.forward = 0
            return
        }
        if let t = target {
            walker.heading = Geo.norm360(walker.heading + max(-140 * dt, min(140 * dt, t.turn)))
            walker.forward = abs(t.turn) < 60 && t.metres > 1 ? 1 : 0
        } else { walker.forward = 1; walker.turn = 0.1 }
    }

    // MARK: taps from the screen

    func resize(_ s: CGSize) {
        let w = max(60, Int(s.width / PlayModel.pixel)), h = max(60, Int(s.height / PlayModel.pixel))
        if w != size.w || h != size.h { size = (w, h) }
    }
    func toggleScan() { scanning.toggle(); session.aimRange = nil; app.sound.play("tap"); objectWillChange.send() }
    func toggleWide() { session.wide.toggle(); app.sound.play("tap"); objectWillChange.send() }
    func take(_ item: ScanItem) { session.take(item.id); found += 1 }
    func strike() { session.strike() }
    func use(_ kind: String) {
        session.use(kind)
        if kind != "bomb" { chosen = nil }
        objectWillChange.send()
    }
    func aim(by d: Double) {
        guard let r = session.aimRange else { return }
        session.aimRange = max(5, min(35, r + d))
        objectWillChange.send()
    }
    func throwBomb() { session.throwBomb(); chosen = nil; objectWillChange.send() }
    func cancelAim() { session.aimRange = nil; objectWillChange.send() }
    func cancelFence() { session.cancelFence() }
    func pause(_ on: Bool) { paused = on; objectWillChange.send() }
    func choose(_ kind: String?) { chosen = chosen == kind ? nil : kind; session.aimRange = nil; objectWillChange.send() }
}
