// 0x5c4cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4cb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4cb0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 5c4cb0: sub esp, 0x1c
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 5c4cb3: mov dword ptr [esp], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4cb7: mov cl, byte ptr [esp + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5c4cbb: cmp cl, 1
        if (!R.cL) { pc = 0x5c4cc4; continue; } // 5c4cbe: jge 0x5c4cc4
        pc = 0x5c4cc0; continue;
      case 0x5c4cc0:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c4cc0: mov cl, 1
        pc = 0x5c4ccb; continue; // 5c4cc2: jmp 0x5c4ccb
      case 0x5c4cc4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 5c4cc4: cmp cl, 0x14
        if (R.cLE) { pc = 0x5c4ccb; continue; } // 5c4cc7: jle 0x5c4ccb
        pc = 0x5c4cc9; continue;
      case 0x5c4cc9:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 5c4cc9: mov cl, 0x14
        pc = 0x5c4ccb; continue;
      case 0x5c4ccb:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c4ccb: mov eax, dword ptr [esp + 0x20]
        R.push((R.ebx >>> 0)); // 5c4ccf: push ebx
        R.push((R.ebp >>> 0)); // 5c4cd0: push ebp
        R.push((R.esi >>> 0)); // 5c4cd1: push esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c4cd2: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4cd4: mov esi, dword ptr [0xae23b4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4cda: add esi, eax
        R.push((R.edi >>> 0)); // 5c4cdc: push edi
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c4cdd: lea edx, [eax + eax*8]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c4ce0: mov edi, dword ptr [esp + 0x34]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c4ce4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4ce7: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c4ce9: xor eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c4ceb: mov dword ptr [esp + 0x14], eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c4cef: mov byte ptr [esp + 0x18], al
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 5c4cf3: mov dword ptr [esp + 0x1a], eax
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 5c4cf7: mov dword ptr [esp + 0x1e], eax
        R.ebx = (((R.esi + R.edx * 4) | 0)) | 0; // 5c4cfb: lea ebx, [esi + edx*4]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c4cfe: mov esi, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.eax >>> 0)); // 5c4d02: mov dword ptr [esp + 0x22], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 5c4d06: mov dword ptr [esp + 0x3c], ebx
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c4d0a: mov byte ptr [esp + 0x19], cl
        R.m.w32(((R.esp + 0x26) | 0) >>> 0, (R.eax >>> 0)); // 5c4d0e: mov dword ptr [esp + 0x26], eax
        pc = 0x5c4d12; continue;
      case 0x5c4d12:
        R.push(0x5c5270); // 5c4d12: push 0x5c5270
        R.push(0x16); // 5c4d17: push 0x16
        R.push((R.esi >>> 0)); // 5c4d19: push esi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c4d1a: lea ecx, [esp + 0x20]
        R.push((R.edi >>> 0)); // 5c4d1e: push edi
        R.push((R.ecx >>> 0)); // 5c4d1f: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c4d20: call 0x946464
        R.ebp = ((R.eax >>> 0)) | 0; // 5c4d25: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4d27: mov al, byte ptr [esp + 0x2d]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c4d2b: add esp, 0x14
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5c4d2e: cmp al, 0x14
        if (R.cL) { pc = 0x5c4d34; continue; } // 5c4d30: jl 0x5c4d34
        pc = 0x5c4d32; continue;
      case 0x5c4d32:
        R.ebp = ((R.edi >>> 0)) | 0; // 5c4d32: mov ebp, edi
        pc = 0x5c4d34; continue;
      case 0x5c4d34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4d34: mov cl, byte ptr [esp + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4d38: inc cl
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5c4d3a: test ebp, ebp
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c4d3c: mov byte ptr [esp + 0x19], cl
        if (R.zf) { pc = 0x5c4d12; continue; } // 5c4d40: je 0x5c4d12
        pc = 0x5c4d42; continue;
      case 0x5c4d42:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 5c4d42: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 5c4d45: lea eax, [esi + edx*2]
        R.edi = (((R.edi + R.eax * 2 + -0x16) | 0)) | 0; // 5c4d48: lea edi, [edi + eax*2 - 0x16]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 5c4d4c: cmp ebp, edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 5c4d4e: mov dword ptr [esp + 0x38], edi
        if (!R.cf) { pc = 0x5c501d; continue; } // 5c4d52: jae 0x5c501d
        pc = 0x5c4d58; continue;
      case 0x5c4d58:
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4d58: mov edi, dword ptr [0xae23b4]
        pc = 0x5c4d5e; continue;
      case 0x5c4d5e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c4d5e: mov ecx, dword ptr [ebp]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c4d61: lea edx, [ecx + ecx*8]
        R.eax = (((R.edi + R.ecx) | 0)) | 0; // 5c4d64: lea eax, [edi + ecx]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c4d67: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c4d6a: add edx, ecx
        R.esi = (((R.eax + R.edx * 4) | 0)) | 0; // 5c4d6c: lea esi, [eax + edx*4]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5c4d6f: cmp ebx, esi
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4d71: je 0x5c500e
        pc = 0x5c4d77; continue;
      case 0x5c4d77:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c4d77: xor dl, dl
        pc = 0x5c4d79; continue;
      case 0x5c4d79:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5c4d79: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4d7d: test eax, eax
        if (R.zf) { pc = 0x5c4d97; continue; } // 5c4d7f: je 0x5c4d97
        pc = 0x5c4d81; continue;
      case 0x5c4d81:
        R.ebx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c4d81: movsx ebx, dl
        R.eax = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 5c4d84: mov eax, dword ptr [eax + ebx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4d87: test eax, eax
        if (R.zf) { pc = 0x5c4d93; continue; } // 5c4d89: je 0x5c4d93
        pc = 0x5c4d8b; continue;
      case 0x5c4d8b:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5c4d8b: cmp ecx, dword ptr [eax]
        if (R.zf) { pc = 0x5c500a; continue; } // 5c4d8d: je 0x5c500a
        pc = 0x5c4d93; continue;
      case 0x5c4d93:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c4d93: mov ebx, dword ptr [esp + 0x3c]
        pc = 0x5c4d97; continue;
      case 0x5c4d97:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4d97: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 5c4d99: cmp dl, 4
        if (R.cL) { pc = 0x5c4d79; continue; } // 5c4d9c: jl 0x5c4d79
        pc = 0x5c4d9e; continue;
      case 0x5c4d9e:
        R.eax = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5c4d9e: mov eax, dword ptr [ebp + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4da1: test eax, eax
        if (R.zf) { pc = 0x5c4dd7; continue; } // 5c4da3: je 0x5c4dd7
        pc = 0x5c4da5; continue;
      case 0x5c4da5:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c4da5: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c4da8: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5c4dab: mov ecx, dword ptr [ebp + 0xa]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c4dae: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4db3: test eax, eax
        if (R.zf) { pc = 0x5c4dd1; continue; } // 5c4db5: je 0x5c4dd1
        pc = 0x5c4db7; continue;
      case 0x5c4db7:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c4db7: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c4db9: mov eax, dword ptr [esp + 0x30]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5c4dbd: cmp edx, dword ptr [eax]
        if (R.zf) { pc = 0x5c5002; continue; } // 5c4dbf: je 0x5c5002
        pc = 0x5c4dc5; continue;
      case 0x5c4dc5:
        R.ecx = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5c4dc5: mov ecx, dword ptr [ebp + 0xa]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c4dc8: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4dcd: test eax, eax
        if (!R.zf) { pc = 0x5c4db7; continue; } // 5c4dcf: jne 0x5c4db7
        pc = 0x5c4dd1; continue;
      case 0x5c4dd1:
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4dd1: mov edi, dword ptr [0xae23b4]
        pc = 0x5c4dd7; continue;
      case 0x5c4dd7:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c4dd7: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c4ddb: xor ecx, ecx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c4ddd: movsx eax, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x34e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4de4: mov cx, word ptr [edx + 0x34e8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c4deb: cmp eax, ecx
        if (!R.zf) { pc = 0x5c4e02; continue; } // 5c4ded: jne 0x5c4e02
        pc = 0x5c4def; continue;
      case 0x5c4def:
        R.ecx = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 5c4def: mov ecx, dword ptr [esi + 0x1db]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 5c4df5: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c4dfa: cmp ecx, eax
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4dfc: je 0x5c500e
        pc = 0x5c4e02; continue;
      case 0x5c4e02:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4e02: mov cx, word ptr [ebp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5c4e06: cmp cx, -1
        if (R.zf) { pc = 0x5c4e2e; continue; } // 5c4e0a: je 0x5c4e2e
        pc = 0x5c4e0c; continue;
      case 0x5c4e0c:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c4e0c: mov edx, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4e10: mov ax, word ptr [edx + 0xe]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5c4e14: cmp ax, 0xffff
        if (R.zf) { pc = 0x5c4e2e; continue; } // 5c4e18: je 0x5c4e2e
        pc = 0x5c4e1a; continue;
      case 0x5c4e1a:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x10) | 0) >>> 0), 16); // 5c4e1a: cmp cx, word ptr [edx + 0x10]
        if (!R.cLE) { pc = 0x5c500e; continue; } // 5c4e1e: jg 0x5c500e
        pc = 0x5c4e24; continue;
      case 0x5c4e24:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x10) | 0) >>> 0), 16); // 5c4e24: cmp ax, word ptr [ebp + 0x10]
        if (!R.cLE) { pc = 0x5c500e; continue; } // 5c4e28: jg 0x5c500e
        pc = 0x5c4e2e; continue;
      case 0x5c4e2e:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xb3) | 0) >>> 0), 32); // 5c4e2e: cmp ebx, dword ptr [esi + 0xb3]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e34: je 0x5c500e
        pc = 0x5c4e3a; continue;
      case 0x5c4e3a:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0xb3) | 0) >>> 0), 32); // 5c4e3a: cmp esi, dword ptr [ebx + 0xb3]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e40: je 0x5c500e
        pc = 0x5c4e46; continue;
      case 0x5c4e46:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xb7) | 0) >>> 0), 32); // 5c4e46: cmp ebx, dword ptr [esi + 0xb7]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e4c: je 0x5c500e
        pc = 0x5c4e52; continue;
      case 0x5c4e52:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0xb7) | 0) >>> 0), 32); // 5c4e52: cmp esi, dword ptr [ebx + 0xb7]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e58: je 0x5c500e
        pc = 0x5c4e5e; continue;
      case 0x5c4e5e:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xbb) | 0) >>> 0), 32); // 5c4e5e: cmp ebx, dword ptr [esi + 0xbb]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e64: je 0x5c500e
        pc = 0x5c4e6a; continue;
      case 0x5c4e6a:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0xbb) | 0) >>> 0), 32); // 5c4e6a: cmp esi, dword ptr [ebx + 0xbb]
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4e70: je 0x5c500e
        pc = 0x5c4e76; continue;
      case 0x5c4e76:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5c4e76: mov ecx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 5c4e79: mov eax, dword ptr [ebx + 0x53]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x110) | 0) >>> 0), 32); // 5c4e7c: cmp eax, dword ptr [ecx + 0x110]
        if (R.zf) { pc = 0x5c4eac; continue; } // 5c4e82: je 0x5c4eac
        pc = 0x5c4e84; continue;
      case 0x5c4e84:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x110) | 0) >>> 0), 32); // 5c4e84: cmp ecx, dword ptr [eax + 0x110]
        if (R.zf) { pc = 0x5c4eac; continue; } // 5c4e8a: je 0x5c4eac
        pc = 0x5c4e8c; continue;
      case 0x5c4e8c:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x114) | 0) >>> 0), 32); // 5c4e8c: cmp eax, dword ptr [ecx + 0x114]
        if (R.zf) { pc = 0x5c4eac; continue; } // 5c4e92: je 0x5c4eac
        pc = 0x5c4e94; continue;
      case 0x5c4e94:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x114) | 0) >>> 0), 32); // 5c4e94: cmp ecx, dword ptr [eax + 0x114]
        if (R.zf) { pc = 0x5c4eac; continue; } // 5c4e9a: je 0x5c4eac
        pc = 0x5c4e9c; continue;
      case 0x5c4e9c:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x118) | 0) >>> 0), 32); // 5c4e9c: cmp eax, dword ptr [ecx + 0x118]
        if (R.zf) { pc = 0x5c4eac; continue; } // 5c4ea2: je 0x5c4eac
        pc = 0x5c4ea4; continue;
      case 0x5c4ea4:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x118) | 0) >>> 0), 32); // 5c4ea4: cmp ecx, dword ptr [eax + 0x118]
        if (!R.zf) { pc = 0x5c4ec4; continue; } // 5c4eaa: jne 0x5c4ec4
        pc = 0x5c4eac; continue;
      case 0x5c4eac:
        R.push(0x2); // 5c4eac: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4eae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4eb3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4eb6: test eax, eax
        if (R.zf) { pc = 0x5c5002; continue; } // 5c4eb8: je 0x5c5002
        pc = 0x5c4ebe; continue;
      case 0x5c4ebe:
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4ebe: mov edi, dword ptr [0xae23b4]
        pc = 0x5c4ec4; continue;
      case 0x5c4ec4:
        R.edx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 5c4ec4: mov edx, dword ptr [ebx + 0x57]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 5c4ec7: mov eax, dword ptr [esi + 0x57]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c4eca: cmp edx, eax
        if (R.zf) { pc = 0x5c500e; continue; } // 5c4ecc: je 0x5c500e
        pc = 0x5c4ed2; continue;
      case 0x5c4ed2:
        R.push(0x3); // 5c4ed2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4ed4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4ed9: mov cl, byte ptr [ebp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5c4edc: add al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4ede: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c4ee1: cmp cl, al
        if (!R.cLE) { pc = 0x5c5002; continue; } // 5c4ee3: jg 0x5c5002
        pc = 0x5c4ee9; continue;
      case 0x5c4ee9:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c4ee9: mov esi, dword ptr [esp + 0x30]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4eed: mov edi, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c4ef3: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c4ef5: lea ecx, [eax + eax*8]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 5c4ef8: lea edx, [edi + eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c4efb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4efe: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c4f00: lea eax, [edx + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4f03: mov cx, word ptr [edx + ecx*4 + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f40, 16); // 5c4f0b: cmp cx, 0x1f40
        if (!R.cL) { pc = 0x5c4f45; continue; } // 5c4f10: jge 0x5c4f45
        pc = 0x5c4f12; continue;
      case 0x5c4f12:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1770, 16); // 5c4f12: cmp cx, 0x1770
        if (!R.cL) { pc = 0x5c4f45; continue; } // 5c4f17: jge 0x5c4f45
        pc = 0x5c4f19; continue;
      case 0x5c4f19:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfa0, 16); // 5c4f19: cmp cx, 0xfa0
        if (!R.cL) { pc = 0x5c4f45; continue; } // 5c4f1e: jge 0x5c4f45
        pc = 0x5c4f20; continue;
      case 0x5c4f20:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7d0, 16); // 5c4f20: cmp cx, 0x7d0
        if (!R.cL) { pc = 0x5c4f45; continue; } // 5c4f25: jge 0x5c4f45
        pc = 0x5c4f27; continue;
      case 0x5c4f27:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c4f27: mov ecx, dword ptr [ebp]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c4f2a: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c4f2d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c4f30: add edx, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c4f32: add ecx, edi
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 5c4f34: mov edx, dword ptr [ecx + edx*4 + 0x53]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c4f38: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5c4f3b: cmp edx, ecx
        if (!R.zf) { pc = 0x5c500e; continue; } // 5c4f3d: jne 0x5c500e
        pc = 0x5c4f43; continue;
      case 0x5c4f43:
        pc = 0x5c4fb5; continue; // 5c4f43: jmp 0x5c4fb5
      case 0x5c4f45:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4f45: mov cx, word ptr [eax + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f40, 16); // 5c4f4c: cmp cx, 0x1f40
        if (!R.cL) { pc = 0x5c4f8c; continue; } // 5c4f51: jge 0x5c4f8c
        pc = 0x5c4f53; continue;
      case 0x5c4f53:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1770, 16); // 5c4f53: cmp cx, 0x1770
        if (!R.cL) { pc = 0x5c4f8c; continue; } // 5c4f58: jge 0x5c4f8c
        pc = 0x5c4f5a; continue;
      case 0x5c4f5a:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfa0, 16); // 5c4f5a: cmp cx, 0xfa0
        if (!R.cL) { pc = 0x5c4f8c; continue; } // 5c4f5f: jge 0x5c4f8c
        pc = 0x5c4f61; continue;
      case 0x5c4f61:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7d0, 16); // 5c4f61: cmp cx, 0x7d0
        if (R.cL) { pc = 0x5c4f8c; continue; } // 5c4f66: jl 0x5c4f8c
        pc = 0x5c4f68; continue;
      case 0x5c4f68:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c4f68: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c4f6b: mov eax, dword ptr [eax + 0x53]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c4f6e: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c4f71: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c4f74: add edx, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c4f76: add ecx, edi
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 5c4f78: mov edx, dword ptr [ecx + edx*4 + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4f7c: mov cl, byte ptr [edx + 0x75]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4f7f: mov dl, byte ptr [eax + 0x75]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5c4f82: cmp cl, dl
        if (!R.zf) { pc = 0x5c500e; continue; } // 5c4f84: jne 0x5c500e
        pc = 0x5c4f8a; continue;
      case 0x5c4f8a:
        pc = 0x5c4fb5; continue; // 5c4f8a: jmp 0x5c4fb5
      case 0x5c4f8c:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1f40, 16); // 5c4f8c: cmp word ptr [eax + 0x80], 0x1f40
        if (!R.cL) { pc = 0x5c4fb5; continue; } // 5c4f95: jge 0x5c4fb5
        pc = 0x5c4f97; continue;
      case 0x5c4f97:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c4f97: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c4f9a: mov eax, dword ptr [eax + 0x53]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c4f9d: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c4fa0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c4fa3: add edx, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c4fa5: add ecx, edi
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 5c4fa7: mov edx, dword ptr [ecx + edx*4 + 0x53]
        R.ecx = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 5c4fab: mov ecx, dword ptr [edx + 0x71]
        R.edx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5c4fae: mov edx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5c4fb1: cmp ecx, edx
        if (!R.zf) { pc = 0x5c500e; continue; } // 5c4fb3: jne 0x5c500e
        pc = 0x5c4fb5; continue;
      case 0x5c4fb5:
        R.push(0x2); // 5c4fb5: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4fb7: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c4fbc: movsx edx, byte ptr [esi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4fc0: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c4fc3: cmp edx, eax
        if (R.cLE) { pc = 0x5c4ff3; continue; } // 5c4fc5: jle 0x5c4ff3
        pc = 0x5c4fc7; continue;
      case 0x5c4fc7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c4fc7: mov eax, dword ptr [esi]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4fc9: mov edi, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c4fcf: lea ecx, [eax + eax*8]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 5c4fd2: lea edx, [edi + eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c4fd5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4fd8: add ecx, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c4fda: mov eax, dword ptr [ebp]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5c4fdd: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5c4fe0: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4fe3: add esi, eax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5c4fe5: add eax, edi
        R.eax = (R.m.u32(((R.eax + R.esi * 4 + 0x53) | 0) >>> 0)) | 0; // 5c4fe7: mov eax, dword ptr [eax + esi*4 + 0x53]
        R.esi = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 5c4feb: mov esi, dword ptr [edx + ecx*4 + 0x53]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5c4fef: cmp eax, esi
        if (!R.zf) { pc = 0x5c500e; continue; } // 5c4ff1: jne 0x5c500e
        pc = 0x5c4ff3; continue;
      case 0x5c4ff3:
        R.push(0x5); // 5c4ff3: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4ff5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4ffa: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 5c4ffd: cmp eax, 1
        if (R.zf) { pc = 0x5c5029; continue; } // 5c5000: je 0x5c5029
        pc = 0x5c5002; continue;
      case 0x5c5002:
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c5002: mov edi, dword ptr [0xae23b4]
        pc = 0x5c500e; continue; // 5c5008: jmp 0x5c500e
      case 0x5c500a:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c500a: mov ebx, dword ptr [esp + 0x3c]
        pc = 0x5c500e; continue;
      case 0x5c500e:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c500e: mov eax, dword ptr [esp + 0x38]
        R.ebp = (R.add((R.ebp >>> 0), 0x16, 32)) | 0; // 5c5012: add ebp, 0x16
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5c5015: cmp ebp, eax
        if (R.cf) { pc = 0x5c4d5e; continue; } // 5c5017: jb 0x5c4d5e
        pc = 0x5c501d; continue;
      case 0x5c501d:
        R.edi = (R.pop()) | 0; // 5c501d: pop edi
        R.esi = (R.pop()) | 0; // 5c501e: pop esi
        R.ebp = (R.pop()) | 0; // 5c501f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5020: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5c5022: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5c5023: add esp, 0x1c
        return R.ret(5); // 5c5026: ret 0x14
      case 0x5c5029:
        R.edi = (R.pop()) | 0; // 5c5029: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 5c502a: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5c502c: pop esi
        R.ebp = (R.pop()) | 0; // 5c502d: pop ebp
        R.ebx = (R.pop()) | 0; // 5c502e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5c502f: add esp, 0x1c
        return R.ret(5); // 5c5032: ret 0x14
      default: throw new Error(`f_5c4cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
