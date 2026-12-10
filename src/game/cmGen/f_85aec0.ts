// 0x85aec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85aec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85aec0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85aec0:
        R.push(0xffffffff); // 85aec0: push -1
        R.push(0x96297b); // 85aec2: push 0x96297b
        R.eax = (0) | 0; // 85aec7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85aecd: push eax
        /* fs */ // 85aece: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 85aed5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 85aedb: push esi
        R.push(0x0); // 85aedc: push 0
        R.push(0x18); // 85aede: push 0x18
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 85aee0: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 85aee4: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 85aee9: mov esi, dword ptr [esp + 0xf4]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 85aef0: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, 0x0); // 85aef4: mov dword ptr [esp + 0xec], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85aeff: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 85af01: push eax
        R.push(0x0); // 85af02: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85af04: call 0x785790
        R.push(0x0); // 85af09: push 0
        R.push(0x1); // 85af0b: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 85af0d: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 85af11: call 0x785790
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 85af16: lea ecx, [esp + 4]
        R.push((R.esi >>> 0)); // 85af1a: push esi
        R.push((R.ecx >>> 0)); // 85af1b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 85af1c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 85af22: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 85af27: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 85af2e: pop esi
        /* fs */ // 85af2f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 85af36: add esp, 0xec
        return R.ret(1); // 85af3c: ret 4
      default: throw new Error(`f_85aec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
