// 0x5b5d10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 43f2d0=2, 43f300=2, 43f350=2, 5b3560=4tc, 5b3c70=4tc, 5b59a0=0t, 5b7160=0t, 5e8290=9, 90c140=0, 90d130=0, 944c9f=0, 944cff=8t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b5d10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b5d10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b5d10:
        R.esp = (R.sub((R.esp >>> 0), 0x408, 32)) | 0; // 5b5d10: sub esp, 0x408
        R.push((R.ebx >>> 0)); // 5b5d16: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 5b5d17: mov ebx, dword ptr [esp + 0x410]
        R.push((R.ebp >>> 0)); // 5b5d1e: push ebp
        R.push((R.esi >>> 0)); // 5b5d1f: push esi
        R.push((R.edi >>> 0)); // 5b5d20: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b5d21: xor edi, edi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5b5d23: cmp ebx, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5b5d25: mov ebp, ecx
        if (!R.zf) { pc = 0x5b5db8; continue; } // 5b5d27: jne 0x5b5db8
        pc = 0x5b5d2d; continue;
      case 0x5b5d2d:
        R.sub(R.m.u32(((R.esp + 0x420) | 0) >>> 0), (R.edi >>> 0), 32); // 5b5d2d: cmp dword ptr [esp + 0x420], edi
        if (!R.zf) { pc = 0x5b68e3; continue; } // 5b5d34: jne 0x5b68e3
        pc = 0x5b5d3a; continue;
      case 0x5b5d3a:
        R.push((R.edi >>> 0)); // 5b5d3a: push edi
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5b5d3b: lea eax, [esp + 0x220]
        R.push(0x9cc79c); // 5b5d42: push 0x9cc79c
        R.push((R.eax >>> 0)); // 5b5d47: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5d48: call 0x944c9f
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5b5d4d: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b5d51: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 5b5d58: push ecx
        R.push((R.edx >>> 0)); // 5b5d59: push edx
        R.push((R.edi >>> 0)); // 5b5d5a: push edi
        R.push((R.edi >>> 0)); // 5b5d5b: push edi
        R.push(0x9cc3dc); // 5b5d5c: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b5d61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b5d66: add esp, 0x20
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5b5d69: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b5d6d: lea ecx, [esp + 0x11c]
        R.push(0x8d8); // 5b5d74: push 0x8d8
        R.push((R.eax >>> 0)); // 5b5d79: push eax
        R.push((R.ecx >>> 0)); // 5b5d7a: push ecx
        pc = 0x5b5d7b; continue;
      case 0x5b5d7b:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b5d7b: call 0x90d130
        R.push((R.eax >>> 0)); // 5b5d80: push eax
        R.push(0x9870e8); // 5b5d81: push 0x9870e8
        R.push(0xae24d0); // 5b5d86: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5d8b: call 0x944c9f
        R.push((R.edi >>> 0)); // 5b5d90: push edi
        R.push(0xae24d0); // 5b5d91: push 0xae24d0
        R.push(0x9870e0); // 5b5d96: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b5d9b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b5da0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5b5da3: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b5da9: xor eax, eax
        R.edi = (R.pop()) | 0; // 5b5dab: pop edi
        R.esi = (R.pop()) | 0; // 5b5dac: pop esi
        R.ebp = (R.pop()) | 0; // 5b5dad: pop ebp
        R.ebx = (R.pop()) | 0; // 5b5dae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x408, 32)) | 0; // 5b5daf: add esp, 0x408
        return R.ret(3); // 5b5db5: ret 0xc
      case 0x5b5db8:
        R.push(0x98f928); // 5b5db8: push 0x98f928
        R.push((R.ebx >>> 0)); // 5b5dbd: push ebx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5b5dbe: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5b5dc3: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b5dc5: add esp, 8
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5b5dc8: cmp esi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5b5dca: mov dword ptr [esp + 0x18], esi
        if (!R.zf) { pc = 0x5b5e23; continue; } // 5b5dce: jne 0x5b5e23
        pc = 0x5b5dd0; continue;
      case 0x5b5dd0:
        R.sub(R.m.u32(((R.esp + 0x420) | 0) >>> 0), (R.edi >>> 0), 32); // 5b5dd0: cmp dword ptr [esp + 0x420], edi
        if (!R.zf) { pc = 0x5b68e3; continue; } // 5b5dd7: jne 0x5b68e3
        pc = 0x5b5ddd; continue;
      case 0x5b5ddd:
        R.push((R.ebx >>> 0)); // 5b5ddd: push ebx
        R.edx = (((R.esp + 0x220) | 0)) | 0; // 5b5dde: lea edx, [esp + 0x220]
        R.push(0x9cc76c); // 5b5de5: push 0x9cc76c
        R.push((R.edx >>> 0)); // 5b5dea: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5deb: call 0x944c9f
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5b5df0: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5b5df7: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5b5dfb: push eax
        R.push((R.ecx >>> 0)); // 5b5dfc: push ecx
        R.push((R.edi >>> 0)); // 5b5dfd: push edi
        R.push((R.edi >>> 0)); // 5b5dfe: push edi
        R.push(0x9cc3dc); // 5b5dff: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b5e04: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b5e09: add esp, 0x20
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 5b5e0c: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5b5e13: lea eax, [esp + 0x1c]
        R.push(0x8e0); // 5b5e17: push 0x8e0
        R.push((R.edx >>> 0)); // 5b5e1c: push edx
        R.push((R.eax >>> 0)); // 5b5e1d: push eax
        pc = 0x5b5d7b; continue; // 5b5e1e: jmp 0x5b5d7b
      case 0x5b5e23:
        R.push((R.esi >>> 0)); // 5b5e23: push esi
        R.call(0x90c140, { n: 0, thisEcx: false, calleeClean: false }); // 5b5e24: call 0x90c140
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b5e29: xor ecx, ecx
        R.sub((R.eax >>> 0), 0xf1fffff1, 32); // 5b5e2b: cmp eax, 0xf1fffff1
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5b5e30: setne cl
        R.push((R.esi >>> 0)); // 5b5e33: push esi
        R.push(0x1); // 5b5e34: push 1
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5b5e36: lea edx, [esp + 0x20]
        R.edi = ((R.ecx >>> 0)) | 0; // 5b5e3a: mov edi, ecx
        R.push(0x4); // 5b5e3c: push 4
        R.push((R.edx >>> 0)); // 5b5e3e: push edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5b5e3f: mov dword ptr [esp + 0x24], edi
        R.call(0x945bfe, { n: 5, thisEcx: true, calleeClean: false }); // 5b5e43: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b5e48: add esp, 0x14
        R.sub((R.eax >>> 0), 0x1, 32); // 5b5e4b: cmp eax, 1
        if (R.zf) { pc = 0x5b5ea7; continue; } // 5b5e4e: je 0x5b5ea7
        pc = 0x5b5e50; continue;
      case 0x5b5e50:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b5e50: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b5e57: test eax, eax
        if (!R.zf) { pc = 0x5b68da; continue; } // 5b5e59: jne 0x5b68da
        pc = 0x5b5e5f; continue;
      case 0x5b5e5f:
        R.push((R.ebx >>> 0)); // 5b5e5f: push ebx
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5b5e60: lea eax, [esp + 0x220]
        R.push(0x9cc730); // 5b5e67: push 0x9cc730
        R.push((R.eax >>> 0)); // 5b5e6c: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5e6d: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b5e72: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b5e79: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b5e7d: push ecx
        R.push((R.edx >>> 0)); // 5b5e7e: push edx
        R.push(0x0); // 5b5e7f: push 0
        R.push(0x0); // 5b5e81: push 0
        R.push(0x9cc3dc); // 5b5e83: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b5e88: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b5e8d: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b5e90: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b5e97: lea ecx, [esp + 0x1c]
        R.push(0x8ea); // 5b5e9b: push 0x8ea
        R.push((R.eax >>> 0)); // 5b5ea0: push eax
        R.push((R.ecx >>> 0)); // 5b5ea1: push ecx
        pc = 0x5b68a7; continue; // 5b5ea2: jmp 0x5b68a7
      case 0x5b5ea7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b5ea7: test edi, edi
        if (!R.zf) { pc = 0x5b5ed8; continue; } // 5b5ea9: jne 0x5b5ed8
        pc = 0x5b5eab; continue;
      case 0x5b5eab:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b5eab: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.ecx >>> 0)) | 0; // 5b5eaf: mov eax, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 5b5eb1: mov edx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff0000, 32)) | 0; // 5b5eb3: and eax, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 5b5eb8: shr edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b5ebb: or eax, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 5b5ebd: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xff00, 32)) | 0; // 5b5ebf: and edx, 0xff00
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 5b5ec5: shl ecx, 0x10
        R.edx = (R.logic((R.edx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5b5ec8: or edx, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x8, 32)) | 0; // 5b5eca: shr eax, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5b5ecd: shl edx, 8
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b5ed0: or eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b5ed2: mov dword ptr [esp + 0x14], eax
        pc = 0x5b5edc; continue; // 5b5ed6: jmp 0x5b5edc
      case 0x5b5ed8:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b5ed8: mov eax, dword ptr [esp + 0x14]
        pc = 0x5b5edc; continue;
      case 0x5b5edc:
        R.ecx = (R.m.u32(((R.esp + 0x424) | 0) >>> 0)) | 0; // 5b5edc: mov ecx, dword ptr [esp + 0x424]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b5ee3: test ecx, ecx
        if (R.zf) { pc = 0x5b5ef0; continue; } // 5b5ee5: je 0x5b5ef0
        pc = 0x5b5ee7; continue;
      case 0x5b5ee7:
        R.eax = (R.sub((R.eax >>> 0), 0x75bcd15, 32)) | 0; // 5b5ee7: sub eax, 0x75bcd15
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b5eec: mov dword ptr [esp + 0x14], eax
        pc = 0x5b5ef0; continue;
      case 0x5b5ef0:
        R.sub((R.eax >>> 0), 0x98ec54, 32); // 5b5ef0: cmp eax, 0x98ec54
        if (R.cL) { pc = 0x5b6859; continue; } // 5b5ef5: jl 0x5b6859
        pc = 0x5b5efb; continue;
      case 0x5b5efb:
        R.sub((R.eax >>> 0), 0x98ec5e, 32); // 5b5efb: cmp eax, 0x98ec5e
        if (!R.cLE) { pc = 0x5b6859; continue; } // 5b5f00: jg 0x5b6859
        pc = 0x5b5f06; continue;
      case 0x5b5f06:
        R.sub((R.eax >>> 0), 0x98ec59, 32); // 5b5f06: cmp eax, 0x98ec59
        if (!R.cL) { pc = 0x5b5f64; continue; } // 5b5f0b: jge 0x5b5f64
        pc = 0x5b5f0d; continue;
      case 0x5b5f0d:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b5f0d: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b5f14: test eax, eax
        if (!R.zf) { pc = 0x5b68da; continue; } // 5b5f16: jne 0x5b68da
        pc = 0x5b5f1c; continue;
      case 0x5b5f1c:
        R.push((R.ebx >>> 0)); // 5b5f1c: push ebx
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5b5f1d: lea eax, [esp + 0x220]
        R.push(0x9cc6f0); // 5b5f24: push 0x9cc6f0
        R.push((R.eax >>> 0)); // 5b5f29: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5f2a: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b5f2f: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b5f36: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b5f3a: push ecx
        R.push((R.edx >>> 0)); // 5b5f3b: push edx
        R.push(0x0); // 5b5f3c: push 0
        R.push(0x0); // 5b5f3e: push 0
        R.push(0x9cc3dc); // 5b5f40: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b5f45: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b5f4a: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b5f4d: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b5f54: lea ecx, [esp + 0x1c]
        R.push(0x900); // 5b5f58: push 0x900
        R.push((R.eax >>> 0)); // 5b5f5d: push eax
        R.push((R.ecx >>> 0)); // 5b5f5e: push ecx
        pc = 0x5b68a7; continue; // 5b5f5f: jmp 0x5b68a7
      case 0x5b5f64:
        R.push((R.esi >>> 0)); // 5b5f64: push esi
        R.ebx = (((R.ebp + 0x33) | 0)) | 0; // 5b5f65: lea ebx, [ebp + 0x33]
        R.push(0x1); // 5b5f68: push 1
        R.push(0x32); // 5b5f6a: push 0x32
        R.push((R.ebx >>> 0)); // 5b5f6c: push ebx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b5f6d: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b5f72: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b5f75: cmp eax, 1
        if (R.zf) { pc = 0x5b5fd8; continue; } // 5b5f78: je 0x5b5fd8
        pc = 0x5b5f7a; continue;
      case 0x5b5f7a:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b5f7a: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b5f81: test eax, eax
        if (!R.zf) { pc = 0x5b68da; continue; } // 5b5f83: jne 0x5b68da
        pc = 0x5b5f89; continue;
      case 0x5b5f89:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b5f89: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b5f90: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b5f97: push edx
        R.push(0x9cc6b8); // 5b5f98: push 0x9cc6b8
        R.push((R.eax >>> 0)); // 5b5f9d: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5f9e: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b5fa3: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b5faa: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b5fae: push ecx
        R.push((R.edx >>> 0)); // 5b5faf: push edx
        R.push(0x0); // 5b5fb0: push 0
        R.push(0x0); // 5b5fb2: push 0
        R.push(0x9cc3dc); // 5b5fb4: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b5fb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b5fbe: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b5fc1: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b5fc8: lea ecx, [esp + 0x1c]
        R.push(0x909); // 5b5fcc: push 0x909
        R.push((R.eax >>> 0)); // 5b5fd1: push eax
        R.push((R.ecx >>> 0)); // 5b5fd2: push ecx
        pc = 0x5b68a7; continue; // 5b5fd3: jmp 0x5b68a7
      case 0x5b5fd8:
        R.edi = ((R.ebx >>> 0)) | 0; // 5b5fd8: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5b5fda: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b5fdd: xor eax, eax
        R.str('repne scasb'); // 5b5fdf: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5b5fe1: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5b5fe3: dec ecx
        if (R.zf) { pc = 0x5b601d; continue; } // 5b5fe4: je 0x5b601d
        pc = 0x5b5fe6; continue;
      case 0x5b5fe6:
        R.esi = (0xffffffcd) | 0; // 5b5fe6: mov esi, 0xffffffcd
        R.edx = ((R.ebx >>> 0)) | 0; // 5b5feb: mov edx, ebx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b5fed: sub esi, ebp
        pc = 0x5b5fef; continue;
      case 0x5b5fef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b5fef: mov al, byte ptr [edx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5b5ff1: cmp al, 0xff
        if (R.zf) { pc = 0x5b5ffe; continue; } // 5b5ff3: je 0x5b5ffe
        pc = 0x5b5ff5; continue;
      case 0x5b5ff5:
        R.eax = ((R.eax & 0xffffff00) | (((~((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b5ff5: not al
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5b5ff7: and eax, 0xff
        pc = 0x5b6003; continue; // 5b5ffc: jmp 0x5b6003
      case 0x5b5ffe:
        R.eax = (0xff) | 0; // 5b5ffe: mov eax, 0xff
        pc = 0x5b6003; continue;
      case 0x5b6003:
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b6003: mov byte ptr [edx], al
        R.edi = ((R.ebx >>> 0)) | 0; // 5b6005: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5b6007: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b600a: xor eax, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b600c: inc edx
        R.str('repne scasb'); // 5b600d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5b600f: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5b6011: dec ecx
        R.eax = (((R.esi + R.edx) | 0)) | 0; // 5b6012: lea eax, [esi + edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5b6015: cmp eax, ecx
        if (R.cf) { pc = 0x5b5fef; continue; } // 5b6017: jb 0x5b5fef
        pc = 0x5b6019; continue;
      case 0x5b6019:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b6019: mov esi, dword ptr [esp + 0x18]
        pc = 0x5b601d; continue;
      case 0x5b601d:
        R.push((R.esi >>> 0)); // 5b601d: push esi
        R.push(0x1); // 5b601e: push 1
        R.ecx = (((R.ebp + 0x65) | 0)) | 0; // 5b6020: lea ecx, [ebp + 0x65]
        R.push(0xc8); // 5b6023: push 0xc8
        R.push((R.ecx >>> 0)); // 5b6028: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6029: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b602e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6031: cmp eax, 1
        if (R.zf) { pc = 0x5b6094; continue; } // 5b6034: je 0x5b6094
        pc = 0x5b6036; continue;
      case 0x5b6036:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6036: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b603d: test eax, eax
        if (!R.zf) { pc = 0x5b68da; continue; } // 5b603f: jne 0x5b68da
        pc = 0x5b6045; continue;
      case 0x5b6045:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b6045: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b604c: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b6053: push edx
        R.push(0x9cc680); // 5b6054: push 0x9cc680
        R.push((R.eax >>> 0)); // 5b6059: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b605a: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b605f: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b6066: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b606a: push ecx
        R.push((R.edx >>> 0)); // 5b606b: push edx
        R.push(0x0); // 5b606c: push 0
        R.push(0x0); // 5b606e: push 0
        R.push(0x9cc3dc); // 5b6070: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b6075: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b607a: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b607d: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b6084: lea ecx, [esp + 0x1c]
        R.push(0x915); // 5b6088: push 0x915
        R.push((R.eax >>> 0)); // 5b608d: push eax
        R.push((R.ecx >>> 0)); // 5b608e: push ecx
        pc = 0x5b68a7; continue; // 5b608f: jmp 0x5b68a7
      case 0x5b6094:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x98ec5a, 32); // 5b6094: cmp dword ptr [esp + 0x14], 0x98ec5a
        if (R.cL) { pc = 0x5b614e; continue; } // 5b609c: jl 0x5b614e
        pc = 0x5b60a2; continue;
      case 0x5b60a2:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b60a2: mov ebx, dword ptr [esp + 0x18]
        R.esi = (((R.ebp + 0x187b) | 0)) | 0; // 5b60a6: lea esi, [ebp + 0x187b]
        R.push((R.ebx >>> 0)); // 5b60ac: push ebx
        R.push(0x1); // 5b60ad: push 1
        R.push(0x4); // 5b60af: push 4
        R.push((R.esi >>> 0)); // 5b60b1: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b60b2: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b60b7: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b60ba: cmp eax, 1
        if (R.zf) { pc = 0x5b611d; continue; } // 5b60bd: je 0x5b611d
        pc = 0x5b60bf; continue;
      case 0x5b60bf:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b60bf: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b60c6: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b60c8: jne 0x5b6452
        pc = 0x5b60ce; continue;
      case 0x5b60ce:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b60ce: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b60d5: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b60dc: push edx
        R.push(0x9cc640); // 5b60dd: push 0x9cc640
        R.push((R.eax >>> 0)); // 5b60e2: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b60e3: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b60e8: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b60ef: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b60f3: push ecx
        R.push((R.edx >>> 0)); // 5b60f4: push edx
        R.push(0x0); // 5b60f5: push 0
        R.push(0x0); // 5b60f7: push 0
        R.push(0x9cc3dc); // 5b60f9: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b60fe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b6103: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b6106: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b610d: lea ecx, [esp + 0x1c]
        R.push(0x920); // 5b6111: push 0x920
        R.push((R.eax >>> 0)); // 5b6116: push eax
        R.push((R.ecx >>> 0)); // 5b6117: push ecx
        pc = 0x5b641f; continue; // 5b6118: jmp 0x5b641f
      case 0x5b611d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b611d: mov edi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b6121: test edi, edi
        if (!R.zf) { pc = 0x5b6160; continue; } // 5b6123: jne 0x5b6160
        pc = 0x5b6125; continue;
      case 0x5b6125:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5b6125: mov eax, dword ptr [esi]
        R.edx = ((R.eax >>> 0)) | 0; // 5b6127: mov edx, eax
        R.ecx = ((R.eax >>> 0)) | 0; // 5b6129: mov ecx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0xff0000, 32)) | 0; // 5b612b: and edx, 0xff0000
        R.ecx = (R.shr((R.ecx >>> 0), 0x10, 32)) | 0; // 5b6131: shr ecx, 0x10
        R.edx = (R.logic((R.edx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5b6134: or edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5b6136: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 5b6138: shl ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 5b613b: and eax, 0xff00
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b6140: or ecx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x8, 32)) | 0; // 5b6142: shr edx, 8
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 5b6145: shl ecx, 8
        R.edx = (R.logic((R.edx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5b6148: or edx, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 5b614a: mov dword ptr [esi], edx
        pc = 0x5b6160; continue; // 5b614c: jmp 0x5b6160
      case 0x5b614e:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b614e: mov ebx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b6152: mov edi, dword ptr [esp + 0x10]
        R.m.w32(((R.ebp + 0x187b) | 0) >>> 0, 0x0); // 5b6156: mov dword ptr [ebp + 0x187b], 0
        pc = 0x5b6160; continue;
      case 0x5b6160:
        R.push((R.ebx >>> 0)); // 5b6160: push ebx
        R.esi = (((R.ebp + 0x12d) | 0)) | 0; // 5b6161: lea esi, [ebp + 0x12d]
        R.push(0x1); // 5b6167: push 1
        R.push(0x16); // 5b6169: push 0x16
        R.push((R.esi >>> 0)); // 5b616b: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b616c: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6171: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6174: cmp eax, 1
        if (R.zf) { pc = 0x5b61d7; continue; } // 5b6177: je 0x5b61d7
        pc = 0x5b6179; continue;
      case 0x5b6179:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6179: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6180: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b6182: jne 0x5b6452
        pc = 0x5b6188; continue;
      case 0x5b6188:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b6188: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b618f: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b6196: push edx
        R.push(0x9cc600); // 5b6197: push 0x9cc600
        R.push((R.eax >>> 0)); // 5b619c: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b619d: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b61a2: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b61a9: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b61ad: push ecx
        R.push((R.edx >>> 0)); // 5b61ae: push edx
        R.push(0x0); // 5b61af: push 0
        R.push(0x0); // 5b61b1: push 0
        R.push(0x9cc3dc); // 5b61b3: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b61b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b61bd: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b61c0: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b61c7: lea ecx, [esp + 0x1c]
        R.push(0x930); // 5b61cb: push 0x930
        R.push((R.eax >>> 0)); // 5b61d0: push eax
        R.push((R.ecx >>> 0)); // 5b61d1: push ecx
        pc = 0x5b641f; continue; // 5b61d2: jmp 0x5b641f
      case 0x5b61d7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b61d7: test edi, edi
        if (!R.zf) { pc = 0x5b61e6; continue; } // 5b61d9: jne 0x5b61e6
        pc = 0x5b61db; continue;
      case 0x5b61db:
        R.push(0xb); // 5b61db: push 0xb
        R.push((R.esi >>> 0)); // 5b61dd: push esi
        R.call(0x43f2d0, { n: 2, thisEcx: false, calleeClean: false }); // 5b61de: call 0x43f2d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b61e3: add esp, 8
        pc = 0x5b61e6; continue;
      case 0x5b61e6:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b61e6: mov ecx, ebp
        R.call(0x5b59a0, { n: 0, thisEcx: true, calleeClean: false }); // 5b61e8: call 0x5b59a0
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x98ec5c, 32); // 5b61ed: cmp dword ptr [esp + 0x14], 0x98ec5c
        if (R.cL) { pc = 0x5b626d; continue; } // 5b61f5: jl 0x5b626d
        pc = 0x5b61f7; continue;
      case 0x5b61f7:
        R.push((R.ebx >>> 0)); // 5b61f7: push ebx
        R.push(0x1); // 5b61f8: push 1
        R.edx = (((R.ebp + 0x143) | 0)) | 0; // 5b61fa: lea edx, [ebp + 0x143]
        R.push(0xb); // 5b6200: push 0xb
        R.push((R.edx >>> 0)); // 5b6202: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6203: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6208: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b620b: cmp eax, 1
        if (R.zf) { pc = 0x5b6281; continue; } // 5b620e: je 0x5b6281
        pc = 0x5b6210; continue;
      case 0x5b6210:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6210: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6217: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b6219: jne 0x5b6452
        pc = 0x5b621f; continue;
      case 0x5b621f:
        R.eax = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b621f: mov eax, dword ptr [esp + 0x41c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 5b6226: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 5b622d: push eax
        R.push(0x9cc5c4); // 5b622e: push 0x9cc5c4
        R.push((R.ecx >>> 0)); // 5b6233: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b6234: call 0x944c9f
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b6239: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5b6240: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b6244: push edx
        R.push((R.eax >>> 0)); // 5b6245: push eax
        R.push(0x0); // 5b6246: push 0
        R.push(0x0); // 5b6248: push 0
        R.push(0x9cc3dc); // 5b624a: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b624f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b6254: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b6257: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b625e: lea edx, [esp + 0x1c]
        R.push(0x940); // 5b6262: push 0x940
        R.push((R.ecx >>> 0)); // 5b6267: push ecx
        pc = 0x5b641e; continue; // 5b6268: jmp 0x5b641e
      case 0x5b626d:
        R.ecx = (((R.ebp + 0x143) | 0)) | 0; // 5b626d: lea ecx, [ebp + 0x143]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b6273: xor eax, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5b6275: mov dword ptr [ecx], eax
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5b6277: mov dword ptr [ecx + 4], eax
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b627a: mov word ptr [ecx + 8], ax
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b627e: mov byte ptr [ecx + 0xa], al
        pc = 0x5b6281; continue;
      case 0x5b6281:
        R.push((R.ebx >>> 0)); // 5b6281: push ebx
        R.esi = (((R.ebp + 0x14e) | 0)) | 0; // 5b6282: lea esi, [ebp + 0x14e]
        R.push(0x1); // 5b6288: push 1
        R.push(0x16); // 5b628a: push 0x16
        R.push((R.esi >>> 0)); // 5b628c: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b628d: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6292: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6295: cmp eax, 1
        if (R.zf) { pc = 0x5b62f8; continue; } // 5b6298: je 0x5b62f8
        pc = 0x5b629a; continue;
      case 0x5b629a:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b629a: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b62a1: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b62a3: jne 0x5b6452
        pc = 0x5b62a9; continue;
      case 0x5b62a9:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b62a9: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b62b0: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b62b7: push edx
        R.push(0x9cc57c); // 5b62b8: push 0x9cc57c
        R.push((R.eax >>> 0)); // 5b62bd: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b62be: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b62c3: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b62ca: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b62ce: push ecx
        R.push((R.edx >>> 0)); // 5b62cf: push edx
        R.push(0x0); // 5b62d0: push 0
        R.push(0x0); // 5b62d2: push 0
        R.push(0x9cc3dc); // 5b62d4: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b62d9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b62de: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b62e1: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b62e8: lea ecx, [esp + 0x1c]
        R.push(0x94f); // 5b62ec: push 0x94f
        R.push((R.eax >>> 0)); // 5b62f1: push eax
        R.push((R.ecx >>> 0)); // 5b62f2: push ecx
        pc = 0x5b641f; continue; // 5b62f3: jmp 0x5b641f
      case 0x5b62f8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b62f8: test edi, edi
        if (!R.zf) { pc = 0x5b6307; continue; } // 5b62fa: jne 0x5b6307
        pc = 0x5b62fc; continue;
      case 0x5b62fc:
        R.push(0xb); // 5b62fc: push 0xb
        R.push((R.esi >>> 0)); // 5b62fe: push esi
        R.call(0x43f2d0, { n: 2, thisEcx: false, calleeClean: false }); // 5b62ff: call 0x43f2d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b6304: add esp, 8
        pc = 0x5b6307; continue;
      case 0x5b6307:
        R.push((R.ebx >>> 0)); // 5b6307: push ebx
        R.esi = (((R.ebp + 0x164) | 0)) | 0; // 5b6308: lea esi, [ebp + 0x164]
        R.push(0x1); // 5b630e: push 1
        R.push(0x420); // 5b6310: push 0x420
        R.push((R.esi >>> 0)); // 5b6315: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6316: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b631b: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b631e: cmp eax, 1
        if (R.zf) { pc = 0x5b6381; continue; } // 5b6321: je 0x5b6381
        pc = 0x5b6323; continue;
      case 0x5b6323:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6323: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b632a: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b632c: jne 0x5b6452
        pc = 0x5b6332; continue;
      case 0x5b6332:
        R.edx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b6332: mov edx, dword ptr [esp + 0x41c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 5b6339: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 5b6340: push edx
        R.push(0x9cc53c); // 5b6341: push 0x9cc53c
        R.push((R.eax >>> 0)); // 5b6346: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b6347: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b634c: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b6353: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b6357: push ecx
        R.push((R.edx >>> 0)); // 5b6358: push edx
        R.push(0x0); // 5b6359: push 0
        R.push(0x0); // 5b635b: push 0
        R.push(0x9cc3dc); // 5b635d: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b6362: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b6367: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b636a: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b6371: lea ecx, [esp + 0x1c]
        R.push(0x959); // 5b6375: push 0x959
        R.push((R.eax >>> 0)); // 5b637a: push eax
        R.push((R.ecx >>> 0)); // 5b637b: push ecx
        pc = 0x5b641f; continue; // 5b637c: jmp 0x5b641f
      case 0x5b6381:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b6381: test edi, edi
        if (!R.zf) { pc = 0x5b6393; continue; } // 5b6383: jne 0x5b6393
        pc = 0x5b6385; continue;
      case 0x5b6385:
        R.push(0x210); // 5b6385: push 0x210
        R.push((R.esi >>> 0)); // 5b638a: push esi
        R.call(0x43f2d0, { n: 2, thisEcx: false, calleeClean: false }); // 5b638b: call 0x43f2d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b6390: add esp, 8
        pc = 0x5b6393; continue;
      case 0x5b6393:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b6393: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0x98ec59, 32); // 5b6397: cmp eax, 0x98ec59
        if (R.zf) { pc = 0x5b63a9; continue; } // 5b639c: je 0x5b63a9
        pc = 0x5b639e; continue;
      case 0x5b639e:
        R.sub((R.eax >>> 0), 0x98ec5a, 32); // 5b639e: cmp eax, 0x98ec5a
        if (!R.zf) { pc = 0x5b6471; continue; } // 5b63a3: jne 0x5b6471
        pc = 0x5b63a9; continue;
      case 0x5b63a9:
        R.push((R.ebx >>> 0)); // 5b63a9: push ebx
        R.push(0x1); // 5b63aa: push 1
        R.edx = (((R.esp + 0x318) | 0)) | 0; // 5b63ac: lea edx, [esp + 0x318]
        R.push(0x108); // 5b63b3: push 0x108
        R.push((R.edx >>> 0)); // 5b63b8: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b63b9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b63be: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b63c1: cmp eax, 1
        if (R.zf) { pc = 0x5b6458; continue; } // 5b63c4: je 0x5b6458
        pc = 0x5b63ca; continue;
      case 0x5b63ca:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b63ca: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b63d1: test eax, eax
        if (!R.zf) { pc = 0x5b6452; continue; } // 5b63d3: jne 0x5b6452
        pc = 0x5b63d5; continue;
      case 0x5b63d5:
        R.eax = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b63d5: mov eax, dword ptr [esp + 0x41c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 5b63dc: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 5b63e3: push eax
        R.push(0x9cc4fc); // 5b63e4: push 0x9cc4fc
        R.push((R.ecx >>> 0)); // 5b63e9: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b63ea: call 0x944c9f
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b63ef: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5b63f6: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b63fa: push edx
        R.push((R.eax >>> 0)); // 5b63fb: push eax
        R.push(0x0); // 5b63fc: push 0
        R.push(0x0); // 5b63fe: push 0
        R.push(0x9cc3dc); // 5b6400: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b6405: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b640a: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b640d: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b6414: lea edx, [esp + 0x1c]
        R.push(0x968); // 5b6418: push 0x968
        R.push((R.ecx >>> 0)); // 5b641d: push ecx
        pc = 0x5b641e; continue;
      case 0x5b641e:
        R.push((R.edx >>> 0)); // 5b641e: push edx
        pc = 0x5b641f; continue;
      case 0x5b641f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b641f: call 0x90d130
        R.push((R.eax >>> 0)); // 5b6424: push eax
        R.push(0x9870e8); // 5b6425: push 0x9870e8
        R.push(0xae24d0); // 5b642a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b642f: call 0x944c9f
        R.push(0x0); // 5b6434: push 0
        R.push(0xae24d0); // 5b6436: push 0xae24d0
        R.push(0x9870e0); // 5b643b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b6440: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b6445: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b6448: mov dword ptr [0xb67a34], 0
        pc = 0x5b6452; continue;
      case 0x5b6452:
        R.push((R.ebx >>> 0)); // 5b6452: push ebx
        pc = 0x5b68db; continue; // 5b6453: jmp 0x5b68db
      case 0x5b6458:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b6458: test edi, edi
        if (!R.zf) { pc = 0x5b6471; continue; } // 5b645a: jne 0x5b6471
        pc = 0x5b645c; continue;
      case 0x5b645c:
        R.eax = (((R.esp + 0x310) | 0)) | 0; // 5b645c: lea eax, [esp + 0x310]
        R.push(0x84); // 5b6463: push 0x84
        R.push((R.eax >>> 0)); // 5b6468: push eax
        R.call(0x43f2d0, { n: 2, thisEcx: false, calleeClean: false }); // 5b6469: call 0x43f2d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b646e: add esp, 8
        pc = 0x5b6471; continue;
      case 0x5b6471:
        R.push((R.ebx >>> 0)); // 5b6471: push ebx
        R.edi = (((R.ebp + 0x584) | 0)) | 0; // 5b6472: lea edi, [ebp + 0x584]
        R.push(0x1); // 5b6478: push 1
        R.push(0x4); // 5b647a: push 4
        R.push((R.edi >>> 0)); // 5b647c: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b647d: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6482: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6485: cmp eax, 1
        if (R.zf) { pc = 0x5b651c; continue; } // 5b6488: je 0x5b651c
        pc = 0x5b648e; continue;
      case 0x5b648e:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b648e: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6495: test eax, eax
        if (!R.zf) { pc = 0x5b654b; continue; } // 5b6497: jne 0x5b654b
        pc = 0x5b649d; continue;
      case 0x5b649d:
        R.ebx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b649d: mov ebx, dword ptr [esp + 0x41c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 5b64a4: lea ecx, [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 5b64ab: push ebx
        R.push(0x9cc4bc); // 5b64ac: push 0x9cc4bc
        R.push((R.ecx >>> 0)); // 5b64b1: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b64b2: call 0x944c9f
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b64b7: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5b64be: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b64c2: push edx
        R.push((R.eax >>> 0)); // 5b64c3: push eax
        R.push(0x0); // 5b64c4: push 0
        R.push(0x0); // 5b64c6: push 0
        R.push(0x9cc3dc); // 5b64c8: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b64cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b64d2: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b64d5: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b64dc: lea edx, [esp + 0x1c]
        R.push(0x971); // 5b64e0: push 0x971
        R.push((R.ecx >>> 0)); // 5b64e5: push ecx
        R.push((R.edx >>> 0)); // 5b64e6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b64e7: call 0x90d130
        R.push((R.eax >>> 0)); // 5b64ec: push eax
        R.push(0x9870e8); // 5b64ed: push 0x9870e8
        R.push(0xae24d0); // 5b64f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b64f7: call 0x944c9f
        R.push(0x0); // 5b64fc: push 0
        R.push(0xae24d0); // 5b64fe: push 0xae24d0
        R.push(0x9870e0); // 5b6503: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b6508: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b650d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b6510: mov dword ptr [0xb67a34], 0
        pc = 0x5b6552; continue; // 5b651a: jmp 0x5b6552
      case 0x5b651c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b651c: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6520: test eax, eax
        if (!R.zf) { pc = 0x5b654b; continue; } // 5b6522: jne 0x5b654b
        pc = 0x5b6524; continue;
      case 0x5b6524:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5b6524: mov eax, dword ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b6526: mov ecx, eax
        R.edx = ((R.eax >>> 0)) | 0; // 5b6528: mov edx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 5b652a: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 5b6530: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b6533: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5b6535: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 5b6537: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 5b653a: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b653f: or edx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 5b6541: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5b6544: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b6547: or ecx, edx
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 5b6549: mov dword ptr [edi], ecx
        pc = 0x5b654b; continue;
      case 0x5b654b:
        R.ebx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b654b: mov ebx, dword ptr [esp + 0x41c]
        pc = 0x5b6552; continue;
      case 0x5b6552:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x98ec5e, 32); // 5b6552: cmp dword ptr [esp + 0x14], 0x98ec5e
        if (!R.cL) { pc = 0x5b6656; continue; } // 5b655a: jge 0x5b6656
        pc = 0x5b6560; continue;
      case 0x5b6560:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b6560: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x2e4) | 0)) | 0; // 5b6564: lea ecx, [esp + 0x2e4]
        R.push((R.eax >>> 0)); // 5b656b: push eax
        R.push(0x1); // 5b656c: push 1
        R.push(0x2c); // 5b656e: push 0x2c
        R.push((R.ecx >>> 0)); // 5b6570: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6571: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6576: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6579: cmp eax, 1
        if (R.zf) { pc = 0x5b6609; continue; } // 5b657c: je 0x5b6609
        pc = 0x5b6582; continue;
      case 0x5b6582:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6582: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6589: test eax, eax
        if (!R.zf) { pc = 0x5b6623; continue; } // 5b658b: jne 0x5b6623
        pc = 0x5b6591; continue;
      case 0x5b6591:
        R.push((R.ebx >>> 0)); // 5b6591: push ebx
        R.edx = (((R.esp + 0x220) | 0)) | 0; // 5b6592: lea edx, [esp + 0x220]
        R.push(0x9cc478); // 5b6599: push 0x9cc478
        R.push((R.edx >>> 0)); // 5b659e: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b659f: call 0x944c9f
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5b65a4: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5b65ab: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5b65af: push eax
        R.push((R.ecx >>> 0)); // 5b65b0: push ecx
        R.push(0x0); // 5b65b1: push 0
        R.push(0x0); // 5b65b3: push 0
        R.push(0x9cc3dc); // 5b65b5: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b65ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b65bf: add esp, 0x20
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 5b65c2: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5b65c9: lea eax, [esp + 0x1c]
        R.push(0x97b); // 5b65cd: push 0x97b
        R.push((R.edx >>> 0)); // 5b65d2: push edx
        R.push((R.eax >>> 0)); // 5b65d3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b65d4: call 0x90d130
        R.push((R.eax >>> 0)); // 5b65d9: push eax
        R.push(0x9870e8); // 5b65da: push 0x9870e8
        R.push(0xae24d0); // 5b65df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b65e4: call 0x944c9f
        R.push(0x0); // 5b65e9: push 0
        R.push(0xae24d0); // 5b65eb: push 0xae24d0
        R.push(0x9870e0); // 5b65f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b65f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b65fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b65fd: mov dword ptr [0xb67a34], 0
        pc = 0x5b6623; continue; // 5b6607: jmp 0x5b6623
      case 0x5b6609:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b6609: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b660d: test eax, eax
        if (!R.zf) { pc = 0x5b6623; continue; } // 5b660f: jne 0x5b6623
        pc = 0x5b6611; continue;
      case 0x5b6611:
        R.ecx = (((R.esp + 0x2e4) | 0)) | 0; // 5b6611: lea ecx, [esp + 0x2e4]
        R.push(0xb); // 5b6618: push 0xb
        R.push((R.ecx >>> 0)); // 5b661a: push ecx
        R.call(0x43f300, { n: 2, thisEcx: false, calleeClean: false }); // 5b661b: call 0x43f300
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b6620: add esp, 8
        pc = 0x5b6623; continue;
      case 0x5b6623:
        R.ecx = (((R.esp + 0x2e4) | 0)) | 0; // 5b6623: lea ecx, [esp + 0x2e4]
        R.eax = (((R.ebp + 0x188b) | 0)) | 0; // 5b662a: lea eax, [ebp + 0x188b]
        R.edx = (0xb) | 0; // 5b6630: mov edx, 0xb
        pc = 0x5b6635; continue;
      case 0x5b6635:
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5b6635: mov ebx, dword ptr [ecx]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b6637: xor esi, esi
        R.esi = (R.logic((R.esi >>> 0) | 0xa, 32)) | 0; // 5b6639: or esi, 0xa
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5b663c: mov dword ptr [eax], ebx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 5b663e: mov dword ptr [eax + 4], esi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5b6641: add ecx, 4
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 5b6644: add eax, 8
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5b6647: dec edx
        if (!R.zf) { pc = 0x5b6635; continue; } // 5b6648: jne 0x5b6635
        pc = 0x5b664a; continue;
      case 0x5b664a:
        R.ebx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 5b664a: mov ebx, dword ptr [esp + 0x41c]
        pc = 0x5b6711; continue; // 5b6651: jmp 0x5b6711
      case 0x5b6656:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b6656: mov edx, dword ptr [esp + 0x18]
        R.esi = (((R.ebp + 0x188b) | 0)) | 0; // 5b665a: lea esi, [ebp + 0x188b]
        R.push((R.edx >>> 0)); // 5b6660: push edx
        R.push(0x1); // 5b6661: push 1
        R.push(0x58); // 5b6663: push 0x58
        R.push((R.esi >>> 0)); // 5b6665: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6666: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b666b: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b666e: cmp eax, 1
        if (R.zf) { pc = 0x5b66fe; continue; } // 5b6671: je 0x5b66fe
        pc = 0x5b6677; continue;
      case 0x5b6677:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6677: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b667e: test eax, eax
        if (!R.zf) { pc = 0x5b6711; continue; } // 5b6680: jne 0x5b6711
        pc = 0x5b6686; continue;
      case 0x5b6686:
        R.push((R.ebx >>> 0)); // 5b6686: push ebx
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5b6687: lea eax, [esp + 0x220]
        R.push(0x9cc478); // 5b668e: push 0x9cc478
        R.push((R.eax >>> 0)); // 5b6693: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b6694: call 0x944c9f
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5b6699: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b66a0: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b66a4: push ecx
        R.push((R.edx >>> 0)); // 5b66a5: push edx
        R.push(0x0); // 5b66a6: push 0
        R.push(0x0); // 5b66a8: push 0
        R.push(0x9cc3dc); // 5b66aa: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b66af: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b66b4: add esp, 0x20
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5b66b7: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b66be: lea ecx, [esp + 0x1c]
        R.push(0x988); // 5b66c2: push 0x988
        R.push((R.eax >>> 0)); // 5b66c7: push eax
        R.push((R.ecx >>> 0)); // 5b66c8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b66c9: call 0x90d130
        R.push((R.eax >>> 0)); // 5b66ce: push eax
        R.push(0x9870e8); // 5b66cf: push 0x9870e8
        R.push(0xae24d0); // 5b66d4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b66d9: call 0x944c9f
        R.push(0x0); // 5b66de: push 0
        R.push(0xae24d0); // 5b66e0: push 0xae24d0
        R.push(0x9870e0); // 5b66e5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b66ea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b66ef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b66f2: mov dword ptr [0xb67a34], 0
        pc = 0x5b6711; continue; // 5b66fc: jmp 0x5b6711
      case 0x5b66fe:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b66fe: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6702: test eax, eax
        if (!R.zf) { pc = 0x5b6711; continue; } // 5b6704: jne 0x5b6711
        pc = 0x5b6706; continue;
      case 0x5b6706:
        R.push(0xb); // 5b6706: push 0xb
        R.push((R.esi >>> 0)); // 5b6708: push esi
        R.call(0x43f350, { n: 2, thisEcx: false, calleeClean: false }); // 5b6709: call 0x43f350
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b670e: add esp, 8
        pc = 0x5b6711; continue;
      case 0x5b6711:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b6711: mov edx, dword ptr [esp + 0x18]
        R.eax = (((R.ebp + 0x5b4) | 0)) | 0; // 5b6715: lea eax, [ebp + 0x5b4]
        R.push((R.edx >>> 0)); // 5b671b: push edx
        R.push(0x1); // 5b671c: push 1
        R.push(0xb); // 5b671e: push 0xb
        R.push((R.eax >>> 0)); // 5b6720: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5b6721: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b6726: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5b6729: cmp eax, 1
        if (R.zf) { pc = 0x5b67b3; continue; } // 5b672c: je 0x5b67b3
        pc = 0x5b6732; continue;
      case 0x5b6732:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6732: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6739: test eax, eax
        if (!R.zf) { pc = 0x5b67b3; continue; } // 5b673b: jne 0x5b67b3
        pc = 0x5b673d; continue;
      case 0x5b673d:
        R.push((R.ebx >>> 0)); // 5b673d: push ebx
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 5b673e: lea ecx, [esp + 0x220]
        R.push(0x9cc43c); // 5b6745: push 0x9cc43c
        R.push((R.ecx >>> 0)); // 5b674a: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b674b: call 0x944c9f
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b6750: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5b6757: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b675b: push edx
        R.push((R.eax >>> 0)); // 5b675c: push eax
        R.push(0x0); // 5b675d: push 0
        R.push(0x0); // 5b675f: push 0
        R.push(0x9cc3dc); // 5b6761: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b6766: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b676b: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b676e: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b6775: lea edx, [esp + 0x1c]
        R.push(0x98f); // 5b6779: push 0x98f
        R.push((R.ecx >>> 0)); // 5b677e: push ecx
        R.push((R.edx >>> 0)); // 5b677f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b6780: call 0x90d130
        R.push((R.eax >>> 0)); // 5b6785: push eax
        R.push(0x9870e8); // 5b6786: push 0x9870e8
        R.push(0xae24d0); // 5b678b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b6790: call 0x944c9f
        R.push(0x0); // 5b6795: push 0
        R.push(0xae24d0); // 5b6797: push 0xae24d0
        R.push(0x9870e0); // 5b679c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b67a1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b67a6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b67a9: mov dword ptr [0xb67a34], 0
        pc = 0x5b67b3; continue;
      case 0x5b67b3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5b67b3: mov eax, dword ptr [edi]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5b67b5: test ah, 0x40
        if (!R.zf) { pc = 0x5b67bf; continue; } // 5b67b8: jne 0x5b67bf
        pc = 0x5b67ba; continue;
      case 0x5b67ba:
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x20, 8)) & 0xff) << 8)) | 0; // 5b67ba: or ah, 0x20
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5b67bd: mov dword ptr [edi], eax
        pc = 0x5b67bf; continue;
      case 0x5b67bf:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x98ec5d, 32); // 5b67bf: cmp dword ptr [esp + 0x14], 0x98ec5d
        if (!R.cL) { pc = 0x5b67cf; continue; } // 5b67c7: jge 0x5b67cf
        pc = 0x5b67c9; continue;
      case 0x5b67c9:
        R.m.w32(((R.edi) | 0) >>> 0, R.logic(R.m.u32(((R.edi) | 0) >>> 0) | 0x20000, 32)); // 5b67c9: or dword ptr [edi], 0x20000
        pc = 0x5b67cf; continue;
      case 0x5b67cf:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5b67cf: xor esi, esi
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5b67d1: mov word ptr [esp + 0x10], si
        R.m.w16(((R.esp + 0x12) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5b67d6: mov word ptr [esp + 0x12], si
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b67db: mov edi, dword ptr [esp + 0x10]
        pc = 0x5b67df; continue;
      case 0x5b67df:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5b67df: lea eax, [esp + 0x10]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b67e3: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5b67e5: push eax
        R.push((R.edi >>> 0)); // 5b67e6: push edi
        R.push(0x0); // 5b67e7: push 0
        R.push((R.esi >>> 0)); // 5b67e9: push esi
        R.call(0x5b3c70, { n: 4, thisEcx: true, calleeClean: true }); // 5b67ea: call 0x5b3c70
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b67ef: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5b67f3: push ecx
        R.push((R.edi >>> 0)); // 5b67f4: push edi
        R.push(0x0); // 5b67f5: push 0
        R.push((R.esi >>> 0)); // 5b67f7: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b67f8: mov ecx, ebp
        R.call(0x5b3560, { n: 4, thisEcx: true, calleeClean: true }); // 5b67fa: call 0x5b3560
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5b67ff: inc esi
        R.sub((R.esi >>> 0), 0xb, 32); // 5b6800: cmp esi, 0xb
        if (R.cL) { pc = 0x5b67df; continue; } // 5b6803: jl 0x5b67df
        pc = 0x5b6805; continue;
      case 0x5b6805:
        R.push(0x0); // 5b6805: push 0
        R.push((R.ebp >>> 0)); // 5b6807: push ebp
        R.push(0x0); // 5b6808: push 0
        R.push(0x0); // 5b680a: push 0
        R.push((R.ebx >>> 0)); // 5b680c: push ebx
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b680d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b6812: add esp, 0x14
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b6815: mov ecx, ebp
        R.call(0x5b7160, { n: 0, thisEcx: true, calleeClean: false }); // 5b6817: call 0x5b7160
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b681c: mov bl, byte ptr [ebp + 0x33]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b681f: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b6823: xor edx, edx
        R.esi = (0x1) | 0; // 5b6825: mov esi, 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b682a: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5b682c: setne dl
        R.push((R.eax >>> 0)); // 5b682f: push eax
        R.m.w32(((R.ebp + 0x187f) | 0) >>> 0, (R.esi >>> 0)); // 5b6830: mov dword ptr [ebp + 0x187f], esi
        R.m.w32(((R.ebp + 0x1883) | 0) >>> 0, (R.edx >>> 0)); // 5b6836: mov dword ptr [ebp + 0x1883], edx
        R.m.w32(((R.ebp + 0x1887) | 0) >>> 0, (R.esi >>> 0)); // 5b683c: mov dword ptr [ebp + 0x1887], esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5b6842: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5b6847: add esp, 4
        R.eax = ((R.esi >>> 0)) | 0; // 5b684a: mov eax, esi
        R.edi = (R.pop()) | 0; // 5b684c: pop edi
        R.esi = (R.pop()) | 0; // 5b684d: pop esi
        R.ebp = (R.pop()) | 0; // 5b684e: pop ebp
        R.ebx = (R.pop()) | 0; // 5b684f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x408, 32)) | 0; // 5b6850: add esp, 0x408
        return R.ret(3); // 5b6856: ret 0xc
      case 0x5b6859:
        R.eax = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5b6859: mov eax, dword ptr [esp + 0x420]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b6860: test eax, eax
        if (!R.zf) { pc = 0x5b68da; continue; } // 5b6862: jne 0x5b68da
        pc = 0x5b6864; continue;
      case 0x5b6864:
        R.push((R.ebx >>> 0)); // 5b6864: push ebx
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 5b6865: lea ecx, [esp + 0x220]
        R.push(0x9cc408); // 5b686c: push 0x9cc408
        R.push((R.ecx >>> 0)); // 5b6871: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b6872: call 0x944c9f
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5b6877: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5b687e: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b6882: push edx
        R.push((R.eax >>> 0)); // 5b6883: push eax
        R.push(0x0); // 5b6884: push 0
        R.push(0x0); // 5b6886: push 0
        R.push(0x9cc3dc); // 5b6888: push 0x9cc3dc
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 5b688d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b6892: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5b6895: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b689c: lea edx, [esp + 0x1c]
        R.push(0x8f7); // 5b68a0: push 0x8f7
        R.push((R.ecx >>> 0)); // 5b68a5: push ecx
        R.push((R.edx >>> 0)); // 5b68a6: push edx
        pc = 0x5b68a7; continue;
      case 0x5b68a7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b68a7: call 0x90d130
        R.push((R.eax >>> 0)); // 5b68ac: push eax
        R.push(0x9870e8); // 5b68ad: push 0x9870e8
        R.push(0xae24d0); // 5b68b2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b68b7: call 0x944c9f
        R.push(0x0); // 5b68bc: push 0
        R.push(0xae24d0); // 5b68be: push 0xae24d0
        R.push(0x9870e0); // 5b68c3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b68c8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b68cd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b68d0: mov dword ptr [0xb67a34], 0
        pc = 0x5b68da; continue;
      case 0x5b68da:
        R.push((R.esi >>> 0)); // 5b68da: push esi
        pc = 0x5b68db; continue;
      case 0x5b68db:
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5b68db: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5b68e0: add esp, 4
        pc = 0x5b68e3; continue;
      case 0x5b68e3:
        R.edi = (R.pop()) | 0; // 5b68e3: pop edi
        R.esi = (R.pop()) | 0; // 5b68e4: pop esi
        R.ebp = (R.pop()) | 0; // 5b68e5: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b68e6: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5b68e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x408, 32)) | 0; // 5b68e9: add esp, 0x408
        return R.ret(3); // 5b68ef: ret 0xc
      default: throw new Error(`f_5b5d10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
