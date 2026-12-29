// Gemte spil i skyen: uploades ved "Gem spil" og når man afslutter, ellers højst hvert 5. minut under spillet.
// (5/12, datatab ved 2 faner) skyen afviser et ældre gem over et nyere (409, api/_lib/saveGuard.ts): spilleren får valget (ui/SaveGuard.tsx),
// og der uploades ikke mere for det spil, før valget er truffet.
import { clearCloudConflict, reportSaveConflict, saveConflictId, SaveConflictError, saveGame, setCloudHook, type CloudReceipt, type SaveMeta } from '../game/save';
import { CloudConflictError, getAccount, uploadCloudSave } from './account';

export type CloudState = 'idle' | 'saving' | 'saved' | 'error';
type Upload = { meta: SaveMeta; blob: Blob; receipt?: CloudReceipt };
interface Session {
  sid: string;
  state: CloudState;
  lastAt: number;
  receipt?: CloudReceipt;
  restore?: Upload;
  queued?: Upload;
}
let session: Session | undefined;
const EVERY = 5 * 60 * 1000;

export const cloudState = (): CloudState => session && session.sid === getAccount()?.sid ? session.state : 'idle';
function notify() { window.dispatchEvent(new Event('cm-cloud')); }

// En ny session har sin egen kø og femminuttersgrænse. En forsinket
// afslutning må heller ikke melde succes eller konflikt i den nye session.
function accountChanged() {
  const sid = getAccount()?.sid;
  if (session && session.sid !== sid) {
    session.receipt?.(false);
    session.restore?.receipt?.(false);
    session.restore = undefined;
    session.queued?.receipt?.(false);
    session.queued = undefined;
    session = undefined;
    clearCloudConflict();
    notify();
  }
  return sid;
}
if (typeof window !== 'undefined') {
  window.addEventListener('cm-account', accountChanged);
  window.addEventListener('storage', e => { if (!e.key || e.key === 'cm0102.account') accountChanged(); });
}

async function run(owner: Session, meta: SaveMeta, blob: Blob, receipt?: CloudReceipt) {
  owner.receipt = receipt;
  owner.state = 'saving';
  notify();
  try {
    await uploadCloudSave(meta, blob, owner.sid);
    accountChanged();
    if (session !== owner) return;
    owner.lastAt = Date.now();
    owner.state = 'saved';
  } catch (e) {
    accountChanged();
    if (session !== owner) return;
    owner.state = 'error';
    if (e instanceof CloudConflictError) {
      if (owner.restore?.meta.id === meta.id) {
        owner.restore.receipt?.(false);
        owner.restore = undefined;
      }
      if (owner.queued?.meta.id === meta.id) {
        owner.queued.receipt?.(false);
        owner.queued = undefined;
      }
      const sid = owner.sid;
      reportSaveConflict(new SaveConflictError('cloud', e.current), meta.id, () => getAccount()?.sid === sid);
    }
  }
  owner.receipt = undefined;
  receipt?.(owner.state === 'saved');
  const q = owner.restore ?? owner.queued;
  if (owner.restore) owner.restore = undefined;
  else owner.queued = undefined;
  if (q) void run(owner, q.meta, q.blob, q.receipt);
  else notify();
}

setCloudHook((meta, blob, force, target, receipt) => {
  const sid = accountChanged();
  // Kontrollér præcis det login køen sender til, også efter oprettelsen af Blob.
  if (!sid || !target(sid)) return false;
  // Kun en startet eller køsat upload må vises som nødgem i skyen.
  // Ved afvisning giver finishSave selv en eventuel negativ kvittering.
  if (saveConflictId() === meta.id) return false;
  session ??= { sid, lastAt: 0, state: 'idle' };
  if (!force && Date.now() - session.lastAt < EVERY) return false;
  if (session.state === 'saving') {
    // Ét særskilt valg om gendannelse, derefter seneste almindelige gem.
    // Et nyt valg erstatter tidligere ventende udgaver af samme spil.
    if (meta.force) {
      session.restore?.receipt?.(false);
      session.restore = { meta, blob, receipt };
      if (session.queued?.meta.id === meta.id) {
        session.queued.receipt?.(false);
        session.queued = undefined;
      }
    } else {
      session.queued?.receipt?.(false);
      session.queued = { meta, blob, receipt };
    }
    return true;
  }
  void run(session, meta, blob, receipt);
  return true;
}, () => getAccount()?.sid);

/** Kun det udtrykkelige "Gem i skyen" venter på sin egen kvittering.
 * Efter 15 s vises igangværende upload, aldrig en ubekræftet succes. */
export async function saveToCloud(): Promise<'saved' | 'saving' | 'error'> {
  let receipt!: CloudReceipt;
  const confirmed = new Promise<boolean>(resolve => { receipt = resolve; });
  await saveGame({ cloud: true, receipt });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      confirmed,
      new Promise<undefined>(resolve => { timer = setTimeout(() => resolve(undefined), 15_000); }),
    ]);
    return result === undefined ? 'saving' : result ? 'saved' : 'error';
  } finally { clearTimeout(timer); }
}
