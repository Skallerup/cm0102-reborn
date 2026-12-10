// 0x69fd50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69fd50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69fd50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69fd50:
        R.eax = (0) | 0; // 69fd50: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 69fd56: push -1
        R.push(0x95cd6b); // 69fd58: push 0x95cd6b
        R.push((R.eax >>> 0)); // 69fd5d: push eax
        /* fs */ // 69fd5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x160, 32)) | 0; // 69fd65: sub esp, 0x160
        R.push((R.esi >>> 0)); // 69fd6b: push esi
        R.esi = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 69fd6c: mov esi, dword ptr [esp + 0x174]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69fd73: test esi, esi
        if (R.zf) { pc = 0x69fecf; continue; } // 69fd75: je 0x69fecf
        pc = 0x69fd7b; continue;
      case 0x69fd7b:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fd7b: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fd7e: test eax, eax
        if (R.zf) { pc = 0x69fecf; continue; } // 69fd80: je 0x69fecf
        pc = 0x69fd86; continue;
      case 0x69fd86:
        R.push(0x4); // 69fd86: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69fd88: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69fd8d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fd90: test eax, eax
        if (R.zf) { pc = 0x69fecf; continue; } // 69fd92: je 0x69fecf
        pc = 0x69fd98; continue;
      case 0x69fd98:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 69fd98: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 69fd9d: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69fda3: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 69fdaa: mov dword ptr [esp + 4], eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 69fdae: mov dword ptr [esp + 8], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69fdb2: mov cx, word ptr [esp + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 69fdb7: cmp cx, dx
        if (!R.cBE) { pc = 0x69fecf; continue; } // 69fdba: ja 0x69fecf
        pc = 0x69fdc0; continue;
      case 0x69fdc0:
        if (R.cf) { pc = 0x69fdd8; continue; } // 69fdc0: jb 0x69fdd8
        pc = 0x69fdc2; continue;
      case 0x69fdc2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69fdc2: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 69fdc4: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 69fdcb: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 69fdce: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fdd0: test eax, eax
        if (!R.zf) { pc = 0x69fecf; continue; } // 69fdd2: jne 0x69fecf
        pc = 0x69fdd8; continue;
      case 0x69fdd8:
        R.push(0x0); // 69fdd8: push 0
        R.push(0x1776); // 69fdda: push 0x1776
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69fddf: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 69fde3: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69fde8: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fdea: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 69fdee: push eax
        R.push(0x0); // 69fdef: push 0
        R.m.w32(((R.esp + 0x174) | 0) >>> 0, 0x0); // 69fdf1: mov dword ptr [esp + 0x174], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fdfc: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 69fe01: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 69fe04: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fe07: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 69fe0b: push edx
        R.push(0x1); // 69fe0c: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe0e: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69fe13: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 69fe16: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 69fe19: push ecx
        R.push(0x2); // 69fe1a: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69fe1c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe20: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 69fe25: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fe28: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 69fe2c: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 69fe2f: push eax
        R.push(0x3); // 69fe30: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe32: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69fe37: movsx ecx, byte ptr [esi + 0x3d]
        R.push((R.ecx >>> 0)); // 69fe3b: push ecx
        R.push(0x4); // 69fe3c: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69fe3e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe42: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fe47: mov edx, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fe4a: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69fe4e: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 69fe50: push eax
        R.push(0x5); // 69fe51: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe53: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 69fe58: mov ecx, dword ptr [esp + 0x178]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69fe5f: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fe61: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 69fe65: push edx
        R.push(0x6); // 69fe66: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe68: call 0x785790
        R.push(0x4); // 69fe6d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69fe6f: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fe74: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69fe77: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 69fe7a: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 69fe7e: push eax
        R.push(0x7); // 69fe7f: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69fe81: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 69fe86: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69fe8c: test ecx, ecx
        if (R.zf) { pc = 0x69fea4; continue; } // 69fe8e: je 0x69fea4
        pc = 0x69fe90; continue;
      case 0x69fe90:
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 69fe90: lea edx, [esp + 0xec]
        R.push(0x1e); // 69fe97: push 0x1e
        R.push((R.edx >>> 0)); // 69fe99: push edx
        R.push(0x52); // 69fe9a: push 0x52
        R.push((R.esi >>> 0)); // 69fe9c: push esi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 69fe9d: call 0x8d1da0
        pc = 0x69fea6; continue; // 69fea2: jmp 0x69fea6
      case 0x69fea4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 69fea4: xor al, al
        pc = 0x69fea6; continue;
      case 0x69fea6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69fea6: test al, al
        if (R.cLE) { pc = 0x69fecf; continue; } // 69fea8: jle 0x69fecf
        pc = 0x69feaa; continue;
      case 0x69feaa:
        R.push((R.edi >>> 0)); // 69feaa: push edi
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 69feab: lea esi, [esp + 0xf0]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69feb2: movsx edi, al
        pc = 0x69feb5; continue;
      case 0x69feb5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69feb5: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69feb7: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 69febb: push eax
        R.push((R.ecx >>> 0)); // 69febc: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69febd: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 69fec3: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 69fec8: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 69fecb: dec edi
        if (!R.zf) { pc = 0x69feb5; continue; } // 69fecc: jne 0x69feb5
        pc = 0x69fece; continue;
      case 0x69fece:
        R.edi = (R.pop()) | 0; // 69fece: pop edi
        pc = 0x69fecf; continue;
      case 0x69fecf:
        R.ecx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 69fecf: mov ecx, dword ptr [esp + 0x164]
        R.esi = (R.pop()) | 0; // 69fed6: pop esi
        /* fs */ // 69fed7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x16c, 32)) | 0; // 69fede: add esp, 0x16c
        return R.ret(2); // 69fee4: ret 8
      default: throw new Error(`f_69fd50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
