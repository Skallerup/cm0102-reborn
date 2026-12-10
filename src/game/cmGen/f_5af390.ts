// 0x5af390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d080=0t, 68d0d0=2tc, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af390;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af390:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 5af390: sub esp, 0x214
        R.ecx = (0xae2a48) | 0; // 5af396: mov ecx, 0xae2a48
        R.push((R.esi >>> 0)); // 5af39b: push esi
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 5af39c: call 0x68d080
        R.push(0x98f928); // 5af3a1: push 0x98f928
        R.push(0x9cc258); // 5af3a6: push 0x9cc258
        R.push(0x987da0); // 5af3ab: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5af3b0: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af3b5: add esp, 8
        R.push((R.eax >>> 0)); // 5af3b8: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5af3b9: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5af3be: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5af3c0: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5af3c3: test esi, esi
        if (R.zf) { pc = 0x5af48c; continue; } // 5af3c5: je 0x5af48c
        pc = 0x5af3cb; continue;
      case 0x5af3cb:
        R.push((R.edi >>> 0)); // 5af3cb: push edi
        R.push((R.esi >>> 0)); // 5af3cc: push esi
        R.push(0x1); // 5af3cd: push 1
        R.eax = (((R.esp + 0x12) | 0)) | 0; // 5af3cf: lea eax, [esp + 0x12]
        R.push(0x2); // 5af3d3: push 2
        R.push((R.eax >>> 0)); // 5af3d5: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5af3d6: call 0x945bfe
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5af3db: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5af3dd: add esp, 0x10
        R.sub(R.m.u16(((R.esp + 0xa) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5af3e0: cmp word ptr [esp + 0xa], di
        if (R.cLE) { pc = 0x5af482; continue; } // 5af3e5: jle 0x5af482
        pc = 0x5af3eb; continue;
      case 0x5af3eb:
        R.push((R.esi >>> 0)); // 5af3eb: push esi
        R.push(0x1); // 5af3ec: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5af3ee: lea ecx, [esp + 0x14]
        R.push(0xf); // 5af3f2: push 0xf
        R.push((R.ecx >>> 0)); // 5af3f4: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5af3f5: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5af3fa: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5af3fd: cmp eax, 1
        if (R.zf) { pc = 0x5af465; continue; } // 5af400: je 0x5af465
        pc = 0x5af402; continue;
      case 0x5af402:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5af402: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5af406: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 5af40d: push edx
        R.push((R.eax >>> 0)); // 5af40e: push eax
        R.push(0x0); // 5af40f: push 0
        R.push(0x0); // 5af411: push 0
        R.push(0x9cc208); // 5af413: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5af418: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5af41d: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5af420: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 5af424: lea edx, [esp + 0x11c]
        R.push(0x10b9); // 5af42b: push 0x10b9
        R.push((R.ecx >>> 0)); // 5af430: push ecx
        R.push((R.edx >>> 0)); // 5af431: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5af432: call 0x90d130
        R.push((R.eax >>> 0)); // 5af437: push eax
        R.push(0x9870e8); // 5af438: push 0x9870e8
        R.push(0xae24d0); // 5af43d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5af442: call 0x944c9f
        R.push(0x0); // 5af447: push 0
        R.push(0xae24d0); // 5af449: push 0xae24d0
        R.push(0x9870e0); // 5af44e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5af453: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5af458: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5af45b: mov dword ptr [0xb67a34], 0
        pc = 0x5af465; continue;
      case 0x5af465:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5af465: lea eax, [esp + 0xc]
        R.push(0xf); // 5af469: push 0xf
        R.push((R.eax >>> 0)); // 5af46b: push eax
        R.ecx = (0xae2a48) | 0; // 5af46c: mov ecx, 0xae2a48
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5af471: call 0x68d0d0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5af476: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0xa) | 0) >>> 0), 16); // 5af477: cmp di, word ptr [esp + 0xa]
        if (R.cL) { pc = 0x5af3eb; continue; } // 5af47c: jl 0x5af3eb
        pc = 0x5af482; continue;
      case 0x5af482:
        R.push((R.esi >>> 0)); // 5af482: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5af483: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5af488: add esp, 4
        R.edi = (R.pop()) | 0; // 5af48b: pop edi
        pc = 0x5af48c; continue;
      case 0x5af48c:
        R.esi = (R.pop()) | 0; // 5af48c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5af48d: add esp, 0x214
        return R.ret(0); // 5af493: ret 
      default: throw new Error(`f_5af390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
