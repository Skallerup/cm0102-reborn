// 0x72bbf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { ROT } from './x86';

const RO_72bd2c_1u = [0x0, 0x1, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0xb8, 0x28, 0x15, 0x0, 0x0, 0xe8, 0xb6, 0x98, 0x21, 0x0, 0x8b, 0x84, 0x24, 0x30, 0x15, 0x0, 0x0, 0x53, 0x55, 0x56, 0x8b, 0xb4, 0x24, 0x38, 0x15, 0x0, 0x0, 0x57, 0x85, 0xc0, 0x6a, 0x0, 0x8b, 0xce, 0xf, 0x84, 0x92, 0x2, 0x0, 0x0, 0xe8, 0xb3, 0x9a, 0x5, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0x8b, 0xd8, 0xe8, 0xa8, 0x9a, 0x5, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x8b, 0xe8, 0xe8, 0x9d, 0x9a, 0x5, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x14, 0xe8, 0x90, 0x9a, 0x5, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x1c, 0xe8, 0x83, 0x9a, 0x5, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xf8, 0xe8, 0x78, 0x9a, 0x5, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x20, 0xe8, 0x6b, 0x9a, 0x5, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0xe8, 0x62, 0x9a, 0x5, 0x0, 0x8b, 0xd, 0xb4, 0x23, 0xae, 0x0, 0x89, 0x44, 0x24, 0x14, 0x8d, 0x4, 0xff, 0x3, 0xcf, 0xc1, 0xe0, 0x4, 0x3, 0xc7, 0x53, 0x6a, 0x1, 0x8d, 0x54, 0x24, 0x28, 0x8d, 0x34, 0x81, 0x8b, 0x44, 0x24, 0x20, 0x8b, 0x4c, 0x24, 0x18, 0x68, 0x90, 0x1, 0x0, 0x0, 0x52, 0x50, 0x51, 0x55, 0xe8, 0x3e, 0x23, 0xe1, 0xff, 0x8b, 0x44, 0x24, 0x38, 0x83, 0xc4, 0x1c, 0x83, 0xf8, 0x78, 0xf, 0x87, 0x70, 0x1, 0x0, 0x0, 0x33, 0xd2, 0x8a, 0x90, 0x74, 0xc1, 0x72, 0x0, 0xff, 0x24, 0x95, 0x40, 0xc1, 0x72, 0x0, 0x8d, 0x44, 0x24, 0x20, 0x8d, 0x8c, 0x24, 0xb0, 0x1, 0x0, 0x0];

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x72bbf0, 0x72bc1c, 0x72bc27, 0x72bc36, 0x72bc8a, 0x72bc90, 0x72bc92, 0x72bcd1, 0x72bce0, 0x72bcec, 0x72bcee, 0x72bd0b]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);
function f_72bbf0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 72bbf0
        R.eax = (0) | 0; // 72bbf0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 72bbf6: push -1
        R.push(0x95d65b); // 72bbf8: push 0x95d65b
        R.push((R.eax >>> 0)); // 72bbfd: push eax
        /* fs */ // 72bbfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 72bc05: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 72bc0b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 72bc0c: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72bc13: test esi, esi
        R.push((R.edi >>> 0)); // 72bc15: push edi
        if (R.zf) { pc = 11; continue; } // 72bc16: je 0x72bd0b
        pc = 1; continue;
      case 1: // 72bc1c
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 72bc1c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72bc1f: test eax, eax
        if (R.zf) { pc = 11; continue; } // 72bc21: je 0x72bd0b
        pc = 2; continue;
      case 2: // 72bc27
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 72bc27: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72bc2e: test edi, edi
        if (R.zf) { pc = 11; continue; } // 72bc30: je 0x72bd0b
        pc = 3; continue;
      case 3: // 72bc36
        R.push(0x0); // 72bc36: push 0
        R.push(0xbdb); // 72bc38: push 0xbdb
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bc3d: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 72bc41: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 72bc46: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 72bc48: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 72bc4c: push eax
        R.push(0x0); // 72bc4d: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 72bc4f: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bc5a: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 72bc5f: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 72bc62: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 72bc65: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 72bc69: push edx
        R.push(0x1); // 72bc6a: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bc6c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 72bc71: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 72bc74: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 72bc77: push ecx
        R.push(0x2); // 72bc78: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bc7a: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bc7e: call 0x785790
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 72bc83: mov esi, dword ptr [esi + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 72bc86: test esi, esi
        if (R.zf) { pc = 5; continue; } // 72bc88: je 0x72bc90
        pc = 4; continue;
      case 4: // 72bc8a
        R.edx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 72bc8a: mov edx, dword ptr [esi + 0x33]
        R.push((R.edx >>> 0)); // 72bc8d: push edx
        pc = 6; continue; // 72bc8e: jmp 0x72bc92
      case 5: // 72bc90
        R.push(0xffffffff); // 72bc90: push -1
        pc = 6; continue;
      default: return pc;
    }
  }
}
function f_72bbf0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 6: // 72bc92
        R.push(0x3); // 72bc92: push 3
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bc94: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bc98: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72bc9d: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 72bc9f: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 72bca3: push eax
        R.push(0x4); // 72bca4: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bca6: call 0x785790
        R.esi = (((R.m.u16(((R.esp + 0x100) | 0) >>> 0)) << 16 >> 16)) | 0; // 72bcab: movsx esi, word ptr [esp + 0x100]
        R.push((R.esi >>> 0)); // 72bcb3: push esi
        R.push(0x5); // 72bcb4: push 5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bcb6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bcba: call 0x785790
        R.push(0x0); // 72bcbf: push 0
        R.push(0x6); // 72bcc1: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bcc3: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bcc7: call 0x785790
        R.sub((R.esi >>> 0), 0x23, 32); // 72bccc: cmp esi, 0x23
        if (!R.cBE) { pc = 9; continue; } // 72bccf: ja 0x72bcec
        pc = 7; continue;
      case 7: // 72bcd1
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72bcd1: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_72bd2c_1u, 0x72bd2c, 1, ((R.esi + 0x72bd2c) | 0))) & 0xff) << 0)) | 0; // 72bcd3: mov cl, byte ptr [esi + 0x72bd2c]
        pc = [8, 9][R.ecx >>> 0] ?? -2; continue; // 72bcd9: jmp dword ptr [ecx*4 + 0x72bd24]
      case 8: // 72bce0
        R.push(0x4); // 72bce0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 72bce2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72bce7: add esp, 4
        pc = 10; continue; // 72bcea: jmp 0x72bcee
      case 9: // 72bcec
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72bcec: xor eax, eax
        pc = 10; continue;
      case 10: // 72bcee
        R.push((R.eax >>> 0)); // 72bcee: push eax
        R.push(0x7); // 72bcef: push 7
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 72bcf1: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 72bcf5: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 72bcfa: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 72bd00: lea edx, [esp + 8]
        R.push((R.edi >>> 0)); // 72bd04: push edi
        R.push((R.edx >>> 0)); // 72bd05: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 72bd06: call 0x7861e0
        pc = 11; continue;
      case 11: // 72bd0b
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 72bd0b: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 72bd12: pop edi
        R.esi = (R.pop()) | 0; // 72bd13: pop esi
        /* fs */ // 72bd14: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 72bd1b: add esp, 0xec
        R.rv = R.ret(3); return -1; // 72bd21: ret 0xc
      default: return pc;
    }
  }
}
export function f_72bbf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 12) throw new Error(`f_72bbf0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_72bbf0_0(R, pc); break;
      case 1: np = f_72bbf0_1(R, pc); break;
      default: throw new Error(`f_72bbf0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_72bbf0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_72bbf0.shared = true;
