// 0x448490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448490;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448490:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 448490: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 448494: sub esp, 8
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 448497: add eax, 0x10
        R.push((R.esi >>> 0)); // 44849a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 44849b: mov esi, ecx
        R.ecx = (R.m.u32(((R.eax + -0x10) | 0) >>> 0)) | 0; // 44849d: mov ecx, dword ptr [eax - 0x10]
        R.push((R.eax >>> 0)); // 4484a0: push eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 4484a1: mov dword ptr [esi], ecx
        R.edx = (R.m.u32(((R.eax + -0xc) | 0) >>> 0)) | 0; // 4484a3: mov edx, dword ptr [eax - 0xc]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4484a6: mov dword ptr [esi + 4], edx
        R.ecx = (R.m.u32(((R.eax + -0x8) | 0) >>> 0)) | 0; // 4484a9: mov ecx, dword ptr [eax - 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4484ac: mov dword ptr [esi + 8], ecx
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 4484af: mov edx, dword ptr [eax - 4]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4484b2: lea eax, [esp + 8]
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 4484b6: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 4484b9: push eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4484ba: mov dword ptr [esi + 0xc], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4484bd: call 0x417c10
        R.eax = ((R.esi >>> 0)) | 0; // 4484c2: mov eax, esi
        R.esi = (R.pop()) | 0; // 4484c4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4484c5: add esp, 8
        return R.ret(1); // 4484c8: ret 4
      default: throw new Error(`f_448490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
