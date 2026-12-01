// 0x7c1a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7c1a60, 0x7c1a6e, 0x7c1ae0, 0x7c1af6, 0x7c1b0c]);
const CH = new Uint8Array([0, 0, 0, 0, 0]);
function f_7c1a60_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7c1a60
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c1a60: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7c1a64: sub esp, 0x204
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1a6a: test eax, eax
        if (!R.zf) { pc = 2; continue; } // 7c1a6c: jne 0x7c1ae0
        pc = 1; continue;
      case 1: // 7c1a6e
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7c1a6e: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c1a72: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7c1a79: push eax
        R.push((R.ecx >>> 0)); // 7c1a7a: push ecx
        R.push(0x0); // 7c1a7b: push 0
        R.push(0x0); // 7c1a7d: push 0
        R.push(0xa78310); // 7c1a7f: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c1a84: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c1a89: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c1a8c: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c1a90: lea eax, [esp + 0x104]
        R.push(0x4bd); // 7c1a97: push 0x4bd
        R.push((R.edx >>> 0)); // 7c1a9c: push edx
        R.push((R.eax >>> 0)); // 7c1a9d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c1a9e: call 0x90d130
        R.push((R.eax >>> 0)); // 7c1aa3: push eax
        R.push(0x9870e8); // 7c1aa4: push 0x9870e8
        R.push(0xae24d0); // 7c1aa9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c1aae: call 0x944c9f
        R.push(0x0); // 7c1ab3: push 0
        R.push(0xae24d0); // 7c1ab5: push 0xae24d0
        R.push(0x9870e0); // 7c1aba: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c1abf: call 0x5e8290
        R.fpush(0.0); // 7c1ac4: fld dword ptr [0x968970]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c1aca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c1acd: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c1ad7: add esp, 0x204
        R.rv = R.ret(1, true); return -1; // 7c1add: ret 4
      case 2: // 7c1ae0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c1ae0: mov edx, dword ptr [eax]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 7c1ae2: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c1ae5: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c1ae8: sub eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c1aea: mov edx, dword ptr [ecx + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c1aed: add eax, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1aef: mov al, byte ptr [eax + 0x26]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7c1af2: and al, 0xf
        if (R.zf) { pc = 4; continue; } // 7c1af4: je 0x7c1b0c
        pc = 3; continue;
      case 3: // 7c1af6
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7c1af6: and eax, 0xff
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 7c1afb: mov dword ptr [esp], eax
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c1aff: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c1b03: add esp, 0x204
        R.rv = R.ret(1, true); return -1; // 7c1b09: ret 4
      case 4: // 7c1b0c
        R.fpush(6.5); // 7c1b0c: fld dword ptr [0x96e2b8]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c1b12: add esp, 0x204
        R.rv = R.ret(1, true); return -1; // 7c1b18: ret 4
      default: return pc;
    }
  }
}
export function f_7c1a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 5) throw new Error(`f_7c1a60: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7c1a60_0(R, pc); break;
      default: throw new Error(`f_7c1a60: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7c1a60: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7c1a60.shared = true;
