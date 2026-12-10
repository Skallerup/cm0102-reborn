// 0x5a9ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 66f4e0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a9ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a9ba0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a9ba0:
        R.push(0xffffffff); // 5a9ba0: push -1
        R.push(0x959568); // 5a9ba2: push 0x959568
        R.eax = (0) | 0; // 5a9ba7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a9bad: push eax
        /* fs */ // 5a9bae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5a9bb5: sub esp, 0x18
        R.push((R.esi >>> 0)); // 5a9bb8: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5a9bb9: mov esi, dword ptr [esp + 0x38]
        R.push(0xffffffff); // 5a9bbd: push -1
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a9bbf: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9bc3: mov ax, word ptr [esi + 2]
        R.push((R.eax >>> 0)); // 5a9bc7: push eax
        R.push(0x7); // 5a9bc8: push 7
        R.push(0x12); // 5a9bca: push 0x12
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5a9bcc: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a9bd1: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5a9bd3: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5a9bd6: mov dword ptr [esp + 4], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9bda: mov dx, word ptr [esp + 6]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5a9bdf: mov dword ptr [esp + 8], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9be3: mov ax, word ptr [esi + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5a9be7: cmp dx, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5a9bea: mov dword ptr [esp + 0x24], 0
        if (R.cf) { pc = 0x5a9c04; continue; } // 5a9bf2: jb 0x5a9c04
        pc = 0x5a9bf4; continue;
      case 0x5a9bf4:
        if (!R.cBE) { pc = 0x5a9c41; continue; } // 5a9bf4: ja 0x5a9c41
        pc = 0x5a9bf6; continue;
      case 0x5a9bf6:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5a9bf6: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5a9bf8: cmp cx, word ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5a9bfb: setl dl
        R.ecx = ((R.edx >>> 0)) | 0; // 5a9bfe: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a9c00: test ecx, ecx
        if (R.zf) { pc = 0x5a9c41; continue; } // 5a9c02: je 0x5a9c41
        pc = 0x5a9c04; continue;
      case 0x5a9c04:
        R.push(0xffffffff); // 5a9c04: push -1
        R.push((R.eax >>> 0)); // 5a9c06: push eax
        R.push(0xa); // 5a9c07: push 0xa
        R.push(0xf); // 5a9c09: push 0xf
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5a9c0b: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5a9c0f: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a9c14: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5a9c16: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5a9c19: mov dword ptr [esp + 4], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9c1d: mov dx, word ptr [esp + 6]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5a9c22: mov dword ptr [esp + 8], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9c26: mov ax, word ptr [esi + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5a9c2a: cmp dx, ax
        if (!R.cBE) { pc = 0x5a9c3d; continue; } // 5a9c2d: ja 0x5a9c3d
        pc = 0x5a9c2f; continue;
      case 0x5a9c2f:
        if (R.cf) { pc = 0x5a9c41; continue; } // 5a9c2f: jb 0x5a9c41
        pc = 0x5a9c31; continue;
      case 0x5a9c31:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9c31: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5a9c33: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5a9c36: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9c39: test eax, eax
        if (R.zf) { pc = 0x5a9c41; continue; } // 5a9c3b: je 0x5a9c41
        pc = 0x5a9c3d; continue;
      case 0x5a9c3d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a9c3d: mov al, 1
        pc = 0x5a9c43; continue; // 5a9c3f: jmp 0x5a9c43
      case 0x5a9c41:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a9c41: xor al, al
        pc = 0x5a9c43; continue;
      case 0x5a9c43:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a9c43: test al, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 5a9c45: mov dword ptr [esp + 0x24], 0xffffffff
        if (R.zf) { pc = 0x5a9ca8; continue; } // 5a9c4d: je 0x5a9ca8
        pc = 0x5a9c4f; continue;
      case 0x5a9c4f:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5a9c4f: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9c53: test eax, eax
        if (R.zf) { pc = 0x5a9c94; continue; } // 5a9c55: je 0x5a9c94
        pc = 0x5a9c57; continue;
      case 0x5a9c57:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a9c57: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5a9c5b: mov edx, dword ptr [esp + 0x2c]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x39) | 0) >>> 0), 32); // 5a9c5f: cmp edx, dword ptr [ecx + 0x39]
        if (!R.zf) { pc = 0x5a9c86; continue; } // 5a9c62: jne 0x5a9c86
        pc = 0x5a9c64; continue;
      case 0x5a9c64:
        R.push(0x9cc1a4); // 5a9c64: push 0x9cc1a4
        R.push((R.eax >>> 0)); // 5a9c69: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5a9c6a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a9c6f: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9c72: xor eax, eax
        R.esi = (R.pop()) | 0; // 5a9c74: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5a9c75: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 5a9c79: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5a9c80: add esp, 0x24
        return R.ret(5); // 5a9c83: ret 0x14
      case 0x5a9c86:
        R.push(0x9cc170); // 5a9c86: push 0x9cc170
        R.push((R.eax >>> 0)); // 5a9c8b: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5a9c8c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a9c91: add esp, 8
        pc = 0x5a9c94; continue;
      case 0x5a9c94:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9c94: xor eax, eax
        R.esi = (R.pop()) | 0; // 5a9c96: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5a9c97: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 5a9c9b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5a9ca2: add esp, 0x24
        return R.ret(5); // 5a9ca5: ret 0x14
      case 0x5a9ca8:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a9ca8: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (0x1) | 0; // 5a9cac: mov eax, 1
        R.esi = (R.pop()) | 0; // 5a9cb1: pop esi
        /* fs */ // 5a9cb2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5a9cb9: add esp, 0x24
        return R.ret(5); // 5a9cbc: ret 0x14
      default: throw new Error(`f_5a9ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
