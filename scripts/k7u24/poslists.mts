// poslists.mts: længden af 0x839e60's positionslister (slm +0x98 + 4·pos) hos os (SNAPF) og den statiske regel (record +0xf.. ≥ 15) i begge
// hukommelser (oraklets dagsbillede DATE, vores buildSlMem).  SNAPF=… DATE=2003-12-14 npx tsx scripts/k7u24/poslists.mts
import { join } from 'node:path'; import { homedir } from 'node:os'; import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { deserialize } from 'node:v8';
const R = new URL('../../', import.meta.url).pathname;
const { loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const { G } = await import(R + 'src/game/cmMem');
const s8 = (x: number) => (x << 24) >> 24;
const RULE: [number, number?][] = [[0xf], [0x10, 0x19], [0x11, 0x18], [0x11, 0x17], [0x11, 0x19], [0x16, 0x18], [0x12, 0x19], [0x16, 0x17], [0x13, 0x18], [0x13, 0x19], [0x13, 0x17], [0x14, 0x18], [0x14, 0x19], [0x14, 0x17], [0x15]];
function stat(m: any, tag: string) {
  const n = m.s32(G.STAFF_COUNT), base = m.u32(G.STAFF), cnt = new Array(15).fill(0); let rec = 0, recClub = 0;
  for (let id = 0; id < n - 16; id++) {
    const st = (base + 0x6e * id) >>> 0; if (m.s32(st) !== id) continue; const r = m.u32(st + 0x61); if (!r) continue; rec++;
    if (m.u32(st + 0x39)) recClub++;
    const q = (o?: number) => o === undefined || s8(m.u8(r + o)) >= 15;
    RULE.forEach(([a, b], i) => { if (q(a) && q(b)) cnt[i]++; });
  }
  console.log(tag, 'staff', n, 'med spillerpost', rec, 'heraf med klub', recClub, 'pos 0-14', cnt.join(' '), 'sum', cnt.reduce((a, b) => a + b, 0));
}
const ix = readDaySnapIndex(join(homedir(), 'cm0102-engine/oracle/daysnap/s1-3.9.60-y23-e14'))!;
const e = ix.snaps.find((x: any) => x.iso === (process.env.DATE ?? '2003-12-14'));
stat(loadDaySnap(ix, e) as any, 'oraklet');
if (process.env.SNAPF) {
  const { setGame, restoreIndexes } = await import(R + 'src/game/state');
  const { buildSlMem } = await import(R + 'src/game/cmShortlistGame');
  const x = deserialize(gunzipSync(readFileSync(process.env.SNAPF))) as any; setGame(x.g); restoreIndexes(x.idx);
  console.log('vores dato', x.g.date.slice(0, 10));
  const S = buildSlMem(x.g) as any;
  stat(S.m, 'vores (hukommelse)');
  console.log('vores lister +0x98', Array.from({ length: 16 }, (_, p) => S.m.u32(S.slm + 0x98 + 4 * p)).join(' '));
}
