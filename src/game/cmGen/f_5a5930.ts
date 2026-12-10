// 0x5a5930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a5930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a5930;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a5930:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5a5930: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5934: test eax, eax
        if (R.zf) { pc = 0x5a595b; continue; } // 5a5936: je 0x5a595b
        pc = 0x5a5938; continue;
      case 0x5a5938:
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 5a5938: mov ecx, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a593b: mov edx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 5a593d: push esi
        R.eax = (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a593e: movsx eax, byte ptr [ecx + edx]
        R.esi = (((R.ecx + R.edx) | 0)) | 0; // 5a5942: lea esi, [ecx + edx]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5a5945: mov dword ptr [esp + 8], eax
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 5a5949: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.5; // 5a594d: fmul qword ptr [0x968968]
        R.ftol(); // 5a5953: call 0x945640
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5958: mov byte ptr [esi], al
        R.esi = (R.pop()) | 0; // 5a595a: pop esi
        pc = 0x5a595b; continue;
      case 0x5a595b:
        return R.ret(1); // 5a595b: ret 4
      default: throw new Error(`f_5a5930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
