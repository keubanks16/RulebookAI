// Talk to text for the Ask screen: Apple's speech recognizer, sent to the web page as the coach
// talks. Installed as a local Capacitor plugin (native/dictation-plugin), so the page reaches it as
// Capacitor.Plugins.Dictation -> available(), start(), stop(), and the
// events "text" ({ text, final }), "level" ({ level }: how loud the mic is), "error" ({ message, code })
// and "stopped".
import Foundation
import AVFoundation
import Speech
import Capacitor

@objc(DictationPlugin)
public class DictationPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "DictationPlugin"
    public let jsName = "Dictation"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "available", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
    ]

    // A fresh audio engine for each start, made after the audio session is set to record, so the
    // microphone input is created with a recording route (a reused engine can hear only silence).
    private var engine = AVAudioEngine()
    private var lastLevel = Date.distantPast
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var recognizer: SFSpeechRecognizer?
    private var session: UUID?

    @objc func available(_ call: CAPPluginCall) {
        call.resolve(["available": SFSpeechRecognizer(locale: Locale(identifier: "en-US"))?.isAvailable ?? false])
    }

    @objc func start(_ call: CAPPluginCall) {
        SFSpeechRecognizer.requestAuthorization { status in
            guard status == .authorized else {
                call.reject("Speech recognition is off for The Rulebook AI. Turn it on in Settings.", "denied")
                return
            }
            AVAudioSession.sharedInstance().requestRecordPermission { ok in
                DispatchQueue.main.async {
                    guard ok else {
                        call.reject("Microphone access is off for The Rulebook AI. Turn it on in Settings.", "denied")
                        return
                    }
                    do {
                        try self.begin()
                        call.resolve()
                    } catch {
                        self.finish()
                        call.reject("Couldn't start listening. Try again.", "failed")
                    }
                }
            }
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            // Stop the microphone; the recognizer then sends its final text and "stopped".
            self.stopMic()
            self.request?.endAudio()
            if self.task == nil { self.notifyListeners("stopped", data: [:]) }
            call.resolve()
        }
    }

    private var tapOn = false
    private var savedCategory: AVAudioSession.Category?
    private var savedMode: AVAudioSession.Mode?
    private var savedOptions: AVAudioSession.CategoryOptions = []

    private func begin() throws {
        finish()
        guard let r = SFSpeechRecognizer(locale: Locale(identifier: "en-US")), r.isAvailable else {
            throw NSError(domain: "Dictation", code: 1)
        }
        recognizer = r
        // Set up the audio session for recording BEFORE touching the microphone input, so the
        // input is created with a recording format (otherwise it can deliver no sound at all).
        let audio = AVAudioSession.sharedInstance()
        savedCategory = audio.category; savedMode = audio.mode; savedOptions = audio.categoryOptions
        try audio.setCategory(.playAndRecord, mode: .default, options: [.duckOthers, .defaultToSpeaker])
        try audio.setActive(true, options: .notifyOthersOnDeactivation)
        guard audio.isInputAvailable else {
            throw NSError(domain: "Dictation", code: 3, userInfo: [NSLocalizedDescriptionKey: "No microphone is available"])
        }
        engine = AVAudioEngine()

        let req = SFSpeechAudioBufferRecognitionRequest()
        req.shouldReportPartialResults = true
        req.taskHint = .dictation
        request = req
        let input = engine.inputNode
        let format = input.outputFormat(forBus: 0)
        guard format.sampleRate > 0, format.channelCount > 0 else {
            throw NSError(domain: "Dictation", code: 2, userInfo: [NSLocalizedDescriptionKey: "No microphone input"])
        }
        input.installTap(onBus: 0, bufferSize: 1024, format: format) { [weak self] buffer, _ in
            req.append(buffer)
            // About 4 times a second, tell the page how loud the mic is (so it can show it's hearing sound).
            guard let self = self, let ch = buffer.floatChannelData?[0], buffer.frameLength > 0 else { return }
            let now = Date()
            if now.timeIntervalSince(self.lastLevel) < 0.25 { return }
            self.lastLevel = now
            var peak: Float = 0
            for i in 0..<Int(buffer.frameLength) { peak = max(peak, abs(ch[i])) }
            DispatchQueue.main.async { self.notifyListeners("level", data: ["level": peak]) }
        }
        tapOn = true
        engine.prepare()
        try engine.start()

        let id = UUID()
        session = id
        task = r.recognitionTask(with: req) { [weak self] result, error in
            DispatchQueue.main.async {
                guard let self = self, self.session == id else { return }
                if let result = result {
                    self.notifyListeners("text", data: ["text": result.bestTranscription.formattedString, "final": result.isFinal])
                }
                if let error = error, result == nil {
                    self.notifyListeners("error", data: ["message": error.localizedDescription, "code": (error as NSError).code])
                }
                if error != nil || (result?.isFinal ?? false) {
                    self.finish()
                    self.notifyListeners("stopped", data: [:])
                }
            }
        }
    }

    private func stopMic() {
        if engine.isRunning { engine.stop() }
        if tapOn { engine.inputNode.removeTap(onBus: 0); tapOn = false }
    }

    private func finish() {
        session = nil
        stopMic()
        request?.endAudio()
        request = nil
        task?.cancel()
        task = nil
        let audio = AVAudioSession.sharedInstance()
        try? audio.setActive(false, options: .notifyOthersOnDeactivation)
        // Put the audio session back the way the app had it, so sound plays normally again.
        if let cat = savedCategory { try? audio.setCategory(cat, mode: savedMode ?? .default, options: savedOptions) }
        savedCategory = nil
    }
}
