// Spor bufferes (>= 2 KB) oprindelse (stack) og hvilke der overlever gc: ABTRACK=1 (importeres i longgame-heap.ts).
type Rec = { ref: WeakRef<object>; stack: string; bytes: number };
const recs: Rec[] = [];
const names = ['Uint8Array', 'Int32Array', 'Float64Array', 'Int16Array', 'Uint16Array', 'Uint32Array', 'Float32Array', 'Int8Array', 'ArrayBuffer'] as const;
let tracking = false;
export const startTrack = () => { tracking = true; };
for (const n of names) {
  const Orig = (globalThis as any)[n];
  (globalThis as any)[n] = new Proxy(Orig, {
    construct(t, args, nt) {
      const o = Reflect.construct(t, args, nt);
      if (tracking && typeof args[0] === 'number' && args[0] * (t.BYTES_PER_ELEMENT ?? 1) >= 2048) {
        const st = (new Error().stack ?? '').split('\n').slice(2, 7).map((l) => l.replace(/\(?file:\/\/.*\/(src|scripts)\//, '$1/').replace(/\)$/, '').trim()).join(' < ');
        recs.push({ ref: new WeakRef(o), stack: n + ' ' + st, bytes: args[0] * (t.BYTES_PER_ELEMENT ?? 1) });
      }
      return o;
    },
  });
}
export function report(): void {
  const m = new Map<string, { n: number; b: number }>();
  for (const r of recs) if (r.ref.deref()) { const e = m.get(r.stack) ?? { n: 0, b: 0 }; e.n++; e.b += r.bytes; m.set(r.stack, e); }
  const arr = [...m].sort((a, b) => b[1].b - a[1].b).slice(0, 8);
  for (const [s, e] of arr) console.log(`  alive ${Math.round(e.b / 1048576)} MB x${e.n}: ${s}`);
}
