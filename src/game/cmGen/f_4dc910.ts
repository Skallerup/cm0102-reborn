// 0x4dc910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 456770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4dc910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4dc910;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4dc910:
        R.push((R.ebx >>> 0)); // 4dc910: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4dc911: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 4dc915: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4dc916: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 4dc91a: push edi
        R.edi = (((R.ebx + 0x4) | 0)) | 0; // 4dc91b: lea edi, [ebx + 4]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4dc91e: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4dc921: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 4dc924: push eax
        R.push((R.ecx >>> 0)); // 4dc925: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 4dc926: mov ecx, edi
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 4dc928: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4dc92d: test eax, eax
        if (R.zf) { pc = 0x4dc938; continue; } // 4dc92f: je 0x4dc938
        pc = 0x4dc931; continue;
      case 0x4dc931:
        R.edi = (R.pop()) | 0; // 4dc931: pop edi
        R.esi = (R.pop()) | 0; // 4dc932: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4dc933: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 4dc936: pop ebx
        return R.ret(0); // 4dc937: ret 
      case 0x4dc938:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4dc938: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4dc93b: mov eax, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 4dc93e: push edx
        R.push((R.eax >>> 0)); // 4dc93f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4dc940: mov ecx, edi
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 4dc942: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4dc947: test eax, eax
        if (R.zf) { pc = 0x4dc954; continue; } // 4dc949: je 0x4dc954
        pc = 0x4dc94b; continue;
      case 0x4dc94b:
        R.edi = (R.pop()) | 0; // 4dc94b: pop edi
        R.esi = (R.pop()) | 0; // 4dc94c: pop esi
        R.eax = (0x1) | 0; // 4dc94d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4dc952: pop ebx
        return R.ret(0); // 4dc953: ret 
      case 0x4dc954:
        R.eax = (((R.m.u8(((R.ebx + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 4dc954: movsx eax, byte ptr [ebx + 0xc]
        R.ecx = (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 4dc958: movsx ecx, byte ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 4dc95c: pop edi
        R.esi = (R.pop()) | 0; // 4dc95d: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4dc95e: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 4dc960: pop ebx
        return R.ret(0); // 4dc961: ret 
      default: throw new Error(`f_4dc910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
