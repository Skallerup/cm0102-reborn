// 0x4d9840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8c1870=1tc, 8c5cf0=3tc, 8c5e40=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d9840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d9840;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d9840:
        R.eax = (0) | 0; // 4d9840: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d9846: push -1
        R.push(0x956f8b); // 4d9848: push 0x956f8b
        R.push((R.eax >>> 0)); // 4d984d: push eax
        /* fs */ // 4d984e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e0, 32)) | 0; // 4d9855: sub esp, 0x2e0
        R.push((R.ebx >>> 0)); // 4d985b: push ebx
        R.push((R.esi >>> 0)); // 4d985c: push esi
        R.push((R.edi >>> 0)); // 4d985d: push edi
        R.edi = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 4d985e: mov edi, dword ptr [esp + 0x2fc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d9865: test edi, edi
        if (!R.zf) { pc = 0x4d98d0; continue; } // 4d9867: jne 0x4d98d0
        pc = 0x4d9869; continue;
      case 0x4d9869:
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 4d9869: lea eax, [esp + 0xec]
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 4d9870: lea ecx, [esp + 0x1ec]
        R.push((R.eax >>> 0)); // 4d9877: push eax
        R.push((R.ecx >>> 0)); // 4d9878: push ecx
        R.push((R.edi >>> 0)); // 4d9879: push edi
        R.push((R.edi >>> 0)); // 4d987a: push edi
        R.push(0x9a8190); // 4d987b: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d9880: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d9885: add esp, 0x14
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 4d9888: lea edx, [esp + 0xec]
        R.eax = (((R.esp + 0x1ec) | 0)) | 0; // 4d988f: lea eax, [esp + 0x1ec]
        R.push(0x2c36); // 4d9896: push 0x2c36
        R.push((R.edx >>> 0)); // 4d989b: push edx
        R.push((R.eax >>> 0)); // 4d989c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d989d: call 0x90d130
        R.push((R.eax >>> 0)); // 4d98a2: push eax
        R.push(0x9870e8); // 4d98a3: push 0x9870e8
        R.push(0xae24d0); // 4d98a8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d98ad: call 0x944c9f
        R.push((R.edi >>> 0)); // 4d98b2: push edi
        R.push(0xae24d0); // 4d98b3: push 0xae24d0
        R.push(0x9870e0); // 4d98b8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d98bd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d98c2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4d98c5: mov dword ptr [0xb67a34], edi
        pc = 0x4d9a67; continue; // 4d98cb: jmp 0x4d9a67
      case 0x4d98d0:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4d98d0: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d98d3: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d98d9: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d98db: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d98de: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d98e1: add ecx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d98e3: mov eax, dword ptr [edi]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d98e5: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d98e8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d98eb: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d98ee: mov ecx, dword ptr [0xde1f54]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d98f4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d98f7: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4d98fc: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 4d98ff: push esi
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 4d9900: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d9905: test eax, eax
        if (!R.zf) { pc = 0x4d9a67; continue; } // 4d9907: jne 0x4d9a67
        pc = 0x4d990d; continue;
      case 0x4d990d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d990d: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4d9913: push eax
        R.push((R.eax >>> 0)); // 4d9914: push eax
        R.push((R.esi >>> 0)); // 4d9915: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4d9916: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d991b: test eax, eax
        if (!R.zf) { pc = 0x4d9a67; continue; } // 4d991d: jne 0x4d9a67
        pc = 0x4d9923; continue;
      case 0x4d9923:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d9923: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4d9929: push eax
        R.push((R.esi >>> 0)); // 4d992a: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 4d992b: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d9930: test eax, eax
        if (!R.zf) { pc = 0x4d9a67; continue; } // 4d9932: jne 0x4d9a67
        pc = 0x4d9938; continue;
      case 0x4d9938:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d9938: test esi, esi
        if (R.zf) { pc = 0x4d9973; continue; } // 4d993a: je 0x4d9973
        pc = 0x4d993c; continue;
      case 0x4d993c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d993c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d993e: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d9944: cmp eax, ecx
        if (R.cL) { pc = 0x4d994c; continue; } // 4d9946: jl 0x4d994c
        pc = 0x4d9948; continue;
      case 0x4d9948:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d9948: xor eax, eax
        pc = 0x4d9973; continue; // 4d994a: jmp 0x4d9973
      case 0x4d994c:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d994c: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d9952: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d9955: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d9958: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4d995a: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d995d: test eax, eax
        if (!R.cL) { pc = 0x4d9965; continue; } // 4d995f: jge 0x4d9965
        pc = 0x4d9961; continue;
      case 0x4d9961:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d9961: xor eax, eax
        pc = 0x4d9973; continue; // 4d9963: jmp 0x4d9973
      case 0x4d9965:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4d9965: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d996b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d996e: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4d9971: add eax, dword ptr [ecx]
        pc = 0x4d9973; continue;
      case 0x4d9973:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d9973: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4d9975: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4d9992; continue; } // 4d997a: je 0x4d9992
        pc = 0x4d997c; continue;
      case 0x4d997c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d997c: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d997f: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4d9981: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 4d9984: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4d9987: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d998a: test eax, eax
        if (!R.zf) { pc = 0x4d9a67; continue; } // 4d998c: jne 0x4d9a67
        pc = 0x4d9992; continue;
      case 0x4d9992:
        R.push(0x0); // 4d9992: push 0
        R.push(0xbc1); // 4d9994: push 0xbc1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9999: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d999d: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d99a2: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d99a4: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4d99a8: push eax
        R.push(0x0); // 4d99a9: push 0
        R.m.w32(((R.esp + 0x2fc) | 0) >>> 0, 0x0); // 4d99ab: mov dword ptr [esp + 0x2fc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d99b6: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d99bb: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 4d99bd: push ecx
        R.push(0x2); // 4d99be: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d99c0: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d99c4: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d99c9: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d99cc: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d99d0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d99d3: push eax
        R.push(0x3); // 4d99d4: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d99d6: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d99db: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d99de: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d99e1: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4d99e5: push edx
        R.push(0x4); // 4d99e6: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d99e8: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d99ed: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d99f0: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d99f3: push ecx
        R.push(0x5); // 4d99f4: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d99f6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d99fa: call 0x785790
        R.push(0x0); // 4d99ff: push 0
        R.push(0x6); // 4d9a01: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a03: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a07: call 0x785790
        R.push(0x0); // 4d9a0c: push 0
        R.push(0x7); // 4d9a0e: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a10: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a14: call 0x785790
        R.edx = (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d9a19: movsx edx, byte ptr [edi + 0x4e]
        R.push((R.edx >>> 0)); // 4d9a1d: push edx
        R.push(0x8); // 4d9a1e: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a20: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a24: call 0x785790
        R.eax = (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d9a29: movsx eax, byte ptr [edi + 0x4e]
        R.push((R.eax >>> 0)); // 4d9a2d: push eax
        R.push(0x9); // 4d9a2e: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a30: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a34: call 0x785790
        R.push(0x0); // 4d9a39: push 0
        R.push(0xa); // 4d9a3b: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a3d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a41: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 4d9a46: movsx ecx, byte ptr [esi + 0x18]
        R.push((R.ecx >>> 0)); // 4d9a4a: push ecx
        R.push(0xb); // 4d9a4b: push 0xb
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9a4d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9a51: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d9a56: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4d9a5c: lea edx, [esp + 0xc]
        R.push((R.ebx >>> 0)); // 4d9a60: push ebx
        R.push((R.edx >>> 0)); // 4d9a61: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d9a62: call 0x7861e0
        pc = 0x4d9a67; continue;
      case 0x4d9a67:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 4d9a67: mov ecx, dword ptr [esp + 0x2ec]
        R.edi = (R.pop()) | 0; // 4d9a6e: pop edi
        R.esi = (R.pop()) | 0; // 4d9a6f: pop esi
        R.ebx = (R.pop()) | 0; // 4d9a70: pop ebx
        /* fs */ // 4d9a71: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2ec, 32)) | 0; // 4d9a78: add esp, 0x2ec
        return R.ret(1); // 4d9a7e: ret 4
      default: throw new Error(`f_4d9840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
