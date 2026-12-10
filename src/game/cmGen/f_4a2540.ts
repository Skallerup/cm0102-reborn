// 0x4a2540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 4aceb0=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a2540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a2540;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4a2540:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4a2540: sub esp, 0x200
        R.push((R.esi >>> 0)); // 4a2546: push esi
        R.push((R.edi >>> 0)); // 4a2547: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 4a2548: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 4a254f: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4a2551: test edi, edi
        if (!R.zf) { pc = 0x4a25bc; continue; } // 4a2553: jne 0x4a25bc
        pc = 0x4a2555; continue;
      case 0x4a2555:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4a2555: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4a2559: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 4a2560: push eax
        R.push((R.ecx >>> 0)); // 4a2561: push ecx
        R.push((R.edi >>> 0)); // 4a2562: push edi
        R.push((R.edi >>> 0)); // 4a2563: push edi
        R.push(0x99ca94); // 4a2564: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a2569: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a256e: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4a2571: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 4a2575: lea eax, [esp + 0x108]
        R.push(0x680); // 4a257c: push 0x680
        R.push((R.edx >>> 0)); // 4a2581: push edx
        R.push((R.eax >>> 0)); // 4a2582: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a2583: call 0x90d130
        R.push((R.eax >>> 0)); // 4a2588: push eax
        R.push(0x9870e8); // 4a2589: push 0x9870e8
        R.push(0xae24d0); // 4a258e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a2593: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a2598: push edi
        R.push(0xae24d0); // 4a2599: push 0xae24d0
        R.push(0x9870e0); // 4a259e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a25a3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a25a8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a25ab: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 4a25b1: pop edi
        R.esi = (R.pop()) | 0; // 4a25b2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a25b3: add esp, 0x200
        return R.ret(2); // 4a25b9: ret 8
      case 0x4a25bc:
        R.push((R.edi >>> 0)); // 4a25bc: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 4a25bd: mov ecx, esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a25bf: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a25c4: test eax, eax
        if (!R.zf) { pc = 0x4a25d0; continue; } // 4a25c6: jne 0x4a25d0
        pc = 0x4a25c8; continue;
      case 0x4a25c8:
        R.push((R.edi >>> 0)); // 4a25c8: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 4a25c9: mov ecx, esi
        R.call(0x4aceb0, { n: 1, thisEcx: true, calleeClean: true }); // 4a25cb: call 0x4aceb0
        pc = 0x4a25d0; continue;
      case 0x4a25d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a25d0: mov cl, byte ptr [esp + 0x210]
        R.edi = (R.pop()) | 0; // 4a25d7: pop edi
        R.m.w8(((R.eax + 0x72) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a25d8: mov byte ptr [eax + 0x72], cl
        R.esi = (R.pop()) | 0; // 4a25db: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a25dc: add esp, 0x200
        return R.ret(2); // 4a25e2: ret 8
      default: throw new Error(`f_4a2540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
