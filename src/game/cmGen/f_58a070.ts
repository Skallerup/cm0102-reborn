// 0x58a070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58a070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58a070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58a070:
        R.eax = (0) | 0; // 58a070: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 58a076: push -1
        R.push(0x958c7b); // 58a078: push 0x958c7b
        R.push((R.eax >>> 0)); // 58a07d: push eax
        /* fs */ // 58a07e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 58a085: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 58a08b: push ebx
        R.push((R.esi >>> 0)); // 58a08c: push esi
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 58a08d: mov esi, dword ptr [esp + 0xf8]
        R.push((R.edi >>> 0)); // 58a094: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58a095: test esi, esi
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a097: je 0x58a1f1
        pc = 0x58a09d; continue;
      case 0x58a09d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 58a09d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a0a0: test eax, eax
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0a2: je 0x58a1f1
        pc = 0x58a0a8; continue;
      case 0x58a0a8:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 58a0a8: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a0ab: test eax, eax
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0ad: je 0x58a1f1
        pc = 0x58a0b3; continue;
      case 0x58a0b3:
        R.edi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 58a0b3: mov edi, dword ptr [esp + 0x100]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 58a0ba: test edi, edi
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0bc: je 0x58a1f1
        pc = 0x58a0c2; continue;
      case 0x58a0c2:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 58a0c2: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a0c5: test eax, eax
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0c7: je 0x58a1f1
        pc = 0x58a0cd; continue;
      case 0x58a0cd:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 58a0cd: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a0d0: test eax, eax
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0d2: je 0x58a1f1
        pc = 0x58a0d8; continue;
      case 0x58a0d8:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 58a0d8: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58a0db: test ecx, ecx
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0dd: je 0x58a1f1
        pc = 0x58a0e3; continue;
      case 0x58a0e3:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 58a0e3: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a0e9: test eax, eax
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0eb: je 0x58a1f1
        pc = 0x58a0f1; continue;
      case 0x58a0f1:
        R.ebx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 58a0f1: mov ebx, dword ptr [esp + 0x104]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58a0f8: test ebx, ebx
        if (R.zf) { pc = 0x58a1f1; continue; } // 58a0fa: je 0x58a1f1
        pc = 0x58a100; continue;
      case 0x58a100:
        R.push(0x0); // 58a100: push 0
        R.push(0xbe3); // 58a102: push 0xbe3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a107: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 58a10b: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58a110: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a112: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 58a116: push eax
        R.push(0x0); // 58a117: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 58a119: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a124: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58a129: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 58a12c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a12f: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 58a133: push edx
        R.push(0x1); // 58a134: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a136: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 58a13b: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 58a13e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 58a141: push ecx
        R.push(0x2); // 58a142: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a144: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a148: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58a14d: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a150: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 58a154: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 58a157: push eax
        R.push(0x3); // 58a158: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a15a: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58a15f: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 58a161: push ecx
        R.push(0x4); // 58a162: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a164: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a168: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 58a16d: mov edx, dword ptr [esi + 0x61]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58a170: xor eax, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a172: lea ecx, [esp + 0xc]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 58a176: cmp word ptr [edx + 0xb], 0x1c52
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 58a17c: setg al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58a17f: inc eax
        R.push((R.eax >>> 0)); // 58a180: push eax
        R.push(0x5); // 58a181: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a183: call 0x785790
        R.esi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 58a188: mov esi, dword ptr [edi + 0xcf]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a18e: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58a192: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 58a194: push eax
        R.push(0x6); // 58a195: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a197: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58a19c: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 58a19f: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a1a2: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 58a1a6: push edx
        R.push(0x7); // 58a1a7: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a1a9: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 58a1ae: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 58a1b1: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 58a1b4: push ecx
        R.push(0x8); // 58a1b5: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a1b7: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a1bb: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58a1c0: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a1c3: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 58a1c7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 58a1ca: push eax
        R.push(0x9); // 58a1cb: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a1cd: call 0x785790
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58a1d2: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 58a1d4: push ecx
        R.push(0xa); // 58a1d5: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a1d7: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a1db: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 58a1e0: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 58a1e6: lea edx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 58a1ea: push edi
        R.push((R.edx >>> 0)); // 58a1eb: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 58a1ec: call 0x7861e0
        pc = 0x58a1f1; continue;
      case 0x58a1f1:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 58a1f1: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 58a1f8: pop edi
        R.esi = (R.pop()) | 0; // 58a1f9: pop esi
        R.ebx = (R.pop()) | 0; // 58a1fa: pop ebx
        /* fs */ // 58a1fb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 58a202: add esp, 0xec
        return R.ret(0); // 58a208: ret 
      default: throw new Error(`f_58a070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
