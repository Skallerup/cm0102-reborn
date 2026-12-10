// 0x587c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547d60=2, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_587c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x587c60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x587c60:
        R.eax = (0) | 0; // 587c60: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 587c66: push -1
        R.push(0x958b7b); // 587c68: push 0x958b7b
        R.push((R.eax >>> 0)); // 587c6d: push eax
        /* fs */ // 587c6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 587c75: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 587c7b: push esi
        R.push((R.edi >>> 0)); // 587c7c: push edi
        R.edi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 587c7d: mov edi, dword ptr [esp + 0xf8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 587c84: test edi, edi
        if (R.zf) { pc = 0x587e78; continue; } // 587c86: je 0x587e78
        pc = 0x587c8c; continue;
      case 0x587c8c:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 587c8c: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587c8f: test eax, eax
        if (R.zf) { pc = 0x587e78; continue; } // 587c91: je 0x587e78
        pc = 0x587c97; continue;
      case 0x587c97:
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 587c97: mov esi, dword ptr [esp + 0xfc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 587c9e: test esi, esi
        if (R.zf) { pc = 0x587e78; continue; } // 587ca0: je 0x587e78
        pc = 0x587ca6; continue;
      case 0x587ca6:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 587ca6: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587ca9: test eax, eax
        if (R.zf) { pc = 0x587cc1; continue; } // 587cab: je 0x587cc1
        pc = 0x587cad; continue;
      case 0x587cad:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 587cad: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 587cb3: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 587cb4: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587cb9: test eax, eax
        if (R.zf) { pc = 0x587e78; continue; } // 587cbb: je 0x587e78
        pc = 0x587cc1; continue;
      case 0x587cc1:
        R.push((R.ebx >>> 0)); // 587cc1: push ebx
        R.push(0x0); // 587cc2: push 0
        R.push(0xbc7); // 587cc4: push 0xbc7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 587cc9: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 587ccd: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 587cd2: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587cd4: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 587cd8: push eax
        R.push(0x0); // 587cd9: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 587cdb: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587ce6: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 587ceb: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 587cee: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587cf1: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 587cf5: push edx
        R.push(0x1); // 587cf6: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587cf8: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 587cfd: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 587d00: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 587d03: push ecx
        R.push(0x2); // 587d04: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 587d06: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d0a: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 587d0f: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587d12: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 587d16: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 587d19: push eax
        R.push(0x3); // 587d1a: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d1c: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 587d21: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 587d23: push ecx
        R.push(0x4); // 587d24: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 587d26: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d2a: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 587d2f: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587d32: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 587d36: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 587d39: push eax
        R.push(0x5); // 587d3a: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d3c: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 587d41: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 587d44: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587d47: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 587d4b: push edx
        R.push(0x6); // 587d4c: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d4e: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 587d53: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 587d56: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 587d59: push ecx
        R.push(0x7); // 587d5a: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 587d5c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d60: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 587d65: mov bl, byte ptr [esp + 0x104]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587d6c: lea ecx, [esp + 0xc]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 587d70: movsx edx, bl
        R.push((R.edx >>> 0)); // 587d73: push edx
        R.push(0x8); // 587d74: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587d76: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 587d7b: test bl, bl
        if (!R.zf) { pc = 0x587e04; continue; } // 587d7d: jne 0x587e04
        pc = 0x587d83; continue;
      case 0x587d83:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0x1, 8); // 587d83: cmp byte ptr [edi + 0x5b], 1
        if (!R.zf) { pc = 0x587d9e; continue; } // 587d87: jne 0x587d9e
        pc = 0x587d89; continue;
      case 0x587d89:
        R.push(0x4); // 587d89: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587d8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587d90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587d93: test eax, eax
        if (R.zf) { pc = 0x587d9e; continue; } // 587d95: je 0x587d9e
        pc = 0x587d97; continue;
      case 0x587d97:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 587d97: xor eax, eax
        pc = 0x587e57; continue; // 587d99: jmp 0x587e57
      case 0x587d9e:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0x5, 8); // 587d9e: cmp byte ptr [edi + 0x5b], 5
        if (!R.cL) { pc = 0x587de2; continue; } // 587da2: jge 0x587de2
        pc = 0x587da4; continue;
      case 0x587da4:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 587da4: mov eax, dword ptr [edi + 0x39]
        R.push((R.eax >>> 0)); // 587da7: push eax
        R.push((R.edi >>> 0)); // 587da8: push edi
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 587da9: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 587dae: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587db1: test eax, eax
        if (R.zf) { pc = 0x587dc7; continue; } // 587db3: je 0x587dc7
        pc = 0x587db5; continue;
      case 0x587db5:
        R.push(0x4); // 587db5: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587db7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587dbc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587dbf: test eax, eax
        if (R.zf) { pc = 0x587e57; continue; } // 587dc1: je 0x587e57
        pc = 0x587dc7; continue;
      case 0x587dc7:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0x5, 8); // 587dc7: cmp byte ptr [edi + 0x5b], 5
        if (!R.cL) { pc = 0x587de2; continue; } // 587dcb: jge 0x587de2
        pc = 0x587dcd; continue;
      case 0x587dcd:
        R.push(0x4); // 587dcd: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587dcf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587dd4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587dd7: test eax, eax
        if (R.zf) { pc = 0x587de2; continue; } // 587dd9: je 0x587de2
        pc = 0x587ddb; continue;
      case 0x587ddb:
        R.eax = (0x1) | 0; // 587ddb: mov eax, 1
        pc = 0x587e57; continue; // 587de0: jmp 0x587e57
      case 0x587de2:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xf, 8); // 587de2: cmp byte ptr [edi + 0x5b], 0xf
        if (R.cLE) { pc = 0x587dfd; continue; } // 587de6: jle 0x587dfd
        pc = 0x587de8; continue;
      case 0x587de8:
        R.push(0x4); // 587de8: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587dea: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587def: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587df2: test eax, eax
        if (R.zf) { pc = 0x587dfd; continue; } // 587df4: je 0x587dfd
        pc = 0x587df6; continue;
      case 0x587df6:
        R.eax = (0x2) | 0; // 587df6: mov eax, 2
        pc = 0x587e57; continue; // 587dfb: jmp 0x587e57
      case 0x587dfd:
        R.eax = (0x3) | 0; // 587dfd: mov eax, 3
        pc = 0x587e57; continue; // 587e02: jmp 0x587e57
      case 0x587e04:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 587e04: cmp bl, 2
        if (!R.zf) { pc = 0x587e4d; continue; } // 587e07: jne 0x587e4d
        pc = 0x587e09; continue;
      case 0x587e09:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xf, 8); // 587e09: cmp byte ptr [edi + 0x5b], 0xf
        if (R.cLE) { pc = 0x587e3e; continue; } // 587e0d: jle 0x587e3e
        pc = 0x587e0f; continue;
      case 0x587e0f:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0x5, 8); // 587e0f: cmp byte ptr [esi + 0x5b], 5
        if (!R.cL) { pc = 0x587e19; continue; } // 587e13: jge 0x587e19
        pc = 0x587e15; continue;
      case 0x587e15:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 587e15: xor eax, eax
        pc = 0x587e57; continue; // 587e17: jmp 0x587e57
      case 0x587e19:
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 587e19: mov esi, dword ptr [esi + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 587e1c: test esi, esi
        if (R.zf) { pc = 0x587e3e; continue; } // 587e1e: je 0x587e3e
        pc = 0x587e20; continue;
      case 0x587e20:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0x5, 8); // 587e20: cmp byte ptr [esi + 0x44], 5
        if (!R.cL) { pc = 0x587e2d; continue; } // 587e24: jge 0x587e2d
        pc = 0x587e26; continue;
      case 0x587e26:
        R.eax = (0x1) | 0; // 587e26: mov eax, 1
        pc = 0x587e57; continue; // 587e2b: jmp 0x587e57
      case 0x587e2d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 587e2d: test esi, esi
        if (R.zf) { pc = 0x587e3e; continue; } // 587e2f: je 0x587e3e
        pc = 0x587e31; continue;
      case 0x587e31:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x5, 8); // 587e31: cmp byte ptr [esi + 0x3f], 5
        if (!R.cL) { pc = 0x587e3e; continue; } // 587e35: jge 0x587e3e
        pc = 0x587e37; continue;
      case 0x587e37:
        R.eax = (0x2) | 0; // 587e37: mov eax, 2
        pc = 0x587e57; continue; // 587e3c: jmp 0x587e57
      case 0x587e3e:
        R.push(0x3); // 587e3e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587e40: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587e45: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 587e48: add eax, 3
        pc = 0x587e57; continue; // 587e4b: jmp 0x587e57
      case 0x587e4d:
        R.push(0x3); // 587e4d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587e4f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587e54: add esp, 4
        pc = 0x587e57; continue;
      case 0x587e57:
        R.push((R.eax >>> 0)); // 587e57: push eax
        R.push(0x9); // 587e58: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 587e5a: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587e5e: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 587e63: mov ecx, dword ptr [edi + 0x39]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 587e66: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 587e6a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 587e6b: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 587e71: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 587e72: call 0x7861e0
        R.ebx = (R.pop()) | 0; // 587e77: pop ebx
        pc = 0x587e78; continue;
      case 0x587e78:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 587e78: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 587e7f: pop edi
        R.esi = (R.pop()) | 0; // 587e80: pop esi
        /* fs */ // 587e81: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 587e88: add esp, 0xec
        return R.ret(0); // 587e8e: ret 
      default: throw new Error(`f_587c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
