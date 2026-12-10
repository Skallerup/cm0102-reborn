// 0x8b2be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8b4b20=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_8b33cc_1u = [0x0, 0x1, 0x5, 0x2, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0xf8, 0x32, 0x8b, 0x0, 0xb, 0x33, 0x8b, 0x0, 0x1e, 0x33, 0x8b, 0x0, 0x2a, 0x33, 0x8b, 0x0, 0x36, 0x33, 0x8b, 0x0, 0x9f, 0x33, 0x8b, 0x0, 0x0, 0x1, 0x5, 0x2, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0xd4, 0x2, 0x0, 0x0, 0x55, 0x8b, 0xac, 0x24, 0xdc, 0x2, 0x0, 0x0, 0x85, 0xed, 0x89, 0x4c, 0x24, 0x8, 0x75, 0x66, 0x8d, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x10, 0x50, 0x51, 0x55, 0x55, 0x68, 0xd0, 0xcc, 0xa8, 0x0, 0xe8, 0xc0, 0x18, 0x9, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x94, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x44, 0x24, 0x10, 0x68, 0xc9, 0x5, 0x0, 0x0, 0x52, 0x50, 0xe8, 0xd7, 0x9c, 0x5, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x36, 0x18, 0x9, 0x0, 0x55, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0x17, 0x4e, 0xd3, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x2d, 0x34, 0x7a, 0xb6, 0x0, 0x5d, 0x81, 0xc4, 0xd4, 0x2, 0x0, 0x0, 0xc2, 0x8, 0x0, 0x56, 0x57, 0x6a, 0x1, 0x6a, 0x0, 0x55, 0xe8, 0xb8, 0xd5, 0xc8, 0xff, 0x8d, 0x8c, 0x24, 0x24, 0x2, 0x0, 0x0, 0x6a, 0x0, 0x51, 0x55, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0xe4, 0xea, 0xc8, 0xff, 0x8b, 0xb4, 0x24, 0x0, 0x3, 0x0, 0x0, 0x83, 0xc4, 0x18, 0x8d, 0xbc, 0x24, 0x18, 0x2, 0x0, 0x0, 0xc7, 0x44, 0x24, 0xc, 0x32, 0x0, 0x0, 0x0, 0x8b, 0x7, 0x85, 0xc0, 0x74, 0x7a, 0x8b];
const RO_8b33f4_1u = [0x0, 0x1, 0x5, 0x2, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0xd4, 0x2, 0x0, 0x0, 0x55, 0x8b, 0xac, 0x24, 0xdc, 0x2, 0x0, 0x0, 0x85, 0xed, 0x89, 0x4c, 0x24, 0x8, 0x75, 0x66, 0x8d, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x10, 0x50, 0x51, 0x55, 0x55, 0x68, 0xd0, 0xcc, 0xa8, 0x0, 0xe8, 0xc0, 0x18, 0x9, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x94, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x44, 0x24, 0x10, 0x68, 0xc9, 0x5, 0x0, 0x0, 0x52, 0x50, 0xe8, 0xd7, 0x9c, 0x5, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x36, 0x18, 0x9, 0x0, 0x55, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0x17, 0x4e, 0xd3, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x2d, 0x34, 0x7a, 0xb6, 0x0, 0x5d, 0x81, 0xc4, 0xd4, 0x2, 0x0, 0x0, 0xc2, 0x8, 0x0, 0x56, 0x57, 0x6a, 0x1, 0x6a, 0x0, 0x55, 0xe8, 0xb8, 0xd5, 0xc8, 0xff, 0x8d, 0x8c, 0x24, 0x24, 0x2, 0x0, 0x0, 0x6a, 0x0, 0x51, 0x55, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0xe4, 0xea, 0xc8, 0xff, 0x8b, 0xb4, 0x24, 0x0, 0x3, 0x0, 0x0, 0x83, 0xc4, 0x18, 0x8d, 0xbc, 0x24, 0x18, 0x2, 0x0, 0x0, 0xc7, 0x44, 0x24, 0xc, 0x32, 0x0, 0x0, 0x0, 0x8b, 0x7, 0x85, 0xc0, 0x74, 0x7a, 0x8b, 0x10, 0x8b, 0xd, 0x64, 0x23, 0xae, 0x0, 0x3b, 0xd1, 0x7d, 0x6e, 0x8b, 0x48, 0x61, 0x85, 0xc9, 0xf, 0x85, 0x8a, 0x0, 0x0, 0x0, 0x8d, 0x44, 0x24, 0x18, 0x8d, 0x8c, 0x24, 0x18, 0x1, 0x0, 0x0, 0x50, 0x51, 0x6a, 0x0, 0x6a, 0x0, 0x68];

export function f_8b2be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b2be0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b2be0:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 8b2be0: sub esp, 0x20c
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8b2be6: mov eax, dword ptr [esp + 0x210]
        R.push((R.ebx >>> 0)); // 8b2bed: push ebx
        R.push((R.esi >>> 0)); // 8b2bee: push esi
        R.push((R.edi >>> 0)); // 8b2bef: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8b2bf0: xor edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8b2bf2: mov dword ptr [esp + 0x10], ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8b2bf6: cmp eax, edi
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 8b2bf8: mov byte ptr [esp + 0xf], 0
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 8b2bfd: mov byte ptr [esp + 0xe], 0
        if (!R.zf) { pc = 0x8b2c34; continue; } // 8b2c02: jne 0x8b2c34
        pc = 0x8b2c04; continue;
      case 0x8b2c04:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8b2c04: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8b2c08: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 8b2c0f: push eax
        R.push((R.ecx >>> 0)); // 8b2c10: push ecx
        R.push((R.edi >>> 0)); // 8b2c11: push edi
        R.push((R.edi >>> 0)); // 8b2c12: push edi
        R.push(0xa8ccd0); // 8b2c13: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b2c18: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b2c1d: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8b2c20: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 8b2c24: lea eax, [esp + 0x118]
        R.push(0x4b3); // 8b2c2b: push 0x4b3
        R.push((R.edx >>> 0)); // 8b2c30: push edx
        R.push((R.eax >>> 0)); // 8b2c31: push eax
        pc = 0x8b2c69; continue; // 8b2c32: jmp 0x8b2c69
      case 0x8b2c34:
        R.esi = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8b2c34: mov esi, dword ptr [eax + 0x61]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 8b2c37: cmp esi, edi
        if (!R.zf) { pc = 0x8b2ca3; continue; } // 8b2c39: jne 0x8b2ca3
        pc = 0x8b2c3b; continue;
      case 0x8b2c3b:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8b2c3b: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8b2c42: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 8b2c46: push ecx
        R.push((R.edx >>> 0)); // 8b2c47: push edx
        R.push((R.edi >>> 0)); // 8b2c48: push edi
        R.push((R.edi >>> 0)); // 8b2c49: push edi
        R.push(0xa8ccd0); // 8b2c4a: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b2c4f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b2c54: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 8b2c57: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8b2c5e: lea ecx, [esp + 0x18]
        R.push(0x4ba); // 8b2c62: push 0x4ba
        R.push((R.eax >>> 0)); // 8b2c67: push eax
        R.push((R.ecx >>> 0)); // 8b2c68: push ecx
        pc = 0x8b2c69; continue;
      case 0x8b2c69:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b2c69: call 0x90d130
        R.push((R.eax >>> 0)); // 8b2c6e: push eax
        R.push(0x9870e8); // 8b2c6f: push 0x9870e8
        R.push(0xae24d0); // 8b2c74: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b2c79: call 0x944c9f
        R.push((R.edi >>> 0)); // 8b2c7e: push edi
        R.push(0xae24d0); // 8b2c7f: push 0xae24d0
        R.push(0x9870e0); // 8b2c84: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b2c89: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b2c8e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8b2c91: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 8b2c97: pop edi
        R.esi = (R.pop()) | 0; // 8b2c98: pop esi
        R.ebx = (R.pop()) | 0; // 8b2c99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 8b2c9a: add esp, 0x20c
        return R.ret(2); // 8b2ca0: ret 8
      case 0x8b2ca3:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b2ca3: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b2ca5: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8b2caa: cmp edx, eax
        if (!R.cL) { pc = 0x8b33a8; continue; } // 8b2cac: jge 0x8b33a8
        pc = 0x8b2cb2; continue;
      case 0x8b2cb2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8b2cb2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx + 0x651d) | 0) >>> 0)) | 0; // 8b2cb4: mov ecx, dword ptr [ecx + 0x651d]
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8b2cba: mov ebx, dword ptr [esp + 0x220]
        R.push((R.ebp >>> 0)); // 8b2cc1: push ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2cc2: lea eax, [eax + eax*2]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 8b2cc5: lea ebp, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2cc8: mov al, byte ptr [ebx + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b2ccb: test al, al
        if (R.zf) { pc = 0x8b2e2b; continue; } // 8b2ccd: je 0x8b2e2b
        pc = 0x8b2cd3; continue;
      case 0x8b2cd3:
        R.edi = (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2cd3: movsx edi, byte ptr [ebp + 4]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2cd7: movsx eax, al
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 8b2cda: sar edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b2cdd: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2cdf: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2ce0: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8b2ce2: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8b2ce4: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2ce6: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2ce7: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 8b2ce9: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b2ceb: sar eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2ced: sub cl, al
        if (R.zf) { pc = 0x8b2e14; continue; } // 8b2cef: je 0x8b2e14
        pc = 0x8b2cf5; continue;
      case 0x8b2cf5:
        R.eax = (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2cf5: movsx eax, byte ptr [esi + 0x22]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2cf9: movsx edx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2cfc: add eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 8b2cfe: cmp eax, 1
        if (!R.cL) { pc = 0x8b2d0a; continue; } // 8b2d01: jge 0x8b2d0a
        pc = 0x8b2d03; continue;
      case 0x8b2d03:
        R.eax = (0x1) | 0; // 8b2d03: mov eax, 1
        pc = 0x8b2d14; continue; // 8b2d08: jmp 0x8b2d14
      case 0x8b2d0a:
        R.sub((R.eax >>> 0), 0x14, 32); // 8b2d0a: cmp eax, 0x14
        if (R.cLE) { pc = 0x8b2d14; continue; } // 8b2d0d: jle 0x8b2d14
        pc = 0x8b2d0f; continue;
      case 0x8b2d0f:
        R.eax = (0x14) | 0; // 8b2d0f: mov eax, 0x14
        pc = 0x8b2d14; continue;
      case 0x8b2d14:
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2d14: mov byte ptr [esi + 0x22], al
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 8b2d17: lea eax, [edx + edx*2]
        R.ecx = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2d1a: movsx ecx, byte ptr [esi + 0x23]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8b2d1e: shl eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2d20: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2d22: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2d2e; continue; } // 8b2d25: jge 0x8b2d2e
        pc = 0x8b2d27; continue;
      case 0x8b2d27:
        R.ecx = (0xffffff83) | 0; // 8b2d27: mov ecx, 0xffffff83
        pc = 0x8b2d38; continue; // 8b2d2c: jmp 0x8b2d38
      case 0x8b2d2e:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2d2e: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2d38; continue; } // 8b2d31: jle 0x8b2d38
        pc = 0x8b2d33; continue;
      case 0x8b2d33:
        R.ecx = (0x7d) | 0; // 8b2d33: mov ecx, 0x7d
        pc = 0x8b2d38; continue;
      case 0x8b2d38:
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2d38: mov byte ptr [esi + 0x23], cl
        R.ecx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2d3b: movsx ecx, byte ptr [esi + 0x26]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2d3f: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2d41: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2d4d; continue; } // 8b2d44: jge 0x8b2d4d
        pc = 0x8b2d46; continue;
      case 0x8b2d46:
        R.ecx = (0xffffff83) | 0; // 8b2d46: mov ecx, 0xffffff83
        pc = 0x8b2d57; continue; // 8b2d4b: jmp 0x8b2d57
      case 0x8b2d4d:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2d4d: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2d57; continue; } // 8b2d50: jle 0x8b2d57
        pc = 0x8b2d52; continue;
      case 0x8b2d52:
        R.ecx = (0x7d) | 0; // 8b2d52: mov ecx, 0x7d
        pc = 0x8b2d57; continue;
      case 0x8b2d57:
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2d57: mov byte ptr [esi + 0x26], cl
        R.ecx = (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2d5a: movsx ecx, byte ptr [esi + 0x29]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2d5e: add ecx, edx
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2d60: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2d6c; continue; } // 8b2d63: jge 0x8b2d6c
        pc = 0x8b2d65; continue;
      case 0x8b2d65:
        R.ecx = (0x1) | 0; // 8b2d65: mov ecx, 1
        pc = 0x8b2d76; continue; // 8b2d6a: jmp 0x8b2d76
      case 0x8b2d6c:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2d6c: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2d76; continue; } // 8b2d6f: jle 0x8b2d76
        pc = 0x8b2d71; continue;
      case 0x8b2d71:
        R.ecx = (0x14) | 0; // 8b2d71: mov ecx, 0x14
        pc = 0x8b2d76; continue;
      case 0x8b2d76:
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2d76: mov byte ptr [esi + 0x29], cl
        R.ecx = (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2d79: movsx ecx, byte ptr [esi + 0x2b]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2d7d: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2d7f: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2d8b; continue; } // 8b2d82: jge 0x8b2d8b
        pc = 0x8b2d84; continue;
      case 0x8b2d84:
        R.ecx = (0xffffff83) | 0; // 8b2d84: mov ecx, 0xffffff83
        pc = 0x8b2d95; continue; // 8b2d89: jmp 0x8b2d95
      case 0x8b2d8b:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2d8b: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2d95; continue; } // 8b2d8e: jle 0x8b2d95
        pc = 0x8b2d90; continue;
      case 0x8b2d90:
        R.ecx = (0x7d) | 0; // 8b2d90: mov ecx, 0x7d
        pc = 0x8b2d95; continue;
      case 0x8b2d95:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2d95: mov byte ptr [esi + 0x2b], cl
        R.ecx = (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2d98: movsx ecx, byte ptr [esi + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2d9c: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2d9e: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2daa; continue; } // 8b2da1: jge 0x8b2daa
        pc = 0x8b2da3; continue;
      case 0x8b2da3:
        R.ecx = (0xffffff83) | 0; // 8b2da3: mov ecx, 0xffffff83
        pc = 0x8b2db4; continue; // 8b2da8: jmp 0x8b2db4
      case 0x8b2daa:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2daa: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2db4; continue; } // 8b2dad: jle 0x8b2db4
        pc = 0x8b2daf; continue;
      case 0x8b2daf:
        R.ecx = (0x7d) | 0; // 8b2daf: mov ecx, 0x7d
        pc = 0x8b2db4; continue;
      case 0x8b2db4:
        R.m.w8(((R.esi + 0x37) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2db4: mov byte ptr [esi + 0x37], cl
        R.ecx = (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2db7: movsx ecx, byte ptr [esi + 0x3e]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2dbb: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2dbd: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2dc9; continue; } // 8b2dc0: jge 0x8b2dc9
        pc = 0x8b2dc2; continue;
      case 0x8b2dc2:
        R.ecx = (0xffffff83) | 0; // 8b2dc2: mov ecx, 0xffffff83
        pc = 0x8b2dd3; continue; // 8b2dc7: jmp 0x8b2dd3
      case 0x8b2dc9:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2dc9: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2dd3; continue; } // 8b2dcc: jle 0x8b2dd3
        pc = 0x8b2dce; continue;
      case 0x8b2dce:
        R.ecx = (0x7d) | 0; // 8b2dce: mov ecx, 0x7d
        pc = 0x8b2dd3; continue;
      case 0x8b2dd3:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2dd3: mov byte ptr [esi + 0x3e], cl
        R.ecx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2dd6: movsx ecx, byte ptr [esi + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2dda: add ecx, edx
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2ddc: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2de8; continue; } // 8b2ddf: jge 0x8b2de8
        pc = 0x8b2de1; continue;
      case 0x8b2de1:
        R.ecx = (0x1) | 0; // 8b2de1: mov ecx, 1
        pc = 0x8b2df2; continue; // 8b2de6: jmp 0x8b2df2
      case 0x8b2de8:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2de8: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2df2; continue; } // 8b2deb: jle 0x8b2df2
        pc = 0x8b2ded; continue;
      case 0x8b2ded:
        R.ecx = (0x14) | 0; // 8b2ded: mov ecx, 0x14
        pc = 0x8b2df2; continue;
      case 0x8b2df2:
        R.edx = (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2df2: movsx edx, byte ptr [esi + 0x41]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2df6: add eax, edx
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2df8: mov byte ptr [esi + 0x40], cl
        R.sub((R.eax >>> 0), 0xffffff83, 32); // 8b2dfb: cmp eax, -0x7d
        if (!R.cL) { pc = 0x8b2e07; continue; } // 8b2dfe: jge 0x8b2e07
        pc = 0x8b2e00; continue;
      case 0x8b2e00:
        R.eax = (0xffffff83) | 0; // 8b2e00: mov eax, 0xffffff83
        pc = 0x8b2e11; continue; // 8b2e05: jmp 0x8b2e11
      case 0x8b2e07:
        R.sub((R.eax >>> 0), 0x7d, 32); // 8b2e07: cmp eax, 0x7d
        if (R.cLE) { pc = 0x8b2e11; continue; } // 8b2e0a: jle 0x8b2e11
        pc = 0x8b2e0c; continue;
      case 0x8b2e0c:
        R.eax = (0x7d) | 0; // 8b2e0c: mov eax, 0x7d
        pc = 0x8b2e11; continue;
      case 0x8b2e11:
        R.m.w8(((R.esi + 0x41) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2e11: mov byte ptr [esi + 0x41], al
        pc = 0x8b2e14; continue;
      case 0x8b2e14:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2e14: mov al, byte ptr [ebp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2e17: mov dl, byte ptr [ebx + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b2e1a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8b2e1c: and al, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 8b2e1e: and cl, 0xf0
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b2e21: shl dl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2e24: add cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2e26: xor cl, al
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2e28: mov byte ptr [ebp + 4], cl
        pc = 0x8b2e2b; continue;
      case 0x8b2e2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2e2b: mov al, byte ptr [ebx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b2e2d: test al, al
        if (R.zf) { pc = 0x8b2f77; continue; } // 8b2e2f: je 0x8b2f77
        pc = 0x8b2e35; continue;
      case 0x8b2e35:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2e35: mov cl, byte ptr [ebp + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b2e38: shl cl, 4
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2e3b: movsx edi, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2e3e: movsx eax, al
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 8b2e41: sar edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b2e44: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2e46: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2e47: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8b2e49: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8b2e4b: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2e4d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2e4e: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 8b2e50: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b2e52: sar eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2e54: sub cl, al
        if (R.zf) { pc = 0x8b2f5e; continue; } // 8b2e56: je 0x8b2f5e
        pc = 0x8b2e5c; continue;
      case 0x8b2e5c:
        R.edx = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2e5c: movsx edx, byte ptr [esi + 0x1b]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2e60: movsx eax, cl
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8b2e63: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2e66: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2e72; continue; } // 8b2e69: jge 0x8b2e72
        pc = 0x8b2e6b; continue;
      case 0x8b2e6b:
        R.ecx = (0x1) | 0; // 8b2e6b: mov ecx, 1
        pc = 0x8b2e7c; continue; // 8b2e70: jmp 0x8b2e7c
      case 0x8b2e72:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2e72: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2e7c; continue; } // 8b2e75: jle 0x8b2e7c
        pc = 0x8b2e77; continue;
      case 0x8b2e77:
        R.ecx = (0x14) | 0; // 8b2e77: mov ecx, 0x14
        pc = 0x8b2e7c; continue;
      case 0x8b2e7c:
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2e7c: mov byte ptr [esi + 0x1b], cl
        R.ecx = (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2e7f: movsx ecx, byte ptr [esi + 0x1d]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2e83: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2e85: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2e91; continue; } // 8b2e88: jge 0x8b2e91
        pc = 0x8b2e8a; continue;
      case 0x8b2e8a:
        R.ecx = (0x1) | 0; // 8b2e8a: mov ecx, 1
        pc = 0x8b2e9b; continue; // 8b2e8f: jmp 0x8b2e9b
      case 0x8b2e91:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2e91: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2e9b; continue; } // 8b2e94: jle 0x8b2e9b
        pc = 0x8b2e96; continue;
      case 0x8b2e96:
        R.ecx = (0x14) | 0; // 8b2e96: mov ecx, 0x14
        pc = 0x8b2e9b; continue;
      case 0x8b2e9b:
        R.edx = (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2e9b: movsx edx, byte ptr [esi + 0x2e]
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2e9f: mov byte ptr [esi + 0x1d], cl
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8b2ea2: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2ea5: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2eb1; continue; } // 8b2ea8: jge 0x8b2eb1
        pc = 0x8b2eaa; continue;
      case 0x8b2eaa:
        R.ecx = (0x1) | 0; // 8b2eaa: mov ecx, 1
        pc = 0x8b2ebb; continue; // 8b2eaf: jmp 0x8b2ebb
      case 0x8b2eb1:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2eb1: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2ebb; continue; } // 8b2eb4: jle 0x8b2ebb
        pc = 0x8b2eb6; continue;
      case 0x8b2eb6:
        R.ecx = (0x14) | 0; // 8b2eb6: mov ecx, 0x14
        pc = 0x8b2ebb; continue;
      case 0x8b2ebb:
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2ebb: mov byte ptr [esi + 0x2e], cl
        R.ecx = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2ebe: movsx ecx, byte ptr [esi + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2ec2: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2ec4: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2ed0; continue; } // 8b2ec7: jge 0x8b2ed0
        pc = 0x8b2ec9; continue;
      case 0x8b2ec9:
        R.ecx = (0x1) | 0; // 8b2ec9: mov ecx, 1
        pc = 0x8b2eda; continue; // 8b2ece: jmp 0x8b2eda
      case 0x8b2ed0:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2ed0: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2eda; continue; } // 8b2ed3: jle 0x8b2eda
        pc = 0x8b2ed5; continue;
      case 0x8b2ed5:
        R.ecx = (0x14) | 0; // 8b2ed5: mov ecx, 0x14
        pc = 0x8b2eda; continue;
      case 0x8b2eda:
        R.edx = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2eda: movsx edx, byte ptr [esi + 0x36]
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2ede: mov byte ptr [esi + 0x34], cl
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8b2ee1: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2ee4: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2ef0; continue; } // 8b2ee7: jge 0x8b2ef0
        pc = 0x8b2ee9; continue;
      case 0x8b2ee9:
        R.ecx = (0x1) | 0; // 8b2ee9: mov ecx, 1
        pc = 0x8b2efa; continue; // 8b2eee: jmp 0x8b2efa
      case 0x8b2ef0:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2ef0: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2efa; continue; } // 8b2ef3: jle 0x8b2efa
        pc = 0x8b2ef5; continue;
      case 0x8b2ef5:
        R.ecx = (0x14) | 0; // 8b2ef5: mov ecx, 0x14
        pc = 0x8b2efa; continue;
      case 0x8b2efa:
        R.edx = (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2efa: movsx edx, byte ptr [esi + 0x3a]
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2efe: mov byte ptr [esi + 0x36], cl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2f01: lea ecx, [eax + eax*2]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 8b2f04: lea ecx, [edx + ecx*2]
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2f07: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2f13; continue; } // 8b2f0a: jge 0x8b2f13
        pc = 0x8b2f0c; continue;
      case 0x8b2f0c:
        R.ecx = (0xffffff83) | 0; // 8b2f0c: mov ecx, 0xffffff83
        pc = 0x8b2f1d; continue; // 8b2f11: jmp 0x8b2f1d
      case 0x8b2f13:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2f13: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2f1d; continue; } // 8b2f16: jle 0x8b2f1d
        pc = 0x8b2f18; continue;
      case 0x8b2f18:
        R.ecx = (0x7d) | 0; // 8b2f18: mov ecx, 0x7d
        pc = 0x8b2f1d; continue;
      case 0x8b2f1d:
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2f1d: mov byte ptr [esi + 0x3a], cl
        R.ecx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2f20: movsx ecx, byte ptr [esi + 0x3c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2f24: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b2f26: cmp ecx, 1
        if (!R.cL) { pc = 0x8b2f32; continue; } // 8b2f29: jge 0x8b2f32
        pc = 0x8b2f2b; continue;
      case 0x8b2f2b:
        R.ecx = (0x1) | 0; // 8b2f2b: mov ecx, 1
        pc = 0x8b2f3c; continue; // 8b2f30: jmp 0x8b2f3c
      case 0x8b2f32:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b2f32: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b2f3c; continue; } // 8b2f35: jle 0x8b2f3c
        pc = 0x8b2f37; continue;
      case 0x8b2f37:
        R.ecx = (0x14) | 0; // 8b2f37: mov ecx, 0x14
        pc = 0x8b2f3c; continue;
      case 0x8b2f3c:
        R.edx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2f3c: movsx edx, byte ptr [esi + 0x3d]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2f40: add eax, edx
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2f42: mov byte ptr [esi + 0x3c], cl
        R.sub((R.eax >>> 0), 0x1, 32); // 8b2f45: cmp eax, 1
        if (!R.cL) { pc = 0x8b2f51; continue; } // 8b2f48: jge 0x8b2f51
        pc = 0x8b2f4a; continue;
      case 0x8b2f4a:
        R.eax = (0x1) | 0; // 8b2f4a: mov eax, 1
        pc = 0x8b2f5b; continue; // 8b2f4f: jmp 0x8b2f5b
      case 0x8b2f51:
        R.sub((R.eax >>> 0), 0x14, 32); // 8b2f51: cmp eax, 0x14
        if (R.cLE) { pc = 0x8b2f5b; continue; } // 8b2f54: jle 0x8b2f5b
        pc = 0x8b2f56; continue;
      case 0x8b2f56:
        R.eax = (0x14) | 0; // 8b2f56: mov eax, 0x14
        pc = 0x8b2f5b; continue;
      case 0x8b2f5b:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2f5b: mov byte ptr [esi + 0x3d], al
        pc = 0x8b2f5e; continue;
      case 0x8b2f5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2f5e: mov al, byte ptr [ebp + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2f61: mov dl, byte ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b2f63: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b2f65: shl cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b2f68: sar cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2f6b: add cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2f6d: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8b2f6f: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2f72: xor cl, al
        R.m.w8(((R.ebp + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2f74: mov byte ptr [ebp + 3], cl
        pc = 0x8b2f77; continue;
      case 0x8b2f77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2f77: mov al, byte ptr [ebx + 2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b2f7a: test al, al
        if (R.zf) { pc = 0x8b3025; continue; } // 8b2f7c: je 0x8b3025
        pc = 0x8b2f82; continue;
      case 0x8b2f82:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2f82: mov dl, byte ptr [ebp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b2f85: shl dl, 4
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2f88: movsx edi, dl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2f8b: movsx eax, al
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 8b2f8e: sar edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b2f91: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2f93: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2f94: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8b2f96: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8b2f98: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b2f9a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2f9b: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 8b2f9d: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b2f9f: sar eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b2fa1: sub cl, al
        if (R.zf) { pc = 0x8b300b; continue; } // 8b2fa3: je 0x8b300b
        pc = 0x8b2fa5; continue;
      case 0x8b2fa5:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2fa5: movsx eax, cl
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2fa8: movsx ecx, byte ptr [esi + 0x27]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b2fac: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8b2faf: shl eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b2fb1: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2fb3: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2fbf; continue; } // 8b2fb6: jge 0x8b2fbf
        pc = 0x8b2fb8; continue;
      case 0x8b2fb8:
        R.ecx = (0xffffff83) | 0; // 8b2fb8: mov ecx, 0xffffff83
        pc = 0x8b2fc9; continue; // 8b2fbd: jmp 0x8b2fc9
      case 0x8b2fbf:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2fbf: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2fc9; continue; } // 8b2fc2: jle 0x8b2fc9
        pc = 0x8b2fc4; continue;
      case 0x8b2fc4:
        R.ecx = (0x7d) | 0; // 8b2fc4: mov ecx, 0x7d
        pc = 0x8b2fc9; continue;
      case 0x8b2fc9:
        R.edx = (((R.m.u8(((R.esi + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2fc9: movsx edx, byte ptr [esi + 0x31]
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2fcd: mov byte ptr [esi + 0x27], cl
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8b2fd0: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b2fd3: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b2fdf; continue; } // 8b2fd6: jge 0x8b2fdf
        pc = 0x8b2fd8; continue;
      case 0x8b2fd8:
        R.ecx = (0xffffff83) | 0; // 8b2fd8: mov ecx, 0xffffff83
        pc = 0x8b2fe9; continue; // 8b2fdd: jmp 0x8b2fe9
      case 0x8b2fdf:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b2fdf: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b2fe9; continue; } // 8b2fe2: jle 0x8b2fe9
        pc = 0x8b2fe4; continue;
      case 0x8b2fe4:
        R.ecx = (0x7d) | 0; // 8b2fe4: mov ecx, 0x7d
        pc = 0x8b2fe9; continue;
      case 0x8b2fe9:
        R.m.w8(((R.esi + 0x31) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b2fe9: mov byte ptr [esi + 0x31], cl
        R.ecx = (((R.m.u8(((R.esi + 0x38) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b2fec: movsx ecx, byte ptr [esi + 0x38]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b2ff0: add eax, ecx
        R.sub((R.eax >>> 0), 0xffffff83, 32); // 8b2ff2: cmp eax, -0x7d
        if (!R.cL) { pc = 0x8b2ffe; continue; } // 8b2ff5: jge 0x8b2ffe
        pc = 0x8b2ff7; continue;
      case 0x8b2ff7:
        R.eax = (0xffffff83) | 0; // 8b2ff7: mov eax, 0xffffff83
        pc = 0x8b3008; continue; // 8b2ffc: jmp 0x8b3008
      case 0x8b2ffe:
        R.sub((R.eax >>> 0), 0x7d, 32); // 8b2ffe: cmp eax, 0x7d
        if (R.cLE) { pc = 0x8b3008; continue; } // 8b3001: jle 0x8b3008
        pc = 0x8b3003; continue;
      case 0x8b3003:
        R.eax = (0x7d) | 0; // 8b3003: mov eax, 0x7d
        pc = 0x8b3008; continue;
      case 0x8b3008:
        R.m.w8(((R.esi + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b3008: mov byte ptr [esi + 0x38], al
        pc = 0x8b300b; continue;
      case 0x8b300b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b300b: mov al, byte ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b300e: mov cl, byte ptr [ebx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b3011: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3013: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3016: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3019: add dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b301b: xor dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8b301d: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3020: xor dl, al
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b3022: mov byte ptr [ebp + 4], dl
        pc = 0x8b3025; continue;
      case 0x8b3025:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3025: mov al, byte ptr [ebx + 1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b3028: test al, al
        if (R.zf) { pc = 0x8b310c; continue; } // 8b302a: je 0x8b310c
        pc = 0x8b3030; continue;
      case 0x8b3030:
        R.edi = (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3030: movsx edi, byte ptr [ebp + 3]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b3034: movsx eax, al
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 8b3037: sar edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b303a: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b303c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b303d: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8b303f: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8b3041: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b3043: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3044: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 8b3046: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b3048: sar eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b304a: sub cl, al
        if (R.zf) { pc = 0x8b30f5; continue; } // 8b304c: je 0x8b30f5
        pc = 0x8b3052; continue;
      case 0x8b3052:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b3052: movsx edx, cl
        R.ecx = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3055: movsx ecx, byte ptr [esi + 0x24]
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 8b3059: lea eax, [edx + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8b305c: shl eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b305e: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b3060: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b306c; continue; } // 8b3063: jge 0x8b306c
        pc = 0x8b3065; continue;
      case 0x8b3065:
        R.ecx = (0xffffff83) | 0; // 8b3065: mov ecx, 0xffffff83
        pc = 0x8b3076; continue; // 8b306a: jmp 0x8b3076
      case 0x8b306c:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b306c: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b3076; continue; } // 8b306f: jle 0x8b3076
        pc = 0x8b3071; continue;
      case 0x8b3071:
        R.ecx = (0x7d) | 0; // 8b3071: mov ecx, 0x7d
        pc = 0x8b3076; continue;
      case 0x8b3076:
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b3076: mov byte ptr [esi + 0x24], cl
        R.ecx = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3079: movsx ecx, byte ptr [esi + 0x32]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b307d: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b307f: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b308b; continue; } // 8b3082: jge 0x8b308b
        pc = 0x8b3084; continue;
      case 0x8b3084:
        R.ecx = (0xffffff83) | 0; // 8b3084: mov ecx, 0xffffff83
        pc = 0x8b3095; continue; // 8b3089: jmp 0x8b3095
      case 0x8b308b:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b308b: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b3095; continue; } // 8b308e: jle 0x8b3095
        pc = 0x8b3090; continue;
      case 0x8b3090:
        R.ecx = (0x7d) | 0; // 8b3090: mov ecx, 0x7d
        pc = 0x8b3095; continue;
      case 0x8b3095:
        R.m.w8(((R.esi + 0x32) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b3095: mov byte ptr [esi + 0x32], cl
        R.ecx = (((R.m.u8(((R.esi + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3098: movsx ecx, byte ptr [esi + 0x33]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b309c: add ecx, eax
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b309e: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b30aa; continue; } // 8b30a1: jge 0x8b30aa
        pc = 0x8b30a3; continue;
      case 0x8b30a3:
        R.ecx = (0xffffff83) | 0; // 8b30a3: mov ecx, 0xffffff83
        pc = 0x8b30b4; continue; // 8b30a8: jmp 0x8b30b4
      case 0x8b30aa:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b30aa: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b30b4; continue; } // 8b30ad: jle 0x8b30b4
        pc = 0x8b30af; continue;
      case 0x8b30af:
        R.ecx = (0x7d) | 0; // 8b30af: mov ecx, 0x7d
        pc = 0x8b30b4; continue;
      case 0x8b30b4:
        R.m.w8(((R.esi + 0x33) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b30b4: mov byte ptr [esi + 0x33], cl
        R.ecx = (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b30b7: movsx ecx, byte ptr [esi + 0x3f]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b30bb: add ecx, edx
        R.sub((R.ecx >>> 0), 0x1, 32); // 8b30bd: cmp ecx, 1
        if (!R.cL) { pc = 0x8b30c9; continue; } // 8b30c0: jge 0x8b30c9
        pc = 0x8b30c2; continue;
      case 0x8b30c2:
        R.ecx = (0x1) | 0; // 8b30c2: mov ecx, 1
        pc = 0x8b30d3; continue; // 8b30c7: jmp 0x8b30d3
      case 0x8b30c9:
        R.sub((R.ecx >>> 0), 0x14, 32); // 8b30c9: cmp ecx, 0x14
        if (R.cLE) { pc = 0x8b30d3; continue; } // 8b30cc: jle 0x8b30d3
        pc = 0x8b30ce; continue;
      case 0x8b30ce:
        R.ecx = (0x14) | 0; // 8b30ce: mov ecx, 0x14
        pc = 0x8b30d3; continue;
      case 0x8b30d3:
        R.edx = (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b30d3: movsx edx, byte ptr [esi + 0x39]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b30d7: add eax, edx
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b30d9: mov byte ptr [esi + 0x3f], cl
        R.sub((R.eax >>> 0), 0xffffff83, 32); // 8b30dc: cmp eax, -0x7d
        if (!R.cL) { pc = 0x8b30e8; continue; } // 8b30df: jge 0x8b30e8
        pc = 0x8b30e1; continue;
      case 0x8b30e1:
        R.eax = (0xffffff83) | 0; // 8b30e1: mov eax, 0xffffff83
        pc = 0x8b30f2; continue; // 8b30e6: jmp 0x8b30f2
      case 0x8b30e8:
        R.sub((R.eax >>> 0), 0x7d, 32); // 8b30e8: cmp eax, 0x7d
        if (R.cLE) { pc = 0x8b30f2; continue; } // 8b30eb: jle 0x8b30f2
        pc = 0x8b30ed; continue;
      case 0x8b30ed:
        R.eax = (0x7d) | 0; // 8b30ed: mov eax, 0x7d
        pc = 0x8b30f2; continue;
      case 0x8b30f2:
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b30f2: mov byte ptr [esi + 0x39], al
        pc = 0x8b30f5; continue;
      case 0x8b30f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b30f5: mov al, byte ptr [ebp + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b30f8: mov cl, byte ptr [ebx + 1]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b30fb: mov dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8b30fd: and al, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b30ff: shl cl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 8b3102: and dl, 0xf0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3105: add cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3107: xor cl, al
        R.m.w8(((R.ebp + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b3109: mov byte ptr [ebp + 3], cl
        pc = 0x8b310c; continue;
      case 0x8b310c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b310c: mov al, byte ptr [ebx + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b310f: test al, al
        if (R.zf) { pc = 0x8b319b; continue; } // 8b3111: je 0x8b319b
        pc = 0x8b3117; continue;
      case 0x8b3117:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3117: mov cl, byte ptr [ebp + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b311a: shl cl, 4
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b311d: movsx edi, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b3120: movsx eax, al
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 8b3123: sar edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8b3126: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b3128: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3129: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8b312b: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8b312d: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8b312f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3130: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 8b3132: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8b3134: sar eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3136: sub cl, al
        if (R.zf) { pc = 0x8b3181; continue; } // 8b3138: je 0x8b3181
        pc = 0x8b313a; continue;
      case 0x8b313a:
        R.edx = (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b313a: movsx edx, byte ptr [esi + 0x2a]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b313e: movsx eax, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b3141: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8b3144: shl eax, 1
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8b3146: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0xffffff83, 32); // 8b3149: cmp ecx, -0x7d
        if (!R.cL) { pc = 0x8b3155; continue; } // 8b314c: jge 0x8b3155
        pc = 0x8b314e; continue;
      case 0x8b314e:
        R.ecx = (0xffffff83) | 0; // 8b314e: mov ecx, 0xffffff83
        pc = 0x8b315f; continue; // 8b3153: jmp 0x8b315f
      case 0x8b3155:
        R.sub((R.ecx >>> 0), 0x7d, 32); // 8b3155: cmp ecx, 0x7d
        if (R.cLE) { pc = 0x8b315f; continue; } // 8b3158: jle 0x8b315f
        pc = 0x8b315a; continue;
      case 0x8b315a:
        R.ecx = (0x7d) | 0; // 8b315a: mov ecx, 0x7d
        pc = 0x8b315f; continue;
      case 0x8b315f:
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b315f: mov byte ptr [esi + 0x2a], cl
        R.ecx = (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3162: movsx ecx, byte ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3166: add eax, ecx
        R.sub((R.eax >>> 0), 0xffffff83, 32); // 8b3168: cmp eax, -0x7d
        if (!R.cL) { pc = 0x8b3174; continue; } // 8b316b: jge 0x8b3174
        pc = 0x8b316d; continue;
      case 0x8b316d:
        R.eax = (0xffffff83) | 0; // 8b316d: mov eax, 0xffffff83
        pc = 0x8b317e; continue; // 8b3172: jmp 0x8b317e
      case 0x8b3174:
        R.sub((R.eax >>> 0), 0x7d, 32); // 8b3174: cmp eax, 0x7d
        if (R.cLE) { pc = 0x8b317e; continue; } // 8b3177: jle 0x8b317e
        pc = 0x8b3179; continue;
      case 0x8b3179:
        R.eax = (0x7d) | 0; // 8b3179: mov eax, 0x7d
        pc = 0x8b317e; continue;
      case 0x8b317e:
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b317e: mov byte ptr [esi + 0x35], al
        pc = 0x8b3181; continue;
      case 0x8b3181:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3181: mov al, byte ptr [ebp + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3184: mov cl, byte ptr [ebx + 4]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b3187: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3189: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b318c: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b318f: add dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3191: xor dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8b3193: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3196: xor dl, al
        R.m.w8(((R.ebp + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b3198: mov byte ptr [ebp + 5], dl
        pc = 0x8b319b; continue;
      case 0x8b319b:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8b319b: mov ecx, dword ptr [esp + 0x220]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8b31a2: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8b31a6: push eax
        R.push((R.ecx >>> 0)); // 8b31a7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b31a8: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x8b4b20, { n: 2, thisEcx: true, calleeClean: true }); // 8b31ac: call 0x8b4b20
        R.edi = ((R.eax >>> 0)) | 0; // 8b31b1: mov edi, eax
        R.ebp = (R.pop()) | 0; // 8b31b3: pop ebp
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8b31b4: test edi, edi
        if (R.cLE) { pc = 0x8b3216; continue; } // 8b31b6: jle 0x8b3216
        pc = 0x8b31b8; continue;
      case 0x8b31b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b31b8: mov al, byte ptr [esi + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8b31bb: cmp al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b31bd: mov al, 1
        if (!R.cL) { pc = 0x8b31c5; continue; } // 8b31bf: jge 0x8b31c5
        pc = 0x8b31c1; continue;
      case 0x8b31c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b31c1: mov al, byte ptr [esp + 0xf]
        pc = 0x8b31c5; continue;
      case 0x8b31c5:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0xf, 8); // 8b31c5: cmp byte ptr [esi + 0x10], 0xf
        if (R.cL) { pc = 0x8b31cd; continue; } // 8b31c9: jl 0x8b31cd
        pc = 0x8b31cb; continue;
      case 0x8b31cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31cb: inc al
        pc = 0x8b31cd; continue;
      case 0x8b31cd:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0xf, 8); // 8b31cd: cmp byte ptr [esi + 0x11], 0xf
        if (R.cL) { pc = 0x8b31d5; continue; } // 8b31d1: jl 0x8b31d5
        pc = 0x8b31d3; continue;
      case 0x8b31d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31d3: inc al
        pc = 0x8b31d5; continue;
      case 0x8b31d5:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0xf, 8); // 8b31d5: cmp byte ptr [esi + 0x12], 0xf
        if (R.cL) { pc = 0x8b31dd; continue; } // 8b31d9: jl 0x8b31dd
        pc = 0x8b31db; continue;
      case 0x8b31db:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31db: inc al
        pc = 0x8b31dd; continue;
      case 0x8b31dd:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0xf, 8); // 8b31dd: cmp byte ptr [esi + 0x13], 0xf
        if (R.cL) { pc = 0x8b31e5; continue; } // 8b31e1: jl 0x8b31e5
        pc = 0x8b31e3; continue;
      case 0x8b31e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31e3: inc al
        pc = 0x8b31e5; continue;
      case 0x8b31e5:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0xf, 8); // 8b31e5: cmp byte ptr [esi + 0x14], 0xf
        if (R.cL) { pc = 0x8b31ed; continue; } // 8b31e9: jl 0x8b31ed
        pc = 0x8b31eb; continue;
      case 0x8b31eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31eb: inc al
        pc = 0x8b31ed; continue;
      case 0x8b31ed:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0xf, 8); // 8b31ed: cmp byte ptr [esi + 0x15], 0xf
        if (R.cL) { pc = 0x8b31f5; continue; } // 8b31f1: jl 0x8b31f5
        pc = 0x8b31f3; continue;
      case 0x8b31f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b31f3: inc al
        pc = 0x8b31f5; continue;
      case 0x8b31f5:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0xf, 8); // 8b31f5: cmp byte ptr [esi + 0x18], 0xf
        if (R.cL) { pc = 0x8b3200; continue; } // 8b31f9: jl 0x8b3200
        pc = 0x8b31fb; continue;
      case 0x8b31fb:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x1); // 8b31fb: mov byte ptr [esp + 0xe], 1
        pc = 0x8b3200; continue;
      case 0x8b3200:
        R.sub(R.m.u8(((R.esi + 0x19) | 0) >>> 0), 0xf, 8); // 8b3200: cmp byte ptr [esi + 0x19], 0xf
        if (R.cL) { pc = 0x8b320a; continue; } // 8b3204: jl 0x8b320a
        pc = 0x8b3206; continue;
      case 0x8b3206:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 1, 8)); // 8b3206: inc byte ptr [esp + 0xe]
        pc = 0x8b320a; continue;
      case 0x8b320a:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0xf, 8); // 8b320a: cmp byte ptr [esi + 0x17], 0xf
        if (R.cL) { pc = 0x8b321a; continue; } // 8b320e: jl 0x8b321a
        pc = 0x8b3210; continue;
      case 0x8b3210:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 1, 8)); // 8b3210: inc byte ptr [esp + 0xe]
        pc = 0x8b321a; continue; // 8b3214: jmp 0x8b321a
      case 0x8b3216:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3216: mov al, byte ptr [esp + 0xf]
        pc = 0x8b321a; continue;
      case 0x8b321a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b321a: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8b321c: test edi, edi
        if (R.cLE) { pc = 0x8b33a8; continue; } // 8b321e: jle 0x8b33a8
        pc = 0x8b3224; continue;
      case 0x8b3224:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b3224: mov ecx, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 8 + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3228: mov bl, byte ptr [ecx + edx*8 + 6]
        R.ecx = (((R.m.u16(((R.ecx + R.edx * 8 + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 8b322c: movsx ecx, word ptr [ecx + edx*8 + 4]
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 8b3231: cmp bl, 0xf
        if (R.cL) { pc = 0x8b32d8; continue; } // 8b3234: jl 0x8b32d8
        pc = 0x8b323a; continue;
      case 0x8b323a:
        R.sub((R.ecx >>> 0), 0x20, 32); // 8b323a: cmp ecx, 0x20
        if (!R.cLE) { pc = 0x8b3290; continue; } // 8b323d: jg 0x8b3290
        pc = 0x8b323f; continue;
      case 0x8b323f:
        if (R.zf) { pc = 0x8b3287; continue; } // 8b323f: je 0x8b3287
        pc = 0x8b3241; continue;
      case 0x8b3241:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8b3241: dec ecx
        R.sub((R.ecx >>> 0), 0xf, 32); // 8b3242: cmp ecx, 0xf
        if (!R.cBE) { pc = 0x8b339f; continue; } // 8b3245: ja 0x8b339f
        pc = 0x8b324b; continue;
      case 0x8b324b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8b324b: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((ROT(RO_8b33cc_1u, 0x8b33cc, 1, ((R.ecx + 0x8b33cc) | 0))) & 0xff) << 0)) | 0; // 8b324d: mov bl, byte ptr [ecx + 0x8b33cc]
        pc = [0x8b325a, 0x8b3263, 0x8b326c, 0x8b3275, 0x8b327e, 0x8b339f][R.ebx >>> 0]; continue; // 8b3253: jmp dword ptr [ebx*4 + 0x8b33b4]
      case 0x8b325a:
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x14); // 8b325a: mov byte ptr [esi + 0xf], 0x14
        pc = 0x8b339f; continue; // 8b325e: jmp 0x8b339f
      case 0x8b3263:
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x14); // 8b3263: mov byte ptr [esi + 0x10], 0x14
        pc = 0x8b339f; continue; // 8b3267: jmp 0x8b339f
      case 0x8b326c:
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, 0x14); // 8b326c: mov byte ptr [esi + 0x11], 0x14
        pc = 0x8b339f; continue; // 8b3270: jmp 0x8b339f
      case 0x8b3275:
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x14); // 8b3275: mov byte ptr [esi + 0x12], 0x14
        pc = 0x8b339f; continue; // 8b3279: jmp 0x8b339f
      case 0x8b327e:
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x14); // 8b327e: mov byte ptr [esi + 0x13], 0x14
        pc = 0x8b339f; continue; // 8b3282: jmp 0x8b339f
      case 0x8b3287:
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x14); // 8b3287: mov byte ptr [esi + 0x14], 0x14
        pc = 0x8b339f; continue; // 8b328b: jmp 0x8b339f
      case 0x8b3290:
        R.sub((R.ecx >>> 0), 0x200, 32); // 8b3290: cmp ecx, 0x200
        if (!R.cLE) { pc = 0x8b32c3; continue; } // 8b3296: jg 0x8b32c3
        pc = 0x8b3298; continue;
      case 0x8b3298:
        if (R.zf) { pc = 0x8b32ba; continue; } // 8b3298: je 0x8b32ba
        pc = 0x8b329a; continue;
      case 0x8b329a:
        R.ecx = (R.sub((R.ecx >>> 0), 0x40, 32)) | 0; // 8b329a: sub ecx, 0x40
        if (R.zf) { pc = 0x8b32b1; continue; } // 8b329d: je 0x8b32b1
        pc = 0x8b329f; continue;
      case 0x8b329f:
        R.ecx = (R.sub((R.ecx >>> 0), 0x40, 32)) | 0; // 8b329f: sub ecx, 0x40
        if (!R.zf) { pc = 0x8b339f; continue; } // 8b32a2: jne 0x8b339f
        pc = 0x8b32a8; continue;
      case 0x8b32a8:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x14); // 8b32a8: mov byte ptr [esi + 0x18], 0x14
        pc = 0x8b339f; continue; // 8b32ac: jmp 0x8b339f
      case 0x8b32b1:
        R.m.w8(((R.esi + 0x15) | 0) >>> 0, 0x14); // 8b32b1: mov byte ptr [esi + 0x15], 0x14
        pc = 0x8b339f; continue; // 8b32b5: jmp 0x8b339f
      case 0x8b32ba:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0x14); // 8b32ba: mov byte ptr [esi + 0x19], 0x14
        pc = 0x8b339f; continue; // 8b32be: jmp 0x8b339f
      case 0x8b32c3:
        R.sub((R.ecx >>> 0), 0x800, 32); // 8b32c3: cmp ecx, 0x800
        if (!R.zf) { pc = 0x8b339f; continue; } // 8b32c9: jne 0x8b339f
        pc = 0x8b32cf; continue;
      case 0x8b32cf:
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x14); // 8b32cf: mov byte ptr [esi + 0x17], 0x14
        pc = 0x8b339f; continue; // 8b32d3: jmp 0x8b339f
      case 0x8b32d8:
        R.sub((R.ecx >>> 0), 0x20, 32); // 8b32d8: cmp ecx, 0x20
        if (!R.cLE) { pc = 0x8b334e; continue; } // 8b32db: jg 0x8b334e
        pc = 0x8b32dd; continue;
      case 0x8b32dd:
        if (R.zf) { pc = 0x8b3342; continue; } // 8b32dd: je 0x8b3342
        pc = 0x8b32df; continue;
      case 0x8b32df:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8b32df: dec ecx
        R.sub((R.ecx >>> 0), 0xf, 32); // 8b32e0: cmp ecx, 0xf
        if (!R.cBE) { pc = 0x8b339f; continue; } // 8b32e3: ja 0x8b339f
        pc = 0x8b32e9; continue;
      case 0x8b32e9:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8b32e9: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((ROT(RO_8b33f4_1u, 0x8b33f4, 1, ((R.ecx + 0x8b33f4) | 0))) & 0xff) << 0)) | 0; // 8b32eb: mov bl, byte ptr [ecx + 0x8b33f4]
        pc = [0x8b32f8, 0x8b330b, 0x8b331e, 0x8b332a, 0x8b3336, 0x8b339f][R.ebx >>> 0]; continue; // 8b32f1: jmp dword ptr [ebx*4 + 0x8b33dc]
      case 0x8b32f8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b32f8: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b32fa: jle 0x8b339f
        pc = 0x8b3300; continue;
      case 0x8b3300:
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x1); // 8b3300: mov byte ptr [esi + 0xf], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b3304: dec al
        pc = 0x8b339f; continue; // 8b3306: jmp 0x8b339f
      case 0x8b330b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b330b: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b330d: jle 0x8b339f
        pc = 0x8b3313; continue;
      case 0x8b3313:
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x1); // 8b3313: mov byte ptr [esi + 0x10], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b3317: dec al
        pc = 0x8b339f; continue; // 8b3319: jmp 0x8b339f
      case 0x8b331e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b331e: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3320: jle 0x8b339f
        pc = 0x8b3322; continue;
      case 0x8b3322:
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, 0x1); // 8b3322: mov byte ptr [esi + 0x11], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b3326: dec al
        pc = 0x8b339f; continue; // 8b3328: jmp 0x8b339f
      case 0x8b332a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b332a: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b332c: jle 0x8b339f
        pc = 0x8b332e; continue;
      case 0x8b332e:
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x1); // 8b332e: mov byte ptr [esi + 0x12], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b3332: dec al
        pc = 0x8b339f; continue; // 8b3334: jmp 0x8b339f
      case 0x8b3336:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b3336: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3338: jle 0x8b339f
        pc = 0x8b333a; continue;
      case 0x8b333a:
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x1); // 8b333a: mov byte ptr [esi + 0x13], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b333e: dec al
        pc = 0x8b339f; continue; // 8b3340: jmp 0x8b339f
      case 0x8b3342:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b3342: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3344: jle 0x8b339f
        pc = 0x8b3346; continue;
      case 0x8b3346:
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x1); // 8b3346: mov byte ptr [esi + 0x14], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b334a: dec al
        pc = 0x8b339f; continue; // 8b334c: jmp 0x8b339f
      case 0x8b334e:
        R.sub((R.ecx >>> 0), 0x200, 32); // 8b334e: cmp ecx, 0x200
        if (!R.cLE) { pc = 0x8b3388; continue; } // 8b3354: jg 0x8b3388
        pc = 0x8b3356; continue;
      case 0x8b3356:
        if (R.zf) { pc = 0x8b337b; continue; } // 8b3356: je 0x8b337b
        pc = 0x8b3358; continue;
      case 0x8b3358:
        R.ecx = (R.sub((R.ecx >>> 0), 0x40, 32)) | 0; // 8b3358: sub ecx, 0x40
        if (R.zf) { pc = 0x8b336f; continue; } // 8b335b: je 0x8b336f
        pc = 0x8b335d; continue;
      case 0x8b335d:
        R.ecx = (R.sub((R.ecx >>> 0), 0x40, 32)) | 0; // 8b335d: sub ecx, 0x40
        if (!R.zf) { pc = 0x8b339f; continue; } // 8b3360: jne 0x8b339f
        pc = 0x8b3362; continue;
      case 0x8b3362:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0x1, 8); // 8b3362: cmp byte ptr [esp + 0xe], 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3367: jle 0x8b339f
        pc = 0x8b3369; continue;
      case 0x8b3369:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x1); // 8b3369: mov byte ptr [esi + 0x18], 1
        pc = 0x8b339b; continue; // 8b336d: jmp 0x8b339b
      case 0x8b336f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b336f: cmp al, 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3371: jle 0x8b339f
        pc = 0x8b3373; continue;
      case 0x8b3373:
        R.m.w8(((R.esi + 0x15) | 0) >>> 0, 0x1); // 8b3373: mov byte ptr [esi + 0x15], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b3377: dec al
        pc = 0x8b339f; continue; // 8b3379: jmp 0x8b339f
      case 0x8b337b:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0x1, 8); // 8b337b: cmp byte ptr [esp + 0xe], 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3380: jle 0x8b339f
        pc = 0x8b3382; continue;
      case 0x8b3382:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0x1); // 8b3382: mov byte ptr [esi + 0x19], 1
        pc = 0x8b339b; continue; // 8b3386: jmp 0x8b339b
      case 0x8b3388:
        R.sub((R.ecx >>> 0), 0x800, 32); // 8b3388: cmp ecx, 0x800
        if (!R.zf) { pc = 0x8b339f; continue; } // 8b338e: jne 0x8b339f
        pc = 0x8b3390; continue;
      case 0x8b3390:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0x1, 8); // 8b3390: cmp byte ptr [esp + 0xe], 1
        if (R.cLE) { pc = 0x8b339f; continue; } // 8b3395: jle 0x8b339f
        pc = 0x8b3397; continue;
      case 0x8b3397:
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x1); // 8b3397: mov byte ptr [esi + 0x17], 1
        pc = 0x8b339b; continue;
      case 0x8b339b:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0xe) | 0) >>> 0), -1, 8)); // 8b339b: dec byte ptr [esp + 0xe]
        pc = 0x8b339f; continue;
      case 0x8b339f:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8b339f: inc edx
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8b33a0: cmp edx, edi
        if (R.cL) { pc = 0x8b3224; continue; } // 8b33a2: jl 0x8b3224
        pc = 0x8b33a8; continue;
      case 0x8b33a8:
        R.edi = (R.pop()) | 0; // 8b33a8: pop edi
        R.esi = (R.pop()) | 0; // 8b33a9: pop esi
        R.ebx = (R.pop()) | 0; // 8b33aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 8b33ab: add esp, 0x20c
        return R.ret(2); // 8b33b1: ret 8
      default: throw new Error(`f_8b2be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
