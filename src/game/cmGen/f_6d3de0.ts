// 0x6d3de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d3de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d3de0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d3de0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6d3de0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6d3de4: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 6d3de7: push ebx
        R.push((R.ebp >>> 0)); // 6d3de8: push ebp
        R.push((R.esi >>> 0)); // 6d3de9: push esi
        R.esi = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6d3dea: mov esi, dword ptr [eax + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3df0: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d3df4: test al, al
        if (R.zf) { pc = 0x6d3e07; continue; } // 6d3df6: je 0x6d3e07
        pc = 0x6d3df8; continue;
      case 0x6d3df8:
        R.ebp = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6d3df8: mov ebp, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6d3dfb: mov eax, dword ptr [esi + 0x1c]
        pc = 0x6d3dfe; continue;
      case 0x6d3dfe:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfffffffe, 32); // 6d3dfe: cmp dword ptr [esi], -2
        if (!R.zf) { pc = 0x6d3e0f; continue; } // 6d3e01: jne 0x6d3e0f
        pc = 0x6d3e03; continue;
      case 0x6d3e03:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6d3e03: mov bl, 5
        pc = 0x6d3e4f; continue; // 6d3e05: jmp 0x6d3e4f
      case 0x6d3e07:
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6d3e07: mov ebp, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6d3e0a: mov eax, dword ptr [esi + 0x20]
        pc = 0x6d3dfe; continue; // 6d3e0d: jmp 0x6d3dfe
      case 0x6d3e0f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3e0f: mov cl, byte ptr [esi + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d3e12: test cl, cl
        if (R.zf) { pc = 0x6d3e42; continue; } // 6d3e14: je 0x6d3e42
        pc = 0x6d3e16; continue;
      case 0x6d3e16:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3e16: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 6d3e1d: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3e22: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6d3e24: mov eax, edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6d3e26: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 6d3e29: sar eax, 5
        R.ecx = ((R.eax >>> 0)) | 0; // 6d3e2c: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d3e2e: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3e31: add eax, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3e33: movsx ecx, word ptr [edx + 0x69]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3e37: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3e39: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3e3a: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6d3e3c: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 6d3e3e: sar ebx, 1
        pc = 0x6d3e48; continue; // 6d3e40: jmp 0x6d3e48
      case 0x6d3e42:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6d3e42: mov edx, dword ptr [esi + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3e45: mov bl, byte ptr [edx + 0x69]
        pc = 0x6d3e48; continue;
      case 0x6d3e48:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6d3e48: cmp bl, 0x14
        if (R.cLE) { pc = 0x6d3e4f; continue; } // 6d3e4b: jle 0x6d3e4f
        pc = 0x6d3e4d; continue;
      case 0x6d3e4d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6d3e4d: mov bl, 0x14
        pc = 0x6d3e4f; continue;
      case 0x6d3e4f:
        R.push((R.edi >>> 0)); // 6d3e4f: push edi
        R.push((R.ebp >>> 0)); // 6d3e50: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d3e51: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d3e56: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d3e59: test eax, eax
        if (R.zf) { pc = 0x6d3e8e; continue; } // 6d3e5b: je 0x6d3e8e
        pc = 0x6d3e5d; continue;
      case 0x6d3e5d:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3e5d: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (0x10624dd3) | 0; // 6d3e64: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3e69: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d3e6b: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d3e6e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d3e70: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d3e73: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d3e75: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d3e78: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d3e7f; continue; } // 6d3e7b: jge 0x6d3e7f
        pc = 0x6d3e7d; continue;
      case 0x6d3e7d:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d3e7d: mov dl, 0x15
        pc = 0x6d3e7f; continue;
      case 0x6d3e7f:
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3e7f: movsx di, bl
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3e83: movsx si, dl
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6d3e87: sub esi, edi
        pc = 0x6d3fc9; continue; // 6d3e89: jmp 0x6d3fc9
      case 0x6d3e8e:
        R.sub(R.m.u8(((R.esi + 0x3a) | 0) >>> 0), 0x8, 8); // 6d3e8e: cmp byte ptr [esi + 0x3a], 8
        if (!R.zf) { pc = 0x6d3fb9; continue; } // 6d3e92: jne 0x6d3fb9
        pc = 0x6d3e98; continue;
      case 0x6d3e98:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d3e98: mov ax, word ptr [esi + 0x32]
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 6d3e9c: cmp ax, 0x41f
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3ea0: je 0x6d3f8a
        pc = 0x6d3ea6; continue;
      case 0x6d3ea6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x420, 16); // 6d3ea6: cmp ax, 0x420
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3eaa: je 0x6d3f8a
        pc = 0x6d3eb0; continue;
      case 0x6d3eb0:
        R.sub(((R.eax >>> 0) & 0xffff), 0x421, 16); // 6d3eb0: cmp ax, 0x421
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3eb4: je 0x6d3f8a
        pc = 0x6d3eba; continue;
      case 0x6d3eba:
        R.sub(((R.eax >>> 0) & 0xffff), 0x422, 16); // 6d3eba: cmp ax, 0x422
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3ebe: je 0x6d3f8a
        pc = 0x6d3ec4; continue;
      case 0x6d3ec4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x423, 16); // 6d3ec4: cmp ax, 0x423
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3ec8: je 0x6d3f8a
        pc = 0x6d3ece; continue;
      case 0x6d3ece:
        R.sub(((R.eax >>> 0) & 0xffff), 0x424, 16); // 6d3ece: cmp ax, 0x424
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3ed2: je 0x6d3f8a
        pc = 0x6d3ed8; continue;
      case 0x6d3ed8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x425, 16); // 6d3ed8: cmp ax, 0x425
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3edc: je 0x6d3f8a
        pc = 0x6d3ee2; continue;
      case 0x6d3ee2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x426, 16); // 6d3ee2: cmp ax, 0x426
        if (R.zf) { pc = 0x6d3f8a; continue; } // 6d3ee6: je 0x6d3f8a
        pc = 0x6d3eec; continue;
      case 0x6d3eec:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d3eec: mov ax, word ptr [esi + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6d3ef0: cmp ax, 0x78
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3ef4: je 0x6d3f56
        pc = 0x6d3ef6; continue;
      case 0x6d3ef6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x79, 16); // 6d3ef6: cmp ax, 0x79
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3efa: je 0x6d3f56
        pc = 0x6d3efc; continue;
      case 0x6d3efc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7a, 16); // 6d3efc: cmp ax, 0x7a
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f00: je 0x6d3f56
        pc = 0x6d3f02; continue;
      case 0x6d3f02:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7b, 16); // 6d3f02: cmp ax, 0x7b
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f06: je 0x6d3f56
        pc = 0x6d3f08; continue;
      case 0x6d3f08:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 6d3f08: cmp ax, 0x7c
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f0c: je 0x6d3f56
        pc = 0x6d3f0e; continue;
      case 0x6d3f0e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6d3f0e: cmp ax, 0x82
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f12: je 0x6d3f56
        pc = 0x6d3f14; continue;
      case 0x6d3f14:
        R.sub(((R.eax >>> 0) & 0xffff), 0x83, 16); // 6d3f14: cmp ax, 0x83
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f18: je 0x6d3f56
        pc = 0x6d3f1a; continue;
      case 0x6d3f1a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x84, 16); // 6d3f1a: cmp ax, 0x84
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f1e: je 0x6d3f56
        pc = 0x6d3f20; continue;
      case 0x6d3f20:
        R.sub(((R.eax >>> 0) & 0xffff), 0x85, 16); // 6d3f20: cmp ax, 0x85
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f24: je 0x6d3f56
        pc = 0x6d3f26; continue;
      case 0x6d3f26:
        R.sub(((R.eax >>> 0) & 0xffff), 0x86, 16); // 6d3f26: cmp ax, 0x86
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f2a: je 0x6d3f56
        pc = 0x6d3f2c; continue;
      case 0x6d3f2c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x87, 16); // 6d3f2c: cmp ax, 0x87
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f30: je 0x6d3f56
        pc = 0x6d3f32; continue;
      case 0x6d3f32:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6d3f32: cmp ax, 0x96
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f36: je 0x6d3f56
        pc = 0x6d3f38; continue;
      case 0x6d3f38:
        R.sub(((R.eax >>> 0) & 0xffff), 0x97, 16); // 6d3f38: cmp ax, 0x97
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f3c: je 0x6d3f56
        pc = 0x6d3f3e; continue;
      case 0x6d3f3e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x98, 16); // 6d3f3e: cmp ax, 0x98
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f42: je 0x6d3f56
        pc = 0x6d3f44; continue;
      case 0x6d3f44:
        R.sub(((R.eax >>> 0) & 0xffff), 0x99, 16); // 6d3f44: cmp ax, 0x99
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f48: je 0x6d3f56
        pc = 0x6d3f4a; continue;
      case 0x6d3f4a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9a, 16); // 6d3f4a: cmp ax, 0x9a
        if (R.zf) { pc = 0x6d3f56; continue; } // 6d3f4e: je 0x6d3f56
        pc = 0x6d3f50; continue;
      case 0x6d3f50:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9b, 16); // 6d3f50: cmp ax, 0x9b
        if (!R.zf) { pc = 0x6d3fb9; continue; } // 6d3f54: jne 0x6d3fb9
        pc = 0x6d3f56; continue;
      case 0x6d3f56:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3f56: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (0x10624dd3) | 0; // 6d3f5d: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3f62: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d3f64: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d3f67: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d3f69: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d3f6c: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d3f6e: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d3f71: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d3f78; continue; } // 6d3f74: jge 0x6d3f78
        pc = 0x6d3f76; continue;
      case 0x6d3f76:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d3f76: mov dl, 0x15
        pc = 0x6d3f78; continue;
      case 0x6d3f78:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6d3f78: mov ecx, dword ptr [esi + 0x14]
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3f7b: movsx si, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3f7f: mov bl, byte ptr [ecx + 0x69]
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3f82: movsx di, bl
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6d3f86: sub esi, edi
        pc = 0x6d3fc9; continue; // 6d3f88: jmp 0x6d3fc9
      case 0x6d3f8a:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3f8a: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (0x10624dd3) | 0; // 6d3f91: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3f96: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d3f98: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d3f9b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d3f9d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d3fa0: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d3fa2: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d3fa5: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d3fac; continue; } // 6d3fa8: jge 0x6d3fac
        pc = 0x6d3faa; continue;
      case 0x6d3faa:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d3faa: mov dl, 0x15
        pc = 0x6d3fac; continue;
      case 0x6d3fac:
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3fac: movsx di, bl
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3fb0: movsx si, dl
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6d3fb4: sub esi, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d3fb6: inc esi
        pc = 0x6d3fc9; continue; // 6d3fb7: jmp 0x6d3fc9
      case 0x6d3fb9:
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3fb9: movsx di, bl
        R.esi = (0xca) | 0; // 6d3fbd: mov esi, 0xca
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6d3fc2: lea ecx, [edi + edi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6d3fc5: shl ecx, 1
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3fc7: sub esi, ecx
        pc = 0x6d3fc9; continue;
      case 0x6d3fc9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3fc9: mov al, byte ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d3fcd: test al, al
        if (R.zf) { pc = 0x6d3fef; continue; } // 6d3fcf: je 0x6d3fef
        pc = 0x6d3fd1; continue;
      case 0x6d3fd1:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d3fd1: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d3fd7: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3fda: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3fe0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3fe2: test ah, 0x40
        if (!R.zf) { pc = 0x6d400f; continue; } // 6d3fe5: jne 0x6d400f
        pc = 0x6d3fe7; continue;
      case 0x6d3fe7:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d3fe7: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d3fea: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d4015; continue; // 6d3fed: jmp 0x6d4015
      case 0x6d3fef:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d3fef: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6d3ff5: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3ff8: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3ffe: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d4000: test ah, 0x40
        if (!R.zf) { pc = 0x6d400f; continue; } // 6d4003: jne 0x6d400f
        pc = 0x6d4005; continue;
      case 0x6d4005:
        R.eax = ((R.edx >>> 0)) | 0; // 6d4005: mov eax, edx
        R.fpush(R.f64(((R.eax + 0x10) | 0))); // 6d4007: fld qword ptr [eax + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.eax + 0x18) | 0)); // 6d400a: fdiv qword ptr [eax + 0x18]
        pc = 0x6d4015; continue; // 6d400d: jmp 0x6d4015
      case 0x6d400f:
        R.fpush(6.8); // 6d400f: fld qword ptr [0x968998]
        pc = 0x6d4015; continue;
      case 0x6d4015:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6d4015: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] - R.st[1]; // 6d4019: fsub st(1)
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d401b: fstp dword ptr [esp + 0x10]
        R.fpop(); // 6d401f: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d4021: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d4025: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d402b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d402d: test ah, 1
        if (R.zf) { pc = 0x6d4040; continue; } // 6d4030: je 0x6d4040
        pc = 0x6d4032; continue;
      case 0x6d4032:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d4032: fld dword ptr [esp + 0x10]
        R.st[0] = Math.abs(R.st[0]); // 6d4036: fabs 
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 6d4038: fmul dword ptr [esp + 0x10]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d403c: fstp dword ptr [esp + 0x10]
        pc = 0x6d4040; continue;
      case 0x6d4040:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d4040: movsx eax, bl
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d4043: mov bx, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d404a: mov dword ptr [esp + 0x18], eax
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d404e: movsx ecx, bx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6d4051: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6d4055: fild dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6d4059: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6d405d: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 5.0; // 6d4063: fadd qword ptr [0x9688a0]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 6d4069: fmul dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 50.0; // 6d406d: fmul qword ptr [0x968ff8]
        R.st[0] = R.st[0] + R.st[1]; // 6d4073: fadd st(1)
        R.ftol(); // 6d4075: call 0x945640
        R.ebp = ((R.eax >>> 0)) | 0; // 6d407a: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d407c: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d4080: test al, al
        if (R.zf) { pc = 0x6d4170; continue; } // 6d4082: je 0x6d4170
        pc = 0x6d4088; continue;
      case 0x6d4088:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4088: mov al, byte ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d408c: test al, al
        if (R.zf) { pc = 0x6d40ae; continue; } // 6d408e: je 0x6d40ae
        pc = 0x6d4090; continue;
      case 0x6d4090:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d4090: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d4096: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d4099: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d409f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d40a1: test ah, 0x40
        if (!R.zf) { pc = 0x6d40ce; continue; } // 6d40a4: jne 0x6d40ce
        pc = 0x6d40a6; continue;
      case 0x6d40a6:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d40a6: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d40a9: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d40d4; continue; // 6d40ac: jmp 0x6d40d4
      case 0x6d40ae:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d40ae: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6d40b4: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d40b7: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d40bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d40bf: test ah, 0x40
        if (!R.zf) { pc = 0x6d40ce; continue; } // 6d40c2: jne 0x6d40ce
        pc = 0x6d40c4; continue;
      case 0x6d40c4:
        R.eax = ((R.edx >>> 0)) | 0; // 6d40c4: mov eax, edx
        R.fpush(R.f64(((R.eax + 0x10) | 0))); // 6d40c6: fld qword ptr [eax + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.eax + 0x18) | 0)); // 6d40c9: fdiv qword ptr [eax + 0x18]
        pc = 0x6d40d4; continue; // 6d40cc: jmp 0x6d40d4
      case 0x6d40ce:
        R.fpush(6.8); // 6d40ce: fld qword ptr [0x968998]
        pc = 0x6d40d4; continue;
      case 0x6d40d4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d40d4: mov eax, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d40d8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d40db: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d40de: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d40e1: shl eax, 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6d40e3: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6d40e7: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x28) | 0)); // 6d40eb: fmul dword ptr [esp + 0x28]
        R.st[0] = R.st[0] / R.st[1]; // 6d40ef: fdiv st(1)
        R.ftol(); // 6d40f1: call 0x945640
        R.fpop(); // 6d40f6: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d40f8: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d40fc: fcomp dword ptr [0x968970]
        R.ecx = ((R.eax >>> 0)) | 0; // 6d4102: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d4104: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d4106: test ah, 1
        if (R.zf) { pc = 0x6d4169; continue; } // 6d4109: je 0x6d4169
        pc = 0x6d410b; continue;
      case 0x6d410b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d410b: mov al, byte ptr [esp + 0x2c]
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d410f: mov edx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d4115: test al, al
        if (R.zf) { pc = 0x6d4131; continue; } // 6d4117: je 0x6d4131
        pc = 0x6d4119; continue;
      case 0x6d4119:
        R.fpush(R.f64(((R.edx + 0x28) | 0))); // 6d4119: fld qword ptr [edx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d411c: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d4122: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d4124: test ah, 0x40
        if (!R.zf) { pc = 0x6d4149; continue; } // 6d4127: jne 0x6d4149
        pc = 0x6d4129; continue;
      case 0x6d4129:
        R.fpush(R.f64(((R.edx + 0x20) | 0))); // 6d4129: fld qword ptr [edx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x28) | 0)); // 6d412c: fdiv qword ptr [edx + 0x28]
        pc = 0x6d414f; continue; // 6d412f: jmp 0x6d414f
      case 0x6d4131:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6d4131: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d4134: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d413a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d413c: test ah, 0x40
        if (!R.zf) { pc = 0x6d4149; continue; } // 6d413f: jne 0x6d4149
        pc = 0x6d4141; continue;
      case 0x6d4141:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 6d4141: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 6d4144: fdiv qword ptr [edx + 0x18]
        pc = 0x6d414f; continue; // 6d4147: jmp 0x6d414f
      case 0x6d4149:
        R.fpush(6.8); // 6d4149: fld qword ptr [0x968998]
        pc = 0x6d414f; continue;
      case 0x6d414f:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d414f: movsx ecx, cx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6d4152: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6d4156: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x28) | 0)); // 6d415a: fmul dword ptr [esp + 0x28]
        R.st[0] = R.st[0] / R.st[1]; // 6d415e: fdiv st(1)
        R.ftol(); // 6d4160: call 0x945640
        R.fpop(); // 6d4165: fstp st(0)
        R.ecx = ((R.eax >>> 0)) | 0; // 6d4167: mov ecx, eax
        pc = 0x6d4169; continue;
      case 0x6d4169:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d4169: cmp cx, bp
        if (R.cLE) { pc = 0x6d4170; continue; } // 6d416c: jle 0x6d4170
        pc = 0x6d416e; continue;
      case 0x6d416e:
        R.ebp = ((R.ecx >>> 0)) | 0; // 6d416e: mov ebp, ecx
        pc = 0x6d4170; continue;
      case 0x6d4170:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d4170: movsx ecx, si
        R.st[0] = R.st[0] * 0.0001; // 6d4173: fmul qword ptr [0x96a5c0]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d4179: movsx edx, bp
        R.st[0] = 2.0 - R.st[0]; // 6d417c: fsubr qword ptr [0x968950]
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d4182: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d4185: imul eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d418a: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d418c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d418d: idiv ecx
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 6d418f: lea ecx, [edi + edi*2]
        R.edi = (R.pop()) | 0; // 6d4192: pop edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d4193: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d4196: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx * 4 + 0xfa0) | 0)) | 0; // 6d4199: lea ecx, [ecx*4 + 0xfa0]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d41a0: cmp cx, bx
        R.edx = ((R.ecx >>> 0)) | 0; // 6d41a3: mov edx, ecx
        if (!R.cLE) { pc = 0x6d41a9; continue; } // 6d41a5: jg 0x6d41a9
        pc = 0x6d41a7; continue;
      case 0x6d41a7:
        R.edx = ((R.ebx >>> 0)) | 0; // 6d41a7: mov edx, ebx
        pc = 0x6d41a9; continue;
      case 0x6d41a9:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6d41a9: cmp ax, dx
        if (R.cL) { pc = 0x6d41b7; continue; } // 6d41ac: jl 0x6d41b7
        pc = 0x6d41ae; continue;
      case 0x6d41ae:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d41ae: cmp cx, bx
        R.eax = ((R.ecx >>> 0)) | 0; // 6d41b1: mov eax, ecx
        if (!R.cLE) { pc = 0x6d41b7; continue; } // 6d41b3: jg 0x6d41b7
        pc = 0x6d41b5; continue;
      case 0x6d41b5:
        R.eax = ((R.ebx >>> 0)) | 0; // 6d41b5: mov eax, ebx
        pc = 0x6d41b7; continue;
      case 0x6d41b7:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d41b7: mov ecx, dword ptr [esp + 0x14]
        R.esi = (R.pop()) | 0; // 6d41bb: pop esi
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6d41bc: fild dword ptr [esp + 0xc]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d41c0: lea ecx, [ecx + ecx*4]
        R.ebp = (R.pop()) | 0; // 6d41c3: pop ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6d41c4: mov dword ptr [esp + 0x20], ecx
        R.ebx = (R.pop()) | 0; // 6d41c8: pop ebx
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d41c9: fstp dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d41cd: fild dword ptr [esp + 0x1c]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d41d1: movsx edx, ax
        R.st[0] = R.st[0] * R.st[1]; // 6d41d4: fmul st(1)
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6d41d6: mov dword ptr [esp + 0x1c], edx
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6d41da: fstp dword ptr [esp + 0x20]
        R.fpop(); // 6d41de: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6d41e0: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x20) | 0)); // 6d41e4: fsub dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d41e8: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d41ec: fstp dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); // 6d41f0: fcom dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d41f4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d41f6: test ah, 0x41
        if (R.zf) { pc = 0x6d4216; continue; } // 6d41f9: je 0x6d4216
        pc = 0x6d41fb; continue;
      case 0x6d41fb:
        R.fpop(); // 6d41fb: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6d41fd: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x18) | 0)); // 6d4201: fadd dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); // 6d4205: fcom dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d4209: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d420b: test ah, 1
        if (!R.zf) { pc = 0x6d4216; continue; } // 6d420e: jne 0x6d4216
        pc = 0x6d4210; continue;
      case 0x6d4210:
        R.fpop(); // 6d4210: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6d4212: fld dword ptr [esp + 0x1c]
        pc = 0x6d4216; continue;
      case 0x6d4216:
        R.ftol(); // 6d4216: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 6d421b: cmp ax, 0x2710
        if (R.cLE) { pc = 0x6d4228; continue; } // 6d421f: jle 0x6d4228
        pc = 0x6d4221; continue;
      case 0x6d4221:
        R.eax = (0x2710) | 0; // 6d4221: mov eax, 0x2710
        pc = 0x6d4233; continue; // 6d4226: jmp 0x6d4233
      case 0x6d4228:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6d4228: cmp ax, 1
        if (!R.cL) { pc = 0x6d4233; continue; } // 6d422c: jge 0x6d4233
        pc = 0x6d422e; continue;
      case 0x6d422e:
        R.eax = (0x1) | 0; // 6d422e: mov eax, 1
        pc = 0x6d4233; continue;
      case 0x6d4233:
        R.ecx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4233: movsx ecx, byte ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d4238: mov edx, dword ptr [esp + 0x10]
        R.m.w16(((R.edx + R.ecx * 2 + 0x1d6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d423c: mov word ptr [edx + ecx*2 + 0x1d6], ax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d4244: add esp, 0xc
        return R.ret(0); // 6d4247: ret 
      default: throw new Error(`f_6d3de0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
