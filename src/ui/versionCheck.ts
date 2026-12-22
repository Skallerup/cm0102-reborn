// Versionstjek (4/12): spillere blev hængende på gamle versioner (åben fane / installeret app navigerer aldrig, så service workeren
// aldrig tjekker, og en ventende SW tager først over, når ALLE faner er lukket). /build.json (scripts/build-seo.ts, sha = Vercel-commit)
// sammenlignes med den kørende bygnings sha (src/version.ts). Ingen motor-imports – forsiden bruger modulet.
import { APP_VERSION, BUILD_SHA } from '../version';

export const CHECK_GAP_MS = 10 * 60_000;

/** ny version = begge sha'er kendt (lokalt/dev er den tom) og forskellige */
export function isNewerBuild(running: string, remote: unknown): boolean {
  return !!running && typeof remote === 'string' && remote.length > 0 && remote !== running;
}

/** tjekkes højst hver CHECK_GAP_MS */
export function checkDue(now: number, last: number, gap = CHECK_GAP_MS): boolean {
  return !last || now - last >= gap || now < last;
}

let last = 0;
let lastRemoteVersion = '';
let confirmedAt: number | undefined;
/** Beskeden kan vises få ms efter et vellykket versionsopslag. En ekstra
 * hentning, der fejler, gør ikke den allerede bekræftede opdatering til en fejl. */
export function recentlyConfirmedUpdate(now = Date.now()): boolean {
  return confirmedAt !== undefined && now >= confirmedAt && now - confirmedAt < 30_000;
}
/** spillerversionen /build.json viste ved seneste tjek (til besked-spærren pr. version i UpdateToast) */
export function remoteVersionSeen(): string { return lastRemoteVersion; }
/** kun til tests */
export function resetCheckForTest() { last = 0; lastRemoteVersion = ''; confirmedAt = undefined; }

/** Henter /build.json (aldrig fra cache). true = der findes en nyere version. Fejl/offline = false. `force` springer tidsspærren over. */
export async function newBuildAvailable(force = false, running = BUILD_SHA, fetcher: typeof fetch = fetch): Promise<boolean> {
  if (!running) return false;
  const now = Date.now();
  if (!force && !checkDue(now, last)) return false;
  last = now;
  try {
    const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
    const r = await fetcher(`${base}build.json?_=${now}`, { cache: 'no-store' });
    if (!r.ok) return false;
    const j = (await r.json()) as { sha?: unknown; version?: unknown };
    confirmedAt = undefined;
    if (typeof j.version === 'string') lastRemoteVersion = j.version;
    // (6/12) hver udgivelse får en ny patch-version (0.48.0 → 0.48.1), så beskeden vises ved hver udgivelse.
    // (5/12) der udgives flere gange om dagen: samme spillerversion (fx 0.47.0) med ny sha opdateres stille – service workeren aktiverer sig
    // selv (skipWaiting/clientsClaim), så næste indlæsning har den nye bygning. Beskeden vises kun ved en ny version (ejeren: reload-løkke).
    if (typeof j.version === 'string' && j.version && APP_VERSION && j.version === APP_VERSION) return false;
    const changed = isNewerBuild(running, j.sha);
    if (changed && typeof j.version === 'string' && j.version && APP_VERSION && j.version !== APP_VERSION) confirmedAt = Date.now();
    return changed;
  } catch { return false; }
}
