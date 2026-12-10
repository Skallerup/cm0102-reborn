// 0x4d6790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544670=1, 5e8290=9, 68d020=0t, 68d040=191t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 842180=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d6790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d6790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d6790:
        R.eax = (0) | 0; // 4d6790: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d6796: push -1
        R.push(0x956ed6); // 4d6798: push 0x956ed6
        R.push((R.eax >>> 0)); // 4d679d: push eax
        /* fs */ // 4d679e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2f0, 32)) | 0; // 4d67a5: sub esp, 0x2f0
        R.push((R.esi >>> 0)); // 4d67ab: push esi
        R.esi = (R.m.u32(((R.esp + 0x304) | 0) >>> 0)) | 0; // 4d67ac: mov esi, dword ptr [esp + 0x304]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d67b3: test esi, esi
        R.push((R.edi >>> 0)); // 4d67b5: push edi
        if (!R.zf) { pc = 0x4d681f; continue; } // 4d67b6: jne 0x4d681f
        pc = 0x4d67b8; continue;
      case 0x4d67b8:
        R.eax = (((R.esp + 0xf8) | 0)) | 0; // 4d67b8: lea eax, [esp + 0xf8]
        R.ecx = (((R.esp + 0x1f8) | 0)) | 0; // 4d67bf: lea ecx, [esp + 0x1f8]
        R.push((R.eax >>> 0)); // 4d67c6: push eax
        R.push((R.ecx >>> 0)); // 4d67c7: push ecx
        R.push((R.esi >>> 0)); // 4d67c8: push esi
        R.push((R.esi >>> 0)); // 4d67c9: push esi
        R.push(0x9a8190); // 4d67ca: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d67cf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d67d4: add esp, 0x14
        R.edx = (((R.esp + 0xf8) | 0)) | 0; // 4d67d7: lea edx, [esp + 0xf8]
        R.eax = (((R.esp + 0x1f8) | 0)) | 0; // 4d67de: lea eax, [esp + 0x1f8]
        R.push(0x24f0); // 4d67e5: push 0x24f0
        R.push((R.edx >>> 0)); // 4d67ea: push edx
        R.push((R.eax >>> 0)); // 4d67eb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d67ec: call 0x90d130
        R.push((R.eax >>> 0)); // 4d67f1: push eax
        R.push(0x9870e8); // 4d67f2: push 0x9870e8
        R.push(0xae24d0); // 4d67f7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d67fc: call 0x944c9f
        R.push((R.esi >>> 0)); // 4d6801: push esi
        R.push(0xae24d0); // 4d6802: push 0xae24d0
        R.push(0x9870e0); // 4d6807: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d680c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d6811: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 4d6814: mov dword ptr [0xb67a34], esi
        pc = 0x4d69e6; continue; // 4d681a: jmp 0x4d69e6
      case 0x4d681f:
        R.push((R.ebp >>> 0)); // 4d681f: push ebp
        R.push(0x0); // 4d6820: push 0
        R.push(0xbbd); // 4d6822: push 0xbbd
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d6827: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d682b: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6830: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d6833: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d6839: add edx, eax
        R.m.w32(((R.esp + 0x304) | 0) >>> 0, 0x0); // 4d683b: mov dword ptr [esp + 0x304], 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d6846: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d6849: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d684c: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d684e: mov eax, dword ptr [esi]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d6850: lea edi, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d6853: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d6856: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d6859: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 4d685b: push ecx
        R.push(0x0); // 4d685c: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d685e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d6861: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d6866: lea ecx, [esp + 0x24]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4d686a: lea esi, [eax + edx*2]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d686d: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d6872: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d6874: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4d6878: push edx
        R.push(0x2); // 4d6879: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d687b: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6880: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d6883: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d6886: push ecx
        R.push(0x3); // 4d6887: push 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d6889: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d688d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d6892: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d6895: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d6899: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d689c: push eax
        R.push(0x4); // 4d689d: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d689f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d68a4: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d68a7: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d68aa: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4d68ae: push edx
        R.push(0x5); // 4d68af: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d68b1: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x310) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d68b6: movsx eax, byte ptr [esp + 0x310]
        R.push((R.eax >>> 0)); // 4d68be: push eax
        R.push(0x6); // 4d68bf: push 6
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d68c1: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d68c5: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x314) | 0) >>> 0)) | 0; // 4d68ca: mov ecx, dword ptr [esp + 0x314]
        R.push((R.ecx >>> 0)); // 4d68d1: push ecx
        R.push(0x7); // 4d68d2: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d68d4: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d68d8: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4d68dd: mov eax, dword ptr [esi + 0x61]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4d68e0: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d68e2: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4d68e4: setne dl
        R.push((R.edx >>> 0)); // 4d68e7: push edx
        R.push(0x8); // 4d68e8: push 8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d68ea: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d68ee: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 4d68f3: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d68f6: test eax, eax
        if (R.zf) { pc = 0x4d690b; continue; } // 4d68f8: je 0x4d690b
        pc = 0x4d68fa; continue;
      case 0x4d68fa:
        R.push((R.eax >>> 0)); // 4d68fa: push eax
        R.call(0x544670, { n: 1, thisEcx: false, calleeClean: false }); // 4d68fb: call 0x544670
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d6900: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d6903: test eax, eax
        if (!R.zf) { pc = 0x4d690b; continue; } // 4d6905: jne 0x4d690b
        pc = 0x4d6907; continue;
      case 0x4d6907:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4d6907: xor ebp, ebp
        pc = 0x4d6912; continue; // 4d6909: jmp 0x4d6912
      case 0x4d690b:
        R.ebp = (R.m.u32(((R.esp + 0x318) | 0) >>> 0)) | 0; // 4d690b: mov ebp, dword ptr [esp + 0x318]
        pc = 0x4d6912; continue;
      case 0x4d6912:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d6912: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4d6918: lea eax, [esp + 0x1c]
        R.push((R.edi >>> 0)); // 4d691c: push edi
        R.push((R.eax >>> 0)); // 4d691d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d691e: call 0x7861e0
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4d6923: test ebp, ebp
        R.ebp = (R.pop()) | 0; // 4d6925: pop ebp
        if (R.zf) { pc = 0x4d69e6; continue; } // 4d6926: je 0x4d69e6
        pc = 0x4d692c; continue;
      case 0x4d692c:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d692c: lea ecx, [esp + 8]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4d6930: call 0x68d020
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d6935: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4d693b: push 0
        R.push(0x1); // 4d693d: push 1
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4d693f: lea edx, [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4d6943: mov ecx, dword ptr [ecx + 0x856]
        R.push(0x1); // 4d6949: push 1
        R.push((R.edx >>> 0)); // 4d694b: push edx
        R.push((R.esi >>> 0)); // 4d694c: push esi
        R.m.w8(((R.esp + 0x314) | 0) >>> 0, 0x1); // 4d694d: mov byte ptr [esp + 0x314], 1
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 4d6955: call 0x842180
        R.eax = (R.m.u32(((R.esp + 0xa) | 0) >>> 0)) | 0; // 4d695a: mov eax, dword ptr [esp + 0xa]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d695e: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 4d6962: mov dword ptr [esp + 0x12], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4d6966: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4d696b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d696d: test esi, esi
        if (R.zf) { pc = 0x4d69d5; continue; } // 4d696f: je 0x4d69d5
        pc = 0x4d6971; continue;
      case 0x4d6971:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6971: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d6974: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d6976: cmp eax, ecx
        if (R.zf) { pc = 0x4d69c6; continue; } // 4d6978: je 0x4d69c6
        pc = 0x4d697a; continue;
      case 0x4d697a:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d697a: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d6980: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d6983: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d6986: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d6988: add edx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 4d698a: mov eax, dword ptr [edx + ecx*4 + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d698e: test eax, eax
        if (R.zf) { pc = 0x4d69c6; continue; } // 4d6990: je 0x4d69c6
        pc = 0x4d6992; continue;
      case 0x4d6992:
        R.push((R.eax >>> 0)); // 4d6992: push eax
        R.call(0x544670, { n: 1, thisEcx: false, calleeClean: false }); // 4d6993: call 0x544670
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d6998: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d699b: test eax, eax
        if (R.zf) { pc = 0x4d69c6; continue; } // 4d699d: je 0x4d69c6
        pc = 0x4d699f; continue;
      case 0x4d699f:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d699f: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d69a2: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d69a8: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d69aa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d69ad: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d69b0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d69b2: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4d69b5: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4d69b9: push eax
        R.push((R.ecx >>> 0)); // 4d69ba: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d69bb: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d69c1: call 0x7861e0
        pc = 0x4d69c6; continue;
      case 0x4d69c6:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d69c6: lea ecx, [esp + 8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4d69ca: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4d69cf: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d69d1: test esi, esi
        if (!R.zf) { pc = 0x4d6971; continue; } // 4d69d3: jne 0x4d6971
        pc = 0x4d69d5; continue;
      case 0x4d69d5:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d69d5: lea ecx, [esp + 8]
        R.m.w8(((R.esp + 0x300) | 0) >>> 0, 0x0); // 4d69d9: mov byte ptr [esp + 0x300], 0
        R.call(0x68d040, { n: 191, thisEcx: true, calleeClean: false }); // 4d69e1: call 0x68d040
        pc = 0x4d69e6; continue;
      case 0x4d69e6:
        R.ecx = (R.m.u32(((R.esp + 0x2f8) | 0) >>> 0)) | 0; // 4d69e6: mov ecx, dword ptr [esp + 0x2f8]
        R.edi = (R.pop()) | 0; // 4d69ed: pop edi
        R.esi = (R.pop()) | 0; // 4d69ee: pop esi
        /* fs */ // 4d69ef: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2fc, 32)) | 0; // 4d69f6: add esp, 0x2fc
        return R.ret(4); // 4d69fc: ret 0x10
      default: throw new Error(`f_4d6790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
