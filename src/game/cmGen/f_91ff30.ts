// 0x91ff30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91ff30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91ff30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91ff30:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 91ff30: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 91ff36: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 91ff37: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 91ff39: push ebp
        R.push((R.esi >>> 0)); // 91ff3a: push esi
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 91ff3b: mov eax, dword ptr [ebx + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 91ff3e: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 91ff40: cmp eax, esi
        if (!R.zf) { pc = 0x91ff74; continue; } // 91ff42: jne 0x91ff74
        pc = 0x91ff44; continue;
      case 0x91ff44:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91ff44: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 91ff48: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 91ff4f: push eax
        R.push((R.ecx >>> 0)); // 91ff50: push ecx
        R.push((R.esi >>> 0)); // 91ff51: push esi
        R.push((R.esi >>> 0)); // 91ff52: push esi
        R.push(0xad4afc); // 91ff53: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91ff58: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91ff5d: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91ff60: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 91ff64: lea eax, [esp + 0x10c]
        R.push(0x52a); // 91ff6b: push 0x52a
        R.push((R.edx >>> 0)); // 91ff70: push edx
        R.push((R.eax >>> 0)); // 91ff71: push eax
        pc = 0x91ffba; continue; // 91ff72: jmp 0x91ffba
      case 0x91ff74:
        R.ecx = (R.m.u32(((R.ebx + 0xf3) | 0) >>> 0)) | 0; // 91ff74: mov ecx, dword ptr [ebx + 0xf3]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 91ff7a: shl ecx, 2
        R.push((R.ecx >>> 0)); // 91ff7d: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91ff7e: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 91ff83: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91ff85: add esp, 4
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 91ff88: cmp ebp, esi
        if (!R.zf) { pc = 0x91fff2; continue; } // 91ff8a: jne 0x91fff2
        pc = 0x91ff8c; continue;
      case 0x91ff8c:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91ff8c: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91ff93: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 91ff97: push edx
        R.push((R.eax >>> 0)); // 91ff98: push eax
        R.push((R.esi >>> 0)); // 91ff99: push esi
        R.push((R.esi >>> 0)); // 91ff9a: push esi
        R.push(0xad4afc); // 91ff9b: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91ffa0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91ffa5: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 91ffa8: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91ffaf: lea edx, [esp + 0xc]
        R.push(0x532); // 91ffb3: push 0x532
        R.push((R.ecx >>> 0)); // 91ffb8: push ecx
        R.push((R.edx >>> 0)); // 91ffb9: push edx
        pc = 0x91ffba; continue;
      case 0x91ffba:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91ffba: call 0x90d130
        R.push((R.eax >>> 0)); // 91ffbf: push eax
        R.push(0x9870e8); // 91ffc0: push 0x9870e8
        R.push(0xae24d0); // 91ffc5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91ffca: call 0x944c9f
        R.push((R.esi >>> 0)); // 91ffcf: push esi
        R.push(0xae24d0); // 91ffd0: push 0xae24d0
        R.push(0x9870e0); // 91ffd5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91ffda: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91ffdf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 91ffe2: mov dword ptr [0xb67a34], esi
        R.esi = (R.pop()) | 0; // 91ffe8: pop esi
        R.ebp = (R.pop()) | 0; // 91ffe9: pop ebp
        R.ebx = (R.pop()) | 0; // 91ffea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91ffeb: add esp, 0x200
        return R.ret(0); // 91fff1: ret 
      case 0x91fff2:
        R.ecx = (R.m.u32(((R.ebx + 0xf3) | 0) >>> 0)) | 0; // 91fff2: mov ecx, dword ptr [ebx + 0xf3]
        R.esi = (R.m.u32(((R.ebx + 0xef) | 0) >>> 0)) | 0; // 91fff8: mov esi, dword ptr [ebx + 0xef]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 91fffe: shl ecx, 2
        R.eax = ((R.ecx >>> 0)) | 0; // 920001: mov eax, ecx
        R.push((R.edi >>> 0)); // 920003: push edi
        R.edi = ((R.ebp >>> 0)) | 0; // 920004: mov edi, ebp
        R.push(0x4b07d0); // 920006: push 0x4b07d0
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 92000b: shr ecx, 2
        R.str('rep movsd'); // 92000e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 920010: mov ecx, eax
        R.push(0x4); // 920012: push 4
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 920014: and ecx, 3
        R.str('rep movsb'); // 920017: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0xf3) | 0) >>> 0)) | 0; // 920019: mov ecx, dword ptr [ebx + 0xf3]
        R.push((R.ecx >>> 0)); // 92001f: push ecx
        R.push((R.ebp >>> 0)); // 920020: push ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 920021: call 0x945333
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 920026: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920029: mov ecx, dword ptr [ebx + 8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92002c: add esp, 0x10
        R.push(0x1); // 92002f: push 1
        R.push((R.eax >>> 0)); // 920031: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 920032: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 920037: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 92003a: mov ecx, dword ptr [ebx + 8]
        R.push(0x2); // 92003d: push 2
        R.push((R.eax >>> 0)); // 92003f: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 920040: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 920045: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920048: mov ecx, dword ptr [ebx + 8]
        R.push(0x3); // 92004b: push 3
        R.push((R.eax >>> 0)); // 92004d: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 92004e: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 920053: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920056: mov ecx, dword ptr [ebx + 8]
        R.push(0x3); // 920059: push 3
        R.push((R.eax >>> 0)); // 92005b: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 92005c: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 920061: mov eax, dword ptr [ebp + 0x10]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920064: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 920067: push 5
        R.push((R.eax >>> 0)); // 920069: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 92006a: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 92006f: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920072: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 920075: push 5
        R.push((R.eax >>> 0)); // 920077: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 920078: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 92007d: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 920080: mov ecx, dword ptr [ebx + 8]
        R.push(0x7); // 920083: push 7
        R.push((R.eax >>> 0)); // 920085: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 920086: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 92008b: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 92008e: mov ecx, dword ptr [ebx + 8]
        R.push(0x7); // 920091: push 7
        R.push((R.eax >>> 0)); // 920093: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 920094: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 920099: mov eax, dword ptr [ebp + 0x20]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 92009c: mov ecx, dword ptr [ebx + 8]
        R.push(0x9); // 92009f: push 9
        R.push((R.eax >>> 0)); // 9200a1: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 9200a2: call 0x4a2540
        R.eax = (R.m.u32(((R.ebx + 0xf3) | 0) >>> 0)) | 0; // 9200a7: mov eax, dword ptr [ebx + 0xf3]
        R.edi = (R.pop()) | 0; // 9200ad: pop edi
        R.sub((R.eax >>> 0), 0xa, 32); // 9200ae: cmp eax, 0xa
        if (!R.zf) { pc = 0x9200c1; continue; } // 9200b1: jne 0x9200c1
        pc = 0x9200b3; continue;
      case 0x9200b3:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 9200b3: mov eax, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 9200b6: mov ecx, dword ptr [ebx + 8]
        R.push(0xa); // 9200b9: push 0xa
        R.push((R.eax >>> 0)); // 9200bb: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 9200bc: call 0x4a2540
        pc = 0x9200c1; continue;
      case 0x9200c1:
        R.push((R.ebp >>> 0)); // 9200c1: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9200c2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9200c7: add esp, 4
        R.esi = (R.pop()) | 0; // 9200ca: pop esi
        R.ebp = (R.pop()) | 0; // 9200cb: pop ebp
        R.ebx = (R.pop()) | 0; // 9200cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9200cd: add esp, 0x200
        return R.ret(0); // 9200d3: ret 
      default: throw new Error(`f_91ff30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
