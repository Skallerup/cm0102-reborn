// 0x5d6220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d6220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d6220;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d6220:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5d6220: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5d6224: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5d6228: push esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d6229: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5d622b: mov ecx, dword ptr [ecx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d622d: mov dx, word ptr [eax + 5]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d6231: mov si, word ptr [ecx + 5]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5d6235: cmp dx, si
        if (!R.zf) { pc = 0x5d6246; continue; } // 5d6238: jne 0x5d6246
        pc = 0x5d623a; continue;
      case 0x5d623a:
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d623a: movsx edx, word ptr [ecx + 7]
        R.eax = (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d623e: movsx eax, word ptr [eax + 7]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d6242: sub eax, edx
        R.esi = (R.pop()) | 0; // 5d6244: pop esi
        return R.ret(0); // 5d6245: ret 
      case 0x5d6246:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6246: movsx ecx, si
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6249: movsx eax, dx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d624c: sub eax, ecx
        R.esi = (R.pop()) | 0; // 5d624e: pop esi
        return R.ret(0); // 5d624f: ret 
      default: throw new Error(`f_5d6220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
