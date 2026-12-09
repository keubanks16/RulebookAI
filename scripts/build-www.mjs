// Copies the app's files (public/) into www/ (Capacitor's webDir) for the iPhone app, and writes
// bundle.js (the rules' version stamps, so the app only downloads rules that changed) and
// app-version.json (which live-update bundle this build is; see src/app-files.js).
import { cpSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from '../src/catalog.js';
import { APP_FILES, appVersion, bundleJs, versionJson } from '../src/app-files.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
rmSync(join(root, 'www'), { recursive: true, force: true });
cpSync(join(root, 'public'), join(root, 'www'), { recursive: true });
const c = await catalog();
writeFileSync(join(root, 'www', 'bundle.js'), bundleJs(c));
const version = await appVersion(APP_FILES.map((name) => ({ name, data: new Uint8Array(readFileSync(join(root, 'public', name))) })));
writeFileSync(join(root, 'www', 'app-version.json'), versionJson(version));
console.log('www/ ready (app ' + version + ', rules ' + c.v + ')');
