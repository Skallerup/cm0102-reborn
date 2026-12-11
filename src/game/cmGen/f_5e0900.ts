// 0x5e0900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=16, 521eb0=9, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e0900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e0900;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e0900:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5e0900: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5e0906: push ebx
        R.push((R.esi >>> 0)); // 5e0907: push esi
        R.push((R.edi >>> 0)); // 5e0908: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5e0909: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e090b: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5e0912: cmp cl, 2
        if (!R.cL) { pc = 0x5e0bbd; continue; } // 5e0915: jge 0x5e0bbd
        pc = 0x5e091b; continue;
      case 0x5e091b:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5e091b: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e0922: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e0924: cmp eax, ebx
        if (R.zf) { pc = 0x5e092e; continue; } // 5e0926: je 0x5e092e
        pc = 0x5e0928; continue;
      case 0x5e0928:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 5e0928: mov dword ptr [eax], 1
        pc = 0x5e092e; continue;
      case 0x5e092e:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5e092e: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5e0935: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5e093c: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x420, 32)) | 0; // 5e0940: add ecx, 0x420
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 5e0946: mov word ptr [eax], 3
        R.push(0xc3); // 5e094b: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5e0950: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e0953: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5e0958: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e095a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e095d: cmp esi, ebx
        if (!R.zf) { pc = 0x5e0993; continue; } // 5e095f: jne 0x5e0993
        pc = 0x5e0961; continue;
      case 0x5e0961:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5e0961: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5e0965: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5e096c: push eax
        R.push((R.ecx >>> 0)); // 5e096d: push ecx
        R.push((R.ebx >>> 0)); // 5e096e: push ebx
        R.push((R.ebx >>> 0)); // 5e096f: push ebx
        R.push(0x9cd640); // 5e0970: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e0975: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e097a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5e097d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5e0981: lea eax, [esp + 0x10c]
        R.push(0x9c); // 5e0988: push 0x9c
        R.push((R.edx >>> 0)); // 5e098d: push edx
        pc = 0x5e0c28; continue; // 5e098e: jmp 0x5e0c28
      case 0x5e0993:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e0993: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 5e0997: push 1
        R.push((R.ecx >>> 0)); // 5e0999: push ecx
        R.push(0x1); // 5e099a: push 1
        R.push(0x3); // 5e099c: push 3
        R.push((R.ebx >>> 0)); // 5e099e: push ebx
        R.push(0x6); // 5e099f: push 6
        R.push(0x6); // 5e09a1: push 6
        R.push((R.ebx >>> 0)); // 5e09a3: push ebx
        R.push((R.esi >>> 0)); // 5e09a4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5e09a5: call 0x68a160
        R.push((R.ebx >>> 0)); // 5e09aa: push ebx
        R.push(0xffffffff); // 5e09ab: push -1
        R.push(0xffffffff); // 5e09ad: push -1
        R.push(0xffffffff); // 5e09af: push -1
        R.push(0x2); // 5e09b1: push 2
        R.push((R.ebx >>> 0)); // 5e09b3: push ebx
        R.push((R.esi >>> 0)); // 5e09b4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5e09b5: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e09ba: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e09be: add esp, 0x40
        R.push(0x1); // 5e09c1: push 1
        R.push((R.edx >>> 0)); // 5e09c3: push edx
        R.push(0x1); // 5e09c4: push 1
        R.push((R.ebx >>> 0)); // 5e09c6: push ebx
        R.push((R.ebx >>> 0)); // 5e09c7: push ebx
        R.push(0x6); // 5e09c8: push 6
        R.push(0xa); // 5e09ca: push 0xa
        R.push(0x1); // 5e09cc: push 1
        R.push((R.esi >>> 0)); // 5e09ce: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5e09cf: call 0x68a160
        R.push((R.ebx >>> 0)); // 5e09d4: push ebx
        R.push(0xffffffff); // 5e09d5: push -1
        R.push(0xffffffff); // 5e09d7: push -1
        R.push(0xffffffff); // 5e09d9: push -1
        R.push(0x2); // 5e09db: push 2
        R.push(0x1); // 5e09dd: push 1
        R.push((R.esi >>> 0)); // 5e09df: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5e09e0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e09e5: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e09e9: add esp, 0x40
        R.push(0x1); // 5e09ec: push 1
        R.push((R.eax >>> 0)); // 5e09ee: push eax
        R.push(0x1); // 5e09ef: push 1
        R.push(0x3); // 5e09f1: push 3
        R.push((R.ebx >>> 0)); // 5e09f3: push ebx
        R.push(0x6); // 5e09f4: push 6
        R.push(0xd); // 5e09f6: push 0xd
        R.push(0x2); // 5e09f8: push 2
        R.push((R.esi >>> 0)); // 5e09fa: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5e09fb: call 0x68a160
        R.push((R.ebx >>> 0)); // 5e0a00: push ebx
        R.push(0xffffffff); // 5e0a01: push -1
        R.push(0xffffffff); // 5e0a03: push -1
        R.push(0xffffffff); // 5e0a05: push -1
        R.push(0x2); // 5e0a07: push 2
        R.push(0x2); // 5e0a09: push 2
        R.push((R.esi >>> 0)); // 5e0a0b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5e0a0c: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e0a11: mov al, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e0a18: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5e0a1b: cmp al, 0xff
        if (R.zf) { pc = 0x5e0b39; continue; } // 5e0a1d: je 0x5e0b39
        pc = 0x5e0a23; continue;
      case 0x5e0a23:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5e0a23: cmp al, bl
        if (R.zf) { pc = 0x5e0ab7; continue; } // 5e0a25: je 0x5e0ab7
        pc = 0x5e0a2b; continue;
      case 0x5e0a2b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5e0a2b: cmp al, 1
        if (!R.zf) { pc = 0x5e0baf; continue; } // 5e0a2d: jne 0x5e0baf
        pc = 0x5e0a33; continue;
      case 0x5e0a33:
        R.push(0x80); // 5e0a33: push 0x80
        R.push(0x3); // 5e0a38: push 3
        R.push(0x1); // 5e0a3a: push 1
        R.push(0x5); // 5e0a3c: push 5
        R.push((R.ebx >>> 0)); // 5e0a3e: push ebx
        R.push((R.ebx >>> 0)); // 5e0a3f: push ebx
        R.push((R.esi >>> 0)); // 5e0a40: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0a41: call 0x68a1c0
        R.push(0x4); // 5e0a46: push 4
        R.push(0x3); // 5e0a48: push 3
        R.push(0x2); // 5e0a4a: push 2
        R.push(0x5); // 5e0a4c: push 5
        R.push(0x1); // 5e0a4e: push 1
        R.push((R.ebx >>> 0)); // 5e0a50: push ebx
        R.push((R.esi >>> 0)); // 5e0a51: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0a52: call 0x68a1c0
        R.push(0x100); // 5e0a57: push 0x100
        R.push(0x3); // 5e0a5c: push 3
        R.push(0x1); // 5e0a5e: push 1
        R.push(0x1); // 5e0a60: push 1
        R.push((R.ebx >>> 0)); // 5e0a62: push ebx
        R.push(0x1); // 5e0a63: push 1
        R.push((R.esi >>> 0)); // 5e0a65: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0a66: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0a6b: add esp, 0x54
        R.push(0x40); // 5e0a6e: push 0x40
        R.push(0x3); // 5e0a70: push 3
        R.push(0x2); // 5e0a72: push 2
        R.push(0x1); // 5e0a74: push 1
        R.push(0x1); // 5e0a76: push 1
        R.push(0x1); // 5e0a78: push 1
        R.push((R.esi >>> 0)); // 5e0a7a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0a7b: call 0x68a1c0
        R.push(0x4); // 5e0a80: push 4
        R.push(0x3); // 5e0a82: push 3
        R.push(0x1); // 5e0a84: push 1
        R.push(0x4); // 5e0a86: push 4
        R.push((R.ebx >>> 0)); // 5e0a88: push ebx
        R.push(0x2); // 5e0a89: push 2
        R.push((R.esi >>> 0)); // 5e0a8b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0a8c: call 0x68a1c0
        R.push(0x80); // 5e0a91: push 0x80
        R.push(0x3); // 5e0a96: push 3
        R.push(0x2); // 5e0a98: push 2
        R.push(0x4); // 5e0a9a: push 4
        R.push(0x1); // 5e0a9c: push 1
        R.push(0x2); // 5e0a9e: push 2
        R.push((R.esi >>> 0)); // 5e0aa0: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0aa1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0aa6: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 5e0aa9: mov eax, esi
        R.edi = (R.pop()) | 0; // 5e0aab: pop edi
        R.esi = (R.pop()) | 0; // 5e0aac: pop esi
        R.ebx = (R.pop()) | 0; // 5e0aad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e0aae: add esp, 0x200
        return R.ret(4); // 5e0ab4: ret 0x10
      case 0x5e0ab7:
        R.push(0x40); // 5e0ab7: push 0x40
        R.push(0x3); // 5e0ab9: push 3
        R.push(0x1); // 5e0abb: push 1
        R.push(0x4); // 5e0abd: push 4
        R.push((R.ebx >>> 0)); // 5e0abf: push ebx
        R.push((R.ebx >>> 0)); // 5e0ac0: push ebx
        R.push((R.esi >>> 0)); // 5e0ac1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0ac2: call 0x68a1c0
        R.push(0x100); // 5e0ac7: push 0x100
        R.push(0x3); // 5e0acc: push 3
        R.push(0x2); // 5e0ace: push 2
        R.push(0x4); // 5e0ad0: push 4
        R.push(0x1); // 5e0ad2: push 1
        R.push((R.ebx >>> 0)); // 5e0ad4: push ebx
        R.push((R.esi >>> 0)); // 5e0ad5: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0ad6: call 0x68a1c0
        R.push(0x4); // 5e0adb: push 4
        R.push(0x3); // 5e0add: push 3
        R.push(0x1); // 5e0adf: push 1
        R.push((R.ebx >>> 0)); // 5e0ae1: push ebx
        R.push((R.ebx >>> 0)); // 5e0ae2: push ebx
        R.push(0x1); // 5e0ae3: push 1
        R.push((R.esi >>> 0)); // 5e0ae5: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0ae6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0aeb: add esp, 0x54
        R.push(0x80); // 5e0aee: push 0x80
        R.push(0x3); // 5e0af3: push 3
        R.push(0x2); // 5e0af5: push 2
        R.push((R.ebx >>> 0)); // 5e0af7: push ebx
        R.push(0x1); // 5e0af8: push 1
        R.push(0x1); // 5e0afa: push 1
        R.push((R.esi >>> 0)); // 5e0afc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0afd: call 0x68a1c0
        R.push(0x40); // 5e0b02: push 0x40
        R.push(0x3); // 5e0b04: push 3
        R.push(0x1); // 5e0b06: push 1
        R.push(0x3); // 5e0b08: push 3
        R.push((R.ebx >>> 0)); // 5e0b0a: push ebx
        R.push(0x2); // 5e0b0b: push 2
        R.push((R.esi >>> 0)); // 5e0b0d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0b0e: call 0x68a1c0
        R.push(0x100); // 5e0b13: push 0x100
        R.push(0x3); // 5e0b18: push 3
        R.push(0x2); // 5e0b1a: push 2
        R.push(0x3); // 5e0b1c: push 3
        R.push(0x1); // 5e0b1e: push 1
        R.push(0x2); // 5e0b20: push 2
        R.push((R.esi >>> 0)); // 5e0b22: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0b23: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0b28: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 5e0b2b: mov eax, esi
        R.edi = (R.pop()) | 0; // 5e0b2d: pop edi
        R.esi = (R.pop()) | 0; // 5e0b2e: pop esi
        R.ebx = (R.pop()) | 0; // 5e0b2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e0b30: add esp, 0x200
        return R.ret(4); // 5e0b36: ret 0x10
      case 0x5e0b39:
        R.push(0x4); // 5e0b39: push 4
        R.push(0x3); // 5e0b3b: push 3
        R.push(0x2); // 5e0b3d: push 2
        R.push(0x2); // 5e0b3f: push 2
        R.push((R.ebx >>> 0)); // 5e0b41: push ebx
        R.push((R.ebx >>> 0)); // 5e0b42: push ebx
        R.push((R.esi >>> 0)); // 5e0b43: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0b44: call 0x68a1c0
        R.push(0x80); // 5e0b49: push 0x80
        R.push(0x3); // 5e0b4e: push 3
        R.push(0x2); // 5e0b50: push 2
        R.push(0x3); // 5e0b52: push 3
        R.push(0x1); // 5e0b54: push 1
        R.push((R.ebx >>> 0)); // 5e0b56: push ebx
        R.push((R.esi >>> 0)); // 5e0b57: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0b58: call 0x68a1c0
        R.push(0x100); // 5e0b5d: push 0x100
        R.push(0x3); // 5e0b62: push 3
        R.push(0x1); // 5e0b64: push 1
        R.push(0x6); // 5e0b66: push 6
        R.push((R.ebx >>> 0)); // 5e0b68: push ebx
        R.push(0x1); // 5e0b69: push 1
        R.push((R.esi >>> 0)); // 5e0b6b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0b6c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0b71: add esp, 0x54
        R.push(0x40); // 5e0b74: push 0x40
        R.push(0x3); // 5e0b76: push 3
        R.push(0x2); // 5e0b78: push 2
        R.push(0x6); // 5e0b7a: push 6
        R.push(0x1); // 5e0b7c: push 1
        R.push(0x1); // 5e0b7e: push 1
        R.push((R.esi >>> 0)); // 5e0b80: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0b81: call 0x68a1c0
        R.push(0x4); // 5e0b86: push 4
        R.push(0x3); // 5e0b88: push 3
        R.push(0x1); // 5e0b8a: push 1
        R.push(0x2); // 5e0b8c: push 2
        R.push((R.ebx >>> 0)); // 5e0b8e: push ebx
        R.push(0x2); // 5e0b8f: push 2
        R.push((R.esi >>> 0)); // 5e0b91: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0b92: call 0x68a1c0
        R.push(0x80); // 5e0b97: push 0x80
        R.push(0x3); // 5e0b9c: push 3
        R.push(0x2); // 5e0b9e: push 2
        R.push(0x2); // 5e0ba0: push 2
        R.push(0x1); // 5e0ba2: push 1
        R.push(0x2); // 5e0ba4: push 2
        R.push((R.esi >>> 0)); // 5e0ba6: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5e0ba7: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0bac: add esp, 0x54
        pc = 0x5e0baf; continue;
      case 0x5e0baf:
        R.eax = ((R.esi >>> 0)) | 0; // 5e0baf: mov eax, esi
        R.edi = (R.pop()) | 0; // 5e0bb1: pop edi
        R.esi = (R.pop()) | 0; // 5e0bb2: pop esi
        R.ebx = (R.pop()) | 0; // 5e0bb3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e0bb4: add esp, 0x200
        return R.ret(4); // 5e0bba: ret 0x10
      case 0x5e0bbd:
        if (!R.zf) { pc = 0x5e0c57; continue; } // 5e0bbd: jne 0x5e0c57
        pc = 0x5e0bc3; continue;
      case 0x5e0bc3:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5e0bc3: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e0bca: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e0bcc: cmp eax, ebx
        if (R.zf) { pc = 0x5e0bd2; continue; } // 5e0bce: je 0x5e0bd2
        pc = 0x5e0bd0; continue;
      case 0x5e0bd0:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5e0bd0: mov dword ptr [eax], ebx
        pc = 0x5e0bd2; continue;
      case 0x5e0bd2:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5e0bd2: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5e0bd9: mov edx, dword ptr [esp + 0x218]
        R.push(0x1a0); // 5e0be0: push 0x1a0
        R.m.w16(((R.ecx) | 0) >>> 0, 0x4); // 5e0be5: mov word ptr [ecx], 4
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0bea: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e0bed: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5e0bf2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e0bf4: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e0bf7: cmp esi, ebx
        if (!R.zf) { pc = 0x5e0c65; continue; } // 5e0bf9: jne 0x5e0c65
        pc = 0x5e0bfb; continue;
      case 0x5e0bfb:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5e0bfb: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5e0c02: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5e0c06: push eax
        R.push((R.ecx >>> 0)); // 5e0c07: push ecx
        R.push((R.ebx >>> 0)); // 5e0c08: push ebx
        R.push((R.ebx >>> 0)); // 5e0c09: push ebx
        R.push(0x9cd640); // 5e0c0a: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e0c0f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e0c14: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5e0c17: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5e0c1e: lea eax, [esp + 0xc]
        R.push(0xd6); // 5e0c22: push 0xd6
        R.push((R.edx >>> 0)); // 5e0c27: push edx
        pc = 0x5e0c28; continue;
      case 0x5e0c28:
        R.push((R.eax >>> 0)); // 5e0c28: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e0c29: call 0x90d130
        R.push((R.eax >>> 0)); // 5e0c2e: push eax
        R.push(0x9870e8); // 5e0c2f: push 0x9870e8
        R.push(0xae24d0); // 5e0c34: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e0c39: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e0c3e: push ebx
        R.push(0xae24d0); // 5e0c3f: push 0xae24d0
        R.push(0x9870e0); // 5e0c44: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e0c49: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e0c4e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e0c51: mov dword ptr [0xb67a34], ebx
        pc = 0x5e0c57; continue;
      case 0x5e0c57:
        R.edi = (R.pop()) | 0; // 5e0c57: pop edi
        R.esi = (R.pop()) | 0; // 5e0c58: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e0c59: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e0c5b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e0c5c: add esp, 0x200
        return R.ret(4); // 5e0c62: ret 0x10
      case 0x5e0c65:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0c65: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 5e0c69: push ebp
        R.push((R.ecx >>> 0)); // 5e0c6a: push ecx
        R.push(0x5); // 5e0c6b: push 5
        R.push((R.ebx >>> 0)); // 5e0c6d: push ebx
        R.push(0x6); // 5e0c6e: push 6
        R.push(0xf); // 5e0c70: push 0xf
        R.push((R.ebx >>> 0)); // 5e0c72: push ebx
        R.push((R.esi >>> 0)); // 5e0c73: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 5e0c74: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0c79: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 5e0c7d: push 1
        R.push((R.edx >>> 0)); // 5e0c7f: push edx
        R.push(0x1); // 5e0c80: push 1
        R.push(0x6); // 5e0c82: push 6
        R.push((R.ebx >>> 0)); // 5e0c84: push ebx
        R.push(0x6); // 5e0c85: push 6
        R.push(0x10); // 5e0c87: push 0x10
        R.push((R.ebx >>> 0)); // 5e0c89: push ebx
        R.push((R.esi >>> 0)); // 5e0c8a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 5e0c8b: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e0c90: add esp, 0x40
        R.ebp = (0x2) | 0; // 5e0c93: mov ebp, 2
        R.push(0x4); // 5e0c98: push 4
        R.push(0x3); // 5e0c9a: push 3
        R.push((R.ebp >>> 0)); // 5e0c9c: push ebp
        R.push(0x6); // 5e0c9d: push 6
        R.push((R.ebx >>> 0)); // 5e0c9f: push ebx
        R.push((R.ebx >>> 0)); // 5e0ca0: push ebx
        R.push((R.esi >>> 0)); // 5e0ca1: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0ca2: call 0x521f10
        R.push(0x40); // 5e0ca7: push 0x40
        R.push(0x3); // 5e0ca9: push 3
        R.push(0x1); // 5e0cab: push 1
        R.push(0x6); // 5e0cad: push 6
        R.push(0x1); // 5e0caf: push 1
        R.push((R.ebx >>> 0)); // 5e0cb1: push ebx
        R.push((R.esi >>> 0)); // 5e0cb2: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0cb3: call 0x521f10
        R.push(0x100); // 5e0cb8: push 0x100
        R.push(0x3); // 5e0cbd: push 3
        R.push(0x1); // 5e0cbf: push 1
        R.push((R.ebx >>> 0)); // 5e0cc1: push ebx
        R.push((R.ebp >>> 0)); // 5e0cc2: push ebp
        R.push((R.ebx >>> 0)); // 5e0cc3: push ebx
        R.push((R.esi >>> 0)); // 5e0cc4: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 5e0cc5: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0cca: add esp, 0x54
        R.push(0x80); // 5e0ccd: push 0x80
        R.push(0x3); // 5e0cd2: push 3
        R.push((R.ebp >>> 0)); // 5e0cd4: push ebp
        R.push((R.ebx >>> 0)); // 5e0cd5: push ebx
        R.push(0x3); // 5e0cd6: push 3
        R.push((R.ebx >>> 0)); // 5e0cd8: push ebx
        R.push((R.esi >>> 0)); // 5e0cd9: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0cda: call 0x521f10
        R.push((R.ebx >>> 0)); // 5e0cdf: push ebx
        R.push(0xffffffff); // 5e0ce0: push -1
        R.push(0xffffffff); // 5e0ce2: push -1
        R.push(0xffffffff); // 5e0ce4: push -1
        R.push(0x4); // 5e0ce6: push 4
        R.push((R.ebx >>> 0)); // 5e0ce8: push ebx
        R.push((R.esi >>> 0)); // 5e0ce9: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0cea: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 5e0cef: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0cf5: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0cf9: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x103); // 5e0cfd: mov word ptr [esi + 0xd], 0x103
        R.eax = (0x8) | 0; // 5e0d03: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 5e0d08: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e0d0c: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 5e0d10: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e0d16: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0d1a: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0d1e: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0d22: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 5e0d25: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0d29: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 5e0d2c: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 5e0d2f: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 5e0d32: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0d35: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 5e0d39: push eax
        R.push(0x1); // 5e0d3a: push 1
        R.push((R.ebx >>> 0)); // 5e0d3c: push ebx
        R.push(0x6); // 5e0d3d: push 6
        R.push(0x12); // 5e0d3f: push 0x12
        R.push(0x1); // 5e0d41: push 1
        R.push((R.esi >>> 0)); // 5e0d43: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 5e0d44: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0d49: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0d4d: add esp, 0x54
        R.push(0x1); // 5e0d50: push 1
        R.push((R.ecx >>> 0)); // 5e0d52: push ecx
        R.push(0x1); // 5e0d53: push 1
        R.push((R.ebp >>> 0)); // 5e0d55: push ebp
        R.push((R.ebx >>> 0)); // 5e0d56: push ebx
        R.push(0x6); // 5e0d57: push 6
        R.push(0x13); // 5e0d59: push 0x13
        R.push(0x1); // 5e0d5b: push 1
        R.push((R.esi >>> 0)); // 5e0d5d: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0d5e: call 0x521eb0
        R.push(0x40); // 5e0d63: push 0x40
        R.push(0x3); // 5e0d65: push 3
        R.push(0x1); // 5e0d67: push 1
        R.push((R.ebp >>> 0)); // 5e0d69: push ebp
        R.push((R.ebx >>> 0)); // 5e0d6a: push ebx
        R.push(0x1); // 5e0d6b: push 1
        R.push((R.esi >>> 0)); // 5e0d6d: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 5e0d6e: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e0d73: add esp, 0x40
        R.push(0x4); // 5e0d76: push 4
        R.push(0x3); // 5e0d78: push 3
        R.push((R.ebp >>> 0)); // 5e0d7a: push ebp
        R.push((R.ebp >>> 0)); // 5e0d7b: push ebp
        R.push(0x1); // 5e0d7c: push 1
        R.push(0x1); // 5e0d7e: push 1
        R.push((R.esi >>> 0)); // 5e0d80: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0d81: call 0x521f10
        R.push((R.ebx >>> 0)); // 5e0d86: push ebx
        R.push(0xffffffff); // 5e0d87: push -1
        R.push(0xffffffff); // 5e0d89: push -1
        R.push(0xffffffff); // 5e0d8b: push -1
        R.push((R.ebp >>> 0)); // 5e0d8d: push ebp
        R.push(0x1); // 5e0d8e: push 1
        R.push((R.esi >>> 0)); // 5e0d90: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 5e0d91: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 5e0d96: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 5e0d9c: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0da2: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x103); // 5e0da6: mov word ptr [esi + 0x75], 0x103
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 5e0dac: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 5e0db0: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5e0db9: mov word ptr [esi + 0x82], bp
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0dc0: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0dc7: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0dcb: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0dd2: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 5e0dd8: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0ddf: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 5e0de5: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5e0deb: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 5e0df1: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0df7: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 5e0dfb: push edx
        R.push(0x3); // 5e0dfc: push 3
        R.push((R.ebx >>> 0)); // 5e0dfe: push ebx
        R.push(0x6); // 5e0dff: push 6
        R.push(0x14); // 5e0e01: push 0x14
        R.push((R.ebp >>> 0)); // 5e0e03: push ebp
        R.push((R.esi >>> 0)); // 5e0e04: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 5e0e05: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0e0a: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5e0e0e: add esp, 0x54
        R.push(0x4); // 5e0e11: push 4
        R.push((R.eax >>> 0)); // 5e0e13: push eax
        R.push(0x1); // 5e0e14: push 1
        R.push(0x6); // 5e0e16: push 6
        R.push((R.ebx >>> 0)); // 5e0e18: push ebx
        R.push(0x6); // 5e0e19: push 6
        R.push(0x17); // 5e0e1b: push 0x17
        R.push((R.ebp >>> 0)); // 5e0e1d: push ebp
        R.push((R.esi >>> 0)); // 5e0e1e: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 5e0e1f: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 5e0e24: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5e0e2d: mov word ptr [esi + 0xd9], bp
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0e34: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x3); // 5e0e3b: mov word ptr [esi + 0xdd], 3
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 5e0e44: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5e0e4b: mov word ptr [esi + 0xe8], bp
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 5e0e52: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0e5b: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0e62: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0e69: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0e70: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 5e0e76: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0e7d: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 5e0e83: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 5e0e89: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 5e0e8f: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0e95: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 5e0e99: push ecx
        R.push(0x3); // 5e0e9a: push 3
        R.push((R.ebx >>> 0)); // 5e0e9c: push ebx
        R.push(0x6); // 5e0e9d: push 6
        R.push(0x14); // 5e0e9f: push 0x14
        R.push(0x3); // 5e0ea1: push 3
        R.push((R.esi >>> 0)); // 5e0ea3: push esi
        R.call(0x521e60, { n: 16, thisEcx: false, calleeClean: false }); // 5e0ea4: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e0ea9: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e0ead: add esp, 0x40
        R.edi = (0x3) | 0; // 5e0eb0: mov edi, 3
        R.push(0x80); // 5e0eb5: push 0x80
        R.push((R.edx >>> 0)); // 5e0eba: push edx
        R.push(0x1); // 5e0ebb: push 1
        R.push(0x5); // 5e0ebd: push 5
        R.push((R.ebx >>> 0)); // 5e0ebf: push ebx
        R.push(0x6); // 5e0ec0: push 6
        R.push(0x16); // 5e0ec2: push 0x16
        R.push((R.edi >>> 0)); // 5e0ec4: push edi
        R.push((R.esi >>> 0)); // 5e0ec5: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 5e0ec6: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e0ecb: add esp, 0x24
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5e0ece: mov word ptr [esi + 0x150], bp
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5e0ed5: mov word ptr [esi + 0x141], di
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5e0edc: mov word ptr [esi + 0x145], di
        R.ebp = (R.pop()) | 0; // 5e0ee3: pop ebp
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x8c); // 5e0ee4: mov word ptr [esi + 0x13f], 0x8c
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0eed: mov word ptr [esi + 0x143], bx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0xa); // 5e0ef4: mov byte ptr [esi + 0x14f], 0xa
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x1); // 5e0efb: mov word ptr [esi + 0x152], 1
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0f04: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0f0b: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e0f12: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0f19: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 5e0f1f: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0f26: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 5e0f2c: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 5e0f32: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 5e0f38: mov dword ptr [esi + 0x19c], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 5e0f3e: mov eax, esi
        R.edi = (R.pop()) | 0; // 5e0f40: pop edi
        R.esi = (R.pop()) | 0; // 5e0f41: pop esi
        R.ebx = (R.pop()) | 0; // 5e0f42: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e0f43: add esp, 0x200
        return R.ret(4); // 5e0f49: ret 0x10
      default: throw new Error(`f_5e0900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
