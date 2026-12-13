// 0x56d9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 56d780=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56d9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56d9b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56d9b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56d9b0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56d9b6: push ebx
        R.push((R.esi >>> 0)); // 56d9b7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56d9b8: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56d9ba: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d9bc: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 56d9c2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d9c5: cmp eax, ebx
        if (R.zf) { pc = 0x56d9d8; continue; } // 56d9c7: je 0x56d9d8
        pc = 0x56d9c9; continue;
      case 0x56d9c9:
        R.push((R.eax >>> 0)); // 56d9c9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d9ca: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d9cf: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 56d9d2: mov dword ptr [esi + 0xa7], ebx
        pc = 0x56d9d8; continue;
      case 0x56d9d8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56d9d8: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d9de: cmp eax, ebx
        if (R.zf) { pc = 0x56d9f1; continue; } // 56d9e0: je 0x56d9f1
        pc = 0x56d9e2; continue;
      case 0x56d9e2:
        R.push((R.eax >>> 0)); // 56d9e2: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d9e3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d9e8: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 56d9eb: mov dword ptr [esi + 0xa3], ebx
        pc = 0x56d9f1; continue;
      case 0x56d9f1:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 56d9f1: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x56da40; continue; } // 56d9f7: je 0x56da40
        pc = 0x56d9f9; continue;
      case 0x56d9f9:
        R.push((R.edi >>> 0)); // 56d9f9: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56d9fa: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56d9fc: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x56da2a; continue; } // 56da00: jle 0x56da2a
        pc = 0x56da02; continue;
      case 0x56da02:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56da02: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 56da08: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56da0b: cmp eax, ebx
        if (R.zf) { pc = 0x56da21; continue; } // 56da0d: je 0x56da21
        pc = 0x56da0f; continue;
      case 0x56da0f:
        R.push((R.eax >>> 0)); // 56da0f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56da10: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56da15: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56da1b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 56da1e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x56da21; continue;
      case 0x56da21:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56da21: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56da25: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56da26: cmp edi, edx
        if (R.cL) { pc = 0x56da02; continue; } // 56da28: jl 0x56da02
        pc = 0x56da2a; continue;
      case 0x56da2a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56da2a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 56da30: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56da31: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56da36: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 56da39: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 56da3f: pop edi
        pc = 0x56da40; continue;
      case 0x56da40:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56da40: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56da43: cmp ecx, ebx
        if (R.zf) { pc = 0x56da4e; continue; } // 56da45: je 0x56da4e
        pc = 0x56da47; continue;
      case 0x56da47:
        R.push(0x1); // 56da47: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 56da49: call 0x4a1c50
        pc = 0x56da4e; continue;
      case 0x56da4e:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 56da4e: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 56da52: mov ecx, esi
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56da54: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56da5a: mov byte ptr [esi + 0xb1], bl
        R.call(0x56d780, { n: 0, thisEcx: true, calleeClean: false }); // 56da60: call 0x56d780
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56da65: test eax, eax
        if (!R.cL) { pc = 0x56da99; continue; } // 56da67: jge 0x56da99
        pc = 0x56da69; continue;
      case 0x56da69:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56da69: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56da6d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 56da74: push ecx
        R.push((R.edx >>> 0)); // 56da75: push edx
        R.push((R.ebx >>> 0)); // 56da76: push ebx
        R.push((R.ebx >>> 0)); // 56da77: push ebx
        R.push(0x9c425c); // 56da78: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56da7d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56da82: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56da85: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56da89: lea ecx, [esp + 0x108]
        R.push(0x128); // 56da90: push 0x128
        R.push((R.eax >>> 0)); // 56da95: push eax
        R.push((R.ecx >>> 0)); // 56da96: push ecx
        pc = 0x56db12; continue; // 56da97: jmp 0x56db12
      case 0x56da99:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56da99: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56da9b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 56da9d: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56daa3: test eax, eax
        if (!R.cL) { pc = 0x56dad6; continue; } // 56daa5: jge 0x56dad6
        pc = 0x56daa7; continue;
      case 0x56daa7:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56daa7: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56daae: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56dab2: push eax
        R.push((R.ecx >>> 0)); // 56dab3: push ecx
        R.push((R.ebx >>> 0)); // 56dab4: push ebx
        R.push((R.ebx >>> 0)); // 56dab5: push ebx
        R.push(0x9c425c); // 56dab6: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56dabb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56dac0: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56dac3: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56daca: lea eax, [esp + 8]
        R.push(0x12f); // 56dace: push 0x12f
        R.push((R.edx >>> 0)); // 56dad3: push edx
        pc = 0x56db11; continue; // 56dad4: jmp 0x56db11
      case 0x56dad6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56dad6: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56dad8: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 56dada: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56dae0: test eax, eax
        if (!R.cL) { pc = 0x56db49; continue; } // 56dae2: jge 0x56db49
        pc = 0x56dae4; continue;
      case 0x56dae4:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56dae4: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56daeb: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56daef: push eax
        R.push((R.ecx >>> 0)); // 56daf0: push ecx
        R.push((R.ebx >>> 0)); // 56daf1: push ebx
        R.push((R.ebx >>> 0)); // 56daf2: push ebx
        R.push(0x9c425c); // 56daf3: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56daf8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56dafd: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56db00: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56db07: lea eax, [esp + 8]
        R.push(0x136); // 56db0b: push 0x136
        R.push((R.edx >>> 0)); // 56db10: push edx
        pc = 0x56db11; continue;
      case 0x56db11:
        R.push((R.eax >>> 0)); // 56db11: push eax
        pc = 0x56db12; continue;
      case 0x56db12:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56db12: call 0x90d130
        R.push((R.eax >>> 0)); // 56db17: push eax
        R.push(0x9870e8); // 56db18: push 0x9870e8
        R.push(0xae24d0); // 56db1d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56db22: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56db27: push ebx
        R.push(0xae24d0); // 56db28: push 0xae24d0
        R.push(0x9870e0); // 56db2d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56db32: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56db37: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56db3a: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 56db40: pop esi
        R.ebx = (R.pop()) | 0; // 56db41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56db42: add esp, 0x200
        return R.ret(0); // 56db48: ret 
      case 0x56db49:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56db49: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56db4b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 56db4d: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 56db50: pop esi
        R.ebx = (R.pop()) | 0; // 56db51: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56db52: add esp, 0x200
        return R.ret(0); // 56db58: ret 
      default: throw new Error(`f_56d9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
