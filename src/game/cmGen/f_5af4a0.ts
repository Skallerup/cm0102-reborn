// 0x5af4a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d1b0=0t, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945ce6=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af4a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af4a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af4a0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5af4a0: sub esp, 0x204
        R.eax = (R.m.u32(((0xae2a48) | 0) >>> 0)) | 0; // 5af4a6: mov eax, dword ptr [0xae2a48]
        R.push((R.esi >>> 0)); // 5af4ab: push esi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5af4ac: test ax, ax
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5af4af: mov dword ptr [esp + 4], eax
        if (R.zf) { pc = 0x5af5a4; continue; } // 5af4b3: je 0x5af5a4
        pc = 0x5af4b9; continue;
      case 0x5af4b9:
        R.push(0x9a7f28); // 5af4b9: push 0x9a7f28
        R.push(0x9cc258); // 5af4be: push 0x9cc258
        R.push(0x987da0); // 5af4c3: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5af4c8: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af4cd: add esp, 8
        R.push((R.eax >>> 0)); // 5af4d0: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5af4d1: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5af4d6: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af4d8: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5af4db: test esi, esi
        if (R.zf) { pc = 0x5af5a4; continue; } // 5af4dd: je 0x5af5a4
        pc = 0x5af4e3; continue;
      case 0x5af4e3:
        R.push((R.esi >>> 0)); // 5af4e3: push esi
        R.push(0x1); // 5af4e4: push 1
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5af4e6: lea eax, [esp + 0xc]
        R.push(0x2); // 5af4ea: push 2
        R.push((R.eax >>> 0)); // 5af4ec: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5af4ed: call 0x945ce6
        R.ecx = (R.m.u32(((0xae2a4a) | 0) >>> 0)) | 0; // 5af4f2: mov ecx, dword ptr [0xae2a4a]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5af4f8: add esp, 0x10
        R.m.w32(((0xae2a52) | 0) >>> 0, (R.ecx >>> 0)); // 5af4fb: mov dword ptr [0xae2a52], ecx
        R.ecx = (0xae2a48) | 0; // 5af501: mov ecx, 0xae2a48
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5af506: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af50b: test eax, eax
        if (R.zf) { pc = 0x5af59b; continue; } // 5af50d: je 0x5af59b
        pc = 0x5af513; continue;
      case 0x5af513:
        R.push((R.esi >>> 0)); // 5af513: push esi
        R.push(0x1); // 5af514: push 1
        R.push(0xf); // 5af516: push 0xf
        R.push((R.eax >>> 0)); // 5af518: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 5af519: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5af51e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5af521: cmp eax, 1
        if (R.zf) { pc = 0x5af589; continue; } // 5af524: je 0x5af589
        pc = 0x5af526; continue;
      case 0x5af526:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5af526: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5af52a: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 5af531: push edx
        R.push((R.eax >>> 0)); // 5af532: push eax
        R.push(0x0); // 5af533: push 0
        R.push(0x0); // 5af535: push 0
        R.push(0x9cc208); // 5af537: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5af53c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5af541: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5af544: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5af548: lea edx, [esp + 0x108]
        R.push(0x10e0); // 5af54f: push 0x10e0
        R.push((R.ecx >>> 0)); // 5af554: push ecx
        R.push((R.edx >>> 0)); // 5af555: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5af556: call 0x90d130
        R.push((R.eax >>> 0)); // 5af55b: push eax
        R.push(0x9870e8); // 5af55c: push 0x9870e8
        R.push(0xae24d0); // 5af561: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5af566: call 0x944c9f
        R.push(0x0); // 5af56b: push 0
        R.push(0xae24d0); // 5af56d: push 0xae24d0
        R.push(0x9870e0); // 5af572: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5af577: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5af57c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5af57f: mov dword ptr [0xb67a34], 0
        pc = 0x5af589; continue;
      case 0x5af589:
        R.ecx = (0xae2a48) | 0; // 5af589: mov ecx, 0xae2a48
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5af58e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af593: test eax, eax
        if (!R.zf) { pc = 0x5af513; continue; } // 5af595: jne 0x5af513
        pc = 0x5af59b; continue;
      case 0x5af59b:
        R.push((R.esi >>> 0)); // 5af59b: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5af59c: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af5a1: add esp, 4
        pc = 0x5af5a4; continue;
      case 0x5af5a4:
        R.esi = (R.pop()) | 0; // 5af5a4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5af5a5: add esp, 0x204
        return R.ret(0); // 5af5ab: ret 
      default: throw new Error(`f_5af4a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
