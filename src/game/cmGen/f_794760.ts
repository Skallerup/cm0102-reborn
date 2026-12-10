// 0x794760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_794760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x794760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x794760:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 794760: sub esp, 0x64
        R.push((R.esi >>> 0)); // 794763: push esi
        R.push(0x0); // 794764: push 0
        R.esi = ((R.ecx >>> 0)) | 0; // 794766: mov esi, ecx
        R.push(0xae2c90); // 794768: push 0xae2c90
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 79476d: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 794772: test eax, eax
        if (!R.zf) { pc = 0x7947c2; continue; } // 794774: jne 0x7947c2
        pc = 0x794776; continue;
      case 0x794776:
        R.push((R.edi >>> 0)); // 794776: push edi
        R.edi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 794777: mov edi, dword ptr [esp + 0x78]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 79477b: test edi, edi
        if (R.zf) { pc = 0x7947ab; continue; } // 79477d: je 0x7947ab
        pc = 0x79477f; continue;
      case 0x79477f:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 79477f: mov ecx, dword ptr [esi + 0xa]
        R.push(0x2); // 794782: push 2
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 794784: lea eax, [esp + 0xc]
        R.push(0x64); // 794788: push 0x64
        R.push((R.eax >>> 0)); // 79478a: push eax
        R.push((R.ecx >>> 0)); // 79478b: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 79478c: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 794791: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 794794: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 794798: push edx
        R.push(0x64); // 794799: push 0x64
        R.push(0x64); // 79479b: push 0x64
        R.push(0x9cf088); // 79479d: push 0x9cf088
        R.push((R.edi >>> 0)); // 7947a2: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 7947a3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7947a8: add esp, 0x14
        pc = 0x7947ab; continue;
      case 0x7947ab:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 7947ab: mov eax, dword ptr [esp + 0x7c]
        R.edi = (R.pop()) | 0; // 7947af: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7947b0: test eax, eax
        if (R.zf) { pc = 0x7947b9; continue; } // 7947b2: je 0x7947b9
        pc = 0x7947b4; continue;
      case 0x7947b4:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 7947b4: mov word ptr [eax], 9
        pc = 0x7947b9; continue;
      case 0x7947b9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7947b9: xor eax, eax
        R.esi = (R.pop()) | 0; // 7947bb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 7947bc: add esp, 0x64
        return R.ret(4); // 7947bf: ret 0x10
      case 0x7947c2:
        R.eax = (0x1) | 0; // 7947c2: mov eax, 1
        R.esi = (R.pop()) | 0; // 7947c7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 7947c8: add esp, 0x64
        return R.ret(4); // 7947cb: ret 0x10
      default: throw new Error(`f_794760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
