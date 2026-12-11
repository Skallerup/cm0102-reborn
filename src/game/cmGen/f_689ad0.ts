// 0x689ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 682e10=0t, 86a070=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_689ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x689ad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x689ad0:
        R.push((R.ebx >>> 0)); // 689ad0: push ebx
        R.push((R.esi >>> 0)); // 689ad1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 689ad2: mov esi, ecx
        R.push((R.edi >>> 0)); // 689ad4: push edi
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 689ad5: mov ecx, dword ptr [esi + 0xb1]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 689adb: test ecx, ecx
        if (R.zf) { pc = 0x689c14; continue; } // 689add: je 0x689c14
        pc = 0x689ae3; continue;
      case 0x689ae3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689ae3: mov al, byte ptr [esi + 0xb5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 689ae9: test al, al
        if (!R.zf) { pc = 0x689c14; continue; } // 689aeb: jne 0x689c14
        pc = 0x689af1; continue;
      case 0x689af1:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 689af1: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689af4: test eax, eax
        if (R.zf) { pc = 0x689c14; continue; } // 689af6: je 0x689c14
        pc = 0x689afc; continue;
      case 0x689afc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689afc: mov al, byte ptr [esi + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 689aff: cmp al, 0xff
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 689b01: mov eax, dword ptr [esi + 0xdd]
        if (R.zf) { pc = 0x689b15; continue; } // 689b07: je 0x689b15
        pc = 0x689b09; continue;
      case 0x689b09:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689b09: test eax, eax
        if (R.zf) { pc = 0x689b1d; continue; } // 689b0b: je 0x689b1d
        pc = 0x689b0d; continue;
      case 0x689b0d:
        R.edi = (R.pop()) | 0; // 689b0d: pop edi
        R.esi = (R.pop()) | 0; // 689b0e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 689b0f: mov al, 1
        R.ebx = (R.pop()) | 0; // 689b11: pop ebx
        return R.ret(2); // 689b12: ret 8
      case 0x689b15:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689b15: test eax, eax
        if (!R.zf) { pc = 0x689ba9; continue; } // 689b17: jne 0x689ba9
        pc = 0x689b1d; continue;
      case 0x689b1d:
        R.sub(R.m.u16(((R.esi + 0xa7) | 0) >>> 0), 0xffff, 16); // 689b1d: cmp word ptr [esi + 0xa7], -1
        if (!R.zf) { pc = 0x689b3d; continue; } // 689b25: jne 0x689b3d
        pc = 0x689b27; continue;
      case 0x689b27:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 689b27: mov ax, word ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 689b2b: test ax, ax
        if (R.cLE) { pc = 0x689b3d; continue; } // 689b2e: jle 0x689b3d
        pc = 0x689b30; continue;
      case 0x689b30:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 689b30: dec eax
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 689b31: imul ax, word ptr [esi + 0x3c]
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 689b36: mov word ptr [esi + 0xa7], ax
        pc = 0x689b3d; continue;
      case 0x689b3d:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689b3d: movsx edx, word ptr [esi + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 689b41: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 689b43: test edx, edx
        if (R.cLE) { pc = 0x689b66; continue; } // 689b45: jle 0x689b66
        pc = 0x689b47; continue;
      case 0x689b47:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 689b47: mov di, word ptr [esi + 0xa7]
        R.ecx = (R.add((R.ecx >>> 0), 0x11, 32)) | 0; // 689b4e: add ecx, 0x11
        pc = 0x689b51; continue;
      case 0x689b51:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 689b51: movsx bx, byte ptr [ecx]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 689b55: cmp bx, di
        if (R.cL) { pc = 0x689c14; continue; } // 689b58: jl 0x689c14
        pc = 0x689b5e; continue;
      case 0x689b5e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 689b5e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 689b5f: add ecx, 0x3b
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 689b62: cmp eax, edx
        if (R.cL) { pc = 0x689b51; continue; } // 689b64: jl 0x689b51
        pc = 0x689b66; continue;
      case 0x689b66:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 689b66: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 689b69: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 689b6b: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 689b6c: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 689b71: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689b74: test eax, eax
        if (R.zf) { pc = 0x689b98; continue; } // 689b76: je 0x689b98
        pc = 0x689b78; continue;
      case 0x689b78:
        R.sub(R.m.u16(((R.esi + 0xa9) | 0) >>> 0), 0x8, 16); // 689b78: cmp word ptr [esi + 0xa9], 8
        if (R.cLE) { pc = 0x689b98; continue; } // 689b80: jle 0x689b98
        pc = 0x689b82; continue;
      case 0x689b82:
        R.eax = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 689b82: mov eax, dword ptr [esi + 0xe6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689b88: test eax, eax
        if (!R.zf) { pc = 0x689ba9; continue; } // 689b8a: jne 0x689ba9
        pc = 0x689b8c; continue;
      case 0x689b8c:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 689b8c: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 689b92: push esi
        R.call(0x86a070, { n: 1, thisEcx: true, calleeClean: true }); // 689b93: call 0x86a070
        pc = 0x689b98; continue;
      case 0x689b98:
        R.eax = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 689b98: mov eax, dword ptr [esi + 0xe6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689b9e: test eax, eax
        if (!R.zf) { pc = 0x689ba9; continue; } // 689ba0: jne 0x689ba9
        pc = 0x689ba2; continue;
      case 0x689ba2:
        R.ecx = ((R.esi >>> 0)) | 0; // 689ba2: mov ecx, esi
        R.call(0x682e10, { n: 0, thisEcx: true, calleeClean: false }); // 689ba4: call 0x682e10
        pc = 0x689ba9; continue;
      case 0x689ba9:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 689ba9: mov eax, dword ptr [esp + 0x10]
        R.ebx = (0x1) | 0; // 689bad: mov ebx, 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 689bb2: cmp eax, ebx
        if (!R.zf) { pc = 0x689bea; continue; } // 689bb4: jne 0x689bea
        pc = 0x689bb6; continue;
      case 0x689bb6:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 689bb6: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x689bea; continue; } // 689bba: jne 0x689bea
        pc = 0x689bbc; continue;
      case 0x689bbc:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 689bbc: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 689bbf: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689bc1: test eax, eax
        if (R.cL) { pc = 0x689bdf; continue; } // 689bc3: jl 0x689bdf
        pc = 0x689bc5; continue;
      case 0x689bc5:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 689bc5: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 689bc8: push ebx
        R.push(0x0); // 689bc9: push 0
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 689bcb: mov ecx, dword ptr [edx + edi*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 689bce: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 689bd0: call dword ptr [eax + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 689bd3: test al, al
        if (R.zf) { pc = 0x689c14; continue; } // 689bd5: je 0x689c14
        pc = 0x689bd7; continue;
      case 0x689bd7:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 689bd7: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 689bda: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 689bdb: cmp edi, eax
        if (R.cLE) { pc = 0x689bc5; continue; } // 689bdd: jle 0x689bc5
        pc = 0x689bdf; continue;
      case 0x689bdf:
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 689bdf: mov ecx, dword ptr [esi + 0x2c]
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 689be2: mov eax, dword ptr [esi + 0x30]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 689be5: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 689be6: cmp eax, ecx
        if (R.cL) { pc = 0x689c14; continue; } // 689be8: jl 0x689c14
        pc = 0x689bea; continue;
      case 0x689bea:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 689bea: mov eax, dword ptr [esi + 0xdd]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689bf0: test eax, eax
        if (!R.zf) { pc = 0x689c0c; continue; } // 689bf2: jne 0x689c0c
        pc = 0x689bf4; continue;
      case 0x689bf4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 689bf4: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689bf8: test eax, eax
        if (R.zf) { pc = 0x689c06; continue; } // 689bfa: je 0x689c06
        pc = 0x689bfc; continue;
      case 0x689bfc:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 689bfc: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 689bfe: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 689c00: call dword ptr [edx + 0x94]
        pc = 0x689c06; continue;
      case 0x689c06:
        R.m.w32(((R.esi + 0xdd) | 0) >>> 0, (R.ebx >>> 0)); // 689c06: mov dword ptr [esi + 0xdd], ebx
        pc = 0x689c0c; continue;
      case 0x689c0c:
        R.edi = (R.pop()) | 0; // 689c0c: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 689c0d: mov al, bl
        R.esi = (R.pop()) | 0; // 689c0f: pop esi
        R.ebx = (R.pop()) | 0; // 689c10: pop ebx
        return R.ret(2); // 689c11: ret 8
      case 0x689c14:
        R.edi = (R.pop()) | 0; // 689c14: pop edi
        R.esi = (R.pop()) | 0; // 689c15: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 689c16: xor al, al
        R.ebx = (R.pop()) | 0; // 689c18: pop ebx
        return R.ret(2); // 689c19: ret 8
      default: throw new Error(`f_689ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
