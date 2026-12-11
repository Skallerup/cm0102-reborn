// 0x68b100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68b100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68b100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68b100:
        R.push(0xffffffff); // 68b100: push -1
        R.push(0x95caeb); // 68b102: push 0x95caeb
        R.eax = (0) | 0; // 68b107: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68b10d: push eax
        /* fs */ // 68b10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 68b115: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 68b11b: push ebx
        R.push((R.ebp >>> 0)); // 68b11c: push ebp
        R.push((R.esi >>> 0)); // 68b11d: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 68b11e: mov ebp, ecx
        R.push((R.edi >>> 0)); // 68b120: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 68b121: mov dword ptr [esp + 0x14], ebp
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 68b125: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b12a: mov ax, word ptr [esp + 0x22c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x234) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b132: mov cx, word ptr [esp + 0x234]
        R.edx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 68b13a: mov edx, dword ptr [esp + 0x238]
        R.m.w16(((R.ebp + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68b141: mov word ptr [ebp + 0x3e], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x240) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b145: mov ax, word ptr [esp + 0x240]
        R.m.w16(((R.ebp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68b14d: mov word ptr [ebp + 0x3c], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x244) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b151: mov cl, byte ptr [esp + 0x244]
        R.m.w16(((R.ebp + 0xa9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68b158: mov word ptr [ebp + 0xa9], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b15f: mov al, byte ptr [esp + 0x24c]
        R.m.w8(((R.ebp + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68b166: mov byte ptr [ebp + 0xc2], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x264) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b16c: mov cl, byte ptr [esp + 0x264]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 68b173: mov dword ptr [ebp + 4], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x248) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b176: mov dl, byte ptr [esp + 0x248]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68b17d: xor ebx, ebx
        R.m.w8(((R.ebp + 0xc4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 68b17f: mov byte ptr [ebp + 0xc4], al
        R.m.w8(((R.ebp + 0x51) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68b185: mov byte ptr [ebp + 0x51], cl
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 68b188: mov ecx, dword ptr [esp + 0x250]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.ebx >>> 0)); // 68b18f: mov dword ptr [esp + 0x220], ebx
        R.m.w32(((R.ebp) | 0) >>> 0, 0x96d0f0); // 68b196: mov dword ptr [ebp], 0x96d0f0
        R.m.w8(((R.ebp + 0xc3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68b19d: mov byte ptr [ebp + 0xc3], dl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68b1a3: xor eax, eax
        pc = 0x68b1a5; continue;
      case 0x68b1a5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b1a5: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax + R.ebp + 0xc5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68b1a8: mov byte ptr [eax + ebp + 0xc5], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68b1af: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 68b1b0: cmp eax, 4
        if (R.cL) { pc = 0x68b1a5; continue; } // 68b1b3: jl 0x68b1a5
        pc = 0x68b1b5; continue;
      case 0x68b1b5:
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 68b1b5: mov ecx, dword ptr [esp + 0x254]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68b1bc: xor eax, eax
        pc = 0x68b1be; continue;
      case 0x68b1be:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b1be: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax + R.ebp + 0xbe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68b1c1: mov byte ptr [eax + ebp + 0xbe], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68b1c8: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 68b1c9: cmp eax, 4
        if (R.cL) { pc = 0x68b1be; continue; } // 68b1cc: jl 0x68b1be
        pc = 0x68b1ce; continue;
      case 0x68b1ce:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x258) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b1ce: mov ax, word ptr [esp + 0x258]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x25c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b1d6: mov cl, byte ptr [esp + 0x25c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b1dd: mov dl, byte ptr [esp + 0x268]
        R.m.w16(((R.ebp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68b1e4: mov word ptr [ebp + 0x40], ax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 68b1e8: or eax, 0xffffffff
        R.esi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 68b1eb: mov esi, dword ptr [esp + 0x23c]
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 68b1f2: mov dword ptr [ebp + 0x30], eax
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 68b1f5: mov dword ptr [ebp + 0x2c], eax
        R.m.w32(((R.ebp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 68b1f8: mov dword ptr [ebp + 0x20], eax
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 68b1fb: mov dword ptr [ebp + 0x1c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x260) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b1fe: mov ax, word ptr [esp + 0x260]
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68b206: mov byte ptr [ebp + 0x44], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b209: mov cx, word ptr [esp + 0x26c]
        R.m.w16(((R.ebp + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68b211: mov word ptr [ebp + 0x3a], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x274) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b215: mov ax, word ptr [esp + 0x274]
        R.m.w8(((R.ebp + 0x42) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68b21d: mov byte ptr [ebp + 0x42], dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x270) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b220: mov dx, word ptr [esp + 0x270]
        R.m.w16(((R.ebp + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68b228: mov word ptr [ebp + 0xa7], ax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 68b22f: mov eax, dword ptr [esp + 0x228]
        R.m.w8(((R.ebp + 0x43) | 0) >>> 0, 0x2); // 68b236: mov byte ptr [ebp + 0x43], 2
        R.m.w16(((R.ebp + 0xab) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68b23a: mov word ptr [ebp + 0xab], cx
        R.m.w16(((R.ebp + 0xd9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68b241: mov word ptr [ebp + 0xd9], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b248: mov cl, byte ptr [eax + 0x49]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 68b24b: cmp esi, ebx
        R.m.w8(((R.ebp + 0x49) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68b24d: mov byte ptr [ebp + 0x49], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b250: mov dl, byte ptr [eax + 0x4a]
        R.eax = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 68b253: mov eax, dword ptr [esp + 0x278]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68b25a: mov cl, byte ptr [esp + 0x27c]
        R.m.w8(((R.ebp + 0x4a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68b261: mov byte ptr [ebp + 0x4a], dl
        R.m.w32(((R.ebp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 68b264: mov dword ptr [ebp + 0x28], eax
        R.m.w8(((R.ebp + 0xe1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68b267: mov byte ptr [ebp + 0xe1], cl
        if (R.zf) { pc = 0x68b2dd; continue; } // 68b26d: je 0x68b2dd
        pc = 0x68b26f; continue;
      case 0x68b26f:
        R.eax = (((R.m.u16(((R.ebp + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 68b26f: movsx eax, word ptr [ebp + 0xa9]
        R.edx = ((R.eax >>> 0)) | 0; // 68b276: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 68b278: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68b27b: add edx, eax
        R.push((R.edx >>> 0)); // 68b27d: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68b27e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b283: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68b286: cmp eax, ebx
        R.m.w32(((R.ebp + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 68b288: mov dword ptr [ebp + 0xba], eax
        if (!R.zf) { pc = 0x68b2bd; continue; } // 68b28e: jne 0x68b2bd
        pc = 0x68b290; continue;
      case 0x68b290:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 68b290: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 68b294: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 68b29b: push eax
        R.push((R.ecx >>> 0)); // 68b29c: push ecx
        R.push((R.ebx >>> 0)); // 68b29d: push ebx
        R.push((R.ebx >>> 0)); // 68b29e: push ebx
        R.push(0x9f1630); // 68b29f: push 0x9f1630
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68b2a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68b2a9: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 68b2ac: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 68b2b0: lea eax, [esp + 0x118]
        R.push(0x60); // 68b2b7: push 0x60
        R.push((R.edx >>> 0)); // 68b2b9: push edx
        R.push((R.eax >>> 0)); // 68b2ba: push eax
        pc = 0x68b334; continue; // 68b2bb: jmp 0x68b334
      case 0x68b2bd:
        R.edx = (((R.m.u16(((R.ebp + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 68b2bd: movsx edx, word ptr [ebp + 0xa9]
        R.ecx = ((R.edx >>> 0)) | 0; // 68b2c4: mov ecx, edx
        R.edi = ((R.eax >>> 0)) | 0; // 68b2c6: mov edi, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 68b2c8: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 68b2cb: add ecx, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 68b2cd: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 68b2cf: shr ecx, 2
        R.str('rep movsd'); // 68b2d2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 68b2d4: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 68b2d6: and ecx, 3
        R.str('rep movsb'); // 68b2d9: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x68b2e3; continue; // 68b2db: jmp 0x68b2e3
      case 0x68b2dd:
        R.m.w32(((R.ebp + 0xba) | 0) >>> 0, (R.ebx >>> 0)); // 68b2dd: mov dword ptr [ebp + 0xba], ebx
        pc = 0x68b2e3; continue;
      case 0x68b2e3:
        R.eax = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68b2e3: movsx eax, word ptr [ebp + 0x3e]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68b2e7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68b2ee: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68b2f0: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68b2f3: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 68b2f6: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68b2f7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b2fc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68b2ff: cmp eax, ebx
        R.m.w32(((R.ebp + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 68b301: mov dword ptr [ebp + 0xb1], eax
        if (!R.zf) { pc = 0x68b367; continue; } // 68b307: jne 0x68b367
        pc = 0x68b309; continue;
      case 0x68b309:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 68b309: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 68b310: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 68b314: push ecx
        R.push((R.edx >>> 0)); // 68b315: push edx
        R.push((R.ebx >>> 0)); // 68b316: push ebx
        R.push((R.ebx >>> 0)); // 68b317: push ebx
        R.push(0x9f1630); // 68b318: push 0x9f1630
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68b31d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68b322: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 68b325: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68b32c: lea ecx, [esp + 0x18]
        R.push(0x6f); // 68b330: push 0x6f
        R.push((R.eax >>> 0)); // 68b332: push eax
        R.push((R.ecx >>> 0)); // 68b333: push ecx
        pc = 0x68b334; continue;
      case 0x68b334:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68b334: call 0x90d130
        R.push((R.eax >>> 0)); // 68b339: push eax
        R.push(0x9870e8); // 68b33a: push 0x9870e8
        R.push(0xae24d0); // 68b33f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68b344: call 0x944c9f
        R.push((R.ebx >>> 0)); // 68b349: push ebx
        R.push(0xae24d0); // 68b34a: push 0xae24d0
        R.push(0x9870e0); // 68b34f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68b354: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68b359: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 68b35c: mov dword ptr [0xb67a34], ebx
        pc = 0x68b4a7; continue; // 68b362: jmp 0x68b4a7
      case 0x68b367:
        R.edi = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68b367: movsx edi, word ptr [ebp + 0x3e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68b36b: xor bl, bl
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 68b36d: test edi, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68b36f: mov byte ptr [esp + 0x10], bl
        if (R.cLE) { pc = 0x68b3ad; continue; } // 68b373: jle 0x68b3ad
        pc = 0x68b375; continue;
      case 0x68b375:
        R.esi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 68b375: mov esi, dword ptr [esp + 0x230]
        pc = 0x68b37c; continue;
      case 0x68b37c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 68b37c: test esi, esi
        R.push(0x0); // 68b37e: push 0
        R.push(0x0); // 68b380: push 0
        if (R.zf) { pc = 0x68b392; continue; } // 68b382: je 0x68b392
        pc = 0x68b384; continue;
      case 0x68b384:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68b384: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68b388: movsx edx, bl
        R.eax = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 68b38b: mov eax, dword ptr [esi + edx*4]
        R.push((R.eax >>> 0)); // 68b38e: push eax
        R.push((R.ecx >>> 0)); // 68b38f: push ecx
        pc = 0x68b399; continue; // 68b390: jmp 0x68b399
      case 0x68b392:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68b392: mov edx, dword ptr [esp + 0x18]
        R.push(0x0); // 68b396: push 0
        R.push((R.edx >>> 0)); // 68b398: push edx
        pc = 0x68b399; continue;
      case 0x68b399:
        R.ecx = ((R.ebp >>> 0)) | 0; // 68b399: mov ecx, ebp
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 68b39b: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68b3a0: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68b3a2: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 68b3a5: cmp eax, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68b3a7: mov byte ptr [esp + 0x10], bl
        if (R.cL) { pc = 0x68b37c; continue; } // 68b3ab: jl 0x68b37c
        pc = 0x68b3ad; continue;
      case 0x68b3ad:
        R.eax = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 68b3ad: mov eax, dword ptr [ebp + 0xba]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68b3b3: test eax, eax
        if (R.zf) { pc = 0x68b3f3; continue; } // 68b3b5: je 0x68b3f3
        pc = 0x68b3b7; continue;
      case 0x68b3b7:
        R.ecx = ((R.ebp >>> 0)) | 0; // 68b3b7: mov ecx, ebp
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 68b3b9: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68b3be: test eax, eax
        if (!R.zf) { pc = 0x68b49e; continue; } // 68b3c0: jne 0x68b49e
        pc = 0x68b3c6; continue;
      case 0x68b3c6:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 68b3c6: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 68b3cd: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 68b3d1: push ecx
        R.push((R.edx >>> 0)); // 68b3d2: push edx
        R.push((R.eax >>> 0)); // 68b3d3: push eax
        R.push((R.eax >>> 0)); // 68b3d4: push eax
        R.push(0x9f1630); // 68b3d5: push 0x9f1630
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68b3da: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68b3df: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 68b3e2: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68b3e9: lea ecx, [esp + 0x18]
        R.push(0x7f); // 68b3ed: push 0x7f
        R.push((R.eax >>> 0)); // 68b3ef: push eax
        R.push((R.ecx >>> 0)); // 68b3f0: push ecx
        pc = 0x68b437; continue; // 68b3f1: jmp 0x68b437
      case 0x68b3f3:
        R.push(0x41); // 68b3f3: push 0x41
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68b3f5: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b3fa: add esp, 4
        R.m.w32(((R.ebp + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 68b3fd: mov dword ptr [ebp + 0xba], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68b403: test eax, eax
        if (!R.zf) { pc = 0x68b46c; continue; } // 68b405: jne 0x68b46c
        pc = 0x68b407; continue;
      case 0x68b407:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 68b407: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 68b40e: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 68b412: push edx
        R.push((R.eax >>> 0)); // 68b413: push eax
        R.push(0x0); // 68b414: push 0
        R.push(0x0); // 68b416: push 0
        R.push(0x9f1630); // 68b418: push 0x9f1630
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68b41d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68b422: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 68b425: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 68b42c: lea edx, [esp + 0x18]
        R.push(0x8a); // 68b430: push 0x8a
        R.push((R.ecx >>> 0)); // 68b435: push ecx
        R.push((R.edx >>> 0)); // 68b436: push edx
        pc = 0x68b437; continue;
      case 0x68b437:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68b437: call 0x90d130
        R.push((R.eax >>> 0)); // 68b43c: push eax
        R.push(0x9870e8); // 68b43d: push 0x9870e8
        R.push(0xae24d0); // 68b442: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68b447: call 0x944c9f
        R.push(0x0); // 68b44c: push 0
        R.push(0xae24d0); // 68b44e: push 0xae24d0
        R.push(0x9870e0); // 68b453: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68b458: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68b45d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 68b460: mov dword ptr [0xb67a34], 0
        pc = 0x68b4a7; continue; // 68b46a: jmp 0x68b4a7
      case 0x68b46c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b46c: mov cx, word ptr [0xae2c90]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68b473: mov word ptr [eax], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68b476: mov dx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 68b47d: sub dx, word ptr [ebp + 0x40]
        R.eax = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 68b481: mov eax, dword ptr [ebp + 0xba]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68b487: mov word ptr [eax + 2], dx
        R.ecx = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 68b48b: mov ecx, dword ptr [ebp + 0xba]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, 0x0); // 68b491: mov byte ptr [ecx + 4], 0
        R.m.w16(((R.ebp + 0xa9) | 0) >>> 0, 0x1); // 68b495: mov word ptr [ebp + 0xa9], 1
        pc = 0x68b49e; continue;
      case 0x68b49e:
        R.push(0x0); // 68b49e: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 68b4a0: mov ecx, ebp
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 68b4a2: call 0x6827d0
        pc = 0x68b4a7; continue;
      case 0x68b4a7:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 68b4a7: mov ecx, dword ptr [esp + 0x218]
        R.edi = (R.pop()) | 0; // 68b4ae: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 68b4af: mov eax, ebp
        R.esi = (R.pop()) | 0; // 68b4b1: pop esi
        R.ebp = (R.pop()) | 0; // 68b4b2: pop ebp
        R.ebx = (R.pop()) | 0; // 68b4b3: pop ebx
        /* fs */ // 68b4b4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 68b4bb: add esp, 0x214
        return R.ret(22); // 68b4c1: ret 0x58
      default: throw new Error(`f_68b100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
