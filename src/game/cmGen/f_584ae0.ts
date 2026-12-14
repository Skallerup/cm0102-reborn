// 0x584ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4bf850=4, 86a800=3tc, 86b0b0=3tc, 86bdd0=5tc, 86c000=5tc, 86c1d0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_584ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x584ae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x584ae0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584ae0: mov al, byte ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 584ae4: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 584ae5: or ebx, 0xffffffff
        R.push((R.esi >>> 0)); // 584ae8: push esi
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 584ae9: cmp al, bl
        R.push((R.edi >>> 0)); // 584aeb: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 584aec: mov esi, ecx
        if (!R.zf) { pc = 0x584bb2; continue; } // 584aee: jne 0x584bb2
        pc = 0x584af4; continue;
      case 0x584af4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584af4: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 584af8: test al, al
        if (R.zf) { pc = 0x584b37; continue; } // 584afa: je 0x584b37
        pc = 0x584afc; continue;
      case 0x584afc:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 584afc: cmp al, 1
        if (R.zf) { pc = 0x584b37; continue; } // 584afe: je 0x584b37
        pc = 0x584b00; continue;
      case 0x584b00:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 584b00: cmp al, bl
        if (R.zf) { pc = 0x584b0c; continue; } // 584b02: je 0x584b0c
        pc = 0x584b04; continue;
      case 0x584b04:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 584b04: cmp al, 2
        if (!R.zf) { pc = 0x584d4e; continue; } // 584b06: jne 0x584d4e
        pc = 0x584b0c; continue;
      case 0x584b0c:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584b0c: mov edi, dword ptr [esp + 0x20]
        R.push(0x2); // 584b10: push 2
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b12: mov ax, word ptr [edi + 0x34]
        R.push((R.eax >>> 0)); // 584b16: push eax
        R.push(0x14); // 584b17: push 0x14
        R.push(0x1); // 584b19: push 1
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 584b1b: call 0x4bf850
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b20: mov cx, word ptr [edi + 0x30]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b24: mov dx, word ptr [edi + 0x32]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 584b28: add esp, 0x10
        R.push((R.eax >>> 0)); // 584b2b: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584b2c: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 584b2f: push ecx
        R.push((R.edx >>> 0)); // 584b30: push edx
        R.push((R.eax >>> 0)); // 584b31: push eax
        pc = 0x584d38; continue; // 584b32: jmp 0x584d38
      case 0x584b37:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584b37: mov ecx, dword ptr [esp + 0x20]
        R.push(0x2); // 584b3b: push 2
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b3d: mov ax, word ptr [ecx + 0x34]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 584b41: test ax, ax
        if (!R.zf) { pc = 0x584b81; continue; } // 584b44: jne 0x584b81
        pc = 0x584b46; continue;
      case 0x584b46:
        R.push(0x0); // 584b46: push 0
        R.push(0x14); // 584b48: push 0x14
        R.push(0x1); // 584b4a: push 1
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 584b4c: call 0x4bf850
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 584b51: mov edx, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b57: mov cx, word ptr [esi + 0x3a]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 584b5b: add esp, 0x10
        R.push((R.eax >>> 0)); // 584b5e: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584b5f: mov ax, word ptr [edx + 0x6f]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584b63: mov edx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 584b66: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 584b67: mov eax, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 584b6b: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584b6c: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 584b72: push edx
        R.push((R.eax >>> 0)); // 584b73: push eax
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 584b74: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 584b79: pop edi
        R.esi = (R.pop()) | 0; // 584b7a: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584b7b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584b7d: pop ebx
        return R.ret(6); // 584b7e: ret 0x18
      case 0x584b81:
        R.push((R.eax >>> 0)); // 584b81: push eax
        R.push(0x14); // 584b82: push 0x14
        R.push(0x1); // 584b84: push 1
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 584b86: call 0x4bf850
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584b8b: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584b8e: mov edx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 584b92: add esp, 0x10
        R.push((R.eax >>> 0)); // 584b95: push eax
        R.push(0x0); // 584b96: push 0
        R.push(0x41c); // 584b98: push 0x41c
        R.push((R.ecx >>> 0)); // 584b9d: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584b9e: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 584ba4: push edx
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 584ba5: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 584baa: pop edi
        R.esi = (R.pop()) | 0; // 584bab: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584bac: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584bae: pop ebx
        return R.ret(6); // 584baf: ret 0x18
      case 0x584bb2:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 584bb2: cmp al, 8
        if (!R.cL) { pc = 0x584c13; continue; } // 584bb4: jge 0x584c13
        pc = 0x584bb6; continue;
      case 0x584bb6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584bb6: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 584bba: cmp al, 6
        if (!R.zf) { pc = 0x584be2; continue; } // 584bbc: jne 0x584be2
        pc = 0x584bbe; continue;
      case 0x584bbe:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584bbe: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 584bc1: mov ecx, dword ptr [esp + 0x10]
        R.push(0x32); // 584bc5: push 0x32
        R.push((R.ebx >>> 0)); // 584bc7: push ebx
        R.push(0x44a); // 584bc8: push 0x44a
        R.push((R.eax >>> 0)); // 584bcd: push eax
        R.push((R.ecx >>> 0)); // 584bce: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584bcf: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 584bd5: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 584bda: pop edi
        R.esi = (R.pop()) | 0; // 584bdb: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584bdc: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584bde: pop ebx
        return R.ret(6); // 584bdf: ret 0x18
      case 0x584be2:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 584be2: cmp al, 0xfe
        if (!R.zf) { pc = 0x584d4e; continue; } // 584be4: jne 0x584d4e
        pc = 0x584bea; continue;
      case 0x584bea:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584bea: mov edx, dword ptr [esi + 4]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 584bed: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584bf1: mov ecx, dword ptr [0xdd7f00]
        R.push(0x32); // 584bf7: push 0x32
        R.push(0x449); // 584bf9: push 0x449
        R.push((R.edx >>> 0)); // 584bfe: push edx
        R.push((R.esi >>> 0)); // 584bff: push esi
        R.call(0x86c1d0, { n: 4, thisEcx: true, calleeClean: true }); // 584c00: call 0x86c1d0
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 584c05: mov dword ptr [esi + 0x1db], ebx
        R.edi = (R.pop()) | 0; // 584c0b: pop edi
        R.esi = (R.pop()) | 0; // 584c0c: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584c0d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584c0f: pop ebx
        return R.ret(6); // 584c10: ret 0x18
      case 0x584c13:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 584c13: cmp al, 0xc
        if (!R.cL) { pc = 0x584c72; continue; } // 584c15: jge 0x584c72
        pc = 0x584c17; continue;
      case 0x584c17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584c17: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 584c1b: cmp al, 6
        if (!R.zf) { pc = 0x584c41; continue; } // 584c1d: jne 0x584c41
        pc = 0x584c1f; continue;
      case 0x584c1f:
        R.push(0x32); // 584c1f: push 0x32
        R.push(0x78); // 584c21: push 0x78
        pc = 0x584c23; continue;
      case 0x584c23:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584c23: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 584c26: mov ecx, dword ptr [esp + 0x18]
        R.push(0x0); // 584c2a: push 0
        R.push((R.eax >>> 0)); // 584c2c: push eax
        R.push((R.ecx >>> 0)); // 584c2d: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584c2e: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 584c34: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 584c39: pop edi
        R.esi = (R.pop()) | 0; // 584c3a: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584c3b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584c3d: pop ebx
        return R.ret(6); // 584c3e: ret 0x18
      case 0x584c41:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 584c41: cmp al, 0xfe
        if (!R.zf) { pc = 0x584d4e; continue; } // 584c43: jne 0x584d4e
        pc = 0x584c49; continue;
      case 0x584c49:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584c49: mov edx, dword ptr [esi + 4]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 584c4c: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584c50: mov ecx, dword ptr [0xdd7f00]
        R.push(0x32); // 584c56: push 0x32
        R.push(0x44a); // 584c58: push 0x44a
        R.push((R.edx >>> 0)); // 584c5d: push edx
        R.push((R.esi >>> 0)); // 584c5e: push esi
        R.call(0x86c1d0, { n: 4, thisEcx: true, calleeClean: true }); // 584c5f: call 0x86c1d0
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 584c64: mov dword ptr [esi + 0x1db], ebx
        R.edi = (R.pop()) | 0; // 584c6a: pop edi
        R.esi = (R.pop()) | 0; // 584c6b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584c6c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584c6e: pop ebx
        return R.ret(6); // 584c6f: ret 0x18
      case 0x584c72:
        if (!R.zf) { pc = 0x584d4e; continue; } // 584c72: jne 0x584d4e
        pc = 0x584c78; continue;
      case 0x584c78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584c78: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 584c7c: cmp al, 1
        if (!R.zf) { pc = 0x584ca8; continue; } // 584c7e: jne 0x584ca8
        pc = 0x584c80; continue;
      case 0x584c80:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 584c80: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584c84: mov ecx, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 584c88: mov esi, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 584c8c: push eax
        R.push((R.ecx >>> 0)); // 584c8d: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584c8e: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 584c94: push esi
        R.call(0x86a800, { n: 3, thisEcx: true, calleeClean: true }); // 584c95: call 0x86a800
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 584c9a: mov dword ptr [esi + 0x1db], ebx
        R.edi = (R.pop()) | 0; // 584ca0: pop edi
        R.esi = (R.pop()) | 0; // 584ca1: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584ca2: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584ca4: pop ebx
        return R.ret(6); // 584ca5: ret 0x18
      case 0x584ca8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 584ca8: cmp al, 2
        if (!R.zf) { pc = 0x584cd4; continue; } // 584caa: jne 0x584cd4
        pc = 0x584cac; continue;
      case 0x584cac:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 584cac: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584cb0: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 584cb4: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584cb8: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 584cbe: push edx
        R.push((R.eax >>> 0)); // 584cbf: push eax
        R.push((R.esi >>> 0)); // 584cc0: push esi
        R.call(0x86b0b0, { n: 3, thisEcx: true, calleeClean: true }); // 584cc1: call 0x86b0b0
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 584cc6: mov dword ptr [esi + 0x1db], ebx
        R.edi = (R.pop()) | 0; // 584ccc: pop edi
        R.esi = (R.pop()) | 0; // 584ccd: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584cce: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584cd0: pop ebx
        return R.ret(6); // 584cd1: ret 0x18
      case 0x584cd4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 584cd4: test al, al
        if (!R.zf) { pc = 0x584d11; continue; } // 584cd6: jne 0x584d11
        pc = 0x584cd8; continue;
      case 0x584cd8:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584cd8: mov edi, dword ptr [esp + 0x20]
        R.push(0x2); // 584cdc: push 2
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584cde: mov cx, word ptr [edi + 0x34]
        R.push((R.ecx >>> 0)); // 584ce2: push ecx
        R.push(0x64); // 584ce3: push 0x64
        R.push(0x4b); // 584ce5: push 0x4b
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 584ce7: call 0x4bf850
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 584cec: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 584cef: add esp, 0x10
        R.ecx = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 584cf2: mov ecx, dword ptr [edx + 0x30]
        R.push((R.eax >>> 0)); // 584cf5: push eax
        R.eax = (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 584cf6: movsx eax, word ptr [edi + 0x34]
        R.ecx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 584cfa: mov ecx, dword ptr [ecx + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 584d00: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 584d03: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 8 + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584d06: mov dx, word ptr [ecx + eax*8 + 0x6f]
        R.push((R.edx >>> 0)); // 584d0b: push edx
        pc = 0x584c23; continue; // 584d0c: jmp 0x584c23
      case 0x584d11:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 584d11: cmp al, bl
        if (!R.zf) { pc = 0x584d4e; continue; } // 584d13: jne 0x584d4e
        pc = 0x584d15; continue;
      case 0x584d15:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584d15: mov edi, dword ptr [esp + 0x20]
        R.push(0x2); // 584d19: push 2
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584d1b: mov dx, word ptr [edi + 0x34]
        R.push((R.edx >>> 0)); // 584d1f: push edx
        R.push(0x64); // 584d20: push 0x64
        R.push(0x4b); // 584d22: push 0x4b
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 584d24: call 0x4bf850
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 584d29: mov ecx, dword ptr [esi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 584d2c: add esp, 0x10
        R.push((R.eax >>> 0)); // 584d2f: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584d30: mov ax, word ptr [edi + 0x30]
        R.push((R.eax >>> 0)); // 584d34: push eax
        R.push(0x0); // 584d35: push 0
        R.push((R.ecx >>> 0)); // 584d37: push ecx
        pc = 0x584d38; continue;
      case 0x584d38:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 584d38: mov esi, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 584d3c: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 584d42: push esi
        R.call(0x86c000, { n: 5, thisEcx: true, calleeClean: true }); // 584d43: call 0x86c000
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 584d48: mov dword ptr [esi + 0x1db], ebx
        pc = 0x584d4e; continue;
      case 0x584d4e:
        R.edi = (R.pop()) | 0; // 584d4e: pop edi
        R.esi = (R.pop()) | 0; // 584d4f: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584d50: xor eax, eax
        R.ebx = (R.pop()) | 0; // 584d52: pop ebx
        return R.ret(6); // 584d53: ret 0x18
      default: throw new Error(`f_584ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
