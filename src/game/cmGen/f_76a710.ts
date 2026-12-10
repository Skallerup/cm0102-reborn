// 0x76a710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58cf20=0t, 68d040=4t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76a710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76a710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76a710:
        R.push(0xffffffff); // 76a710: push -1
        R.push(0x95dccb); // 76a712: push 0x95dccb
        R.eax = (0) | 0; // 76a717: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76a71d: push eax
        /* fs */ // 76a71e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 76a725: push ecx
        R.push((R.esi >>> 0)); // 76a726: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 76a727: mov esi, ecx
        R.push((R.edi >>> 0)); // 76a729: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 76a72a: mov dword ptr [esp + 8], esi
        R.edi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76a72e: mov edi, dword ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 76a731: mov dword ptr [esp + 0x14], 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76a739: test edi, edi
        if (R.zf) { pc = 0x76a74d; continue; } // 76a73b: je 0x76a74d
        pc = 0x76a73d; continue;
      case 0x76a73d:
        R.ecx = ((R.edi >>> 0)) | 0; // 76a73d: mov ecx, edi
        R.call(0x58cf20, { n: 0, thisEcx: true, calleeClean: false }); // 76a73f: call 0x58cf20
        R.push((R.edi >>> 0)); // 76a744: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 76a745: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a74a: add esp, 4
        pc = 0x76a74d; continue;
      case 0x76a74d:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76a74d: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 76a74f: test edi, edi
        if (R.zf) { pc = 0x76a763; continue; } // 76a751: je 0x76a763
        pc = 0x76a753; continue;
      case 0x76a753:
        R.ecx = ((R.edi >>> 0)) | 0; // 76a753: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 76a755: call 0x68d040
        R.push((R.edi >>> 0)); // 76a75a: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 76a75b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a760: add esp, 4
        pc = 0x76a763; continue;
      case 0x76a763:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a763: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a766: test eax, eax
        if (R.zf) { pc = 0x76a773; continue; } // 76a768: je 0x76a773
        pc = 0x76a76a; continue;
      case 0x76a76a:
        R.push((R.eax >>> 0)); // 76a76a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a76b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a770: add esp, 4
        pc = 0x76a773; continue;
      case 0x76a773:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76a773: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a776: test eax, eax
        if (R.zf) { pc = 0x76a783; continue; } // 76a778: je 0x76a783
        pc = 0x76a77a; continue;
      case 0x76a77a:
        R.push((R.eax >>> 0)); // 76a77a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a77b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a780: add esp, 4
        pc = 0x76a783; continue;
      case 0x76a783:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 76a783: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a786: test eax, eax
        if (R.zf) { pc = 0x76a793; continue; } // 76a788: je 0x76a793
        pc = 0x76a78a; continue;
      case 0x76a78a:
        R.push((R.eax >>> 0)); // 76a78a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a78b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a790: add esp, 4
        pc = 0x76a793; continue;
      case 0x76a793:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 76a793: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a796: test eax, eax
        if (R.zf) { pc = 0x76a7a3; continue; } // 76a798: je 0x76a7a3
        pc = 0x76a79a; continue;
      case 0x76a79a:
        R.push((R.eax >>> 0)); // 76a79a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a79b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a7a0: add esp, 4
        pc = 0x76a7a3; continue;
      case 0x76a7a3:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76a7a3: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a7a6: test eax, eax
        if (R.zf) { pc = 0x76a7fb; continue; } // 76a7a8: je 0x76a7fb
        pc = 0x76a7aa; continue;
      case 0x76a7aa:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a7aa: mov eax, dword ptr [0xae2350]
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 76a7af: mov edx, dword ptr [0xae235c]
        R.push((R.ebx >>> 0)); // 76a7b5: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76a7b6: xor ebx, ebx
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 76a7b8: lea ecx, [eax + eax]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 76a7bb: sub edx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76a7bd: test edx, edx
        if (R.cLE) { pc = 0x76a7ee; continue; } // 76a7bf: jle 0x76a7ee
        pc = 0x76a7c1; continue;
      case 0x76a7c1:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76a7c1: xor edi, edi
        pc = 0x76a7c3; continue;
      case 0x76a7c3:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76a7c3: mov eax, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.eax + R.edi) | 0) >>> 0)) | 0; // 76a7c6: mov eax, dword ptr [eax + edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a7c9: test eax, eax
        if (R.zf) { pc = 0x76a7d6; continue; } // 76a7cb: je 0x76a7d6
        pc = 0x76a7cd; continue;
      case 0x76a7cd:
        R.push((R.eax >>> 0)); // 76a7cd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a7ce: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a7d3: add esp, 4
        pc = 0x76a7d6; continue;
      case 0x76a7d6:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a7d6: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 76a7dc: mov eax, dword ptr [0xae235c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 76a7e1: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 76a7e2: add edi, 6
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 76a7e5: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 76a7e8: sub eax, edx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 76a7ea: cmp ebx, eax
        if (R.cL) { pc = 0x76a7c3; continue; } // 76a7ec: jl 0x76a7c3
        pc = 0x76a7ee; continue;
      case 0x76a7ee:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76a7ee: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 76a7f1: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a7f2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a7f7: add esp, 4
        R.ebx = (R.pop()) | 0; // 76a7fa: pop ebx
        pc = 0x76a7fb; continue;
      case 0x76a7fb:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 76a7fb: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a7fe: test eax, eax
        if (R.zf) { pc = 0x76a80b; continue; } // 76a800: je 0x76a80b
        pc = 0x76a802; continue;
      case 0x76a802:
        R.push((R.eax >>> 0)); // 76a802: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a803: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a808: add esp, 4
        pc = 0x76a80b; continue;
      case 0x76a80b:
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 76a80b: mov eax, dword ptr [esi + 0x36]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a80e: test eax, eax
        if (R.zf) { pc = 0x76a81b; continue; } // 76a810: je 0x76a81b
        pc = 0x76a812; continue;
      case 0x76a812:
        R.push((R.eax >>> 0)); // 76a812: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76a813: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a818: add esp, 4
        pc = 0x76a81b; continue;
      case 0x76a81b:
        R.ecx = (((R.esi + 0x28) | 0)) | 0; // 76a81b: lea ecx, [esi + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 76a81e: mov dword ptr [esp + 0x14], 0xffffffff
        R.call(0x68d040, { n: 4, thisEcx: true, calleeClean: false }); // 76a826: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 76a82b: mov ecx, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 76a82f: pop edi
        R.esi = (R.pop()) | 0; // 76a830: pop esi
        /* fs */ // 76a831: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76a838: add esp, 0x10
        return R.ret(0); // 76a83b: ret 
      default: throw new Error(`f_76a710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
