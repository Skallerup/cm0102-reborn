// 0x93e780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93e7d0=2, 944350=1, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93e780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93e780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93e780:
        R.push((R.ebp >>> 0)); // 93e780: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 93e781: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e783: mov eax, dword ptr [ebp + 8]
        R.push(0x0); // 93e786: push 0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93e788: mov ecx, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 93e78b: add ecx, 0x10
        R.push((R.ecx >>> 0)); // 93e78e: push ecx
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 93e78f: call 0x947998
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93e794: mov edx, dword ptr [ebp + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e797: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e79a: test eax, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93e79c: mov dword ptr [edx], eax
        if (!R.zf) { pc = 0x93e7b2; continue; } // 93e79e: jne 0x93e7b2
        pc = 0x93e7a0; continue;
      case 0x93e7a0:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 93e7a0: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e7a3: mov ecx, dword ptr [ebp + 8]
        R.push((R.eax >>> 0)); // 93e7a6: push eax
        R.push((R.ecx >>> 0)); // 93e7a7: push ecx
        R.call(0x93e7d0, { n: 2, thisEcx: false, calleeClean: false }); // 93e7a8: call 0x93e7d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e7ad: add esp, 8
        R.ebp = (R.pop()) | 0; // 93e7b0: pop ebp
        return R.ret(0); // 93e7b1: ret 
      case 0x93e7b2:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e7b2: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 93e7b5: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 93e7b8: push eax
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 93e7b9: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e7be: add esp, 4
        R.ebp = (R.pop()) | 0; // 93e7c1: pop ebp
        return R.ret(0); // 93e7c2: ret 
      default: throw new Error(`f_93e780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
