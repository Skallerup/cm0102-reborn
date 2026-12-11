// 0x4b0810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b0810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b0810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b0810:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b0810: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4b0814: mov edx, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4b0818: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4b081a: mov eax, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4b081c: test ecx, ecx
        if (!R.zf) { pc = 0x4b0828; continue; } // 4b081e: jne 0x4b0828
        pc = 0x4b0820; continue;
      case 0x4b0820:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0820: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4b0822: setne cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4b0825: mov eax, ecx
        return R.ret(0); // 4b0827: ret 
      case 0x4b0828:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0828: test eax, eax
        if (!R.zf) { pc = 0x4b0830; continue; } // 4b082a: jne 0x4b0830
        pc = 0x4b082c; continue;
      case 0x4b082c:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4b082c: or eax, 0xffffffff
        return R.ret(0); // 4b082f: ret 
      case 0x4b0830:
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b0830: movsx edx, word ptr [eax + 0x80]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b0837: movsx eax, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4b083e: sub eax, edx
        return R.ret(0); // 4b0840: ret 
      default: throw new Error(`f_4b0810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
