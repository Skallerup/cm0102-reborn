// 0x59fe10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59fe10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59fe10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59fe10:
        R.push(0xffffffff); // 59fe10: push -1
        R.push(0x95912b); // 59fe12: push 0x95912b
        R.eax = (0) | 0; // 59fe17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 59fe1d: push eax
        /* fs */ // 59fe1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 59fe25: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 59fe2b: push esi
        R.push(0x0); // 59fe2c: push 0
        R.push(0x177c); // 59fe2e: push 0x177c
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fe33: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 59fe37: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 59fe3c: mov esi, dword ptr [esp + 0xf4]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 59fe43: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, 0x0); // 59fe47: mov dword ptr [esp + 0xec], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59fe52: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 59fe54: push eax
        R.push(0x0); // 59fe55: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fe57: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 59fe5c: mov ecx, dword ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 59fe63: push ecx
        R.push(0x1); // 59fe64: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fe66: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fe6a: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x82) | 0) >>> 0)) << 24 >> 24)) | 0; // 59fe6f: movsx edx, byte ptr [esi + 0x82]
        R.push((R.edx >>> 0)); // 59fe76: push edx
        R.push(0x2); // 59fe77: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fe79: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fe7d: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 59fe82: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 59fe88: lea eax, [esp + 4]
        R.push((R.esi >>> 0)); // 59fe8c: push esi
        R.push((R.eax >>> 0)); // 59fe8d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 59fe8e: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 59fe93: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 59fe9a: pop esi
        /* fs */ // 59fe9b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 59fea2: add esp, 0xec
        return R.ret(2); // 59fea8: ret 8
      default: throw new Error(`f_59fe10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
