// Mapped Out live feed collector. Free sources only:
//   Forecast (all resorts): MET Norway Locationforecast 2.0 (CC BY 4.0, "Data from MET Norway").
//   Europe lifts, runs, base depth: LiftRadar (CC BY 4.0, "LiftRadar (liftradar.eu)"), which reads each resort's own site.
//   North America + Niseko lifts: the open-source Liftie parsers (BSD-3), which read each resort's own site.
//   Hakuba, Nozawa, Shiga Kogen, Rusutsu: forecast only for now.
// Output: live-feed.json and live-feed.js (window.LIVE_FEED = {...}) in the out folder.
// Run: node collect.mjs [outDir]   (Node 20+; `npm i liftie` for the Liftie part, optional)
// Works in a browser too for the MET Norway + LiftRadar parts: import { collect } and pass { noLiftie: true }.

const UA = 'MappedOut/1.0 (ski day planner; https://github.com/mapped-out-app)';
const MET = 'https://api.met.no/weatherapi/locationforecast/2.0/compact';
const LR = 'https://liftradar.eu/json/';
const isNode = typeof process !== 'undefined' && !!process.versions?.node;

async function getJSON(url) {
  const r = await fetch(url, isNode ? { headers: { 'User-Agent': UA, Accept: 'application/json' } } : {});
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return r.json();
}

// ---------- names ----------
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/ß/g, 'ss').replace(/[•·.,'’"()\-–—_/+&]/g, ' ')
  .replace(/\b(tph|tc|tcd|tsd|tsf|ts|tk|tkd|tm|tp|tpv|tapis)\d*\b/g, ' ')
  .replace(/\b(express|lift|chair|chairlift|gondola|gondel|gondelbahn|sesselbahn|sessellift|schlepplift|telesiege|telecabine|telepherique|teleski|seggiovia|cabinovia|funivia|skilift|quad|six|pack|de|des|du|la|le|les|d|l|del|della|di|piste|pista)\b/g, ' ')
  .replace(/\s+/g, ' ').trim();
const squash = s => norm(s).replace(/bahn\b/g, '').replace(/ /g, '');
// "51 • Weisse Perle" / "1 Rendl - Talabfahrt" -> ref "51" / "1"
const leadRef = s => { const m = String(s || '').match(/^\s*([0-9]{1,3}[a-z]?)\b(?:\s*[•·.\-:]\s*|\s+)/i); return m ? m[1] : null; };
const stripRef = s => String(s || '').replace(/^\s*[^•·\s]{1,4}\s*[•·]\s*/, '').replace(/^\s*[A-Z]?[0-9]{1,3}[a-z]?\s*[.\-:]?\s+/i, '');
// Every way a lift or run might be written: whole name, without its code, without or only its (brackets), the part after a colon.
const raw = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
function keysOf(name) {
  const n = stripRef(name), out = new Set([squash(name), squash(n), raw(name), raw(n)]);
  const par = n.match(/^(.*?)\s*\((.*)\)\s*$/); if (par) { out.add(squash(par[1])); out.add(squash(par[2])); }
  if (n.includes(':')) n.split(':').forEach(p => out.add(squash(p)));
  return [...out].filter(k => k.length > 3);
}

function matchNames(appNames, feed) {
  // feed: [{name, status}] -> Map appName -> 'open' | 'closed' | 'unknown', only where a name lines up.
  // If several feed items share a name, the app item counts as closed only when all of them are closed.
  const idx = new Map();
  for (const f of feed) for (const k of keysOf(f.name)) { if (!idx.has(k)) idx.set(k, []); idx.get(k).push(f); }
  const out = new Map();
  for (const a of appNames) {
    const ks = keysOf(a), hits = [...new Set(ks.flatMap(k => idx.get(k) || []))];
    if (hits.length) out.set(a, hits.every(f => f.status === 'closed') ? 'closed' : hits.some(f => f.status === 'open') ? 'open' : 'unknown');
  }
  return out;
}

// ---------- forecast ----------
const dayOf = (iso, tz) => new Date(iso).toLocaleDateString('en-CA', { timeZone: tz });
const hourOf = (iso, tz) => +new Date(iso).toLocaleString('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).slice(0, 2) % 24;
// MET symbol codes -> the app's icon keys; snow (cm) ~ precipitation (mm) when it is cold enough at that height.
const snowCm = (mm, t) => mm * (t <= 0.5 ? 1 : t <= 1.5 ? 0.6 : t <= 2.5 ? 0.2 : 0);
const hourSym = s => String(s || '').replace(/_(day|night|polartwilight)$/, '');

export async function forecast(r) {
  const j = await getJSON(`${MET}?lat=${r.lat.toFixed(4)}&lon=${r.lon.toFixed(4)}&altitude=${r.alt}`);
  const ts = j.properties.timeseries, tz = r.tz, days = {}, hours = {};
  ts.forEach((p, i) => {
    const t = p.data.instant.details.air_temperature, w = p.data.instant.details.wind_speed;
    const n1 = p.data.next_1_hours, n6 = p.data.next_6_hours, d = dayOf(p.time, tz), h = hourOf(p.time, tz);
    const D = days[d] || (days[d] = { hi: -99, lo: 99, wind: 0, snow: 0, syms: [] });
    D.hi = Math.max(D.hi, t); D.lo = Math.min(D.lo, t); D.wind = Math.max(D.wind, w);
    // Sum precipitation without double counting: hourly steps use next_1_hours, 6-hourly steps next_6_hours.
    const next = ts[i + 1], gap = next ? (new Date(next.time) - new Date(p.time)) / 36e5 : 6;
    const blk = gap <= 1 && n1 ? n1 : n6, mm = blk?.details?.precipitation_amount || 0;
    D.snow += snowCm(mm, t);
    const sym = hourSym((n1 || n6 || p.data.next_12_hours)?.summary?.symbol_code);
    if (h >= 8 && h <= 16) D.syms.push(sym);
    if (h >= 8 && h <= 17) (hours[d] || (hours[d] = [])).push([h, gap <= 1 ? 1 : 6, +t.toFixed(1), +w.toFixed(1), +snowCm(mm, t).toFixed(1), sym]);
  });
  const kind = D => D.snow >= 10 ? 'heavy' : D.snow >= 1 ? 'snow'
    : D.syms.filter(s => /clear/.test(s)).length > D.syms.length / 2 ? 'sun'
    : D.syms.some(s => /clear|fair|partly/.test(s)) ? 'part' : 'cloud';
  const out = Object.entries(days).filter(([, D]) => D.hi > -99).slice(0, 10)
    .map(([d, D]) => [d, Math.round(D.snow), Math.round(D.hi), Math.round(D.lo), Math.round(D.wind * 3.6), kind(D)]);
  const updated = j.properties.meta?.updated_at || new Date().toISOString();
  return { src: 'https://api.met.no/', srcName: 'MET Norway', hourSrc: 'https://api.met.no/', issued: updated, elev: r.alt, days: out, hours };
}

// ---------- LiftRadar (Europe) ----------
export async function liftradar(r) {
  const reps = [], lifts = [], slopes = [];
  for (const id of r.liftradar) {
    try {
      const rep = await getJSON(LR + id + '.json'); reps.push(rep);
      if (rep.details) {
        const d = await getJSON('https://liftradar.eu/' + rep.details).catch(() => null);
        if (d) { (d.lifts || []).forEach(l => lifts.push(l)); (d.slopes || []).forEach(s => slopes.push(s)); }
      }
    } catch (e) { console.warn('liftradar', id, e.message); }
  }
  if (!reps.length) return null;
  const sum = (f) => reps.reduce((a, x) => a + (f(x) || 0), 0);
  // A resort reporting 0 up top has no report; leave it out of both depths.
  const rep = reps.filter(x => x.snow?.mountain_cm > 0), mtn = rep.map(x => x.snow.mountain_cm), val = rep.map(x => x.snow.valley_cm).filter(v => v != null && v >= 0);
  const last = reps.map(x => x.snow?.last_snowfall).filter(Boolean).sort().pop() || null;
  const fresh = Math.max(0, ...reps.map(x => x.snow?.fresh_cm || 0));
  const fetched = reps.map(x => x.fetched_at || x.checked_at).filter(Boolean).sort()[0];
  // Lifts: closed ones by the app's own names.
  const liftMap = matchNames(r.lifts, lifts.map(l => ({ name: l.name, status: l.status })));
  const closedLifts = [...liftMap].filter(([, s]) => s === 'closed').map(([n]) => n);
  // Runs: by number where the app has numbers, else by name.
  const refStatus = new Map();
  for (const s of slopes) { const ref = s.ref || leadRef(s.name); if (!ref) continue; const k = String(ref).toUpperCase();
    refStatus.set(k, [...(refStatus.get(k) || []), s.status]); }
  // The app's own spelling of each run number ("6bis"), looked up case-blind.
  const appRefs = new Map();
  for (const x of r.runs) if (x[1]) for (const p of String(x[1]).split(/[,/]/).map(s => s.trim()).filter(Boolean)) {
    const k = p.toUpperCase(); if (!appRefs.has(k)) appRefs.set(k, new Set()); appRefs.get(k).add(p); }
  const closedRefs = [...refStatus].filter(([k, v]) => appRefs.has(k) && v.every(s => s === 'closed')).flatMap(([k]) => [...appRefs.get(k)]);
  const noRef = r.runs.filter(x => !x[1]).map(x => x[0]);
  const runMap = matchNames(noRef, slopes.map(s => ({ name: s.name, status: s.status })));
  const closedRuns = [...runMap].filter(([, s]) => s === 'closed').map(([n]) => n);
  const anyStatus = reps.some(x => x.status === 'open' || x.status === 'closed');
  return {
    snow: { top: mtn.length ? Math.max(...mtn) : null, bottom: val.length ? Math.min(...val) : null, lastSnow: last, fresh },
    live: anyStatus ? {
      date: fetched ? dayOf(fetched, r.tz) : null, asOf: fetched, tz: r.tz,
      src: 'https://liftradar.eu/', srcName: 'LiftRadar (liftradar.eu), from the resort',
      closed: closedRefs, closedRuns, closedLifts,
      open: sum(x => x.slopes?.open), runsTotal: sum(x => x.slopes?.total),
      liftsOpen: sum(x => x.lifts?.open), liftsTotal: sum(x => x.lifts?.total),
      seasonClosed: reps.every(x => x.status === 'closed'),
      match: { lifts: liftMap.size, of: r.lifts.length, runsByRef: [...refStatus.keys()].filter(k => appRefs.has(k)).length, runsByName: runMap.size }
    } : null
  };
}

// ---------- Liftie (North America, Niseko) ----------
async function liftie(r) {
  const base = new URL('./node_modules/liftie/lib/', import.meta.url);
  const { default: fetchLifts } = await import(new URL('lifts/index.js', base));
  const { readFileSync } = await import('node:fs');
  const desc = JSON.parse(readFileSync(new URL(`resorts/${r.liftie}/resort.json`, base), 'utf8'));
  const resort = { id: r.liftie, ...desc };
  const res = await new Promise(ok => { const t = setTimeout(() => ok(null), 45000); fetchLifts(resort, (_e, d) => { clearTimeout(t); ok(d); }); });
  const status = res?.status || {};
  const names = Object.keys(status); if (!names.length) return null;
  const map = matchNames(r.lifts, names.map(n => ({ name: n, status: status[n] === 'closed' ? 'closed' : status[n] === 'open' ? 'open' : 'other' })));
  const now = new Date().toISOString();
  // Before opening time lifts read 'scheduled'; count every lift that isn't closed for the day.
  const open = names.filter(n => status[n] !== 'closed').length;
  return { live: {
    date: dayOf(now, r.tz), asOf: now, tz: r.tz, src: desc.url ? desc.url.host + (desc.url.pathname || '') : 'https://liftie.info/',
    srcName: 'the resort (via Liftie)', closed: [], closedRuns: [],
    closedLifts: [...map].filter(([, s]) => s === 'closed').map(([n]) => n),
    open: null, liftsOpen: open, liftsTotal: names.length, match: { lifts: map.size, of: r.lifts.length }
  } };
}

// ---------- main ----------
export async function collect(resorts, { noLiftie = !isNode, log = console.log } = {}) {
  const feed = { generated: new Date().toISOString(), credits: 'Weather: Data from MET Norway (CC BY 4.0). Lifts, runs and snow depth in Europe: LiftRadar (liftradar.eu, CC BY 4.0) from each resort. North America and Niseko lifts: each resort’s site, read with Liftie (BSD).', wx: {}, live: {} };
  for (const r of resorts) {
    const line = [r.id];
    try { feed.wx[r.id] = await forecast(r); line.push('wx ' + feed.wx[r.id].days.length + 'd'); } catch (e) { line.push('wx FAIL ' + e.message); }
    if (r.liftradar.length) {
      try { const x = await liftradar(r);
        if (x) { if (feed.wx[r.id]) Object.assign(feed.wx[r.id], { depth: { top: x.snow.top, bottom: x.snow.bottom }, lastSnow: x.snow.lastSnow });
          if (x.live) { feed.live[r.id] = x.live; line.push(`live L${x.live.liftsOpen}/${x.live.liftsTotal} runs ${x.live.open}/${x.live.runsTotal} matched lifts ${x.live.match.lifts}/${x.live.match.of} refs ${x.live.match.runsByRef} names ${x.live.match.runsByName}`); } }
      } catch (e) { line.push('lr FAIL ' + e.message); }
    }
    if (r.liftie && !noLiftie) {
      try { const x = await liftie(r); if (x) { feed.live[r.id] = x.live; line.push(`liftie L${x.live.liftsOpen}/${x.live.liftsTotal} matched ${x.live.match.lifts}/${x.live.match.of}`); } else line.push('liftie empty'); }
      catch (e) { line.push('liftie FAIL ' + e.message); }
    }
    log(line.join(' | '));
  }
  return feed;
}

if (isNode && import.meta.url === `file://${process.argv[1]}`) {
  const { readFileSync, writeFileSync, mkdirSync } = await import('node:fs');
  const out = process.argv[2] || 'out';
  const resorts = JSON.parse(readFileSync(new URL('./resorts.json', import.meta.url), 'utf8'));
  const feed = await collect(resorts);
  mkdirSync(out, { recursive: true });
  const json = JSON.stringify(feed);
  writeFileSync(`${out}/live-feed.json`, json);
  writeFileSync(`${out}/live-feed.js`, `window.LIVE_FEED = ${json};\n`);
  console.log('wrote', out, json.length, 'bytes');
}
