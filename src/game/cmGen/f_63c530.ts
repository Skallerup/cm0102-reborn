// 0x63c530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_63c530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x63c530;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x63c530:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 63c530: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 63c534: sub esp, 0x64
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c537: test eax, eax
        if (!R.zf) { pc = 0x63c540; continue; } // 63c539: jne 0x63c540
        pc = 0x63c53b; continue;
      case 0x63c53b:
        R.eax = (0xae2c90) | 0; // 63c53b: mov eax, 0xae2c90
        pc = 0x63c540; continue;
      case 0x63c540:
        R.push(0x0); // 63c540: push 0
        R.push((R.eax >>> 0)); // 63c542: push eax
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 63c543: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c548: test eax, eax
        if (!R.zf) { pc = 0x63c5d1; continue; } // 63c54a: jne 0x63c5d1
        pc = 0x63c550; continue;
      case 0x63c550:
        R.push((R.esi >>> 0)); // 63c550: push esi
        R.esi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 63c551: mov esi, dword ptr [esp + 0x74]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 63c555: test esi, esi
        if (R.zf) { pc = 0x63c5c8; continue; } // 63c557: je 0x63c5c8
        pc = 0x63c559; continue;
      case 0x63c559:
        R.push(0xa); // 63c559: push 0xa
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 63c55b: lea eax, [esp + 8]
        R.push(0x64); // 63c55f: push 0x64
        R.push((R.eax >>> 0)); // 63c561: push eax
        R.eax = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 63c562: mov eax, dword ptr [0x9cf2dc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 63c567: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 63c56d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 63c570: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 63c573: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 63c575: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 63c578: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 63c579: call 0x6181d0
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 63c57e: mov ecx, dword ptr [esp + 0x80]
        R.edx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 63c585: mov edx, dword ptr [esp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 63c589: add esp, 0x10
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x39) | 0) >>> 0), 32); // 63c58c: cmp edx, dword ptr [ecx + 0x39]
        if (!R.zf) { pc = 0x63c5b1; continue; } // 63c58f: jne 0x63c5b1
        pc = 0x63c591; continue;
      case 0x63c591:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 63c591: lea eax, [esp + 4]
        R.push((R.eax >>> 0)); // 63c595: push eax
        R.push(0x64); // 63c596: push 0x64
        R.push(0x64); // 63c598: push 0x64
        R.push(0x9cd030); // 63c59a: push 0x9cd030
        R.push((R.esi >>> 0)); // 63c59f: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 63c5a0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63c5a5: add esp, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63c5a8: xor eax, eax
        R.esi = (R.pop()) | 0; // 63c5aa: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 63c5ab: add esp, 0x64
        return R.ret(5); // 63c5ae: ret 0x14
      case 0x63c5b1:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 63c5b1: lea ecx, [esp + 4]
        R.push((R.ecx >>> 0)); // 63c5b5: push ecx
        R.push(0x64); // 63c5b6: push 0x64
        R.push(0x64); // 63c5b8: push 0x64
        R.push(0x9ccfbc); // 63c5ba: push 0x9ccfbc
        R.push((R.esi >>> 0)); // 63c5bf: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 63c5c0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63c5c5: add esp, 0x14
        pc = 0x63c5c8; continue;
      case 0x63c5c8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 63c5c8: xor eax, eax
        R.esi = (R.pop()) | 0; // 63c5ca: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 63c5cb: add esp, 0x64
        return R.ret(5); // 63c5ce: ret 0x14
      case 0x63c5d1:
        R.eax = (0x1) | 0; // 63c5d1: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 63c5d6: add esp, 0x64
        return R.ret(5); // 63c5d9: ret 0x14
      default: throw new Error(`f_63c530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
