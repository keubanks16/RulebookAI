// Talk to text for the Ask screen: Apple's speech recognizer, sent to the web page as the coach
// talks. JS: Capacitor.registerPlugin('Dictation') -> available(), start(), stop(), and the
// events "text" ({ text, final }) and "stopped".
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

    private let engine = AVAudioEngine()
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
            if self.engine.isRunning { self.engine.stop() }
            self.engine.inputNode.removeTap(onBus: 0)
            self.request?.endAudio()
            if self.task == nil { self.notifyListeners("stopped", data: [:]) }
            call.resolve()
        }
    }

    private func begin() throws {
        finish()
        guard let r = SFSpeechRecognizer(locale: Locale(identifier: "en-US")), r.isAvailable else {
            throw NSError(domain: "Dictation", code: 1)
        }
        recognizer = r
        let audio = AVAudioSession.sharedInstance()
        try audio.setCategory(.record, mode: .measurement, options: .duckOthers)
        try audio.setActive(true, options: .notifyOthersOnDeactivation)

        let req = SFSpeechAudioBufferRecognitionRequest()
        req.shouldReportPartialResults = true
        request = req
        let input = engine.inputNode
        input.removeTap(onBus: 0)
        input.installTap(onBus: 0, bufferSize: 1024, format: input.outputFormat(forBus: 0)) { buffer, _ in
            req.append(buffer)
        }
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
                if error != nil || (result?.isFinal ?? false) {
                    self.finish()
                    self.notifyListeners("stopped", data: [:])
                }
            }
        }
    }

    private func finish() {
        session = nil
        if engine.isRunning { engine.stop() }
        engine.inputNode.removeTap(onBus: 0)
        request?.endAudio()
        request = nil
        task?.cancel()
        task = nil
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }
}
