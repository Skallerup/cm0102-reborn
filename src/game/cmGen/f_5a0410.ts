// 0x5a0410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a0410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a0410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5a0410:
        R.push(0xffffffff); // 5a0410: push -1
        R.push(0x9591ab); // 5a0412: push 0x9591ab
        R.eax = (0) | 0; // 5a0417: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a041d: push eax
        /* fs */ // 5a041e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 5a0425: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 5a042b: push esi
        R.push(0x0); // 5a042c: push 0
        R.push(0x1780); // 5a042e: push 0x1780
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5a0433: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5a0437: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 5a043c: mov esi, dword ptr [esp + 0xf4]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5a0443: lea ecx, [esp + 4]
        R.push((R.esi >>> 0)); // 5a0447: push esi
        R.push(0x0); // 5a0448: push 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 5a044a: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a0455: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 5a045a: mov eax, dword ptr [esp + 0xf8]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5a0461: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 5a0465: push eax
        R.push(0x1); // 5a0466: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a0468: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0xfc) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a046d: movsx ecx, byte ptr [esp + 0xfc]
        R.push((R.ecx >>> 0)); // 5a0475: push ecx
        R.push(0x2); // 5a0476: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5a0478: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a047c: call 0x785790
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5a0481: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 5a0486: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5a0489: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5a048c: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5a048e: add eax, esi
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 5a0490: lea ecx, [eax + edx*4]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5a0493: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 5a0497: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a0498: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 5a049e: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a049f: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5a04a4: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 5a04ab: pop esi
        /* fs */ // 5a04ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5a04b3: add esp, 0xec
        return R.ret(3); // 5a04b9: ret 0xc
      default: throw new Error(`f_5a0410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
