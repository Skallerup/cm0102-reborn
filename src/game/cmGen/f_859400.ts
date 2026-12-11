// 0x859400 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 859470=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859400(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859400;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x859400:
        R.push(0xffffffff); // 859400: push -1
        R.push(0x962958); // 859402: push 0x962958
        R.eax = (0) | 0; // 859407: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85940d: push eax
        /* fs */ // 85940e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 859415: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 859416: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85941a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 85941e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 85941f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 859421: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 859425: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 859426: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 85942a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85942b: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 85942f: push edx
        R.push((R.eax >>> 0)); // 859430: push eax
        R.push((R.ecx >>> 0)); // 859431: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 859432: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 859434: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 859438: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 85943d: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 85943f: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96fdec); // 859447: mov dword ptr [esi], 0x96fdec
        R.call(0x859470, { n: 4, thisEcx: true, calleeClean: false }); // 85944d: call 0x859470
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 859452: mov ecx, dword ptr [esp + 8]
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x6); // 859456: mov byte ptr [esi + 0x14], 6
        R.eax = ((R.esi >>> 0)) | 0; // 85945a: mov eax, esi
        R.esi = (R.pop()) | 0; // 85945c: pop esi
        /* fs */ // 85945d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 859464: add esp, 0x10
        return R.ret(5); // 859467: ret 0x14
      default: throw new Error(`f_859400: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
