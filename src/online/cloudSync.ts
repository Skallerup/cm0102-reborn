// Gemte spil i skyen: uploades ved "Gem spil" og når man afslutter, ellers højst hvert 5. minut under spillet.
// (5/12, datatab ved 2 faner) skyen afviser et ældre gem over et nyere (409, api/_lib/saveGuard.ts): spilleren får valget (ui/SaveGuard.tsx),
// og der uploades ikke mere for det spil, før valget er truffet.
import { clearCloudForce, reportSaveConflict, saveConflictId, SaveConflictError, setCloudHook, type SaveMeta } from '../game/save';
import { CloudConflictError, getAccount, uploadCloudSave } from './account';

export type CloudState = 'idle' | 'saving' | 'saved' | 'error';
let state: CloudState = 'idle';
let lastAt = 0;
let busy = false;
let queued: { meta: SaveMeta; blob: Blob } | null = null;
const EVERY = 5 * 60 * 1000;

export const cloudState = () => state;
function setState(s: CloudState) { state = s; window.dispatchEvent(new Event('cm-cloud')); }

async function run(meta: SaveMeta, blob: Blob) {
  busy = true;
  setState('saving');
  try {
    await uploadCloudSave(meta, blob);
    lastAt = Date.now();
    if (meta.force) clearCloudForce(meta.id);
    setState('saved');
  } catch (e) {
    setState('error');
    if (e instanceof CloudConflictError) { queued = null; reportSaveConflict(new SaveConflictError('cloud', e.current), meta.id); }
  }
  busy = false;
  if (queued) { const q = queued; queued = null; void run(q.meta, q.blob); }
}

setCloudHook((meta, blob, force) => {
  if (!getAccount()) return false;
  if (saveConflictId() === meta.id) return true;
  if (!force && Date.now() - lastAt < EVERY) return true;
  if (busy) { queued = { meta, blob }; return true; }
  void run(meta, blob);
  return true;
});
