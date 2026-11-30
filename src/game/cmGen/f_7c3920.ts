// 0x7c3920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7c3920, 0x7c392e, 0x7c3963, 0x7c3980, 0x7c3987, 0x7c398b, 0x7c3990, 0x7c3995, 0x7c399a, 0x7c399f, 0x7c39a2, 0x7c39a7, 0x7c39b8, 0x7c39e8, 0x7c3a1b]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1]);
function f_7c3920_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7c3920
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c3920: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c3924: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c392a: test eax, eax
        if (!R.zf) { pc = 2; continue; } // 7c392c: jne 0x7c3963
        pc = 1; continue;
      case 1: // 7c392e
        R.eax = (((R.esp) | 0)) | 0; // 7c392e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7c3932: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7c3939: push eax
        R.push((R.ecx >>> 0)); // 7c393a: push ecx
        R.push(0x0); // 7c393b: push 0
        R.push(0x0); // 7c393d: push 0
        R.push(0xa78310); // 7c393f: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3944: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3949: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7c394c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7c3950: lea eax, [esp + 0x100]
        R.push(0xa65); // 7c3957: push 0xa65
        R.push((R.edx >>> 0)); // 7c395c: push edx
        R.push((R.eax >>> 0)); // 7c395d: push eax
        pc = 13; continue; // 7c395e: jmp 0x7c39e8
      case 2: // 7c3963
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3963: mov edx, dword ptr [eax]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 7c3965: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c3968: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c396b: sub eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c396d: mov edx, dword ptr [ecx + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c3970: add eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c3972: movsx edx, byte ptr [esp + 0x208]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7c397a: dec edx
        R.sub((R.edx >>> 0), 0x5, 32); // 7c397b: cmp edx, 5
        if (!R.cBE) { pc = 12; continue; } // 7c397e: ja 0x7c39b8
        pc = 3; continue;
      case 3: // 7c3980
        pc = [4, 5, 6, 7, 8, 9][R.edx >>> 0] ?? -2; continue; // 7c3980: jmp dword ptr [edx*4 + 0x7c3a28]
      case 4: // 7c3987
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3987: mov eax, dword ptr [eax]
        pc = 10; continue; // 7c3989: jmp 0x7c39a2
      case 5: // 7c398b
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7c398b: mov eax, dword ptr [eax + 4]
        pc = 10; continue; // 7c398e: jmp 0x7c39a2
      case 6: // 7c3990
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7c3990: mov eax, dword ptr [eax + 8]
        pc = 10; continue; // 7c3993: jmp 0x7c39a2
      case 7: // 7c3995
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 7c3995: mov eax, dword ptr [eax + 0xc]
        pc = 10; continue; // 7c3998: jmp 0x7c39a2
      case 8: // 7c399a
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 7c399a: mov eax, dword ptr [eax + 0x10]
        pc = 10; continue; // 7c399d: jmp 0x7c39a2
      case 9: // 7c399f
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 7c399f: mov eax, dword ptr [eax + 0x14]
        pc = 10; continue;
      case 10: // 7c39a2
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7c39a2: cmp eax, -1
        if (R.cLE) { pc = 14; continue; } // 7c39a5: jle 0x7c3a1b
        pc = 11; continue;
      default: return pc;
    }
  }
}
function f_7c3920_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 11: // 7c39a7
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c39a7: mov edx, dword ptr [ecx + 4]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 7c39aa: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c39ad: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c39af: add esp, 0x200
        R.rv = R.ret(2); return -1; // 7c39b5: ret 8
      case 12: // 7c39b8
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7c39b8: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 7c39bf: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 7c39c3: push ecx
        R.push((R.edx >>> 0)); // 7c39c4: push edx
        R.push(0x0); // 7c39c5: push 0
        R.push(0x0); // 7c39c7: push 0
        R.push(0xa78310); // 7c39c9: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c39ce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c39d3: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7c39d6: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 7c39dd: lea ecx, [esp]
        R.push(0xaa7); // 7c39e1: push 0xaa7
        R.push((R.eax >>> 0)); // 7c39e6: push eax
        R.push((R.ecx >>> 0)); // 7c39e7: push ecx
        pc = 13; continue;
      case 13: // 7c39e8
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c39e8: call 0x90d130
        R.push((R.eax >>> 0)); // 7c39ed: push eax
        R.push(0x9870e8); // 7c39ee: push 0x9870e8
        R.push(0xae24d0); // 7c39f3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c39f8: call 0x944c9f
        R.push(0x0); // 7c39fd: push 0
        R.push(0xae24d0); // 7c39ff: push 0xae24d0
        R.push(0x9870e0); // 7c3a04: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c3a09: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c3a0e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c3a11: mov dword ptr [0xb67a34], 0
        pc = 14; continue;
      case 14: // 7c3a1b
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c3a1b: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c3a1d: add esp, 0x200
        R.rv = R.ret(2); return -1; // 7c3a23: ret 8
      default: return pc;
    }
  }
}
export function f_7c3920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 15) throw new Error(`f_7c3920: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7c3920_0(R, pc); break;
      case 1: np = f_7c3920_1(R, pc); break;
      default: throw new Error(`f_7c3920: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7c3920: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7c3920.shared = true;
