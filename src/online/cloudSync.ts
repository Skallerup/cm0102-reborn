// Gemte spil i skyen: uploades ved "Gem spil" og når man afslutter, ellers højst hvert 5. minut under spillet.
// (5/12, datatab ved 2 faner) skyen afviser et ældre gem over et nyere (409, api/_lib/saveGuard.ts): spilleren får valget (ui/SaveGuard.tsx),
// og der uploades ikke mere for det spil, før valget er truffet.
import { clearCloudForce, reportSaveConflict, saveConflictId, SaveConflictError, setCloudHook, type SaveMeta } from '../game/save';
import { CloudConflictError, getAccount, uploadCloudSave } from './account';

export type CloudState = 'idle' | 'saving' | 'saved' | 'error';
interface Session {
  sid: string;
  state: CloudState;
  lastAt: number;
  queued?: { meta: SaveMeta; blob: Blob };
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
    session.queued = undefined;
    session = undefined;
    notify();
  }
  return sid;
}
if (typeof window !== 'undefined') {
  window.addEventListener('cm-account', accountChanged);
  window.addEventListener('storage', e => { if (!e.key || e.key === 'cm0102.account') accountChanged(); });
}

async function run(owner: Session, meta: SaveMeta, blob: Blob) {
  owner.state = 'saving';
  notify();
  try {
    await uploadCloudSave(meta, blob, owner.sid);
    accountChanged();
    if (session !== owner) return;
    owner.lastAt = Date.now();
    if (meta.force) clearCloudForce(meta.id);
    owner.state = 'saved';
  } catch (e) {
    accountChanged();
    if (session !== owner) return;
    owner.state = 'error';
    if (e instanceof CloudConflictError) { owner.queued = undefined; reportSaveConflict(new SaveConflictError('cloud', e.current), meta.id); }
  }
  const q = owner.queued;
  owner.queued = undefined;
  if (q) void run(owner, q.meta, q.blob);
  else notify();
}

setCloudHook((meta, blob, force, target) => {
  const sid = accountChanged();
  // Kontrollér præcis det login køen sender til, også efter oprettelsen af Blob.
  if (!sid || !target(sid)) return false;
  if (saveConflictId() === meta.id) return true;
  session ??= { sid, lastAt: 0, state: 'idle' };
  if (!force && Date.now() - session.lastAt < EVERY) return true;
  if (session.state === 'saving') { session.queued = { meta, blob }; return true; }
  void run(session, meta, blob);
  return true;
}, () => getAccount()?.sid);
