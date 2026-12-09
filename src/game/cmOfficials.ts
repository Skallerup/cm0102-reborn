// Originalens dommerpuljer (officials-manager, global [0xb74340]) – opbygningen ved spilstarten: konstruktøren 0x79b580 → 0x79bf60.
// Pseudokode og adresser: ~/cm0102-engine/notes/officials-79bf60.md. Del B (dagens tildeling 0x79c7b0, sæsonstartens 0x79cee0) bruger
// officialsForComp/officialsForNation herfra.
//
// 0x79bf60:
//  1. 0x79caa0 udfylder manglende felter pr. post i filens rækkefølge (RAND = 0x90cfc0): nation (navnenes +0x37 – world-filen –, ellers
//     rand(#lande)); +0x22 ∉ 1..200 → s8(rand(80) + lo8(nation+0x8e) + 1); +0x1e → s8(rand(80) + lo8(4·(+0x8e)) + 1); +0x20 → samme og
//     max(+0x20, +0x1e) (kun når +0x20 blev trukket); bytes +0x24..+0x2a ∉ 1..20 efter +0x1e (0x79cc03–0x79cd96); fødselsdatoen før 1/1-1910
//     (år u16) → år 1960 + rand(10), dag rand(300) + 1.
//  2. qsort 0x79d4e0: nation stigende, 100·(+0x28) + (+0x22) (16 bit) FALDENDE, id FALDENDE.
//  3. Filter pr. nationsgruppe: gruppens første post smides væk (0x79bffa nulstiller tælleren uden at sætte flaget – exe'ens fejl, porteret;
//     undtagen den allerførste post), derefter beholdes 6 (nation+0x11c = 0) eller 61 (valgt land).
//  4. Nationstabellen (0x102 bytes): turneringerne (comp-info ≠ null, 0x4b0700, ikke venskab 0x5c6710, comp+0x5d ≠ null) i id-orden →
//     range {compId, behov = info+0x3e/2 + 10}; behovet pr. land = max.
//  5. Pr. land i indeksrækkefølge: turneringer → behov ·= antal; behov > antal → 0x79c5c0(behov − antal), antal = behov. Ingen turneringer og
//     antal < 5 → (+0x8e = 0 → 1) n = min(+0x8e, 5) nye, antal = n.
//     0x79c5c0(n, land): land+0x71 = null → intet. Ellers n poster: navne 0x539b90/0x53a0e0 (CRT), +0x22 rand(80)+1, +0x1e/+0x20 rand(80)+40,
//     +0x24..+0x26 rand(10)+5, +0x27..+0x2a rand(10)+7, +0x1a = 0, år 1960+rand(10), dag rand(300)+1; derefter qsort af HELE tabellen
//     med 0x79d480 (nation, nøgle og id STIGENDE).
//  6. +0 = indeks; landets +8 = mindste indeks. Ranges qsort 0x79d410 (comp+0x69 stigende, så id) og deles ligeligt:
//     range i = {start: +8 + antal·i/n, antal: antal/n}.
//
// Tilfældige tal: originalens RAND (0x90cfc0) og CRT-navnene trækkes i originalens rækkefølge, men fra egne talrækker (cmRand/Crt frøet med
// spillets frø og 0x79bf60), som de øvrige spilstartsporte – spillets egen talrække flytter sig ikke. Genererede posters id (+0, realloc-
// hukommelse uden initialisering – værdien kendes ikke) er sat til 0; den bruges kun ved lige nøgle i 0x79d480. Sideeffekten nation+0x8e 0 → 1 (trin 5) sættes ikke.
// "French CFA"/"French Lower Division"/"Spanish Lower Division" (0x4b0700's faste id'er) findes ikke som turneringer her og indgår ikke.
import type { GameState } from './types';
import { cmRand } from './cmPlayerData';
import { Crt, type NameTab } from './cmNames';

/** én post: [fornavn, efternavn, nation, dag +0xc, år +0xe, +0x1e, +0x20, +0x22, +0x24, +0x25, +0x26, +0x27, +0x28, +0x29, +0x2a] */
export type OfficialRec = [string, string, number, number, number, number, number, number, number, number, number, number, number, number, number];
export const OF = { first: 0, last: 1, nation: 2, day: 3, year: 4, w1e: 5, w20: 6, w22: 7, b24: 8, b25: 9, b26: 10, b27: 11, b28: 12, b29: 13, b2a: 14 } as const;

export interface CmOfficials {
  /** officials-managerens poster ([0xae23e8]) – indekset er postens +0 */
  recs: OfficialRec[];
  /** pr. nationsindeks: [+4 antal, +8 første indeks, (compId, start, antal) pr. turnering i 0x79d410's orden] */
  nat: Record<number, number[]>;
}

const s8 = (x: number) => (x << 24) >> 24;
const s16 = (x: number) => (x << 16) >> 16;
const key = (r: OfficialRec) => s16(s8(r[OF.b28]) * 100 + r[OF.w22]);

interface Rec { id: number; r: OfficialRec }

export interface BuildOpts {
  /** cmRaw.names539 (first/second_names.dat) – uden: spillets egne navnepuljer (g.names) */
  names539?: { first: NameTab; second: NameTab };
}

/** turneringerne, der får en dommerrange (0x79bf60 0x79c18d): spillets ligaer med hold og land, efter originalens id (CM<id>) */
function compsForPools(g: GameState): { id: number; nation: number; teams: number }[] {
  const out: { id: number; nation: number; teams: number }[] = [];
  for (const c of Object.values(g.comps ?? {})) {
    const m = /^CM(\d+)$/.exec(c.id);
    if (!m || c.type !== 'league' || c.nation < 0 || !c.clubs?.length) continue;
    out.push({ id: Number(m[1]), nation: c.nation, teams: c.clubs.length });
  }
  return out.sort((a, b) => a.id - b.id);
}

/** 0x539b90 (k = 0, > 15 navne) / 0x53a0e0 (k = 1, > 10): 3 træk r(antal) i landets liste, størst +0x3b (start −1); ellers hele tabellen */
function officialName(crt: Crt, T: NameTab, nat: number, k: 0 | 1): string {
  const all = T[0] ? T[0].split('|') : [];
  const start = T[2][2 * nat] ?? 0, n = T[2][2 * nat + 1] ?? 0;
  if (n > (k ? 10 : 15)) {
    let best = -1, at = 0;
    for (let t = 0; t < 3; t++) { const i = start + crt.r(n); const c = s8(T[1][i] ?? 0); if (c > best) { best = c; at = i; } }
    return all[at] ?? '';
  }
  return all[crt.r(Math.min(all.length, 0x7fff))] ?? '';
}

/** 0x79bf60 (med 0x79caa0, 0x79c5c0): dommerpuljerne ved spilstarten. Kræver g.officials (databasens poster); null uden. */
export function buildCmOfficials(g: GameState, opts: BuildOpts = {}): CmOfficials | null {
  const rows = g.officials;
  if (!rows?.length) return null;
  const N = g.nations.length;
  const rand = cmRand(g.seed >>> 0, 0x79bf60);
  const crt = new Crt((cmRand(g.seed >>> 0, 0x539b90)(0x40000000) * 4 + 1) >>> 0);
  const rep8e = (n: number) => g.cmNationRep?.[n] ?? 0;
  const sel = new Set(g.activeNations ?? []);

  // 0x79caa0
  const recs: Rec[] = rows.map((o, id) => {
    const v = (i: number) => (o[i] as number | undefined) ?? 0;
    let nat = o[2] >= 0 && o[2] < N ? o[2] : -1;
    if (nat < 0) nat = rand(N);
    const n8e = rep8e(nat) & 0xff;
    let w22 = s16(v(10)), w1e = s16(v(8)), w20 = s16(v(9));
    if (w22 <= 0 || w22 > 200) w22 = s8(rand(80) + n8e + 1);
    if (w1e <= 0 || w1e > 200) w1e = s8(rand(80) + ((n8e << 2) & 0xff) + 1);
    if (w20 <= 0 || w20 > 200) { w20 = s8(rand(80) + ((n8e << 2) & 0xff) + 1); if (w20 < w1e) w20 = w1e; }
    const bad = (b: number) => b <= 0 || b > 20;
    let b24 = s8(v(11)), b25 = s8(v(3)), b26 = s8(v(12)), b27 = s8(v(4)), b28 = s8(v(13)), b29 = s8(v(14)), b2a = s8(v(15));
    if (bad(b24)) b24 = w1e > 100 ? rand(12) + 7 : rand(10) + 5;
    if (bad(b25)) b25 = w1e > 120 ? rand(14) + 7 : w1e > 80 ? rand(15) + 5 : rand(10) + 5;
    if (bad(b26)) b26 = w1e > 120 ? rand(11) + 10 : w1e > 80 ? rand(15) + 5 : rand(10) + 5;
    if (bad(b27)) b27 = w1e > 80 ? rand(15) + 6 : rand(20) + 1;
    if (bad(b28)) b28 = w1e > 120 ? rand(10) + 11 : w1e > 80 ? rand(15) + 5 : rand(10) + 7;
    if (bad(b29)) b29 = w1e > 120 ? rand(13) + 8 : w1e > 80 ? rand(14) + 7 : rand(15) + 6;
    if (bad(b2a)) b2a = rand(100) === 0 ? rand(10) + 5 : rand(10) + 11;
    let day = s16(v(6)), year = s16(v(7));
    const yu = year & 0xffff;
    if (yu < 1910 || (yu === 1910 && 1 > day)) { year = rand(10) + 1960; day = rand(300) + 1; }
    return { id, r: [o[0], o[1], nat, day, year, w1e, w20, w22, b24, b25, b26, b27, b28, b29, b2a] };
  });

  // qsort 0x79d4e0 / 0x79d480
  const byNat = (a: Rec, b: Rec) => a.r[OF.nation] - b.r[OF.nation];
  recs.sort((a, b) => byNat(a, b) || (key(b.r) - key(a.r)) || (b.id - a.id));

  // filter (0x79bfa2–0x79c010)
  let kept: Rec[] = [];
  { let prev = recs[0]?.r[OF.nation], cnt = 0;
    for (const x of recs) {
      const nat = x.r[OF.nation];
      if (nat !== prev) { cnt = 0; prev = nat; continue; }
      if ((sel.has(nat) ? 60 : 5) >= cnt) kept.push(x);
      cnt++;
    } }

  // nationstabellen
  const tab = Array.from({ length: N }, () => ({ cnt: 0, first: 1e6, need: 0, ranges: [] as { comp: number; need: number; start: number; n: number }[] }));
  for (const c of compsForPools(g)) {
    const t = tab[c.nation]; if (!t) continue;
    const need = Math.trunc(c.teams / 2) + 10;
    t.ranges.push({ comp: c.id, need, start: 1e6, n: 0 });
    if (need > t.need) t.need = need;
  }
  for (const x of kept) tab[x.r[OF.nation]].cnt++;

  // 0x79c5c0
  const names = opts.names539;
  const gen = (k: number, nat: number) => {
    const cont = g.cmNationCont?.[nat];
    if (cont !== undefined && cont < 0) return;
    for (let i = 0; i < k; i++) {
      let first = '', last = '';
      if (names) { first = officialName(crt, names.first, nat, 0); last = officialName(crt, names.second, nat, 1); }
      else { const p = g.names?.[nat]; if (p?.[0]?.length) first = p[0][crt.r(p[0].length)]; if (p?.[1]?.length) last = p[1][crt.r(p[1].length)]; }
      const w22 = s8(rand(80) + 1), w1e = s8(rand(80) + 40), w20 = s8(rand(80) + 40);
      const b = [rand(10) + 5, rand(10) + 5, rand(10) + 5, rand(10) + 7, rand(10) + 7, rand(10) + 7, rand(10) + 7];
      const year = rand(10) + 1960, day = rand(300) + 1;
      kept.push({ id: 0, r: [first, last, nat, day, year, w1e, w20, w22, b[0], b[1], b[2], b[3], b[4], b[5], b[6]] });
    }
    kept.sort((a, b) => byNat(a, b) || (key(a.r) - key(b.r)) || (a.id - b.id));
  };
  for (let n = 0; n < N; n++) {
    const t = tab[n];
    if (t.ranges.length) {
      t.need *= t.ranges.length;
      if (t.need > t.cnt) { gen(t.need - t.cnt, n); t.cnt = t.need; }
    } else if (t.cnt < 5) {
      const r = s16(rep8e(n)) || 1;
      const k = Math.min(r, 5);
      gen(k, n); t.cnt = k;
    }
  }
  kept = kept.slice();
  kept.forEach((x, i) => { x.id = i; const t = tab[x.r[OF.nation]]; if (i < t.first) t.first = i; });

  const compRep = (id: number) => s16(g.cmCompRep?.[id] ?? 0);
  const nat: Record<number, number[]> = {};
  tab.forEach((t, n) => {
    if (!t.cnt && !t.ranges.length && t.first === 1e6) return;
    const R = t.ranges.sort((a, b) => (compRep(a.comp) - compRep(b.comp)) || (a.comp - b.comp));
    const row = [t.cnt, t.first];
    R.forEach((r, i) => row.push(r.comp, t.first + Math.trunc((t.cnt * i) / R.length), Math.trunc(t.cnt / R.length)));
    nat[n] = row;
  });
  return { recs: kept.map((x) => x.r), nat };
}

/** landets dommere: {start, antal} (nationstabellens +8/+4) */
export function officialsForNation(g: GameState, nation: number): { start: number; count: number } | null {
  const row = g.cmRefs?.nat[nation];
  return row ? { start: row[1], count: row[0] } : null;
}

/** turneringens dommerudsnit (range med compId = comp, CM-id'et) – ellers landets (0x79c7b0's opslag); null uden puljer */
export function officialsForComp(g: GameState, compId: string | number, nation: number): { start: number; count: number } | null {
  const row = g.cmRefs?.nat[nation];
  if (!row) return null;
  const id = typeof compId === 'number' ? compId : Number(/^CM(\d+)$/.exec(compId)?.[1] ?? -1);
  for (let i = 2; i + 2 < row.length; i += 3) if (row[i] === id) return { start: row[i + 1], count: row[i + 2] };
  return { start: row[1], count: row[0] };
}

/** gemte spil fra før puljerne: byg dem ved indlæsningen (egne talrækker – spillets tal flytter sig ikke) */
export function ensureCmOfficials(g: GameState): void {
  if (g.cmRefs || !g.officials?.length) return;
  const r = buildCmOfficials(g);
  if (r) g.cmRefs = r;
}
