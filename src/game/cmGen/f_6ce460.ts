// 0x6ce460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6ce9c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ce460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ce460;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ce460:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6ce460: sub esp, 8
        R.push((R.ebx >>> 0)); // 6ce463: push ebx
        R.push((R.ebp >>> 0)); // 6ce464: push ebp
        R.push((R.esi >>> 0)); // 6ce465: push esi
        R.push((R.edi >>> 0)); // 6ce466: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6ce467: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6ce469: xor ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6ce46b: mov dword ptr [esp + 0x10], edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce46f: mov ax, word ptr [edi + 0x8ed4]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1ef, 16); // 6ce476: cmp ax, 0x1ef
        if (!R.zf) { pc = 0x6ce482; continue; } // 6ce47a: jne 0x6ce482
        pc = 0x6ce47c; continue;
      case 0x6ce47c:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce47c: mov byte ptr [esp + 0x14], bl
        pc = 0x6ce48e; continue; // 6ce480: jmp 0x6ce48e
      case 0x6ce482:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3de, 16); // 6ce482: cmp ax, 0x3de
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ce486: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ce489: inc eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce48a: mov byte ptr [esp + 0x14], al
        pc = 0x6ce48e; continue;
      case 0x6ce48e:
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ce48e: movsx eax, word ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6ce493: sub eax, ebx
        if (R.zf) { pc = 0x6ce7d0; continue; } // 6ce495: je 0x6ce7d0
        pc = 0x6ce49b; continue;
      case 0x6ce49b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ce49b: dec eax
        if (R.zf) { pc = 0x6ce5f8; continue; } // 6ce49c: je 0x6ce5f8
        pc = 0x6ce4a2; continue;
      case 0x6ce4a2:
        R.eax = (R.sub((R.eax >>> 0), 0x3dd, 32)) | 0; // 6ce4a2: sub eax, 0x3dd
        if (!R.zf) { pc = 0x6ce9a7; continue; } // 6ce4a7: jne 0x6ce9a7
        pc = 0x6ce4ad; continue;
      case 0x6ce4ad:
        R.esi = (((R.edi + 0x47b1) | 0)) | 0; // 6ce4ad: lea esi, [edi + 0x47b1]
        R.ecx = (((R.edi + 0xf5c0) | 0)) | 0; // 6ce4b3: lea ecx, [edi + 0xf5c0]
        R.ebp = (0x2) | 0; // 6ce4b9: mov ebp, 2
        pc = 0x6ce4be; continue;
      case 0x6ce4be:
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4be: mov byte ptr [ecx + 2], bl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4c1: mov byte ptr [ecx], bl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4c3: mov byte ptr [ecx + 1], bl
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4c6: mov byte ptr [ecx - 2], bl
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4c9: mov byte ptr [ecx - 1], bl
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4cc: mov word ptr [ecx + 0x22], bx
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4d0: mov word ptr [ecx + 0x24], bx
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4d4: mov word ptr [ecx + 0x26], bx
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4d8: mov word ptr [ecx + 0x28], bx
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4dc: mov word ptr [ecx + 0x2a], bx
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4e0: mov word ptr [ecx + 0x2c], bx
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4e4: mov word ptr [ecx + 0x2e], bx
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce4e8: mov word ptr [ecx + 0x30], bx
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4ec: mov byte ptr [ecx + 0xb], bl
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce4ef: mov byte ptr [ecx + 0xc], bl
        R.edi = (0x14) | 0; // 6ce4f2: mov edi, 0x14
        pc = 0x6ce4f7; continue;
      case 0x6ce4f7:
        R.edx = (((R.m.u16(((R.esi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ce4f7: movsx edx, word ptr [esi + 0x1a]
        R.edx = (R.add((R.edx >>> 0), 0x1f4, 32)) | 0; // 6ce4fb: add edx, 0x1f4
        R.eax = (0x10624dd3) | 0; // 6ce501: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ce506: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6ce508: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6ce50b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ce50d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ce510: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce512: cmp dl, 0xa
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce515: mov byte ptr [esi], dl
        if (R.cLE) { pc = 0x6ce51c; continue; } // 6ce517: jle 0x6ce51c
        pc = 0x6ce519; continue;
      case 0x6ce519:
        R.m.w8(((R.esi) | 0) >>> 0, 0xa); // 6ce519: mov byte ptr [esi], 0xa
        pc = 0x6ce51c; continue;
      case 0x6ce51c:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x1, 8); // 6ce51c: cmp byte ptr [esi], 1
        if (!R.cL) { pc = 0x6ce524; continue; } // 6ce51f: jge 0x6ce524
        pc = 0x6ce521; continue;
      case 0x6ce521:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 6ce521: mov byte ptr [esi], 1
        pc = 0x6ce524; continue;
      case 0x6ce524:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce524: mov dl, byte ptr [esi - 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce527: mov al, byte ptr [ecx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce52a: add al, dl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6ce52c: add esi, 0x1be
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce532: mov byte ptr [ecx + 2], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce535: mov al, byte ptr [esi - 0x1cc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce53b: mov dl, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce53d: add dl, al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce53f: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce541: mov dl, byte ptr [esi - 0x1cb]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce547: mov al, byte ptr [ecx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce54a: add al, dl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce54c: mov byte ptr [ecx + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce54f: mov al, byte ptr [esi - 0x1cf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce555: mov dl, byte ptr [ecx - 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce558: add dl, al
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce55a: mov byte ptr [ecx - 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1ce) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce55d: mov dl, byte ptr [esi - 0x1ce]
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, R.add(R.m.u8(((R.ecx + -0x1) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6ce563: add byte ptr [ecx - 1], dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce566: movzx ax, byte ptr [esi - 0x1d8]
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x22) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce56e: add word ptr [ecx + 0x22], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce572: movzx dx, byte ptr [esi - 0x1d7]
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x24) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce57a: add word ptr [ecx + 0x24], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce57e: movzx ax, byte ptr [esi - 0x1d5]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x26) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce586: add word ptr [ecx + 0x26], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce58a: movzx dx, byte ptr [esi - 0x1d4]
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce592: add word ptr [ecx + 0x28], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce596: movzx ax, byte ptr [esi - 0x1d2]
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce59e: add word ptr [ecx + 0x2a], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce5a2: movzx dx, byte ptr [esi - 0x1d1]
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce5aa: add word ptr [ecx + 0x2c], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce5ae: movzx ax, byte ptr [esi - 0x1d0]
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce5b6: add word ptr [ecx + 0x2e], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1c7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce5ba: movzx dx, byte ptr [esi - 0x1c7]
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce5c2: add word ptr [ecx + 0x30], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce5c6: mov al, byte ptr [esi - 0x1b6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce5cc: mov dl, byte ptr [ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce5cf: add dl, al
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce5d1: mov byte ptr [ecx + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce5d4: mov dl, byte ptr [esi - 0x1b5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce5da: mov al, byte ptr [ecx + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce5dd: add al, dl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6ce5df: dec edi
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce5e0: mov byte ptr [ecx + 0xc], al
        if (!R.zf) { pc = 0x6ce4f7; continue; } // 6ce5e3: jne 0x6ce4f7
        pc = 0x6ce5e9; continue;
      case 0x6ce5e9:
        R.ecx = (R.add((R.ecx >>> 0), 0x36, 32)) | 0; // 6ce5e9: add ecx, 0x36
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6ce5ec: dec ebp
        if (!R.zf) { pc = 0x6ce4be; continue; } // 6ce5ed: jne 0x6ce4be
        pc = 0x6ce5f3; continue;
      case 0x6ce5f3:
        pc = 0x6ce9a3; continue; // 6ce5f3: jmp 0x6ce9a3
      case 0x6ce5f8:
        R.push(0x7); // 6ce5f8: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce5fa: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ce5ff: add al, 3
        R.push(0x7); // 6ce601: push 7
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce603: movsx eax, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6ce606: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ce60a: fild dword ptr [esp + 0x24]
        R.m.wf32(((R.edi + 0xf628) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce60e: fstp dword ptr [edi + 0xf628]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce614: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ce619: add al, 3
        R.push(0x5); // 6ce61b: push 5
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce61d: movsx ecx, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6ce620: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6ce624: fild dword ptr [esp + 0x28]
        R.m.wf32(((R.edi + 0xf62c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce628: fstp dword ptr [edi + 0xf62c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce62e: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ce633: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ce635: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce637: mov dl, byte ptr [edi + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce63d: mov cl, byte ptr [edi + 0xf5f3]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ce643: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6ce645: add esp, 0xc
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce648: add eax, ecx
        R.sub((R.eax >>> 0), 0xa, 32); // 6ce64a: cmp eax, 0xa
        if (!R.cL) { pc = 0x6ce656; continue; } // 6ce64d: jge 0x6ce656
        pc = 0x6ce64f; continue;
      case 0x6ce64f:
        R.eax = (0xa) | 0; // 6ce64f: mov eax, 0xa
        pc = 0x6ce674; continue; // 6ce654: jmp 0x6ce674
      case 0x6ce656:
        R.push(0x5); // 6ce656: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce658: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ce65d: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ce65f: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce661: mov dl, byte ptr [edi + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce667: mov cl, byte ptr [edi + 0xf5f3]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ce66d: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ce66f: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce672: add eax, ecx
        pc = 0x6ce674; continue;
      case 0x6ce674:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce674: movsx edx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ce677: mov dword ptr [esp + 0x1c], edx
        R.esi = (((R.edi + 0x47b1) | 0)) | 0; // 6ce67b: lea esi, [edi + 0x47b1]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ce681: fild dword ptr [esp + 0x1c]
        R.ecx = (((R.edi + 0xf5c0) | 0)) | 0; // 6ce685: lea ecx, [edi + 0xf5c0]
        R.ebp = (0x2) | 0; // 6ce68b: mov ebp, 2
        R.m.wf32(((R.edi + 0xf630) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce690: fstp dword ptr [edi + 0xf630]
        pc = 0x6ce696; continue;
      case 0x6ce696:
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce696: mov byte ptr [ecx + 2], bl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce699: mov byte ptr [ecx], bl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce69b: mov byte ptr [ecx + 1], bl
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce69e: mov byte ptr [ecx - 2], bl
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce6a1: mov byte ptr [ecx - 1], bl
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6a4: mov word ptr [ecx + 0x22], bx
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6a8: mov word ptr [ecx + 0x24], bx
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6ac: mov word ptr [ecx + 0x26], bx
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6b0: mov word ptr [ecx + 0x28], bx
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6b4: mov word ptr [ecx + 0x2a], bx
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6b8: mov word ptr [ecx + 0x2c], bx
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6bc: mov word ptr [ecx + 0x2e], bx
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce6c0: mov word ptr [ecx + 0x30], bx
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce6c4: mov byte ptr [ecx + 0xb], bl
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce6c7: mov byte ptr [ecx + 0xc], bl
        R.edi = (0x14) | 0; // 6ce6ca: mov edi, 0x14
        pc = 0x6ce6cf; continue;
      case 0x6ce6cf:
        R.edx = (((R.m.u16(((R.esi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ce6cf: movsx edx, word ptr [esi + 0x1a]
        R.edx = (R.add((R.edx >>> 0), 0x1f4, 32)) | 0; // 6ce6d3: add edx, 0x1f4
        R.eax = (0x10624dd3) | 0; // 6ce6d9: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ce6de: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6ce6e0: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6ce6e3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ce6e5: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ce6e8: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce6ea: cmp dl, 0xa
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce6ed: mov byte ptr [esi], dl
        if (R.cLE) { pc = 0x6ce6f4; continue; } // 6ce6ef: jle 0x6ce6f4
        pc = 0x6ce6f1; continue;
      case 0x6ce6f1:
        R.m.w8(((R.esi) | 0) >>> 0, 0xa); // 6ce6f1: mov byte ptr [esi], 0xa
        pc = 0x6ce6f4; continue;
      case 0x6ce6f4:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x1, 8); // 6ce6f4: cmp byte ptr [esi], 1
        if (!R.cL) { pc = 0x6ce6fc; continue; } // 6ce6f7: jge 0x6ce6fc
        pc = 0x6ce6f9; continue;
      case 0x6ce6f9:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 6ce6f9: mov byte ptr [esi], 1
        pc = 0x6ce6fc; continue;
      case 0x6ce6fc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce6fc: mov dl, byte ptr [esi - 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce6ff: mov al, byte ptr [ecx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce702: add al, dl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6ce704: add esi, 0x1be
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce70a: mov byte ptr [ecx + 2], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce70d: mov al, byte ptr [esi - 0x1cc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce713: mov dl, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce715: add dl, al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce717: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce719: mov dl, byte ptr [esi - 0x1cb]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce71f: mov al, byte ptr [ecx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce722: add al, dl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce724: mov byte ptr [ecx + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce727: mov al, byte ptr [esi - 0x1cf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce72d: mov dl, byte ptr [ecx - 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce730: add dl, al
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce732: mov byte ptr [ecx - 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1ce) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce735: mov dl, byte ptr [esi - 0x1ce]
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, R.add(R.m.u8(((R.ecx + -0x1) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6ce73b: add byte ptr [ecx - 1], dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce73e: movzx ax, byte ptr [esi - 0x1d8]
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x22) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce746: add word ptr [ecx + 0x22], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce74a: movzx dx, byte ptr [esi - 0x1d7]
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x24) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce752: add word ptr [ecx + 0x24], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce756: movzx ax, byte ptr [esi - 0x1d5]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x26) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce75e: add word ptr [ecx + 0x26], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce762: movzx dx, byte ptr [esi - 0x1d4]
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce76a: add word ptr [ecx + 0x28], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce76e: movzx ax, byte ptr [esi - 0x1d2]
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce776: add word ptr [ecx + 0x2a], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce77a: movzx dx, byte ptr [esi - 0x1d1]
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce782: add word ptr [ecx + 0x2c], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce786: movzx ax, byte ptr [esi - 0x1d0]
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce78e: add word ptr [ecx + 0x2e], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1c7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce792: movzx dx, byte ptr [esi - 0x1c7]
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce79a: add word ptr [ecx + 0x30], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce79e: mov al, byte ptr [esi - 0x1b6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce7a4: mov dl, byte ptr [ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce7a7: add dl, al
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce7a9: mov byte ptr [ecx + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce7ac: mov dl, byte ptr [esi - 0x1b5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce7b2: mov al, byte ptr [ecx + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce7b5: add al, dl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6ce7b7: dec edi
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce7b8: mov byte ptr [ecx + 0xc], al
        if (!R.zf) { pc = 0x6ce6cf; continue; } // 6ce7bb: jne 0x6ce6cf
        pc = 0x6ce7c1; continue;
      case 0x6ce7c1:
        R.ecx = (R.add((R.ecx >>> 0), 0x36, 32)) | 0; // 6ce7c1: add ecx, 0x36
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6ce7c4: dec ebp
        if (!R.zf) { pc = 0x6ce696; continue; } // 6ce7c5: jne 0x6ce696
        pc = 0x6ce7cb; continue;
      case 0x6ce7cb:
        pc = 0x6ce9a3; continue; // 6ce7cb: jmp 0x6ce9a3
      case 0x6ce7d0:
        R.push(0x7); // 6ce7d0: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce7d2: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ce7d7: add al, 3
        R.push(0x7); // 6ce7d9: push 7
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce7db: movsx eax, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6ce7de: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ce7e2: fild dword ptr [esp + 0x24]
        R.m.wf32(((R.edi + 0xf628) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce7e6: fstp dword ptr [edi + 0xf628]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce7ec: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ce7f1: add al, 3
        R.push(0x5); // 6ce7f3: push 5
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce7f5: movsx ecx, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6ce7f8: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6ce7fc: fild dword ptr [esp + 0x28]
        R.m.wf32(((R.edi + 0xf62c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce800: fstp dword ptr [edi + 0xf62c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce806: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ce80b: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ce80d: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce80f: mov dl, byte ptr [edi + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce815: mov cl, byte ptr [edi + 0xf5f3]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ce81b: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6ce81d: add esp, 0xc
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce820: add eax, ecx
        R.sub((R.eax >>> 0), 0xa, 32); // 6ce822: cmp eax, 0xa
        if (!R.cL) { pc = 0x6ce82e; continue; } // 6ce825: jge 0x6ce82e
        pc = 0x6ce827; continue;
      case 0x6ce827:
        R.eax = (0xa) | 0; // 6ce827: mov eax, 0xa
        pc = 0x6ce84c; continue; // 6ce82c: jmp 0x6ce84c
      case 0x6ce82e:
        R.push(0x5); // 6ce82e: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ce830: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ce835: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ce837: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce839: mov dl, byte ptr [edi + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce83f: mov cl, byte ptr [edi + 0xf5f3]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ce845: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ce847: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce84a: add eax, ecx
        pc = 0x6ce84c; continue;
      case 0x6ce84c:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce84c: movsx edx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ce84f: mov dword ptr [esp + 0x1c], edx
        R.esi = (((R.edi + 0x47b1) | 0)) | 0; // 6ce853: lea esi, [edi + 0x47b1]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ce859: fild dword ptr [esp + 0x1c]
        R.ecx = (((R.edi + 0xf5c0) | 0)) | 0; // 6ce85d: lea ecx, [edi + 0xf5c0]
        R.ebp = (0x2) | 0; // 6ce863: mov ebp, 2
        R.m.wf32(((R.edi + 0xf630) | 0) >>> 0, R.st[0]); R.fpop(); // 6ce868: fstp dword ptr [edi + 0xf630]
        pc = 0x6ce86e; continue;
      case 0x6ce86e:
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce86e: mov byte ptr [ecx + 2], bl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce871: mov byte ptr [ecx], bl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce873: mov byte ptr [ecx + 1], bl
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce876: mov byte ptr [ecx - 2], bl
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce879: mov byte ptr [ecx - 1], bl
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce87c: mov word ptr [ecx + 0x22], bx
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce880: mov word ptr [ecx + 0x24], bx
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce884: mov word ptr [ecx + 0x26], bx
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce888: mov word ptr [ecx + 0x28], bx
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce88c: mov word ptr [ecx + 0x2a], bx
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce890: mov word ptr [ecx + 0x2c], bx
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce894: mov word ptr [ecx + 0x2e], bx
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6ce898: mov word ptr [ecx + 0x30], bx
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce89c: mov byte ptr [ecx + 0xb], bl
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce89f: mov byte ptr [ecx + 0xc], bl
        R.edi = (0x14) | 0; // 6ce8a2: mov edi, 0x14
        pc = 0x6ce8a7; continue;
      case 0x6ce8a7:
        R.edx = (((R.m.u16(((R.esi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ce8a7: movsx edx, word ptr [esi + 0x1a]
        R.edx = (R.add((R.edx >>> 0), 0x1f4, 32)) | 0; // 6ce8ab: add edx, 0x1f4
        R.eax = (0x10624dd3) | 0; // 6ce8b1: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ce8b6: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6ce8b8: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6ce8bb: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ce8bd: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ce8c0: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce8c2: cmp dl, 0xa
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce8c5: mov byte ptr [esi], dl
        if (R.cLE) { pc = 0x6ce8cc; continue; } // 6ce8c7: jle 0x6ce8cc
        pc = 0x6ce8c9; continue;
      case 0x6ce8c9:
        R.m.w8(((R.esi) | 0) >>> 0, 0xa); // 6ce8c9: mov byte ptr [esi], 0xa
        pc = 0x6ce8cc; continue;
      case 0x6ce8cc:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x1, 8); // 6ce8cc: cmp byte ptr [esi], 1
        if (!R.cL) { pc = 0x6ce8d4; continue; } // 6ce8cf: jge 0x6ce8d4
        pc = 0x6ce8d1; continue;
      case 0x6ce8d1:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 6ce8d1: mov byte ptr [esi], 1
        pc = 0x6ce8d4; continue;
      case 0x6ce8d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8d4: mov dl, byte ptr [esi - 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8d7: mov al, byte ptr [ecx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce8da: add al, dl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6ce8dc: add esi, 0x1be
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce8e2: mov byte ptr [ecx + 2], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8e5: mov al, byte ptr [esi - 0x1cc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8eb: mov dl, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce8ed: add dl, al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce8ef: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8f1: mov dl, byte ptr [esi - 0x1cb]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8f7: mov al, byte ptr [ecx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce8fa: add al, dl
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce8fc: mov byte ptr [ecx + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1cf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce8ff: mov al, byte ptr [esi - 0x1cf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce905: mov dl, byte ptr [ecx - 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce908: add dl, al
        R.m.w8(((R.ecx + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce90a: mov byte ptr [ecx - 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1ce) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce90d: mov dl, byte ptr [esi - 0x1ce]
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, R.add(R.m.u8(((R.ecx + -0x1) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6ce913: add byte ptr [ecx - 1], dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce916: movzx ax, byte ptr [esi - 0x1d8]
        R.m.w16(((R.ecx + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x22) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce91e: add word ptr [ecx + 0x22], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce922: movzx dx, byte ptr [esi - 0x1d7]
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x24) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce92a: add word ptr [ecx + 0x24], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce92e: movzx ax, byte ptr [esi - 0x1d5]
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x26) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce936: add word ptr [ecx + 0x26], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce93a: movzx dx, byte ptr [esi - 0x1d4]
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce942: add word ptr [ecx + 0x28], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce946: movzx ax, byte ptr [esi - 0x1d2]
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce94e: add word ptr [ecx + 0x2a], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce952: movzx dx, byte ptr [esi - 0x1d1]
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce95a: add word ptr [ecx + 0x2c], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + -0x1d0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce95e: movzx ax, byte ptr [esi - 0x1d0]
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ce966: add word ptr [ecx + 0x2e], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + -0x1c7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce96a: movzx dx, byte ptr [esi - 0x1c7]
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ce972: add word ptr [ecx + 0x30], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce976: mov al, byte ptr [esi - 0x1b6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce97c: mov dl, byte ptr [ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce97f: add dl, al
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce981: mov byte ptr [ecx + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1b5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce984: mov dl, byte ptr [esi - 0x1b5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce98a: mov al, byte ptr [ecx + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce98d: add al, dl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6ce98f: dec edi
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce990: mov byte ptr [ecx + 0xc], al
        if (!R.zf) { pc = 0x6ce8a7; continue; } // 6ce993: jne 0x6ce8a7
        pc = 0x6ce999; continue;
      case 0x6ce999:
        R.ecx = (R.add((R.ecx >>> 0), 0x36, 32)) | 0; // 6ce999: add ecx, 0x36
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6ce99c: dec ebp
        if (!R.zf) { pc = 0x6ce86e; continue; } // 6ce99d: jne 0x6ce86e
        pc = 0x6ce9a3; continue;
      case 0x6ce9a3:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6ce9a3: mov edi, dword ptr [esp + 0x10]
        pc = 0x6ce9a7; continue;
      case 0x6ce9a7:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ce9a7: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.edi >>> 0)) | 0; // 6ce9ab: mov ecx, edi
        R.push((R.eax >>> 0)); // 6ce9ad: push eax
        R.call(0x6ce9c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ce9ae: call 0x6ce9c0
        R.edi = (R.pop()) | 0; // 6ce9b3: pop edi
        R.esi = (R.pop()) | 0; // 6ce9b4: pop esi
        R.ebp = (R.pop()) | 0; // 6ce9b5: pop ebp
        R.ebx = (R.pop()) | 0; // 6ce9b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ce9b7: add esp, 8
        return R.ret(1); // 6ce9ba: ret 4
      default: throw new Error(`f_6ce460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
