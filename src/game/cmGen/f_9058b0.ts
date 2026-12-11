// 0x9058b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9058b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9058b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9058b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9058b0: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 9058b4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9058b5: mov esi, ecx
        R.push((R.eax >>> 0)); // 9058b7: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 9058b8: call 0x53b3d0
        R.eax = (((R.m.u8(((R.eax + 0x1df) | 0) >>> 0)) << 24 >> 24)) | 0; // 9058bd: movsx eax, byte ptr [eax + 0x1df]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9058c4: movsx dx, byte ptr [esp + 0x10]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9058ca: lea ecx, [eax + eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9058cd: add esp, 4
        R.m.w16(((R.esi + R.ecx * 2 + 0xf) | 0) >>> 0, R.add(R.m.u16(((R.esi + R.ecx * 2 + 0xf) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 9058d0: add word ptr [esi + ecx*2 + 0xf], dx
        R.eax = (((R.esi + R.ecx * 2 + 0xf) | 0)) | 0; // 9058d5: lea eax, [esi + ecx*2 + 0xf]
        R.esi = (R.pop()) | 0; // 9058d9: pop esi
        return R.ret(2); // 9058da: ret 8
      default: throw new Error(`f_9058b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
