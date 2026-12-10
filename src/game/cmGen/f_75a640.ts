// 0x75a640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 544520=2, 546ab0=2, 5481a0=1t, 5b7d20=1, 600a50=5, 735870=3tc, 757fa0=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7863f0=2tc, 7dab90=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_75a640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x75a640;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x75a640:
        R.push(0xffffffff); // 75a640: push -1
        R.push(0x95d9bb); // 75a642: push 0x95d9bb
        R.eax = (0) | 0; // 75a647: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 75a64d: push eax
        /* fs */ // 75a64e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 75a655: sub esp, 0xe4
        R.push((R.ebp >>> 0)); // 75a65b: push ebp
        R.push((R.esi >>> 0)); // 75a65c: push esi
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 75a65d: mov esi, dword ptr [esp + 0xfc]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 75a664: mov dword ptr [esp + 8], ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75a668: test esi, esi
        if (R.zf) { pc = 0x75a926; continue; } // 75a66a: je 0x75a926
        pc = 0x75a670; continue;
      case 0x75a670:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 75a670: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75a673: test eax, eax
        if (R.zf) { pc = 0x75a926; continue; } // 75a675: je 0x75a926
        pc = 0x75a67b; continue;
      case 0x75a67b:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a67b: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75a67e: test eax, eax
        if (R.zf) { pc = 0x75a926; continue; } // 75a680: je 0x75a926
        pc = 0x75a686; continue;
      case 0x75a686:
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 75a686: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75a68c: test ecx, ecx
        if (R.zf) { pc = 0x75a926; continue; } // 75a68e: je 0x75a926
        pc = 0x75a694; continue;
      case 0x75a694:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 75a694: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75a697: test ecx, ecx
        if (R.zf) { pc = 0x75a926; continue; } // 75a699: je 0x75a926
        pc = 0x75a69f; continue;
      case 0x75a69f:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75a69f: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75a6a2: test ecx, ecx
        if (R.zf) { pc = 0x75a926; continue; } // 75a6a4: je 0x75a926
        pc = 0x75a6aa; continue;
      case 0x75a6aa:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 75a6aa: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 75a6b0: push eax
        R.push((R.esi >>> 0)); // 75a6b1: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 75a6b2: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 75a6b7: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 75a6b9: test ebp, ebp
        if (R.zf) { pc = 0x75a926; continue; } // 75a6bb: je 0x75a926
        pc = 0x75a6c1; continue;
      case 0x75a6c1:
        R.push((R.ebx >>> 0)); // 75a6c1: push ebx
        R.push((R.edi >>> 0)); // 75a6c2: push edi
        R.push(0x0); // 75a6c3: push 0
        R.push(0xbe8); // 75a6c5: push 0xbe8
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a6ca: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 75a6ce: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75a6d3: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a6d5: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a6d9: push eax
        R.push(0x0); // 75a6da: push 0
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, 0x0); // 75a6dc: mov dword ptr [esp + 0x104], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a6e7: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 75a6ec: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75a6ef: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a6f2: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75a6f6: push edx
        R.push(0x1); // 75a6f7: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a6f9: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 75a6fe: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75a701: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75a704: push ecx
        R.push(0x2); // 75a705: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a707: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a70b: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75a710: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a713: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75a717: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75a71a: push eax
        R.push(0x3); // 75a71b: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a71d: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a722: mov ecx, dword ptr [esi + 0x39]
        R.edi = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 75a725: mov edi, dword ptr [ecx + 0xcf]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a72b: lea ecx, [esp + 0x14]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75a72f: mov edx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 75a731: push edx
        R.push(0x4); // 75a732: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a734: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75a739: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75a73c: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75a73f: push ecx
        R.push(0x5); // 75a740: push 5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a742: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a746: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 75a74b: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a74e: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75a752: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75a755: push eax
        R.push(0x6); // 75a756: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a758: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75a75d: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75a760: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a763: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75a767: push edx
        R.push(0x7); // 75a768: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a76a: call 0x785790
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a76f: mov edi, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a772: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75a776: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 75a778: push eax
        R.push(0x8); // 75a779: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a77b: call 0x785790
        R.push((R.esi >>> 0)); // 75a780: push esi
        R.call(0x5481a0, { n: 1, thisEcx: true, calleeClean: false }); // 75a781: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75a786: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a789: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a78d: push eax
        R.push(0x9); // 75a78e: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a790: call 0x785790
        R.push(0x2); // 75a795: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75a797: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75a79c: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a79f: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a7a3: push eax
        R.push(0xa); // 75a7a4: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a7a6: call 0x785790
        R.push((R.esi >>> 0)); // 75a7ab: push esi
        R.call(0x757fa0, { n: 1, thisEcx: false, calleeClean: false }); // 75a7ac: call 0x757fa0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75a7b1: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 75a7b4: mov ebx, eax
        R.push((R.ebx >>> 0)); // 75a7b6: push ebx
        R.push(0xb); // 75a7b7: push 0xb
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a7b9: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a7bd: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 75a7c2: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75a7c5: test eax, eax
        if (R.zf) { pc = 0x75a7ce; continue; } // 75a7c7: je 0x75a7ce
        pc = 0x75a7c9; continue;
      case 0x75a7c9:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75a7c9: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 75a7cb: push ecx
        pc = 0x75a7d0; continue; // 75a7cc: jmp 0x75a7d0
      case 0x75a7ce:
        R.push(0xffffffff); // 75a7ce: push -1
        pc = 0x75a7d0; continue;
      case 0x75a7d0:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 75a7d0: mov ecx, dword ptr [0xb74430]
        R.push((R.ebx >>> 0)); // 75a7d6: push ebx
        R.push((R.edi >>> 0)); // 75a7d7: push edi
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 75a7d8: call 0x7dab90
        R.push((R.eax >>> 0)); // 75a7dd: push eax
        R.push(0xc); // 75a7de: push 0xc
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a7e0: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a7e4: call 0x785790
        R.push((R.edi >>> 0)); // 75a7e9: push edi
        R.push((R.esi >>> 0)); // 75a7ea: push esi
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 75a7eb: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75a7f0: add esp, 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a7f3: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a7f7: push eax
        R.push(0xd); // 75a7f8: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a7fa: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75a7ff: mov edx, dword ptr [esi + 0x61]
        R.push((R.edx >>> 0)); // 75a802: push edx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 75a803: call 0x5b7d20
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75a808: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75a80b: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a80e: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a812: push eax
        R.push(0xe); // 75a813: push 0xe
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a815: call 0x785790
        R.ebx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 75a81a: mov ebx, dword ptr [esp + 0x108]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a821: lea ecx, [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75a825: push ebx
        R.push(0xf); // 75a826: push 0xf
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a828: call 0x785790
        R.ecx = (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 75a82d: movsx ecx, byte ptr [ebp + 0x44]
        R.push((R.ecx >>> 0)); // 75a831: push ecx
        R.push(0x10); // 75a832: push 0x10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a834: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a838: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 75a83d: movsx edx, byte ptr [esi + 0x18]
        R.push((R.edx >>> 0)); // 75a841: push edx
        R.push(0x11); // 75a842: push 0x11
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a844: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a848: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a84d: mov eax, dword ptr [esi + 0x39]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 75a850: xor edi, edi
        R.push((R.edi >>> 0)); // 75a852: push edi
        R.push((R.edi >>> 0)); // 75a853: push edi
        R.push(0x1); // 75a854: push 1
        R.push((R.edi >>> 0)); // 75a856: push edi
        R.push((R.eax >>> 0)); // 75a857: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 75a858: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75a85d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75a860: test eax, eax
        if (!R.zf) { pc = 0x75a87f; continue; } // 75a862: jne 0x75a87f
        pc = 0x75a864; continue;
      case 0x75a864:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a864: mov ecx, dword ptr [esi + 0x39]
        R.push(0x83); // 75a867: push 0x83
        R.push((R.esi >>> 0)); // 75a86c: push esi
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 75a86d: mov edx, dword ptr [ecx + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75a873: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 75a877: push edx
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 75a878: call 0x735870
        R.edi = ((R.eax >>> 0)) | 0; // 75a87d: mov edi, eax
        pc = 0x75a87f; continue;
      case 0x75a87f:
        R.push((R.edi >>> 0)); // 75a87f: push edi
        R.push(0x12); // 75a880: push 0x12
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a882: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a886: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75a88b: mov al, byte ptr [ebp + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 75a88e: shr al, 4
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 75a891: movsx ecx, al
        R.push((R.ecx >>> 0)); // 75a894: push ecx
        R.push(0x13); // 75a895: push 0x13
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a897: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a89b: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75a8a0: mov edx, dword ptr [esi + 0x61]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 75a8a3: xor eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75a8a5: mov cl, byte ptr [edx + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75a8a8: mov dl, byte ptr [esi + 0x5d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 75a8ab: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 75a8ad: cmp cl, 0xa
        if (!R.cL) { pc = 0x75a8bd; continue; } // 75a8b0: jge 0x75a8bd
        pc = 0x75a8b2; continue;
      case 0x75a8b2:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 75a8b2: cmp byte ptr [esi + 0x57], 0xa
        if (R.cLE) { pc = 0x75a8bd; continue; } // 75a8b6: jle 0x75a8bd
        pc = 0x75a8b8; continue;
      case 0x75a8b8:
        R.eax = (0x1) | 0; // 75a8b8: mov eax, 1
        pc = 0x75a8bd; continue;
      case 0x75a8bd:
        R.push((R.eax >>> 0)); // 75a8bd: push eax
        R.push(0x14); // 75a8be: push 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75a8c0: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a8c4: call 0x785790
        R.push(0x0); // 75a8c9: push 0
        R.push((R.esi >>> 0)); // 75a8cb: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 75a8cc: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75a8d1: add esp, 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75a8d4: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75a8d8: push eax
        R.push(0x15); // 75a8d9: push 0x15
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75a8db: call 0x785790
        R.edi = (R.pop()) | 0; // 75a8e0: pop edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 75a8e1: test ebx, ebx
        R.ebx = (R.pop()) | 0; // 75a8e3: pop ebx
        if (!R.zf) { pc = 0x75a912; continue; } // 75a8e4: jne 0x75a912
        pc = 0x75a8e6; continue;
      case 0x75a8e6:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75a8e6: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.edx + 0xd) | 0) >>> 0), 0x128e, 16); // 75a8e9: cmp word ptr [edx + 0xd], 0x128e
        if (R.cLE) { pc = 0x75a907; continue; } // 75a8ef: jle 0x75a907
        pc = 0x75a8f1; continue;
      case 0x75a8f1:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 75a8f1: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75a8f4: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 75a8f8: push eax
        R.push((R.ecx >>> 0)); // 75a8f9: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 75a8fa: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 75a900: call 0x7863f0
        pc = 0x75a926; continue; // 75a905: jmp 0x75a926
      case 0x75a907:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a907: mov edx, dword ptr [esi + 0x39]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 75a90a: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 75a90e: push edx
        R.push((R.eax >>> 0)); // 75a90f: push eax
        pc = 0x75a91b; continue; // 75a910: jmp 0x75a91b
      case 0x75a912:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75a912: mov ecx, dword ptr [esi + 0x39]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 75a915: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 75a919: push ecx
        R.push((R.edx >>> 0)); // 75a91a: push edx
        pc = 0x75a91b; continue;
      case 0x75a91b:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 75a91b: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 75a921: call 0x7861e0
        pc = 0x75a926; continue;
      case 0x75a926:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 75a926: mov ecx, dword ptr [esp + 0xec]
        R.esi = (R.pop()) | 0; // 75a92d: pop esi
        R.ebp = (R.pop()) | 0; // 75a92e: pop ebp
        /* fs */ // 75a92f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 75a936: add esp, 0xf0
        return R.ret(2); // 75a93c: ret 8
      default: throw new Error(`f_75a640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
