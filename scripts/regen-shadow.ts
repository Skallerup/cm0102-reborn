// Skygge (exact-regenq2, 13/12): spillets 0x7abac0-port (cmRegen.regenPreClub – alt før klubben, 0x7abcd4–0x7ace62) på oraklets før-billede
// af fasen 0x7a65d0 med ORAKLETS rand pr. regen, sammenlignet med efter-billedet.
//   npx tsx scripts/regen-shadow.ts <snap-mappe> <dag> <år>        (ph-7abac0-keep-snap: 264 2001, 16 2002, 82 2002)
// Kø/pulje: PLAYER_REGEN [0xb7434c] +0x10/+0x14 (12 B: person, dato), +0x3c/+0x40 (16 B: spillerpostens nr. ([0xae23c4] + 70·nr), nation, anden nation, person).
// Rand: log-linjerne "R n kalder = v"; før-klub-delen = kaldere i [0x7abac0, 0x7ace65), klubdelen har altid ≥ 1 rand (0x7ace90 …) → segmenter.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadSnap } from './ct-snap';
import { regenPreClub, type RegenEnv } from '../src/game/cmRegen';
import { regenRebalanceRec, REC_KEYS } from '../src/game/cmTraining';
import type { RegenSeed } from '../src/game/types';

const [dir, day, year] = process.argv.slice(2);
const tag = `7a65d0-${day}-${year}`;
const m = loadSnap(join(dir, `pre-${tag}.bin`)), mp = loadSnap(join(dir, `post-${tag}.bin`));
const s8 = (v: number) => (v << 24) >> 24;
const NAT = m.u32(0xae23a8), NN = m.s32(0xae2350), NS = 0x122;
const natIdx = (ptr: number) => (ptr ? (ptr - NAT) / NS : -1);
const env: RegenEnv = {
  year: +year, nNations: NN,
  cont: (n) => m.u32(NAT + NS * n + 0x71) !== 0,
  n88: (n) => m.s32(NAT + NS * n + 0x88),
  loaded: (n) => m.u8(NAT + NS * n + 0x11c) !== 0,
  k: { England: m.s32(0x9cf2e4), France: m.s32(0x9cf300), Germany: m.s32(0x9cf314), Italy: m.s32(0x9cf360), Spain: m.s32(0x9cf488),
    Holland: m.s32(0x9cf338), 'Pays Basque': m.s32(0x9cf424) },
};
// rand-segmenterne
const segs: { n: number; at: number; v: number }[][] = [];
let inPre = false;
for (const l of readFileSync(join(dir, `log-${tag}.txt`), 'utf8').split('\n')) {
  if (!l.startsWith('R ')) continue;
  const [, n, at, , v] = l.split(' ');
  const a = parseInt(at, 16), pre = a >= 0x7abac0 && a < 0x7ace65;
  if (pre && !inPre) segs.push([]);
  if (pre) segs[segs.length - 1].push({ n: +n, at: a, v: +v });
  inPre = pre;
}
const PR = m.u32(0xb7434c), Q = m.u32(PR + 0x10), P = m.u32(PR + 0x3c), S = m.u32(0xae23bc);
console.log(`${tag}: kø ${m.s32(PR + 0x14)} → ${mp.s32(PR + 0x14)}, pulje ${m.s32(PR + 0x40)} → ${mp.s32(PR + 0x40)}, før-klub-segmenter ${segs.length}`);
const RB = [0x1b, 0x1d, 0x1e, 0x21, 0x24, 0x2c, 0x2e, 0x2f, 0x34, 0x36, 0x3c, 0x3d, 0x44];
let bad = 0, randBad = 0;
const fails: Record<string, number> = {};
for (let i = 0; i < segs.length; i++) {
  const id = m.s32(Q + 12 * i), pe = P + 16 * i, post = m.u32(0xae23c4) + 70 * m.s32(pe);
  const rec = {
    nation: m.s32(pe + 4), n2: m.s32(pe + 8), pa: m.s16(post + 7),
    pos: Array.from({ length: 8 }, (_, k) => s8(m.u8(post + 0xf + k))),
    side: [s8(m.u8(post + 0x18)), s8(m.u8(post + 0x19)), s8(m.u8(post + 0x17))],
  } as unknown as RegenSeed;
  const seg = segs[i];
  let j = 0, rbad = '';
  const rand = (n: number) => {
    const o = seg[j++];
    if (!o) { if (!rbad) rbad = `ekstra rand(${n}) efter ${seg.length}`; return 0; }
    if (o.n !== n && !rbad) rbad = `rand #${j}: vi n=${n}, oraklet n=${o.n} @${o.at.toString(16)}`;
    return o.v;
  };
  const r = regenPreClub(env, rec, rand, (o) => s8(m.u8(post + o)));
  if (!rbad && j !== seg.length) rbad = `brugte ${j} af ${seg.length} (næste oraklets @${seg[j].at.toString(16)} n=${seg[j].n})`;
  // 0x7acf9b/0x7acfa1: sub_538ec0 + sub_538bc0 (regenRebalanceRec) på posten med de 13 bytes – NOBAL=1 uden
  const b: number[] = Array.from({ length: 0x46 }, (_, o) => s8(m.u8(post + o)));
  for (const o of RB) if (o in r.rb) b[o] = r.rb[o];
  // træningspladsen: [[0xde1f44] + 0x651d] + 6·spillerpostens id (+0 skema, +1 uge, +3..+5 effekter) – NOTRAIN=1 uden
  const te = m.u32(m.u32(0xde1f44) + 0x651d) + 6 * m.s32(post);
  const e = process.env.NOTRAIN ? null : { s: m.u8(te), w: m.u16(te + 1), b3: m.u8(te + 3), b4: m.u8(te + 4), b5: m.u8(te + 5) };
  const teP = mp.u32(mp.u32(0xde1f44) + 0x651d) + 6 * m.s32(post);
  for (let k = 0; k < 6; k++) if (m.u8(te + k) !== mp.u8(teP + k)) { fails['træning'] = (fails['træning'] ?? 0) + 1; break; }
  if (m.u8(te + 3) | m.u8(te + 4) | m.u8(te + 5)) fails['effekter≠0'] = (fails['effekter≠0'] ?? 0) + 1;
  if (!process.env.NOBAL) regenRebalanceRec({ ca: r.ca, pa: r.pa, rep: [0, 0, 0], b }, e);
  const st = S + 0x6e * id, pp = mp.u32(st + 0x61);
  const diff: string[] = [];
  const cmp = (k: string, a: number, b: number) => { if (a !== b) { diff.push(`${k} ${a}≠${b}`); fails[k] = (fails[k] ?? 0) + 1; } };
  cmp('post', post, pp);
  cmp('nation', r.nation, natIdx(mp.u32(st + 0x1a)));
  cmp('n2', r.n2, natIdx(mp.u32(st + 0x1e)));
  cmp('CA', r.ca, mp.s16(post + 5));
  for (const [o] of REC_KEYS) cmp(`b${o.toString(16)}`, b[o], s8(mp.u8(post + o)));
  const club = mp.u32(st + 0x39) !== 0;
  if (club || r.age >= 20) { cmp('home', r.home, mp.s16(post + 9)); cmp('cur', ((r.cur & 0xffff) << 16) >> 16, mp.s16(post + 0xb)); cmp('world', r.world, mp.s16(post + 0xd)); }
  const by = mp.s16(st + 0x12), bd = mp.s16(st + 0x10);
  const dobO = new Date(Date.UTC(by, 0, 1 + bd)).toISOString().slice(0, 10);
  cmp('dob', +r.dob.replaceAll('-', ''), +dobO.replaceAll('-', ''));
  if (rbad) randBad++;
  if (rbad || diff.length) {
    bad++;
    if (bad <= 8) console.log(`  #${i} person ${id} alder ${r.age} indlæst ${r.loaded}: ${rbad} ${diff.join(', ')}`);
  }
}
console.log(`regens ${segs.length}: afvigende ${bad} (rand ${randBad}); felter ${JSON.stringify(fails)}`);
