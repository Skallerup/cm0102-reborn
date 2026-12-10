// 0x560290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_560290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x560290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x560290:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 560290: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 560293: sub esp, 0x200
        R.push((R.esi >>> 0)); // 560299: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 56029a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 56029d: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5602a0: cmp edx, esi
        if (R.cBE) { pc = 0x560311; continue; } // 5602a2: jbe 0x560311
        pc = 0x5602a4; continue;
      case 0x5602a4:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5602a4: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5602a8: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5602af: push eax
        R.push((R.ecx >>> 0)); // 5602b0: push ecx
        R.push(0x0); // 5602b1: push 0
        R.push(0x0); // 5602b3: push 0
        R.push(0x9c3734); // 5602b5: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5602ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5602bf: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5602c2: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5602c6: lea eax, [esp + 0x104]
        R.push(0x8b); // 5602cd: push 0x8b
        R.push((R.edx >>> 0)); // 5602d2: push edx
        R.push((R.eax >>> 0)); // 5602d3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5602d4: call 0x90d130
        R.push((R.eax >>> 0)); // 5602d9: push eax
        R.push(0x9870e8); // 5602da: push 0x9870e8
        R.push(0xae24d0); // 5602df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5602e4: call 0x944c9f
        R.push(0x0); // 5602e9: push 0
        R.push(0xae24d0); // 5602eb: push 0xae24d0
        R.push(0x9870e0); // 5602f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5602f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5602fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5602fd: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 560307: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560308: add esp, 0x200
        return R.ret(1); // 56030e: ret 4
      case 0x560311:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 560311: mov edx, dword ptr [ecx]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x208) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 560313: mov si, word ptr [esp + 0x208]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 56031b: mov word ptr [eax + edx], si
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 56031f: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 560322: add eax, 2
        R.esi = (R.pop()) | 0; // 560325: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 560326: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560329: add esp, 0x200
        return R.ret(1); // 56032f: ret 4
      default: throw new Error(`f_560290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
