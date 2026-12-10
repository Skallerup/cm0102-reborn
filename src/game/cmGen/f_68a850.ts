// 0x68a850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 4c08f0=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a850;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68a850:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 68a850: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 68a856: push ebx
        R.push((R.ebp >>> 0)); // 68a857: push ebp
        R.push((R.esi >>> 0)); // 68a858: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68a859: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68a85b: xor ebx, ebx
        R.sub(R.m.u32(((R.esi + 0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 68a85d: cmp dword ptr [esi + 8], ebx
        if (!R.zf) { pc = 0x68a892; continue; } // 68a860: jne 0x68a892
        pc = 0x68a862; continue;
      case 0x68a862:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68a862: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68a866: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 68a86d: push eax
        R.push((R.ecx >>> 0)); // 68a86e: push ecx
        R.push((R.ebx >>> 0)); // 68a86f: push ebx
        R.push((R.ebx >>> 0)); // 68a870: push ebx
        R.push(0x9f15f4); // 68a871: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a876: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a87b: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 68a87e: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 68a882: lea eax, [esp + 0x10c]
        R.push(0x189e); // 68a889: push 0x189e
        R.push((R.edx >>> 0)); // 68a88e: push edx
        R.push((R.eax >>> 0)); // 68a88f: push eax
        pc = 0x68a8d6; continue; // 68a890: jmp 0x68a8d6
      case 0x68a892:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a892: movsx ecx, word ptr [esi + 0x3e]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 68a896: shl ecx, 2
        R.push((R.ecx >>> 0)); // 68a899: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68a89a: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 68a89f: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68a8a1: add esp, 4
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 68a8a4: cmp ebp, ebx
        if (!R.zf) { pc = 0x68a90e; continue; } // 68a8a6: jne 0x68a90e
        pc = 0x68a8a8; continue;
      case 0x68a8a8:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 68a8a8: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68a8af: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 68a8b3: push edx
        R.push((R.eax >>> 0)); // 68a8b4: push eax
        R.push((R.ebx >>> 0)); // 68a8b5: push ebx
        R.push((R.ebx >>> 0)); // 68a8b6: push ebx
        R.push(0x9f15f4); // 68a8b7: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a8bc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a8c1: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68a8c4: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 68a8cb: lea edx, [esp + 0xc]
        R.push(0x18a6); // 68a8cf: push 0x18a6
        R.push((R.ecx >>> 0)); // 68a8d4: push ecx
        R.push((R.edx >>> 0)); // 68a8d5: push edx
        pc = 0x68a8d6; continue;
      case 0x68a8d6:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68a8d6: call 0x90d130
        R.push((R.eax >>> 0)); // 68a8db: push eax
        R.push(0x9870e8); // 68a8dc: push 0x9870e8
        R.push(0xae24d0); // 68a8e1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a8e6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 68a8eb: push ebx
        R.push(0xae24d0); // 68a8ec: push 0xae24d0
        R.push(0x9870e0); // 68a8f1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a8f6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a8fb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 68a8fe: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 68a904: pop esi
        R.ebp = (R.pop()) | 0; // 68a905: pop ebp
        R.ebx = (R.pop()) | 0; // 68a906: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 68a907: add esp, 0x200
        return R.ret(0); // 68a90d: ret 
      case 0x68a90e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68a90e: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 68a910: cmp word ptr [esi + 0x3e], bx
        R.push((R.edi >>> 0)); // 68a914: push edi
        if (R.cLE) { pc = 0x68a936; continue; } // 68a915: jle 0x68a936
        pc = 0x68a917; continue;
      case 0x68a917:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68a917: xor eax, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 68a919: mov ecx, ebp
        pc = 0x68a91b; continue;
      case 0x68a91b:
        R.edi = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68a91b: mov edi, dword ptr [esi + 0xb1]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 68a921: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 68a922: add ecx, 4
        R.edi = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 68a925: mov edi, dword ptr [edi + eax]
        R.eax = (R.add((R.eax >>> 0), 0x3b, 32)) | 0; // 68a928: add eax, 0x3b
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 68a92b: mov dword ptr [ecx - 4], edi
        R.edi = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a92e: movsx edi, word ptr [esi + 0x3e]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 68a932: cmp edx, edi
        if (R.cL) { pc = 0x68a91b; continue; } // 68a934: jl 0x68a91b
        pc = 0x68a936; continue;
      case 0x68a936:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a936: movsx eax, word ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 68a93a: push eax
        R.push((R.ebp >>> 0)); // 68a93b: push ebp
        R.call(0x4c08f0, { n: 2, thisEcx: false, calleeClean: false }); // 68a93c: call 0x4c08f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68a941: add esp, 8
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 68a944: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x68a96c; continue; } // 68a948: jle 0x68a96c
        pc = 0x68a94a; continue;
      case 0x68a94a:
        R.edi = ((R.ebp >>> 0)) | 0; // 68a94a: mov edi, ebp
        pc = 0x68a94c; continue;
      case 0x68a94c:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68a94c: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68a94e: test eax, eax
        if (R.zf) { pc = 0x68a960; continue; } // 68a950: je 0x68a960
        pc = 0x68a952; continue;
      case 0x68a952:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68a952: mov cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68a954: inc cl
        R.push((R.ecx >>> 0)); // 68a956: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 68a957: mov ecx, dword ptr [esi + 8]
        R.push((R.eax >>> 0)); // 68a95a: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 68a95b: call 0x4a2540
        pc = 0x68a960; continue;
      case 0x68a960:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a960: movsx edx, word ptr [esi + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68a964: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 68a965: add edi, 4
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68a968: cmp ebx, edx
        if (R.cL) { pc = 0x68a94c; continue; } // 68a96a: jl 0x68a94c
        pc = 0x68a96c; continue;
      case 0x68a96c:
        R.push((R.ebp >>> 0)); // 68a96c: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68a96d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68a972: add esp, 4
        R.edi = (R.pop()) | 0; // 68a975: pop edi
        R.esi = (R.pop()) | 0; // 68a976: pop esi
        R.ebp = (R.pop()) | 0; // 68a977: pop ebp
        R.ebx = (R.pop()) | 0; // 68a978: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 68a979: add esp, 0x200
        return R.ret(0); // 68a97f: ret 
      default: throw new Error(`f_68a850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
