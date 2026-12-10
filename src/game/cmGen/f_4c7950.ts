// 0x4c7950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c79a0=1tc, 85e960=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c7950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c7950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c7950:
        R.push((R.esi >>> 0)); // 4c7950: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4c7951: mov esi, ecx
        R.push(0x1); // 4c7953: push 1
        R.call(0x4c79a0, { n: 1, thisEcx: true, calleeClean: true }); // 4c7955: call 0x4c79a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c795a: test eax, eax
        if (R.cL) { pc = 0x4c7993; continue; } // 4c795c: jl 0x4c7993
        pc = 0x4c795e; continue;
      case 0x4c795e:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4c795e: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 4c7962: push edi
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4c7963: mov ecx, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c7965: lea edi, [ecx + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4c7968: shl edi, 4
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c796b: sub edi, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c796d: mov ecx, dword ptr [0xae2d0c]
        R.m.w32(((R.edi + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 4c7973: mov dword ptr [edi + ecx], eax
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4c7976: mov edi, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7978: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c797b: mov eax, dword ptr [esi]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c797d: shl ecx, 4
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.edi >>> 0)); // 4c7980: mov dword ptr [ecx + eax], edi
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7983: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 4c7987: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c7988: mov eax, dword ptr [esi]
        R.push((R.edx >>> 0)); // 4c798a: push edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c798b: add ecx, eax
        R.call(0x85e960, { n: 2, thisEcx: true, calleeClean: true }); // 4c798d: call 0x85e960
        R.edi = (R.pop()) | 0; // 4c7992: pop edi
        pc = 0x4c7993; continue;
      case 0x4c7993:
        R.esi = (R.pop()) | 0; // 4c7993: pop esi
        return R.ret(2); // 4c7994: ret 8
      default: throw new Error(`f_4c7950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
