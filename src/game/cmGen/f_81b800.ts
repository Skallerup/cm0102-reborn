// 0x81b800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_81b800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x81b800;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x81b800:
        R.eax = ((R.ecx >>> 0)) | 0; // 81b800: mov eax, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 81b802: or cl, 0xff
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 81b805: mov byte ptr [eax + 8], cl
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 81b808: mov byte ptr [eax + 9], cl
        R.ecx = (0x1) | 0; // 81b80b: mov ecx, 1
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0x4); // 81b810: mov dword ptr [eax + 4], 4
        R.m.w32(((R.eax) | 0) >>> 0, 0x81); // 81b817: mov dword ptr [eax], 0x81
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, 0x0); // 81b81d: mov dword ptr [eax + 0xa], 0
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 81b824: mov word ptr [eax + 0xe], cx
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 81b828: mov byte ptr [eax + 0x10], cl
        return R.ret(0); // 81b82b: ret 
      default: throw new Error(`f_81b800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
