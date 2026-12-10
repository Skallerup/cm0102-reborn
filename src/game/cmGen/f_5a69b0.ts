// 0x5a69b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 418ff0=1tc, 419070=1tc, 4cf5a0=1tc, 54cab0=2tc, 5acbe0=9tc, 68d020=0t, 68d040=0t, 68d1b0=0t, 68d1d0=0t, 729600=2tc, 7357c0=1tc, 9462bb=4c, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a69b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a69b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a69b0:
        R.push(0xffffffff); // 5a69b0: push -1
        R.push(0x9593c8); // 5a69b2: push 0x9593c8
        R.eax = (0) | 0; // 5a69b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a69bd: push eax
        /* fs */ // 5a69be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe10, 32)) | 0; // 5a69c5: sub esp, 0xe10
        R.push((R.ebx >>> 0)); // 5a69cb: push ebx
        R.push((R.ebp >>> 0)); // 5a69cc: push ebp
        R.push((R.esi >>> 0)); // 5a69cd: push esi
        R.push((R.edi >>> 0)); // 5a69ce: push edi
        R.push(0x453c10); // 5a69cf: push 0x453c10
        R.push(0x453c30); // 5a69d4: push 0x453c30
        R.push(0x2); // 5a69d9: push 2
        R.eax = (((R.esp + 0x1cf) | 0)) | 0; // 5a69db: lea eax, [esp + 0x1cf]
        R.push(0x625); // 5a69e2: push 0x625
        R.edi = ((R.ecx >>> 0)) | 0; // 5a69e7: mov edi, ecx
        R.push((R.eax >>> 0)); // 5a69e9: push eax
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5a69ea: call 0x9463af
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5a69ef: xor ebp, ebp
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a69f1: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0xe28) | 0) >>> 0, (R.ebp >>> 0)); // 5a69f5: mov dword ptr [esp + 0xe28], ebp
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a69fc: call 0x68d020
        R.ebx = (R.m.u32(((R.esp + 0xe30) | 0) >>> 0)) | 0; // 5a6a01: mov ebx, dword ptr [esp + 0xe30]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x1); // 5a6a08: mov byte ptr [esp + 0xe28], 1
        R.sub(R.m.u32(((R.ebx + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 5a6a10: cmp dword ptr [ebx + 0x39], ebp
        if (!R.zf) { pc = 0x5a6a51; continue; } // 5a6a13: jne 0x5a6a51
        pc = 0x5a6a15; continue;
      case 0x5a6a15:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6a15: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6a19: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6a21: call 0x68d040
        R.push(0x453c10); // 5a6a26: push 0x453c10
        R.push(0x2); // 5a6a2b: push 2
        R.ecx = (((R.esp + 0x1cb) | 0)) | 0; // 5a6a2d: lea ecx, [esp + 0x1cb]
        R.push(0x625); // 5a6a34: push 0x625
        R.push((R.ecx >>> 0)); // 5a6a39: push ecx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, 0xffffffff); // 5a6a3a: mov dword ptr [esp + 0xe38], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a6a45: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a6a4a: mov al, 1
        pc = 0x5a736d; continue; // 5a6a4c: jmp 0x5a736d
      case 0x5a6a51:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a6a51: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5a6a57: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5a6a58: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5a6a5d: cmp eax, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5a6a5f: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x5a6aa1; continue; } // 5a6a63: jne 0x5a6aa1
        pc = 0x5a6a65; continue;
      case 0x5a6a65:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6a65: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6a69: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6a71: call 0x68d040
        R.push(0x453c10); // 5a6a76: push 0x453c10
        R.push(0x2); // 5a6a7b: push 2
        R.edx = (((R.esp + 0x1cb) | 0)) | 0; // 5a6a7d: lea edx, [esp + 0x1cb]
        R.push(0x625); // 5a6a84: push 0x625
        R.push((R.edx >>> 0)); // 5a6a89: push edx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, 0xffffffff); // 5a6a8a: mov dword ptr [esp + 0xe38], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a6a95: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a6a9a: mov al, 1
        pc = 0x5a736d; continue; // 5a6a9c: jmp 0x5a736d
      case 0x5a6aa1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a6aa1: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5a6aa3: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5a6aa6: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a6aa9: mov ecx, dword ptr [edi]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5a6aab: cmp word ptr [ecx], bp
        if (R.cLE) { pc = 0x5a6b25; continue; } // 5a6aae: jle 0x5a6b25
        pc = 0x5a6ab0; continue;
      case 0x5a6ab0:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5a6ab0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6ab5: test eax, eax
        if (R.zf) { pc = 0x5a6b25; continue; } // 5a6ab7: je 0x5a6b25
        pc = 0x5a6ab9; continue;
      case 0x5a6ab9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a6ab9: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6abb: mov ecx, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5a6abd: cmp edx, ecx
        if (!R.zf) { pc = 0x5a6b12; continue; } // 5a6abf: jne 0x5a6b12
        pc = 0x5a6ac1; continue;
      case 0x5a6ac1:
        R.esi = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 5a6ac1: mov esi, dword ptr [eax + 6]
        R.ecx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5a6ac4: mov ecx, dword ptr [eax + 0xa]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6ac7: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 5a6ace: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5a6ad2: mov dword ptr [esp + 0x28], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6ad6: mov cx, word ptr [esp + 0x26]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5a6adb: cmp cx, dx
        if (!R.cBE) { pc = 0x5a6af2; continue; } // 5a6ade: ja 0x5a6af2
        pc = 0x5a6ae0; continue;
      case 0x5a6ae0:
        if (R.cf) { pc = 0x5a6b19; continue; } // 5a6ae0: jb 0x5a6b19
        pc = 0x5a6ae2; continue;
      case 0x5a6ae2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5a6ae2: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5a6ae4: cmp si, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5a6aeb: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a6aee: test ecx, ecx
        if (R.zf) { pc = 0x5a6b19; continue; } // 5a6af0: je 0x5a6b19
        pc = 0x5a6af2; continue;
      case 0x5a6af2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6af2: mov cl, byte ptr [eax + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5a6af5: test cl, cl
        if (R.zf) { pc = 0x5a7336; continue; } // 5a6af7: je 0x5a7336
        pc = 0x5a6afd; continue;
      case 0x5a6afd:
        R.edx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6afd: movsx edx, byte ptr [ebx + 0x5b]
        R.push((R.edx >>> 0)); // 5a6b01: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6b02: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6b07: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6b0a: test eax, eax
        if (R.zf) { pc = 0x5a7304; continue; } // 5a6b0c: je 0x5a7304
        pc = 0x5a6b12; continue;
      case 0x5a6b12:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6b12: mov dx, word ptr [0xae2c92]
        pc = 0x5a6b19; continue;
      case 0x5a6b19:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a6b19: mov ecx, dword ptr [edi]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5a6b1b: inc ebp
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a6b1c: movsx eax, word ptr [ecx]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5a6b1f: cmp ebp, eax
        if (R.cL) { pc = 0x5a6ab0; continue; } // 5a6b21: jl 0x5a6ab0
        pc = 0x5a6b23; continue;
      case 0x5a6b23:
        pc = 0x5a6b2c; continue; // 5a6b23: jmp 0x5a6b2c
      case 0x5a6b25:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6b25: mov dx, word ptr [0xae2c92]
        pc = 0x5a6b2c; continue;
      case 0x5a6b2c:
        R.eax = (((R.m.u8(((R.esp + 0xe38) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6b2c: movsx eax, byte ptr [esp + 0xe38]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5a6b34: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 5a6b35: cmp eax, 4
        if (!R.cBE) { pc = 0x5a7336; continue; } // 5a6b38: ja 0x5a7336
        pc = 0x5a6b3e; continue;
      case 0x5a6b3e:
        pc = [0x5a6b45, 0x5a6e49, 0x5a702f, 0x5a71d4, 0x5a6b45][R.eax >>> 0]; continue; // 5a6b3e: jmp dword ptr [eax*4 + 0x5a7388]
      case 0x5a6b45:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5a6b45: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebx >>> 0)); // 5a6b4b: push ebx
        R.call(0x7357c0, { n: 1, thisEcx: true, calleeClean: true }); // 5a6b4c: call 0x7357c0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5a6b51: test ax, ax
        if (!R.zf) { pc = 0x5a72cb; continue; } // 5a6b54: jne 0x5a72cb
        pc = 0x5a6b5a; continue;
      case 0x5a6b5a:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a6b5a: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5a6b60: push 0
        R.push((R.ebx >>> 0)); // 5a6b62: push ebx
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5a6b63: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a6b68: test al, al
        if (!R.zf) { pc = 0x5a6a15; continue; } // 5a6b6a: jne 0x5a6a15
        pc = 0x5a6b70; continue;
      case 0x5a6b70:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a6b70: mov ecx, dword ptr [0xad9c6c]
        R.push((R.ebx >>> 0)); // 5a6b76: push ebx
        R.call(0x418ff0, { n: 1, thisEcx: true, calleeClean: true }); // 5a6b77: call 0x418ff0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a6b7c: test al, al
        if (R.zf) { pc = 0x5a6b8e; continue; } // 5a6b7e: je 0x5a6b8e
        pc = 0x5a6b80; continue;
      case 0x5a6b80:
        R.sub(R.m.u8(((R.esp + 0xe34) | 0) >>> 0), 0x3, 8); // 5a6b80: cmp byte ptr [esp + 0xe34], 3
        if (R.cLE) { pc = 0x5a6a65; continue; } // 5a6b88: jle 0x5a6a65
        pc = 0x5a6b8e; continue;
      case 0x5a6b8e:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a6b8e: mov ecx, dword ptr [0xad9c6c]
        R.push((R.ebx >>> 0)); // 5a6b94: push ebx
        R.call(0x419070, { n: 1, thisEcx: true, calleeClean: true }); // 5a6b95: call 0x419070
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a6b9a: test al, al
        if (R.zf) { pc = 0x5a6bb5; continue; } // 5a6b9c: je 0x5a6bb5
        pc = 0x5a6b9e; continue;
      case 0x5a6b9e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6b9e: mov al, byte ptr [esp + 0xe34]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5a6ba5: cmp al, 1
        if (R.zf) { pc = 0x5a72cb; continue; } // 5a6ba7: je 0x5a72cb
        pc = 0x5a6bad; continue;
      case 0x5a6bad:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5a6bad: cmp al, 2
        if (R.zf) { pc = 0x5a72cb; continue; } // 5a6baf: je 0x5a72cb
        pc = 0x5a6bb5; continue;
      case 0x5a6bb5:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 5a6bb5: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6bb8: test eax, eax
        if (R.zf) { pc = 0x5a6bf0; continue; } // 5a6bba: je 0x5a6bf0
        pc = 0x5a6bbc; continue;
      case 0x5a6bbc:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a6bbc: mov ecx, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.ecx + 0x44) | 0) >>> 0), 0xe7, 8); // 5a6bc0: cmp byte ptr [ecx + 0x44], 0xe7
        if (!R.cL) { pc = 0x5a6bf0; continue; } // 5a6bc4: jge 0x5a6bf0
        pc = 0x5a6bc6; continue;
      case 0x5a6bc6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6bc6: mov dl, byte ptr [eax + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5a6bc9: mov cl, 0xa
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5a6bcb: cmp dl, cl
        if (!R.cL) { pc = 0x5a6bf0; continue; } // 5a6bcd: jge 0x5a6bf0
        pc = 0x5a6bcf; continue;
      case 0x5a6bcf:
        R.sub(R.m.u8(((R.ebx + 0x5b) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 5a6bcf: cmp byte ptr [ebx + 0x5b], cl
        if (!R.cL) { pc = 0x5a6bf0; continue; } // 5a6bd2: jge 0x5a6bf0
        pc = 0x5a6bd4; continue;
      case 0x5a6bd4:
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a6bd4: mov edx, dword ptr [ebx + 0x39]
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a6bd7: movsx ecx, word ptr [edx + 0x80]
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a6bde: movsx edx, word ptr [eax + 0xb]
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 5a6be2: add ecx, 0xfa
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5a6be8: cmp edx, ecx
        if (!R.cLE) { pc = 0x5a72cb; continue; } // 5a6bea: jg 0x5a72cb
        pc = 0x5a6bf0; continue;
      case 0x5a6bf0:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6bf0: mov cx, word ptr [0xae2c92]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5a6bf7: lea edx, [esp + 0x24]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5a6bfb: mov word ptr [esp + 0x20], cx
        R.push(0x8); // 5a6c00: push 8
        R.push((R.edx >>> 0)); // 5a6c02: push edx
        R.ecx = (0xae2c90) | 0; // 5a6c03: mov ecx, 0xae2c90
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a6c08: call 0x54cab0
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6c0d: mov si, word ptr [eax + 2]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 5a6c11: lea eax, [esp + 0x4c]
        R.push(0x8); // 5a6c15: push 8
        R.push((R.eax >>> 0)); // 5a6c17: push eax
        R.ecx = (0xae2c90) | 0; // 5a6c18: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0xe30) | 0) >>> 0, 0x2); // 5a6c1d: mov byte ptr [esp + 0xe30], 2
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a6c25: call 0x54cab0
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a6c2a: mov edx, dword ptr [ebx + 0x39]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5a6c2d: or ebp, 0xffffffff
        R.push((R.ebp >>> 0)); // 5a6c30: push ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6c31: mov ax, word ptr [eax]
        R.push((R.ebp >>> 0)); // 5a6c34: push ebp
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a6c35: lea ecx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 5a6c39: push ebp
        R.push((R.ecx >>> 0)); // 5a6c3a: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5a6c3b: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a6c3d: mov edx, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 5a6c41: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6c42: mov cx, word ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 5a6c49: push edx
        R.push((R.ecx >>> 0)); // 5a6c4a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5a6c4b: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5a6c51: push esi
        R.push((R.eax >>> 0)); // 5a6c52: push eax
        R.m.w8(((R.esp + 0xe4c) | 0) >>> 0, 0x3); // 5a6c53: mov byte ptr [esp + 0xe4c], 3
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5a6c5b: call 0x5acbe0
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x0, 16); // 5a6c60: cmp word ptr [esp + 0x10], 0
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x1); // 5a6c66: mov byte ptr [esp + 0xe28], 1
        if (R.zf) { pc = 0x5a6c98; continue; } // 5a6c6e: je 0x5a6c98
        pc = 0x5a6c70; continue;
      case 0x5a6c70:
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5a6c70: mov edx, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6c74: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.edx >>> 0)); // 5a6c78: mov dword ptr [esp + 0x1a], edx
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a6c7c: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6c81: test eax, eax
        if (R.zf) { pc = 0x5a6c98; continue; } // 5a6c83: je 0x5a6c98
        pc = 0x5a6c85; continue;
      case 0x5a6c85:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5a6c85: cmp byte ptr [eax + 0x43], 0xff
        if (!R.cLE) { pc = 0x5a6cfa; continue; } // 5a6c89: jg 0x5a6cfa
        pc = 0x5a6c8b; continue;
      case 0x5a6c8b:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6c8b: lea ecx, [esp + 0x10]
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a6c8f: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6c94: test eax, eax
        if (!R.zf) { pc = 0x5a6c85; continue; } // 5a6c96: jne 0x5a6c85
        pc = 0x5a6c98; continue;
      case 0x5a6c98:
        R.sub(R.m.u8(((R.esp + 0xe34) | 0) >>> 0), 0x1, 8); // 5a6c98: cmp byte ptr [esp + 0xe34], 1
        if (!R.zf) { pc = 0x5a6e26; continue; } // 5a6ca0: jne 0x5a6e26
        pc = 0x5a6ca6; continue;
      case 0x5a6ca6:
        R.push(0x32); // 5a6ca6: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6ca8: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebx + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6cad: movsx ecx, byte ptr [ebx + 0x5d]
        R.edx = (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6cb1: movsx edx, byte ptr [ebx + 0x5a]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5a6cb5: add ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6cb7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a6cba: cmp ecx, eax
        if (R.cLE) { pc = 0x5a6e26; continue; } // 5a6cbc: jle 0x5a6e26
        pc = 0x5a6cc2; continue;
      case 0x5a6cc2:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6cc2: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6cc6: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6cce: call 0x68d040
        R.push(0x453c10); // 5a6cd3: push 0x453c10
        R.push(0x2); // 5a6cd8: push 2
        R.eax = (((R.esp + 0x1cb) | 0)) | 0; // 5a6cda: lea eax, [esp + 0x1cb]
        R.push(0x625); // 5a6ce1: push 0x625
        R.push((R.eax >>> 0)); // 5a6ce6: push eax
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, (R.ebp >>> 0)); // 5a6ce7: mov dword ptr [esp + 0xe38], ebp
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a6cee: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a6cf3: mov al, 1
        pc = 0x5a736d; continue; // 5a6cf5: jmp 0x5a736d
      case 0x5a6cfa:
        R.ecx = (0x13) | 0; // 5a6cfa: mov ecx, 0x13
        R.esi = ((R.eax >>> 0)) | 0; // 5a6cff: mov esi, eax
        R.edi = (((R.esp + 0x54) | 0)) | 0; // 5a6d01: lea edi, [esp + 0x54]
        R.eax = (((R.esp + 0xa4) | 0)) | 0; // 5a6d05: lea eax, [esp + 0xa4]
        R.str('rep movsd'); // 5a6d0c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5a6d0e: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5a6d10: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5a6d11: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 5a6d15: push eax
        R.push((R.ecx >>> 0)); // 5a6d16: push ecx
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 5a6d17: mov ecx, dword ptr [0xb6b7c0]
        R.call(0x729600, { n: 2, thisEcx: true, calleeClean: true }); // 5a6d1d: call 0x729600
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a6d22: mov edx, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 5a6d25: mov ecx, dword ptr [esp + 0xa4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5a6d2c: mov eax, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a6d2e: cmp ecx, eax
        if (!R.zf) { pc = 0x5a6d3b; continue; } // 5a6d30: jne 0x5a6d3b
        pc = 0x5a6d32; continue;
      case 0x5a6d32:
        R.eax = (((R.esp + 0x1c3) | 0)) | 0; // 5a6d32: lea eax, [esp + 0x1c3]
        pc = 0x5a6d4f; continue; // 5a6d39: jmp 0x5a6d4f
      case 0x5a6d3b:
        R.sub(R.m.u32(((R.esp + 0xa8) | 0) >>> 0), (R.eax >>> 0), 32); // 5a6d3b: cmp dword ptr [esp + 0xa8], eax
        if (!R.zf) { pc = 0x5a6fda; continue; } // 5a6d42: jne 0x5a6fda
        pc = 0x5a6d48; continue;
      case 0x5a6d48:
        R.eax = (((R.esp + 0x7e8) | 0)) | 0; // 5a6d48: lea eax, [esp + 0x7e8]
        pc = 0x5a6d4f; continue;
      case 0x5a6d4f:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6d4f: mov edi, dword ptr [ebx]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5a6d51: xor esi, esi
        R.ecx = (((R.eax + 0x9f) | 0)) | 0; // 5a6d53: lea ecx, [eax + 0x9f]
        pc = 0x5a6d59; continue;
      case 0x5a6d59:
        R.sub(R.m.u32(((R.ecx + -0x2e) | 0) >>> 0), (R.edi >>> 0), 32); // 5a6d59: cmp dword ptr [ecx - 0x2e], edi
        if (!R.zf) { pc = 0x5a6ddc; continue; } // 5a6d5c: jne 0x5a6ddc
        pc = 0x5a6d5e; continue;
      case 0x5a6d5e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6d5e: mov dl, byte ptr [ecx - 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6d61: mov al, byte ptr [ecx]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 5a6d63: cmp dl, 1
        if (!R.zf) { pc = 0x5a6d90; continue; } // 5a6d66: jne 0x5a6d90
        pc = 0x5a6d68; continue;
      case 0x5a6d68:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5a6d68: cmp al, 1
        if (R.zf) { pc = 0x5a6d80; continue; } // 5a6d6a: je 0x5a6d80
        pc = 0x5a6d6c; continue;
      case 0x5a6d6c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5a6d6c: cmp al, 2
        if (R.zf) { pc = 0x5a6d80; continue; } // 5a6d6e: je 0x5a6d80
        pc = 0x5a6d70; continue;
      case 0x5a6d70:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5a6d70: cmp al, 4
        if (R.zf) { pc = 0x5a6d80; continue; } // 5a6d72: je 0x5a6d80
        pc = 0x5a6d74; continue;
      case 0x5a6d74:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5a6d74: cmp al, 5
        if (R.zf) { pc = 0x5a6d80; continue; } // 5a6d76: je 0x5a6d80
        pc = 0x5a6d78; continue;
      case 0x5a6d78:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5a6d78: cmp al, 6
        if (R.zf) { pc = 0x5a6d80; continue; } // 5a6d7a: je 0x5a6d80
        pc = 0x5a6d7c; continue;
      case 0x5a6d7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5a6d7c: cmp al, 8
        if (!R.zf) { pc = 0x5a6ddc; continue; } // 5a6d7e: jne 0x5a6ddc
        pc = 0x5a6d80; continue;
      case 0x5a6d80:
        R.sub(R.m.u8(((R.esp + 0xe34) | 0) >>> 0), 0x1, 8); // 5a6d80: cmp byte ptr [esp + 0xe34], 1
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a6d88: je 0x5a6cc2
        pc = 0x5a6d8e; continue;
      case 0x5a6d8e:
        pc = 0x5a6ddc; continue; // 5a6d8e: jmp 0x5a6ddc
      case 0x5a6d90:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5a6d90: cmp al, 0xb
        if (R.zf) { pc = 0x5a716b; continue; } // 5a6d92: je 0x5a716b
        pc = 0x5a6d98; continue;
      case 0x5a6d98:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5a6d98: cmp al, 0xc
        if (R.zf) { pc = 0x5a716b; continue; } // 5a6d9a: je 0x5a716b
        pc = 0x5a6da0; continue;
      case 0x5a6da0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6da0: mov al, byte ptr [ecx + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5a6da3: cmp al, 0xb
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a6da5: je 0x5a6cc2
        pc = 0x5a6dab; continue;
      case 0x5a6dab:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5a6dab: cmp al, 0xc
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a6dad: je 0x5a6cc2
        pc = 0x5a6db3; continue;
      case 0x5a6db3:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 5a6db3: cmp dl, 2
        if (!R.zf) { pc = 0x5a6dc7; continue; } // 5a6db6: jne 0x5a6dc7
        pc = 0x5a6db8; continue;
      case 0x5a6db8:
        R.sub(R.m.u8(((R.esp + 0xe34) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 5a6db8: cmp byte ptr [esp + 0xe34], dl
        if (R.cLE) { pc = 0x5a716b; continue; } // 5a6dbf: jle 0x5a716b
        pc = 0x5a6dc5; continue;
      case 0x5a6dc5:
        pc = 0x5a6ddc; continue; // 5a6dc5: jmp 0x5a6ddc
      case 0x5a6dc7:
        R.sub(R.m.u8(((R.ecx + -0x1) | 0) >>> 0), 0x1, 8); // 5a6dc7: cmp byte ptr [ecx - 1], 1
        if (!R.zf) { pc = 0x5a6ddc; continue; } // 5a6dcb: jne 0x5a6ddc
        pc = 0x5a6dcd; continue;
      case 0x5a6dcd:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 5a6dcd: cmp dl, 2
        if (!R.cf) { pc = 0x5a6ddc; continue; } // 5a6dd0: jae 0x5a6ddc
        pc = 0x5a6dd2; continue;
      case 0x5a6dd2:
        R.sub(R.m.u8(((R.esp + 0xe34) | 0) >>> 0), 0x3, 8); // 5a6dd2: cmp byte ptr [esp + 0xe34], 3
        if (R.cLE) { pc = 0x5a6dee; continue; } // 5a6dda: jle 0x5a6dee
        pc = 0x5a6ddc; continue;
      case 0x5a6ddc:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5a6ddc: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x49, 32)) | 0; // 5a6ddd: add ecx, 0x49
        R.sub((R.esi >>> 0), 0x14, 32); // 5a6de0: cmp esi, 0x14
        if (R.cL) { pc = 0x5a6d59; continue; } // 5a6de3: jl 0x5a6d59
        pc = 0x5a6de9; continue;
      case 0x5a6de9:
        pc = 0x5a6c98; continue; // 5a6de9: jmp 0x5a6c98
      case 0x5a6dee:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6dee: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6df2: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6dfa: call 0x68d040
        R.push(0x453c10); // 5a6dff: push 0x453c10
        R.push(0x2); // 5a6e04: push 2
        R.edx = (((R.esp + 0x1cb) | 0)) | 0; // 5a6e06: lea edx, [esp + 0x1cb]
        R.push(0x625); // 5a6e0d: push 0x625
        R.push((R.edx >>> 0)); // 5a6e12: push edx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, (R.ebp >>> 0)); // 5a6e13: mov dword ptr [esp + 0xe38], ebp
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a6e1a: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a6e1f: mov al, 1
        pc = 0x5a736d; continue; // 5a6e21: jmp 0x5a736d
      case 0x5a6e26:
        R.push(0x64); // 5a6e26: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6e28: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6e2d: add esp, 4
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6e30: mov byte ptr [esp + 0xe28], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6e38: test eax, eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6e3a: lea ecx, [esp + 0x10]
        if (!R.zf) { pc = 0x5a6fe6; continue; } // 5a6e3e: jne 0x5a6fe6
        pc = 0x5a6e44; continue;
      case 0x5a6e44:
        pc = 0x5a7177; continue; // 5a6e44: jmp 0x5a7177
      case 0x5a6e49:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5a6e49: lea eax, [esp + 0x3c]
        R.push(0x8); // 5a6e4d: push 8
        R.push((R.eax >>> 0)); // 5a6e4f: push eax
        R.ecx = (0xae2c90) | 0; // 5a6e50: mov ecx, 0xae2c90
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5a6e55: mov word ptr [esp + 0x28], dx
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a6e5a: call 0x54cab0
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6e5f: mov si, word ptr [eax + 2]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5a6e63: lea ecx, [esp + 0x2c]
        R.push(0x8); // 5a6e67: push 8
        R.push((R.ecx >>> 0)); // 5a6e69: push ecx
        R.ecx = (0xae2c90) | 0; // 5a6e6a: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0xe30) | 0) >>> 0, 0x4); // 5a6e6f: mov byte ptr [esp + 0xe30], 4
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a6e77: call 0x54cab0
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a6e7c: mov ecx, dword ptr [ebx + 0x39]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5a6e7f: or ebp, 0xffffffff
        R.push((R.ebp >>> 0)); // 5a6e82: push ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6e83: mov ax, word ptr [eax]
        R.push((R.ebp >>> 0)); // 5a6e86: push ebp
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5a6e87: lea edx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 5a6e8b: push ebp
        R.push((R.edx >>> 0)); // 5a6e8c: push edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6e8d: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a6e8f: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 5a6e93: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6e94: mov dx, word ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 5a6e9b: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5a6e9c: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 5a6ea2: push edx
        R.push((R.esi >>> 0)); // 5a6ea3: push esi
        R.push((R.eax >>> 0)); // 5a6ea4: push eax
        R.m.w8(((R.esp + 0xe4c) | 0) >>> 0, 0x5); // 5a6ea5: mov byte ptr [esp + 0xe4c], 5
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5a6ead: call 0x5acbe0
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x0, 16); // 5a6eb2: cmp word ptr [esp + 0x10], 0
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x1); // 5a6eb8: mov byte ptr [esp + 0xe28], 1
        if (R.zf) { pc = 0x5a6eea; continue; } // 5a6ec0: je 0x5a6eea
        pc = 0x5a6ec2; continue;
      case 0x5a6ec2:
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5a6ec2: mov eax, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6ec6: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 5a6eca: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a6ece: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6ed3: test eax, eax
        if (R.zf) { pc = 0x5a6eea; continue; } // 5a6ed5: je 0x5a6eea
        pc = 0x5a6ed7; continue;
      case 0x5a6ed7:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5a6ed7: cmp byte ptr [eax + 0x43], 0xff
        if (!R.cLE) { pc = 0x5a6f1b; continue; } // 5a6edb: jg 0x5a6f1b
        pc = 0x5a6edd; continue;
      case 0x5a6edd:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6edd: lea ecx, [esp + 0x10]
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a6ee1: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6ee6: test eax, eax
        if (!R.zf) { pc = 0x5a6ed7; continue; } // 5a6ee8: jne 0x5a6ed7
        pc = 0x5a6eea; continue;
      case 0x5a6eea:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6eea: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6eee: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6ef6: call 0x68d040
        R.push(0x453c10); // 5a6efb: push 0x453c10
        R.push(0x2); // 5a6f00: push 2
        R.ecx = (((R.esp + 0x1cb) | 0)) | 0; // 5a6f02: lea ecx, [esp + 0x1cb]
        R.push(0x625); // 5a6f09: push 0x625
        R.m.w32(((R.esp + 0xe34) | 0) >>> 0, (R.ebp >>> 0)); // 5a6f0e: mov dword ptr [esp + 0xe34], ebp
        R.push((R.ecx >>> 0)); // 5a6f15: push ecx
        pc = 0x5a7366; continue; // 5a6f16: jmp 0x5a7366
      case 0x5a6f1b:
        R.ecx = (0x13) | 0; // 5a6f1b: mov ecx, 0x13
        R.esi = ((R.eax >>> 0)) | 0; // 5a6f20: mov esi, eax
        R.edi = (((R.esp + 0x54) | 0)) | 0; // 5a6f22: lea edi, [esp + 0x54]
        R.str('rep movsd'); // 5a6f26: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5a6f28: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5a6f2a: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5a6f2b: mov edx, dword ptr [esp + 0x5c]
        R.ecx = (((R.esp + 0xa4) | 0)) | 0; // 5a6f2f: lea ecx, [esp + 0xa4]
        R.push((R.ecx >>> 0)); // 5a6f36: push ecx
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 5a6f37: mov ecx, dword ptr [0xb6b7c0]
        R.push((R.edx >>> 0)); // 5a6f3d: push edx
        R.call(0x729600, { n: 2, thisEcx: true, calleeClean: true }); // 5a6f3e: call 0x729600
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a6f43: mov eax, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 5a6f46: mov ecx, dword ptr [esp + 0xa4]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a6f4d: mov eax, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a6f4f: cmp ecx, eax
        if (!R.zf) { pc = 0x5a6f5c; continue; } // 5a6f51: jne 0x5a6f5c
        pc = 0x5a6f53; continue;
      case 0x5a6f53:
        R.eax = (((R.esp + 0x1c3) | 0)) | 0; // 5a6f53: lea eax, [esp + 0x1c3]
        pc = 0x5a6f70; continue; // 5a6f5a: jmp 0x5a6f70
      case 0x5a6f5c:
        R.sub(R.m.u32(((R.esp + 0xa8) | 0) >>> 0), (R.eax >>> 0), 32); // 5a6f5c: cmp dword ptr [esp + 0xa8], eax
        if (!R.zf) { pc = 0x5a71a3; continue; } // 5a6f63: jne 0x5a71a3
        pc = 0x5a6f69; continue;
      case 0x5a6f69:
        R.eax = (((R.esp + 0x7e8) | 0)) | 0; // 5a6f69: lea eax, [esp + 0x7e8]
        pc = 0x5a6f70; continue;
      case 0x5a6f70:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6f70: mov esi, dword ptr [ebx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6f72: mov bl, byte ptr [esp + 0xe34]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5a6f79: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x9f, 32)) | 0; // 5a6f7b: add eax, 0x9f
        pc = 0x5a6f80; continue;
      case 0x5a6f80:
        R.sub(R.m.u32(((R.eax + -0x2e) | 0) >>> 0), (R.esi >>> 0), 32); // 5a6f80: cmp dword ptr [eax - 0x2e], esi
        if (!R.zf) { pc = 0x5a6fd1; continue; } // 5a6f83: jne 0x5a6fd1
        pc = 0x5a6f85; continue;
      case 0x5a6f85:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6f85: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 5a6f87: cmp cl, 0xb
        if (R.zf) { pc = 0x5a716b; continue; } // 5a6f8a: je 0x5a716b
        pc = 0x5a6f90; continue;
      case 0x5a6f90:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 5a6f90: cmp cl, 0xc
        if (R.zf) { pc = 0x5a716b; continue; } // 5a6f93: je 0x5a716b
        pc = 0x5a6f99; continue;
      case 0x5a6f99:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6f99: mov cl, byte ptr [eax + 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 5a6f9c: cmp cl, 0xb
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a6f9f: je 0x5a6cc2
        pc = 0x5a6fa5; continue;
      case 0x5a6fa5:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 5a6fa5: cmp cl, 0xc
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a6fa8: je 0x5a6cc2
        pc = 0x5a6fae; continue;
      case 0x5a6fae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6fae: mov cl, byte ptr [eax - 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5a6fb1: cmp cl, 2
        if (!R.zf) { pc = 0x5a6fc1; continue; } // 5a6fb4: jne 0x5a6fc1
        pc = 0x5a6fb6; continue;
      case 0x5a6fb6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5a6fb6: cmp bl, 1
        if (R.zf) { pc = 0x5a716b; continue; } // 5a6fb9: je 0x5a716b
        pc = 0x5a6fbf; continue;
      case 0x5a6fbf:
        pc = 0x5a6fd1; continue; // 5a6fbf: jmp 0x5a6fd1
      case 0x5a6fc1:
        R.sub(R.m.u8(((R.eax + -0x1) | 0) >>> 0), 0x1, 8); // 5a6fc1: cmp byte ptr [eax - 1], 1
        if (!R.zf) { pc = 0x5a6fd1; continue; } // 5a6fc5: jne 0x5a6fd1
        pc = 0x5a6fc7; continue;
      case 0x5a6fc7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5a6fc7: cmp cl, 2
        if (!R.cf) { pc = 0x5a6fd1; continue; } // 5a6fca: jae 0x5a6fd1
        pc = 0x5a6fcc; continue;
      case 0x5a6fcc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5a6fcc: cmp bl, 2
        if (R.cLE) { pc = 0x5a6ff7; continue; } // 5a6fcf: jle 0x5a6ff7
        pc = 0x5a6fd1; continue;
      case 0x5a6fd1:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5a6fd1: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x49, 32)) | 0; // 5a6fd2: add eax, 0x49
        R.sub((R.edx >>> 0), 0x14, 32); // 5a6fd5: cmp edx, 0x14
        if (R.cL) { pc = 0x5a6f80; continue; } // 5a6fd8: jl 0x5a6f80
        pc = 0x5a6fda; continue;
      case 0x5a6fda:
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6fda: mov byte ptr [esp + 0xe28], 0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6fe2: lea ecx, [esp + 0x10]
        pc = 0x5a6fe6; continue;
      case 0x5a6fe6:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a6fe6: call 0x68d040
        R.m.w32(((R.esp + 0xe28) | 0) >>> 0, (R.ebp >>> 0)); // 5a6feb: mov dword ptr [esp + 0xe28], ebp
        pc = 0x5a7352; continue; // 5a6ff2: jmp 0x5a7352
      case 0x5a6ff7:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a6ff7: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a6ffb: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7003: call 0x68d040
        R.push(0x453c10); // 5a7008: push 0x453c10
        R.push(0x2); // 5a700d: push 2
        R.edx = (((R.esp + 0x1cb) | 0)) | 0; // 5a700f: lea edx, [esp + 0x1cb]
        R.push(0x625); // 5a7016: push 0x625
        R.push((R.edx >>> 0)); // 5a701b: push edx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, (R.ebp >>> 0)); // 5a701c: mov dword ptr [esp + 0xe38], ebp
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a7023: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a7028: mov al, 1
        pc = 0x5a736d; continue; // 5a702a: jmp 0x5a736d
      case 0x5a702f:
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5a702f: mov word ptr [esp + 0x20], dx
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5a7034: lea edx, [esp + 0x44]
        R.push(0x8); // 5a7038: push 8
        R.push((R.edx >>> 0)); // 5a703a: push edx
        R.ecx = (0xae2c90) | 0; // 5a703b: mov ecx, 0xae2c90
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a7040: call 0x54cab0
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a7045: mov si, word ptr [eax + 2]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5a7049: lea eax, [esp + 0x34]
        R.push(0x8); // 5a704d: push 8
        R.push((R.eax >>> 0)); // 5a704f: push eax
        R.ecx = (0xae2c90) | 0; // 5a7050: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0xe30) | 0) >>> 0, 0x6); // 5a7055: mov byte ptr [esp + 0xe30], 6
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5a705d: call 0x54cab0
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a7062: mov edx, dword ptr [ebx + 0x39]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5a7065: or ebp, 0xffffffff
        R.push((R.ebp >>> 0)); // 5a7068: push ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a7069: mov ax, word ptr [eax]
        R.push((R.ebp >>> 0)); // 5a706c: push ebp
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a706d: lea ecx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 5a7071: push ebp
        R.push((R.ecx >>> 0)); // 5a7072: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5a7073: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a7075: mov edx, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 5a7079: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a707a: mov cx, word ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 5a7081: push edx
        R.push((R.ecx >>> 0)); // 5a7082: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5a7083: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5a7089: push esi
        R.push((R.eax >>> 0)); // 5a708a: push eax
        R.m.w8(((R.esp + 0xe4c) | 0) >>> 0, 0x7); // 5a708b: mov byte ptr [esp + 0xe4c], 7
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5a7093: call 0x5acbe0
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x0, 16); // 5a7098: cmp word ptr [esp + 0x10], 0
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x1); // 5a709e: mov byte ptr [esp + 0xe28], 1
        if (R.zf) { pc = 0x5a6eea; continue; } // 5a70a6: je 0x5a6eea
        pc = 0x5a70ac; continue;
      case 0x5a70ac:
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5a70ac: mov edx, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a70b0: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.edx >>> 0)); // 5a70b4: mov dword ptr [esp + 0x1a], edx
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a70b8: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a70bd: test eax, eax
        if (R.zf) { pc = 0x5a6eea; continue; } // 5a70bf: je 0x5a6eea
        pc = 0x5a70c5; continue;
      case 0x5a70c5:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 5a70c5: cmp byte ptr [eax + 0x43], 0xff
        if (!R.cLE) { pc = 0x5a70dd; continue; } // 5a70c9: jg 0x5a70dd
        pc = 0x5a70cb; continue;
      case 0x5a70cb:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a70cb: lea ecx, [esp + 0x10]
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 5a70cf: call 0x68d1d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a70d4: test eax, eax
        if (!R.zf) { pc = 0x5a70c5; continue; } // 5a70d6: jne 0x5a70c5
        pc = 0x5a70d8; continue;
      case 0x5a70d8:
        pc = 0x5a6eea; continue; // 5a70d8: jmp 0x5a6eea
      case 0x5a70dd:
        R.ecx = (0x13) | 0; // 5a70dd: mov ecx, 0x13
        R.esi = ((R.eax >>> 0)) | 0; // 5a70e2: mov esi, eax
        R.edi = (((R.esp + 0x54) | 0)) | 0; // 5a70e4: lea edi, [esp + 0x54]
        R.eax = (((R.esp + 0xa4) | 0)) | 0; // 5a70e8: lea eax, [esp + 0xa4]
        R.str('rep movsd'); // 5a70ef: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5a70f1: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5a70f3: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5a70f4: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 5a70f8: push eax
        R.push((R.ecx >>> 0)); // 5a70f9: push ecx
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 5a70fa: mov ecx, dword ptr [0xb6b7c0]
        R.call(0x729600, { n: 2, thisEcx: true, calleeClean: true }); // 5a7100: call 0x729600
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5a7105: mov edx, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 5a7108: mov ecx, dword ptr [esp + 0xa4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5a710f: mov eax, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a7111: cmp ecx, eax
        if (!R.zf) { pc = 0x5a711e; continue; } // 5a7113: jne 0x5a711e
        pc = 0x5a7115; continue;
      case 0x5a7115:
        R.eax = (((R.esp + 0x1c3) | 0)) | 0; // 5a7115: lea eax, [esp + 0x1c3]
        pc = 0x5a712e; continue; // 5a711c: jmp 0x5a712e
      case 0x5a711e:
        R.sub(R.m.u32(((R.esp + 0xa8) | 0) >>> 0), (R.eax >>> 0), 32); // 5a711e: cmp dword ptr [esp + 0xa8], eax
        if (!R.zf) { pc = 0x5a71a3; continue; } // 5a7125: jne 0x5a71a3
        pc = 0x5a7127; continue;
      case 0x5a7127:
        R.eax = (((R.esp + 0x7e8) | 0)) | 0; // 5a7127: lea eax, [esp + 0x7e8]
        pc = 0x5a712e; continue;
      case 0x5a712e:
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a712e: mov ebx, dword ptr [ebx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5a7130: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x9f, 32)) | 0; // 5a7132: add eax, 0x9f
        pc = 0x5a7137; continue;
      case 0x5a7137:
        R.sub(R.m.u32(((R.eax + -0x2e) | 0) >>> 0), (R.ebx >>> 0), 32); // 5a7137: cmp dword ptr [eax - 0x2e], ebx
        if (!R.zf) { pc = 0x5a715d; continue; } // 5a713a: jne 0x5a715d
        pc = 0x5a713c; continue;
      case 0x5a713c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a713c: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 5a713e: cmp cl, 0xb
        if (R.zf) { pc = 0x5a716b; continue; } // 5a7141: je 0x5a716b
        pc = 0x5a7143; continue;
      case 0x5a7143:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 5a7143: cmp cl, 0xc
        if (R.zf) { pc = 0x5a716b; continue; } // 5a7146: je 0x5a716b
        pc = 0x5a7148; continue;
      case 0x5a7148:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a7148: mov cl, byte ptr [eax + 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 5a714b: cmp cl, 0xb
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a714e: je 0x5a6cc2
        pc = 0x5a7154; continue;
      case 0x5a7154:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 5a7154: cmp cl, 0xc
        if (R.zf) { pc = 0x5a6cc2; continue; } // 5a7157: je 0x5a6cc2
        pc = 0x5a715d; continue;
      case 0x5a715d:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5a715d: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x49, 32)) | 0; // 5a715e: add eax, 0x49
        R.sub((R.edx >>> 0), 0x14, 32); // 5a7161: cmp edx, 0x14
        if (R.cL) { pc = 0x5a7137; continue; } // 5a7164: jl 0x5a7137
        pc = 0x5a7166; continue;
      case 0x5a7166:
        pc = 0x5a6fda; continue; // 5a7166: jmp 0x5a6fda
      case 0x5a716b:
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a716b: mov byte ptr [esp + 0xe28], 0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7173: lea ecx, [esp + 0x10]
        pc = 0x5a7177; continue;
      case 0x5a7177:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7177: call 0x68d040
        R.push(0x453c10); // 5a717c: push 0x453c10
        R.push(0x2); // 5a7181: push 2
        R.ecx = (((R.esp + 0x1cb) | 0)) | 0; // 5a7183: lea ecx, [esp + 0x1cb]
        R.push(0x625); // 5a718a: push 0x625
        R.push((R.ecx >>> 0)); // 5a718f: push ecx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, (R.ebp >>> 0)); // 5a7190: mov dword ptr [esp + 0xe38], ebp
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a7197: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a719c: mov al, 1
        pc = 0x5a736d; continue; // 5a719e: jmp 0x5a736d
      case 0x5a71a3:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a71a3: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a71a7: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a71af: call 0x68d040
        R.push(0x453c10); // 5a71b4: push 0x453c10
        R.push(0x2); // 5a71b9: push 2
        R.eax = (((R.esp + 0x1cb) | 0)) | 0; // 5a71bb: lea eax, [esp + 0x1cb]
        R.push(0x625); // 5a71c2: push 0x625
        R.m.w32(((R.esp + 0xe34) | 0) >>> 0, (R.ebp >>> 0)); // 5a71c7: mov dword ptr [esp + 0xe34], ebp
        R.push((R.eax >>> 0)); // 5a71ce: push eax
        pc = 0x5a7366; continue; // 5a71cf: jmp 0x5a7366
      case 0x5a71d4:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 5a71d4: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a71d7: test eax, eax
        if (R.zf) { pc = 0x5a7304; continue; } // 5a71d9: je 0x5a7304
        pc = 0x5a71df; continue;
      case 0x5a71df:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a71df: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5a71e1: mov edx, dword ptr [0xb74350]
        R.esi = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 5a71e7: mov esi, dword ptr [edx + 0x30]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5a71ea: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5a71ed: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5a71f0: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5a71f2: add eax, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a71f4: test eax, eax
        if (R.zf) { pc = 0x5a7304; continue; } // 5a71f6: je 0x5a7304
        pc = 0x5a71fc; continue;
      case 0x5a71fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a71fc: mov al, byte ptr [eax + 0x26]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5a71ff: and al, 0xf
        if (!R.zf) { pc = 0x5a7238; continue; } // 5a7201: jne 0x5a7238
        pc = 0x5a7203; continue;
      case 0x5a7203:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7203: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a7207: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a720f: call 0x68d040
        R.push(0x453c10); // 5a7214: push 0x453c10
        R.push(0x2); // 5a7219: push 2
        R.eax = (((R.esp + 0x1cb) | 0)) | 0; // 5a721b: lea eax, [esp + 0x1cb]
        R.push(0x625); // 5a7222: push 0x625
        R.m.w32(((R.esp + 0xe34) | 0) >>> 0, 0xffffffff); // 5a7227: mov dword ptr [esp + 0xe34], 0xffffffff
        R.push((R.eax >>> 0)); // 5a7232: push eax
        pc = 0x5a7366; continue; // 5a7233: jmp 0x5a7366
      case 0x5a7238:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5a7238: cmp al, 4
        if (!R.cf) { pc = 0x5a7278; continue; } // 5a723a: jae 0x5a7278
        pc = 0x5a723c; continue;
      case 0x5a723c:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a723c: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a7240: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7248: call 0x68d040
        R.push(0x453c10); // 5a724d: push 0x453c10
        R.push(0x2); // 5a7252: push 2
        R.ecx = (((R.esp + 0x1cb) | 0)) | 0; // 5a7254: lea ecx, [esp + 0x1cb]
        R.push(0x625); // 5a725b: push 0x625
        R.push((R.ecx >>> 0)); // 5a7260: push ecx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, 0xffffffff); // 5a7261: mov dword ptr [esp + 0xe38], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a726c: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a7271: mov al, 1
        pc = 0x5a736d; continue; // 5a7273: jmp 0x5a736d
      case 0x5a7278:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a7278: mov cl, byte ptr [esp + 0xe34]
        if (!R.zf) { pc = 0x5a72c2; continue; } // 5a727f: jne 0x5a72c2
        pc = 0x5a7281; continue;
      case 0x5a7281:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5a7281: cmp cl, 2
        if (!R.cLE) { pc = 0x5a72c2; continue; } // 5a7284: jg 0x5a72c2
        pc = 0x5a7286; continue;
      case 0x5a7286:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7286: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a728a: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7292: call 0x68d040
        R.push(0x453c10); // 5a7297: push 0x453c10
        R.push(0x2); // 5a729c: push 2
        R.edx = (((R.esp + 0x1cb) | 0)) | 0; // 5a729e: lea edx, [esp + 0x1cb]
        R.push(0x625); // 5a72a5: push 0x625
        R.push((R.edx >>> 0)); // 5a72aa: push edx
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, 0xffffffff); // 5a72ab: mov dword ptr [esp + 0xe38], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a72b6: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a72bb: mov al, 1
        pc = 0x5a736d; continue; // 5a72bd: jmp 0x5a736d
      case 0x5a72c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5a72c2: cmp al, 5
        if (!R.zf) { pc = 0x5a7304; continue; } // 5a72c4: jne 0x5a7304
        pc = 0x5a72c6; continue;
      case 0x5a72c6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5a72c6: cmp cl, 1
        if (!R.cLE) { pc = 0x5a7304; continue; } // 5a72c9: jg 0x5a7304
        pc = 0x5a72cb; continue;
      case 0x5a72cb:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a72cb: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a72cf: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a72d7: call 0x68d040
        R.push(0x453c10); // 5a72dc: push 0x453c10
        R.push(0x2); // 5a72e1: push 2
        R.eax = (((R.esp + 0x1cb) | 0)) | 0; // 5a72e3: lea eax, [esp + 0x1cb]
        R.push(0x625); // 5a72ea: push 0x625
        R.push((R.eax >>> 0)); // 5a72ef: push eax
        R.m.w32(((R.esp + 0xe38) | 0) >>> 0, 0xffffffff); // 5a72f0: mov dword ptr [esp + 0xe38], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a72fb: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a7300: mov al, 1
        pc = 0x5a736d; continue; // 5a7302: jmp 0x5a736d
      case 0x5a7304:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7304: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a7308: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7310: call 0x68d040
        R.push(0x453c10); // 5a7315: push 0x453c10
        R.push(0x2); // 5a731a: push 2
        R.ecx = (((R.esp + 0x1cb) | 0)) | 0; // 5a731c: lea ecx, [esp + 0x1cb]
        R.push(0x625); // 5a7323: push 0x625
        R.m.w32(((R.esp + 0xe34) | 0) >>> 0, 0xffffffff); // 5a7328: mov dword ptr [esp + 0xe34], 0xffffffff
        R.push((R.ecx >>> 0)); // 5a7333: push ecx
        pc = 0x5a7366; continue; // 5a7334: jmp 0x5a7366
      case 0x5a7336:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7336: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xe28) | 0) >>> 0, 0x0); // 5a733a: mov byte ptr [esp + 0xe28], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a7342: call 0x68d040
        R.m.w32(((R.esp + 0xe28) | 0) >>> 0, 0xffffffff); // 5a7347: mov dword ptr [esp + 0xe28], 0xffffffff
        pc = 0x5a7352; continue;
      case 0x5a7352:
        R.push(0x453c10); // 5a7352: push 0x453c10
        R.push(0x2); // 5a7357: push 2
        R.edx = (((R.esp + 0x1cb) | 0)) | 0; // 5a7359: lea edx, [esp + 0x1cb]
        R.push(0x625); // 5a7360: push 0x625
        R.push((R.edx >>> 0)); // 5a7365: push edx
        pc = 0x5a7366; continue;
      case 0x5a7366:
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5a7366: call 0x9462bb
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a736b: xor al, al
        pc = 0x5a736d; continue;
      case 0x5a736d:
        R.ecx = (R.m.u32(((R.esp + 0xe20) | 0) >>> 0)) | 0; // 5a736d: mov ecx, dword ptr [esp + 0xe20]
        R.edi = (R.pop()) | 0; // 5a7374: pop edi
        R.esi = (R.pop()) | 0; // 5a7375: pop esi
        R.ebp = (R.pop()) | 0; // 5a7376: pop ebp
        R.ebx = (R.pop()) | 0; // 5a7377: pop ebx
        /* fs */ // 5a7378: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xe1c, 32)) | 0; // 5a737f: add esp, 0xe1c
        return R.ret(3); // 5a7385: ret 0xc
      default: throw new Error(`f_5a69b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
