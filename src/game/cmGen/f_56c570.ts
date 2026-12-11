// 0x56c570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56c570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56c570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56c570:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56c570: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56c574: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 56c57a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 56c57c: push ebx
        R.push((R.esi >>> 0)); // 56c57d: push esi
        R.push((R.edi >>> 0)); // 56c57e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 56c57f: mov edi, ecx
        if (!R.zf) { pc = 0x56c61b; continue; } // 56c581: jne 0x56c61b
        pc = 0x56c587; continue;
      case 0x56c587:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 56c587: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56c58e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56c590: cmp eax, ebx
        if (R.zf) { pc = 0x56c596; continue; } // 56c592: je 0x56c596
        pc = 0x56c594; continue;
      case 0x56c594:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 56c594: mov dword ptr [eax], ebx
        pc = 0x56c596; continue;
      case 0x56c596:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 56c596: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 56c59d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x2d8); // 56c5a4: push 0x2d8
        R.m.w16(((R.eax) | 0) >>> 0, 0x7); // 56c5a9: mov word ptr [eax], 7
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c5ae: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56c5b1: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 56c5b6: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56c5b8: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56c5bb: cmp esi, ebx
        if (!R.zf) { pc = 0x56c629; continue; } // 56c5bd: jne 0x56c629
        pc = 0x56c5bf; continue;
      case 0x56c5bf:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 56c5bf: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 56c5c3: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 56c5ca: push edx
        R.push((R.eax >>> 0)); // 56c5cb: push eax
        R.push((R.ebx >>> 0)); // 56c5cc: push ebx
        R.push((R.ebx >>> 0)); // 56c5cd: push ebx
        R.push(0x9c4224); // 56c5ce: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c5d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c5d8: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 56c5db: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 56c5df: lea edx, [esp + 0x10c]
        R.push(0xa2); // 56c5e6: push 0xa2
        R.push((R.ecx >>> 0)); // 56c5eb: push ecx
        R.push((R.edx >>> 0)); // 56c5ec: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56c5ed: call 0x90d130
        R.push((R.eax >>> 0)); // 56c5f2: push eax
        R.push(0x9870e8); // 56c5f3: push 0x9870e8
        R.push(0xae24d0); // 56c5f8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56c5fd: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56c602: push ebx
        R.push(0xae24d0); // 56c603: push 0xae24d0
        R.push(0x9870e0); // 56c608: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56c60d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56c612: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56c615: mov dword ptr [0xb67a34], ebx
        pc = 0x56c61b; continue;
      case 0x56c61b:
        R.edi = (R.pop()) | 0; // 56c61b: pop edi
        R.esi = (R.pop()) | 0; // 56c61c: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56c61d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56c61f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56c620: add esp, 0x200
        return R.ret(4); // 56c626: ret 0x10
      case 0x56c629:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c629: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 56c62d: push ebp
        R.push((R.eax >>> 0)); // 56c62e: push eax
        R.push(0x5); // 56c62f: push 5
        R.push((R.ebx >>> 0)); // 56c631: push ebx
        R.push(0x6); // 56c632: push 6
        R.push(0x17); // 56c634: push 0x17
        R.push((R.ebx >>> 0)); // 56c636: push ebx
        R.push((R.esi >>> 0)); // 56c637: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c638: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c63d: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c641: push ebx
        R.push((R.ecx >>> 0)); // 56c642: push ecx
        R.push(0x2); // 56c643: push 2
        R.push(0x1); // 56c645: push 1
        R.push((R.ebx >>> 0)); // 56c647: push ebx
        R.push(0x7); // 56c648: push 7
        R.push(0x16); // 56c64a: push 0x16
        R.push((R.ebx >>> 0)); // 56c64c: push ebx
        R.push((R.esi >>> 0)); // 56c64d: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56c64e: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa); // 56c653: mov word ptr [esi + 7], 0xa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c659: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c65d: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x403); // 56c661: mov word ptr [esi + 0xd], 0x403
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x4); // 56c667: mov byte ptr [esi + 0x17], 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 56c66b: or ebp, 0xffffffff
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c66e: movsx dx, byte ptr [edi + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c676: add esp, 0x40
        R.eax = (((R.edx + R.edx + 0x38) | 0)) | 0; // 56c679: lea eax, [edx + edx + 0x38]
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c67d: mov word ptr [esi + 0x18], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c681: movsx cx, byte ptr [edi + 0xb2]
        R.ecx = (R.add((R.ecx >>> 0), 0x1c, 32)) | 0; // 56c689: add ecx, 0x1c
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56c68c: mov word ptr [esi + 0x1a], cx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c690: movsx dx, byte ptr [edi + 0xb2]
        R.eax = (((R.edx + R.edx + 0x38) | 0)) | 0; // 56c698: lea eax, [edx + edx + 0x38]
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c69c: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c6a0: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c6a4: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c6a8: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 56c6ab: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c6af: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 56c6b2: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebp >>> 0)); // 56c6b5: mov dword ptr [esi + 0x60], ebp
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 56c6b8: mov dword ptr [esi + 0x64], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c6bb: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56c6bf: push ecx
        R.push(0x2); // 56c6c0: push 2
        R.push((R.ebx >>> 0)); // 56c6c2: push ebx
        R.push(0x7); // 56c6c3: push 7
        R.push(0x17); // 56c6c5: push 0x17
        R.push(0x1); // 56c6c7: push 1
        R.push((R.esi >>> 0)); // 56c6c9: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c6ca: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c6cf: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c6d3: push ebx
        R.push((R.edx >>> 0)); // 56c6d4: push edx
        R.push(0x2); // 56c6d5: push 2
        R.push(0x2); // 56c6d7: push 2
        R.push((R.ebx >>> 0)); // 56c6d9: push ebx
        R.push(0x8); // 56c6da: push 8
        R.push(0x14); // 56c6dc: push 0x14
        R.push(0x1); // 56c6de: push 1
        R.push((R.esi >>> 0)); // 56c6e0: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56c6e1: call 0x521eb0
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x14); // 56c6e6: mov word ptr [esi + 0x6f], 0x14
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 56c6ec: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c6f2: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x403); // 56c6f6: mov word ptr [esi + 0x75], 0x403
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c6fc: mov word ptr [esi + 0x77], bx
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x4); // 56c700: mov byte ptr [esi + 0x7f], 4
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c704: movsx ax, byte ptr [edi + 0xb2]
        R.ecx = (0x20) | 0; // 56c70c: mov ecx, 0x20
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c711: add esp, 0x40
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56c714: sub ecx, eax
        R.eax = (0x20) | 0; // 56c716: mov eax, 0x20
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 56c71b: shl ecx, 1
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56c71d: mov word ptr [esi + 0x80], cx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c724: movsx dx, byte ptr [edi + 0xb2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56c72c: sub eax, edx
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c72e: mov word ptr [esi + 0x82], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c735: movsx cx, byte ptr [edi + 0xb2]
        R.eax = (0xc) | 0; // 56c73d: mov eax, 0xc
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 56c742: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 56c744: lea edx, [eax + eax*2]
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56c747: mov word ptr [esi + 0x84], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c74e: movsx ax, byte ptr [edi + 0xb2]
        R.ecx = (((R.eax + R.eax + 0x38) | 0)) | 0; // 56c756: lea ecx, [eax + eax + 0x38]
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56c75a: mov word ptr [esi + 0x86], cx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c761: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 56c767: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c76e: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 56c774: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebp >>> 0)); // 56c77a: mov dword ptr [esi + 0xc8], ebp
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 56c780: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c786: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 56c78a: push edx
        R.push(0x3); // 56c78b: push 3
        R.push((R.ebx >>> 0)); // 56c78d: push ebx
        R.push(0x8); // 56c78e: push 8
        R.push(0x1c); // 56c790: push 0x1c
        R.push(0x2); // 56c792: push 2
        R.push((R.esi >>> 0)); // 56c794: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c795: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c79a: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c79e: push ebx
        R.push((R.eax >>> 0)); // 56c79f: push eax
        R.push(0x2); // 56c7a0: push 2
        R.push(0x2); // 56c7a2: push 2
        R.push((R.ebx >>> 0)); // 56c7a4: push ebx
        R.push(0x9); // 56c7a5: push 9
        R.push(0x1c); // 56c7a7: push 0x1c
        R.push(0x2); // 56c7a9: push 2
        R.push((R.esi >>> 0)); // 56c7ab: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56c7ac: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x1e); // 56c7b1: mov word ptr [esi + 0xd7], 0x1e
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 56c7ba: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c7c3: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x3); // 56c7ca: mov word ptr [esi + 0xdd], 3
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c7d3: mov word ptr [esi + 0xdf], bx
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x4); // 56c7da: mov byte ptr [esi + 0xe7], 4
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x20); // 56c7e1: mov word ptr [esi + 0xe8], 0x20
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x10); // 56c7ea: mov word ptr [esi + 0xea], 0x10
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c7f3: movsx cx, byte ptr [edi + 0xb2]
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56c7fb: mov word ptr [esi + 0xec], cx
        R.eax = (0x5c) | 0; // 56c802: mov eax, 0x5c
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56c807: movsx dx, byte ptr [edi + 0xb2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56c80f: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c811: add esp, 0x40
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c814: mov word ptr [esi + 0xee], ax
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c81b: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 56c821: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c828: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 56c82e: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebp >>> 0)); // 56c834: mov dword ptr [esi + 0x130], ebp
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 56c83a: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c840: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56c844: push ecx
        R.push(0x3); // 56c845: push 3
        R.push((R.ebx >>> 0)); // 56c847: push ebx
        R.push(0x9); // 56c848: push 9
        R.push(0x1d); // 56c84a: push 0x1d
        R.push(0x3); // 56c84c: push 3
        R.push((R.esi >>> 0)); // 56c84e: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c84f: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c854: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c858: push ebx
        R.push((R.edx >>> 0)); // 56c859: push edx
        R.push(0x2); // 56c85a: push 2
        R.push(0x2); // 56c85c: push 2
        R.push((R.ebx >>> 0)); // 56c85e: push ebx
        R.push(0xa); // 56c85f: push 0xa
        R.push(0xb); // 56c861: push 0xb
        R.push(0x3); // 56c863: push 3
        R.push((R.esi >>> 0)); // 56c865: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 56c866: call 0x521eb0
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x28); // 56c86b: mov word ptr [esi + 0x13f], 0x28
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, 0x3); // 56c874: mov word ptr [esi + 0x141], 3
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c87d: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, 0x203); // 56c884: mov word ptr [esi + 0x145], 0x203
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c88d: add esp, 0x40
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0x4); // 56c890: mov byte ptr [esi + 0x14f], 4
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x10); // 56c897: mov word ptr [esi + 0x150], 0x10
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x8); // 56c8a0: mov word ptr [esi + 0x152], 8
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c8a9: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c8b0: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c8b7: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c8be: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 56c8c4: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c8cb: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 56c8d1: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebp >>> 0)); // 56c8d7: mov dword ptr [esi + 0x198], ebp
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 56c8dd: mov dword ptr [esi + 0x19c], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c8e3: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 56c8e7: push eax
        R.push(0x3); // 56c8e8: push 3
        R.push((R.ebx >>> 0)); // 56c8ea: push ebx
        R.push(0xa); // 56c8eb: push 0xa
        R.push(0xc); // 56c8ed: push 0xc
        R.push(0x4); // 56c8ef: push 4
        R.push((R.esi >>> 0)); // 56c8f1: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c8f2: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c8f7: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c8fb: push ebx
        R.push((R.ecx >>> 0)); // 56c8fc: push ecx
        R.push(0x2); // 56c8fd: push 2
        R.push(0x2); // 56c8ff: push 2
        R.push((R.ebx >>> 0)); // 56c901: push ebx
        R.push(0xb); // 56c902: push 0xb
        R.push(0x2); // 56c904: push 2
        R.push(0x4); // 56c906: push 4
        R.push((R.esi >>> 0)); // 56c908: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56c909: call 0x521eb0
        R.eax = (0x4) | 0; // 56c90e: mov eax, 4
        R.m.w16(((R.esi + 0x1a7) | 0) >>> 0, 0x78); // 56c913: mov word ptr [esi + 0x1a7], 0x78
        R.m.w16(((R.esi + 0x1a9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c91c: mov word ptr [esi + 0x1a9], ax
        R.m.w16(((R.esi + 0x1ab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c923: mov word ptr [esi + 0x1ab], bx
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, 0x203); // 56c92a: mov word ptr [esi + 0x1ad], 0x203
        R.m.w8(((R.esi + 0x1b7) | 0) >>> 0, 0x6); // 56c933: mov byte ptr [esi + 0x1b7], 6
        R.m.w16(((R.esi + 0x1b8) | 0) >>> 0, 0x8); // 56c93a: mov word ptr [esi + 0x1b8], 8
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c943: mov word ptr [esi + 0x1ba], ax
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c94a: mov word ptr [esi + 0x1bc], bx
        R.m.w16(((R.esi + 0x1af) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c951: mov word ptr [esi + 0x1af], bx
        R.m.w16(((R.esi + 0x1be) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c958: mov word ptr [esi + 0x1be], bx
        R.m.w8(((R.esi + 0x1c0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c95f: mov byte ptr [esi + 0x1c0], bl
        R.m.w8(((R.esi + 0x1c1) | 0) >>> 0, 0x1); // 56c965: mov byte ptr [esi + 0x1c1], 1
        R.m.w8(((R.esi + 0x1c2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c96c: mov byte ptr [esi + 0x1c2], bl
        R.m.w32(((R.esi + 0x1fc) | 0) >>> 0, (R.ebx >>> 0)); // 56c972: mov dword ptr [esi + 0x1fc], ebx
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.ebp >>> 0)); // 56c978: mov dword ptr [esi + 0x200], ebp
        R.m.w32(((R.esi + 0x204) | 0) >>> 0, (R.ebx >>> 0)); // 56c97e: mov dword ptr [esi + 0x204], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c984: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c987: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 56c98b: push edx
        R.push(0x3); // 56c98c: push 3
        R.push((R.ebx >>> 0)); // 56c98e: push ebx
        R.push(0xb); // 56c98f: push 0xb
        R.push(0x3); // 56c991: push 3
        R.push(0x5); // 56c993: push 5
        R.push((R.esi >>> 0)); // 56c995: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56c996: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56c99b: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56c99f: push ebx
        R.push((R.eax >>> 0)); // 56c9a0: push eax
        R.push(0x2); // 56c9a1: push 2
        R.push(0x2); // 56c9a3: push 2
        R.push(0x1); // 56c9a5: push 1
        R.push((R.ebx >>> 0)); // 56c9a7: push ebx
        R.push(0x1b); // 56c9a8: push 0x1b
        R.push(0x5); // 56c9aa: push 5
        R.push((R.esi >>> 0)); // 56c9ac: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 56c9ad: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56c9b2: add esp, 0x40
        R.m.w16(((R.esi + 0x20f) | 0) >>> 0, 0x82); // 56c9b5: mov word ptr [esi + 0x20f], 0x82
        R.m.w16(((R.esi + 0x211) | 0) >>> 0, 0x5); // 56c9be: mov word ptr [esi + 0x211], 5
        R.m.w16(((R.esi + 0x213) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c9c7: mov word ptr [esi + 0x213], bx
        R.m.w16(((R.esi + 0x215) | 0) >>> 0, 0x4200); // 56c9ce: mov word ptr [esi + 0x215], 0x4200
        R.m.w8(((R.esi + 0x21f) | 0) >>> 0, 0x6); // 56c9d7: mov byte ptr [esi + 0x21f], 6
        R.m.w16(((R.esi + 0x220) | 0) >>> 0, 0x4); // 56c9de: mov word ptr [esi + 0x220], 4
        R.m.w16(((R.esi + 0x222) | 0) >>> 0, 0x2); // 56c9e7: mov word ptr [esi + 0x222], 2
        R.m.w16(((R.esi + 0x224) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56c9f0: mov word ptr [esi + 0x224], bx
        R.m.w16(((R.esi + 0x217) | 0) >>> 0, 0x4003); // 56c9f7: mov word ptr [esi + 0x217], 0x4003
        R.m.w16(((R.esi + 0x226) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56ca00: mov word ptr [esi + 0x226], bx
        R.m.w8(((R.esi + 0x228) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56ca07: mov byte ptr [esi + 0x228], bl
        R.m.w8(((R.esi + 0x229) | 0) >>> 0, 0x2); // 56ca0d: mov byte ptr [esi + 0x229], 2
        R.m.w8(((R.esi + 0x22a) | 0) >>> 0, 0x15); // 56ca14: mov byte ptr [esi + 0x22a], 0x15
        R.m.w32(((R.esi + 0x264) | 0) >>> 0, (R.ebx >>> 0)); // 56ca1b: mov dword ptr [esi + 0x264], ebx
        R.m.w32(((R.esi + 0x268) | 0) >>> 0, (R.ebp >>> 0)); // 56ca21: mov dword ptr [esi + 0x268], ebp
        R.m.w32(((R.esi + 0x26c) | 0) >>> 0, (R.ebx >>> 0)); // 56ca27: mov dword ptr [esi + 0x26c], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56ca2d: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56ca31: push ecx
        R.push(0x3); // 56ca32: push 3
        R.push(0x1); // 56ca34: push 1
        R.push(0x1); // 56ca36: push 1
        R.push(0x12); // 56ca38: push 0x12
        R.push(0x6); // 56ca3a: push 6
        R.push((R.esi >>> 0)); // 56ca3c: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56ca3d: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56ca42: movsx edx, word ptr [edi + 0x40]
        R.push(0x4); // 56ca46: push 4
        R.push((R.edx >>> 0)); // 56ca48: push edx
        R.push(0x1); // 56ca49: push 1
        R.push(0x6); // 56ca4b: push 6
        R.push(0x1); // 56ca4d: push 1
        R.push(0x3); // 56ca4f: push 3
        R.push(0x1); // 56ca51: push 1
        R.push(0x6); // 56ca53: push 6
        R.push((R.esi >>> 0)); // 56ca55: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56ca56: call 0x521eb0
        R.m.w16(((R.esi + 0x277) | 0) >>> 0, 0x96); // 56ca5b: mov word ptr [esi + 0x277], 0x96
        R.m.w16(((R.esi + 0x279) | 0) >>> 0, 0x6); // 56ca64: mov word ptr [esi + 0x279], 6
        R.m.w16(((R.esi + 0x27b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56ca6d: mov word ptr [esi + 0x27b], bx
        R.m.w16(((R.esi + 0x27d) | 0) >>> 0, 0x3); // 56ca74: mov word ptr [esi + 0x27d], 3
        R.m.w8(((R.esi + 0x287) | 0) >>> 0, 0x6); // 56ca7d: mov byte ptr [esi + 0x287], 6
        R.m.w16(((R.esi + 0x288) | 0) >>> 0, 0x2); // 56ca84: mov word ptr [esi + 0x288], 2
        R.m.w16(((R.esi + 0x28a) | 0) >>> 0, 0x1); // 56ca8d: mov word ptr [esi + 0x28a], 1
        R.m.w16(((R.esi + 0x28c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56ca96: mov word ptr [esi + 0x28c], bx
        R.m.w16(((R.esi + 0x27f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56ca9d: mov word ptr [esi + 0x27f], bx
        R.m.w16(((R.esi + 0x28e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56caa4: mov word ptr [esi + 0x28e], bx
        R.m.w8(((R.esi + 0x290) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56caab: mov byte ptr [esi + 0x290], bl
        R.m.w8(((R.esi + 0x291) | 0) >>> 0, 0x1); // 56cab1: mov byte ptr [esi + 0x291], 1
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56cab8: add esp, 0x40
        R.m.w8(((R.esi + 0x292) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56cabb: mov byte ptr [esi + 0x292], bl
        R.m.w32(((R.esi + 0x2cc) | 0) >>> 0, (R.ebx >>> 0)); // 56cac1: mov dword ptr [esi + 0x2cc], ebx
        R.m.w32(((R.esi + 0x2d0) | 0) >>> 0, (R.ebp >>> 0)); // 56cac7: mov dword ptr [esi + 0x2d0], ebp
        R.ebp = (R.pop()) | 0; // 56cacd: pop ebp
        R.m.w32(((R.esi + 0x2d4) | 0) >>> 0, (R.ebx >>> 0)); // 56cace: mov dword ptr [esi + 0x2d4], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 56cad4: mov eax, esi
        R.edi = (R.pop()) | 0; // 56cad6: pop edi
        R.esi = (R.pop()) | 0; // 56cad7: pop esi
        R.ebx = (R.pop()) | 0; // 56cad8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56cad9: add esp, 0x200
        return R.ret(4); // 56cadf: ret 0x10
      default: throw new Error(`f_56c570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
