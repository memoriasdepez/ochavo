import AVFAudio
import Capacitor
import UIKit

/** Ambient effects obey the iPhone's Silent switch and don't interrupt other audio. */
@objc(OchavoSensoryPlugin)
public class OchavoSensoryPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "OchavoSensoryPlugin"
    public let jsName = "OchavoSensory"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "play", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]
    private let kinds: Set<String> = ["correct", "wrong", "reward", "chest", "badge", "lesson", "exam", "level"]
    private var players: [String: AVAudioPlayer] = [:]
    private var player: AVAudioPlayer?
    private var observers: [NSObjectProtocol] = []

    public override func load() {
        for name in [UIApplication.willResignActiveNotification, AVAudioSession.interruptionNotification,
                     AVAudioSession.mediaServicesWereResetNotification] {
            observers.append(NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                self?.stopSound()
                self?.players.removeAll()
            })
        }
    }

    deinit {
        for observer in observers { NotificationCenter.default.removeObserver(observer) }
        player?.stop()
    }

    private func resolve(_ call: CAPPluginCall, played: Bool, haptic: Bool = false, reason: String) {
        call.resolve(["played": played, "hapticPlayed": haptic, "reason": reason])
    }

    @MainActor private func pulse(_ kind: String) {
        switch kind {
        case "wrong":
            UINotificationFeedbackGenerator().notificationOccurred(.warning)
        case "badge", "exam", "level":
            UINotificationFeedbackGenerator().notificationOccurred(.success)
        case "chest":
            UIImpactFeedbackGenerator(style: .heavy).impactOccurred()
        case "lesson":
            UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        case "reward":
            UISelectionFeedbackGenerator().selectionChanged()
        default:
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
        }
    }

    @objc func play(_ call: CAPPluginCall) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self else { return }
            self.stopSound()
            guard call.getBool("enabled") == true else {
                self.resolve(call, played: false, reason: "disabled")
                return
            }
            guard UIApplication.shared.applicationState == .active else {
                self.resolve(call, played: false, reason: "background")
                return
            }
            guard let kind = call.getString("kind"), self.kinds.contains(kind) else {
                self.resolve(call, played: false, reason: "invalid_kind")
                return
            }
            // The haptic preference is independent of audio output and the Silent switch.
            let haptic = call.getBool("haptics", false)
            if haptic { self.pulse(kind) }
            guard call.getBool("sound", true) else {
                self.resolve(call, played: false, haptic: haptic, reason: "sound_disabled")
                return
            }
            do {
                let session = AVAudioSession.sharedInstance()
                // Never .playback: it bypasses Silent. Configure again after any ad/SDK audio.
                try session.setCategory(.ambient, mode: .default, options: [])
                try session.setActive(true)
                guard session.outputVolume > 0, UIApplication.shared.applicationState == .active else {
                    self.resolve(call, played: false, haptic: haptic, reason: "volume_zero_or_background")
                    return
                }
                let effect: AVAudioPlayer
                if let cached = self.players[kind] {
                    effect = cached
                } else {
                    guard let url = Bundle.main.url(forResource: kind, withExtension: "wav", subdirectory: "public/sounds") else {
                        self.resolve(call, played: false, haptic: haptic, reason: "missing_sample")
                        return
                    }
                    effect = try AVAudioPlayer(contentsOf: url)
                    self.players[kind] = effect
                }
                effect.currentTime = 0
                self.player = effect
                let started = effect.play()
                if !started { self.players[kind] = nil }
                self.resolve(call, played: started, haptic: haptic, reason: started ? "ambient_system_controls_silence" : "audio_unavailable")
            } catch {
                self.resolve(call, played: false, haptic: haptic, reason: "audio_unavailable")
            }
        }
    }

    private func stopSound() {
        player?.stop()
        player = nil
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async { [weak self] in
            self?.stopSound()
            call.resolve()
        }
    }
}
