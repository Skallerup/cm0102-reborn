// 0x92bda0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 90d130=0, 92b8b0=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92bda0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92bda0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92bda0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 92bda0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 92bda6: push ebx
        R.push((R.esi >>> 0)); // 92bda7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92bda8: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92bdaa: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 92bdac: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 92bdb2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bdb5: cmp eax, ebx
        if (R.zf) { pc = 0x92bdc8; continue; } // 92bdb7: je 0x92bdc8
        pc = 0x92bdb9; continue;
      case 0x92bdb9:
        R.push((R.eax >>> 0)); // 92bdb9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92bdba: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92bdbf: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 92bdc2: mov dword ptr [esi + 0xa7], ebx
        pc = 0x92bdc8; continue;
      case 0x92bdc8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 92bdc8: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bdce: cmp eax, ebx
        if (R.zf) { pc = 0x92bde1; continue; } // 92bdd0: je 0x92bde1
        pc = 0x92bdd2; continue;
      case 0x92bdd2:
        R.push((R.eax >>> 0)); // 92bdd2: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92bdd3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92bdd8: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 92bddb: mov dword ptr [esi + 0xa3], ebx
        pc = 0x92bde1; continue;
      case 0x92bde1:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 92bde1: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x92be30; continue; } // 92bde7: je 0x92be30
        pc = 0x92bde9; continue;
      case 0x92bde9:
        R.push((R.edi >>> 0)); // 92bde9: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92bdea: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 92bdec: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x92be1a; continue; } // 92bdf0: jle 0x92be1a
        pc = 0x92bdf2; continue;
      case 0x92bdf2:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 92bdf2: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 92bdf8: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92bdfb: cmp eax, ebx
        if (R.zf) { pc = 0x92be11; continue; } // 92bdfd: je 0x92be11
        pc = 0x92bdff; continue;
      case 0x92bdff:
        R.push((R.eax >>> 0)); // 92bdff: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92be00: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 92be05: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92be0b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 92be0e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x92be11; continue;
      case 0x92be11:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 92be11: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 92be15: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 92be16: cmp edi, edx
        if (R.cL) { pc = 0x92bdf2; continue; } // 92be18: jl 0x92bdf2
        pc = 0x92be1a; continue;
      case 0x92be1a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 92be1a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 92be20: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92be21: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92be26: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 92be29: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 92be2f: pop edi
        pc = 0x92be30; continue;
      case 0x92be30:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 92be30: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 92be33: cmp ecx, ebx
        if (R.zf) { pc = 0x92be3e; continue; } // 92be35: je 0x92be3e
        pc = 0x92be37; continue;
      case 0x92be37:
        R.push(0x1); // 92be37: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 92be39: call 0x4a1c50
        pc = 0x92be3e; continue;
      case 0x92be3e:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 92be3e: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 92be42: mov ecx, esi
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92be44: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92be4a: mov byte ptr [esi + 0xb1], bl
        R.call(0x92b8b0, { n: 0, thisEcx: false, calleeClean: false }); // 92be50: call 0x92b8b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92be55: test eax, eax
        if (!R.cL) { pc = 0x92be89; continue; } // 92be57: jge 0x92be89
        pc = 0x92be59; continue;
      case 0x92be59:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 92be59: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 92be5d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 92be64: push ecx
        R.push((R.edx >>> 0)); // 92be65: push edx
        R.push((R.ebx >>> 0)); // 92be66: push ebx
        R.push((R.ebx >>> 0)); // 92be67: push ebx
        R.push(0xad5848); // 92be68: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92be6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92be72: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92be75: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 92be79: lea ecx, [esp + 0x108]
        R.push(0x176); // 92be80: push 0x176
        R.push((R.eax >>> 0)); // 92be85: push eax
        R.push((R.ecx >>> 0)); // 92be86: push ecx
        pc = 0x92bf02; continue; // 92be87: jmp 0x92bf02
      case 0x92be89:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92be89: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 92be8b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 92be8d: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92be93: test eax, eax
        if (!R.cL) { pc = 0x92bec6; continue; } // 92be95: jge 0x92bec6
        pc = 0x92be97; continue;
      case 0x92be97:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 92be97: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 92be9e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 92bea2: push eax
        R.push((R.ecx >>> 0)); // 92bea3: push ecx
        R.push((R.ebx >>> 0)); // 92bea4: push ebx
        R.push((R.ebx >>> 0)); // 92bea5: push ebx
        R.push(0xad5848); // 92bea6: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92beab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92beb0: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 92beb3: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92beba: lea eax, [esp + 8]
        R.push(0x17d); // 92bebe: push 0x17d
        R.push((R.edx >>> 0)); // 92bec3: push edx
        pc = 0x92bf01; continue; // 92bec4: jmp 0x92bf01
      case 0x92bec6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92bec6: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 92bec8: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 92beca: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92bed0: test eax, eax
        if (!R.cL) { pc = 0x92bf39; continue; } // 92bed2: jge 0x92bf39
        pc = 0x92bed4; continue;
      case 0x92bed4:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 92bed4: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 92bedb: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 92bedf: push eax
        R.push((R.ecx >>> 0)); // 92bee0: push ecx
        R.push((R.ebx >>> 0)); // 92bee1: push ebx
        R.push((R.ebx >>> 0)); // 92bee2: push ebx
        R.push(0xad5848); // 92bee3: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92bee8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92beed: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 92bef0: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92bef7: lea eax, [esp + 8]
        R.push(0x184); // 92befb: push 0x184
        R.push((R.edx >>> 0)); // 92bf00: push edx
        pc = 0x92bf01; continue;
      case 0x92bf01:
        R.push((R.eax >>> 0)); // 92bf01: push eax
        pc = 0x92bf02; continue;
      case 0x92bf02:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92bf02: call 0x90d130
        R.push((R.eax >>> 0)); // 92bf07: push eax
        R.push(0x9870e8); // 92bf08: push 0x9870e8
        R.push(0xae24d0); // 92bf0d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92bf12: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92bf17: push ebx
        R.push(0xae24d0); // 92bf18: push 0xae24d0
        R.push(0x9870e0); // 92bf1d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92bf22: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92bf27: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92bf2a: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 92bf30: pop esi
        R.ebx = (R.pop()) | 0; // 92bf31: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92bf32: add esp, 0x200
        return R.ret(0); // 92bf38: ret 
      case 0x92bf39:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92bf39: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 92bf3b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 92bf3d: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 92bf40: pop esi
        R.ebx = (R.pop()) | 0; // 92bf41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92bf42: add esp, 0x200
        return R.ret(0); // 92bf48: ret 
      default: throw new Error(`f_92bda0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
