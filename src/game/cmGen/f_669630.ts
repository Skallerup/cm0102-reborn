// 0x669630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5e8290=9, 669360=1, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669630;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669630:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 669630: sub esp, 0x200
        R.push((R.esi >>> 0)); // 669636: push esi
        R.push((R.edi >>> 0)); // 669637: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 669638: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 66963f: test edi, edi
        if (R.zf) { pc = 0x669746; continue; } // 669641: je 0x669746
        pc = 0x669647; continue;
      case 0x669647:
        R.sub(R.m.u32(((R.esp + 0x218) | 0) >>> 0), 0xa, 32); // 669647: cmp dword ptr [esp + 0x218], 0xa
        if (R.cL) { pc = 0x669746; continue; } // 66964f: jl 0x669746
        pc = 0x669655; continue;
      case 0x669655:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 669655: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 66965c: test esi, esi
        if (R.zf) { pc = 0x669702; continue; } // 66965e: je 0x669702
        pc = 0x669664; continue;
      case 0x669664:
        R.push((R.esi >>> 0)); // 669664: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 669665: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66966a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66966d: test eax, eax
        if (!R.zf) { pc = 0x669702; continue; } // 66966f: jne 0x669702
        pc = 0x669675; continue;
      case 0x669675:
        R.push((R.esi >>> 0)); // 669675: push esi
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 669676: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 66967b: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66967e: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 669681: lea eax, [eax + eax*8]
        R.ecx = (R.m.u32(((R.eax * 8 + 0xb63d77) | 0) >>> 0)) | 0; // 669684: mov ecx, dword ptr [eax*8 + 0xb63d77]
        R.eax = (((R.eax * 8 + 0xb63d60) | 0)) | 0; // 66968b: lea eax, [eax*8 + 0xb63d60]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 669692: test ecx, ecx
        if (R.zf) { pc = 0x669702; continue; } // 669694: je 0x669702
        pc = 0x669696; continue;
      case 0x669696:
        R.sub(R.m.u16(((R.esp + 0x20c) | 0) >>> 0), 0x0, 16); // 669696: cmp word ptr [esp + 0x20c], 0
        if (!R.zf) { pc = 0x6696cc; continue; } // 66969f: jne 0x6696cc
        pc = 0x6696a1; continue;
      case 0x6696a1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6696a1: mov cx, word ptr [0xae2c92]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6696a8: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6696aa: mov dx, word ptr [eax + 0x15]
        R.m.w16(((R.esp + 0x20c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6696ae: mov word ptr [esp + 0x20c], cx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6696b6: movsx eax, word ptr [0xae2c90]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6696bd: cmp eax, edx
        if (!R.cL) { pc = 0x6696cc; continue; } // 6696bf: jge 0x6696cc
        pc = 0x6696c1; continue;
      case 0x6696c1:
        R.m.w32(((R.esp + 0x20c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x20c) | 0) >>> 0), 0xffff, 32)); // 6696c1: add dword ptr [esp + 0x20c], 0xffff
        pc = 0x6696cc; continue;
      case 0x6696cc:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 6696cc: mov ecx, dword ptr [esp + 0x20c]
        R.esi = (0xa) | 0; // 6696d3: mov esi, 0xa
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 6696d8: and ecx, 0xffff
        R.eax = (((R.ecx + 0x1) | 0)) | 0; // 6696de: lea eax, [ecx + 1]
        R.edx = R.eax < 0 ? -1 : 0; // 6696e1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6696e2: idiv esi
        R.push((R.edx >>> 0)); // 6696e4: push edx
        R.push((R.ecx >>> 0)); // 6696e5: push ecx
        R.push(0x9eb024); // 6696e6: push 0x9eb024
        R.push((R.edi >>> 0)); // 6696eb: push edi
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 6696ec: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6696f1: add esp, 0x10
        R.eax = (0x1) | 0; // 6696f4: mov eax, 1
        R.edi = (R.pop()) | 0; // 6696f9: pop edi
        R.esi = (R.pop()) | 0; // 6696fa: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6696fb: add esp, 0x200
        return R.ret(0); // 669701: ret 
      case 0x669702:
        R.sub(R.m.u16(((R.esp + 0x20c) | 0) >>> 0), 0x0, 16); // 669702: cmp word ptr [esp + 0x20c], 0
        if (!R.zf) { pc = 0x66971c; continue; } // 66970b: jne 0x66971c
        pc = 0x66970d; continue;
      case 0x66970d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 66970d: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x20c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 669714: mov word ptr [esp + 0x20c], cx
        pc = 0x66971c; continue;
      case 0x66971c:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 66971c: mov edx, dword ptr [esp + 0x20c]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 669723: and edx, 0xffff
        R.push((R.edx >>> 0)); // 669729: push edx
        R.push(0x98806c); // 66972a: push 0x98806c
        R.push((R.edi >>> 0)); // 66972f: push edi
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 669730: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 669735: add esp, 0xc
        R.eax = (0x1) | 0; // 669738: mov eax, 1
        R.edi = (R.pop()) | 0; // 66973d: pop edi
        R.esi = (R.pop()) | 0; // 66973e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 66973f: add esp, 0x200
        return R.ret(0); // 669745: ret 
      case 0x669746:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 669746: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 66974a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 669751: push eax
        R.push((R.ecx >>> 0)); // 669752: push ecx
        R.push(0x0); // 669753: push 0
        R.push(0x0); // 669755: push 0
        R.push(0x9eaff4); // 669757: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 66975c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 669761: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 669764: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 669768: lea eax, [esp + 0x108]
        R.push(0x30b); // 66976f: push 0x30b
        R.push((R.edx >>> 0)); // 669774: push edx
        R.push((R.eax >>> 0)); // 669775: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 669776: call 0x90d130
        R.push((R.eax >>> 0)); // 66977b: push eax
        R.push(0x9870e8); // 66977c: push 0x9870e8
        R.push(0xae24d0); // 669781: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 669786: call 0x944c9f
        R.push(0x0); // 66978b: push 0
        R.push(0xae24d0); // 66978d: push 0xae24d0
        R.push(0x9870e0); // 669792: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 669797: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 66979c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 66979f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6697a9: xor eax, eax
        R.edi = (R.pop()) | 0; // 6697ab: pop edi
        R.esi = (R.pop()) | 0; // 6697ac: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6697ad: add esp, 0x200
        return R.ret(0); // 6697b3: ret 
      default: throw new Error(`f_669630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
