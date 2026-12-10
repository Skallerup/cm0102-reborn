// 0x9470ce – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 947b52=0, 947c67=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9470ce(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9470ce;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9470ce:
        R.push((R.ebp >>> 0)); // 9470ce: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9470cf: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 9470d1: sub esp, 0x20
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9470d4: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 9470d7: push esi
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 9470d8: push dword ptr [ebp + 0x10]
        R.m.w32(((R.ebp + -0x18) | 0) >>> 0, (R.eax >>> 0)); // 9470db: mov dword ptr [ebp - 0x18], eax
        R.m.w32(((R.ebp + -0x20) | 0) >>> 0, (R.eax >>> 0)); // 9470de: mov dword ptr [ebp - 0x20], eax
        R.eax = (((R.ebp + -0x20) | 0)) | 0; // 9470e1: lea eax, [ebp - 0x20]
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 9470e4: push dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, 0x42); // 9470e7: mov dword ptr [ebp - 0x14], 0x42
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, 0x7fffffff); // 9470ee: mov dword ptr [ebp - 0x1c], 0x7fffffff
        R.push((R.eax >>> 0)); // 9470f5: push eax
        R.call(0x947c67, { n: 3, thisEcx: false, calleeClean: false }); // 9470f6: call 0x947c67
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9470fb: add esp, 0xc
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x1c) | 0) >>> 0), -1, 32)); // 9470fe: dec dword ptr [ebp - 0x1c]
        R.esi = ((R.eax >>> 0)) | 0; // 947101: mov esi, eax
        if (R.sf) { pc = 0x94710d; continue; } // 947103: js 0x94710d
        pc = 0x947105; continue;
      case 0x947105:
        R.eax = (R.m.u32(((R.ebp + -0x20) | 0) >>> 0)) | 0; // 947105: mov eax, dword ptr [ebp - 0x20]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x0, 8)); // 947108: and byte ptr [eax], 0
        pc = 0x94711a; continue; // 94710b: jmp 0x94711a
      case 0x94710d:
        R.eax = (((R.ebp + -0x20) | 0)) | 0; // 94710d: lea eax, [ebp - 0x20]
        R.push((R.eax >>> 0)); // 947110: push eax
        R.push(0x0); // 947111: push 0
        R.call(0x947b52, { n: 0, thisEcx: false, calleeClean: false }); // 947113: call 0x947b52
        R.ecx = (R.pop()) | 0; // 947118: pop ecx
        R.ecx = (R.pop()) | 0; // 947119: pop ecx
        pc = 0x94711a; continue;
      case 0x94711a:
        R.eax = ((R.esi >>> 0)) | 0; // 94711a: mov eax, esi
        R.esi = (R.pop()) | 0; // 94711c: pop esi
        R.esp = R.ebp; R.ebp = R.pop(); // 94711d: leave 
        return R.ret(0); // 94711e: ret 
      default: throw new Error(`f_9470ce: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
