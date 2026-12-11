// 0x6f4600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b57c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4600;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4600:
        R.push((R.esi >>> 0)); // 6f4600: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f4601: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4603: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 6f4606: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4607: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f460b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6f460e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f4611: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6f4613: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f4616: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4619: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f461f: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6f4622: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f4629: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6f462e: test al, 2
        if (!R.zf) { pc = 0x6f463a; continue; } // 6f4630: jne 0x6f463a
        pc = 0x6f4632; continue;
      case 0x6f4632:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x108) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4632: mov al, byte ptr [esi + 0x108]
        R.esi = (R.pop()) | 0; // 6f4638: pop esi
        return R.ret(0); // 6f4639: ret 
      case 0x6f463a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f463a: mov al, byte ptr [esi + 0x10a]
        R.esi = (R.pop()) | 0; // 6f4640: pop esi
        return R.ret(0); // 6f4641: ret 
      default: throw new Error(`f_6f4600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
