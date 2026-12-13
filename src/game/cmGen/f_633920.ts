// 0x633920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 51c800=1tc, 5e8290=9, 6336c0=0t, 9035a0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_633920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x633920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x633920:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 633920: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 633926: push ebx
        R.push((R.esi >>> 0)); // 633927: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 633928: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63392a: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 63392c: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 633932: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 633935: cmp eax, ebx
        if (R.zf) { pc = 0x633948; continue; } // 633937: je 0x633948
        pc = 0x633939; continue;
      case 0x633939:
        R.push((R.eax >>> 0)); // 633939: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 63393a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63393f: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 633942: mov dword ptr [esi + 0xa7], ebx
        pc = 0x633948; continue;
      case 0x633948:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 633948: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 63394e: cmp eax, ebx
        if (R.zf) { pc = 0x633961; continue; } // 633950: je 0x633961
        pc = 0x633952; continue;
      case 0x633952:
        R.push((R.eax >>> 0)); // 633952: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 633953: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 633958: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 63395b: mov dword ptr [esi + 0xa3], ebx
        pc = 0x633961; continue;
      case 0x633961:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 633961: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x6339b0; continue; } // 633967: je 0x6339b0
        pc = 0x633969; continue;
      case 0x633969:
        R.push((R.edi >>> 0)); // 633969: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 63396a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 63396c: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x63399a; continue; } // 633970: jle 0x63399a
        pc = 0x633972; continue;
      case 0x633972:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 633972: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 633978: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 63397b: cmp eax, ebx
        if (R.zf) { pc = 0x633991; continue; } // 63397d: je 0x633991
        pc = 0x63397f; continue;
      case 0x63397f:
        R.push((R.eax >>> 0)); // 63397f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 633980: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 633985: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63398b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 63398e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x633991; continue;
      case 0x633991:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 633991: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 633995: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 633996: cmp edi, edx
        if (R.cL) { pc = 0x633972; continue; } // 633998: jl 0x633972
        pc = 0x63399a; continue;
      case 0x63399a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 63399a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 6339a0: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6339a1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6339a6: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 6339a9: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 6339af: pop edi
        pc = 0x6339b0; continue;
      case 0x6339b0:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6339b0: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6339b3: cmp ecx, ebx
        if (R.zf) { pc = 0x6339be; continue; } // 6339b5: je 0x6339be
        pc = 0x6339b7; continue;
      case 0x6339b7:
        R.push(0x1); // 6339b7: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 6339b9: call 0x4a1c50
        pc = 0x6339be; continue;
      case 0x6339be:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 6339be: inc word ptr [esi + 0x40]
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6339c2: mov byte ptr [esi + 0xab], bl
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 6339c8: mov dword ptr [esi + 0xb2], ebx
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6339ce: mov byte ptr [esi + 0xb1], bl
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 6339d4: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6339da: cmp ecx, ebx
        if (R.zf) { pc = 0x6339e4; continue; } // 6339dc: je 0x6339e4
        pc = 0x6339de; continue;
      case 0x6339de:
        R.push((R.ebx >>> 0)); // 6339de: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 6339df: call 0x9035a0
        pc = 0x6339e4; continue;
      case 0x6339e4:
        R.ecx = ((R.esi >>> 0)) | 0; // 6339e4: mov ecx, esi
        R.call(0x6336c0, { n: 0, thisEcx: true, calleeClean: false }); // 6339e6: call 0x6336c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6339eb: test eax, eax
        if (!R.cL) { pc = 0x633a1f; continue; } // 6339ed: jge 0x633a1f
        pc = 0x6339ef; continue;
      case 0x6339ef:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 6339ef: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 6339f3: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 6339fa: push ecx
        R.push((R.edx >>> 0)); // 6339fb: push edx
        R.push((R.ebx >>> 0)); // 6339fc: push ebx
        R.push((R.ebx >>> 0)); // 6339fd: push ebx
        R.push(0x9e9e14); // 6339fe: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633a03: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633a08: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 633a0b: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 633a0f: lea ecx, [esp + 0x108]
        R.push(0x1e9); // 633a16: push 0x1e9
        R.push((R.eax >>> 0)); // 633a1b: push eax
        R.push((R.ecx >>> 0)); // 633a1c: push ecx
        pc = 0x633a98; continue; // 633a1d: jmp 0x633a98
      case 0x633a1f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 633a1f: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 633a21: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 633a23: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 633a29: test eax, eax
        if (!R.cL) { pc = 0x633a5c; continue; } // 633a2b: jge 0x633a5c
        pc = 0x633a2d; continue;
      case 0x633a2d:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 633a2d: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 633a34: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 633a38: push eax
        R.push((R.ecx >>> 0)); // 633a39: push ecx
        R.push((R.ebx >>> 0)); // 633a3a: push ebx
        R.push((R.ebx >>> 0)); // 633a3b: push ebx
        R.push(0x9e9e14); // 633a3c: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633a41: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633a46: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 633a49: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 633a50: lea eax, [esp + 8]
        R.push(0x1f0); // 633a54: push 0x1f0
        R.push((R.edx >>> 0)); // 633a59: push edx
        pc = 0x633a97; continue; // 633a5a: jmp 0x633a97
      case 0x633a5c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 633a5c: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 633a5e: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 633a60: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 633a66: test eax, eax
        if (!R.cL) { pc = 0x633acf; continue; } // 633a68: jge 0x633acf
        pc = 0x633a6a; continue;
      case 0x633a6a:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 633a6a: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 633a71: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 633a75: push eax
        R.push((R.ecx >>> 0)); // 633a76: push ecx
        R.push((R.ebx >>> 0)); // 633a77: push ebx
        R.push((R.ebx >>> 0)); // 633a78: push ebx
        R.push(0x9e9e14); // 633a79: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633a7e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633a83: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 633a86: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 633a8d: lea eax, [esp + 8]
        R.push(0x1f7); // 633a91: push 0x1f7
        R.push((R.edx >>> 0)); // 633a96: push edx
        pc = 0x633a97; continue;
      case 0x633a97:
        R.push((R.eax >>> 0)); // 633a97: push eax
        pc = 0x633a98; continue;
      case 0x633a98:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 633a98: call 0x90d130
        R.push((R.eax >>> 0)); // 633a9d: push eax
        R.push(0x9870e8); // 633a9e: push 0x9870e8
        R.push(0xae24d0); // 633aa3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 633aa8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 633aad: push ebx
        R.push(0xae24d0); // 633aae: push 0xae24d0
        R.push(0x9870e0); // 633ab3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 633ab8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 633abd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 633ac0: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 633ac6: pop esi
        R.ebx = (R.pop()) | 0; // 633ac7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 633ac8: add esp, 0x200
        return R.ret(0); // 633ace: ret 
      case 0x633acf:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 633acf: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 633ad1: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 633ad3: call dword ptr [edx + 0x5c]
        R.push((R.ebx >>> 0)); // 633ad6: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 633ad7: mov ecx, esi
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 633ad9: call 0x51c800
        R.esi = (R.pop()) | 0; // 633ade: pop esi
        R.ebx = (R.pop()) | 0; // 633adf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 633ae0: add esp, 0x200
        return R.ret(0); // 633ae6: ret 
      default: throw new Error(`f_633920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
