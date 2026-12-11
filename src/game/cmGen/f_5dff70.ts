// 0x5dff70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5dffe0=4t, 8e84a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5dff70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5dff70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5dff70:
        R.push(0xffffffff); // 5dff70: push -1
        R.push(0x95a7d8); // 5dff72: push 0x95a7d8
        R.eax = (0) | 0; // 5dff77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5dff7d: push eax
        /* fs */ // 5dff7e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5dff85: push ecx
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5dff86: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5dff8a: mov edx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5dff8e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5dff8f: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5dff91: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 5dff95: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5dff96: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5dff9a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5dff9b: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5dff9f: push edx
        R.push((R.eax >>> 0)); // 5dffa0: push eax
        R.push((R.ecx >>> 0)); // 5dffa1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5dffa2: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5dffa4: mov dword ptr [esp + 0x18], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 5dffa8: call 0x8e84a0
        R.ecx = ((R.esi >>> 0)) | 0; // 5dffad: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5dffaf: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96b3cc); // 5dffb7: mov dword ptr [esi], 0x96b3cc
        R.call(0x5dffe0, { n: 4, thisEcx: true, calleeClean: false }); // 5dffbd: call 0x5dffe0
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5dffc2: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 5dffc6: mov eax, esi
        R.esi = (R.pop()) | 0; // 5dffc8: pop esi
        /* fs */ // 5dffc9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5dffd0: add esp, 0x10
        return R.ret(5); // 5dffd3: ret 0x14
      default: throw new Error(`f_5dff70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
