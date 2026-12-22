// Brugerkonto (api/account.ts): login med e-mail-link eller kode og gemte spil i skyen,
// så man kan fortsætte på en anden enhed. Uden login fungerer alt som før (kun lokalt).
// Vercel Blob-klienten (≈90 KB med jose) hentes først, når der uploades – ikke på forsiden
const blobUpload = async () => (await import('@vercel/blob/client')).upload;
import { getProfile, rankingAvailable, type RankProfile } from './rank';
import { gs } from '../game/state';
import { serializeState } from '../game/snapshot';
import { getTheme } from '../ui/theme';
import { APP_VERSION } from '../version';
import { visitorId } from './notify';

const API = '/api/account';
const KEY = 'cm0102.account';
const PROFILE_KEY = 'cm0102.rankProfile';

export interface Account { sid: string; email: string }
export interface CloudSave { id: string; manager: string; club: string; date: string; saved: string; url: string; size: number; device: string; seq?: number; prev?: boolean }
/** (5/12) skyen afviste gemmet: der ligger en nyere udgave af spillet (409) – `current` = dens metadata */
export class CloudConflictError extends Error {
  current: Omit<CloudSave, 'url'>;
  constructor(current: Omit<CloudSave, 'url'>) { super('conflict'); this.name = 'CloudConflictError'; this.current = current; }
}

let mailOn: Promise<boolean> | null = null;
/** Kan man logge ind? (Vercel-udgaven, og serveren kan sende login-mails) */
// kun i udviklingstilstand: ende-til-ende-testen slår login til med cm0102.forceLogin (API'et efterlignes dér)
const devLogin = () => { try { return import.meta.env.DEV && localStorage.getItem('cm0102.forceLogin') === '1'; } catch { return false; } };
export function loginEnabled(): Promise<boolean> {
  if (!rankingAvailable() && !devLogin()) return Promise.resolve(false);
  mailOn ??= fetch(`${API}?op=config`).then((r) => r.json()).then((j) => !!j.mail).catch(() => false);
  return mailOn;
}

export function getAccount(): Account | null {
  try { const v = localStorage.getItem(KEY); return v ? (JSON.parse(v) as Account) : null; } catch { return null; }
}

function setAccount(a: Account | null) {
  try { if (a) localStorage.setItem(KEY, JSON.stringify(a)); else localStorage.removeItem(KEY); } catch { /* ignorer */ }
  window.dispatchEvent(new Event('cm-account'));
}

async function call<T>(op: string, body?: unknown, options?: { method: 'GET' | 'POST'; sid: string; signal?: AbortSignal }): Promise<T> {
  const { method = 'POST', signal, sid = getAccount()?.sid } = options ?? {};
  const r = await fetch(`${API}?op=${op}`, {
    method, signal,
    headers: { 'content-type': 'application/json', ...(sid ? { authorization: `Bearer ${sid}` } : {}) },
    body: method === 'POST' ? JSON.stringify(body ?? {}) : undefined,
  });
  if (signal?.aborted) throw new Error('account timeout');
  const j = await r.json().catch(() => ({}));
  if (signal?.aborted) throw new Error('account timeout');
  if (options && sid !== getAccount()?.sid) throw new Error('account changed');
  if (r.status === 401 && sid && sid === getAccount()?.sid) setAccount(null);
  if (r.status === 409 && (j as { error?: string }).error === 'conflict') throw new CloudConflictError((j as { current: Omit<CloudSave, 'url'> }).current);
  if (!r.ok) throw new Error(String((j as { error?: string }).error ?? r.status));
  return j as T;
}

/** Fristen dækker også svarteksten, selv når browseren ignorerer abort.
 * Hverken registrering eller sletning gentages efter et ubekræftet svar. */
async function timedAccount<T>(op: 'saves' | 'me' | 'save-delete' | 'save-commit', sid: string, body?: unknown): Promise<T> {
  const controller = new AbortController();
  const ms = op === 'save-commit' ? 30_000 : op === 'save-delete' ? 15_000 : 10_000;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      call<T>(op, body, { method: op === 'saves' || op === 'me' ? 'GET' : 'POST', signal: controller.signal, sid }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => { reject(new Error('account timeout')); controller.abort(); }, ms);
      }),
    ]);
  } finally { clearTimeout(timer); }
}

/** Send login-mail (link + 6-cifret kode) */
export async function requestLogin(email: string, lang: string): Promise<void> {
  await call('request', { email, lang });
}

/** Log ind med linkets token eller e-mail + kode */
export async function verifyLogin(input: { token: string } | { email: string; code: string }): Promise<Account> {
  const r = await call<{ sid: string; email: string; profile: RankProfile | null }>('verify', input);
  const acct = { sid: r.sid, email: r.email };
  setAccount(acct);
  await linkProfile(r.profile);
  return acct;
}

/** Ranglisteprofilen følger kontoen: hent kontoens profil, eller giv kontoen denne enheds profil */
async function linkProfile(server: RankProfile | null) {
  if (server?.pid) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(server)); } catch { /* ignorer */ }
    return;
  }
  const local = getProfile();
  if (local) await call('profile', { profile: local }).catch(() => {});
}

/** Kaldes når en ranglisteprofil oprettes, mens man er logget ind */
export function profileCreated(p: RankProfile) {
  if (getAccount()) void call('profile', { profile: p }).catch(() => {});
}

/** Efter omdøbning: kontoens gemte ranglisteprofil får det nye navn */
export async function syncProfileName(): Promise<void> {
  const p = getProfile();
  if (p && getAccount()) await call('profile', { profile: p, force: true }).catch(() => {});
}

export async function logout(): Promise<void> {
  const sid = getAccount()?.sid;
  if (!sid) return;
  await call('logout', undefined, { method: 'POST', sid }).catch(() => {});
  if (getAccount()?.sid === sid) setAccount(null);
}

export async function deleteAccount(): Promise<void> {
  const sid = getAccount()?.sid;
  if (!sid) throw new Error('auth');
  await call('delete-account', undefined, { method: 'POST', sid });
  if (getAccount()?.sid === sid) setAccount(null);
}

// Behold sessionen uden for metadata: den må aldrig gemmes i spillet eller sendes med listen.
const saveOwners = new WeakMap<CloudSave, string>();
export function currentCloudSave(s: CloudSave): boolean {
  return !saveOwners.has(s) || saveOwners.get(s) === getAccount()?.sid;
}

export async function cloudSaves(): Promise<CloudSave[]> {
  return (await cloudSavesAll()).filter((s) => !s.prev && !s.id.endsWith('~prev'));
}
/** alle gemte spil i skyen, også de rullende backupper (`<id>~prev`) */
export async function cloudSavesAll(): Promise<CloudSave[]> {
  const a = getAccount();
  if (!a) return [];
  const { saves } = await timedAccount<{ saves: CloudSave[] }>('saves', a.sid);
  if (!Array.isArray(saves) || saves.some(s => typeof s?.id !== 'string' || typeof s.saved !== 'string' || typeof s.url !== 'string')) throw new Error('invalid cloud list');
  for (const save of saves) saveOwners.set(save, a.sid);
  return saves;
}

export async function deleteCloudSave(save: CloudSave): Promise<void> {
  const sid = saveOwners.get(save);
  if (!sid || sid !== getAccount()?.sid) throw new Error('account changed');
  const ack = await timedAccount<{ ok: boolean }>('save-delete', sid, { id: save.id, listedUrl: save.url });
  if (ack?.ok !== true) throw new Error('cloud delete not confirmed');
}

function deviceName(): string {
  const ua = navigator.userAgent;
  const os = /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : '';
  const br = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '';
  return [br, os].filter(Boolean).join(' · ');
}

// Afbryd også ventetiden, hvis transporten ignorerer abort. Et sent
// fremskridt fra Blob-klienten må ikke starte en ny timer efter afslutning.
function transferWatch(ms: number, message: string) {
  const ac = new AbortController();
  let timeout!: () => void;
  const stalled = new Promise<never>((_, reject) => {
    timeout = () => { reject(new Error(message)); ac.abort(); };
  });
  let timer: ReturnType<typeof setTimeout> | undefined = setTimeout(timeout, ms);
  const arm = () => {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = setTimeout(timeout, ms);
  };
  const stop = () => { clearTimeout(timer); timer = undefined; };
  return { ac, stalled, arm, stop };
}

// Hele kontoens kø venter på denne fil. Afgræns både modulhentning og
// tavs transport, men giv langsomme forbindelser tid, mens der sendes bytes.
async function uploadSaveFile(path: string, blob: Blob, sid: string) {
  const { ac, stalled, arm, stop } = transferWatch(60_000, 'cloud upload stalled');
  try {
    const upload = await Promise.race([blobUpload(), stalled]);
    if (sid !== getAccount()?.sid) throw new Error('account changed');
    let sent = 0;
    arm();
    return await Promise.race([upload(path, blob, {
      access: 'public',
      handleUploadUrl: `${API}?op=upload`,
      clientPayload: JSON.stringify({ sid }),
      contentType: 'application/gzip',
      multipart: blob.size > 4 * 1024 * 1024,
      abortSignal: ac.signal,
      onUploadProgress: ({ loaded }) => {
        if (loaded > sent) { sent = loaded; arm(); }
      },
    }), stalled]);
  } finally { stop(); }
}

/** Upload et gemt spil til skyen (direkte til Vercel Blob) og registrér det på kontoen */
export async function uploadCloudSave(meta: { id: string; manager: string; club: string; date: string; saved: string; seq?: number; force?: boolean }, blob: Blob, sid = getAccount()?.sid): Promise<void> {
  if (!sid || sid !== getAccount()?.sid) throw new Error('account changed');
  const uid = await myUid(sid);
  const res = await uploadSaveFile(`saves/${uid}/${meta.id}.json.gz`, blob, sid);
  if (sid !== getAccount()?.sid) throw new Error('account changed');
  // Blob-uploaden er ikke en kvittering for, at kontoen har registreret gemmet.
  const ack = await timedAccount<{ ok: boolean }>('save-commit', sid, { meta, url: res.url, size: blob.size, device: deviceName() });
  if (ack?.ok !== true) throw new Error('cloud save not confirmed');
}

let uidCache: { sid: string; uid: string } | null = null;
async function myUid(sid: string): Promise<string> {
  if (uidCache?.sid === sid) return uidCache.uid;
  const r = await timedAccount<{ uid: string }>('me', sid);
  if (!r.uid) throw new Error('missing account');
  uidCache = { sid, uid: r.uid };
  return r.uid;
}

/**
 * "Send mit spil til udvikleren" (frivilligt, virker uden konto): det åbne spil uploades til Vercel Blob (support/…)
 * og registreres med en note, så udvikleren kan åbne det i preview og se præcis det, spilleren ser.
 */
export async function sendGameToDeveloper(note: string, email?: string): Promise<void> {
  const g = gs();
  const blob = await serializeState(g);
  const vid = visitorId() || 'anon';
  const upload = await blobUpload();
  const res = await upload(`support/${vid.replace(/[^\w-]/g, '')}-${g.id.replace(/[^\w-]/g, '')}.json.gz`, blob, {
    access: 'public',
    handleUploadUrl: `${API}?op=upload`,
    clientPayload: JSON.stringify({ support: 1 }),
    contentType: 'application/gzip',
    multipart: blob.size > 4 * 1024 * 1024,
  });
  const r = await fetch(`${API}?op=support`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url: res.url, size: blob.size, vid, gid: g.id, manager: g.manager.name, club: g.clubs[g.userClub]?.name ?? '', date: g.date, note,
      email: email ?? getAccount()?.email ?? '', lang: g.lang, theme: getTheme() === 'retro' ? 'classic' : 'modern', mode: g.options.mode ?? 'extended', ver: APP_VERSION, device: deviceName() }),
  });
  if (!r.ok) throw new Error('support');
}

/** Afvis delsvar og kontrollér antallet af bytes før skykopien pakkes ud. */
export async function downloadCloudSave(s: CloudSave): Promise<Blob> {
  if (!currentCloudSave(s)) throw new Error('account changed');
  const { ac, stalled, arm, stop } = transferWatch(45_000, 'cloud download stalled');
  let reader: ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>> | undefined;
  try {
    const r = await Promise.race([fetch(s.url, { cache: 'no-store', signal: ac.signal }), stalled]);
    if (r.status !== 200 || r.headers.has('content-range')) {
      void r.body?.cancel().catch(() => {});
      throw new Error('download');
    }
    // Ældre gem kan mangle størrelsen. Content-Length kan være for en
    // transportkomprimeret fil og gælder da ikke de modtagne bytes.
    const length = r.headers.has('content-encoding') ? 0 : Number(r.headers.get('content-length'));
    const complete = (size: number) => {
      if (!currentCloudSave(s)) throw new Error('account changed');
      if (!size || (s.size > 0 && size !== s.size) || (length > 0 && size !== length)) throw new Error('incomplete cloud save');
    };
    if (!r.body) {
      const blob = await Promise.race([r.blob(), stalled]);
      complete(blob.size);
      return blob;
    }
    const stream = r.body.getReader();
    reader = stream;
    const read = async () => {
      const parts: BlobPart[] = [];
      let size = 0;
      for (;;) {
        const { done, value } = await stream.read();
        if (ac.signal.aborted) throw new Error('download');
        if (done) break;
        if (!value.byteLength) continue;
        arm();
        size += value.byteLength;
        if (s.size > 0 && size > s.size) throw new Error('incomplete cloud save');
        parts.push(value);
      }
      complete(size);
      return new Blob(parts, { type: r.headers.get('content-type') ?? '' });
    };
    return await Promise.race([read(), stalled]);
  } catch (e) {
    ac.abort();
    void reader?.cancel().catch(() => {});
    throw e;
  } finally { stop(); }
}

// ---------- opdateringsmails (samtykke) ----------

/** Er kontoen tilmeldt opdateringsmails? (null = ikke logget ind eller offline) */
export async function newsStatus(): Promise<boolean | null> {
  const a = getAccount();
  if (!a) return null;
  try { return !!(await timedAccount<{ news?: boolean }>('me', a.sid)).news; } catch { return null; }
}
/** Til- eller frameld opdateringsmails (kræver login – e-mailen er bekræftet med koden) */
export async function setNews(on: boolean, lang: string): Promise<void> {
  await call('news', { on, lang });
}
/** Tæl svaret på spørgsmålet i spillet (ingen personlige data) */
export function countPrompt(answer: 'asked' | 'yes' | 'later' | 'no') {
  if (!rankingAvailable() && !devLogin()) return;
  void fetch(`${API}?op=prompt`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ answer }) }).catch(() => {});
}
