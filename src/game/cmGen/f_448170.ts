// 0x448170 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448170(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448170;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448170:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 448170: sub esp, 8
        R.edx = (((R.esp) | 0)) | 0; // 448173: lea edx, [esp]
        R.push((R.esi >>> 0)); // 448177: push esi
        R.push((R.edi >>> 0)); // 448178: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448179: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 44817d: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 44817f: mov eax, dword ptr [edi]
        R.ecx = (((R.edi + 0x4) | 0)) | 0; // 448181: lea ecx, [edi + 4]
        R.push((R.ecx >>> 0)); // 448184: push ecx
        R.push((R.edx >>> 0)); // 448185: push edx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 448186: lea ecx, [esi + 4]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 448189: mov dword ptr [esi], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44818b: call 0x417c10
        R.edi = (R.add((R.edi >>> 0), 0xc, 32)) | 0; // 448190: add edi, 0xc
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 448193: lea eax, [esp + 8]
        R.push((R.edi >>> 0)); // 448197: push edi
        R.push((R.eax >>> 0)); // 448198: push eax
        R.ecx = (((R.esi + 0xc) | 0)) | 0; // 448199: lea ecx, [esi + 0xc]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44819c: call 0x417c10
        R.eax = ((R.esi >>> 0)) | 0; // 4481a1: mov eax, esi
        R.edi = (R.pop()) | 0; // 4481a3: pop edi
        R.esi = (R.pop()) | 0; // 4481a4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4481a5: add esp, 8
        return R.ret(1); // 4481a8: ret 4
      default: throw new Error(`f_448170: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
