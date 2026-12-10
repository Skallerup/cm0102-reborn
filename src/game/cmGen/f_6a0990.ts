// 0x6a0990 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a0990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a0990;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a0990:
        R.eax = (0) | 0; // 6a0990: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6a0996: push -1
        R.push(0x95cdab); // 6a0998: push 0x95cdab
        R.push((R.eax >>> 0)); // 6a099d: push eax
        /* fs */ // 6a099e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a09a5: sub esp, 0xe8
        R.push((R.esi >>> 0)); // 6a09ab: push esi
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a09ac: mov esi, dword ptr [esp + 0xfc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6a09b3: test esi, esi
        R.push((R.edi >>> 0)); // 6a09b5: push edi
        if (R.zf) { pc = 0x6a0ab1; continue; } // 6a09b6: je 0x6a0ab1
        pc = 0x6a09bc; continue;
      case 0x6a09bc:
        R.edi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 6a09bc: mov edi, dword ptr [esp + 0x104]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a09c3: test edi, edi
        if (R.zf) { pc = 0x6a0ab1; continue; } // 6a09c5: je 0x6a0ab1
        pc = 0x6a09cb; continue;
      case 0x6a09cb:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a09cb: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 6a09d1: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 6a09d2: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a09d7: test eax, eax
        if (R.zf) { pc = 0x6a0ab1; continue; } // 6a09d9: je 0x6a0ab1
        pc = 0x6a09df; continue;
      case 0x6a09df:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a09df: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a09e4: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a09ea: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6a09f1: mov dword ptr [esp + 8], eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6a09f5: mov dword ptr [esp + 0xc], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a09f9: mov cx, word ptr [esp + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6a09fe: cmp cx, dx
        if (!R.cBE) { pc = 0x6a0ab1; continue; } // 6a0a01: ja 0x6a0ab1
        pc = 0x6a0a07; continue;
      case 0x6a0a07:
        if (R.cf) { pc = 0x6a0a1f; continue; } // 6a0a07: jb 0x6a0a1f
        pc = 0x6a0a09; continue;
      case 0x6a0a09:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a0a09: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a0a0b: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a0a12: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 6a0a15: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a0a17: test eax, eax
        if (!R.zf) { pc = 0x6a0ab1; continue; } // 6a0a19: jne 0x6a0ab1
        pc = 0x6a0a1f; continue;
      case 0x6a0a1f:
        R.push(0x0); // 6a0a1f: push 0
        R.push(0x1778); // 6a0a21: push 0x1778
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a0a26: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a2a: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a0a2f: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a0a31: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6a0a35: push eax
        R.push(0x0); // 6a0a36: push 0
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 6a0a38: mov dword ptr [esp + 0x100], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a43: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a0a48: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a0a4b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a0a4e: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6a0a52: push edx
        R.push(0x1); // 6a0a53: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a55: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a0a5a: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6a0a5d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 6a0a60: push ecx
        R.push(0x2); // 6a0a61: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a0a63: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a67: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6a0a6c: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a0a6f: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6a0a73: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6a0a76: push eax
        R.push(0x3); // 6a0a77: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a79: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a0a7e: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 6a0a80: push ecx
        R.push(0x4); // 6a0a81: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a0a83: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a87: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x108) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a0a8c: movsx edx, word ptr [esp + 0x108]
        R.push((R.edx >>> 0)); // 6a0a94: push edx
        R.push(0x5); // 6a0a95: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a0a97: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0a9b: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a0aa0: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6a0aa6: lea eax, [esp + 0x10]
        R.push((R.edi >>> 0)); // 6a0aaa: push edi
        R.push((R.eax >>> 0)); // 6a0aab: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 6a0aac: call 0x7861e0
        pc = 0x6a0ab1; continue;
      case 0x6a0ab1:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 6a0ab1: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 6a0ab8: pop edi
        R.esi = (R.pop()) | 0; // 6a0ab9: pop esi
        /* fs */ // 6a0aba: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a0ac1: add esp, 0xf4
        return R.ret(3); // 6a0ac7: ret 0xc
      default: throw new Error(`f_6a0990: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
