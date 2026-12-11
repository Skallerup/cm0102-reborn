// 0x5ef270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5ef5e0=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ef270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ef270;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ef270:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ef270: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5ef274: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ef27a: test eax, eax
        if (!R.zf) { pc = 0x5ef2ec; continue; } // 5ef27c: jne 0x5ef2ec
        pc = 0x5ef27e; continue;
      case 0x5ef27e:
        R.eax = (((R.esp) | 0)) | 0; // 5ef27e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5ef282: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5ef289: push eax
        R.push((R.ecx >>> 0)); // 5ef28a: push ecx
        R.push(0x0); // 5ef28b: push 0
        R.push(0x0); // 5ef28d: push 0
        R.push(0x9ce408); // 5ef28f: push 0x9ce408
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ef294: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ef299: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 5ef29c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5ef2a0: lea eax, [esp + 0x100]
        R.push(0xff); // 5ef2a7: push 0xff
        R.push((R.edx >>> 0)); // 5ef2ac: push edx
        R.push((R.eax >>> 0)); // 5ef2ad: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ef2ae: call 0x90d130
        R.push((R.eax >>> 0)); // 5ef2b3: push eax
        R.push(0x9870e8); // 5ef2b4: push 0x9870e8
        R.push(0xae24d0); // 5ef2b9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ef2be: call 0x944c9f
        R.push(0x0); // 5ef2c3: push 0
        R.push(0xae24d0); // 5ef2c5: push 0xae24d0
        R.push(0x9870e0); // 5ef2ca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ef2cf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ef2d4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ef2d7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef2e1: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ef2e3: add esp, 0x200
        return R.ret(2); // 5ef2e9: ret 8
      case 0x5ef2ec:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5ef2ec: mov edx, dword ptr [0xae2364]
        R.push((R.esi >>> 0)); // 5ef2f2: push esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ef2f3: mov esi, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 5ef2f5: add edx, -0x10
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5ef2f8: cmp esi, edx
        R.esi = (R.pop()) | 0; // 5ef2fa: pop esi
        if (!R.cL) { pc = 0x5ef308; continue; } // 5ef2fb: jge 0x5ef308
        pc = 0x5ef2fd; continue;
      case 0x5ef2fd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef2fd: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ef2ff: add esp, 0x200
        return R.ret(2); // 5ef305: ret 8
      case 0x5ef308:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5ef308: mov edx, dword ptr [esp + 0x208]
        R.push((R.edx >>> 0)); // 5ef30f: push edx
        R.push((R.eax >>> 0)); // 5ef310: push eax
        R.push(0x0); // 5ef311: push 0
        R.call(0x5ef5e0, { n: 3, thisEcx: true, calleeClean: true }); // 5ef313: call 0x5ef5e0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ef318: add esp, 0x200
        return R.ret(2); // 5ef31e: ret 8
      default: throw new Error(`f_5ef270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
