// 0x5c1ed0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1ed0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1ed0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c1ed0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c1ed0: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 5c1ed4: sub esp, 0x64
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c1ed7: test eax, eax
        if (!R.zf) { pc = 0x5c1ee0; continue; } // 5c1ed9: jne 0x5c1ee0
        pc = 0x5c1edb; continue;
      case 0x5c1edb:
        R.eax = (0xae2c90) | 0; // 5c1edb: mov eax, 0xae2c90
        pc = 0x5c1ee0; continue;
      case 0x5c1ee0:
        R.push(0x0); // 5c1ee0: push 0
        R.push((R.eax >>> 0)); // 5c1ee2: push eax
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 5c1ee3: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c1ee8: test eax, eax
        if (!R.zf) { pc = 0x5c1f71; continue; } // 5c1eea: jne 0x5c1f71
        pc = 0x5c1ef0; continue;
      case 0x5c1ef0:
        R.push((R.esi >>> 0)); // 5c1ef0: push esi
        R.esi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5c1ef1: mov esi, dword ptr [esp + 0x74]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c1ef5: test esi, esi
        if (R.zf) { pc = 0x5c1f68; continue; } // 5c1ef7: je 0x5c1f68
        pc = 0x5c1ef9; continue;
      case 0x5c1ef9:
        R.push(0xa); // 5c1ef9: push 0xa
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5c1efb: lea eax, [esp + 8]
        R.push(0x64); // 5c1eff: push 0x64
        R.push((R.eax >>> 0)); // 5c1f01: push eax
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5c1f02: mov eax, dword ptr [0x9cf300]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5c1f07: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c1f0d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c1f10: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c1f13: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5c1f15: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5c1f18: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 5c1f19: call 0x6181d0
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5c1f1e: mov ecx, dword ptr [esp + 0x80]
        R.edx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5c1f25: mov edx, dword ptr [esp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c1f29: add esp, 0x10
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x39) | 0) >>> 0), 32); // 5c1f2c: cmp edx, dword ptr [ecx + 0x39]
        if (!R.zf) { pc = 0x5c1f51; continue; } // 5c1f2f: jne 0x5c1f51
        pc = 0x5c1f31; continue;
      case 0x5c1f31:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5c1f31: lea eax, [esp + 4]
        R.push((R.eax >>> 0)); // 5c1f35: push eax
        R.push(0x64); // 5c1f36: push 0x64
        R.push(0x64); // 5c1f38: push 0x64
        R.push(0x9cd030); // 5c1f3a: push 0x9cd030
        R.push((R.esi >>> 0)); // 5c1f3f: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5c1f40: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c1f45: add esp, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c1f48: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c1f4a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5c1f4b: add esp, 0x64
        return R.ret(5); // 5c1f4e: ret 0x14
      case 0x5c1f51:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5c1f51: lea ecx, [esp + 4]
        R.push((R.ecx >>> 0)); // 5c1f55: push ecx
        R.push(0x64); // 5c1f56: push 0x64
        R.push(0x64); // 5c1f58: push 0x64
        R.push(0x9ccfbc); // 5c1f5a: push 0x9ccfbc
        R.push((R.esi >>> 0)); // 5c1f5f: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5c1f60: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c1f65: add esp, 0x14
        pc = 0x5c1f68; continue;
      case 0x5c1f68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c1f68: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c1f6a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5c1f6b: add esp, 0x64
        return R.ret(5); // 5c1f6e: ret 0x14
      case 0x5c1f71:
        R.eax = (0x1) | 0; // 5c1f71: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5c1f76: add esp, 0x64
        return R.ret(5); // 5c1f79: ret 0x14
      default: throw new Error(`f_5c1ed0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
