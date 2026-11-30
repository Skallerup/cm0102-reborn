// 0x7dab90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a3f0=0t, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7dab90, 0x7dabb1, 0x7dabc1, 0x7dabc9, 0x7dabd6, 0x7dabdf, 0x7dabf1, 0x7dabfc, 0x7dac13, 0x7dac20, 0x7dac37, 0x7dac5c, 0x7dac60, 0x7dac6b, 0x7dac6d, 0x7dac82, 0x7dac8b, 0x7dac9c, 0x7daca8, 0x7dacb0, 0x7dacd1, 0x7dacd5, 0x7dacdf, 0x7dace3, 0x7dad0b]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2]);
function f_7dab90_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7dab90
        R.eax = (0x1094) | 0; // 7dab90: mov eax, 0x1094
        R.esp = (R.esp - R.eax) | 0; // 7dab95: call 0x945610
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x109c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dab9a: mov al, byte ptr [esp + 0x109c]
        R.push((R.ebx >>> 0)); // 7daba1: push ebx
        R.push((R.ebp >>> 0)); // 7daba2: push ebp
        R.push((R.esi >>> 0)); // 7daba3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7daba4: mov esi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7daba6: xor bl, bl
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7daba8: cmp al, 1
        R.push((R.edi >>> 0)); // 7dabaa: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7dabab: mov dword ptr [esp + 0x10], esi
        if (!R.zf) { pc = 3; continue; } // 7dabaf: jne 0x7dabc9
        pc = 1; continue;
      case 1: // 7dabb1
        R.ecx = (0xae2c90) | 0; // 7dabb1: mov ecx, 0xae2c90
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 7dabb6: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 7dabbb: cmp ax, 6
        if (!R.zf) { pc = 3; continue; } // 7dabbf: jne 0x7dabc9
        pc = 2; continue;
      case 2: // 7dabc1
        R.m.w8(((R.esp + 0x10ac) | 0) >>> 0, 0x7); // 7dabc1: mov byte ptr [esp + 0x10ac], 7
        pc = 3; continue;
      case 3: // 7dabc9
        R.eax = (((R.m.u8(((R.esp + 0x10ac) | 0) >>> 0)) << 24 >> 24)) | 0; // 7dabc9: movsx eax, byte ptr [esp + 0x10ac]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7dabd1: sub eax, 2
        if (R.zf) { pc = 5; continue; } // 7dabd4: je 0x7dabdf
        pc = 4; continue;
      case 4: // 7dabd6
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7dabd6: sub eax, 2
        if (!R.zf) { pc = 14; continue; } // 7dabd9: jne 0x7dac6d
        pc = 5; continue;
      case 5: // 7dabdf
        R.eax = (R.m.u32(((R.esp + 0x10a8) | 0) >>> 0)) | 0; // 7dabdf: mov eax, dword ptr [esp + 0x10a8]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7dabe6: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7dabe9: test eax, eax
        if (R.zf) { pc = 24; continue; } // 7dabeb: je 0x7dad0b
        pc = 6; continue;
      case 6: // 7dabf1
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 7dabf1: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7dabf4: test ecx, ecx
        if (R.zf) { pc = 24; continue; } // 7dabf6: je 0x7dad0b
        pc = 7; continue;
      case 7: // 7dabfc
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7dabfc: mov eax, dword ptr [esi + 4]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7dabff: xor ebp, ebp
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7dac01: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7dac04: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7dac07: mov ecx, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7dac0a: cmp word ptr [ecx], bp
        if (R.cLE) { pc = 24; continue; } // 7dac0d: jle 0x7dad0b
        pc = 8; continue;
      case 8: // 7dac13
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7dac13: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7dac18: test eax, eax
        if (R.zf) { pc = 22; continue; } // 7dac1a: je 0x7dacdf
        pc = 9; continue;
      default: return pc;
    }
  }
}
function f_7dab90_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 9: // 7dac20
        R.edx = (R.m.u32(((R.esp + 0x10a8) | 0) >>> 0)) | 0; // 7dac20: mov edx, dword ptr [esp + 0x10a8]
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 7dac27: mov ecx, dword ptr [edx + 0x69]
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 7dac2a: mov edx, dword ptr [ecx + 0x38]
        R.ecx = (R.m.u32(((R.eax + 0xcb) | 0) >>> 0)) | 0; // 7dac2d: mov ecx, dword ptr [eax + 0xcb]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 7dac33: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 12; continue; } // 7dac35: jne 0x7dac60
        pc = 10; continue;
      case 10: // 7dac37
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7dac37: movsx ecx, bl
        R.esi = ((R.eax >>> 0)) | 0; // 7dac3a: mov esi, eax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7dac3c: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 7dac3f: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7dac42: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7dac44: sub edx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dac46: inc bl
        R.ecx = (0x35) | 0; // 7dac48: mov ecx, 0x35
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7dac4d: cmp bl, 0x14
        R.edi = (((R.esp + R.edx * 4 + 0x14) | 0)) | 0; // 7dac50: lea edi, [esp + edx*4 + 0x14]
        R.str('rep movsd'); // 7dac54: rep movsd dword ptr es:[edi], dword ptr [esi]
        if (!R.cL) { pc = 22; continue; } // 7dac56: jge 0x7dacdf
        pc = 11; continue;
      case 11: // 7dac5c
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7dac5c: mov esi, dword ptr [esp + 0x10]
        pc = 12; continue;
      case 12: // 7dac60
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7dac60: mov ecx, dword ptr [esi + 4]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7dac63: inc ebp
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 7dac64: movsx eax, word ptr [ecx]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7dac67: cmp ebp, eax
        if (R.cL) { pc = 8; continue; } // 7dac69: jl 0x7dac13
        pc = 13; continue;
      case 13: // 7dac6b
        pc = 22; continue; // 7dac6b: jmp 0x7dacdf
      case 14: // 7dac6d
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dac6d: mov eax, dword ptr [esi]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7dac6f: xor ebp, ebp
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7dac71: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7dac74: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dac77: mov ecx, dword ptr [esi]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7dac79: cmp word ptr [ecx], bp
        if (R.cLE) { pc = 24; continue; } // 7dac7c: jle 0x7dad0b
        pc = 15; continue;
      case 15: // 7dac82
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7dac82: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7dac87: test eax, eax
        if (R.zf) { pc = 22; continue; } // 7dac89: je 0x7dacdf
        pc = 16; continue;
      case 16: // 7dac8b
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10ac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dac8b: mov dl, byte ptr [esp + 0x10ac]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dac92: mov cl, byte ptr [eax + 0xca]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7dac98: cmp cl, dl
        if (!R.zf) { pc = 21; continue; } // 7dac9a: jne 0x7dacd5
        pc = 17; continue;
      case 17: // 7dac9c
        R.ecx = (R.m.u32(((R.esp + 0x10b0) | 0) >>> 0)) | 0; // 7dac9c: mov ecx, dword ptr [esp + 0x10b0]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7daca3: cmp ecx, -1
        if (R.zf) { pc = 19; continue; } // 7daca6: je 0x7dacb0
        pc = 18; continue;
      default: return pc;
    }
  }
}
function f_7dab90_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 18: // 7daca8
        R.sub(R.m.u32(((R.eax + 0xcf) | 0) >>> 0), (R.ecx >>> 0), 32); // 7daca8: cmp dword ptr [eax + 0xcf], ecx
        if (!R.zf) { pc = 21; continue; } // 7dacae: jne 0x7dacd5
        pc = 19; continue;
      case 19: // 7dacb0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7dacb0: movsx ecx, bl
        R.esi = ((R.eax >>> 0)) | 0; // 7dacb3: mov esi, eax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7dacb5: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 7dacb8: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7dacbb: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7dacbd: sub edx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dacbf: inc bl
        R.ecx = (0x35) | 0; // 7dacc1: mov ecx, 0x35
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7dacc6: cmp bl, 0x14
        R.edi = (((R.esp + R.edx * 4 + 0x14) | 0)) | 0; // 7dacc9: lea edi, [esp + edx*4 + 0x14]
        R.str('rep movsd'); // 7daccd: rep movsd dword ptr es:[edi], dword ptr [esi]
        if (!R.cL) { pc = 22; continue; } // 7daccf: jge 0x7dacdf
        pc = 20; continue;
      case 20: // 7dacd1
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7dacd1: mov esi, dword ptr [esp + 0x10]
        pc = 21; continue;
      case 21: // 7dacd5
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dacd5: mov ecx, dword ptr [esi]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7dacd7: inc ebp
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 7dacd8: movsx eax, word ptr [ecx]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7dacdb: cmp ebp, eax
        if (R.cL) { pc = 15; continue; } // 7dacdd: jl 0x7dac82
        pc = 22; continue;
      case 22: // 7dacdf
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7dacdf: test bl, bl
        if (R.zf) { pc = 24; continue; } // 7dace1: je 0x7dad0b
        pc = 23; continue;
      case 23: // 7dace3
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7dace3: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 7dace6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7dace7: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7dacec: lea ecx, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7dacef: add esp, 4
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7dacf2: lea edx, [ecx + ecx*8]
        R.edi = (R.pop()) | 0; // 7dacf5: pop edi
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7dacf6: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7dacf8: sub edx, eax
        R.esi = (R.pop()) | 0; // 7dacfa: pop esi
        R.ebp = (R.pop()) | 0; // 7dacfb: pop ebp
        R.ebx = (R.pop()) | 0; // 7dacfc: pop ebx
        R.eax = (((R.m.u16(((R.esp + R.edx * 4 + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 7dacfd: movsx eax, word ptr [esp + edx*4 + 4]
        R.esp = (R.add((R.esp >>> 0), 0x1094, 32)) | 0; // 7dad02: add esp, 0x1094
        R.rv = R.ret(3); return -1; // 7dad08: ret 0xc
      case 24: // 7dad0b
        R.edi = (R.pop()) | 0; // 7dad0b: pop edi
        R.esi = (R.pop()) | 0; // 7dad0c: pop esi
        R.ebp = (R.pop()) | 0; // 7dad0d: pop ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7dad0e: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 7dad11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1094, 32)) | 0; // 7dad12: add esp, 0x1094
        R.rv = R.ret(3); return -1; // 7dad18: ret 0xc
      default: return pc;
    }
  }
}
export function f_7dab90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 25) throw new Error(`f_7dab90: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7dab90_0(R, pc); break;
      case 1: np = f_7dab90_1(R, pc); break;
      case 2: np = f_7dab90_2(R, pc); break;
      default: throw new Error(`f_7dab90: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7dab90: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7dab90.shared = true;
