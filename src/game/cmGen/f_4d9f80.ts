// 0x4d9f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8c1870=1tc, 8c5cf0=3tc, 8c5e40=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d9f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d9f80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d9f80:
        R.eax = (0) | 0; // 4d9f80: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d9f86: push -1
        R.push(0x956fab); // 4d9f88: push 0x956fab
        R.push((R.eax >>> 0)); // 4d9f8d: push eax
        /* fs */ // 4d9f8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e0, 32)) | 0; // 4d9f95: sub esp, 0x2e0
        R.push((R.ebx >>> 0)); // 4d9f9b: push ebx
        R.push((R.esi >>> 0)); // 4d9f9c: push esi
        R.push((R.edi >>> 0)); // 4d9f9d: push edi
        R.edi = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 4d9f9e: mov edi, dword ptr [esp + 0x2fc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d9fa5: test edi, edi
        if (!R.zf) { pc = 0x4da010; continue; } // 4d9fa7: jne 0x4da010
        pc = 0x4d9fa9; continue;
      case 0x4d9fa9:
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 4d9fa9: lea eax, [esp + 0xec]
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 4d9fb0: lea ecx, [esp + 0x1ec]
        R.push((R.eax >>> 0)); // 4d9fb7: push eax
        R.push((R.ecx >>> 0)); // 4d9fb8: push ecx
        R.push((R.edi >>> 0)); // 4d9fb9: push edi
        R.push((R.edi >>> 0)); // 4d9fba: push edi
        R.push(0x9a8190); // 4d9fbb: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d9fc0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d9fc5: add esp, 0x14
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 4d9fc8: lea edx, [esp + 0xec]
        R.eax = (((R.esp + 0x1ec) | 0)) | 0; // 4d9fcf: lea eax, [esp + 0x1ec]
        R.push(0x2d91); // 4d9fd6: push 0x2d91
        R.push((R.edx >>> 0)); // 4d9fdb: push edx
        R.push((R.eax >>> 0)); // 4d9fdc: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d9fdd: call 0x90d130
        R.push((R.eax >>> 0)); // 4d9fe2: push eax
        R.push(0x9870e8); // 4d9fe3: push 0x9870e8
        R.push(0xae24d0); // 4d9fe8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d9fed: call 0x944c9f
        R.push((R.edi >>> 0)); // 4d9ff2: push edi
        R.push(0xae24d0); // 4d9ff3: push 0xae24d0
        R.push(0x9870e0); // 4d9ff8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d9ffd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4da002: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4da005: mov dword ptr [0xb67a34], edi
        pc = 0x4da174; continue; // 4da00b: jmp 0x4da174
      case 0x4da010:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4da010: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da013: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da019: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da01b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4da01e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da021: add ecx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4da023: mov eax, dword ptr [edi]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4da025: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4da028: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4da02b: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4da02e: mov ecx, dword ptr [0xde1f54]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4da034: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4da037: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4da03c: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 4da03f: push esi
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 4da040: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da045: test eax, eax
        if (!R.zf) { pc = 0x4da174; continue; } // 4da047: jne 0x4da174
        pc = 0x4da04d; continue;
      case 0x4da04d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4da04d: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4da053: push eax
        R.push((R.eax >>> 0)); // 4da054: push eax
        R.push((R.esi >>> 0)); // 4da055: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4da056: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da05b: test eax, eax
        if (!R.zf) { pc = 0x4da174; continue; } // 4da05d: jne 0x4da174
        pc = 0x4da063; continue;
      case 0x4da063:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4da063: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4da069: push eax
        R.push((R.esi >>> 0)); // 4da06a: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 4da06b: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da070: test eax, eax
        if (!R.zf) { pc = 0x4da174; continue; } // 4da072: jne 0x4da174
        pc = 0x4da078; continue;
      case 0x4da078:
        R.push((R.eax >>> 0)); // 4da078: push eax
        R.push(0xbc2); // 4da079: push 0xbc2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da07e: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4da082: call 0x77bbe0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4da087: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0x0); // 4da089: mov dword ptr [esp + 0x2f4], 0
        R.push((R.ecx >>> 0)); // 4da094: push ecx
        R.push(0x0); // 4da095: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da097: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da09b: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da0a0: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4da0a2: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4da0a6: push edx
        R.push(0x2); // 4da0a7: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da0a9: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4da0ae: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4da0b1: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4da0b4: push ecx
        R.push(0x3); // 4da0b5: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da0b7: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da0bb: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4da0c0: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4da0c3: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4da0c7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4da0ca: push eax
        R.push(0x4); // 4da0cb: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da0cd: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4da0d2: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4da0d5: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4da0d8: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4da0dc: push edx
        R.push(0x5); // 4da0dd: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da0df: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4da0e4: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4da0e7: shr al, 4
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4da0ea: movsx ecx, al
        R.push((R.ecx >>> 0)); // 4da0ed: push ecx
        R.push(0x6); // 4da0ee: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da0f0: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da0f4: call 0x785790
        R.push(0x0); // 4da0f9: push 0
        R.push(0x7); // 4da0fb: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da0fd: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da101: call 0x785790
        R.edx = (((R.m.u16(((R.edi + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 4da106: movsx edx, word ptr [edi + 0x2d]
        R.push((R.edx >>> 0)); // 4da10a: push edx
        R.push(0x8); // 4da10b: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da10d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da111: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da116: xor eax, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4da118: lea ecx, [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4da11c: mov ax, word ptr [edi + 0x2f]
        R.push((R.eax >>> 0)); // 4da120: push eax
        R.push(0x9); // 4da121: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da123: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4da128: mov ecx, dword ptr [edi + 0xc]
        R.push((R.ecx >>> 0)); // 4da12b: push ecx
        R.push(0xa); // 4da12c: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da12e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da132: call 0x785790
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xa, 8); // 4da137: cmp byte ptr [esi + 0x59], 0xa
        if (!R.cL) { pc = 0x4da156; continue; } // 4da13b: jge 0x4da156
        pc = 0x4da13d; continue;
      case 0x4da13d:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0x5, 8); // 4da13d: cmp byte ptr [esi + 0x5b], 5
        if (!R.cL) { pc = 0x4da156; continue; } // 4da141: jge 0x4da156
        pc = 0x4da143; continue;
      case 0x4da143:
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4da143: mov esi, dword ptr [esi + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4da146: test esi, esi
        if (R.zf) { pc = 0x4da156; continue; } // 4da148: je 0x4da156
        pc = 0x4da14a; continue;
      case 0x4da14a:
        R.sub(R.m.u16(((R.esi + 0xd) | 0) >>> 0), 0x128e, 16); // 4da14a: cmp word ptr [esi + 0xd], 0x128e
        if (R.cLE) { pc = 0x4da156; continue; } // 4da150: jle 0x4da156
        pc = 0x4da152; continue;
      case 0x4da152:
        R.push(0x1); // 4da152: push 1
        pc = 0x4da158; continue; // 4da154: jmp 0x4da158
      case 0x4da156:
        R.push(0x0); // 4da156: push 0
        pc = 0x4da158; continue;
      case 0x4da158:
        R.push(0xb); // 4da158: push 0xb
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4da15a: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da15e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da163: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4da169: lea edx, [esp + 0xc]
        R.push((R.ebx >>> 0)); // 4da16d: push ebx
        R.push((R.edx >>> 0)); // 4da16e: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4da16f: call 0x7861e0
        pc = 0x4da174; continue;
      case 0x4da174:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 4da174: mov ecx, dword ptr [esp + 0x2ec]
        R.edi = (R.pop()) | 0; // 4da17b: pop edi
        R.esi = (R.pop()) | 0; // 4da17c: pop esi
        R.ebx = (R.pop()) | 0; // 4da17d: pop ebx
        /* fs */ // 4da17e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2ec, 32)) | 0; // 4da185: add esp, 0x2ec
        return R.ret(1); // 4da18b: ret 4
      default: throw new Error(`f_4d9f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
