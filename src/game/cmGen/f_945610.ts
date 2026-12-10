// 0x945610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945610:
        R.push((R.ecx >>> 0)); // 945610: push ecx
        R.sub((R.eax >>> 0), 0x1000, 32); // 945611: cmp eax, 0x1000
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 945616: lea ecx, [esp + 8]
        if (R.cf) { pc = 0x945630; continue; } // 94561a: jb 0x945630
        pc = 0x94561c; continue;
      case 0x94561c:
        R.ecx = (R.sub((R.ecx >>> 0), 0x1000, 32)) | 0; // 94561c: sub ecx, 0x1000
        R.eax = (R.sub((R.eax >>> 0), 0x1000, 32)) | 0; // 945622: sub eax, 0x1000
        R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.eax >>> 0), 32); // 945627: test dword ptr [ecx], eax
        R.sub((R.eax >>> 0), 0x1000, 32); // 945629: cmp eax, 0x1000
        if (!R.cf) { pc = 0x94561c; continue; } // 94562e: jae 0x94561c
        pc = 0x945630; continue;
      case 0x945630:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 945630: sub ecx, eax
        R.eax = ((R.esp >>> 0)) | 0; // 945632: mov eax, esp
        R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.eax >>> 0), 32); // 945634: test dword ptr [ecx], eax
        R.esp = ((R.ecx >>> 0)) | 0; // 945636: mov esp, ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 945638: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 94563a: mov eax, dword ptr [eax + 4]
        R.push((R.eax >>> 0)); // 94563d: push eax
        return R.ret(0); // 94563e: ret 
      default: throw new Error(`f_945610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
