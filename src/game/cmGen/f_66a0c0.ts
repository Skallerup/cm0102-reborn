// 0x66a0c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66a0c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66a0c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66a0c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 66a0c0: xor al, al
        R.ecx = (0xb63d38) | 0; // 66a0c2: mov ecx, 0xb63d38
        pc = 0x66a0c7; continue;
      case 0x66a0c7:
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66a0c7: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 66a0c9: inc al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66a0cb: inc ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 66a0cc: cmp al, 0x23
        if (R.cL) { pc = 0x66a0c7; continue; } // 66a0ce: jl 0x66a0c7
        pc = 0x66a0d0; continue;
      case 0x66a0d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 66a0d0: mov eax, dword ptr [esp + 4]
        R.push(0x66a100); // 66a0d4: push 0x66a100
        R.push(0x1); // 66a0d9: push 1
        R.push(0x23); // 66a0db: push 0x23
        R.push(0xb63d38); // 66a0dd: push 0xb63d38
        R.m.w32(((0xb63d5c) | 0) >>> 0, (R.eax >>> 0)); // 66a0e2: mov dword ptr [0xb63d5c], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 66a0e7: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 66a0ec: add esp, 0x10
        R.eax = (0xb63d38) | 0; // 66a0ef: mov eax, 0xb63d38
        return R.ret(0); // 66a0f4: ret 
      default: throw new Error(`f_66a0c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
