// K7: holdstatistik pr. kamp (skud, frispark begået, offside, gule, tacklinger, hovedstød, afleveringer, skadet ud) for engelske ligakampe
// (7–10) og CL/UEFA (326/328) i spillet mod oraklet (daysnap s1-3.9.60-e1, frø 1). Oraklet: match_stats_matches.tmp (holdsektion H, se
// original-stats.ts: +0x0b skud, +0x0c på mål, +0x0d hjørner, +0x0e frispark, +0x10 frispark begået, +0x11 offside, +0x12 gule, +0x13 røde,
// +0x14 afleveringer, +0x18 tacklinger, +0x1a vundet, +0x1c hovedstød; spillerblok +0x1d = 0xFE skadet ud). Vores: motorens holdstats.
//   WORLD=<world-dbs2.json> node scripts/measure.mjs -- npx tsx scripts/k7-matchstats.ts [slutdato = 2001-10-31] [frø = 1]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_DAYSNAP } from './oracle-days';

const until = process.argv[2] ?? '2001-10-31', SEED = Number(process.argv[3] ?? 1);
const GRP = (c: number) => (c >= 7 && c <= 10 ? 'liga' : c === 326 || c === 328 ? 'euro' : '');
const K = ['shots', 'on', 'corners', 'fk', 'fouls', 'off', 'yel', 'red', 'pass', 'tck', 'tckW', 'hea', 'inj', 'cond', 'nfull', 'injm'] as const;
type S = Record<(typeof K)[number], number>;
interface M { g: string; q: number; s: S }
const iso = (y: number, d: number) => new Date(Date.UTC(y, 0, 1) + d * 864e5).toISOString().slice(0, 10);

function oracleSide(): M[] {
  const files = join(DEFAULT_DAYSNAP, 'files');
  const fx = new Map<string, string>();
  for (const f of readdirSync(files).filter((x) => /^fixtures_\d{4}\.tmp$/.test(x))) {
    const b = readFileSync(join(files, f)), v = new DataView(b.buffer, b.byteOffset, b.byteLength), n = v.getInt32(0, true);
    for (let k = 0; k < n && 4 + (k + 1) * 79 <= b.byteLength; k++) {
      const o = 4 + k * 79, g = GRP(v.getInt32(o, true)); if (!g) continue;
      const d = iso(v.getUint16(o + 40, true), v.getUint16(o + 42, true)); if (d < '2001-07-14' || d >= until) continue;
      fx.set(`${v.getUint16(o + 40, true)}|${v.getUint16(o + 42, true)}|${v.getInt32(o + 12, true)}|${v.getInt32(o + 16, true)}`, g);
    }
  }
  const out: M[] = [];
  const b = readFileSync(join(files, 'match_stats_matches.tmp'));
  for (let o = 0; o + 3450 <= b.byteLength; o += 3450) {
    const y = b.readUInt16LE(o + 10); if (!y) continue;
    const g = fx.get(`${y}|${b.readUInt16LE(o + 8)}|${b.readInt32LE(o)}|${b.readInt32LE(o + 4)}`); if (!g) continue;
    const s = Object.fromEntries(K.map((k) => [k, 0])) as S;
    for (let t = 0; t < 2; t++) {
      const H = o + 0x11c + t * 1573;
      s.shots += b[H + 0x0b]; s.on += b[H + 0x0c]; s.corners += b[H + 0x0d]; s.fk += b[H + 0x0e]; s.fouls += b[H + 0x10]; s.off += b[H + 0x11];
      s.yel += b[H + 0x12]; s.red += b[H + 0x13]; s.pass += b.readUInt16LE(H + 0x14); s.tck += b.readUInt16LE(H + 0x18); s.tckW += b.readUInt16LE(H + 0x1a);
      s.hea += t ? 0 : b.readUInt16LE(H + 0x1c);
      for (let k = 0; k < 20; k++) {
        const P = H + 0x74 + k * 73; if (b[P + 0x1d] === 0xfe) s.inj++; if (b[P + 0x33] !== 0xff && b[P + 0x1d] !== 0xff) s.injm++;
        // fulde starters: +0x1d = startpladsen 0..10 (0xfb tom blok, 0xfc skiftet ud, 0xfd/0xfe udvist/skadet, 0xff ikke brugt), ingen skift; +0x20 = trunc(kondition/100)
        if (b.readInt32LE(P) !== -1 && b[P + 0x1d] <= 0x0a && b[P + 0x30] === 0xff && b[P + 0x32] === 0xff) { s.cond += b[P + 0x20]; s.nfull++; }
      }
    }
    out.push({ g, q: -1, s });
  }
  return out;
}

async function ourSide(): Promise<M[]> {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { getGridFactory, setGridFactory } = await import('../src/game/engine/liveSim');
  type LS = ReturnType<NonNullable<ReturnType<typeof getGridFactory>>>;
  const live = new Map<number, LS>();
  let wrapped = false, cur = -1;
  const quick = new Set<number>();
  (globalThis as { cmQuickTap?: unknown }).cmQuickTap = () => { quick.add(cur); if (!curQuick && inWin()) { KN.full.n--; KN.quick.n++; } curQuick = true; };
  const wrap = () => {
    const f0 = getGridFactory(); if (!f0 || wrapped) return; wrapped = true;
    setGridFactory((h, a, o, r) => { const x = f0(h, a, o, r); cur = o.fixtureId ?? -1; curQuick = false; if (inWin()) KN.full.n++; if (o.fixtureId !== undefined) live.set(o.fixtureId, x); return x; });
  };
  // KNOCKS (0x62be00 = oraklets fk-linjer i fit1.txt, tildelt pr. spiller i scripts/k7-knocks-oracle.ts – IKKE "fk → næste fm", for oraklet
  // skriver hele dagens knocks før dagens fm-linjer; det gav de forkerte 5,61/0,49): tælles pr. KAMPTYPE (fuld/hurtig) og kun 1/8–31/10 (oraklets dag 213–303), nævner = kampe af samme type
  // (K7i: de gamle tal 9,0 mod 7,1 delte ALLE knocks – også hurtigkampenes – med antallet af fulde kampe)
  const KN = { full: { n: 0, k: 0 }, quick: { n: 0, k: 0 } };
  let curQuick = false;
  const inWin = () => gs().date >= '2001-08-01' && gs().date < '2001-11-01';
  const prevHook = (globalThis as { cmKnockHook?: (q: unknown, kind: number, sev: number) => void }).cmKnockHook;
  (globalThis as { cmKnockHook?: (q: unknown, kind: number, sev: number) => void }).cmKnockHook = (q, kind, sev) => { prevHook?.(q, kind, sev); if (inWin()) KN[curQuick ? 'quick' : 'full'].k++; };
  const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  const user = w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: SEED, mode: 'authentic' });
  const g = gs();
  const out: M[] = [], seen = new Set<number>();
  let guard = 0;
  while (g.date < until && guard++ < 100000) {
    wrap();
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
    for (const f of Object.values(g.fixtures)) {
      if (!f.result || seen.has(f.id)) continue;
      const c = f.comp === 'CL' ? 326 : f.comp === 'UEFA' ? 328 : Number(/^CM(\d+)$/.exec(f.comp)?.[1]);
      const grp = GRP(c); if (!grp) continue;
      seen.add(f.id);
      const lv = live.get(f.id); if (!lv) continue;
      const s = Object.fromEntries(K.map((k) => [k, 0])) as S;
      for (const t of lv.teams) {
        const x = t.stats;
        s.shots += x.shots; s.on += x.onTarget ?? 0; s.corners += x.corners; s.fouls += x.fouls; s.off += x.offsides; s.yel += x.yellows; s.red += x.reds;
        s.pass += x.passes ?? 0; s.tck += x.tackles ?? 0; s.tckW += x.tacklesWon ?? 0;
      }
      s.hea += lv.teams[0].stats.headers ?? 0;
      for (const t of lv.teams as unknown as { all: { line: { injured: boolean; sub: boolean; minutes: number; cond: number; red: boolean } }[] }[])
        for (const x of t.all) { if (x.line.injured) { s.inj++; s.injm++; } if (!x.line.sub && !x.line.injured && !x.line.red && x.line.minutes >= 90) { s.cond += x.line.cond; s.nfull++; } }
      out.push({ g: grp, q: quick.has(f.id) ? 1 : 0, s });
    }
    live.clear();
  }
  console.log(`KNOCKS 1/8–31/10 (oraklet dag 213–303 pr. spiller, scripts/k7-knocks-oracle.ts: fuld 7608/1054 = 7,22 [6,48 uden tvetydige], hurtig 317/4107 = 0,08 [0,27 med]): fuld ${KN.full.k}/${KN.full.n} = ${(KN.full.k / Math.max(1, KN.full.n)).toFixed(2)}, hurtig ${KN.quick.k}/${KN.quick.n} = ${(KN.quick.k / Math.max(1, KN.quick.n)).toFixed(2)}`);
  return out;
}

function table(label: string, ms: M[]) {
  console.log(`\n## ${label}`);
  for (const grp of ['liga', 'euro']) for (const q of [-1, 0, 1]) {
    const xs = ms.filter((m) => m.g === grp && m.q === q); if (!xs.length) continue;
    const avg = (k: (typeof K)[number]) => (xs.reduce((s, m) => s + m.s[k], 0) / xs.length).toFixed(2);
    const cnd = (xs.reduce((s, m) => s + m.s.cond, 0) / Math.max(1, xs.reduce((s, m) => s + m.s.nfull, 0))).toFixed(2);
    console.log(`${grp} q${q} n ${xs.length}  ` + K.filter((k) => k !== 'cond').map((k) => `${k} ${avg(k)}`).join('  ') + `  slutkond ${cnd}`);
  }
}

const O = oracleSide();
table(`oraklet til ${until}`, O);
const U = process.env.ONLY_ORACLE ? [] : await ourSide();
if (U.length) table(`spillet frø ${SEED} til ${until}`, U);
if (process.env.JSON) writeFileSync(process.env.JSON, JSON.stringify({ oracle: O, ours: U }));
