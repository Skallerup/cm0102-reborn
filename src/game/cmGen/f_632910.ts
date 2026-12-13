// 0x632910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 632480=0, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632910:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 632910: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 632916: push ebx
        R.push((R.esi >>> 0)); // 632917: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 632918: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63291a: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 63291c: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 632922: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 632925: cmp eax, ebx
        if (R.zf) { pc = 0x632938; continue; } // 632927: je 0x632938
        pc = 0x632929; continue;
      case 0x632929:
        R.push((R.eax >>> 0)); // 632929: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 63292a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63292f: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 632932: mov dword ptr [esi + 0xa7], ebx
        pc = 0x632938; continue;
      case 0x632938:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 632938: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 63293e: cmp eax, ebx
        if (R.zf) { pc = 0x632951; continue; } // 632940: je 0x632951
        pc = 0x632942; continue;
      case 0x632942:
        R.push((R.eax >>> 0)); // 632942: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 632943: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632948: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 63294b: mov dword ptr [esi + 0xa3], ebx
        pc = 0x632951; continue;
      case 0x632951:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 632951: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x6329a0; continue; } // 632957: je 0x6329a0
        pc = 0x632959; continue;
      case 0x632959:
        R.push((R.edi >>> 0)); // 632959: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 63295a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 63295c: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x63298a; continue; } // 632960: jle 0x63298a
        pc = 0x632962; continue;
      case 0x632962:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 632962: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 632968: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 63296b: cmp eax, ebx
        if (R.zf) { pc = 0x632981; continue; } // 63296d: je 0x632981
        pc = 0x63296f; continue;
      case 0x63296f:
        R.push((R.eax >>> 0)); // 63296f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 632970: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 632975: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63297b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 63297e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x632981; continue;
      case 0x632981:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 632981: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 632985: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 632986: cmp edi, edx
        if (R.cL) { pc = 0x632962; continue; } // 632988: jl 0x632962
        pc = 0x63298a; continue;
      case 0x63298a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 63298a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 632990: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 632991: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632996: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 632999: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 63299f: pop edi
        pc = 0x6329a0; continue;
      case 0x6329a0:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6329a0: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6329a3: cmp ecx, ebx
        if (R.zf) { pc = 0x6329ae; continue; } // 6329a5: je 0x6329ae
        pc = 0x6329a7; continue;
      case 0x6329a7:
        R.push(0x1); // 6329a7: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 6329a9: call 0x4a1c50
        pc = 0x6329ae; continue;
      case 0x6329ae:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 6329ae: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 6329b2: mov ecx, esi
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6329b4: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6329ba: mov byte ptr [esi + 0xb1], bl
        R.call(0x632480, { n: 0, thisEcx: false, calleeClean: false }); // 6329c0: call 0x632480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6329c5: test eax, eax
        if (!R.cL) { pc = 0x6329f9; continue; } // 6329c7: jge 0x6329f9
        pc = 0x6329c9; continue;
      case 0x6329c9:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 6329c9: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 6329cd: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 6329d4: push ecx
        R.push((R.edx >>> 0)); // 6329d5: push edx
        R.push((R.ebx >>> 0)); // 6329d6: push ebx
        R.push((R.ebx >>> 0)); // 6329d7: push ebx
        R.push(0x9e9d94); // 6329d8: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6329dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6329e2: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 6329e5: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 6329e9: lea ecx, [esp + 0x108]
        R.push(0x164); // 6329f0: push 0x164
        R.push((R.eax >>> 0)); // 6329f5: push eax
        R.push((R.ecx >>> 0)); // 6329f6: push ecx
        pc = 0x632a72; continue; // 6329f7: jmp 0x632a72
      case 0x6329f9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6329f9: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 6329fb: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 6329fd: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632a03: test eax, eax
        if (!R.cL) { pc = 0x632a36; continue; } // 632a05: jge 0x632a36
        pc = 0x632a07; continue;
      case 0x632a07:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 632a07: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 632a0e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 632a12: push eax
        R.push((R.ecx >>> 0)); // 632a13: push ecx
        R.push((R.ebx >>> 0)); // 632a14: push ebx
        R.push((R.ebx >>> 0)); // 632a15: push ebx
        R.push(0x9e9d94); // 632a16: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 632a1b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632a20: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 632a23: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 632a2a: lea eax, [esp + 8]
        R.push(0x16b); // 632a2e: push 0x16b
        R.push((R.edx >>> 0)); // 632a33: push edx
        pc = 0x632a71; continue; // 632a34: jmp 0x632a71
      case 0x632a36:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 632a36: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 632a38: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 632a3a: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632a40: test eax, eax
        if (!R.cL) { pc = 0x632aa9; continue; } // 632a42: jge 0x632aa9
        pc = 0x632a44; continue;
      case 0x632a44:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 632a44: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 632a4b: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 632a4f: push eax
        R.push((R.ecx >>> 0)); // 632a50: push ecx
        R.push((R.ebx >>> 0)); // 632a51: push ebx
        R.push((R.ebx >>> 0)); // 632a52: push ebx
        R.push(0x9e9d94); // 632a53: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 632a58: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632a5d: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 632a60: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 632a67: lea eax, [esp + 8]
        R.push(0x172); // 632a6b: push 0x172
        R.push((R.edx >>> 0)); // 632a70: push edx
        pc = 0x632a71; continue;
      case 0x632a71:
        R.push((R.eax >>> 0)); // 632a71: push eax
        pc = 0x632a72; continue;
      case 0x632a72:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 632a72: call 0x90d130
        R.push((R.eax >>> 0)); // 632a77: push eax
        R.push(0x9870e8); // 632a78: push 0x9870e8
        R.push(0xae24d0); // 632a7d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 632a82: call 0x944c9f
        R.push((R.ebx >>> 0)); // 632a87: push ebx
        R.push(0xae24d0); // 632a88: push 0xae24d0
        R.push(0x9870e0); // 632a8d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 632a92: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 632a97: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 632a9a: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 632aa0: pop esi
        R.ebx = (R.pop()) | 0; // 632aa1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 632aa2: add esp, 0x200
        return R.ret(0); // 632aa8: ret 
      case 0x632aa9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 632aa9: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 632aab: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 632aad: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 632ab0: pop esi
        R.ebx = (R.pop()) | 0; // 632ab1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 632ab2: add esp, 0x200
        return R.ret(0); // 632ab8: ret 
      default: throw new Error(`f_632910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
