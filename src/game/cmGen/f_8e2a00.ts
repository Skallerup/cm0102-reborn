// 0x8e2a00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8c7560=3tc, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e2a00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e2a00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e2a00:
        R.eax = (0) | 0; // 8e2a00: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e2a06: push -1
        R.push(0x9647ab); // 8e2a08: push 0x9647ab
        R.push((R.eax >>> 0)); // 8e2a0d: push eax
        /* fs */ // 8e2a0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x164, 32)) | 0; // 8e2a15: sub esp, 0x164
        R.push((R.ebx >>> 0)); // 8e2a1b: push ebx
        R.push((R.ebp >>> 0)); // 8e2a1c: push ebp
        R.push((R.esi >>> 0)); // 8e2a1d: push esi
        R.push((R.edi >>> 0)); // 8e2a1e: push edi
        R.edi = (R.m.u32(((R.esp + 0x184) | 0) >>> 0)) | 0; // 8e2a1f: mov edi, dword ptr [esp + 0x184]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8e2a26: mov ebp, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e2a28: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e2a2b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e2a2e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e2a31: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e2a37: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e2a3a: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8e2a3f: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8e2a42: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e2a43: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e2a48: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8e2a4e: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8e2a50: cmp eax, edx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e2a52: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e2a7a; continue; } // 8e2a57: je 0x8e2a7a
        pc = 0x8e2a59; continue;
      case 0x8e2a59:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e2a59: mov bl, byte ptr [eax + 0x35]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e2a5c: and bl, 0x3f
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 8e2a5f: cmp bl, 5
        if (R.zf) { pc = 0x8e2a7a; continue; } // 8e2a62: je 0x8e2a7a
        pc = 0x8e2a64; continue;
      case 0x8e2a64:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e2a64: mov eax, dword ptr [eax + 4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e2a67: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 8e2a6a: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2a6d: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e2a6f: add eax, ecx
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 8e2a71: lea eax, [eax + ebx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8e2a74: mov dword ptr [esp + 0x18], eax
        pc = 0x8e2a7e; continue; // 8e2a78: jmp 0x8e2a7e
      case 0x8e2a7a:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8e2a7a: mov dword ptr [esp + 0x18], edx
        pc = 0x8e2a7e; continue;
      case 0x8e2a7e:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e2a7e: mov eax, dword ptr [edi + 8]
        R.push(0x1e); // 8e2a81: push 0x1e
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2a83: add ecx, eax
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 8e2a85: mov byte ptr [esp + 0x16], 0
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e2a8a: lea ebx, [eax + eax*8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8e2a8d: mov dword ptr [esp + 0x18], edx
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 8e2a91: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2a94: add ebx, eax
        R.ebx = (((R.ecx + R.ebx * 4) | 0)) | 0; // 8e2a96: lea ebx, [ecx + ebx*4]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 8e2a99: lea ecx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 8e2aa0: push ecx
        R.push(0xf); // 8e2aa1: push 0xf
        R.push((R.edi >>> 0)); // 8e2aa3: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8e2aa4: mov ecx, ebp
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e2aa6: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e2aab: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e2aad: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x8e2caa; continue; } // 8e2ab1: je 0x8e2caa
        pc = 0x8e2ab7; continue;
      case 0x8e2ab7:
        R.push(0x0); // 8e2ab7: push 0
        R.push(0xfb9); // 8e2ab9: push 0xfb9
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2abe: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e2ac2: call 0x77bbe0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e2ac7: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2ac9: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8e2acd: push edx
        R.push(0x0); // 8e2ace: push 0
        R.m.w32(((R.esp + 0x184) | 0) >>> 0, 0x0); // 8e2ad0: mov dword ptr [esp + 0x184], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2adb: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e2ae0: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e2ae3: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e2ae6: push ecx
        R.push(0x1); // 8e2ae7: push 1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2ae9: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2aed: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e2af2: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2af5: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e2af9: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e2afc: push eax
        R.push(0x2); // 8e2afd: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2aff: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e2b04: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e2b07: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2b0a: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8e2b0e: push edx
        R.push(0x3); // 8e2b0f: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2b11: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e2b16: mov eax, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2b19: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8e2b1d: push eax
        R.push(0x4); // 8e2b1e: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2b20: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e2b25: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e2b2b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e2b2c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2b31: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e2b33: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e2ba2; continue; } // 8e2b38: je 0x8e2ba2
        pc = 0x8e2b3a; continue;
      case 0x8e2b3a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e2b3a: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e2b3d: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e2b40: cmp cl, 5
        if (R.zf) { pc = 0x8e2ba2; continue; } // 8e2b43: je 0x8e2ba2
        pc = 0x8e2b45; continue;
      case 0x8e2b45:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e2b45: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e2b48: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2b4e: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e2b50: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e2b53: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2b56: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e2b58: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2b5b: test eax, eax
        if (R.zf) { pc = 0x8e2ba2; continue; } // 8e2b5d: je 0x8e2ba2
        pc = 0x8e2b5f; continue;
      case 0x8e2b5f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e2b5f: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e2b65: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e2b66: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2b6b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e2b6d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e2b9b; continue; } // 8e2b72: je 0x8e2b9b
        pc = 0x8e2b74; continue;
      case 0x8e2b74:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e2b74: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e2b77: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e2b7a: cmp dl, 5
        if (R.zf) { pc = 0x8e2b9b; continue; } // 8e2b7d: je 0x8e2b9b
        pc = 0x8e2b7f; continue;
      case 0x8e2b7f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e2b7f: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e2b82: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e2b88: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e2b8b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2b8e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2b90: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e2b92: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8e2b95: mov eax, dword ptr [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8e2b98: push eax
        pc = 0x8e2ba4; continue; // 8e2b99: jmp 0x8e2ba4
      case 0x8e2b9b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e2b9b: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e2b9d: mov eax, dword ptr [eax]
        R.push((R.eax >>> 0)); // 8e2b9f: push eax
        pc = 0x8e2ba4; continue; // 8e2ba0: jmp 0x8e2ba4
      case 0x8e2ba2:
        R.push(0xffffffff); // 8e2ba2: push -1
        pc = 0x8e2ba4; continue;
      case 0x8e2ba4:
        R.push(0x5); // 8e2ba4: push 5
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2ba6: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2baa: call 0x785790
        R.push(0x0); // 8e2baf: push 0
        R.push((R.ebx >>> 0)); // 8e2bb1: push ebx
        R.push((R.esi >>> 0)); // 8e2bb2: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8e2bb3: mov ecx, ebp
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8e2bb5: call 0x8c7560
        R.push((R.eax >>> 0)); // 8e2bba: push eax
        R.push(0x6); // 8e2bbb: push 6
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2bbd: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2bc1: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e2bc6: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2bc9: test eax, eax
        if (R.zf) { pc = 0x8e2c22; continue; } // 8e2bcb: je 0x8e2c22
        pc = 0x8e2bcd; continue;
      case 0x8e2bcd:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8e2bcd: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8e2bd0: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e2bd3: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e2bd6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2bdb: test eax, eax
        if (R.zf) { pc = 0x8e2c22; continue; } // 8e2bdd: je 0x8e2c22
        pc = 0x8e2bdf; continue;
      case 0x8e2bdf:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e2bdf: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e2be1: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8e2be7: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e2be9: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e2bec: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e2bef: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8e2bf3: push edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e2bf4: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8e2bf7: lea esi, [ecx + eax*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8e2bfa: mov ecx, ebp
        R.push((R.esi >>> 0)); // 8e2bfc: push esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8e2bfd: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2c02: test eax, eax
        if (R.zf) { pc = 0x8e2c16; continue; } // 8e2c04: je 0x8e2c16
        pc = 0x8e2c06; continue;
      case 0x8e2c06:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e2c06: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2c0a: test eax, eax
        if (!R.zf) { pc = 0x8e2c12; continue; } // 8e2c0c: jne 0x8e2c12
        pc = 0x8e2c0e; continue;
      case 0x8e2c0e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 8e2c0e: mov dword ptr [esp + 0x14], esi
        pc = 0x8e2c12; continue;
      case 0x8e2c12:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8e2c12: inc byte ptr [esp + 0x12]
        pc = 0x8e2c16; continue;
      case 0x8e2c16:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e2c16: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e2c19: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e2c1e: test eax, eax
        if (!R.zf) { pc = 0x8e2bdf; continue; } // 8e2c20: jne 0x8e2bdf
        pc = 0x8e2c22; continue;
      case 0x8e2c22:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e2c22: movsx eax, byte ptr [esp + 0x12]
        R.push((R.eax >>> 0)); // 8e2c27: push eax
        R.push(0x7); // 8e2c28: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2c2a: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2c2e: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e2c33: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8e2c37: test esi, esi
        if (R.zf) { pc = 0x8e2c7f; continue; } // 8e2c39: je 0x8e2c7f
        pc = 0x8e2c3b; continue;
      case 0x8e2c3b:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e2c3b: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8e2c3d: push ecx
        R.push(0x8); // 8e2c3e: push 8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2c40: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2c44: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e2c49: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2c4c: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e2c50: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e2c53: push eax
        R.push(0x9); // 8e2c54: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2c56: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e2c5b: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e2c5e: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8e2c61: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8e2c65: push edx
        R.push(0xa); // 8e2c66: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2c68: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e2c6d: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e2c70: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e2c73: push ecx
        R.push(0xb); // 8e2c74: push 0xb
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8e2c76: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2c7a: call 0x785790
        pc = 0x8e2c7f; continue;
      case 0x8e2c7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e2c7f: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e2c83: test al, al
        if (R.cLE) { pc = 0x8e2caa; continue; } // 8e2c85: jle 0x8e2caa
        pc = 0x8e2c87; continue;
      case 0x8e2c87:
        R.esi = (((R.esp + 0xfc) | 0)) | 0; // 8e2c87: lea esi, [esp + 0xfc]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e2c8e: movsx edi, al
        pc = 0x8e2c91; continue;
      case 0x8e2c91:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e2c91: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e2c93: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8e2c99: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8e2c9d: push edx
        R.push((R.eax >>> 0)); // 8e2c9e: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e2c9f: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e2ca4: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e2ca7: dec edi
        if (!R.zf) { pc = 0x8e2c91; continue; } // 8e2ca8: jne 0x8e2c91
        pc = 0x8e2caa; continue;
      case 0x8e2caa:
        R.ecx = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8e2caa: mov ecx, dword ptr [esp + 0x174]
        R.edi = (R.pop()) | 0; // 8e2cb1: pop edi
        R.esi = (R.pop()) | 0; // 8e2cb2: pop esi
        R.ebp = (R.pop()) | 0; // 8e2cb3: pop ebp
        R.ebx = (R.pop()) | 0; // 8e2cb4: pop ebx
        /* fs */ // 8e2cb5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x170, 32)) | 0; // 8e2cbc: add esp, 0x170
        return R.ret(1); // 8e2cc2: ret 4
      default: throw new Error(`f_8e2a00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
