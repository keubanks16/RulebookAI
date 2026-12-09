// Live updates for the iPhone app (same idea as The Sports Hub). The app ships with these files
// built in (scripts/build-www.mjs). The Worker serves the same files from the live website as a zip
// (/api/app/latest.json and /api/app/bundle-<version>.zip); the app checks when it opens or comes
// back, downloads a newer bundle only when the version changed, and switches to it the next time
// it's put away or opened. A bundle that fails to start is rolled back by the updater plugin.
// Used by both the Worker and Node (no Node-only APIs here).

// The app's files under public/. bundle.js and app-version.json are written for each bundle.
// Add new files here (the tests check that nothing in public/ is missing).
export const APP_FILES = ['index.html', 'sports.js', 'config.js', 'rules/baseball.js', 'rules/softball.js', 'rules/basketball.js', 'privacy.html', 'terms.html', 'manifest.webmanifest', 'icon.svg', 'apple-touch-icon.png'];
// Files in public/ that are not part of the app bundle.
export const NOT_IN_APP = ['bundle.js'];

// Oldest App Store version that can run this web code. Raise it in the same change that makes the
// web code need something new in the native app (a new plugin or permission), so older apps keep
// the code they have until they're updated from the App Store.
export const MIN_NATIVE = '1.0.2';

const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
export async function sha256(bytes) { return hex(await crypto.subtle.digest('SHA-256', bytes)); }

// The bundle version: a fingerprint of the app files (the same in the app build and on the website).
export async function appVersion(files) {
  const enc = new TextEncoder(), parts = [];
  for (const f of [...files].sort((a, b) => (a.name < b.name ? -1 : 1))) parts.push(enc.encode(f.name + '\0'), f.data, enc.encode('\0'));
  return (await sha256(concat(parts))).slice(0, 16);
}

function concat(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

// A plain zip (stored, not compressed) of [{ name, data }], with folder entries, fixed dates,
// so the same files always make the same zip (and the same checksum).
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
export function zip(files) {
  const enc = new TextEncoder(), dirs = new Set();
  for (const f of files) { const p = f.name.split('/'); for (let i = 1; i < p.length; i++) dirs.add(p.slice(0, i).join('/') + '/'); }
  const all = [...dirs].sort().map((name) => ({ name, data: new Uint8Array(0), dir: true })).concat([...files].sort((a, b) => (a.name < b.name ? -1 : 1)));
  const parts = [], central = [];
  let off = 0;
  for (const f of all) {
    const name = enc.encode(f.name), data = f.data, crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true); local.setUint16(8, 0, true);
    local.setUint16(10, 0, true); local.setUint16(12, 0x21, true);
    local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, data.length, true); local.setUint16(26, name.length, true); local.setUint16(28, 0, true);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 0x0314, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true); cen.setUint16(10, 0, true);
    cen.setUint16(12, 0, true); cen.setUint16(14, 0x21, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true); cen.setUint16(28, name.length, true);
    cen.setUint32(38, ((f.dir ? 0o40755 : 0o100644) * 65536) >>> 0, true); cen.setUint32(42, off, true);
    parts.push(new Uint8Array(local.buffer), name, data); central.push(new Uint8Array(cen.buffer), name);
    off += 30 + name.length + data.length;
  }
  const cd = concat(central), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, all.length, true); end.setUint16(10, all.length, true); end.setUint32(12, cd.length, true); end.setUint32(16, off, true);
  return concat(parts.concat([cd, new Uint8Array(end.buffer)]));
}

// The files written for each bundle: bundle.js (the rules' version stamps, see src/catalog.js) and
// app-version.json (how the running app knows which bundle it is).
export const bundleJs = (c) => '// Written for the app build: version stamps of the rules built into this app.\nexport const BUNDLE = ' + JSON.stringify({ v: c.v, rules: c.rules }) + ';\n';
export const versionJson = (version) => JSON.stringify({ version });
