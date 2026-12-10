// 0x402ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90ba90=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_402ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x402ac0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x402ac0:
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0xffff, 16); // 402ac0: cmp word ptr [esp + 0x38], -1
        R.push((R.ebx >>> 0)); // 402ac6: push ebx
        R.push((R.ebp >>> 0)); // 402ac7: push ebp
        R.push((R.esi >>> 0)); // 402ac8: push esi
        R.push((R.edi >>> 0)); // 402ac9: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 402aca: mov ebp, ecx
        if (R.zf) { pc = 0x402b14; continue; } // 402acc: je 0x402b14
        pc = 0x402ace; continue;
      case 0x402ace:
        R.ecx = (0x7) | 0; // 402ace: mov ecx, 7
        R.eax = (0x1010101) | 0; // 402ad3: mov eax, 0x1010101
        R.edi = (((R.ebp + 0xbad) | 0)) | 0; // 402ad8: lea edi, [ebp + 0xbad]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 402ade: xor edx, edx
        R.str('rep stosd'); // 402ae0: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 402ae2: stosw word ptr es:[edi], ax
        R.ecx = (0x7) | 0; // 402ae4: mov ecx, 7
        R.eax = (0x1010101) | 0; // 402ae9: mov eax, 0x1010101
        R.edi = (((R.ebp + 0xbcb) | 0)) | 0; // 402aee: lea edi, [ebp + 0xbcb]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 402af4: xor ebx, ebx
        R.str('rep stosd'); // 402af6: rep stosd dword ptr es:[edi], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 402af8: mov dword ptr [esp + 0x2c], edx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 402afc: xor esi, esi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x1); // 402afe: mov byte ptr [esp + 0x30], 1
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 402b03: mov byte ptr [esp + 0x38], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 402b08: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 402b0c: mov dword ptr [esp + 0x3c], edx
        R.str('stosw'); // 402b10: stosw word ptr es:[edi], ax
        pc = 0x402b68; continue; // 402b12: jmp 0x402b68
      case 0x402b14:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 402b14: mov ebx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 402b18: mov edx, dword ptr [esp + 0x28]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 402b1c: cmp ebx, edx
        if (R.cLE) { pc = 0x402b3c; continue; } // 402b1e: jle 0x402b3c
        pc = 0x402b20; continue;
      case 0x402b20:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 402b20: lea eax, [esp + 0x28]
        R.push(0x4); // 402b24: push 4
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 402b26: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 402b2a: push eax
        R.push((R.ecx >>> 0)); // 402b2b: push ecx
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 402b2c: call 0x90ba90
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 402b31: mov edx, dword ptr [esp + 0x34]
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 402b35: mov ebx, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 402b39: add esp, 0xc
        pc = 0x402b3c; continue;
      case 0x402b3c:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 402b3c: mov esi, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 402b40: mov eax, dword ptr [esp + 0x2c]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 402b44: cmp esi, eax
        if (R.cLE) { pc = 0x402b68; continue; } // 402b46: jle 0x402b68
        pc = 0x402b48; continue;
      case 0x402b48:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 402b48: lea edx, [esp + 0x2c]
        R.push(0x4); // 402b4c: push 4
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 402b4e: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 402b52: push edx
        R.push((R.eax >>> 0)); // 402b53: push eax
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 402b54: call 0x90ba90
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 402b59: mov edx, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 402b5d: mov esi, dword ptr [esp + 0x30]
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 402b61: mov ebx, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 402b65: add esp, 0xc
        pc = 0x402b68; continue;
      case 0x402b68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 402b68: xor eax, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 402b6a: test ebx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 402b6c: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 402b6f: dec eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 402b70: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.ebx >>> 0), 32)) | 0; // 402b72: and eax, ebx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 402b74: test esi, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 402b76: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 402b79: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & (R.esi >>> 0), 32)) | 0; // 402b7a: and ecx, esi
        R.sub((R.edx >>> 0), 0x31f, 32); // 402b7c: cmp edx, 0x31f
        if (R.cL) { pc = 0x402b89; continue; } // 402b82: jl 0x402b89
        pc = 0x402b84; continue;
      case 0x402b84:
        R.edx = (0x31f) | 0; // 402b84: mov edx, 0x31f
        pc = 0x402b89; continue;
      case 0x402b89:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 402b89: mov edi, dword ptr [esp + 0x2c]
        R.esi = (0x257) | 0; // 402b8d: mov esi, 0x257
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 402b92: cmp edi, esi
        if (R.cL) { pc = 0x402b9a; continue; } // 402b94: jl 0x402b9a
        pc = 0x402b96; continue;
      case 0x402b96:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 402b96: mov dword ptr [esp + 0x2c], esi
        pc = 0x402b9a; continue;
      case 0x402b9a:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 402b9a: mov dword ptr [ebp], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402b9d: mov al, byte ptr [esp + 0x38]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 402ba1: mov dword ptr [ebp + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 402ba4: mov ecx, dword ptr [esp + 0x2c]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 402ba8: mov dword ptr [ebp + 8], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402bab: mov dl, byte ptr [esp + 0x30]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 402baf: mov dword ptr [ebp + 0xc], ecx
        R.m.w8(((R.ebp + 0xbac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 402bb2: mov byte ptr [ebp + 0xbac], al
        R.ecx = (0xc) | 0; // 402bb8: mov ecx, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 402bbd: xor eax, eax
        R.edi = (((R.ebp + 0xb7a) | 0)) | 0; // 402bbf: lea edi, [ebp + 0xb7a]
        R.m.w8(((R.ebp + 0xbab) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 402bc5: mov byte ptr [ebp + 0xbab], dl
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, 0x7fffffff); // 402bcb: mov dword ptr [ebp + 0x10], 0x7fffffff
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, 0x0); // 402bd2: mov dword ptr [ebp + 0x14], 0
        R.str('rep stosd'); // 402bd9: rep stosd dword ptr es:[edi], eax
        R.str('stosb'); // 402bdb: stosb byte ptr es:[edi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402bdc: mov ax, word ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402be1: mov cx, word ptr [esp + 0x44]
        R.m.w16(((R.ebp + 0x20e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 402be6: mov word ptr [ebp + 0x20e], ax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 402bed: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.ebp + 0x204) | 0) >>> 0, (R.eax >>> 0)); // 402bf1: mov dword ptr [ebp + 0x204], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 402bf7: mov eax, dword ptr [esp + 0x18]
        R.m.w32(((R.ebp + 0x208) | 0) >>> 0, (R.eax >>> 0)); // 402bfb: mov dword ptr [ebp + 0x208], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402c01: mov ax, word ptr [esp + 0x1c]
        R.m.w16(((R.ebp + 0xb72) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 402c06: mov word ptr [ebp + 0xb72], ax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 402c0d: mov eax, dword ptr [esp + 0x40]
        R.m.w16(((R.ebp + 0x20c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 402c11: mov word ptr [ebp + 0x20c], cx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 402c18: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 402c1a: or ecx, 0xffffffff
        R.m.w32(((R.ebp + 0xbed) | 0) >>> 0, (R.edx >>> 0)); // 402c1d: mov dword ptr [ebp + 0xbed], edx
        R.logic((R.eax >>> 0) & 0x80000, 32); // 402c23: test eax, 0x80000
        R.m.w32(((R.ebp + 0x200) | 0) >>> 0, (R.edx >>> 0)); // 402c28: mov dword ptr [ebp + 0x200], edx
        R.m.w32(((R.ebp + 0xba6) | 0) >>> 0, (R.edx >>> 0)); // 402c2e: mov dword ptr [ebp + 0xba6], edx
        R.m.w16(((R.ebp + 0x210) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 402c34: mov word ptr [ebp + 0x210], cx
        R.m.w32(((R.ebp + 0xbe9) | 0) >>> 0, 0x1); // 402c3b: mov dword ptr [ebp + 0xbe9], 1
        R.m.w16(((R.ebp + 0xb76) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 402c45: mov word ptr [ebp + 0xb76], cx
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 402c4c: mov dword ptr [ebp + 0x18], eax
        R.m.w32(((R.ebp + 0x1fc) | 0) >>> 0, (R.ecx >>> 0)); // 402c4f: mov dword ptr [ebp + 0x1fc], ecx
        if (!R.zf) { pc = 0x402d08; continue; } // 402c55: jne 0x402d08
        pc = 0x402c5b; continue;
      case 0x402c5b:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 402c5b: mov esi, dword ptr [esp + 0x34]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 402c5f: cmp esi, edx
        if (R.zf) { pc = 0x402c8e; continue; } // 402c61: je 0x402c8e
        pc = 0x402c63; continue;
      case 0x402c63:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402c63: mov cl, byte ptr [ebp + 0xbab]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 402c69: test cl, cl
        if (R.cBE) { pc = 0x402c8e; continue; } // 402c6b: jbe 0x402c8e
        pc = 0x402c6d; continue;
      case 0x402c6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 402c6d: cmp cl, 0x1e
        if (!R.cf) { pc = 0x402c8e; continue; } // 402c70: jae 0x402c8e
        pc = 0x402c72; continue;
      case 0x402c72:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 402c72: and ecx, 0xff
        R.edi = (((R.ebp + 0xbad) | 0)) | 0; // 402c78: lea edi, [ebp + 0xbad]
        R.eax = ((R.ecx >>> 0)) | 0; // 402c7e: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 402c80: shr ecx, 2
        R.str('rep movsd'); // 402c83: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 402c85: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 402c87: and ecx, 3
        R.str('rep movsb'); // 402c8a: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x402caf; continue; // 402c8c: jmp 0x402caf
      case 0x402c8e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 402c8e: xor ecx, ecx
        R.eax = (0x1010101) | 0; // 402c90: mov eax, 0x1010101
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402c95: mov cl, byte ptr [ebp + 0xbab]
        R.edi = (((R.ebp + 0xbad) | 0)) | 0; // 402c9b: lea edi, [ebp + 0xbad]
        R.esi = ((R.ecx >>> 0)) | 0; // 402ca1: mov esi, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 402ca3: shr ecx, 2
        R.str('rep stosd'); // 402ca6: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 402ca8: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 402caa: and ecx, 3
        R.str('rep stosb'); // 402cad: rep stosb byte ptr es:[edi], al
        pc = 0x402caf; continue;
      case 0x402caf:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 402caf: mov esi, dword ptr [esp + 0x3c]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 402cb3: cmp esi, edx
        if (R.zf) { pc = 0x402ce7; continue; } // 402cb5: je 0x402ce7
        pc = 0x402cb7; continue;
      case 0x402cb7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402cb7: mov cl, byte ptr [ebp + 0xbac]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 402cbd: test cl, cl
        if (R.cBE) { pc = 0x402ce7; continue; } // 402cbf: jbe 0x402ce7
        pc = 0x402cc1; continue;
      case 0x402cc1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 402cc1: cmp cl, 0x1e
        if (!R.cf) { pc = 0x402ce7; continue; } // 402cc4: jae 0x402ce7
        pc = 0x402cc6; continue;
      case 0x402cc6:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 402cc6: and ecx, 0xff
        R.edi = (((R.ebp + 0xbcb) | 0)) | 0; // 402ccc: lea edi, [ebp + 0xbcb]
        R.edx = ((R.ecx >>> 0)) | 0; // 402cd2: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 402cd4: shr ecx, 2
        R.str('rep movsd'); // 402cd7: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 402cd9: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 402cdb: and ecx, 3
        R.str('rep movsb'); // 402cde: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 402ce0: pop edi
        R.esi = (R.pop()) | 0; // 402ce1: pop esi
        R.ebp = (R.pop()) | 0; // 402ce2: pop ebp
        R.ebx = (R.pop()) | 0; // 402ce3: pop ebx
        return R.ret(14); // 402ce4: ret 0x38
      case 0x402ce7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 402ce7: xor ecx, ecx
        R.eax = (0x1010101) | 0; // 402ce9: mov eax, 0x1010101
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402cee: mov cl, byte ptr [ebp + 0xbac]
        R.edi = (((R.ebp + 0xbcb) | 0)) | 0; // 402cf4: lea edi, [ebp + 0xbcb]
        R.edx = ((R.ecx >>> 0)) | 0; // 402cfa: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 402cfc: shr ecx, 2
        R.str('rep stosd'); // 402cff: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 402d01: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 402d03: and ecx, 3
        R.str('rep stosb'); // 402d06: rep stosb byte ptr es:[edi], al
        pc = 0x402d08; continue;
      case 0x402d08:
        R.edi = (R.pop()) | 0; // 402d08: pop edi
        R.esi = (R.pop()) | 0; // 402d09: pop esi
        R.ebp = (R.pop()) | 0; // 402d0a: pop ebp
        R.ebx = (R.pop()) | 0; // 402d0b: pop ebx
        return R.ret(14); // 402d0c: ret 0x38
      default: throw new Error(`f_402ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
