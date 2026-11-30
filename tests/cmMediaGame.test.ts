// Mediekæden trin 1–5a (cmMediaGame.ts; alle kald til ende – også computerklubbens historie 0x741020/moralen 0x736c00) mod originalen: historiekaldet 0x72c1f0(staff, klub, type, 0, 0) og bladet 0x546ab0(staff, klub) på
// oraklets hukommelse 13/10-2001 (frø 1, 3.9.60, dagsbilledet k-2001-10-13). Fixturen har de bytes, porten læser, og originalens svar fra
// unicorn (hele cm0102.exe, scripts/cm-media-emu.py) med samme rand-følge: hvor kæden stopper (første ikke-porterede kald), rand-kaldene,
// returværdien, alle ændrede bytes uden for stakken og nyhedens modtagere (0x7861e0 – grænsen til spillets addNews – køres ikke). Genereres af `FIXTURE=1 npx tsx scripts/cm-media-check.ts <k-2001-10-13.bin>`.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { SparseMem, type CmMem } from '../src/game/cmMem';
import { MEDIA_GEN, MediaStop, mediaCtx, storyCall_72c1f0, withMediaImpls } from '../src/game/cmMediaGame';
import { lcgRand } from './helpers/mediaLcg';

type Case = { adr: number; ecx: number; args: number[]; seed: number; pre?: [number, number][] };
type Out = { stop: number; ret: number | null; rands: number[]; writes: [number, number][]; deliv: number[] };
const fx = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/cm-media-k-2001-10-13.json.gz', import.meta.url))).toString()) as { runs: [number, string][]; cases: [Case, Out][] };

const base = new SparseMem();
for (const [a, h] of fx.runs) base.loadHex(a, h);
// stakken, bunken, qsort's mellemlager 0x5fff0000 og Date-cachen 0xae2470; bytes skrevet med deres gamle værdi tæller ikke (qsort skriver alt tilbage)
const isScratch = (a: number, v: number) => a < 0x400000 || (a >= 0x5fff0000 && a < 0x61000000) || (a >= 0xae2470 && a < 0xae2478) || v === base.u8(a);

/** porten på fixturens hukommelse: skrivningerne holdes i et kort (billedet røres ikke) */
function run(k: Case): Out {
  const wrote = new Map<number, number>(k.pre ?? []);
  const u8 = (a: number) => { a >>>= 0; const v = wrote.get(a); return v ?? base.u8(a); };
  const w8 = (a: number, v: number) => { wrote.set(a >>> 0, v & 0xff); };
  const dv = new DataView(new ArrayBuffer(8));
  const m: CmMem = {
    u8, s8: (a) => (u8(a) << 24) >> 24, u16: (a) => u8(a) | (u8(a + 1) << 8), s16: (a) => ((u8(a) | (u8(a + 1) << 8)) << 16) >> 16,
    u32: (a) => (u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24)) >>> 0,
    s32: (a) => u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24),
    f32: (a) => { dv.setUint32(0, m.u32(a), true); return dv.getFloat32(0, true); },
    f64: (a) => { dv.setUint32(0, m.u32(a), true); dv.setUint32(4, m.u32(a + 4), true); return dv.getFloat64(0, true); },
    w8, w16: (a, v) => { w8(a, v); w8(a + 1, v >> 8); }, w32: (a, v) => { for (let i = 0; i < 4; i++) w8(a + i, v >>> (8 * i)); },
    wf32: (a, v) => { dv.setFloat32(0, v, true); m.w32(a, dv.getUint32(0, true)); },
    wf64: (a, v) => { dv.setFloat64(0, v, true); m.w32(a, dv.getUint32(0, true)); m.w32(a + 4, dv.getUint32(4, true)); },
  };
  const rands: number[] = [];
  const rnd = lcgRand(k.seed);
  const deliv: number[] = [];
  const c = mediaCtx({ m, rand: (n) => { rands.push(n); return rnd(n); } }, (adr, a) => (adr === 0x7861e0 ? (deliv.push(a[1] >>> 0), 0) : undefined));
  let stop = 0, ret: number | null = null;
  if (k.adr === 0x72c1f0) { const r = storyCall_72c1f0(c, k.ecx, k.args[0], k.args[1], k.args[2]); stop = r.stop ?? 0; ret = r.ret ?? null; } else {
    withMediaImpls(() => { try { ret = MEDIA_GEN[k.adr](c, k.ecx, k.args) | 0; } catch (e) { if (e instanceof MediaStop) stop = e.adr; else throw e; } });
  }
  const pre = new Set((k.pre ?? []).map(([a]) => a));
  const writes = [...wrote].filter(([a, v]) => !isScratch(a, v) && !pre.has(a)).sort((x, y) => x[0] - y[0]);
  return { stop, ret: stop ? null : ret, rands, writes, deliv };
}

describe('mediekæden (trin 1–5a) mod originalen 13/10-2001', () => {
  it('0x72c1f0 og 0x546ab0 giver originalens stop, rand-følge, svar og skrivninger', () => {
    const bad: string[] = [];
    const stops = new Map<number, number>();
    for (const [k, want] of fx.cases) {
      const got = run(k);
      stops.set(got.stop, (stops.get(got.stop) ?? 0) + 1);
      if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${k.adr.toString(16)}(${k.args.map((x) => x.toString(16))}) s${k.seed}`);
    }
    expect(fx.cases.length).toBeGreaterThan(1000);
    expect(bad.slice(0, 10)).toEqual([]);
    // menneskets klub (uden ferie) løber til ende (0x5470d0, 0x8d1da0's modtagere, loggen 0x757a50, 0x867700, 0x547af0) – personlighedsgrenen
    // 0x733a60 og køen 0x755340 (type 0x1e/0x20) løber til ende; computerklubberne går gennem managerens svar 0x735870 (+0x736720) og stopper
    // ved 0x741020, der fra trin 5a også løber til ende (0x736c00 moralen, 0x732c80/0x738340/0x7386f0 medieværdien, 0x8674e0, 0x4a2e10) – intet stop
    expect(stops.get(0)).toBe(fx.cases.length);
  });
});
