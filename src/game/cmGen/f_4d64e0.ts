// 0x4d64e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d64e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d64e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d64e0:
        R.eax = (0) | 0; // 4d64e0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d64e6: push -1
        R.push(0x956eab); // 4d64e8: push 0x956eab
        R.push((R.eax >>> 0)); // 4d64ed: push eax
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d64ee: mov ecx, dword ptr [0xb7431c]
        /* fs */ // 4d64f4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 4d64fb: sub esp, 0xe0
        R.push((R.edi >>> 0)); // 4d6501: push edi
        R.edi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 4d6502: mov edi, dword ptr [esp + 0xf8]
        R.push((R.edi >>> 0)); // 4d6509: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4d650a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d650f: test eax, eax
        if (R.zf) { pc = 0x4d659e; continue; } // 4d6511: je 0x4d659e
        pc = 0x4d6517; continue;
      case 0x4d6517:
        R.push((R.esi >>> 0)); // 4d6517: push esi
        R.push(0x0); // 4d6518: push 0
        R.push(0xbc4); // 4d651a: push 0xbc4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d651f: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d6523: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 4d6528: mov esi, dword ptr [esp + 0xf8]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d652f: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0xf0) | 0) >>> 0, 0x0); // 4d6533: mov dword ptr [esp + 0xf0], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d653e: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 4d6540: push eax
        R.push(0x0); // 4d6541: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6543: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d6548: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d654b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d654e: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 4d6552: push edx
        R.push(0x1); // 4d6553: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6555: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d655a: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d655d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d6560: push ecx
        R.push(0x2); // 4d6561: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6563: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6567: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d656c: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4d656f: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d6573: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d6576: push eax
        R.push(0x3); // 4d6577: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6579: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d657e: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 4d6580: push ecx
        R.push(0x4); // 4d6581: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d6583: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d6587: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d658c: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4d6592: lea edx, [esp + 8]
        R.push((R.edi >>> 0)); // 4d6596: push edi
        R.push((R.edx >>> 0)); // 4d6597: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d6598: call 0x7861e0
        R.esi = (R.pop()) | 0; // 4d659d: pop esi
        pc = 0x4d659e; continue;
      case 0x4d659e:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 4d659e: mov ecx, dword ptr [esp + 0xe4]
        R.edi = (R.pop()) | 0; // 4d65a5: pop edi
        /* fs */ // 4d65a6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 4d65ad: add esp, 0xec
        return R.ret(2); // 4d65b3: ret 8
      default: throw new Error(`f_4d64e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
