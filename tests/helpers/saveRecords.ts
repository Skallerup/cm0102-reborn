// Samme isolerede lager og fejlinjektion som resten af gemmetestene.
import { delMany, getMany, setMany } from 'idb-keyval';
import type { changeSaveRecords as change } from '../../src/game/saveRecords';

export const changeSaveRecords: typeof change = async (keys, update, st) => {
  const entries = update(await getMany(keys, st));
  const remove = entries.filter(([, value]) => value === undefined).map(([key]) => key);
  if (remove.length) await delMany(remove, st);
  else if (entries.length) await setMany(entries, st);
};
