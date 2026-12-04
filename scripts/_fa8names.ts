// midlertidig: oraklets nyheder af typerne T for Arsenal med klubnavne (slots 4/5) og spillernavn (slot 2)
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews } from './oracle-news';
import type { SparseMem } from '../src/game/cmMem';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(process.argv[2])!; const T = new Set(process.argv[3].split(',').map(Number));
const seen = new Set<number>();
for (const e of ix.snaps) { const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const cn = (id: number) => (id >= 0 && id < nc ? str(m, C + 0x245 * id + 4, 51) : `#${id}`);
  const pn = (id: number) => { const st = S + 0x6e * id; return str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`; };
  for (const x of readOracleNews(m)) if (x.club === 'Arsenal' && T.has(x.type) && !seen.has(x.id)) { seen.add(x.id); const s = x.slots ?? [];
    console.log(x.date, '0x' + x.type.toString(16), x.sub, `${cn(s[4])} <- ${cn(s[5])}`, `p=${pn(s[2])}`, s.slice(0, 10).join(',')); } }
