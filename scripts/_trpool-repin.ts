// tr-pool: inddata til omdømmet 0x536295–0x536316: nationens byte +0x8e og klubbens byte +0x80 – oraklet (14/7) mod world cmRaw.nationRep/clubRep.
//   WORLD=<dbs2> DIR=~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1 npx tsx scripts/_trpool-repin.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as { clubs: unknown[][]; nations: { name: string }[]; cmRaw: { clubRep: number[]; nationRep: number[] } };
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === (process.env.DATE ?? '2001-07-14'))!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364);
const clubs = new Map<string, number>(), nats = new Map<string, number>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue;
  const c = m.u32(st + 0x39), na = m.u32(st + 0x1a);
  if (c) clubs.set(str(m, c + 4), m.u8(c + 0x80) | (m.u8(c + 0x81) << 8));
  if (na) nats.set(str(m, na + 4), m.u8(na + 0x8e) | (m.u8(na + 0x8f) << 8));
}
let cs = 0, cd = 0, ns = 0, nd = 0;
const cix = new Map(w.clubs.map((c, i) => [String(c[1]), i]));
for (const [name, v] of clubs) { const i = cix.get(name); if (i === undefined) continue; const u = w.cmRaw.clubRep[Number(w.clubs[i][0])] ?? -1; if ((u & 0xff) === (v & 0xff)) cs++; else { cd++; if (cd < 15) console.log(`klub ${name} O ${v} (lav ${v & 0xff}) U ${u}`); } }
const nix = new Map(w.nations.map((x, i) => [x.name, i]));
for (const [name, v] of nats) { const i = nix.get(name); if (i === undefined) continue; const u = w.cmRaw.nationRep[i] ?? -1; if ((u & 0xff) === (v & 0xff)) ns++; else { nd++; if (nd < 15) console.log(`land ${name} O ${v} U ${u}`); } }
console.log(`klubber lav byte ens ${cs} forskellig ${cd}; lande ens ${ns} forskellig ${nd}`);
