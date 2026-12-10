// 0x8cb810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 8cb940=1tc, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb810:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8cb810: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8cb816: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb817: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x866) | 0) >>> 0)) | 0; // 8cb819: mov eax, dword ptr [esi + 0x866]
        R.ecx = (R.m.u32(((R.esi + 0x86a) | 0) >>> 0)) | 0; // 8cb81f: mov ecx, dword ptr [esi + 0x86a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cb825: cmp eax, ecx
        if (!R.zf) { pc = 0x8cb900; continue; } // 8cb827: jne 0x8cb900
        pc = 0x8cb82d; continue;
      case 0x8cb82d:
        R.ecx = (R.m.u32(((R.esi + 0x862) | 0) >>> 0)) | 0; // 8cb82d: mov ecx, dword ptr [esi + 0x862]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 8cb833: add eax, 0x64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cb836: test ecx, ecx
        R.m.w32(((R.esi + 0x866) | 0) >>> 0, (R.eax >>> 0)); // 8cb838: mov dword ptr [esi + 0x866], eax
        if (!R.zf) { pc = 0x8cb851; continue; } // 8cb83e: jne 0x8cb851
        pc = 0x8cb840; continue;
      case 0x8cb840:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb840: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cb843: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cb846: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cb847: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cb84c: add esp, 4
        pc = 0x8cb861; continue; // 8cb84f: jmp 0x8cb861
      case 0x8cb851:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb851: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cb854: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cb857: push eax
        R.push((R.ecx >>> 0)); // 8cb858: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cb859: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cb85e: add esp, 8
        pc = 0x8cb861; continue;
      case 0x8cb861:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb861: test eax, eax
        R.m.w32(((R.esi + 0x862) | 0) >>> 0, (R.eax >>> 0)); // 8cb863: mov dword ptr [esi + 0x862], eax
        if (!R.zf) { pc = 0x8cb900; continue; } // 8cb869: jne 0x8cb900
        pc = 0x8cb86f; continue;
      case 0x8cb86f:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8cb86f: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8cb873: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 8cb87a: push ecx
        R.push((R.edx >>> 0)); // 8cb87b: push edx
        R.push(0x0); // 8cb87c: push 0
        R.push(0x0); // 8cb87e: push 0
        R.push(0xa8d514); // 8cb880: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cb885: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cb88a: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8cb88d: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8cb891: lea ecx, [esp + 0x104]
        R.push(0xa8ec34); // 8cb898: push 0xa8ec34
        R.push(0x2794); // 8cb89d: push 0x2794
        R.push((R.eax >>> 0)); // 8cb8a2: push eax
        R.push((R.ecx >>> 0)); // 8cb8a3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cb8a4: call 0x90d130
        R.push((R.eax >>> 0)); // 8cb8a9: push eax
        R.push(0x9a8120); // 8cb8aa: push 0x9a8120
        R.push(0xae24d0); // 8cb8af: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cb8b4: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cb8b9: add esp, 0x1c
        R.push(0x9a8108); // 8cb8bc: push 0x9a8108
        R.push(0xae28bc); // 8cb8c1: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cb8c6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cb8cb: add esp, 8
        R.push(0xae24d0); // 8cb8ce: push 0xae24d0
        R.push(0x9a7ff8); // 8cb8d3: push 0x9a7ff8
        R.push(0xae26c4); // 8cb8d8: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cb8dd: call 0x66f4e0
        R.push(0x0); // 8cb8e2: push 0
        R.push(0xae26c4); // 8cb8e4: push 0xae26c4
        R.push(0xae28bc); // 8cb8e9: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cb8ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cb8f3: add esp, 0x18
        R.esi = (R.pop()) | 0; // 8cb8f6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cb8f7: add esp, 0x200
        return R.ret(1); // 8cb8fd: ret 4
      case 0x8cb900:
        R.eax = (R.m.u32(((R.esi + 0x86a) | 0) >>> 0)) | 0; // 8cb900: mov eax, dword ptr [esi + 0x86a]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb906: lea edx, [eax + eax*8]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8cb909: lea ecx, [eax + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x862) | 0) >>> 0)) | 0; // 8cb90c: mov edx, dword ptr [esi + 0x862]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8cb912: add ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cb914: inc eax
        R.m.w32(((R.esi + 0x86a) | 0) >>> 0, (R.eax >>> 0)); // 8cb915: mov dword ptr [esi + 0x86a], eax
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 8cb91b: mov eax, dword ptr [esp + 0x208]
        R.push((R.eax >>> 0)); // 8cb922: push eax
        R.call(0x8cb940, { n: 1, thisEcx: true, calleeClean: true }); // 8cb923: call 0x8cb940
        R.esi = (R.pop()) | 0; // 8cb928: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cb929: add esp, 0x200
        return R.ret(1); // 8cb92f: ret 4
      default: throw new Error(`f_8cb810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
