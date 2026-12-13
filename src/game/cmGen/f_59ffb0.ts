// 0x59ffb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59ffb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59ffb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59ffb0:
        R.push(0xffffffff); // 59ffb0: push -1
        R.push(0x95916b); // 59ffb2: push 0x95916b
        R.eax = (0) | 0; // 59ffb7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 59ffbd: push eax
        /* fs */ // 59ffbe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 59ffc5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 59ffcb: push esi
        R.push(0x0); // 59ffcc: push 0
        R.push(0x177d); // 59ffce: push 0x177d
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59ffd3: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 59ffd7: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 59ffdc: mov esi, dword ptr [esp + 0xf4]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 59ffe3: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, 0x0); // 59ffe7: mov dword ptr [esp + 0xec], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59fff2: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 59fff4: push eax
        R.push(0x0); // 59fff5: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fff7: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 59fffc: mov ecx, dword ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 5a0003: push ecx
        R.push(0x1); // 5a0004: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5a0006: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a000a: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0xfc) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a000f: movsx edx, byte ptr [esp + 0xfc]
        R.push((R.edx >>> 0)); // 5a0017: push edx
        R.push(0x2); // 5a0018: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5a001a: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a001e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a0023: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5a0029: lea eax, [esp + 4]
        R.push((R.esi >>> 0)); // 5a002d: push esi
        R.push((R.eax >>> 0)); // 5a002e: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a002f: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5a0034: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 5a003b: pop esi
        /* fs */ // 5a003c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5a0043: add esp, 0xec
        return R.ret(3); // 5a0049: ret 0xc
      default: throw new Error(`f_59ffb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
