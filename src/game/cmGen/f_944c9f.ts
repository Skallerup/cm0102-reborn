// 0x944c9f – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 947b52=0, 947c67=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944c9f(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944c9f;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944c9f:
        R.push((R.ebp >>> 0)); // 944c9f: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 944ca0: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 944ca2: sub esp, 0x20
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 944ca5: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 944ca8: push esi
        R.m.w32(((R.ebp + -0x18) | 0) >>> 0, (R.eax >>> 0)); // 944ca9: mov dword ptr [ebp - 0x18], eax
        R.m.w32(((R.ebp + -0x20) | 0) >>> 0, (R.eax >>> 0)); // 944cac: mov dword ptr [ebp - 0x20], eax
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 944caf: lea eax, [ebp + 0x10]
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, 0x42); // 944cb2: mov dword ptr [ebp - 0x14], 0x42
        R.push((R.eax >>> 0)); // 944cb9: push eax
        R.eax = (((R.ebp + -0x20) | 0)) | 0; // 944cba: lea eax, [ebp - 0x20]
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 944cbd: push dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, 0x7fffffff); // 944cc0: mov dword ptr [ebp - 0x1c], 0x7fffffff
        R.push((R.eax >>> 0)); // 944cc7: push eax
        R.call(0x947c67, { n: 3, thisEcx: false, calleeClean: false }); // 944cc8: call 0x947c67
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944ccd: add esp, 0xc
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x1c) | 0) >>> 0), -1, 32)); // 944cd0: dec dword ptr [ebp - 0x1c]
        R.esi = ((R.eax >>> 0)) | 0; // 944cd3: mov esi, eax
        if (R.sf) { pc = 0x944cdf; continue; } // 944cd5: js 0x944cdf
        pc = 0x944cd7; continue;
      case 0x944cd7:
        R.eax = (R.m.u32(((R.ebp + -0x20) | 0) >>> 0)) | 0; // 944cd7: mov eax, dword ptr [ebp - 0x20]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x0, 8)); // 944cda: and byte ptr [eax], 0
        pc = 0x944cec; continue; // 944cdd: jmp 0x944cec
      case 0x944cdf:
        R.eax = (((R.ebp + -0x20) | 0)) | 0; // 944cdf: lea eax, [ebp - 0x20]
        R.push((R.eax >>> 0)); // 944ce2: push eax
        R.push(0x0); // 944ce3: push 0
        R.call(0x947b52, { n: 0, thisEcx: false, calleeClean: false }); // 944ce5: call 0x947b52
        R.ecx = (R.pop()) | 0; // 944cea: pop ecx
        R.ecx = (R.pop()) | 0; // 944ceb: pop ecx
        pc = 0x944cec; continue;
      case 0x944cec:
        R.eax = ((R.esi >>> 0)) | 0; // 944cec: mov eax, esi
        R.esi = (R.pop()) | 0; // 944cee: pop esi
        R.esp = R.ebp; R.ebp = R.pop(); // 944cef: leave 
        return R.ret(0); // 944cf0: ret 
      default: throw new Error(`f_944c9f: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
