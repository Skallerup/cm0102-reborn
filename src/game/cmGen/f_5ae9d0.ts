// 0x5ae9d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 5aa680=2tc, 5aac70=3tc, 5abc30=1tc, 5acbe0=9tc, 5ad780=3tc, 5c6710=1tc, 68d020=0t, 68d040=73t, 68d080=0t, 68d1b0=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ae9d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ae9d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ae9d0:
        R.push(0xffffffff); // 5ae9d0: push -1
        R.push(0x959846); // 5ae9d2: push 0x959846
        R.eax = (0) | 0; // 5ae9d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ae9dd: push eax
        /* fs */ // 5ae9de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x118, 32)) | 0; // 5ae9e5: sub esp, 0x118
        R.push((R.ebx >>> 0)); // 5ae9eb: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 5ae9ec: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 5ae9ee: push ebp
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5ae9ef: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ae9f3: call 0x54a110
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ae9f8: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x128) | 0) >>> 0, 0x0); // 5ae9fc: mov dword ptr [esp + 0x128], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5aea07: call 0x68d020
        R.ebp = (R.m.u32(((R.esp + 0x130) | 0) >>> 0)) | 0; // 5aea0c: mov ebp, dword ptr [esp + 0x130]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aea13: mov ecx, dword ptr [0xae2c74]
        R.m.w8(((R.esp + 0x128) | 0) >>> 0, 0x1); // 5aea19: mov byte ptr [esp + 0x128], 1
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aea21: mov eax, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 5aea24: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5aea25: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aea2a: test eax, eax
        if (R.zf) { pc = 0x5aea44; continue; } // 5aea2c: je 0x5aea44
        pc = 0x5aea2e; continue;
      case 0x5aea2e:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aea2e: lea ecx, [esp + 0x1c]
        R.m.w8(((R.esp + 0x128) | 0) >>> 0, 0x0); // 5aea32: mov byte ptr [esp + 0x128], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aea3a: call 0x68d040
        pc = 0x5aee1d; continue; // 5aea3f: jmp 0x5aee1d
      case 0x5aea44:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5aea44: xor al, al
        R.push((R.esi >>> 0)); // 5aea46: push esi
        R.push((R.edi >>> 0)); // 5aea47: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aea48: mov byte ptr [esp + 0x13], al
        pc = 0x5aea4c; continue;
      case 0x5aea4c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aea4c: test al, al
        if (!R.zf) { pc = 0x5aea59; continue; } // 5aea4e: jne 0x5aea59
        pc = 0x5aea50; continue;
      case 0x5aea50:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5aea50: mov ecx, dword ptr [ebp + 0x1c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5aea53: mov dword ptr [esp + 0x20], ecx
        pc = 0x5aea60; continue; // 5aea57: jmp 0x5aea60
      case 0x5aea59:
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 5aea59: mov edx, dword ptr [ebp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5aea5c: mov dword ptr [esp + 0x20], edx
        pc = 0x5aea60; continue;
      case 0x5aea60:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aea60: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5aea64: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aea67: test eax, eax
        if (R.zf) { pc = 0x5aedf8; continue; } // 5aea69: je 0x5aedf8
        pc = 0x5aea6f; continue;
      case 0x5aea6f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aea6f: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5aea75: test cl, cl
        if (R.zf) { pc = 0x5aedf8; continue; } // 5aea77: je 0x5aedf8
        pc = 0x5aea7d; continue;
      case 0x5aea7d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aea7d: mov ax, word ptr [ebp + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aea81: mov cx, word ptr [ebp + 0x2a]
        R.push((R.eax >>> 0)); // 5aea85: push eax
        R.push((R.ecx >>> 0)); // 5aea86: push ecx
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5aea87: lea ecx, [esp + 0x128]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5aea8e: call 0x549ef0
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5aea93: lea edx, [esp + 0x100]
        R.push(0x2); // 5aea9a: push 2
        R.push((R.edx >>> 0)); // 5aea9c: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5aea9d: mov ecx, eax
        R.m.w8(((R.esp + 0x138) | 0) >>> 0, 0x2); // 5aea9f: mov byte ptr [esp + 0x138], 2
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5aeaa7: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5aeaac: push eax
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 5aeaad: lea eax, [esp + 0x114]
        R.push((R.eax >>> 0)); // 5aeab4: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aeab5: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5aeab9: call 0x417c10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aeabe: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x1); // 5aeac2: mov byte ptr [esp + 0x130], 1
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 5aeaca: call 0x68d080
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5aeacf: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 5aead1: mov eax, dword ptr [esp + 0x16]
        R.push(0x1); // 5aead5: push 1
        R.push(0xfffffffe); // 5aead7: push -2
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5aead9: lea ecx, [esp + 0x2c]
        R.push(0xffffffff); // 5aeadd: push -1
        R.push((R.ecx >>> 0)); // 5aeadf: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5aeae0: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 5aeae4: push edx
        R.push((R.eax >>> 0)); // 5aeae5: push eax
        R.push((R.ecx >>> 0)); // 5aeae6: push ecx
        R.push((R.eax >>> 0)); // 5aeae7: push eax
        R.push((R.ecx >>> 0)); // 5aeae8: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aeae9: mov ecx, ebx
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5aeaeb: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5aeaf0: test ax, ax
        if (R.zf) { pc = 0x5aec3e; continue; } // 5aeaf3: je 0x5aec3e
        pc = 0x5aeaf9; continue;
      case 0x5aeaf9:
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 5aeaf9: mov eax, dword ptr [esp + 0x26]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aeafd: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.eax >>> 0)); // 5aeb01: mov dword ptr [esp + 0x2e], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aeb05: call 0x68d1b0
        R.ecx = (0x13) | 0; // 5aeb0a: mov ecx, 0x13
        R.esi = ((R.eax >>> 0)) | 0; // 5aeb0f: mov esi, eax
        R.edi = (((R.esp + 0x88) | 0)) | 0; // 5aeb11: lea edi, [esp + 0x88]
        R.str('rep movsd'); // 5aeb18: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5aeb1a: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5aeb1c: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (0x13) | 0; // 5aeb1d: mov ecx, 0x13
        R.esi = (((R.esp + 0x88) | 0)) | 0; // 5aeb22: lea esi, [esp + 0x88]
        R.edi = (((R.esp + 0x38) | 0)) | 0; // 5aeb29: lea edi, [esp + 0x38]
        R.str('rep movsd'); // 5aeb2d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5aeb2f: mov ecx, dword ptr [esp + 0x9c]
        R.str('movsw'); // 5aeb36: movsw word ptr es:[edi], word ptr [esi]
        R.push((R.ecx >>> 0)); // 5aeb38: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aeb39: mov ecx, dword ptr [0xae2c74]
        R.str('movsb'); // 5aeb3f: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5aeb40: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aeb45: test eax, eax
        if (!R.zf) { pc = 0x5aec3e; continue; } // 5aeb47: jne 0x5aec3e
        pc = 0x5aeb4d; continue;
      case 0x5aeb4d:
        R.sub(R.m.u8(((R.esp + 0x7b) | 0) >>> 0), 0xff, 8); // 5aeb4d: cmp byte ptr [esp + 0x7b], 0xff
        if (!R.zf) { pc = 0x5aec3e; continue; } // 5aeb52: jne 0x5aec3e
        pc = 0x5aeb58; continue;
      case 0x5aeb58:
        R.edx = (((R.esp + 0xd8) | 0)) | 0; // 5aeb58: lea edx, [esp + 0xd8]
        R.push(0x1); // 5aeb5f: push 1
        R.push((R.edx >>> 0)); // 5aeb61: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aeb62: lea ecx, [esp + 0x1c]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5aeb66: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5aeb6b: push eax
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 5aeb6c: lea eax, [esp + 0xec]
        R.push((R.eax >>> 0)); // 5aeb73: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aeb74: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5aeb78: call 0x417c10
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aeb7d: mov cx, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aeb82: mov dx, word ptr [esp + 0x16]
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5aeb87: mov word ptr [esp + 0x62], cx
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5aeb8c: lea eax, [esp + 0x34]
        R.push(0x0); // 5aeb90: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5aeb92: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5aeb96: push eax
        R.push((R.ecx >>> 0)); // 5aeb97: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aeb98: mov ecx, ebx
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5aeb9a: mov word ptr [esp + 0x6c], dx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5aeb9f: mov dword ptr [esp + 0x28], 0
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5aeba7: call 0x5ad780
        R.ebp = ((R.eax >>> 0)) | 0; // 5aebac: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aebae: test ebp, ebp
        if (R.zf) { pc = 0x5aec04; continue; } // 5aebb0: je 0x5aec04
        pc = 0x5aebb2; continue;
      case 0x5aebb2:
        R.edx = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 5aebb2: mov edx, dword ptr [ebp + 2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aebb5: mov ecx, ebp
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5aebb7: mov dword ptr [ebp + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aebba: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aebbf: test eax, eax
        if (R.zf) { pc = 0x5aebec; continue; } // 5aebc1: je 0x5aebec
        pc = 0x5aebc3; continue;
      case 0x5aebc3:
        R.edi = ((R.eax >>> 0)) | 0; // 5aebc3: mov edi, eax
        R.ecx = (0x4f) | 0; // 5aebc5: mov ecx, 0x4f
        R.esi = (((R.esp + 0x88) | 0)) | 0; // 5aebca: lea esi, [esp + 0x88]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aebd1: xor eax, eax
        R.str('repe cmpsb'); // 5aebd3: repe cmpsb byte ptr [esi], byte ptr es:[edi]
        if (!R.zf) { pc = 0x5aebe4; continue; } // 5aebd5: jne 0x5aebe4
        pc = 0x5aebd7; continue;
      case 0x5aebd7:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aebd7: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aebd9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aebde: test eax, eax
        if (!R.zf) { pc = 0x5aebc3; continue; } // 5aebe0: jne 0x5aebc3
        pc = 0x5aebe2; continue;
      case 0x5aebe2:
        pc = 0x5aebec; continue; // 5aebe2: jmp 0x5aebec
      case 0x5aebe4:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 5aebe4: mov dword ptr [esp + 0x1c], 1
        pc = 0x5aebec; continue;
      case 0x5aebec:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aebec: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aebee: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aebf3: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aebf4: call 0x944c94
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aebf9: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aebfd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aec00: test eax, eax
        if (!R.zf) { pc = 0x5aec37; continue; } // 5aec02: jne 0x5aec37
        pc = 0x5aec04; continue;
      case 0x5aec04:
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 5aec04: lea ecx, [esp + 0x88]
        R.push((R.ecx >>> 0)); // 5aec0b: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aec0c: mov ecx, ebx
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5aec0e: call 0x5abc30
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5aec13: lea edx, [esp + 0x38]
        R.push(0x0); // 5aec17: push 0
        R.push((R.edx >>> 0)); // 5aec19: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aec1a: mov ecx, ebx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5aec1c: call 0x5aa680
        R.eax = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 5aec21: mov eax, dword ptr [esp + 0x138]
        R.push(0x0); // 5aec28: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5aec2a: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5aec2e: push eax
        R.push((R.ecx >>> 0)); // 5aec2f: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aec30: mov ecx, ebx
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5aec32: call 0x5aac70
        pc = 0x5aec37; continue;
      case 0x5aec37:
        R.ebp = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 5aec37: mov ebp, dword ptr [esp + 0x138]
        pc = 0x5aec3e; continue;
      case 0x5aec3e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aec3e: mov dx, word ptr [ebp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aec42: mov ax, word ptr [ebp + 0x2a]
        R.push((R.edx >>> 0)); // 5aec46: push edx
        R.push((R.eax >>> 0)); // 5aec47: push eax
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5aec48: lea ecx, [esp + 0x110]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5aec4f: call 0x549ef0
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 5aec54: lea ecx, [esp + 0xf8]
        R.push(0x2); // 5aec5b: push 2
        R.push((R.ecx >>> 0)); // 5aec5d: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5aec5e: mov ecx, eax
        R.m.w8(((R.esp + 0x138) | 0) >>> 0, 0x3); // 5aec60: mov byte ptr [esp + 0x138], 3
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5aec68: call 0x54c5b0
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 5aec6d: lea edx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 5aec74: push eax
        R.push((R.edx >>> 0)); // 5aec75: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aec76: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5aec7a: call 0x417c10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aec7f: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x1); // 5aec83: mov byte ptr [esp + 0x130], 1
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 5aec8b: call 0x68d080
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aec90: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 5aec94: push 1
        R.push(0xfffffffe); // 5aec96: push -2
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5aec98: lea eax, [esp + 0x2c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aec9c: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5aec9e: mov ecx, dword ptr [esp + 0x1c]
        R.push(0xffffffff); // 5aeca2: push -1
        R.push((R.eax >>> 0)); // 5aeca4: push eax
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 5aeca5: mov eax, dword ptr [esp + 0x26]
        R.push((R.edx >>> 0)); // 5aeca9: push edx
        R.push((R.eax >>> 0)); // 5aecaa: push eax
        R.push((R.ecx >>> 0)); // 5aecab: push ecx
        R.push((R.eax >>> 0)); // 5aecac: push eax
        R.push((R.ecx >>> 0)); // 5aecad: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aecae: mov ecx, ebx
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5aecb0: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5aecb5: test ax, ax
        if (R.zf) { pc = 0x5aedf8; continue; } // 5aecb8: je 0x5aedf8
        pc = 0x5aecbe; continue;
      case 0x5aecbe:
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 5aecbe: mov eax, dword ptr [esp + 0x26]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aecc2: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.eax >>> 0)); // 5aecc6: mov dword ptr [esp + 0x2e], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aecca: call 0x68d1b0
        R.ecx = (0x13) | 0; // 5aeccf: mov ecx, 0x13
        R.esi = ((R.eax >>> 0)) | 0; // 5aecd4: mov esi, eax
        R.edi = (((R.esp + 0x88) | 0)) | 0; // 5aecd6: lea edi, [esp + 0x88]
        R.str('rep movsd'); // 5aecdd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5aecdf: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5aece1: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (0x13) | 0; // 5aece2: mov ecx, 0x13
        R.esi = (((R.esp + 0x88) | 0)) | 0; // 5aece7: lea esi, [esp + 0x88]
        R.edi = (((R.esp + 0x38) | 0)) | 0; // 5aecee: lea edi, [esp + 0x38]
        R.str('rep movsd'); // 5aecf2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5aecf4: mov ecx, dword ptr [esp + 0x9c]
        R.str('movsw'); // 5aecfb: movsw word ptr es:[edi], word ptr [esi]
        R.push((R.ecx >>> 0)); // 5aecfd: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aecfe: mov ecx, dword ptr [0xae2c74]
        R.str('movsb'); // 5aed04: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5aed05: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aed0a: test eax, eax
        if (!R.zf) { pc = 0x5aedf8; continue; } // 5aed0c: jne 0x5aedf8
        pc = 0x5aed12; continue;
      case 0x5aed12:
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 5aed12: lea edx, [esp + 0xe0]
        R.push(0x1); // 5aed19: push 1
        R.push((R.edx >>> 0)); // 5aed1b: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aed1c: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5aed20: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5aed25: push eax
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 5aed26: lea eax, [esp + 0xf4]
        R.push((R.eax >>> 0)); // 5aed2d: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aed2e: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5aed32: call 0x417c10
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aed37: mov cx, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aed3c: mov dx, word ptr [esp + 0x16]
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5aed41: mov word ptr [esp + 0x62], cx
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5aed46: lea eax, [esp + 0x34]
        R.push(0x0); // 5aed4a: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5aed4c: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5aed50: push eax
        R.push((R.ecx >>> 0)); // 5aed51: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aed52: mov ecx, ebx
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5aed54: mov word ptr [esp + 0x6c], dx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5aed59: mov dword ptr [esp + 0x28], 0
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5aed61: call 0x5ad780
        R.ebp = ((R.eax >>> 0)) | 0; // 5aed66: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aed68: test ebp, ebp
        if (R.zf) { pc = 0x5aedbe; continue; } // 5aed6a: je 0x5aedbe
        pc = 0x5aed6c; continue;
      case 0x5aed6c:
        R.edx = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 5aed6c: mov edx, dword ptr [ebp + 2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aed6f: mov ecx, ebp
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5aed71: mov dword ptr [ebp + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aed74: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aed79: test eax, eax
        if (R.zf) { pc = 0x5aeda6; continue; } // 5aed7b: je 0x5aeda6
        pc = 0x5aed7d; continue;
      case 0x5aed7d:
        R.edi = ((R.eax >>> 0)) | 0; // 5aed7d: mov edi, eax
        R.ecx = (0x4f) | 0; // 5aed7f: mov ecx, 0x4f
        R.esi = (((R.esp + 0x88) | 0)) | 0; // 5aed84: lea esi, [esp + 0x88]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aed8b: xor eax, eax
        R.str('repe cmpsb'); // 5aed8d: repe cmpsb byte ptr [esi], byte ptr es:[edi]
        if (!R.zf) { pc = 0x5aed9e; continue; } // 5aed8f: jne 0x5aed9e
        pc = 0x5aed91; continue;
      case 0x5aed91:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aed91: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aed93: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aed98: test eax, eax
        if (!R.zf) { pc = 0x5aed7d; continue; } // 5aed9a: jne 0x5aed7d
        pc = 0x5aed9c; continue;
      case 0x5aed9c:
        pc = 0x5aeda6; continue; // 5aed9c: jmp 0x5aeda6
      case 0x5aed9e:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 5aed9e: mov dword ptr [esp + 0x1c], 1
        pc = 0x5aeda6; continue;
      case 0x5aeda6:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aeda6: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aeda8: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aedad: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aedae: call 0x944c94
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aedb3: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aedb7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aedba: test eax, eax
        if (!R.zf) { pc = 0x5aedf1; continue; } // 5aedbc: jne 0x5aedf1
        pc = 0x5aedbe; continue;
      case 0x5aedbe:
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 5aedbe: lea ecx, [esp + 0x88]
        R.push((R.ecx >>> 0)); // 5aedc5: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aedc6: mov ecx, ebx
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5aedc8: call 0x5abc30
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5aedcd: lea edx, [esp + 0x38]
        R.push(0x0); // 5aedd1: push 0
        R.push((R.edx >>> 0)); // 5aedd3: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aedd4: mov ecx, ebx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5aedd6: call 0x5aa680
        R.eax = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 5aeddb: mov eax, dword ptr [esp + 0x138]
        R.push(0x0); // 5aede2: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5aede4: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5aede8: push eax
        R.push((R.ecx >>> 0)); // 5aede9: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aedea: mov ecx, ebx
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5aedec: call 0x5aac70
        pc = 0x5aedf1; continue;
      case 0x5aedf1:
        R.ebp = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 5aedf1: mov ebp, dword ptr [esp + 0x138]
        pc = 0x5aedf8; continue;
      case 0x5aedf8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aedf8: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5aedfc: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5aedfe: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aee00: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x5aea4c; continue; } // 5aee04: jl 0x5aea4c
        pc = 0x5aee0a; continue;
      case 0x5aee0a:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5aee0a: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x0); // 5aee0e: mov byte ptr [esp + 0x130], 0
        R.call(0x68d040, { n: 73, thisEcx: true, calleeClean: false }); // 5aee16: call 0x68d040
        R.edi = (R.pop()) | 0; // 5aee1b: pop edi
        R.esi = (R.pop()) | 0; // 5aee1c: pop esi
        pc = 0x5aee1d; continue;
      case 0x5aee1d:
        R.ecx = (R.m.u32(((R.esp + 0x120) | 0) >>> 0)) | 0; // 5aee1d: mov ecx, dword ptr [esp + 0x120]
        R.ebp = (R.pop()) | 0; // 5aee24: pop ebp
        R.ebx = (R.pop()) | 0; // 5aee25: pop ebx
        /* fs */ // 5aee26: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x124, 32)) | 0; // 5aee2d: add esp, 0x124
        return R.ret(1); // 5aee33: ret 4
      default: throw new Error(`f_5ae9d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
