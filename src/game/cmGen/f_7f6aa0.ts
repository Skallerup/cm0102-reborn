// 0x7f6aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1, 9452ca=1t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f6aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f6aa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f6aa0:
        R.push((R.esi >>> 0)); // 7f6aa0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7f6aa1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7f6aa3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6aa5: test eax, eax
        if (R.zf) { pc = 0x7f6ad1; continue; } // 7f6aa7: je 0x7f6ad1
        pc = 0x7f6aa9; continue;
      case 0x7f6aa9:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 7f6aa9: mov ecx, dword ptr [eax - 4]
        R.push((R.edi >>> 0)); // 7f6aac: push edi
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 7f6aad: lea edi, [eax - 4]
        R.push(0x7ae4f0); // 7f6ab0: push 0x7ae4f0
        R.push((R.ecx >>> 0)); // 7f6ab5: push ecx
        R.push(0x2b0); // 7f6ab6: push 0x2b0
        R.push((R.eax >>> 0)); // 7f6abb: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 7f6abc: call 0x9462bb
        R.push((R.edi >>> 0)); // 7f6ac1: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7f6ac2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f6ac7: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 7f6aca: mov dword ptr [esi], 0
        R.edi = (R.pop()) | 0; // 7f6ad0: pop edi
        pc = 0x7f6ad1; continue;
      case 0x7f6ad1:
        R.eax = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 7f6ad1: mov eax, dword ptr [esi + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6ad4: test eax, eax
        if (R.zf) { pc = 0x7f6ae8; continue; } // 7f6ad6: je 0x7f6ae8
        pc = 0x7f6ad8; continue;
      case 0x7f6ad8:
        R.push((R.eax >>> 0)); // 7f6ad8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7f6ad9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f6ade: add esp, 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, 0x0); // 7f6ae1: mov dword ptr [esi + 0x5c], 0
        pc = 0x7f6ae8; continue;
      case 0x7f6ae8:
        R.esi = (R.pop()) | 0; // 7f6ae8: pop esi
        return R.ret(0); // 7f6ae9: ret 
      default: throw new Error(`f_7f6aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
