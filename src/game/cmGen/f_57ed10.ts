// 0x57ed10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 57d9d0=1tc, 5e8290=9, 684230=0t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57ed10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57ed10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57ed10:
        R.push(0xffffffff); // 57ed10: push -1
        R.push(0x9588ce); // 57ed12: push 0x9588ce
        R.eax = (0) | 0; // 57ed17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57ed1d: push eax
        /* fs */ // 57ed1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 57ed25: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 57ed2b: push ebx
        R.push((R.ebp >>> 0)); // 57ed2c: push ebp
        R.push((R.esi >>> 0)); // 57ed2d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57ed2e: mov esi, ecx
        R.push((R.edi >>> 0)); // 57ed30: push edi
        R.edi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 57ed31: mov edi, dword ptr [esp + 0x42c]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57ed38: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57ed3a: lea ecx, [esp + 0x14]
        R.push(0x0); // 57ed3e: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 57ed40: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 57ed44: push ecx
        R.push((R.edx >>> 0)); // 57ed45: push edx
        R.push((R.edi >>> 0)); // 57ed46: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57ed47: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57ed49: call dword ptr [eax + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 57ed4c: mov ebx, dword ptr [esp + 0x430]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57ed53: mov dword ptr [esp + 0x10], eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 57ed57: test ebx, ebx
        if (!R.zf) { pc = 0x57ee64; continue; } // 57ed59: jne 0x57ee64
        pc = 0x57ed5f; continue;
      case 0x57ed5f:
        R.push((R.edi >>> 0)); // 57ed5f: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57ed60: mov ecx, esi
        R.call(0x57d9d0, { n: 1, thisEcx: true, calleeClean: true }); // 57ed62: call 0x57d9d0
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57ed67: movsx ebp, ax
        R.m.w32(((R.esp + 0x434) | 0) >>> 0, (R.eax >>> 0)); // 57ed6a: mov dword ptr [esp + 0x434], eax
        R.eax = (((R.ebp * 4) | 0)) | 0; // 57ed71: lea eax, [ebp*4]
        R.push((R.eax >>> 0)); // 57ed78: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57ed79: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 57ed7e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ed80: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 57ed83: test ebx, ebx
        if (!R.zf) { pc = 0x57edba; continue; } // 57ed85: jne 0x57edba
        pc = 0x57ed87; continue;
      case 0x57ed87:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 57ed87: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 57ed8b: lea edx, [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 57ed92: push ecx
        R.push((R.edx >>> 0)); // 57ed93: push edx
        R.push((R.eax >>> 0)); // 57ed94: push eax
        R.push((R.eax >>> 0)); // 57ed95: push eax
        R.push(0x9c4674); // 57ed96: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57ed9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57eda0: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 57eda3: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 57eda7: lea ecx, [esp + 0x21c]
        R.push(0x3b4); // 57edae: push 0x3b4
        R.push((R.eax >>> 0)); // 57edb3: push eax
        R.push((R.ecx >>> 0)); // 57edb4: push ecx
        pc = 0x57eeca; continue; // 57edb5: jmp 0x57eeca
      case 0x57edba:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 57edba: test ebp, ebp
        if (R.cLE) { pc = 0x57eddd; continue; } // 57edbc: jle 0x57eddd
        pc = 0x57edbe; continue;
      case 0x57edbe:
        R.eax = (((R.edi + R.edi * 2 + 0x3) | 0)) | 0; // 57edbe: lea eax, [edi + edi*2 + 3]
        R.ecx = ((R.ebx >>> 0)) | 0; // 57edc2: mov ecx, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 57edc4: shl eax, 3
        pc = 0x57edc7; continue;
      case 0x57edc7:
        R.edx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57edc7: mov edx, dword ptr [esi + 0xf7]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 57edcd: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 57edd0: add ecx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 57edd3: dec ebp
        R.edx = (R.m.u32(((R.edx + R.eax + -0x4) | 0) >>> 0)) | 0; // 57edd4: mov edx, dword ptr [edx + eax - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 57edd8: mov dword ptr [ecx - 4], edx
        if (!R.zf) { pc = 0x57edc7; continue; } // 57eddb: jne 0x57edc7
        pc = 0x57eddd; continue;
      case 0x57eddd:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57eddd: mov ebp, dword ptr [esp + 0x10]
        pc = 0x57ede1; continue;
      case 0x57ede1:
        R.push(0xee); // 57ede1: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57ede6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57edeb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57edee: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57edf2: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 57edf4: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x57ee78; continue; } // 57edff: je 0x57ee78
        pc = 0x57ee01; continue;
      case 0x57ee01:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ee01: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ee08: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 57ee0b: push 2
        R.push(0x0); // 57ee0d: push 0
        R.push(0xffffffff); // 57ee0f: push -1
        R.push((R.ecx >>> 0)); // 57ee11: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 57ee12: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 57ee16: push 0
        R.push(0x4); // 57ee18: push 4
        R.push((R.edx >>> 0)); // 57ee1a: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ee1b: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 57ee1f: push ecx
        R.push((R.edi >>> 0)); // 57ee20: push edi
        R.push((R.edx >>> 0)); // 57ee21: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 57ee22: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 57ee28: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 57ee2e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ee2f: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 57ee35: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ee36: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 57ee3c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ee3d: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 57ee43: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 57ee44: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 57ee48: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57ee49: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 57ee4c: push edx
        R.edx = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 57ee4d: mov edx, dword ptr [esp + 0x474]
        R.push((R.ebp >>> 0)); // 57ee54: push ebp
        R.push((R.ecx >>> 0)); // 57ee55: push ecx
        R.push(0x2); // 57ee56: push 2
        R.push((R.ebx >>> 0)); // 57ee58: push ebx
        R.push((R.edx >>> 0)); // 57ee59: push edx
        R.push((R.esi >>> 0)); // 57ee5a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57ee5b: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 57ee5d: call 0x68b100
        pc = 0x57ee7a; continue; // 57ee62: jmp 0x57ee7a
      case 0x57ee64:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57ee64: test eax, eax
        if (R.zf) { pc = 0x57ee71; continue; } // 57ee66: je 0x57ee71
        pc = 0x57ee68; continue;
      case 0x57ee68:
        R.push((R.eax >>> 0)); // 57ee68: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57ee69: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ee6e: add esp, 4
        pc = 0x57ee71; continue;
      case 0x57ee71:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 57ee71: xor ebp, ebp
        pc = 0x57ede1; continue; // 57ee73: jmp 0x57ede1
      case 0x57ee78:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57ee78: xor eax, eax
        pc = 0x57ee7a; continue;
      case 0x57ee7a:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57ee7a: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 57ee7d: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 57ee88: mov dword ptr [ecx + edi*4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57ee8b: mov edx, dword ptr [esi + 0xc]
        R.sub(R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0), 0x0, 32); // 57ee8e: cmp dword ptr [edx + edi*4], 0
        if (!R.zf) { pc = 0x57ef01; continue; } // 57ee92: jne 0x57ef01
        pc = 0x57ee94; continue;
      case 0x57ee94:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 57ee94: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 57ee9b: lea ecx, [esp + 0x31c]
        R.push((R.eax >>> 0)); // 57eea2: push eax
        R.push((R.ecx >>> 0)); // 57eea3: push ecx
        R.push(0x0); // 57eea4: push 0
        R.push(0x0); // 57eea6: push 0
        R.push(0x9c4674); // 57eea8: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57eead: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57eeb2: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 57eeb5: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 57eebc: lea eax, [esp + 0x31c]
        R.push(0x3d0); // 57eec3: push 0x3d0
        R.push((R.edx >>> 0)); // 57eec8: push edx
        R.push((R.eax >>> 0)); // 57eec9: push eax
        pc = 0x57eeca; continue;
      case 0x57eeca:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57eeca: call 0x90d130
        R.push((R.eax >>> 0)); // 57eecf: push eax
        R.push(0x9870e8); // 57eed0: push 0x9870e8
        R.push(0xae24d0); // 57eed5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57eeda: call 0x944c9f
        R.push(0x0); // 57eedf: push 0
        R.push(0xae24d0); // 57eee1: push 0xae24d0
        R.push(0x9870e0); // 57eee6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57eeeb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57eef0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57eef3: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57eefd: xor eax, eax
        pc = 0x57ef35; continue; // 57eeff: jmp 0x57ef35
      case 0x57ef01:
        R.eax = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 57ef01: mov eax, dword ptr [esp + 0x430]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57ef08: test eax, eax
        if (!R.zf) { pc = 0x57ef15; continue; } // 57ef0a: jne 0x57ef15
        pc = 0x57ef0c; continue;
      case 0x57ef0c:
        R.push((R.ebx >>> 0)); // 57ef0c: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57ef0d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ef12: add esp, 4
        pc = 0x57ef15; continue;
      case 0x57ef15:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 57ef15: test ebp, ebp
        if (R.zf) { pc = 0x57ef22; continue; } // 57ef17: je 0x57ef22
        pc = 0x57ef19; continue;
      case 0x57ef19:
        R.push((R.ebp >>> 0)); // 57ef19: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57ef1a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ef1f: add esp, 4
        pc = 0x57ef22; continue;
      case 0x57ef22:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57ef22: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 57ef25: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 57ef28: mov ecx, dword ptr [ecx + edi*4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 57ef2b: call 0x684230
        R.eax = (0x1) | 0; // 57ef30: mov eax, 1
        pc = 0x57ef35; continue;
      case 0x57ef35:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 57ef35: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 57ef3c: pop edi
        R.esi = (R.pop()) | 0; // 57ef3d: pop esi
        R.ebp = (R.pop()) | 0; // 57ef3e: pop ebp
        R.ebx = (R.pop()) | 0; // 57ef3f: pop ebx
        /* fs */ // 57ef40: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 57ef47: add esp, 0x418
        return R.ret(3); // 57ef4d: ret 0xc
      default: throw new Error(`f_57ed10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
