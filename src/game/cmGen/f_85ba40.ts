// 0x85ba40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85ba40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85ba40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85ba40:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 85ba40: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 85ba46: push ebx
        R.push((R.ebp >>> 0)); // 85ba47: push ebp
        R.push((R.esi >>> 0)); // 85ba48: push esi
        R.push((R.edi >>> 0)); // 85ba49: push edi
        R.push(0x98f928); // 85ba4a: push 0x98f928
        R.push(0xa835e0); // 85ba4f: push 0xa835e0
        R.edi = ((R.ecx >>> 0)) | 0; // 85ba54: mov edi, ecx
        R.push(0x987da0); // 85ba56: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 85ba5b: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85ba60: add esp, 8
        R.push((R.eax >>> 0)); // 85ba63: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 85ba64: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 85ba69: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85ba6b: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85ba6e: test esi, esi
        if (R.zf) { pc = 0x85bd98; continue; } // 85ba70: je 0x85bd98
        pc = 0x85ba76; continue;
      case 0x85ba76:
        R.push((R.esi >>> 0)); // 85ba76: push esi
        R.ebp = (((R.edi + 0x8) | 0)) | 0; // 85ba77: lea ebp, [edi + 8]
        R.push(0x1); // 85ba7a: push 1
        R.push(0x4); // 85ba7c: push 4
        R.push((R.ebp >>> 0)); // 85ba7e: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85ba7f: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85ba84: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85ba87: cmp eax, 1
        if (R.zf) { pc = 0x85bb02; continue; } // 85ba8a: je 0x85bb02
        pc = 0x85ba8c; continue;
      case 0x85ba8c:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85ba8c: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85ba90: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 85ba97: push eax
        R.push((R.ecx >>> 0)); // 85ba98: push ecx
        R.push(0x0); // 85ba99: push 0
        R.push(0x0); // 85ba9b: push 0
        R.push(0xa835b0); // 85ba9d: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85baa2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85baa7: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85baaa: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85baae: lea eax, [esp + 0x114]
        R.push(0xf2); // 85bab5: push 0xf2
        R.push((R.edx >>> 0)); // 85baba: push edx
        pc = 0x85babb; continue;
      case 0x85babb:
        R.push((R.eax >>> 0)); // 85babb: push eax
        pc = 0x85babc; continue;
      case 0x85babc:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85babc: call 0x90d130
        R.push((R.eax >>> 0)); // 85bac1: push eax
        R.push(0x9870e8); // 85bac2: push 0x9870e8
        R.push(0xae24d0); // 85bac7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85bacc: call 0x944c9f
        R.push(0x0); // 85bad1: push 0
        R.push(0xae24d0); // 85bad3: push 0xae24d0
        R.push(0x9870e0); // 85bad8: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 85badd: call 0x5e8290
        R.push((R.esi >>> 0)); // 85bae2: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 85bae3: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 85baed: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 85baf2: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85baf5: xor eax, eax
        R.edi = (R.pop()) | 0; // 85baf7: pop edi
        R.esi = (R.pop()) | 0; // 85baf8: pop esi
        R.ebp = (R.pop()) | 0; // 85baf9: pop ebp
        R.ebx = (R.pop()) | 0; // 85bafa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 85bafb: add esp, 0x204
        return R.ret(0); // 85bb01: ret 
      case 0x85bb02:
        R.push((R.esi >>> 0)); // 85bb02: push esi
        R.ebx = (((R.edi + 0x4) | 0)) | 0; // 85bb03: lea ebx, [edi + 4]
        R.push(0x1); // 85bb06: push 1
        R.push(0x4); // 85bb08: push 4
        R.push((R.ebx >>> 0)); // 85bb0a: push ebx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bb0b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bb10: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85bb13: cmp eax, 1
        if (R.zf) { pc = 0x85bb4d; continue; } // 85bb16: je 0x85bb4d
        pc = 0x85bb18; continue;
      case 0x85bb18:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85bb18: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85bb1f: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 85bb23: push ecx
        R.push((R.edx >>> 0)); // 85bb24: push edx
        R.push(0x0); // 85bb25: push 0
        R.push(0x0); // 85bb27: push 0
        R.push(0xa835b0); // 85bb29: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bb2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bb33: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bb36: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bb3d: lea ecx, [esp + 0x14]
        R.push(0xf9); // 85bb41: push 0xf9
        R.push((R.eax >>> 0)); // 85bb46: push eax
        R.push((R.ecx >>> 0)); // 85bb47: push ecx
        pc = 0x85babc; continue; // 85bb48: jmp 0x85babc
      case 0x85bb4d:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85bb4d: mov eax, dword ptr [ebp]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85bb50: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bb52: cmp eax, ebp
        if (R.zf) { pc = 0x85bb9d; continue; } // 85bb54: je 0x85bb9d
        pc = 0x85bb56; continue;
      case 0x85bb56:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 85bb56: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 85bb59: shl edx, 2
        R.push((R.edx >>> 0)); // 85bb5c: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 85bb5d: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85bb62: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bb65: cmp eax, ebp
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 85bb67: mov dword ptr [edi], eax
        if (!R.zf) { pc = 0x85bb9d; continue; } // 85bb69: jne 0x85bb9d
        pc = 0x85bb6b; continue;
      case 0x85bb6b:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bb6b: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bb72: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85bb76: push eax
        R.push((R.ecx >>> 0)); // 85bb77: push ecx
        R.push((R.ebp >>> 0)); // 85bb78: push ebp
        R.push((R.ebp >>> 0)); // 85bb79: push ebp
        R.push(0xa835b0); // 85bb7a: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bb7f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bb84: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85bb87: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85bb8e: lea eax, [esp + 0x14]
        R.push(0x105); // 85bb92: push 0x105
        R.push((R.edx >>> 0)); // 85bb97: push edx
        pc = 0x85bd63; continue; // 85bb98: jmp 0x85bd63
      case 0x85bb9d:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85bb9d: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bb9f: cmp eax, ebp
        if (R.zf) { pc = 0x85bbeb; continue; } // 85bba1: je 0x85bbeb
        pc = 0x85bba3; continue;
      case 0x85bba3:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85bba3: mov ecx, dword ptr [edi]
        R.push((R.esi >>> 0)); // 85bba5: push esi
        R.push((R.eax >>> 0)); // 85bba6: push eax
        R.push(0xc); // 85bba7: push 0xc
        R.push((R.ecx >>> 0)); // 85bba9: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bbaa: call 0x945bfe
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85bbaf: mov ecx, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bbb1: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85bbb4: cmp eax, ecx
        if (R.zf) { pc = 0x85bbeb; continue; } // 85bbb6: je 0x85bbeb
        pc = 0x85bbb8; continue;
      case 0x85bbb8:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85bbb8: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85bbbf: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 85bbc3: push edx
        R.push((R.eax >>> 0)); // 85bbc4: push eax
        R.push((R.ebp >>> 0)); // 85bbc5: push ebp
        R.push((R.ebp >>> 0)); // 85bbc6: push ebp
        R.push(0xa835b0); // 85bbc7: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bbcc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bbd1: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85bbd4: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85bbdb: lea edx, [esp + 0x14]
        R.push(0x113); // 85bbdf: push 0x113
        R.push((R.ecx >>> 0)); // 85bbe4: push ecx
        R.push((R.edx >>> 0)); // 85bbe5: push edx
        pc = 0x85bd64; continue; // 85bbe6: jmp 0x85bd64
      case 0x85bbeb:
        R.push((R.esi >>> 0)); // 85bbeb: push esi
        R.ebp = (((R.edi + 0x14) | 0)) | 0; // 85bbec: lea ebp, [edi + 0x14]
        R.push(0x1); // 85bbef: push 1
        R.push(0x4); // 85bbf1: push 4
        R.push((R.ebp >>> 0)); // 85bbf3: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bbf4: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bbf9: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85bbfc: cmp eax, 1
        if (R.zf) { pc = 0x85bc35; continue; } // 85bbff: je 0x85bc35
        pc = 0x85bc01; continue;
      case 0x85bc01:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bc01: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bc08: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85bc0c: push eax
        R.push((R.ecx >>> 0)); // 85bc0d: push ecx
        R.push(0x0); // 85bc0e: push 0
        R.push(0x0); // 85bc10: push 0
        R.push(0xa835b0); // 85bc12: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bc17: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bc1c: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85bc1f: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85bc26: lea eax, [esp + 0x14]
        R.push(0x11d); // 85bc2a: push 0x11d
        R.push((R.edx >>> 0)); // 85bc2f: push edx
        pc = 0x85babb; continue; // 85bc30: jmp 0x85babb
      case 0x85bc35:
        R.push((R.esi >>> 0)); // 85bc35: push esi
        R.ebx = (((R.edi + 0x10) | 0)) | 0; // 85bc36: lea ebx, [edi + 0x10]
        R.push(0x1); // 85bc39: push 1
        R.push(0x4); // 85bc3b: push 4
        R.push((R.ebx >>> 0)); // 85bc3d: push ebx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bc3e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bc43: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85bc46: cmp eax, 1
        if (R.zf) { pc = 0x85bc80; continue; } // 85bc49: je 0x85bc80
        pc = 0x85bc4b; continue;
      case 0x85bc4b:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85bc4b: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85bc52: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 85bc56: push ecx
        R.push((R.edx >>> 0)); // 85bc57: push edx
        R.push(0x0); // 85bc58: push 0
        R.push(0x0); // 85bc5a: push 0
        R.push(0xa835b0); // 85bc5c: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bc61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bc66: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bc69: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bc70: lea ecx, [esp + 0x14]
        R.push(0x124); // 85bc74: push 0x124
        R.push((R.eax >>> 0)); // 85bc79: push eax
        R.push((R.ecx >>> 0)); // 85bc7a: push ecx
        pc = 0x85babc; continue; // 85bc7b: jmp 0x85babc
      case 0x85bc80:
        R.push((R.esi >>> 0)); // 85bc80: push esi
        R.push(0x1); // 85bc81: push 1
        R.edx = (((R.edi + 0x18) | 0)) | 0; // 85bc83: lea edx, [edi + 0x18]
        R.push(0x1); // 85bc86: push 1
        R.push((R.edx >>> 0)); // 85bc88: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bc89: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bc8e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85bc91: cmp eax, 1
        if (R.zf) { pc = 0x85bcca; continue; } // 85bc94: je 0x85bcca
        pc = 0x85bc96; continue;
      case 0x85bc96:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bc96: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bc9d: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85bca1: push eax
        R.push((R.ecx >>> 0)); // 85bca2: push ecx
        R.push(0x0); // 85bca3: push 0
        R.push(0x0); // 85bca5: push 0
        R.push(0xa835b0); // 85bca7: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bcac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bcb1: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85bcb4: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85bcbb: lea eax, [esp + 0x14]
        R.push(0x12b); // 85bcbf: push 0x12b
        R.push((R.edx >>> 0)); // 85bcc4: push edx
        pc = 0x85babb; continue; // 85bcc5: jmp 0x85babb
      case 0x85bcca:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85bcca: mov eax, dword ptr [ebp]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85bccd: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bccf: cmp eax, ebp
        if (R.zf) { pc = 0x85bd16; continue; } // 85bcd1: je 0x85bd16
        pc = 0x85bcd3; continue;
      case 0x85bcd3:
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 85bcd3: shl eax, 4
        R.push((R.eax >>> 0)); // 85bcd6: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 85bcd7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85bcdc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bcdf: cmp eax, ebp
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85bce1: mov dword ptr [edi + 0xc], eax
        if (!R.zf) { pc = 0x85bd16; continue; } // 85bce4: jne 0x85bd16
        pc = 0x85bce6; continue;
      case 0x85bce6:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85bce6: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85bced: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 85bcf1: push ecx
        R.push((R.edx >>> 0)); // 85bcf2: push edx
        R.push((R.ebp >>> 0)); // 85bcf3: push ebp
        R.push((R.ebp >>> 0)); // 85bcf4: push ebp
        R.push(0xa835b0); // 85bcf5: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bcfa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bcff: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bd02: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bd09: lea ecx, [esp + 0x14]
        R.push(0x137); // 85bd0d: push 0x137
        R.push((R.eax >>> 0)); // 85bd12: push eax
        R.push((R.ecx >>> 0)); // 85bd13: push ecx
        pc = 0x85bd64; continue; // 85bd14: jmp 0x85bd64
      case 0x85bd16:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85bd16: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 85bd18: cmp eax, ebp
        if (R.zf) { pc = 0x85bde9; continue; } // 85bd1a: je 0x85bde9
        pc = 0x85bd20; continue;
      case 0x85bd20:
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85bd20: mov edx, dword ptr [edi + 0xc]
        R.push((R.esi >>> 0)); // 85bd23: push esi
        R.push((R.eax >>> 0)); // 85bd24: push eax
        R.push(0x10); // 85bd25: push 0x10
        R.push((R.edx >>> 0)); // 85bd27: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85bd28: call 0x945bfe
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85bd2d: mov ecx, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85bd2f: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85bd32: cmp eax, ecx
        if (R.zf) { pc = 0x85bda5; continue; } // 85bd34: je 0x85bda5
        pc = 0x85bd36; continue;
      case 0x85bd36:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85bd36: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85bd3d: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85bd41: push eax
        R.push((R.ecx >>> 0)); // 85bd42: push ecx
        R.push((R.ebp >>> 0)); // 85bd43: push ebp
        R.push((R.ebp >>> 0)); // 85bd44: push ebp
        R.push(0xa835b0); // 85bd45: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85bd4a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85bd4f: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85bd52: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85bd59: lea eax, [esp + 0x14]
        R.push(0x145); // 85bd5d: push 0x145
        R.push((R.edx >>> 0)); // 85bd62: push edx
        pc = 0x85bd63; continue;
      case 0x85bd63:
        R.push((R.eax >>> 0)); // 85bd63: push eax
        pc = 0x85bd64; continue;
      case 0x85bd64:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85bd64: call 0x90d130
        R.push((R.eax >>> 0)); // 85bd69: push eax
        R.push(0x9870e8); // 85bd6a: push 0x9870e8
        R.push(0xae24d0); // 85bd6f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85bd74: call 0x944c9f
        R.push((R.ebp >>> 0)); // 85bd79: push ebp
        R.push(0xae24d0); // 85bd7a: push 0xae24d0
        R.push(0x9870e0); // 85bd7f: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 85bd84: call 0x5e8290
        R.push((R.esi >>> 0)); // 85bd89: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 85bd8a: mov dword ptr [0xb67a34], ebp
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 85bd90: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 85bd95: add esp, 0x28
        pc = 0x85bd98; continue;
      case 0x85bd98:
        R.edi = (R.pop()) | 0; // 85bd98: pop edi
        R.esi = (R.pop()) | 0; // 85bd99: pop esi
        R.ebp = (R.pop()) | 0; // 85bd9a: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85bd9b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 85bd9d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 85bd9e: add esp, 0x204
        return R.ret(0); // 85bda4: ret 
      case 0x85bda5:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 85bda5: cmp ecx, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 85bda7: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x85bde9; continue; } // 85bdab: jle 0x85bde9
        pc = 0x85bdad; continue;
      case 0x85bdad:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 85bdad: xor edx, edx
        pc = 0x85bdaf; continue;
      case 0x85bdaf:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85bdaf: mov ecx, dword ptr [edi + 0xc]
        R.eax = (R.m.u32(((R.ecx + R.edx + 0xc) | 0) >>> 0)) | 0; // 85bdb2: mov eax, dword ptr [ecx + edx + 0xc]
        R.ecx = (((R.ecx + R.edx + 0xc) | 0)) | 0; // 85bdb6: lea ecx, [ecx + edx + 0xc]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 85bdba: cmp eax, -1
        if (R.zf) { pc = 0x85bdd5; continue; } // 85bdbd: je 0x85bdd5
        pc = 0x85bdbf; continue;
      case 0x85bdbf:
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 85bdbf: lea ebp, [eax + eax*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x3, 32)) | 0; // 85bdc2: shl ebp, 3
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 85bdc5: sub ebp, eax
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85bdc7: mov eax, dword ptr [0xae23b0]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 85bdcc: lea eax, [eax + ebp*2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85bdcf: xor ebp, ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 85bdd1: mov dword ptr [ecx], eax
        pc = 0x85bdd7; continue; // 85bdd3: jmp 0x85bdd7
      case 0x85bdd5:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 85bdd5: mov dword ptr [ecx], ebp
        pc = 0x85bdd7; continue;
      case 0x85bdd7:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85bdd7: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85bddb: mov ecx, dword ptr [ebx]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85bddd: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 85bdde: add edx, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85bde1: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 85bde3: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x85bdaf; continue; } // 85bde7: jl 0x85bdaf
        pc = 0x85bde9; continue;
      case 0x85bde9:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 85bde9: mov eax, dword ptr [0xdd7110]
        R.edx = R.eax < 0 ? -1 : 0; // 85bdee: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 85bdef: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85bdf1: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e029, 32); // 85bdf3: cmp eax, 0x3e029
        if (R.cL) { pc = 0x85be7e; continue; } // 85bdf8: jl 0x85be7e
        pc = 0x85bdfe; continue;
      case 0x85bdfe:
        R.push((R.esi >>> 0)); // 85bdfe: push esi
        R.push(0x1); // 85bdff: push 1
        R.push(0x4); // 85be01: push 4
        R.push(0xa835a4); // 85be03: push 0xa835a4
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 85be08: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85be0d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 85be10: cmp eax, 1
        if (R.zf) { pc = 0x85be7e; continue; } // 85be13: je 0x85be7e
        pc = 0x85be15; continue;
      case 0x85be15:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85be15: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85be1c: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 85be20: push ecx
        R.push((R.edx >>> 0)); // 85be21: push edx
        R.push((R.ebp >>> 0)); // 85be22: push ebp
        R.push((R.ebp >>> 0)); // 85be23: push ebp
        R.push(0xa835b0); // 85be24: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85be29: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85be2e: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85be31: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85be38: lea ecx, [esp + 0x14]
        R.push(0x15c); // 85be3c: push 0x15c
        R.push((R.eax >>> 0)); // 85be41: push eax
        R.push((R.ecx >>> 0)); // 85be42: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85be43: call 0x90d130
        R.push((R.eax >>> 0)); // 85be48: push eax
        R.push(0x9870e8); // 85be49: push 0x9870e8
        R.push(0xae24d0); // 85be4e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85be53: call 0x944c9f
        R.push((R.ebp >>> 0)); // 85be58: push ebp
        R.push(0xae24d0); // 85be59: push 0xae24d0
        R.push(0x9870e0); // 85be5e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85be63: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85be68: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 85be6b: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85be71: xor eax, eax
        R.edi = (R.pop()) | 0; // 85be73: pop edi
        R.esi = (R.pop()) | 0; // 85be74: pop esi
        R.ebp = (R.pop()) | 0; // 85be75: pop ebp
        R.ebx = (R.pop()) | 0; // 85be76: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 85be77: add esp, 0x204
        return R.ret(0); // 85be7d: ret 
      case 0x85be7e:
        R.push((R.esi >>> 0)); // 85be7e: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 85be7f: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85be84: add esp, 4
        R.eax = (0x1) | 0; // 85be87: mov eax, 1
        R.edi = (R.pop()) | 0; // 85be8c: pop edi
        R.esi = (R.pop()) | 0; // 85be8d: pop esi
        R.ebp = (R.pop()) | 0; // 85be8e: pop ebp
        R.ebx = (R.pop()) | 0; // 85be8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 85be90: add esp, 0x204
        return R.ret(0); // 85be96: ret 
      default: throw new Error(`f_85ba40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
