import { createStore, type UseStore } from 'idb-keyval';

let connection: UseStore | undefined;
type Change = (values: unknown[]) => [string, unknown][];

/** Læs og skift manifest, metadata og backup under samme skrivelås, også
 * mellem faner. Kun små poster, aldrig bidder. undefined betyder sletning. */
export function changeSaveRecords(keys: string[], change: Change, st?: UseStore): Promise<void> {
  const store = st ?? (connection ??= createStore('keyval-store', 'keyval'));
  return store('readwrite', bucket => new Promise<void>((resolve, reject) => {
    const tx = bucket.transaction;
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    // IndexedDB udfører forespørgsler i rækkefølge. Bestil alle skrivninger
    // i sidste læsesvar, før WebKit kan lukke transaktionen.
    const reads = keys.map(key => bucket.get(key));
    reads[reads.length - 1].onsuccess = () => {
      try {
        for (const [key, value] of change(reads.map(r => r.result))) {
          if (value === undefined) bucket.delete(key);
          else bucket.put(value, key);
        }
      } catch (e) {
        // Fx DataCloneError fra put må ikke efterlade en halv ændring.
        tx.abort();
        reject(e);
      }
    };
  }));
}
