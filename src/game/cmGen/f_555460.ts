// 0x555460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_555460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x555460;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x555460:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 555460: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 555464: mov edx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 555468: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 555469: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55546b: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 55546f: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 555470: mov eax, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 555474: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 555475: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 555479: push edx
        R.push((R.eax >>> 0)); // 55547a: push eax
        R.push((R.ecx >>> 0)); // 55547b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 55547c: mov ecx, esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 55547e: call 0x8e84a0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 555483: xor eax, eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x969860); // 555485: mov dword ptr [esi], 0x969860
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55548b: mov byte ptr [esi + 8], al
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 55548e: mov dword ptr [esi + 4], eax
        R.eax = ((R.esi >>> 0)) | 0; // 555491: mov eax, esi
        R.esi = (R.pop()) | 0; // 555493: pop esi
        return R.ret(5); // 555494: ret 0x14
      default: throw new Error(`f_555460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
