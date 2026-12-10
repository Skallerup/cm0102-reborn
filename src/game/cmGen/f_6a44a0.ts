// 0x6a44a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 786090=6c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a44a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a44a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a44a0:
        R.push(0xffffffff); // 6a44a0: push -1
        R.push(0x95ce2b); // 6a44a2: push 0x95ce2b
        R.eax = (0) | 0; // 6a44a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6a44ad: push eax
        /* fs */ // 6a44ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 6a44b5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 6a44bb: push esi
        R.push(0x0); // 6a44bc: push 0
        R.push(0x177e); // 6a44be: push 0x177e
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6a44c3: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a44c7: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 6a44cc: mov esi, dword ptr [esp + 0xf4]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6a44d3: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, 0x0); // 6a44d7: mov dword ptr [esp + 0xec], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a44e2: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 6a44e4: push eax
        R.push(0x0); // 6a44e5: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a44e7: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0xf8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a44ec: movsx ecx, word ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 6a44f4: push ecx
        R.push(0x1); // 6a44f5: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6a44f7: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a44fb: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a4500: mov edx, dword ptr [esp + 0xfc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6a4507: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 6a450b: push edx
        R.push(0x2); // 6a450c: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a450e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a4513: mov ecx, dword ptr [0xb7431c]
        R.push(0x0); // 6a4519: push 0
        R.push(0x0); // 6a451b: push 0
        R.push(0x0); // 6a451d: push 0
        R.push(0x0); // 6a451f: push 0
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6a4521: lea eax, [esp + 0x14]
        R.push((R.esi >>> 0)); // 6a4525: push esi
        R.push((R.eax >>> 0)); // 6a4526: push eax
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 6a4527: call 0x786090
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 6a452c: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 6a4533: pop esi
        /* fs */ // 6a4534: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 6a453b: add esp, 0xec
        return R.ret(3); // 6a4541: ret 0xc
      default: throw new Error(`f_6a44a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
