// 0x5d6aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 41a360=1tc, 4cf5a0=1tc, 4cf5f0=2tc, 547810=2, 547840=2, 54cdb0=2tc, 62c400=1tc, 8b39f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d6aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d6aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d6aa0:
        R.push((R.ecx >>> 0)); // 5d6aa0: push ecx
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5d6aa1: mov ecx, dword ptr [0xae2364]
        R.eax = (0x10624dd3) | 0; // 5d6aa7: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d6aac: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 5d6aae: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 5d6ab1: mov eax, edx
        R.push((R.esi >>> 0)); // 5d6ab3: push esi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d6ab4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6ab7: add edx, eax
        R.push((R.edi >>> 0)); // 5d6ab9: push edi
        R.edi = ((R.edx >>> 0)) | 0; // 5d6aba: mov edi, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d6abc: sub ecx, edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5d6abe: dec ecx
        R.push((R.ecx >>> 0)); // 5d6abf: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6ac0: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6ac5: lea ecx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6ac8: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d6acb: test edi, edi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5d6acd: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6ad0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5d6ad3: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 5d6ad8: lea esi, [eax + edx*2]
        if (R.cLE) { pc = 0x5d6d0c; continue; } // 5d6adb: jle 0x5d6d0c
        pc = 0x5d6ae1; continue;
      case 0x5d6ae1:
        R.push((R.ebx >>> 0)); // 5d6ae1: push ebx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5d6ae2: mov dword ptr [esp + 0xc], edi
        pc = 0x5d6ae6; continue;
      case 0x5d6ae6:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5d6ae6: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6ae9: test eax, eax
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6aeb: je 0x5d6cf9
        pc = 0x5d6af1; continue;
      case 0x5d6af1:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 5d6af1: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x5d6cf9; continue; } // 5d6af5: jne 0x5d6cf9
        pc = 0x5d6afb; continue;
      case 0x5d6afb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6afb: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d6b01: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6b02: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6b07: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6b09: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6b0e: je 0x5d6cf9
        pc = 0x5d6b14; continue;
      case 0x5d6b14:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6b14: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6b17: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6b1d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6b1f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6b22: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6b25: add ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6b27: lea edi, [edx + ecx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d6b2a: test edi, edi
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6b2c: je 0x5d6cf9
        pc = 0x5d6b32; continue;
      case 0x5d6b32:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d6b32: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5d6b38: push 0
        R.push((R.esi >>> 0)); // 5d6b3a: push esi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5d6b3b: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d6b40: test al, al
        if (!R.zf) { pc = 0x5d6cf9; continue; } // 5d6b42: jne 0x5d6cf9
        pc = 0x5d6b48; continue;
      case 0x5d6b48:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 5d6b48: mov ecx, dword ptr [0xde1f44]
        R.push((R.esi >>> 0)); // 5d6b4e: push esi
        R.call(0x8b39f0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6b4f: call 0x8b39f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6b54: test eax, eax
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6b56: je 0x5d6cf9
        pc = 0x5d6b5c; continue;
      case 0x5d6b5c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6b5c: mov cl, byte ptr [eax + 0x15]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d6b5f: test cl, cl
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6b61: je 0x5d6cf9
        pc = 0x5d6b67; continue;
      case 0x5d6b67:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d6b67: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 5d6b6d: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d6b6e: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d6b73: cmp al, 2
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6b75: je 0x5d6cf9
        pc = 0x5d6b7b; continue;
      case 0x5d6b7b:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5d6b7b: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6b7e: mov cl, byte ptr [esi + 0x5b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6b81: mov dl, byte ptr [eax + 0x44]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6b84: mov bl, byte ptr [eax + 0x2f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x18) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 5d6b87: add bl, byte ptr [esi + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d6b8a: add bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d6b8c: add bl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5d6b8e: cmp cl, 1
        if (!R.zf) { pc = 0x5d6b96; continue; } // 5d6b91: jne 0x5d6b96
        pc = 0x5d6b93; continue;
      case 0x5d6b93:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 5d6b93: add bl, 0xfb
        pc = 0x5d6b96; continue;
      case 0x5d6b96:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 5d6b96: cmp dl, 1
        if (!R.zf) { pc = 0x5d6b9e; continue; } // 5d6b99: jne 0x5d6b9e
        pc = 0x5d6b9b; continue;
      case 0x5d6b9b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 5d6b9b: add bl, 0xfb
        pc = 0x5d6b9e; continue;
      case 0x5d6b9e:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d6b9e: mov eax, dword ptr [edi + 0xcf]
        R.push((R.esi >>> 0)); // 5d6ba4: push esi
        R.push((R.eax >>> 0)); // 5d6ba5: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 5d6ba6: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d6bab: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6bae: test eax, eax
        if (R.zf) { pc = 0x5d6bb5; continue; } // 5d6bb0: je 0x5d6bb5
        pc = 0x5d6bb2; continue;
      case 0x5d6bb2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfb, 8)) & 0xff) << 0)) | 0; // 5d6bb2: add bl, 0xfb
        pc = 0x5d6bb5; continue;
      case 0x5d6bb5:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d6bb5: mov ecx, dword ptr [edi + 0xcf]
        R.push((R.esi >>> 0)); // 5d6bbb: push esi
        R.push((R.ecx >>> 0)); // 5d6bbc: push ecx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 5d6bbd: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d6bc2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6bc5: test eax, eax
        if (R.zf) { pc = 0x5d6bcc; continue; } // 5d6bc7: je 0x5d6bcc
        pc = 0x5d6bc9; continue;
      case 0x5d6bc9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d6bc9: add bl, 2
        pc = 0x5d6bcc; continue;
      case 0x5d6bcc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6bcc: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5d6bcf: cmp al, 8
        if (!R.cL) { pc = 0x5d6c4f; continue; } // 5d6bd1: jge 0x5d6c4f
        pc = 0x5d6bd3; continue;
      case 0x5d6bd3:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5d6bd3: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x2f) | 0) >>> 0), 0x8, 8); // 5d6bd6: cmp byte ptr [edx + 0x2f], 8
        if (!R.cL) { pc = 0x5d6c4f; continue; } // 5d6bda: jge 0x5d6c4f
        pc = 0x5d6bdc; continue;
      case 0x5d6bdc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2b, 8); // 5d6bdc: cmp bl, 0x2b
        if (!R.cL) { pc = 0x5d6c4f; continue; } // 5d6bdf: jge 0x5d6c4f
        pc = 0x5d6be1; continue;
      case 0x5d6be1:
        R.edi = (((R.esi + 0x3e) | 0)) | 0; // 5d6be1: lea edi, [esi + 0x3e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d6be4: mov bl, al
        R.eax = ((R.edi >>> 0)) | 0; // 5d6be6: mov eax, edi
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6be8: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 5d6beb: push ecx
        R.ecx = (0xae2c90) | 0; // 5d6bec: mov ecx, 0xae2c90
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d6bf1: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5d6bf3: push edx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6bf4: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 5d6bf9: cmp eax, 0x1e
        if (!R.cL) { pc = 0x5d6c03; continue; } // 5d6bfc: jge 0x5d6c03
        pc = 0x5d6bfe; continue;
      case 0x5d6bfe:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 5d6bfe: add bl, 0x64
        pc = 0x5d6c3b; continue; // 5d6c01: jmp 0x5d6c3b
      case 0x5d6c03:
        R.eax = ((R.edi >>> 0)) | 0; // 5d6c03: mov eax, edi
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6c05: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 5d6c08: push ecx
        R.ecx = (0xae2c90) | 0; // 5d6c09: mov ecx, 0xae2c90
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d6c0e: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5d6c10: push edx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6c11: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x5a, 32); // 5d6c16: cmp eax, 0x5a
        if (!R.cL) { pc = 0x5d6c20; continue; } // 5d6c19: jge 0x5d6c20
        pc = 0x5d6c1b; continue;
      case 0x5d6c1b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 5d6c1b: add bl, 0x32
        pc = 0x5d6c3b; continue; // 5d6c1e: jmp 0x5d6c3b
      case 0x5d6c20:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5d6c20: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d6c23: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 5d6c25: push eax
        R.push((R.ecx >>> 0)); // 5d6c26: push ecx
        R.ecx = (0xae2c90) | 0; // 5d6c27: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6c2c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 5d6c31: cmp eax, 0xb4
        if (!R.cL) { pc = 0x5d6c3b; continue; } // 5d6c36: jge 0x5d6c3b
        pc = 0x5d6c38; continue;
      case 0x5d6c38:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x19, 8)) & 0xff) << 0)) | 0; // 5d6c38: add bl, 0x19
        pc = 0x5d6c3b; continue;
      case 0x5d6c3b:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d6c3b: movsx edx, bl
        R.push((R.edx >>> 0)); // 5d6c3e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6c3f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6c44: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6c47: test eax, eax
        if (R.zf) { pc = 0x5d6ced; continue; } // 5d6c49: je 0x5d6ced
        pc = 0x5d6c4f; continue;
      case 0x5d6c4f:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0xa, 8); // 5d6c4f: cmp byte ptr [esi + 0x5b], 0xa
        if (!R.cL) { pc = 0x5d6cf9; continue; } // 5d6c53: jge 0x5d6cf9
        pc = 0x5d6c59; continue;
      case 0x5d6c59:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6c59: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d6c5f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6c60: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6c65: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6c67: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6c86; continue; } // 5d6c6c: je 0x5d6c86
        pc = 0x5d6c6e; continue;
      case 0x5d6c6e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6c6e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6c71: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6c77: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6c7a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6c7d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6c7f: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6c81: lea eax, [edx + ecx*4]
        pc = 0x5d6c88; continue; // 5d6c84: jmp 0x5d6c88
      case 0x5d6c86:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d6c86: xor eax, eax
        pc = 0x5d6c88; continue;
      case 0x5d6c88:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6c88: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d6c8e: push eax
        R.push((R.esi >>> 0)); // 5d6c8f: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6c90: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5d6c95: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d6c97: test edi, edi
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6c99: je 0x5d6cf9
        pc = 0x5d6c9b; continue;
      case 0x5d6c9b:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 5d6c9b: mov eax, dword ptr [edi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 5d6c9e: test ah, 0x80
        if (R.zf) { pc = 0x5d6cb4; continue; } // 5d6ca1: je 0x5d6cb4
        pc = 0x5d6ca3; continue;
      case 0x5d6ca3:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6ca3: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 5d6ca7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6ca8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6cad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6cb0: test eax, eax
        if (R.zf) { pc = 0x5d6ced; continue; } // 5d6cb2: je 0x5d6ced
        pc = 0x5d6cb4; continue;
      case 0x5d6cb4:
        R.logic(R.m.u32(((R.edi + 0x45) | 0) >>> 0) & 0x30000, 32); // 5d6cb4: test dword ptr [edi + 0x45], 0x30000
        if (R.zf) { pc = 0x5d6cce; continue; } // 5d6cbb: je 0x5d6cce
        pc = 0x5d6cbd; continue;
      case 0x5d6cbd:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6cbd: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 5d6cc1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6cc2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6cc7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6cca: test eax, eax
        if (R.zf) { pc = 0x5d6ced; continue; } // 5d6ccc: je 0x5d6ced
        pc = 0x5d6cce; continue;
      case 0x5d6cce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6cce: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5d6cd1: cmp al, 5
        if (!R.cL) { pc = 0x5d6cf9; continue; } // 5d6cd3: jge 0x5d6cf9
        pc = 0x5d6cd5; continue;
      case 0x5d6cd5:
        R.ecx = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 5d6cd5: mov ecx, dword ptr [edi + 0x45]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x78, 8); // 5d6cd8: test ch, 0x78
        if (R.zf) { pc = 0x5d6cf9; continue; } // 5d6cdb: je 0x5d6cf9
        pc = 0x5d6cdd; continue;
      case 0x5d6cdd:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d6cdd: movsx edx, al
        R.push((R.edx >>> 0)); // 5d6ce0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6ce1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6ce6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6ce9: test eax, eax
        if (!R.zf) { pc = 0x5d6cf9; continue; } // 5d6ceb: jne 0x5d6cf9
        pc = 0x5d6ced; continue;
      case 0x5d6ced:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d6ced: mov ecx, dword ptr [0xad9c6c]
        R.push((R.esi >>> 0)); // 5d6cf3: push esi
        R.call(0x41a360, { n: 1, thisEcx: true, calleeClean: true }); // 5d6cf4: call 0x41a360
        pc = 0x5d6cf9; continue;
      case 0x5d6cf9:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5d6cf9: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 5d6cfd: add esi, 0x6e
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d6d00: dec eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5d6d01: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x5d6ae6; continue; } // 5d6d05: jne 0x5d6ae6
        pc = 0x5d6d0b; continue;
      case 0x5d6d0b:
        R.ebx = (R.pop()) | 0; // 5d6d0b: pop ebx
        pc = 0x5d6d0c; continue;
      case 0x5d6d0c:
        R.edi = (R.pop()) | 0; // 5d6d0c: pop edi
        R.esi = (R.pop()) | 0; // 5d6d0d: pop esi
        R.ecx = (R.pop()) | 0; // 5d6d0e: pop ecx
        return R.ret(0); // 5d6d0f: ret 
      default: throw new Error(`f_5d6aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
