// 0x5af6a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af6a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af6a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af6a0:
        R.push((R.ebx >>> 0)); // 5af6a0: push ebx
        R.push((R.esi >>> 0)); // 5af6a1: push esi
        R.push((R.edi >>> 0)); // 5af6a2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5af6a3: mov edi, ecx
        R.ebx = (0x10) | 0; // 5af6a5: mov ebx, 0x10
        pc = 0x5af6aa; continue;
      case 0x5af6aa:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5af6aa: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5af6ac: test esi, esi
        if (R.zf) { pc = 0x5af6ce; continue; } // 5af6ae: je 0x5af6ce
        pc = 0x5af6b0; continue;
      case 0x5af6b0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5af6b0: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af6b2: test eax, eax
        if (R.zf) { pc = 0x5af6c5; continue; } // 5af6b4: je 0x5af6c5
        pc = 0x5af6b6; continue;
      case 0x5af6b6:
        R.push((R.eax >>> 0)); // 5af6b6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5af6b7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af6bc: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 5af6bf: mov dword ptr [esi], 0
        pc = 0x5af6c5; continue;
      case 0x5af6c5:
        R.push((R.esi >>> 0)); // 5af6c5: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5af6c6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af6cb: add esp, 4
        pc = 0x5af6ce; continue;
      case 0x5af6ce:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5af6ce: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5af6d1: dec ebx
        if (!R.zf) { pc = 0x5af6aa; continue; } // 5af6d2: jne 0x5af6aa
        pc = 0x5af6d4; continue;
      case 0x5af6d4:
        R.edi = (R.pop()) | 0; // 5af6d4: pop edi
        R.esi = (R.pop()) | 0; // 5af6d5: pop esi
        R.ebx = (R.pop()) | 0; // 5af6d6: pop ebx
        return R.ret(0); // 5af6d7: ret 
      default: throw new Error(`f_5af6a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
