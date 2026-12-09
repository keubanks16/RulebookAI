// The app's main screen: Capacitor's web view plus the app's own native plugins.
import UIKit
import Capacitor

class RulebookViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(DictationPlugin())
    }
}
