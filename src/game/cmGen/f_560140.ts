// 0x560140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_560140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x560140;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x560140:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 560140: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 560143: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 560149: push ebx
        R.ebx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 56014a: mov ebx, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 56014d: lea edx, [eax + 1]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 560150: cmp edx, ebx
        if (R.cBE) { pc = 0x5601c1; continue; } // 560152: jbe 0x5601c1
        pc = 0x560154; continue;
      case 0x560154:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 560154: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 560158: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 56015f: push eax
        R.push((R.ecx >>> 0)); // 560160: push ecx
        R.push(0x0); // 560161: push 0
        R.push(0x0); // 560163: push 0
        R.push(0x9c3734); // 560165: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56016a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56016f: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 560172: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 560176: lea eax, [esp + 0x104]
        R.push(0x85); // 56017d: push 0x85
        R.push((R.edx >>> 0)); // 560182: push edx
        R.push((R.eax >>> 0)); // 560183: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 560184: call 0x90d130
        R.push((R.eax >>> 0)); // 560189: push eax
        R.push(0x9870e8); // 56018a: push 0x9870e8
        R.push(0xae24d0); // 56018f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 560194: call 0x944c9f
        R.push(0x0); // 560199: push 0
        R.push(0xae24d0); // 56019b: push 0xae24d0
        R.push(0x9870e0); // 5601a0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5601a5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5601aa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5601ad: mov dword ptr [0xb67a34], 0
        R.ebx = (R.pop()) | 0; // 5601b7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5601b8: add esp, 0x200
        return R.ret(1); // 5601be: ret 4
      case 0x5601c1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5601c1: mov edx, dword ptr [ecx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5601c3: mov bl, byte ptr [esp + 0x208]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5601ca: mov byte ptr [eax + edx], bl
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5601cd: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5601d0: inc eax
        R.ebx = (R.pop()) | 0; // 5601d1: pop ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5601d2: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5601d5: add esp, 0x200
        return R.ret(1); // 5601db: ret 4
      default: throw new Error(`f_560140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
