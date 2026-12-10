// 0x51c410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 51d2d0=1tc, 51d9f0=1tc, 51e220=1tc, 51e870=2tc, 522610=1tc, 549ef0=2tc, 54c5b0=2tc, 5c6710=1tc, 76d940=1c, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51c410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51c410;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51c410:
        R.eax = (0) | 0; // 51c410: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 51c416: push -1
        R.push(0x9576b6); // 51c418: push 0x9576b6
        R.push((R.eax >>> 0)); // 51c41d: push eax
        /* fs */ // 51c41e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xf8, 32)) | 0; // 51c425: sub esp, 0xf8
        R.push((R.ebx >>> 0)); // 51c42b: push ebx
        R.push((R.ebp >>> 0)); // 51c42c: push ebp
        R.push((R.esi >>> 0)); // 51c42d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51c42e: mov esi, ecx
        R.push((R.edi >>> 0)); // 51c430: push edi
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 51c431: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c434: test eax, eax
        if (R.zf) { pc = 0x51c7d5; continue; } // 51c436: je 0x51c7d5
        pc = 0x51c43c; continue;
      case 0x51c43c:
        R.ebp = (R.m.u32(((R.esp + 0x118) | 0) >>> 0)) | 0; // 51c43c: mov ebp, dword ptr [esp + 0x118]
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c443: mov eax, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 51c449: mov edx, dword ptr [eax + ebp*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c44c: mov al, byte ptr [edx + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51c44f: test al, al
        if (!R.zf) { pc = 0x51c7d5; continue; } // 51c451: jne 0x51c7d5
        pc = 0x51c457; continue;
      case 0x51c457:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c457: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51c45d: lea ecx, [ebp + ebp*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51c461: mov dword ptr [esp + 0x10], 0
        R.edi = (((R.ebp + R.ecx * 4) | 0)) | 0; // 51c469: lea edi, [ebp + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 51c46d: shl edi, 3
        R.ecx = (((R.eax + R.edi) | 0)) | 0; // 51c470: lea ecx, [eax + edi]
        R.eax = (((R.m.u16(((R.eax + R.edi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c473: movsx eax, word ptr [eax + edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c478: test eax, eax
        if (R.cLE) { pc = 0x51c4c7; continue; } // 51c47a: jle 0x51c4c7
        pc = 0x51c47c; continue;
      case 0x51c47c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c47c: mov ax, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51c47f: cmp ax, 0xffff
        if (R.zf) { pc = 0x51c497; continue; } // 51c483: je 0x51c497
        pc = 0x51c485; continue;
      case 0x51c485:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c485: mov ebx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c48b: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51c48e: lea eax, [eax + eax*2]
        R.sub(R.m.u32(((R.ebx + R.eax * 2) | 0) >>> 0), 0x0, 32); // 51c491: cmp dword ptr [ebx + eax*2], 0
        if (R.zf) { pc = 0x51c4e9; continue; } // 51c495: je 0x51c4e9
        pc = 0x51c497; continue;
      case 0x51c497:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c497: mov ax, word ptr [edx + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51c49b: cmp ax, 0xffff
        if (R.zf) { pc = 0x51c4b3; continue; } // 51c49f: je 0x51c4b3
        pc = 0x51c4a1; continue;
      case 0x51c4a1:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c4a1: mov ebx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c4a7: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51c4aa: lea eax, [eax + eax*2]
        R.sub(R.m.u32(((R.ebx + R.eax * 2) | 0) >>> 0), 0x0, 32); // 51c4ad: cmp dword ptr [ebx + eax*2], 0
        if (R.zf) { pc = 0x51c4e9; continue; } // 51c4b1: je 0x51c4e9
        pc = 0x51c4b3; continue;
      case 0x51c4b3:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51c4b3: mov ebx, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), 0x35, 32)) | 0; // 51c4b7: add edx, 0x35
        R.eax = (((R.m.u16(((R.ecx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c4ba: movsx eax, word ptr [ecx + 0x1a]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51c4be: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 51c4bf: cmp ebx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51c4c1: mov dword ptr [esp + 0x10], ebx
        if (R.cL) { pc = 0x51c47c; continue; } // 51c4c5: jl 0x51c47c
        pc = 0x51c4c7; continue;
      case 0x51c4c7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c4c7: mov ax, word ptr [ecx + 0xd]
        R.edx = ((R.eax >>> 0)) | 0; // 51c4cb: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x400, 32)) | 0; // 51c4cd: and edx, 0x400
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51c4d3: test dx, dx
        if (R.zf) { pc = 0x51c5d4; continue; } // 51c4d6: je 0x51c5d4
        pc = 0x51c4dc; continue;
      case 0x51c4dc:
        R.push((R.ebp >>> 0)); // 51c4dc: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c4dd: mov ecx, esi
        R.call(0x51d2d0, { n: 1, thisEcx: true, calleeClean: true }); // 51c4df: call 0x51d2d0
        pc = 0x51c5f6; continue; // 51c4e4: jmp 0x51c5f6
      case 0x51c4e9:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51c4e9: movsx dx, byte ptr [ecx + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51c4ee: add dx, word ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c4f2: mov ax, word ptr [ecx]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 51c4f5: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 51c4f9: push edx
        R.push((R.eax >>> 0)); // 51c4fa: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51c4fb: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51c500: lea ecx, [esp + 0x18]
        R.push(0x1); // 51c504: push 1
        R.push((R.ecx >>> 0)); // 51c506: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51c507: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x118) | 0) >>> 0, 0x0); // 51c50b: mov dword ptr [esp + 0x118], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51c516: call 0x54c5b0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 51c51b: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 51c51f: push eax
        R.push((R.edx >>> 0)); // 51c520: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51c521: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51c525: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c52a: mov eax, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c530: mov cx, word ptr [esp + 0x10]
        R.m.w16(((R.eax + R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51c535: mov word ptr [eax + edi], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c539: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c53d: mov cl, byte ptr [esi + 0x40]
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c540: mov eax, dword ptr [esi + 0xa3]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51c546: sub dl, cl
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 51c548: inc ebp
        R.m.w8(((R.eax + R.edi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51c549: mov byte ptr [eax + edi + 2], dl
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51c54d: cmp bp, word ptr [esi + 0x3c]
        if (!R.cL) { pc = 0x51c7d5; continue; } // 51c551: jge 0x51c7d5
        pc = 0x51c557; continue;
      case 0x51c557:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c557: movsx eax, bp
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c55a: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51c560: lea ecx, [eax + eax*2]
        R.edi = (((R.eax + R.ecx * 4) | 0)) | 0; // 51c563: lea edi, [eax + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 51c566: shl edi, 3
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edx + R.edi + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51c569: movsx cx, byte ptr [edx + edi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51c56f: add cx, word ptr [esi + 0x40]
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 51c573: lea eax, [edx + edi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c576: mov dx, word ptr [edx + edi]
        R.push((R.ecx >>> 0)); // 51c57a: push ecx
        R.push((R.edx >>> 0)); // 51c57b: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51c57c: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51c580: call 0x549ef0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c585: mov ax, word ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c58a: mov cx, word ptr [esp + 0x1a]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51c58f: mov edx, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51c593: cmp ax, cx
        if (!R.cBE) { pc = 0x51c5ab; continue; } // 51c596: ja 0x51c5ab
        pc = 0x51c598; continue;
      case 0x51c598:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51c598: cmp ax, cx
        if (R.cf) { pc = 0x51c5c8; continue; } // 51c59b: jb 0x51c5c8
        pc = 0x51c59d; continue;
      case 0x51c59d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51c59d: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 51c59f: cmp dx, word ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 51c5a4: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c5a7: test eax, eax
        if (R.zf) { pc = 0x51c5c8; continue; } // 51c5a9: je 0x51c5c8
        pc = 0x51c5ab; continue;
      case 0x51c5ab:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c5ab: mov eax, dword ptr [esi + 0xa3]
        R.m.w16(((R.eax + R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51c5b1: mov word ptr [eax + edi], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c5b5: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c5b9: mov al, byte ptr [esi + 0x40]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c5bc: mov edx, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51c5c2: sub cl, al
        R.m.w8(((R.edx + R.edi + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c5c4: mov byte ptr [edx + edi + 2], cl
        pc = 0x51c5c8; continue;
      case 0x51c5c8:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 51c5c8: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51c5c9: cmp bp, word ptr [esi + 0x3c]
        if (R.cL) { pc = 0x51c557; continue; } // 51c5cd: jl 0x51c557
        pc = 0x51c5cf; continue;
      case 0x51c5cf:
        pc = 0x51c7d5; continue; // 51c5cf: jmp 0x51c7d5
      case 0x51c5d4:
        R.logic(R.m.u8(((R.ecx + 0xb) | 0) >>> 0) & 0x4, 8); // 51c5d4: test byte ptr [ecx + 0xb], 4
        if (R.zf) { pc = 0x51c5e4; continue; } // 51c5d8: je 0x51c5e4
        pc = 0x51c5da; continue;
      case 0x51c5da:
        R.push((R.ebp >>> 0)); // 51c5da: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c5db: mov ecx, esi
        R.call(0x51d9f0, { n: 1, thisEcx: true, calleeClean: true }); // 51c5dd: call 0x51d9f0
        pc = 0x51c5f6; continue; // 51c5e2: jmp 0x51c5f6
      case 0x51c5e4:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 51c5e4: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c5e9: test ax, ax
        if (!R.zf) { pc = 0x51c5f6; continue; } // 51c5ec: jne 0x51c5f6
        pc = 0x51c5ee; continue;
      case 0x51c5ee:
        R.push((R.ebp >>> 0)); // 51c5ee: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c5ef: mov ecx, esi
        R.call(0x51e220, { n: 1, thisEcx: true, calleeClean: true }); // 51c5f1: call 0x51e220
        pc = 0x51c5f6; continue;
      case 0x51c5f6:
        R.push(0xffffffff); // 51c5f6: push -1
        R.push((R.ebp >>> 0)); // 51c5f8: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c5f9: mov ecx, esi
        R.call(0x51e870, { n: 2, thisEcx: true, calleeClean: true }); // 51c5fb: call 0x51e870
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c600: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u8(((R.eax + R.edi + 0x21) | 0) >>> 0), 0x2, 8); // 51c606: cmp byte ptr [eax + edi + 0x21], 2
        if (!R.zf) { pc = 0x51c615; continue; } // 51c60b: jne 0x51c615
        pc = 0x51c60d; continue;
      case 0x51c60d:
        R.push((R.ebp >>> 0)); // 51c60d: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c60e: mov ecx, esi
        R.call(0x522610, { n: 1, thisEcx: true, calleeClean: true }); // 51c610: call 0x522610
        pc = 0x51c615; continue;
      case 0x51c615:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c615: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51c61b: xor eax, eax
        R.sub(R.m.u16(((R.ecx + R.edi + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 51c61d: cmp word ptr [ecx + edi + 0x1a], ax
        if (R.cLE) { pc = 0x51c647; continue; } // 51c622: jle 0x51c647
        pc = 0x51c624; continue;
      case 0x51c624:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51c624: xor ecx, ecx
        pc = 0x51c626; continue;
      case 0x51c626:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c626: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51c62c: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 51c62d: add ecx, 0x35
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51c630: mov edx, dword ptr [edx + ebp*4]
        R.m.w8(((R.edx + R.ecx + -0x1) | 0) >>> 0, 0x1); // 51c633: mov byte ptr [edx + ecx - 1], 1
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c638: mov edx, dword ptr [esi + 0xa3]
        R.edx = (((R.m.u16(((R.edx + R.edi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c63e: movsx edx, word ptr [edx + edi + 0x1a]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 51c643: cmp eax, edx
        if (R.cL) { pc = 0x51c626; continue; } // 51c645: jl 0x51c626
        pc = 0x51c647; continue;
      case 0x51c647:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c647: mov eax, dword ptr [esi + 0xa3]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 51c64d: add eax, edi
        R.sub(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), 0x2, 16); // 51c64f: cmp word ptr [eax + 0x1a], 2
        if (R.cL) { pc = 0x51c7d5; continue; } // 51c654: jl 0x51c7d5
        pc = 0x51c65a; continue;
      case 0x51c65a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c65a: mov cx, word ptr [eax + 0xd]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x200, 32)) | 0; // 51c65e: and ecx, 0x200
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51c664: test cx, cx
        if (!R.zf) { pc = 0x51c7d5; continue; } // 51c667: jne 0x51c7d5
        pc = 0x51c66d; continue;
      case 0x51c66d:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 51c66d: mov ecx, dword ptr [0xb74318]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51c673: test ecx, ecx
        if (R.zf) { pc = 0x51c688; continue; } // 51c675: je 0x51c688
        pc = 0x51c677; continue;
      case 0x51c677:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51c677: mov edx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 51c67a: push edx
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 51c67b: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c680: test eax, eax
        if (!R.zf) { pc = 0x51c7d5; continue; } // 51c682: jne 0x51c7d5
        pc = 0x51c688; continue;
      case 0x51c688:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 51c688: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51c68e: test ecx, ecx
        if (R.zf) { pc = 0x51c6a3; continue; } // 51c690: je 0x51c6a3
        pc = 0x51c692; continue;
      case 0x51c692:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51c692: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 51c695: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 51c696: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c69b: test eax, eax
        if (!R.zf) { pc = 0x51c7d5; continue; } // 51c69d: jne 0x51c7d5
        pc = 0x51c6a3; continue;
      case 0x51c6a3:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c6a3: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.eax + R.edi + 0x7) | 0) >>> 0), 0x8c, 16); // 51c6a9: cmp word ptr [eax + edi + 7], 0x8c
        if (R.zf) { pc = 0x51c6b8; continue; } // 51c6b0: je 0x51c6b8
        pc = 0x51c6b2; continue;
      case 0x51c6b2:
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xac) | 0) >>> 0), 1, 8)); // 51c6b2: inc byte ptr [esi + 0xac]
        pc = 0x51c6b8; continue;
      case 0x51c6b8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51c6b8: xor ebx, ebx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 51c6ba: test ebp, ebp
        if (R.cL) { pc = 0x51c6cf; continue; } // 51c6bc: jl 0x51c6cf
        pc = 0x51c6be; continue;
      case 0x51c6be:
        R.eax = (R.add((R.eax >>> 0), 0x1c, 32)) | 0; // 51c6be: add eax, 0x1c
        R.ecx = (((R.ebp + 0x1) | 0)) | 0; // 51c6c1: lea ecx, [ebp + 1]
        pc = 0x51c6c4; continue;
      case 0x51c6c4:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c6c4: mov dx, word ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x68, 32)) | 0; // 51c6c7: add eax, 0x68
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 51c6ca: add ebx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51c6cc: dec ecx
        if (!R.zf) { pc = 0x51c6c4; continue; } // 51c6cd: jne 0x51c6c4
        pc = 0x51c6cf; continue;
      case 0x51c6cf:
        R.push(0x0); // 51c6cf: push 0
        R.push(0x27); // 51c6d1: push 0x27
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c6d3: lea ecx, [esp + 0x30]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 51c6d7: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51c6dc: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x110) | 0) >>> 0, 0x1); // 51c6df: mov dword ptr [esp + 0x110], 1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51c6ea: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51c6ec: push ecx
        R.push(0x0); // 51c6ed: push 0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c6ef: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c6f3: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c6f8: movsx edx, word ptr [esi + 0x3a]
        R.push((R.edx >>> 0)); // 51c6fc: push edx
        R.push(0x1); // 51c6fd: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c6ff: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c703: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c708: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (((R.m.u16(((R.eax + R.edi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c70e: movsx ecx, word ptr [eax + edi + 7]
        R.push((R.ecx >>> 0)); // 51c713: push ecx
        R.push(0x2); // 51c714: push 2
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c716: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c71a: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c71f: movsx edx, byte ptr [esi + 0x44]
        R.push((R.edx >>> 0)); // 51c723: push edx
        R.push(0x4); // 51c724: push 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c726: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c72a: call 0x785790
        R.push((R.ebp >>> 0)); // 51c72f: push ebp
        R.push(0x5); // 51c730: push 5
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c732: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c736: call 0x785790
        R.push(0x0); // 51c73b: push 0
        R.push(0x6); // 51c73d: push 6
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c73f: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c743: call 0x785790
        R.eax = (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c748: movsx eax, byte ptr [esi + 0xab]
        R.ecx = (((R.m.u8(((R.esi + 0xac) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c74f: movsx ecx, byte ptr [esi + 0xac]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51c756: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 51c757: cmp eax, ecx
        if (!R.cL) { pc = 0x51c75f; continue; } // 51c759: jge 0x51c75f
        pc = 0x51c75b; continue;
      case 0x51c75b:
        R.push(0x1); // 51c75b: push 1
        pc = 0x51c761; continue; // 51c75d: jmp 0x51c761
      case 0x51c75f:
        R.push(0x0); // 51c75f: push 0
        pc = 0x51c761; continue;
      case 0x51c761:
        R.push(0x7); // 51c761: push 7
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 51c763: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c767: call 0x785790
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c76c: movsx eax, bx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c76f: test eax, eax
        if (R.cLE) { pc = 0x51c7d5; continue; } // 51c771: jle 0x51c7d5
        pc = 0x51c773; continue;
      case 0x51c773:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51c773: xor edi, edi
        R.ebx = ((R.eax >>> 0)) | 0; // 51c775: mov ebx, eax
        pc = 0x51c777; continue;
      case 0x51c777:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c777: mov edx, dword ptr [esi + 0xa7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c77d: mov cl, byte ptr [edi + edx + 5]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 51c781: lea eax, [edi + edx]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51c784: test cl, cl
        if (!R.zf) { pc = 0x51c7cf; continue; } // 51c786: jne 0x51c7cf
        pc = 0x51c788; continue;
      case 0x51c788:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51c788: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c78a: test eax, eax
        if (R.zf) { pc = 0x51c7cf; continue; } // 51c78c: je 0x51c7cf
        pc = 0x51c78e; continue;
      case 0x51c78e:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51c78e: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51c794: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51c795: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c79a: test eax, eax
        if (R.zf) { pc = 0x51c7cf; continue; } // 51c79c: je 0x51c7cf
        pc = 0x51c79e; continue;
      case 0x51c79e:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c79e: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 51c7a4: mov ecx, dword ptr [edi + eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51c7a7: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 51c7a9: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 51c7ad: push edx
        R.push(0x3); // 51c7ae: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51c7b0: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c7b5: mov eax, dword ptr [esi + 0xa7]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 51c7bb: lea edx, [esp + 0x28]
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 51c7bf: mov ecx, dword ptr [edi + eax]
        R.push((R.ecx >>> 0)); // 51c7c2: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51c7c3: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51c7c9: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51c7ca: call 0x7861e0
        pc = 0x51c7cf; continue;
      case 0x51c7cf:
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 51c7cf: add edi, 6
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 51c7d2: dec ebx
        if (!R.zf) { pc = 0x51c777; continue; } // 51c7d3: jne 0x51c777
        pc = 0x51c7d5; continue;
      case 0x51c7d5:
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 51c7d5: mov ecx, dword ptr [esp + 0x108]
        R.edi = (R.pop()) | 0; // 51c7dc: pop edi
        R.esi = (R.pop()) | 0; // 51c7dd: pop esi
        R.ebp = (R.pop()) | 0; // 51c7de: pop ebp
        R.eax = (0x1) | 0; // 51c7df: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c7e4: pop ebx
        /* fs */ // 51c7e5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x104, 32)) | 0; // 51c7ec: add esp, 0x104
        return R.ret(1); // 51c7f2: ret 4
      default: throw new Error(`f_51c410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
