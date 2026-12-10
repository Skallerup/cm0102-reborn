// 0x403320 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403320(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403320;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403320:
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 403320: mov edx, dword ptr [ecx + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 403323: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403325: mov al, byte ptr [ecx + 0xbac]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 40332b: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 40332d: mov eax, dword ptr [esp + 4]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 403331: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 403332: cmp eax, edx
        if (R.cL) { pc = 0x403338; continue; } // 403334: jl 0x403338
        pc = 0x403336; continue;
      case 0x403336:
        R.eax = ((R.edx >>> 0)) | 0; // 403336: mov eax, edx
        pc = 0x403338; continue;
      case 0x403338:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 403338: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40333a: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 40333c: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 40333f: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 403340: and edx, eax
        R.m.w32(((R.ecx + 0x1fc) | 0) >>> 0, (R.edx >>> 0)); // 403342: mov dword ptr [ecx + 0x1fc], edx
        return R.ret(1); // 403348: ret 4
      default: throw new Error(`f_403320: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
