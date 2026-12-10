// 0x4d6d70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d6d70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d6d70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d6d70:
        R.eax = (0) | 0; // 4d6d70: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d6d76: push -1
        R.push(0x956eeb); // 4d6d78: push 0x956eeb
        R.push((R.eax >>> 0)); // 4d6d7d: push eax
        /* fs */ // 4d6d7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e0, 32)) | 0; // 4d6d85: sub esp, 0x2e0
        R.push((R.esi >>> 0)); // 4d6d8b: push esi
        R.esi = (R.m.u32(((R.esp + 0x2f4) | 0) >>> 0)) | 0; // 4d6d8c: mov esi, dword ptr [esp + 0x2f4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d6d93: test esi, esi
        if (!R.zf) { pc = 0x4d6dfe; continue; } // 4d6d95: jne 0x4d6dfe
        pc = 0x4d6d97; continue;
      case 0x4d6d97:
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 4d6d97: lea eax, [esp + 0xe4]
        R.ecx = (((R.esp + 0x1e4) | 0)) | 0; // 4d6d9e: lea ecx, [esp + 0x1e4]
        R.push((R.eax >>> 0)); // 4d6da5: push eax
        R.push((R.ecx >>> 0)); // 4d6da6: push ecx
        R.push((R.esi >>> 0)); // 4d6da7: push esi
        R.push((R.esi >>> 0)); // 4d6da8: push esi
        R.push(0x9a8190); // 4d6da9: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d6dae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d6db3: add esp, 0x14
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4d6db6: lea edx, [esp + 0xe4]
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 4d6dbd: lea eax, [esp + 0x1e4]
        R.push(0x2611); // 4d6dc4: push 0x2611
        R.push((R.edx >>> 0)); // 4d6dc9: push edx
        R.push((R.eax >>> 0)); // 4d6dca: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d6dcb: call 0x90d130
        R.push((R.eax >>> 0)); // 4d6dd0: push eax
        R.push(0x9870e8); // 4d6dd1: push 0x9870e8
        R.push(0xae24d0); // 4d6dd6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d6ddb: call 0x944c9f
        R.push((R.esi >>> 0)); // 4d6de0: push esi
        R.push(0xae24d0); // 4d6de1: push 0xae24d0
        R.push(0x9870e0); // 4d6de6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d6deb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d6df0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 4d6df3: mov dword ptr [0xb67a34], esi
        pc = 0x4d6ec4; continue; // 4d6df9: jmp 0x4d6ec4
      case 0x4d6dfe:
        R.push((R.edi >>> 0)); // 4d6dfe: push edi
        R.push(0x0); // 4d6dff: push 0
        R.push(0xbbe); // 4d6e01: push 0xbbe
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6e06: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e0a: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6e0f: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d6e12: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d6e18: add edx, eax
        R.m.w32(((R.esp + 0x2f0) | 0) >>> 0, 0x0); // 4d6e1a: mov dword ptr [esp + 0x2f0], 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d6e25: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d6e28: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d6e2b: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d6e2d: mov eax, dword ptr [esi]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d6e2f: lea edi, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d6e32: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d6e35: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d6e38: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 4d6e3a: push ecx
        R.push(0x0); // 4d6e3b: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d6e3d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d6e40: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6e45: lea ecx, [esp + 0x10]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4d6e49: lea esi, [eax + edx*2]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e4c: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d6e51: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d6e53: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 4d6e57: push edx
        R.push(0x2); // 4d6e58: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e5a: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6e5f: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d6e62: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d6e65: push ecx
        R.push(0x3); // 4d6e66: push 3
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6e68: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e6c: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d6e71: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d6e74: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d6e78: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d6e7b: push eax
        R.push(0x4); // 4d6e7c: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e7e: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d6e83: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d6e86: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d6e89: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 4d6e8d: push edx
        R.push(0x5); // 4d6e8e: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6e90: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 4d6e95: mov eax, dword ptr [esp + 0x2fc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d6e9c: test eax, eax
        if (R.zf) { pc = 0x4d6ea5; continue; } // 4d6e9e: je 0x4d6ea5
        pc = 0x4d6ea0; continue;
      case 0x4d6ea0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4d6ea0: mov eax, dword ptr [eax]
        R.push((R.eax >>> 0)); // 4d6ea2: push eax
        pc = 0x4d6ea7; continue; // 4d6ea3: jmp 0x4d6ea7
      case 0x4d6ea5:
        R.push(0xffffffff); // 4d6ea5: push -1
        pc = 0x4d6ea7; continue;
      case 0x4d6ea7:
        R.push(0x6); // 4d6ea7: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6ea9: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6ead: call 0x785790
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d6eb2: lea ecx, [esp + 8]
        R.push((R.edi >>> 0)); // 4d6eb6: push edi
        R.push((R.ecx >>> 0)); // 4d6eb7: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d6eb8: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d6ebe: call 0x7861e0
        R.edi = (R.pop()) | 0; // 4d6ec3: pop edi
        pc = 0x4d6ec4; continue;
      case 0x4d6ec4:
        R.ecx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 4d6ec4: mov ecx, dword ptr [esp + 0x2e4]
        R.esi = (R.pop()) | 0; // 4d6ecb: pop esi
        /* fs */ // 4d6ecc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2ec, 32)) | 0; // 4d6ed3: add esp, 0x2ec
        return R.ret(2); // 4d6ed9: ret 8
      default: throw new Error(`f_4d6d70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
