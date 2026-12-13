// 0x57a6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 51c800=1tc, 57a500=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a6d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57a6d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57a6d0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 57a6d6: push ebx
        R.push((R.esi >>> 0)); // 57a6d7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57a6d8: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57a6da: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a6dc: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 57a6e2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a6e5: cmp eax, ebx
        if (R.zf) { pc = 0x57a6f8; continue; } // 57a6e7: je 0x57a6f8
        pc = 0x57a6e9; continue;
      case 0x57a6e9:
        R.push((R.eax >>> 0)); // 57a6e9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57a6ea: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a6ef: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 57a6f2: mov dword ptr [esi + 0xa7], ebx
        pc = 0x57a6f8; continue;
      case 0x57a6f8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 57a6f8: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a6fe: cmp eax, ebx
        if (R.zf) { pc = 0x57a711; continue; } // 57a700: je 0x57a711
        pc = 0x57a702; continue;
      case 0x57a702:
        R.push((R.eax >>> 0)); // 57a702: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57a703: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a708: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 57a70b: mov dword ptr [esi + 0xa3], ebx
        pc = 0x57a711; continue;
      case 0x57a711:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 57a711: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x57a760; continue; } // 57a717: je 0x57a760
        pc = 0x57a719; continue;
      case 0x57a719:
        R.push((R.edi >>> 0)); // 57a719: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57a71a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 57a71c: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x57a74a; continue; } // 57a720: jle 0x57a74a
        pc = 0x57a722; continue;
      case 0x57a722:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 57a722: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 57a728: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a72b: cmp eax, ebx
        if (R.zf) { pc = 0x57a741; continue; } // 57a72d: je 0x57a741
        pc = 0x57a72f; continue;
      case 0x57a72f:
        R.push((R.eax >>> 0)); // 57a72f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57a730: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 57a735: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a73b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 57a73e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x57a741; continue;
      case 0x57a741:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 57a741: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 57a745: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 57a746: cmp edi, edx
        if (R.cL) { pc = 0x57a722; continue; } // 57a748: jl 0x57a722
        pc = 0x57a74a; continue;
      case 0x57a74a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 57a74a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 57a750: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57a751: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a756: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 57a759: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 57a75f: pop edi
        pc = 0x57a760; continue;
      case 0x57a760:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 57a760: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 57a763: cmp ecx, ebx
        if (R.zf) { pc = 0x57a76e; continue; } // 57a765: je 0x57a76e
        pc = 0x57a767; continue;
      case 0x57a767:
        R.push(0x1); // 57a767: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 57a769: call 0x4a1c50
        pc = 0x57a76e; continue;
      case 0x57a76e:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 57a76e: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 57a772: mov ecx, esi
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a774: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a77a: mov byte ptr [esi + 0xb1], bl
        R.call(0x57a500, { n: 0, thisEcx: true, calleeClean: false }); // 57a780: call 0x57a500
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a785: test eax, eax
        if (!R.cL) { pc = 0x57a7b9; continue; } // 57a787: jge 0x57a7b9
        pc = 0x57a789; continue;
      case 0x57a789:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57a789: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57a78d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 57a794: push ecx
        R.push((R.edx >>> 0)); // 57a795: push edx
        R.push((R.ebx >>> 0)); // 57a796: push ebx
        R.push((R.ebx >>> 0)); // 57a797: push ebx
        R.push(0x9c45f8); // 57a798: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a79d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a7a2: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57a7a5: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57a7a9: lea ecx, [esp + 0x108]
        R.push(0x118); // 57a7b0: push 0x118
        R.push((R.eax >>> 0)); // 57a7b5: push eax
        R.push((R.ecx >>> 0)); // 57a7b6: push ecx
        pc = 0x57a832; continue; // 57a7b7: jmp 0x57a832
      case 0x57a7b9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57a7b9: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 57a7bb: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 57a7bd: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a7c3: test eax, eax
        if (!R.cL) { pc = 0x57a7f6; continue; } // 57a7c5: jge 0x57a7f6
        pc = 0x57a7c7; continue;
      case 0x57a7c7:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57a7c7: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57a7ce: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 57a7d2: push eax
        R.push((R.ecx >>> 0)); // 57a7d3: push ecx
        R.push((R.ebx >>> 0)); // 57a7d4: push ebx
        R.push((R.ebx >>> 0)); // 57a7d5: push ebx
        R.push(0x9c45f8); // 57a7d6: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a7db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a7e0: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57a7e3: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57a7ea: lea eax, [esp + 8]
        R.push(0x11f); // 57a7ee: push 0x11f
        R.push((R.edx >>> 0)); // 57a7f3: push edx
        pc = 0x57a831; continue; // 57a7f4: jmp 0x57a831
      case 0x57a7f6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57a7f6: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 57a7f8: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 57a7fa: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a800: test eax, eax
        if (!R.cL) { pc = 0x57a869; continue; } // 57a802: jge 0x57a869
        pc = 0x57a804; continue;
      case 0x57a804:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57a804: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57a80b: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 57a80f: push eax
        R.push((R.ecx >>> 0)); // 57a810: push ecx
        R.push((R.ebx >>> 0)); // 57a811: push ebx
        R.push((R.ebx >>> 0)); // 57a812: push ebx
        R.push(0x9c45f8); // 57a813: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a818: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a81d: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57a820: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57a827: lea eax, [esp + 8]
        R.push(0x126); // 57a82b: push 0x126
        R.push((R.edx >>> 0)); // 57a830: push edx
        pc = 0x57a831; continue;
      case 0x57a831:
        R.push((R.eax >>> 0)); // 57a831: push eax
        pc = 0x57a832; continue;
      case 0x57a832:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a832: call 0x90d130
        R.push((R.eax >>> 0)); // 57a837: push eax
        R.push(0x9870e8); // 57a838: push 0x9870e8
        R.push(0xae24d0); // 57a83d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a842: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57a847: push ebx
        R.push(0xae24d0); // 57a848: push 0xae24d0
        R.push(0x9870e0); // 57a84d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a852: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a857: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57a85a: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 57a860: pop esi
        R.ebx = (R.pop()) | 0; // 57a861: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a862: add esp, 0x200
        return R.ret(0); // 57a868: ret 
      case 0x57a869:
        R.push((R.ebx >>> 0)); // 57a869: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 57a86a: mov ecx, esi
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 57a86c: call 0x51c800
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57a871: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 57a873: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 57a875: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 57a878: pop esi
        R.ebx = (R.pop()) | 0; // 57a879: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a87a: add esp, 0x200
        return R.ret(0); // 57a880: ret 
      default: throw new Error(`f_57a6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
