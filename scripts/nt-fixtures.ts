// exact-nt (12/12): landskampene, NationalTeams daily 0x76b100 giver select_squads_for_fixture 0x76bab0 på en dag (fasebilledernes log):
// hjemme-/udeholdet af 0x5409b0-kaldene ved 0x76bb7e (hjemme, fixture +0x1c) og 0x76bdf1 (ude, +0x20). Brug: npx tsx scripts/nt-fixtures.ts <billedmappe> <dag-år>
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';

const [dir, d] = process.argv.slice(2);
const m = loadSnap(`${dir}/pre-76b100-${d}.bin`);
const name = (c: number) => { let s = ''; for (let i = 0; i < 40; i++) { const b = m.u8(c + 4 + i); if (!b) break; s += String.fromCharCode(b); } return s; };
const mp = loadSnap(`${dir}/post-76b100-${d}.bin`);
// truppen: landsholdets klubpost +0xd7 (50 staff-pegere, original_faults.c) i efter-billedet
const squad = (c: number) => { let n = 0; for (let i = 0; i < 50; i++) if (mp.u32(c + 0xd7 + 4 * i)) n++; return n; };
const out: string[] = [];
for (const ln of readFileSync(`${dir}/log-76b100-${d}.txt`, 'utf8').split('\n')) {
  const u = ln.split(' ');
  if (u[0] === 'E' && u[1] === '5409b0' && (u[2] === '76bb7e' || u[2] === '76bdf1')) out.push(`${u[2] === '76bb7e' ? 'H' : 'A'} ${name(parseInt(u[4], 16))} (${m.s32(parseInt(u[4], 16))}) trup ${squad(parseInt(u[4], 16))}`);
}
console.log(out.join('\n'));
