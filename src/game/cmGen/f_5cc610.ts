// 0x5cc610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 456770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc610;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc610:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5cc610: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 5cc614: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5cc615: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 5cc619: push edi
        R.edi = (((R.eax + 0x3) | 0)) | 0; // 5cc61a: lea edi, [eax + 3]
        R.ecx = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 5cc61d: mov ecx, dword ptr [esi + 7]
        R.edx = (R.m.u32(((R.esi + 0x3) | 0) >>> 0)) | 0; // 5cc620: mov edx, dword ptr [esi + 3]
        R.push((R.ecx >>> 0)); // 5cc623: push ecx
        R.push((R.edx >>> 0)); // 5cc624: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5cc625: mov ecx, edi
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 5cc627: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cc62c: test eax, eax
        if (R.zf) { pc = 0x5cc636; continue; } // 5cc62e: je 0x5cc636
        pc = 0x5cc630; continue;
      case 0x5cc630:
        R.edi = (R.pop()) | 0; // 5cc630: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5cc631: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 5cc634: pop esi
        return R.ret(0); // 5cc635: ret 
      case 0x5cc636:
        R.eax = (R.m.u32(((R.esi + 0x7) | 0) >>> 0)) | 0; // 5cc636: mov eax, dword ptr [esi + 7]
        R.ecx = (R.m.u32(((R.esi + 0x3) | 0) >>> 0)) | 0; // 5cc639: mov ecx, dword ptr [esi + 3]
        R.push((R.eax >>> 0)); // 5cc63c: push eax
        R.push((R.ecx >>> 0)); // 5cc63d: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 5cc63e: mov ecx, edi
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 5cc640: call 0x456740
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5cc645: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5cc647: sbb eax, eax
        R.edi = (R.pop()) | 0; // 5cc649: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5cc64a: neg eax
        R.esi = (R.pop()) | 0; // 5cc64c: pop esi
        return R.ret(0); // 5cc64d: ret 
      default: throw new Error(`f_5cc610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
