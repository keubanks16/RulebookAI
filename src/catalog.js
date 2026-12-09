// Rule updates: the sports list and each sport's rules library as plain data, each with a version
// stamp. The Worker serves these to the iPhone app, and scripts/build-www.mjs records the stamps of
// the copy built into the app, so the app only downloads what changed.
import { LIBS } from './sports/index.js';
import { SPORTS, ASK, STATES } from '../public/sports.js';

async function stamp(o) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(o)));
  return [...new Uint8Array(b)].slice(0, 8).map((x) => x.toString(16).padStart(2, '0')).join('');
}
const RULES = {};
let CATALOG = null;
export async function rulesOf(sport) {
  if (!Object.prototype.hasOwnProperty.call(LIBS, sport)) return null;
  if (!RULES[sport]) {
    const m = LIBS[sport];
    const lib = JSON.parse(JSON.stringify({ UPDATED: m.UPDATED || '', NFHS_LINK: m.NFHS_LINK || null, NFHS: m.NFHS || [], OBR: m.OBR || null, OBR_LINK: m.OBR_LINK || null, ORGS: m.ORGS || [] }));
    RULES[sport] = { sport, v: await stamp(lib), lib };
  }
  return RULES[sport];
}
export async function catalog() {
  if (!CATALOG) {
    const rules = {};
    for (const s of SPORTS) if (s.live && LIBS[s.id]) rules[s.id] = (await rulesOf(s.id)).v;
    const body = { sports: SPORTS, states: STATES, ask: ASK, rules };
    CATALOG = { v: await stamp(body), ...body };
  }
  return CATALOG;
}
