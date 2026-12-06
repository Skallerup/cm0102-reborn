// 0x75b6e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b7d20=1, 600a50=5, 735870=3tc, 757fa0=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7dab90=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_75b6e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x75b6e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x75b6e0:
        R.eax = (0) | 0; // 75b6e0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 75b6e6: push -1
        R.push(0x95d9db); // 75b6e8: push 0x95d9db
        R.push((R.eax >>> 0)); // 75b6ed: push eax
        /* fs */ // 75b6ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 75b6f5: sub esp, 0xe4
        R.push((R.ebx >>> 0)); // 75b6fb: push ebx
        R.push((R.esi >>> 0)); // 75b6fc: push esi
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 75b6fd: mov esi, dword ptr [esp + 0xfc]
        R.ebx = ((R.ecx >>> 0)) | 0; // 75b704: mov ebx, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75b706: test esi, esi
        if (R.zf) { pc = 0x75b99b; continue; } // 75b708: je 0x75b99b
        pc = 0x75b70e; continue;
      case 0x75b70e:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 75b70e: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b711: test eax, eax
        if (R.zf) { pc = 0x75b99b; continue; } // 75b713: je 0x75b99b
        pc = 0x75b719; continue;
      case 0x75b719:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b719: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b71c: test eax, eax
        if (R.zf) { pc = 0x75b99b; continue; } // 75b71e: je 0x75b99b
        pc = 0x75b724; continue;
      case 0x75b724:
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 75b724: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75b72a: test ecx, ecx
        if (R.zf) { pc = 0x75b99b; continue; } // 75b72c: je 0x75b99b
        pc = 0x75b732; continue;
      case 0x75b732:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 75b732: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75b735: test ecx, ecx
        if (R.zf) { pc = 0x75b99b; continue; } // 75b737: je 0x75b99b
        pc = 0x75b73d; continue;
      case 0x75b73d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75b73d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b740: test eax, eax
        if (R.zf) { pc = 0x75b99b; continue; } // 75b742: je 0x75b99b
        pc = 0x75b748; continue;
      case 0x75b748:
        R.eax = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 75b748: mov eax, dword ptr [esp + 0x10c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b74f: test eax, eax
        if (!R.zf) { pc = 0x75b761; continue; } // 75b751: jne 0x75b761
        pc = 0x75b753; continue;
      case 0x75b753:
        R.sub(R.m.u8(((R.esp + 0x104) | 0) >>> 0), 0x2, 8); // 75b753: cmp byte ptr [esp + 0x104], 2
        if (R.zf) { pc = 0x75b99b; continue; } // 75b75b: je 0x75b99b
        pc = 0x75b761; continue;
      case 0x75b761:
        R.push((R.ebp >>> 0)); // 75b761: push ebp
        R.push((R.edi >>> 0)); // 75b762: push edi
        R.push(0x0); // 75b763: push 0
        R.push(0xbe5); // 75b765: push 0xbe5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b76a: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 75b76e: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75b773: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b775: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75b779: push eax
        R.push(0x0); // 75b77a: push 0
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, 0x0); // 75b77c: mov dword ptr [esp + 0x104], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b787: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 75b78c: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75b78f: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b792: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75b796: push edx
        R.push(0x1); // 75b797: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b799: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 75b79e: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75b7a1: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75b7a4: push ecx
        R.push(0x2); // 75b7a5: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b7a7: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b7ab: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75b7b0: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b7b3: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75b7b7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75b7ba: push eax
        R.push(0x3); // 75b7bb: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b7bd: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b7c2: mov ecx, dword ptr [esi + 0x39]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 75b7c5: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b7c7: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75b7cb: push edx
        R.push(0x4); // 75b7cc: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b7ce: call 0x785790
        R.push(0x2); // 75b7d3: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75b7d5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75b7da: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b7dd: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75b7e1: push eax
        R.push(0x5); // 75b7e2: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b7e4: call 0x785790
        R.push((R.esi >>> 0)); // 75b7e9: push esi
        R.call(0x757fa0, { n: 1, thisEcx: false, calleeClean: false }); // 75b7ea: call 0x757fa0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75b7ef: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 75b7f2: mov edi, eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b7f4: lea ecx, [esp + 0x14]
        R.push((R.edi >>> 0)); // 75b7f8: push edi
        R.push(0x6); // 75b7f9: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b7fb: call 0x785790
        R.ebp = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 75b800: mov ebp, dword ptr [esp + 0x108]
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 75b807: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b80a: test eax, eax
        if (R.zf) { pc = 0x75b813; continue; } // 75b80c: je 0x75b813
        pc = 0x75b80e; continue;
      case 0x75b80e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75b80e: mov eax, dword ptr [eax]
        R.push((R.eax >>> 0)); // 75b810: push eax
        pc = 0x75b815; continue; // 75b811: jmp 0x75b815
      case 0x75b813:
        R.push(0xffffffff); // 75b813: push -1
        pc = 0x75b815; continue;
      case 0x75b815:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 75b815: mov ecx, dword ptr [0xb74430]
        R.push((R.edi >>> 0)); // 75b81b: push edi
        R.push((R.ebp >>> 0)); // 75b81c: push ebp
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 75b81d: call 0x7dab90
        R.push((R.eax >>> 0)); // 75b822: push eax
        R.push(0x7); // 75b823: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b825: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b829: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 75b82e: mov ecx, dword ptr [esi + 0x61]
        R.push((R.ecx >>> 0)); // 75b831: push ecx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 75b832: call 0x5b7d20
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75b837: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75b83a: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b83d: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75b841: push edx
        R.push(0x8); // 75b842: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b844: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 75b849: movsx eax, byte ptr [esp + 0x10c]
        R.push((R.eax >>> 0)); // 75b851: push eax
        R.push(0x9); // 75b852: push 9
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b854: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b858: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b85d: mov ecx, dword ptr [esi + 0x39]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 75b860: xor edi, edi
        R.push((R.edi >>> 0)); // 75b862: push edi
        R.push((R.edi >>> 0)); // 75b863: push edi
        R.push(0x1); // 75b864: push 1
        R.push((R.edi >>> 0)); // 75b866: push edi
        R.push((R.ecx >>> 0)); // 75b867: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 75b868: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75b86d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75b870: test eax, eax
        if (!R.zf) { pc = 0x75b88d; continue; } // 75b872: jne 0x75b88d
        pc = 0x75b874; continue;
      case 0x75b874:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b874: mov edx, dword ptr [esi + 0x39]
        R.push(0x82); // 75b877: push 0x82
        R.push((R.esi >>> 0)); // 75b87c: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 75b87d: mov ecx, ebx
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 75b87f: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 75b885: push eax
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 75b886: call 0x735870
        R.edi = ((R.eax >>> 0)) | 0; // 75b88b: mov edi, eax
        pc = 0x75b88d; continue;
      case 0x75b88d:
        R.push((R.edi >>> 0)); // 75b88d: push edi
        R.push(0xa); // 75b88e: push 0xa
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b890: lea ecx, [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 75b894: mov bl, 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b896: call 0x785790
        R.sub(R.m.u8(((R.esp + 0x10c) | 0) >>> 0), 0x2, 8); // 75b89b: cmp byte ptr [esp + 0x10c], 2
        if (!R.zf) { pc = 0x75b8f2; continue; } // 75b8a3: jne 0x75b8f2
        pc = 0x75b8a5; continue;
      case 0x75b8a5:
        R.edi = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 75b8a5: mov edi, dword ptr [esp + 0x114]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75b8ac: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 75b8ae: push ecx
        R.push(0xb); // 75b8af: push 0xb
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b8b1: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b8b5: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75b8ba: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b8bd: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75b8c1: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75b8c4: push eax
        R.push(0xc); // 75b8c5: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b8c7: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 75b8cc: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 75b8cf: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b8d2: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 75b8d6: push edx
        R.push(0xd); // 75b8d7: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b8d9: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75b8de: mov eax, dword ptr [edi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 75b8e1: mov bl, 0xf
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75b8e3: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75b8e6: push ecx
        R.push(0xe); // 75b8e7: push 0xe
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b8e9: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b8ed: call 0x785790
        pc = 0x75b8f2; continue;
      case 0x75b8f2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 75b8f2: xor ecx, ecx
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1c52, 16); // 75b8f4: cmp word ptr [ebp + 0x80], 0x1c52
        if (R.cLE) { pc = 0x75b904; continue; } // 75b8fd: jle 0x75b904
        pc = 0x75b8ff; continue;
      case 0x75b8ff:
        R.ecx = (0x1) | 0; // 75b8ff: mov ecx, 1
        pc = 0x75b904; continue;
      case 0x75b904:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 75b904: mov al, bl
        R.push((R.ecx >>> 0)); // 75b906: push ecx
        R.push((R.eax >>> 0)); // 75b907: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b908: lea ecx, [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75b90c: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b90e: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b913: mov edx, dword ptr [esi + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 75b916: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75b918: inc bl
        R.edi = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 75b91a: mov edi, dword ptr [edx + 0xcf]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75b920: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 75b922: push ecx
        R.push((R.eax >>> 0)); // 75b923: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b924: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b928: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75b92d: mov edx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 75b930: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75b932: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75b934: mov ecx, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 75b937: push ecx
        R.push((R.eax >>> 0)); // 75b938: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b939: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b93d: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 75b942: mov edx, dword ptr [edi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 75b945: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75b947: inc bl
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75b949: mov ecx, dword ptr [edx + 0x33]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 75b94c: mov byte ptr [esp + 0x10], bl
        R.push((R.ecx >>> 0)); // 75b950: push ecx
        R.push((R.eax >>> 0)); // 75b951: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b952: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b956: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75b95b: mov edx, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75b95e: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 75b962: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 75b965: push eax
        R.push((R.ecx >>> 0)); // 75b966: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b967: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b96b: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 75b970: movsx edx, byte ptr [esp + 0x110]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75b978: inc bl
        R.push((R.edx >>> 0)); // 75b97a: push edx
        R.push((R.ebx >>> 0)); // 75b97b: push ebx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 75b97c: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75b980: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 75b985: mov eax, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75b988: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75b98c: push eax
        R.push((R.ecx >>> 0)); // 75b98d: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 75b98e: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 75b994: call 0x7861e0
        R.edi = (R.pop()) | 0; // 75b999: pop edi
        R.ebp = (R.pop()) | 0; // 75b99a: pop ebp
        pc = 0x75b99b; continue;
      case 0x75b99b:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 75b99b: mov ecx, dword ptr [esp + 0xec]
        R.esi = (R.pop()) | 0; // 75b9a2: pop esi
        R.ebx = (R.pop()) | 0; // 75b9a3: pop ebx
        /* fs */ // 75b9a4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 75b9ab: add esp, 0xf0
        return R.ret(5); // 75b9b1: ret 0x14
      default: throw new Error(`f_75b6e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
