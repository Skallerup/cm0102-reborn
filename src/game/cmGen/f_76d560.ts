// 0x76d560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b4f0=1, 5409b0=1, 549ef0=2tc, 54c5b0=2tc, 5acbe0=9tc, 68d020=0t, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d560;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76d560:
        R.push(0xffffffff); // 76d560: push -1
        R.push(0x95ddbb); // 76d562: push 0x95ddbb
        R.eax = (0) | 0; // 76d567: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76d56d: push eax
        /* fs */ // 76d56e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 76d575: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 76d578: push ebx
        R.push((R.ebp >>> 0)); // 76d579: push ebp
        R.push((R.esi >>> 0)); // 76d57a: push esi
        R.push((R.edi >>> 0)); // 76d57b: push edi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76d57c: lea ecx, [esp + 0x28]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 76d580: call 0x68d020
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 76d585: xor ebp, ebp
        R.push(0xe); // 76d587: push 0xe
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 76d589: mov dword ptr [esp + 0x44], ebp
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 76d58d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d592: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76d595: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 76d599: cmp eax, ebp
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 76d59b: mov byte ptr [esp + 0x40], 1
        if (R.zf) { pc = 0x76d5ab; continue; } // 76d5a0: je 0x76d5ab
        pc = 0x76d5a2; continue;
      case 0x76d5a2:
        R.ecx = ((R.eax >>> 0)) | 0; // 76d5a2: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 76d5a4: call 0x68d020
        R.ebp = ((R.eax >>> 0)) | 0; // 76d5a9: mov ebp, eax
        pc = 0x76d5ab; continue;
      case 0x76d5ab:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 76d5ab: mov esi, dword ptr [esp + 0x4c]
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 76d5af: mov ebx, dword ptr [esp + 0x48]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 76d5b3: mov byte ptr [esp + 0x40], 0
        R.push((R.ebx >>> 0)); // 76d5b8: push ebx
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76d5b9: mov eax, dword ptr [esi + 0x1c]
        R.edi = (((R.esi + 0x1c) | 0)) | 0; // 76d5bc: lea edi, [esi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76d5bf: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76d5c2: mov eax, dword ptr [ebx + 0x53]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 76d5c5: cmp ecx, eax
        if (!R.zf) { pc = 0x76d615; continue; } // 76d5c7: jne 0x76d615
        pc = 0x76d5c9; continue;
      case 0x76d5c9:
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76d5c9: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d5ce: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d5d1: test eax, eax
        if (R.zf) { pc = 0x76d5ff; continue; } // 76d5d3: je 0x76d5ff
        pc = 0x76d5d5; continue;
      case 0x76d5d5:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76d5d5: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76d5d8: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 76d5db: push eax
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76d5dc: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d5e1: add esp, 4
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 76d5e4: lea ecx, [esp + 0x4c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 76d5e8: mov dword ptr [esp + 0x4c], eax
        R.push(0x4); // 76d5ec: push 4
        R.push((R.ecx >>> 0)); // 76d5ee: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76d5ef: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 76d5f1: call 0x68d0d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d5f6: mov al, byte ptr [esi + 0x40]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76d5f9: mov byte ptr [esp + 0x4c], al
        pc = 0x76d64d; continue; // 76d5fd: jmp 0x76d64d
      case 0x76d5ff:
        R.edx = (((R.esi + 0x20) | 0)) | 0; // 76d5ff: lea edx, [esi + 0x20]
        R.push(0x4); // 76d602: push 4
        R.push((R.edx >>> 0)); // 76d604: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76d605: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 76d607: call 0x68d0d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d60c: mov al, byte ptr [esi + 0x40]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76d60f: mov byte ptr [esp + 0x4c], al
        pc = 0x76d64d; continue; // 76d613: jmp 0x76d64d
      case 0x76d615:
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76d615: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d61a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d61d: test eax, eax
        if (R.zf) { pc = 0x76d63c; continue; } // 76d61f: je 0x76d63c
        pc = 0x76d621; continue;
      case 0x76d621:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76d621: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76d623: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 76d626: push edx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76d627: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d62c: add esp, 4
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 76d62f: mov dword ptr [esp + 0x4c], eax
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 76d633: lea eax, [esp + 0x4c]
        R.push(0x4); // 76d637: push 4
        R.push((R.eax >>> 0)); // 76d639: push eax
        pc = 0x76d63f; continue; // 76d63a: jmp 0x76d63f
      case 0x76d63c:
        R.push(0x4); // 76d63c: push 4
        R.push((R.edi >>> 0)); // 76d63e: push edi
        pc = 0x76d63f; continue;
      case 0x76d63f:
        R.ecx = ((R.ebp >>> 0)) | 0; // 76d63f: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 76d641: call 0x68d0d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d646: mov cl, byte ptr [esi + 0x40]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76d649: mov byte ptr [esp + 0x4c], cl
        pc = 0x76d64d; continue;
      case 0x76d64d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76d64d: mov dx, word ptr [esi + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76d651: mov ax, word ptr [esi + 0x2a]
        R.push((R.edx >>> 0)); // 76d655: push edx
        R.push((R.eax >>> 0)); // 76d656: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76d657: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76d65b: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76d660: lea ecx, [esp + 0x18]
        R.push(0x1); // 76d664: push 1
        R.push((R.ecx >>> 0)); // 76d666: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 76d667: mov ecx, eax
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x2); // 76d669: mov byte ptr [esp + 0x48], 2
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 76d66e: call 0x54c5b0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 76d673: lea edx, [esp + 0x20]
        R.push(0xd); // 76d677: push 0xd
        R.push((R.edx >>> 0)); // 76d679: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 76d67a: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x4); // 76d67e: mov byte ptr [esp + 0x48], 4
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 76d683: call 0x54c5b0
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 76d688: mov eax, dword ptr [esp + 0x4c]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76d68c: mov edx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 76d68e: push eax
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 76d68f: mov eax, dword ptr [esp + 0x26]
        R.push(0xfffffffe); // 76d693: push -2
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 76d695: lea ecx, [esp + 0x30]
        R.push(0xffffffff); // 76d699: push -1
        R.push((R.ecx >>> 0)); // 76d69b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76d69c: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 76d6a0: push edx
        R.edx = (R.m.u32(((R.esp + 0x2e) | 0) >>> 0)) | 0; // 76d6a1: mov edx, dword ptr [esp + 0x2e]
        R.push((R.eax >>> 0)); // 76d6a5: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76d6a6: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 76d6aa: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 76d6ab: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 76d6b1: push edx
        R.push((R.eax >>> 0)); // 76d6b2: push eax
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x5); // 76d6b3: mov byte ptr [esp + 0x64], 5
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 76d6b8: call 0x5acbe0
        R.ecx = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 76d6bd: mov ecx, dword ptr [esp + 0x2a]
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.ecx >>> 0)); // 76d6c1: mov dword ptr [esp + 0x32], ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76d6c5: lea ecx, [esp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76d6c9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d6ce: test eax, eax
        if (R.zf) { pc = 0x76d756; continue; } // 76d6d0: je 0x76d756
        pc = 0x76d6d6; continue;
      case 0x76d6d6:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 76d6d6: mov ecx, dword ptr [eax + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76d6d9: test ecx, ecx
        if (R.zf) { pc = 0x76d729; continue; } // 76d6db: je 0x76d729
        pc = 0x76d6dd; continue;
      case 0x76d6dd:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76d6dd: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76d6df: mov edx, dword ptr [0x9cf79c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76d6e5: cmp ecx, edx
        if (R.zf) { pc = 0x76d749; continue; } // 76d6e7: je 0x76d749
        pc = 0x76d6e9; continue;
      case 0x76d6e9:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76d6e9: cmp ecx, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76d749; continue; } // 76d6ef: je 0x76d749
        pc = 0x76d6f1; continue;
      case 0x76d6f1:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76d6f1: cmp ecx, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76d749; continue; } // 76d6f7: je 0x76d749
        pc = 0x76d6f9; continue;
      case 0x76d6f9:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76d6f9: cmp ecx, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76d749; continue; } // 76d6ff: je 0x76d749
        pc = 0x76d701; continue;
      case 0x76d701:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76d701: cmp ecx, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76d749; continue; } // 76d707: je 0x76d749
        pc = 0x76d709; continue;
      case 0x76d709:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76d709: cmp ecx, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76d749; continue; } // 76d70f: je 0x76d749
        pc = 0x76d711; continue;
      case 0x76d711:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76d711: cmp ecx, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76d749; continue; } // 76d717: je 0x76d749
        pc = 0x76d719; continue;
      case 0x76d719:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76d719: cmp ecx, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76d749; continue; } // 76d71f: je 0x76d749
        pc = 0x76d721; continue;
      case 0x76d721:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76d721: cmp ecx, dword ptr [0x9cf964]
        if (R.zf) { pc = 0x76d749; continue; } // 76d727: je 0x76d749
        pc = 0x76d729; continue;
      case 0x76d729:
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 76d729: mov edx, dword ptr [eax + 0x1c]
        R.esi = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 76d72c: mov esi, dword ptr [ebx + 0x53]
        R.ecx = (((R.eax + 0x1c) | 0)) | 0; // 76d72f: lea ecx, [eax + 0x1c]
        R.push(0x4); // 76d732: push 4
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76d734: mov edx, dword ptr [edx + 0x53]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 76d737: cmp edx, esi
        if (!R.zf) { pc = 0x76d741; continue; } // 76d739: jne 0x76d741
        pc = 0x76d73b; continue;
      case 0x76d73b:
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 76d73b: add eax, 0x20
        R.push((R.eax >>> 0)); // 76d73e: push eax
        pc = 0x76d742; continue; // 76d73f: jmp 0x76d742
      case 0x76d741:
        R.push((R.ecx >>> 0)); // 76d741: push ecx
        pc = 0x76d742; continue;
      case 0x76d742:
        R.ecx = ((R.ebp >>> 0)) | 0; // 76d742: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 76d744: call 0x68d0d0
        pc = 0x76d749; continue;
      case 0x76d749:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76d749: lea ecx, [esp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76d74d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d752: test eax, eax
        if (!R.zf) { pc = 0x76d6d6; continue; } // 76d754: jne 0x76d6d6
        pc = 0x76d756; continue;
      case 0x76d756:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76d756: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0xffffffff); // 76d75a: mov dword ptr [esp + 0x40], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 76d762: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 76d767: mov ecx, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 76d76b: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 76d76c: mov eax, ebp
        R.esi = (R.pop()) | 0; // 76d76e: pop esi
        R.ebp = (R.pop()) | 0; // 76d76f: pop ebp
        R.ebx = (R.pop()) | 0; // 76d770: pop ebx
        /* fs */ // 76d771: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 76d778: add esp, 0x34
        return R.ret(2); // 76d77b: ret 8
      default: throw new Error(`f_76d560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
