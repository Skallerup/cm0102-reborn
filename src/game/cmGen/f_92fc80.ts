// 0x92fc80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8af520=10tc, 90d130=0, 92fe80=11tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92fc80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92fc80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92fc80:
        R.eax = (0) | 0; // 92fc80: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 92fc86: push -1
        R.push(0x96605c); // 92fc88: push 0x96605c
        R.push((R.eax >>> 0)); // 92fc8d: push eax
        /* fs */ // 92fc8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 92fc95: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 92fc9b: push ebx
        R.push((R.esi >>> 0)); // 92fc9c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92fc9d: mov esi, ecx
        R.push((R.edi >>> 0)); // 92fc9f: push edi
        R.push(0x8); // 92fca0: push 8
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92fca2: xor edi, edi
        R.ebx = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 92fca4: mov ebx, dword ptr [esi + 0x13]
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x2); // 92fca7: mov word ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92fcad: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92fcb2: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 92fcb5: cmp eax, edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92fcb7: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x92fd1a; continue; } // 92fcba: jne 0x92fd1a
        pc = 0x92fcbc; continue;
      case 0x92fcbc:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 92fcbc: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 92fcc0: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 92fcc7: push eax
        R.push((R.ecx >>> 0)); // 92fcc8: push ecx
        R.push((R.edi >>> 0)); // 92fcc9: push edi
        R.push((R.edi >>> 0)); // 92fcca: push edi
        R.push(0xad58c4); // 92fccb: push 0xad58c4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92fcd0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92fcd5: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 92fcd8: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 92fcdc: lea eax, [esp + 0x110]
        R.push(0x5d); // 92fce3: push 0x5d
        R.push((R.edx >>> 0)); // 92fce5: push edx
        R.push((R.eax >>> 0)); // 92fce6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92fce7: call 0x90d130
        R.push((R.eax >>> 0)); // 92fcec: push eax
        R.push(0x9870e8); // 92fced: push 0x9870e8
        R.push(0xae24d0); // 92fcf2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92fcf7: call 0x944c9f
        R.push((R.edi >>> 0)); // 92fcfc: push edi
        R.push(0xae24d0); // 92fcfd: push 0xae24d0
        R.push(0x9870e0); // 92fd02: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92fd07: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92fd0c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92fd0f: mov dword ptr [0xb67a34], edi
        pc = 0x92fdd0; continue; // 92fd15: jmp 0x92fdd0
      case 0x92fd1a:
        R.push((R.ebp >>> 0)); // 92fd1a: push ebp
        R.push(0x2b); // 92fd1b: push 0x2b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92fd1d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92fd22: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92fd25: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 92fd29: mov ebp, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 92fd30: cmp eax, edi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 92fd32: mov dword ptr [esp + 0x21c], edi
        if (R.zf) { pc = 0x92fd6b; continue; } // 92fd39: je 0x92fd6b
        pc = 0x92fd3b; continue;
      case 0x92fd3b:
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92fd3b: mov ecx, dword ptr [0x9cf79c]
        R.edi = (0x1) | 0; // 92fd41: mov edi, 1
        R.edx = (R.m.u32(((0x9cfc60) | 0) >>> 0)) | 0; // 92fd46: mov edx, dword ptr [0x9cfc60]
        R.push((R.edi >>> 0)); // 92fd4c: push edi
        R.push((R.ebp >>> 0)); // 92fd4d: push ebp
        R.push((R.edi >>> 0)); // 92fd4e: push edi
        R.push(0x0); // 92fd4f: push 0
        R.push(0x0); // 92fd51: push 0
        R.push((R.ecx >>> 0)); // 92fd53: push ecx
        R.push(0x1b58); // 92fd54: push 0x1b58
        R.push(0x2328); // 92fd59: push 0x2328
        R.push((R.edx >>> 0)); // 92fd5e: push edx
        R.push(0x0); // 92fd5f: push 0
        R.push((R.ebx >>> 0)); // 92fd61: push ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 92fd62: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 92fd64: call 0x92fe80
        pc = 0x92fd6d; continue; // 92fd69: jmp 0x92fd6d
      case 0x92fd6b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92fd6b: xor eax, eax
        pc = 0x92fd6d; continue;
      case 0x92fd6d:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 92fd6d: mov ecx, dword ptr [esi + 4]
        R.push(0x25d); // 92fd70: push 0x25d
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xffffffff); // 92fd75: mov dword ptr [esp + 0x220], 0xffffffff
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 92fd80: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92fd82: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92fd87: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92fd8a: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92fd8e: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 92fd90: mov dword ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x92fdc7; continue; } // 92fd9b: je 0x92fdc7
        pc = 0x92fd9d; continue;
      case 0x92fd9d:
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92fd9d: mov edx, dword ptr [0x9cf79c]
        R.ecx = (R.m.u32(((0x9cfc64) | 0) >>> 0)) | 0; // 92fda3: mov ecx, dword ptr [0x9cfc64]
        R.push(0x1); // 92fda9: push 1
        R.push((R.ebp >>> 0)); // 92fdab: push ebp
        R.push(0x0); // 92fdac: push 0
        R.push(0x0); // 92fdae: push 0
        R.push((R.edx >>> 0)); // 92fdb0: push edx
        R.push(0x1a5e); // 92fdb1: push 0x1a5e
        R.push(0x2134); // 92fdb6: push 0x2134
        R.push((R.ecx >>> 0)); // 92fdbb: push ecx
        R.push((R.edi >>> 0)); // 92fdbc: push edi
        R.push((R.ebx >>> 0)); // 92fdbd: push ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 92fdbe: mov ecx, eax
        R.call(0x8af520, { n: 10, thisEcx: true, calleeClean: true }); // 92fdc0: call 0x8af520
        pc = 0x92fdc9; continue; // 92fdc5: jmp 0x92fdc9
      case 0x92fdc7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92fdc7: xor eax, eax
        pc = 0x92fdc9; continue;
      case 0x92fdc9:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 92fdc9: mov edx, dword ptr [esi + 4]
        R.ebp = (R.pop()) | 0; // 92fdcc: pop ebp
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92fdcd: mov dword ptr [edx + 4], eax
        pc = 0x92fdd0; continue;
      case 0x92fdd0:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 92fdd0: mov ecx, dword ptr [esp + 0x210]
        R.edi = (R.pop()) | 0; // 92fdd7: pop edi
        R.esi = (R.pop()) | 0; // 92fdd8: pop esi
        R.ebx = (R.pop()) | 0; // 92fdd9: pop ebx
        /* fs */ // 92fdda: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 92fde1: add esp, 0x210
        return R.ret(1); // 92fde7: ret 4
      default: throw new Error(`f_92fc80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
