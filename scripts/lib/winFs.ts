// Windows-API'erne, som originalens CRT-fil- og bunkekode (0x945b00 fopen, 0x945ce6, 0x946a22 … mekanisk oversat i cmGen) kalder under
// exact-contract: filer i hukommelsen (oraklets temp-filer er ikke i billedet – en ukendt fil starter tom), HeapAlloc/VirtualAlloc på
// x86.ts' bunke. Kun til målingen (scripts/exact-contract.ts) – spillet bruger det ikke.
import { API, heapAlloc, type X86 } from '../../src/game/cmGen/x86';

export const FS = { files: new Map<string, Uint8Array>(), log: [] as string[], preload: new Map<string, Uint8Array>(), ops: [] as string[] };
const OPS = !!process.env.FS_OPS;
/** filens navn uden mappe, små bogstaver (FS.preload: oraklets kopi fra disken ved fasens start, fx injury_history.tmp) */
const base = (n: string) => n.split(/[\\/]/).pop()!.toLowerCase();
type H = { name: string; pos: number };
const handles = new Map<number, H>();
let nextH = 0x5000, lastErr = 0;
const str = (R: X86, a: number) => { let s = ''; for (let i = 0; i < 260; i++) { const b = R.m.u8(a + i); if (!b) break; s += String.fromCharCode(b); } return s; };
const file = (n: string) => { let f = FS.files.get(n); if (!f) FS.files.set(n, (f = FS.preload.get(base(n))?.slice() ?? new Uint8Array(0))); return f; };
const grow = (n: string, len: number) => { const f = file(n); if (f.length >= len) return f; const g = new Uint8Array(len); g.set(f); FS.files.set(n, g); return g; };

export function installWinFs(): void {
  const set = (k: string, n: number, f: (R: X86, a: number[]) => number) => API.set(k, { n, f });
  set('CreateFileA', 7, (R, a) => {
    const name = str(R, a[0]), disp = a[4];
    const exists = FS.files.has(name) || FS.preload.has(base(name));
    if (disp === 1 && exists) { lastErr = 80; return -1; }
    if (disp === 2 || disp === 5) FS.files.set(name, new Uint8Array(0)); else file(name);
    FS.log.push(`${name} (${disp}${exists ? '' : ', ny'})`);
    const h = nextH; nextH += 4; handles.set(h, { name, pos: 0 }); if (OPS) FS.ops.push(`O ${h.toString(16)} ${name} ${a[1].toString(16)} ${disp} (${file(name).length})`); lastErr = exists && (disp === 2 || disp === 4) ? 183 : 0; return h;
  });
  set('ReadFile', 5, (R, a) => {
    const h = handles.get(a[0]); if (!h) { lastErr = 6; return 0; }
    const f = file(h.name), n = Math.max(0, Math.min(a[2] >>> 0, f.length - h.pos));
    for (let i = 0; i < n; i++) R.m.w8(a[1] + i, f[h.pos + i]);
    if (OPS) FS.ops.push(`R ${a[0].toString(16)} ${h.pos} ${a[2] >>> 0} = ${n} (${f.length})`);
    h.pos += n; if (a[3]) R.m.w32(a[3], n); return 1;
  });
  set('WriteFile', 5, (R, a) => {
    const h = handles.get(a[0]); if (!h) { lastErr = 6; return 0; }
    const n = a[2] >>> 0, f = grow(h.name, h.pos + n);
    for (let i = 0; i < n; i++) f[h.pos + i] = R.m.u8(a[1] + i);
    if (OPS) FS.ops.push(`W ${a[0].toString(16)} ${h.pos} ${n} (${f.length})`);
    h.pos += n; if (a[3]) R.m.w32(a[3], n); return 1;
  });
  set('SetFilePointer', 4, (_R, a) => {
    const h = handles.get(a[0]); if (!h) { lastErr = 6; return -1; }
    const base = a[3] === 0 ? 0 : a[3] === 1 ? h.pos : file(h.name).length;
    h.pos = base + (a[1] | 0); lastErr = 0; if (OPS) FS.ops.push(`S ${a[0].toString(16)} ${a[1] | 0} ${a[3]} = ${h.pos}`); return h.pos;
  });
  set('SetEndOfFile', 1, (_R, a) => { const h = handles.get(a[0]); if (!h) return 0; FS.files.set(h.name, file(h.name).slice(0, h.pos)); return 1; });
  set('CloseHandle', 1, (_R, a) => { if (OPS && handles.has(a[0])) FS.ops.push(`C ${a[0].toString(16)}`); return handles.delete(a[0]) ? 1 : 1; });
  set('GetFileType', 1, () => 1);
  set('FlushFileBuffers', 1, () => 1);
  set('GetLastError', 0, () => lastErr);
  set('HeapAlloc', 3, (R, a) => { const p = heapAlloc(R.m, a[2] >>> 0); if (a[1] & 8) for (let i = 0; i < (a[2] >>> 0); i++) R.m.w8(p + i, 0); return p; });
  set('HeapFree', 3, () => 1);
  set('HeapReAlloc', 4, (R, a) => { const n = a[3] >>> 0, p = heapAlloc(R.m, n), old = R.m.u32(a[2] - 4); for (let i = 0; i < Math.min(n, old); i++) R.m.w8(p + i, R.m.u8(a[2] + i)); return p; });
  set('VirtualAlloc', 4, (R, a) => (a[0] ? a[0] : heapAlloc(R.m, a[1] >>> 0)));
  set('VirtualFree', 3, () => 1);
  set('GetStdHandle', 1, () => -1);
  set('SetStdHandle', 2, () => 1);
  set('LoadLibraryA', 1, () => 0);
  set('GetModuleFileNameA', 3, () => 0);
  set('GetSystemTimeAsFileTime', 1, (R, a) => { R.m.w32(a[0], 0); R.m.w32(a[0] + 4, 0); return 0; });
  set('WideCharToMultiByte', 8, () => 0);
}
