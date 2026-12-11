// 0x92bf50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 92d200=0t, 92da40=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92bf50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92bf50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92bf50:
        R.push(0xffffffff); // 92bf50: push -1
        R.push(0x965f89); // 92bf52: push 0x965f89
        R.eax = (0) | 0; // 92bf57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92bf5d: push eax
        /* fs */ // 92bf5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 92bf65: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 92bf6b: push ebx
        R.push((R.ebp >>> 0)); // 92bf6c: push ebp
        R.push((R.esi >>> 0)); // 92bf6d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92bf6e: mov esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 92bf70: mov dword ptr [esp + 0x10], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 92bf74: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 92bf79: mov eax, dword ptr [esp + 0x228]
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 92bf80: mov ebp, dword ptr [esp + 0x224]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92bf87: mov dword ptr [esi + 4], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92bf8a: xor ebx, ebx
        R.eax = (((R.ebp + 0x1) | 0)) | 0; // 92bf8c: lea eax, [ebp + 1]
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 92bf8f: mov dword ptr [esp + 0x21c], ebx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92bf96: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x7ca, 32)) | 0; // 92bf99: sub ecx, 0x7ca
        R.m.w32(((R.esi) | 0) >>> 0, 0x9712f0); // 92bf9f: mov dword ptr [esi], 0x9712f0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 92bfa5: and ecx, 0x80000003
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 92bfab: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 92bfaf: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 92bfb6: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x4b) | 0) >>> 0, 0x1); // 92bfbd: mov byte ptr [esi + 0x4b], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92bfc1: mov byte ptr [esi + 0x50], bl
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92bfc4: mov word ptr [esi + 0x40], ax
        if (!R.sf) { pc = 0x92bfcf; continue; } // 92bfc8: jns 0x92bfcf
        pc = 0x92bfca; continue;
      case 0x92bfca:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 92bfca: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 92bfcb: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92bfce: inc ecx
        pc = 0x92bfcf; continue;
      case 0x92bfcf:
        if (R.zf) { pc = 0x92bfee; continue; } // 92bfcf: je 0x92bfee
        pc = 0x92bfd1; continue;
      case 0x92bfd1:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 92bfd1: inc word ptr [esi + 0x40]
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92bfd5: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7ca, 32)) | 0; // 92bfd9: sub edx, 0x7ca
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 92bfdf: and edx, 0x80000003
        if (!R.sf) { pc = 0x92bfec; continue; } // 92bfe5: jns 0x92bfec
        pc = 0x92bfe7; continue;
      case 0x92bfe7:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 92bfe7: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 92bfe8: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92bfeb: inc edx
        pc = 0x92bfec; continue;
      case 0x92bfec:
        if (!R.zf) { pc = 0x92bfd1; continue; } // 92bfec: jne 0x92bfd1
        pc = 0x92bfee; continue;
      case 0x92bfee:
        R.push(0x6); // 92bfee: push 6
        R.push(0x20); // 92bff0: push 0x20
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 92bff2: mov byte ptr [esi + 0x51], 0xf
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92bff6: mov word ptr [esi + 0x36], bx
        R.m.w16(((R.esi + 0x38) | 0) >>> 0, 0x20); // 92bffa: mov word ptr [esi + 0x38], 0x20
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 92c000: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92c005: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92c008: cmp eax, ebx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92c00a: mov dword ptr [esi + 0x14], eax
        if (!R.zf) { pc = 0x92c03c; continue; } // 92c00d: jne 0x92c03c
        pc = 0x92c00f; continue;
      case 0x92c00f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92c00f: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92c013: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 92c01a: push eax
        R.push((R.ecx >>> 0)); // 92c01b: push ecx
        R.push((R.ebx >>> 0)); // 92c01c: push ebx
        R.push((R.ebx >>> 0)); // 92c01d: push ebx
        R.push(0xad5888); // 92c01e: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92c023: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92c028: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92c02b: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92c02f: lea eax, [esp + 0x114]
        R.push(0x58); // 92c036: push 0x58
        R.push((R.edx >>> 0)); // 92c038: push edx
        R.push((R.eax >>> 0)); // 92c039: push eax
        pc = 0x92c0b2; continue; // 92c03a: jmp 0x92c0b2
      case 0x92c03c:
        R.push(0x1); // 92c03c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 92c03e: mov ecx, esi
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 92c040: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92c045: test eax, eax
        if (!R.zf) { pc = 0x92c190; continue; } // 92c047: jne 0x92c190
        pc = 0x92c04d; continue;
      case 0x92c04d:
        R.push(0x20); // 92c04d: push 0x20
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 92c04f: mov word ptr [esi + 0xd9], 0x28
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 92c058: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 92c05c: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x8); // 92c063: mov dword ptr [esi + 0x2c], 8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92c06a: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92c06f: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 92c072: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92c074: mov dword ptr [esi + 0xc], eax
        R.call(0x92da40, { n: 0, thisEcx: true, calleeClean: false }); // 92c077: call 0x92da40
        R.ecx = ((R.esi >>> 0)) | 0; // 92c07c: mov ecx, esi
        R.call(0x92d200, { n: 0, thisEcx: true, calleeClean: false }); // 92c07e: call 0x92d200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92c083: test eax, eax
        if (!R.zf) { pc = 0x92c0e5; continue; } // 92c085: jne 0x92c0e5
        pc = 0x92c087; continue;
      case 0x92c087:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92c087: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92c08e: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92c092: push ecx
        R.push((R.edx >>> 0)); // 92c093: push edx
        R.push((R.ebx >>> 0)); // 92c094: push ebx
        R.push((R.ebx >>> 0)); // 92c095: push ebx
        R.push(0xad5888); // 92c096: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92c09b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92c0a0: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92c0a3: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92c0aa: lea ecx, [esp + 0x14]
        R.push(0x72); // 92c0ae: push 0x72
        R.push((R.eax >>> 0)); // 92c0b0: push eax
        R.push((R.ecx >>> 0)); // 92c0b1: push ecx
        pc = 0x92c0b2; continue;
      case 0x92c0b2:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92c0b2: call 0x90d130
        R.push((R.eax >>> 0)); // 92c0b7: push eax
        R.push(0x9870e8); // 92c0b8: push 0x9870e8
        R.push(0xae24d0); // 92c0bd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92c0c2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92c0c7: push ebx
        R.push(0xae24d0); // 92c0c8: push 0xae24d0
        R.push(0x9870e0); // 92c0cd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92c0d2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92c0d7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92c0da: mov dword ptr [0xb67a34], ebx
        pc = 0x92c190; continue; // 92c0e0: jmp 0x92c190
      case 0x92c0e5:
        R.push(0x5ce); // 92c0e5: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92c0ea: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92c0ef: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92c0f2: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92c0f6: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 92c0f8: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x92c10c; continue; } // 92c100: je 0x92c10c
        pc = 0x92c102; continue;
      case 0x92c102:
        R.push((R.esi >>> 0)); // 92c102: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92c103: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 92c105: call 0x49ee70
        pc = 0x92c10e; continue; // 92c10a: jmp 0x92c10e
      case 0x92c10c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92c10c: xor eax, eax
        pc = 0x92c10e; continue;
      case 0x92c10e:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92c10e: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92c110: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 92c117: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x92c175; continue; } // 92c11a: jne 0x92c175
        pc = 0x92c11c; continue;
      case 0x92c11c:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92c11c: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92c123: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92c127: push edx
        R.push((R.eax >>> 0)); // 92c128: push eax
        R.push((R.ebx >>> 0)); // 92c129: push ebx
        R.push((R.ebx >>> 0)); // 92c12a: push ebx
        R.push(0xad5888); // 92c12b: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92c130: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92c135: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92c138: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92c13f: lea edx, [esp + 0x14]
        R.push(0x7a); // 92c143: push 0x7a
        R.push((R.ecx >>> 0)); // 92c145: push ecx
        R.push((R.edx >>> 0)); // 92c146: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92c147: call 0x90d130
        R.push((R.eax >>> 0)); // 92c14c: push eax
        R.push(0x9870e8); // 92c14d: push 0x9870e8
        R.push(0xae24d0); // 92c152: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92c157: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92c15c: push ebx
        R.push(0xae24d0); // 92c15d: push 0xae24d0
        R.push(0x9870e0); // 92c162: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92c167: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92c16c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92c16f: mov dword ptr [0xb67a34], ebx
        pc = 0x92c175; continue;
      case 0x92c175:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 92c175: cmp word ptr [esi + 0x40], bp
        if (!R.zf) { pc = 0x92c183; continue; } // 92c179: jne 0x92c183
        pc = 0x92c17b; continue;
      case 0x92c17b:
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, 0x20); // 92c17b: mov word ptr [esi + 0x36], 0x20
        pc = 0x92c186; continue; // 92c181: jmp 0x92c186
      case 0x92c183:
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 92c183: mov dword ptr [esi + 0x45], ebx
        pc = 0x92c186; continue;
      case 0x92c186:
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.ebx >>> 0)); // 92c186: mov dword ptr [esi + 0xb1], ebx
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92c18c: mov word ptr [esi + 0x3e], bx
        pc = 0x92c190; continue;
      case 0x92c190:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 92c190: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 92c197: mov eax, esi
        R.esi = (R.pop()) | 0; // 92c199: pop esi
        R.ebp = (R.pop()) | 0; // 92c19a: pop ebp
        R.ebx = (R.pop()) | 0; // 92c19b: pop ebx
        /* fs */ // 92c19c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 92c1a3: add esp, 0x214
        return R.ret(2); // 92c1a9: ret 8
      default: throw new Error(`f_92bf50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
