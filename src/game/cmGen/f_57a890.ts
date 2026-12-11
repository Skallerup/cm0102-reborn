// 0x57a890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 57b630=0t, 57bd80=0t, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57a890:
        R.push(0xffffffff); // 57a890: push -1
        R.push(0x958789); // 57a892: push 0x958789
        R.eax = (0) | 0; // 57a897: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57a89d: push eax
        /* fs */ // 57a89e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 57a8a5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57a8ab: push ebx
        R.push((R.ebp >>> 0)); // 57a8ac: push ebp
        R.push((R.esi >>> 0)); // 57a8ad: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57a8ae: mov esi, ecx
        R.push((R.edi >>> 0)); // 57a8b0: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 57a8b1: mov dword ptr [esp + 0x14], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 57a8b5: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 57a8ba: mov eax, dword ptr [esp + 0x22c]
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 57a8c1: mov ebp, dword ptr [esp + 0x228]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 57a8c8: mov dword ptr [esi + 4], eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57a8cb: xor edi, edi
        R.eax = (((R.ebp + 0x1) | 0)) | 0; // 57a8cd: lea eax, [ebp + 1]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 57a8d0: or ebx, 0xffffffff
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57a8d3: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x7c8, 32)) | 0; // 57a8d6: sub ecx, 0x7c8
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edi >>> 0)); // 57a8dc: mov dword ptr [esp + 0x220], edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 57a8e3: and ecx, 0x80000003
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a020); // 57a8e9: mov dword ptr [esi], 0x96a020
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 57a8ef: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 57a8f3: mov dword ptr [esi + 0x1c], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 57a8f6: mov dword ptr [esi + 0x20], ebx
        R.m.w8(((R.esi + 0x4b) | 0) >>> 0, 0x1); // 57a8f9: mov byte ptr [esi + 0x4b], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x0); // 57a8fd: mov byte ptr [esi + 0x50], 0
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57a901: mov word ptr [esi + 0x40], ax
        if (!R.sf) { pc = 0x57a90c; continue; } // 57a905: jns 0x57a90c
        pc = 0x57a907; continue;
      case 0x57a907:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 57a907: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 57a908: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 57a90b: inc ecx
        pc = 0x57a90c; continue;
      case 0x57a90c:
        if (R.zf) { pc = 0x57a92b; continue; } // 57a90c: je 0x57a92b
        pc = 0x57a90e; continue;
      case 0x57a90e:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 57a90e: inc word ptr [esi + 0x40]
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57a912: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7c8, 32)) | 0; // 57a916: sub edx, 0x7c8
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 57a91c: and edx, 0x80000003
        if (!R.sf) { pc = 0x57a929; continue; } // 57a922: jns 0x57a929
        pc = 0x57a924; continue;
      case 0x57a924:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57a924: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 57a925: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 57a928: inc edx
        pc = 0x57a929; continue;
      case 0x57a929:
        if (!R.zf) { pc = 0x57a90e; continue; } // 57a929: jne 0x57a90e
        pc = 0x57a92b; continue;
      case 0x57a92b:
        R.push(0x1); // 57a92b: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 57a92d: mov ecx, esi
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 57a92f: mov word ptr [esi + 0xd9], 0x28
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 57a938: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 57a93c: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a941: test eax, eax
        if (!R.zf) { pc = 0x57aa87; continue; } // 57a943: jne 0x57aa87
        pc = 0x57a949; continue;
      case 0x57a949:
        R.push(0x10); // 57a949: push 0x10
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a94b: mov byte ptr [esi + 0x44], bl
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 57a94e: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 57a951: mov dword ptr [esi + 0x2c], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57a958: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a95d: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 57a960: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57a962: mov dword ptr [esi + 0xc], eax
        R.call(0x57bd80, { n: 0, thisEcx: true, calleeClean: false }); // 57a965: call 0x57bd80
        R.ecx = ((R.esi >>> 0)) | 0; // 57a96a: mov ecx, esi
        R.call(0x57b630, { n: 0, thisEcx: true, calleeClean: false }); // 57a96c: call 0x57b630
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a971: test eax, eax
        if (!R.zf) { pc = 0x57a9d3; continue; } // 57a973: jne 0x57a9d3
        pc = 0x57a975; continue;
      case 0x57a975:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57a975: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57a979: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 57a980: push eax
        R.push((R.ecx >>> 0)); // 57a981: push ecx
        R.push((R.edi >>> 0)); // 57a982: push edi
        R.push((R.edi >>> 0)); // 57a983: push edi
        R.push(0x9c4638); // 57a984: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a989: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a98e: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57a991: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57a995: lea eax, [esp + 0x118]
        R.push(0x5f); // 57a99c: push 0x5f
        R.push((R.edx >>> 0)); // 57a99e: push edx
        R.push((R.eax >>> 0)); // 57a99f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a9a0: call 0x90d130
        R.push((R.eax >>> 0)); // 57a9a5: push eax
        R.push(0x9870e8); // 57a9a6: push 0x9870e8
        R.push(0xae24d0); // 57a9ab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a9b0: call 0x944c9f
        R.push((R.edi >>> 0)); // 57a9b5: push edi
        R.push(0xae24d0); // 57a9b6: push 0xae24d0
        R.push(0x9870e0); // 57a9bb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a9c0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a9c5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 57a9c8: mov dword ptr [0xb67a34], edi
        pc = 0x57aa87; continue; // 57a9ce: jmp 0x57aa87
      case 0x57a9d3:
        R.push(0x5ce); // 57a9d3: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57a9d8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a9dd: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57a9e0: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 57a9e4: cmp eax, edi
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x1); // 57a9e6: mov byte ptr [esp + 0x220], 1
        if (R.zf) { pc = 0x57a9fa; continue; } // 57a9ee: je 0x57a9fa
        pc = 0x57a9f0; continue;
      case 0x57a9f0:
        R.push((R.esi >>> 0)); // 57a9f0: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57a9f1: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 57a9f3: call 0x49ee70
        pc = 0x57a9fc; continue; // 57a9f8: jmp 0x57a9fc
      case 0x57a9fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57a9fa: xor eax, eax
        pc = 0x57a9fc; continue;
      case 0x57a9fc:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 57a9fc: cmp eax, edi
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x0); // 57a9fe: mov byte ptr [esp + 0x220], 0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57aa06: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57aa64; continue; } // 57aa09: jne 0x57aa64
        pc = 0x57aa0b; continue;
      case 0x57aa0b:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57aa0b: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57aa12: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 57aa16: push ecx
        R.push((R.edx >>> 0)); // 57aa17: push edx
        R.push((R.edi >>> 0)); // 57aa18: push edi
        R.push((R.edi >>> 0)); // 57aa19: push edi
        R.push(0x9c4638); // 57aa1a: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57aa1f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57aa24: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57aa27: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57aa2e: lea ecx, [esp + 0x18]
        R.push(0x66); // 57aa32: push 0x66
        R.push((R.eax >>> 0)); // 57aa34: push eax
        R.push((R.ecx >>> 0)); // 57aa35: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57aa36: call 0x90d130
        R.push((R.eax >>> 0)); // 57aa3b: push eax
        R.push(0x9870e8); // 57aa3c: push 0x9870e8
        R.push(0xae24d0); // 57aa41: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57aa46: call 0x944c9f
        R.push((R.edi >>> 0)); // 57aa4b: push edi
        R.push(0xae24d0); // 57aa4c: push 0xae24d0
        R.push(0x9870e0); // 57aa51: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57aa56: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57aa5b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 57aa5e: mov dword ptr [0xb67a34], edi
        pc = 0x57aa64; continue;
      case 0x57aa64:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57aa64: movsx edx, word ptr [esi + 0x40]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57aa68: movsx eax, bp
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57aa6b: sub edx, eax
        R.sub((R.edx >>> 0), 0x1, 32); // 57aa6d: cmp edx, 1
        if (!R.cL) { pc = 0x57aa7a; continue; } // 57aa70: jge 0x57aa7a
        pc = 0x57aa72; continue;
      case 0x57aa72:
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, 0x10); // 57aa72: mov word ptr [esi + 0x36], 0x10
        pc = 0x57aa7d; continue; // 57aa78: jmp 0x57aa7d
      case 0x57aa7a:
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.edi >>> 0)); // 57aa7a: mov dword ptr [esi + 0x45], edi
        pc = 0x57aa7d; continue;
      case 0x57aa7d:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 57aa7d: mov word ptr [esi + 0x3e], di
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.edi >>> 0)); // 57aa81: mov dword ptr [esi + 0xb1], edi
        pc = 0x57aa87; continue;
      case 0x57aa87:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 57aa87: mov ecx, dword ptr [esp + 0x218]
        R.eax = ((R.esi >>> 0)) | 0; // 57aa8e: mov eax, esi
        R.edi = (R.pop()) | 0; // 57aa90: pop edi
        R.esi = (R.pop()) | 0; // 57aa91: pop esi
        R.ebp = (R.pop()) | 0; // 57aa92: pop ebp
        R.ebx = (R.pop()) | 0; // 57aa93: pop ebx
        /* fs */ // 57aa94: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 57aa9b: add esp, 0x214
        return R.ret(2); // 57aaa1: ret 8
      default: throw new Error(`f_57a890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
