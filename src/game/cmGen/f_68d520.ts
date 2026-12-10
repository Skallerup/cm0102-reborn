// 0x68d520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 947299=135t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68d520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68d520;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68d520:
        R.eax = (R.m.u32(((0xb67a3c) | 0) >>> 0)) | 0; // 68d520: mov eax, dword ptr [0xb67a3c]
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 68d525: sub esp, 0x21c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d52b: test eax, eax
        if (R.zf) { pc = 0x68d541; continue; } // 68d52d: je 0x68d541
        pc = 0x68d52f; continue;
      case 0x68d52f:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68d52f: dec eax
        R.m.w32(((0xb67a3c) | 0) >>> 0, (R.eax >>> 0)); // 68d530: mov dword ptr [0xb67a3c], eax
        if (!R.zf) { pc = 0x68d541; continue; } // 68d535: jne 0x68d541
        pc = 0x68d537; continue;
      case 0x68d537:
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 68d537: mov dword ptr [0xb67a34], 0
        pc = 0x68d541; continue;
      case 0x68d541:
        R.push((R.ebx >>> 0)); // 68d541: push ebx
        R.push((R.ebp >>> 0)); // 68d542: push ebp
        R.push((R.esi >>> 0)); // 68d543: push esi
        R.esi = (0x585b52) | 0; // 68d544: mov esi, dword ptr [0x9671f0]
        R.push((R.edi >>> 0)); // 68d54a: push edi
        R.push(0x0); // 68d54b: push 0
        R.push(0x0); // 68d54d: push 0
        R.push(0x0); // 68d54f: push 0
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 68d551: lea eax, [esp + 0x1c]
        R.push(0x0); // 68d555: push 0
        R.push((R.eax >>> 0)); // 68d557: push eax
        R.callInd((R.esi >>> 0)); // 68d558: call esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d55a: test eax, eax
        if (R.zf) { pc = 0x68d5a2; continue; } // 68d55c: je 0x68d5a2
        pc = 0x68d55e; continue;
      case 0x68d55e:
        R.ebp = (0x585b44) | 0; // 68d55e: mov ebp, dword ptr [0x9671e4]
        R.edi = (0x585b30) | 0; // 68d564: mov edi, dword ptr [0x9671e0]
        R.ebx = (0x585b1c) | 0; // 68d56a: mov ebx, dword ptr [0x9671dc]
        pc = 0x68d570; continue;
      case 0x68d570:
        R.push(0x0); // 68d570: push 0
        R.push(0x0); // 68d572: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68d574: lea ecx, [esp + 0x18]
        R.push(0x0); // 68d578: push 0
        R.push((R.ecx >>> 0)); // 68d57a: push ecx
        R.callInd((R.ebp >>> 0)); // 68d57b: call ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d57d: test eax, eax
        if (R.zf) { pc = 0x68d5b7; continue; } // 68d57f: je 0x68d5b7
        pc = 0x68d581; continue;
      case 0x68d581:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 68d581: lea edx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 68d585: push edx
        R.callInd((R.edi >>> 0)); // 68d586: call edi
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 68d588: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 68d58c: push eax
        R.callInd((R.ebx >>> 0)); // 68d58d: call ebx
        R.push(0x0); // 68d58f: push 0
        R.push(0x0); // 68d591: push 0
        R.push(0x0); // 68d593: push 0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 68d595: lea ecx, [esp + 0x1c]
        R.push(0x0); // 68d599: push 0
        R.push((R.ecx >>> 0)); // 68d59b: push ecx
        R.callInd((R.esi >>> 0)); // 68d59c: call esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d59e: test eax, eax
        if (!R.zf) { pc = 0x68d570; continue; } // 68d5a0: jne 0x68d570
        pc = 0x68d5a2; continue;
      case 0x68d5a2:
        R.call(0x947299, { n: 135, thisEcx: true, calleeClean: false }); // 68d5a2: call 0x947299
        R.edi = (R.pop()) | 0; // 68d5a7: pop edi
        R.esi = (R.pop()) | 0; // 68d5a8: pop esi
        R.ebp = (R.pop()) | 0; // 68d5a9: pop ebp
        R.m.w32(((0xb67a08) | 0) >>> 0, (R.eax >>> 0)); // 68d5aa: mov dword ptr [0xb67a08], eax
        R.ebx = (R.pop()) | 0; // 68d5af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 68d5b0: add esp, 0x21c
        return R.ret(0); // 68d5b6: ret 
      case 0x68d5b7:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 68d5b7: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 68d5bb: lea eax, [esp + 0x12c]
        R.push((R.edx >>> 0)); // 68d5c2: push edx
        R.push((R.eax >>> 0)); // 68d5c3: push eax
        R.push(0x0); // 68d5c4: push 0
        R.push(0x0); // 68d5c6: push 0
        R.push(0x9f1734); // 68d5c8: push 0x9f1734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68d5cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68d5d2: add esp, 0x14
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 68d5d5: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 68d5d9: lea edx, [esp + 0x12c]
        R.push(0x114); // 68d5e0: push 0x114
        R.push((R.ecx >>> 0)); // 68d5e5: push ecx
        R.push((R.edx >>> 0)); // 68d5e6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68d5e7: call 0x90d130
        R.push((R.eax >>> 0)); // 68d5ec: push eax
        R.push(0x9870e8); // 68d5ed: push 0x9870e8
        R.push(0xae24d0); // 68d5f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68d5f7: call 0x944c9f
        R.push(0x0); // 68d5fc: push 0
        R.push(0xae24d0); // 68d5fe: push 0xae24d0
        R.push(0x9870e0); // 68d603: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68d608: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68d60d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 68d610: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 68d61a: call 0x5cc7d0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68d61f: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 68d623: push eax
        throw new Error('C++-undtagelse (0x945934)'); // 68d624: call 0x945934
      default: throw new Error(`f_68d520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
