// 0x76abf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b620=1, 76d810=3c, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76abf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76abf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76abf0:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 76abf0: sub esp, 0x28
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76abf3: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 76abf8: push ebx
        R.push((R.ebp >>> 0)); // 76abf9: push ebp
        R.push((R.esi >>> 0)); // 76abfa: push esi
        R.push((R.edi >>> 0)); // 76abfb: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 76abfc: mov ebx, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76abfe: xor edi, edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 76ac00: mov dword ptr [esp + 0x24], ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ac04: test eax, eax
        if (R.cLE) { pc = 0x76ac49; continue; } // 76ac06: jle 0x76ac49
        pc = 0x76ac08; continue;
      case 0x76ac08:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 76ac08: xor esi, esi
        R.edx = (0x2710) | 0; // 76ac0a: mov edx, 0x2710
        pc = 0x76ac0f; continue;
      case 0x76ac0f:
        R.eax = ((R.esi >>> 0)) | 0; // 76ac0f: mov eax, esi
        R.ecx = (0x4) | 0; // 76ac11: mov ecx, 4
        pc = 0x76ac16; continue;
      case 0x76ac16:
        R.ebp = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76ac16: mov ebp, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 76ac19: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76ac1c: dec ecx
        R.m.w8(((R.eax + R.ebp + 0x9) | 0) >>> 0, 0x0); // 76ac1d: mov byte ptr [eax + ebp + 9], 0
        R.ebp = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76ac22: mov ebp, dword ptr [ebx + 4]
        R.m.w16(((R.eax + R.ebp + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 76ac25: mov word ptr [eax + ebp + 0xb], dx
        R.ebp = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76ac2a: mov ebp, dword ptr [ebx + 4]
        R.m.w8(((R.eax + R.ebp + 0x1e) | 0) >>> 0, 0x0); // 76ac2d: mov byte ptr [eax + ebp + 0x1e], 0
        R.ebp = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76ac32: mov ebp, dword ptr [ebx + 4]
        R.m.w16(((R.eax + R.ebp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 76ac35: mov word ptr [eax + ebp + 0x20], dx
        if (!R.zf) { pc = 0x76ac16; continue; } // 76ac3a: jne 0x76ac16
        pc = 0x76ac3c; continue;
      case 0x76ac3c:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76ac3c: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76ac41: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 76ac42: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 76ac45: cmp edi, eax
        if (R.cL) { pc = 0x76ac0f; continue; } // 76ac47: jl 0x76ac0f
        pc = 0x76ac49; continue;
      case 0x76ac49:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76ac49: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76ac4e: mov edi, dword ptr [0xae23bc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ac54: test eax, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 76ac56: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 76ac5e: mov dword ptr [esp + 0x18], edi
        if (R.cLE) { pc = 0x76b0f6; continue; } // 76ac62: jle 0x76b0f6
        pc = 0x76ac68; continue;
      case 0x76ac68:
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 76ac68: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ac6b: test eax, eax
        if (R.zf) { pc = 0x76b0d8; continue; } // 76ac6d: je 0x76b0d8
        pc = 0x76ac73; continue;
      case 0x76ac73:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 76ac73: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ac76: test eax, eax
        if (R.zf) { pc = 0x76b0d8; continue; } // 76ac78: je 0x76b0d8
        pc = 0x76ac7e; continue;
      case 0x76ac7e:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x10, 8); // 76ac7e: cmp byte ptr [edi + 0x18], 0x10
        if (R.cLE) { pc = 0x76b0d8; continue; } // 76ac82: jle 0x76b0d8
        pc = 0x76ac88; continue;
      case 0x76ac88:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 76ac88: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ac8b: test eax, eax
        if (R.zf) { pc = 0x76ac99; continue; } // 76ac8d: je 0x76ac99
        pc = 0x76ac8f; continue;
      case 0x76ac8f:
        R.sub(R.m.u8(((R.edi + 0x28) | 0) >>> 0), 0xb, 8); // 76ac8f: cmp byte ptr [edi + 0x28], 0xb
        if (!R.zf) { pc = 0x76b0d8; continue; } // 76ac93: jne 0x76b0d8
        pc = 0x76ac99; continue;
      case 0x76ac99:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ac99: mov al, byte ptr [edi + 0x3d]
        R.push((R.eax >>> 0)); // 76ac9c: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 76ac9d: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76aca2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76aca5: test eax, eax
        if (R.zf) { pc = 0x76b0d8; continue; } // 76aca7: je 0x76b0d8
        pc = 0x76acad; continue;
      case 0x76acad:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 76acad: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76acb0: test eax, eax
        if (R.zf) { pc = 0x76b0d8; continue; } // 76acb2: je 0x76b0d8
        pc = 0x76acb8; continue;
      case 0x76acb8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76acb8: xor eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 76acba: mov dword ptr [esp + 0x2c], eax
        pc = 0x76acbe; continue;
      case 0x76acbe:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76acbe: test eax, eax
        if (!R.zf) { pc = 0x76acc9; continue; } // 76acc0: jne 0x76acc9
        pc = 0x76acc2; continue;
      case 0x76acc2:
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 76acc2: mov ecx, dword ptr [edi + 0x1a]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76acc5: mov eax, dword ptr [ecx]
        pc = 0x76acf8; continue; // 76acc7: jmp 0x76acf8
      case 0x76acc9:
        R.eax = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 76acc9: mov eax, dword ptr [edi + 0x1e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76accc: test eax, eax
        if (R.zf) { pc = 0x76b0c6; continue; } // 76acce: je 0x76b0c6
        pc = 0x76acd4; continue;
      case 0x76acd4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76acd4: mov cl, byte ptr [edi + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 76acd7: test cl, cl
        if (!R.zf) { pc = 0x76b0c6; continue; } // 76acd9: jne 0x76b0c6
        pc = 0x76acdf; continue;
      case 0x76acdf:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x1a) | 0) >>> 0), 32); // 76acdf: cmp eax, dword ptr [edi + 0x1a]
        if (R.zf) { pc = 0x76b0c6; continue; } // 76ace2: je 0x76b0c6
        pc = 0x76ace8; continue;
      case 0x76ace8:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76ace8: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 76acea: mov ecx, dword ptr [0x9cf434]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76acf0: cmp eax, ecx
        if (R.zf) { pc = 0x76b0c6; continue; } // 76acf2: je 0x76b0c6
        pc = 0x76acf8; continue;
      case 0x76acf8:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76acf8: mov ecx, dword ptr [ebx + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76acfb: lea edx, [eax + eax*4]
        R.push(0x0); // 76acfe: push 0
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76ad00: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76ad03: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 76ad06: lea esi, [ecx + eax*2]
        R.ecx = ((R.ebx >>> 0)) | 0; // 76ad09: mov ecx, ebx
        R.push((R.esi >>> 0)); // 76ad0b: push esi
        R.push((R.edi >>> 0)); // 76ad0c: push edi
        R.call(0x76d810, { n: 3, thisEcx: false, calleeClean: true }); // 76ad0d: call 0x76d810
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76ad12: mov dl, al
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76ad14: movsx ebp, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76ad17: mov byte ptr [esp + 0x13], dl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 76ad1b: mov dword ptr [esp + 0x28], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ad1f: mov cl, byte ptr [esi + ebp*4 + 0xd]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ad23: mov al, byte ptr [esi + ebp*4 + 0xe]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 76ad27: cmp cl, al
        if (!R.cf) { pc = 0x76ada5; continue; } // 76ad29: jae 0x76ada5
        pc = 0x76ad2b; continue;
      case 0x76ad2b:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76ad2b: mov eax, dword ptr [esi + 8]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 76ad2e: test dl, dl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76ad30: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x76ad6d; continue; } // 76ad34: jle 0x76ad6d
        pc = 0x76ad36; continue;
      case 0x76ad36:
        R.edx = (((R.esi + 0xe) | 0)) | 0; // 76ad36: lea edx, [esi + 0xe]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 76ad39: mov dword ptr [esp + 0x20], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76ad3d: mov dword ptr [esp + 0x1c], edx
        pc = 0x76ad41; continue;
      case 0x76ad41:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76ad41: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76ad45: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ad47: mov al, byte ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ad49: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76ad4d: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76ad4f: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 76ad53: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76ad57: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 76ad5b: add edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76ad5e: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76ad5f: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 76ad63: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x76ad41; continue; } // 76ad67: jne 0x76ad41
        pc = 0x76ad69; continue;
      case 0x76ad69:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ad69: mov dl, byte ptr [esp + 0x13]
        pc = 0x76ad6d; continue;
      case 0x76ad6d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ad6d: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 76ad71: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76ad77: add ecx, eax
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76ad79: mov eax, dword ptr [ebx + 0xc]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edi >>> 0)); // 76ad7c: mov dword ptr [eax + ecx*4], edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ad7f: mov al, byte ptr [esi + ebp*4 + 0xd]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76ad83: inc al
        R.m.w8(((R.esi + R.ebp * 4 + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76ad85: mov byte ptr [esi + ebp*4 + 0xd], al
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 76ad89: mov ecx, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ad8c: mov ax, word ptr [ecx + 9]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0xf) | 0) >>> 0), 16); // 76ad90: cmp ax, word ptr [esi + ebp*4 + 0xf]
        if (!R.cL) { pc = 0x76ae95; continue; } // 76ad95: jge 0x76ae95
        pc = 0x76ad9b; continue;
      case 0x76ad9b:
        R.m.w16(((R.esi + R.ebp * 4 + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76ad9b: mov word ptr [esi + ebp*4 + 0xf], ax
        pc = 0x76ae95; continue; // 76ada0: jmp 0x76ae95
      case 0x76ada5:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 76ada5: mov ecx, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ada8: mov cx, word ptr [ecx + 9]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0xf) | 0) >>> 0), 16); // 76adac: cmp cx, word ptr [esi + ebp*4 + 0xf]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 76adb1: mov dword ptr [esp + 0x20], ecx
        if (R.cLE) { pc = 0x76ae95; continue; } // 76adb5: jle 0x76ae95
        pc = 0x76adbb; continue;
      case 0x76adbb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76adbb: mov cl, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76adbf: mov edx, dword ptr [esi + 8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 76adc2: test cl, cl
        if (R.cLE) { pc = 0x76ade1; continue; } // 76adc4: jle 0x76ade1
        pc = 0x76adc6; continue;
      case 0x76adc6:
        R.edi = (((R.esi + 0xe) | 0)) | 0; // 76adc6: lea edi, [esi + 0xe]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 76adc9: mov dword ptr [esp + 0x1c], ebp
        pc = 0x76adcd; continue;
      case 0x76adcd:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76adcd: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76adcf: mov cl, byte ptr [edi]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 76add1: add edi, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 76add4: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76add6: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76adda: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 76addb: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x76adcd; continue; } // 76addf: jne 0x76adcd
        pc = 0x76ade1; continue;
      case 0x76ade1:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 76ade1: and eax, 0xff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76ade6: mov dword ptr [esp + 0x1c], edx
        R.edi = (((R.eax + R.edx + -0x2) | 0)) | 0; // 76adea: lea edi, [eax + edx - 2]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76adee: mov eax, dword ptr [ebx + 0xc]
        R.ecx = ((R.edi >>> 0)) | 0; // 76adf1: mov ecx, edi
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76adf3: cmp ecx, edx
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 76adf5: lea eax, [eax + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76adf8: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x76ae2a; continue; } // 76adfc: jl 0x76ae2a
        pc = 0x76adfe; continue;
      case 0x76adfe:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76adfe: mov eax, dword ptr [esp + 0x14]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ae02: mov bp, word ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76ae07: mov eax, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 76ae09: mov eax, dword ptr [eax + 0x61]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax + 0x9) | 0) >>> 0), 16); // 76ae0c: cmp bp, word ptr [eax + 9]
        if (R.cL) { pc = 0x76af8d; continue; } // 76ae10: jl 0x76af8d
        pc = 0x76ae16; continue;
      case 0x76ae16:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ae16: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76ae1a: dec ecx
        R.ebp = (R.sub((R.ebp >>> 0), 0x4, 32)) | 0; // 76ae1b: sub ebp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76ae1e: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 76ae20: mov dword ptr [esp + 0x14], ebp
        if (!R.cL) { pc = 0x76adfe; continue; } // 76ae24: jge 0x76adfe
        pc = 0x76ae26; continue;
      case 0x76ae26:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76ae26: mov ebp, dword ptr [esp + 0x28]
        pc = 0x76ae2a; continue;
      case 0x76ae2a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76ae2a: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x76ae2e; continue;
      case 0x76ae2e:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76ae2e: mov eax, dword ptr [ebx + 0xc]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 76ae31: cmp edi, ecx
        R.eax = (((R.eax + R.edi * 4) | 0)) | 0; // 76ae33: lea eax, [eax + edi*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76ae36: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76ae3a: mov eax, dword ptr [ebx + 0xc]
        R.eax = (((R.eax + R.edi * 4 + 0x4) | 0)) | 0; // 76ae3d: lea eax, [eax + edi*4 + 4]
        if (R.cL) { pc = 0x76ae6c; continue; } // 76ae41: jl 0x76ae6c
        pc = 0x76ae43; continue;
      case 0x76ae43:
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 76ae43: sub edi, ecx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76ae45: inc edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 76ae46: mov dword ptr [esp + 0x28], edi
        pc = 0x76ae4a; continue;
      case 0x76ae4a:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ae4a: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 76ae4e: sub eax, 4
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76ae51: mov edi, dword ptr [edi]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 76ae53: mov dword ptr [eax + 4], edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76ae56: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.sub((R.edi >>> 0), 0x4, 32)) | 0; // 76ae5a: sub edi, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 76ae5d: mov dword ptr [esp + 0x14], edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76ae61: mov edi, dword ptr [esp + 0x28]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 76ae65: dec edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 76ae66: mov dword ptr [esp + 0x28], edi
        if (!R.zf) { pc = 0x76ae4a; continue; } // 76ae6a: jne 0x76ae4a
        pc = 0x76ae6c; continue;
      case 0x76ae6c:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76ae6c: mov eax, dword ptr [ebx + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76ae6f: mov edi, dword ptr [esp + 0x18]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edi >>> 0)); // 76ae73: mov dword ptr [eax + ecx*4], edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76ae76: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ae78: mov cl, byte ptr [esi + ebp*4 + 0xe]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 76ae7c: add ecx, edx
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76ae7e: mov edx, dword ptr [ebx + 0xc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 76ae81: mov eax, dword ptr [edx + ecx*4 - 4]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 76ae85: mov ecx, dword ptr [eax + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76ae88: mov dx, word ptr [ecx + 9]
        R.m.w16(((R.esi + R.ebp * 4 + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 76ae8c: mov word ptr [esi + ebp*4 + 0xf], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ae91: mov dl, byte ptr [esp + 0x13]
        pc = 0x76ae95; continue;
      case 0x76ae95:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ae95: mov al, byte ptr [esi + ebp*4 + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76ae99: mov cl, byte ptr [esi + ebp*4 + 0xd]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 76ae9d: cmp cl, al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76ae9f: mov byte ptr [esp + 0x34], al
        if (!R.zf) { pc = 0x76aedb; continue; } // 76aea3: jne 0x76aedb
        pc = 0x76aea5; continue;
      case 0x76aea5:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76aea5: mov ecx, dword ptr [esi + 8]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 76aea8: test dl, dl
        if (R.cLE) { pc = 0x76aebf; continue; } // 76aeaa: jle 0x76aebf
        pc = 0x76aeac; continue;
      case 0x76aeac:
        R.eax = (((R.esi + 0xe) | 0)) | 0; // 76aeac: lea eax, [esi + 0xe]
        pc = 0x76aeaf; continue;
      case 0x76aeaf:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76aeaf: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76aeb1: mov dl, byte ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 76aeb3: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 76aeb6: add ecx, edx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 76aeb8: dec ebp
        if (!R.zf) { pc = 0x76aeaf; continue; } // 76aeb9: jne 0x76aeaf
        pc = 0x76aebb; continue;
      case 0x76aebb:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 76aebb: mov eax, dword ptr [esp + 0x34]
        pc = 0x76aebf; continue;
      case 0x76aebf:
        R.push(0x778ed0); // 76aebf: push 0x778ed0
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 76aec4: and eax, 0xff
        R.push(0x4); // 76aec9: push 4
        R.push((R.eax >>> 0)); // 76aecb: push eax
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 76aecc: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 76aecf: lea ecx, [eax + ecx*4]
        R.push((R.ecx >>> 0)); // 76aed2: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 76aed3: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76aed8: add esp, 0x10
        pc = 0x76aedb; continue;
      case 0x76aedb:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x15, 8); // 76aedb: cmp byte ptr [edi + 0x18], 0x15
        if (!R.cLE) { pc = 0x76b0c6; continue; } // 76aedf: jg 0x76b0c6
        pc = 0x76aee5; continue;
      case 0x76aee5:
        R.sub(R.m.u8(((R.edi + 0x22) | 0) >>> 0), 0x5, 8); // 76aee5: cmp byte ptr [edi + 0x22], 5
        if (!R.cf) { pc = 0x76b0c6; continue; } // 76aee9: jae 0x76b0c6
        pc = 0x76aeef; continue;
      case 0x76aeef:
        R.push(0x1); // 76aeef: push 1
        R.push((R.esi >>> 0)); // 76aef1: push esi
        R.push((R.edi >>> 0)); // 76aef2: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 76aef3: mov ecx, ebx
        R.call(0x76d810, { n: 3, thisEcx: false, calleeClean: true }); // 76aef5: call 0x76d810
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76aefa: mov dl, al
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76aefc: movsx ebp, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76aeff: mov byte ptr [esp + 0x13], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76af03: mov cl, byte ptr [esi + ebp*4 + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76af07: mov al, byte ptr [esi + ebp*4 + 0x23]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 76af0b: cmp cl, al
        if (!R.cf) { pc = 0x76af97; continue; } // 76af0d: jae 0x76af97
        pc = 0x76af13; continue;
      case 0x76af13:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 76af13: mov eax, dword ptr [esi + 0x1d]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 76af16: test dl, dl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76af18: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x76af55; continue; } // 76af1c: jle 0x76af55
        pc = 0x76af1e; continue;
      case 0x76af1e:
        R.edx = (((R.esi + 0x23) | 0)) | 0; // 76af1e: lea edx, [esi + 0x23]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 76af21: mov dword ptr [esp + 0x28], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76af25: mov dword ptr [esp + 0x1c], edx
        pc = 0x76af29; continue;
      case 0x76af29:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76af29: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76af2d: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76af2f: mov al, byte ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76af31: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76af35: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76af37: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 76af3b: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76af3f: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 76af43: add edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 76af46: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76af47: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 76af4b: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x76af29; continue; } // 76af4f: jne 0x76af29
        pc = 0x76af51; continue;
      case 0x76af51:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76af51: mov dl, byte ptr [esp + 0x13]
        pc = 0x76af55; continue;
      case 0x76af55:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76af55: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 76af59: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76af5f: add ecx, eax
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 76af61: mov eax, dword ptr [ebx + 0x10]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edi >>> 0)); // 76af64: mov dword ptr [eax + ecx*4], edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76af67: mov al, byte ptr [esi + ebp*4 + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76af6b: inc al
        R.m.w8(((R.esi + R.ebp * 4 + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76af6d: mov byte ptr [esi + ebp*4 + 0x22], al
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 76af71: mov ecx, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76af74: mov ax, word ptr [ecx + 9]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0x24) | 0) >>> 0), 16); // 76af78: cmp ax, word ptr [esi + ebp*4 + 0x24]
        if (!R.cL) { pc = 0x76b088; continue; } // 76af7d: jge 0x76b088
        pc = 0x76af83; continue;
      case 0x76af83:
        R.m.w16(((R.esi + R.ebp * 4 + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76af83: mov word ptr [esi + ebp*4 + 0x24], ax
        pc = 0x76b088; continue; // 76af88: jmp 0x76b088
      case 0x76af8d:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76af8d: mov ebp, dword ptr [esp + 0x28]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 76af91: inc ecx
        pc = 0x76ae2e; continue; // 76af92: jmp 0x76ae2e
      case 0x76af97:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 76af97: mov ecx, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76af9a: mov cx, word ptr [ecx + 9]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0x24) | 0) >>> 0), 16); // 76af9e: cmp cx, word ptr [esi + ebp*4 + 0x24]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 76afa3: mov dword ptr [esp + 0x20], ecx
        if (R.cLE) { pc = 0x76b088; continue; } // 76afa7: jle 0x76b088
        pc = 0x76afad; continue;
      case 0x76afad:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76afad: mov cl, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 76afb1: mov edx, dword ptr [esi + 0x1d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 76afb4: test cl, cl
        if (R.cLE) { pc = 0x76afc9; continue; } // 76afb6: jle 0x76afc9
        pc = 0x76afb8; continue;
      case 0x76afb8:
        R.edi = (((R.esi + 0x23) | 0)) | 0; // 76afb8: lea edi, [esi + 0x23]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76afbb: mov ecx, ebp
        pc = 0x76afbd; continue;
      case 0x76afbd:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76afbd: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76afbf: mov bl, byte ptr [edi]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 76afc1: add edi, 4
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 76afc4: add edx, ebx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76afc6: dec ecx
        if (!R.zf) { pc = 0x76afbd; continue; } // 76afc7: jne 0x76afbd
        pc = 0x76afc9; continue;
      case 0x76afc9:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 76afc9: and eax, 0xff
        R.ebx = ((R.edx >>> 0)) | 0; // 76afce: mov ebx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 76afd0: mov dword ptr [esp + 0x1c], ebx
        R.edi = (((R.eax + R.edx + -0x2) | 0)) | 0; // 76afd4: lea edi, [eax + edx - 2]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76afd8: mov eax, dword ptr [esp + 0x24]
        R.ecx = ((R.edi >>> 0)) | 0; // 76afdc: mov ecx, edi
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 76afde: mov eax, dword ptr [eax + 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76afe1: cmp ecx, edx
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 76afe3: lea eax, [eax + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 76afe6: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x76b019; continue; } // 76afea: jl 0x76b019
        pc = 0x76afec; continue;
      case 0x76afec:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76afec: mov eax, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76aff0: mov bx, word ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76aff5: mov eax, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 76aff7: mov eax, dword ptr [eax + 0x61]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x9) | 0) >>> 0), 16); // 76affa: cmp bx, word ptr [eax + 9]
        if (R.cL) { pc = 0x76b016; continue; } // 76affe: jl 0x76b016
        pc = 0x76b000; continue;
      case 0x76b000:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b000: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 76b004: dec ecx
        R.ebx = (R.sub((R.ebx >>> 0), 0x4, 32)) | 0; // 76b005: sub ebx, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76b008: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 76b00a: mov dword ptr [esp + 0x14], ebx
        if (!R.cL) { pc = 0x76afec; continue; } // 76b00e: jge 0x76afec
        pc = 0x76b010; continue;
      case 0x76b010:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76b010: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x76b019; continue; // 76b014: jmp 0x76b019
      case 0x76b016:
        R.ebx = (((R.ecx + 0x1) | 0)) | 0; // 76b016: lea ebx, [ecx + 1]
        pc = 0x76b019; continue;
      case 0x76b019:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76b019: mov eax, dword ptr [esp + 0x24]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 76b01d: cmp edi, ebx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 76b01f: mov ecx, dword ptr [eax + 0x10]
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 76b022: lea ecx, [ecx + edi*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76b025: mov dword ptr [esp + 0x14], ecx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 76b029: mov ecx, dword ptr [eax + 0x10]
        R.ecx = (((R.ecx + R.edi * 4 + 0x4) | 0)) | 0; // 76b02c: lea ecx, [ecx + edi*4 + 4]
        if (R.cL) { pc = 0x76b05b; continue; } // 76b030: jl 0x76b05b
        pc = 0x76b032; continue;
      case 0x76b032:
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 76b032: sub edi, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 76b034: inc edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 76b035: mov dword ptr [esp + 0x28], edi
        pc = 0x76b039; continue;
      case 0x76b039:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b039: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 76b03d: sub ecx, 4
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b040: mov edi, dword ptr [edi]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 76b042: mov dword ptr [ecx + 4], edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76b045: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.sub((R.edi >>> 0), 0x4, 32)) | 0; // 76b049: sub edi, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 76b04c: mov dword ptr [esp + 0x14], edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 76b050: mov edi, dword ptr [esp + 0x28]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 76b054: dec edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 76b055: mov dword ptr [esp + 0x28], edi
        if (!R.zf) { pc = 0x76b039; continue; } // 76b059: jne 0x76b039
        pc = 0x76b05b; continue;
      case 0x76b05b:
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 76b05b: mov ecx, dword ptr [eax + 0x10]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76b05e: mov edi, dword ptr [esp + 0x18]
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, (R.edi >>> 0)); // 76b062: mov dword ptr [ecx + ebx*4], edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76b065: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b067: mov cl, byte ptr [esi + ebp*4 + 0x23]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76b06b: mov ebx, dword ptr [esp + 0x24]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 76b06f: add ecx, edx
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 76b071: mov edx, dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 76b074: mov eax, dword ptr [edx + ecx*4 - 4]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 76b078: mov ecx, dword ptr [eax + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b07b: mov dx, word ptr [ecx + 9]
        R.m.w16(((R.esi + R.ebp * 4 + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 76b07f: mov word ptr [esi + ebp*4 + 0x24], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b084: mov dl, byte ptr [esp + 0x13]
        pc = 0x76b088; continue;
      case 0x76b088:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b088: mov al, byte ptr [esi + ebp*4 + 0x23]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp * 4 + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b08c: mov cl, byte ptr [esi + ebp*4 + 0x22]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 76b090: cmp cl, al
        if (!R.zf) { pc = 0x76b0c6; continue; } // 76b092: jne 0x76b0c6
        pc = 0x76b094; continue;
      case 0x76b094:
        R.ecx = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 76b094: mov ecx, dword ptr [esi + 0x1d]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 76b097: test dl, dl
        if (R.cLE) { pc = 0x76b0aa; continue; } // 76b099: jle 0x76b0aa
        pc = 0x76b09b; continue;
      case 0x76b09b:
        R.esi = (R.add((R.esi >>> 0), 0x23, 32)) | 0; // 76b09b: add esi, 0x23
        pc = 0x76b09e; continue;
      case 0x76b09e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76b09e: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b0a0: mov dl, byte ptr [esi]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76b0a2: add esi, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 76b0a5: add ecx, edx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 76b0a7: dec ebp
        if (!R.zf) { pc = 0x76b09e; continue; } // 76b0a8: jne 0x76b09e
        pc = 0x76b0aa; continue;
      case 0x76b0aa:
        R.push(0x778ed0); // 76b0aa: push 0x778ed0
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 76b0af: and eax, 0xff
        R.push(0x4); // 76b0b4: push 4
        R.push((R.eax >>> 0)); // 76b0b6: push eax
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 76b0b7: mov eax, dword ptr [ebx + 0x10]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 76b0ba: lea ecx, [eax + ecx*4]
        R.push((R.ecx >>> 0)); // 76b0bd: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 76b0be: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76b0c3: add esp, 0x10
        pc = 0x76b0c6; continue;
      case 0x76b0c6:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76b0c6: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76b0ca: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 76b0cb: cmp eax, 2
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 76b0ce: mov dword ptr [esp + 0x2c], eax
        if (R.cL) { pc = 0x76acbe; continue; } // 76b0d2: jl 0x76acbe
        pc = 0x76b0d8; continue;
      case 0x76b0d8:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76b0d8: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76b0dc: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 76b0e2: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 76b0e3: add edi, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76b0e6: cmp eax, ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 76b0e8: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 76b0ec: mov dword ptr [esp + 0x18], edi
        if (R.cL) { pc = 0x76ac68; continue; } // 76b0f0: jl 0x76ac68
        pc = 0x76b0f6; continue;
      case 0x76b0f6:
        R.edi = (R.pop()) | 0; // 76b0f6: pop edi
        R.esi = (R.pop()) | 0; // 76b0f7: pop esi
        R.ebp = (R.pop()) | 0; // 76b0f8: pop ebp
        R.ebx = (R.pop()) | 0; // 76b0f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 76b0fa: add esp, 0x28
        return R.ret(0); // 76b0fd: ret 
      default: throw new Error(`f_76abf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
