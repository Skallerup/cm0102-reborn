// 0x786860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 786520=2tc, 786640=2tc, 786780=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786860;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786860:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 786860: sub esp, 0x200
        R.push((R.esi >>> 0)); // 786866: push esi
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 786867: mov esi, dword ptr [esp + 0x208]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 78686e: test esi, esi
        if (!R.zf) { pc = 0x7868df; continue; } // 786870: jne 0x7868df
        pc = 0x786872; continue;
      case 0x786872:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 786872: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 786876: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 78687d: push eax
        R.push((R.ecx >>> 0)); // 78687e: push ecx
        R.push((R.esi >>> 0)); // 78687f: push esi
        R.push((R.esi >>> 0)); // 786880: push esi
        R.push(0xa693ec); // 786881: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786886: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78688b: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 78688e: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 786892: lea eax, [esp + 0x104]
        R.push(0x21c5); // 786899: push 0x21c5
        R.push((R.edx >>> 0)); // 78689e: push edx
        R.push((R.eax >>> 0)); // 78689f: push eax
        pc = 0x7868a0; continue;
      case 0x7868a0:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7868a0: call 0x90d130
        R.push((R.eax >>> 0)); // 7868a5: push eax
        R.push(0x9870e8); // 7868a6: push 0x9870e8
        R.push(0xae24d0); // 7868ab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7868b0: call 0x944c9f
        R.push(0x0); // 7868b5: push 0
        R.push(0xae24d0); // 7868b7: push 0xae24d0
        R.push(0x9870e0); // 7868bc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7868c1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7868c6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7868c9: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7868d3: xor eax, eax
        R.esi = (R.pop()) | 0; // 7868d5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7868d6: add esp, 0x200
        return R.ret(2); // 7868dc: ret 8
      case 0x7868df:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7868df: mov edx, dword ptr [esp + 0x20c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7868e6: test edx, edx
        if (!R.zf) { pc = 0x78691c; continue; } // 7868e8: jne 0x78691c
        pc = 0x7868ea; continue;
      case 0x7868ea:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7868ea: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7868f1: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 7868f5: push ecx
        R.push((R.edx >>> 0)); // 7868f6: push edx
        R.push(0x0); // 7868f7: push 0
        R.push(0x0); // 7868f9: push 0
        R.push(0xa693ec); // 7868fb: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786900: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786905: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 786908: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 78690f: lea ecx, [esp + 4]
        R.push(0x21cd); // 786913: push 0x21cd
        R.push((R.eax >>> 0)); // 786918: push eax
        R.push((R.ecx >>> 0)); // 786919: push ecx
        pc = 0x7868a0; continue; // 78691a: jmp 0x7868a0
      case 0x78691c:
        R.eax = (R.m.u32(((R.edx + 0x5d) | 0) >>> 0)) | 0; // 78691c: mov eax, dword ptr [edx + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78691f: test eax, eax
        if (R.zf) { pc = 0x786934; continue; } // 786921: je 0x786934
        pc = 0x786923; continue;
      case 0x786923:
        R.push((R.eax >>> 0)); // 786923: push eax
        R.push((R.esi >>> 0)); // 786924: push esi
        R.call(0x786520, { n: 2, thisEcx: true, calleeClean: true }); // 786925: call 0x786520
        R.esi = (R.pop()) | 0; // 78692a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78692b: add esp, 0x200
        return R.ret(2); // 786931: ret 8
      case 0x786934:
        R.eax = (R.m.u32(((R.edx + 0x59) | 0) >>> 0)) | 0; // 786934: mov eax, dword ptr [edx + 0x59]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786937: test eax, eax
        if (R.zf) { pc = 0x78694c; continue; } // 786939: je 0x78694c
        pc = 0x78693b; continue;
      case 0x78693b:
        R.push((R.eax >>> 0)); // 78693b: push eax
        R.push((R.esi >>> 0)); // 78693c: push esi
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 78693d: call 0x786640
        R.esi = (R.pop()) | 0; // 786942: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786943: add esp, 0x200
        return R.ret(2); // 786949: ret 8
      case 0x78694c:
        R.push((R.esi >>> 0)); // 78694c: push esi
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 78694d: call 0x786780
        R.esi = (R.pop()) | 0; // 786952: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786953: add esp, 0x200
        return R.ret(2); // 786959: ret 8
      default: throw new Error(`f_786860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
