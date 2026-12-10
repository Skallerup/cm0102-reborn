// 0x86da20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 58e340=3tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86da20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86da20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x86da20:
        R.push(0xffffffff); // 86da20: push -1
        R.push(0x962d9b); // 86da22: push 0x962d9b
        R.eax = (0) | 0; // 86da27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86da2d: push eax
        /* fs */ // 86da2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x244, 32)) | 0; // 86da35: sub esp, 0x244
        R.push((R.ebx >>> 0)); // 86da3b: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 86da3c: mov ebx, ecx
        R.push((R.esi >>> 0)); // 86da3e: push esi
        R.push((R.edi >>> 0)); // 86da3f: push edi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86da40: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86da44: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 86da49: mov esi, dword ptr [esp + 0x268]
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 86da50: mov edi, dword ptr [esp + 0x260]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86da57: test esi, esi
        R.m.w32(((R.esp + 0x258) | 0) >>> 0, 0x0); // 86da59: mov dword ptr [esp + 0x258], 0
        if (R.zf) { pc = 0x86db55; continue; } // 86da64: je 0x86db55
        pc = 0x86da6a; continue;
      case 0x86da6a:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86da6a: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86da70: test eax, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 86da72: mov dword ptr [esp + 0xc], eax
        if (R.zf) { pc = 0x86db55; continue; } // 86da76: je 0x86db55
        pc = 0x86da7c; continue;
      case 0x86da7c:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 86da7c: lea eax, [esp + 0x48]
        R.push(0xae2c90); // 86da80: push 0xae2c90
        R.push((R.eax >>> 0)); // 86da85: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86da86: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86da8a: call 0x417c10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86da8f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86da91: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86da93: mov eax, dword ptr [edi + 4]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x69); // 86da96: mov byte ptr [esp + 0x1c], 0x69
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86da9b: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.edx >>> 0)); // 86da9f: mov dword ptr [esp + 0x1d], edx
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86daa3: mov ecx, dword ptr [eax + 0x33]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 86daa6: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 86daa9: mov dword ptr [esp + 0x21], ecx
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86daad: mov ecx, dword ptr [edi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86dab0: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.eax >>> 0)); // 86dab3: mov dword ptr [esp + 0x25], eax
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86dab7: mov edx, dword ptr [ecx + 0x33]
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 86daba: mov eax, dword ptr [esp + 0x264]
        R.m.w32(((R.esp + 0x29) | 0) >>> 0, (R.edx >>> 0)); // 86dac1: mov dword ptr [esp + 0x29], edx
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86dac5: lea edx, [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86dac9: mov ecx, dword ptr [eax]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86dacb: test edx, edx
        R.m.w32(((R.esp + 0x2d) | 0) >>> 0, (R.ecx >>> 0)); // 86dacd: mov dword ptr [esp + 0x2d], ecx
        if (R.zf) { pc = 0x86daf2; continue; } // 86dad1: je 0x86daf2
        pc = 0x86dad3; continue;
      case 0x86dad3:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 86dad3: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86dad7: mov edx, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86dada: mov ecx, dword ptr [eax]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 86dadc: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86dadf: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 86dae3: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86dae4: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86dae6: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86dae9: push edx
        R.push((R.eax >>> 0)); // 86daea: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86daeb: call 0x58e340
        pc = 0x86db55; continue; // 86daf0: jmp 0x86db55
      case 0x86daf2:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86daf2: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 86daf6: lea ecx, [esp + 0x150]
        R.push((R.eax >>> 0)); // 86dafd: push eax
        R.push((R.ecx >>> 0)); // 86dafe: push ecx
        R.push(0x0); // 86daff: push 0
        R.push(0x0); // 86db01: push 0
        R.push(0xa83b78); // 86db03: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86db08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86db0d: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 86db10: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 86db14: lea eax, [esp + 0x150]
        R.push(0x1010); // 86db1b: push 0x1010
        R.push((R.edx >>> 0)); // 86db20: push edx
        R.push((R.eax >>> 0)); // 86db21: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86db22: call 0x90d130
        R.push((R.eax >>> 0)); // 86db27: push eax
        R.push(0x9870e8); // 86db28: push 0x9870e8
        R.push(0xae24d0); // 86db2d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86db32: call 0x944c9f
        R.push(0x0); // 86db37: push 0
        R.push(0xae24d0); // 86db39: push 0xae24d0
        R.push(0x9870e0); // 86db3e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86db43: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86db48: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86db4b: mov dword ptr [0xb67a34], 0
        pc = 0x86db55; continue;
      case 0x86db55:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 86db55: lea ecx, [esp + 0x48]
        R.push(0xae2c90); // 86db59: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86db5e: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86db5f: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86db63: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 86db68: mov eax, dword ptr [esp + 0x264]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86db6f: mov edx, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86db71: test edi, edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86db73: mov ecx, dword ptr [eax]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x6a); // 86db75: mov byte ptr [esp + 0x1c], 0x6a
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86db7a: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.ecx >>> 0)); // 86db7e: mov dword ptr [esp + 0x1d], ecx
        if (R.zf) { pc = 0x86dba7; continue; } // 86db82: je 0x86dba7
        pc = 0x86db84; continue;
      case 0x86db84:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86db84: lea edx, [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86db88: test edx, edx
        if (R.zf) { pc = 0x86dba7; continue; } // 86db8a: je 0x86dba7
        pc = 0x86db8c; continue;
      case 0x86db8c:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86db8c: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86db8e: mov ecx, dword ptr [ebx + 0xc]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86db91: lea edx, [esp + 0x10]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86db95: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86db98: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86db99: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86db9c: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86db9d: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 86db9f: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86dba0: call 0x58e340
        pc = 0x86dc0a; continue; // 86dba5: jmp 0x86dc0a
      case 0x86dba7:
        R.edx = (((R.esp + 0x150) | 0)) | 0; // 86dba7: lea edx, [esp + 0x150]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86dbae: lea eax, [esp + 0x50]
        R.push((R.edx >>> 0)); // 86dbb2: push edx
        R.push((R.eax >>> 0)); // 86dbb3: push eax
        R.push(0x0); // 86dbb4: push 0
        R.push(0x0); // 86dbb6: push 0
        R.push(0xa83b78); // 86dbb8: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86dbbd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86dbc2: add esp, 0x14
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 86dbc5: lea ecx, [esp + 0x150]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 86dbcc: lea edx, [esp + 0x50]
        R.push(0x1010); // 86dbd0: push 0x1010
        R.push((R.ecx >>> 0)); // 86dbd5: push ecx
        R.push((R.edx >>> 0)); // 86dbd6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86dbd7: call 0x90d130
        R.push((R.eax >>> 0)); // 86dbdc: push eax
        R.push(0x9870e8); // 86dbdd: push 0x9870e8
        R.push(0xae24d0); // 86dbe2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86dbe7: call 0x944c9f
        R.push(0x0); // 86dbec: push 0
        R.push(0xae24d0); // 86dbee: push 0xae24d0
        R.push(0x9870e0); // 86dbf3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86dbf8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86dbfd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86dc00: mov dword ptr [0xb67a34], 0
        pc = 0x86dc0a; continue;
      case 0x86dc0a:
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 86dc0a: mov ecx, dword ptr [esp + 0x250]
        R.edi = (R.pop()) | 0; // 86dc11: pop edi
        R.esi = (R.pop()) | 0; // 86dc12: pop esi
        R.ebx = (R.pop()) | 0; // 86dc13: pop ebx
        /* fs */ // 86dc14: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x250, 32)) | 0; // 86dc1b: add esp, 0x250
        return R.ret(3); // 86dc21: ret 0xc
      default: throw new Error(`f_86da20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
