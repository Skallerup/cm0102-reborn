// 0x93c590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944250=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93c590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93c590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93c590:
        R.push((R.esi >>> 0)); // 93c590: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93c591: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 93c595: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93c596: mov edi, dword ptr [esp + 0xc]
        R.eax = (((R.esi + R.esi * 2 + 0xc) | 0)) | 0; // 93c59a: lea eax, [esi + esi*2 + 0xc]
        R.push(0x1); // 93c59e: push 1
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93c5a0: mov edx, dword ptr [edi]
        R.ecx = (((R.esi + R.eax * 4 + 0x4) | 0)) | 0; // 93c5a2: lea ecx, [esi + eax*4 + 4]
        R.push((R.ecx >>> 0)); // 93c5a6: push ecx
        R.push((R.edx >>> 0)); // 93c5a7: push edx
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 93c5a8: call 0x944250
        R.m.w32(((R.edi + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93c5ad: mov dword ptr [edi + 0x4c], eax
        R.eax = (((R.eax + R.esi * 4 + 0x10) | 0)) | 0; // 93c5b0: lea eax, [eax + esi*4 + 0x10]
        R.m.w32(((R.edi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93c5b4: mov dword ptr [edi + 0x50], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93c5b7: add esp, 0xc
        R.eax = (((R.eax + R.esi * 4 + 0x10) | 0)) | 0; // 93c5ba: lea eax, [eax + esi*4 + 0x10]
        R.m.w32(((R.edi + 0x6) | 0) >>> 0, (R.esi >>> 0)); // 93c5be: mov dword ptr [edi + 6], esi
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c5c1: mov dword ptr [edi + 0x40], eax
        R.eax = (((R.eax + R.esi * 2 + 0x8) | 0)) | 0; // 93c5c4: lea eax, [eax + esi*2 + 8]
        R.m.w32(((R.edi + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93c5c8: mov dword ptr [edi + 0x44], eax
        R.eax = (((R.eax + R.esi * 2 + 0x8) | 0)) | 0; // 93c5cb: lea eax, [eax + esi*2 + 8]
        R.m.w32(((R.edi + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 93c5cf: mov dword ptr [edi + 0x48], eax
        R.edi = (R.pop()) | 0; // 93c5d2: pop edi
        R.esi = (R.pop()) | 0; // 93c5d3: pop esi
        return R.ret(0); // 93c5d4: ret 
      default: throw new Error(`f_93c590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
