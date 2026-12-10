// 0x934b10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 934b60=9
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934b10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934b10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934b10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 934b10: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 934b14: test eax, eax
        if (R.zf) { pc = 0x934b2c; continue; } // 934b16: je 0x934b2c
        pc = 0x934b18; continue;
      case 0x934b18:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xa5a0f5a5, 32); // 934b18: cmp dword ptr [eax], 0xa5a0f5a5
        if (!R.zf) { pc = 0x934b2c; continue; } // 934b1e: jne 0x934b2c
        pc = 0x934b20; continue;
      case 0x934b20:
        R.sub(R.m.u32(((R.eax + 0x44c) | 0) >>> 0), 0xfa55af0, 32); // 934b20: cmp dword ptr [eax + 0x44c], 0xfa55af0
        if (R.zf) { pc = 0x934b30; continue; } // 934b2a: je 0x934b30
        pc = 0x934b2c; continue;
      case 0x934b2c:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 934b2c: or eax, 0xffffffff
        return R.ret(0); // 934b2f: ret 
      case 0x934b30:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934b30: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934b34: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 934b38: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934b39: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 934b3d: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934b3e: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 934b42: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934b43: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 934b47: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934b48: mov edx, dword ptr [esp + 0x1c]
        R.push(0x2); // 934b4c: push 2
        R.push((R.ecx >>> 0)); // 934b4e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934b4f: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 934b53: push edx
        R.push((R.ecx >>> 0)); // 934b54: push ecx
        R.push((R.eax >>> 0)); // 934b55: push eax
        R.call(0x934b60, { n: 9, thisEcx: false, calleeClean: false }); // 934b56: call 0x934b60
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 934b5b: add esp, 0x24
        return R.ret(0); // 934b5e: ret 
      default: throw new Error(`f_934b10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
