// 0x68a4d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a4d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a4d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68a4d0:
        R.eax = (((R.m.u16(((R.ecx + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a4d0: movsx eax, word ptr [ecx + 0xa9]
        R.push((R.ebx >>> 0)); // 68a4d7: push ebx
        R.push((R.ebp >>> 0)); // 68a4d8: push ebp
        R.push((R.esi >>> 0)); // 68a4d9: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a4da: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68a4de: dec eax
        R.push((R.edi >>> 0)); // 68a4df: push edi
        R.edx = (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a4e0: movsx edx, byte ptr [esi + 0x11]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 68a4e4: cmp edx, eax
        if (R.cL) { pc = 0x68a793; continue; } // 68a4e6: jl 0x68a793
        pc = 0x68a4ec; continue;
      case 0x68a4ec:
        R.sub(R.m.u8(((R.esi + 0x37) | 0) >>> 0), 0xff, 8); // 68a4ec: cmp byte ptr [esi + 0x37], 0xff
        if (!R.zf) { pc = 0x68a793; continue; } // 68a4f0: jne 0x68a793
        pc = 0x68a4f6; continue;
      case 0x68a4f6:
        R.logic(R.m.u8(((R.ecx + 0xd9) | 0) >>> 0) & 0x1, 8); // 68a4f6: test byte ptr [ecx + 0xd9], 1
        if (R.zf) { pc = 0x68a5a4; continue; } // 68a4fd: je 0x68a5a4
        pc = 0x68a503; continue;
      case 0x68a503:
        R.edx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a503: mov edx, dword ptr [ecx + 0xb1]
        R.sub(R.m.u8(((R.edx + 0x37) | 0) >>> 0), 0x5, 8); // 68a509: cmp byte ptr [edx + 0x37], 5
        if (R.zf) { pc = 0x68a5a4; continue; } // 68a50d: je 0x68a5a4
        pc = 0x68a513; continue;
      case 0x68a513:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a513: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68a516: test al, al
        if (R.cLE) { pc = 0x68a562; continue; } // 68a518: jle 0x68a562
        pc = 0x68a51a; continue;
      case 0x68a51a:
        R.eax = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a51a: movsx eax, byte ptr [ecx + 0xc2]
        R.edi = (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a521: movsx edi, word ptr [esi + 0x19]
        R.ebx = (((R.m.u16(((R.edx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a525: movsx ebx, word ptr [edx + 0x19]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 68a529: add edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68a52b: cmp edi, ebx
        if (!R.cLE) { pc = 0x68a793; continue; } // 68a52d: jg 0x68a793
        pc = 0x68a533; continue;
      case 0x68a533:
        if (!R.zf) { pc = 0x68a5a4; continue; } // 68a533: jne 0x68a5a4
        pc = 0x68a535; continue;
      case 0x68a535:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a535: mov al, byte ptr [ecx + 0xc5]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 68a53b: cmp al, 1
        if (!R.zf) { pc = 0x68a556; continue; } // 68a53d: jne 0x68a556
        pc = 0x68a53f; continue;
      case 0x68a53f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a53f: mov cl, byte ptr [edx + 0x15]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a542: mov bl, byte ptr [edx + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a545: mov al, byte ptr [esi + 0x15]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a548: sub cl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a54a: mov bl, byte ptr [esi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a54d: sub cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a54f: add cl, bl
        pc = 0x68a831; continue; // 68a551: jmp 0x68a831
      case 0x68a556:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 68a556: cmp al, 2
        if (!R.zf) { pc = 0x68a5a4; continue; } // 68a558: jne 0x68a5a4
        pc = 0x68a55a; continue;
      case 0x68a55a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a55a: mov cl, byte ptr [edx + 0x15]
        pc = 0x68a82e; continue; // 68a55d: jmp 0x68a82e
      case 0x68a562:
        R.sub(R.m.u16(((R.ecx + 0x3e) | 0) >>> 0), 0x1, 16); // 68a562: cmp word ptr [ecx + 0x3e], 1
        if (R.cLE) { pc = 0x68a5a4; continue; } // 68a567: jle 0x68a5a4
        pc = 0x68a569; continue;
      case 0x68a569:
        R.eax = (((R.m.u16(((R.edx + 0x54) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a569: movsx eax, word ptr [edx + 0x54]
        R.ecx = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a56d: movsx ecx, byte ptr [ecx + 0xc2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a574: add eax, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a576: movsx ecx, word ptr [edx + 0x19]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 68a57a: cmp eax, ecx
        if (R.cLE) { pc = 0x68a58e; continue; } // 68a57c: jle 0x68a58e
        pc = 0x68a57e; continue;
      case 0x68a57e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a57e: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 68a582: pop edi
        R.esi = (R.pop()) | 0; // 68a583: pop esi
        R.ebp = (R.pop()) | 0; // 68a584: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x14); // 68a585: mov byte ptr [edx], 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 68a588: or al, 0xff
        R.ebx = (R.pop()) | 0; // 68a58a: pop ebx
        return R.ret(2); // 68a58b: ret 8
      case 0x68a58e:
        if (!R.zf) { pc = 0x68a793; continue; } // 68a58e: jne 0x68a793
        pc = 0x68a594; continue;
      case 0x68a594:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a594: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 68a598: pop edi
        R.esi = (R.pop()) | 0; // 68a599: pop esi
        R.ebp = (R.pop()) | 0; // 68a59a: pop ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 68a59b: mov byte ptr [eax], 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a59e: xor al, al
        R.ebx = (R.pop()) | 0; // 68a5a0: pop ebx
        return R.ret(2); // 68a5a1: ret 8
      case 0x68a5a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a5a4: mov al, byte ptr [ecx + 0xbe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68a5aa: test al, al
        if (!R.zf) { pc = 0x68a5bc; continue; } // 68a5ac: jne 0x68a5bc
        pc = 0x68a5ae; continue;
      case 0x68a5ae:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a5ae: mov dl, byte ptr [ecx + 0xbf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 68a5b4: test dl, dl
        if (R.zf) { pc = 0x68a63f; continue; } // 68a5b6: je 0x68a63f
        pc = 0x68a5bc; continue;
      case 0x68a5bc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a5bc: mov dl, byte ptr [ecx + 0xbf]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a5c2: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a5c4: mov al, byte ptr [esi + 4]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 68a5c7: cmp al, dl
        if (R.cL) { pc = 0x68a6f0; continue; } // 68a5c9: jl 0x68a6f0
        pc = 0x68a5cf; continue;
      case 0x68a5cf:
        R.edi = ((R.edi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68a5cf: movsx di, dl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68a5d3: xor ebp, ebp
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 68a5d5: mov word ptr [esp + 0x14], di
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 68a5da: test di, di
        if (R.cLE) { pc = 0x68a63f; continue; } // 68a5dd: jle 0x68a63f
        pc = 0x68a5df; continue;
      case 0x68a5df:
        R.eax = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a5df: mov eax, dword ptr [ecx + 0xb1]
        pc = 0x68a5e5; continue;
      case 0x68a5e5:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a5e5: movsx edx, bp
        R.ebx = (((R.edx * 8) | 0)) | 0; // 68a5e8: lea ebx, [edx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68a5ef: sub ebx, edx
        R.ebx = (((R.edx + R.ebx * 4) | 0)) | 0; // 68a5f1: lea ebx, [edx + ebx*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68a5f4: add edx, eax
        R.edx = (((R.edx + R.ebx * 2) | 0)) | 0; // 68a5f6: lea edx, [edx + ebx*2]
        R.sub(R.m.u8(((R.edx + 0x37) | 0) >>> 0), 0xff, 8); // 68a5f9: cmp byte ptr [edx + 0x37], 0xff
        if (!R.zf) { pc = 0x68a639; continue; } // 68a5fd: jne 0x68a639
        pc = 0x68a5ff; continue;
      case 0x68a5ff:
        R.edi = (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a5ff: movsx edi, word ptr [esi + 0x19]
        R.ebx = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a603: movsx ebx, byte ptr [ecx + 0xc2]
        R.edx = (((R.m.u16(((R.edx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a60a: movsx edx, word ptr [edx + 0x19]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 68a60e: add ebx, edi
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68a610: cmp ebx, edx
        if (!R.cLE) { pc = 0x68a793; continue; } // 68a612: jg 0x68a793
        pc = 0x68a618; continue;
      case 0x68a618:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 68a618: cmp ebx, edi
        if (!R.zf) { pc = 0x68a634; continue; } // 68a61a: jne 0x68a634
        pc = 0x68a61c; continue;
      case 0x68a61c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a61c: mov dl, byte ptr [ecx + 0xc5]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 68a622: cmp dl, 1
        if (R.zf) { pc = 0x68a6bd; continue; } // 68a625: je 0x68a6bd
        pc = 0x68a62b; continue;
      case 0x68a62b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 68a62b: cmp dl, 2
        if (R.zf) { pc = 0x68a6d6; continue; } // 68a62e: je 0x68a6d6
        pc = 0x68a634; continue;
      case 0x68a634:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a634: mov di, word ptr [esp + 0x14]
        pc = 0x68a639; continue;
      case 0x68a639:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 68a639: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 68a63a: cmp bp, di
        if (R.cL) { pc = 0x68a5e5; continue; } // 68a63d: jl 0x68a5e5
        pc = 0x68a63f; continue;
      case 0x68a63f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a63f: mov bl, byte ptr [ecx + 0xc1]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 68a645: test bl, bl
        if (!R.zf) { pc = 0x68a657; continue; } // 68a647: jne 0x68a657
        pc = 0x68a649; continue;
      case 0x68a649:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a649: mov al, byte ptr [ecx + 0xc0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68a64f: test al, al
        if (R.zf) { pc = 0x68a793; continue; } // 68a651: je 0x68a793
        pc = 0x68a657; continue;
      case 0x68a657:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a657: mov dl, byte ptr [ecx + 0xc0]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a65d: add dl, bl
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a65f: mov bx, word ptr [ecx + 0x3e]
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a663: movsx edi, bx
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68a666: movsx eax, dl
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 68a669: sub edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a66b: movsx eax, byte ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 68a66f: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 68a671: mov dword ptr [esp + 0x14], edi
        if (!R.cL) { pc = 0x68a79c; continue; } // 68a675: jge 0x68a79c
        pc = 0x68a67b; continue;
      case 0x68a67b:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68a67b: movsx dx, dl
        R.edi = ((R.ebx >>> 0)) | 0; // 68a67f: mov edi, ebx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 68a681: sub edi, edx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 68a683: cmp di, bx
        if (!R.cL) { pc = 0x68a793; continue; } // 68a686: jge 0x68a793
        pc = 0x68a68c; continue;
      case 0x68a68c:
        R.ebp = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a68c: mov ebp, dword ptr [ecx + 0xb1]
        pc = 0x68a692; continue;
      case 0x68a692:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a692: movsx edx, di
        R.eax = (((R.edx * 8) | 0)) | 0; // 68a695: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a69c: sub eax, edx
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 68a69e: lea eax, [edx + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 68a6a1: add edx, ebp
        R.sub(R.m.u8(((R.edx + R.eax * 2 + 0x37) | 0) >>> 0), 0xff, 8); // 68a6a3: cmp byte ptr [edx + eax*2 + 0x37], 0xff
        if (R.zf) { pc = 0x68a764; continue; } // 68a6a8: je 0x68a764
        pc = 0x68a6ae; continue;
      case 0x68a6ae:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 68a6ae: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 68a6af: cmp di, bx
        if (R.cL) { pc = 0x68a692; continue; } // 68a6b2: jl 0x68a692
        pc = 0x68a6b4; continue;
      case 0x68a6b4:
        R.edi = (R.pop()) | 0; // 68a6b4: pop edi
        R.esi = (R.pop()) | 0; // 68a6b5: pop esi
        R.ebp = (R.pop()) | 0; // 68a6b6: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 68a6b7: or al, 0xff
        R.ebx = (R.pop()) | 0; // 68a6b9: pop ebx
        return R.ret(2); // 68a6ba: ret 8
      case 0x68a6bd:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a6bd: movsx ecx, bp
        R.edx = (((R.ecx * 8) | 0)) | 0; // 68a6c0: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a6c7: sub edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a6c9: add eax, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 68a6cb: lea edx, [ecx + edx*4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 68a6ce: lea edx, [eax + edx*2]
        pc = 0x68a53f; continue; // 68a6d1: jmp 0x68a53f
      case 0x68a6d6:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a6d6: movsx ecx, bp
        R.edx = (((R.ecx * 8) | 0)) | 0; // 68a6d9: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a6e0: sub edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a6e2: add eax, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 68a6e4: lea edx, [ecx + edx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a6e7: mov cl, byte ptr [eax + edx*2 + 0x15]
        pc = 0x68a82e; continue; // 68a6eb: jmp 0x68a82e
      case 0x68a6f0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a6f0: mov ax, word ptr [ecx + 0x3e]
        R.edi = ((R.edi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68a6f4: movsx di, dl
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68a6f8: cmp di, ax
        if (!R.cL) { pc = 0x68a63f; continue; } // 68a6fb: jge 0x68a63f
        pc = 0x68a701; continue;
      case 0x68a701:
        R.ebx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a701: mov ebx, dword ptr [ecx + 0xb1]
        pc = 0x68a707; continue;
      case 0x68a707:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a707: movsx edx, di
        R.ebp = (((R.edx * 8) | 0)) | 0; // 68a70a: lea ebp, [edx*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 68a711: sub ebp, edx
        R.ebp = (((R.edx + R.ebp * 4) | 0)) | 0; // 68a713: lea ebp, [edx + ebp*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 68a716: add edx, ebx
        R.sub(R.m.u8(((R.edx + R.ebp * 2 + 0x37) | 0) >>> 0), 0xff, 8); // 68a718: cmp byte ptr [edx + ebp*2 + 0x37], 0xff
        if (R.zf) { pc = 0x68a72a; continue; } // 68a71d: je 0x68a72a
        pc = 0x68a71f; continue;
      case 0x68a71f:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 68a71f: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68a720: cmp di, ax
        if (R.cL) { pc = 0x68a707; continue; } // 68a723: jl 0x68a707
        pc = 0x68a725; continue;
      case 0x68a725:
        pc = 0x68a63f; continue; // 68a725: jmp 0x68a63f
      case 0x68a72a:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a72a: movsx edx, di
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68a72d: add ebx, edx
        R.eax = (((R.edx * 8) | 0)) | 0; // 68a72f: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a736: sub eax, edx
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 68a738: lea eax, [edx + eax*4]
        R.edx = (((R.m.u16(((R.ebx + R.eax * 2 + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a73b: movsx edx, word ptr [ebx + eax*2 + 0x19]
        R.eax = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a740: movsx eax, byte ptr [ecx + 0xc2]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 68a747: lea ecx, [edx + eax]
        R.edx = (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a74a: movsx edx, word ptr [esi + 0x19]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 68a74e: cmp ecx, edx
        if (!R.cLE) { pc = 0x68a78c; continue; } // 68a750: jg 0x68a78c
        pc = 0x68a752; continue;
      case 0x68a752:
        if (!R.zf) { pc = 0x68a793; continue; } // 68a752: jne 0x68a793
        pc = 0x68a754; continue;
      case 0x68a754:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a754: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 68a758: pop edi
        R.esi = (R.pop()) | 0; // 68a759: pop esi
        R.ebp = (R.pop()) | 0; // 68a75a: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x14); // 68a75b: mov byte ptr [edx], 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68a75e: xor al, al
        R.ebx = (R.pop()) | 0; // 68a760: pop ebx
        return R.ret(2); // 68a761: ret 8
      case 0x68a764:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a764: movsx edx, di
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 68a767: add ebp, edx
        R.eax = (((R.edx * 8) | 0)) | 0; // 68a769: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a770: sub eax, edx
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 68a772: lea eax, [edx + eax*4]
        R.edx = (((R.m.u16(((R.ebp + R.eax * 2 + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a775: movsx edx, word ptr [ebp + eax*2 + 0x19]
        R.eax = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a77a: movsx eax, byte ptr [ecx + 0xc2]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 68a781: lea ecx, [edx + eax]
        R.edx = (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a784: movsx edx, word ptr [esi + 0x19]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 68a788: cmp ecx, edx
        if (R.cLE) { pc = 0x68a752; continue; } // 68a78a: jle 0x68a752
        pc = 0x68a78c; continue;
      case 0x68a78c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a78c: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x14); // 68a790: mov byte ptr [ecx], 0x14
        pc = 0x68a793; continue;
      case 0x68a793:
        R.edi = (R.pop()) | 0; // 68a793: pop edi
        R.esi = (R.pop()) | 0; // 68a794: pop esi
        R.ebp = (R.pop()) | 0; // 68a795: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 68a796: or al, 0xff
        R.ebx = (R.pop()) | 0; // 68a798: pop ebx
        return R.ret(2); // 68a799: ret 8
      case 0x68a79c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68a79c: xor eax, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 68a79e: test edi, edi
        if (R.cLE) { pc = 0x68a793; continue; } // 68a7a0: jle 0x68a793
        pc = 0x68a7a2; continue;
      case 0x68a7a2:
        R.ebp = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68a7a2: mov ebp, dword ptr [ecx + 0xb1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68a7a8: xor edx, edx
        pc = 0x68a7aa; continue;
      case 0x68a7aa:
        R.ebx = (((R.edx * 8) | 0)) | 0; // 68a7aa: lea ebx, [edx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68a7b1: sub ebx, edx
        R.ebx = (((R.edx + R.ebx * 4) | 0)) | 0; // 68a7b3: lea ebx, [edx + ebx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 68a7b6: add edx, ebp
        R.edx = (((R.edx + R.ebx * 2) | 0)) | 0; // 68a7b8: lea edx, [edx + ebx*2]
        R.sub(R.m.u8(((R.edx + 0x37) | 0) >>> 0), 0xff, 8); // 68a7bb: cmp byte ptr [edx + 0x37], 0xff
        if (!R.zf) { pc = 0x68a7ee; continue; } // 68a7bf: jne 0x68a7ee
        pc = 0x68a7c1; continue;
      case 0x68a7c1:
        R.edi = (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a7c1: movsx edi, word ptr [esi + 0x19]
        R.ebx = (((R.m.u8(((R.ecx + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68a7c5: movsx ebx, byte ptr [ecx + 0xc2]
        R.edx = (((R.m.u16(((R.edx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a7cc: movsx edx, word ptr [edx + 0x19]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 68a7d0: add ebx, edi
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68a7d2: cmp ebx, edx
        if (!R.cLE) { pc = 0x68a793; continue; } // 68a7d4: jg 0x68a793
        pc = 0x68a7d6; continue;
      case 0x68a7d6:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 68a7d6: cmp ebx, edi
        if (!R.zf) { pc = 0x68a7ea; continue; } // 68a7d8: jne 0x68a7ea
        pc = 0x68a7da; continue;
      case 0x68a7da:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a7da: mov dl, byte ptr [ecx + 0xc5]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 68a7e0: cmp dl, 1
        if (R.zf) { pc = 0x68a7ff; continue; } // 68a7e3: je 0x68a7ff
        pc = 0x68a7e5; continue;
      case 0x68a7e5:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 68a7e5: cmp dl, 2
        if (R.zf) { pc = 0x68a819; continue; } // 68a7e8: je 0x68a819
        pc = 0x68a7ea; continue;
      case 0x68a7ea:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68a7ea: mov edi, dword ptr [esp + 0x14]
        pc = 0x68a7ee; continue;
      case 0x68a7ee:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68a7ee: inc eax
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a7ef: movsx edx, ax
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 68a7f2: cmp edx, edi
        if (R.cL) { pc = 0x68a7aa; continue; } // 68a7f4: jl 0x68a7aa
        pc = 0x68a7f6; continue;
      case 0x68a7f6:
        R.edi = (R.pop()) | 0; // 68a7f6: pop edi
        R.esi = (R.pop()) | 0; // 68a7f7: pop esi
        R.ebp = (R.pop()) | 0; // 68a7f8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 68a7f9: or al, 0xff
        R.ebx = (R.pop()) | 0; // 68a7fb: pop ebx
        return R.ret(2); // 68a7fc: ret 8
      case 0x68a7ff:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a7ff: movsx ecx, ax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 68a802: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a809: sub eax, ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a80b: add ebp, ecx
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 68a80d: lea edx, [ecx + eax*4]
        R.edx = (((R.ebp + R.edx * 2) | 0)) | 0; // 68a810: lea edx, [ebp + edx*2]
        pc = 0x68a53f; continue; // 68a814: jmp 0x68a53f
      case 0x68a819:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a819: movsx ecx, ax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 68a81c: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a823: sub eax, ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a825: add ebp, ecx
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 68a827: lea edx, [ecx + eax*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + R.edx * 2 + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a82a: mov cl, byte ptr [ebp + edx*2 + 0x15]
        pc = 0x68a82e; continue;
      case 0x68a82e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x15) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 68a82e: sub cl, byte ptr [esi + 0x15]
        pc = 0x68a831; continue;
      case 0x68a831:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68a831: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 68a833: cmp cl, 1
        if (!R.cL) { pc = 0x68a83b; continue; } // 68a836: jge 0x68a83b
        pc = 0x68a838; continue;
      case 0x68a838:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 68a838: or cl, 0xff
        pc = 0x68a83b; continue;
      case 0x68a83b:
        R.edi = (R.pop()) | 0; // 68a83b: pop edi
        R.esi = (R.pop()) | 0; // 68a83c: pop esi
        R.ebp = (R.pop()) | 0; // 68a83d: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68a83e: mov al, cl
        R.ebx = (R.pop()) | 0; // 68a840: pop ebx
        return R.ret(2); // 68a841: ret 8
      default: throw new Error(`f_68a4d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
