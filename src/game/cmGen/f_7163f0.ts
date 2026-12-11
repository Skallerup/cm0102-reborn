// 0x7163f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7163f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7163f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7163f0:
        R.eax = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7163f0: movsx eax, byte ptr [ecx + 0x27]
        R.push((R.esi >>> 0)); // 7163f4: push esi
        R.esi = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 7163f5: mov esi, dword ptr [ecx + 0x19e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7163fb: lea edx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 7163fe: push edi
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7163ff: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 716402: sub edx, eax
        R.edi = (((R.esi + R.eax) | 0)) | 0; // 716404: lea edi, [esi + eax]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 716407: lea edx, [eax + edx*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 71640a: lea edx, [edx + edx*4]
        R.edx = (((R.edi + R.edx * 2) | 0)) | 0; // 71640d: lea edx, [edi + edx*2]
        R.logic(R.m.u32(((R.edx + 0x9766) | 0) >>> 0) & 0x1000, 32); // 716410: test dword ptr [edx + 0x9766], 0x1000
        if (R.zf) { pc = 0x716423; continue; } // 71641a: je 0x716423
        pc = 0x71641c; continue;
      case 0x71641c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71641c: mov al, byte ptr [esi + eax + 6]
        R.edi = (R.pop()) | 0; // 716420: pop edi
        R.esi = (R.pop()) | 0; // 716421: pop esi
        return R.ret(0); // 716422: ret 
      case 0x716423:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716423: mov al, byte ptr [ecx + 0x19]
        R.ecx = (((R.edx + 0x91e2) | 0)) | 0; // 716426: lea ecx, [edx + 0x91e2]
        R.push((R.eax >>> 0)); // 71642c: push eax
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71642d: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x800000, 32)) | 0; // 716432: and eax, 0x800000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 716437: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 716439: or eax, ecx
        if (R.zf) { pc = 0x716442; continue; } // 71643b: je 0x716442
        pc = 0x71643d; continue;
      case 0x71643d:
        R.edi = (R.pop()) | 0; // 71643d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 71643e: mov al, 1
        R.esi = (R.pop()) | 0; // 716440: pop esi
        return R.ret(0); // 716441: ret 
      case 0x716442:
        R.edi = (R.pop()) | 0; // 716442: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716443: xor al, al
        R.esi = (R.pop()) | 0; // 716445: pop esi
        return R.ret(0); // 716446: ret 
      default: throw new Error(`f_7163f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
