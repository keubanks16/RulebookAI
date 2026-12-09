import assert from 'node:assert';
import worker, { repair, stripeSigned } from '../src/worker.js';
import { ENGINES, LIBS } from '../src/sports/index.js';
import { verifyRules } from '../src/sports/cite.js';
import { SPORTS, ASK, STATES } from '../public/sports.js';
import { createHmac } from 'node:crypto';

// prompts build for every org / age
const e = ENGINES.baseball;
for (const org of ASK.baseball.orgs) for (const age of ['', ...ASK.baseball.ages]) {
  const c = e.clean({ org, age, pitch: 'coach' });
  const p = e.buildPrompt(c, 'Runner on first leaves early on a caught fly ball.', 'Safe');
  assert(p.includes('<situation>') && p.length < 40000, org + age);
  assert(!p.includes('undefined'), 'undefined in prompt ' + org + age);
}
// softball: every org builds, uses softball books only, and state entries carry their parent's rules
const sb = ENGINES.softball, sbLib = await import('../public/rules/softball.js');
assert(SPORTS.find((x) => x.id === 'softball').live);
for (const org of ASK.softball.orgs) for (const age of ['', ...ASK.softball.ages]) {
  const c = sb.clean({ org, age, pitch: 'coach' });
  const p = sb.buildPrompt(c, 'Runner on first leaves before the pitch is released.', 'Out');
  assert(p.includes('<situation>') && p.length < 40000, org + age);
  assert(!p.includes('undefined') && !p.includes('[object'), 'bad prompt ' + org + age);
  assert(!/Official Baseball Rules|\bOBR\b|balk is/i.test(p), 'baseball book in softball prompt ' + org);
  assert(p.includes('NFHS softball rules'), org);
}
for (const o of sbLib.ORGS) {
  assert(ASK.softball.orgs.includes(o.id), 'softball org not on the Ask list: ' + o.id);
  if (o.parent) assert(sbLib.ORGS.some((x) => x.id === o.parent), 'missing parent for ' + o.id);
  for (const st of o.states || (o.state ? [o.state] : [])) assert(STATES.some((x) => x.id === st), 'unknown state on ' + o.id);
  assert(o.sections.length && o.sections.every((x) => x.h && x.rules.length), o.id);
}
assert.deepEqual(sbLib.ORGS.filter((o) => o.state === 'TX').map((o) => o.id), ['tctx', 'txglory', 'afinvite', 'igam', 'usssatx']);
assert(sb.buildPrompt(sb.clean({ org: 'txglory', age: '16U' }), 'A play happened here.', '').includes('USSSA Fastpitch rules (Texas Glory Shootout plays under these)'));
assert(sb.buildPrompt(sb.clean({ org: 'tctx', age: '16U' }), 'A play happened here.', '').includes('Triple Crown Fastpitch rules'));
assert.equal(sb.division(sb.clean({ org: 'usssa', age: '8U', pitch: 'coach' })), '8U, coach pitch division');
assert.equal(sb.division(sb.clean({ org: 'usssa', age: '16U', pitch: 'coach' })), '16U');
assert.equal(sb.clean({ org: 'tl', age: '9U' }).org, 'other'); // a baseball org is not a softball org
assert.equal(sb.orgName('alliance'), 'Alliance Fastpitch');
// basketball: every org builds, uses basketball books only, and AAU girls gets both NFHS and NCAA
const bk = ENGINES.basketball, bkLib = await import('../public/rules/basketball.js');
assert(SPORTS.find((x) => x.id === 'basketball').live);
for (const org of ASK.basketball.orgs) for (const age of ['', ...ASK.basketball.ages]) {
  const p = bk.buildPrompt(bk.clean({ org, age, pitch: 'coach' }), 'Defender slides over and they collide outside the restricted area.', 'Charge');
  assert(p.includes('<situation>') && p.length < 40000, org + age);
  assert(!p.includes('undefined') && !p.includes('[object'), 'bad prompt ' + org + age);
  assert(!/Official Baseball Rules|\bOBR\b|balk|softball/i.test(p), 'other sport in basketball prompt ' + org);
  assert(p.includes('NFHS basketball rules') && p.includes('This is BASKETBALL'), org);
}
for (const o of bkLib.ORGS) {
  assert(ASK.basketball.orgs.includes(o.id), 'basketball org not on the Ask list: ' + o.id);
  for (const st of o.states || (o.state ? [o.state] : [])) assert(STATES.some((x) => x.id === st), 'unknown state on ' + o.id);
  assert(o.sections.length && o.sections.every((x) => x.h && x.rules.length), o.id);
  assert(o.src && o.src.length, 'no source for ' + o.id);
}
assert(bk.buildPrompt(bk.clean({ org: 'aaugirls', age: '15U' }), 'A play happened here.', '').includes('NCAA basketball rules'));
assert(!bk.buildPrompt(bk.clean({ org: 'aauboys', age: '15U' }), 'A play happened here.', '').includes('NCAA basketball rules'));
assert.equal(bk.division(bk.clean({ org: 'ghsa', age: 'High school', pitch: 'kid' })), 'High school');
assert.equal(bk.clean({ org: 'usssa', age: '10U' }).org, 'other'); // a baseball org is not a basketball org
assert.equal(bk.orgName('ghsa'), 'GHSA (Georgia high school)');
assert.equal(bk.orgName('nfhs'), 'NFHS Basketball');
const bbLib = await import('../public/rules/baseball.js');
const inSt = (lib, st) => lib.ORGS.filter((o) => (o.states || [o.state]).includes(st)).map((o) => o.id);
assert.deepEqual(inSt(bbLib, 'GA'), ['tl', 'sga', 'gs', 'usssaga', 'ncs']);
assert.deepEqual(inSt(bbLib, 'TN'), ['gs', 'g7', 'ncs', 'gmb']);
assert.deepEqual(inSt(bbLib, 'TX'), ['gs', 'ncs', 'tctxb']);
assert.deepEqual(inSt(sbLib, 'AL'), ['gsfp']);
assert.deepEqual(inSt(sbLib, 'CT'), ['fpn']);
assert.deepEqual(inSt(sbLib, 'GA'), ['usssaga', 'tlsb']);
assert.deepEqual(inSt(sbLib, 'IA'), ['usssaia']);
assert.deepEqual(inSt(bbLib, 'WV'), ['wvst']);
assert.deepEqual(inSt(bbLib, 'SD'), ['sdvfw']);
assert.deepEqual(inSt(sbLib, 'LA'), ['usssala']);
assert.deepEqual(inSt(sbLib, 'DE'), ['usssamd']);
assert.deepEqual(inSt(sbLib, 'NJ'), ['dn']);
assert.deepEqual(inSt(bbLib, 'NJ'), ['dn']);
assert.deepEqual(inSt(bbLib, 'VT'), ['neaau']);
const gmbP = e.buildPrompt(e.clean({ org: 'gmb', age: '10U' }), 'A play happened here.', '');
assert(gmbP.includes('does NOT use the NFHS book') && !gmbP.includes('the USSSA rule book, then'), 'GMB plays MLB rules, not USSSA');
const ncsP = sb.buildPrompt(sb.clean({ org: 'ncs', age: '14U' }), 'A play happened here.', '');
assert(ncsP.includes('built on the NCAA softball rules') && ncsP.includes('the NCAA softball rule book'));
assert.equal(STATES.length, 50);
for (const o of bbLib.ORGS) {
  if (o.id !== 'smart') assert(ASK.baseball.orgs.includes(o.id), 'baseball org not on the Ask list: ' + o.id);
  if (o.parent) assert(bbLib.ORGS.some((x) => x.id === o.parent), 'missing parent for ' + o.id);
  for (const st of o.states || (o.state ? [o.state] : [])) assert(STATES.some((x) => x.id === st), 'unknown state on ' + o.id);
  assert(o.sections.length && o.sections.every((x) => x.h && x.rules.length), o.id);
}
assert(e.buildPrompt(e.clean({ org: 'gsms', age: '10U' }), 'A play happened here.', '').includes('Grand Slam Sports Tournaments rules (Grand Slam Mississippi plays under these)'));
assert(e.buildPrompt(e.clean({ org: 'usssaga', age: '10U' }), 'A play happened here.', '').includes('does NOT use the NFHS book'));

assert.equal(e.clean({ org: 'x', age: '14U', pitch: 'coach' }).pitch, '');
assert.equal(e.division(e.clean({ org: 'tl', age: '8U', pitch: 'coach' })), '8U, coach pitch division');
assert.equal(e.division(e.clean({ org: 'tl', age: '9U', pitch: 'coach' })), '9U, kid pitch division');
assert.equal(e.division(e.clean({ org: 'tl', age: 'High school', pitch: '' })), 'High school');
assert.equal(e.division(e.clean({ org: 'tl', age: '7U', pitch: '' })), '7U');
assert.equal(e.division(e.clean({ org: 'tl', age: '6U', pitch: 'kid' })), '6U, coach pitch division');

// repair
const good = repair('Here: {"ruling":"Out.","confidence":"high","umpireCall":"right","explanation":"x","rules":[{"source":"NFHS 8-4","text":"t","fromSummary":false}],"questions":["a"],}');
assert.equal(good.ruling, 'Out.'); assert.equal(good.rules[0].fromSummary, false);
const cut = repair('{"ruling": "Runner is out.", "confidence": "medium", "explanation": "Because');
assert.equal(cut.ruling, 'Runner is out.'); assert.equal(cut.cut, true);
assert.equal(repair('nope'), null);
assert.equal(repair('{"ruling":"x","confidence":"<b>"}').confidence, '');

// stripe signature
const t = Math.floor(Date.now() / 1000), raw = '{"a":1}';
const sig = createHmac('sha256', 'whsec').update(t + '.' + raw).digest('hex');
assert.equal(await stripeSigned(raw, `t=${t},v1=${sig}`, 'whsec'), true);
assert.equal(await stripeSigned(raw, `t=${t},v1=${sig}`, 'other'), false);
assert.equal(await stripeSigned(raw, `t=${t - 900},v1=${sig}`, 'whsec'), false);

// ----- end to end, with a real SQLite database standing in for D1 -----
import { DatabaseSync } from 'node:sqlite';
const sql = new DatabaseSync(':memory:');
const stmt = (q, args = []) => ({
  bind(...a) { return stmt(q, a.map((v) => (v === undefined ? null : v))); },
  async first() { return sql.prepare(q).get(...args) ?? null; },
  async all() { return { results: sql.prepare(q).all(...args) }; },
  async run() { sql.prepare(q).run(...args); return {}; },
});
const DB = { prepare: (q) => stmt(q), async batch(list) { for (const x of list) await x.run(); return []; } };
const env = { ASSETS: { fetch: async () => new Response('asset') }, DB, ANTHROPIC_API_KEY: 'k' };
const call = async (path, { method, body, token, origin } = {}) => {
  const headers = {}; if (token) headers.authorization = 'Bearer ' + token; if (origin) headers.origin = origin;
  const r = await worker.fetch(new Request('https://x.test/api/' + path, { method: method || (body ? 'POST' : 'GET'), headers, body: body ? JSON.stringify(body) : undefined }), env);
  return { status: r.status, d: await r.json() };
};
// the AI is faked
let aiCalls = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async (u) => { if (String(u).includes('anthropic')) { aiCalls++; return new Response(JSON.stringify({ content: [{ type: 'text', text: '{"ruling":"Runner is out on appeal.","confidence":"high","umpireCall":"","explanation":"e","rules":[],"questions":[]}' }], stop_reason: 'end_turn' })); } throw new Error('unexpected fetch ' + u); };

assert.equal(await (await worker.fetch(new Request('https://x.test/'), env)).text(), 'asset');
assert.deepEqual((await call('config')).d, { free: 3, billing: false, reset: false, apple: false, month: 'Monthly', year: '' });
assert.equal((await call('me')).status, 401);
assert.equal((await call('me', { token: 'f'.repeat(64) })).status, 401);
assert.equal((await call('signup', { body: { email: 'bad', password: 'longenough' } })).status, 400);
assert.equal((await call('signup', { body: { email: 'a@b.co', password: 'short' } })).status, 400);
const su = await call('signup', { body: { email: ' Coach@Example.com ', password: 'longenough' } });
assert.equal(su.status, 200); assert.equal(su.d.email, 'coach@example.com'); const tok = su.d.token;
assert.equal((await call('signup', { body: { email: 'coach@example.com', password: 'longenough' } })).status, 409);
assert.equal((await call('signin', { body: { email: 'coach@example.com', password: 'wrongwrong' } })).status, 401);
assert.equal((await call('signin', { body: { email: 'nobody@example.com', password: 'wrongwrong' } })).status, 401);
const si = await call('signin', { body: { email: 'coach@example.com', password: 'longenough' } });
assert.equal(si.status, 200);
assert.equal(sql.prepare('SELECT pw_hash FROM users').get().pw_hash.length, 64);
assert.equal((await call('ask', { body: {}, token: tok, origin: 'https://evil.test' })).status, 403);
assert.equal((await call('me', { token: tok })).d.me.left, 3);
const play = { sport: 'baseball', org: 'tl', age: '8U', pitch: 'coach', q: 'Runner on first left early on a caught fly ball and the ball was thrown back.' };
assert.equal((await call('ask', { body: { ...play, q: 'short' }, token: tok })).status, 400);
assert.equal((await call('ask', { body: { ...play, sport: 'football' }, token: tok })).status, 400);
let last;
for (let i = 0; i < 3; i++) { last = await call('ask', { body: play, token: tok }); assert.equal(last.status, 200); }
assert.equal(last.d.me.left, 0); assert.equal(last.d.ruling.division, '8U, coach pitch division');
const over = await call('ask', { body: play, token: tok }); assert.equal(over.status, 402); assert.equal(aiCalls, 3);
const list = await call('rulings', { token: tok }); assert.equal(list.d.rulings.length, 3); assert.equal(list.d.rulings[0].answer.ruling, 'Runner is out on appeal.');
// someone else can't see or delete them
const other = (await call('signup', { body: { email: 'other@example.com', password: 'longenough' } })).d.token;
assert.equal((await call('rulings', { token: other })).d.rulings.length, 0);
await call('rulings/' + list.d.rulings[0].id, { method: 'DELETE', token: other });
assert.equal((await call('rulings', { token: tok })).d.rulings.length, 3);
await call('rulings/' + list.d.rulings[0].id, { method: 'DELETE', token: tok });
assert.equal((await call('rulings', { token: tok })).d.rulings.length, 2);
// comp account and subscriber are unlimited
env.COMP_EMAILS = 'Other@example.com';
assert.equal((await call('me', { token: other })).d.me.plan, 'comp');
sql.prepare("UPDATE users SET sub_status='active' WHERE email='coach@example.com'").run();
assert.equal((await call('ask', { body: play, token: tok })).status, 200);
sql.prepare("UPDATE users SET sub_status='canceled' WHERE email='coach@example.com'").run();
// reset is off without a mail key; sign out kills the session
assert.equal((await call('reset-start', { body: { email: 'coach@example.com' } })).status, 503);
await call('signout', { body: {}, token: si.d.token }); assert.equal((await call('me', { token: si.d.token })).status, 401);
// deleting and signing up again doesn't hand out more free rulings
assert.equal((await call('delete-account', { body: {}, token: tok })).status, 200);
assert.equal((await call('me', { token: tok })).status, 401);
assert.equal(sql.prepare('SELECT COUNT(*) n FROM rulings').get().n, 0);
const again = (await call('signup', { body: { email: 'coach@example.com', password: 'longenough' } })).d.token;
assert.equal((await call('me', { token: again })).d.me.left, 0);
// lockout after repeated wrong passwords
for (let i = 0; i < 8; i++) await call('signin', { body: { email: 'other@example.com', password: 'nope-nope' } });
assert.equal((await call('signin', { body: { email: 'other@example.com', password: 'longenough' } })).status, 429);
// password reset with a mail key
env.RESEND_API_KEY = 'r'; env.MAIL_FROM = 'x@y.z'; let mail = '';
globalThis.fetch = async (u, o) => { if (String(u).includes('resend')) { mail = JSON.parse(o.body).text; return new Response('{}'); } throw new Error('unexpected'); };
assert.equal((await call('reset-start', { body: { email: 'ghost@example.com' } })).status, 200); assert.equal(mail, '');
await call('reset-start', { body: { email: 'other@example.com' } });
const code = /\d{6}/.exec(mail)[0];
assert.equal((await call('reset-finish', { body: { email: 'other@example.com', code: '000000' === code ? '111111' : '000000', password: 'brandnewpass' } })).status, 400);
assert.equal((await call('reset-finish', { body: { email: 'other@example.com', code, password: 'brandnewpass' } })).status, 200);
assert.equal((await call('me', { token: other })).status, 401); // old sessions ended
assert.equal((await call('signin', { body: { email: 'other@example.com', password: 'brandnewpass' } })).status, 200);
assert.equal((await call('reset-finish', { body: { email: 'other@example.com', code, password: 'another-pass' } })).status, 400); // code is single use
// ----- rule suggestions -----
const sug = (b, t) => call('suggest', { body: b, token: t });
assert.equal((await sug({ name: 'Grand Slam', link: 'grandslam.example/rules' })).status, 401);
assert.equal((await sug({ name: '', link: 'x.co' }, again)).status, 400);
assert.equal((await sug({ name: 'Grand Slam' }, again)).status, 400);
assert.equal((await sug({ name: 'Grand Slam', link: 'grandslam.example/rules', notes: 'We play these every month' }, again)).status, 200);
assert.equal((await call('suggestions', { token: again })).status, 403); // not the owner
const owner = (await call('signin', { body: { email: 'other@example.com', password: 'brandnewpass' } })).d.token; // COMP_EMAILS account
assert.equal((await call('me', { token: owner })).d.me.admin, true);
const got = (await call('suggestions', { token: owner })).d.suggestions;
assert.equal(got.length, 1); assert.equal(got[0].link, 'https://grandslam.example/rules'); assert.equal(got[0].email, 'coach@example.com');
env.ADMIN_EMAILS = 'boss@example.com';
assert.equal((await call('suggestions', { token: owner })).status, 403);
delete env.ADMIN_EMAILS;
assert.equal((await call('suggestions/' + got[0].id, { method: 'DELETE', token: again })).status, 403);
await call('suggestions/' + got[0].id, { method: 'DELETE', token: owner });
assert.equal((await call('suggestions', { token: owner })).d.suggestions.length, 0);
for (let i = 0; i < 5; i++) assert.equal((await sug({ name: 'T' + i + ' tournaments', link: 'a.example' }, again)).status, 200);
assert.equal((await sug({ name: 'One too many', link: 'a.example' }, again)).status, 429);

// ----- Suggestions / Need help -----
const hp = (b, t) => call('help', { body: b, token: t });
assert.equal((await hp({ kind: 'help', text: 'I cannot sign in on my phone' })).status, 401);
assert.equal((await hp({ kind: 'help', text: 'short' }, again)).status, 400);
assert.equal((await hp({ kind: 'help', text: 'I cannot find my saved rulings anywhere.' }, again)).status, 200);
assert.equal((await hp({ kind: 'weird', text: 'Please add football rules next season.' }, again)).status, 200);
const inbox = (await call('suggestions', { token: owner })).d.suggestions;
assert.deepEqual(inbox.filter((x) => x.kind).map((x) => x.kind).sort(), ['help', 'suggestion']);
assert.equal(inbox.find((x) => x.kind === 'help').notes, 'I cannot find my saved rulings anywhere.');
assert.equal(inbox.find((x) => x.kind === 'help').email, 'coach@example.com');
assert.equal(inbox.filter((x) => !x.kind).length, 5); // rule suggestions still listed, and counted on their own
for (let i = 0; i < 3; i++) assert.equal((await hp({ kind: 'suggestion', text: 'Another idea number ' + i + ' for you' }, again)).status, 200);
assert.equal((await hp({ kind: 'suggestion', text: 'One more than the daily limit' }, again)).status, 429);
// the owner is emailed when mail is set up
let helpMail = null;
globalThis.fetch = async (u, o) => { if (String(u).includes('resend')) { helpMail = JSON.parse(o.body); return new Response('{}'); } throw new Error('unexpected'); };
env.ADMIN_EMAILS = 'boss@example.com';
assert.equal((await hp({ kind: 'help', text: 'The app froze when I asked a question.' }, owner)).status, 200);
assert.deepEqual(helpMail.to, ['boss@example.com']); assert(helpMail.text.includes('\n\nThe app froze')); assert.equal(helpMail.reply_to, 'other@example.com');
delete env.ADMIN_EMAILS;
const mineId = (await call('suggestions', { token: owner })).d.suggestions.find((x) => x.email === 'other@example.com').id;
await call('suggestions/' + mineId, { method: 'DELETE', token: owner });
// a softball ruling is saved as softball with its tournament's name
sql.prepare("UPDATE users SET sub_status='active' WHERE email='other@example.com'").run();
globalThis.fetch = async (u, o) => { if (String(u).includes('anthropic')) { const b = JSON.parse(o.body); assert(b.messages[0].content.includes('This is SOFTBALL')); return new Response(JSON.stringify({ content: [{ type: 'text', text: '{"ruling":"No pitch, runner is out.","confidence":"high","umpireCall":"","explanation":"e","rules":[],"questions":[]}' }], stop_reason: 'end_turn' })); } throw new Error('unexpected fetch ' + u); };
const sbAsk = await call('ask', { body: { sport: 'softball', org: 'afinvite', age: '16U', q: 'Runner on first left before the pitcher released the ball.' }, token: owner });
assert.equal(sbAsk.status, 200); assert.equal(sbAsk.d.ruling.sport, 'softball'); assert.equal(sbAsk.d.ruling.division, '16U');
assert.equal((await call('rulings', { token: owner })).d.rulings[0].orgName, 'American Freedom Invite');

// ----- verified rule citations -----
{
  const cites = [];
  const p = ENGINES.basketball.buildPrompt(ENGINES.basketball.clean({ org: 'ghsa', age: 'High school' }), 'A play happened here.', '', cites);
  assert(cites.length > 10 && p.includes('[R1] ') && p.includes('[R' + cites.length + '] ') && p.includes('"ref"'));
  const ghsaLine = cites.findIndex((x) => /35-second shot clock/.test(x.text)) + 1;
  assert(ghsaLine > 0 && cites[ghsaLine - 1].links[0].url === 'https://www.ghsa.net/node/16467');
  const nfhsLine = cites.findIndex((x) => /two direct technicals/.test(x.text)) + 1;
  const out = verifyRules([
    { source: 'GHSA', text: 'Varsity uses a 35-second shot clock.', ref: 'R' + ghsaLine },
    { source: 'NFHS 10-5', text: 'Coach ejected.', ref: '[R' + nfhsLine + ']' },
    { source: 'NFHS 4-22-3', text: 'Something from memory.', ref: '' },
    { source: 'Made up', text: 'A fake tag.', ref: 'R9999' },
  ], cites, LIBS.basketball);
  assert.equal(out[0].verified, true); assert.equal(out[0].quote, cites[ghsaLine - 1].text); assert.equal(out[0].links[0].url, 'https://www.ghsa.net/node/16467');
  assert.equal(out[1].verified, true); assert.equal(out[1].links[0].url, LIBS.basketball.NFHS_LINK.url);
  assert.equal(out[2].verified, false); assert.equal(out[2].links[0].url, LIBS.basketball.NFHS_LINK.url); // pointed at the book, not verified
  assert.equal(out[3].verified, false); assert.deepEqual(out[3].links, []);
  assert(cites.every((x) => x.links.every((l) => /^https:\/\//.test(l.url))));
  // every sport's prompts tag their lines the same way
  for (const sp of ['baseball', 'softball']) { const cs = []; ENGINES[sp].buildPrompt(ENGINES[sp].clean({ org: 'nfhs' }), 'A play happened here.', '', cs); assert(cs.length && cs[0].links.length, sp); }
  assert.equal(repair('{"ruling":"x","rules":[{"source":"a","text":"b","ref":"R3","fromSummary":true}]}').rules[0].ref, 'R3');
  assert.equal(repair('{"ruling": "x", "rules": [{"source": "a", "text": "b", "ref": "R4", "fromSum').rules[0].ref, 'R4');
}

// ----- live updates of the whole app -----
{
  const { readdirSync, readFileSync, statSync } = await import('node:fs');
  const { APP_FILES, NOT_IN_APP, appVersion, sha256 } = await import('../src/app-files.js');
  const pub = new URL('../public/', import.meta.url).pathname;
  const walk = (d, pre = '') => readdirSync(d).flatMap((n) => statSync(d + n).isDirectory() ? walk(d + n + '/', pre + n + '/') : [pre + n]);
  for (const f of walk(pub)) assert(APP_FILES.includes(f) || NOT_IN_APP.includes(f), 'public/' + f + ' is missing from APP_FILES in src/app-files.js');
  for (const f of APP_FILES) assert(statSync(pub + f).isFile(), 'APP_FILES lists a missing file: ' + f);
  // a stand-in for Cloudflare's assets server, with its redirects for .html files
  const ASSETS = { fetch: async (req) => {
    const p = new URL(req.url).pathname;
    if (p.endsWith('.html')) return new Response(null, { status: 307, headers: { location: p === '/index.html' ? '/' : p.slice(0, -5) } });
    const file = p === '/' ? 'index.html' : APP_FILES.find((f) => '/' + f.replace(/\.html$/, '') === p);
    return file ? new Response(readFileSync(pub + file)) : new Response('nope', { status: 404 });
  } };
  const want = await appVersion(APP_FILES.map((name) => ({ name, data: new Uint8Array(readFileSync(pub + name)) })));
  const lr = await worker.fetch(new Request('https://x.test/api/app/latest.json'), { ASSETS });
  assert.equal(lr.status, 200);
  const latest = await lr.json();
  assert.equal(latest.version, want); // same version the app build records (scripts/build-www.mjs)
  assert.equal(latest.file, 'bundle-' + want + '.zip'); assert(/^\d+\.\d+\.\d+$/.test(latest.minNative));
  const zr = await worker.fetch(new Request('https://x.test/api/app/' + latest.file), { ASSETS });
  assert.equal(zr.status, 200);
  const z = new Uint8Array(await zr.arrayBuffer());
  assert.equal(z.length, latest.size); assert.equal(await sha256(z), latest.checksum);
  const text = new TextDecoder('latin1').decode(z);
  for (const f of ['index.html', 'rules/basketball.js', 'bundle.js', 'app-version.json']) assert(text.includes(f), 'zip is missing ' + f);
  assert(text.includes('"version":"' + want + '"') && text.includes('export const BUNDLE = {'));
  assert.equal((await worker.fetch(new Request('https://x.test/api/app/bundle-0000000000000000.zip'), { ASSETS })).status, 404);
  globalThis.__zip = z;
}

// ----- rule updates without a new app build -----
const catRes = await worker.fetch(new Request('https://x.test/api/catalog', { headers: { origin: 'capacitor://localhost' } }), {});
assert.equal(catRes.status, 200); assert.equal(catRes.headers.get('access-control-allow-origin'), 'capacitor://localhost');
const cat = await catRes.json();
assert(cat.v && cat.sports.find((x) => x.id === 'basketball').live && cat.ask.basketball && cat.states.length === 50);
assert.deepEqual(Object.keys(cat.rules).sort(), ['baseball', 'basketball', 'softball']);
for (const sp of Object.keys(cat.rules)) {
  const r = await call('rules/' + sp);
  assert.equal(r.status, 200); assert.equal(r.d.v, cat.rules[sp]); assert(r.d.lib.ORGS.length && r.d.lib.NFHS.length && r.d.lib.UPDATED);
}
assert.equal((await call('rules/basketball')).d.lib.ORGS.find((o) => o.id === 'ghsa').state, 'GA');
assert.equal((await call('rules/football')).status, 404);
assert.equal((await call('rules/constructor')).status, 404);
assert.equal((await call('catalog')).d.v, cat.v); // same rules, same version
assert.deepEqual((await call('version')).d, { v: cat.v }); // the tiny check the app makes when it opens
// a basketball ruling is saved as basketball
globalThis.fetch = async (u, o) => { if (String(u).includes('anthropic')) { assert(JSON.parse(o.body).messages[0].content.includes('This is BASKETBALL')); return new Response(JSON.stringify({ content: [{ type: 'text', text: '{"ruling":"Blocking foul.","confidence":"medium","umpireCall":"","explanation":"e","rules":[{"source":"NFHS","text":"Bonus is two shots on the fifth foul.","ref":"R1","fromSummary":true},{"source":"NFHS 4-23","text":"Guarding position.","ref":"","fromSummary":false}],"questions":[]}' }], stop_reason: 'end_turn' })); } throw new Error('unexpected fetch ' + u); };
const bkAsk = await call('ask', { body: { sport: 'basketball', org: 'ghsa', age: 'High school', q: 'Defender slid under the shooter after he left the floor.' }, token: owner });
assert.equal(bkAsk.status, 200); assert.equal(bkAsk.d.ruling.sport, 'basketball');
assert.equal(bkAsk.d.ruling.answer.rules[0].verified, true); assert(bkAsk.d.ruling.answer.rules[0].links[0].url.startsWith('https://www.ghsa.net')); assert.equal(bkAsk.d.ruling.answer.rules[1].verified, false); assert.equal((await call('rulings', { token: owner })).d.rulings[0].orgName, 'GHSA (Georgia high school)');

// ----- the iPhone app: cross-origin access and Apple purchases -----
const pre = await worker.fetch(new Request('https://x.test/api/ask', { method: 'OPTIONS', headers: { origin: 'capacitor://localhost' } }), env);
assert.equal(pre.status, 204); assert.equal(pre.headers.get('access-control-allow-origin'), 'capacitor://localhost');
assert.equal((await worker.fetch(new Request('https://x.test/api/ask', { method: 'OPTIONS', headers: { origin: 'https://evil.test' } }), env)).status, 403);
const viaApp = await worker.fetch(new Request('https://x.test/api/iap-info', { method: 'POST', headers: { origin: 'capacitor://localhost', authorization: 'Bearer ' + again, 'content-type': 'application/json' }, body: '{}' }), env);
assert.equal(viaApp.status, 200); assert.equal(viaApp.headers.get('access-control-allow-origin'), 'capacitor://localhost');
const { generateKeyPairSync } = await import('node:crypto');
Object.assign(env, { APPLE_BUNDLE_ID: 'com.test.rulebook', APPLE_ISSUER_ID: 'iss', APPLE_KEY_ID: 'kid', APPLE_PRIVATE_KEY: generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ type: 'pkcs8', format: 'pem' }) });
const info = (await call('iap-info', { body: {}, token: again })).d;
const myUid = sql.prepare("SELECT uid FROM users WHERE email='coach@example.com'").get().uid;
assert.equal(info.appAccountToken, myUid); assert.deepEqual(info.products, { month: 'com.test.rulebook.monthly', year: 'com.test.rulebook.yearly' });
const fakeJws = (o) => 'x.' + Buffer.from(JSON.stringify(o)).toString('base64url') + '.y';
let appleState = { status: 1, token: myUid, product: 'com.test.rulebook.monthly', bundle: 'com.test.rulebook' };
globalThis.fetch = async (u, o) => {
  if (!String(u).includes('storekit')) throw new Error('unexpected ' + u);
  assert(/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(o.headers.Authorization));
  if (String(u).includes('storekit.itunes')) return new Response('{}', { status: 404 }); // not in Production; it's a Sandbox purchase
  return new Response(JSON.stringify({ bundleId: appleState.bundle, environment: 'Sandbox', data: [{ lastTransactions: [{ status: appleState.status, originalTransactionId: 'otid1', signedTransactionInfo: fakeJws({ productId: appleState.product, appAccountToken: appleState.token, purchaseDate: 5, expiresDate: 9999999999999, originalTransactionId: 'otid1' }) }] }] }));
};
const txJws = fakeJws({ transactionId: 't1', originalTransactionId: 'otid1', bundleId: 'com.test.rulebook', environment: 'Sandbox' });
// someone else can't claim a purchase made for this account
const thief = await call('iap-link', { body: { transactions: [txJws] }, token: owner });
assert.equal(thief.d.active, false); assert.equal(thief.d.other, true);
// a transaction for a different app is ignored
assert.equal((await call('iap-link', { body: { transactions: [fakeJws({ transactionId: 't9', bundleId: 'com.other.app' })] }, token: again })).d.active, false);
const linked = await call('iap-link', { body: { transactions: [txJws] }, token: again });
assert.equal(linked.d.active, true); assert.equal(linked.d.me.plan, 'pro'); assert.equal(linked.d.me.store, 'apple');
globalThis.fetch = async (u, o) => { if (String(u).includes('anthropic')) return new Response(JSON.stringify({ content: [{ type: 'text', text: '{"ruling":"Safe."}' }] })); throw new Error('unexpected'); };
assert.equal((await call('ask', { body: play, token: again })).status, 200); // was out of free rulings; subscribed now
// Apple says it expired (notification) -> back to free
const appleFetch = (state) => async (u) => new Response(String(u).includes('storekit.itunes') ? '{}' : JSON.stringify({ bundleId: 'com.test.rulebook', data: [{ lastTransactions: [{ status: state, originalTransactionId: 'otid1', signedTransactionInfo: fakeJws({ productId: 'com.test.rulebook.monthly', appAccountToken: myUid, purchaseDate: 5, expiresDate: 5 }) }] }] }), { status: String(u).includes('storekit.itunes') ? 404 : 200 });
globalThis.fetch = appleFetch(2);
const note = await worker.fetch(new Request('https://x.test/api/apple-notifications', { method: 'POST', body: JSON.stringify({ signedPayload: fakeJws({ data: { bundleId: 'com.test.rulebook', environment: 'Sandbox', signedTransactionInfo: txJws } }) }) }), env);
assert.equal((await note.json()).msg, 'updated');
assert.equal((await call('me', { token: again })).d.me.plan, 'free');
// an expired Apple subscription doesn't switch off a web subscription
sql.prepare("UPDATE users SET sub_status='active', store='stripe' WHERE uid=?").run(myUid);
await worker.fetch(new Request('https://x.test/api/apple-notifications', { method: 'POST', body: JSON.stringify({ signedPayload: fakeJws({ data: { bundleId: 'com.test.rulebook', signedTransactionInfo: txJws } }) }) }), env);
assert.equal((await call('me', { token: again })).d.me.plan, 'pro');
// deleting a subscribed account works (App Store subscriptions are canceled by the person)
sql.prepare("UPDATE users SET store='apple' WHERE uid=?").run(myUid);
assert.equal((await call('delete-account', { body: {}, token: again })).status, 200);
assert.equal(sql.prepare('SELECT COUNT(*) n FROM suggestions WHERE email IS NOT NULL').get().n, 0);
globalThis.fetch = realFetch;
assert.equal((await worker.fetch(new Request('https://x.test/api/stripe-webhook', { method: 'POST', body: '{}' }), { ...env, STRIPE_WEBHOOK_SECRET: 's' })).status, 400);
assert(SPORTS.filter((s) => s.live).every((s) => ENGINES[s.id] && ASK[s.id]));
console.log('all tests passed');

// USA Softball is its own fallback book.
{
  const p = sb.buildPrompt(sb.clean({ org: 'usasb', age: '14U' }), 'A play happened here.', '');
  assert(p.includes('USA Softball rule book') && p.includes('for comparison only'));
  assert.deepEqual(inSt(sbLib, 'TN'), ['usssatn']);
}
