// dq-buy: navne, der er indehaver hos os men ikke i oraklet (k7-slotholders-udskrift) – hvor er de i oraklets dagsbillede?
//   DATE=2001-11-12 npx tsx scripts/dqbuy-missing.ts <sh.txt>
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const DATE = process.env.DATE ?? '2001-11-12';
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === DATE)!);
const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), St = m.u32(0xae23bc), n = m.s32(0xae2364);
const byName = new Map<string, number[]>();
for (let id = 0; id < n; id++) { const st = St + 0x6e * id; const nm = str(m.u32(st + 0xc)) || `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`; (byName.get(nm) ?? byName.set(nm, []).get(nm)!).push(id); }
// holdere i oraklet
const slm = m.u32(m.u32(0xde1f54) + 0x856), nc = m.s32(0xae235c); const holder = new Map<number, string>();
for (let c = 0; c < nc; c++) { const b = m.u32(m.u32(slm + 0xdc) + 9 * c); if (!b) continue; for (let i = 0; i < 40; i++) { const s = b + 0x25 * i; const h = m.s32(s + 0x13), f = m.s32(s + 0xf); if (h >= 0) holder.set(h, `h${m.u8(s)===0xb?'':'S'}`); if (f >= 0 && f !== h) holder.set(f, 'tgt'); } }
let club = ''; const cnt = new Map<string, number>();
for (const line of readFileSync(process.argv[2], 'utf8').split('\n')) {
  const h = line.match(/^== (.*)$/); if (h) { club = h[1]; continue; }
  const r = line.match(/^  (.{24}) O -\s+V (#.*)$/); if (!r) continue;
  const nm = r[1].trim(); const ids = byName.get(nm) ?? [];
  const desc = ids.map((id) => { const st = St + 0x6e * id, ca = m.u32(st + 0x39), cl = ca ? str(ca + 4) : '-', pr = m.u32(st + 0x61);
    const inj = pr ? m.s32(pr + 0xe) : -9; const job = m.u8(st + 0x3d);
    const same = cl === club; const k = !same ? (cl === '-' ? 'fri' : 'anden klub') : inj !== -1 ? 'skadet' : holder.get(id) ?? 'samme klub, ingen plads';
    cnt.set(k, (cnt.get(k) ?? 0) + 1);
    return `${k} [${cl} job${job} inj${inj}]`; }).join(' | ');
  if (process.env.V) console.log(club, '|', nm, '|', r[2].slice(0, 20), '|', desc);
}
console.log([...cnt].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
