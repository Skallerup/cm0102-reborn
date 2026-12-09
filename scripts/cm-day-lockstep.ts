// K2 (docs/ORIGINAL_PARITY.md): spil-lockstep pr. dag – hele spillet (ikke kun kampene) mod ORIGINALENS hukommelse dag for dag.
//
// Oraklet (Bosman headless, frø 1, 3.9.60, England, Arsenal på ferie, databasestørrelse 2) har øjebliksbilleder af hele hukommelsen
// (sporbinærens sn_trace.c: pre-<dag>-<år>.bin = lige FØR CONTRACT_MANAGER::daily_update 0x4c7ac0 i dagens tidspunkt 2 – dagens kampe og
// det meste af dagen er kørt). Spillet startes som oraklet (samme land/klub/frø; world-filen SKAL være bygget med CM_DBSIZE=2, ellers har
// spillet Maximum-hukommelsen og ~1.300 flere engelske klubløse) og spilles frem dag for dag; på hver dag med et billede sammenlignes:
//   spillere  klub, leje, kontrakt (findes/løn/udløb/type/trupstatus), transferstatus (+0x4e), CA/PA, de 18 interne egenskaber, de direkte,
//             moral, indkøringsbyten, omdømme, værdi, kondition/kampkondition, skadet
//   klubber   saldo, ugens lønsum, sæsonens poster (18), omdømme, truppens størrelse, manager, bestyrelsens fire tillidsværdier
//   job       antal ledige managerjob (MANAGER_MANAGER +8)
//   tabel     Premier League: kampprogram (dato/hjemme/ude) og resultater/point til D−1 (DAYSNAP/season.json = SAMME orakelkørsel; season-s1a.json
//             er en anden kørsel med frø 1 og har andre resultater – bruges kun uden dagsbilleder)
//   stab      managerne pr. klub    nyheder  menneskemanagerens indbakke (scripts/oracle-news.ts): antal pr. dag og de kendte typer begge veje
//   transfers originalens afsluttede handler (TRANSFER_MANAGER +0x862) pr. art mod spillets Player.moves, og handel for handel
// Dagsbilleder: `python3 -I scripts/oracle-day-snaps.py` (via measure.mjs --oracle) gemmer et billede pr. dag 14/7-01 → 30/6-02 i
// ~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1 (1,1 GB; DAYSNAP=<mappe>, STEP=7 = pr. uge). Rapporten: første afvigelse pr. område og pr. felt
// i datoorden med eksempler og ejeren (where.ts); REPORT=<fil.md> gemmer den.
// Felter, der trækkes med tilfældige tal, divergerer fra den første trækning (spillets talrække er ikke originalens) – derfor tælles både
// eksakte afvigelser og fordelinger (gns. vores/oraklet). Den første afvigelse pr. system og afvigelser pr. dag/felt skrives til sidst.
//
//   CM_DBSIZE=2 npx tsx scripts/build-cm-data.mts <.orig-db/Original-3.9.60-Database-Swedish_fixed> <scratch>/world-dbs2.json 2001
//   WORLD=<scratch>/world-dbs2.json node scripts/measure.mjs -- npx tsx scripts/cm-day-lockstep.ts [til-dato=2002-06-30]   (hel sæson pr. dag ≈ 19 min)
// Miljø: SNAPS=<fil:iso,…> (ellers de kendte billeder nedenfor, de manglende springes over), EX=antal eksempler, ONLY=feltfilter, FINLOG=gate,tv,… (sæsonposterne pr. klub og dag),
//        PRINTALL=<felt> (skriv hver afvigelse i feltet pr. dag), JSON=<fil> (alle tal), CLUB=Arsenal, SQUAD_DIFF=1 (pr. billede: engelske ligaklubbers spillere kun hos os / kun i originalen efter årsag;
//        SQUAD_PICK=<dato> PL-klubbernes kandidater uden skadede/udelukkede), INJ=1 skadede pr. klub efter 0x62c400-status begge sider + vores kilder
//        (NB: spillet står på dagen FØR billedet – oraklets billede har dagens kampskader med, sammenlign kampdage med næste dags linje).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadSnap } from './ct-snap';
import { ORIG_NEWS_KIND, readOracleNews } from './oracle-news';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { intlHooks } from '../src/game/hooks';
import { addDays } from '../src/game/dates';
import { ATTRS } from '../src/game/attributes';
import { INTRINSIC_KEYS } from '../src/game/playerInit';
import { GBP } from '../src/game/cmContractInit';
import { cmGbp } from '../src/game/cmMoney';
import { cmInMemory } from '../src/game/cmRetire';
import type { GameState, Player } from '../src/game/types';
import { _test as boardTest, tableBestWorst, E6 as TAB_E6 } from '../src/game/cmBoardGame';
import { isoToCm } from '../src/game/cmBoard';
import { FIT_TRACE, dayNum } from '../src/game/cmFitness';
import { LATE_COUNT } from '../src/game/cmLate';
import { clubRepMem, statusCode } from '../src/game/cmPlayerData';
import { fromRow } from '../src/game/cmSquadPlanGame';

const E = `${homedir()}/cm0102-engine`;
const KNOWN: [string, string][] = [
  [`${E}/work-r3/snap-start/pre-194-2001.bin`, '2001-07-14'],
  [`${E}/oracle/runs/xfer3-snap/pre-200-2001.bin`, '2001-07-20'],
  [`${E}/oracle/runs/xfer3-snap/pre-31-2002.bin`, '2002-02-01'],
  [`${E}/oracle/runs/xfer3-snap/pre-180-2002.bin`, '2002-06-30'],
];
const until = process.argv[2] ?? '2002-06-30';
// dagsbillederne (scripts/oracle-day-snaps.py → DAYSNAP-mappen, index.json): hver STEP. dag (1 = hver dag, 7 = pr. uge); ellers de 4 kendte
const dayIx = process.env.SNAPS ? null : readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP);
// (dq-23b) en DAYSNAP-sti uden index.json faldt før stille tilbage til frø 1's KNOWN-billeder (dq-23 sammenlignede frø 2/3 med frø 1)
if (process.env.DAYSNAP && !dayIx) throw new Error(`DAYSNAP ${process.env.DAYSNAP}: ingen index.json`);
const STEP = Math.max(1, Number(process.env.STEP ?? 1));
type Snap = [string, string, () => SparseMem];
const snaps: Snap[] = dayIx
  ? dayIx.snaps.filter((e, i, xs) => e.iso <= until && (i % STEP === Number(process.env.OFFSET ?? 0) || i === xs.length - 1 || e.iso === until)).map((e) => [`${dayIx.dir}/${e.file}`, e.iso, () => loadDaySnap(dayIx, e)])
  : (process.env.SNAPS ? process.env.SNAPS.split(',').map((x) => x.split(':') as [string, string]) : KNOWN)
    .filter(([f, d]) => d <= until && existsSync(f)).sort((a, b) => a[1].localeCompare(b[1])).map(([f, d]) => [f, d, () => loadSnap(f)]);
const missing = dayIx ? [] : KNOWN.filter(([f]) => !existsSync(f)).map(([f]) => f);
const EXN = Number(process.env.EX ?? 3);
const ONLY = process.env.ONLY ?? '';
const CLUB = process.env.CLUB ?? 'Arsenal';
const DUMP = process.env.DUMP ?? '';
const dumpRows: unknown[] = [];
const kRows: unknown[] = [];
const rRows: unknown[] = [];
const lRows: unknown[] = [];
/** BOARD_DUMP=<fil>: bestyrelsesposterne (+0..+0x38) og manageren pr. engelsk klub og billede, begge sider – til analysen af managerskifterne */
const BOARD_DUMP = process.env.BOARD_DUMP ?? '';
/** CON_DUMP=<fil>: kontrakterne (løn, bonusser, start +0x25, klub) pr. parret engelsk spiller og billede, begge sider – til bonusanalysen */
const CON_DUMP = process.env.CON_DUMP ?? '';
const conRows: unknown[] = [];
/** X44_DUMP=<fil>: kontraktens +0x3d/+0x3e/+0x3f/+0x44 pr. parret engelsk spiller og billede, begge sider (eco-x44) */
const X44_DUMP = process.env.X44_DUMP ?? '';
const x44Rows: unknown[] = [];
/** ST_DUMP=<fil> (dq-02): trupstatus (+0x4f høj nibble) pr. parret engelsk spiller og billede, begge sider, med leje/ankomst/alder */
const ST_DUMP = process.env.ST_DUMP ?? '';
const s16x = (x: number) => ((x & 0xffff) << 16) >> 16;
const stRows: unknown[] = [];
const PERS_DUMP = process.env.PERS_DUMP ?? '';
/** HS_DUMP=<fil> (dq-40): hjemvesætterens 0x5d311d inddata pr. parret spiller og billede, begge sider – start +0x25, +0x18/+0x56/+0x59/+0x5b, bit 0x20000 */
const HS_DUMP = process.env.HS_DUMP ?? '';
const hsRows: unknown[] = [];
/** DQ23_DUMP=<fil> (dq-23): spillere med Prof < 10 og +0x45 & 0x3f800 på mindst én side – dato, id, klubber, bit (vores/oraklets), Prof */
const DQ23_DUMP = process.env.DQ23_DUMP ?? '';
const dq23Rows: unknown[] = [];
const FINDES_DUMP = process.env.FINDES_DUMP ?? '';
/** originalens pensioneringsliste: person → stopdato (iso), set i et billede (dq-12) */
const origRetStop = new Map<number, string>();
const findesRows: unknown[] = [];
const persRows: unknown[] = [];
/** staff +0x56..+0x5d (personligheden) – i X44_DUMP's to sidste felter: vores og oraklets */
const PERS8 = ['adaptability', 'ambition', 'determination', 'loyalty', 'pressure', 'professionalism', 'sportsmanship', 'temperament'];
const boardRows: unknown[] = [];

// ------------------------------------------------------------------ statistik pr. dag og felt
interface Stat { n: number; bad: number; ex: string[] }
interface Dist { n: number; ours: number; theirs: number }
const days: string[] = [];
const stats = new Map<string, Map<string, Stat>>();     // felt → dag → tal
const dists = new Map<string, Map<string, Dist>>();
const sysOf = (f: string) => f.split(':')[0];
let today = '';
const oSeenFree = new Set<number>();   // DEBUG_FREE: oraklets art 3 udskrives én gang
// dq-42 (7/12): tabPost's dagsskifte (continueGame(() => true)) kører næste dags 0x59b9c0 (søndagens sæsonkort/løn/merchandise) – er næste
// billede dagen efter (dagsbillederne 29/6 → 30/6), stod vi en dag foran oraklet (frø 1 30/6: sæsonkort uge 2 mod 1, +55 %). Økonomiposterne
// sammenlignes da med tilstanden før dagsskiftet.
let finBefore: { date: string; fin: GameState['cmFin']; bal: Record<string, number> } | undefined;
/** dq-03: de klubløse (ids) og alle spillere før 30/6's newDay */
let freeBefore: { date: string; ids: Set<number>; all: Set<number> } | undefined;
/** kaldes før hvert continueGame: 29/6 færdigspillet = lige før 30/6's newDay (kontraktudløbene) */
const snapFreeBefore = () => { if (g.date.endsWith('-06-29') && g.dayDone && !g.pendingFixture) freeBefore = { date: g.date, ids: new Set(Object.values(g.players).filter((p) => !p.club).map((p) => p.id)), all: new Set(Object.keys(g.players).map(Number)) }; };
const futDue = new Set<number>();
// ATTRDUMP=<fil> (dq-07): alle direkte egenskaber ved første billede [id, navn, egenskab, db, vores, oraklet, dbCA, CA, oraklets CA, dbAll, db-række]
const attrDump: unknown[] = [];
let attrDumpDone = false;
function chk(field: string, ok: boolean, label: () => string) {
  const byDay = stats.get(field) ?? stats.set(field, new Map()).get(field)!;
  const s = byDay.get(today) ?? byDay.set(today, { n: 0, bad: 0, ex: [] }).get(today)!;
  s.n++;
  if (!ok) { s.bad++; if (s.ex.length < EXN) s.ex.push(label()); if (process.env.PRINTALL && field.includes(process.env.PRINTALL)) console.log(`PA ${today} ${field}: ${label()}`); }
}
/*  dq-02 (6/12): kontraktudløbet flyttes af fornyelserne (0x4c7ac0 m.fl.) og handlerne – hvem der fornyer hvornår, er tilfældigt (forhandlingerne
 *  trækker rand). Fordelingerne over spillere med databasens udløb: år til udløb, andel der udløber ved sæsonslut (30/6), andel fornyet siden
 *  start i samme klub og fornyede kontrakters længde. CSTAT=1 skriver dem pr. billede. */
const conStart = new Map<number, { oe: string; me: string; oc: string; mc: string }>();
const cstat = new Map<string, { n: number; oR: number; mR: number; oY: number; mY: number; o630: number; m630: number }>();
function conDist(pid: number, oe: string, me: string, oc: string, mc: string) {
  if (days.length === 1 && !conStart.has(pid)) conStart.set(pid, { oe, me, oc, mc });
  const yrs = (iso: string) => (Date.parse(iso) - Date.parse(today)) / (365.25 * 864e5);
  const end = `${+today.slice(0, 4) + (today.slice(5) > '06-30' ? 1 : 0)}-06-30`;
  dist('kontrakt: år til udløb (gns.)', yrs(oe), yrs(me));
  dist('kontrakt: andel udløber ved sæsonslut', oe <= end ? 1 : 0, me <= end ? 1 : 0);
  // oraklets billede er taget efter dagens process_due_future_transfers 0x8cbbe0 (tidspunkt før 0x4c7ac0), spillet står på dagen før: vores
  // aftalte skifter med dato = billedets dag tælles som gennemført (de sker hos os først på dagen efter sammenligningen)
  const due = futDue.has(pid);
  dist('kontrakt: andel udløber ved sæsonslut (dagens aftalte skifter gennemført)', oe <= end && !due ? 1 : 0, me <= end ? 1 : 0);
  const f0 = conStart.get(pid); if (!f0) return;
  const oR = oc === f0.oc && oe !== f0.oe, mR = mc === f0.mc && me !== f0.me;
  dist('kontrakt: andel fornyet siden start (samme klub)', oR ? 1 : 0, mR ? 1 : 0);
  const s = cstat.get(today) ?? cstat.set(today, { n: 0, oR: 0, mR: 0, oY: 0, mY: 0, o630: 0, m630: 0 }).get(today)!;
  s.n++; if (oR) { s.oR++; s.oY += yrs(oe); if (oe.endsWith('06-30')) s.o630++; } if (mR) { s.mR++; s.mY += yrs(me); if (me.endsWith('06-30')) s.m630++; }
}
/*  dq-05/dq-06 (6/12): udviklingen 0x5d38f9 er trace-verificeret 1:1 (cm-development.md), men kører pr. spiller på dag i året = staff-id mod 365
 *  (+120/+240) – originalens staff-id er spillets eget, ikke databasens – og trækker rand; den enkelte spillers egenskaber er derfor støj.
 *  Fordelingerne Δ fra første billede (hver side mod sin egen start, så også spillere med tilfældige inddata tæller): CA pr. aldersgruppe,
 *  andel med ændret direkte/intern egenskab, andel CA op/ned, sum af direkte egenskaber. DSTAT=1 skriver dem pr. billede. */
const devStart = new Map<number, { oc: number; mc: number; od: number[]; md: number[]; oi: number[]; mi: number[] }>();
const dstat = new Map<string, Map<string, { n: number; o: number; m: number }>>();
const AGE_GRP = (yob: number) => { const age = 2001 - yob; return age <= 20 ? '≤20' : age <= 23 ? '21-23' : age <= 29 ? '24-29' : '30+'; };
function devDist(pid: number, mid: number, yob: number, oc: number, mc: number, dir: number[][], int: number[][]) {
  if (days.length === 1 && !devStart.has(pid)) devStart.set(pid, { oc, mc, od: dir.map((x) => x[0]), md: dir.map((x) => x[1]), oi: int.map((x) => x[0]), mi: int.map((x) => x[1]) });
  const s0 = devStart.get(pid); if (!s0) return;
  const grp = AGE_GRP(yob), sum = (a: number[]) => a.reduce((t, x) => t + x, 0);
  const st = dstat.get(today) ?? dstat.set(today, new Map()).get(today)!;
  const put = (f: string, o: number, t: number) => { dist(f, o, t); const q = st.get(f) ?? st.set(f, { n: 0, o: 0, m: 0 }).get(f)!; q.n++; q.o += o; q.m += t; };
  dist('udvikling: staff-id = vores id (andel)', mid === pid ? 1 : 0, 1);
  put(`udvikling: CA Δ fra start ${grp}`, oc - s0.oc, mc - s0.mc);
  put('udvikling: andel CA op', oc > s0.oc ? 1 : 0, mc > s0.mc ? 1 : 0);
  put('udvikling: andel CA ned', oc < s0.oc ? 1 : 0, mc < s0.mc ? 1 : 0);
  put(`udvikling: direkte egenskaber Σ Δ ${grp}`, sum(dir.map((x) => x[0])) - sum(s0.od), sum(dir.map((x) => x[1])) - sum(s0.md));
  put('udvikling: andel med ændret direkte egenskab', dir.some((x, i) => x[0] !== s0.od[i]) ? 1 : 0, dir.some((x, i) => x[1] !== s0.md[i]) ? 1 : 0);
  if (!int.length || s0.oi.length !== int.length) return;
  put('udvikling: andel med ændret intern egenskab', int.some((x, i) => x[0] !== s0.oi[i]) ? 1 : 0, int.some((x, i) => x[1] !== s0.mi[i]) ? 1 : 0);
  put(`udvikling: interne egenskaber Σ Δ ${grp}`, sum(int.map((x) => x[0])) - sum(s0.oi), sum(int.map((x) => x[1])) - sum(s0.mi));
}
function dist(field: string, ours: number, theirs: number) {
  const byDay = dists.get(field) ?? dists.set(field, new Map()).get(field)!;
  const d = byDay.get(today) ?? byDay.set(today, { n: 0, ours: 0, theirs: 0 }).get(today)!;
  d.n++; d.ours += ours; d.theirs += theirs;
}

// ------------------------------------------------------------------ hukommelsen
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
interface MemP { id: number; first: string; last: string; dobIso: string; yob: number; nat: string; st: number; pr: number; np: number; clubAdr: number }
interface View { m: SparseMem; S: number; n: number; C: number; nc: number; people: MemP[]; byId: Map<number, MemP>; clubByName: Map<string, number>; date: string }
function scan(m: SparseMem): View {
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const clubByName = new Map<string, number>();
  for (let i = 0; i < nc; i++) { const nm = str(m, C + 0x245 * i + 4, 51); if (nm && !clubByName.has(nm)) clubByName.set(nm, i); }
  const people: MemP[] = [];
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61), np = m.u32(st + 0x69);
    if (!pr && !np) continue;
    const common = str(m, m.u32(st + 0xc)), f = str(m, m.u32(st + 4)), l = str(m, m.u32(st + 8));
    const dobIso = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
    people.push({ id, first: common ? '' : f, last: common || l, dobIso, yob: dobIso ? +dobIso.slice(0, 4) : m.s16(st + 0x18), nat: str(m, m.u32(st + 0x1a) + 4, 51), st, pr, np, clubAdr: m.u32(st + 0x39) });
  }
  return { m, S, n, C, nc, people, byId: new Map(people.map((p) => [p.id, p])), clubByName, date: dayIso(m.s16(0xae2c90), m.s16(0xae2c92)) };
}
const clubName = (v: View, adr: number) => (adr ? str(v.m, adr + 4, 51) : '');
const clubIdx = (v: View, adr: number) => (adr ? (adr - v.C) / 0x245 : -1);
const contractAt = (v: View, ix: number) => (ix < 0 ? 0 : v.m.u32(v.m.u32(0xae1050)) + 80 * ix);
const rowOf = (v: View, id: number) => v.m.u32(0xae2d0c) + 79 * id;
const engIx0 = (v: View, ix: number) => ix >= 0 && ix < v.nc && str(v.m, v.m.u32(v.C + 0x245 * ix + 0x53) + 4, 51) === 'England';
/** managerens navn pr. engelsk klub ved det første billede (hukommelsen / spillet) – til tællingen af managerskifter */
const mgr0 = new Map<number, [string, string]>();

// ------------------------------------------------------------------ spillet
const worldFile = process.env.WORLD ?? 'public/data/world-original.json';
const w = JSON.parse(readFileSync(worldFile, 'utf8')) as WorldData & { cmTrim?: { pct: number } };
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === CLUB)![0];
// INJ=1: skader pr. klub (rå +0xe ≠ −1 / status 2 skadet / 1 genoptræner, 0x62c400) begge sider og nye skader pr. kilde (vores: kaldestakken)
const INJ = !!process.env.INJ;
const injNew = new Map<string, number>(); const injCum = { o: 0, m: 0 };
const m0 = (v: { m: SparseMem }) => { const o = v.m.u32(0xb63d28); return { rec: v.m.u32(o), inj: v.m.u32(o + 4) }; };
if (INJ) FIT_TRACE.on = (p, t) => {
  let gg: GameState | undefined; try { gg = gs(); } catch { /* under createGame */ } if (!p.club || (gg && gg.clubs[p.club]?.nation !== eng)) return;
  const fr = (new Error().stack ?? '').split('\n').slice(2).map((l) => /at (?:Object\.)?(\S+) \(.*\/([\w.]+)\.ts/.exec(l)).filter(Boolean).map((m) => `${m![2]}.${m![1]}`)
    .filter((x) => !/^cmFitness\.(addInjury|chooseInjuryType)/.test(x)).slice(0, 3).join('<');
  injNew.set(fr, (injNew.get(fr) ?? 0) + 1); void t;
};
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g: GameState = gs();
// Oraklet går på ferie 14/7-01 med alle valg fra (oracle/README.md, run_season.py: Go on Holiday → Yes): assistenten styrer Arsenal, og
// 0x600a50(klub, 0, …) regner klubben som computerens (cmHoliday.ts holidayClub – kontraktmanageren 0x4c7ac0 forlænger og betaler sign-on,
// trupplanen køber/sælger). Før kørte vi Arsenal som et menneske uden ferie: Arsenals sign-on 0 mod oraklets 8,1–8,4 M (dq-18). HOLIDAY=0 slår fra.
if (process.env.HOLIDAY !== '0') g.manager.holiday = {};
console.log(`cmHomesick=${g.cmHomesick ?? 0} cmStories=${g.cmStories ?? 0}`);
const start = g.date;
/** klubomdømmet ved spilstart (= databasens, ens begge sider) – grundlaget for fordelingen «klub: omdømme Δ fra start» (dq-11 +0x80) */
const rep0: Record<number, number> = { ...(g.cmClubRep ?? {}) };
const nationName = (i: number) => g.nations[i]?.name ?? '';
const engClub = (cid: number) => !!cid && g.clubs[cid]?.nation === eng;
/** leje slut: lejerne ved forrige billede (spiller → "moderklub>lejeklub") og antallet af afsluttede siden spilstart */
const loanSeen = new Map<number, string>();
const holdPrev = new Map<string, Set<number>>();
const hdPrev = new Map<string, number[]>(), hdNext = new Map<string, number[]>();   // HDRIFT
const holdMgr = new Map<number, [number, number]>();   // HOLDCLUB: managerne (oraklets club +0xcf / Club.manager) ved forrige billede
/** klubløse: originalens personer (se compare) */
const inMem = new Set<number>(), knownIds = new Set<number>();
let seenFree0 = false;
let loanEnds = 0;
const loanSeenO = new Map<number, string>();
let loanEndsO = 0;
const initClub = new Map<number, number>(Object.values(g.players).map((p) => [p.id, p.club]));
const ourClubByName = new Map<string, number>();
for (const c of Object.values(g.clubs)) if (!ourClubByName.has(c.name)) ourClubByName.set(c.name, c.id);

// attributkortet (som scripts/cm-data-check.ts): de direkte egenskaber i spillerposten
const PF = ['Goalkeeper', 'Sweeper', 'Defender', 'DefensiveMidfielder', 'Midfielder', 'AttackingMidfielder', 'Attacker', 'WingBack', 'RightSide', 'LeftSide', 'Central', 'FreeRole',
  'Acceleration', 'Aggression', 'Agility', 'Anticipation', 'Balance', 'Bravery', 'Consistency', 'Corners', 'Crossing', 'Decisions', 'Dirtiness', 'Dribbling', 'Finishing', 'Flair', 'FreeKicks',
  'Handling', 'Heading', 'ImportantMatches', 'InjuryProneness', 'Jumping', 'Leadership', 'LeftFoot', 'LongShots', 'Marking', 'Movement', 'NaturalFitness', 'OneOnOnes', 'Pace', 'Passing',
  'Penalties', 'Positioning', 'Reflexes', 'RightFoot', 'Stamina', 'Strength', 'Tackling', 'Teamwork', 'Technique', 'ThrowIns', 'Versatility', 'Vision', 'WorkRate'];
const DIRECT: Record<string, string> = { freeKicks: 'FreeKicks', corners: 'Corners', technique: 'Technique', aggression: 'Aggression', bravery: 'Bravery', decisions: '', flair: 'Flair',
  influence: 'Leadership', teamwork: 'Teamwork', workRate: 'WorkRate', acceleration: 'Acceleration', agility: 'Agility', balance: 'Balance', jumping: 'Jumping', naturalFitness: 'NaturalFitness',
  pace: 'Pace', stamina: 'Stamina', strength: 'Strength', consistency: 'Consistency', importantMatches: 'ImportantMatches', injuryProneness: 'InjuryProneness', dirtiness: 'Dirtiness', versatility: 'Versatility' };
const INTERNAL = new Set<string>(INTRINSIC_KEYS);
const recOff = (f: string) => 0x0f + PF.indexOf(f);
const rowById = new Map<number, (string | number)[]>(w.players.map((x) => [x[0] as number, x as (string | number)[]]));
const W_IX = w.playerFields.indexOf('wage'), C_IX = w.playerFields.indexOf('contract');
const INT_OFFS = [0x1e, 0x23, 0x24, 0x26, 0x27, 0x2a, 0x2b, 0x31, 0x32, 0x33, 0x35, 0x37, 0x38, 0x39, 0x3a, 0x3e, 0x41, 0x43];

// ------------------------------------------------------------------ parring (ved det første billede; personernes id'er er faste i kørslen)
const startCa = new Map<number, number>();   // CA_GROUPS: oraklets CA ved første billede
let pair = new Map<number, number>();   // hukommelsens person-id → spillets spiller-id
const keyP = (first: string, last: string, yob: number | string, nat: string) => `${first}|${last}|${yob}|${nat}`;
function buildPairs(v: View) {
  const mem = new Map<string, MemP[]>();
  for (const p of v.people) if (p.pr) { const k = keyP(p.first, p.last, p.yob, p.nat); (mem.get(k) ?? mem.set(k, []).get(k)!).push(p); }
  const ours = new Map<string, Player[]>();
  for (const p of Object.values(g.players)) { if (p.virtual) continue; const k = keyP(p.first, p.last, p.dob.slice(0, 4), nationName(p.nation)); (ours.get(k) ?? ours.set(k, []).get(k)!).push(p); }
  for (const [k, os] of ours) {
    const ms = mem.get(k); if (!ms) continue;
    if (os.length === 1 && ms.length === 1) { pair.set(ms[0].id, os[0].id); continue; }
    for (const o of os) { const c = ms.filter((x) => x.dobIso === o.dob); if (c.length === 1) pair.set(c[0].id, o.id); }
  }
}

// ------------------------------------------------------------------ sammenligningen af én dag
const PL_COMP = g.clubs[user].league;
const ourPL = new Map<number, GameState['fixtures'][number]>();
let oracleNamed = false;
const oracleSeason = (() => { try { return JSON.parse(readFileSync(dayIx && existsSync(`${dayIx.dir}/season.json`) ? `${dayIx.dir}/season.json` : `${E}/oracle/out/season-s1a.json`, 'utf8')) as { matches: { year: number; day: number; home_name: string; away_name: string; h: { goals: number }; a: { goals: number } }[] }; } catch { return null; } })();
const FINK = ['bought', 'sold', 'otherOut', 'interestOut', 'fines', 'maintenance', 'wages', 'dividends', 'bonuses', 'signOn', 'gate', 'otherIn', 'prize', 'seasonTickets', 'interestIn', 'investments', 'tv', 'merch'];
const near = (a: number, b: number, rel: number, abs = 0) => Math.abs(a - b) <= Math.max(abs, rel * Math.max(Math.abs(a), Math.abs(b)));

const tabPending: { c: number; name: string; t: number[][] }[] = [];
/** dq-21: oraklets ligatabel pr. dag (comp-adresse → navn → [kampe, point]) og klubbens liga */
const oTab = new Map<number, Map<string, number[]>>();
const tabLeague = new Map<number, Map<string, number[]>>();
/** Comp_Stats-tabelposten (+4, +0x72..+0x75) mod oraklets billede, efter at spillet har kørt billedets dag (se compareDay) */
const finPending: { c: number; name: string; i: number; mo: number }[] = [];
/*  dq-05 (7/12): saldoen. Startsaldoen er tilfældig (init_for_club 0x5961d0: databasens B ± rand(B/10) − rand(B/10) – oraklet frø 1/2 Arsenal
 *  27,53M/25,87M, vores 24,67M/27,47M), og summen over klubberne flyttes af de sjældne store begivenheder 0x59dd40/0x59e050/0x59e5a0/0x59e940
 *  (rand: hvilke klubber, dq-26) og handlerne (hvem der køber/sælger). Fordelingen «saldo Δ fra start uden handler og begivenheder» er klubbens
 *  egen drift (løn, kampe, tv, merchandise, renter …) mod oraklets: Δ saldo − (sold − bought − signOn), uden klubber med en begivenhed og uden
 *  managerens klub; sammenlignet efter billedets dag (oraklets billede har dagens kampindtægter, som gate). Sæsonblokken nulstilles 20/6. */
const salPending: { c: number; bal: number; tr: number; evt: boolean; mp: number[] }[] = [];
const sal0 = new Map<number, [number, number]>();
const salR0 = new Map<number, [number, number]>();
// posternes fortegn (FINK): ind +1, ud −1
const FSIGN = [-1, 1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 1, 1, 1, 1, 1, 1, 1];
function finPost() {
  for (const { c, bal, tr, evt, mp } of salPending.splice(0)) {
    const cf = g.cmFin?.[c], ob = Math.round(g.clubs[c].balance * GBP);
    if (!cf) continue;
    const otr = Math.round((cf.ty[1] ?? 0) - (cf.ty[0] ?? 0) - (cf.ty[9] ?? 0));
    if (!sal0.has(c)) sal0.set(c, [ob - otr, bal - tr]);
    const [o0, m0] = sal0.get(c)!;
    if (evt || Math.round(cf.ty[15] ?? 0) > 250000 || c === g.userClub || today >= '2002-06-20') continue;
    dist('økonomi: saldo Δ fra start uden handler og begivenheder (£)', ob - otr - o0, bal - tr - m0);
    // saldo minus summen af sæsonposterne (Δ fra start): det, der flytter saldoen uden at blive bogført i en post
    const oR = ob - FSIGN.reduce((a, sg, i) => a + sg * Math.round(cf.ty[i] ?? 0), 0), mR = bal - FSIGN.reduce((a, sg, i) => a + sg * mp[i], 0);
    if (!salR0.has(c)) salR0.set(c, [oR, mR]);
    dist('økonomi: saldo uden for posterne Δ fra start (£)', oR - salR0.get(c)![0], mR - salR0.get(c)![1]);
    if (process.env.SALLOG && (oR - salR0.get(c)![0] || mR - salR0.get(c)![1])) console.log(`  [sal ${today}] ${g.clubs[c].name} uden for posterne ${oR - salR0.get(c)![0]} mod ${mR - salR0.get(c)![1]}`);
  }
  for (const { c, name, i, mo } of finPending.splice(0)) {
    const oo = Math.round(g.cmFin?.[c]?.ty[i] ?? 0);
    if (!oo && !mo) continue;
    chk(`økonomi: sæsonpost ${FINK[i]} ±5 %`, near(oo, mo, 0.05, 100), () => `${name}: ${oo} mod ${mo}`);
    dist(`økonomi: sæsonpost ${FINK[i]} (£)`, oo, mo);
    if (process.env.FINLOG && process.env.FINLOG.split(',').includes(FINK[i]) && oo !== mo) console.log(`  [fin ${today}] ${name} ${FINK[i]}: ${oo} mod ${mo}${FINK[i] === 'gate' ? ' ' + gateMix(c) : ''}`);
  }
}
/** FINLOG=gate: vores spillede kampe denne sæson pr. turneringstype (h = hjemme, a = ude) – l liga, c pokal, e Europa, p play-off, f venskab */
function gateMix(c: number): string {
  const n: Record<string, number> = {};
  for (const f of Object.values(g.fixtures)) {
    if (!f.result || f.date < '2001-07-01' || f.date > today || (f.home !== c && f.away !== c)) continue;
    const t = g.comps[f.comp]?.type ?? 'friendly';
    const k = `${t[0] === 'c' && t[1] === 'o' ? 'e' : t[0]}${f.home === c ? 'h' : 'a'}`;
    n[k] = (n[k] ?? 0) + 1;
  }
  return Object.keys(n).sort().map((k) => `${k}${n[k]}`).join(' ');
}
/** er klubbens liga ens hos os og oraklet (alle rækker: samme klub, kampe og point)? */
function sameTable(c: number): boolean {
  const ot = tabLeague.get(c), comp = g.comps[g.clubs[c]?.league ?? ''];
  if (!ot || !comp) return false;
  const rows = comp.table ?? [];
  if (rows.length !== ot.size) return false;
  return rows.every((r) => { const x = ot.get(g.clubs[r.club]?.name ?? ''); return !!x && x[0] === r.p && x[1] === r.pts; });
}
function tabPost() {
  for (const { c, name, t } of tabPending.splice(0)) {
    const e = boardTest.entryOf(g, c, isoToCm(today));
    if (!e) continue;
    const o = [e.played & 0xff, e.pos & 0xff, e.p73 & 0xff, e.p74 & 0xff, e.p75 & 0xff], or = t[1];
    t[0] = o;
    const lab = (x: string) => () => `${name}: ${x}`;
    chk('bestyrelse: tabelpost kampe (+4)', o[0] === or[0], lab(`${o[0]} mod ${or[0]}`));
    // dq-10 (6/12): nøglen 0x4c0720 er 1:1 (fnreplay pred0101m: den oversatte 0x4c0720/0x6e2000/0x6e6340 = oraklet 441/441; vores port = den
    // oversatte for alle klubber uden udfyldt omdømme, fx Leeds/Man Utd/WBA). Resten er spillerdelens nuværende omdømme (0x6e6340 flag 0x40):
    // 0 i databasen → sub_535a80 trækker det ved indlæsningen (fillReputation, egen talrække) – gns. pr. plads 14052 mod vores 14152 (n 189)
    chk('bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata]', o[1] === or[1], lab(`${o[1]} mod ${or[1]}`));
    if (o[0] === or[0]) {
      chk('bestyrelse: tabelpost +0x73 (placering nu)', o[2] === or[2], lab(`${o[2]} mod ${or[2]} (${o[0]} kampe)`));
      // +0x74/+0x75 kun når hele ligaens kampe og point er ens (ellers flytter kampresultaterne dem – dq-21: frø 1 26/1 Charlton 11 point
      // hos oraklet → Arsenal dårligst 19; 0x684cd0 selv kontrolleres på oraklets tabel ovenfor)
      if (sameTable(c)) chk('bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst)', o[3] === or[3] && o[4] === or[4], lab(`${o[3]}/${o[4]} mod ${or[3]}/${or[4]} (nu ${o[2]}/${or[2]}, ${o[0]} kampe)`));
    }
    // +4 og +0x73 følger kampprogrammet (dq-33, cal-rng) og resultaterne (dq-35, kampmotorens talrække): den enkelte klubs værdi er støj,
    // fordelingen er målet (divergence-queue.ts parrer felt og fordeling ved navnet). +0x74/+0x75 (0x684cd0) er ens hele vejen (frø 1, 1588 tjek)
    dist('bestyrelse: tabelpost kampe (+4)', o[0], or[0]);
    dist('bestyrelse: tabelpost +0x73 (placering nu)', o[2], or[2]);
    dist('bestyrelse: tabelpost +0x74 bedst', o[3], or[3]);
    dist('bestyrelse: tabelpost +0x75 dårligst', o[4], or[4]);
  }
}
function compareDay(v: View) {
  oTab.clear(); tabLeague.clear();
  const m = v.m;
  // aftalte fremtidige skifter (add_future_transfer 0x8cb9a0): vores med dato ≤ billedets dag (dem, 0x8cbbe0 gennemfører i dagens morgen) og
  // FUTSTAT=1: begge siders tabel pr. dato (≤ 2 dage frem) og tidsnibble
  futDue.clear();
  for (const o of g.offers) if (o.status === 'accepted' && o.cmFut && o.cmFut <= today) futDue.add(o.player);
  if (process.env.FUTSTAT) {
    const lim = addDays(today, 2), our: Record<string, number> = {}, mem: Record<string, number> = {};
    for (const o of g.offers) if (o.status === 'accepted' && o.cmFut && o.cmFut <= lim) { const k = `${o.cmFut} t${o.cmTime ?? 0}`; our[k] = (our[k] ?? 0) + 1; }
    const tm = m.u32(0xde1f54), fa = m.u32(tm + 0x920), nf = m.s32(tm + 0x928), offs = m.u32(tm);
    for (let i = 0; i < nf; i++) {
      const e = fa + 12 * i, d = dayIso(m.s16(e), m.u16(e + 2)); if (d > lim) continue;
      const k = `${d} t${m.u8(m.u32(offs + 4 * m.s32(e + 8)) + 0x30) & 0xf}`; mem[k] = (mem[k] ?? 0) + 1;
    }
    console.log(`FUTSTAT ${today} vores ${JSON.stringify(our)} oraklet ${JSON.stringify(mem)}`);
  }
  if (X44_DUMP && m.u32(0xae2d14)) for (const c of Object.values(g.clubs)) {
    if (c.nation !== eng) continue;
    const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
    const t = m.u32(0xae2d14) + 6 * m.s32(v.C + 0x245 * ix);
    x44Rows.push(['C', v.date, c.name, g.cmClubUnhappy?.[c.id] ?? -1, g.cmClubMood?.[c.id] ?? -99, m.u8(t + 5), m.s8(t + 4)]);
  }
  // ---------------- spillere
  const injBase = m.u32(0xb63d28) ? m.u32(m.u32(0xb63d28)) : 0;
  let pairedEng = 0;
  // dq-12 (7/12): originalens pensioneringsliste (PLAYER_REGEN [0xb7434c]: +4 poster à 26 bytes, +8 antal; +0 person, +0x10/+0x12 stopdato) –
  // en pensioneret spiller går dagen efter stopdatoen og står i originalen stadig som spillerpost uden kontrakt, mens vores (removePlayer) ikke
  // parres mere. Stopdatoen = sæsonopdateringen + rand(30) (cmRetire.ts dates, vores egen talrække) → «ja mod nej» for dem er tilfældige inddata
  { const PR = m.u32(0xb7434c), ra = PR ? m.u32(PR + 4) : 0; for (let i = 0, nn = PR ? m.s32(PR + 8) : 0; i < nn; i++) { const q = ra + 26 * i;
    const st = dayIso(m.s16(q + 0x10), m.u16(q + 0x12)); if (st) origRetStop.set(m.s32(q), st); } }
  for (const [mid, pid] of pair) {
    const a = v.byId.get(mid), p = g.players[pid];
    if (!a || !a.pr || !p) continue;
    // PERS_DUMP=<fil> (eco-x44): personligheden staff +0x56..+0x5d for ALLE parrede spillere (alle lande) på første billede, begge sider
    if (PERS_DUMP && days.length === 1) persRows.push([pid, PERS8.map((kk) => p.attrs[ATTRS.indexOf(kk as never)] ?? -1), [0, 1, 2, 3, 4, 5, 6, 7].map((j) => m.s8(a.st + 0x56 + j))]);
    const mClub = clubName(v, a.clubAdr), oClub = g.clubs[p.club]?.name ?? '';
    const mNat = a.clubAdr ? str(m, m.u32(a.clubAdr + 0x53) + 4, 51) : '';
    // FOREIGN=1: kun spillerne i klubber uden for England (baggrundslandene – Europas modstandere)
    if (process.env.FOREIGN ? !p.club || engClub(p.club) || mNat === 'England' || !mNat : !(engClub(p.club) || mNat === 'England')) continue;
    pairedEng++;
    const lab = (e: string) => () => `${p.first} ${p.last} (${oClub || '-'}): ${e}`;
    const row = rowOf(v, mid), k = contractAt(v, m.s32(row)), kl = contractAt(v, m.s32(row + 4));
    if (DUMP && days.length === 1) {
      const rec = injBase ? injBase + 31 * mid : 0, c0 = p.contract;
      dumpRows.push({ pid, mid, name: `${p.first} ${p.last}`, club: oClub, mClub, league: g.clubs[p.club]?.league, ca: p.ca, mca: m.s16(a.pr + 5), pa: p.pa, mpa: m.s16(a.pr + 7),
        joined: p.joined ?? p.cmJoined, mJoined: dayIso(m.s16(a.st + 0x3e), m.u16(a.st + 0x40)), age: p.dob,
        ss: p.cmStaffState ?? 0, mss: m.u8(row + 0xa), row: Array.from({ length: 79 }, (_, i) => m.u8(row + i)),
        wage: c0 ? Math.round(c0.wage * GBP) : null, mwage: k ? m.s32(k + 0xc) : null, bon: c0?.cmBonusGbp ?? null, mbon: k ? [m.s32(k + 0x10), m.s32(k + 0x14), m.s32(k + 0x18)] : null,
        st: statusCode(p), mst: k ? m.u8(k + 0x4f) >> 4 : null, b4e: p.cmContract?.b4e, mb4e: k ? m.u8(k + 0x4e) : null, b3d: p.cmContract?.b3d, mb3d: k ? m.s8(k + 0x3d) : null,
        value: Math.round(p.value * GBP), mvalue: m.s32(a.st + 0x52), inj: p.cmFit?.inj ?? null, minj: rec ? m.s32(rec + 0xe) : null, minjRec: rec ? Array.from({ length: 31 }, (_, i) => m.u8(rec + i)) : null, fit: p.cmFit ?? null,
        loan: p.loan ?? null, mloan: !!kl, dbw: +(rowById.get(p.id)?.[W_IX] ?? 0), mpos: Array.from({ length: 7 }, (_, i) => m.s8(a.pr + 0xf + i)), mk: k ? Array.from({ length: 80 }, (_, i) => m.u8(k + i)) : null, P: p });
    }
    chk('spiller: klub (staff +0x39 = den nuværende, også lejeklubben)', mClub === oClub, lab(`${oClub || '-'} mod ${mClub || '-'}`));
    // inddata, databasen ikke har (originalen trækker dem med tilfældige tal ved indlæsningen): sammenlignes kun som fordeling
    const r = w.ratings[p.id] as undefined | { ca: number; pa: number; tf?: unknown; paRaw?: number; rep?: number[]; rd?: number; feet?: number[]; pos?: number[]; attrs: number[] };
    const dbCa = !!r && r.ca > 1 && !r.tf, dbPa = !!r && r.paRaw === undefined, dbRep = !!r?.rep && r.rep.every((x) => x > 0);
    const dbRow = rowById.get(p.id), dbWage = dbRow ? +(dbRow[W_IX] ?? 0) > 0 : false, dbExp = dbRow ? !!dbRow[C_IX] : false;
    const dbAttrs = !!r && !r.attrs.some((x, i) => x === 0 && i < 36);
    // dq-05 (6/12): en manglende fod (0) trækkes med rand(rand(20)) + 1 (cmFeet 0x5374f4), og den svage fod indgår i sub_538ec0's afbalancering af de interne
    const dbFeet = !!r?.feet && r.feet.every((x) => x >= 1 && x <= 20);
    // dq-07 (6/12): målmænd (GK 20) med Jumping < 8 får rand(6) + 5 i 0x537bb0 – også når intet mangler (playerInit.ts fillMissing); Jumping
    // indgår i sub_538ec0's afbalancering af de interne. Og en skade ved spilstarten (Pratt 14/7: oraklet skadet, acceleration −1) er tilfældig
    const gkJump = !!r && !((r.pos?.[0] ?? 0) >= 15 && r.attrs[ATTRS.indexOf('jumping')] < 8);
    const tag = (known: boolean) => (known ? '' : ' [tilfældige inddata]');
    chk('spiller: udlejet (række +4 ≥ 0)', !!kl === !!p.loan, lab(`${p.loan ? 'leje' : '-'} mod ${kl ? 'leje' : '-'}`));
    if (process.env.LOAN_DUMP && (kl || p.loan)) {
      const lg = (cid?: number) => (cid ? g.clubs[cid]?.league ?? '' : '');
      const oFrom = k ? (m.s32(k + 4) >= 0 ? clubName(v, v.C + 0x245 * m.s32(k + 4)) : '') : '', oTo = kl && m.s32(kl + 4) >= 0 ? clubName(v, v.C + 0x245 * m.s32(kl + 4)) : '';
      lRows.push({ d: v.date, name: `${p.first} ${p.last}`, yob: a.yob, ca: [p.ca, m.s16(a.pr + 5)],
        o: p.loan ? { from: g.clubs[p.loan.from]?.name, fl: lg(p.loan.from), tl: lg(p.club), until: p.loan.until } : null,
        m: kl ? { from: oFrom, fl: lg(ourClubByName.get(oFrom)), tl: lg(ourClubByName.get(oTo)), start: dayIso(m.s16(kl + 0x25), m.u16(kl + 0x27)), until: dayIso(m.s16(kl + 0x2d), m.u16(kl + 0x2f)) } : null });
    }
    if (kl && p.loan) { const ln = m.s32(kl + 4) >= 0 ? clubName(v, v.C + 0x245 * m.s32(kl + 4)) : ''; chk('spiller: lejeklub', ln === oClub, lab(`${oClub} mod ${ln}`)); }
    const c = p.contract;
    const oRet = !k && !!c && (origRetStop.get(mid) ?? '9999') < days[days.length - 1];
    chk('kontrakt: findes' + (oRet ? ', pensioneret i originalen [tilfældige inddata]' : ''), !!k === !!c, lab(`${c ? 'ja' : 'nej'} mod ${k ? 'ja' : 'nej'}`));
    // FINDES_DUMP=<fil> (dq-12): de spillere, hvor kun den ene side har en kontrakt – retning, klubber, udløb (vores/oraklets), databasens udløb
    if (FINDES_DUMP && !!k !== !!c) findesRows.push({ d: days[days.length - 1], name: `${p.first} ${p.last}`, pid, dir: c ? 'ja' : 'nej', oc: oClub, mc: mClub,
      lg: g.clubs[p.club]?.league ?? '', oe: c?.expires.slice(0, 10) ?? null, me: k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : null, db: rowById.get(p.id)?.[C_IX] ?? null,
      os: c?.cmStart ?? null, ot: c?.cmType ?? null, ob4f: p.cmContract?.b4f ?? null, tl: !!p.listed, age: p.dob.slice(0, 4),
      // originalens historik (TRANSFER_MANAGER +0x862, 37 bytes) for spilleren i sæsonen: [art, dato, fra, til] – hvornår/hvordan han blev klubløs
      mh: (() => { const tA = m.u32(0xde1f54), ar = m.u32(tA + 0x862), out: unknown[] = []; for (let i = 0, nn = m.s32(tA + 0x86a); i < nn; i++) { const r = ar + 37 * i;
        if (m.s32(r) !== mid) continue; const fr = m.s32(r + 0x14), to = m.s32(r + 0x10);
        out.push([m.u8(r + 0x1c), dayIso(m.s16(r + 0x1d), m.s16(r + 0x1f)), fr >= 0 ? str(m, v.C + 0x245 * fr + 4, 51) : '-', to >= 0 ? str(m, v.C + 0x245 * to + 4, 51) : '-']); } return out; })(),
      ohist: (p.moves ?? []).filter((mv) => mv.date >= '2001-07-14').map((mv) => [mv.date, mv.from, mv.to, mv.fee]) });
    if (k && c) {
      const wm = m.s32(k + 0xc), wo = Math.round(c.wage * GBP);
      // dq-21 (8/12): REL_DBG=navn,navn – trupplanens fritstillingsinddata (0x83da02–0x83db5c) begge sider: værdi +0x52, ugeløn, udløb, type +0x35, +0x3d
      if (process.env.REL_DBG && process.env.REL_DBG.split(',').includes(p.last)) console.log(`    [rel] ${days[days.length - 1]} ${p.last} ${mClub} værdi ${Math.round(p.value * GBP)}/${m.s32(a.st + 0x52)} løn ${wo}/${wm} udløb ${c.expires.slice(0, 10)}/${dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f))} type ${c.cmType ?? 2}/${m.u8(k + 0x35) & 0x3f} b3d ${p.cmContract?.b3d}/${m.s8(k + 0x3d)} b4e ${p.cmContract?.b4e}/${m.u8(k + 0x4e)} alder ${p.dob.slice(0, 4)}`);
      if (CON_DUMP) conRows.push({ d: days[days.length - 1], pid, mid, sc: m.s32(0xae2364), oc: oClub, mc: mClub, wo, wm, ob: c.cmBonusGbp ?? null, mb: [m.s32(k + 0x10), m.s32(k + 0x14), m.s32(k + 0x18)],
        os: c.cmStart ?? null, ms: dayIso(m.s16(k + 0x25), m.u16(k + 0x27)), oe: c.expires.slice(0, 10), me: dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), ot: c.cmType ?? 2, mt: m.u8(k + 0x35) & 0x3f });
      chk('kontrakt: ugeløn (£)' + tag(dbWage), wo === wm, lab(`${wo} mod ${wm}`));
      dist('kontrakt: ugeløn (£)', wo, wm);
      const exp = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f));
      chk('kontrakt: udløb' + tag(dbExp), c.expires.slice(0, 10) === exp, lab(`${c.expires.slice(0, 10)} mod ${exp}`));
      if (dbExp) conDist(pid, c.expires.slice(0, 10), exp, oClub, mClub);
      chk('kontrakt: type (+0x35)', (c.cmType ?? 2) === (m.u8(k + 0x35) & 0x3f), lab(`${c.cmType ?? 2} mod ${m.u8(k + 0x35) & 0x3f}`));
      chk('kontrakt: trupstatus (+0x4f høj nibble)' + (/^H/.test(g.clubs[p.club]?.league ?? 'H') ? ' [klub uden for ligaerne]' : ''), statusCode(p) === (m.u8(k + 0x4f) >> 4), lab(`${statusCode(p)} mod ${m.u8(k + 0x4f) >> 4}`));
      const b4e = m.u8(k + 0x4e);
      // spillets kontraktbyte (cmContract.b4e) mod hukommelsens: bit 1 = klubbens transferliste (0x842320; 0x5444a0 – Player.listed), bit 8 =
      // spillerens transferønske (0x4d8610; 0x544520 tester 1|8 = "transfer listed by request"), bit 2 = lejelisten
      const ob4e = p.cmContract?.b4e ?? (p.listed ? 1 : 0);
      chk('transferstatus: transferlistet af klubben (+0x4e bit 1)', !!(ob4e & 1) === !!(b4e & 1), lab(`${!!(ob4e & 1)} mod ${!!(b4e & 1)}`));
      chk('transferstatus: transferønske (+0x4e bit 8)', !!(ob4e & 8) === !!(b4e & 8), lab(`${!!(ob4e & 8)} mod ${!!(b4e & 8)}`));
      chk('transferstatus: lejelistet (+0x4e bit 2)', !!p.loanListed === !!(b4e & 2), lab(`${!!p.loanListed} mod ${!!(b4e & 2)}`));
      dist('transferstatus: andel transferlistet (bit 1|8)', ob4e & 9 ? 1 : 0, b4e & 9 ? 1 : 0);
      dist('transferstatus: andel listet af klubben (bit 1)', ob4e & 1 ? 1 : 0, b4e & 1 ? 1 : 0);
      dist('transferstatus: andel transferønske (bit 8)', ob4e & 8 ? 1 : 0, b4e & 8 ? 1 : 0);
      dist('transferstatus: andel lejelistet', p.loanListed ? 1 : 0, b4e & 2 ? 1 : 0);
      chk('kontrakt: tællere +0x44 (tilfredshed)', (p.cmContract?.b44 ?? 0) === m.s8(k + 0x44), lab(`${p.cmContract?.b44} mod ${m.s8(k + 0x44)}`));
      // dq-01 (6/12): +0x44 flyttes af tilfældige hændelser (kampens rand(21 − Ambition) < 4 → ±3, 0x4cb0a0/0x4cb250, 0x5d188f's tilbud/klager,
      // medierne) med vores egen talrække – hvem der rammes, er tilfældigt; gennemsnit og andelen ≠ 0 er fordelingen, der skal ramme oraklets.
      // Billederne på kampdage er skæve (oraklets billede har dagens kampe, vores ikke – 14/7 Intertoto Villa/Newcastle +0x3f 10 → 11; 11/8
      // Football League: andel ≠ 0 0,69 mod 0,90). OFFSET=6 STEP=14 = fredagsbilleder. 3 frø 6/12 (fredage): andelen ens, men gns. vores
      // +1,7–2,8 over oraklet fra 17/8 i alle frø (oraklets frøspredning ±0,6), allerede +1,4 i opstarten 20/7 → 3/8 – ikke støj, årsag ikke fundet.
      if (ST_DUMP) stRows.push([days[days.length - 1], pid, oClub, mClub, statusCode(p), m.u8(k + 0x4f) >> 4, p.dob, p.loan ? 1 : 0, kl ? 1 : 0, p.joined ?? p.cmJoined ?? '', dayIso(m.s16(a.st + 0x3e), m.u16(a.st + 0x40)), p.cmContract?.b4e ?? 0, m.u8(k + 0x4e), g.clubs[p.club]?.league ?? '', p.ca, m.s16(a.pr + 5), p.cmFit ? s16x(p.cmFit.fat) : null, injBase ? m.s16(injBase + 31 * mid + 0xc) : null, p.cmContract?.b3d ?? null, m.s8(k + 0x3d)]);
      if (X44_DUMP) { const o = p.cmContract; x44Rows.push([days[days.length - 1], pid, oClub, mClub, o?.b44 ?? 0, o?.b3e ?? 0, o?.b3f ?? 0, o?.b3d ?? 0, m.s8(k + 0x44), m.u8(k + 0x3e), m.u8(k + 0x3f), m.s8(k + 0x3d), (o?.b4f ?? 0) >> 4, m.u8(k + 0x4f) >> 4, o?.b45 ?? 0, m.u32(k + 0x45), p.attrs[ATTRS.indexOf('professionalism' as never)] ?? -1, m.s8(a.st + 0x5b), m.u8(k + 0x4e), p.cmContract?.b4e ?? -1,
        PERS8.map((kk) => p.attrs[ATTRS.indexOf(kk as never)] ?? -1), [0, 1, 2, 3, 4, 5, 6, 7].map((j) => m.s8(a.st + 0x56 + j))]); }
      dist('kontrakt: tilfredshed +0x44 (gns.)', p.cmContract?.b44 ?? 0, m.s8(k + 0x44));
      dist('kontrakt: tilfredshed +0x44 (andel ≠ 0)', (p.cmContract?.b44 ?? 0) ? 1 : 0, m.s8(k + 0x44) ? 1 : 0);
      if (HS_DUMP) { const at = (kk: string) => p.attrs[ATTRS.indexOf(kk as never)] ?? -1;
        hsRows.push([days[days.length - 1], pid, oClub, mClub, g.clubs[p.club]?.nation ?? -1, p.nation, p.cmNation2 ?? -1, c.cmStart ?? p.joined ?? p.cmJoined ?? null,
          dayIso(m.s16(k + 0x25), m.u16(k + 0x27)), (p.cmContract?.b45 ?? 0) & 0x20000 ? 1 : 0, m.u32(k + 0x45) & 0x20000 ? 1 : 0,
          [at('adaptability'), at('loyalty'), at('professionalism')], [m.s8(a.st + 0x56), m.s8(a.st + 0x59), m.s8(a.st + 0x5b), m.s8(a.st + 0x18)], p.dob, (p.cmContract?.b4f ?? 0) & 15, m.u8(k + 0x4f) & 15]); }
      chk('kontrakt: flag +0x45', (p.cmContract?.b45 ?? 0) === m.u32(k + 0x45), lab(`${(p.cmContract?.b45 ?? 0).toString(16)} mod ${m.u32(k + 0x45).toString(16)}`));
      // dq-19 (6/12): +0x45's 0x10 sættes næsten kun af R4 0x5d1327 (trupstatus 7 over 21 år, ikke listet, rand(20) = 0 pr. dag) – hvem, er vores
      // talrække, og hvem der HAR trupstatus 7, er dq-03 (+0x4f afviger fra spilstart: 379 mod 432 dag 1). Andelen med 0x10 blandt spillere med
      // trupstatus 7 hos begge er derfor portens fordeling; bit, vi aldrig sætter (0x20/0x100/0x200/0x20000/0x400000/0x20000000 – ikke porterede
      // klager), tælles for sig.
      { const o45 = p.cmContract?.b45 ?? 0, m45 = m.u32(k + 0x45);
        const o7 = statusCode(p) === 7, m7 = (m.u8(k + 0x4f) >> 4) === 7;
        dist('kontrakt: flag +0x45 ≠ 0 (andel)', o45 ? 1 : 0, m45 ? 1 : 0);
        dist('kontrakt: trupstatus 7 (andel)', o7 ? 1 : 0, m7 ? 1 : 0);
        if (o7 && m7) dist('kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)', o45 & 0x10 ? 1 : 0, m45 & 0x10 ? 1 : 0);
        const NP = 0x20 | 0x100 | 0x200 | 0x20000 | 0x400000 | 0x20000000 | 0x40000000 | 0x80000000;
        dist('kontrakt: flag +0x45 ikke porterede bit (andel)', o45 & NP ? 1 : 0, m45 & NP ? 1 : 0);
        // pr. bit (6/12: 0x20/0x20000 = hjemve/tilpasning 0x5d304e, cmHomesick.ts)
        // 0x5d6aa0's anden vej (cmLate.ts): klagerne 0x8000 / 0x30000 / 0x7800 hos spillere med Professionalism < 10
        if (DQ23_DUMP && Math.round(p.attrs[ATTRS.indexOf('professionalism' as never)] || 10) < 10 && ((o45 | m45) & 0x3f800)) dq23Rows.push([days[days.length - 1], pid, oClub, mClub, o45 & 0x3f800, m45 & 0x3f800, p.attrs[ATTRS.indexOf('professionalism' as never)], `${p.first} ${p.last}`]);
        if (Math.round(p.attrs[ATTRS.indexOf('professionalism' as never)] || 10) < 10) dist('kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰)', o45 & 0x3f800 ? 1000 : 0, m45 & 0x3f800 ? 1000 : 0);
        // 0x20000000/0x40000000/0x80000000 = 0x758200 (cmSaleUpset.ts)
        for (const b of [0x20, 0x100, 0x200, 0x20000, 0x400000, 0x20000000, 0x40000000, 0x80000000]) dist(`kontrakt: flag +0x45 bit 0x${(b >>> 0).toString(16)} (‰)`, (o45 >>> 0) & b ? 1000 : 0, (m45 >>> 0) & b ? 1000 : 0); }
      // bonusserne +0x10/+0x14/+0x18 (−1 = ingen) – 0x4ca6d0 betaler dem efter kampen (Finance::add_bonus 0x599960)
      const ob = c.cmBonusGbp ?? [-1, -1, -1], mb = [m.s32(k + 0x10), m.s32(k + 0x14), m.s32(k + 0x18)];
      ['mål', 'assist', 'clean sheet'].forEach((nm, i) => {
        const o = ob[i] > 0 ? ob[i] : 0, t = mb[i] > 0 ? mb[i] : 0;
        if (!o && !t) return;
        chk(`kontrakt: ${nm}bonus (+0x${(0x10 + 4 * i).toString(16)})`, o === t, lab(`${o} mod ${t}`));
        dist(`kontrakt: ${nm}bonus (£, andel med)`, o ? 1 : 0, t ? 1 : 0);
        dist(`kontrakt: ${nm}bonus (£)`, o, t);
      });
    }
    // evner
    const pr = a.pr;
    chk('spiller: CA' + tag(dbCa), p.ca === m.s16(pr + 5), lab(`${p.ca} mod ${m.s16(pr + 5)}`));
    dist('spiller: CA', p.ca, m.s16(pr + 5));
    chk('spiller: PA' + tag(dbPa), p.pa === m.s16(pr + 7), lab(`${p.pa} mod ${m.s16(pr + 7)}`));
    // dq-11 (6/12): PA ved spilstart trækkes om for alle (0x53621b paSwap 1/2000·1/750·1/100; under 25 år 1/25 ny PA 0x536a19) med vores egen
    // talrække – hvem der rammes, er tilfældigt; andelen med PA ≠ databasens er fordelingen, der skal ramme oraklets (3 frø 6/12: ~1,2 %/~5 % over/under 25)
    if (dbPa) dist('spiller: PA ≠ databasens (andel)', p.pa !== r!.pa ? 1 : 0, m.s16(pr + 7) !== r!.pa ? 1 : 0);
    if (p.cmInt) {
      const bad = INT_OFFS.map((o, i) => (p.cmInt![i] === m.s8(pr + o) ? -1 : i)).filter((i) => i >= 0);
      dist('spiller: interne egenskaber, gns. |forskel| pr. egenskab' + tag(dbAttrs && dbCa), INT_OFFS.reduce((t, o, i) => t + Math.abs(p.cmInt![i] - m.s8(pr + o)), 0) / 18, 0);
      chk('spiller: 18 interne egenskaber ens' + tag(dbAttrs && dbCa && dbFeet && gkJump), !bad.length, lab(bad.slice(0, 3).map((i) => `${INTRINSIC_KEYS[i]} ${p.cmInt![i]}/${m.s8(pr + INT_OFFS[i])}`).join(' ')));
    }
    let dBad = '';
    for (const [key, f] of Object.entries(DIRECT)) { if (!f || INTERNAL.has(key)) continue; const ki = ATTRS.indexOf(key as never); if (ki < 0) continue; const mv = m.s8(pr + recOff(f)); if (process.env.ATTRDUMP && !attrDumpDone) attrDump.push([p.id, `${p.first} ${p.last}`, key, r ? r.attrs[ki] : -1, Math.round(p.attrs[ki]), mv, r?.ca ?? -1, p.ca, m.s16(pr + 5), (!!r && !r.attrs.some((x) => x === 0) && dbCa) ? 1 : 0, JSON.stringify(r?.attrs ?? [])]); if (Math.round(p.attrs[ki]) !== mv && !dBad) dBad = `${key} ${Math.round(p.attrs[ki])}/${mv}`; }
    // dq-05 (6/12): de skjulte (indeks ≥ 36: importantMatches, injuryProneness, dirtiness …) med 0 i databasen og spillere uden CA (1) trækkes
    // med rand ved indlæsningen – dag 1's afvigelser hos «kendte» spillere var netop dem
    const dbAll = !!r && !r.attrs.some((x) => x === 0) && dbCa;
    const injAny = !!p.cmFit?.inj || (!!injBase && m.s32(injBase + 31 * mid + 0xe) !== -1);
    chk('spiller: direkte egenskaber ens' + tag(dbAll && gkJump && !injAny), !dBad, lab(dBad));
    devDist(pid, mid, a.yob, p.ca, m.s16(pr + 5), ATTRS.map((key, ki) => { const f = DIRECT[key]; return f && !INTERNAL.has(key) ? [Math.round(p.attrs[ki]), m.s8(pr + recOff(f))] : null; })
      .filter((x): x is number[] => !!x), p.cmInt ? INT_OFFS.map((o, i) => [p.cmInt![i], m.s8(pr + o)]) : []);
    // rep-avg (8/12): RDUMP=<fil> – pr. spiller og billede: kategori 2 (kampe, karaktersum, minutter) vores/orakel + inddata (CA, moral, kondition)
    if (process.env.RDUMP) { const PS = m.u32(0xb74350), pn = m.s32(pr); let o2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      if (PS && pn >= 0 && pn < m.s32(0xae236c)) { const ix = m.s32(m.u32(PS + 0x30) + 39 * pn + 4); if (ix >= 0) { const r = m.u32(PS + 4) + 32 * ix; o2 = [m.u8(r), m.u16(r + 0xe), m.u16(r + 0x1c), ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 13].map((j) => m.u8(r + j))]; } }
      const e = (p as any).cmStats?.[2]; const ib = injBase ? injBase + 31 * mid : 0;
      rRows.push({ d: v.date, pid, club: oClub, mClub, lg: g.clubs[p.club]?.league, ca: [p.ca, m.s16(pr + 5)], mor: [p.morale, m.s8(pr + 0x45)],
        fit: [p.cmFit?.f ?? -1, ib ? m.u16(ib + 8) : -1], mc: [p.cmFit?.mc ?? -1, ib ? m.u16(ib + 0xa) : -1], u2: e ? [e[0], e[14], e[21], ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 13].map((j) => e[j])] : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], o2, pos: p.pos });
    }
    chk('spiller: moral (+0x45)', Math.round(p.morale) === m.s8(pr + 0x45), lab(`${p.morale} mod ${m.s8(pr + 0x45)}`));
    dist('spiller: moral (+0x45)', p.morale, m.s8(pr + 0x45));
    if (p.cmStaffState !== undefined) chk('spiller: indkøringsbyte (række +0xa)', p.cmStaffState === m.u8(row + 0xa), lab(`${p.cmStaffState} mod ${m.u8(row + 0xa)}`));
    // byten drives af rand pr. ferie-/skadedag og dag (0x62c680/0x62d250/0x5ce2d0) – originalens globale rand-strøm kan ikke ramme samme spiller,
    // så den enkelte værdi er støj; fordelingen er målet (dq-02, 6/12: dag 1 gns. 9,56 mod 9,69, sd 7,08 mod 7,13)
    dist('spiller: indkøringsbyte (række +0xa)', p.cmStaffState ?? 0, m.u8(row + 0xa));
    if (p.cmRepMem) {
      const rm = [m.u16(pr + 9), m.u16(pr + 0xb), m.u16(pr + 0xd)], ro = p.cmRepMem.map((x) => Math.round(x * 50));
      chk('spiller: omdømme (+9/+0xb/+0xd)' + tag(dbRep), ro.every((x, i) => x === rm[i]), lab(`${ro} mod ${rm}`));
      dist('spiller: omdømme aktuel (+0xb)', ro[1], rm[1]);
    }
    const mv = m.s32(a.st + 0x52);
    if (mv > 0 && p.club) { chk('spiller: værdi ±10 % (staff +0x52)' + tag(dbCa && dbPa && dbRep && !r?.rd), near(p.value * GBP, mv, 0.10), lab(`${Math.round(p.value * GBP)} mod ${mv}`)); dist('spiller: værdi (£)', p.value * GBP, mv); }
    if (injBase && p.cmFit) {
      const rec = injBase + 31 * mid;
      chk('kondition: Fitness (Injury +8)' + tag(dbAttrs), p.cmFit.f === m.u16(rec + 8), lab(`${p.cmFit.f} mod ${m.u16(rec + 8)}`));
      dist('kondition: Fitness (Injury +8)', p.cmFit.f, m.u16(rec + 8));
      chk('kondition: kampkondition (Injury +0xa)', p.cmFit.mc === m.u16(rec + 0xa), lab(`${p.cmFit.mc} mod ${m.u16(rec + 0xa)}`));
      dist('kondition: kampkondition (Injury +0xa)', p.cmFit.mc, m.u16(rec + 0xa));
      if (process.env.KDUMP) kRows.push({ d: v.date, pid, name: `${p.first} ${p.last}`, club: oClub, lg: g.clubs[p.club]?.league, ours: [p.cmFit.f, p.cmFit.mc], orc: [m.u16(rec + 8), m.u16(rec + 0xa)], mor: [p.morale, m.s8(pr + 0x45)], ca: [p.ca, m.s16(pr + 5)] });
      const injM = m.s32(rec + 0xe) !== -1;
      chk('skade: skadet (Injury +0xe ≠ −1)', injM === !!p.cmFit.inj, lab(`${p.cmFit.inj ? `type ${p.cmFit.inj.t}` : '-'} mod ${injM ? 'skadet' : '-'}`));
      dist('skade: andel skadede', p.cmFit.inj ? 1 : 0, injM ? 1 : 0);
    }
  }
  dist('spiller: parrede (engelske klubber)', pairedEng, pairedEng);
  {
    let ol = 0, ml = 0;
    for (const [mid, pid] of pair) { const p = g.players[pid], a = v.byId.get(mid); if (!p || !a?.pr) continue; if (p.loan && engClub(p.loan.from)) ol++; const kl = contractAt(v, m.s32(rowOf(v, mid) + 4)); if (kl && engIx0(v, m.s32(contractAt(v, m.s32(rowOf(v, mid))) + 4))) ml++; }
    dist('spiller: udlejede fra engelske klubber (antal)', ol, ml);
  }
  if (process.env.DEBUG_CLUB && days.length === 1) {
    const cid = ourClubByName.get(process.env.DEBUG_CLUB)!, ix = v.clubByName.get(process.env.DEBUG_CLUB)!;
    const memIds = new Set(v.people.filter((a) => a.pr && clubIdx(v, a.clubAdr) === ix).map((a) => a.id));
    const back = new Map([...pair].map(([a, b]) => [b, a]));
    for (const p of Object.values(g.players)) if (!p.virtual && p.club === cid && !memIds.has(back.get(p.id) ?? -1)) console.log(`    [klub] kun hos os: ${p.first} ${p.last} ${p.dob} CA ${p.ca}${back.has(p.id) ? ` (orig.: ${clubName(v, v.byId.get(back.get(p.id)!)!.clubAdr) || 'klubløs'})` : ' (ikke parret)'}`);
    for (const id of memIds) if (!pair.has(id) || g.players[pair.get(id)!].club !== cid) { const a = v.byId.get(id)!; console.log(`    [klub] kun i originalen: ${a.first} ${a.last} ${a.dobIso}${pair.has(id) ? ` (vores: ${g.clubs[g.players[pair.get(id)!].club]?.name ?? 'klubløs'})` : ' (ikke parret)'}`); }
  }
  // SQUAD_DIFF=1: pr. dag – spillere i engelske ligaklubber kun hos os / kun i originalen, grupperet efter årsag
  if (process.env.SQUAD_DIFF) {
    const back = new Map([...pair].map(([a, b]) => [b, a]));
    const cnt = new Map<string, number>(); const ex = new Map<string, string[]>();
    const add = (k: string, e: string) => { cnt.set(k, (cnt.get(k) ?? 0) + 1); const l = ex.get(k) ?? ex.set(k, []).get(k)!; if (l.length < 4) l.push(e); };
    let nOurs = 0, nMem = 0, nCl = 0, plO = 0, plM = 0, plN = 0;
    for (const c of Object.values(g.clubs)) {
      if (c.nation !== eng || /^H/.test(c.league)) continue;
      const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
      nCl++;
      const memIds = new Set(v.people.filter((a) => a.pr && clubIdx(v, a.clubAdr) === ix).map((a) => a.id));
      nMem += memIds.size;
      if (c.league === PL_COMP) { plN++; plM += memIds.size; plO += Object.values(g.players).filter((p) => !p.virtual && p.club === c.id).length; }
      for (const p of Object.values(g.players)) {
        if (p.virtual || p.club !== c.id) continue;
        nOurs++;
        const mid = back.get(p.id);
        if (mid !== undefined && memIds.has(mid)) continue;
        const mv = (p.moves ?? []).length ? 'flyttet hos os' : p.club === initClub.get(p.id) ? 'i databasens klub' : 'ny klub uden move';
        const age = (+v.date.slice(0, 4)) - +p.dob.slice(0, 4);
        const tag = `${p.loan ? 'lejet ind' : ''}${p.injury ? ' skadet' : ''}${age < 18 ? ' u18' : ''}`;
        const where = mid === undefined ? (initClub.has(p.id) ? 'ikke parret' : 'nyskabt hos os') : (v.byId.get(mid)!.clubAdr ? 'orig. i anden klub' : 'orig. klubløs');
        add(`HOS OS: ${where} / ${mv}${tag ? ' /' + tag : ''}`, `${c.name}: ${p.first} ${p.last} ${p.dob} CA${p.ca}${mid !== undefined ? ' → ' + (clubName(v, v.byId.get(mid)!.clubAdr) || '-') : ''}`);
      }
      for (const id of memIds) {
        const pid = pair.get(id);
        if (pid !== undefined && g.players[pid]?.club === c.id) continue;
        const a = v.byId.get(id)!, p = pid !== undefined ? g.players[pid] : undefined;
        const where = pid === undefined ? 'ikke parret' : !p ? 'væk hos os' : p.club ? (engClub(p.club) ? 'vores: anden engelsk klub' : 'vores: udenlandsk/ikke-liga klub') : 'vores: klubløs';
        const mv = p ? ((p.moves ?? []).length ? 'flyttet hos os' : p.club === initClub.get(p.id) ? 'i databasens klub' : 'andet') : '';
        add(`KUN ORIG: ${where}${mv ? ' / ' + mv : ''}`, `${c.name}: ${a.first} ${a.last} ${a.dobIso}${p ? ' (vores ' + (g.clubs[p.club]?.name ?? '-') + ')' : ''}`);
      }
    }
    if (v.date === (process.env.SQUAD_PICK ?? '2001-08-17')) {
      let tc = 0, tn = 0;
      for (const c of Object.values(g.clubs)) {
        if (c.league !== PL_COMP) continue;
        const sq = Object.values(g.players).filter((p) => !p.virtual && p.club === c.id);
        const age = (p: Player) => +v.date.slice(0, 4) - +p.dob.slice(0, 4) - (p.dob.slice(5) > v.date.slice(5) ? 1 : 0);
        const nxt = addDays(v.date, 1);
        const ok = sq.filter((p) => !p.injury && !(p.banned > 0) && (g.cmPickNt !== 1 || age(p) >= 16) && !intlHooks.ntAway?.(p, c.id, nxt));
        const nt = sq.filter((p) => intlHooks.ntAway?.(p, c.id, nxt)).map((p) => p.last);
        if (nt.length) console.log(`  [PICK-NT] ${c.name}: ${nt.join(',')}`);
        tc += ok.length; tn++;
        const ex = sq.filter((p) => !ok.includes(p)).map((p) => `${p.last} ${p.injury ? 'skadet' : ''}${p.banned > 0 ? 'udelukket' + p.banned : ''}`);
        const u16 = sq.filter((p) => age(p) < 16).map((p) => p.last);
        console.log(`  [PICK] ${c.name}: trup ${sq.length}, kand ${ok.length}; ude: ${ex.join('; ')} | u16: ${u16.join(',')}`);
      }
      console.log(`  [PICK] I ALT kand ${(tc / tn).toFixed(2)}/klub`);
    }
    console.log(`\n[SQUAD_DIFF ${v.date}] ${nCl} klubber: vores ${nOurs} (${(nOurs / nCl).toFixed(2)}/klub), orig ${nMem} (${(nMem / nCl).toFixed(2)}/klub); Premier ${plN}: vores ${(plO / plN).toFixed(2)}/klub, orig ${(plM / plN).toFixed(2)}/klub`);
    for (const [k, n] of [...cnt].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)} ${k}   e.g. ${ex.get(k)!.join(' | ')}`);
  }
  if (INJ) {
    const base = m0(v), dnT = dayNum(v.date);
    const doy = (iso: string) => (Date.parse(iso + 'T00:00:00Z') - Date.UTC(+iso.slice(0, 4), 0, 1)) / 86400000;
    const tot = { pl: 0, n: 0, oR: 0, o2: 0, o1: 0, mR: 0, m2: 0, m1: 0, oNew: 0, mNew: 0, eN: 0, eo2: 0, em2: 0, eo1: 0, em1: 0, eoR: 0, emR: 0 };
    const back = new Map([...pair].map(([a, b]) => [b, a]));
    const newT: string[] = [];
    for (const c of Object.values(g.clubs)) {
      if (c.nation !== eng || /^H/.test(c.league)) continue;
      const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
      const isPl = c.league === PL_COMP;
      let oR = 0, o2 = 0, o1 = 0, mR = 0, m2 = 0, m1 = 0;
      for (const a of v.people) {
        if (!a.pr || clubIdx(v, a.clubAdr) !== ix) continue;
        const k = v.m.s32(base.rec + 31 * a.id + 0xe); if (k === -1) continue;
        mR++;
        const r = base.inj + 48 * k, y = v.m.u16(r + 0x22), d0 = v.m.u16(r + 0x20);
        const D = Math.round((Date.parse(v.date + 'T00:00:00Z') - Date.UTC(y, 0, 1 + d0)) / 86400000);
        const w28 = v.m.s16(r + 0x28), w2a = v.m.s16(r + 0x2a);
        if (D < w2a) m2++; else if (D < w28) m1++;
        if (D === 0) { tot.mNew++; newT.push(`O t${v.m.u8(r)} ${w2a}/${w28}`); }
        void doy;
      }
      for (const p of Object.values(g.players)) {
        if (p.virtual || p.club !== c.id) continue;
        const e = p.cmFit?.inj; if (!e) continue;
        oR++;
        const D = dnT - e.d;
        if (D < e.w2a) o2++; else if (D < e.w28) o1++;
        if (D === 0) tot.oNew++;
      }
      tot.eN++; tot.eo2 += o2; tot.em2 += m2; tot.eo1 += o1; tot.em1 += m1; tot.eoR += oR; tot.emR += mR;
      if (isPl) { tot.pl++; tot.oR += oR; tot.o2 += o2; tot.o1 += o1; tot.mR += mR; tot.m2 += m2; tot.m1 += m1; }
    }
    void back;
    const f = (x: number, n: number) => (x / n).toFixed(2);
    console.log(`[INJ ${v.date}] PL ${tot.pl}: skadet(2) vores ${f(tot.o2, tot.pl)} orig ${f(tot.m2, tot.pl)} · genoptr.(1) ${f(tot.o1, tot.pl)}/${f(tot.m1, tot.pl)} · rå +0xe ${f(tot.oR, tot.pl)}/${f(tot.mR, tot.pl)} | ENG ${tot.eN}: (2) ${f(tot.eo2, tot.eN)}/${f(tot.em2, tot.eN)} (1) ${f(tot.eo1, tot.eN)}/${f(tot.em1, tot.eN)} rå ${f(tot.eoR, tot.eN)}/${f(tot.emR, tot.eN)} | nye i dag (eng.) ${tot.oNew}/${tot.mNew}`);
    injCum.o += tot.oNew; injCum.m += tot.mNew;
    if (['2001-07-14', '2001-07-31', '2001-08-18', '2001-09-30'].includes(v.date)) {
      console.log(`  [INJ-CUM ${v.date}] nye skader (eng., dage med billede) vores ${injCum.o} orig ${injCum.m}; vores kilder (kumulativt, alle dage):`);
      for (const [k, n] of [...injNew].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`    ${String(n).padStart(4)} ${k}`);
    }
    if (process.env.INJ === '2' && newT.length) console.log(`  [INJ-NEW ${v.date}] ${newT.join(', ')}`);
  }
  // trupstørrelser og klubløse
  const memSquad = new Map<number, number>();
  let memFree = 0;
  // dq-03 (9/12): job 16 (pensioneret spiller, 0x7aace0 retire_from_playing_staff) beholder spillerposten +0x61 og står klubløs i hukommelsen,
  // hos os fjernes han (cmRetire removePlayer) – han tælles ikke som klubløs (s1 29/6-02 84 af 186, s3 30/6 88; vokser fra nov.)
  for (const a of v.people) if (a.pr) { if (a.clubAdr) memSquad.set(clubIdx(v, a.clubAdr), (memSquad.get(clubIdx(v, a.clubAdr)) ?? 0) + 1); else if (v.m.u8(a.st + 0x3d) !== 16) memFree++; }
  // dq-21 (8/12): SQDBG=1 – engelske klubber (også skjulte ligaer), hvor en af siderne har flere spillere end trupplanens fritstillingsgrænse
  // omd/500 + 25 (0x83db5c); vores tal = 0x53c590's liste (p.club eller udlejet herfra)
  if (process.env.SQDBG) for (const c of Object.values(g.clubs)) {
    if (c.nation !== eng) continue;
    const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
    const thr = Math.trunc(m.s16(v.C + 0x245 * ix + 0x80) / 500) + 25, thrU = Math.trunc(clubRepMem(g, c.id) / 500) + 25;
    const ours = Object.values(g.players).filter((p) => !p.virtual && (p.club === c.id || p.loan?.from === c.id)).length, mem = memSquad.get(ix) ?? 0;
    if (ours > thrU || mem > thr) console.log(`    [sq] ${today} ${c.name} (${c.league}) ${ours}/${mem} grænse ${thrU}/${thr}`);
  }
  // dq-buy9: SQSZ=1 – truppernes størrelse pr. liga (vores 0x53c590-liste / oraklets personer med klub), antal klubber under 25
  if (process.env.SQSZ) {
    const T: Record<string, number[]> = {};
    for (const c of Object.values(g.clubs)) {
      if (c.nation !== eng) continue;
      const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
      // kun p.club (som oraklets person +0x39): med p.loan?.from talte de udlejede dobbelt (hos moder- og lejeklubben) – runde B's fejl
      const ours = Object.values(g.players).filter((p) => !p.virtual && p.club === c.id).length, mem = memSquad.get(ix) ?? 0;
      const t = (T[String(c.league)] ??= [0, 0, 0, 0, 0]); t[0]++; t[1] += ours; t[2] += mem; if (ours < 25) t[3]++; if (mem < 25) t[4]++;
    }
    console.log(`[sqsz ${today}] ` + Object.entries(T).map(([k, t]) => `${k}:${t[0]} ${t[1]}/${t[2]} <25 ${t[3]}/${t[4]}`).join(' | '));
  }
  // dq-buy r10: HOLD=1 – trupplanens indehavere (+0x13), der siden forrige billede er forsvundet fra alle klubbens spillerpladser, efter grund
  // (klubskifte/udlejet/fri/væk, mål på en af klubbens pladser = 0x849ce0, skadet, transfer-/lejeliste +0x4e&3, andet) – begge sider, engelske klubber pr. liga
  if (process.env.HOLD) {

    const slm = m.u32(m.u32(0xde1f54) + 0x856), injB = m.u32(0xb63d28) ? m.u32(m.u32(0xb63d28)) : 0;
    const R: Record<string, Record<string, number>> = {};
    const put = (side: string, lg: string, k: string) => { const o = (R[`${side} ${lg}`] ??= {}); o[k] = (o[k] ?? 0) + 1; };
    for (const c of Object.values(g.clubs)) {
      if (c.nation !== eng) continue;
      const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
      const lg = /^H/.test(String(c.league)) ? 'NL' : String(c.league);
      // HOLDCLUB=1: 'andet' pr. klub og side + managerskifte siden forrige billede (club +0xcf / Club.manager)
      const hc = { O: 0, V: 0 }, mO = m.u32(v.C + 0x245 * ix + 0xcf), mV = c.manager ?? -1;
      // vores
      const st = g.cmPlan?.[c.id];
      if (st) {
        const sl = st.s.map(fromRow).filter((x) => x.role === 0xb);
        const cur = new Set(sl.map((x) => x.s13).filter((h) => h >= 0)), tg = new Set(sl.map((x) => x.f).filter((f) => f >= 0));
        const prev = holdPrev.get(`u${c.id}`);
        if (prev) for (const h of prev) {
          if (cur.has(h)) continue;
          const p = g.players[h];
          put('V', lg, 'tabt');
          const whyV = !p ? 'væk' : p.club !== c.id ? 'x' : tg.has(h) ? 'mål' : p.cmFit?.inj ? 'skadet' : (p.cmContract?.b4e ?? 0) & 3 ? 'liste' : 'andet';
          if (whyV === 'andet') hc.V++;
          put('V', lg, !p ? 'væk' : p.club !== c.id ? (p.loan?.from === c.id ? 'udlejet' : p.club ? 'skiftet' : 'fri') : tg.has(h) ? 'mål' : p.cmFit?.inj ? 'skadet' : (p.cmContract?.b4e ?? 0) & 3 ? 'liste' : 'andet');
        }
        for (const h of cur) if (g.players[h]?.cmFit?.inj) put('V', lg, 'skadet indehaver');
        holdPrev.set(`u${c.id}`, cur);
      }
      // oraklet
      const ent = m.u32(slm + 0xdc) + 9 * ix, base = m.u32(ent);
      if (base) {
        const cur = new Set<number>(), tg = new Set<number>();
        for (let i = 0; i < 40; i++) { const sa = base + 0x25 * i; if (m.u8(sa) !== 0xb) continue; const h = m.s32(sa + 0x13), f = m.s32(sa + 0xf); if (h >= 0) cur.add(h); if (f >= 0) tg.add(f); }
        const prev = holdPrev.get(`o${ix}`), cadr = v.C + 0x245 * ix;
        if (prev) for (const h of prev) {
          if (cur.has(h)) continue;
          const a = v.byId.get(h);
          put('O', lg, 'tabt');
          let why = 'andet';
          if (!a) why = 'væk';
          else if (a.clubAdr !== cadr) { const row = rowOf(v, h), kl = a.pr ? contractAt(v, m.s32(row + 4)) : 0; why = kl && a.clubAdr ? 'udlejet' : a.clubAdr ? 'skiftet' : 'fri'; }
          else if (tg.has(h)) why = 'mål';
          else if (injB && m.s32(injB + 31 * h + 0xe) !== -1) why = 'skadet';
          else { const k = contractAt(v, m.s32(rowOf(v, h))); if (k && m.u8(k + 0x4e) & 3) why = 'liste'; }
          put('O', lg, why);
          if (why === 'andet') hc.O++;
        }
        if (injB) for (const h of cur) if (m.s32(injB + 31 * h + 0xe) !== -1) put('O', lg, 'skadet indehaver');
        holdPrev.set(`o${ix}`, cur);
      }
      if (process.env.HOLDCLUB) {
        const pm = holdMgr.get(c.id);
        if (pm) console.log(`[holdc ${today}] ${lg} ${c.name.replace(/ /g, '_')} O ${hc.O} ${+(pm[0] !== mO)} V ${hc.V} ${+(pm[1] !== mV)}`);
        holdMgr.set(c.id, [mO, mV]);
      }
    }
    for (const k of Object.keys(R).sort()) console.log(`[hold ${today}] ${k} ` + Object.entries(R[k]).map(([a, b]) => `${a}:${b}`).join(' '));
  }
  // dq-buy r13: HDRIFT=1 – 0x6e6340's inddata pr. indehaver (+0x13) over tid, begge sider: nuværende omdømme (+0xb, flag 0x40), karaktersnit
  // kategori 6 og 1 (0x7c1e30 art 0x12, standard 6,8 – flag 0x2), kampe kat. 6, formens nibbles (0x40000), moral (0x8). Pr. liga: snit og
  // snit |Δ| siden forrige billede for samme indehaver (kun dem, der var indehaver begge gange). 'PO'/'PV' = parrede spillere i klubben på begge sider.
  if (process.env.HDRIFT) {
    const PS = m.u32(0xb74350), npl = m.s32(0xae236c), slm = m.u32(m.u32(0xde1f54) + 0x856);
    const f32 = Math.fround, s16x = (x: number) => (x << 16) >> 16;
    const avgO = (pn: number, cat: number): [number, number] => {
      if (!PS || pn < 0 || pn >= npl) return [6.8, 0];
      const ix = m.s32(m.u32(PS + 0x30) + 39 * pn + 4 * (cat - 1)); if (ix < 0) return [6.8, 0];
      const r = m.u32(PS + 4) + 32 * ix, n = m.u8(r), rt = s16x(m.u16(r + 0xe));
      return [n < 20 ? f32(((20 - n) * f32(6.8) + rt) * f32(0.05)) : f32(rt / n), n];
    };
    const formO = (pn: number) => { if (!PS || pn < 0 || pn >= npl) return 0; const b = m.u32(PS + 0x30) + 39 * pn + 0x24, x = m.u8(b) | (m.u8(b + 1) << 8) | (m.u8(b + 2) << 16); return [0, 4, 8, 12, 16].reduce((t, s) => t + ((x >>> s) & 0xf), 0); };
    const valO = (mid: number): number[] | null => { const a = v.byId.get(mid); if (!a?.pr) return null; const pr = a.pr, pn = m.s32(pr); const c6 = avgO(pn, 6), c1 = avgO(pn, 1);
      return [m.u16(pr + 0xb), c6[0], c1[0], c6[1], formO(pn), m.s8(pr + 0x45)]; };
    const valV = (pid: number): number[] | null => { const p = g.players[pid]; if (!p) return null; const e6 = p.cmStats?.[6], e1 = p.cmStats?.[1];
      const av = (e: number[] | undefined) => (!e ? 6.8 : e[0] < 20 ? f32(((20 - e[0]) * f32(6.8) + s16x(e[14])) * f32(0.05)) : f32(s16x(e[14]) / e[0]));
      const fv = p.cmForm ?? 0;
      return [Math.round((p.cmRepMem?.[1] ?? 0) * 50), av(e6), av(e1), e6?.[0] ?? 0, [0, 4, 8, 12, 16].reduce((t, s) => t + ((fv >>> s) & 0xf), 0), Math.round(p.morale)]; };
    const NV = 6, A: Record<string, { n: number; s: number[]; dn: number; d: number[] }> = {};
    const acc = (k: string, cur: number[], prev: number[] | undefined) => {
      const o = (A[k] ??= { n: 0, s: new Array(NV).fill(0), dn: 0, d: new Array(NV).fill(0) });
      o.n++; cur.forEach((x, i) => (o.s[i] += x));
      if (prev) { o.dn++; cur.forEach((x, i) => (o.d[i] += Math.abs(x - prev[i]))); }
    };
    const back = new Map([...pair].map(([a, b]) => [b, a]));
    for (const c of Object.values(g.clubs)) {
      if (c.nation !== eng || /^H/.test(String(c.league))) continue;
      const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
      const lg = String(c.league);
      const st = g.cmPlan?.[c.id];
      if (st) for (const h of new Set(st.s.map(fromRow).filter((x) => x.role === 0xb && x.s13 >= 0).map((x) => x.s13))) {
        const cur = valV(h); if (!cur) continue; const key = `V${c.id}:${h}`;
        acc(`V ${lg}`, cur, hdPrev.get(key)); hdNext.set(key, cur);
      }
      const base = m.u32(m.u32(slm + 0xdc) + 9 * ix);
      if (base) { const hs = new Set<number>(); for (let i = 0; i < 40; i++) { const sa = base + 0x25 * i; if (m.u8(sa) === 0xb && m.s32(sa + 0x13) >= 0) hs.add(m.s32(sa + 0x13)); }
        for (const h of hs) { const cur = valO(h); if (!cur) continue; const key = `O${ix}:${h}`; acc(`O ${lg}`, cur, hdPrev.get(key)); hdNext.set(key, cur); } }
      for (const p of Object.values(g.players)) {
        if (p.virtual || p.club !== c.id) continue;
        const mid = back.get(p.id); if (mid === undefined) continue; const a = v.byId.get(mid); if (!a?.pr || a.clubAdr !== v.C + 0x245 * ix) continue;
        const cv = valV(p.id), co = valO(mid); if (!cv || !co) continue;
        acc(`PV ${lg}`, cv, hdPrev.get(`PV${p.id}`)); hdNext.set(`PV${p.id}`, cv); acc(`PO ${lg}`, co, hdPrev.get(`PO${p.id}`)); hdNext.set(`PO${p.id}`, co);
      }
    }
    hdPrev.clear(); for (const [k, x] of hdNext) hdPrev.set(k, x); hdNext.clear();
    const fx = (x: number) => (Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(3));
    for (const k of Object.keys(A).sort()) { const o = A[k]; console.log(`[hdrift ${today}] ${k} n ${o.n} snit ${o.s.map((x) => fx(x / o.n)).join('/')} dn ${o.dn} |Δ| ${o.dn ? o.d.map((x) => fx(x / o.dn)).join('/') : '-'}`); }
  }
  // 30/6: spillet har kørt dagens kontraktsystemer (newDay, se hovedløkken), oraklets billede er før CONTRACT_MANAGER::daily_update – dem,
  // der blev klubløse i dagens newDay (30/6-udløbene), tælles ikke (freeBefore)
  const fb = today.endsWith('-06-30') && freeBefore && freeBefore.date < today && g.date >= today ? freeBefore : undefined;
  const freeNow = (p: Player) => !p.club && !p.virtual && (!fb || fb.ids.has(p.id) || !fb.all.has(p.id));
  dist('spiller: klubløse i hukommelsen (alle)', Object.values(g.players).filter(freeNow).length, memFree);
  // kun de spillere, originalen har i hukommelsen: klubløse ved start, i en klub i de valgte lande (eller Player.cmMem) på et billede, nyskabte.
  // Spillets spillere i de andre landes klubber findes ikke i originalen; når deres kontrakt udløber (cmExpireOutsideDaily), bliver de klubløse
  // hos os uden modstykke (30/6-02: 666 af de 993)
  for (const p of Object.values(g.players)) if (!p.virtual && (p.club ? g.activeNations?.includes(g.clubs[p.club]?.nation ?? -1) || p.cmMem === 1 : !seenFree0 || !knownIds.has(p.id))) inMem.add(p.id);
  if (!seenFree0) { for (const id of Object.keys(g.players)) knownIds.add(+id); seenFree0 = true; }
  else for (const id of Object.keys(g.players)) knownIds.add(+id);
  dist('spiller: klubløse i hukommelsen (originalens personer)', Object.values(g.players).filter((p) => freeNow(p) && inMem.has(p.id)).length, memFree);
  // ---------------- klubber
  const MM = m.u32(0xb67a44);
  for (const c of Object.values(g.clubs)) {
    if (c.nation !== eng || /^H/.test(c.league)) continue;
    const ix = v.clubByName.get(c.name); if (ix === undefined) continue;
    const adr = v.C + 0x245 * ix;
    const lab = (e: string) => () => `${c.name}: ${e}`;
    const f = m.u32(m.u32(0xae2a38)) + 0x167 * ix;
    const bal = m.u32(f) + m.s32(f + 4) * 4294967296, ob = Math.round(((finBefore && finBefore.date < today && g.date >= today ? finBefore.bal[c.id] : undefined) ?? c.balance) * GBP); // saldo før dagsskiftet som sæsonposterne (finBefore): månedsslut 1/8, ikke 31/7
    chk('økonomi: saldo ±1 %', near(ob, bal, 0.01, 1000), lab(`${ob} mod ${bal}`));
    dist('økonomi: saldo (£)', ob, bal);
    if (process.env.BALLOG) console.log(`  [bal ${today}] ${c.name}: ${ob} mod ${bal} s165 ${g.cmFin?.[c.id]?.s165} mod ${m.u8(f + 0x165)} s166 ${g.cmFin?.[c.id]?.s166} mod ${m.u8(f + 0x166)} ch ${JSON.stringify(g.cmFin?.[c.id]?.chair)} ${JSON.stringify(g.cmChair?.[c.id]?.slice(0, 2))} mod ${(() => { const p = m.u32(adr + 0xbf); const np = p ? m.u32(p + 0x69) : 0; return np ? [0x0f, 0x20, 0x16, 0x1d].map((o) => (m.u8(np + o) << 24) >> 24).join(',') : '-'; })()} plc ${g.cmFinRaw?.[c.id]?.[1]} mod ${m.u8(adr + 0x82)} b6d ${m.u8(adr + 0x6d)}`);
    { const o64 = (k: number) => m.u32(f + 0x110 + 8 * k) + m.s32(f + 0x114 + 8 * k) * 4294967296;
      salPending.push({ c: c.id, bal, tr: o64(1) - o64(0) - m.s32(f + 0x120 + 4 * 7), evt: m.s32(f + 0x120 + 4 * 13) > 250000,
        mp: Array.from({ length: 18 }, (_, i) => i < 2 ? o64(i) : m.s32(f + 0x120 + 4 * (i - 2))) }); }
    const cf = (finBefore && finBefore.date < today && g.date >= today ? finBefore.fin : g.cmFin)?.[c.id];
    if (cf) {
      chk('økonomi: ugens lønsum (fin +0xc) ±2 %', near(cf.wb, m.s32(f + 0xc), 0.02, 50), lab(`${cf.wb} mod ${m.s32(f + 0xc)}`));
      dist('økonomi: ugens lønsum (£)', cf.wb, m.s32(f + 0xc));
      // dq-26/27 (7/12): Investments = månedens PLC-post (0x59c81b, ≤ ~210k/sæson) + de sjældne store begivenheder 0x59dd40/0x59e050/0x59e5a0/0x59e940
      // (rand, hvilke klubber der rammes er tilfældigt: Reading 6,77M hos os, 0 i oraklet). Klubber med en begivenhed (> 250k hos en af dem) holdes
      // ude af fordelingerne for investments og interestOut (renten 0x59c516 af saldoen, som begivenhederne flytter)
      const evt = Math.round(cf.ty[15] ?? 0) > 250000 || m.s32(f + 0x120 + 4 * 13) > 250000;
      for (let i = 0; i < 18; i++) {
        const mo = i < 2 ? m.u32(f + 0x110 + 8 * i) + m.s32(f + 0x114 + 8 * i) * 4294967296 : m.s32(f + 0x110 + 0x10 + 4 * (i - 2));
        // dq-07 (7/12): kampenes poster (gate 0x59a* fra kampen, bonuses 0x599960 fra 0x4ca6d0) er i oraklets billede MED dagens kampe (lørdagene),
        // vores side står før dagen – sammenlignes derfor efter billedets dag (finPost, som tabelposten)
        if (FINK[i] === 'bonuses' || FINK[i] === 'gate') { finPending.push({ c: c.id, name: c.name, i, mo }); continue; }
        const oo = Math.round(cf.ty[i] ?? 0);
        if (!oo && !mo) continue;
        chk(`økonomi: sæsonpost ${FINK[i]} ±5 %`, near(oo, mo, 0.05, 100), lab(`${oo} mod ${mo}`));
        dist(`økonomi: sæsonpost ${FINK[i]} (£)`, oo, mo);
        // renterne = 0,25 % af saldoen ved månedens slutning (0x59c516) – formlen er ens (4/8-01 frø 1: renter/(0,0025·saldo) median 1,006 mod 1,005);
        // managerens klub (Arsenal på ferie) sælger tilfældigt (Vieira, dq-06/13/25) og fylder +85k af +71k i summen – fordelingen uden den (7/12)
        if ((FINK[i] === 'investments' || FINK[i] === 'interestOut') && !evt) dist(`økonomi: sæsonpost ${FINK[i]} uden klubber med begivenheder (£)`, oo, mo);
        if (FINK[i] === 'interestIn' && c.id !== g.userClub) dist('økonomi: sæsonpost interestIn uden managerens klub (£)', oo, mo);
        // dq-13 (7/12): Arsenals Vieira-salg (+34M 15–25/7) er startsæt-effekten (world uden ORACLE_KEEP) – med oraklets personsæt sælger
        // Arsenal intet (3 frø); fordelingen uden managerens klub
        if (FINK[i] === 'sold' && c.id !== g.userClub) dist('økonomi: sæsonpost sold uden managerens klub (£)', oo, mo);
        if (process.env.FINLOG && process.env.FINLOG.split(',').includes(FINK[i]) && oo !== mo) console.log(`  [fin ${today}] ${c.name} ${FINK[i]}: ${oo} mod ${mo}`);
        // dq-45: sæsonkortenes inddata (0x599a20) – kortholdere fin +0x18, uge +0x164, klub +0x73 (snit), +0x80 omdømme, 0xb67a44 +8 (tilhængere)
        if (process.env.STLOG && FINK[i] === 'seasonTickets' && (oo || mo) && MM) {
          const cr = g.cmCrowd?.[c.id];
          console.log(`  [st ${today}] ${c.name} st ${cf.st}/${m.s32(f + 0x18)} wk ${cf.wk}/${m.s8(f + 0x164)} avg ${cr?.[0]}/${m.s32(adr + 0x73)} rep ${clubRepMem(g, c.id)}/${m.s16(adr + 0x80)} sup ${g.cmBoard?.rec[c.id]?.w8 ?? g.cmSup?.[c.id]}/${m.s16(m.u32(MM) + 0x49 * ix + 8)} cap ${cr?.[5]}`);
        }
      }
    }
    // club +0x73 tilskuersnittet (cmCrowd[0]) – skrives kun ved sæsonskiftet 0x5d6280 (cmCrowdSeason.ts)
    if (g.cmCrowd?.[c.id]) dist('økonomi: sæsonpost-inddata tilskuersnit (club +0x73)', g.cmCrowd[c.id][0], m.s32(adr + 0x73));
    chk('klub: omdømme (+0x80)', (g.cmClubRep?.[c.id] ?? c.rep * 100) === m.s16(adr + 0x80), lab(`${g.cmClubRep?.[c.id]} mod ${m.s16(adr + 0x80)}`));
    // +0x80 skrives efter hver kamp (0x6d3de0, resultatet), om tirsdagen af placeringen (0x5cd423), ved klubskifter (0x8c9720, gebyret) og op/nedrykning/
    // titler – resultaterne og handlerne er vores egne, så den enkelte klubs værdi er støj; gns. ændring siden start er målet (dq-11 +0x80, 6/12)
    { const r0 = rep0[c.id] ?? c.rep * 100; dist('klub: omdømme Δ fra start', (g.cmClubRep?.[c.id] ?? c.rep * 100) - r0, m.s16(adr + 0x80) - r0); }
    // staff +0x39 = den nuværende klub (lejeklubben for de udlejede) – samme hos os: p.club
    const ours = Object.values(g.players).filter((p) => !p.virtual && p.club === c.id).length;
    chk('klub: truppens størrelse (staff +0x39)', ours === (memSquad.get(ix) ?? 0), lab(`${ours} mod ${memSquad.get(ix) ?? 0}`));
    dist('klub: truppens størrelse', ours, memSquad.get(ix) ?? 0);
    const mgrP = m.u32(adr + 0xcf), mgr = g.staff[c.manager];
    const mn = mgrP ? (str(m, m.u32(mgrP + 0xc)) || `${str(m, m.u32(mgrP + 4))} ${str(m, m.u32(mgrP + 8))}`) : '';
    const on = c.id === g.userClub ? 'Test Smoke' : mgr ? `${mgr.first} ${mgr.last}`.trim() : '';
    if (c.id !== g.userClub) {
      chk('stab: manager (club +0xcf)', on === mn.trim(), lab(`${on || '-'} mod ${mn || '-'}`));
      if (!mgr0.has(c.id)) mgr0.set(c.id, [on, mn.trim()]);
      const [o0, m0] = mgr0.get(c.id)!;
      dist('bestyrelse: andel klubber med en anden manager end ved spilstart', on !== o0 ? 1 : 0, mn.trim() !== m0 ? 1 : 0);
    }
    // Comp_Stats-rækken (0x4a4850: [comps[club+0x57 → id]+8] +0xc rækker à 0x76, +0x14 antal, række+0 = klub-id): +4 kampe, +0x72..+0x75 placeringerne
    const dv = m.u32(adr + 0x57), cp = dv ? m.u32(m.u32(0xadadfc) + 4 * m.s32(dv)) : 0, sp = cp ? m.u32(cp + 8) : 0;
    let tpost: number[][] | null = null;
    if (sp) {
      const rows = m.u32(sp + 0xc), nr = m.s32(sp + 0x14);
      let row = 0;
      for (let i = 0; i < nr && i < 200; i++) if (m.s32(rows + 0x76 * i) === m.s32(adr)) { row = rows + 0x76 * i; break; }
      // dq-30/31/32 (7/12): oraklets billede er taget EFTER dagens kampe og League::update_table_positions 0x684cd0 (vt+0x68), spillet står på
      // dagen før – på kampdage manglede vores side dagens kampe (+4) og hele ligaens nye placeringer (også for hold uden kamp: Bradford 0 mod
      // 14, 0/0 mod 1/24). Tabelposten sammenlignes derfor, når spillet har kørt billedets dag færdig (tabPost nedenfor).
      if (row && process.env.CARDROWS && today >= (process.env.CARDFROM ?? '2002-06-28')) console.log('@@CARD@@' + JSON.stringify({ c: c.name, lg: c.league, o: [m.u8(row + 0x70), m.u8(row + 0x71)], m: g.cmCompCards?.[c.league]?.m[c.id] ?? null, s: g.cmCompCards?.[c.league]?.s ?? null, season: g.season }));
      if (row) { tpost = [[], [m.u8(row + 4), m.u8(row + 0x72), m.u8(row + 0x73), m.u8(row + 0x74), m.u8(row + 0x75)]]; tabPending.push({ c: c.id, name: c.name, t: tpost }); }
      // dq-21 (9/12): ligaens egen tabel (comp +0xb1, rækker à 0x3b: +0 klub*, +0x11 kampe s8, +0x19 point s16, +0x37 status, +0x39/+0x3a
      // bedst/dårligst). +0x74/+0x75 følger kampresultaterne (dq-35): den enkelte klubs værdi sammenlignes kun, når hele ligaens kampe/point er
      // ens (tabPost); 0x684cd0 selv kontrolleres på oraklets egen tabel (tableBestWorst skal give oraklets +0x39/+0x3a for alle uafgjorte rækker)
      if (row && !oTab.has(cp)) {
        const n = m.s16(cp + 0x3e), tb = m.u32(cp + 0xb1), rows: { name: string; G: number; P: number; b: number; w: number }[] = [];
        for (let i = 0; tb && i < n && i < 40; i++) { const r = tb + 0x3b * i; rows.push({ name: str(m, m.u32(r) + 4, 51), G: m.s8(r + 0x11), P: m.s16(r + 0x19), b: m.u8(r + 0x39), w: m.u8(r + 0x3a) }); }
        oTab.set(cp, new Map(rows.map((r) => [r.name, [r.G, r.P]])));
        if (rows.length === n && n > 1) {
          const R = rows.map((r) => [1, n]);
          tableBestWorst(R, rows.map((r) => r.G), rows.map((r) => r.P), m.s16(cp + 0xa7), m.s8(cp + 0xc2), TAB_E6.has(g.leagues[c.league]?.name ?? '') ? 1 : 0);
          rows.forEach((r, i) => { if (r.b !== r.w) chk('bestyrelse: 0x684cd0 bedst/dårligst på oraklets egen tabel', R[i][0] === r.b && R[i][1] === r.w, () => `${r.name}: ${R[i][0]}/${R[i][1]} mod ${r.b}/${r.w} (${r.G} kampe, ${r.P} point)`); });
        }
      }
      if (row && tpost) tabLeague.set(c.id, oTab.get(cp)!);
    }
    if (BOARD_DUMP && MM && c.id !== g.userClub) {
      const R = g.cmBoard?.rec[c.id], rb = m.u32(MM) + 0x49 * ix;
      const mine = R ? [R.b1, R.b2, R.w6, R.w8, R.wa, R.wc, R.e, R.w10, R.w12, R.w14, R.w16, R.t2c, R.q30, R.d38] : null;
      const orac = [m.u8(rb + 1), m.u8(rb + 2), m.s16(rb + 6), m.s16(rb + 8), m.s16(rb + 0xa), m.s16(rb + 0xc), m.u16(rb + 0xe), m.s16(rb + 0x10), m.s16(rb + 0x12), m.s16(rb + 0x14), m.s16(rb + 0x16), m.s32(rb + 0x2c), m.f64(rb + 0x30), m.f64(rb + 0x38)];
      boardRows.push({ d: today, c: c.name, lg: c.league, om: on, mm: mn.trim(), o: mine, m: orac, tp: tpost });
    }
    if (MM && g.cmBoard?.rec[c.id]) {
      const R = g.cmBoard.rec[c.id], rb = m.u32(MM) + 0x49 * ix;
      for (const [nm, o, val] of [['w6 tillid', 6, R.w6], ['w8', 8, R.w8], ['wa', 0xa, R.wa], ['wc', 0xc, R.wc]] as const) {
        chk(`bestyrelse: ${nm} (+0x${o.toString(16)})`, val === m.s16(rb + o), lab(`${val} mod ${m.s16(rb + o)}`));
        dist(`bestyrelse: ${nm}`, val, m.s16(rb + o));
      }
    }
  }
  if (MM) { const vac = m.u32(MM + 8); dist('bestyrelse: ledige managerjob (alle lande)', g.cmBoard?.vac.length ?? 0, vac ? m.s16(vac) : 0); }
  // ---------------- tabel og kampprogram (Premier League, oraklets season-s1a.json)
  if (oracleSeason) {
    const iso = (y: number, d: number) => dayIso(d, y);
    // til og med D−1 på begge sider (billedet D har også dagens tidlige kampe, vores spil står ved D−1)
    // s2/s3-kørslerne (e14) har season.json med home_name/away_name = null (s3: 19 hjemmekampe med forkert navn) – navnet tages altid fra
    // oraklets klubtabel (home/away = klubindeks, C + 0x245·ix; s1: 380/380 ens). Før blev alle null-kampe ét "hold" (dq-18: mester 1071 point).
    if (!oracleNamed) { oracleNamed = true; const C0 = m.u32(0xae23b4); for (const x of oracleSeason.matches as (typeof oracleSeason.matches[number] & { home: number; away: number })[]) { x.home_name = str(m, C0 + 0x245 * x.home + 4, 51); x.away_name = str(m, C0 + 0x245 * x.away + 4, 51); } }
    const om = oracleSeason.matches.filter((x) => iso(x.year, x.day) < today);
    // vores PL-kampe gemmes løbende (sæsonskiftet fjerner sæsonens kampe fra g.fixtures)
    for (const f of Object.values(g.fixtures)) if (f.comp === PL_COMP && f.date >= start && f.date <= '2002-06-30') ourPL.set(f.id, { ...f });
    const ourF = [...ourPL.values()];
    const key = (d: string, h: string, a: string) => `${d}|${h}|${a}`;
    const ourKeys = new Map(ourF.map((f) => [key(f.date, g.clubs[f.home]?.name, g.clubs[f.away]?.name), f]));
    for (const x of om) {
      const f = ourKeys.get(key(iso(x.year, x.day), x.home_name, x.away_name));
      chk('tabel: PL-kamp på samme dato (kampprogram)', !!f, () => `${iso(x.year, x.day)} ${x.home_name}–${x.away_name} mangler hos os`);
      if (f?.result) {
        chk('tabel: PL-resultat ens', f.result.hg === x.h.goals && f.result.ag === x.a.goals, () => `${iso(x.year, x.day)} ${x.home_name}–${x.away_name} ${f.result!.hg}-${f.result!.ag} mod ${x.h.goals}-${x.a.goals}`);
        dist('tabel: PL-mål pr. kamp', f.result.hg + f.result.ag, x.h.goals + x.a.goals);
      }
    }
    const tab = (rows: { h: string; a: string; hg: number; ag: number }[]) => {
      const t = new Map<string, number>();
      for (const r of rows) { t.set(r.h, (t.get(r.h) ?? 0) + (r.hg > r.ag ? 3 : r.hg === r.ag ? 1 : 0)); t.set(r.a, (t.get(r.a) ?? 0) + (r.ag > r.hg ? 3 : r.hg === r.ag ? 1 : 0)); }
      return [...t.entries()].sort((a, b) => b[1] - a[1]);
    };
    if (days.length === snaps.length) {
      // kampprogrammet for hele sæsonen (ved det sidste billede – tv-flytningerne 0x685640 sker dagligt 4 uger frem): antal PL-kampe pr. dato
      // (datoerne er originalens skemaer; hvilke hold der mødes og hvilke kampe der flyttes til tv, trækkes med rand)
      const cnt = (xs: string[]) => xs.reduce((mp, d) => mp.set(d, (mp.get(d) ?? 0) + 1), new Map<string, number>());
      const oc = cnt(oracleSeason.matches.map((x) => iso(x.year, x.day))), uc = cnt(ourF.map((f) => f.date));
      for (const d of [...new Set([...oc.keys(), ...uc.keys()])].sort()) chk('tabel: antal PL-kampe pr. dato (hele sæsonen)', (oc.get(d) ?? 0) === (uc.get(d) ?? 0), () => `${d}: ${uc.get(d) ?? 0} mod ${oc.get(d) ?? 0}`);
      const pairs = (xs: [string, string][]) => new Set(xs.map(([h, a]) => `${h}|${a}`));
      const op = pairs(oracleSeason.matches.map((x) => [x.home_name, x.away_name])), up = pairs(ourF.map((f) => [g.clubs[f.home].name, g.clubs[f.away].name]));
      chk('tabel: samme 380 hjemme/ude-par', [...op].every((x) => up.has(x)), () => `${[...op].filter((x) => !up.has(x)).length} par mangler`);
      const wd = (d: string) => new Date(d + 'T00:00:00Z').getUTCDay();
      for (let k = 0; k < 7; k++) dist(`tabel: PL-kampe om ${['søndagen', 'mandagen', 'tirsdagen', 'onsdagen', 'torsdagen', 'fredagen', 'lørdagen'][k]} (hele sæsonen)`, ourF.filter((f) => wd(f.date) === k).length, oracleSeason.matches.filter((x) => wd(iso(x.year, x.day)) === k).length);
    }
    const ot = tab(om.map((x) => ({ h: x.home_name, a: x.away_name, hg: x.h.goals, ag: x.a.goals })));
    const ut = tab(ourF.filter((f) => f.result && f.date < today).map((f) => ({ h: g.clubs[f.home].name, a: g.clubs[f.away].name, hg: f.result!.hg, ag: f.result!.ag })));
    if (ot.length) {
      const opos = new Map(ot.map(([n], i) => [n, i + 1]));
      for (const [n, p] of ut) { const op = ot.find((x) => x[0] === n)?.[1] ?? 0; chk('tabel: PL-point ens', p === op, () => `${n} ${p} mod ${op}`); }
      dist('tabel: mesterens point', ut[0]?.[1] ?? 0, ot[0][1]);
      chk('tabel: samme førerhold', ut[0]?.[0] === ot[0][0], () => `${ut[0]?.[0]} mod ${ot[0][0]} (${opos.size} hold)`);
    }
  }
  // ---------------- transfers (TRANSFER_MANAGER +0x862, se ct-season-club.ts for felterne)
  const tmA = m.u32(0xde1f54), arr = m.u32(tmA + 0x862), nT = m.s32(tmA + 0x86a);
  const clubByName = new Map(Object.values(g.clubs).map((c) => [c.name, c] as const));
  const feeBand = (f: number) => (f < 100000 ? '<£100k' : f < 500000 ? '£100k–500k' : f < 2000000 ? '£500k–2M' : '≥£2M');
  const mvPid = new Map<object, number>();
  const iso_seen_free = { s: oSeenFree, add(x: number) { if (this.s.has(x)) return false; this.s.add(x); return true; } };
  const engIx = (ix: number) => ix >= 0 && str(m, m.u32(v.C + 0x245 * ix + 0x53) + 4, 51) === 'England';
  const memKinds: Record<string, number> = {};
  let sameDeal = 0, memPairedDeals = 0;
  const ourMoves = new Map<number, { to: number; from: number; fee: number; loan?: boolean; date: string }[]>();
  for (const p of Object.values(g.players)) for (const mv of p.moves ?? []) if (mv.date >= start && mv.date <= today) { (ourMoves.get(p.id) ?? ourMoves.set(p.id, []).get(p.id)!).push(mv); mvPid.set(mv, p.id); }
  // DEAL_DUMP=<fil> (dq-02d): alle handler fra 1/5-02 begge sider (sidste billede vinder) – [dato, art, sum, fra, til, vores spiller-id]
  if (process.env.DEAL_DUMP) {
    // dq-01 (9/12): spillerens værdi (£) ved billedet før handlen, begge sider
    const DV = ((globalThis as Record<string, unknown>).__dqDV ??= { pm: new Map<number, number>(), po: new Map<number, number>(), dm: new Map<string, number>(), dO: new Map<string, number>() }) as { pm: Map<number, number>; po: Map<number, number>; dm: Map<string, number>; dO: Map<string, number> };
    const cn = (ix: number) => (ix >= 0 ? str(m, v.C + 0x245 * ix + 4, 51) : '');
    const mem: unknown[] = [], ours: unknown[] = [];
    const from0 = process.env.DEAL_FROM || '2002-05-01'; // dq-04/05: DEAL_FROM=2001-07-14 giver hele sæsonen
    for (let i = 0; i < nT; i++) { const r = arr + 37 * i, d = dayIso(m.s16(r + 0x1d), m.s16(r + 0x1f)); if (!d || d < from0 || d > today) continue;
      const pp = g.players[pair.get(m.s32(r)) ?? -1];
      const op = v.byId.get(m.s32(r));
      mem.push([d, m.u8(r + 0x1c), m.s32(r + 0x18), cn(m.s32(r + 0x14)), cn(m.s32(r + 0x10)), pair.get(m.s32(r)) ?? -1, pp?.dob ?? '', pp?.ca ?? -1, op?.yob ?? -1, op?.pr ? m.s16(op.pr + 5) : -1, m.s32(r), engIx(m.s32(r + 0x10)) ? 1 : 0, op?.st ? m.s32(op.st + 0x52) : -1, (() => { const k = `${m.s32(r)}|${d}`; if (!DV.dm.has(k)) DV.dm.set(k, DV.pm.get(m.s32(r)) ?? -1); return DV.dm.get(k); })()]); }
    const backP = new Set(pair.values());
    for (const p of Object.values(g.players)) for (const mv of p.moves ?? []) if (mv.date >= from0 && mv.date <= today)
      ours.push([mv.date, mv.loan ? 'L' : mv.bosman ? 'B' : mv.swap ? 'S' : '', mv.fee, g.clubs[mv.from]?.name ?? '', g.clubs[mv.to]?.name ?? '', p.id, p.dob, p.ca, backP.has(p.id) ? 1 : 0, p.regen ? 1 : 0, engClub(mv.to) ? 1 : 0, Math.round(mv.fee * cmGbp(g, mv.to)), Math.round(p.value * GBP), (() => { const k = `${p.id}|${mv.date}|${mv.to}`; if (!DV.dO.has(k)) DV.dO.set(k, DV.po.get(p.id) ?? -1); return DV.dO.get(k); })()]);
    writeFileSync(process.env.DEAL_DUMP, JSON.stringify({ today, mem, ours }));
    for (const [id, a] of v.byId) if (a.st) DV.pm.set(id, m.s32(a.st + 0x52));
    for (const p of Object.values(g.players)) DV.po.set(p.id, Math.round(p.value * GBP));
  }
  for (let i = 0; i < nT; i++) {
    const r = arr + 37 * i, y = m.s16(r + 0x1f), d = dayIso(m.s16(r + 0x1d), y);
    if (!d || d < start || d > today) continue;
    // art 4 = forkontrakt-skiftet (0x8c9720 @0x8c9984–0x8c9996: kontrakttilbud med sum 0 og tidsnibble 3/4 → art 4), skrevet af samme 0x8c9720
    // som art 0 og med samme felter (+0x14 = den gamle klub, +0x10 = den nye) – ikke en lejeafslutning (før: byttet om og kaldt «leje slut i
    // historikken», mens vores forkontrakter (mv.bosman) blev talt som «køb uden sum» – dq-46/dq-49)
    const art = m.u8(r + 0x1c), from = m.s32(r + 0x14), to = m.s32(r + 0x10);
    if (!engIx(from) && !engIx(to)) continue;
    const kind = art === 0 ? (from < 0 ? 'klubløs skriver under' : m.s32(r + 0x18) > 0 ? 'køb med sum' : 'køb uden sum') : art === 2 ? 'leje' : art === 3 ? 'kontrakt udløbet (fri)' : art === 4 ? 'forkontrakt-skifte (art 4)' : `art ${art}`;
    // managerens klub (Arsenal på ferie) køber/sælger tilfældigt – holdes ude af tællingerne på begge sider (som interestIn, 0f04f395)
    const userName = g.clubs[g.userClub]?.name ?? '';
    const userDeal = (from >= 0 && str(m, v.C + 0x245 * from + 4, 51) === userName) || (to >= 0 && str(m, v.C + 0x245 * to + 4, 51) === userName);
    if (!userDeal) memKinds[kind] = (memKinds[kind] ?? 0) + 1;
    if (kind === 'kontrakt udløbet (fri)' && process.env.DEBUG_FREE && iso_seen_free.add(m.s32(r))) { const pp = g.players[pair.get(m.s32(r)) ?? -1]; console.log(`    [ofri] ${d} ${pp?.last ?? '(uparret)'} fra ${str(m, v.C + 0x245 * from + 4, 51)}`); }
    // dq-06/07 (7/12): opdeling pr. købers division og beløbsklasse (køb med sum / klubløs til en engelsk klub)
    if (!userDeal && to >= 0 && engIx(to) && (kind === 'køb med sum' || kind === 'klubløs skriver under')) {
      const cl = clubByName.get(str(m, v.C + 0x245 * to + 4, 51)); const tier = cl ? (g.leagues[cl.league]?.tier ?? '?') : '?';
      memKinds[`${kind} div ${tier}`] = (memKinds[`${kind} div ${tier}`] ?? 0) + 1;
      if (kind === 'køb med sum') { const fb = `${kind} ${feeBand(m.s32(r + 0x18))}`; memKinds[fb] = (memKinds[fb] ?? 0) + 1; }
    }
    const pid = pair.get(m.s32(r));
    if (pid !== undefined) {
      memPairedDeals++;
      const toName = to >= 0 ? str(m, v.C + 0x245 * to + 4, 51) : '';
      const ok = (ourMoves.get(pid) ?? []).some((mv) => (g.clubs[mv.to]?.name ?? '') === toName && (art === 2) === !!mv.loan);
      chk('transfers: originalens handel findes hos os (spiller → klub, leje/køb)', ok, () => { const p = g.players[pid]; return `${d} ${p?.first ?? pid} ${p?.last ?? '(væk)'} → ${toName || '-'}${art === 2 ? ' (leje)' : ''}: ${ourMoves.get(pid)?.map((mv) => `${mv.date} → ${g.clubs[mv.to]?.name ?? '-'}`).join(', ') || 'ingen'} mod ${d} → ${toName || '-'}`; });
      if (ok) sameDeal++;
      else if (process.env.DEBUG_DEALS && memPairedDeals <= 5) { const p = g.players[pid]; console.log(`    [deal] ${d} ${p.first} ${p.last}: art ${art} ${from >= 0 ? str(m, v.C + 0x245 * from + 4, 51) : '-'} → ${toName || '-'} £${m.s32(r + 0x18)}; vores: ${JSON.stringify(p.moves ?? [])} nu ${g.clubs[p.club]?.name}`); }
    }
  }
  {
    // vores handler (parret spiller, England) skal findes i originalens liste med samme modtagerklub
    const memTo = new Map<number, string[]>();
    for (let i = 0; i < nT; i++) {
      const r = arr + 37 * i, d = dayIso(m.s16(r + 0x1d), m.s16(r + 0x1f)); if (!d || d < start || d > today) continue;
      const art = m.u8(r + 0x1c); if (art === 5) continue;
      // +0x10 = den nye klub (k7-seasons.ts, målt 1/9-01 på 253/253 køb)
      const to = m.s32(r + 0x10); (memTo.get(m.s32(r)) ?? memTo.set(m.s32(r), []).get(m.s32(r))!).push(to >= 0 ? str(m, v.C + 0x245 * to + 4, 51) : '');
    }
    const back = new Map([...pair].map(([a, b]) => [b, a]));
    for (const [pid, mvs] of ourMoves) {
      const mid = back.get(pid); if (mid === undefined) continue;
      for (const mv of mvs) {
        if (!engClub(mv.from) && !engClub(mv.to)) continue;
        const toName = g.clubs[mv.to]?.name ?? '';
        chk('transfers: vores handel findes i originalen (spiller → klub)', (memTo.get(mid) ?? []).includes(toName), () => { const p = g.players[pid]; return `${mv.date} ${p.first} ${p.last} → ${toName || '-'}${mv.loan ? ' (leje)' : ''} mod ${(memTo.get(mid) ?? []).map((x) => x || '-').join(', ') || 'ingen handel'}`; });
      }
    }
  }
  const ourKinds: Record<string, number> = {};
  for (const [, mvs] of ourMoves) for (const mv of mvs) {
    if (!engClub(mv.from) && !engClub(mv.to)) continue;
    if (mv.from === g.userClub || mv.to === g.userClub) continue;
    const kind = mv.loan ? 'leje' : !mv.to ? 'kontrakt udløbet (fri)' : !mv.from ? 'klubløs skriver under' : mv.bosman ? 'forkontrakt-skifte (art 4)' : mv.fee > 0 ? 'køb med sum' : 'køb uden sum';
    // dq-21 (8/12): 30/6-billedet er taget før CONTRACT_MANAGER::daily_update (udløbene 0x8c1af0 art 3), men vi har kørt 30/6's newDay –
    // dagens fri transfers talte kun hos os (3 frø: +32/+56/+43 mod oraklets +2/+10/+0)
    if (kind === 'kontrakt udløbet (fri)' && mv.date === today && today.endsWith('-06-30')) continue;
    ourKinds[kind] = (ourKinds[kind] ?? 0) + 1;
    if (engClub(mv.to) && (kind === 'køb med sum' || kind === 'klubløs skriver under')) {
      const tier = g.leagues[g.clubs[mv.to].league]?.tier ?? '?';
      ourKinds[`${kind} div ${tier}`] = (ourKinds[`${kind} div ${tier}`] ?? 0) + 1;
      // dq-01 (9/12): vores mv.fee er i spillets valuta (€), oraklets +0x18 i £ – båndet skal tælles i £ (season.ts:626 cmGbp)
      if (kind === 'køb med sum') { const fb = `${kind} ${feeBand(Math.round(mv.fee * cmGbp(g, mv.to)))}`; ourKinds[fb] = (ourKinds[fb] ?? 0) + 1; }
    }
    if (kind === 'kontrakt udløbet (fri)' && process.env.DEBUG_FREE) console.log(`    [fri] ${mv.date} ${g.players[mvPid.get(mv)!]?.last} fra ${g.clubs[mv.from]?.name}`);
  }
  // leje slut (art 4): vores lejeaftaler noteres ikke ved afslutningen – lejerne mellem to billeder sammenlignes (en leje, der både starter og
  // slutter mellem to billeder, ses ikke)
  for (const p of Object.values(g.players)) {
    const was = loanSeen.get(p.id), now = p.loan ? `${p.loan.from}>${p.club}` : '';
    if (was && was !== now) { const [f, t] = was.split('>').map(Number); if (engClub(f) || engClub(t)) loanEnds++; }
    if (now) loanSeen.set(p.id, now); else loanSeen.delete(p.id);
  }
  if (loanEnds) ourKinds['leje slut'] = loanEnds;
  // originalens lejer slutter også midt i sæsonen (0x4c8077: lejekontraktens slutdato = i dag → end_loan 0x4d07e0, uden historikpost – art 4
  // skrives næsten kun ved sæsonslut), så de tælles som vores: lejerne (rækken +4 ≥ 0) mellem to billeder
  for (const a of v.people) {
    if (!a.pr) continue;
    const row = rowOf(v, a.id), kl = contractAt(v, m.s32(row + 4)), k = contractAt(v, m.s32(row));
    const now = kl ? `${k ? m.s32(k + 4) : -1}>${m.s32(kl + 4)}` : '';
    const was = loanSeenO.get(a.id);
    if (was && was !== now) { const [f, t] = was.split('>').map(Number); if (engIx0(v, f) || engIx0(v, t)) loanEndsO++; }
    if (now) loanSeenO.set(a.id, now); else loanSeenO.delete(a.id);
  }
  if (loanEndsO) memKinds['leje slut'] = loanEndsO;
  // art 5 = ikke-spillernes skifter (0x68f9c0 @0x690432 managerskift klub → klub, 0x8c9720 @0x8c99bf job uden spillerpost) – vores Staff.moves
  for (const s of Object.values(g.staff)) for (const mv of s.moves ?? []) {
    if (mv.date < start || mv.date > today || (!engClub(mv.from) && !engClub(mv.to))) continue;
    // som oraklets side (userDeal): menneskets klub (Arsenal på ferie) holdes ude – før talte Arsenals stabsskifter kun hos os (dq-04: 1 pr. frø)
    if (mv.from === g.userClub || mv.to === g.userClub) continue;
    ourKinds['art 5'] = (ourKinds['art 5'] ?? 0) + 1;
  }
  // ART5_DUMP=<fil> (dq-04, 9/12): art 5 begge sider (sidste billede vinder) – [dato, fra, til, sum, jobkode/rolle, brugerens klub, spillerpost, navn]
  if (process.env.ART5_DUMP) {
    const cn = (ix: number) => (ix >= 0 ? str(m, v.C + 0x245 * ix + 4, 51) : '');
    const userName = g.clubs[g.userClub]?.name ?? '';
    const mem: unknown[] = [], ours: unknown[] = [];
    for (let i = 0; i < nT; i++) {
      const r = arr + 37 * i, d = dayIso(m.s16(r + 0x1d), m.s16(r + 0x1f)); if (!d || d < start || d > today || m.u8(r + 0x1c) !== 5) continue;
      const from = m.s32(r + 0x14), to = m.s32(r + 0x10); if (!engIx(from) && !engIx(to)) continue;
      const a = v.byId.get(m.s32(r)), st = v.S + 0x6e * m.s32(r);
      mem.push([d, cn(from), cn(to), m.s32(r + 0x18), m.u8(st + 0x3d), cn(from) === userName || cn(to) === userName ? 1 : 0, a?.pr ? 1 : 0, a?.last ?? '']);
    }
    for (const s of Object.values(g.staff)) for (const mv of s.moves ?? []) {
      if (mv.date < start || mv.date > today || (!engClub(mv.from) && !engClub(mv.to))) continue;
      ours.push([mv.date, g.clubs[mv.from]?.name ?? '', g.clubs[mv.to]?.name ?? '', mv.fee, s.role, mv.from === g.userClub || mv.to === g.userClub ? 1 : 0, s.cmId !== undefined && !s.exPlayer ? 1 : 0, s.last]);
    }
    // stabens antal pr. jobkode/rolle: engelske klubber (efter division) og klubløse
    const sm: Record<string, number> = {}, so: Record<string, number> = {};
    for (const a of v.people) {
      if (!a.np) continue;
      const job = m.u8(a.st + 0x3d); if (job < 5 || job > 12) continue;
      const ix = a.clubAdr ? (a.clubAdr - v.C) / 0x245 : -1;
      const key = ix < 0 ? `ledig ${job}` : engIx(ix) ? `eng ${job} ${g.leagues[clubByName.get(cn(ix))?.league ?? '']?.tier ?? '?'}` : '';
      if (key) sm[key] = (sm[key] ?? 0) + 1;
    }
    for (const s of Object.values(g.staff)) {
      const key = !s.club ? `ledig ${s.role}` : engClub(s.club) ? `eng ${s.role} ${g.leagues[g.clubs[s.club].league]?.tier ?? '?'}` : '';
      if (key) so[key] = (so[key] ?? 0) + 1;
    }
    writeFileSync(`${process.env.ART5_DUMP}.${today}`, JSON.stringify({ today, mem, ours, sm, so }));
  }
  for (const k of new Set([...Object.keys(memKinds), ...Object.keys(ourKinds)])) dist(`transfers: ${k} (England, siden spilstart)`, ourKinds[k] ?? 0, memKinds[k] ?? 0);
  dist('transfers: originalens handler (parret spiller) også hos os', sameDeal, memPairedDeals);
}

// ------------------------------------------------------------------ nyhederne (scripts/oracle-news.ts: menneskemanagerens ring på 100 poster)
// Dagen D−1 er færdig på begge sider (billedet tages i dag D's tidspunkt 2). Sammenlignes: antal nyheder den dag, og for de typer, hvor vores
// nøgle er kendt (ORIG_NEWS_KIND), at hver nyhed findes på den anden side samme dag.
/** board.cm-nyhedernes art: params.k, ellers beskrivelsen params.bd (cmBoardGame.ts boardParams gemmer k i bd) */
const kOf = (n: { params: Record<string, string | number> }) => {
  if (n.params?.k !== undefined) return String(n.params.k);
  try { return typeof n.params?.bd === 'string' ? String(JSON.parse(n.params.bd).k ?? '') : ''; } catch { return ''; }
};
const kindRe = (pat: string) => pat.split('|').map((alt) => {
  const k = alt.match(/^([\w.]+)\(k=(\w+)\)$/);
  if (k) return (n: { key: string; params: Record<string, string | number> }) => n.key === k[1] && kOf(n) === k[2];
  if (/\(rq,rc\)$/.test(alt)) return (n: { key: string; params: Record<string, string | number> }) => n.key === 'board.cm' && (kOf(n) === 'rq' || kOf(n) === 'rc');
  const re = new RegExp('^' + alt.replace(/\{[^}]*\}/g, '@').replace(/\.N$|\.\*$|\*$/, '@').replace(/[.]/g, '\\.').replace(/@/g, '.*') + '$');
  return (n: { key: string }) => re.test(n.key);
});
const KIND = Object.entries(ORIG_NEWS_KIND).map(([t, pat]) => ({ t: +t, pat, ms: kindRe(pat) }));
const hx = (t: number) => '0x' + t.toString(16);
/** NEWS_TALLY=1: alle originalens/vores overgangsnyheder til menneskemanageren (0xfa8 / transfer.o*) samlet over kørslen (ringen dedupliceres pr. id) */
const newsTally = new Map<number, string>();
function compareNews(v: View, day: string) {
  const mine = readOracleNews(v.m).filter((x) => x.club === CLUB);
  if (process.env.NEWS_TALLY) for (const x of mine) if (x.type === 0xfa8 && !newsTally.has(x.id)) {
    const s = x.slots ?? [], pp = v.byId.get(s[0]), cn = (i: number) => (i >= 0 ? clubName(v, v.C + 0x245 * i) : '-');
    newsTally.set(x.id, `${x.date} ${pp ? `${pp.first} ${pp.last}`.trim() : s[0]} ${cn(s[5])} -> ${cn(s[4])}`);
  }
  const om = mine.filter((x) => x.date === day);
  const ours = (g.news ?? []).filter((n) => n.date.slice(0, 10) === day);
  if (process.env.NEWS_DUMP) {
    for (const x of om) console.log(`NEWS ${day} orig ${hx(x.type)}/${x.sub} scope=${x.scope} cat=${x.cat} [${(x.slots ?? []).slice(0, 6).join(',')}]`);
    for (const n of ours) console.log(`NEWS ${day} ours ${n.key} ${JSON.stringify(n.params).slice(0, 120)}`);
  }
  const tv = (xs: number[]) => [...xs.reduce((mp, t) => mp.set(t, (mp.get(t) ?? 0) + 1), new Map<number, number>())].map(([t, n]) => `${hx(t)}×${n}`).join(' ');
  chk('nyheder: antal på dagen (menneskemanageren)', om.length === ours.length, () => `${day}: ${ours.length} (${[...new Set(ours.map((n) => n.key + (kOf(n) ? `(k=${kOf(n)})` : '')))].join(' ')}) mod ${om.length} (${tv(om.map((x) => x.type))})`);
  dist('nyheder: pr. dag', ours.length, om.length);
  for (const x of om) {
    const k = KIND.find((y) => y.t === x.type);
    if (!k) continue;
    chk('nyheder: originalens nyhed (kendt type) findes hos os samme dag', ours.some((n) => k.ms.some((f) => f(n))), () => `${day} ${hx(x.type)} ${k.pat} [${(x.slots ?? []).slice(0, 4).join(',')}]: mangler hos os mod findes`);
  }
  for (const n of ours) {
    const ks = KIND.filter((y) => y.ms.some((f) => f(n)));
    if (!ks.length) continue;
    chk('nyheder: vores nyhed (kendt type) findes i originalen samme dag', om.some((x) => ks.some((y) => y.t === x.type)), () => `${day} ${n.key}${kOf(n) ? `(k=${kOf(n)})` : ''} ${JSON.stringify(n.params).slice(0, 60)}: findes mod mangler (${ks.map((y) => hx(y.t)).join('/')})`);
  }
}

// ------------------------------------------------------------------ kørslen
const t0 = Date.now();
console.log(`K2 dag-lockstep: ${worldFile} (cmTrim.pct ${w.cmTrim?.pct ?? '?'} – 0,02 = CM_DBSIZE=2), ${CLUB}, frø ${process.env.SEED ?? 1}; start ${start}`);
if (w.cmTrim && w.cmTrim.pct !== 0.02) console.log('ADVARSEL: world-filen er ikke bygget med CM_DBSIZE=2 – klubløse/trupper er ikke sammenlignelige med oraklet');
console.log(`billeder: ${snaps.map(([, d]) => d).join(', ') || '(ingen)'}${missing.length ? `; mangler: ${missing.join(', ')}` : ''}`);
const offSeen = new Map<number, { c: string; pl: number; b: number; last: string; st: string }>();
// (lukkede computerbud fjernes samme dag – derfor efter hver continueGame)
const offTick = () => { if (!process.env.OFFER_DUMP) return;
  for (const o of g.offers) if (o.cmAi && o.cmK && !o.loan && !o.seller && engClub(o.buyer)) {
    const r = offSeen.get(o.id); if (r) { r.last = g.date; r.st = o.status; } else offSeen.set(o.id, { c: o.created, pl: o.player, b: o.buyer, last: g.date, st: o.status });
  } };
for (const [, iso, load] of snaps) {
  // spillet stilles på dagen FØR billedets dag, færdigspillet: oraklets billede er taget før CONTRACT_MANAGER::daily_update på dagen (fx kører
  // 30/6's udløb først efter billedet). Dagens kampe/økonomi (tidspunkt 0–2) er dog kørt i billedet – det giver en lille skævhed på kampdage.
  // Spilstarten sammenlignes lige efter createGame (14/7, før dagen).
  const prev = new Date(Date.parse(iso) - 86400000).toISOString().slice(0, 10);
  // (efter tabelpostens dagsskifte står spillet på billedets dag + 1 før kampene – ved STEP=1 er det næste billedes dag; den spilles ikke)
  if (iso !== start) while (g.date <= prev && (g.date < prev || !g.dayDone || g.pendingFixture)) { snapFreeBefore(); const r = continueGame(); if (r?.match) quickPlayUserMatch(); offTick(); }
  // 30/6 (dq-02d, 7/12): oraklets billede indeholder forkontraktskifterne (art 4, 0x8cbbe0) dateret billedets dag, og hos os kører dagens
  // kontraktsystemer i newDay (før kampene). Spillet stilles derfor ALTID på billedets dags newDay (dagsskiftet kørt, kampene ikke) – også
  // når forrige billede ikke var tabPost (STEP=7); ved STEP=14 har tabPost fra 29/6 allerede gjort det (før læstes 30/6 en dag for sent).
  if (iso !== start && iso.endsWith('-06-30') && g.date < iso && g.dayDone && !g.pendingFixture) {
    snapFreeBefore();
    finBefore = { date: g.date, fin: structuredClone(g.cmFin), bal: Object.fromEntries(Object.values(g.clubs).map((k) => [k.id, k.balance])) };
    continueGame(() => true);
  }
  const v = scan(load());
  today = iso; days.push(iso);
  if (!pair.size) buildPairs(v);
  console.log(`  ${iso}: billedets dato ${v.date}, spillets ${g.date} (færdig); ${v.people.filter((p) => p.pr).length} spillere i hukommelsen, ${pair.size} parret (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  compareDay(v);
  // OFFER_DUMP=<fil> (dq-05b): vores kontrakttilbud (build_bid +0x2f, cmAi + cmK) til klubløse fra engelske klubber – [oprettet, spiller-id, f.,
  // køber, sidst set, status, skrev under hos køberen 0/1, køberens liga] (som scripts/dq05b-oracle-offers.ts for oraklet)
  if (process.env.OFFER_DUMP) {
    offTick();
    const rows = [...offSeen.values()].map((r) => { const p = g.players[r.pl];
      return [r.c, r.pl, p?.dob ?? '', g.clubs[r.b]?.name ?? '', r.last, r.st, (p?.moves ?? []).some((mv) => mv.to === r.b && mv.date >= r.c) ? 1 : 0, g.clubs[r.b]?.league ?? '']; });
    writeFileSync(process.env.OFFER_DUMP, JSON.stringify(rows));
  }
  if (process.env.ATTRDUMP && !attrDumpDone) { writeFileSync(process.env.ATTRDUMP, JSON.stringify(attrDump)); attrDumpDone = true; }
  compareNews(v, prev);
  // tabelposten: spil billedets dag færdig (dagens kampe) og kør dens dagsskifte (cmBoardDaily → 0x684cd0 for ligaerne med dagens resultater)
  // uden at spille næste dags kampe (pauseBefore) – begge er med i oraklets billede
  if (tabPending.length || finPending.length || salPending.length) {
    while (g.date < iso || !g.dayDone || g.pendingFixture) { snapFreeBefore(); const r = continueGame(); if (r?.match) quickPlayUserMatch(); offTick(); }
    finPost();
    finBefore = { date: g.date, fin: structuredClone(g.cmFin), bal: Object.fromEntries(Object.values(g.clubs).map((k) => [k.id, k.balance])) };
    snapFreeBefore();
    continueGame(() => true);
    tabPost();
  }
  if (process.env.CA_GROUPS) caGroups(v);
}

// CA_GROUPS=1: CA-fordelingen i hele hukommelsen (alle spillerposter mod alle vores ikke-fyldspillere – uafhængigt af parringen) og for de
// parrede efter start-CA (oraklets CA ved det første billede)
function caGroups(v: View) {
  const m = v.m, yrs = (dob: string) => (Date.parse(v.date) - Date.parse(dob)) / (365.25 * 86400000);
  const ages = [[0, 21], [21, 25], [25, 30], [30, 99]] as const, ag = (a: number) => ages.findIndex(([lo, hi]) => a >= lo && a < hi);
  const oc: number[] = [], uc: number[] = [], oa: number[][] = ages.map(() => []), ua: number[][] = ages.map(() => []);
  for (const a of v.people) if (a.pr) { const c = m.s16(a.pr + 5); oc.push(c); const i = ag(yrs(a.dobIso || `${a.yob}-07-01`)); if (i >= 0) oa[i].push(c); }
  for (const p of Object.values(g.players)) if (!p.virtual) { uc.push(p.ca); const i = ag(yrs(p.dob)); if (i >= 0 && cmInMemory(g, p)) ua[i].push(p.ca); }   // aldersgrupperne: kun hukommelsens
  const mean = (xs: number[]) => (xs.length ? xs.reduce((t, x) => t + x, 0) / xs.length : 0);
  const top = (xs: number[], k: number) => mean([...xs].sort((a, b) => b - a).slice(0, k));
  const put = (f: string, o: number, t: number) => { const byDay = dists.get(f) ?? dists.set(f, new Map()).get(f)!; byDay.set(today, { n: 1, ours: o, theirs: t }); };
  put('ca-hele: antal poster', uc.length, oc.length);
  put('ca-hele: antal i hukommelsen (cmInMemory)', Object.values(g.players).filter((p) => !p.virtual && cmInMemory(g, p)).length, oc.length);
  { const um = Object.values(g.players).filter((p) => !p.virtual && cmInMemory(g, p)).map((p) => p.ca); put('ca-hele: CA gns. i hukommelsen', mean(um), mean(oc)); put('ca-hele: CA top 100 i hukommelsen', top(um, 100), top(oc, 100)); put('ca-hele: CA top 500 i hukommelsen', top(um, 500), top(oc, 500)); }
  put('ca-hele: CA gns.', mean(uc), mean(oc));
  put('ca-hele: CA top 100', top(uc, 100), top(oc, 100));
  put('ca-hele: CA top 500', top(uc, 500), top(oc, 500));
  put('ca-hele: CA top 2000', top(uc, 2000), top(oc, 2000));
  ages.forEach(([lo, hi], i) => { put(`ca-hele: CA alder ${lo}-${hi - 1} gns.`, mean(ua[i]), mean(oa[i])); put(`ca-hele: CA alder ${lo}-${hi - 1} antal`, ua[i].length, oa[i].length); });
  const grp = [[0, 40], [40, 80], [80, 120], [120, 999]] as const;
  for (const [mid, pid] of pair) {
    const a = v.byId.get(mid), p = g.players[pid];
    if (!a || !a.pr || !p) continue;
    const c = m.s16(a.pr + 5);
    if (!startCa.has(mid)) startCa.set(mid, c);
    const s0 = startCa.get(mid)!, k = grp.findIndex(([lo, hi]) => s0 >= lo && s0 < hi);
    if (k >= 0) dist(`ca-parret: start-CA ${grp[k][0]}-${grp[k][1] - 1}`, p.ca, c);
    const i = ag(yrs(p.dob));
    if (i >= 0) dist(`ca-parret: alder ${ages[i][0]}-${ages[i][1] - 1}`, p.ca, c);
  }
}

// ------------------------------------------------------------------ rapport
// Ejeren af et felt: where.ts-søgningen (adresse/emne) for den port, der skriver feltet i originalen. Første src/-hit vises i rapporten.
const OWNER: [RegExp, string][] = [
  [/^spiller: (klub|udlejet|lejeklub)|^klub: truppens|^transfers:/, '0x8c5880'],
  [/^kontrakt: ugeløn/, '0x864550'],
  [/^kontrakt: .*bonus/, '0x4ca6d0'],
  [/^kontrakt: trupstatus|^transferstatus:/, 'cmTransferList'],
  [/^kontrakt:/, '0x4c7ac0'],
  [/^spiller: (CA|PA|18 interne|direkte)/, '0x5d38f9'],
  [/^spiller: moral/, '0x5d6d10'],
  [/^spiller: indkøringsbyte/, 'staffStateDaily'],
  [/^spiller: omdømme/, 'cmRepMem'],
  [/^spiller: værdi/, '0x4d0c60'],
  [/^(kondition|skade):/, '0x62c080'],
  [/^økonomi:/, '0x59b9c0'],
  [/^klub: omdømme/, 'cmClubRep'],
  [/^(stab|bestyrelse):/, '0x68f9c0'],
  [/^tabel: (PL-kamp på|antal PL-kampe|samme 380)/, '0x685640'],
  [/^tabel:/, '0x6b98c0'],
  [/^nyheder:/, '0x785d40'],
];
const ownerCache = new Map<string, string>();
function ownerOf(field: string): string {
  const q = OWNER.find(([re]) => re.test(field))?.[1];
  if (!q) return '?';
  if (!ownerCache.has(q)) {
    let top = '';
    try {
      const o = execFileSync('npx', ['tsx', 'scripts/where.ts', q], { encoding: 'utf8', env: { ...process.env, WHERE_MAX: '3' }, stdio: ['ignore', 'pipe', 'ignore'] });
      top = o.split('== src/')[1]?.split('\n')[1]?.match(/^(src\/[^:]+)/)?.[1] ?? '';
    } catch { /* where.ts fejlede */ }
    ownerCache.set(q, `${q}${top ? ` → ${top}` : ''}`);
  }
  return ownerCache.get(q)!;
}
// første afvigelse pr. felt (tidligste dag) og pr. område (feltets præfiks før ':'). Felter med [tilfældige inddata] afviger fra spilstarten,
// fordi originalen trækker inddataene med rand ved indlæsningen – de står for sig og tæller ikke som områdets første afvigelse.
interface First { day: string; field: string; ex: string[]; bad: number; n: number }
const firstField = new Map<string, First>();
for (const [f, byDay] of stats) for (const d of days) { const s = byDay.get(d); if (s?.bad) { firstField.set(f, { day: d, field: f, ex: s.ex, bad: s.bad, n: s.n }); break; } }
const isRandIn = (f: string) => f.includes('[tilfældige inddata]') || f.includes('[klub uden for ligaerne]');
const byDate = (a: First, b: First) => a.day.localeCompare(b.day) || b.bad / b.n - a.bad / a.n;
const firstArea = new Map<string, First>();
for (const x of [...firstField.values()].filter((x) => !isRandIn(x.field)).sort(byDate)) if (!firstArea.has(sysOf(x.field))) firstArea.set(sysOf(x.field), x);
const lines: string[] = [];
const out = (s = '') => { console.log(s); lines.push(s); };
const cell = (s: string) => s.replace(/\|/g, '/');
if (process.env.NEWS_TALLY) {
  for (const t of [...newsTally.values()].sort()) console.log(`TALLY orig ${t}`);
  for (const n of (g.news ?? []).filter((n) => /^transfer\.o(Free)?\.\d$/.test(n.key))) console.log(`TALLY ours ${n.date.slice(0, 10)} ${n.params.player} ${n.params.from || '-'} -> ${n.params.to}`);
}
if (process.env.KDUMP) writeFileSync(process.env.KDUMP, JSON.stringify(kRows));
if (process.env.RDUMP) writeFileSync(process.env.RDUMP, JSON.stringify(rRows));
if (process.env.LOAN_DUMP) writeFileSync(process.env.LOAN_DUMP, JSON.stringify(lRows));
if (DUMP) writeFileSync(DUMP, JSON.stringify(dumpRows));
if (BOARD_DUMP) writeFileSync(BOARD_DUMP, JSON.stringify(boardRows));
if (CON_DUMP) writeFileSync(CON_DUMP, JSON.stringify(conRows));
if (FINDES_DUMP) writeFileSync(FINDES_DUMP, JSON.stringify(findesRows));
if (X44_DUMP) writeFileSync(X44_DUMP, JSON.stringify(x44Rows));
if (ST_DUMP) writeFileSync(ST_DUMP, JSON.stringify(stRows));
if (PERS_DUMP) writeFileSync(PERS_DUMP, JSON.stringify(persRows));
if (HS_DUMP) writeFileSync(HS_DUMP, JSON.stringify(hsRows));
if (DQ23_DUMP) writeFileSync(DQ23_DUMP, JSON.stringify(dq23Rows));
out(`\n# Dag for dag mod originalen – ${days[0]} → ${days[days.length - 1]} (${days.length} billeder, ${CLUB}, frø 1, ${worldFile})`);
out('Eksempler: «vores mod originalen». Berørte = afvigelser/tjekket den dag. Billedet for dag D er taget før 0x4c7ac0(D, 2, 1); vores spil står ved dag D−1, færdigspillet.');
out('\n## Første afvigelse pr. område (uden felter med tilfældige inddata)');
out('| dato | område | felt | berørte | eksempel (vores mod orig.) | ejer (where.ts) |');
out('|---|---|---|---|---|---|');
for (const [a, x] of [...firstArea.entries()].sort((p, q) => byDate(p[1], q[1]))) out(`| ${x.day} | ${a} | ${cell(x.field.slice(a.length + 2))} | ${x.bad}/${x.n} | ${cell(x.ex[0] ?? '')} | ${ownerOf(x.field)} |`);
out('\n## Første afvigelse pr. felt (datoorden)');
out('| dato | felt | berørte | eksempler (vores mod orig.) | ejer |');
out('|---|---|---|---|---|');
for (const x of [...firstField.values()].sort(byDate)) out(`| ${x.day} | ${cell(x.field)} | ${x.bad}/${x.n} | ${x.ex.map(cell).join('; ')} | ${ownerOf(x.field)} |`);
const clean = [...stats.keys()].filter((f) => !firstField.has(f)).sort();
out(`\n## Ens hele vejen (${clean.length} felter)`);
for (const f of clean) { let n = 0; for (const s of stats.get(f)!.values()) n += s.n; out(`- ${f} (${n} tjek)`); }
// fordelingerne ved op til 8 jævnt fordelte dage
const sample = days.length <= 8 ? days : [...new Set(Array.from({ length: 8 }, (_, i) => days[Math.round((i * (days.length - 1)) / 7)]))];
const fmt = (x: number) => (Math.abs(x) >= 1000 ? Math.round(x).toLocaleString('da-DK') : x.toFixed(2));
out('\n## Fordelinger (gns. vores / oraklet)');
out('felt'.padEnd(54) + sample.map((d) => d.padStart(22)).join(''));
for (const [f, byDay] of [...dists.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  if (ONLY && !f.includes(ONLY)) continue;
  out(f.padEnd(54) + sample.map((d) => { const s = byDay.get(d); return (s ? `${fmt(s.ours / s.n)}/${fmt(s.theirs / s.n)}` : '-').padStart(22); }).join(''));
}
if (days.length <= 8) {
  out('\n## Afvigelser pr. felt og dag (afvigelser/tjekket)');
  out('felt'.padEnd(54) + days.map((d) => d.padStart(16)).join(''));
  for (const [f, byDay] of [...stats.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (ONLY && !f.includes(ONLY)) continue;
    out(f.padEnd(54) + days.map((d) => { const s = byDay.get(d); return (s ? `${s.bad}/${s.n}` : '-').padStart(16); }).join(''));
  }
}
if (process.env.CSTAT) for (const [d, x] of cstat) console.log(`CSTAT ${d} n=${x.n} fornyet ${x.oR}/${x.mR} gns.år ${(x.oY / (x.oR || 1)).toFixed(2)}/${(x.mY / (x.mR || 1)).toFixed(2)} 30/6 ${x.o630}/${x.m630}` +
  ['kontrakt: år til udløb (gns.)', 'kontrakt: andel udløber ved sæsonslut', 'kontrakt: andel udløber ved sæsonslut (dagens aftalte skifter gennemført)'].map((f) => { const q = dists.get(f)?.get(d); return q ? ` ${f.slice(10)} ${(q.ours / q.n).toFixed(3)}/${(q.theirs / q.n).toFixed(3)}` : ''; }).join(''));
// computerklubbernes bøder (cmLate.ts: 0x41a360 for sent / 0x41add0 dårlig form) – oraklet ~243 + 139 pr. sæson
out(`\nAI-bøder: for sent ${LATE_COUNT.late}, dårlig form ${LATE_COUNT.unfit}`);
if (process.env.DSTAT) for (const [d, st] of dstat) console.log(`DSTAT ${d} ` + [...st].sort((a, b) => a[0].localeCompare(b[0])).map(([f, q]) => `${f.slice(11)} n=${q.n} ${(q.o / q.n).toFixed(3)}/${(q.m / q.n).toFixed(3)}`).join(' | '));
if (process.env.REPORT) writeFileSync(process.env.REPORT, lines.join('\n') + '\n');
if (process.env.JSON) writeFileSync(process.env.JSON, JSON.stringify({ days, first: [...firstField.values()].sort(byDate), stats: Object.fromEntries([...stats].map(([f, m]) => [f, Object.fromEntries(m)])), dists: Object.fromEntries([...dists].map(([f, m]) => [f, Object.fromEntries(m)])) }));
if (process.env.CARDROWS) for (const [cid, e] of Object.entries(g.cmCompCards ?? {})) console.log('@@CARDCOMP@@' + JSON.stringify({ comp: g.comps[Number(cid)]?.name ?? cid, type: g.comps[Number(cid)]?.type, s: e.s, season: g.season, rows: Object.entries(e.m) }));
// JSON_STDOUT=1: samme tal som JSON=<fil>, men på stdout efter en markørlinje – så measure.mjs gemmer dem (scripts/divergence-queue.ts)
if (process.env.JSON_STDOUT) console.log('@@JSON@@' + JSON.stringify({ days, first: [...firstField.values()].sort(byDate), stats: Object.fromEntries([...stats].map(([f, m]) => [f, Object.fromEntries(m)])), dists: Object.fromEntries([...dists].map(([f, m]) => [f, Object.fromEntries(m)])) }));
console.log(`\n${((Date.now() - t0) / 1000).toFixed(0)} s`);
