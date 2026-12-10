// 0x794ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_794ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x794ba0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x794ba0:
        R.push((R.ebx >>> 0)); // 794ba0: push ebx
        R.push((R.ebp >>> 0)); // 794ba1: push ebp
        R.push((R.esi >>> 0)); // 794ba2: push esi
        R.push((R.edi >>> 0)); // 794ba3: push edi
        R.ebp = (0x10) | 0; // 794ba4: mov ebp, 0x10
        pc = 0x794ba9; continue;
      case 0x794ba9:
        R.esi = ((R.ecx >>> 0)) | 0; // 794ba9: mov esi, ecx
        R.ebx = (0x2) | 0; // 794bab: mov ebx, 2
        pc = 0x794bb0; continue;
      case 0x794bb0:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 794bb0: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 794bb2: test edi, edi
        if (R.zf) { pc = 0x794bc6; continue; } // 794bb4: je 0x794bc6
        pc = 0x794bb6; continue;
      case 0x794bb6:
        R.ecx = ((R.edi >>> 0)) | 0; // 794bb6: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 794bb8: call 0x68d040
        R.push((R.edi >>> 0)); // 794bbd: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 794bbe: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 794bc3: add esp, 4
        pc = 0x794bc6; continue;
      case 0x794bc6:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 794bc6: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 794bc9: dec ebx
        if (!R.zf) { pc = 0x794bb0; continue; } // 794bca: jne 0x794bb0
        pc = 0x794bcc; continue;
      case 0x794bcc:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 794bcc: dec ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 794bcd: mov ecx, esi
        if (!R.zf) { pc = 0x794ba9; continue; } // 794bcf: jne 0x794ba9
        pc = 0x794bd1; continue;
      case 0x794bd1:
        R.edi = (R.pop()) | 0; // 794bd1: pop edi
        R.esi = (R.pop()) | 0; // 794bd2: pop esi
        R.ebp = (R.pop()) | 0; // 794bd3: pop ebp
        R.ebx = (R.pop()) | 0; // 794bd4: pop ebx
        return R.ret(0); // 794bd5: ret 
      default: throw new Error(`f_794ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
