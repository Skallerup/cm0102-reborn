// 0x5e1620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e18a0=128t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e1620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e1620;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e1620:
        R.edx = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 5e1620: mov edx, dword ptr [ecx + 0x2c]
        R.eax = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 5e1623: mov eax, dword ptr [ecx + 0x30]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5e1626: sub esp, 0x200
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e162c: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e162d: cmp eax, edx
        if (R.cL) { pc = 0x5e169b; continue; } // 5e162f: jl 0x5e169b
        pc = 0x5e1631; continue;
      case 0x5e1631:
        R.eax = (((R.esp) | 0)) | 0; // 5e1631: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5e1635: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5e163c: push eax
        R.push((R.ecx >>> 0)); // 5e163d: push ecx
        R.push(0x0); // 5e163e: push 0
        R.push(0x0); // 5e1640: push 0
        R.push(0x9cd640); // 5e1642: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e1647: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e164c: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 5e164f: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5e1653: lea eax, [esp + 0x100]
        R.push(0x29d); // 5e165a: push 0x29d
        R.push((R.edx >>> 0)); // 5e165f: push edx
        R.push((R.eax >>> 0)); // 5e1660: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e1661: call 0x90d130
        R.push((R.eax >>> 0)); // 5e1666: push eax
        R.push(0x9870e8); // 5e1667: push 0x9870e8
        R.push(0xae24d0); // 5e166c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e1671: call 0x944c9f
        R.push(0x0); // 5e1676: push 0
        R.push(0xae24d0); // 5e1678: push 0xae24d0
        R.push(0x9870e0); // 5e167d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e1682: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e1687: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5e168a: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e1694: add esp, 0x200
        return R.ret(0); // 5e169a: ret 
      case 0x5e169b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e169b: inc eax
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5e169c: mov dword ptr [ecx + 0x30], eax
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 5e169f: sub eax, 2
        if (!R.zf) { pc = 0x5e16a9; continue; } // 5e16a2: jne 0x5e16a9
        pc = 0x5e16a4; continue;
      case 0x5e16a4:
        R.call(0x5e18a0, { n: 128, thisEcx: true, calleeClean: false }); // 5e16a4: call 0x5e18a0
        pc = 0x5e16a9; continue;
      case 0x5e16a9:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e16a9: add esp, 0x200
        return R.ret(0); // 5e16af: ret 
      default: throw new Error(`f_5e1620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
