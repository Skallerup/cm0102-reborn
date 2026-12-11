// 0x54a950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=8, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54a950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54a950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x54a950:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54a950: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 54a954: sub esp, 0x20c
        R.push((R.ebp >>> 0)); // 54a95a: push ebp
        R.push((R.edi >>> 0)); // 54a95b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54a95c: xor edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 54a95e: mov ebp, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54a960: cmp eax, edi
        if (!R.zf) { pc = 0x54a994; continue; } // 54a962: jne 0x54a994
        pc = 0x54a964; continue;
      case 0x54a964:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 54a964: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 54a968: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 54a96f: push eax
        R.push((R.ecx >>> 0)); // 54a970: push ecx
        R.push((R.edi >>> 0)); // 54a971: push edi
        R.push((R.edi >>> 0)); // 54a972: push edi
        R.push(0x9b8478); // 54a973: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a978: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a97d: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 54a980: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 54a984: lea eax, [esp + 0x114]
        R.push(0x181); // 54a98b: push 0x181
        R.push((R.edx >>> 0)); // 54a990: push edx
        R.push((R.eax >>> 0)); // 54a991: push eax
        pc = 0x54a9cd; continue; // 54a992: jmp 0x54a9cd
      case 0x54a994:
        R.sub(R.m.u16(((R.esp + 0x21c) | 0) >>> 0), 0x12, 16); // 54a994: cmp word ptr [esp + 0x21c], 0x12
        if (!R.cL) { pc = 0x54aa08; continue; } // 54a99d: jge 0x54aa08
        pc = 0x54a99f; continue;
      case 0x54a99f:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 54a99f: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 54a9a6: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 54a9aa: push ecx
        R.push((R.edx >>> 0)); // 54a9ab: push edx
        R.push((R.edi >>> 0)); // 54a9ac: push edi
        R.push((R.edi >>> 0)); // 54a9ad: push edi
        R.push(0x9b8478); // 54a9ae: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a9b3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a9b8: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 54a9bb: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 54a9c2: lea ecx, [esp + 0x14]
        R.push(0x188); // 54a9c6: push 0x188
        R.push((R.eax >>> 0)); // 54a9cb: push eax
        R.push((R.ecx >>> 0)); // 54a9cc: push ecx
        pc = 0x54a9cd; continue;
      case 0x54a9cd:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54a9cd: call 0x90d130
        R.push((R.eax >>> 0)); // 54a9d2: push eax
        R.push(0x9870e8); // 54a9d3: push 0x9870e8
        R.push(0xae24d0); // 54a9d8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54a9dd: call 0x944c9f
        R.push((R.edi >>> 0)); // 54a9e2: push edi
        R.push(0xae24d0); // 54a9e3: push 0xae24d0
        R.push(0x9870e0); // 54a9e8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54a9ed: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54a9f2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 54a9f5: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54a9fb: xor eax, eax
        R.edi = (R.pop()) | 0; // 54a9fd: pop edi
        R.ebp = (R.pop()) | 0; // 54a9fe: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54a9ff: add esp, 0x20c
        return R.ret(3); // 54aa05: ret 0xc
      case 0x54aa08:
        R.push((R.ebx >>> 0)); // 54aa08: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54aa09: mov ebx, dword ptr [ebp + 4]
        R.push((R.esi >>> 0)); // 54aa0c: push esi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 54aa0d: cmp ebx, edi
        R.esi = (0x9b8460) | 0; // 54aa0f: mov esi, 0x9b8460
        if (!R.zf) { pc = 0x54aa1b; continue; } // 54aa14: jne 0x54aa1b
        pc = 0x54aa16; continue;
      case 0x54aa16:
        R.esi = (0x9b8448) | 0; // 54aa16: mov esi, 0x9b8448
        pc = 0x54aa1b; continue;
      case 0x54aa1b:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54aa1b: mov di, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54aa1f: mov dl, byte ptr [esp + 0x13]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54aa23: xor eax, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 54aa25: mov ecx, esi
        pc = 0x54aa27; continue;
      case 0x54aa27:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 54aa27: cmp word ptr [ecx], di
        if (!R.cL) { pc = 0x54aa2e; continue; } // 54aa2a: jge 0x54aa2e
        pc = 0x54aa2c; continue;
      case 0x54aa2c:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54aa2c: mov dl, al
        pc = 0x54aa2e; continue;
      case 0x54aa2e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54aa2e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 54aa2f: add ecx, 2
        R.sub((R.eax >>> 0), 0xc, 32); // 54aa32: cmp eax, 0xc
        if (R.cf) { pc = 0x54aa27; continue; } // 54aa35: jb 0x54aa27
        pc = 0x54aa37; continue;
      case 0x54aa37:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54aa37: movsx ecx, dl
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54aa3a: mov ax, di
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 54aa3d: mov dword ptr [esp + 0x18], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.ecx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 54aa41: sub ax, word ptr [esi + ecx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 54aa45: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 54aa49: mov eax, dword ptr [esp + 0x228]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 54aa50: test al, al
        if (R.zf) { pc = 0x54abe7; continue; } // 54aa52: je 0x54abe7
        pc = 0x54aa58; continue;
      case 0x54aa58:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 54aa58: cmp al, 1
        if (R.zf) { pc = 0x54abe7; continue; } // 54aa5a: je 0x54abe7
        pc = 0x54aa60; continue;
      case 0x54aa60:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 54aa60: cmp al, 2
        if (R.zf) { pc = 0x54abe7; continue; } // 54aa62: je 0x54abe7
        pc = 0x54aa68; continue;
      case 0x54aa68:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54aa68: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54aa6a: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54aa6f: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54aa73: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54aa79: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54aa7b: mov ecx, edx
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 54aa7d: lea eax, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54aa80: sar ecx, 7
        R.edx = ((R.ecx >>> 0)) | 0; // 54aa83: mov edx, ecx
        R.eax = (((R.esi + R.eax * 8) | 0)) | 0; // 54aa85: lea eax, [esi + eax*8]
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 54aa88: shr edx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54aa8b: add ecx, edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 54aa8d: lea edx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 54aa90: mov eax, 0x51eb851f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54aa95: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54aa97: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54aa99: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54aa9c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54aa9e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54aaa1: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54aaa3: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54aaa5: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54aaa7: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54aaa8: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54aaab: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54aaad: sar eax, 2
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54aab0: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54aab3: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54aab5: add ecx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 54aab7: test ebx, ebx
        R.eax = ((R.ecx >>> 0)) | 0; // 54aab9: mov eax, ecx
        if (R.zf) { pc = 0x54aabe; continue; } // 54aabb: je 0x54aabe
        pc = 0x54aabd; continue;
      case 0x54aabd:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54aabd: dec eax
        pc = 0x54aabe; continue;
      case 0x54aabe:
        R.edx = R.eax < 0 ? -1 : 0; // 54aabe: cdq 
        R.ecx = (0x7) | 0; // 54aabf: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54aac4: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54aac6: test dx, dx
        if (R.cLE) { pc = 0x54aace; continue; } // 54aac9: jle 0x54aace
        pc = 0x54aacb; continue;
      case 0x54aacb:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54aacb: dec edx
        pc = 0x54aad5; continue; // 54aacc: jmp 0x54aad5
      case 0x54aace:
        if (!R.zf) { pc = 0x54aad5; continue; } // 54aace: jne 0x54aad5
        pc = 0x54aad0; continue;
      case 0x54aad0:
        R.edx = (0x6) | 0; // 54aad0: mov edx, 6
        pc = 0x54aad5; continue;
      case 0x54aad5:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54aad5: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54aad8: cmp eax, 6
        if (!R.cBE) { pc = 0x54ab7a; continue; } // 54aadb: ja 0x54ab7a
        pc = 0x54aae1; continue;
      case 0x54aae1:
        pc = [0x54aaff, 0x54ab16, 0x54ab2a, 0x54ab3e, 0x54ab52, 0x54ab66, 0x54aae8][R.eax >>> 0]; continue; // 54aae1: jmp dword ptr [eax*4 + 0x54add8]
      case 0x54aae8:
        R.push(0x9b8798); // 54aae8: push 0x9b8798
        R.push(0xae2434); // 54aaed: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54aaf2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54aaf7: add esp, 8
        pc = 0x54ab9f; continue; // 54aafa: jmp 0x54ab9f
      case 0x54aaff:
        R.push(0x9b8790); // 54aaff: push 0x9b8790
        R.push(0xae2434); // 54ab04: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab0e: add esp, 8
        pc = 0x54ab9f; continue; // 54ab11: jmp 0x54ab9f
      case 0x54ab16:
        R.push(0x9b8788); // 54ab16: push 0x9b8788
        R.push(0xae2434); // 54ab1b: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab20: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab25: add esp, 8
        pc = 0x54ab9f; continue; // 54ab28: jmp 0x54ab9f
      case 0x54ab2a:
        R.push(0x9b877c); // 54ab2a: push 0x9b877c
        R.push(0xae2434); // 54ab2f: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab34: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab39: add esp, 8
        pc = 0x54ab9f; continue; // 54ab3c: jmp 0x54ab9f
      case 0x54ab3e:
        R.push(0x9b8770); // 54ab3e: push 0x9b8770
        R.push(0xae2434); // 54ab43: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab48: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab4d: add esp, 8
        pc = 0x54ab9f; continue; // 54ab50: jmp 0x54ab9f
      case 0x54ab52:
        R.push(0x9b8768); // 54ab52: push 0x9b8768
        R.push(0xae2434); // 54ab57: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab5c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab61: add esp, 8
        pc = 0x54ab9f; continue; // 54ab64: jmp 0x54ab9f
      case 0x54ab66:
        R.push(0x9b875c); // 54ab66: push 0x9b875c
        R.push(0xae2434); // 54ab6b: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ab70: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ab75: add esp, 8
        pc = 0x54ab9f; continue; // 54ab78: jmp 0x54ab9f
      case 0x54ab7a:
        R.edi = (0xad9c64) | 0; // 54ab7a: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54ab7f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54ab82: xor eax, eax
        R.str('repne scasb'); // 54ab84: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54ab86: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54ab88: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54ab8a: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54ab8c: mov esi, edi
        R.edi = (0xae2434) | 0; // 54ab8e: mov edi, 0xae2434
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54ab93: shr ecx, 2
        R.str('rep movsd'); // 54ab96: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54ab98: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54ab9a: and ecx, 3
        R.str('rep movsb'); // 54ab9d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54ab9f; continue;
      case 0x54ab9f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54ab9f: xor eax, eax
        R.ecx = (0x64) | 0; // 54aba1: mov ecx, 0x64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54aba6: mov ax, word ptr [ebp + 2]
        R.edx = R.eax < 0 ? -1 : 0; // 54abaa: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54abab: idiv ecx
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 54abad: movsx eax, word ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 54abb2: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 54abb3: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54abb7: inc edx
        R.push((R.edx >>> 0)); // 54abb8: push edx
        R.push((R.eax >>> 0)); // 54abb9: push eax
        R.push(0xae2434); // 54abba: push 0xae2434
        R.push((R.ecx >>> 0)); // 54abbf: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 54abc0: mov ecx, dword ptr [esp + 0x234]
        R.push(0x9b86f8); // 54abc7: push 0x9b86f8
        R.push((R.ecx >>> 0)); // 54abcc: push ecx
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 54abcd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 54abd2: add esp, 0x1c
        R.eax = (0x1) | 0; // 54abd5: mov eax, 1
        R.esi = (R.pop()) | 0; // 54abda: pop esi
        R.ebx = (R.pop()) | 0; // 54abdb: pop ebx
        R.edi = (R.pop()) | 0; // 54abdc: pop edi
        R.ebp = (R.pop()) | 0; // 54abdd: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54abde: add esp, 0x20c
        return R.ret(3); // 54abe4: ret 0xc
      case 0x54abe7:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 54abe7: and eax, 0xff
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 54abec: sub eax, 0
        if (R.zf) { pc = 0x54ac36; continue; } // 54abef: je 0x54ac36
        pc = 0x54abf1; continue;
      case 0x54abf1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54abf1: dec eax
        if (R.zf) { pc = 0x54ac2a; continue; } // 54abf2: je 0x54ac2a
        pc = 0x54abf4; continue;
      case 0x54abf4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54abf4: dec eax
        if (R.zf) { pc = 0x54ac1e; continue; } // 54abf5: je 0x54ac1e
        pc = 0x54abf7; continue;
      case 0x54abf7:
        R.edi = (0xad9c64) | 0; // 54abf7: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54abfc: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54abff: xor eax, eax
        R.str('repne scasb'); // 54ac01: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54ac03: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54ac05: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54ac07: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54ac09: mov esi, edi
        R.edi = (0xae24ac) | 0; // 54ac0b: mov edi, 0xae24ac
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54ac10: shr ecx, 2
        R.str('rep movsd'); // 54ac13: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54ac15: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54ac17: and ecx, 3
        R.str('rep movsb'); // 54ac1a: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54ac4d; continue; // 54ac1c: jmp 0x54ac4d
      case 0x54ac1e:
        R.push(0xad9c64); // 54ac1e: push 0xad9c64
        R.push(0x9b8544); // 54ac23: push 0x9b8544
        pc = 0x54ac40; continue; // 54ac28: jmp 0x54ac40
      case 0x54ac2a:
        R.push(0xad9c64); // 54ac2a: push 0xad9c64
        R.push(0x9b8524); // 54ac2f: push 0x9b8524
        pc = 0x54ac40; continue; // 54ac34: jmp 0x54ac40
      case 0x54ac36:
        R.push(0xad9c64); // 54ac36: push 0xad9c64
        R.push(0x9b8508); // 54ac3b: push 0x9b8508
        pc = 0x54ac40; continue;
      case 0x54ac40:
        R.push(0xae24ac); // 54ac40: push 0xae24ac
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54ac45: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54ac4a: add esp, 0xc
        pc = 0x54ac4d; continue;
      case 0x54ac4d:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54ac4d: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54ac4f: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54ac54: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54ac58: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54ac5e: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54ac60: mov ecx, edx
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 54ac62: lea edx, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54ac65: sar ecx, 7
        R.eax = ((R.ecx >>> 0)) | 0; // 54ac68: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54ac6a: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54ac6d: add ecx, eax
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 54ac6f: lea eax, [esi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54ac72: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54ac75: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 54ac77: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54ac7c: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54ac7e: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54ac81: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54ac83: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54ac86: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54ac88: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54ac8a: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54ac8c: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54ac8d: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54ac90: add eax, edx
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 54ac92: movsx edx, word ptr [ebp]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54ac96: sar eax, 2
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54ac99: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54ac9b: add ecx, edx
        R.eax = ((R.ecx >>> 0)) | 0; // 54ac9d: mov eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54ac9f: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54aca2: test ecx, ecx
        if (R.zf) { pc = 0x54aca7; continue; } // 54aca4: je 0x54aca7
        pc = 0x54aca6; continue;
      case 0x54aca6:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54aca6: dec eax
        pc = 0x54aca7; continue;
      case 0x54aca7:
        R.edx = R.eax < 0 ? -1 : 0; // 54aca7: cdq 
        R.ecx = (0x7) | 0; // 54aca8: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54acad: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54acaf: test dx, dx
        if (R.cLE) { pc = 0x54acb7; continue; } // 54acb2: jle 0x54acb7
        pc = 0x54acb4; continue;
      case 0x54acb4:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54acb4: dec edx
        pc = 0x54acbe; continue; // 54acb5: jmp 0x54acbe
      case 0x54acb7:
        if (!R.zf) { pc = 0x54acbe; continue; } // 54acb7: jne 0x54acbe
        pc = 0x54acb9; continue;
      case 0x54acb9:
        R.edx = (0x6) | 0; // 54acb9: mov edx, 6
        pc = 0x54acbe; continue;
      case 0x54acbe:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54acbe: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54acc1: cmp eax, 6
        if (!R.cBE) { pc = 0x54ad63; continue; } // 54acc4: ja 0x54ad63
        pc = 0x54acca; continue;
      case 0x54acca:
        pc = [0x54ace8, 0x54acff, 0x54ad13, 0x54ad27, 0x54ad3b, 0x54ad4f, 0x54acd1][R.eax >>> 0]; continue; // 54acca: jmp dword ptr [eax*4 + 0x54adf4]
      case 0x54acd1:
        R.push(0x9b8798); // 54acd1: push 0x9b8798
        R.push(0xae2434); // 54acd6: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54acdb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ace0: add esp, 8
        pc = 0x54ad88; continue; // 54ace3: jmp 0x54ad88
      case 0x54ace8:
        R.push(0x9b8790); // 54ace8: push 0x9b8790
        R.push(0xae2434); // 54aced: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54acf2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54acf7: add esp, 8
        pc = 0x54ad88; continue; // 54acfa: jmp 0x54ad88
      case 0x54acff:
        R.push(0x9b8788); // 54acff: push 0x9b8788
        R.push(0xae2434); // 54ad04: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ad09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ad0e: add esp, 8
        pc = 0x54ad88; continue; // 54ad11: jmp 0x54ad88
      case 0x54ad13:
        R.push(0x9b877c); // 54ad13: push 0x9b877c
        R.push(0xae2434); // 54ad18: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ad1d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ad22: add esp, 8
        pc = 0x54ad88; continue; // 54ad25: jmp 0x54ad88
      case 0x54ad27:
        R.push(0x9b8770); // 54ad27: push 0x9b8770
        R.push(0xae2434); // 54ad2c: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ad31: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ad36: add esp, 8
        pc = 0x54ad88; continue; // 54ad39: jmp 0x54ad88
      case 0x54ad3b:
        R.push(0x9b8768); // 54ad3b: push 0x9b8768
        R.push(0xae2434); // 54ad40: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ad45: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ad4a: add esp, 8
        pc = 0x54ad88; continue; // 54ad4d: jmp 0x54ad88
      case 0x54ad4f:
        R.push(0x9b875c); // 54ad4f: push 0x9b875c
        R.push(0xae2434); // 54ad54: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54ad59: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54ad5e: add esp, 8
        pc = 0x54ad88; continue; // 54ad61: jmp 0x54ad88
      case 0x54ad63:
        R.edi = (0xad9c64) | 0; // 54ad63: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54ad68: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54ad6b: xor eax, eax
        R.str('repne scasb'); // 54ad6d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54ad6f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54ad71: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54ad73: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54ad75: mov esi, edi
        R.edi = (0xae2434) | 0; // 54ad77: mov edi, 0xae2434
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54ad7c: shr ecx, 2
        R.str('rep movsd'); // 54ad7f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54ad81: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54ad83: and ecx, 3
        R.str('rep movsb'); // 54ad86: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54ad88; continue;
      case 0x54ad88:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54ad88: xor eax, eax
        R.ecx = (0x64) | 0; // 54ad8a: mov ecx, 0x64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54ad8f: mov ax, word ptr [ebp + 2]
        R.push(0xae24ac); // 54ad93: push 0xae24ac
        R.edx = R.eax < 0 ? -1 : 0; // 54ad98: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54ad99: idiv ecx
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 54ad9b: movsx eax, word ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 54ada0: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 54ada1: mov edx, dword ptr [esp + 0x20]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54ada5: inc edx
        R.push((R.edx >>> 0)); // 54ada6: push edx
        R.push((R.eax >>> 0)); // 54ada7: push eax
        R.push(0xae2434); // 54ada8: push 0xae2434
        R.push((R.ecx >>> 0)); // 54adad: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 54adae: mov ecx, dword ptr [esp + 0x238]
        R.push(0x9b867c); // 54adb5: push 0x9b867c
        R.push((R.ecx >>> 0)); // 54adba: push ecx
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 54adbb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 54adc0: add esp, 0x20
        R.eax = (0x1) | 0; // 54adc3: mov eax, 1
        R.esi = (R.pop()) | 0; // 54adc8: pop esi
        R.ebx = (R.pop()) | 0; // 54adc9: pop ebx
        R.edi = (R.pop()) | 0; // 54adca: pop edi
        R.ebp = (R.pop()) | 0; // 54adcb: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 54adcc: add esp, 0x20c
        return R.ret(3); // 54add2: ret 0xc
      default: throw new Error(`f_54a950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
