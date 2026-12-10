// 0x7c0d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c0d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c0d00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c0d00:
        R.push((R.ebx >>> 0)); // 7c0d00: push ebx
        R.push((R.esi >>> 0)); // 7c0d01: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7c0d02: mov esi, ecx
        R.push((R.edi >>> 0)); // 7c0d04: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c0d05: xor ebx, ebx
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c0d07: mov edi, dword ptr [esi]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7c0d09: cmp edi, ebx
        if (R.zf) { pc = 0x7c0d1f; continue; } // 7c0d0b: je 0x7c0d1f
        pc = 0x7c0d0d; continue;
      case 0x7c0d0d:
        R.ecx = ((R.edi >>> 0)) | 0; // 7c0d0d: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 7c0d0f: call 0x58e330
        R.push((R.edi >>> 0)); // 7c0d14: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c0d15: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0d1a: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d1d: mov dword ptr [esi], ebx
        pc = 0x7c0d1f; continue;
      case 0x7c0d1f:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c0d1f: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c0d22: cmp eax, ebx
        if (R.zf) { pc = 0x7c0d38; continue; } // 7c0d24: je 0x7c0d38
        pc = 0x7c0d26; continue;
      case 0x7c0d26:
        R.push((R.eax >>> 0)); // 7c0d26: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c0d27: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0d2c: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d2f: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d32: mov dword ptr [esi + 8], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d35: mov dword ptr [esi + 0xc], ebx
        pc = 0x7c0d38; continue;
      case 0x7c0d38:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 7c0d38: mov eax, dword ptr [esi + 0x30]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c0d3b: cmp eax, ebx
        if (R.zf) { pc = 0x7c0d4e; continue; } // 7c0d3d: je 0x7c0d4e
        pc = 0x7c0d3f; continue;
      case 0x7c0d3f:
        R.push((R.eax >>> 0)); // 7c0d3f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c0d40: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0d45: add esp, 4
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d48: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d4b: mov dword ptr [esi + 0x34], ebx
        pc = 0x7c0d4e; continue;
      case 0x7c0d4e:
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c0d4e: mov eax, dword ptr [esi + 0x3c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c0d51: cmp eax, ebx
        if (R.zf) { pc = 0x7c0d64; continue; } // 7c0d53: je 0x7c0d64
        pc = 0x7c0d55; continue;
      case 0x7c0d55:
        R.push((R.eax >>> 0)); // 7c0d55: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c0d56: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0d5b: add esp, 4
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d5e: mov dword ptr [esi + 0x3c], ebx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 7c0d61: mov dword ptr [esi + 0x40], ebx
        pc = 0x7c0d64; continue;
      case 0x7c0d64:
        R.edi = (R.pop()) | 0; // 7c0d64: pop edi
        R.esi = (R.pop()) | 0; // 7c0d65: pop esi
        R.ebx = (R.pop()) | 0; // 7c0d66: pop ebx
        return R.ret(0); // 7c0d67: ret 
      default: throw new Error(`f_7c0d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
