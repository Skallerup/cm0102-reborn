// 0x669ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669ae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669ae0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 669ae0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 669ae4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 669aea: test eax, eax
        if (!R.zf) { pc = 0x669b5a; continue; } // 669aec: jne 0x669b5a
        pc = 0x669aee; continue;
      case 0x669aee:
        R.eax = (((R.esp) | 0)) | 0; // 669aee: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 669af2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 669af9: push eax
        R.push((R.ecx >>> 0)); // 669afa: push ecx
        R.push(0x0); // 669afb: push 0
        R.push(0x0); // 669afd: push 0
        R.push(0x9eaff4); // 669aff: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 669b04: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 669b09: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 669b0c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 669b10: lea eax, [esp + 0x100]
        R.push(0x3ef); // 669b17: push 0x3ef
        R.push((R.edx >>> 0)); // 669b1c: push edx
        R.push((R.eax >>> 0)); // 669b1d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 669b1e: call 0x90d130
        R.push((R.eax >>> 0)); // 669b23: push eax
        R.push(0x9870e8); // 669b24: push 0x9870e8
        R.push(0xae24d0); // 669b29: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 669b2e: call 0x944c9f
        R.push(0x0); // 669b33: push 0
        R.push(0xae24d0); // 669b35: push 0xae24d0
        R.push(0x9870e0); // 669b3a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 669b3f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 669b44: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 669b47: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 669b51: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669b53: add esp, 0x200
        return R.ret(0); // 669b59: ret 
      case 0x669b5a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 669b5a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 669b5c: mov ecx, dword ptr [0x9cf7a0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 669b62: cmp eax, ecx
        if (R.zf) { pc = 0x669bb7; continue; } // 669b64: je 0x669bb7
        pc = 0x669b66; continue;
      case 0x669b66:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 669b66: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b6c: je 0x669bb7
        pc = 0x669b6e; continue;
      case 0x669b6e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf784) | 0) >>> 0), 32); // 669b6e: cmp eax, dword ptr [0x9cf784]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b74: je 0x669bb7
        pc = 0x669b76; continue;
      case 0x669b76:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 669b76: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b7c: je 0x669bb7
        pc = 0x669b7e; continue;
      case 0x669b7e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 669b7e: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b84: je 0x669bb7
        pc = 0x669b86; continue;
      case 0x669b86:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf794) | 0) >>> 0), 32); // 669b86: cmp eax, dword ptr [0x9cf794]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b8c: je 0x669bb7
        pc = 0x669b8e; continue;
      case 0x669b8e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 669b8e: cmp eax, dword ptr [0x9cf798]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b94: je 0x669bb7
        pc = 0x669b96; continue;
      case 0x669b96:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 669b96: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x669bb7; continue; } // 669b9c: je 0x669bb7
        pc = 0x669b9e; continue;
      case 0x669b9e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 669b9e: cmp eax, dword ptr [0x9cf964]
        if (R.zf) { pc = 0x669bb7; continue; } // 669ba4: je 0x669bb7
        pc = 0x669ba6; continue;
      case 0x669ba6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 669ba6: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x669bb7; continue; } // 669bac: je 0x669bb7
        pc = 0x669bae; continue;
      case 0x669bae:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 669bae: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669bb0: add esp, 0x200
        return R.ret(0); // 669bb6: ret 
      case 0x669bb7:
        R.eax = (0x1) | 0; // 669bb7: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669bbc: add esp, 0x200
        return R.ret(0); // 669bc2: ret 
      default: throw new Error(`f_669ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
