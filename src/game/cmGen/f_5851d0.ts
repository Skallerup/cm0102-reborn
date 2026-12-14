// 0x5851d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 585290=128t, 585ab0=1tc, 586330=128t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5851d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5851d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5851d0:
        R.edx = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 5851d0: mov edx, dword ptr [ecx + 0x2c]
        R.eax = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 5851d3: mov eax, dword ptr [ecx + 0x30]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5851d6: sub esp, 0x200
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5851dc: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5851dd: cmp eax, edx
        if (R.cL) { pc = 0x58524b; continue; } // 5851df: jl 0x58524b
        pc = 0x5851e1; continue;
      case 0x5851e1:
        R.eax = (((R.esp) | 0)) | 0; // 5851e1: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5851e5: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5851ec: push eax
        R.push((R.ecx >>> 0)); // 5851ed: push ecx
        R.push(0x0); // 5851ee: push 0
        R.push(0x0); // 5851f0: push 0
        R.push(0x9c4900); // 5851f2: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5851f7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5851fc: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 5851ff: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 585203: lea eax, [esp + 0x100]
        R.push(0x495); // 58520a: push 0x495
        R.push((R.edx >>> 0)); // 58520f: push edx
        R.push((R.eax >>> 0)); // 585210: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 585211: call 0x90d130
        R.push((R.eax >>> 0)); // 585216: push eax
        R.push(0x9870e8); // 585217: push 0x9870e8
        R.push(0xae24d0); // 58521c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 585221: call 0x944c9f
        R.push(0x0); // 585226: push 0
        R.push(0xae24d0); // 585228: push 0xae24d0
        R.push(0x9870e0); // 58522d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 585232: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 585237: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 58523a: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 585244: add esp, 0x200
        return R.ret(0); // 58524a: ret 
      case 0x58524b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58524b: inc eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58524c: test eax, eax
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 58524e: mov dword ptr [ecx + 0x30], eax
        if (R.zf) { pc = 0x585277; continue; } // 585251: je 0x585277
        pc = 0x585253; continue;
      case 0x585253:
        R.sub((R.eax >>> 0), 0x8, 32); // 585253: cmp eax, 8
        if (R.zf) { pc = 0x585269; continue; } // 585256: je 0x585269
        pc = 0x585258; continue;
      case 0x585258:
        R.sub((R.eax >>> 0), 0xc, 32); // 585258: cmp eax, 0xc
        if (!R.zf) { pc = 0x58527c; continue; } // 58525b: jne 0x58527c
        pc = 0x58525d; continue;
      case 0x58525d:
        R.call(0x586330, { n: 128, thisEcx: true, calleeClean: false }); // 58525d: call 0x586330
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 585262: add esp, 0x200
        return R.ret(0); // 585268: ret 
      case 0x585269:
        R.push(0x0); // 585269: push 0
        R.call(0x585ab0, { n: 1, thisEcx: true, calleeClean: true }); // 58526b: call 0x585ab0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 585270: add esp, 0x200
        return R.ret(0); // 585276: ret 
      case 0x585277:
        R.call(0x585290, { n: 128, thisEcx: true, calleeClean: false }); // 585277: call 0x585290
        pc = 0x58527c; continue;
      case 0x58527c:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58527c: add esp, 0x200
        return R.ret(0); // 585282: ret 
      default: throw new Error(`f_5851d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
