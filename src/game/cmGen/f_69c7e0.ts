// 0x69c7e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7858c0=3tc, 785d40=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69c7e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69c7e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69c7e0:
        R.push(0xffffffff); // 69c7e0: push -1
        R.push(0x95ccbb); // 69c7e2: push 0x95ccbb
        R.eax = (0) | 0; // 69c7e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 69c7ed: push eax
        /* fs */ // 69c7ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 69c7f5: sub esp, 0xe4
        R.push((R.esi >>> 0)); // 69c7fb: push esi
        R.push(0x0); // 69c7fc: push 0
        R.push(0x1390); // 69c7fe: push 0x1390
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69c803: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 69c807: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 69c80c: mov esi, dword ptr [esp + 0xf8]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 69c813: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0xf0) | 0) >>> 0, 0x0); // 69c817: mov dword ptr [esp + 0xf0], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69c822: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 69c824: push eax
        R.push(0x0); // 69c825: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c827: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 69c82c: mov ecx, dword ptr [esp + 0xfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69c833: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 69c835: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 69c839: push edx
        R.push(0x1); // 69c83a: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c83c: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 69c841: mov eax, dword ptr [esp + 0x100]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69c848: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 69c84a: push ecx
        R.push(0x2); // 69c84b: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69c84d: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c851: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 69c856: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 69c859: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 69c85d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 69c860: push eax
        R.push(0x3); // 69c861: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c863: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69c868: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 69c86b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 69c86e: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 69c872: push edx
        R.push(0x4); // 69c873: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c875: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 69c87a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 69c87d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 69c880: push ecx
        R.push(0x5); // 69c881: push 5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69c883: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c887: call 0x785790
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69c88c: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69c892: mov eax, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 69c894: add edx, -0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69c897: cmp eax, edx
        if (R.cL) { pc = 0x69c8dc; continue; } // 69c899: jl 0x69c8dc
        pc = 0x69c89b; continue;
      case 0x69c89b:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 69c89b: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 69c89e: lea eax, [esp + 4]
        R.push((R.eax >>> 0)); // 69c8a2: push eax
        R.push((R.ecx >>> 0)); // 69c8a3: push ecx
        R.push(0x7); // 69c8a4: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69c8a6: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x7); // 69c8aa: mov byte ptr [esp + 0x10], 7
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 69c8af: call 0x7858c0
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 69c8b4: movsx edx, byte ptr [esp + 4]
        R.push((R.edx >>> 0)); // 69c8b9: push edx
        R.push(0x6); // 69c8ba: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 69c8bc: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 69c8c0: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 69c8c5: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 69c8c8: mov edx, dword ptr [esp + 4]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 69c8cc: lea eax, [esp + 4]
        R.push((R.eax >>> 0)); // 69c8d0: push eax
        R.push((R.ecx >>> 0)); // 69c8d1: push ecx
        R.push((R.edx >>> 0)); // 69c8d2: push edx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69c8d3: lea ecx, [esp + 0x14]
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 69c8d7: call 0x7858c0
        pc = 0x69c8dc; continue;
      case 0x69c8dc:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69c8dc: mov ecx, dword ptr [0xb7431c]
        R.push(0x0); // 69c8e2: push 0
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 69c8e4: lea eax, [esp + 0xc]
        R.push((R.esi >>> 0)); // 69c8e8: push esi
        R.push((R.eax >>> 0)); // 69c8e9: push eax
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 69c8ea: call 0x785d40
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 69c8ef: mov ecx, dword ptr [esp + 0xe8]
        R.esi = (R.pop()) | 0; // 69c8f6: pop esi
        /* fs */ // 69c8f7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 69c8fe: add esp, 0xf0
        return R.ret(3); // 69c904: ret 0xc
      default: throw new Error(`f_69c7e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
