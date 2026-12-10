// 0x778e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 456770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_778e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x778e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x778e90:
        R.push((R.esi >>> 0)); // 778e90: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 778e91: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 778e95: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 778e96: mov edi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 778e9a: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 778e9d: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 778e9f: push eax
        R.push((R.ecx >>> 0)); // 778ea0: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 778ea1: mov ecx, edi
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 778ea3: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 778ea8: test eax, eax
        if (R.zf) { pc = 0x778eb2; continue; } // 778eaa: je 0x778eb2
        pc = 0x778eac; continue;
      case 0x778eac:
        R.edi = (R.pop()) | 0; // 778eac: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 778ead: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 778eb0: pop esi
        return R.ret(0); // 778eb1: ret 
      case 0x778eb2:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 778eb2: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 778eb5: mov eax, dword ptr [esi]
        R.push((R.edx >>> 0)); // 778eb7: push edx
        R.push((R.eax >>> 0)); // 778eb8: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 778eb9: mov ecx, edi
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 778ebb: call 0x456740
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 778ec0: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 778ec2: sbb eax, eax
        R.edi = (R.pop()) | 0; // 778ec4: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 778ec5: neg eax
        R.esi = (R.pop()) | 0; // 778ec7: pop esi
        return R.ret(0); // 778ec8: ret 
      default: throw new Error(`f_778e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
