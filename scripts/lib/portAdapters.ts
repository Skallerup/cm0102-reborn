// Spillets håndporte som udskiftning for den oversatte funktion i exact-contract (--port): hver adresse i kontraktfasens lukning, der har
// en håndport, får en tynd adapter (ecx, stakkens argumenter) → portens parametre. Kilder: (1) impls.ts' IMPL-registreringer (de har
// allerede originalens kaldkonvention), (2) eksporterede funktioner med adressen i navnet (navn_ADR) i spillets cm*-moduler: første
// parameter c (CmCtx) eller m (CmMem), derefter ecx (thiscall) og stakkens argumenter i rækkefølge. Porte, der tager/returnerer Dt-objekter
// eller andet end tal, markeres "ikke testbar" med grunden.
import { G, type CmCtx } from '../../src/game/cmMem';
import { implGet, unregisterImpl } from '../../src/game/cmGen/x86';
import { GEN } from '../../src/game/cmGen';
import { ensureImpls } from '../../src/game/cmGen/impls';
import { xferAdapters, XFER_NAMES } from './xferAdapters';
import { fitAdapters } from './fitAdapters';
import { statsAdapters, ckAdapters, injAdapters } from './statsAdapters';
import { refAdapters } from './refAdapters';
import { finAdapters } from './finAdapters';
import { blockAdapters, type BlockPort } from './blockAdapters';
import { moraleAdapters } from './moraleAdapters';
import { weatherAdapters } from './weatherAdapters';
import { retireAdapters } from './retireAdapters';
import { tvAdapters } from './tvAdapters';
import { pickAdapters } from './pickAdapters';
import { ntSquadAdapters } from './ntSquadAdapters';
import { assignAdapters } from './assignAdapters';
import { discAdapters } from './discAdapters';
import { rsvNewsAdapters } from './rsvNewsAdapter';
import { lateAdapters } from './lateAdapters';

/** pure: ingen sideeffekter – exact-phase --shadow sammenligner da altid også svar for svar (en udskiftning ses ellers kun, hvis svaret bruges) */
/** skip0: krogen springer kald af adr over, der i originalen svarer 0 uden sideeffekter – oraklets tilsvarende E/C-linjer (svar 0) springes da over */
export type PortAd = { skip0?: boolean; adr: number; name: string; f?: (c: CmCtx, ecx: number, ar: number[]) => number | undefined; why?: string; pure?: boolean;
  /** blokport (blockAdapters.ts): adr = blokkens pc i en oversat funktion uden egen indgang */ blk?: BlockPort };
/** porte, hvis parametre ikke er stakkens dwords én til én: (ecx, stakargumenter) → portens argumenter efter c/m */
const f64 = (lo: number, hi: number) => { const dv = new DataView(new ArrayBuffer(8)); dv.setUint32(0, lo >>> 0, true); dv.setUint32(4, hi >>> 0, true); return dv.getFloat64(0, true); };
const ARGMAP: Record<string, (e: number, ar: number[], m: CmCtx['m']) => number[]> = {
  // 0x5fd210(staff): spillets port tager også antallet af staff (G.STAFF_COUNT – spillets kalder cmWageGame.ts giver det)
  'cmHoliday.onHoliday_5fd210': (_e, ar, m) => [ar[0] >>> 0, m.s32(G.STAFF_COUNT)],
  // Date (8 bytes) overført som værdi: [esp+4] = dag (16 bit) | år << 16 – porten tager dag og år hver for sig
  'cmContractWant.dateAfter_456740': (e, ar) => [e >>> 0, ar[0] & 0xffff, ar[0] >>> 16],
  'cmContractWant.dateEq_4a7f20': (e, ar) => [e >>> 0, ar[0] & 0xffff, ar[0] >>> 16],
  // faktoren er en double (to dwords på stakken: lav, høj) – uden denne fik porten faktor = lav dword og måde = høj dword (0x3ff00000)
  // mediets historiekald (exact-5ce2d0): this = mediet (ecx) først; 0x72c1f0's 4./5. argument er altid 0 hos spillets kaldere
  'cmMediaGame.storyCall_72c1f0': (e, ar) => [e >>> 0, ar[0] >>> 0, ar[1] >>> 0, ar[2] | 0],
  'cmMediaGame.storyCall_741020': (e, ar) => [e >>> 0, ar[0] >>> 0, ar[1] >>> 0, ar[2] | 0, ar[3] | 0],
  'cmMediaGame.storyCall_744240': (e, ar) => [e >>> 0, ar[0] >>> 0, ar[1] >>> 0, ar[2] | 0, ar[3] | 0],
  'cmContract.offerContract_4cda70': (e, ar) => [e >>> 0, ar[0] | 0, ar[1] | 0, ar[2] | 0, ar[3] | 0, f64(ar[4], ar[5]), ar[6] | 0],
};

const MODS = ['cmWageGame', 'cmMem', 'cmClubLinks', 'cmWage', 'cmContractWant', 'cmValue', 'cmSlEval', 'cmContract', 'cmMaxWage', 'cmShortlistGame', 'cmHoliday', 'cmMediaGame', 'cmStoriesGame', 'cmPlayerData', 'cmNewsScope'];
/** funktioner med adressen i navnet, der ikke er porte af den, men omslag med en anden signatur (de kalder selv adressen) */
const WRAPPERS: Record<string, string> = {
  'cmMem.parentClub_540a50': 'omslag (klub) → moderklubben, kun når 0x540a50 svarer med ud = 0 – kalder selv 0x540a50, ikke en port af den',
};

const ORIG_OPT = /^\s*(ignoreHoliday)\s*=/;
/** parametrenes navne og antal (inkl. dem med standardværdi) af funktionens kildetekst */
function params(fn: (...a: never[]) => unknown): string[] {
  const s = fn.toString(), i = s.indexOf('('), j = s.indexOf(')');
  // parametre med standardværdi (fx 0x4d0c60's `judged = false`) er spillets egne tilvalg, ikke originalens argumenter – de udelades
  // – undtagen originalens valgfrie argumenter (0x600a50's andet argument a: ferietjekket; spillets kaldere sender det, 0x83f3a0 kalder (klub, 0, 1))
  return s.slice(i + 1, j).split(',').filter((x) => !x.includes('=') || ORIG_OPT.test(x)).map((x) => x.trim().split(/[\s=:]/)[0]).filter(Boolean);
}

export async function portAdapters(closure: Set<number>, isThis: (a: number) => boolean): Promise<Map<number, PortAd[]>> {
  const out = new Map<number, PortAd[]>();
  const put = (p: PortAd) => { const l = out.get(p.adr) ?? []; l.push(p); out.set(p.adr, l); };
  // (1) impls.ts: GEN tømmes, mens ensureImpls kører (den registrerer ellers hele GEN oven på håndportene), registreringerne hentes og fjernes
  const saved = { ...GEN }; for (const k of Object.keys(GEN)) delete (GEN as Record<string, unknown>)[k];
  try { ensureImpls(); } finally { Object.assign(GEN, saved); }
  for (const a of closure) {
    const f = implGet(a);
    if (f) { put({ adr: a, name: `impls.ts 0x${a.toString(16)}`, f: (c, e, ar) => f(c, e, ar) }); unregisterImpl(a); }
  }
  for (const a of [0x53b900, 0x547790, 0x944c94, 0x54a110, 0x4cf5a0]) if (implGet(a)) unregisterImpl(a);
  // (2) navn_ADR-funktionerne
  for (const mod of MODS) {
    const M = (await import(`../../src/game/${mod}.ts`)) as Record<string, unknown>;
    for (const [name, v] of Object.entries(M)) {
      const mm = /_([0-9a-f]{6})$/.exec(name);
      if (!mm || typeof v !== 'function') continue;
      const a = parseInt(mm[1], 16);
      if (!closure.has(a)) continue;
      const fn = v as (...x: unknown[]) => unknown, ps = params(fn as never);
      const first = ps[0];
      if (XFER_NAMES.has(`${mod}.${name}`)) continue;   // adapter i xferAdapters.ts
      const wrap = WRAPPERS[`${mod}.${name}`]; if (wrap) { put({ adr: a, name: `${mod}.${name}`, why: wrap }); continue; }
      if (first !== 'c' && first !== 'm') { put({ adr: a, name: `${mod}.${name}`, why: `første parameter ${first} (ikke c/m)` }); continue; }
      if (ps.some((p) => /^(o|t|dt|date)$/.test(p) && name.startsWith('daysSince'))) { put({ adr: a, name: `${mod}.${name}`, why: 'tager et Dt-objekt' }); continue; }
      if (/^(addDays|subDays)/.test(name)) { put({ adr: a, name: `${mod}.${name}`, why: 'returnerer et Dt-objekt (impls.ts-adapteren skriver det)' }); continue; }
      // this (ecx) med, når porten tager den som 2. parameter (self/fin/L/k/src …); ellers ignorerer porten den (fx 0x4cf5f0's CONTRACT_MANAGER)
      const n = ps.length - 1, th = isThis(a) && /^(self|fin|L|list|k|src|a|thisPtr)$/.test(ps[1] ?? '');
      // 0x54cdb0 Date::days_since(Date) – den anden dato kommer pakket i ét dword (dag | år << 16), porten tager (dag, år)
      if (a === 0x54cdb0 && ps[2] === 'oDay') { put({ adr: a, name: `${mod}.${name}`, f: (c, e, ar) => (fn as (m: unknown, s: number, d: number, y: number) => number)(c.m, e >>> 0, (ar[0] << 16) >> 16, ar[0] >>> 16) }); continue; }
      put({
        adr: a, name: `${mod}.${name}`,
        f: (c, e, ar) => {
          // heltal med fortegn som spillets kaldere (offerIdx -1, ikke 0xffffffff); null = porten beder om de oversatte instruktioner
          const am = ARGMAP[`${mod}.${name}`], args = am ? am(e, ar, c.m) : (th ? [e >>> 0, ...ar.map((x) => x | 0)] : ar.map((x) => x | 0)).slice(0, n);
          const v2 = fn(first === 'c' ? c : c.m, ...args);
          // storyCall_*: { ret } = kæden løb til ende; { stop } = første kald uden port i mediets miljø (spillet afbryder dér)
          if (v2 && typeof v2 === 'object' && ('ret' in v2 || 'stop' in v2)) {
            const o = v2 as { ret?: number; stop?: number };
            if (o.stop !== undefined) throw new Error(`stop ved 0x${o.stop.toString(16)} (ingen port i mediets miljø)`);
            return o.ret;
          }
          return v2 === undefined ? undefined : typeof v2 === 'boolean' ? (v2 ? 1 : 0) : v2 === null ? (null as unknown as number) : (v2 as number);
        },
      });
    }
  }
  // (3) transferfasens porte uden hukommelsesparametre (BidTerms/ValueCtx): adaptere i xferAdapters.ts
  for (const p of xferAdapters(closure)) put(p);
  // (4) objektportene på Player/GameState (cmFitness): omvendt adapter billede → Player/FitCtx (fitAdapters.ts)
  for (const p of fitAdapters(closure)) put(p);
  for (const p of statsAdapters(closure)) put(p);   // (exact-pmfx) PlayerStats 0x7c0d70 i skygge (statsAdapters.ts)
  for (const p of ckAdapters(closure)) put(p);   // (exact-pmfx) 0x4ca6d0's minutter i skygge
  for (const p of injAdapters(closure)) put(p);   // (exact-pmfx) 0x62c080's skadegren i skygge (+0x1f mod sværhed > 50)
  for (const p of moraleAdapters(closure)) put(p);   // (exact-morale) moralens håndporte 0x544710 / 0x5ce0b0
  for (const p of weatherAdapters(closure)) put(p);   // (exact-weather) vejrets håndport 0x922ee0
  for (const p of retireAdapters(closure)) put(p);   // (exact-retire) 0x7a65d0's score 0x7a7150
  for (const p of tvAdapters(closure)) put(p);   // (exact-tv) tv-flytningernes valg 0x68598f (blok i 0x685640)
  for (const p of pickAdapters(closure)) put(p);
  for (const p of ntSquadAdapters(closure)) put(p);   // (exact-nt) 0x76c120 i skygge
  for (const p of discAdapters(closure)) put(p);   // (exact-postmatch) organernes kortregler 0x7dd450/0x7dd010
  for (const p of rsvNewsAdapters(closure)) put(p);   // (exact-postmatch2) reservenyheden 0x7e6f70 (skygge)
  for (const p of lateAdapters(closure)) put(p);   // (exact-awol2) 0x5d6aa0 for sent til træning (skygge)
  for (const p of assignAdapters(closure)) put(p);   // (exact-matchday) værdien 0x6e2f20 og fordelingen 0x6e2000 af billedet   // (exact-matchday) pick_team 0x6dbc50's bænkpladser (blok 0x6dd214)
  for (const p of refAdapters(closure)) put(p);
  for (const p of finAdapters(closure)) put(p);   // (exact-small) FinanceTable 0x59b9c0's klemning 0x59bfef   // (exact-small) kampens dommer 0x79c7b0 (MATCH_DAY 0x6b3c10)
  for (const p of blockAdapters(closure)) put(p);
  return out;
}
