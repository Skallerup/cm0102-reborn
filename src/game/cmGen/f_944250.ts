// 0x944250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=2, 9445d0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944250;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944250:
        R.push((R.esi >>> 0)); // 944250: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944251: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 944255: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 944256: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esi + R.edi * 4 + 0x80) | 0) >>> 0)) | 0; // 94425a: mov eax, dword ptr [esi + edi*4 + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944261: test eax, eax
        if (R.zf) { pc = 0x9442a2; continue; } // 944263: je 0x9442a2
        pc = 0x944265; continue;
      case 0x944265:
        R.push((R.ebx >>> 0)); // 944265: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 944266: mov ebx, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + R.edi * 4 + 0x80) | 0) >>> 0, 0x0); // 94426a: mov dword ptr [esi + edi*4 + 0x80], 0
        R.eax = (R.m.u32(((R.esi + R.edi * 4 + 0x68) | 0) >>> 0)) | 0; // 944275: mov eax, dword ptr [esi + edi*4 + 0x68]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 944279: cmp ebx, eax
        if (R.cBE) { pc = 0x94429a; continue; } // 94427b: jbe 0x94429a
        pc = 0x94427d; continue;
      case 0x94427d:
        R.eax = (R.m.u32(((R.esi + R.edi * 4 + 0x50) | 0) >>> 0)) | 0; // 94427d: mov eax, dword ptr [esi + edi*4 + 0x50]
        R.push((R.eax >>> 0)); // 944281: push eax
        R.push((R.esi >>> 0)); // 944282: push esi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 944283: call 0x9445d0
        R.push((R.ebx >>> 0)); // 944288: push ebx
        R.push((R.esi >>> 0)); // 944289: push esi
        R.call(0x9443a0, { n: 4, thisEcx: false, calleeClean: false }); // 94428a: call 0x9443a0
        R.m.w32(((R.esi + R.edi * 4 + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 94428f: mov dword ptr [esi + edi*4 + 0x50], eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 944293: add esp, 0x10
        R.m.w32(((R.esi + R.edi * 4 + 0x68) | 0) >>> 0, (R.ebx >>> 0)); // 944296: mov dword ptr [esi + edi*4 + 0x68], ebx
        pc = 0x94429a; continue;
      case 0x94429a:
        R.eax = (R.m.u32(((R.esi + R.edi * 4 + 0x50) | 0) >>> 0)) | 0; // 94429a: mov eax, dword ptr [esi + edi*4 + 0x50]
        R.ebx = (R.pop()) | 0; // 94429e: pop ebx
        R.edi = (R.pop()) | 0; // 94429f: pop edi
        R.esi = (R.pop()) | 0; // 9442a0: pop esi
        return R.ret(0); // 9442a1: ret 
      case 0x9442a2:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9442a2: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 9442a6: push ecx
        R.push((R.esi >>> 0)); // 9442a7: push esi
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 9442a8: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9442ad: add esp, 8
        R.edi = (R.pop()) | 0; // 9442b0: pop edi
        R.esi = (R.pop()) | 0; // 9442b1: pop esi
        return R.ret(0); // 9442b2: ret 
      default: throw new Error(`f_944250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
