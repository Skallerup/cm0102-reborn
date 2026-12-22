// Langtidstest af motoren: spil N sæsoner og tjek, at verden hænger sammen efter hver sæson.
// Kør: npx tsx scripts/soak.ts [sæsoner] [world-fil] [klubnavn]   (MODE=authentic = ægte CM 01/02, ENGINE=original = gittermotoren,
//      NATIONS=Norway,Sweden = flere spilbare lande end England; --snap = spilstarten fra scripts/lib/snapshot.ts – samme forløb bit for bit)
// --start-only kontrollerer kun spilstarten. Fejl (✗) og advarsler (⚠) – exit 1, hvis der er fejl.
import { readWorld } from './lib/world';
import { createGame, type WorldData } from '../src/game/newgame';
import { loadOrCreate } from './lib/snapshot';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs, indexSnapshot, squad } from '../src/game/state';
import { checkSeasons, checkSquads, findings, virtualRating } from './lib/soakChecks';
import { cmNumbersOn } from '../src/game/cmPlayerData';
import { offerLive, offerOpen } from '../src/game/offerLive';
import { isHumanClub } from '../src/game/humans';
import { ageOn } from '../src/game/dates';
import { naturalRole } from '../src/game/attributes';
import { en } from '../src/i18n/en';
import { da } from '../src/i18n/da';

const snap = process.argv.includes('--snap');
const startOnly = process.argv.includes('--start-only');
const argv = process.argv.filter((a) => a !== '--snap' && a !== '--start-only');
const seasons = Number(argv[2] ?? 5);
if (!Number.isSafeInteger(seasons) || seasons < 1) throw Error('Angiv et positivt helt antal sæsoner');
const file = argv[3] ?? 'public/data/world.json';
const clubName = argv[4];
const world = readWorld(file);
const eng = world.nations.findIndex((x) => x.name === 'England');
const user = (clubName && world.clubs.find((c) => c[1] === clubName)?.[0]) || world.clubs.find((c) => c[3] === eng)![0];
const nationNames = (process.env.NATIONS ?? '').split(',').filter(Boolean);
const soakMode = process.env.MODE === 'authentic' ? 'authentic' : 'extended';
if (snap) loadOrCreate({ world, worldFile: file, club: user, seed: 11, managerName: 'Soak', nations: nationNames, mode: soakMode, engine: process.env.ENGINE === 'original' ? 'original' : undefined });
else createGame(world, { managerName: 'Soak', managerNation: eng, clubId: user, activeNations: [eng, ...nationNames.map((nm) => world.nations.findIndex((x) => x.name === nm)).filter((i) => i >= 0 && i !== eng)], lang: 'en', masking: true, seed: 11, mode: soakMode });
const g = gs();
if (process.env.ENGINE === 'original') g.options.engine = 'original';   // gittermotoren (kræver MODE=authentic og den originale database)
const errors = findings('✗'), warns = findings('⚠');
const err = errors.add, warn = warns.add;
function flush(label: string) {
  warns.flush(label);
  errors.flush(label);
}
function finish() {
  console.log(`\n${errors.total} fejl, ${warns.total} advarsler`);
  return errors.total ? 1 : 0;
}
const bad = (v: unknown) => typeof v !== 'number' || !Number.isFinite(v);
const m = (v: number) => `${(v / 1e6).toFixed(1)}m`;
const newsCount: Record<string, number> = {};
const seenNews = new Set<number>();
let lastNewsId = 0;

function check(label: string) {
  const played = Object.values(g.comps).filter((c) => c.type === 'league');
  const playedClubs = new Set(played.flatMap((c) => c.clubs));
  // ligaer
  for (const c of played) {
    if (c.clubs.length < 4) err(`${label}: liga ${c.name} har kun ${c.clubs.length} klubber`);
    if (new Set(c.clubs).size !== c.clubs.length) err(`${label}: liga ${c.name} har dubletter`);
  }
  // klubber
  let negative = 0, repeatedNumbers = 0;
  for (const c of Object.values(g.clubs)) {
    for (const k of ['balance', 'transferBudget', 'wageBudget', 'rep', 'seats', 'ticketPrice'] as const) if (bad(c[k])) err(`${label}: ${c.name}.${k} = ${c[k]}`);
    if (c.balance < 0) negative++;
    if (!playedClubs.has(c.id)) continue;
    const sq = squad(c.id);
    if (sq.length < 16) err(`${label}: ${c.name} har kun ${sq.length} spillere`);
    if (sq.length > 50) warn(`${label}: ${c.name} har ${sq.length} spillere`);
    const gks = sq.filter((p) => naturalRole(p) === 'GK').length;
    if (gks < 2) warn(`${label}: ${c.name} har ${gks} målmand(e) efter naturlig rolle, ${sq.filter(p => p.pos[0] >= 15).length} med GK ≥ 15`);
    const nums = sq.map((p) => p.number).filter((n) => n);
    if (new Set(nums).size !== nums.length) {
      // I cmNum gælder nummerkravet kamptruppen, ikke klubbens samlede spillerliste.
      if (cmNumbersOn(g)) repeatedNumbers++;
      else err(`${label}: ${c.name} har dobbelte trøjenumre`);
    }
  }
  // spillere
  let old = 0, expired = 0, retained = 0, fillers = 0;
  for (const p of Object.values(g.players)) {
    if (bad(p.ca) || bad(p.pa) || bad(p.value) || bad(p.morale) || bad(p.condition)) { err(`${label}: ${p.first} ${p.last} har ugyldige tal (ca ${p.ca} pa ${p.pa} værdi ${p.value})`); continue; }
    if (virtualRating(p)) fillers++;
    else if (p.ca < 1 || p.ca > 200 || p.pa > 200) err(`${label}: ${p.last} ca/pa uden for interval (${p.ca}/${p.pa})`);
    if (p.attrs.some((a) => bad(a) || a < 0.5 || a > 20.5)) err(`${label}: ${p.last} har egenskaber uden for 1-20`);
    if (p.contract && bad(p.contract.wage)) err(`${label}: ${p.last} løn ${p.contract.wage}`);
    if (p.club && !g.clubs[p.club]) err(`${label}: ${p.last} spiller for en klub, der ikke findes (${p.club})`);
    if (p.club && p.contract && p.contract.expires < g.date && !p.loan) {
      if (p.contract.cmType === 1) retained++;
      else expired++;
    }
    if (p.club && ageOn(p.dob, g.date) > 42) old++;
  }
  // hver spiller står i præcis én trup (squadIds = hans klubs liste), og intet åbent bud med et menneske som part står til en klub, han har forladt
  checkSquads(g.players, g.clubs, indexSnapshot().sq, (why) => err(`${label}: ${why}`));
  for (const o of g.offers) {
    if (!offerOpen(o) || offerLive(g, o)) continue;
    const p = g.players[o.player];
    if (isHumanClub(o.buyer) || isHumanClub(o.seller) || (p && isHumanClub(p.loan?.from ?? p.club))) err(`${label}: bud ${o.id} på ${p?.last} står til ${o.seller}, men han er hos ${p?.club}`);
  }
  if (expired) warn(`${label}: ${expired} spillere med udløbet kontrakt er stadig på en klub uden udløbsstatus`);
  console.log(`${label}: ${repeatedNumbers} klubber med delte cmNum-numre · ${fillers} fyldspillere med CA = PA ≤ 0 · ${retained} udløbne kontrakter med status 1`);
  if (old) warn(`${label}: ${old} spillere over 42 år er stadig aktive`);
  // nyheder
  for (const n of g.news) {
    if (seenNews.has(n.id)) continue;
    seenNews.add(n.id);
    newsCount[n.key] = (newsCount[n.key] ?? 0) + 1;
    if (!(n.key in en)) err(`${label}: nyheden ${n.key} mangler engelsk tekst`);
    else if (!(n.key in da)) warn(`${label}: nyheden ${n.key} mangler dansk tekst`);
  }
  const me = g.clubs[g.userClub];
  const ps = Object.values(g.players);
  const fees = ps.flatMap((p) => (p.moves ?? []).filter((mv) => mv.date >= `${g.season - 1}-07-01` && (mv.fee ?? 0) > 0).map((mv) => mv.fee!));
  console.log(`${label} · ${g.date} · spillere ${ps.length} (frie ${ps.filter((p) => !p.club).length}) · klubber i minus ${negative} · transfers ${fees.length} (max ${m(Math.max(0, ...fees))})`
    + ` · min klub ${me?.name ?? 'ARBEJDSLØS'} saldo ${me ? m(me.balance) : '-'} tillid ${Math.round(g.board.confidence)} · nyheder ${seenNews.size - lastNewsId}`);
  lastNewsId = seenNews.size;
}

check('start');
flush('start');
if (startOnly) process.exit(finish());
const t0 = Date.now();
const first = g.season, end = first + seasons;
let days = 0, lastSeason = first, jobs = 0, changes = 0;
while (g.season < end && days < 400 * seasons) {
  days++;
  let r;
  // fyret: tag det første jobtilbud (ellers søg en ledig stilling), så hele perioden spilles med en klub
  if (!g.userClub) {
    const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
    if (offer) { applyAction({ t: 'acceptJob', club: offer }); console.log(`  ${g.date}: nyt job i ${g.clubs[offer].name}`); jobs++; }
    else if (days % 7 === 0) for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
    for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
  }
  try { r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); }
  catch (e) { err(`${g.date}: undtagelse ${(e as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); break; }
  if (g.season !== lastSeason) {
    changes++;
    if (g.season !== lastSeason + 1) err(`${g.date}: sæson sprang fra ${lastSeason} til ${g.season}`);
    lastSeason = g.season;
    check(`sæson ${g.season}`);
    // sæsonens afslutning: mestre, pokalvindere, europæiske vindere og priser
    const prev = Object.values(g.comps);
    if (!prev.some((c) => c.type === 'league')) err(`sæson ${g.season}: ingen ligaer sat op`);
    if (!g.comps.CL) warn(`sæson ${g.season}: ingen Champions League`);
    if (!g.manager.history.length && g.season > end - seasons + 1) warn(`sæson ${g.season}: managerens historik er tom`);
    flush(`sæson ${g.season}`);
  }
}
const incomplete = checkSeasons(first, seasons, g.season, changes);
if (incomplete) err(`${g.date}: ${incomplete}`);
console.log(`\njob efter fyring: ${jobs}`);
console.log(`\n${changes}/${seasons} sæsonskifter efter ${days} trin på ${Math.round((Date.now() - t0) / 1000)} s`);
const spam = Object.entries(newsCount).filter(([, v]) => changes && v / changes > 60).sort((a, b) => b[1] - a[1]);
if (spam.length) warn(`mange nyheder pr. sæson: ${spam.map(([k, v]) => `${k} ${Math.round(v / changes)}`).join(', ')}`);
console.log(`nyhedstyper set: ${Object.keys(newsCount).length}`);
if (process.env.NEWS_KEYS) console.log('NEWSKEYS ' + JSON.stringify(newsCount));
flush('afslutning');
process.exitCode = finish();
