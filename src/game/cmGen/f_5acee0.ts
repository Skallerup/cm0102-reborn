// 0x5acee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 48dee0=0t, 53b900=1, 5abf10=4tc, 5af5b0=2, 5e8290=9, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5acee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5acee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5acee0:
        R.esp = (R.sub((R.esp >>> 0), 0x228, 32)) | 0; // 5acee0: sub esp, 0x228
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 5acee6: mov eax, dword ptr [esp + 0x22c]
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5aceed: mov edx, dword ptr [esp + 0x230]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5acef4: mov dword ptr [esp + 0x24], ecx
        R.push((R.ebx >>> 0)); // 5acef8: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acef9: mov cx, word ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acefc: mov ax, word ptr [edx]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 5aceff: or edx, 0xffffffff
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5acf02: mov word ptr [esp + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5acf07: mov ecx, dword ptr [esp + 0x238]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5acf0e: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5acf12: mov dword ptr [esp + 0x20], edx
        R.push((R.ebp >>> 0)); // 5acf16: push ebp
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acf17: movzx cx, byte ptr [ecx]
        R.ebp = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5acf1b: mov ebp, dword ptr [esp + 0x254]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5acf22: mov dword ptr [esp + 0x28], edx
        R.edx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5acf26: mov edx, dword ptr [esp + 0x244]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5acf2d: xor bl, bl
        R.push((R.esi >>> 0)); // 5acf2f: push esi
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5acf30: mov word ptr [esp + 0x10], ax
        R.eax = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5acf35: mov eax, dword ptr [esp + 0x254]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5acf3c: cmp edx, -1
        R.push((R.edi >>> 0)); // 5acf3f: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5acf40: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5acf44: mov dword ptr [esp + 0x20], 0
        if (R.zf) { pc = 0x5acf77; continue; } // 5acf4c: je 0x5acf77
        pc = 0x5acf4e; continue;
      case 0x5acf4e:
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5acf4e: mov esi, dword ptr [0xae23d0]
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 5acf54: lea eax, [edx + edx*2]
        R.push(0x0); // 5acf57: push 0
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5acf59: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5acf5c: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5acf5f: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5acf61: add eax, esi
        R.push((R.eax >>> 0)); // 5acf63: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5acf64: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5acf69: add esp, 8
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acf6c: mov byte ptr [esp + 0x28], al
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5acf70: mov bl, 1
        pc = 0x5ad065; continue; // 5acf72: jmp 0x5ad065
      case 0x5acf77:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5acf77: cmp eax, -1
        if (R.zf) { pc = 0x5acff8; continue; } // 5acf7a: je 0x5acff8
        pc = 0x5acf7c; continue;
      case 0x5acf7c:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5acf7c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5acf82: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5acf85: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5acf88: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5acf8a: add edx, eax
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5acf8c: lea esi, [edx + ecx*4]
        R.push((R.esi >>> 0)); // 5acf8f: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5acf90: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5acf95: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acf98: test eax, eax
        if (R.zf) { pc = 0x5acfaa; continue; } // 5acf9a: je 0x5acfaa
        pc = 0x5acf9c; continue;
      case 0x5acf9c:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5acf9c: mov byte ptr [esp + 0x28], 0
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0x1); // 5acfa1: mov byte ptr [esp + 0x29], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5acfa6: mov bl, 2
        pc = 0x5acff4; continue; // 5acfa8: jmp 0x5acff4
      case 0x5acfaa:
        R.push((R.esi >>> 0)); // 5acfaa: push esi
        R.call(0x48dee0, { n: 0, thisEcx: true, calleeClean: false }); // 5acfab: call 0x48dee0
        R.push((R.esi >>> 0)); // 5acfb0: push esi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acfb1: mov byte ptr [esp + 0x30], al
        R.call(0x5af5b0, { n: 2, thisEcx: false, calleeClean: false }); // 5acfb5: call 0x5af5b0
        R.m.w8(((R.esp + 0x31) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acfba: mov byte ptr [esp + 0x31], al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5acfbe: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5acfc1: mov bl, 2
        R.eax = (0xb63d64) | 0; // 5acfc3: mov eax, 0xb63d64
        R.edi = (0x23) | 0; // 5acfc8: mov edi, 0x23
        pc = 0x5acfcd; continue;
      case 0x5acfcd:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5acfcd: mov ecx, dword ptr [eax - 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5acfd0: test ecx, ecx
        if (!R.zf) { pc = 0x5acfee; continue; } // 5acfd2: jne 0x5acfee
        pc = 0x5acfd4; continue;
      case 0x5acfd4:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5acfd4: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5acfd7: test ecx, ecx
        if (R.zf) { pc = 0x5acfee; continue; } // 5acfd9: je 0x5acfee
        pc = 0x5acfdb; continue;
      case 0x5acfdb:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5acfdb: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x71) | 0) >>> 0), 32); // 5acfdd: cmp edx, dword ptr [ecx + 0x71]
        if (!R.zf) { pc = 0x5acfee; continue; } // 5acfe0: jne 0x5acfee
        pc = 0x5acfe2; continue;
      case 0x5acfe2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acfe2: mov dl, byte ptr [eax + 0x10]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5acfe5: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5acfe8: inc bl
        R.m.w8(((R.esp + R.ecx + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5acfea: mov byte ptr [esp + ecx + 0x28], dl
        pc = 0x5acfee; continue;
      case 0x5acfee:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 5acfee: add eax, 0x48
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5acff1: dec edi
        if (!R.zf) { pc = 0x5acfcd; continue; } // 5acff2: jne 0x5acfcd
        pc = 0x5acff4; continue;
      case 0x5acff4:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5acff4: mov ecx, dword ptr [esp + 0x10]
        pc = 0x5acff8; continue;
      case 0x5acff8:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5acff8: cmp ebp, -1
        if (R.zf) { pc = 0x5ad069; continue; } // 5acffb: je 0x5ad069
        pc = 0x5acffd; continue;
      case 0x5acffd:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5acffd: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5ad003: lea eax, [ebp + ebp*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5ad007: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5ad00a: add eax, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5ad00c: add ecx, ebp
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 5ad00e: lea esi, [ecx + eax*4]
        R.push((R.esi >>> 0)); // 5ad011: push esi
        R.call(0x48dee0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad012: call 0x48dee0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad017: movsx edx, bl
        R.push((R.esi >>> 0)); // 5ad01a: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad01b: inc bl
        R.m.w8(((R.esp + R.edx + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad01d: mov byte ptr [esp + edx + 0x30], al
        R.call(0x5af5b0, { n: 2, thisEcx: false, calleeClean: false }); // 5ad021: call 0x5af5b0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad026: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad029: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad02c: inc bl
        R.m.w8(((R.esp + R.ecx + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad02e: mov byte ptr [esp + ecx + 0x28], al
        R.eax = (0xb63d64) | 0; // 5ad032: mov eax, 0xb63d64
        R.edi = (0x23) | 0; // 5ad037: mov edi, 0x23
        pc = 0x5ad03c; continue;
      case 0x5ad03c:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5ad03c: mov ecx, dword ptr [eax - 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ad03f: test ecx, ecx
        if (!R.zf) { pc = 0x5ad05f; continue; } // 5ad041: jne 0x5ad05f
        pc = 0x5ad043; continue;
      case 0x5ad043:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5ad043: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ad046: test ecx, ecx
        if (R.zf) { pc = 0x5ad05f; continue; } // 5ad048: je 0x5ad05f
        pc = 0x5ad04a; continue;
      case 0x5ad04a:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ad04a: mov edx, dword ptr [eax]
        R.ebp = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 5ad04c: mov ebp, dword ptr [ecx + 0x71]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5ad04f: cmp edx, ebp
        if (!R.zf) { pc = 0x5ad05f; continue; } // 5ad051: jne 0x5ad05f
        pc = 0x5ad053; continue;
      case 0x5ad053:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad053: mov dl, byte ptr [eax + 0x10]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad056: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad059: inc bl
        R.m.w8(((R.esp + R.ecx + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ad05b: mov byte ptr [esp + ecx + 0x28], dl
        pc = 0x5ad05f; continue;
      case 0x5ad05f:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 5ad05f: add eax, 0x48
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5ad062: dec edi
        if (!R.zf) { pc = 0x5ad03c; continue; } // 5ad063: jne 0x5ad03c
        pc = 0x5ad065; continue;
      case 0x5ad065:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ad065: mov ecx, dword ptr [esp + 0x10]
        pc = 0x5ad069; continue;
      case 0x5ad069:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad069: movsx ebp, bl
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad06c: xor edx, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5ad06e: mov dword ptr [esp + 0x24], ebp
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 5ad072: dec ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5ad073: mov dword ptr [esp + 0x1c], edx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ad077: test ebp, ebp
        if (R.cLE) { pc = 0x5ad0b2; continue; } // 5ad079: jle 0x5ad0b2
        pc = 0x5ad07b; continue;
      case 0x5ad07b:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ad07b: mov al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad07d: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5ad07f: cmp al, bl
        if (!R.cL) { pc = 0x5ad0a9; continue; } // 5ad081: jge 0x5ad0a9
        pc = 0x5ad083; continue;
      case 0x5ad083:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ad083: mov esi, dword ptr [esp + 0x24]
        R.edx = (((R.esp + R.edx + 0x28) | 0)) | 0; // 5ad087: lea edx, [esp + edx + 0x28]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad08b: movsx eax, al
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ad08e: sub esi, eax
        R.edi = (((R.esp + R.eax + 0x28) | 0)) | 0; // 5ad090: lea edi, [esp + eax + 0x28]
        pc = 0x5ad094; continue;
      case 0x5ad094:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad094: mov al, byte ptr [edx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ad096: cmp al, 0xff
        if (R.cLE) { pc = 0x5ad0a1; continue; } // 5ad098: jle 0x5ad0a1
        pc = 0x5ad09a; continue;
      case 0x5ad09a:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi) | 0) >>> 0), 8); // 5ad09a: cmp al, byte ptr [edi]
        if (!R.zf) { pc = 0x5ad0a1; continue; } // 5ad09c: jne 0x5ad0a1
        pc = 0x5ad09e; continue;
      case 0x5ad09e:
        R.m.w8(((R.edi) | 0) >>> 0, 0xff); // 5ad09e: mov byte ptr [edi], 0xff
        pc = 0x5ad0a1; continue;
      case 0x5ad0a1:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5ad0a1: inc edi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5ad0a2: dec esi
        if (!R.zf) { pc = 0x5ad094; continue; } // 5ad0a3: jne 0x5ad094
        pc = 0x5ad0a5; continue;
      case 0x5ad0a5:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad0a5: mov edx, dword ptr [esp + 0x1c]
        pc = 0x5ad0a9; continue;
      case 0x5ad0a9:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ad0a9: inc edx
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5ad0aa: cmp edx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5ad0ac: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x5ad07b; continue; } // 5ad0b0: jl 0x5ad07b
        pc = 0x5ad0b2; continue;
      case 0x5ad0b2:
        R.eax = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 5ad0b2: mov eax, dword ptr [esp + 0x248]
        R.ebx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5ad0b9: mov ebx, dword ptr [esp + 0x250]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad0c0: test eax, eax
        if (R.zf) { pc = 0x5ad408; continue; } // 5ad0c2: je 0x5ad408
        pc = 0x5ad0c8; continue;
      case 0x5ad0c8:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x16e, 16); // 5ad0c8: cmp word ptr [esp + 0x14], 0x16e
        if (!R.cL) { pc = 0x5ad2be; continue; } // 5ad0cf: jge 0x5ad2be
        pc = 0x5ad0d5; continue;
      case 0x5ad0d5:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ad0d5: mov ebp, dword ptr [esp + 0x20]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ad0d9: xor edi, edi
        pc = 0x5ad0db; continue;
      case 0x5ad0db:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3, 16); // 5ad0db: cmp cx, 3
        if (!R.cL) { pc = 0x5ad28f; continue; } // 5ad0df: jge 0x5ad28f
        pc = 0x5ad0e5; continue;
      case 0x5ad0e5:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ad0e5: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5ad0e9: mov dword ptr [esp + 0x1c], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad0ed: cmp eax, edi
        if (R.cLE) { pc = 0x5ad280; continue; } // 5ad0ef: jle 0x5ad280
        pc = 0x5ad0f5; continue;
      case 0x5ad0f5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad0f5: mov eax, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad0f9: mov al, byte ptr [esp + eax + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ad0fd: cmp al, 0xff
        if (R.zf) { pc = 0x5ad26b; continue; } // 5ad0ff: je 0x5ad26b
        pc = 0x5ad105; continue;
      case 0x5ad105:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ad105: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 5ad109: push eax
        R.push((R.ecx >>> 0)); // 5ad10a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad10b: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 5ad10f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ad110: mov ecx, dword ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 5ad114: push edx
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ad115: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5ad11a: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ad11c: cmp esi, edi
        if (R.zf) { pc = 0x5ad267; continue; } // 5ad11e: je 0x5ad267
        pc = 0x5ad124; continue;
      case 0x5ad124:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5ad124: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5ad127: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5ad129: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad12c: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad131: cmp eax, edi
        if (R.zf) { pc = 0x5ad267; continue; } // 5ad133: je 0x5ad267
        pc = 0x5ad139; continue;
      case 0x5ad139:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x278) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad139: mov cl, byte ptr [esp + 0x278]
        R.edx = (0x1) | 0; // 5ad140: mov edx, 1
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 5ad145: cmp cl, 0xfe
        if (R.zf) { pc = 0x5ad151; continue; } // 5ad148: je 0x5ad151
        pc = 0x5ad14a; continue;
      case 0x5ad14a:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x42) | 0) >>> 0), 8); // 5ad14a: cmp cl, byte ptr [eax + 0x42]
        if (R.zf) { pc = 0x5ad151; continue; } // 5ad14d: je 0x5ad151
        pc = 0x5ad14f; continue;
      case 0x5ad14f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad14f: xor edx, edx
        pc = 0x5ad151; continue;
      case 0x5ad151:
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 5ad151: mov ecx, dword ptr [esp + 0x24c]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ad158: cmp ecx, -1
        if (R.zf) { pc = 0x5ad163; continue; } // 5ad15b: je 0x5ad163
        pc = 0x5ad15d; continue;
      case 0x5ad15d:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5ad15d: cmp ecx, dword ptr [eax]
        if (R.zf) { pc = 0x5ad163; continue; } // 5ad15f: je 0x5ad163
        pc = 0x5ad161; continue;
      case 0x5ad161:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad161: xor edx, edx
        pc = 0x5ad163; continue;
      case 0x5ad163:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 5ad163: cmp ebx, -1
        if (R.zf) { pc = 0x5ad194; continue; } // 5ad166: je 0x5ad194
        pc = 0x5ad168; continue;
      case 0x5ad168:
        R.sub(R.m.u32(((R.esp + 0x254) | 0) >>> 0), 0xffffffff, 32); // 5ad168: cmp dword ptr [esp + 0x254], -1
        R.ecx = (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ad170: movsx ecx, word ptr [eax + 0x34]
        if (R.zf) { pc = 0x5ad18e; continue; } // 5ad174: je 0x5ad18e
        pc = 0x5ad176; continue;
      case 0x5ad176:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad176: cmp ebx, ecx
        if (!R.cLE) { pc = 0x5ad192; continue; } // 5ad178: jg 0x5ad192
        pc = 0x5ad17a; continue;
      case 0x5ad17a:
        R.ebx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5ad17a: mov ebx, dword ptr [esp + 0x254]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad181: cmp ebx, ecx
        R.ebx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5ad183: mov ebx, dword ptr [esp + 0x250]
        if (!R.cL) { pc = 0x5ad194; continue; } // 5ad18a: jge 0x5ad194
        pc = 0x5ad18c; continue;
      case 0x5ad18c:
        pc = 0x5ad192; continue; // 5ad18c: jmp 0x5ad192
      case 0x5ad18e:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad18e: cmp ebx, ecx
        if (R.zf) { pc = 0x5ad194; continue; } // 5ad190: je 0x5ad194
        pc = 0x5ad192; continue;
      case 0x5ad192:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad192: xor edx, edx
        pc = 0x5ad194; continue;
      case 0x5ad194:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ad194: mov ecx, dword ptr [esp + 0x258]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ad19b: cmp ecx, -1
        if (R.zf) { pc = 0x5ad1ac; continue; } // 5ad19e: je 0x5ad1ac
        pc = 0x5ad1a0; continue;
      case 0x5ad1a0:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5ad1a0: cmp ecx, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5ad1ac; continue; } // 5ad1a3: je 0x5ad1ac
        pc = 0x5ad1a5; continue;
      case 0x5ad1a5:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5ad1a5: cmp ecx, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5ad1ac; continue; } // 5ad1a8: je 0x5ad1ac
        pc = 0x5ad1aa; continue;
      case 0x5ad1aa:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad1aa: xor edx, edx
        pc = 0x5ad1ac; continue;
      case 0x5ad1ac:
        R.ecx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5ad1ac: mov ecx, dword ptr [esp + 0x25c]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ad1b3: cmp ecx, -1
        if (R.zf) { pc = 0x5ad1c4; continue; } // 5ad1b6: je 0x5ad1c4
        pc = 0x5ad1b8; continue;
      case 0x5ad1b8:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5ad1b8: cmp ecx, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5ad1c4; continue; } // 5ad1bb: je 0x5ad1c4
        pc = 0x5ad1bd; continue;
      case 0x5ad1bd:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5ad1bd: cmp ecx, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5ad1c4; continue; } // 5ad1c0: je 0x5ad1c4
        pc = 0x5ad1c2; continue;
      case 0x5ad1c2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad1c2: xor edx, edx
        pc = 0x5ad1c4; continue;
      case 0x5ad1c4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad1c4: mov cl, byte ptr [esp + 0x27c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5ad1cb: cmp cl, 0xff
        if (R.zf) { pc = 0x5ad1dc; continue; } // 5ad1ce: je 0x5ad1dc
        pc = 0x5ad1d0; continue;
      case 0x5ad1d0:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x40) | 0) >>> 0), 8); // 5ad1d0: cmp cl, byte ptr [eax + 0x40]
        if (!R.zf) { pc = 0x5ad1da; continue; } // 5ad1d3: jne 0x5ad1da
        pc = 0x5ad1d5; continue;
      case 0x5ad1d5:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x41) | 0) >>> 0), 8); // 5ad1d5: cmp cl, byte ptr [eax + 0x41]
        if (R.zf) { pc = 0x5ad1dc; continue; } // 5ad1d8: je 0x5ad1dc
        pc = 0x5ad1da; continue;
      case 0x5ad1da:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad1da: xor edx, edx
        pc = 0x5ad1dc; continue;
      case 0x5ad1dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad1dc: mov cl, byte ptr [esp + 0x274]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ad1e3: test cl, cl
        if (!R.zf) { pc = 0x5ad1ef; continue; } // 5ad1e5: jne 0x5ad1ef
        pc = 0x5ad1e7; continue;
      case 0x5ad1e7:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad1e7: cmp byte ptr [eax + 0x43], 0xff
        if (R.zf) { pc = 0x5ad201; continue; } // 5ad1eb: je 0x5ad201
        pc = 0x5ad1ed; continue;
      case 0x5ad1ed:
        pc = 0x5ad1ff; continue; // 5ad1ed: jmp 0x5ad1ff
      case 0x5ad1ef:
        R.sub(R.m.u8(((R.esp + 0x274) | 0) >>> 0), 0x1, 8); // 5ad1ef: cmp byte ptr [esp + 0x274], 1
        if (!R.zf) { pc = 0x5ad201; continue; } // 5ad1f7: jne 0x5ad201
        pc = 0x5ad1f9; continue;
      case 0x5ad1f9:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad1f9: cmp byte ptr [eax + 0x43], 0xff
        if (!R.zf) { pc = 0x5ad201; continue; } // 5ad1fd: jne 0x5ad201
        pc = 0x5ad1ff; continue;
      case 0x5ad1ff:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad1ff: xor edx, edx
        pc = 0x5ad201; continue;
      case 0x5ad201:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad201: mov cl, byte ptr [esp + 0x280]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ad208: test cl, cl
        if (!R.zf) { pc = 0x5ad212; continue; } // 5ad20a: jne 0x5ad212
        pc = 0x5ad20c; continue;
      case 0x5ad20c:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad20c: cmp byte ptr [eax + 0x43], 0xff
        if (R.cL) { pc = 0x5ad258; continue; } // 5ad210: jl 0x5ad258
        pc = 0x5ad212; continue;
      case 0x5ad212:
        R.sub((R.edx >>> 0), 0x1, 32); // 5ad212: cmp edx, 1
        if (!R.zf) { pc = 0x5ad258; continue; } // 5ad215: jne 0x5ad258
        pc = 0x5ad217; continue;
      case 0x5ad217:
        R.ecx = (R.m.u32(((R.esp + 0x270) | 0) >>> 0)) | 0; // 5ad217: mov ecx, dword ptr [esp + 0x270]
        R.push(0x4f); // 5ad21e: push 0x4f
        R.push((R.eax >>> 0)); // 5ad220: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ad221: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad226: test eax, eax
        if (R.zf) { pc = 0x5ad304; continue; } // 5ad228: je 0x5ad304
        pc = 0x5ad22e; continue;
      case 0x5ad22e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad22e: mov ax, word ptr [esp + 0x26c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5ad236: inc ebp
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5ad237: cmp ax, 0xffff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 5ad23b: mov dword ptr [esp + 0x20], ebp
        if (R.zf) { pc = 0x5ad370; continue; } // 5ad23f: je 0x5ad370
        pc = 0x5ad245; continue;
      case 0x5ad245:
        R.edx = ((R.ebp >>> 0)) | 0; // 5ad245: mov edx, ebp
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ad247: movsx eax, ax
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5ad24a: and edx, 0xffff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5ad250: cmp edx, eax
        if (R.zf) { pc = 0x5ad370; continue; } // 5ad252: je 0x5ad370
        pc = 0x5ad258; continue;
      case 0x5ad258:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ad258: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad25a: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad25f: cmp eax, edi
        if (!R.zf) { pc = 0x5ad139; continue; } // 5ad261: jne 0x5ad139
        pc = 0x5ad267; continue;
      case 0x5ad267:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ad267: mov ecx, dword ptr [esp + 0x10]
        pc = 0x5ad26b; continue;
      case 0x5ad26b:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad26b: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ad26f: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ad273: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5ad274: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5ad276: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x5ad0f5; continue; } // 5ad27a: jl 0x5ad0f5
        pc = 0x5ad280; continue;
      case 0x5ad280:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5ad280: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3, 16); // 5ad281: cmp cx, 3
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5ad285: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x5ad0e5; continue; } // 5ad289: jl 0x5ad0e5
        pc = 0x5ad28f; continue;
      case 0x5ad28f:
        R.sub(R.m.u16(((R.esp + 0x26c) | 0) >>> 0), 0xfffe, 16); // 5ad28f: cmp word ptr [esp + 0x26c], -2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ad298: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x5ad2a7; continue; } // 5ad29c: jne 0x5ad2a7
        pc = 0x5ad29e; continue;
      case 0x5ad29e:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5ad29e: cmp bp, di
        if (!R.cBE) { pc = 0x5ad3ab; continue; } // 5ad2a1: ja 0x5ad3ab
        pc = 0x5ad2a7; continue;
      case 0x5ad2a7:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ad2a7: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ad2ab: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ad2af: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x16e, 16); // 5ad2b0: cmp ax, 0x16e
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5ad2b4: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x5ad0db; continue; } // 5ad2b8: jl 0x5ad0db
        pc = 0x5ad2be; continue;
      case 0x5ad2be:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ad2be: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad2c2: mov esi, dword ptr [esp + 0x23c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ad2c9: inc edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5ad2ca: mov dword ptr [esp + 0x14], 0
        R.edi = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ad2d2: movsx edi, word ptr [esi]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ad2d5: movsx eax, dx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ad2d8: sub eax, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5ad2da: mov dword ptr [esp + 0x18], edx
        R.sub((R.eax >>> 0), 0x5, 32); // 5ad2de: cmp eax, 5
        if (!R.cL) { pc = 0x5ad3e3; continue; } // 5ad2e1: jge 0x5ad3e3
        pc = 0x5ad2e7; continue;
      case 0x5ad2e7:
        R.sub(R.m.u16(((R.esp + 0x26c) | 0) >>> 0), 0xffff, 16); // 5ad2e7: cmp word ptr [esp + 0x26c], -1
        if (!R.zf) { pc = 0x5ad0c8; continue; } // 5ad2f0: jne 0x5ad0c8
        pc = 0x5ad2f6; continue;
      case 0x5ad2f6:
        R.sub((R.eax >>> 0), 0x1, 32); // 5ad2f6: cmp eax, 1
        if (!R.cLE) { pc = 0x5ad3f7; continue; } // 5ad2f9: jg 0x5ad3f7
        pc = 0x5ad2ff; continue;
      case 0x5ad2ff:
        pc = 0x5ad0c8; continue; // 5ad2ff: jmp 0x5ad0c8
      case 0x5ad304:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5ad304: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 5ad308: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 5ad30f: push ecx
        R.push((R.edx >>> 0)); // 5ad310: push edx
        R.push((R.edi >>> 0)); // 5ad311: push edi
        R.push((R.edi >>> 0)); // 5ad312: push edi
        R.push(0x9cc208); // 5ad313: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ad318: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ad31d: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5ad320: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5ad324: lea ecx, [esp + 0x138]
        R.push(0xa54); // 5ad32b: push 0xa54
        R.push((R.eax >>> 0)); // 5ad330: push eax
        R.push((R.ecx >>> 0)); // 5ad331: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ad332: call 0x90d130
        R.push((R.eax >>> 0)); // 5ad337: push eax
        R.push(0x9870e8); // 5ad338: push 0x9870e8
        R.push(0xae24d0); // 5ad33d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ad342: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ad347: push edi
        R.push(0xae24d0); // 5ad348: push 0xae24d0
        R.push(0x9870e0); // 5ad34d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ad352: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ad357: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ad35a: mov dword ptr [0xb67a34], edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad360: mov ax, bp
        R.edi = (R.pop()) | 0; // 5ad363: pop edi
        R.esi = (R.pop()) | 0; // 5ad364: pop esi
        R.ebp = (R.pop()) | 0; // 5ad365: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad366: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad367: add esp, 0x228
        return R.ret(18); // 5ad36d: ret 0x48
      case 0x5ad370:
        R.edx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad370: mov edx, dword ptr [esp + 0x240]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad377: mov ax, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad37c: mov ecx, dword ptr [esp + 0x23c]
        R.edi = (R.pop()) | 0; // 5ad383: pop edi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ad384: mov word ptr [edx], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad387: mov dx, word ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad38c: mov al, byte ptr [esp + 0xc]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad390: mov word ptr [ecx], dx
        R.ecx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad393: mov ecx, dword ptr [esp + 0x240]
        R.esi = (R.pop()) | 0; // 5ad39a: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad39b: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad39d: mov ax, bp
        R.ebp = (R.pop()) | 0; // 5ad3a0: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad3a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad3a2: add esp, 0x228
        return R.ret(18); // 5ad3a8: ret 0x48
      case 0x5ad3ab:
        R.edx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad3ab: mov edx, dword ptr [esp + 0x240]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad3b2: mov ax, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad3b7: mov ecx, dword ptr [esp + 0x23c]
        R.edi = (R.pop()) | 0; // 5ad3be: pop edi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ad3bf: mov word ptr [edx], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad3c2: mov dx, word ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad3c7: mov eax, dword ptr [esp + 0x240]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad3ce: mov word ptr [ecx], dx
        R.esi = (R.pop()) | 0; // 5ad3d1: pop esi
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 5ad3d2: mov byte ptr [eax], 0
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad3d5: mov ax, bp
        R.ebp = (R.pop()) | 0; // 5ad3d8: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad3d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad3da: add esp, 0x228
        return R.ret(18); // 5ad3e0: ret 0x48
      case 0x5ad3e3:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad3e3: mov eax, dword ptr [esp + 0x240]
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 5ad3ea: mov word ptr [eax], 0
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad3ef: mov word ptr [esi], dx
        pc = 0x5ad758; continue; // 5ad3f2: jmp 0x5ad758
      case 0x5ad3f7:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad3f7: mov eax, dword ptr [esp + 0x240]
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 5ad3fe: mov word ptr [eax], 0
        pc = 0x5ad749; continue; // 5ad403: jmp 0x5ad749
      case 0x5ad408:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 5ad408: cmp word ptr [esp + 0x14], 0
        if (R.cL) { pc = 0x5ad600; continue; } // 5ad40e: jl 0x5ad600
        pc = 0x5ad414; continue;
      case 0x5ad414:
        R.ebp = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 5ad414: mov ebp, dword ptr [esp + 0x25c]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ad41b: mov edi, dword ptr [esp + 0x20]
        pc = 0x5ad41f; continue;
      case 0x5ad41f:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5ad41f: test cx, cx
        if (R.cL) { pc = 0x5ad5ce; continue; } // 5ad422: jl 0x5ad5ce
        pc = 0x5ad428; continue;
      case 0x5ad428:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ad428: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 5ad42c: mov dword ptr [esp + 0x1c], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad434: test eax, eax
        if (R.cLE) { pc = 0x5ad5c0; continue; } // 5ad436: jle 0x5ad5c0
        pc = 0x5ad43c; continue;
      case 0x5ad43c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad43c: mov eax, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad440: mov al, byte ptr [esp + eax + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ad444: cmp al, 0xff
        if (R.zf) { pc = 0x5ad5ab; continue; } // 5ad446: je 0x5ad5ab
        pc = 0x5ad44c; continue;
      case 0x5ad44c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ad44c: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 5ad450: push eax
        R.push((R.ecx >>> 0)); // 5ad451: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad452: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 5ad456: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ad457: mov ecx, dword ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 5ad45b: push edx
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ad45c: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5ad461: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ad463: test esi, esi
        if (R.zf) { pc = 0x5ad5a7; continue; } // 5ad465: je 0x5ad5a7
        pc = 0x5ad46b; continue;
      case 0x5ad46b:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5ad46b: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5ad46e: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5ad470: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad473: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad478: test eax, eax
        if (R.zf) { pc = 0x5ad5a7; continue; } // 5ad47a: je 0x5ad5a7
        pc = 0x5ad480; continue;
      case 0x5ad480:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x278) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad480: mov cl, byte ptr [esp + 0x278]
        R.edx = (0x1) | 0; // 5ad487: mov edx, 1
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 5ad48c: cmp cl, 0xfe
        if (R.zf) { pc = 0x5ad498; continue; } // 5ad48f: je 0x5ad498
        pc = 0x5ad491; continue;
      case 0x5ad491:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x42) | 0) >>> 0), 8); // 5ad491: cmp cl, byte ptr [eax + 0x42]
        if (R.zf) { pc = 0x5ad498; continue; } // 5ad494: je 0x5ad498
        pc = 0x5ad496; continue;
      case 0x5ad496:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad496: xor edx, edx
        pc = 0x5ad498; continue;
      case 0x5ad498:
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 5ad498: mov ecx, dword ptr [esp + 0x24c]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ad49f: cmp ecx, -1
        if (R.zf) { pc = 0x5ad4aa; continue; } // 5ad4a2: je 0x5ad4aa
        pc = 0x5ad4a4; continue;
      case 0x5ad4a4:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5ad4a4: cmp ecx, dword ptr [eax]
        if (R.zf) { pc = 0x5ad4aa; continue; } // 5ad4a6: je 0x5ad4aa
        pc = 0x5ad4a8; continue;
      case 0x5ad4a8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad4a8: xor edx, edx
        pc = 0x5ad4aa; continue;
      case 0x5ad4aa:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 5ad4aa: cmp ebx, -1
        if (R.zf) { pc = 0x5ad4db; continue; } // 5ad4ad: je 0x5ad4db
        pc = 0x5ad4af; continue;
      case 0x5ad4af:
        R.sub(R.m.u32(((R.esp + 0x254) | 0) >>> 0), 0xffffffff, 32); // 5ad4af: cmp dword ptr [esp + 0x254], -1
        R.ecx = (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ad4b7: movsx ecx, word ptr [eax + 0x34]
        if (R.zf) { pc = 0x5ad4d5; continue; } // 5ad4bb: je 0x5ad4d5
        pc = 0x5ad4bd; continue;
      case 0x5ad4bd:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad4bd: cmp ebx, ecx
        if (!R.cLE) { pc = 0x5ad4d9; continue; } // 5ad4bf: jg 0x5ad4d9
        pc = 0x5ad4c1; continue;
      case 0x5ad4c1:
        R.ebx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 5ad4c1: mov ebx, dword ptr [esp + 0x254]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad4c8: cmp ebx, ecx
        R.ebx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5ad4ca: mov ebx, dword ptr [esp + 0x250]
        if (!R.cL) { pc = 0x5ad4db; continue; } // 5ad4d1: jge 0x5ad4db
        pc = 0x5ad4d3; continue;
      case 0x5ad4d3:
        pc = 0x5ad4d9; continue; // 5ad4d3: jmp 0x5ad4d9
      case 0x5ad4d5:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5ad4d5: cmp ebx, ecx
        if (R.zf) { pc = 0x5ad4db; continue; } // 5ad4d7: je 0x5ad4db
        pc = 0x5ad4d9; continue;
      case 0x5ad4d9:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad4d9: xor edx, edx
        pc = 0x5ad4db; continue;
      case 0x5ad4db:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 5ad4db: mov ecx, dword ptr [esp + 0x258]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ad4e2: cmp ecx, -1
        if (R.zf) { pc = 0x5ad4f3; continue; } // 5ad4e5: je 0x5ad4f3
        pc = 0x5ad4e7; continue;
      case 0x5ad4e7:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5ad4e7: cmp ecx, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5ad4f3; continue; } // 5ad4ea: je 0x5ad4f3
        pc = 0x5ad4ec; continue;
      case 0x5ad4ec:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5ad4ec: cmp ecx, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5ad4f3; continue; } // 5ad4ef: je 0x5ad4f3
        pc = 0x5ad4f1; continue;
      case 0x5ad4f1:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad4f1: xor edx, edx
        pc = 0x5ad4f3; continue;
      case 0x5ad4f3:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5ad4f3: cmp ebp, -1
        if (R.zf) { pc = 0x5ad504; continue; } // 5ad4f6: je 0x5ad504
        pc = 0x5ad4f8; continue;
      case 0x5ad4f8:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5ad4f8: cmp ebp, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5ad504; continue; } // 5ad4fb: je 0x5ad504
        pc = 0x5ad4fd; continue;
      case 0x5ad4fd:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5ad4fd: cmp ebp, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5ad504; continue; } // 5ad500: je 0x5ad504
        pc = 0x5ad502; continue;
      case 0x5ad502:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad502: xor edx, edx
        pc = 0x5ad504; continue;
      case 0x5ad504:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad504: mov cl, byte ptr [esp + 0x27c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5ad50b: cmp cl, 0xff
        if (R.zf) { pc = 0x5ad51c; continue; } // 5ad50e: je 0x5ad51c
        pc = 0x5ad510; continue;
      case 0x5ad510:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x40) | 0) >>> 0), 8); // 5ad510: cmp cl, byte ptr [eax + 0x40]
        if (!R.zf) { pc = 0x5ad51a; continue; } // 5ad513: jne 0x5ad51a
        pc = 0x5ad515; continue;
      case 0x5ad515:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x41) | 0) >>> 0), 8); // 5ad515: cmp cl, byte ptr [eax + 0x41]
        if (R.zf) { pc = 0x5ad51c; continue; } // 5ad518: je 0x5ad51c
        pc = 0x5ad51a; continue;
      case 0x5ad51a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad51a: xor edx, edx
        pc = 0x5ad51c; continue;
      case 0x5ad51c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad51c: mov cl, byte ptr [esp + 0x274]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ad523: test cl, cl
        if (!R.zf) { pc = 0x5ad52f; continue; } // 5ad525: jne 0x5ad52f
        pc = 0x5ad527; continue;
      case 0x5ad527:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad527: cmp byte ptr [eax + 0x43], 0xff
        if (R.zf) { pc = 0x5ad541; continue; } // 5ad52b: je 0x5ad541
        pc = 0x5ad52d; continue;
      case 0x5ad52d:
        pc = 0x5ad53f; continue; // 5ad52d: jmp 0x5ad53f
      case 0x5ad52f:
        R.sub(R.m.u8(((R.esp + 0x274) | 0) >>> 0), 0x1, 8); // 5ad52f: cmp byte ptr [esp + 0x274], 1
        if (!R.zf) { pc = 0x5ad541; continue; } // 5ad537: jne 0x5ad541
        pc = 0x5ad539; continue;
      case 0x5ad539:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad539: cmp byte ptr [eax + 0x43], 0xff
        if (!R.zf) { pc = 0x5ad541; continue; } // 5ad53d: jne 0x5ad541
        pc = 0x5ad53f; continue;
      case 0x5ad53f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ad53f: xor edx, edx
        pc = 0x5ad541; continue;
      case 0x5ad541:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad541: mov cl, byte ptr [esp + 0x280]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ad548: test cl, cl
        if (!R.zf) { pc = 0x5ad552; continue; } // 5ad54a: jne 0x5ad552
        pc = 0x5ad54c; continue;
      case 0x5ad54c:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5ad54c: cmp byte ptr [eax + 0x43], 0xff
        if (R.cL) { pc = 0x5ad598; continue; } // 5ad550: jl 0x5ad598
        pc = 0x5ad552; continue;
      case 0x5ad552:
        R.sub((R.edx >>> 0), 0x1, 32); // 5ad552: cmp edx, 1
        if (!R.zf) { pc = 0x5ad598; continue; } // 5ad555: jne 0x5ad598
        pc = 0x5ad557; continue;
      case 0x5ad557:
        R.ecx = (R.m.u32(((R.esp + 0x270) | 0) >>> 0)) | 0; // 5ad557: mov ecx, dword ptr [esp + 0x270]
        R.push(0x4f); // 5ad55e: push 0x4f
        R.push((R.eax >>> 0)); // 5ad560: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ad561: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad566: test eax, eax
        if (R.zf) { pc = 0x5ad646; continue; } // 5ad568: je 0x5ad646
        pc = 0x5ad56e; continue;
      case 0x5ad56e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad56e: mov ax, word ptr [esp + 0x26c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5ad576: inc edi
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5ad577: cmp ax, 0xffff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5ad57b: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x5ad6b9; continue; } // 5ad57f: je 0x5ad6b9
        pc = 0x5ad585; continue;
      case 0x5ad585:
        R.edx = ((R.edi >>> 0)) | 0; // 5ad585: mov edx, edi
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ad587: movsx eax, ax
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5ad58a: and edx, 0xffff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5ad590: cmp edx, eax
        if (R.zf) { pc = 0x5ad6b9; continue; } // 5ad592: je 0x5ad6b9
        pc = 0x5ad598; continue;
      case 0x5ad598:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ad598: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad59a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad59f: test eax, eax
        if (!R.zf) { pc = 0x5ad480; continue; } // 5ad5a1: jne 0x5ad480
        pc = 0x5ad5a7; continue;
      case 0x5ad5a7:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ad5a7: mov ecx, dword ptr [esp + 0x10]
        pc = 0x5ad5ab; continue;
      case 0x5ad5ab:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ad5ab: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ad5af: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ad5b3: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5ad5b4: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5ad5b6: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x5ad43c; continue; } // 5ad5ba: jl 0x5ad43c
        pc = 0x5ad5c0; continue;
      case 0x5ad5c0:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ad5c0: dec ecx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5ad5c1: test cx, cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5ad5c4: mov dword ptr [esp + 0x10], ecx
        if (!R.cL) { pc = 0x5ad428; continue; } // 5ad5c8: jge 0x5ad428
        pc = 0x5ad5ce; continue;
      case 0x5ad5ce:
        R.sub(R.m.u16(((R.esp + 0x26c) | 0) >>> 0), 0xfffe, 16); // 5ad5ce: cmp word ptr [esp + 0x26c], -2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x2); // 5ad5d7: mov dword ptr [esp + 0x10], 2
        if (!R.zf) { pc = 0x5ad5ea; continue; } // 5ad5df: jne 0x5ad5ea
        pc = 0x5ad5e1; continue;
      case 0x5ad5e1:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5ad5e1: test di, di
        if (!R.cBE) { pc = 0x5ad6f4; continue; } // 5ad5e4: ja 0x5ad6f4
        pc = 0x5ad5ea; continue;
      case 0x5ad5ea:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ad5ea: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ad5ee: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5ad5f2: dec eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5ad5f3: test ax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5ad5f6: mov dword ptr [esp + 0x14], eax
        if (!R.cL) { pc = 0x5ad41f; continue; } // 5ad5fa: jge 0x5ad41f
        pc = 0x5ad600; continue;
      case 0x5ad600:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ad600: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad604: mov esi, dword ptr [esp + 0x23c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5ad60b: dec edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x16d); // 5ad60c: mov dword ptr [esp + 0x14], 0x16d
        R.eax = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ad614: movsx eax, word ptr [esi]
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ad617: movsx edi, dx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ad61a: sub eax, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5ad61c: mov dword ptr [esp + 0x18], edx
        R.sub((R.eax >>> 0), 0x5, 32); // 5ad620: cmp eax, 5
        if (!R.cL) { pc = 0x5ad72c; continue; } // 5ad623: jge 0x5ad72c
        pc = 0x5ad629; continue;
      case 0x5ad629:
        R.sub(R.m.u16(((R.esp + 0x26c) | 0) >>> 0), 0xffff, 16); // 5ad629: cmp word ptr [esp + 0x26c], -1
        if (!R.zf) { pc = 0x5ad408; continue; } // 5ad632: jne 0x5ad408
        pc = 0x5ad638; continue;
      case 0x5ad638:
        R.sub((R.eax >>> 0), 0x1, 32); // 5ad638: cmp eax, 1
        if (!R.cLE) { pc = 0x5ad73d; continue; } // 5ad63b: jg 0x5ad73d
        pc = 0x5ad641; continue;
      case 0x5ad641:
        pc = 0x5ad408; continue; // 5ad641: jmp 0x5ad408
      case 0x5ad646:
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5ad646: lea ecx, [esp + 0x138]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5ad64d: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 5ad651: push ecx
        R.push((R.edx >>> 0)); // 5ad652: push edx
        R.push(0x0); // 5ad653: push 0
        R.push(0x0); // 5ad655: push 0
        R.push(0x9cc208); // 5ad657: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ad65c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ad661: add esp, 0x14
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5ad664: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5ad66b: lea ecx, [esp + 0x38]
        R.push(0xaf5); // 5ad66f: push 0xaf5
        R.push((R.eax >>> 0)); // 5ad674: push eax
        R.push((R.ecx >>> 0)); // 5ad675: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ad676: call 0x90d130
        R.push((R.eax >>> 0)); // 5ad67b: push eax
        R.push(0x9870e8); // 5ad67c: push 0x9870e8
        R.push(0xae24d0); // 5ad681: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ad686: call 0x944c9f
        R.push(0x0); // 5ad68b: push 0
        R.push(0xae24d0); // 5ad68d: push 0xae24d0
        R.push(0x9870e0); // 5ad692: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ad697: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ad69c: add esp, 0x24
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad69f: mov ax, di
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ad6a2: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 5ad6ac: pop edi
        R.esi = (R.pop()) | 0; // 5ad6ad: pop esi
        R.ebp = (R.pop()) | 0; // 5ad6ae: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad6af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad6b0: add esp, 0x228
        return R.ret(18); // 5ad6b6: ret 0x48
      case 0x5ad6b9:
        R.edx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad6b9: mov edx, dword ptr [esp + 0x240]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad6c0: mov ax, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad6c5: mov ecx, dword ptr [esp + 0x23c]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ad6cc: mov word ptr [edx], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad6cf: mov dx, word ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad6d4: mov al, byte ptr [esp + 0x10]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad6d8: mov word ptr [ecx], dx
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5ad6db: mov ecx, dword ptr [esp + 0x244]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad6e2: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad6e4: mov ax, di
        R.edi = (R.pop()) | 0; // 5ad6e7: pop edi
        R.esi = (R.pop()) | 0; // 5ad6e8: pop esi
        R.ebp = (R.pop()) | 0; // 5ad6e9: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad6ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad6eb: add esp, 0x228
        return R.ret(18); // 5ad6f1: ret 0x48
      case 0x5ad6f4:
        R.edx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad6f4: mov edx, dword ptr [esp + 0x240]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad6fb: mov ax, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad700: mov ecx, dword ptr [esp + 0x23c]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ad707: mov word ptr [edx], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad70a: mov dx, word ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5ad70f: mov eax, dword ptr [esp + 0x244]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad716: mov word ptr [ecx], dx
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ad719: mov byte ptr [eax], 2
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ad71c: mov ax, di
        R.edi = (R.pop()) | 0; // 5ad71f: pop edi
        R.esi = (R.pop()) | 0; // 5ad720: pop esi
        R.ebp = (R.pop()) | 0; // 5ad721: pop ebp
        R.ebx = (R.pop()) | 0; // 5ad722: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad723: add esp, 0x228
        return R.ret(18); // 5ad729: ret 0x48
      case 0x5ad72c:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad72c: mov eax, dword ptr [esp + 0x240]
        R.m.w16(((R.eax) | 0) >>> 0, 0x16d); // 5ad733: mov word ptr [eax], 0x16d
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad738: mov word ptr [esi], dx
        pc = 0x5ad758; continue; // 5ad73b: jmp 0x5ad758
      case 0x5ad73d:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 5ad73d: mov eax, dword ptr [esp + 0x240]
        R.m.w16(((R.eax) | 0) >>> 0, 0x16d); // 5ad744: mov word ptr [eax], 0x16d
        pc = 0x5ad749; continue;
      case 0x5ad749:
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5ad749: mov eax, dword ptr [esp + 0x23c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad750: mov dx, word ptr [esp + 0x18]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad755: mov word ptr [eax], dx
        pc = 0x5ad758; continue;
      case 0x5ad758:
        R.edx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 5ad758: mov edx, dword ptr [esp + 0x244]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ad75f: mov ax, word ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 5ad764: pop edi
        R.esi = (R.pop()) | 0; // 5ad765: pop esi
        R.ebp = (R.pop()) | 0; // 5ad766: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ad767: mov byte ptr [edx], cl
        R.ebx = (R.pop()) | 0; // 5ad769: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 5ad76a: add esp, 0x228
        return R.ret(18); // 5ad770: ret 0x48
      default: throw new Error(`f_5acee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
