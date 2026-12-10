// 0x6ac060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ac060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ac060;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ac060:
        R.eax = (0) | 0; // 6ac060: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6ac066: push -1
        R.push(0x95d05b); // 6ac068: push 0x95d05b
        R.push((R.eax >>> 0)); // 6ac06d: push eax
        /* fs */ // 6ac06e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 6ac075: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 6ac07b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 6ac07c: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6ac083: test esi, esi
        if (R.zf) { pc = 0x6ac178; continue; } // 6ac085: je 0x6ac178
        pc = 0x6ac08b; continue;
      case 0x6ac08b:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6ac08b: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ac08e: test eax, eax
        if (R.zf) { pc = 0x6ac178; continue; } // 6ac090: je 0x6ac178
        pc = 0x6ac096; continue;
      case 0x6ac096:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6ac096: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ac099: test ecx, ecx
        if (R.zf) { pc = 0x6ac178; continue; } // 6ac09b: je 0x6ac178
        pc = 0x6ac0a1; continue;
      case 0x6ac0a1:
        R.push(0x0); // 6ac0a1: push 0
        R.push(0x178a); // 6ac0a3: push 0x178a
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac0a8: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6ac0ac: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6ac0b1: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6ac0b3: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 6ac0b7: push eax
        R.push(0x0); // 6ac0b8: push 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 6ac0ba: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac0c5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6ac0ca: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6ac0cd: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6ac0d0: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 6ac0d4: push edx
        R.push(0x1); // 6ac0d5: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac0d7: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6ac0dc: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6ac0df: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 6ac0e2: push ecx
        R.push(0x2); // 6ac0e3: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac0e5: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac0e9: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6ac0ee: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6ac0f1: lea ecx, [esp + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6ac0f5: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6ac0f8: push eax
        R.push(0x3); // 6ac0f9: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac0fb: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0xf8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ac100: movsx ecx, byte ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 6ac108: push ecx
        R.push(0x4); // 6ac109: push 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac10b: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac10f: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6ac114: mov edx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6ac117: mov eax, dword ptr [edx + 0x53]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ac11a: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6ac11c: push ecx
        R.push(0x5); // 6ac11d: push 5
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac11f: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac123: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0xfc) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ac128: movsx edx, byte ptr [esp + 0xfc]
        R.push((R.edx >>> 0)); // 6ac130: push edx
        R.push(0x6); // 6ac131: push 6
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac133: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac137: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x100) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ac13c: movsx eax, word ptr [esp + 0x100]
        R.push((R.eax >>> 0)); // 6ac144: push eax
        R.push(0x7); // 6ac145: push 7
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac147: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac14b: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ac150: movsx ecx, byte ptr [esp + 0x104]
        R.push((R.ecx >>> 0)); // 6ac158: push ecx
        R.push(0x8); // 6ac159: push 8
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6ac15b: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6ac15f: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6ac164: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6ac167: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 6ac16d: lea eax, [esp + 4]
        R.push((R.edx >>> 0)); // 6ac171: push edx
        R.push((R.eax >>> 0)); // 6ac172: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 6ac173: call 0x7861e0
        pc = 0x6ac178; continue;
      case 0x6ac178:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 6ac178: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 6ac17f: pop esi
        /* fs */ // 6ac180: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 6ac187: add esp, 0xec
        return R.ret(5); // 6ac18d: ret 0x14
      default: throw new Error(`f_6ac060: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
