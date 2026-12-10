// 0x62c660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c660;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c660:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 62c660: mov eax, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62c664: mov eax, dword ptr [eax]
        R.edx = ((R.eax >>> 0)) | 0; // 62c666: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62c668: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c66b: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62c66d: mov eax, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c66f: mov cl, byte ptr [esp + 8]
        R.m.w8(((R.edx + R.eax + 0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62c673: mov byte ptr [edx + eax + 0x1e], cl
        return R.ret(2); // 62c677: ret 8
      default: throw new Error(`f_62c660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
