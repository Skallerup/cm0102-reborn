// Automatisk opgavekø ud fra dag-for-dag-sammenligningen (ejerens beslutning 4/12).
//
//   npx tsx scripts/divergence-queue.ts [--from <measure-nøgle|fil>[,frø 2,frø 3]] [--no-where]
//
// Kører scripts/cm-day-lockstep.ts (WORLD = world bygget med CM_DBSIZE=2 i ~/.cache/cm-divergence, STEP=7 = ugentligt, JSON_STDOUT=1) mod oraklets
// dagsbilleder (~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1, nyheder via scripts/oracle-news.ts) gennem `node scripts/measure.mjs`, så den
// tunge kørsel caches (samme kode → kun én gang, ≈13 min). Uddata (tallene fra stdout efter markøren @@JSON@@) analyseres til:
//   docs/DIVERGENCE_QUEUE.md + scripts/data/divergence-queue.json
// pr. felt/område: første dag med afvigelse, ejer (klub/person fra første eksempel), størrelse (berørte, spidsandel, bias i fordelingen),
// parity.json-punkt (src/data/parity.json, nøgleord pr. felt), exe-funktioner der skriver feltet (+ første notefil/src-fil fra where.ts).
// Sorteret efter tidligste afvigelse (uge), derefter påvirkning (antal berørte × hvor længe den holder).
// STØJ (ikke opgaver): (1) felter med [tilfældige inddata]/[klub uden for ligaerne] (originalen trækker dem med rand ved indlæsningen),
// (2) felter, hvis fordeling (gns. vores/oraklet pr. billede) holder sig inden for tolerancen (6 % relativt; tællinger ≤ 3 absolut; andele ≤ 0,02) på
// ≥ 75 % af billederne – enkeltværdierne trækkes med RNG-strømmen, men fordelingen er oraklets. Tolerancen er en tilnærmelse til oraklets frøspredning
// (s1/s2/s3-billederne dækker kun ~14 dage); skærpes, når en lang orakelkørsel med flere frø findes.
import { spawnSync, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CACHE = path.join(homedir(), '.cache', 'cm-divergence');
// ORACLE_KEEP (7/12): world = præcis oraklets personsæt ved spilstart (første dagsbillede 14/7); uden den får køen startsæt-effekter (fx Arsenal sælger Vieira, dq-13).
// Dagsbillederne med hel sæson findes kun for frø 1 (s1-3.9.60-e1; s2/s3 dækker ~14 dage), så køen er én kørsel (frø 1). NO_KEEP=1 = gammel world.
const KEEP_DIR = process.env.DAYSNAP || path.join(homedir(), 'cm0102-engine', 'oracle', 'daysnap', process.env.ORACLE_OLD ? 's1-3.9.60-e1' : 's1-3.9.60-e1-keep'); // 11/12: -keep = uden Bosmans rettelser; ORACLE_OLD=1 = gammelt orakel
const NO_KEEP = !!process.env.NO_KEEP;
const WORLD = path.join(CACHE, NO_KEEP ? 'world-dbs2.json' : process.env.ORACLE_OLD ? 'world-dbs2-keep.json' : 'world-dbs2-keep2.json');
const DB = path.join(ROOT, '.orig-db', 'Original-3.9.60-Database-Swedish_fixed');
const argv = process.argv.slice(2);
const fromIx = argv.indexOf('--from');
const NOWHERE = argv.includes('--no-where');

interface Stat { n: number; bad: number; ex: string[] }
interface Dist { n: number; ours: number; theirs: number }
interface Raw { days: string[]; stats: Record<string, Record<string, Stat>>; dists: Record<string, Record<string, Dist>> }

// ------------------------------------------------------------------ kørslen (cachet af measure.mjs)
// 3 frø (7/12): hvert frø mod sine egne orakelbilleder (s1-3.9.60-e1 daglig, s2/s3-3.9.60-e14 hver 14. dag) og sit eget personsæt (ORACLE_KEEP). `--seeds 1` = kun frø 1.
const DAYSNAP_ROOT = path.join(homedir(), 'cm0102-engine', 'oracle', 'daysnap');
const SEEDS = [{ seed: 1, dir: KEEP_DIR, step: 7 }, { seed: 2, dir: path.join(DAYSNAP_ROOT, 's2-3.9.60-e14'), step: 1 }, { seed: 3, dir: path.join(DAYSNAP_ROOT, 's3-3.9.60-e14'), step: 1 }]
  .filter((x) => (argv.includes('--seeds') ? argv[argv.indexOf('--seeds') + 1].split(',').map(Number).includes(x.seed) : true));
function worldFor(sd: { seed: number; dir: string }): string {
  const w = sd.seed === 1 ? WORLD : WORLD.replace('.json', `-s${sd.seed}.json`);
  // (dq-05h) en cachet world fra før den seneste ændring af konverteren er forældet (frø 1 var bygget før dq-03 6379e9c4: positioner 0 klemt til 1)
  const conv = +execFileSync('git', ['log', '-1', '--format=%ct', '--', 'src/game/data/cm0102.ts', 'scripts/build-cm-data.mts'], { cwd: ROOT, encoding: 'utf8' }).trim() || 0;
  if (!existsSync(w) || statSync(w).mtimeMs / 1000 < conv) {
    mkdirSync(CACHE, { recursive: true });
    execFileSync('npx', ['tsx', 'scripts/build-cm-data.mts', DB, w, '2001'], { cwd: ROOT, env: { ...process.env, CM_DBSIZE: '2', ...(NO_KEEP ? {} : { ORACLE_KEEP: sd.dir }) }, stdio: 'inherit' });
  }
  return w;
}
function loadRaw1(sd: { seed: number; dir: string; step: number }): Raw {
  let out = '';
  // --from k1[,k2,k3]: measure-nøgler/filer pr. frø i SEEDS-rækkefølgen (kun frø 1, når der er én)
  const froms = fromIx >= 0 ? argv[fromIx + 1].split(',') : [];
  const fi = froms.length > 1 ? SEEDS.indexOf(sd as (typeof SEEDS)[number]) : sd.seed === 1 ? 0 : -1;
  if (fi >= 0 && froms[fi]) {
    const a = froms[fi];
    out = existsSync(a) ? readFileSync(a, 'utf8') : execFileSync('node', [path.join(ROOT, 'scripts/measure.mjs'), '--show', a], { encoding: 'utf8', maxBuffer: 1 << 30 });
  } else {
    const world = worldFor(sd);
    const r = spawnSync('node', [path.join(ROOT, 'scripts/measure.mjs'), '--', 'env', `WORLD=${world}`, `DAYSNAP=${sd.dir}`, `SEED=${sd.seed}`, `STEP=${sd.step}`, 'EX=3', 'JSON_STDOUT=1', 'npx', 'tsx', 'scripts/cm-day-lockstep.ts', '2002-06-30'],
      { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 30, stdio: ['ignore', 'pipe', 'inherit'] });
    if (r.status !== 0) throw new Error(`measure.mjs fejlede for frø ${sd.seed} (${r.status})`);
    out = r.stdout;
  }
  const line = out.split('\n').find((l) => l.startsWith('@@JSON@@'));
  if (!line) throw new Error(`ingen @@JSON@@-linje i uddata for frø ${sd.seed} (kør lockstep med JSON_STDOUT=1)`);
  return JSON.parse(line.slice(8)) as Raw;
}
let RAWS: { seed: number; raw: Raw }[] = [];
function loadRaw(): { raws: { seed: number; raw: Raw }[]; raw: Raw; ref: string } {
  const raws = SEEDS.map((sd) => ({ seed: sd.seed, raw: loadRaw1(sd) }));
  RAWS = raws;
  const head = (() => { try { return execFileSync('git', ['rev-parse', '--short', 'origin/main'], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { return '?'; } })();
  return { raws, raw: raws[0].raw, ref: head };
}

// ------------------------------------------------------------------ ejer (exe-funktioner), parity-punkt
/** feltmønster → exe-funktionerne der skriver feltet (adresse navn), nøgleord til where.ts, parity-punkter (i forrangsorden) */
const MAP: { re: RegExp; fn: string[]; q: string; parity: string[] }[] = [
  { re: /^transfers: leje|^spiller: udlejet|lejeklub/, fn: ['0x8c5880 TRANSFER_MANAGER-handlen', '0x8c0080 salg/leje'], q: '0x8c5880', parity: ['tr-loan'] },
  { re: /^transfers: klubløs|^spiller: klubløse/, fn: ['0x8c5880 TRANSFER_MANAGER-handlen', '0x7a59e0 PLAYER_REGEN'], q: '0x8c5880', parity: ['tr-pool'] },
  { re: /^transfers:|^spiller: klub|^klub: truppens/, fn: ['0x8c5880 TRANSFER_MANAGER-handlen', '0x83f3a0 målvalget'], q: '0x8c5880', parity: ['tr-target', 'tr-meas'] },
  { re: /^kontrakt: (ugeløn)/, fn: ['0x864550 kontraktens løn', '0x4c7ac0 CONTRACT_MANAGER::daily_update'], q: '0x864550', parity: ['eco-renew'] },
  { re: /^kontrakt: .*bonus/, fn: ['0x4ca6d0 bonusserne'], q: '0x4ca6d0', parity: ['eco-bonus'] },
  { re: /^kontrakt: trupstatus|^transferstatus:/, fn: ['0x4c7ac0 CONTRACT_MANAGER::daily_update', 'transferlisten'], q: 'cmTransferList', parity: ['tr-target'] },
  { re: /^kontrakt: flag \+0x45|^spiller: moral/, fn: ['0x5ce2d0 daglig (+0x45-flag)', '0x5d6d10 moral', '0x6b74a0 efter kampen'], q: '0x5d6d10', parity: ['engine-badday'] },
  { re: /^kontrakt:/, fn: ['0x4c7ac0 CONTRACT_MANAGER::daily_update'], q: '0x4c7ac0', parity: ['eco-renew'] },
  { re: /^udvikling: (CA|direkte egenskaber Σ) Δ.* (≤20|21-23)$/, fn: ['0x6dbc50 pick_team (bænken)', 'motorens indskiftninger', 'venskabskampenes indskiftninger', '0x5d38f9 udvikling (1:1, inddata A = kampe)'], q: '0x6dbc50', parity: ['engine-est'] },
  { re: /^spiller: (CA|PA|18 interne|direkte)/, fn: ['0x5d38f9 udvikling'], q: '0x5d38f9', parity: ['sel-fck', 'sel-retire'] },
  { re: /^spiller: indkøringsbyte/, fn: ['staffStateDaily'], q: 'staffStateDaily', parity: [] },
  { re: /^spiller: omdømme|^klub: omdømme/, fn: ['cmRepMem / cmClubRep (omdømme +9/+0xb/+0xd, +0x80)'], q: 'cmRepMem', parity: ['sel-rep0xd'] },
  { re: /^spiller: værdi/, fn: ['0x4d0c60 spillerværdi'], q: '0x4d0c60', parity: [] },
  { re: /^(kondition|skade):/, fn: ['0x62c080 kondition/skade', '0x62c400 skadestatus'], q: '0x62c080', parity: [] },
  { re: /^økonomi:/, fn: ['0x59b9c0 FinanceTable::daily_update'], q: '0x59b9c0', parity: ['eco-renew', 'eco-board'] },
  { re: /^bestyrelse:/, fn: ['0x68f9c0 MANAGER_MANAGER', '0x68a850 tillid'], q: '0x68f9c0', parity: ['eco-board', 'staff-jobs'] },
  { re: /^stab:/, fn: ['0x68f9c0 MANAGER_MANAGER', '0x8c9720 job'], q: '0x68f9c0', parity: ['staff-jobs', 'news-freestaff'] },
  { re: /^tabel: (PL-kamp på|antal PL-kampe|samme 380)/, fn: ['0x685640 kampprogrammet'], q: '0x685640', parity: ['cal-rng'] },
  { re: /^tabel:/, fn: ['0x6b98c0 run_match_steps', '0x685640 kampprogrammet'], q: '0x6b98c0', parity: ['cal-rng', 'engine-view'] },
  { re: /^nyheder:/, fn: ['0x785d40 deliver_to_manager'], q: '0x785d40', parity: ['news-scope', 'news-freestaff'] },
];
const mapOf = (f: string) => MAP.find((m) => m.re.test(f));
const parityData = JSON.parse(readFileSync(path.join(ROOT, 'src/data/parity.json'), 'utf8')) as { areas: { id: string; items?: { id: string; status: string; title: string }[] }[] };
const parityStatus = new Map(parityData.areas.flatMap((a) => (a.items ?? []).map((i) => [i.id, i.status] as const)));
const whereCache = new Map<string, string>();
function whereOf(q: string): string {
  if (NOWHERE) return '';
  if (!whereCache.has(q)) {
    let s = '';
    try {
      const o = execFileSync('npx', ['tsx', 'scripts/where.ts', q], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, WHERE_MAX: '3' }, stdio: ['ignore', 'pipe', 'ignore'] });
      const note = o.split('== noter')[1]?.split('\n')[1]?.match(/^(notes\/[^:]+)/)?.[1] ?? '';
      const src = o.split('== src/')[1]?.split('\n')[1]?.match(/^(src\/[^:]+)/)?.[1] ?? '';
      s = [src, note && `~/cm0102-engine/${note}`].filter(Boolean).join(' · ');
    } catch { /* where.ts fejlede */ }
    whereCache.set(q, s);
  }
  return whereCache.get(q)!;
}

// ------------------------------------------------------------------ analyse
/*  dq-05 (7/12): saldoen pr. klub og summen er tilfældige inddata – startsaldoen init_for_club 0x5961d0 (B ± rand(B/10) − rand(B/10); oraklet frø 1/2
 *  Arsenal 27,53M/25,87M) og de sjældne begivenheder 0x59dd40 … (dq-26), handlerne (hvem). Målet er driften: «saldo Δ fra start uden handler og
 *  begivenheder» (3 frø efter Europarettelsen, measure b2b611f6c95b/f74589783bcd/be23874afd2d: −2,31/−1,93, −2,37/−2,60, −2,47/−2,37 M pr. klub –
 *  blandede fortegn, oraklets egen frøspredning ±15 %) og «saldo uden for posterne» (oraklet altid 0: saldoen = posternes sum; vores ±0,2 £ afrunding) */
const RAND_FIELDS = new Set(['økonomi: saldo ±1 %', 'økonomi: saldo (£)']);
const isRandIn = (f: string) => f.includes('[tilfældige inddata]') || f.includes('[klub uden for ligaerne]') || RAND_FIELDS.has(f);
const norm = (f: string) => f.replace(/\[[^\]]*\]/g, '').replace(/±\s*[\d,.]+\s*%/g, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
/** felter, hvis fordeling har et andet navn i cm-day-lockstep.ts (norm(felt) → fordelingens nøgle). dq-06 (6/12): hvem der er skadet ved
 *  start trækkes i forkørslen 0x5cc850 (0x62b7b0 hver dag fra 1/1) med vores egen talrække – andelen skadede er oraklets (52/52 billeder) */
/*  dq-11 (6/12): PA ved spilstart (paSwap 0x53621b + under 25 år 1/25 ny PA) trækkes med vores egen talrække – andelen med PA ≠ databasens er
 *  oraklets (3 frø: over 25 år 1,20 % mod 1,24 %, under 25 år 5,53 % mod 4,89 %) */
/*  interestIn (7/12): renterne = 0,25 % af saldoen ved månedsslut (0x59c516) er ens; managerens klubs tilfældige salg (dq-06/13/25) dominerer
 *  summen – fordelingen uden managerens klub */
/*  prize Newcastle (7/12, afsluttet – støj): 0/0/30k mod oraklets 880k/605k/246k er ikke UEFA-adgangen. Oraklet (+0x1db): s1 UIC→UEFA 21/8,
 *  s2 ude af Intertoto senest 28/7 (605k = FA Cup-løb), s3 UIC→UEFA 25/8. Vores (world-dbs2, frø 1-3 til 1/9): s1 ude i semifinalen (Köln),
 *  s2/s3 vinder finalen → UEFA Cup 1. runde (0x633d40 uefaAdd) – samme rate 2/3. UEFA-andelen bogføres (s3: 1. runde vundet → 7.268 mod
 *  oraklets 7.807 i s1, puljen 3M/(8−1)/48 efter kvalifikationen). Resten = pokalresultater (LC R3-indgang for UIC-klubber ens: +0x1db ≠ −1). */
/*  dq-12 «kontrakt: findes» (7/12, afsluttet – støj): dag 1 (Taribo West ja/Alain Sutter nej) = byttede klubløse underskrifter (tr-pool);
 *  3 frø samme forløb 0 → 13-15 (okt) → 27 (jan) → 38-47 (maj) → 137-147 (30/6). 30/6 frø 2/3 (measure 22afe1bc69da/ba7412e45217): 90/95 ja,
 *  47/43 nej. «ja» (vi kontrakt, orig. klubløs) frø 2 (4f4a3c2cf043, FINDES_DUMP): 59/90 uden historikpost i originalen, 32–40 år, 58 af dem på
 *  originalens pensioneringsliste med stopdato dag 170–177 (pensioneret dagen efter) – vores stopdatoer for samme spillere dag 179–199: stopdatoen
 *  = sæsonopdateringen + rand(30) (cmRetire.ts dates) med vores egen talrække; fordelingen ens (England 2002: orig 247, dag 170–199 52/38/34/43/44/36
 *  pr. 5 dage, vores 251, 39/38/39/44/48/43). Skævheden ja ≫ nej er målingen: originalens pensionerede står stadig som spillerpost uden kontrakt,
 *  vores fjernes (removePlayer) og parres ikke mere. Resten (31 ja med fritstilling art 3/køb mod 47 nej) er fritstillingerne (tr-pool), balanceret.
 *  Udløbet 0x4c7ac0 er ikke årsagen (udløbsdatoerne er 2002–2007), og ingen datoforskydning (billedet D = før 0x4c7ac0(D), vi står ved D−1 færdig).
 *  Lockstep tagger nu «ja» for spillere på originalens pensioneringsliste med passeret stopdato som [tilfældige inddata] */

/*  dq-26/27 investments/interestOut (7/12): månedens PLC-post 0x59c81b og renten 0x59c516 er ens med exe'en (disassembleret); summen domineres af
 *  de sjældne store begivenheder 0x59dd40/0x59e050/0x59e5a0/0x59e940 (rand: hvilke klubber). 3 frø (fs: measure 7362457e42fc/58fb1e826383/
 *  21422f7684d2): begivenheder > 250k 17/22, 8/7, 7/10 (vores/oraklet); månedsposten uden dem +1,7 %, −2,8 %, −4,7 %; interestOut uden dem
 *  +1 % (frø 2), +0,2 % (frø 3) – fordelingerne uden klubber med begivenheder */
/*  dq-23 «sæsonpost investments (£)» rå sum (7/12, støj + én rettelse): +674 % 4/8 = én begivenhed (frø 1 Reading 6,74M 31/7). 26/1 summen
 *  vores/oraklet 25,7M/104M, 36,2M/36,9M, 54,4M/95,5M (3 frø, measure 359c534f5c17 m.fl.) – fortegnet skifter; uden de store ens. Overtagelsen
 *  0x59e940 disassembleret = porten. De store beløb følger formændenes np (+0x0f/+0x20/+0x16/+0x1d), som oraklet har ENS i alle 3 frø (udfyldt
 *  før frøet), vores trukket pr. frø for ~1/3 af klubberne (261 klub×frø: 87–115 forskellige) – derfor rammer oraklet de samme klubber
 *  (Sheffield United 3/3, Everton 2/3): tilfældige inddata. Rettet undervejs: +0x166 ved spilstarten = 10 for alle (+0x6d er 0 ved 0x5961d0;
 *  oraklet 92/92 i 3 frø, vores før 24 med 5/15). BALLOG=1 i lockstep viser saldo, +0x165/+0x166, formandens np, +0x82 og +0x6d pr. klub. */
/*  dq-19 (6/12): +0x45's 0x10 (R4 0x5d1327, rand(20) pr. dag) – blandt spillere med trupstatus 7 hos begge er andelen oraklets (frø 1/2 8/9:
 *  136/144 og 134/137 af ~285); resten er dq-03 (hvem der har trupstatus 7) og de ikke porterede klagebit (≈1 %, egen fordeling) */
/*  dq-41 «kontrakt: type (+0x35)» (7/12, afsluttet – støj): type 1 = udløbet (0x4c7ac0 sætter +0x35 & 0xc1 | 1 på udløbsdagen; ellers kun
 *  2 = normal, 5 = prøve, 7 = leje). Afvigelsen er altid «hvem fornyede før udløbet», ikke typen: Michael Price (Hull, databasens udløb 31/10-01,
 *  løn 0) fornyes i originalen 14/7 (frø 1), 1/9 (frø 2), 1/8 (frø 3); hos os kun i frø 3. Kontrakter med udløb 14/7–17/11 (begge sider ens 14/7):
 *  fornyet før udløbet vores 20/23, 19/23, 21/22 mod oraklets 21/23, 22/23, 19/22 (3 frø, measure f9e8fe197e74/534053bd7d33/88c613cf4fdd,
 *  CON_DUMP) – samme spillere byttes rundt fra frø til frø. Juni-spidsen (1→2 74, 2→1 55 på 30/6) er symmetrisk = fornyelsernes timing (tilbud/
 *  accept med rand), og «andel fornyet siden start» er inden for spredningen – derfor samme fordeling som «kontrakt: udløb» */
/*  dq-24/38/40/42 +0x45-bit (7/12): ryddere manglede – 0x5ce2d0 0x5cf6dc (0x40000000/0x20000000/0x80000000 aftager ugentligt) og 0x5d24b3 (0x20000
 *  ryddes ved samme kultur) porteret (g.cmFlagDecay). 3 frø efter (measure 230d9c359e79/447dd160d4ae m.fl., sæsonsnit ‰ vores/oraklet):
 *  0x80000000 0/0,012, 0/0, 0/0 (før +100 %); 0x20000000 0,36/0,44, 0,82/0,21, 0,65/0,33; 0x100 0,84/0,78, 0,82/0,00, 0,41/0,08 (oraklets egen
 *  spredning 0–0,8 – støj, 1‰ ≈ 5 spillere); 0x20000 0,70/0,51, 0,90/0,57, 1,35/0,33 – vores ~2× i alle frø: rest, sætteren 0x5d311d (cmHomesick)
 *  eller den manglende rydder 0x630ee0 @0x63108f (skadenyhed, kun mennesket) – næste spor. 0x10 se dq-19. */
/*  dq-40 +0x45 0x20000 (7/12): sætteren 0x5d304e–0x5d31c4 linje for linje = cmHomesick.ts (d, halvering, ·0,8, grænsen 50·(Prof+Loy+16)+20·(Adapt−alder)
 *  +id%200, +0x44 −5); 0x5d290f rydder ikke (kun mediehistorien 0x72c1f0), 0x630ee0 kun mennesket. HS_DUMP (3 frø, STEP=14, measure 3c6ba47ad89e
 *  m.fl.): klubbens nation +0x75 (nation.dat) passer (0 oraklets flag ved samme kultur), alder/sprognibble ens; de berettigede (anden kultur,
 *  d > grænsen) er så godt som alle spillere med tilfældig personlighed (databasens værdi uden for 1..20 → 0x535ea4): vores 9/12/16 mod
 *  oraklets 4/7/3 spillere – samme marginale fordeling og pr. tid i klubben, halen grænse < 1000 62 mod 44 (3 frø). Rest = tilfældige inddata
 *  (få spillere); næste spor, hvis det skal videre: den fælles fordeling af Adapt/Loy/Prof i 0x535ea4 (cmBoardGame.ts ~1186).
 *  Målt med rydderne 1e4808ac/d93fe203 (cmFlagDecay) – de er revertet på main (91845a28/e6394538). */
const DIST_ALIAS: Record<string, string> = { 'skade: skadet': 'skade: andel skadede', 'spiller: PA': 'spiller: PA ≠ databasens (andel)',
  'kontrakt: flag +0x45': 'kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)', 'klub: omdømme': 'klub: omdømme Δ fra start',
  'kontrakt: udløb': 'kontrakt: andel fornyet siden start (samme klub)', 'kontrakt: type': 'kontrakt: andel fornyet siden start (samme klub)',
  'spiller: 18 interne egenskaber ens': 'udvikling: andel med ændret intern egenskab',
  'spiller: direkte egenskaber ens': 'udvikling: andel med ændret direkte egenskab',
  'økonomi: sæsonpost interestIn': 'økonomi: sæsonpost interestIn uden managerens klub (£)',
  'økonomi: sæsonpost investments': 'økonomi: sæsonpost investments uden klubber med begivenheder (£)',
  'økonomi: sæsonpost interestOut': 'økonomi: sæsonpost interestOut uden klubber med begivenheder (£)',
  'økonomi: sæsonpost sold': 'økonomi: sæsonpost sold uden managerens klub (£)' };
/*  dq-05 «18 interne egenskaber ens» (6/12): dag 1's 3/227 (Mitchell, Ellender, Pinnock) har alle venstre fod 0 i databasen – cmFeet 0x5374f4 trækker
 *  den svage fod med rand(rand(20)) + 1, og sub_538ec0 lægger min(fødder)·0,75 i afbalanceringen af de interne (nu tagget [tilfældige inddata] i
 *  lockstep). Resten er udviklingen 0x5d38f9 (rand, dag = staff-id mod 365). 3 frø (measure 4d303a57b350/4f6d7ce0af97/236b402a5920) mod oraklet:
 *  andel med ændret intern egenskab 21/7 0,23/0,23/0,24 mod 0,26, 4/8 0,80 mod 0,78, 18/8 0,91–0,92 mod 0,90; Σ Δ pr. aldersgruppe inden for spredningen
 *  dq-07 «direkte egenskaber ens» (6/12): dag 1's 2/166 var Richard Williams (GK, Jumping 7: 0x537bb0 trækker rand(6) + 5 for målmænd med Jumping < 8
 *  også, når intet mangler – porteret i playerInit.ts fillMissing) og Pratt (skadet ved spilstarten i oraklet). Begge tagget [tilfældige inddata]; resten udviklingen */
/*  dq-11 +0x80 (6/12): klubomdømmet skrives efter hver kamp (0x6d3de0), om tirsdagen af placeringen (0x5cd423), ved klubskifter (0x8c9720) og
 *  op/nedrykning/titler – resultaterne og handlerne er vores egne. Gns. Δ fra start, 92 engelske ligaklubber, 3 frø mod 3 orakelfrø: 29/12 −10,0
 *  mod −10,0, 9/3 −13,3 mod −15,0, 30/6 −21,0 mod −23,3 (vores frøs sd 10,5); dagsbillederne har kun frø 1, hvis forskel er op til ±8 jul–apr
 *  (op/nedrykningen i maj ±30). Fordelinger med egen absolutte tolerance (≈ 2× vores frøspredning på gennemsnittet jul–apr): */
/*  dq-02 «kontrakt: udløb» (6/12): hvem der fornyer (0x4c7ac0-grenen trækker rand) og handlerne er tilfældige; antallet passer. Fornyede i samme
 *  klub, 3 frø mod 3 orakelfrø: 28/7 272/287, 17/11 331/349, 12/1 646/630, 30/6 914/911; længde 2,74/2,82 år; andel der udløber ved sæsonslut
 *  ens til 15/6. 30/6 (0,056 mod 0,040) er et sammenligningsartefakt: oraklets billede er taget efter dagens process_due_future_transfers
 *  0x8cbbe0 (57 aftalte skifter med dato 30/6, alle tidsnibble 4 = 0x8cf0e0: max(i dag, udløbet +0x2d)), spillet står på 29/6 – vi har 59/47/63
 *  med dato 30/6 (FUTSTAT=1). Med dem gennemført: 0,037/0,037/0,042 mod 0,039/0,042/0,039 (measure 6ec70c8ffe4d/de8d01092b3b/2e228e0fd227). */
/*  dq-17/dq-20 sold/bought (6/12): handlernes summer følger hvilke handler der sker (tr-target, tilfældigt). 3 frø mod 3 orakelfrø til 12/1-02
 *  (measure ff1e939aea6e/3212c015e2f4/a6954da3c4c6), sum over alle klubber med posten: bought 106,4/120,8/122,6 M mod 110,0/140,7/94,7 M,
 *  sold 137,9/153,0/138,6 M mod 161,6/187,9/122,1 M – oraklets egne frø spreder ±20 %, vores gennemsnit ligger inden for. Relativ tolerance 0,3.
 *  dq-18 signOn (6/12): −6 % skyldtes målingen – oraklet spiller Arsenal på ferie (oracle/README.md), cm-day-lockstep.ts kørte Arsenal som
 *  menneske uden ferie → kontraktmanageren 0x4c7ac0 forlængede ikke (0x600a50(klub, 0) = menneske), Arsenals sign-on 0 mod 8,2/8,05/8,4 M.
 *  Med ferie (HOLIDAY, standard) 3 frø mod 3 orakelfrø til 12/1-02: 85,6/90,7/90,0 M mod 90,6/92,0/87,6 M (−6/−1/+3 %, gns. −1,4 %; frø 1
 *  −4…−8 % hele efteråret mod før −10…−18 %; measure c836f00f3f2b/9b609b0a26cf/cad7be26fd48). Vores egne frø spreder 85,6–90,7 → støj,
 *  relativ tolerance 0,1 (resten = hvilke spillere fornyer/skifter, tilfældigt). */
/*  dq-13 «sæsonpost sold» (7/12): Arsenal (managerens klub på ferie) 34,0M mod 0 fra 21/7 = Vieira-salget til Barcelona (arsenal-vieira-2026-12-01.md).
 *  Ferie-svaret (cmHolidayAnswerBids → 0x8c8090) er porten; buddet kommer af startsættet: køens world (CM_DBSIZE=2, vores trim) har andre personer
 *  end oraklets hukommelse 14/7. Med ORACLE_KEEP-world (oraklets personsæt) sælger Arsenal intet til 25/8 i 3 frø (measure 136b1926dc6b/
 *  52ad2a288eb4/61cf625dbaba), og summen over alle klubber 25/8 er 57,3/54,9/35,0M mod oraklets 45,1M (frø 1); uden ORACLE_KEEP 81,9M = 47,9M + Arsenals
 *  34,0M (a5b05cacfe4e). Ingen portfejl – fordelingen uden managerens klub (rel 0,3 som sold). */
/*  dq-07 bonuses (7/12, ORACLE_KEEP-world): målingen. Oraklets lørdagsbillede har dagens kampe med (også gate: 18/8 55,8k mod 104,8k), lockstep
 *  sammenlignede før dagen. Med bonuses/gate efter billedets dag (cm-day-lockstep finPost) er bonusserne vores/orakel 3 frø (measure 563125245da2/
 *  b340664f34ba/befdc7ef258b): frø 1 27/10 8518/9183, 18/5 30209/31770; frø 2 20/10 8398/8569, 4/5 30554/30970; frø 3 8643/8132, 31380/31090 →
 *  inden for frøspredningen (oraklet selv 8132–9183). Logikken 0x4ca6d0 (mål/assist/CS×assist via 0x599960, venskab/reserve/B-hold) = cmBonusPaid/
 *  afterAppearance. NB gate efter dagen: vores +5–8 % for høj i alle 3 frø (fx 4/5 2,83M/2,59M) – egen opgave. */
/*  dq-06 +0x80 (7/12, ORACLE_KEEP-world): (1) dag 1 (Villa 7000/7002, Newcastle 7000/7001) er målingen: oraklets 14/7-billede har dagens kampe
 *  (Intertoto R3, 1. kamp – også de to klubbers spilleres moral afviger dag 1), lockstep sammenligner starten før dagen; vores egne 14/7-kampe
 *  (1-1, 0-0) flyttede ikke omdømmet (lille turneringsvægt i 0x6d3de0) → støj. (2) apr–jun-svingene i gns. er ±500 op/nedrykning (0x869480/
 *  0x86a1c0) og 350/750 pokal/Europa – hvilken uge resultaterne afgør det, tilfældigt. (3) MEN dec–mar er biasen reel, 3 frø mod 3 orakelfrø
 *  (measure 877015f8ddef/f085eeb930ec/f41e38292e97), gns. Δ vores/orakel 26/1: −7,6/−15,8, −5,7/−13,0, −7,5/−11,7; 23/3: −7,3/−14,3,
 *  −9,8/−15,9, −7,6/−12,3. Spor: spillets karaktersnit [0xb74350]+0x10/+0x18 (d = holdsnit − snit i 0x6d3de0) er lavere hos os – frø 1 8/9
 *  6,885 mod 6,935, 26/1 6,909 mod 6,939 (antal ens: 49413 mod 49295; measure 4b084e0c1b56). Tilvæksten aug–sep 6,89 mod 6,97, okt–dec 6,91
 *  mod 6,95. Et ensartet lavere niveau går ud i d; snittet må derfor have en anden sammensætning (hvilke kampe tæller med og deres
 *  karakterer) – næste skridt: split vores +0x10/+0x18-tilvækst pr. kamptype (liga/pokal/Europa/reserve/venskab) og sammenlign de engelske
 *  ligakampes karakterer med oraklets (kampmotoren, engine-view). 14/7: oraklet lægger 49 karakterer i +0x10 og 312 i +0x20 (quick), vi 207/104.
 *  (4, 7/12 forts.) Klassificeringen er IKKE årsagen: dag for dag (vores dag X = oraklets billede X+1) er antallet i +0x10 og +0x20 ens
 *  (PL-dage 936/909, 1168/1177, 1008/992 …; frem til 8/9 12324/12019 og 20865/18585), og 207/104 ovenfor var en forskudt dato. Forskellen er
 *  karakterniveauet: snittet pr. ligadag i +0x10 er ens på 1. spilledag (11/8: 6,965 mod 6,967) og glider så ned hos os (18/8 6,94/6,98,
 *  21/8 6,92/7,01, 27/8 6,88/6,98, 1/9 6,77/6,90). PlayerStats kategori 2 pr. division 8/9 (vores/orakel): Prem 6,99/7,05, Div1 6,93/7,01,
 *  Div2 6,98/6,98, Div3 6,84/6,90 – og også baggrundsligaerne (hurtigkampen 0x6beeb0, −2-kampe) er ~0,08 lavere. Fælles for fuld og hurtig
 *  motor og først efter 1. spilledag → en tilstand, der udvikler sig fra kamp til kamp (kamp-CA/kondition/moral/form eller klubomdømmet i
 *  hurtigkampens 0x6c04c3-faktor), ikke karakterreglen 0x7c0d70 (+0x35 i begge snit, kontrolleret i exe'en). Fordelingerne af moral/
 *  kondition/kampkondition er inden for spredningen for ALLE spillere – næste: samme fordeling kun for de engelske ligaspillere uge for uge,
 *  og fnreplay af én PL-kamp 18/8 (karaktererne pr. spiller). Scripts: ~/cm0102-engine/notes/rep-avg/ (tmp-dayavg.ts, tmp-ops.ts, tmp-oclub.ts).
 *  (5, 7/12 3. agent; frø 1, KDUMP med mor/ca, measure ff6b65e313f7 engelske + bd1b08c32e84 udlandet, tmp-statsum.ts = PlayerStats kat 2):
 *  - Kondition/fitness/CA/moral hos de engelske spillere UDELUKKET: justeret for datoen (vores X+1 = orakel X) er kampkonditionen i PL ~+100
 *    højere hos os og moralen ~+0,3 højere, fitness og CA ens – det ville hæve karaktererne, ikke sænke dem.
 *  - Klubomdømmet +0x80 i 0x6c04c3-faktoren UDELUKKET: ens 11/8 (gns. |Δ| 3–5; ENG 2122/2123, andre 2548/2548).
 *  - Kat 2 er ens på første ligadag både England (4/8 7,441/7,429) og baggrund (7,156/7,150) – ikke niveau, men drift; 11/8 England 7,235/7,253,
 *    baggrund 7,125/7,182; 8/9 England 7,134/7,191, baggrund 7,097/7,161.
 *  - England scorer færre mål efter 1. dag (8/9 mål pr. kamp 0,105/0,112, holdets mål 1,26/1,35 pr. spillerkamp); baggrunden scorer FLERE
 *    (1,10/1,07) men får lavere karakterer – målene forklarer det ikke. Hurtigkampen giver færre straffe (+4: 0,001/0,004) og røde kort
 *    (+0xc: 0,005/0,013).
 *  - Udlandets (parrede) spilleres moral +0x45 står stille hos os fra august (11,7) mens oraklets stiger (12,2) – modsat England.
 *  Næste: kampens inddata, der udvikler sig fra kamp til kamp og ikke er i dagsbillederne: formens nibbles (+0x24..+0x26 → motorens form/
 *  formRoll), indkøringsbyten (række +0xa, trækkes fra kamp-CA'en i 0x6ec010), kontraktens +0x45-flag (samspillet 0x6bbbff, dq-12/24/38/42)
 *  og at sub_6ec010 ikke regnes igen efter moralændringer i kampen (gridMatch.ts recompute, *afvigelse*). Optag 0x6ec010 (fnreplay) 18/8. */
/*  dq-18/dq-21 «udvikling: CA Δ fra start» (7/12): 0x5d38f9 kører på dag = staff-id mod 365 (+120/+240) – vores id ≠ originalens, så juli
 *  (21/7: 0,03 mod 0,07, ~5 % udviklet) er støj. 3 frø mod s1/s2/s3 (STEP=14 DSTAT=1; measure 0a2fef9b693e/bd6275b16f09 + 7546fde6), vores/orakel:
 *  17/11 (alle udviklet én gang) 24-29 −0,31/−0,28 −0,19/−0,13 −0,21/−0,32; 26/1 −0,46/−0,48 −0,40/−0,25 −0,51/−0,59 → støj (tol 0,2 ≈ 2× frøspredning).
 *  21-23 og ≤20 er IKKE støj: 26/1 21-23 0,99/1,40 0,66/0,97 1,04/1,20 (−25 %), ≤20 2,45/2,72 2,61/2,90 2,52/2,86 (−11 %), alle frø lavere.
 *  Ikke udviklingskoden (1:1 mod dv-sporet), men dens inddata: de unges kampe (K7l, notes/agent-notes/agent-a6a09cb43c1b2a5b4.md – unge skiftes
 *  for sjældent ind, venskabskampenes indskiftninger halveret, færre pokalkampe → A = 0 → D = −1,125) – MAP peger dér hen.
 *  Opfølgning 7/12 (k7-devx, 3 frø, England div 1–4; scratchpad-analyser an6–an12): K7l-sporet er udtømt – IKKE kampene:
 *  (1) reserve/venskabsoptrædener 6/10→26/1 pr. division ens (±5 %, begge fortegn) → antallet af reservekampe (0x7e6380/0x7e6ba0) OK;
 *  (2) pr. CA-rang i klubben er reserveoptrædenerne ens (r1-11 2,00/1,95, r15-17 4,76/4,75, r21-24 6,45/6,03, r31+ 1,43/1,63) – "randspillerne
 *  8,2 mod 5,6" var en grupperingsartefakt (grupperet efter kat.6, som rotationen fordeler anderledes) → udelukkelsen 0x6dc5b4 er ikke årsagen;
 *  (3) snitkarakter kat.1/kat.6, træthed (0x62c3d0 > 750 / < −500), skadesandel ens pr. alder. ΔCA 14/7→11/8 ens; 11/8→22/9 (measure
 *  e33b8824064b/dc60ac46e467/0a601a3a11d1) 21-23 0,15/0,44/0,20 mod 0,55/0,47/0,55, 24-26 0,06/0,03/−0,05 mod 0,44/0,26/0,17 med ens kampe;
 *  8/9→26/1 21-23 0,89/1,31/1,26 mod 1,52/1,11/1,47 (overlap). Kløften opstår aug–sep ved ens kampantal → næste spor: udviklingens øvrige
 *  inddata (K: trænerne/anlæg/managerens np+0x22 i aug–sep efter stabsskiftene, divisionens +0x69) og spillets snit 0x5d5a60 (dq-06: lavere hos
 *  os – det burde dog give MERE udvikling, D = (X − snit)·4,5). */
/*  dq-16 «CA Δ fra start 21-23» (7/12, 2 runder, 3 frø; scripts/k7-devcalls.ts AGEMIN=0 AGEMAX=99 START=1, scripts/dv-trace-dump.ts + dev-orc-ca.ts
 *  mod dv2/dagsbilleder s1): IKKE spilletiden og ikke udviklingskaldet. Hele hukommelsespuljen 14/7→29/9 total/rå/omfordeling pr. alder = oraklets
 *  (21-23 0,45 mod 0,51/0,43/0,50). England div. 1–4, 21-23, 14/7→14/11: orakel 1,43 (rå 3,98, omfordeling −2,56) mod 1,03/1,13/1,11 (rå 3,78/
 *  3,72/3,57, −2,75/−2,58/−2,45); kaldtal ens (599/602), kampe s1/s4, karakterer, træthed, skade, snit, f/A/R/D/hi/T1 ens; Kc4 (anlæg+trænere)
 *  1,496 mod 1,499/1,452/1,498, slut-K 1,198 mod 1,178/1,158/1,146; dCA pr. kald med T > 0 3,89 mod 3,75/3,74/3,53 (SE ≈ 0,25 med n = 585 og ét
 *  orakelfrø). Resten ligger inden for ét orakelfrøs stikprøvestøj; næste skridt kun hvis flere orakelfrø med dv-spor viser det: trænerpladserne
 *  efter stabsskiftene (K −2..−4 % i frø 2/3). */

/*  dq-42 «sæsonpost seasonTickets» (7/12, støj + målefejl): 0x599a20/0x59b4c0 som porten (dq-45). Frø 1's 30/6 +55 % (1336k/862k) var lockstep:
 *  dagsbillederne 29/6 → 30/6, og tabPost's dagsskifte kørte 30/6's søndag (sæsonkortuge 2 mod oraklets 1) før sammenligningen – rettet i
 *  cm-day-lockstep (finBefore): frø 1 30/6 835k/862k (measure dcebbc918fe6). Frø 2/3 (justeret) 818k/836k, 829k/853k: uge ens, kortholdere −3/−4 %,
 *  inddata tilhængere (bestyrelsens w8) −3 %, snit −0,5 %, omdømme ens → resten følger w8 (resultaterne); pr. klub ±5 % (Barnsley w8 4021/8786) er
 *  klubbernes egne resultater, ikke 0x599a20. */
const DIST_TOL: Record<string, number | { rel: number }> = { 'økonomi: saldo Δ fra start uden handler og begivenheder (£)': { rel: 0.15 }, 'økonomi: saldo uden for posterne Δ fra start (£)': 1, 'klub: omdømme Δ fra start': 8, 'udvikling: CA Δ fra start 24-29': 0.2, 'økonomi: sæsonpost bought (£)': { rel: 0.3 }, 'økonomi: sæsonpost sold (£)': { rel: 0.3 }, 'økonomi: sæsonpost sold uden managerens klub (£)': { rel: 0.3 }, 'økonomi: sæsonpost signOn (£)': { rel: 0.1 } };
const week = (d: string) => d; // billederne er ugentlige
/** tilladt forskel mellem gns. vores og oraklet ≈ oraklets frøspredning (tilnærmelse, se hovedet) */
function okDist(o: number, t: number, tol?: number | { rel: number }): boolean {
  if (typeof tol === 'object') return Math.abs(o - t) <= tol.rel * Math.max(Math.abs(o), Math.abs(t), 1);
  if (tol !== undefined) return Math.abs(o - t) <= tol;
  const diff = Math.abs(o - t), scale = Math.max(Math.abs(o), Math.abs(t));
  if (scale < 1) return diff <= 0.02;
  if (scale < 50) return diff <= 3 || diff / scale <= 0.06;
  return diff / scale <= 0.06;
}
function distVerdict(byDay: Record<string, Dist>, tol?: number | { rel: number }): { ok: number; tot: number; firstBad: string; bias: number; days: string[] } {
  let ok = 0, tot = 0, firstBad = '', bias = 0; const bad: string[] = [];
  for (const [d, x] of Object.entries(byDay).sort((a, b) => a[0].localeCompare(b[0]))) {
    if (!x.n) continue;
    const o = x.ours / x.n, t = x.theirs / x.n;
    tot++;
    if (okDist(o, t, tol)) ok++; else { bad.push(d); if (!firstBad) firstBad = d; bias += (o - t) / (Math.abs(t) || Math.abs(o) || 1); }
  }
  return { ok, tot, firstBad, bias: bad.length ? bias / bad.length : 0, days: bad };
}
const entityOf = (ex: string): string => {
  const m = ex.match(/^(.+?) \(([^)]+)\): /);
  if (m) return `${m[1]} (${m[2]})`;
  const c = ex.match(/^([^:]{2,40}): /);
  return c ? c[1] : ex.slice(0, 40);
};

interface Row {
  seeds?: string; id?: string; kind: 'felt' | 'fordeling'; day: string; field: string; area: string; owner: string; affected: string; peakFrac: number; peakBad: number;
  daysBad: number; size: 'XS' | 'S' | 'M' | 'L'; impact: number; parity: string; parityStatus: string; fns: string[]; where: string; verdict: 'opgave' | 'støj'; why: string; example: string; bias?: string; dk?: string;
}
function analyse(raw: Raw): Row[] {
  const rows: Row[] = [];
  const distKeys = Object.keys(raw.dists);
  const usedDists = new Set<string>();
  const days = raw.days;
  for (const [field, byDay] of Object.entries(raw.stats)) {
    const dayList = days.filter((d) => byDay[d]?.bad);
    if (!dayList.length) continue;
    const first = dayList[0];
    const fs = byDay[first];
    let peakBad = 0, peakFrac = 0;
    for (const d of dayList) { peakBad = Math.max(peakBad, byDay[d].bad); peakFrac = Math.max(peakFrac, byDay[d].bad / Math.max(1, byDay[d].n)); }
    const mp = mapOf(field);
    // tilknyttet fordeling (samme navn uden tolerance/tags; for «sæsonpost x» og «ugeløn (£)»)
    const nf = norm(field);
    const dk = (DIST_ALIAS[nf] && distKeys.includes(DIST_ALIAS[nf]) ? DIST_ALIAS[nf] : undefined)
      ?? distKeys.find((k) => norm(k) === nf && !isRandIn(k)) ?? distKeys.find((k) => { const nk = norm(k); return nk.startsWith(nf) || nf.startsWith(nk); });
    let verdict: Row['verdict'] = 'opgave', why = '', bias: string | undefined;
    if (isRandIn(field)) { verdict = 'støj'; why = 'tilfældige inddata: originalen trækker dem med rand ved indlæsningen'; }
    else if (dk) {
      usedDists.add(dk);
      const v = distVerdict(raw.dists[dk], DIST_TOL[dk]);
      if (v.tot && v.ok / v.tot >= 0.75) { verdict = 'støj'; why = `fordelingen «${dk}» inden for spredningen på ${v.ok}/${v.tot} billeder`; }
      else if (v.tot) { why = `fordelingen «${dk}» uden for spredningen fra ${v.firstBad} (${v.tot - v.ok}/${v.tot} billeder)`; bias = `${(v.bias * 100).toFixed(0)} % (vores − orakel)`; }
    }
    const affected = `${fs.bad}/${fs.n} første dag, spids ${peakBad}`;
    const size: Row['size'] = peakBad <= 3 ? 'XS' : peakFrac < 0.02 || peakBad < 20 ? 'S' : peakFrac < 0.2 ? 'M' : 'L';
    const persist = dayList.length / Math.max(1, days.filter((d) => d >= first).length);
    rows.push({
      kind: 'felt', day: first, field, area: field.split(':')[0], owner: entityOf(fs.ex[0] ?? ''), affected, peakFrac, peakBad, daysBad: dayList.length, size,
      impact: Math.round(peakBad * (0.3 + persist) * 10) / 10, parity: mp?.parity.join(', ') || '(intet punkt)', parityStatus: mp?.parity.map((p) => `${p}:${parityStatus.get(p) ?? '?'}`).join(', ') ?? '',
      fns: mp?.fn ?? [], where: mp ? whereOf(mp.q) : '', verdict, why, example: fs.ex[0] ?? '', bias, dk,
    });
  }
  // fordelinger uden tilknyttet felt (tællinger pr. dag, handler, ledige job, tabel …) – første billede uden for spredningen
  for (const [field, byDay] of Object.entries(raw.dists)) {
    if (usedDists.has(field) || isRandIn(field)) continue;
    const v = distVerdict(byDay, DIST_TOL[field]);
    if (!v.tot || v.days.length < 2) continue;
    const mp = mapOf(field);
    const verdict: Row['verdict'] = v.ok / v.tot >= 0.75 ? 'støj' : 'opgave';
    const x = byDay[v.firstBad], o = x.ours / x.n, t = x.theirs / x.n;
    rows.push({
      kind: 'fordeling', day: v.firstBad, field, area: field.split(':')[0], owner: '(alle)', affected: `${v.days.length}/${v.tot} billeder`, peakFrac: 0, peakBad: v.days.length,
      daysBad: v.days.length, size: v.days.length / v.tot > 0.5 ? 'M' : 'S', impact: Math.round(v.days.length * 2 * 10) / 10, parity: mp?.parity.join(', ') || '(intet punkt)',
      parityStatus: mp?.parity.map((p) => `${p}:${parityStatus.get(p) ?? '?'}`).join(', ') ?? '', fns: mp?.fn ?? [], where: mp ? whereOf(mp.q) : '', verdict,
      why: verdict === 'støj' ? `inden for spredningen på ${v.ok}/${v.tot} billeder` : `uden for spredningen på ${v.tot - v.ok}/${v.tot} billeder`,
      example: `${v.firstBad}: ${o.toFixed(2)} mod ${t.toFixed(2)}`, bias: `${(v.bias * 100).toFixed(0)} % (vores − orakel)`, dk: field,
    });
  }
  // opgaver øverst: tidligste uge, derefter påvirkning; åbne punkter før færdige
  const byQ = (a: Row, b: Row) => week(a.day).localeCompare(week(b.day)) || b.impact - a.impact;
  const tasks = rows.filter((r) => r.verdict === 'opgave').sort(byQ);
  const noise = rows.filter((r) => r.verdict === 'støj').sort(byQ);
  tasks.forEach((r, i) => { r.id = `dq-${String(i + 1).padStart(2, '0')}`; });
  return [...tasks, ...noise];
}


/** punkter, agenterne har afgjort (7/12): felt-mønster (+ evt. første dag senest) → hvorfor + note. Gælder kun rækker, der ellers ville være opgaver. */
/*  dq-23 +0x45 & 0x3f800 ved Prof < 10 (9/12): DQ23_DUMP (lockstep STEP=14, frø 3/2, 30/6) – kun to bit: 0x20000 vores 8/3 mod oraklets 0/2
 *  (hjemve 0x5d311d = dq-40, afgjort: tilfældige personligheder 0x535ea4) og 0x800 vores 5/8 mod 3/3; ingen fælles spillere. 0x800 sættes hos os
 *  KUN af mediekæden 0x755340 @0x75582b (0x867700(0x800) – oversat exe-kode i cmMediaGame, ikke af cmFlagSet; sporet med en krog, frø 2 hel sæson),
 *  relationernes 0x5d7107/0x5d7285 rammer kun person 0. Rydderen 0x867240 (cmWithdrawRequest) = exe'ens 0x10/1/4/8/0x100/0x80/0x10000, og 0x10000
 *  er 1/1 i begge frø. Frø 1 lig (4,41/4,41 ‰); 1 spiller ≈ 0,59 ‰ → 3–8 spillere pr. frø = spredning. dq-22 (fri ved udløb) har ikke samme årsag:
 *  0x3f800 indgår ikke i udløbet; slut 30/6 64/65, 69/49, 62/65 (kun frø 2 afviger). */
/** `ex`: kun når eksemplet matcher (og hvert frøs opgaverække er afgjort) – til generiske felter (nyheder), hvor kun én type er afgjort */
const SETTLED: { re: RegExp; maxDay?: string; ex?: RegExp; why: string }[] = [
  // 12/12 (dq-01, anden gang): nyhed 0x1779 type 2 = overtagelsen 0x59e940 af en tilfældig klub i landet (rand + saldo/formand) – parity.json
  { re: /^nyheder: originalens nyhed \(kendt type\)/, ex: / 0x1779 cmfe\.h\.\* \[\d+,-?\d+,-?\d+,[27]\]/, why: 'afgjort (dq-01, 11+12/12): støj – nyhed 0x1779 type 2/7 = overtagelse 0x59e940/børsnotering af en tilfældig klub i landet (frø 1 klub 1422, frø 3 klub 1655 samme dag, frø 2 ingen); England-overtagelser pr. sæson vores 6/4/2 (formandsskift, fe-ours measure 8f2eb178864d/e24fb267d2f0/4232992875e8) mod oraklets 4/1/4 nyheder – inden for spredningen, porten 1:1' },
  { re: /^transfers: køb med sum £500k–2M/, why: 'afgjort (dq-01, 10/12): ingen 1:1-årsag – mangler hos PL/D1-købere (3 frø til 26/1 V|O 97|128, PL-forbrug −23 %), men spiller- og stabspladsernes budget +7 er ens begge sider (k7-slotdays ALLROLES, 14/7–3/11), så v0.48.75 (spillende trænere i halen) dræner ikke købene; fortegnet +7 % → −13 % er RNG-sti, ≥500k samlet −6 % = det kendte underskud i målvalget (parity tr-target, notes/dq-buy-NOTES.md r15)' },
  { re: /^transfers: køb med sum £100k–500k/, why: 'afgjort (dq-01, 9/12): ingen prisafvigelse – sum/værdi ved billedet før handlen pr. værdibånd ±10 % med blandede fortegn (3 frø, England, til 29/12); underskuddet (−11 %) er det samlede antal køb (−7 %, støj) – lockstep talte vores bånd i € (rettet til £) (notes/dq-buy-NOTES.md r14)' },
  { re: /trupstatus/, why: 'afgjort: støj/forældet – start −7 % = startplanens tilfældige inddata, 26/1 −2 %, rest = slutjunis salg (notes/dq02-NOTES.md, dq02c-NOTES.md)' },
  { re: /lejelistet/, maxDay: '2001-07-14', why: 'afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md)' },
  { re: /^økonomi: saldo ±1 %/, maxDay: '2001-07-14', why: 'afgjort: startsaldoen er tilfældig (init_for_club ± rand), drift-Δ blandede fortegn i 3 frø (notes/dq05-NOTES.md); månedsslut-måling rettet (finBefore)' },
  { re: /stab: manager/, maxDay: '2001-07-14', why: 'afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md)' },
  { re: /^tabel: /, maxDay: '2001-08-31', why: 'afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md)' },
  { re: /CA Δ fra start 24-29/, why: 'afgjort: støj – grupperet efter hver sides egen start-CA/PA er PA−CA/CA-niveau/kampe ens; klubbernes inddata dag 1 ens; parret 30/6 +0,25/−0,06/+0,29 (notes/dq21-NOTES.md)' },
  { re: /^tabel: PL-resultat ens/, why: 'afgjort (dq-02, 11/12): støj – feltet sammenligner kun kampe med samme dato+hold begge sider (kampprogrammet afviger fra 18/8, cal-rng; rand-strømmen fra dag 1), så resultaterne kan ikke være ens; hel PL-sæson mål/kamp vores 2,94/2,81/2,82 mod oraklet 2,81/3,01/2,78 (3 frø, k7-goals measure c0dcc7191602/df4c4ccdce39/d05531e2fd49)' },
  { re: /^tabel: mesterens point/, why: 'afgjort (dq-18, 8/12): målefejl + støj – s2/s3 season.json uden holdnavne (lockstep rettet: navn fra klubtabellen); PL slut 1/2/4/10/17/20 vores 88/77/68/50/38/27 mod oraklets 90/82/70/51/36/26 (gns. 3 frø, mester 88/89/87 mod 91/92/88), hjemmesejr ,545/,562, uafgjort ,207/,188, mål 2,94/2,87 – inden for spredningen' },
  { re: /CA Δ fra start 21-23/, why: 'afgjort: ikke spilletid/udviklingskald; inden for ét orakelfrøs støj (notes/dq16-NOTES.md)' },
  { re: /sæsonpost investments/, why: 'afgjort: støj – store begivenheder følger formændenes np, trukket pr. frø i begge (notes/dq23-NOTES.md)' },
  { re: /^tabel: samme 380 hjemme\/ude-par/, why: 'afgjort (dq-25, 8/12): målefejl – s2/s3 season.json uden holdnavne gav alle oraklets par nøglen null|null ("1 par mangler"); rettet i lockstep (dq-18, navn fra klubtabellen). Oraklets 3 frø og vores er hver en fuld dobbeltturnering (380 par, 20 hold); frø 1 ens' },
  { re: /^tabel: antal PL-kampe pr\. dato/, why: 'afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen' },
  { re: /interestOut/, why: 'afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md)' },
  { re: /sæsonpost fines/, why: 'afgjort (dq-24, 9/12): støj – sjældne begivenheder (1–2 bøder pr. frø; disciplinbøden 0x4a070f og dommerklagens £25.000 0x6a9e60 begge i brug hos os). 3 frø vores/oraklet 47.876/51.920, 25.000/29.227, 25.000/55.979 (measure 768d19adf1b8/9fd6ba60d76f/9e3fe12d99dc), oraklet indbyrdes 29–56k; kortpoint pr. klub frø 1 snit 32,4 mod 33,4 (CARDROWS ec00e9e4eb3c)' },
  { re: /^transfers: klubløs skriver under (div [129] )?\(England/, why: 'afgjort (dq-07/10/21, 9/12): spredning – 23/2-02 alle vores 83/104/87 mod oraklets 73/84/84 (Welch t≈1,5), div 9 48/64/50 mod 37/50/45 (t≈1,6), div 2 5/10/7 mod 6/6/4 (s1 30/6: 3 mod 8); juli lavere hos os (s1 28/7 21/35). Managerens Judging (np+0x17/+0x18, 0x6e86d0) trækkes pr. spil, men gennemsnittet er ens (England ca<50: JA 7,38/7,58, JP 7,75/7,80; n=106). Tidligere runder dq-free4/dq05b–h fandt intet portled (notes/dq-free4-NOTES.md)' },
  { re: /^transfers: (køb med sum|klubløs skriver under) div 3 \(England/, why: 'afgjort (dq-13/dq-21, 9/12): spredning – v0.48.65-koden (2da3f422), 3 frø (measure 611ec9aa5783/fcc4a7f08846/bfa03acf66f8) 1/6-02 vores/oraklet køb m. sum 95/71, 79/82, 64/67 (Σ 238/220, +8 %; 1/12 Σ 162/178, −9 %; frø 1 over, frø 3 under – fortegnet skifter, Welch t≈0,6); klubløse 14/8, 17/11, 10/12 (snit 13,7/10,3, t≈1,4). Køens +26 % er snittet kun over de afvigende billeder (distVerdict), domineret af frø 1. Budlodtrækningens divisionstjek/×2/×3 er 1:1 (dq-divcheck)' },
  { re: /seasonTickets/, why: 'afgjort: støj + målefejl (finBefore); resten følger tilhængerne w8 (notes/dq42-NOTES.md / divergence-queue.ts dq-42)' },
  // 8/12: afgjort efter dq-01/03b/08/23/36c/K8/21c (noter i ~/cm0102-engine/notes)
  { re: /^kontrakt: tællere \+0x44/, maxDay: '2001-07-14', why: 'afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md)' },
  { re: /^transfers: (originalens handel findes hos os|vores handel findes i originalen|originalens handler \(parret spiller\))/, why: 'afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md)' },
  { re: /^kontrakt: \+0x45 & 0x3f800 ved Prof < 10/, why: 'afgjort (dq-23, 9/12): støj – 0x20000 = hjemve (dq-40), 0x800 = mediekæden 0x755340 @0x75582b (oversat exe), 3–8 spillere pr. frø, frø 1 lig (divergence-queue.ts dq-23)' },
  { re: /^kontrakt: flag \+0x45/, why: 'afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08)' },
  { re: /^nyheder: vores nyhed \(kendt type\)/, why: 'afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md)' },
  { re: /^økonomi: sæsonpost prize/, why: 'afgjort (dq-08, 9/12): støj – 25/8 samme Liga Cup-beløb (0x522240) til andre vindere (sum 133.353 begge); sæsonens gab = CL-udslagsrunderne (kampudfald): frø 2 ens, frø 1/3 Liverpool/Man Utd langt i CL hos oraklet (parity dq08-prize)' },
  { re: /^økonomi: sæsonpost (interestIn|interestOut|investments)/, why: 'afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md)' },
  { re: /^spiller: (klub \(staff|lejeklub|udlejet|udlejede fra engelske)/, why: 'afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md)' },
  { re: /^transfers: leje( slut)? /, why: 'afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md)' },
  // 8/12 (dq-02/dq-03 i køen 5aa5c94a, lockstep frø 1 STEP=1 14/7–28/7)
  { re: /^transferstatus: transferlistet af klubben/, maxDay: '2001-07-14', why: 'afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md)' },
  // 9/12 (dq-08/dq-16 nyheder 0xfa8): AI-handlerne mellem andre klubber = samme spillere på andre dage (støj), men oraklet ansætter Kit Carson
  // (staff 3706) i Arsenal 21/7 i alle 3 frø (0xfa4/0xfa5/0xfa8) – stabens AI kører for menneskets klub på ferie; vores cmStaffMove.ts springer
  // mennesket over (også halen 0x83ebfb). ÅBEN port-opgave (notes/dq08news-NOTES.md); lockstep NEWS_TALLY=1 tæller nyhederne.
  // 9/12 (dq-08c): første dag 28/7 (Smart/Poole/Ormerod) = R4 0x5d1327's rand(20) (0x10, trupstatus 7) på andre dage → 0x4d8610-anmodningen; lockstep
  // står desuden én 0x5ce2d0-kørsel efter oraklets billeder (billede D er taget efter 0x5ce2d0(D), vi efter D−1: +0x44 −5 for st 7)
  { re: /^transferstatus: transferønske/, maxDay: '2001-08-31', why: 'afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md)' },
  { re: /^kontrakt: findes$/, maxDay: '2001-07-31', why: 'afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md)' },
  // 9/12 (dq-02/dq-03 nyheder, lockstep NEWS_DUMP+NEWS_TALLY 3 frø STEP=1 til 5/8 og 12/8): 0xfa8 = AI-handler mellem andre klubber – samme spillere
  // (Di Matteo, De Goey, Carr, Sullivan, McAllister …) på andre dage/hos andre købere i hvert frø; antal til 5–12/8 orakel 9/9/10 mod vores 8/10/7.
  // Kit Carson → Arsenal 21/7 (0xfa4/1+0xfa5+0xfa8 scope 4) har samme gang hos os (cmStaffMove.ts), dagen = lodtrækningen 0x84a697 (rand(19000)
  // mod rand(12500), p ≈ 1/3 pr. dag; frø 1 bud 22/7 → 27/7) = talrækken.
  { re: /^nyheder: (antal på dagen|originalens nyhed \(kendt type\))/, maxDay: '2001-08-31', why: 'afgjort (dq-02/dq-03, 9/12): støj – 0xfa8-handlerne mellem andre klubber er de samme spillere på andre dage; Carson-ansættelsens dag = 0x84a697-lodtrækningen (divergence-queue.ts 9/12)' },
  { re: /^bestyrelse: andel klubber med en anden manager/, why: 'afgjort: fyringer nov–dec = spredning (notes/dq36d-NOTES.md)' },
];

// ------------------------------------------------------------------ samlet dom på tværs af frø (9/12)
/** Pr. frø: gns. pr. billede af vores/oraklets pr.-billede-middel (o = ours/n) + rå sum (hændelser). */
interface Pool { O: number; T: number; sumO: number; sumT: number; imgs: number }
function poolOf(byDay: Record<string, Dist> | undefined): Pool | undefined {
  if (!byDay) return undefined;
  let O = 0, T = 0, sumO = 0, sumT = 0, imgs = 0;
  for (const x of Object.values(byDay)) { if (!x.n) continue; imgs++; O += x.ours / x.n; T += x.theirs / x.n; sumO += x.ours; sumT += x.theirs; }
  return imgs ? { O: O / imgs, T: T / imgs, sumO, sumT, imgs } : undefined;
}
const POOL_T = 1.65;       // Welch-t på frø-middelværdierne (3 vs 3 frø; oraklets frøspredning er skalaen). Fortegnet er allerede krævet ens i alle frø (ensidig test, df ≈ 4: p ≈ 0,09). Skiller: køb samlet t=1,7 (opgave) mod klubløse div 9 t=1,4 og total t=1,6 (støj) – randtilfælde
const POOL_MIN_EVENTS = 30; // tællefelter: gns. rå sum pr. frø (max af vores/oraklet) – færre hændelser kan ikke skille spredning fra fejl
const isCountField = (f: string) => !/£|andel|snit|gns|Δ|‰|%|point|karakter/.test(f);
/** Dom over alle frø for en fordeling: 'støj' med begrundelse, eller undefined (= bliver opgave). Kræver ≥ 3 frø (ellers ingen samlet test). */
function pooledVerdict(dk: string, tol?: number | { rel: number }): string | undefined {
  const ps = RAWS.map((x) => poolOf(x.raw.dists[dk]));
  if (ps.some((p) => !p) || ps.length < 3) return undefined;
  const P = ps as Pool[];
  const diffs = P.map((p) => p.O - p.T);
  const pos = diffs.filter((d) => d > 0).length, neg = diffs.filter((d) => d < 0).length;
  const fmt = (v: number) => (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2));
  const desc = `vores ${P.map((p) => fmt(p.O)).join('/')} mod oraklet ${P.map((p) => fmt(p.T)).join('/')} (gns. pr. billede, frø ${RAWS.map((x) => x.seed).join('/')})`;
  if (isCountField(dk)) {
    const ev = P.reduce((a, p) => a + Math.max(p.sumO, p.sumT), 0) / P.length;
    if (ev < POOL_MIN_EVENTS) return `samlet dom: for få hændelser (gns. ${ev.toFixed(0)} pr. frø < ${POOL_MIN_EVENTS}); ${desc}`;
  }
  if (pos && neg) return `samlet dom: fortegnet skifter mellem frøene (${pos}+/${neg}−); ${desc}`;
  const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  const vr = (a: number[]) => { const m = mean(a); return a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1); };
  const mO = mean(P.map((p) => p.O)), mT = mean(P.map((p) => p.T));
  const se = Math.sqrt(vr(P.map((p) => p.O)) / P.length + vr(P.map((p) => p.T)) / P.length);
  const t = se > 0 ? (mO - mT) / se : Infinity;
  const rel = (mO - mT) / (Math.abs(mT) || Math.abs(mO) || 1);
  if (okDist(mO, mT, tol)) return `samlet dom: gns. over frøene inden for spredningen (${(rel * 100).toFixed(1)} %); ${desc}`;
  if (Math.abs(t) < POOL_T) return `samlet dom: Welch t=${t.toFixed(1)} < ${POOL_T} (${(rel * 100).toFixed(0)} %); ${desc}`;
  return undefined;
}
/** flere frø: en række er opgave, hvis den er det i ≥ 2 af frøene (frø uden rækken = ens) – første dag/størrelse fra frø 1 (ellers første frø med rækken) */
function mergeSeeds(per: { seed: number; rows: Row[] }[]): Row[] {
  const n = per.length;
  const by = new Map<string, { seed: number; r: Row }[]>();
  for (const { seed, rows } of per) for (const r of rows) { const k = `${r.kind}|${r.field}`; (by.get(k) ?? by.set(k, []).get(k)!).push({ seed, r }); }
  const out: Row[] = [];
  for (const xs of by.values()) {
    const base = { ...xs[0].r };
    const tasksN = xs.filter((x) => x.r.verdict === 'opgave').length;
    base.seeds = xs.map((x) => `${x.seed}${x.r.verdict === 'opgave' ? '!' : ''}`).join(',');
    const need = n === 1 ? 1 : 2;
    if (tasksN >= need) { base.verdict = 'opgave'; const t = xs.find((x) => x.r.verdict === 'opgave')!.r; Object.assign(base, { ...t, seeds: base.seeds }); }
    else { base.verdict = 'støj'; if (tasksN && !base.why) base.why = `kun frø ${xs.filter((x) => x.r.verdict === 'opgave').map((x) => x.seed).join(',')} afviger (${tasksN}/${n})`; else if (tasksN) base.why = `kun ${tasksN}/${n} frø afviger; ${base.why}`; }
    if (base.verdict === 'opgave' && base.dk && n >= 3) { const pv = pooledVerdict(base.dk, DIST_TOL[base.dk]); if (pv) { base.verdict = 'støj'; base.why = pv; } else base.why = `${base.why ? base.why + '; ' : ''}samlet dom: konsistent afvigelse i alle frø`; }
    if (base.verdict === 'opgave') { const okFor = (x: (typeof SETTLED)[number], day: string, ex: string) => x.re.test(base.field) && (!x.maxDay || day <= x.maxDay) && (!x.ex || x.ex.test(ex));
      // en `ex`-afgørelse gælder kun, når hvert frøs opgaverække selv er afgjort (af den eller en anden post for sin første dag/sit eksempel)
      const st = SETTLED.find((x) => okFor(x, base.day, base.example) && (!x.ex || xs.filter((y) => y.r.verdict === 'opgave').every((y) => SETTLED.some((t) => okFor(t, y.r.day, y.r.example))))); if (st) { base.verdict = 'støj'; base.why = st.why; } }
    out.push(base);
  }
  const byQ = (a: Row, b: Row) => a.day.localeCompare(b.day) || b.impact - a.impact;
  const tasks = out.filter((r) => r.verdict === 'opgave').sort(byQ);
  const noise = out.filter((r) => r.verdict === 'støj').sort(byQ);
  tasks.forEach((r, i) => { r.id = `dq-${String(i + 1).padStart(2, '0')}`; });
  return [...tasks, ...noise];
}

// ------------------------------------------------------------------ skrivning
const cell = (s: string) => s.replace(/\|/g, '/').replace(/\n/g, ' ');
function writeOut(rows: Row[], raw: Raw, ref: string) {
  const tasks = rows.filter((r) => r.verdict === 'opgave'), noise = rows.filter((r) => r.verdict === 'støj');
  const when = new Date().toISOString().slice(0, 10);
  const L: string[] = [];
  L.push(`# Divergenskø – dag for dag mod originalen`, '');
  L.push(`Genereret ${when} af \`scripts/divergence-queue.ts\` på origin/main ${ref}; ${raw.days.length} ugentlige billeder ${raw.days[0]} → ${raw.days[raw.days.length - 1]} (England, Arsenal, frø ${SEEDS.map((x) => x.seed).join('+')} mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2${NO_KEEP ? '' : ', ORACLE_KEEP = oraklets personsæt'}). `
    + `${tasks.length} opgaver, ${noise.length} støj. Data: \`scripts/data/divergence-queue.json\`. Regenerér: \`npx tsx scripts/divergence-queue.ts\` (kørslen caches af measure.mjs).`, '');
  L.push('Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. '
    + '«Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.', '');
  L.push('## Opgaver', '', '| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |', '|---|---|---|---|---|---|---|---|---|---|');
  for (const r of tasks) L.push(`| ${r.id} | ${r.day} | ${cell(r.field)} | ${cell(r.owner)} | ${r.affected}${r.bias ? `; bias ${r.bias}` : ''} | ${r.size} | ${cell(r.parityStatus || r.parity)} | ${cell(r.fns.join('; '))} | ${cell(r.where)} | ${r.seeds ? `[frø ${r.seeds}] ` : ''}${cell(r.why ? r.why + '. ' : '')}${cell(r.example.slice(0, 110))} |`);
  const areas = new Map<string, Row[]>();
  for (const r of tasks) (areas.get(r.area) ?? areas.set(r.area, []).get(r.area)!).push(r);
  L.push('', '## Pr. område', '', '| område | første dag | opgaver | største | parity-punkter |', '|---|---|---|---|---|');
  for (const [a, xs] of [...areas].sort((p, q) => p[1][0].day.localeCompare(q[1][0].day))) {
    const top = [...xs].sort((p, q) => q.impact - p.impact)[0];
    L.push(`| ${a} | ${xs[0].day} | ${xs.length} | ${top.id} ${cell(top.field)} | ${cell([...new Set(xs.map((x) => x.parity))].join('; '))} |`);
  }
  L.push('', '## Støj (ikke opgaver)', '', '| første dag | felt | berørte | hvorfor |', '|---|---|---|---|');
  for (const r of noise) L.push(`| ${r.day} | ${cell(r.field)} | ${r.affected} | ${cell(r.why)} |`);
  const cleanN = Object.keys(raw.stats).filter((f) => !Object.values(raw.stats[f]).some((s) => s.bad)).length;
  L.push('', `Ens hele vejen: ${cleanN} felter.`, '');
  writeFileSync(path.join(ROOT, 'docs/DIVERGENCE_QUEUE.md'), L.join('\n'));
  writeFileSync(path.join(ROOT, 'scripts/data/divergence-queue.json'), JSON.stringify({ generated: when, ref, days: [raw.days[0], raw.days[raw.days.length - 1]], count: raw.days.length, tasks, noise }, null, 1) + '\n');
}

const { raws, raw, ref } = loadRaw();
const rows = mergeSeeds(raws.map((x) => ({ seed: x.seed, rows: analyse(x.raw) })));
writeOut(rows, raw, ref);
const tasks = rows.filter((r) => r.verdict === 'opgave');
console.log(`${tasks.length} opgaver, ${rows.length - tasks.length} støj → docs/DIVERGENCE_QUEUE.md`);
for (const r of tasks.slice(0, 10)) console.log(`${r.id} ${r.day} ${r.field} [${r.size}] ${r.affected} → ${r.parity}`);
