// 0x8c8740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a0590=1tc, 5e8290=9, 8e5680=0t, 8e78f0=3tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c8740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c8740;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c8740:
        R.push(0xffffffff); // 8c8740: push -1
        R.push(0x963dce); // 8c8742: push 0x963dce
        R.eax = (0) | 0; // 8c8747: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c874d: push eax
        /* fs */ // 8c874e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 8c8755: sub esp, 0x204
        R.push(0x41); // 8c875b: push 0x41
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8c875d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8762: add esp, 4
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 8c8765: mov dword ptr [esp], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8769: test eax, eax
        R.m.w32(((R.esp + 0x20c) | 0) >>> 0, 0x0); // 8c876b: mov dword ptr [esp + 0x20c], 0
        if (R.zf) { pc = 0x8c8781; continue; } // 8c8776: je 0x8c8781
        pc = 0x8c8778; continue;
      case 0x8c8778:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c8778: mov ecx, eax
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c877a: call 0x8e5680
        pc = 0x8c8783; continue; // 8c877f: jmp 0x8c8783
      case 0x8c8781:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8781: xor eax, eax
        pc = 0x8c8783; continue;
      case 0x8c8783:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8c8783: mov ecx, dword ptr [esp + 0x21c]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8c878a: mov edx, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 8c8791: push esi
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8c8792: mov esi, dword ptr [esp + 0x218]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8c8799: mov dword ptr [ecx], eax
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8c879b: mov ecx, dword ptr [esp + 0x21c]
        R.push((R.edx >>> 0)); // 8c87a2: push edx
        R.push((R.esi >>> 0)); // 8c87a3: push esi
        R.push((R.ecx >>> 0)); // 8c87a4: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 8c87a5: mov ecx, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xffffffff); // 8c87a7: mov dword ptr [esp + 0x21c], 0xffffffff
        R.call(0x8e78f0, { n: 3, thisEcx: true, calleeClean: true }); // 8c87b2: call 0x8e78f0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c87b7: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 8c87bd: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c87be: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c87c3: test eax, eax
        R.esi = (R.pop()) | 0; // 8c87c5: pop esi
        if (!R.zf) { pc = 0x8c8837; continue; } // 8c87c6: jne 0x8c8837
        pc = 0x8c87c8; continue;
      case 0x8c87c8:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8c87c8: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 8c87cc: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 8c87d3: push edx
        R.push((R.eax >>> 0)); // 8c87d4: push eax
        R.push(0x0); // 8c87d5: push 0
        R.push(0x0); // 8c87d7: push 0
        R.push(0xa8d514); // 8c87d9: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c87de: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c87e3: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8c87e6: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8c87ea: lea edx, [esp + 0x104]
        R.push(0x1f34); // 8c87f1: push 0x1f34
        R.push((R.ecx >>> 0)); // 8c87f6: push ecx
        R.push((R.edx >>> 0)); // 8c87f7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c87f8: call 0x90d130
        R.push((R.eax >>> 0)); // 8c87fd: push eax
        R.push(0x9870e8); // 8c87fe: push 0x9870e8
        R.push(0xae24d0); // 8c8803: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c8808: call 0x944c9f
        R.push(0x0); // 8c880d: push 0
        R.push(0xae24d0); // 8c880f: push 0xae24d0
        R.push(0x9870e0); // 8c8814: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c8819: call 0x5e8290
        R.eax = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 8c881e: mov eax, dword ptr [esp + 0x244]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8c8825: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c882f: add esp, 0x24
        R.m.w8(((R.eax) | 0) >>> 0, 0x32); // 8c8832: mov byte ptr [eax], 0x32
        pc = 0x8c8841; continue; // 8c8835: jmp 0x8c8841
      case 0x8c8837:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8c8837: mov ecx, dword ptr [esp + 0x220]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x32); // 8c883e: mov byte ptr [ecx], 0x32
        pc = 0x8c8841; continue;
      case 0x8c8841:
        R.ecx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 8c8841: mov ecx, dword ptr [esp + 0x204]
        R.eax = (0x1) | 0; // 8c8848: mov eax, 1
        /* fs */ // 8c884d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8c8854: add esp, 0x210
        return R.ret(5); // 8c885a: ret 0x14
      default: throw new Error(`f_8c8740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
