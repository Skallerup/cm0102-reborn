// 0x902ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 902b90=0t, 9035a0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_902ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x902ee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x902ee0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 902ee0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 902ee6: push ebx
        R.push((R.esi >>> 0)); // 902ee7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 902ee8: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 902eea: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 902eec: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 902ef2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 902ef5: cmp eax, ebx
        if (R.zf) { pc = 0x902f08; continue; } // 902ef7: je 0x902f08
        pc = 0x902ef9; continue;
      case 0x902ef9:
        R.push((R.eax >>> 0)); // 902ef9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 902efa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902eff: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 902f02: mov dword ptr [esi + 0xa7], ebx
        pc = 0x902f08; continue;
      case 0x902f08:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 902f08: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 902f0b: cmp eax, ebx
        if (R.zf) { pc = 0x902f1b; continue; } // 902f0d: je 0x902f1b
        pc = 0x902f0f; continue;
      case 0x902f0f:
        R.push((R.eax >>> 0)); // 902f0f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 902f10: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902f15: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 902f18: mov dword ptr [esi + 0x14], ebx
        pc = 0x902f1b; continue;
      case 0x902f1b:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 902f1b: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 902f21: cmp eax, ebx
        if (R.zf) { pc = 0x902f34; continue; } // 902f23: je 0x902f34
        pc = 0x902f25; continue;
      case 0x902f25:
        R.push((R.eax >>> 0)); // 902f25: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 902f26: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902f2b: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 902f2e: mov dword ptr [esi + 0xa3], ebx
        pc = 0x902f34; continue;
      case 0x902f34:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 902f34: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x902f83; continue; } // 902f3a: je 0x902f83
        pc = 0x902f3c; continue;
      case 0x902f3c:
        R.push((R.edi >>> 0)); // 902f3c: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 902f3d: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 902f3f: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x902f6d; continue; } // 902f43: jle 0x902f6d
        pc = 0x902f45; continue;
      case 0x902f45:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 902f45: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 902f4b: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 902f4e: cmp eax, ebx
        if (R.zf) { pc = 0x902f64; continue; } // 902f50: je 0x902f64
        pc = 0x902f52; continue;
      case 0x902f52:
        R.push((R.eax >>> 0)); // 902f52: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 902f53: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 902f58: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902f5e: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 902f61: mov dword ptr [ecx + edi*4], ebx
        pc = 0x902f64; continue;
      case 0x902f64:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 902f64: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 902f68: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 902f69: cmp edi, edx
        if (R.cL) { pc = 0x902f45; continue; } // 902f6b: jl 0x902f45
        pc = 0x902f6d; continue;
      case 0x902f6d:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 902f6d: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 902f73: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 902f74: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902f79: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 902f7c: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 902f82: pop edi
        pc = 0x902f83; continue;
      case 0x902f83:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 902f83: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 902f86: cmp ecx, ebx
        if (R.zf) { pc = 0x902f91; continue; } // 902f88: je 0x902f91
        pc = 0x902f8a; continue;
      case 0x902f8a:
        R.push(0x1); // 902f8a: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 902f8c: call 0x4a1c50
        pc = 0x902f91; continue;
      case 0x902f91:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 902f91: inc word ptr [esi + 0x40]
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902f95: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902f9b: mov byte ptr [esi + 0xb1], bl
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 902fa1: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 902fa7: cmp ecx, ebx
        if (R.zf) { pc = 0x902fb1; continue; } // 902fa9: je 0x902fb1
        pc = 0x902fab; continue;
      case 0x902fab:
        R.push((R.ebx >>> 0)); // 902fab: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 902fac: call 0x9035a0
        pc = 0x902fb1; continue;
      case 0x902fb1:
        R.ecx = ((R.esi >>> 0)) | 0; // 902fb1: mov ecx, esi
        R.call(0x902b90, { n: 0, thisEcx: true, calleeClean: false }); // 902fb3: call 0x902b90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902fb8: test eax, eax
        if (!R.cL) { pc = 0x902fec; continue; } // 902fba: jge 0x902fec
        pc = 0x902fbc; continue;
      case 0x902fbc:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 902fbc: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 902fc0: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 902fc7: push ecx
        R.push((R.edx >>> 0)); // 902fc8: push edx
        R.push((R.ebx >>> 0)); // 902fc9: push ebx
        R.push((R.ebx >>> 0)); // 902fca: push ebx
        R.push(0xaa19e0); // 902fcb: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 902fd0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 902fd5: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 902fd8: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 902fdc: lea ecx, [esp + 0x108]
        R.push(0x273); // 902fe3: push 0x273
        R.push((R.eax >>> 0)); // 902fe8: push eax
        R.push((R.ecx >>> 0)); // 902fe9: push ecx
        pc = 0x903065; continue; // 902fea: jmp 0x903065
      case 0x902fec:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 902fec: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 902fee: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 902ff0: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902ff6: test eax, eax
        if (!R.cL) { pc = 0x903029; continue; } // 902ff8: jge 0x903029
        pc = 0x902ffa; continue;
      case 0x902ffa:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 902ffa: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 903001: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 903005: push eax
        R.push((R.ecx >>> 0)); // 903006: push ecx
        R.push((R.ebx >>> 0)); // 903007: push ebx
        R.push((R.ebx >>> 0)); // 903008: push ebx
        R.push(0xaa19e0); // 903009: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90300e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 903013: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 903016: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 90301d: lea eax, [esp + 8]
        R.push(0x27a); // 903021: push 0x27a
        R.push((R.edx >>> 0)); // 903026: push edx
        pc = 0x903064; continue; // 903027: jmp 0x903064
      case 0x903029:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 903029: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 90302b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 90302d: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903033: test eax, eax
        if (!R.cL) { pc = 0x90309c; continue; } // 903035: jge 0x90309c
        pc = 0x903037; continue;
      case 0x903037:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 903037: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 90303e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 903042: push eax
        R.push((R.ecx >>> 0)); // 903043: push ecx
        R.push((R.ebx >>> 0)); // 903044: push ebx
        R.push((R.ebx >>> 0)); // 903045: push ebx
        R.push(0xaa19e0); // 903046: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90304b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 903050: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 903053: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 90305a: lea eax, [esp + 8]
        R.push(0x281); // 90305e: push 0x281
        R.push((R.edx >>> 0)); // 903063: push edx
        pc = 0x903064; continue;
      case 0x903064:
        R.push((R.eax >>> 0)); // 903064: push eax
        pc = 0x903065; continue;
      case 0x903065:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 903065: call 0x90d130
        R.push((R.eax >>> 0)); // 90306a: push eax
        R.push(0x9870e8); // 90306b: push 0x9870e8
        R.push(0xae24d0); // 903070: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 903075: call 0x944c9f
        R.push((R.ebx >>> 0)); // 90307a: push ebx
        R.push(0xae24d0); // 90307b: push 0xae24d0
        R.push(0x9870e0); // 903080: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 903085: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90308a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 90308d: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 903093: pop esi
        R.ebx = (R.pop()) | 0; // 903094: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 903095: add esp, 0x200
        return R.ret(0); // 90309b: ret 
      case 0x90309c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90309c: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 90309e: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 9030a0: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 9030a3: pop esi
        R.ebx = (R.pop()) | 0; // 9030a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9030a5: add esp, 0x200
        return R.ret(0); // 9030ab: ret 
      default: throw new Error(`f_902ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
