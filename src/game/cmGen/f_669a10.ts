// 0x669a10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669a10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669a10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669a10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 669a10: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 669a14: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 669a1a: test eax, eax
        if (!R.zf) { pc = 0x669a8a; continue; } // 669a1c: jne 0x669a8a
        pc = 0x669a1e; continue;
      case 0x669a1e:
        R.eax = (((R.esp) | 0)) | 0; // 669a1e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 669a22: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 669a29: push eax
        R.push((R.ecx >>> 0)); // 669a2a: push ecx
        R.push(0x0); // 669a2b: push 0
        R.push(0x0); // 669a2d: push 0
        R.push(0x9eaff4); // 669a2f: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 669a34: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 669a39: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 669a3c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 669a40: lea eax, [esp + 0x100]
        R.push(0x3d7); // 669a47: push 0x3d7
        R.push((R.edx >>> 0)); // 669a4c: push edx
        R.push((R.eax >>> 0)); // 669a4d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 669a4e: call 0x90d130
        R.push((R.eax >>> 0)); // 669a53: push eax
        R.push(0x9870e8); // 669a54: push 0x9870e8
        R.push(0xae24d0); // 669a59: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 669a5e: call 0x944c9f
        R.push(0x0); // 669a63: push 0
        R.push(0xae24d0); // 669a65: push 0xae24d0
        R.push(0x9870e0); // 669a6a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 669a6f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 669a74: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 669a77: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 669a81: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669a83: add esp, 0x200
        return R.ret(0); // 669a89: ret 
      case 0x669a8a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 669a8a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 669a8c: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 669a92: cmp eax, ecx
        if (R.zf) { pc = 0x669acf; continue; } // 669a94: je 0x669acf
        pc = 0x669a96; continue;
      case 0x669a96:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf77c) | 0) >>> 0), 32); // 669a96: cmp eax, dword ptr [0x9cf77c]
        if (R.zf) { pc = 0x669acf; continue; } // 669a9c: je 0x669acf
        pc = 0x669a9e; continue;
      case 0x669a9e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf774) | 0) >>> 0), 32); // 669a9e: cmp eax, dword ptr [0x9cf774]
        if (R.zf) { pc = 0x669acf; continue; } // 669aa4: je 0x669acf
        pc = 0x669aa6; continue;
      case 0x669aa6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf770) | 0) >>> 0), 32); // 669aa6: cmp eax, dword ptr [0x9cf770]
        if (R.zf) { pc = 0x669acf; continue; } // 669aac: je 0x669acf
        pc = 0x669aae; continue;
      case 0x669aae:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf780) | 0) >>> 0), 32); // 669aae: cmp eax, dword ptr [0x9cf780]
        if (R.zf) { pc = 0x669acf; continue; } // 669ab4: je 0x669acf
        pc = 0x669ab6; continue;
      case 0x669ab6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf76c) | 0) >>> 0), 32); // 669ab6: cmp eax, dword ptr [0x9cf76c]
        if (R.zf) { pc = 0x669acf; continue; } // 669abc: je 0x669acf
        pc = 0x669abe; continue;
      case 0x669abe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf778) | 0) >>> 0), 32); // 669abe: cmp eax, dword ptr [0x9cf778]
        if (R.zf) { pc = 0x669acf; continue; } // 669ac4: je 0x669acf
        pc = 0x669ac6; continue;
      case 0x669ac6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 669ac6: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669ac8: add esp, 0x200
        return R.ret(0); // 669ace: ret 
      case 0x669acf:
        R.eax = (0x1) | 0; // 669acf: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669ad4: add esp, 0x200
        return R.ret(0); // 669ada: ret 
      default: throw new Error(`f_669a10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
