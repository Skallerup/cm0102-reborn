// Development: udviklingsønsker, som GPT (Codex CLI på ejerens ChatGPT-abonnement) bygger på Mac minien – samme worker og
// samme protokol som Frontly (woocommerce-mcp/worker/frontly-worker.mjs, projekt worker/projekter/cm0102.json).
//
// Gang: ejeren opretter et ønske i admin → Development (eller fra et forslag) → godkender → workeren henter det via
// POST /api/admin?op=agent (Bearer UDVIKLING_AGENT_TOKEN), bygger på grenen codex/udvikling-<id>, kører tsc + de berørte tests,
// pusher grenen (aldrig main), opretter en PR og melder klar med resumé og ændringslogslinje → Vercel laver en preview af grenen →
// ejeren trykker "Set live": main flettes ind, ændringslog/version/RELEASE_LOG skrives på grenen (releaseEntry.ts), og PR'en
// squash-merges (UDVIKLING_GITHUB_TOKEN). CI kører bagefter som efter alle andre push til main.
//
// Redis (makeRedis → staging har sit eget præfiks): udv:seq, udv:ids (liste, nyeste først), udv:o:<id> (ønsket som JSON),
// udv:indst (workerens indstillinger), udv:status (workerens puls), udv:lease:<id> (kørslens leje, TTL), udv:vent:<id> (ventetid efter
// en fejl, TTL), udv:laas (én "næste" ad gangen). Lejen ligger i sin egen nøgle, så pulsen aldrig overskriver ejerens ændringer.
import { timingSafeEqual, randomUUID } from 'node:crypto';
import type { Redis } from '@upstash/redis';
import { applyRelease, type ReleaseItem } from './releaseEntry.js';

export type Status = 'udkast' | 'godkendt' | 'i_gang' | 'spoergsmaal' | 'klar' | 'live' | 'afvist';
export type Size = 'stor' | 'mellem' | 'lille';
export const SIZES: Size[] = ['stor', 'mellem', 'lille'];
export const EFFORTS = ['low', 'medium', 'high', 'xhigh'] as const;

export interface Wish {
  id: number; type: 'udvikling' | 'opgave'; titel: string; beskrivelse: string; status: Status; size: Size;
  gpt_model?: string | null; gpt_effort?: string | null; forslag?: number | null;
  oprettet: string; opdateret: string; godkendt?: string | null; startet?: string | null; sat_live?: string | null;
  koersel?: string | null; forsoeg: number; koert_med?: string | null; konflikt?: boolean;
  branch?: string | null; pr?: number | null; resume?: string | null; merge_sha?: string | null; version?: string | null;
  aendringslog?: ReleaseItem | null;
  samtale: { af: string; tekst: string; tid: string }[];
  trin: { tid: string; tekst: string }[];
}
interface ModelChoice { model: string; effort: string }
export interface WorkerSettings { pause: boolean; noedstop: boolean; grund: string | null; timeout_min: number; kvote_graense: number; maks_fejl_i_traek: number; modeller: Record<Size, ModelChoice> }
interface Run { id: number; titel: string; model: string; effort: string; resultat: 'klar' | 'spoergsmaal' | 'fejl' | 'kvote' | 'afbrudt'; start: string; slut: string }
export interface WorkerStatus {
  puls: string | null; host: string | null; version: string | null; codex_version: string | null;
  konto: { type: string; plan: string | null } | null;
  kvote: { primaer: Window | null; sekundaer: Window | null; credits: boolean | null; tilladt: boolean | null; hentet: string } | null;
  kvote_pause_til: string | null;
  modeller_tilgaengelige: { id: string; navn: string; efforts: string[] }[];
  aktuel: { id: number; titel: string; model: string; effort: string; start: string; fase: string } | null;
  fejl_i_traek: number; gennemfoert: number; fejlet: number; historik: Run[];
}
interface Window { brugt_pct: number; nulstilles: string | null; vindue_min: number | null }

/** Fejlede forsøg pr. ønske, før det stopper og venter på ejeren. */
export const MAX_FAILS = 3;
/** Lejetid i sekunder – forlænges af workerens puls (hvert minut). */
const LEASE_S = 15 * 60;
const ASTRA = 'gpt-6.3-astra';
const DEFAULTS: WorkerSettings = {
  pause: false, noedstop: false, grund: null, timeout_min: 90, kvote_graense: 95, maks_fejl_i_traek: 5,
  modeller: { stor: { model: ASTRA, effort: 'high' }, mellem: { model: ASTRA, effort: 'medium' }, lille: { model: ASTRA, effort: 'low' } },
};
const EMPTY_STATUS: WorkerStatus = {
  puls: null, host: null, version: null, codex_version: null, konto: null, kvote: null, kvote_pause_til: null, modeller_tilgaengelige: [],
  aktuel: null, fejl_i_traek: 0, gennemfoert: 0, fejlet: 0, historik: [],
};

export const branchFor = (id: number) => `codex/udvikling-${id}`;
const BRANCH = /^codex\/udvikling-\d+$/;
// repoet fra Vercels systemvariabler (tests/noRepoLink.test.ts: repoets navn må ikke stå i koden); UDVIKLING_REPO overstyrer
const REPO = () => process.env.UDVIKLING_REPO
  || (process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}` : '');
const now = () => new Date().toISOString();
const clip = (v: unknown, n: number) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, n);
export const gptModel = (v: unknown) => (typeof v === 'string' && /^[\w.:-]{1,60}$/.test(v.trim()) ? v.trim() : null);
export const gptEffort = (v: unknown) => (typeof v === 'string' && (EFFORTS as readonly string[]).includes(v) ? v : null);
const parse = <T,>(v: unknown): T | null => (v == null ? null : (typeof v === 'string' ? JSON.parse(v) : v) as T);

/** Regler til Codex (står i opgaven – AGENTS.md/CLAUDE.md gælder derudover). */
export const RULES = [
  'Arbejd kun på grenen i opgaven. Commit, push og merge ikke – workeren gør det. Brug aldrig scripts/ship.sh eller scripts/shipq.sh.',
  'Rør IKKE versionen i package.json/package-lock.json, src/ui/changelogData.ts eller docs/RELEASE_LOG.md – ændringslog, version og udgivelseslog skrives automatisk, når ejeren trykker "Set live".',
  'Skriv i stedet ændringslogslinjen i `.gpt-ud/aendringslog.json`: {"da": "…", "en": "…", "log": "teknisk linje til RELEASE_LOG på dansk", "nyt_spil": false} – kort og i samme stil som linjerne i src/ui/changelogData.ts. nyt_spil = true kun hvis ændringen kræver et nyt spil.',
  'Følg 1:1-reglen (originalens logik og tekster) og i18n-reglen (nye tekster på alle 10 sprog). CM Reborns egne tilføjelser kun i Game Options.',
  'Kør ikke e2e, soak, oraklet, scripts/measure.mjs eller lange sæsonmålinger – Mac minien har ikke originalens filer, og CI kører hele pakken efter udgivelsen. Kræver opgaven det, så skriv et spørgsmål.',
  'Rør aldrig hemmeligheder, .env-filer eller Vercel-miljøvariabler.',
];
const RULES_TASK = ['Kun læsning og analyse af repoet – ingen ændringer i filerne. Svaret (resumé) er til ejeren: dansk, gerne med filhenvisninger.'];
const CONFLICT_TASK = (b: string) => [
  '## Kun konfliktløsning',
  '',
  `Ønsket er færdigt, men grenen ${b} kan ikke flettes med main (andre ændringer er gået live imens). Byg IKKE noget nyt, og ret ikke i funktionen.`,
  '1. `git merge origin/main` på grenen (workeren har hentet main).',
  '2. Løs konflikterne, så begge sider bevares – forstå begge ændringer, vælg aldrig blindt én side. Version og ændringslog skrives først ved "Set live", så de hører ikke til grenen.',
  '3. tsc og de berørte tests skal være grønne. Skriv et kort resumé af, hvad der var i konflikt, og hvordan det blev løst.',
  'Kan konflikten ikke løses sikkert, så skriv et spørgsmål og forklar hvorfor.',
].join('\n');

/* ------------------------------------------------------------------ lager */

export function store(redis: Redis) {
  const get = async (id: number) => parse<Wish>(await redis.get(`udv:o:${id}`));
  const put = async (o: Wish) => { o.opdateret = now(); await redis.set(`udv:o:${o.id}`, JSON.stringify(o)); return o; };
  const step = (o: Wish, tekst: string) => { o.trin = [...(o.trin ?? []), { tid: now(), tekst: clip(tekst, 600) }].slice(-60); };
  const settings = async (): Promise<WorkerSettings> => { const v = parse<Partial<WorkerSettings>>(await redis.get('udv:indst')) ?? {}; return { ...DEFAULTS, ...v, modeller: { ...DEFAULTS.modeller, ...(v.modeller ?? {}) } }; };
  const status = async (): Promise<WorkerStatus> => ({ ...EMPTY_STATUS, ...(parse<Partial<WorkerStatus>>(await redis.get('udv:status')) ?? {}) });
  const setStatus = async (f: (s: WorkerStatus) => WorkerStatus) => redis.set('udv:status', JSON.stringify(f(await status())));
  const list = async (n = 200) => {
    const ids = ((await redis.lrange<number>('udv:ids', 0, n - 1)) ?? []).map(Number);
    if (!ids.length) return [] as Wish[];
    const rows = await redis.mget<unknown[]>(...ids.map((i) => `udv:o:${i}`));
    return rows.map((r) => parse<Wish>(r)).filter((x): x is Wish => !!x);
  };
  const modelFor = async (o: Pick<Wish, 'size' | 'gpt_model' | 'gpt_effort'>): Promise<ModelChoice> => {
    const std = (await settings()).modeller[o.size] ?? DEFAULTS.modeller.mellem;
    return { model: o.gpt_model || std.model, effort: o.gpt_effort || std.effort };
  };
  return { redis, get, put, step, settings, status, setStatus, list, modelFor };
}
type Store = ReturnType<typeof store>;

/* ------------------------------------------------------------------ admin */

export async function adminOverview(s: Store) {
  const [wishes, settings, status] = await Promise.all([s.list(), s.settings(), s.status()]);
  const online = Boolean(status.puls && Date.now() - Date.parse(status.puls) < 3 * 60_000);
  return {
    wishes, settings, status, online, preview: previewBase(),
    config: { agent: Boolean(process.env.UDVIKLING_AGENT_TOKEN?.trim()), github: Boolean(process.env.UDVIKLING_GITHUB_TOKEN?.trim()), repo: REPO() },
  };
}

/** Grenens preview: Vercels grenadresse (VERCEL_BRANCH_URL for main → samme mønster for grenen). */
function previewBase(): string | null {
  const u = process.env.VERCEL_BRANCH_URL;
  return u && u.includes('-git-main-') ? u : null;
}
export const previewFor = (base: string | null, branch?: string | null) =>
  base && branch ? `https://${base.replace('-git-main-', `-git-${branch.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-`)}` : null;

export async function createWish(s: Store, a: Record<string, unknown>, by: string) {
  const titel = clip(a.titel, 140), beskrivelse = clip(a.beskrivelse, 20_000);
  if (titel.length < 3 || beskrivelse.length < 10) throw new Error('Title and description are required.');
  const id = Number(await s.redis.incr('udv:seq'));
  const o: Wish = {
    id, type: a.type === 'opgave' ? 'opgave' : 'udvikling', titel, beskrivelse, status: a.godkend ? 'godkendt' : 'udkast',
    size: SIZES.includes(a.size as Size) ? (a.size as Size) : 'mellem', gpt_model: gptModel(a.gpt_model), gpt_effort: gptEffort(a.gpt_effort),
    forslag: Number(a.forslag) > 0 ? Number(a.forslag) : null, oprettet: now(), opdateret: now(), godkendt: a.godkend ? now() : null,
    forsoeg: 0, samtale: [], trin: [], branch: null,
  };
  s.step(o, `Oprettet af ${by}${a.godkend ? ' og godkendt' : ''}`);
  await s.put(o);
  await s.redis.lpush('udv:ids', id);
  return o;
}

/** Ejerens handlinger på ét ønske. */
export async function wishAction(s: Store, id: number, action: string, a: Record<string, unknown>, by: string) {
  const o = await s.get(id);
  if (!o) throw new Error('Unknown wish.');
  const editable = ['udkast', 'spoergsmaal', 'afvist', 'klar'].includes(o.status);
  switch (action) {
    case 'edit': {
      if (!editable) throw new Error('Only drafts, questions, rejected and ready wishes can be edited.');
      if (a.titel !== undefined) o.titel = clip(a.titel, 140) || o.titel;
      if (a.beskrivelse !== undefined) o.beskrivelse = clip(a.beskrivelse, 20_000) || o.beskrivelse;
      if (a.size !== undefined && SIZES.includes(a.size as Size)) o.size = a.size as Size;
      if (a.gpt_model !== undefined) o.gpt_model = gptModel(a.gpt_model);
      if (a.gpt_effort !== undefined) o.gpt_effort = gptEffort(a.gpt_effort);
      if (a.aendringslog !== undefined) o.aendringslog = cleanChangelog(a.aendringslog);
      break;
    }
    case 'approve':
      if (!['udkast', 'afvist', 'spoergsmaal'].includes(o.status)) throw new Error(`Cannot approve a wish with status ${o.status}.`);
      o.status = 'godkendt'; o.godkendt = now(); o.forsoeg = 0;
      if (o.type === 'udvikling') o.branch ??= branchFor(o.id);
      await s.redis.del(`udv:vent:${o.id}`);
      s.step(o, `Godkendt af ${by} – i køen til GPT`);
      break;
    case 'reply': {
      const t = clip(a.tekst, 6000);
      if (t.length < 2) throw new Error('Write a reply.');
      o.samtale = [...(o.samtale ?? []), { af: by, tekst: t, tid: now() }].slice(-40);
      if (['spoergsmaal', 'klar', 'afvist'].includes(o.status)) {
        o.status = 'godkendt'; o.forsoeg = 0; o.konflikt = false;
        if (o.type === 'udvikling') o.branch ??= branchFor(o.id);
        await s.redis.del(`udv:vent:${o.id}`);
        s.step(o, `${by} svarede – GPT fortsætter på grenen`);
      } else s.step(o, `${by} kommenterede`);
      break;
    }
    case 'reject':
      if (o.status === 'live') throw new Error('The wish is already live.');
      o.status = 'afvist'; o.koersel = null;
      await s.redis.del(`udv:lease:${o.id}`);
      s.step(o, `Afvist af ${by}`);
      break;
    case 'live':
      return setLive(s, o, by);
    default:
      throw new Error('Unknown action.');
  }
  return s.put(o);
}

function cleanChangelog(v: unknown): ReleaseItem | null {
  if (!v || typeof v !== 'object') return null;
  const x = v as Record<string, unknown>;
  const da = clip(x.da, 600), en = clip(x.en, 600);
  if (!da && !en) return null;
  return { da, en, log: clip(x.log, 600) || undefined, newGame: x.newGame === true || x.nyt_spil === true };
}

export async function saveSettings(s: Store, a: Record<string, unknown>, by: string) {
  const v = await s.settings();
  if (a.genoptag) { v.pause = false; v.noedstop = false; v.grund = null; await s.setStatus((st) => ({ ...st, fejl_i_traek: 0, kvote_pause_til: null })); }
  if (typeof a.pause === 'boolean') { v.pause = a.pause; v.grund = a.pause ? `Paused by ${by}` : null; }
  if (a.noedstop) { v.noedstop = true; v.pause = true; v.grund = `Emergency stop by ${by}`; }
  if (a.timeout_min !== undefined) v.timeout_min = Math.min(480, Math.max(10, Math.round(Number(a.timeout_min) || 90)));
  if (a.kvote_graense !== undefined) v.kvote_graense = Math.min(100, Math.max(50, Math.round(Number(a.kvote_graense) || 95)));
  if (a.modeller && typeof a.modeller === 'object') {
    for (const k of SIZES) {
      const m = (a.modeller as Record<string, { model?: unknown; effort?: unknown }>)[k];
      if (!m) continue;
      const model = gptModel(m.model), effort = gptEffort(m.effort);
      if (!model || !effort) throw new Error(`Invalid model or effort for ${k}.`);
      v.modeller[k] = { model, effort };
    }
  }
  await s.redis.set('udv:indst', JSON.stringify(v));
  return v;
}

/* ------------------------------------------------------------------ Set live (GitHub) */

async function gh<T = Record<string, unknown>>(method: string, path: string, body?: unknown, accept = 'application/vnd.github+json'): Promise<{ status: number; data: T }> {
  const token = process.env.UDVIKLING_GITHUB_TOKEN?.trim();
  if (!token) throw new Error('UDVIKLING_GITHUB_TOKEN is not set in Vercel.');
  const r = await fetch(`https://api.github.com/${path}`, {
    method, headers: { authorization: `Bearer ${token}`, accept, 'x-github-api-version': '2022-11-28', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(30_000),
  });
  const text = await r.text();
  let data: unknown = text;
  try { data = text ? JSON.parse(text) : {}; } catch { /* rå fil */ }
  return { status: r.status, data: data as T };
}
const ghOk = async <T = Record<string, unknown>>(method: string, path: string, body?: unknown, accept?: string) => {
  const r = await gh<T>(method, path, body, accept);
  if (r.status >= 300) throw new Error(`GitHub ${method} ${path.split('?')[0]}: ${r.status} ${(r.data as { message?: string })?.message ?? ''}`.trim());
  return r.data;
};
const rawFile = (repo: string, path: string, ref: string) => ghOk<string>('GET', `repos/${repo}/contents/${path}?ref=${encodeURIComponent(ref)}`, undefined, 'application/vnd.github.raw+json');

/**
 * "Set live": flet main ind i grenen (konflikt → tilbage til GPT som konfliktløsning), skriv ændringslog + version + RELEASE_LOG
 * som én commit på grenen, og squash-merge PR'en på netop den commit. Rykker main imens, prøves det igen (højst 3 gange).
 */
async function setLive(s: Store, o: Wish, by: string) {
  if (o.status !== 'klar' || o.type !== 'udvikling' || !o.pr || !o.branch || !BRANCH.test(o.branch)) throw new Error('Only ready development wishes with a pull request can be set live.');
  const item = o.aendringslog;
  if (!item?.da || !item?.en) throw new Error('Write the changelog line (Danish and English) before setting it live.');
  const repo = REPO(), b = o.branch;
  const pr = await ghOk<{ state: string; merged: boolean; head: { ref: string } }>('GET', `repos/${repo}/pulls/${o.pr}`);
  if (pr.head.ref !== b) throw new Error(`PR #${o.pr} is not for ${b}.`);
  if (pr.merged || pr.state !== 'open') throw new Error(`PR #${o.pr} is ${pr.merged ? 'already merged' : 'closed'}.`);
  for (let attempt = 1; attempt <= 3; attempt++) {
    const m = await gh('POST', `repos/${repo}/merges`, { base: b, head: 'main', commit_message: `Flet main ind i ${b}` });
    if (m.status === 409) {
      o.status = 'godkendt'; o.konflikt = true; o.forsoeg = 0;
      await s.redis.del(`udv:vent:${o.id}`);
      s.step(o, `⚠️ ${by} trykkede Set live, men grenen er i konflikt med main – GPT løser konflikten, derefter "Set live" igen`);
      await s.put(o);
      return { ok: true, live: false, konflikt: true, wish: o };
    }
    if (m.status >= 300) throw new Error(`GitHub merge main → ${b}: ${m.status}`);
    // Ændringslog/version/udgivelseslog på grenens nyeste commit (efter fletningen)
    const ref = await ghOk<{ object: { sha: string } }>('GET', `repos/${repo}/git/ref/heads/${b}`);
    const head = ref.object.sha;
    const [changelog, packageJson, packageLock, releaseLog] = await Promise.all(
      ['src/ui/changelogData.ts', 'package.json', 'package-lock.json', 'docs/RELEASE_LOG.md'].map((p) => rawFile(repo, p, head)),
    );
    const r = applyRelease({ changelog, packageJson, packageLock, releaseLog }, item);
    const commit = await ghOk<{ tree: { sha: string } }>('GET', `repos/${repo}/git/commits/${head}`);
    const tree = await ghOk<{ sha: string }>('POST', `repos/${repo}/git/trees`, {
      base_tree: commit.tree.sha,
      tree: [['src/ui/changelogData.ts', r.changelog], ['package.json', r.packageJson], ['package-lock.json', r.packageLock], ['docs/RELEASE_LOG.md', r.releaseLog]]
        .map(([path, content]) => ({ path, mode: '100644', type: 'blob', content })),
    });
    const rel = await ghOk<{ sha: string }>('POST', `repos/${repo}/git/commits`, { message: `v${r.version}: ændringslog og udgivelseslog`, tree: tree.sha, parents: [head] });
    await ghOk('PATCH', `repos/${repo}/git/refs/heads/${b}`, { sha: rel.sha });
    const merge = await gh<{ sha?: string; message?: string }>('PUT', `repos/${repo}/pulls/${o.pr}/merge`, {
      merge_method: 'squash', sha: rel.sha, commit_title: `v${r.version}: ${o.titel} (#${o.pr})`.slice(0, 250),
      commit_message: `${(o.resume ?? '').slice(0, 3000)}\n\nCM Reborn #${o.id} – bygget af GPT på Mac minien, sat live af ${by}.`,
    });
    if (merge.status === 200 && merge.data.sha) {
      o.status = 'live'; o.sat_live = now(); o.merge_sha = merge.data.sha; o.version = r.version; o.konflikt = false;
      s.step(o, `🚀 Sat live af ${by} (v${r.version}, ${merge.data.sha.slice(0, 7)}) – Vercel udgiver, CI kører`);
      await gh('DELETE', `repos/${repo}/git/refs/heads/${b}`).catch(() => null);
      await s.put(o);
      return { ok: true, live: true, version: r.version, sha: merge.data.sha, wish: o };
    }
    // 405/409: main rykkede (fx en anden udgivelse med samme versionsnummer) – grenens udgivelsescommit fjernes og der prøves igen
    await ghOk('PATCH', `repos/${repo}/git/refs/heads/${b}`, { sha: head, force: true });
    if (attempt === 3) throw new Error(`GitHub could not merge PR #${o.pr}: ${merge.status} ${merge.data.message ?? ''}`.trim());
    await new Promise((res) => setTimeout(res, 2000));
  }
  throw new Error('unreachable');
}

/* ------------------------------------------------------------------ workeren (Mac minien) */

export function agentAuth(req: Request) {
  const key = process.env.UDVIKLING_AGENT_TOKEN?.trim();
  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
  if (!key || key.length < 32 || !given) return false;
  const a = Buffer.from(key), b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function control(s: Store, koersel?: string, id?: number) {
  const v = await s.settings();
  const st = await s.status();
  let afbryd = false;
  if (koersel && id) { const o = await s.get(id); afbryd = !o || o.koersel !== koersel || o.status !== 'i_gang'; }
  const kvotePause = st.kvote_pause_til && Date.parse(st.kvote_pause_til) > Date.now() ? st.kvote_pause_til : null;
  return { pause: v.pause, noedstop: v.noedstop, pause_grund: v.grund, kvote_pause_til: kvotePause, afbryd: afbryd || v.noedstop, timeout_min: v.timeout_min, kvote_graense: v.kvote_graense };
}

async function taskFor(s: Store, o: Wish, koersel: string, c: ModelChoice) {
  const b = o.branch ?? branchFor(o.id);
  return {
    id: o.id, koersel, type: o.type, titel: o.titel, beskrivelse: o.beskrivelse, plan: '', model: c.model, effort: c.effort, forsoeg: o.forsoeg,
    gren: o.type === 'udvikling' ? b : null, tidligere_resume: o.resume ?? null, kommentarer: o.samtale.map((k) => ({ af: k.af, tekst: k.tekst })),
    ...(o.type === 'udvikling' && o.konflikt ? { kun_konfliktloesning: CONFLICT_TASK(b) } : {}),
    regler: o.type === 'udvikling' ? RULES : RULES_TASK,
  };
}

async function finish(s: Store, o: Wish, resultat: Run['resultat']) {
  await s.redis.del(`udv:lease:${o.id}`);
  await s.setStatus((st) => {
    const start = st.aktuel?.id === o.id ? st.aktuel.start : o.startet ?? now();
    const run: Run = { id: o.id, titel: o.titel, model: st.aktuel?.model ?? '', effort: st.aktuel?.effort ?? '', resultat, start, slut: now() };
    const ok = resultat === 'klar' || resultat === 'spoergsmaal';
    return {
      ...st, aktuel: st.aktuel?.id === o.id ? null : st.aktuel, historik: [run, ...st.historik].slice(0, 20),
      gennemfoert: st.gennemfoert + (resultat === 'klar' ? 1 : 0), fejlet: st.fejlet + (resultat === 'fejl' ? 1 : 0),
      fejl_i_traek: ok ? 0 : resultat === 'fejl' ? st.fejl_i_traek + 1 : st.fejl_i_traek,
    };
  });
}

async function pulse(s: Store, a: Record<string, any>) {
  if (a.id && a.koersel) {
    const o = await s.get(Number(a.id));
    if (o?.koersel === String(a.koersel) && o.status === 'i_gang') await s.redis.set(`udv:lease:${o.id}`, o.koersel, { ex: LEASE_S });
  }
  const win = (w: any): Window | null => (w && Number.isFinite(Number(w.brugt_pct)) ? { brugt_pct: Math.max(0, Math.min(100, Number(w.brugt_pct))), nulstilles: w.nulstilles ? new Date(w.nulstilles).toISOString() : null, vindue_min: w.vindue_min ? Number(w.vindue_min) : null } : null);
  await s.setStatus((st) => ({
    ...st, puls: now(),
    host: a.host ? clip(a.host, 80) : st.host, version: a.version ? clip(a.version, 40) : st.version, codex_version: a.codex_version ? clip(a.codex_version, 40) : st.codex_version,
    konto: a.konto ? { type: clip(a.konto.type, 20), plan: a.konto.plan ? clip(a.konto.plan, 30) : null } : st.konto,
    kvote: a.kvote ? { primaer: win(a.kvote.primaer), sekundaer: win(a.kvote.sekundaer), credits: typeof a.kvote.credits === 'boolean' ? a.kvote.credits : null, tilladt: typeof a.kvote.tilladt === 'boolean' ? a.kvote.tilladt : null, hentet: now() } : st.kvote,
    modeller_tilgaengelige: Array.isArray(a.modeller) ? a.modeller.slice(0, 30).map((m: any) => ({ id: clip(m.id, 60), navn: clip(m.navn ?? m.id, 60), efforts: Array.isArray(m.efforts) ? m.efforts.map(String).slice(0, 6) : [] })).filter((m: { id: string }) => m.id) : st.modeller_tilgaengelige,
    aktuel: st.aktuel && a.fase && Number(a.id) === st.aktuel.id ? { ...st.aktuel, fase: clip(a.fase, 80) } : st.aktuel,
  }));
  return control(s, a.koersel ? String(a.koersel) : undefined, Number(a.id) || undefined);
}

async function next(s: Store, info: Record<string, unknown>) {
  await pulse(s, info);
  const c = await control(s);
  if (c.pause || c.kvote_pause_til) return { intet: true, grund: c.pause_grund ?? `Quota used – waiting until ${c.kvote_pause_til}`, ...c };
  const koersel = randomUUID();
  if (!(await s.redis.set('udv:laas', koersel, { nx: true, ex: 30 }))) return { intet: true, grund: 'Busy.', ...c };
  try {
    const wishes = (await s.list(500)).filter((o) => o.status === 'godkendt' || o.status === 'i_gang');
    const waiting = wishes.length ? await s.redis.mget<(string | null)[]>(...wishes.flatMap((o) => [`udv:vent:${o.id}`, `udv:lease:${o.id}`])) : [];
    const free = wishes.filter((o, i) => !waiting[2 * i] && !(o.status === 'i_gang' && waiting[2 * i + 1]))
      .sort((a, b) => (a.godkendt ?? a.oprettet).localeCompare(b.godkendt ?? b.oprettet) || a.id - b.id);
    const o = free[0];
    if (!o) return { intet: true, grund: 'No tasks in the queue.', ...c };
    if (o.status === 'i_gang') {
      o.forsoeg += 1;
      s.step(o, `🔁 Workeren svarede ikke i 15 minutter – startes igen (forsøg ${o.forsoeg + 1} af ${MAX_FAILS})`);
      if (o.forsoeg >= MAX_FAILS) { await stopAfterFails(s, o, 'workeren gik ned eller svarede ikke'); return { intet: true, grund: `Wish #${o.id} failed ${MAX_FAILS} times.`, ...c }; }
    }
    const choice = await s.modelFor(o);
    o.status = 'i_gang'; o.koersel = koersel; o.startet = now(); o.koert_med = `${choice.model} · ${choice.effort}`;
    if (o.type === 'udvikling') o.branch ??= branchFor(o.id);
    s.step(o, `GPT er startet på Mac minien (${o.koert_med})${o.konflikt ? ' – løser konflikten med main' : ''}`);
    await s.put(o);
    await s.redis.set(`udv:lease:${o.id}`, koersel, { ex: LEASE_S });
    await s.setStatus((st) => ({ ...st, aktuel: { id: o.id, titel: o.titel, model: choice.model, effort: choice.effort, start: now(), fase: 'starter' } }));
    return { opgave: await taskFor(s, o, koersel, choice), ...c };
  } finally {
    await s.redis.del('udv:laas');
  }
}

async function stopAfterFails(s: Store, o: Wish, tekst: string) {
  o.status = 'spoergsmaal'; o.koersel = null;
  s.step(o, `⛔ GPT har fejlet ${MAX_FAILS} gange (${tekst.slice(0, 200)}) – stoppet. Svar på ønsket for at prøve igen.`);
  await s.put(o);
  await s.redis.del(`udv:lease:${o.id}`);
}

/** POST /api/admin?op=agent – workerens protokol (som Frontlys /api/udvikling/agent). */
export async function agentCall(s: Store, b: Record<string, any>) {
  const info = { host: b.host, version: b.version, codex_version: b.codex_version };
  switch (b.handling) {
    case 'naeste': return { body: await next(s, info) };
    case 'puls': return { body: await pulse(s, { ...info, id: b.id, koersel: b.koersel, fase: b.fase, kvote: b.kvote, konto: b.konto, modeller: b.modeller }) };
    case 'genoptag': {
      const o = await s.get(Number(b.id));
      const c = await control(s);
      if (!o || o.koersel !== String(b.koersel ?? '') || o.status !== 'i_gang' || c.noedstop) return { body: { intet: true, grund: 'The task is no longer the worker’s.', ...c } };
      await s.redis.set(`udv:lease:${o.id}`, o.koersel, { ex: LEASE_S });
      s.step(o, 'GPT-workeren er genstartet – fortsætter, hvor den slap');
      await s.put(o);
      return { body: { opgave: await taskFor(s, o, o.koersel, await s.modelFor(o)), ...c } };
    }
    case 'kvote':
      if (!b.id) return { body: await quota(s, null, b.nulstilles) };
  }
  const id = Number(b.id);
  if (!Number.isInteger(id) || id < 1 || !b.koersel) return { status: 400, body: { error: 'id og koersel mangler' } };
  const o = await s.get(id);
  if (!o || o.koersel !== String(b.koersel) || o.status !== 'i_gang') return { status: 409, body: { error: `Ønske #${id} er ikke længere denne kørsels.`, afbryd: true } };
  const t = clip(b.tekst, 20_000);
  switch (b.handling) {
    case 'status':
      if (t.length < 3) break;
      s.step(o, `GPT: ${t.slice(0, 300)}`); await s.put(o);
      return { body: { ok: true } };
    case 'spoergsmaal':
      if (t.length < 3) break;
      o.status = 'spoergsmaal'; o.koersel = null;
      o.samtale = [...o.samtale, { af: 'GPT', tekst: t.slice(0, 6000), tid: now() }].slice(-40);
      s.step(o, '❓ GPT har et spørgsmål');
      await s.put(o); await finish(s, o, 'spoergsmaal');
      return { body: { ok: true } };
    case 'klar': {
      if (t.length < 3) break;
      o.status = 'klar'; o.koersel = null; o.resume = t.slice(0, 8000); o.konflikt = false;
      if (o.type === 'udvikling') {
        if (!b.branch || !BRANCH.test(String(b.branch))) return { status: 400, body: { error: 'ugyldig gren' } };
        o.branch = String(b.branch);
        if (Number(b.pr) > 0) o.pr = Number(b.pr);
        const log = cleanChangelog(b.aendringslog);
        if (log) o.aendringslog = log;
      }
      s.step(o, o.type === 'udvikling' ? `✅ Klar til test – PR #${o.pr ?? '?'} på ${o.branch}` : '✅ Svaret er klar');
      await s.put(o); await finish(s, o, 'klar');
      return { body: { ok: true } };
    }
    case 'fejl': {
      o.forsoeg += 1; o.koersel = null;
      await finish(s, o, 'fejl');
      if (o.forsoeg >= MAX_FAILS) await stopAfterFails(s, o, t || 'ukendt fejl');
      else {
        o.status = 'godkendt';
        await s.redis.set(`udv:vent:${o.id}`, '1', { ex: 600 * o.forsoeg });
        s.step(o, `⚠️ GPT-kørslen fejlede: ${(t || 'ukendt fejl').slice(0, 250)} – prøves igen om ${10 * o.forsoeg} minutter (forsøg ${o.forsoeg + 1} af ${MAX_FAILS})`);
        await s.put(o);
      }
      const v = await s.settings(), st = await s.status();
      if (st.fejl_i_traek >= v.maks_fejl_i_traek && !v.pause) await s.redis.set('udv:indst', JSON.stringify({ ...v, pause: true, grund: `Paused automatically after ${st.fejl_i_traek} failures in a row` }));
      return { body: { ok: true, forsoeg: o.forsoeg } };
    }
    case 'kvote': return { body: await quota(s, o, b.nulstilles) };
    case 'afbrudt':
      o.status = 'godkendt'; o.koersel = null;
      s.step(o, b.tekst ? `⏹️ GPT-kørslen startede ikke: ${clip(b.tekst, 300)} – ligger i køen igen` : '⏹️ GPT-kørslen blev stoppet – ligger i køen igen');
      await s.put(o); await finish(s, o, 'afbrudt');
      return { body: { ok: true } };
  }
  return { status: 400, body: { error: 'Ukendt handling eller tom tekst' } };
}

async function quota(s: Store, o: Wish | null, til: unknown) {
  const at = typeof til === 'string' && !Number.isNaN(Date.parse(til)) ? new Date(til) : new Date(Date.now() + 3_600_000);
  if (o) {
    o.status = 'godkendt'; o.koersel = null;
    s.step(o, `⏸️ Codex-kvoten på abonnementet er brugt op – fortsætter ca. ${at.toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen', dateStyle: 'short', timeStyle: 'short' })}`);
    await s.put(o); await finish(s, o, 'kvote');
  }
  await s.setStatus((st) => ({ ...st, kvote_pause_til: at.toISOString() }));
  return { ok: true, kvote_pause_til: at.toISOString() };
}
