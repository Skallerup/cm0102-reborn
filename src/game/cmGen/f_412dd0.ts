// 0x412dd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_412dd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x412dd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x412dd0:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 412dd0: sub esp, 0x64
        R.push((R.esi >>> 0)); // 412dd3: push esi
        R.push(0x0); // 412dd4: push 0
        R.esi = ((R.ecx >>> 0)) | 0; // 412dd6: mov esi, ecx
        R.push(0xae2c90); // 412dd8: push 0xae2c90
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 412ddd: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 412de2: test eax, eax
        if (!R.zf) { pc = 0x412e32; continue; } // 412de4: jne 0x412e32
        pc = 0x412de6; continue;
      case 0x412de6:
        R.push((R.edi >>> 0)); // 412de6: push edi
        R.edi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 412de7: mov edi, dword ptr [esp + 0x78]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 412deb: test edi, edi
        if (R.zf) { pc = 0x412e1b; continue; } // 412ded: je 0x412e1b
        pc = 0x412def; continue;
      case 0x412def:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 412def: mov ecx, dword ptr [esi + 0xa]
        R.push(0x2); // 412df2: push 2
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 412df4: lea eax, [esp + 0xc]
        R.push(0x64); // 412df8: push 0x64
        R.push((R.eax >>> 0)); // 412dfa: push eax
        R.push((R.ecx >>> 0)); // 412dfb: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 412dfc: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 412e01: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 412e04: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 412e08: push edx
        R.push(0x64); // 412e09: push 0x64
        R.push(0x64); // 412e0b: push 0x64
        R.push(0x987d38); // 412e0d: push 0x987d38
        R.push((R.edi >>> 0)); // 412e12: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 412e13: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 412e18: add esp, 0x14
        pc = 0x412e1b; continue;
      case 0x412e1b:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 412e1b: mov eax, dword ptr [esp + 0x7c]
        R.edi = (R.pop()) | 0; // 412e1f: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 412e20: test eax, eax
        if (R.zf) { pc = 0x412e29; continue; } // 412e22: je 0x412e29
        pc = 0x412e24; continue;
      case 0x412e24:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 412e24: mov word ptr [eax], 9
        pc = 0x412e29; continue;
      case 0x412e29:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 412e29: xor eax, eax
        R.esi = (R.pop()) | 0; // 412e2b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 412e2c: add esp, 0x64
        return R.ret(4); // 412e2f: ret 0x10
      case 0x412e32:
        R.eax = (0x1) | 0; // 412e32: mov eax, 1
        R.esi = (R.pop()) | 0; // 412e37: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 412e38: add esp, 0x64
        return R.ret(4); // 412e3b: ret 0x10
      default: throw new Error(`f_412dd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
