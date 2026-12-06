// 0x75cfc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 757f30=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7dab90=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_75cfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x75cfc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x75cfc0:
        R.eax = (0) | 0; // 75cfc0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 75cfc6: push -1
        R.push(0x95da1b); // 75cfc8: push 0x95da1b
        R.push((R.eax >>> 0)); // 75cfcd: push eax
        /* fs */ // 75cfce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 75cfd5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 75cfdb: push ebx
        R.push((R.esi >>> 0)); // 75cfdc: push esi
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 75cfdd: mov esi, dword ptr [esp + 0xf8]
        R.push((R.edi >>> 0)); // 75cfe4: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75cfe5: test esi, esi
        if (R.zf) { pc = 0x75d1f6; continue; } // 75cfe7: je 0x75d1f6
        pc = 0x75cfed; continue;
      case 0x75cfed:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75cfed: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75cff3: test eax, eax
        if (R.zf) { pc = 0x75d1f6; continue; } // 75cff5: je 0x75d1f6
        pc = 0x75cffb; continue;
      case 0x75cffb:
        R.push((R.esi >>> 0)); // 75cffb: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 75cffc: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75d001: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75d004: test eax, eax
        if (!R.zf) { pc = 0x75d1f6; continue; } // 75d006: jne 0x75d1f6
        pc = 0x75d00c; continue;
      case 0x75d00c:
        R.edi = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 75d00c: mov edi, dword ptr [esp + 0x108]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75d013: test edi, edi
        if (R.zf) { pc = 0x75d1f6; continue; } // 75d015: je 0x75d1f6
        pc = 0x75d01b; continue;
      case 0x75d01b:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 75d01b: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75d01e: test eax, eax
        if (R.zf) { pc = 0x75d1f6; continue; } // 75d020: je 0x75d1f6
        pc = 0x75d026; continue;
      case 0x75d026:
        R.ebx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 75d026: mov ebx, dword ptr [esp + 0x104]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 75d02d: test ebx, ebx
        if (R.zf) { pc = 0x75d1f6; continue; } // 75d02f: je 0x75d1f6
        pc = 0x75d035; continue;
      case 0x75d035:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 75d035: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75d038: test eax, eax
        if (R.zf) { pc = 0x75d1f6; continue; } // 75d03a: je 0x75d1f6
        pc = 0x75d040; continue;
      case 0x75d040:
        R.push(0x0); // 75d040: push 0
        R.push(0xbe4); // 75d042: push 0xbe4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d047: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 75d04b: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75d050: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 75d056: mov dword ptr [esp + 0xf4], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75d061: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 75d063: push ecx
        R.push(0x0); // 75d064: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d066: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d06a: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75d06f: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 75d075: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75d078: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75d07b: push ecx
        R.push(0x1); // 75d07c: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d07e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d082: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75d087: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 75d08d: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75d090: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75d093: push ecx
        R.push(0x2); // 75d094: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d096: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d09a: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75d09f: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 75d0a5: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75d0a8: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75d0ab: push ecx
        R.push(0x3); // 75d0ac: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d0ae: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d0b2: call 0x785790
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75d0b7: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d0b9: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 75d0bd: push edx
        R.push(0x4); // 75d0be: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d0c0: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75d0c5: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75d0c8: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75d0cb: push ecx
        R.push(0x5); // 75d0cc: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d0ce: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d0d2: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 75d0d7: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d0da: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75d0de: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75d0e1: push eax
        R.push(0x6); // 75d0e2: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d0e4: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75d0e9: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75d0ec: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d0ef: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 75d0f3: push edx
        R.push(0x7); // 75d0f4: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d0f6: call 0x785790
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 75d0fb: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d0fd: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 75d101: push eax
        R.push(0x8); // 75d102: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d104: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 75d109: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75d10c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d10f: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 75d113: push edx
        R.push(0x9); // 75d114: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d116: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 75d11b: mov eax, dword ptr [ebx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75d11e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75d121: push ecx
        R.push(0xa); // 75d122: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d124: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d128: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 75d12d: mov edx, dword ptr [ebx + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d130: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75d134: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75d137: push eax
        R.push(0xb); // 75d138: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d13a: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75d13f: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 75d141: push ecx
        R.push(0xc); // 75d142: push 0xc
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d144: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d148: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 75d14d: mov edx, dword ptr [esp + 0x100]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d154: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 75d158: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 75d15a: push eax
        R.push(0xd); // 75d15b: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d15d: call 0x785790
        R.push(0x5); // 75d162: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75d164: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 75d169: movsx ecx, byte ptr [edi + 0x5b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75d16d: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 75d170: add eax, 0xa
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 75d173: cmp ecx, eax
        R.push(0x2); // 75d175: push 2
        if (R.cLE) { pc = 0x75d183; continue; } // 75d177: jle 0x75d183
        pc = 0x75d179; continue;
      case 0x75d179:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75d179: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75d17e: add esp, 4
        pc = 0x75d18e; continue; // 75d181: jmp 0x75d18e
      case 0x75d183:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75d183: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75d188: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 75d18b: add eax, 2
        pc = 0x75d18e; continue;
      case 0x75d18e:
        R.push((R.eax >>> 0)); // 75d18e: push eax
        R.push(0xe); // 75d18f: push 0xe
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d191: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d195: call 0x785790
        R.push((R.esi >>> 0)); // 75d19a: push esi
        R.call(0x757f30, { n: 1, thisEcx: false, calleeClean: false }); // 75d19b: call 0x757f30
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75d1a0: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 75d1a3: mov edi, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75d1a5: lea ecx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 75d1a9: push edi
        R.push(0xf); // 75d1aa: push 0xf
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d1ac: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 75d1b1: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75d1b4: test eax, eax
        if (R.zf) { pc = 0x75d1bd; continue; } // 75d1b6: je 0x75d1bd
        pc = 0x75d1b8; continue;
      case 0x75d1b8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75d1b8: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 75d1ba: push edx
        pc = 0x75d1bf; continue; // 75d1bb: jmp 0x75d1bf
      case 0x75d1bd:
        R.push(0xffffffff); // 75d1bd: push -1
        pc = 0x75d1bf; continue;
      case 0x75d1bf:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 75d1bf: mov ecx, dword ptr [0xb74430]
        R.push((R.edi >>> 0)); // 75d1c5: push edi
        R.push((R.esi >>> 0)); // 75d1c6: push esi
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 75d1c7: call 0x7dab90
        R.push((R.eax >>> 0)); // 75d1cc: push eax
        R.push(0x10); // 75d1cd: push 0x10
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d1cf: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d1d3: call 0x785790
        R.push(0x2); // 75d1d8: push 2
        R.push(0x11); // 75d1da: push 0x11
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75d1dc: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75d1e0: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 75d1e5: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 75d1eb: lea eax, [esp + 0xc]
        R.push((R.esi >>> 0)); // 75d1ef: push esi
        R.push((R.eax >>> 0)); // 75d1f0: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 75d1f1: call 0x7861e0
        pc = 0x75d1f6; continue;
      case 0x75d1f6:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 75d1f6: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 75d1fd: pop edi
        R.esi = (R.pop()) | 0; // 75d1fe: pop esi
        R.ebx = (R.pop()) | 0; // 75d1ff: pop ebx
        /* fs */ // 75d200: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 75d207: add esp, 0xec
        return R.ret(4); // 75d20d: ret 0x10
      default: throw new Error(`f_75cfc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
