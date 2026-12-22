// localStorage deles af fanerne. En aktiv beregning holder en delt Web Lock:
// andre faner må godt regne samtidig, men må ikke læse sporet som et nedbrud.
// Browseren slipper selv låsen, hvis fanen dør uden pagehide.
export const CREATING = 'cm0102.creating';
export const RUNNING = 'cm0102.running';

export function holdTrace(key: string): () => void {
  try {
    if (navigator.locks?.request) {
      let release!: () => void;
      const done = new Promise<void>(resolve => { release = resolve; });
      void navigator.locks.request(key, { mode: 'shared' }, () => done).catch(() => {});
      return release;
    }
  } catch { /* ældre browser eller privat tilstand */ }
  return () => {};
}

/** Kun ved opstart med en efterladt markør. Et hængende opslag må aldrig blokere forsiden. */
export async function activeTraces(): Promise<Set<string>> {
  const active = new Set<string>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const keys = [CREATING, RUNNING];
    const before = keys.map(k => localStorage.getItem(k));
    if (!before.some(Boolean) || !navigator.locks?.query) return active;
    // Et afvist opslag er lige så uafklaret som et tavst. Læs ikke en
    // anden fanes aktive opstart som et nedbrud og skift databasestørrelse.
    const locks = await Promise.race([
      Promise.resolve().then(() => navigator.locks.query()),
      new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), 250); }),
    ]).catch(() => null);
    keys.forEach((key, i) => {
      if (!locks || locks.held?.some(l => l.name === key) || locks.pending?.some(l => l.name === key)
          || before[i] !== localStorage.getItem(key)) active.add(key);
    });
  } catch { /* uden Web Locks læses markørerne som hidtil */ }
  finally { clearTimeout(timer); }
  return active;
}
