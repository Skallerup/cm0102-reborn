// Originalens kommentarlinjer fra CM 01/02 (events_eng.cfg / events_dan.cfg, se scripts/build-match-texts.py).
// Hver af motorens linjetyper oversættes til en eller flere af originalens begivenheder, fx et skud + redningen.
// Engelsk og dansk er originalens egne; de øvrige sprog er oversat (scripts/match-texts-i18n/).
import type { CommentaryLine } from '../game/types';

type Row = [number, string, string, Record<string, string>?, ([string, string] | 0)?, string?];
let data: Record<string, Row[]> | null = null;
/** Originalen omregner cfg-vægtene ved indlæsning (0x6daaac): eff = floor(10·max(w) / w) pr. begivenhed – cfg-tallet er "1 ud af N",
 *  så et højere tal er en SJÆLDNERE variant (~/cm0102-engine/notes/commentary-ids.md §3). Før brugte vi tallet som almindelig vægt. */
export function effectiveWeights(d: Record<string, Row[]>): Record<string, Row[]> {
  const out: Record<string, Row[]> = {};
  for (const [ev, rows] of Object.entries(d)) {
    const max = Math.max(...rows.map((r) => r[0] || 1));
    out[ev] = rows.map((r) => [Math.floor((10 * max) / (r[0] || 1)), ...r.slice(1)] as Row);
  }
  return out;
}
let loading: Promise<void> | null = null;

/** Hent teksterne (eget bundt, ca. 300 KB) – kaldes, når kampskærmen åbnes */
export function loadMatchTexts(): Promise<void> {
  loading ??= import('./data/matchTexts.json').then((m) => { data = effectiveWeights((m.default ?? m) as unknown as Record<string, Row[]>); }).catch(() => { loading = null; });
  return loading;
}

/** Ét trin: en af begivenhederne; p1/p2 = hvilken af linjens spillere (a/b); other = holdnavnet er modstanderens */
interface Step { ev: string[]; p1?: 'a' | 'b'; p2?: 'a' | 'b'; other?: boolean; only?: RegExp; raw?: 'score' }

const SHOT = ['SHOT_LOW_DRIVE', 'SHOT_HIGH_DRIVE', 'SHOT_BANANA', 'SHOT_VOLLEY', 'SHOT_HALF_VOLLEY'];
const LONG = ['SHOT_FROM_DISTANCE_LOW_DRIVE', 'SHOT_FROM_DISTANCE_HIGH_DRIVE', 'SHOT_FROM_DISTANCE_BANANA', 'SHOT_FROM_DISTANCE_VOLLEY', 'SHOT_FROM_DISTANCE_HALF_VOLLEY'];
const HEAD = ['SHOT_HEADER', 'SHOT_DIVING_HEADER'];
const FOULS = ['FOUL', 'FOUL_TRIP', 'FOUL_SHIRT_TUG', 'FOUL_PUSH_OPPONENT', 'FOUL_BLOCK_TACKLE', 'FOUL_SLIDE_TACKLE'];
const s = (ev: string | string[], p1?: 'a' | 'b', more: Partial<Step> = {}): Step => ({ ev: Array.isArray(ev) ? ev : [ev], p1, ...more });

/** Motorens linjetyper → originalens begivenheder (typer uden en passende begivenhed beholder vores egne tekster) */
const MAP: Record<string, Step[]> = {
  kickoff: [s('START_MATCH')],
  halftime: [s('HALF_TIME_WHISTLE'), { ev: [], raw: 'score' }],
  fulltime: [s('FINAL_WHISTLE'), { ev: [], raw: 'score' }],
  extratime: [s('END_OF_NINETY_MINUTES')],
  'added-time': [s('TIME_ADDED_ON')],
  goal: [s(SHOT, 'a'), s('GOAL_ONE', 'a')],
  'goal-header': [s(HEAD, 'a'), s('GOAL_ONE', 'a')],
  'goal-long': [s(LONG, 'a'), s('GOAL_ONE', 'a')],
  'goal-pen': [s('TAKE_PENALTY', 'a'), s('SCORED_PENALTY', 'a')],
  'goal-fk': [s('SHOT_FREE_KICK', 'a'), s('GOAL_ONE', 'a')],
  'goal-1v1': [s('CLEAN_THROUGH', 'a'), s('GOAL_ONE', 'a')],
  'goal-cheer': [s('GOAL_ONE', 'a')],
  'own-goal': [s('GOAL_TWO', 'a')],
  'goal-offside': [s('GOAL_DISALLOWED', undefined, { only: /linesman/i })],
  save: [s(SHOT, 'a'), s(['GOOD_SAVE_HELD', 'GOOD_SAVE_NOT_HELD'], 'b', { other: true })],
  bigsave: [s(SHOT, 'a'), s(['GREAT_SAVE_HELD', 'GREAT_SAVE_NOT_HELD'], 'b', { other: true })],
  'header-saved': [s(HEAD, 'a'), s('GOOD_SAVE_HELD', 'b', { other: true })],
  wide: [s(SHOT, 'a'), s(['SHOT_WIDE', 'SHOT_OVER', 'SHOT_JUST_WIDE', 'SHOT_JUST_OVER', 'SHOT_OVER_WIDE'], 'a')],
  'long-wide': [s(LONG, 'a'), s(['SHOT_WELL_WIDE', 'SHOT_WELL_OVER', 'SHOT_WIDE', 'SHOT_OVER'], 'a')],
  'header-wide': [s(HEAD, 'a'), s(['SHOT_WELL_OVER_HEADER', 'SHOT_WIDE'], 'a')],
  'miss-1v1': [s('CLEAN_THROUGH', 'a'), s(['SHOT_WIDE', 'SHOT_JUST_WIDE'], 'a'), s('MISSED_EASY_CHANCE_CLOSE')],
  post: [s(SHOT, 'a'), s(['SHOT_HITS_POST', 'SHOT_HITS_BAR', 'SHOT_CLIPS_POST', 'SHOT_CLIPS_BAR'], 'a')],
  'shot-blocked': [s(SHOT, 'a'), s('BLOCK_SHOT', 'b', { other: true })],
  'pen-saved': [s('TAKE_PENALTY', 'a'), s('SAVES_PENALTY', 'b', { other: true })],
  'pen-miss': [s('TAKE_PENALTY', 'a'), s(['PENALTY_HIT_OVER', 'PENALTY_HIT_WIDE', 'PENALTY_HITS_POST', 'PENALTY_HITS_BAR'], 'a')],
  penalty: [s(['FOUL', 'FOUL_TRIP'], 'b', { p2: 'a', other: true }), s('RESTART_PENALTY')],
  freekick: [s(FOULS, 'b', { p2: 'a', other: true }), s('RESTART_FREEKICK')],
  foul: [s(FOULS, 'a', { p2: 'b' })],
  'professional-foul': [s('CLEAN_THROUGH', 'b', { other: true }), s('FOUL_TRIP', 'a', { p2: 'b' })],
  'red-professional': [s('SENT_OFF_FOR_PROFESSIONAL_FOUL', 'a')],
  red: [s('SENT_OFF', 'a')],
  yellow: [s('YELLOW_CARD', 'a')],
  'second-yellow': [s('SECOND_YELLOW_CARD', 'a')],
  'time-wasting': [s('PLAYER_TAKES_HIS_TIME', 'a'), s('YELLOW_CARD', 'a')],
  'time-waste': [s('PLAYER_TAKES_HIS_TIME', 'a')],
  dissent: [s('PLAYER_ARGUES_WITH_REFEREE', 'a')],
  'dive-booked': [s('LOOKED_LIKE_A_DIVE', 'a'), s('PLAYER_DONE_FOR_DIVING', 'a')],
  'dive-pen': [s('RESTART_PENALTY'), s('LOOKED_LIKE_A_DIVE', 'a')],
  'pen-appeal': [s('PENALTY_APPEAL_TURNED_DOWN')],
  injury: [s('PLAYER_INJURED_GOES_ON', 'a', { only: /^<p1> has picked up an injury$|^Injury to <p1>/ })],
  sub: [s('SUBSTITUTION', 'a', { p2: 'b' })],
  offside: [s('RESTART_OFFSIDE', 'a')],
  corner: [s('RESTART_CORNER'), s('TAKE_CORNER', 'a')],
  'corner-in': [s('TAKE_CORNER', 'a'), s('WINS_JUMPFORBALL', 'b')],
  'short-corner': [s('TAKE_SHORT_CORNER', 'a')],
  'corner-edge': [s('TAKE_CORNER_TO_EDGE_OF_BOX', 'a')],
  cross: [s('ATTEMPT_PASS_CROSS', 'a')],
  'low-cross': [s('CROSS_IT', 'a')],
  throughball: [s(['PASS_TO_RUN_ONTO_LOW', 'PASS_TO_RUN_ONTO_HIGH'], 'a', { p2: 'b' })],
  dribble: [s(['RUN_PAST_OPPONENT', 'RUN_PAST_OPPONENT_WITH_PACE'], 'a', { p2: 'b' })],
  'dribble-box': [s('BRINGS_BALL_INTO_AREA', 'a')],
  counter: [s(['CROSSES_HALFWAY_LINE', 'RUN_WITH_BALL'], 'b')],
  longball: [s('LONG_BALL_FORWARD', 'a', { p2: 'b' })],
  'pass-forward': [s(['PASS_MEDIUM_FORWARD', 'PASS_IT'], 'a')],
  'gk-claims': [s('GOALIE_CATCH_BALL', 'a')],
  'gk-holds': [s('GOALIE_CATCH_BALL', 'a')],
  'gk-parry': [s('GOALKEEPER_PARRY', 'a'), s('LOOSE_BALL_IN_AREA', 'b', { other: true })],
  'gk-spills': [s('GOALIE_SPILLS_BALL', 'a'), s('LOOSE_BALL_IN_AREA', 'b', { other: true })],
  'hold-up': [s('WAIT', 'a')],
  'lay-off': [s('LAYS_BALL_OFF', 'a')],
  'poor-touch': [s('LOSE_CONTROL_OF_BALL', 'a')],
  'great-touch': [s('GREAT_FIRST_TOUCH', 'a')],
  'knock-down': [s('KNOCKDOWN_HEADER', 'a', { p2: 'b' })],
  'long-throw': [s('TAKE_THROW_IN', 'a')],
  lastditch: [s('CLEAN_THROUGH', 'b', { other: true }), s('SAVING_TACKLE', 'a')],
  'closed-down': [s('SHOOTING_PLAYER_WAS_UNDER_PRESSURE_FROM_ONE_PLAYER', 'b', { p2: 'a', other: true })],
  knackered: [s('PLAYER_KNACKERED', 'a')],
  'fk-wall': [s('TAKE_FREE_KICK', 'a'), s('WALL_BLOCKS_SHOT')],
  'tactic-change': [s('CHANGE_FORMATION')],
  'ai-push': [s('GONE_ATTACKING_STYLE')],
  'ai-shut': [s('GONE_DEFENSIVE_STYLE')],
  shootout: [s('ANNOUNCE_PENALTIES')],
  'so-score': [s('START_SHOOTOUT_RUN_UP', 'a'), s('SCORED_PENALTY', 'a')],
  'so-miss': [s('START_SHOOTOUT_RUN_UP', 'a'), s('SAVES_PENALTY', 'b', { other: true })],
  'so-wide': [s('START_SHOOTOUT_RUN_UP', 'a'), s(['PENALTY_HIT_WIDE', 'PENALTY_HIT_OVER', 'PENALTY_HITS_POST'], 'a')],
  'shootout-end': [s('WIN_THE_SHOOTOUT')],
  // spil-for-spil (kun i den kamp, man ser)
  'pl-fwd': [s(['PASS_SHORT_FORWARD', 'PASS_MEDIUM_FORWARD'], 'a', { p2: 'b' })],
  'pl-area': [s(['PASS_SHORT_INTO_AREA', 'PASS_MEDIUM_INTO_AREA'], 'a', { p2: 'b' })],
  'pl-side-l': [s(['PASS_SHORT_LEFT', 'PASS_MEDIUM_LEFT'], 'a', { p2: 'b' })],
  'pl-side-r': [s(['PASS_SHORT_RIGHT', 'PASS_MEDIUM_RIGHT'], 'a', { p2: 'b' })],
  'pl-wing-l': [s(['PASS_SHORT_LEFT_WING', 'PASS_MEDIUM_LEFT_WING'], 'a', { p2: 'b' })],
  'pl-wing-r': [s(['PASS_SHORT_RIGHT_WING', 'PASS_MEDIUM_RIGHT_WING'], 'a', { p2: 'b' })],
  'pl-back': [s('PASS_SHORT_BACK', 'a', { p2: 'b' })],
  'pl-icpt': [s(['GOOD_INTERCEPT', 'SCATTER_INTERCEPT'], 'a')],
  'pl-goalkick': [s('RESTART_GOAL_KICK'), s('TAKE_GOAL_KICK', 'a')],
};

/** Har motorens linjetype en original tekst? (spil-for-spil uden tekster vises ikke) */
export function hasOriginal(k: string): boolean { return k in MAP; }

const hash = (n: number) => { let x = (n ^ 0x9e3779b9) >>> 0; x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0; x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0; return (x ^ (x >>> 16)) >>> 0; };

/** Dommeren i teksten: [<Rf> med navn, <rf> med navn, <Rf> uden navn, <rf> uden navn] */
const REF: Record<string, [string, string, string, string]> = {
  en: ['Referee', 'referee', 'The referee', 'the referee'], da: ['Dommer', 'dommer', 'Dommeren', 'dommeren'],
  de: ['Schiedsrichter', 'Schiedsrichter', 'Der Schiedsrichter', 'der Schiedsrichter'], es: ['El árbitro', 'el árbitro', 'El árbitro', 'el árbitro'],
  fr: ["L'arbitre", "l'arbitre", "L'arbitre", "l'arbitre"], it: ["L'arbitro", "l'arbitro", "L'arbitro", "l'arbitro"],
  pt: ['O árbitro', 'árbitro', 'O árbitro', 'árbitro'], tr: ['Hakem', 'hakem', 'Hakem', 'hakem'],
};

export interface OrigCtx { home: string; away: string; score?: string; ref?: string; lang: string }

// Korte, egne tekster til de hændelser i den moderne kampvisning, der mangler en lokal variant.
// Behold hændelsen: fx er <p1> målmanden ved en redning, ikke skytten som i den generelle "save"-tekst.
type GridText = Record<'de' | 'es' | 'fr' | 'it' | 'nb' | 'pt' | 'sv' | 'tr', string>;
const net: GridText = {
  de: 'Der Ball ist im Netz!', es: '¡El balón está en la red!', fr: 'Le ballon est au fond !', it: 'Palla in rete!',
  nb: 'Ballen er i nettet!', pt: 'A bola está na rede!', sv: 'Bollen är i nät!', tr: 'Top ağlarda!',
};
const gridText: Record<string, GridText | undefined> = {
  KICK_OFF: {
    de: 'Anstoß für <t>', es: 'Saca <t> del centro', fr: 'Coup d’envoi pour <t>', it: 'Calcio d’inizio per <t>',
    nb: 'Avspark for <t>', pt: 'Pontapé de saída para <t>', sv: 'Avspark för <t>', tr: 'Santra: <t>',
  },
  REPLACING_INJURED_PLAYER: {
    de: 'Verletzungswechsel: <p1> für <p2>', es: 'Cambio por lesión: entra <p1> por <p2>', fr: 'Sur blessure, <p1> remplace <p2>', it: 'Cambio per infortunio: <p1> al posto di <p2>',
    nb: 'Bytte på grunn av skade: <p1> inn for <p2>', pt: 'Substituição por lesão: entra <p1> e sai <p2>', sv: 'Skadebyte: <p1> in för <p2>', tr: 'Sakatlık nedeniyle <p2> yerine <p1> giriyor',
  },
  GOAL_SCORED: {
    de: 'Tor für <t>!', es: '¡Gol de <t>!', fr: 'But pour <t> !', it: 'Gol per <t>!',
    nb: 'Mål for <t>!', pt: 'Golo de <t>!', sv: 'Mål för <t>!', tr: 'Gol! <t>!',
  },
  // En mulig annullering følger som en særskilt hændelse. Antag ikke offside.
  ILLEGAL_GOAL_ONE: net,
  ILLEGAL_GOAL_TWO: net,
  GOALKEEPER_TIPPED: {
    de: '<p1> lenkt den Ball ab', es: '<p1> desvía el balón', fr: '<p1> dévie le ballon du bout des doigts', it: '<p1> devia con la punta delle dita',
    nb: '<p1> får fingertuppene på ballen', pt: '<p1> desvia com a ponta dos dedos', sv: '<p1> styr undan bollen med fingertopparna', tr: '<p1> topu parmak uçlarıyla çeliyor',
  },
  GOALKEEPER_HELD: {
    de: '<p1> hält den Ball fest', es: '<p1> atrapa el balón', fr: '<p1> capte le ballon', it: '<p1> blocca il pallone',
    nb: '<p1> holder ballen', pt: '<p1> agarra a bola', sv: '<p1> greppar bollen', tr: '<p1> topu tutuyor',
  },
  MISSED_PENALTY: {
    de: '<p1> verschießt den Elfmeter!', es: '¡<p1> falla el penalti!', fr: '<p1> manque le penalty !', it: '<p1> sbaglia il rigore!',
    nb: '<p1> bommer på straffen!', pt: '<p1> falha o penálti!', sv: '<p1> missar straffen!', tr: '<p1> penaltıyı kaçırıyor!',
  },
  SHOT_WELL_OVER_WIDE: {
    de: 'Der Schuss geht weit am Tor vorbei', es: 'El disparo se va muy desviado', fr: 'La frappe passe très loin du cadre', it: 'Tiro lontanissimo dalla porta',
    nb: 'Skuddet går langt utenfor', pt: 'O remate sai muito ao lado', sv: 'Skottet går långt utanför', tr: 'Şut kalenin çok uzağından çıkıyor',
  },
  BLOCK_SHOT_HEADER: {
    de: '<p1> blockt den Kopfball', es: '<p1> bloquea el cabezazo', fr: '<p1> contre la tête', it: '<p1> respinge il colpo di testa',
    nb: '<p1> blokkerer headingen', pt: '<p1> bloqueia o cabeceamento', sv: '<p1> blockerar nicken', tr: '<p1> kafa vuruşunu engelliyor',
  },
  RICHOCHET_SHOT: {
    de: 'Der Schuss prallt an <p1> ab', es: 'El tiro rebota en <p1>', fr: 'La frappe rebondit sur <p1>', it: 'Il tiro rimbalza su <p1>',
    nb: 'Skuddet går via <p1>', pt: 'O remate ressalta em <p1>', sv: 'Skottet tar på <p1>', tr: 'Şut <p1> üzerinden sekiyor',
  },
  RICHOCHET_SHOT_HEADER: {
    de: 'Der Kopfball prallt an <p1> ab', es: 'El cabezazo rebota en <p1>', fr: 'Le coup de tête rebondit sur <p1>', it: 'Il colpo di testa rimbalza su <p1>',
    nb: 'Headingen går via <p1>', pt: 'O cabeceamento ressalta em <p1>', sv: 'Nicken tar på <p1>', tr: 'Kafa vuruşu <p1> üzerinden sekiyor',
  },
  WALL_DEFLECTS_SHOT: {
    de: 'Die Mauer fälscht den Schuss ab', es: 'La barrera desvía el tiro', fr: 'Le mur dévie la frappe', it: 'La barriera devia il tiro',
    nb: 'Skuddet skifter retning i muren', pt: 'A barreira desvia o remate', sv: 'Skottet ändrar riktning i muren', tr: 'Şut barajdan sekiyor',
  },
  CLEARED_OFF_LINE: {
    de: '<p1> klärt auf der Linie!', es: '¡<p1> despeja sobre la línea!', fr: '<p1> dégage sur la ligne !', it: '<p1> salva sulla linea!',
    nb: '<p1> klarerer på streken!', pt: '<p1> corta em cima da linha!', sv: '<p1> rensar på mållinjen!', tr: '<p1> topu çizgiden çıkarıyor!',
  },
  BLOCKED_ON_LINE: {
    de: '<p1> blockt auf der Torlinie!', es: '¡<p1> bloquea en la línea de gol!', fr: '<p1> fait barrage sur la ligne !', it: '<p1> ferma la palla sulla linea!',
    nb: '<p1> blokkerer på streken!', pt: '<p1> bloqueia na linha de golo!', sv: '<p1> blockerar på mållinjen!', tr: '<p1> çizgide engelliyor!',
  },
};

/** Linjen med originalens ord (en/da), eller null når der ikke findes en passende (så bruges vores egen tekst) */
export function originalText(l: CommentaryLine, ctx: OrigCtx, idx: number): string | null {
  const parts = originalParts(l, ctx, idx, false)?.parts;
  return parts ? parts.map((part) => (part === ctx.score || /[.!?…:]$/.test(part) ? part : `${part}.`)).join(' ') : null;
}

/** Kampreferatet efter slutfløjt (CM 01/02's Match Report): samme varianter som kommentaren, men rapportlinjen i datid – én række pr. del */
export function originalReport(l: CommentaryLine, ctx: OrigCtx, idx: number): string[] | null {
  return originalParts(l, ctx, idx, true)?.parts ?? null;
}

/** Originalens lyde til linjen (CM 01/02: hver kommentarvariant har sin lyd) – samme varianter, som teksten viser */
export function originalSounds(l: CommentaryLine, ctx: OrigCtx, idx: number): string[] {
  return originalParts(l, ctx, idx, false)?.sounds ?? [];
}

function originalParts(l: CommentaryLine, ctx: OrigCtx, idx: number, report: boolean): { parts: string[]; sounds: string[] } | null {
  if (!data) return null;
  const lang = ctx.lang;
  const game = (r: Row) => (lang === 'en' ? r[1] : lang === 'da' ? r[2] : r[3]?.[lang]);
  // rapportlinjen findes kun på engelsk og dansk – de øvrige sprog bruger kamplinjen
  const pick = (r: Row) => { const rep = r[4]; return report && rep && (lang === 'en' || lang === 'da') ? rep[lang === 'en' ? 0 : 1] : game(r); };
  const da = ctx.lang === 'da';
  const team = (other?: boolean) => { const t = l.t === undefined ? undefined : other ? 1 - l.t : l.t; return t === 0 ? ctx.home : t === 1 ? ctx.away : undefined; };
  const out: string[] = [];
  const sounds: string[] = [];
  // gittermotoren (originalens kommentarkø, grid/matchEvents.ts): begivenheden og varianten er valgt af motoren som i originalen –
  // teksten slås direkte op (ingen filtrering, intet eget valg). <t2> = side2, ellers modstanderen; <d>/<N> = extra.
  if (l.ev) {
    const row = data[l.ev]?.[l.v ?? 0];
    if (!row) return null;
    const p1 = l.a, p2 = l.b, t1 = team(false);
    const s2 = l.t2 ?? (l.t === undefined ? undefined : 1 - l.t);
    const t2 = s2 === 0 ? ctx.home : s2 === 1 ? ctx.away : undefined;
    if (row[5]) sounds.push(row[5]);
    const text = pick(row) ?? gridText[l.ev]?.[lang as keyof GridText] ?? row[1];
    const txt = fill(text, { p1, p2, t1, t2, x: l.x }, ctx, da, lang, idx);
    const parts = txt.split('|').map((x) => x.trim()).filter(Boolean);
    out.push(...(report ? parts.slice(0, 1) : parts));
    if ((l.k === 'halftime' || l.k === 'fulltime') && ctx.score) out.push(ctx.score);
    return out.length ? { parts: out, sounds } : null;
  }
  const steps = MAP[l.k];
  if (!steps) return null;
  steps.forEach((st, si) => {
    if (st.raw === 'score') { if (ctx.score) out.push(ctx.score); return; }
    const p1 = st.p1 ? l[st.p1] : undefined, p2 = st.p2 ? l[st.p2] : undefined;
    const t1 = team(st.other), t2 = team(!st.other);
    const ok = (txt: string, en: boolean) => (!txt.includes('<p1>') || !!p1) && (!txt.includes('<p2>') || !!p2) && (!/<t1?>|<tc>/.test(txt) || !!t1) && (!txt.includes('<t2>') || !!t2)
      && (!txt.includes('<N>') || !!l.a) && !/<n>|<c>|<f>/.test(txt) && (!en || !st.only || st.only.test(txt));
    // samme udvalg som kamplinjen, så rapporten fortæller den samme variant
    const rows = st.ev.flatMap((e) => data![e] ?? []).filter((r) => { const x = game(r); return !!x && ok(r[1], true) && ok(x, false); });
    if (!rows.length) return;
    const tot = rows.reduce((a, r) => a + r[0], 0);
    let x = hash(idx * 31 + l.m * 7 + si) % tot;
    let row = rows[0];
    for (const r of rows) { x -= r[0]; if (x < 0) { row = r; break; } }
    if (row[5]) sounds.push(row[5]);
    const txt = fill(pick(row)!, { p1, p2, t1, t2, n: l.a }, ctx, da, lang, idx);
    // "|" = flere linjer efter hinanden i originalen: her én linje med punktum imellem (rapporten: kun den første)
    const parts = txt.split('|').map((x) => x.trim()).filter(Boolean);
    out.push(...(report ? parts.slice(0, 1) : parts));
  });
  return out.length ? { parts: out, sounds } : null;
}

/** pladsholderne i en af originalens tekster (fælles for MAP-vejen og gittermotorens begivenheder) */
function fill(txt: string, v: { p1?: string; p2?: string; t1?: string; t2?: string; x?: number; n?: string }, ctx: OrigCtx, da: boolean, lang: string, idx: number): string {
  const { p1, p2, t1, t2 } = v;
  const poss = (name: string) => (da ? (/[sxz]$/i.test(name) ? "'" : 's') : /s$/i.test(name) ? "'" : "'s");
  const num = v.x !== undefined ? String(v.x) : String(15 + (hash(idx + 7) % 30));
  return txt.replace(/<p1>\{s\}/g, p1 ? p1 + poss(p1) : '').replace(/<p2>\{s\}/g, p2 ? p2 + poss(p2) : '').replace(/<t2>\{s\}/g, t2 ? t2 + poss(t2) : '').replace(/<t1?>\{s\}/g, t1 ? t1 + poss(t1) : '')
    .replace(/<p1c>/g, (p1 ?? '').toUpperCase())
    .replace(/<p1>/g, p1 ?? '').replace(/<p2>/g, p2 ?? '').replace(/<tc>/g, (t1 ?? '').toUpperCase()).replace(/<t1?>/g, t1 ?? '').replace(/<t2>/g, t2 ?? '')
    .replace(/<Rf>/g, ctx.ref ? `${REF[lang]?.[0] ?? 'Referee'} ${ctx.ref}` : REF[lang]?.[2] ?? 'The referee')
    .replace(/<rf>/g, ctx.ref ? `${REF[lang]?.[1] ?? 'referee'} ${ctx.ref}` : REF[lang]?.[3] ?? 'the referee')
    .replace(/<d>/g, num).replace(/<N>/g, v.x !== undefined ? String(v.x) : v.n ?? '').replace(/<n>/g, num).replace(/<[cf]>/g, '')
    .replace(/<[YRO]>/g, '').replace(/\{s\}/g, '').replace(/\s+/g, ' ');
}
