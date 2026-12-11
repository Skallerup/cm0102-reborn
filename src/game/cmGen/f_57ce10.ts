// 0x57ce10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 57e8f0=0t, 580bd0=0t, 5e8290=9, 682200=0t, 687b10=1tc, 68d020=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57ce10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57ce10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57ce10:
        R.push(0xffffffff); // 57ce10: push -1
        R.push(0x958867); // 57ce12: push 0x958867
        R.eax = (0) | 0; // 57ce17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57ce1d: push eax
        /* fs */ // 57ce1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 57ce25: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57ce2b: push ebx
        R.push((R.esi >>> 0)); // 57ce2c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57ce2d: mov esi, ecx
        R.push((R.edi >>> 0)); // 57ce2f: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 57ce30: mov dword ptr [esp + 0x10], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 57ce34: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 57ce39: mov eax, dword ptr [esp + 0x228]
        R.edi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 57ce40: mov edi, dword ptr [esp + 0x224]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 57ce47: mov dword ptr [esi + 4], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57ce4a: xor ebx, ebx
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 57ce4c: lea eax, [edi - 1]
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 57ce4f: mov dword ptr [esp + 0x21c], ebx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57ce56: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x7c6, 32)) | 0; // 57ce59: sub ecx, 0x7c6
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a0d4); // 57ce5f: mov dword ptr [esi], 0x96a0d4
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 57ce65: and ecx, 0x80000003
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 57ce6b: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 57ce6f: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 57ce76: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 57ce7d: mov dword ptr [esi + 0x45], ebx
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.ebx >>> 0)); // 57ce80: mov dword ptr [esi + 0xf7], ebx
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 57ce86: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 57ce8c: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0xfb) | 0) >>> 0, (R.ebx >>> 0)); // 57ce92: mov dword ptr [esi + 0xfb], ebx
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, 0x1); // 57ce98: mov byte ptr [esi + 0xf6], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57ce9f: mov byte ptr [esi + 0x50], bl
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, 0x7); // 57cea2: mov byte ptr [esi + 0xff], 7
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x8); // 57cea9: mov byte ptr [esi + 0x100], 8
        R.m.w8(((R.esi + 0x101) | 0) >>> 0, 0x9); // 57ceb0: mov byte ptr [esi + 0x101], 9
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57ceb7: mov word ptr [esi + 0x40], ax
        if (!R.sf) { pc = 0x57cec2; continue; } // 57cebb: jns 0x57cec2
        pc = 0x57cebd; continue;
      case 0x57cebd:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 57cebd: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 57cebe: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 57cec1: inc ecx
        pc = 0x57cec2; continue;
      case 0x57cec2:
        if (R.zf) { pc = 0x57cee1; continue; } // 57cec2: je 0x57cee1
        pc = 0x57cec4; continue;
      case 0x57cec4:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 57cec4: inc word ptr [esi + 0x40]
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57cec8: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7c6, 32)) | 0; // 57cecc: sub edx, 0x7c6
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 57ced2: and edx, 0x80000003
        if (!R.sf) { pc = 0x57cedf; continue; } // 57ced8: jns 0x57cedf
        pc = 0x57ceda; continue;
      case 0x57ceda:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57ceda: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 57cedb: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 57cede: inc edx
        pc = 0x57cedf; continue;
      case 0x57cedf:
        if (!R.zf) { pc = 0x57cec4; continue; } // 57cedf: jne 0x57cec4
        pc = 0x57cee1; continue;
      case 0x57cee1:
        R.push(0xe); // 57cee1: push 0xe
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x24); // 57cee3: mov word ptr [esi + 0xd9], 0x24
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57ceec: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57cef1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57cef4: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57cef8: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 57cefa: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x57cf0d; continue; } // 57cf02: je 0x57cf0d
        pc = 0x57cf04; continue;
      case 0x57cf04:
        R.ecx = ((R.eax >>> 0)) | 0; // 57cf04: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 57cf06: call 0x68d020
        pc = 0x57cf0f; continue; // 57cf0b: jmp 0x57cf0f
      case 0x57cf0d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57cf0d: xor eax, eax
        pc = 0x57cf0f; continue;
      case 0x57cf0f:
        R.push(0x1); // 57cf0f: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 57cf11: mov ecx, esi
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57cf13: mov byte ptr [esp + 0x220], bl
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57cf1a: mov dword ptr [esi + 0x10], eax
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 57cf1d: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 57cf21: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57cf26: test eax, eax
        if (!R.zf) { pc = 0x57d03b; continue; } // 57cf28: jne 0x57d03b
        pc = 0x57cf2e; continue;
      case 0x57cf2e:
        R.ecx = ((R.esi >>> 0)) | 0; // 57cf2e: mov ecx, esi
        R.call(0x57e8f0, { n: 0, thisEcx: true, calleeClean: false }); // 57cf30: call 0x57e8f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57cf35: test eax, eax
        if (!R.zf) { pc = 0x57cf97; continue; } // 57cf37: jne 0x57cf97
        pc = 0x57cf39; continue;
      case 0x57cf39:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 57cf39: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 57cf3d: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 57cf44: push eax
        R.push((R.ecx >>> 0)); // 57cf45: push ecx
        R.push((R.ebx >>> 0)); // 57cf46: push ebx
        R.push((R.ebx >>> 0)); // 57cf47: push ebx
        R.push(0x9c4674); // 57cf48: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57cf4d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57cf52: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 57cf55: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 57cf59: lea eax, [esp + 0x114]
        R.push(0x5e); // 57cf60: push 0x5e
        R.push((R.edx >>> 0)); // 57cf62: push edx
        R.push((R.eax >>> 0)); // 57cf63: push eax
        pc = 0x57cf64; continue;
      case 0x57cf64:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57cf64: call 0x90d130
        R.push((R.eax >>> 0)); // 57cf69: push eax
        R.push(0x9870e8); // 57cf6a: push 0x9870e8
        R.push(0xae24d0); // 57cf6f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57cf74: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57cf79: push ebx
        R.push(0xae24d0); // 57cf7a: push 0xae24d0
        R.push(0x9870e0); // 57cf7f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57cf84: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57cf89: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57cf8c: mov dword ptr [0xb67a34], ebx
        pc = 0x57d03b; continue; // 57cf92: jmp 0x57d03b
      case 0x57cf97:
        R.push(0x5ce); // 57cf97: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57cf9c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57cfa1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57cfa4: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57cfa8: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x2); // 57cfaa: mov byte ptr [esp + 0x21c], 2
        if (R.zf) { pc = 0x57cfbe; continue; } // 57cfb2: je 0x57cfbe
        pc = 0x57cfb4; continue;
      case 0x57cfb4:
        R.push((R.esi >>> 0)); // 57cfb4: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57cfb5: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 57cfb7: call 0x49ee70
        pc = 0x57cfc0; continue; // 57cfbc: jmp 0x57cfc0
      case 0x57cfbe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57cfbe: xor eax, eax
        pc = 0x57cfc0; continue;
      case 0x57cfc0:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57cfc0: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57cfc2: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57cfc9: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57cffe; continue; } // 57cfcc: jne 0x57cffe
        pc = 0x57cfce; continue;
      case 0x57cfce:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 57cfce: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 57cfd5: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 57cfd9: push ecx
        R.push((R.edx >>> 0)); // 57cfda: push edx
        R.push((R.ebx >>> 0)); // 57cfdb: push ebx
        R.push((R.ebx >>> 0)); // 57cfdc: push ebx
        R.push(0x9c4674); // 57cfdd: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57cfe2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57cfe7: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 57cfea: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57cff1: lea ecx, [esp + 0x14]
        R.push(0x66); // 57cff5: push 0x66
        R.push((R.eax >>> 0)); // 57cff7: push eax
        R.push((R.ecx >>> 0)); // 57cff8: push ecx
        pc = 0x57cf64; continue; // 57cff9: jmp 0x57cf64
      case 0x57cffe:
        R.push(0x28); // 57cffe: push 0x28
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 57d000: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 57d004: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xa); // 57d00b: mov dword ptr [esi + 0x2c], 0xa
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57d012: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57d017: add esp, 4
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16); // 57d01a: cmp di, word ptr [esi + 0x40]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57d01e: mov dword ptr [esi + 0xc], eax
        if (R.cLE) { pc = 0x57d02a; continue; } // 57d021: jle 0x57d02a
        pc = 0x57d023; continue;
      case 0x57d023:
        R.ecx = ((R.esi >>> 0)) | 0; // 57d023: mov ecx, esi
        R.call(0x580bd0, { n: 0, thisEcx: true, calleeClean: false }); // 57d025: call 0x580bd0
        pc = 0x57d02a; continue;
      case 0x57d02a:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57d02a: movsx edx, word ptr [esi + 0x40]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57d02e: movsx eax, di
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57d031: sub edx, eax
        R.sub((R.edx >>> 0), 0x2, 32); // 57d033: cmp edx, 2
        if (R.cLE) { pc = 0x57d03b; continue; } // 57d036: jle 0x57d03b
        pc = 0x57d038; continue;
      case 0x57d038:
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 57d038: mov dword ptr [esi + 0x45], ebx
        pc = 0x57d03b; continue;
      case 0x57d03b:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57d03b: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 57d042: mov eax, esi
        R.edi = (R.pop()) | 0; // 57d044: pop edi
        R.esi = (R.pop()) | 0; // 57d045: pop esi
        R.ebx = (R.pop()) | 0; // 57d046: pop ebx
        /* fs */ // 57d047: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 57d04e: add esp, 0x214
        return R.ret(2); // 57d054: ret 8
      default: throw new Error(`f_57ce10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
