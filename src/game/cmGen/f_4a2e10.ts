// 0x4a2e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2ec0=2cf, 4a4850=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4a2e10, 0x4a2e21, 0x4a2e84, 0x4a2e94, 0x4a2ea0]);
const CH = new Uint8Array([0, 0, 0, 0, 0]);
function f_4a2e10_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4a2e10
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4a2e10: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4a2e14: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a2e1a: test eax, eax
        R.push((R.esi >>> 0)); // 4a2e1c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a2e1d: mov esi, ecx
        if (!R.zf) { pc = 3; continue; } // 4a2e1f: jne 0x4a2e94
        pc = 1; continue;
      case 1: // 4a2e21
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4a2e21: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 4a2e25: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 4a2e2c: push eax
        R.push((R.ecx >>> 0)); // 4a2e2d: push ecx
        R.push(0x0); // 4a2e2e: push 0
        R.push(0x0); // 4a2e30: push 0
        R.push(0x99ca94); // 4a2e32: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a2e37: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a2e3c: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4a2e3f: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4a2e43: lea eax, [esp + 0x104]
        R.push(0x8e2); // 4a2e4a: push 0x8e2
        R.push((R.edx >>> 0)); // 4a2e4f: push edx
        R.push((R.eax >>> 0)); // 4a2e50: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a2e51: call 0x90d130
        R.push((R.eax >>> 0)); // 4a2e56: push eax
        R.push(0x9870e8); // 4a2e57: push 0x9870e8
        R.push(0xae24d0); // 4a2e5c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a2e61: call 0x944c9f
        R.push(0x0); // 4a2e66: push 0
        R.push(0xae24d0); // 4a2e68: push 0xae24d0
        R.push(0x9870e0); // 4a2e6d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a2e72: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a2e77: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4a2e7a: mov dword ptr [0xb67a34], 0
        pc = 2; continue;
      case 2: // 4a2e84
        R.fpush(0.0); // 4a2e84: fld dword ptr [0x968970]
        R.esi = (R.pop()) | 0; // 4a2e8a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a2e8b: add esp, 0x200
        R.rv = R.ret(2, true); return -1; // 4a2e91: ret 8
      case 3: // 4a2e94
        R.push((R.eax >>> 0)); // 4a2e94: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a2e95: mov ecx, esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a2e97: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a2e9c: test eax, eax
        if (R.zf) { pc = 2; continue; } // 4a2e9e: je 0x4a2e84
        pc = 4; continue;
      case 4: // 4a2ea0
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 4a2ea0: mov ecx, dword ptr [esp + 0x20c]
        R.push((R.ecx >>> 0)); // 4a2ea7: push ecx
        R.push((R.eax >>> 0)); // 4a2ea8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a2ea9: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a2eab: call 0x4a2ec0
        R.esi = (R.pop()) | 0; // 4a2eb0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a2eb1: add esp, 0x200
        R.rv = R.ret(2, true); return -1; // 4a2eb7: ret 8
      default: return pc;
    }
  }
}
export function f_4a2e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 5) throw new Error(`f_4a2e10: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4a2e10_0(R, pc); break;
      default: throw new Error(`f_4a2e10: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4a2e10: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4a2e10.shared = true;
