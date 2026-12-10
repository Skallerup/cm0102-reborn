// 0x9452ca – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 948b90=0, 948bbb=0, 9498eb=3, 949942=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9452ca(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9452ca;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9452ca:
        R.push((R.ebp >>> 0)); // 9452ca: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9452cb: mov ebp, esp
        R.push((R.ecx >>> 0)); // 9452cd: push ecx
        R.push((R.esi >>> 0)); // 9452ce: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9452cf: mov esi, dword ptr [ebp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9452d2: test esi, esi
        if (R.zf) { pc = 0x945330; continue; } // 9452d4: je 0x945330
        pc = 0x9452d6; continue;
      case 0x9452d6:
        R.eax = (R.m.u32(((0xde4404) | 0) >>> 0)) | 0; // 9452d6: mov eax, dword ptr [0xde4404]
        R.sub((R.eax >>> 0), 0x3, 32); // 9452db: cmp eax, 3
        if (!R.zf) { pc = 0x9452f6; continue; } // 9452de: jne 0x9452f6
        pc = 0x9452e0; continue;
      case 0x9452e0:
        R.push((R.esi >>> 0)); // 9452e0: push esi
        R.call(0x948b90, { n: 0, thisEcx: false, calleeClean: false }); // 9452e1: call 0x948b90
        R.ecx = (R.pop()) | 0; // 9452e6: pop ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9452e7: test eax, eax
        R.push((R.esi >>> 0)); // 9452e9: push esi
        if (R.zf) { pc = 0x945322; continue; } // 9452ea: je 0x945322
        pc = 0x9452ec; continue;
      case 0x9452ec:
        R.push((R.eax >>> 0)); // 9452ec: push eax
        R.call(0x948bbb, { n: 0, thisEcx: false, calleeClean: false }); // 9452ed: call 0x948bbb
        R.ecx = (R.pop()) | 0; // 9452f2: pop ecx
        R.ecx = (R.pop()) | 0; // 9452f3: pop ecx
        pc = 0x945330; continue; // 9452f4: jmp 0x945330
      case 0x9452f6:
        R.sub((R.eax >>> 0), 0x2, 32); // 9452f6: cmp eax, 2
        if (!R.zf) { pc = 0x945321; continue; } // 9452f9: jne 0x945321
        pc = 0x9452fb; continue;
      case 0x9452fb:
        R.eax = (((R.ebp + 0x8) | 0)) | 0; // 9452fb: lea eax, [ebp + 8]
        R.push((R.eax >>> 0)); // 9452fe: push eax
        R.eax = (((R.ebp + -0x4) | 0)) | 0; // 9452ff: lea eax, [ebp - 4]
        R.push((R.eax >>> 0)); // 945302: push eax
        R.push((R.esi >>> 0)); // 945303: push esi
        R.call(0x9498eb, { n: 3, thisEcx: false, calleeClean: false }); // 945304: call 0x9498eb
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945309: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94530c: test eax, eax
        if (R.zf) { pc = 0x945321; continue; } // 94530e: je 0x945321
        pc = 0x945310; continue;
      case 0x945310:
        R.push((R.eax >>> 0)); // 945310: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945311: push dword ptr [ebp + 8]
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 945314: push dword ptr [ebp - 4]
        R.call(0x949942, { n: 3, thisEcx: false, calleeClean: false }); // 945317: call 0x949942
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94531c: add esp, 0xc
        pc = 0x945330; continue; // 94531f: jmp 0x945330
      case 0x945321:
        R.push((R.esi >>> 0)); // 945321: push esi
        pc = 0x945322; continue;
      case 0x945322:
        R.push(0x0); // 945322: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 945324: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapFree'); // 94532a: call dword ptr [0x96715c]
        pc = 0x945330; continue;
      case 0x945330:
        R.esi = (R.pop()) | 0; // 945330: pop esi
        R.esp = R.ebp; R.ebp = R.pop(); // 945331: leave 
        return R.ret(0); // 945332: ret 
      default: throw new Error(`f_9452ca: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
