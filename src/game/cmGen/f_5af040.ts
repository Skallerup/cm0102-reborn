// 0x5af040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945ce6=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af040;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af040:
        R.eax = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5af040: mov eax, dword ptr [0xae2a5c]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5af045: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af04b: test eax, eax
        R.push((R.esi >>> 0)); // 5af04d: push esi
        if (!R.zf) { pc = 0x5af0bb; continue; } // 5af04e: jne 0x5af0bb
        pc = 0x5af050; continue;
      case 0x5af050:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5af050: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5af054: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5af05b: push eax
        R.push((R.ecx >>> 0)); // 5af05c: push ecx
        R.push(0x0); // 5af05d: push 0
        R.push(0x0); // 5af05f: push 0
        R.push(0x9cc208); // 5af061: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5af066: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5af06b: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5af06e: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5af072: lea eax, [esp + 0x104]
        R.push(0x1011); // 5af079: push 0x1011
        R.push((R.edx >>> 0)); // 5af07e: push edx
        R.push((R.eax >>> 0)); // 5af07f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5af080: call 0x90d130
        R.push((R.eax >>> 0)); // 5af085: push eax
        R.push(0x9870e8); // 5af086: push 0x9870e8
        R.push(0xae24d0); // 5af08b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5af090: call 0x944c9f
        R.push(0x0); // 5af095: push 0
        R.push(0xae24d0); // 5af097: push 0xae24d0
        R.push(0x9870e0); // 5af09c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5af0a1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5af0a6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5af0a9: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 5af0b3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af0b4: add esp, 0x200
        return R.ret(0); // 5af0ba: ret 
      case 0x5af0bb:
        R.push(0x9a7f28); // 5af0bb: push 0x9a7f28
        R.push(0x9cc248); // 5af0c0: push 0x9cc248
        R.push(0x987da0); // 5af0c5: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5af0ca: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af0cf: add esp, 8
        R.push((R.eax >>> 0)); // 5af0d2: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5af0d3: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5af0d8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af0da: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5af0dd: test esi, esi
        if (R.zf) { pc = 0x5af174; continue; } // 5af0df: je 0x5af174
        pc = 0x5af0e5; continue;
      case 0x5af0e5:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5af0e5: mov ecx, dword ptr [0xae235c]
        R.edx = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5af0eb: mov edx, dword ptr [0xae2a5c]
        R.push((R.esi >>> 0)); // 5af0f1: push esi
        R.push((R.ecx >>> 0)); // 5af0f2: push ecx
        R.push(0x2); // 5af0f3: push 2
        R.push((R.edx >>> 0)); // 5af0f5: push edx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5af0f6: call 0x945ce6
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5af0fb: mov ecx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5af101: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5af104: cmp eax, ecx
        if (R.zf) { pc = 0x5af16b; continue; } // 5af106: je 0x5af16b
        pc = 0x5af108; continue;
      case 0x5af108:
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5af108: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5af10f: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 5af113: push eax
        R.push((R.ecx >>> 0)); // 5af114: push ecx
        R.push(0x0); // 5af115: push 0
        R.push(0x0); // 5af117: push 0
        R.push(0x9cc208); // 5af119: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5af11e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5af123: add esp, 0x14
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5af126: lea edx, [esp + 0x104]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5af12d: lea eax, [esp + 4]
        R.push(0x101b); // 5af131: push 0x101b
        R.push((R.edx >>> 0)); // 5af136: push edx
        R.push((R.eax >>> 0)); // 5af137: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5af138: call 0x90d130
        R.push((R.eax >>> 0)); // 5af13d: push eax
        R.push(0x9870e8); // 5af13e: push 0x9870e8
        R.push(0xae24d0); // 5af143: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5af148: call 0x944c9f
        R.push(0x0); // 5af14d: push 0
        R.push(0xae24d0); // 5af14f: push 0xae24d0
        R.push(0x9870e0); // 5af154: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5af159: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5af15e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5af161: mov dword ptr [0xb67a34], 0
        pc = 0x5af16b; continue;
      case 0x5af16b:
        R.push((R.esi >>> 0)); // 5af16b: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5af16c: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af171: add esp, 4
        pc = 0x5af174; continue;
      case 0x5af174:
        R.esi = (R.pop()) | 0; // 5af174: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af175: add esp, 0x200
        return R.ret(0); // 5af17b: ret 
      default: throw new Error(`f_5af040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
