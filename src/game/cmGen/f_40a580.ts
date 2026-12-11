// 0x40a580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a620=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40a580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40a580;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40a580:
        R.push(0xffffffff); // 40a580: push -1
        R.push(0x953708); // 40a582: push 0x953708
        R.eax = (0) | 0; // 40a587: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 40a58d: push eax
        /* fs */ // 40a58e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 40a595: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 40a596: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 40a59a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 40a59e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40a59f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 40a5a1: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 40a5a5: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a5a6: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 40a5aa: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 40a5ab: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 40a5af: push edx
        R.push((R.eax >>> 0)); // 40a5b0: push eax
        R.push((R.ecx >>> 0)); // 40a5b1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 40a5b2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 40a5b4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 40a5b8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 40a5bd: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 40a5bf: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x9674a0); // 40a5c7: mov dword ptr [esi], 0x9674a0
        R.call(0x40a620, { n: 4, thisEcx: true, calleeClean: false }); // 40a5cd: call 0x40a620
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 40a5d2: mov ecx, dword ptr [esp + 8]
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x14); // 40a5d6: mov byte ptr [esi + 0x13], 0x14
        R.eax = ((R.esi >>> 0)) | 0; // 40a5da: mov eax, esi
        R.esi = (R.pop()) | 0; // 40a5dc: pop esi
        /* fs */ // 40a5dd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 40a5e4: add esp, 0x10
        return R.ret(5); // 40a5e7: ret 0x14
      default: throw new Error(`f_40a580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
