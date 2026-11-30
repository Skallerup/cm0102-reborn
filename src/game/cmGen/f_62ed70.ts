// 0x62ed70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 62c680=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62ed70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62ed70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62ed70:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 62ed70: sub esp, 0x200
        R.push((R.esi >>> 0)); // 62ed76: push esi
        R.push((R.edi >>> 0)); // 62ed77: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 62ed78: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 62ed7f: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62ed81: test edi, edi
        if (!R.zf) { pc = 0x62edee; continue; } // 62ed83: jne 0x62edee
        pc = 0x62ed85; continue;
      case 0x62ed85:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 62ed85: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 62ed89: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 62ed90: push eax
        R.push((R.ecx >>> 0)); // 62ed91: push ecx
        R.push((R.edi >>> 0)); // 62ed92: push edi
        R.push((R.edi >>> 0)); // 62ed93: push edi
        R.push(0x9e7f28); // 62ed94: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62ed99: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62ed9e: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 62eda1: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 62eda5: lea eax, [esp + 0x108]
        R.push(0xe3a); // 62edac: push 0xe3a
        R.push((R.edx >>> 0)); // 62edb1: push edx
        R.push((R.eax >>> 0)); // 62edb2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62edb3: call 0x90d130
        R.push((R.eax >>> 0)); // 62edb8: push eax
        R.push(0x9870e8); // 62edb9: push 0x9870e8
        R.push(0xae24d0); // 62edbe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62edc3: call 0x944c9f
        R.push((R.edi >>> 0)); // 62edc8: push edi
        R.push(0xae24d0); // 62edc9: push 0xae24d0
        R.push(0x9870e0); // 62edce: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62edd3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62edd8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 62eddb: mov dword ptr [0xb67a34], edi
        pc = 0x62ede1; continue;
      case 0x62ede1:
        R.edi = (R.pop()) | 0; // 62ede1: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62ede2: xor eax, eax
        R.esi = (R.pop()) | 0; // 62ede4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 62ede5: add esp, 0x200
        return R.ret(1); // 62edeb: ret 4
      case 0x62edee:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62edee: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62edf0: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62edf5: cmp ecx, eax
        if (!R.cL) { pc = 0x62ede1; continue; } // 62edf7: jge 0x62ede1
        pc = 0x62edf9; continue;
      case 0x62edf9:
        R.push((R.edi >>> 0)); // 62edf9: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 62edfa: mov ecx, esi
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62edfc: call 0x62c680
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62ee01: mov eax, dword ptr [edi]
        R.edx = ((R.eax >>> 0)) | 0; // 62ee03: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62ee05: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ee08: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62ee0a: mov eax, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx + R.eax + 0xe) | 0) >>> 0)) | 0; // 62ee0c: mov eax, dword ptr [edx + eax + 0xe]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62ee10: cmp eax, -1
        if (R.zf) { pc = 0x62ede1; continue; } // 62ee13: je 0x62ede1
        pc = 0x62ee15; continue;
      case 0x62ee15:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62ee15: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 62ee18: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 62ee1b: shl eax, 4
        R.edi = (R.pop()) | 0; // 62ee1e: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62ee1f: add eax, ecx
        R.esi = (R.pop()) | 0; // 62ee21: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 62ee22: add esp, 0x200
        return R.ret(1); // 62ee28: ret 4
      default: throw new Error(`f_62ed70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
