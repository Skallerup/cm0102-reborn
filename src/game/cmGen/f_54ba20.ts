// 0x54ba20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54d3b0=1, 5e8290=9, 66f4e0=8, 90c310=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54ba20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54ba20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54ba20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 54ba20: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 54ba24: sub esp, 0x208
        R.push((R.ebp >>> 0)); // 54ba2a: push ebp
        R.push((R.edi >>> 0)); // 54ba2b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54ba2c: xor edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 54ba2e: mov ebp, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54ba30: cmp eax, edi
        if (!R.zf) { pc = 0x54ba64; continue; } // 54ba32: jne 0x54ba64
        pc = 0x54ba34; continue;
      case 0x54ba34:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 54ba34: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 54ba38: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 54ba3f: push eax
        R.push((R.ecx >>> 0)); // 54ba40: push ecx
        R.push((R.edi >>> 0)); // 54ba41: push edi
        R.push((R.edi >>> 0)); // 54ba42: push edi
        R.push(0x9b8478); // 54ba43: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54ba48: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54ba4d: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 54ba50: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 54ba54: lea eax, [esp + 0x110]
        R.push(0x270); // 54ba5b: push 0x270
        R.push((R.edx >>> 0)); // 54ba60: push edx
        R.push((R.eax >>> 0)); // 54ba61: push eax
        pc = 0x54ba9d; continue; // 54ba62: jmp 0x54ba9d
      case 0x54ba64:
        R.sub(R.m.u16(((R.esp + 0x218) | 0) >>> 0), 0x32, 16); // 54ba64: cmp word ptr [esp + 0x218], 0x32
        if (!R.cL) { pc = 0x54bad8; continue; } // 54ba6d: jge 0x54bad8
        pc = 0x54ba6f; continue;
      case 0x54ba6f:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 54ba6f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 54ba76: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 54ba7a: push ecx
        R.push((R.edx >>> 0)); // 54ba7b: push edx
        R.push((R.edi >>> 0)); // 54ba7c: push edi
        R.push((R.edi >>> 0)); // 54ba7d: push edi
        R.push(0x9b8478); // 54ba7e: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54ba83: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54ba88: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 54ba8b: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 54ba92: lea ecx, [esp + 0x10]
        R.push(0x277); // 54ba96: push 0x277
        R.push((R.eax >>> 0)); // 54ba9b: push eax
        R.push((R.ecx >>> 0)); // 54ba9c: push ecx
        pc = 0x54ba9d; continue;
      case 0x54ba9d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54ba9d: call 0x90d130
        R.push((R.eax >>> 0)); // 54baa2: push eax
        R.push(0x9870e8); // 54baa3: push 0x9870e8
        R.push(0xae24d0); // 54baa8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54baad: call 0x944c9f
        R.push((R.edi >>> 0)); // 54bab2: push edi
        R.push(0xae24d0); // 54bab3: push 0xae24d0
        R.push(0x9870e0); // 54bab8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54babd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54bac2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 54bac5: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54bacb: xor eax, eax
        R.edi = (R.pop()) | 0; // 54bacd: pop edi
        R.ebp = (R.pop()) | 0; // 54bace: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54bacf: add esp, 0x208
        return R.ret(3); // 54bad5: ret 0xc
      case 0x54bad8:
        R.push((R.ebx >>> 0)); // 54bad8: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54bad9: mov ebx, dword ptr [ebp + 4]
        R.push((R.esi >>> 0)); // 54badc: push esi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 54badd: cmp ebx, edi
        R.esi = (0x9b8460) | 0; // 54badf: mov esi, 0x9b8460
        if (!R.zf) { pc = 0x54baeb; continue; } // 54bae4: jne 0x54baeb
        pc = 0x54bae6; continue;
      case 0x54bae6:
        R.esi = (0x9b8448) | 0; // 54bae6: mov esi, 0x9b8448
        pc = 0x54baeb; continue;
      case 0x54baeb:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54baeb: mov di, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54baef: mov dl, byte ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54baf3: xor eax, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 54baf5: mov ecx, esi
        pc = 0x54baf7; continue;
      case 0x54baf7:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 54baf7: cmp word ptr [ecx], di
        if (!R.cL) { pc = 0x54bafe; continue; } // 54bafa: jge 0x54bafe
        pc = 0x54bafc; continue;
      case 0x54bafc:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54bafc: mov dl, al
        pc = 0x54bafe; continue;
      case 0x54bafe:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54bafe: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 54baff: add ecx, 2
        R.sub((R.eax >>> 0), 0xc, 32); // 54bb02: cmp eax, 0xc
        if (R.cf) { pc = 0x54baf7; continue; } // 54bb05: jb 0x54baf7
        pc = 0x54bb07; continue;
      case 0x54bb07:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54bb07: mov byte ptr [esp + 0x10], dl
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54bb0b: mov ax, di
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54bb0e: movsx edx, dl
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 54bb11: sub ax, word ptr [esi + edx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 54bb15: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 54bb19: mov eax, dword ptr [esp + 0x224]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 54bb20: test al, al
        if (R.zf) { pc = 0x54bcc3; continue; } // 54bb22: je 0x54bcc3
        pc = 0x54bb28; continue;
      case 0x54bb28:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 54bb28: cmp al, 1
        if (R.zf) { pc = 0x54bcc3; continue; } // 54bb2a: je 0x54bcc3
        pc = 0x54bb30; continue;
      case 0x54bb30:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 54bb30: cmp al, 2
        if (R.zf) { pc = 0x54bcc3; continue; } // 54bb32: je 0x54bcc3
        pc = 0x54bb38; continue;
      case 0x54bb38:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54bb38: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54bb3a: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54bb3f: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54bb43: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54bb49: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54bb4b: mov ecx, edx
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 54bb4d: lea edx, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54bb50: sar ecx, 7
        R.eax = ((R.ecx >>> 0)) | 0; // 54bb53: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54bb55: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bb58: add ecx, eax
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 54bb5a: lea eax, [esi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54bb5d: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bb60: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 54bb62: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54bb67: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54bb69: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54bb6c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54bb6e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bb71: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54bb73: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54bb75: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54bb77: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54bb78: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54bb7b: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54bb7d: sar eax, 2
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54bb80: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bb83: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54bb85: add ecx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 54bb87: test ebx, ebx
        R.eax = ((R.ecx >>> 0)) | 0; // 54bb89: mov eax, ecx
        if (R.zf) { pc = 0x54bb8e; continue; } // 54bb8b: je 0x54bb8e
        pc = 0x54bb8d; continue;
      case 0x54bb8d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54bb8d: dec eax
        pc = 0x54bb8e; continue;
      case 0x54bb8e:
        R.edx = R.eax < 0 ? -1 : 0; // 54bb8e: cdq 
        R.ecx = (0x7) | 0; // 54bb8f: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54bb94: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54bb96: test dx, dx
        if (R.cLE) { pc = 0x54bb9e; continue; } // 54bb99: jle 0x54bb9e
        pc = 0x54bb9b; continue;
      case 0x54bb9b:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54bb9b: dec edx
        pc = 0x54bba5; continue; // 54bb9c: jmp 0x54bba5
      case 0x54bb9e:
        if (!R.zf) { pc = 0x54bba5; continue; } // 54bb9e: jne 0x54bba5
        pc = 0x54bba0; continue;
      case 0x54bba0:
        R.edx = (0x6) | 0; // 54bba0: mov edx, 6
        pc = 0x54bba5; continue;
      case 0x54bba5:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54bba5: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54bba8: cmp eax, 6
        if (!R.cBE) { pc = 0x54bc4a; continue; } // 54bbab: ja 0x54bc4a
        pc = 0x54bbb1; continue;
      case 0x54bbb1:
        pc = [0x54bbcf, 0x54bbe6, 0x54bbfa, 0x54bc0e, 0x54bc22, 0x54bc36, 0x54bbb8][R.eax >>> 0]; continue; // 54bbb1: jmp dword ptr [eax*4 + 0x54beb0]
      case 0x54bbb8:
        R.push(0x9b8798); // 54bbb8: push 0x9b8798
        R.push(0xae2434); // 54bbbd: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bbc2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bbc7: add esp, 8
        pc = 0x54bc6f; continue; // 54bbca: jmp 0x54bc6f
      case 0x54bbcf:
        R.push(0x9b8790); // 54bbcf: push 0x9b8790
        R.push(0xae2434); // 54bbd4: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bbd9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bbde: add esp, 8
        pc = 0x54bc6f; continue; // 54bbe1: jmp 0x54bc6f
      case 0x54bbe6:
        R.push(0x9b8788); // 54bbe6: push 0x9b8788
        R.push(0xae2434); // 54bbeb: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bbf0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bbf5: add esp, 8
        pc = 0x54bc6f; continue; // 54bbf8: jmp 0x54bc6f
      case 0x54bbfa:
        R.push(0x9b877c); // 54bbfa: push 0x9b877c
        R.push(0xae2434); // 54bbff: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bc04: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bc09: add esp, 8
        pc = 0x54bc6f; continue; // 54bc0c: jmp 0x54bc6f
      case 0x54bc0e:
        R.push(0x9b8770); // 54bc0e: push 0x9b8770
        R.push(0xae2434); // 54bc13: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bc18: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bc1d: add esp, 8
        pc = 0x54bc6f; continue; // 54bc20: jmp 0x54bc6f
      case 0x54bc22:
        R.push(0x9b8768); // 54bc22: push 0x9b8768
        R.push(0xae2434); // 54bc27: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bc2c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bc31: add esp, 8
        pc = 0x54bc6f; continue; // 54bc34: jmp 0x54bc6f
      case 0x54bc36:
        R.push(0x9b875c); // 54bc36: push 0x9b875c
        R.push(0xae2434); // 54bc3b: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bc40: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bc45: add esp, 8
        pc = 0x54bc6f; continue; // 54bc48: jmp 0x54bc6f
      case 0x54bc4a:
        R.edi = (0xad9c64) | 0; // 54bc4a: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54bc4f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54bc52: xor eax, eax
        R.str('repne scasb'); // 54bc54: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54bc56: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54bc58: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54bc5a: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54bc5c: mov esi, edi
        R.edi = (0xae2434) | 0; // 54bc5e: mov edi, 0xae2434
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54bc63: shr ecx, 2
        R.str('rep movsd'); // 54bc66: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54bc68: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54bc6a: and ecx, 3
        R.str('rep movsb'); // 54bc6d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54bc6f; continue;
      case 0x54bc6f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54bc6f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54bc73: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54bc75: mov ax, word ptr [ebp + 2]
        R.push((R.eax >>> 0)); // 54bc79: push eax
        R.push((R.ecx >>> 0)); // 54bc7a: push ecx
        R.call(0x54d3b0, { n: 1, thisEcx: false, calleeClean: false }); // 54bc7b: call 0x54d3b0
        R.edx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 54bc80: movsx edx, word ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54bc85: add esp, 4
        R.push((R.eax >>> 0)); // 54bc88: push eax
        R.push(0x1); // 54bc89: push 1
        R.push((R.edx >>> 0)); // 54bc8b: push edx
        R.call(0x90c310, { n: 2, thisEcx: false, calleeClean: false }); // 54bc8c: call 0x90c310
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bc91: add esp, 8
        R.push((R.eax >>> 0)); // 54bc94: push eax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 54bc95: mov eax, dword ptr [esp + 0x228]
        R.push(0xae2434); // 54bc9c: push 0xae2434
        R.push(0x64); // 54bca1: push 0x64
        R.push(0x9b8aa0); // 54bca3: push 0x9b8aa0
        R.push((R.eax >>> 0)); // 54bca8: push eax
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 54bca9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 54bcae: add esp, 0x1c
        R.eax = (0x1) | 0; // 54bcb1: mov eax, 1
        R.esi = (R.pop()) | 0; // 54bcb6: pop esi
        R.ebx = (R.pop()) | 0; // 54bcb7: pop ebx
        R.edi = (R.pop()) | 0; // 54bcb8: pop edi
        R.ebp = (R.pop()) | 0; // 54bcb9: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54bcba: add esp, 0x208
        return R.ret(3); // 54bcc0: ret 0xc
      case 0x54bcc3:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 54bcc3: and eax, 0xff
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 54bcc8: sub eax, 0
        if (R.zf) { pc = 0x54bd08; continue; } // 54bccb: je 0x54bd08
        pc = 0x54bccd; continue;
      case 0x54bccd:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54bccd: dec eax
        if (R.zf) { pc = 0x54bd01; continue; } // 54bcce: je 0x54bd01
        pc = 0x54bcd0; continue;
      case 0x54bcd0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54bcd0: dec eax
        if (R.zf) { pc = 0x54bcfa; continue; } // 54bcd1: je 0x54bcfa
        pc = 0x54bcd3; continue;
      case 0x54bcd3:
        R.edi = (0xad9c64) | 0; // 54bcd3: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54bcd8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54bcdb: xor eax, eax
        R.str('repne scasb'); // 54bcdd: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54bcdf: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54bce1: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54bce3: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54bce5: mov esi, edi
        R.edi = (0xae2484) | 0; // 54bce7: mov edi, 0xae2484
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54bcec: shr ecx, 2
        R.str('rep movsd'); // 54bcef: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54bcf1: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54bcf3: and ecx, 3
        R.str('rep movsb'); // 54bcf6: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54bd1a; continue; // 54bcf8: jmp 0x54bd1a
      case 0x54bcfa:
        R.push(0x9b8a98); // 54bcfa: push 0x9b8a98
        pc = 0x54bd0d; continue; // 54bcff: jmp 0x54bd0d
      case 0x54bd01:
        R.push(0x9b8a8c); // 54bd01: push 0x9b8a8c
        pc = 0x54bd0d; continue; // 54bd06: jmp 0x54bd0d
      case 0x54bd08:
        R.push(0x9b8a84); // 54bd08: push 0x9b8a84
        pc = 0x54bd0d; continue;
      case 0x54bd0d:
        R.push(0xae2484); // 54bd0d: push 0xae2484
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bd12: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bd17: add esp, 8
        pc = 0x54bd1a; continue;
      case 0x54bd1a:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 54bd1a: xor esi, esi
        R.eax = (0x51eb851f) | 0; // 54bd1c: mov eax, 0x51eb851f
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54bd21: mov si, word ptr [ebp + 2]
        R.esi = (R.sub((R.esi >>> 0), 0x640, 32)) | 0; // 54bd25: sub esi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54bd2b: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 54bd2d: mov ecx, edx
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 54bd2f: lea edx, [esi + esi*8]
        R.ecx = (R.sar((R.ecx >>> 0), 0x7, 32)) | 0; // 54bd32: sar ecx, 7
        R.eax = ((R.ecx >>> 0)) | 0; // 54bd35: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54bd37: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bd3a: add ecx, eax
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 54bd3c: lea eax, [esi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54bd3f: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bd42: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 54bd44: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54bd49: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54bd4b: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54bd4e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54bd50: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bd53: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 54bd55: mov eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54bd57: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 54bd59: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54bd5a: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54bd5d: add eax, edx
        R.edx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 54bd5f: movsx edx, word ptr [ebp]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54bd63: sar eax, 2
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 54bd66: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54bd68: add ecx, edx
        R.eax = ((R.ecx >>> 0)) | 0; // 54bd6a: mov eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 54bd6c: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54bd6f: test ecx, ecx
        if (R.zf) { pc = 0x54bd74; continue; } // 54bd71: je 0x54bd74
        pc = 0x54bd73; continue;
      case 0x54bd73:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54bd73: dec eax
        pc = 0x54bd74; continue;
      case 0x54bd74:
        R.edx = R.eax < 0 ? -1 : 0; // 54bd74: cdq 
        R.ecx = (0x7) | 0; // 54bd75: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54bd7a: idiv ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 54bd7c: test dx, dx
        if (R.cLE) { pc = 0x54bd84; continue; } // 54bd7f: jle 0x54bd84
        pc = 0x54bd81; continue;
      case 0x54bd81:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54bd81: dec edx
        pc = 0x54bd8b; continue; // 54bd82: jmp 0x54bd8b
      case 0x54bd84:
        if (!R.zf) { pc = 0x54bd8b; continue; } // 54bd84: jne 0x54bd8b
        pc = 0x54bd86; continue;
      case 0x54bd86:
        R.edx = (0x6) | 0; // 54bd86: mov edx, 6
        pc = 0x54bd8b; continue;
      case 0x54bd8b:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54bd8b: movsx eax, dx
        R.sub((R.eax >>> 0), 0x6, 32); // 54bd8e: cmp eax, 6
        if (!R.cBE) { pc = 0x54be30; continue; } // 54bd91: ja 0x54be30
        pc = 0x54bd97; continue;
      case 0x54bd97:
        pc = [0x54bdb5, 0x54bdcc, 0x54bde0, 0x54bdf4, 0x54be08, 0x54be1c, 0x54bd9e][R.eax >>> 0]; continue; // 54bd97: jmp dword ptr [eax*4 + 0x54becc]
      case 0x54bd9e:
        R.push(0x9b8798); // 54bd9e: push 0x9b8798
        R.push(0xae2434); // 54bda3: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bda8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bdad: add esp, 8
        pc = 0x54be55; continue; // 54bdb0: jmp 0x54be55
      case 0x54bdb5:
        R.push(0x9b8790); // 54bdb5: push 0x9b8790
        R.push(0xae2434); // 54bdba: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bdbf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bdc4: add esp, 8
        pc = 0x54be55; continue; // 54bdc7: jmp 0x54be55
      case 0x54bdcc:
        R.push(0x9b8788); // 54bdcc: push 0x9b8788
        R.push(0xae2434); // 54bdd1: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bdd6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bddb: add esp, 8
        pc = 0x54be55; continue; // 54bdde: jmp 0x54be55
      case 0x54bde0:
        R.push(0x9b877c); // 54bde0: push 0x9b877c
        R.push(0xae2434); // 54bde5: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bdea: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54bdef: add esp, 8
        pc = 0x54be55; continue; // 54bdf2: jmp 0x54be55
      case 0x54bdf4:
        R.push(0x9b8770); // 54bdf4: push 0x9b8770
        R.push(0xae2434); // 54bdf9: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54bdfe: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54be03: add esp, 8
        pc = 0x54be55; continue; // 54be06: jmp 0x54be55
      case 0x54be08:
        R.push(0x9b8768); // 54be08: push 0x9b8768
        R.push(0xae2434); // 54be0d: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54be12: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54be17: add esp, 8
        pc = 0x54be55; continue; // 54be1a: jmp 0x54be55
      case 0x54be1c:
        R.push(0x9b875c); // 54be1c: push 0x9b875c
        R.push(0xae2434); // 54be21: push 0xae2434
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54be26: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54be2b: add esp, 8
        pc = 0x54be55; continue; // 54be2e: jmp 0x54be55
      case 0x54be30:
        R.edi = (0xad9c64) | 0; // 54be30: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54be35: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54be38: xor eax, eax
        R.str('repne scasb'); // 54be3a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54be3c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54be3e: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 54be40: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54be42: mov esi, edi
        R.edi = (0xae2434) | 0; // 54be44: mov edi, 0xae2434
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54be49: shr ecx, 2
        R.str('rep movsd'); // 54be4c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 54be4e: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54be50: and ecx, 3
        R.str('rep movsb'); // 54be53: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x54be55; continue;
      case 0x54be55:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54be55: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54be59: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54be5b: mov ax, word ptr [ebp + 2]
        R.push(0xae2484); // 54be5f: push 0xae2484
        R.push((R.eax >>> 0)); // 54be64: push eax
        R.push((R.ecx >>> 0)); // 54be65: push ecx
        R.call(0x54d3b0, { n: 1, thisEcx: false, calleeClean: false }); // 54be66: call 0x54d3b0
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 54be6b: movsx edx, word ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54be70: add esp, 4
        R.push((R.eax >>> 0)); // 54be73: push eax
        R.push(0x1); // 54be74: push 1
        R.push((R.edx >>> 0)); // 54be76: push edx
        R.call(0x90c310, { n: 2, thisEcx: false, calleeClean: false }); // 54be77: call 0x90c310
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54be7c: add esp, 8
        R.push((R.eax >>> 0)); // 54be7f: push eax
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 54be80: mov eax, dword ptr [esp + 0x22c]
        R.push(0xae2434); // 54be87: push 0xae2434
        R.push(0x64); // 54be8c: push 0x64
        R.push(0x9b89f8); // 54be8e: push 0x9b89f8
        R.push((R.eax >>> 0)); // 54be93: push eax
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 54be94: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 54be99: add esp, 0x20
        R.eax = (0x1) | 0; // 54be9c: mov eax, 1
        R.esi = (R.pop()) | 0; // 54bea1: pop esi
        R.ebx = (R.pop()) | 0; // 54bea2: pop ebx
        R.edi = (R.pop()) | 0; // 54bea3: pop edi
        R.ebp = (R.pop()) | 0; // 54bea4: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 54bea5: add esp, 0x208
        return R.ret(3); // 54beab: ret 0xc
      default: throw new Error(`f_54ba20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
