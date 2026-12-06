// (hastighed, 28/11) 0x842e10 (kontraktmanagerens tilbud, f_842e10.ts): løkken over de 0x28 pladser à 0x25 byte 0x843063–0x8436de – de
// pladser, løkkens første prøver afviser (+0x24 bit 0, +0 ≠ 0xb, +0x17 ≠ −1, +1 = 0 eller (+1 & [esp+0xc0]) ≠ +1 → 0x8436cf), springes over i
// TS i stedet for instruktion for instruktion (og frem og tilbage mellem f_842e10's stykker). Samme registre, flag og stakceller, som når de
// oversatte instruktioner forlader 0x8436cf: eax = tælleren, esi = næste plads, [esp+0x30] = tælleren, [esp+0x34] = −1, edi/ecx fra den sidste
// plads, der nåede 0x843096, og flagene fra `cmp eax, 0x28`. Den første plads, der ikke afvises, kører de oversatte instruktioner som før.
// Ejerens spil marts 2004: løkken var ~15 % af de oversatte instruktioner. CM_GEN_FAST=0: som oversat.
import { TRACE, type X86, enter, pendingX86 } from './x86';
import type { CmCtx } from '../cmMem';
import { f_842e10 } from './f_842e10';
import { MEMO84 } from './fast_84b6f0';

/** PC_HOOK ved 0x843063: 0 = fortsæt i de oversatte instruktioner (pladsen ved esi), 1 = løkken er slut (videre ved 0x8436e4) */
export function skip842e10Slots(R: X86): number {
  if (TRACE.on) return 0;
  const m = R.m, esp = R.esp >>> 0;
  let esi = R.esi >>> 0, eax = R.eax | 0, c = 0, n = 0;
  for (;;) {
    if (m.u8((esi + 0x24) >>> 0) & 1) { /* 84306e */ }
    else if (m.u8(esi) !== 0xb) { /* 843076 */ }
    else if ((m.u32((esi + 0x17) >>> 0) >>> 0) !== 0xffffffff) { /* 84307f */ }
    else {
      const ax = m.u16((esi + 1) >>> 0) & 0xffff;
      if (ax !== 0) {                                                          // 84308d: test ax, ax
        const edi = m.u32((esp + 0xc0) >>> 0) | 0;                           // 843096: mov edi, [esp + 0xc0]
        const ecx = (((eax & 0xffff0000) | ax) & edi) | 0;                   // 84309d/84309f: mov ecx, eax / and ecx, edi
        if ((ecx & 0xffff) === ax) break;                                    // 8430a1: cmp cx, ax / jne → pladsen bruges
        R.edi = edi; R.ecx = ecx;
      }
    }
    // afvist: 843066 [esp+0x34] = −1; 8436cf–8436de
    m.w32((esp + 0x34) >>> 0, 0xffffffff);
    c = (m.u32((esp + 0x30) >>> 0) + 1) | 0;
    esi = (esi + 0x25) >>> 0;
    m.w32((esp + 0x30) >>> 0, c >>> 0);
    eax = c; n++;
    if (!(c < 0x28)) break;
  }
  if (n === 0) return 0;
  R.esi = esi | 0; R.eax = eax;
  R.sub(c >>> 0, 0x28, 32);                                                  // 8436d7: cmp eax, 0x28 (sætter alle fire flag)
  return c < 0x28 ? 0 : 1;
}

// (hastighed, trin 5n 1/12) 0x842e10's indgang: alle veje før 0x842f44 ender enten i 0x8436e4 (svar 0) eller ved 0x842f44, hvor klubbens
// trupplanspost ([this+0xdc] + 9·[klub]) skal have +4 = 1 og +8 < 100 – ellers 0x8436e4. Holder posten ikke, er svaret altså 0 uanset
// indgangens kald (0x85e410 på en lokal, 0x600a50, 0x53ca90, 0x5fd210, 0x7f7490, 0x5fea50, 0x4cf5a0 – kun læsninger; fejlstierne skriver
// 0xb67a34), og kaldet afsluttes som 0x8436e4–0x8436fe: eax = 0, ecx = den gemte fs-værdi (0), ebx/ebp/esi/edi som ved indgangen, ret 0xc.
// Ellers den oversatte som før. Historiernes 0x842c00 kalder 0x842e10 for hver klub, til fem tager spilleren. CM_GEN_FAST=0: som oversat.
export const FAST842E10 = { calls: 0, quick: 0 };
export function fast_842e10(c: CmCtx, ecx: number, args: number[]): number {
  if (!TRACE.on) {
    const P = pendingX86(), m = c.m;
    const club = P ? m.u32(((P.esp >>> 0) + 8) >>> 0) : args[1] >>> 0;
    FAST842E10.calls++;
    if (club) {
      const e = (m.u32(((ecx >>> 0) + 0xdc) >>> 0) + 9 * m.u32(club)) >>> 0;
      if (m.u8((e + 4) >>> 0) !== 1 || m.u8((e + 8) >>> 0) >= 0x64) {
        FAST842E10.quick++;
        const R = enter(c, ecx, args);
        R.eax = 0; R.ecx = 0;
        return R.ret(3);
      }
    }
  }
  // et nyt kald: 0x84b6f0's genbrug (fast_84b6f0.ts) gælder kun inden for ét kald – og ikke for kald, der kommer efter det
  MEMO84.epoch++;
  try { return f_842e10(c, ecx, args); } finally { MEMO84.epoch++; }
}
