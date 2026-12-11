// Blokport for tv-flytningerne (exact-tv 11/12): League::move_fixtures_for_tv 0x685640's valg af kamp pr. tv-plads (0x68598f–0x685a9d) køres
// som SPILLETS cmTvPick (cmCalendar.ts, kaldt af tvMoves) med oraklets rand-strøm. Resten af 0x685640 (rækkens opslag 0x946464, kandidatlisten
// 0x5abd90, tv-dagen 0x54a2d0/0x54c5b0/0x54c8e0, flytningen 0x5abc30 + dato/+0x3f/+0x3b + 0x85c260 + add_fixture 0x5aa680, nyhederne) er de
// oversatte instruktioner, så kampenes felter efter fasen viser, om valget er ens.
// Ved blokkens start (0x68598f, første gang – blokken kører hele løkken): esi = første kamp, ebp = tv-pladsen (rækken + 7·i: +9 ugedag, +0xa tidspunkt, +0xb art), [esp+0x24] = ligaen, [esp+0x3c] = listen (14 bytes:
// +2 hoved; knude +0 kopien af kampen (0x4f bytes), +6 næste), [esp+0x2c..+0x37] = 0x5acbe0's datointerval. Kampen: +0x18 turneringen,
// +0x1c hjemme, +0x20 ude (klub +0 id, +0x53 nation, +0x80 omdømme), +0x42 gruppen (= ligaen +0x44). Udgang 0x685a9d: [esp+0x28] = valgt kamp,
// listens løber [esp+0x46] = 0 (løkken løb til ende).
import type { CmCtx } from '../../src/game/cmMem';
import type { X86 } from '../../src/game/cmGen/x86';
import { cmTvPick } from '../../src/game/cmCalendar';
import type { PortAd } from './portAdapters';
import type { BlockPort } from './blockAdapters';

export const TV_STATS = { slots: 0, cands: 0, picked: 0, host: 0 };

function tvBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, slot = R.ebp >>> 0, L = m.u32(esp + 0x24) >>> 0;
  const kind = m.u8(slot + 0xb), grp = m.u8(L + 0x44);
  // 0x68598f: esi = listens første kamp (0x68d1b0), løberen [esp+0x46] = næste knude
  const all = [R.esi >>> 0];
  for (let n = m.u32(esp + 0x46) >>> 0; n; n = m.u32(n + 6) >>> 0) all.push(m.u32(n) >>> 0);
  const list = all.filter((f) => m.u8(f + 0x42) === grp);   // 0x685999: kampens gruppe +0x42 = ligaens +0x44
  const A = [m.u32(esp + 0x34), m.u32(esp + 0x36), m.u32(esp + 0x2c), m.u32(esp + 0x2e)];
  const FM = m.u32(0xae2a58) >>> 0;
  TV_STATS.slots++; TV_STATS.cands += list.length;
  const best = cmTvPick(list, kind, (k) => c.rand(k), {
    rep: (f, away) => m.s16((m.u32(f + (away ? 0x20 : 0x1c)) + 0x80) >>> 0),
    host: (f) => {
      const h = m.u32(f + 0x1c) >>> 0;
      if (!c.call(0x53b900, h)) return false;
      const o = m.u32(f + 0x18) >>> 0, p = o ? m.u32(o + 0x38) >>> 0 : 0;
      if (!p) return false;
      const n = m.u32(p + 0x1f);
      const r = m.u32(h + 0x53) === n || m.u32((m.u32(f + 0x20) + 0x53) >>> 0) === n;
      if (r) TV_STATS.host++;
      return r;
    },
    clash: (f, home) => (c.call(0x5acbe0, FM, A[0], A[1], A[2], A[3], m.u32(m.u32(f + (home ? 0x1c : 0x20)) >>> 0), 0, -1, -2, -1) & 0xffff) !== 0,
  });
  if (best) TV_STATS.picked++;
  m.w32(esp + 0x28, best ?? 0);
  m.w32(esp + 0x46, 0);
  return 0x685a9d;
}

export function tvAdapters(closure: Set<number>): (PortAd & { blk: BlockPort })[] {
  if (!closure.has(0x685640)) return [];
  return [{ adr: 0x68598f, name: 'cmCalendar.cmTvPick (tvAdapters, blok 0x68598f–0x685a9d i 0x685640)', f: () => 0,
    blk: { pc: 0x68598f, end: 0x685a9d, f: tvBlock, via: [0x5acbe0, 0x53b900] } }];
}
