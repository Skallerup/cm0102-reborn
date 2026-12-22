// Samme isolerede lager og fejlinjektion som resten af gemmetestene.
import { delMany, getMany, keys as allKeys, setMany } from 'idb-keyval';
import type { changeSaveRecords as change } from '../../src/game/saveRecords';

export const changeSaveRecords: typeof change = async (keys, update, st, chunks) => {
  if (chunks && (await allKeys(st)).filter(k => typeof k === 'string' && k.startsWith(chunks.prefix)).length !== chunks.n) throw new Error('incomplete save chunks');
  const entries = update(await getMany(keys, st));
  const remove = entries.filter(([, value]) => value === undefined).map(([key]) => key);
  if (remove.length) await delMany(remove, st);
  else if (entries.length) await setMany(entries, st);
};
