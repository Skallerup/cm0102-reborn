// 0x41a630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7863f0=2tc, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41a630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41a630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41a630:
        R.eax = (0) | 0; // 41a630: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 41a636: push -1
        R.push(0x953f0b); // 41a638: push 0x953f0b
        R.push((R.eax >>> 0)); // 41a63d: push eax
        /* fs */ // 41a63e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 41a645: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 41a64b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 41a64c: mov ebx, dword ptr [esp + 0xf4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 41a653: test ebx, ebx
        R.push((R.esi >>> 0)); // 41a655: push esi
        if (R.zf) { pc = 0x41a8bd; continue; } // 41a656: je 0x41a8bd
        pc = 0x41a65c; continue;
      case 0x41a65c:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 41a65c: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a65f: test eax, eax
        if (R.zf) { pc = 0x41a8bd; continue; } // 41a661: je 0x41a8bd
        pc = 0x41a667; continue;
      case 0x41a667:
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 41a667: mov esi, dword ptr [esp + 0xfc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41a66e: test esi, esi
        if (R.zf) { pc = 0x41a8bd; continue; } // 41a670: je 0x41a8bd
        pc = 0x41a676; continue;
      case 0x41a676:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a676: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a67c: test eax, eax
        if (R.zf) { pc = 0x41a8bd; continue; } // 41a67e: je 0x41a8bd
        pc = 0x41a684; continue;
      case 0x41a684:
        R.push((R.edi >>> 0)); // 41a684: push edi
        R.push(0x0); // 41a685: push 0
        R.push(0xbc9); // 41a687: push 0xbc9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a68c: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 41a690: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41a695: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a697: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 41a69b: push eax
        R.push(0x0); // 41a69c: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 41a69e: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a6a9: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 41a6ae: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 41a6b1: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a6b4: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 41a6b8: push edx
        R.push(0x1); // 41a6b9: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a6bb: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 41a6c0: mov eax, dword ptr [ebx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41a6c3: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41a6c6: push ecx
        R.push(0x2); // 41a6c7: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a6c9: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a6cd: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 41a6d2: mov edx, dword ptr [ebx + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a6d5: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41a6d9: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41a6dc: push eax
        R.push(0x3); // 41a6dd: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a6df: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a6e4: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 41a6e6: push ecx
        R.push(0x4); // 41a6e7: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a6e9: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a6ed: call 0x785790
        R.push(0x3); // 41a6f2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a6f4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a6f9: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a6fc: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 41a700: push eax
        R.push(0x5); // 41a701: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a703: call 0x785790
        R.push(0x0); // 41a708: push 0
        R.push(0x0); // 41a70a: push 0
        R.push(0x1); // 41a70c: push 1
        R.push(0x0); // 41a70e: push 0
        R.push((R.esi >>> 0)); // 41a710: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 41a711: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 41a716: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a719: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 41a71d: push eax
        R.push(0x6); // 41a71e: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a720: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a725: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a72b: test eax, eax
        if (R.zf) { pc = 0x41a79a; continue; } // 41a72d: je 0x41a79a
        pc = 0x41a72f; continue;
      case 0x41a72f:
        R.push(0x0); // 41a72f: push 0
        R.push(0x0); // 41a731: push 0
        R.push(0x1); // 41a733: push 1
        R.push(0x1); // 41a735: push 1
        R.push((R.esi >>> 0)); // 41a737: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 41a738: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 41a73d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a740: test eax, eax
        if (!R.zf) { pc = 0x41a79a; continue; } // 41a742: jne 0x41a79a
        pc = 0x41a744; continue;
      case 0x41a744:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a744: mov edx, dword ptr [esi + 0xcf]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a74a: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 41a74e: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 41a750: push eax
        R.push(0x7); // 41a751: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a753: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a758: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 41a75e: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a761: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41a765: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41a768: push eax
        R.push(0x8); // 41a769: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a76b: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a770: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 41a776: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 41a779: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41a77d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41a780: push eax
        R.push(0x9); // 41a781: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a783: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41a788: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 41a78e: mov edx, dword ptr [ecx + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41a791: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41a794: push eax
        pc = 0x41a868; continue; // 41a795: jmp 0x41a868
      case 0x41a79a:
        R.push(0x2); // 41a79a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a79c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a7a1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a7a4: test eax, eax
        if (R.zf) { pc = 0x41a7d5; continue; } // 41a7a6: je 0x41a7d5
        pc = 0x41a7a8; continue;
      case 0x41a7a8:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 41a7a8: xor edi, edi
        pc = 0x41a7aa; continue;
      case 0x41a7aa:
        R.push(0x5); // 41a7aa: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a7ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a7b1: add esp, 4
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 41a7b4: inc edi
        R.sub((R.edi >>> 0), 0x3e8, 32); // 41a7b5: cmp edi, 0x3e8
        if (!R.cL) { pc = 0x41a7c8; continue; } // 41a7bb: jge 0x41a7c8
        pc = 0x41a7bd; continue;
      case 0x41a7bd:
        R.ecx = (R.m.u32(((R.esi + R.eax * 4 + 0x19f) | 0) >>> 0)) | 0; // 41a7bd: mov ecx, dword ptr [esi + eax*4 + 0x19f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41a7c4: test ecx, ecx
        if (R.zf) { pc = 0x41a7aa; continue; } // 41a7c6: je 0x41a7aa
        pc = 0x41a7c8; continue;
      case 0x41a7c8:
        R.eax = (R.m.u32(((R.esi + R.eax * 4 + 0x19f) | 0) >>> 0)) | 0; // 41a7c8: mov eax, dword ptr [esi + eax*4 + 0x19f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a7cf: test eax, eax
        if (R.zf) { pc = 0x41a7e6; continue; } // 41a7d1: je 0x41a7e6
        pc = 0x41a7d3; continue;
      case 0x41a7d3:
        pc = 0x41a7df; continue; // 41a7d3: jmp 0x41a7df
      case 0x41a7d5:
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 41a7d5: mov eax, dword ptr [esi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a7db: test eax, eax
        if (R.zf) { pc = 0x41a7e6; continue; } // 41a7dd: je 0x41a7e6
        pc = 0x41a7df; continue;
      case 0x41a7df:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 41a7df: mov edi, dword ptr [eax]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 41a7e1: cmp edi, -1
        if (!R.zf) { pc = 0x41a811; continue; } // 41a7e4: jne 0x41a811
        pc = 0x41a7e6; continue;
      case 0x41a7e6:
        R.push(0xffffffff); // 41a7e6: push -1
        R.push(0x7); // 41a7e8: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a7ea: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a7ee: call 0x785790
        R.push(0xffffffff); // 41a7f3: push -1
        R.push(0x8); // 41a7f5: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a7f7: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a7fb: call 0x785790
        R.push(0xffffffff); // 41a800: push -1
        R.push(0x9); // 41a802: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a804: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a808: call 0x785790
        R.push(0xffffffff); // 41a80d: push -1
        pc = 0x41a868; continue; // 41a80f: jmp 0x41a868
      case 0x41a811:
        R.push((R.edi >>> 0)); // 41a811: push edi
        R.push(0x7); // 41a812: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a814: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a818: call 0x785790
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 41a81d: lea ecx, [edi + edi*4]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41a820: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.edi + R.ecx * 2) | 0)) | 0; // 41a826: lea eax, [edi + ecx*2]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 41a829: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 41a82c: shl edi, 1
        R.eax = (R.m.u32(((R.edi + R.edx + 0x4) | 0) >>> 0)) | 0; // 41a82e: mov eax, dword ptr [edi + edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41a832: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41a835: push ecx
        R.push(0x8); // 41a836: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a838: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a83c: call 0x785790
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41a841: mov edx, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.edi + R.edx + 0x8) | 0) >>> 0)) | 0; // 41a847: mov eax, dword ptr [edi + edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41a84b: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41a84e: push ecx
        R.push(0x9); // 41a84f: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a851: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a855: call 0x785790
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41a85a: mov edx, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.edi + R.edx + 0xc) | 0) >>> 0)) | 0; // 41a860: mov eax, dword ptr [edi + edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41a864: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41a867: push ecx
        pc = 0x41a868; continue;
      case 0x41a868:
        R.push(0xa); // 41a868: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41a86a: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41a86e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 41a873: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 41a879: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 41a87a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a87f: test eax, eax
        R.edi = (R.pop()) | 0; // 41a881: pop edi
        if (!R.zf) { pc = 0x41a8a9; continue; } // 41a882: jne 0x41a8a9
        pc = 0x41a884; continue;
      case 0x41a884:
        R.esi = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 41a884: mov esi, dword ptr [esi + 0x53]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41a887: test esi, esi
        if (R.zf) { pc = 0x41a8bd; continue; } // 41a889: je 0x41a8bd
        pc = 0x41a88b; continue;
      case 0x41a88b:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 41a88b: mov edx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 41a88e: cmp word ptr [edx + 0xb], 0x1c52
        if (R.cLE) { pc = 0x41a8bd; continue; } // 41a894: jle 0x41a8bd
        pc = 0x41a896; continue;
      case 0x41a896:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 41a896: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 41a89c: lea eax, [esp + 8]
        R.push((R.esi >>> 0)); // 41a8a0: push esi
        R.push((R.eax >>> 0)); // 41a8a1: push eax
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 41a8a2: call 0x7863f0
        pc = 0x41a8bd; continue; // 41a8a7: jmp 0x41a8bd
      case 0x41a8a9:
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 41a8a9: mov ecx, dword ptr [ebx + 0x39]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 41a8ac: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 41a8b0: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 41a8b1: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 41a8b7: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 41a8b8: call 0x7861e0
        pc = 0x41a8bd; continue;
      case 0x41a8bd:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 41a8bd: mov ecx, dword ptr [esp + 0xe8]
        R.esi = (R.pop()) | 0; // 41a8c4: pop esi
        R.ebx = (R.pop()) | 0; // 41a8c5: pop ebx
        /* fs */ // 41a8c6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 41a8cd: add esp, 0xec
        return R.ret(2); // 41a8d3: ret 8
      default: throw new Error(`f_41a630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
