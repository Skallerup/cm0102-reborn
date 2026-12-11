// 0x79b580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 79b850=1tc, 79bf60=0t, 944c9f=0, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79b580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79b580;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79b580:
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 79b580: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 79b586: push ebx
        R.push((R.ebp >>> 0)); // 79b587: push ebp
        R.ebp = (0x5858e8) | 0; // 79b588: mov ebp, dword ptr [0x967100]
        R.push((R.esi >>> 0)); // 79b58e: push esi
        R.push((R.edi >>> 0)); // 79b58f: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 79b590: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79b592: xor ebx, ebx
        pc = 0x79b594; continue;
      case 0x79b594:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 79b594: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 79b598: push eax
        R.push(0xc8); // 79b599: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 79b59e: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79b5a4: test eax, eax
        if (R.zf) { pc = 0x79b631; continue; } // 79b5a6: je 0x79b631
        pc = 0x79b5ac; continue;
      case 0x79b5ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79b5ac: mov al, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79b5b0: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 79b5b4: cmp al, bl
        if (R.zf) { pc = 0x79b631; continue; } // 79b5b6: je 0x79b631
        pc = 0x79b5b8; continue;
      case 0x79b5b8:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 79b5b8: lea edi, [esp + 0x14]
        pc = 0x79b5bc; continue;
      case 0x79b5bc:
        R.push((R.edi >>> 0)); // 79b5bc: push edi
        R.callInd((R.ebp >>> 0)); // 79b5bd: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 79b5bf: cmp eax, 5
        if (!R.zf) { pc = 0x79b618; continue; } // 79b5c2: jne 0x79b618
        pc = 0x79b5c4; continue;
      case 0x79b5c4:
        R.push(0x65); // 79b5c4: push 0x65
        R.push(0x78); // 79b5c6: push 0x78
        R.push(0x65); // 79b5c8: push 0x65
        R.push(0x2e); // 79b5ca: push 0x2e
        R.push(0x32); // 79b5cc: push 0x32
        R.push(0x30); // 79b5ce: push 0x30
        R.push(0x31); // 79b5d0: push 0x31
        R.push(0x30); // 79b5d2: push 0x30
        R.push(0x6d); // 79b5d4: push 0x6d
        R.push(0x63); // 79b5d6: push 0x63
        R.push((R.edi >>> 0)); // 79b5d8: push edi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 79b5d9: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 79b5e0: push 0x987e00
        R.push((R.ecx >>> 0)); // 79b5e5: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79b5e6: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 79b5eb: lea edx, [esp + 0x3a4]
        R.push((R.ebx >>> 0)); // 79b5f2: push ebx
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 79b5f3: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 79b5fa: push edx
        R.push((R.eax >>> 0)); // 79b5fb: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 79b5fc: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79b601: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79b604: test eax, eax
        if (R.zf) { pc = 0x79b677; continue; } // 79b606: je 0x79b677
        pc = 0x79b608; continue;
      case 0x79b608:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 79b608: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 79b60f: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 79b610: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b615: add esp, 4
        pc = 0x79b618; continue;
      case 0x79b618:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79b618: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 79b61c: add al, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 79b61e: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79b621: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79b625: mov al, byte ptr [esp + edx + 0x14]
        R.edi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 79b629: lea edi, [esp + edx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 79b62d: cmp al, bl
        if (!R.zf) { pc = 0x79b5bc; continue; } // 79b62f: jne 0x79b5bc
        pc = 0x79b631; continue;
      case 0x79b631:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 79b631: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 79b638: push 0x987df4
        R.push((R.eax >>> 0)); // 79b63d: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 79b63e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79b643: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 79b646: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 79b64d: push 0x987dc4
        R.push((R.ecx >>> 0)); // 79b652: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 79b653: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 79b658: lea edx, [esp + 0xe4]
        R.push(0x1); // 79b65f: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 79b661: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 79b668: push edx
        R.push((R.eax >>> 0)); // 79b669: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 79b66a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79b66f: add esp, 0x14
        pc = 0x79b594; continue; // 79b672: jmp 0x79b594
      case 0x79b677:
        R.eax = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 79b677: mov eax, dword ptr [esp + 0x488]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79b67e: cmp eax, ebx
        if (R.zf) { pc = 0x79b746; continue; } // 79b680: je 0x79b746
        pc = 0x79b686; continue;
      case 0x79b686:
        R.push((R.eax >>> 0)); // 79b686: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 79b687: mov ecx, esi
        R.call(0x79b850, { n: 1, thisEcx: true, calleeClean: true }); // 79b689: call 0x79b850
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79b68e: test al, al
        if (!R.zf) { pc = 0x79b7ea; continue; } // 79b690: jne 0x79b7ea
        pc = 0x79b696; continue;
      case 0x79b696:
        R.ecx = ((R.esi >>> 0)) | 0; // 79b696: mov ecx, esi
        R.call(0x79bf60, { n: 0, thisEcx: true, calleeClean: false }); // 79b698: call 0x79bf60
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b69d: mov eax, dword ptr [0xae2390]
        R.ecx = ((R.eax >>> 0)) | 0; // 79b6a2: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 79b6a4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79b6a7: add ecx, eax
        R.push((R.ecx >>> 0)); // 79b6a9: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 79b6aa: call 0x944e46
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 79b6af: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b6b1: mov eax, dword ptr [0xae2390]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b6b6: add esp, 4
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 79b6b9: xor edx, edx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79b6bb: cmp eax, ebx
        if (R.cLE) { pc = 0x79b7ea; continue; } // 79b6bd: jle 0x79b7ea
        pc = 0x79b6c3; continue;
      case 0x79b6c3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79b6c3: xor eax, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79b6c5: xor edi, edi
        pc = 0x79b6c7; continue;
      case 0x79b6c7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6c7: mov ecx, dword ptr [esi]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 79b6c9: mov dword ptr [eax + ecx], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6cc: mov ecx, dword ptr [esi]
        R.m.w32(((R.eax + R.ecx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 79b6ce: mov dword ptr [eax + ecx + 4], ebx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6d2: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b6d4: mov word ptr [eax + ecx + 0xc], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6d9: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79b6db: mov byte ptr [eax + ecx + 0xf], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6df: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b6e1: mov word ptr [eax + ecx + 0xa], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6e6: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b6e8: mov word ptr [eax + ecx + 8], bx
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79b6ed: mov ecx, dword ptr [0xae23e8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79b6f3: mov cl, byte ptr [edi + ecx + 0x25]
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 79b6f7: cmp cl, 0x12
        if (R.cLE) { pc = 0x79b705; continue; } // 79b6fa: jle 0x79b705
        pc = 0x79b6fc; continue;
      case 0x79b6fc:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b6fc: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x1); // 79b6fe: mov byte ptr [eax + ecx + 0xe], 1
        pc = 0x79b726; continue; // 79b703: jmp 0x79b726
      case 0x79b705:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 79b705: cmp cl, 0xc
        if (R.cLE) { pc = 0x79b713; continue; } // 79b708: jle 0x79b713
        pc = 0x79b70a; continue;
      case 0x79b70a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b70a: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x2); // 79b70c: mov byte ptr [eax + ecx + 0xe], 2
        pc = 0x79b726; continue; // 79b711: jmp 0x79b726
      case 0x79b713:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 79b713: cmp cl, 5
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b716: mov ecx, dword ptr [esi]
        if (R.cLE) { pc = 0x79b721; continue; } // 79b718: jle 0x79b721
        pc = 0x79b71a; continue;
      case 0x79b71a:
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x3); // 79b71a: mov byte ptr [eax + ecx + 0xe], 3
        pc = 0x79b726; continue; // 79b71f: jmp 0x79b726
      case 0x79b721:
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x4); // 79b721: mov byte ptr [eax + ecx + 0xe], 4
        pc = 0x79b726; continue;
      case 0x79b726:
        R.ecx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b726: mov ecx, dword ptr [0xae2390]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 79b72c: inc edx
        R.edi = (R.add((R.edi >>> 0), 0x2b, 32)) | 0; // 79b72d: add edi, 0x2b
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 79b730: add eax, 0x11
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 79b733: cmp edx, ecx
        if (R.cL) { pc = 0x79b6c7; continue; } // 79b735: jl 0x79b6c7
        pc = 0x79b737; continue;
      case 0x79b737:
        R.eax = ((R.esi >>> 0)) | 0; // 79b737: mov eax, esi
        R.edi = (R.pop()) | 0; // 79b739: pop edi
        R.esi = (R.pop()) | 0; // 79b73a: pop esi
        R.ebp = (R.pop()) | 0; // 79b73b: pop ebp
        R.ebx = (R.pop()) | 0; // 79b73c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 79b73d: add esp, 0x474
        return R.ret(1); // 79b743: ret 4
      case 0x79b746:
        R.ecx = ((R.esi >>> 0)) | 0; // 79b746: mov ecx, esi
        R.call(0x79bf60, { n: 0, thisEcx: true, calleeClean: false }); // 79b748: call 0x79bf60
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b74d: mov eax, dword ptr [0xae2390]
        R.edx = ((R.eax >>> 0)) | 0; // 79b752: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 79b754: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79b757: add edx, eax
        R.push((R.edx >>> 0)); // 79b759: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 79b75a: call 0x944e46
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 79b75f: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b761: mov eax, dword ptr [0xae2390]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79b766: add esp, 4
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 79b769: xor edx, edx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79b76b: cmp eax, ebx
        if (R.cLE) { pc = 0x79b7ea; continue; } // 79b76d: jle 0x79b7ea
        pc = 0x79b76f; continue;
      case 0x79b76f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79b76f: xor eax, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79b771: xor edi, edi
        pc = 0x79b773; continue;
      case 0x79b773:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b773: mov ecx, dword ptr [esi]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 79b775: mov dword ptr [eax + ecx], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b778: mov ecx, dword ptr [esi]
        R.m.w32(((R.eax + R.ecx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 79b77a: mov dword ptr [eax + ecx + 4], ebx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b77e: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b780: mov word ptr [eax + ecx + 0xc], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b785: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79b787: mov byte ptr [eax + ecx + 0xf], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b78b: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b78d: mov word ptr [eax + ecx + 0xa], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b792: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79b794: mov word ptr [eax + ecx + 8], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b799: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0x10) | 0) >>> 0, 0xff); // 79b79b: mov byte ptr [eax + ecx + 0x10], 0xff
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79b7a0: mov ecx, dword ptr [0xae23e8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79b7a6: mov cl, byte ptr [edi + ecx + 0x25]
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 79b7aa: cmp cl, 0x12
        if (R.cLE) { pc = 0x79b7b8; continue; } // 79b7ad: jle 0x79b7b8
        pc = 0x79b7af; continue;
      case 0x79b7af:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b7af: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x1); // 79b7b1: mov byte ptr [eax + ecx + 0xe], 1
        pc = 0x79b7d9; continue; // 79b7b6: jmp 0x79b7d9
      case 0x79b7b8:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 79b7b8: cmp cl, 0xc
        if (R.cLE) { pc = 0x79b7c6; continue; } // 79b7bb: jle 0x79b7c6
        pc = 0x79b7bd; continue;
      case 0x79b7bd:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b7bd: mov ecx, dword ptr [esi]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x2); // 79b7bf: mov byte ptr [eax + ecx + 0xe], 2
        pc = 0x79b7d9; continue; // 79b7c4: jmp 0x79b7d9
      case 0x79b7c6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 79b7c6: cmp cl, 5
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79b7c9: mov ecx, dword ptr [esi]
        if (R.cLE) { pc = 0x79b7d4; continue; } // 79b7cb: jle 0x79b7d4
        pc = 0x79b7cd; continue;
      case 0x79b7cd:
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x3); // 79b7cd: mov byte ptr [eax + ecx + 0xe], 3
        pc = 0x79b7d9; continue; // 79b7d2: jmp 0x79b7d9
      case 0x79b7d4:
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x4); // 79b7d4: mov byte ptr [eax + ecx + 0xe], 4
        pc = 0x79b7d9; continue;
      case 0x79b7d9:
        R.ecx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79b7d9: mov ecx, dword ptr [0xae2390]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 79b7df: inc edx
        R.edi = (R.add((R.edi >>> 0), 0x2b, 32)) | 0; // 79b7e0: add edi, 0x2b
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 79b7e3: add eax, 0x11
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 79b7e6: cmp edx, ecx
        if (R.cL) { pc = 0x79b773; continue; } // 79b7e8: jl 0x79b773
        pc = 0x79b7ea; continue;
      case 0x79b7ea:
        R.eax = ((R.esi >>> 0)) | 0; // 79b7ea: mov eax, esi
        R.edi = (R.pop()) | 0; // 79b7ec: pop edi
        R.esi = (R.pop()) | 0; // 79b7ed: pop esi
        R.ebp = (R.pop()) | 0; // 79b7ee: pop ebp
        R.ebx = (R.pop()) | 0; // 79b7ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 79b7f0: add esp, 0x474
        return R.ret(1); // 79b7f6: ret 4
      default: throw new Error(`f_79b580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
