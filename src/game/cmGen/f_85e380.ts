// 0x85e380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 456770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85e380:
        R.push((R.ebx >>> 0)); // 85e380: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 85e381: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 85e385: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85e386: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 85e38a: push edi
        R.edi = (((R.ebx + 0x4) | 0)) | 0; // 85e38b: lea edi, [ebx + 4]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85e38e: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85e391: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 85e394: push eax
        R.push((R.ecx >>> 0)); // 85e395: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 85e396: mov ecx, edi
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 85e398: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e39d: test eax, eax
        if (R.zf) { pc = 0x85e3a8; continue; } // 85e39f: je 0x85e3a8
        pc = 0x85e3a1; continue;
      case 0x85e3a1:
        R.edi = (R.pop()) | 0; // 85e3a1: pop edi
        R.esi = (R.pop()) | 0; // 85e3a2: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 85e3a3: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 85e3a6: pop ebx
        return R.ret(0); // 85e3a7: ret 
      case 0x85e3a8:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85e3a8: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85e3ab: mov eax, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 85e3ae: push edx
        R.push((R.eax >>> 0)); // 85e3af: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 85e3b0: mov ecx, edi
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 85e3b2: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e3b7: test eax, eax
        if (R.zf) { pc = 0x85e3c4; continue; } // 85e3b9: je 0x85e3c4
        pc = 0x85e3bb; continue;
      case 0x85e3bb:
        R.edi = (R.pop()) | 0; // 85e3bb: pop edi
        R.esi = (R.pop()) | 0; // 85e3bc: pop esi
        R.eax = (0x1) | 0; // 85e3bd: mov eax, 1
        R.ebx = (R.pop()) | 0; // 85e3c2: pop ebx
        return R.ret(0); // 85e3c3: ret 
      case 0x85e3c4:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85e3c4: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85e3c6: mov ecx, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 85e3c8: pop edi
        R.esi = (R.pop()) | 0; // 85e3c9: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 85e3ca: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 85e3cc: pop ebx
        return R.ret(0); // 85e3cd: ret 
      default: throw new Error(`f_85e380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
