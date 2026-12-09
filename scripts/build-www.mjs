// Copies the app's files (public/) into www/ (Capacitor's webDir) for the iPhone app, and records
// the version stamps of the rules built in, so the app only downloads rules when they've changed.
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from '../src/catalog.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
rmSync(join(root, 'www'), { recursive: true, force: true });
cpSync(join(root, 'public'), join(root, 'www'), { recursive: true });
const c = await catalog();
writeFileSync(join(root, 'www', 'bundle.js'), '// Written by scripts/build-www.mjs: version stamps of the rules built into this app.\nexport const BUNDLE = ' + JSON.stringify({ v: c.v, rules: c.rules }) + ';\n');
console.log('www/ ready (rules ' + c.v + ')');
