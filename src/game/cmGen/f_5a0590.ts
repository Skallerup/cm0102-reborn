// 0x5a0590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a0590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a0590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a0590:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5a0590: sub esp, 0x204
        R.push((R.esi >>> 0)); // 5a0596: push esi
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5a0597: mov esi, dword ptr [esp + 0x20c]
        R.push((R.edi >>> 0)); // 5a059e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5a059f: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5a05a1: test esi, esi
        if (!R.zf) { pc = 0x5a060e; continue; } // 5a05a3: jne 0x5a060e
        pc = 0x5a05a5; continue;
      case 0x5a05a5:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5a05a5: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5a05a9: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5a05b0: push eax
        R.push((R.ecx >>> 0)); // 5a05b1: push ecx
        R.push((R.esi >>> 0)); // 5a05b2: push esi
        R.push((R.esi >>> 0)); // 5a05b3: push esi
        R.push(0x9c8784); // 5a05b4: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5a05b9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a05be: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5a05c1: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5a05c5: lea eax, [esp + 0x10c]
        R.push(0x20b5); // 5a05cc: push 0x20b5
        R.push((R.edx >>> 0)); // 5a05d1: push edx
        R.push((R.eax >>> 0)); // 5a05d2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5a05d3: call 0x90d130
        R.push((R.eax >>> 0)); // 5a05d8: push eax
        R.push(0x9870e8); // 5a05d9: push 0x9870e8
        R.push(0xae24d0); // 5a05de: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5a05e3: call 0x944c9f
        R.push((R.esi >>> 0)); // 5a05e8: push esi
        R.push(0xae24d0); // 5a05e9: push 0xae24d0
        R.push(0x9870e0); // 5a05ee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5a05f3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5a05f8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5a05fb: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a0601: xor eax, eax
        R.edi = (R.pop()) | 0; // 5a0603: pop edi
        R.esi = (R.pop()) | 0; // 5a0604: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5a0605: add esp, 0x204
        return R.ret(1); // 5a060b: ret 4
      case 0x5a060e:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5a060e: lea ecx, [esp + 8]
        R.push(0x1); // 5a0612: push 1
        R.push((R.ecx >>> 0)); // 5a0614: push ecx
        R.push((R.esi >>> 0)); // 5a0615: push esi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5a0616: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a061b: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a061e: test eax, eax
        if (R.zf) { pc = 0x5a062c; continue; } // 5a0620: je 0x5a062c
        pc = 0x5a0622; continue;
      case 0x5a0622:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5a0622: mov ecx, dword ptr [esp + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a0626: test ecx, ecx
        if (!R.zf) { pc = 0x5a062c; continue; } // 5a0628: jne 0x5a062c
        pc = 0x5a062a; continue;
      case 0x5a062a:
        R.esi = ((R.eax >>> 0)) | 0; // 5a062a: mov esi, eax
        pc = 0x5a062c; continue;
      case 0x5a062c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a062c: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5a062e: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5a0631: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5a0634: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5a0637: sub eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a0639: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 5a063b: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5a063c: add eax, ecx
        R.esi = (R.pop()) | 0; // 5a063e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5a063f: add esp, 0x204
        return R.ret(1); // 5a0645: ret 4
      default: throw new Error(`f_5a0590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
