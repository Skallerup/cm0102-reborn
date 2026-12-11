// 0x487810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_487810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x487810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x487810:
        R.eax = ((R.ecx >>> 0)) | 0; // 487810: mov eax, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 487812: or cl, 0xff
        R.m.w32(((R.eax) | 0) >>> 0, 0x41); // 487815: mov dword ptr [eax], 0x41
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0x8); // 48781b: mov dword ptr [eax + 4], 8
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x6); // 487822: mov byte ptr [eax + 0xc], 6
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, 0x154a21); // 487826: mov dword ptr [eax + 8], 0x154a21
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48782d: mov byte ptr [eax + 0xd], cl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 487830: mov byte ptr [eax + 0xe], cl
        return R.ret(0); // 487833: ret 
      default: throw new Error(`f_487810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
