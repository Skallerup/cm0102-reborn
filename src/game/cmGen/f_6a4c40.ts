// 0x6a4c40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 786090=6c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a4c40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a4c40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6a4c40:
        R.push(0xffffffff); // 6a4c40: push -1
        R.push(0x95ce6b); // 6a4c42: push 0x95ce6b
        R.eax = (0) | 0; // 6a4c47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6a4c4d: push eax
        /* fs */ // 6a4c4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a4c55: sub esp, 0xe8
        R.edx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a4c5b: mov edx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a4c61: mov eax, dword ptr [0xdd6ecc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4c66: mov cx, word ptr [0xae2c92]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 6a4c6d: mov dword ptr [esp], edx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6a4c71: mov dword ptr [esp + 4], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4c75: mov ax, word ptr [esp + 2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6a4c7a: cmp ax, cx
        if (!R.cBE) { pc = 0x6a4d29; continue; } // 6a4c7d: ja 0x6a4d29
        pc = 0x6a4c83; continue;
      case 0x6a4c83:
        if (R.cf) { pc = 0x6a4c99; continue; } // 6a4c83: jb 0x6a4c99
        pc = 0x6a4c85; continue;
      case 0x6a4c85:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a4c85: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a4c87: cmp dx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a4c8e: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a4c91: test eax, eax
        if (!R.zf) { pc = 0x6a4d29; continue; } // 6a4c93: jne 0x6a4d29
        pc = 0x6a4c99; continue;
      case 0x6a4c99:
        R.push((R.esi >>> 0)); // 6a4c99: push esi
        R.push(0x0); // 6a4c9a: push 0
        R.push(0x1772); // 6a4c9c: push 0x1772
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4ca1: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a4ca5: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a4caa: mov esi, dword ptr [esp + 0xfc]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 6a4cb1: mov dword ptr [esp + 0xf4], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4cbc: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 6a4cbe: push ecx
        R.push(0x0); // 6a4cbf: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4cc1: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4cc5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a4cca: mov ecx, dword ptr [esi + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a4cd0: test ecx, ecx
        if (R.zf) { pc = 0x6a4cfe; continue; } // 6a4cd2: je 0x6a4cfe
        pc = 0x6a4cd4; continue;
      case 0x6a4cd4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a4cd4: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a4cd6: xor eax, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4cd8: mov dx, word ptr [ecx + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4cdc: mov ax, word ptr [0xae2c92]
        R.ecx = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a4ce2: movsx ecx, word ptr [ecx + 0x3e]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a4ce6: sub eax, edx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4ce8: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a4ceb: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a4cee: movsx edx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6a4cf5: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6a4cf8: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a4cfa: add eax, edx
        pc = 0x6a4d03; continue; // 6a4cfc: jmp 0x6a4d03
      case 0x6a4cfe:
        R.eax = (0x64) | 0; // 6a4cfe: mov eax, 0x64
        pc = 0x6a4d03; continue;
      case 0x6a4d03:
        R.push((R.eax >>> 0)); // 6a4d03: push eax
        R.push(0x1); // 6a4d04: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4d06: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4d0a: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a4d0f: mov ecx, dword ptr [0xb7431c]
        R.push(0x0); // 6a4d15: push 0
        R.push(0x0); // 6a4d17: push 0
        R.push(0x0); // 6a4d19: push 0
        R.push(0x0); // 6a4d1b: push 0
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6a4d1d: lea eax, [esp + 0x1c]
        R.push((R.esi >>> 0)); // 6a4d21: push esi
        R.push((R.eax >>> 0)); // 6a4d22: push eax
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 6a4d23: call 0x786090
        R.esi = (R.pop()) | 0; // 6a4d28: pop esi
        pc = 0x6a4d29; continue;
      case 0x6a4d29:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 6a4d29: mov ecx, dword ptr [esp + 0xe8]
        /* fs */ // 6a4d30: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a4d37: add esp, 0xf4
        return R.ret(1); // 6a4d3d: ret 4
      default: throw new Error(`f_6a4c40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
