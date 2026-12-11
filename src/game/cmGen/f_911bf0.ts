// 0x911bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 912eb0=0t, 913f60=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_911bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x911bf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x911bf0:
        R.push(0xffffffff); // 911bf0: push -1
        R.push(0x965709); // 911bf2: push 0x965709
        R.eax = (0) | 0; // 911bf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 911bfd: push eax
        /* fs */ // 911bfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 911c05: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 911c0b: push ebx
        R.push((R.esi >>> 0)); // 911c0c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 911c0d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 911c0f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 911c13: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 911c18: mov eax, dword ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 911c1f: mov ecx, dword ptr [esp + 0x224]
        R.m.w32(((R.esi) | 0) >>> 0, 0x970b70); // 911c26: mov dword ptr [esi], 0x970b70
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 911c2c: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 911c30: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 911c33: mov byte ptr [esi + 0x42], 4
        R.edx = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 911c37: mov edx, dword ptr [0x9cf770]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 911c3d: xor ebx, ebx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 911c3f: mov dword ptr [esi + 0x1c], edx
        R.ecx = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 911c42: mov ecx, dword ptr [0x9cf76c]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911c48: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 911c4b: sub edx, 0x7d0
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 911c51: mov dword ptr [esp + 0x218], ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 911c58: and edx, 0x80000003
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 911c5e: mov dword ptr [esi + 0x20], ecx
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 911c61: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x3); // 911c65: mov byte ptr [esi + 0x4a], 3
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.ebx >>> 0)); // 911c69: mov dword ptr [esi + 0xf7], ebx
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 911c6f: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x911c79; continue; } // 911c72: jns 0x911c79
        pc = 0x911c74; continue;
      case 0x911c74:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 911c74: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 911c75: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 911c78: inc edx
        pc = 0x911c79; continue;
      case 0x911c79:
        R.sub((R.edx >>> 0), 0x1, 32); // 911c79: cmp edx, 1
        if (!R.zf) { pc = 0x911c83; continue; } // 911c7c: jne 0x911c83
        pc = 0x911c7e; continue;
      case 0x911c7e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 911c7e: dec eax
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 911c7f: mov word ptr [esi + 0x40], ax
        pc = 0x911c83; continue;
      case 0x911c83:
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 911c83: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 911c87: sub eax, 0x7d0
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 911c8c: and eax, 0x80000003
        if (!R.sf) { pc = 0x911c98; continue; } // 911c91: jns 0x911c98
        pc = 0x911c93; continue;
      case 0x911c93:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 911c93: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 911c94: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 911c97: inc eax
        pc = 0x911c98; continue;
      case 0x911c98:
        if (R.zf) { pc = 0x911cb7; continue; } // 911c98: je 0x911cb7
        pc = 0x911c9a; continue;
      case 0x911c9a:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 911c9a: inc word ptr [esi + 0x40]
        R.ecx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 911c9e: movsx ecx, word ptr [esi + 0x40]
        R.ecx = (R.sub((R.ecx >>> 0), 0x7d0, 32)) | 0; // 911ca2: sub ecx, 0x7d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 911ca8: and ecx, 0x80000003
        if (!R.sf) { pc = 0x911cb5; continue; } // 911cae: jns 0x911cb5
        pc = 0x911cb0; continue;
      case 0x911cb0:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 911cb0: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 911cb1: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 911cb4: inc ecx
        pc = 0x911cb5; continue;
      case 0x911cb5:
        if (!R.zf) { pc = 0x911c9a; continue; } // 911cb5: jne 0x911c9a
        pc = 0x911cb7; continue;
      case 0x911cb7:
        R.eax = (0x7d4) | 0; // 911cb7: mov eax, 0x7d4
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 911cbc: cmp word ptr [esi + 0x40], ax
        if (!R.cL) { pc = 0x911cc6; continue; } // 911cc0: jge 0x911cc6
        pc = 0x911cc2; continue;
      case 0x911cc2:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 911cc2: mov word ptr [esi + 0x40], ax
        pc = 0x911cc6; continue;
      case 0x911cc6:
        R.push(0x1); // 911cc6: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 911cc8: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xa); // 911cca: mov byte ptr [esi + 0x51], 0xa
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 911cce: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 911cd3: test eax, eax
        if (!R.zf) { pc = 0x911dd3; continue; } // 911cd5: jne 0x911dd3
        pc = 0x911cdb; continue;
      case 0x911cdb:
        R.ecx = ((R.esi >>> 0)) | 0; // 911cdb: mov ecx, esi
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 911cdd: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 911ce6: mov dword ptr [esi + 0x45], ebx
        R.call(0x913f60, { n: 0, thisEcx: true, calleeClean: false }); // 911ce9: call 0x913f60
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 911cee: or eax, 0xffffffff
        R.push(0x34); // 911cf1: push 0x34
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 911cf3: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xd); // 911cf6: mov dword ptr [esi + 0x2c], 0xd
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 911cfd: mov dword ptr [esi + 0x30], eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 911d00: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 911d05: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 911d08: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 911d0a: mov dword ptr [esi + 0xc], eax
        R.call(0x912eb0, { n: 0, thisEcx: true, calleeClean: false }); // 911d0d: call 0x912eb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 911d12: test eax, eax
        if (!R.zf) { pc = 0x911d43; continue; } // 911d14: jne 0x911d43
        pc = 0x911d16; continue;
      case 0x911d16:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 911d16: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 911d1a: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 911d21: push edx
        R.push((R.eax >>> 0)); // 911d22: push eax
        R.push((R.ebx >>> 0)); // 911d23: push ebx
        R.push((R.ebx >>> 0)); // 911d24: push ebx
        R.push(0xad4680); // 911d25: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 911d2a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 911d2f: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 911d32: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 911d36: lea edx, [esp + 0x110]
        R.push(0x6f); // 911d3d: push 0x6f
        R.push((R.ecx >>> 0)); // 911d3f: push ecx
        R.push((R.edx >>> 0)); // 911d40: push edx
        pc = 0x911da5; continue; // 911d41: jmp 0x911da5
      case 0x911d43:
        R.push(0x5ce); // 911d43: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 911d48: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 911d4d: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 911d50: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 911d54: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 911d56: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x911d6a; continue; } // 911d5e: je 0x911d6a
        pc = 0x911d60; continue;
      case 0x911d60:
        R.push((R.esi >>> 0)); // 911d60: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 911d61: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 911d63: call 0x49ee70
        pc = 0x911d6c; continue; // 911d68: jmp 0x911d6c
      case 0x911d6a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 911d6a: xor eax, eax
        pc = 0x911d6c; continue;
      case 0x911d6c:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 911d6c: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 911d6e: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 911d75: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x911dd3; continue; } // 911d78: jne 0x911dd3
        pc = 0x911d7a; continue;
      case 0x911d7a:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 911d7a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 911d81: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 911d85: push eax
        R.push((R.ecx >>> 0)); // 911d86: push ecx
        R.push((R.ebx >>> 0)); // 911d87: push ebx
        R.push((R.ebx >>> 0)); // 911d88: push ebx
        R.push(0xad4680); // 911d89: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 911d8e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 911d93: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 911d96: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 911d9d: lea eax, [esp + 0x10]
        R.push(0x77); // 911da1: push 0x77
        R.push((R.edx >>> 0)); // 911da3: push edx
        R.push((R.eax >>> 0)); // 911da4: push eax
        pc = 0x911da5; continue;
      case 0x911da5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 911da5: call 0x90d130
        R.push((R.eax >>> 0)); // 911daa: push eax
        R.push(0x9870e8); // 911dab: push 0x9870e8
        R.push(0xae24d0); // 911db0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 911db5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 911dba: push ebx
        R.push(0xae24d0); // 911dbb: push 0xae24d0
        R.push(0x9870e0); // 911dc0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 911dc5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 911dca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 911dcd: mov dword ptr [0xb67a34], ebx
        pc = 0x911dd3; continue;
      case 0x911dd3:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 911dd3: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 911dda: mov eax, esi
        R.esi = (R.pop()) | 0; // 911ddc: pop esi
        R.ebx = (R.pop()) | 0; // 911ddd: pop ebx
        /* fs */ // 911dde: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 911de5: add esp, 0x214
        return R.ret(2); // 911deb: ret 8
      default: throw new Error(`f_911bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
