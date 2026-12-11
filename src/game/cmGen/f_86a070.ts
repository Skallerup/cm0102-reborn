// 0x86a070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 58e340=3tc, 5e8290=9, 6826d0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86a070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86a070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86a070:
        R.push(0xffffffff); // 86a070: push -1
        R.push(0x962bdb); // 86a072: push 0x962bdb
        R.eax = (0) | 0; // 86a077: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86a07d: push eax
        /* fs */ // 86a07e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x244, 32)) | 0; // 86a085: sub esp, 0x244
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 86a08b: mov dword ptr [esp], ecx
        R.push((R.ebx >>> 0)); // 86a08f: push ebx
        R.push((R.edi >>> 0)); // 86a090: push edi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86a091: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86a095: call 0x54a110
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 86a09a: lea eax, [esp + 0x44]
        R.push(0xae2c90); // 86a09e: push 0xae2c90
        R.push((R.eax >>> 0)); // 86a0a3: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 86a0a4: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x25c) | 0) >>> 0, 0x0); // 86a0a8: mov dword ptr [esp + 0x25c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86a0b3: call 0x417c10
        R.edi = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 86a0b8: mov edi, dword ptr [esp + 0x25c]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xa); // 86a0bf: mov byte ptr [esp + 0x18], 0xa
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 86a0c4: xor ebx, ebx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 86a0c6: mov ecx, dword ptr [edi + 4]
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 86a0c9: cmp word ptr [edi + 0x3e], bx
        R.eax = (((R.m.u16(((R.edi + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a0cd: movsx eax, word ptr [edi + 0x3a]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86a0d1: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.eax >>> 0)); // 86a0d3: mov dword ptr [esp + 0x1d], eax
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 86a0d7: mov dword ptr [esp + 0x19], edx
        if (R.cLE) { pc = 0x86a19e; continue; } // 86a0db: jle 0x86a19e
        pc = 0x86a0e1; continue;
      case 0x86a0e1:
        R.push((R.esi >>> 0)); // 86a0e1: push esi
        pc = 0x86a0e2; continue;
      case 0x86a0e2:
        R.esi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a0e2: movsx esi, bx
        R.push((R.esi >>> 0)); // 86a0e5: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 86a0e6: mov ecx, edi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 86a0e8: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86a0ed: mov eax, dword ptr [eax]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 86a0ef: inc esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86a0f0: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.esi >>> 0)); // 86a0f2: mov dword ptr [esp + 0x25], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86a0f6: mov dword ptr [esp + 0x18], ecx
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 86a0fa: mov eax, dword ptr [eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86a100: test eax, eax
        if (R.zf) { pc = 0x86a192; continue; } // 86a102: je 0x86a192
        pc = 0x86a108; continue;
      case 0x86a108:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86a108: lea edx, [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86a10c: test edx, edx
        if (R.zf) { pc = 0x86a12f; continue; } // 86a10e: je 0x86a12f
        pc = 0x86a110; continue;
      case 0x86a110:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 86a110: mov ecx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86a114: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86a116: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86a119: mov ecx, dword ptr [ecx]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 86a11b: lea eax, [edx + eax*8]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86a11e: lea edx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 86a122: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86a123: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86a126: push edx
        R.push((R.eax >>> 0)); // 86a127: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86a128: call 0x58e340
        pc = 0x86a192; continue; // 86a12d: jmp 0x86a192
      case 0x86a12f:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86a12f: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 86a133: lea ecx, [esp + 0x150]
        R.push((R.eax >>> 0)); // 86a13a: push eax
        R.push((R.ecx >>> 0)); // 86a13b: push ecx
        R.push(0x0); // 86a13c: push 0
        R.push(0x0); // 86a13e: push 0
        R.push(0xa83b78); // 86a140: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86a145: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86a14a: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 86a14d: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 86a151: lea eax, [esp + 0x150]
        R.push(0x1010); // 86a158: push 0x1010
        R.push((R.edx >>> 0)); // 86a15d: push edx
        R.push((R.eax >>> 0)); // 86a15e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86a15f: call 0x90d130
        R.push((R.eax >>> 0)); // 86a164: push eax
        R.push(0x9870e8); // 86a165: push 0x9870e8
        R.push(0xae24d0); // 86a16a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86a16f: call 0x944c9f
        R.push(0x0); // 86a174: push 0
        R.push(0xae24d0); // 86a176: push 0xae24d0
        R.push(0x9870e0); // 86a17b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86a180: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86a185: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86a188: mov dword ptr [0xb67a34], 0
        pc = 0x86a192; continue;
      case 0x86a192:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 86a192: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 86a193: cmp bx, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x86a0e2; continue; } // 86a197: jl 0x86a0e2
        pc = 0x86a19d; continue;
      case 0x86a19d:
        R.esi = (R.pop()) | 0; // 86a19d: pop esi
        pc = 0x86a19e; continue;
      case 0x86a19e:
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 86a19e: mov ecx, dword ptr [esp + 0x24c]
        R.edi = (R.pop()) | 0; // 86a1a5: pop edi
        R.ebx = (R.pop()) | 0; // 86a1a6: pop ebx
        /* fs */ // 86a1a7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x250, 32)) | 0; // 86a1ae: add esp, 0x250
        return R.ret(1); // 86a1b4: ret 4
      default: throw new Error(`f_86a070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
