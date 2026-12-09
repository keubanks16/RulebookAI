// Rule citations. Every reference rule line in a prompt gets a tag like [R12], and the AI puts
// the tag of the line it relied on in "ref". The Worker then checks each tag against the lines it
// actually sent: a real tag makes the citation "verified" and carries the rules-library line and
// its official source links; anything else is shown as the AI's own reading, not verified.

const https = (links) => (links || []).filter((l) => l && typeof l.url === 'string' && /^https:\/\//.test(l.url)).map((l) => ({ t: String(l.t || 'Official source'), url: l.url }));

// Returns fmt(sections, links): the sections as text with [R#] tags, recorded in `out`.
export function citer(out) {
  const list = out || [];
  return (secs, links) => (secs || []).map((x) => '## ' + x.h + '\n' + x.rules.map((r) => {
    list.push({ text: r, h: x.h, links: https(links) });
    return '- [R' + list.length + '] ' + r;
  }).join('\n')).join('\n');
}

export const CITE_HOW = '- Each reference rule line starts with a tag like [R12]. For each rule you list that one of those lines says, put that tag in "ref" (just "R12") and set "fromSummary": true. For a rule from your own knowledge of the books, set "ref" to "" and "fromSummary": false. Never tag a rule the tagged line does not say.';

// The official book a rule from the AI's own knowledge most likely comes from (not verified).
function bookFor(source, lib) {
  const s = String(source || '');
  if (/\bNFHS\b|high school/i.test(s) && lib.NFHS_LINK) return lib.NFHS_LINK;
  if (/\bOBR\b|\bMLB\b|Official Baseball Rules/i.test(s) && lib.OBR_LINK) return lib.OBR_LINK;
  const low = s.toLowerCase();
  const o = (lib.ORGS || []).find((x) => [x.short, x.name].some((n) => n && n.length >= 3 && low.includes(n.toLowerCase())));
  return o && o.src && o.src[0] ? o.src[0] : null;
}

// Checks the AI's citations against the lines it was sent.
export function verifyRules(rules, cites, lib) {
  return (rules || []).map((r) => {
    const m = /^\[?R(\d{1,4})\]?$/i.exec(String(r.ref || '').trim());
    const hit = m ? cites[parseInt(m[1], 10) - 1] : null;
    if (hit) return { source: r.source, text: r.text, verified: true, fromSummary: true, quote: hit.text, section: hit.h, links: hit.links.slice(0, 2) };
    const book = lib ? bookFor(r.source, lib) : null;
    return { source: r.source, text: r.text, verified: false, fromSummary: false, links: https(book ? [book] : []) };
  });
}
