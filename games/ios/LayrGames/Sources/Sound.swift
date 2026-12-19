import AVFoundation
import GameCore
import UIKit

/// Everything the player hears and feels, so the game can be played with eyes up:
/// short sound effects, a spoken line for the big moments, and taps in the hand.
final class Sound {
    var effects = true
    var voice = true
    private var players: [String: AVAudioPlayer] = [:]
    private let speaker = AVSpeechSynthesizer()
    private let tapLight = UIImpactFeedbackGenerator(style: .light)
    private let tapHeavy = UIImpactFeedbackGenerator(style: .heavy)
    private let notice = UINotificationFeedbackGenerator()

    /// Call when a game starts. Sounds play alongside the player's own music.
    func wake() {
        let s = AVAudioSession.sharedInstance()
        try? s.setCategory(.playback, mode: .default, options: [.mixWithOthers])
        try? s.setActive(true)
    }
    func sleep() {
        speaker.stopSpeaking(at: .immediate)
        try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
    }

    func play(_ name: String) {
        guard effects, !name.isEmpty else { return }
        if players[name] == nil, let url = Bundle.main.url(forResource: name, withExtension: "wav") {
            players[name] = try? AVAudioPlayer(contentsOf: url)
        }
        guard let p = players[name] else { return }
        p.currentTime = 0
        p.play()
    }
    func say(_ text: String) {
        guard voice, !text.isEmpty else { return }
        let u = AVSpeechUtterance(string: text)
        u.rate = 0.52
        speaker.speak(u)
    }
    func handle(_ events: [GameEvent]) {
        for e in events {
            play(e.sfx)
            say(e.say)
            if e.tone == "bad" { notice.notificationOccurred(.error) }
            else if e.tone == "good" { notice.notificationOccurred(.success) }
        }
    }
    /// One beat of the "someone is near" pulse.
    func pulse(strong: Bool) {
        if strong { tapHeavy.impactOccurred() } else { tapLight.impactOccurred() }
    }
}
