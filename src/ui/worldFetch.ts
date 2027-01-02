// Databasernes hentning uden afhængigheder af siden (window/localStorage/IndexedDB) – bruges både af hovedtråden (world.ts) og af nyt spils
// Web Worker (newGameWorker.ts), som (hukommelse, iPhone 21/11) selv henter og parser databasen, så hovedtråden aldrig holder den hele.
import type { WorldData } from '../game/newgame';
import type { CMWorld } from '../game/data/cm0102';
import { beat } from '../game/beat';

export type CommunityEdit = { kind: string; target: string; field: string; value: string };

// De originale CM 01/02-databaser: 3.9.60 (udgivelsen – den, originalen selv bruger til 2001/02) og 3.9.65 (rettelser,
// stadig 01/02-trupperne) med fællesskabets svenske rettelse ("Swedish_fixed"), samt 3.9.68 (02/03-trupperne med
// 01/02-startdatoen). Den svenske rettelse ændrer kun skjulte svenske klubber – spillere, trupper og økonomi er de samme.
export const ORIGINAL_VERSIONS = ['3.9.60', '3.9.65', '3.9.68'] as const;
export type OriginalVersion = (typeof ORIGINAL_VERSIONS)[number];
/** `size` = originalens databasestørrelse (ui/dbSize.ts): Normal findes kun for 3.9.60 (world-original-normal.json, CM_DBSIZE=2) */
export const originalFile = (v: OriginalVersion, size: 'normal' | 'maximum' = 'maximum') => (v === '3.9.60' ? (size === 'normal' ? 'world-original-normal.json' : 'world-original.json') : `world-original-${v.replace(/\./g, '')}.json`);

const base = () => import.meta.env.BASE_URL;

/** (10/12, "NewGameInterrupted … step worker-start 0 % at 0 s" hos tre spillere – 20–83 s uden en eneste besked) databasen er 30–50 MB; hentningen
 *  havde hverken fremgang eller tidsgrænse, så en langsom eller gået i stå forbindelse så ud som en død arbejder. Nu: bytes meldes undervejs
 *  (`onFetchProgress`), og kommer der ingen bytes i DOWNLOAD_STALL_MS, fejler hentningen med en klar besked (som `download stalled`). */
export const DOWNLOAD_STALL_MS = 45000;
let fetchProgress: ((got: number, total: number) => void) | null = null;
export function onFetchProgress(cb: ((got: number, total: number) => void) | null) { fetchProgress = cb; }

// En afbrudt hentning kan allerede have leveret svarhovedet. Workbox gemmer
// world.json med revision i URL'en; de ældre databaser ligger i big-data.
async function cachedDatabase(url: string, file: string): Promise<Uint8Array | undefined> {
  const modern = file === 'world.json';
  const entry = typeof __WORLD_PRECACHE__ !== 'undefined' ? __WORLD_PRECACHE__ : null;
  if (modern && (!entry?.revision || url !== `${base()}data/world.json`)) return;
  const expected = modern ? entry?.sha256 : typeof __ORIGINAL_HASHES__ !== 'undefined' && __ORIGINAL_HASHES__[file];
  if (!expected) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const match = modern ? caches.match(`${url}?__WB_REVISION__=${entry?.revision}`) : caches.match(url, { cacheName: 'big-data' });
    return await Promise.race([
      match.then(async r => {
        if (r?.status !== 200 || r.redirected || r.headers.has('content-range')) return;
        const length = Number(r.headers.get('content-length'));
        const bytes = new Uint8Array(await r.arrayBuffer());
        if (!r.headers.has('content-encoding') && length && length !== bytes.length) return;
        // Normal og Maximum har begge source 3.9.60. Kræv præcis filen
        // fra dette build, også ved gyldig JSON med samme længde og udgave.
        const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
        if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') === expected) return bytes;
      }),
      new Promise<undefined>(resolve => { timer = setTimeout(() => resolve(undefined), 5000); }),
    ]);
  } catch { return undefined; }
  finally { clearTimeout(timer); }
}

/** henter en fil som bytes med fremgang og en vagt mod stilstand (ingen bytes i `stallMs` – også før svarets hoved) */
export async function fetchBytes(url: string, stallMs = DOWNLOAD_STALL_MS, side?: AbortSignal): Promise<Uint8Array> {
  const ac = new AbortController();
  const progress = (got: number, total: number) => { if (!side) fetchProgress?.(got, total); };
  let stalled = false, timer: ReturnType<typeof setTimeout> | undefined;
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  // En hentning kan mangle svar på abort allerede før der findes en
  // stream at lukke. Frigiv også ventetiden på svarhovedet i det tilfælde.
  let stop!: (reason: DOMException) => void;
  const cancelled = new Promise<never>((_, reject) => { stop = reject; });
  const cancel = () => {
    stop(new DOMException('aborted', 'AbortError'));
    ac.abort();
    // Et leveret stream-svar (fx fra service workeren) kan være
    // uafhængigt af signalet. Slip også den ventende read().
    void reader?.cancel().catch(() => {});
  };
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { stalled = true; cancel(); }, stallMs);
  };
  const file = url.replace(/^.*\//, '');
  let got = 0, total = 0, status = 0;
  const stallError = () => new Error(`download stalled: ${file} ${got}/${total || '?'} bytes, no data for ${Math.round(stallMs / 1000)} s`);
  const checkAbort = () => {
    if (ac.signal.aborted || side?.aborted) throw new DOMException('aborted', 'AbortError');
  };
  checkAbort();
  side?.addEventListener('abort', cancel, { once: true });
  arm();
  try {
    const r = await Promise.race([fetch(url, { signal: ac.signal }), cancelled]);
    checkAbort();
    status = r.status;
    if (!r.ok) throw new Error(`${file}: ${r.status}`);
    if (r.status === 206 || r.headers.has('content-range')) {
      void r.body?.cancel().catch(() => {});
      throw new TypeError('partial response');
    }
    total = Number(r.headers.get('content-length')) || 0;
    // content-length er den pakkede størrelse, når serveren pakker – tallene er kun til fremgangen
    const complete = (size: number) => {
      if (!size || (total && !r.headers.has('content-encoding') && size !== total)) throw new TypeError('incomplete response');
    };
    if (!r.body) { const b = new Uint8Array(await Promise.race([r.arrayBuffer(), cancelled])); checkAbort(); complete(b.length); progress(b.length, b.length); return b; }
    reader = r.body.getReader();
    const chunks: Uint8Array[] = [];
    for (;;) {
      const { done, value } = await reader.read();
      checkAbort();
      if (done) break;
      if (!value.length) continue;
      arm(); chunks.push(value); got += value.length; progress(got, total);
      // Uden Content-Length er der ingen procentbesked til arbejderens vagt.
      beat();
    }
    complete(got);
    const out = new Uint8Array(got); let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  } catch (e) {
    clearTimeout(timer);
    const disconnected = (status === 0 || (status >= 200 && status < 300)) && e instanceof TypeError;
    const version = ORIGINAL_VERSIONS.find(v => originalFile(v) === file || originalFile(v, 'normal') === file);
    if ((stalled || disconnected || status === 407) && (version || file === 'world.json')) {
      const cached = await cachedDatabase(url, file);
      if (side?.aborted) throw new DOMException('aborted', 'AbortError');
      if (cached) { progress(cached.length, cached.length); return cached; }
    }
    if (stalled) throw stallError();
    if (disconnected && (version || file === 'world.json')) throw new Error(`download interrupted: ${file}`, { cause: e });
    throw e;
  } finally { clearTimeout(timer); side?.removeEventListener('abort', cancel); }
}

// En afbrudt stream uden Content-Length kan lukke normalt med et halvt
// JSON-objekt. Brug samme lokale reservevej som ved et forbindelsesbrud.
async function readDatabase<T>(file: string, parse: (bytes: Uint8Array) => T): Promise<T> {
  const url = `${base()}data/${file}`;
  const bytes = await fetchBytes(url);
  try { return parse(bytes); }
  catch (e) {
    if (!(e instanceof SyntaxError) && !(e instanceof Error && e.message.startsWith('jsonTopKeys:'))) throw e;
    const cached = await cachedDatabase(url, file);
    if (cached) {
      if (file === 'world.json') fetchProgress?.(cached.length, cached.length);
      return parse(cached);
    }
    throw new Error(`download interrupted: ${file}`, { cause: e });
  }
}

export async function fetchOriginalWorld(v: OriginalVersion, size: 'normal' | 'maximum' = 'maximum', perKey = false): Promise<WorldData> {
  return readDatabase(originalFile(v, size), bytes => perKey
    ? jsonTopKeys(bytes, null, 1 << 20) as unknown as WorldData
    : JSON.parse(new TextDecoder().decode(bytes)) as WorldData);
}

export async function fetchModernWorld(): Promise<WorldData> {
  // Samme stilstandsvagt for de to ekstra filer. De hentes parallelt,
  // men må ikke flytte hovedfilens bjælke eller fortsætte efter dens fejl.
  const ctl = new AbortController();
  const extra = async <T>(file: string): Promise<T | null> => {
    try {
      const bytes = await fetchBytes(`${base()}data/${file}`, DOWNLOAD_STALL_MS, ctl.signal);
      return JSON.parse(new TextDecoder().decode(bytes)) as T;
    } catch { return null; }
  };
  // world-cm.json (byggescriptet): originalens rå værdier (CMWorld.cmRaw) til originalens logik i ægte tilstand (cmLogic – fx gittermotoren);
  // mangler den (fx uden net og uden cache), bygges spillet uden dem som før
  const side = extra<Pick<CMWorld, 'cmRaw'>>('world-cm.json');
  // world-cm-staff.json (MODERN_PARITY 13): Staff Search's øvrige ikke-spillere (CMWorld.staffX/clubNames – originalens hukommelse 0x524d70);
  // ikke i offline-cachen – mangler den, får et nyt spil kun spillets egen stab i søgningen
  const staffSide = extra<Pick<CMWorld, 'staffX' | 'clubNames'>>('world-cm-staff.json');
  let w: WorldData & Partial<CMWorld>;
  try { w = await readDatabase('world.json', bytes => JSON.parse(new TextDecoder().decode(bytes))); }
  catch (e) { ctl.abort(); throw e; }
  const x = await side;
  if (x?.cmRaw && w.kind === 'cm0102' && !w.cmRaw) w.cmRaw = x.cmRaw;
  const xs = await staffSide;
  if (xs?.staffX && w.kind === 'cm0102' && !w.staffX) { w.staffX = xs.staffX; w.clubNames = xs.clubNames ?? {}; }
  return w as WorldData;
}

/**
 * Fællesskabets godkendte rettelser ("Community Update", se api/hub.ts) oven på databasen: navne og egenskaber på spillere, navne og farver
 * på klubber. En kopi: den delte database (bl.a. draft-ligaens spillerpulje) skal være ens hos alle klienter. (Hukommelse, 21/11) kun de
 * rettede rækker kopieres – før var det hele databasen (structuredClone).
 */
export function applyCommunityEdits(baseW: WorldData, edits: CommunityEdit[] | null | undefined): WorldData {
  if (!edits?.length) return baseW;
  const src = baseW as WorldData & Partial<CMWorld>;
  const cm = { ...src, players: src.players.slice(), clubs: src.clubs.slice(), ...(src.ratings ? { ratings: { ...src.ratings } } : {}),
    ...(src.clubColors ? { clubColors: { ...src.clubColors } } : {}) } as WorldData & Partial<CMWorld>;
  const w = cm as WorldData;
  const F = Object.fromEntries((cm.playerFields ?? []).map((f, i) => [f, i]));
  const pRows = w.players as unknown as unknown[][], cRows = w.clubs as unknown as unknown[][];
  const players = new Map(pRows.map((p, i) => [Number(p[0]), i]));
  const clubs = new Map(cRows.map((c, i) => [Number(c[0]), i]));
  const copied = new Set<unknown[]>(), copiedR = new Set<number>();
  const own = (rows: unknown[][], i: number) => { if (!copied.has(rows[i])) { rows[i] = rows[i].slice(); copied.add(rows[i]); } return rows[i]; };
  for (const e of edits) {
    const id = Number(e.target);
    if (e.kind === 'player') {
      const pi = players.get(id);
      if (pi === undefined) continue;
      const p = own(pRows, pi);
      if (e.field === 'first' && F.first !== undefined) p[F.first] = e.value;
      if (e.field === 'last' && F.last !== undefined) p[F.last] = e.value;
      if (e.field === 'attr' && cm.ratings?.[id]) {
        const [i, v] = e.value.split(':').map(Number);
        if (cm.ratings[id].attrs[i] !== undefined) {
          if (!copiedR.has(id)) { cm.ratings[id] = structuredClone(cm.ratings[id]); copiedR.add(id); }
          cm.ratings[id].attrs[i] = v;
        }
      }
    } else {
      const ci = clubs.get(id);
      if (ci === undefined) continue;
      const c = own(cRows, ci);
      if (e.field === 'name') c[1] = e.value;
      if (e.field === 'short') c[2] = e.value;
      if (e.field === 'color' && cm.clubColors) { const [a, b] = e.value.split(','); cm.clubColors[id] = [a, b ?? cm.clubColors[id]?.[1] ?? '#ffffff']; }
    }
  }
  return w;
}

/** Det, startforløbets lister bruger (lande, ligaer, klubber og spillernes nationaliteter) – hovedtråden behøver ikke hele databasen */
export function slimWorld(w: WorldData): WorldData {
  const nk = w.playerFields.indexOf('nation');
  const o: Record<string, unknown> = {};
  for (const k of ['kind', 'source', 'season', 'nations', 'leagues', 'clubs'] as const) if (k in w) o[k] = (w as unknown as Record<string, unknown>)[k];
  o.playerFields = ['nation'];
  o.players = [...new Set(w.players.map((p) => p[nk] as number))].map((n) => [n]);
  o.names = {};
  return o as unknown as WorldData;
}

/** (hukommelse, telefoner 22/11) JSON-filens øverste nøgler `want` (null = alle) én ad gangen: bytes skannes (strenge/indlejring), og hver værdi
 *  dekodes og tolkes for sig. Samme værdier som JSON.parse (tests/worldSlim.test.ts). Bruges til startforløbets lister (fetchSlimWorld – rå WebKit:
 *  Select League-top 642–684 → 357–400 MB).
 *  (6/12, iPhone: nyt spils forhåndsvisning) `deep`: en værdi (objekt/array) større end `deep` bytes tolkes element for element – ingen tekst på
 *  mere end ét element ad gangen (ratings er 23 MB af Normal-databasens 32 MB). Nyt spils arbejder tolker hele databasen sådan (fetchOriginalWorld
 *  perKey) – med pausen i newGameWorker.ts: WebKit, Normal, forhåndsvisningens top 1038–1092 → 772–784 MB. */
export function jsonTopKeys(buf: Uint8Array, want: ReadonlySet<string> | null = null, deep = 0): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const dec = new TextDecoder();
  const n = buf.length;
  let i = 0;
  const ws = () => { while (i < n && (buf[i] === 0x20 || buf[i] === 0x0a || buf[i] === 0x0d || buf[i] === 0x09)) i++; };
  // i står på '"' – bagefter lige efter strengen
  const str = () => { i++; while (i < n) { const c = buf[i++]; if (c === 0x5c) i++; else if (c === 0x22) return; } };
  // i står på en værdi – bagefter lige efter den
  const skip = () => {
    let depth = 0;
    while (i < n) {
      const c = buf[i];
      if (c === 0x22) { str(); if (depth === 0) return; continue; }
      if (c === 0x7b || c === 0x5b) depth++;
      else if (c === 0x7d || c === 0x5d) { if (depth === 0) return; if (--depth === 0) { i++; return; } }
      else if (depth === 0 && c === 0x2c) return;
      i++;
    }
  };
  const parse = (a: number, b: number): unknown => JSON.parse(dec.decode(buf.subarray(a, b)));
  // objektets/arrayets elementer ét ad gangen (i står på '{' eller '[' – bagefter lige efter det lukkende tegn)
  const members = (): unknown => {
    const obj = buf[i] === 0x7b, close = obj ? 0x7d : 0x5d;
    const o: Record<string, unknown> = {}, arr: unknown[] = [];
    i++;
    for (;;) {
      ws();
      if (i >= n) break;
      if (buf[i] === close) { i++; break; }
      if (buf[i] === 0x2c) { i++; ws(); }
      if (obj) {
        const k0 = i; str();
        const key = parse(k0, i) as string;
        ws(); i++; ws();
        const v0 = i; skip(); o[key] = parse(v0, i);
      } else { const v0 = i; skip(); arr.push(parse(v0, i)); }
    }
    return obj ? o : arr;
  };
  ws();
  if (buf[i] !== 0x7b) throw new Error('jsonTopKeys: not an object');
  i++;
  for (;;) {
    ws();
    if (i >= n) throw new Error('jsonTopKeys: incomplete object');
    if (buf[i] === 0x7d) { i++; ws(); if (i !== n) throw new Error('jsonTopKeys: trailing data'); break; }
    if (buf[i] === 0x2c) { i++; ws(); }
    const k0 = i;
    str();
    const key = parse(k0, i) as string;
    ws();
    if (buf[i++] !== 0x3a) throw new Error('jsonTopKeys: missing colon');
    ws();
    const v0 = i;
    skip();
    if (want && !want.has(key)) continue;
    if (deep > 0 && i - v0 > deep && (buf[v0] === 0x7b || buf[v0] === 0x5b)) { const e = i; i = v0; out[key] = members(); i = e; }
    else out[key] = parse(v0, i);
  }
  return out;
}

/** Startforløbets lister – som slimWorld(applyCommunityEdits(databasen, edits)) – uden at tolke hele databasen (kun hovedfilen; en egen database: null) */
export async function fetchSlimWorld(src: { base: 'original' | 'modern'; ver: OriginalVersion; size?: 'normal' | 'maximum'; custom?: unknown; edits: CommunityEdit[] | null }): Promise<WorldData | null> {
  if (src.custom) return null;
  const file = src.base === 'original' ? originalFile(src.ver, src.size) : 'world.json';
  const top = await readDatabase(file, bytes => jsonTopKeys(bytes, new Set(['kind', 'source', 'season', 'nations', 'leagues', 'clubs', 'playerFields', 'players'])));
  const pf = top.playerFields as string[], players = top.players as (string | number)[][];
  const nk = pf.indexOf('nation');
  const o: Record<string, unknown> = {};
  for (const k of ['kind', 'source', 'season', 'nations', 'leagues', 'clubs'] as const) if (k in top) o[k] = top[k];
  o.playerFields = ['nation'];
  o.players = [...new Set(players.map((p) => p[nk] as number))].map((x) => [x]);
  o.names = {};
  return applyCommunityEdits(o as unknown as WorldData, src.edits);
}
