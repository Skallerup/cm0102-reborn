// 0x6a4a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a4a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a4a20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a4a20:
        R.push(0xffffffff); // 6a4a20: push -1
        R.push(0x95ce4b); // 6a4a22: push 0x95ce4b
        R.eax = (0) | 0; // 6a4a27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6a4a2d: push eax
        /* fs */ // 6a4a2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a4a35: sub esp, 0xe8
        R.edx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a4a3b: mov edx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a4a41: mov eax, dword ptr [0xdd6ecc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4a46: mov cx, word ptr [0xae2c92]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 6a4a4d: mov dword ptr [esp], edx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6a4a51: mov dword ptr [esp + 4], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4a55: mov ax, word ptr [esp + 2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6a4a5a: cmp ax, cx
        if (!R.cBE) { pc = 0x6a4ac8; continue; } // 6a4a5d: ja 0x6a4ac8
        pc = 0x6a4a5f; continue;
      case 0x6a4a5f:
        if (R.cf) { pc = 0x6a4a71; continue; } // 6a4a5f: jb 0x6a4a71
        pc = 0x6a4a61; continue;
      case 0x6a4a61:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a4a61: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a4a63: cmp dx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a4a6a: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a4a6d: test eax, eax
        if (!R.zf) { pc = 0x6a4ac8; continue; } // 6a4a6f: jne 0x6a4ac8
        pc = 0x6a4a71; continue;
      case 0x6a4a71:
        R.push((R.esi >>> 0)); // 6a4a71: push esi
        R.push(0x0); // 6a4a72: push 0
        R.push(0x1771); // 6a4a74: push 0x1771
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4a79: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a4a7d: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a4a82: mov esi, dword ptr [esp + 0xfc]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 6a4a89: mov dword ptr [esp + 0xf4], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4a94: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 6a4a96: push ecx
        R.push(0x0); // 6a4a97: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4a99: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4a9d: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x100) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a4aa2: movsx edx, word ptr [esp + 0x100]
        R.push((R.edx >>> 0)); // 6a4aaa: push edx
        R.push(0x1); // 6a4aab: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4aad: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4ab1: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a4ab6: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 6a4abc: lea eax, [esp + 0xc]
        R.push((R.esi >>> 0)); // 6a4ac0: push esi
        R.push((R.eax >>> 0)); // 6a4ac1: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 6a4ac2: call 0x7861e0
        R.esi = (R.pop()) | 0; // 6a4ac7: pop esi
        pc = 0x6a4ac8; continue;
      case 0x6a4ac8:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 6a4ac8: mov ecx, dword ptr [esp + 0xe8]
        /* fs */ // 6a4acf: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a4ad6: add esp, 0xf4
        return R.ret(2); // 6a4adc: ret 8
      default: throw new Error(`f_6a4a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
