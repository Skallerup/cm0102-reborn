// 0x4c0aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9466d0=3, 9467ce=2, 946898=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c0aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c0aa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c0aa0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4c0aa0: mov edx, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4c0aa4: mov eax, dword ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x118, 32)) | 0; // 4c0aa8: sub esp, 0x118
        R.ecx = (((R.esp) | 0)) | 0; // 4c0aae: lea ecx, [esp]
        R.push((R.esi >>> 0)); // 4c0ab2: push esi
        R.esi = (R.m.u32(((R.esp + 0x124) | 0) >>> 0)) | 0; // 4c0ab3: mov esi, dword ptr [esp + 0x124]
        R.push((R.ecx >>> 0)); // 4c0aba: push ecx
        R.push((R.edx >>> 0)); // 4c0abb: push edx
        R.m.w32(((R.esi + 0x110) | 0) >>> 0, (R.eax >>> 0)); // 4c0abc: mov dword ptr [esi + 0x110], eax
        R.call(0x9467ce, { n: 2, thisEcx: false, calleeClean: false }); // 4c0ac2: call 0x9467ce
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c0ac7: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c0aca: cmp eax, -1
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4c0acd: mov dword ptr [esi], eax
        if (R.zf) { pc = 0x4c0b36; continue; } // 4c0acf: je 0x4c0b36
        pc = 0x4c0ad1; continue;
      case 0x4c0ad1:
        R.eax = (R.m.u32(((R.esi + 0x110) | 0) >>> 0)) | 0; // 4c0ad1: mov eax, dword ptr [esi + 0x110]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4c0ad7: mov ecx, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), 0x10, 32); // 4c0adb: cmp eax, 0x10
        if (!R.zf) { pc = 0x4c0ae5; continue; } // 4c0ade: jne 0x4c0ae5
        pc = 0x4c0ae0; continue;
      case 0x4c0ae0:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 4c0ae0: test cl, 0x10
        if (!R.zf) { pc = 0x4c0b05; continue; } // 4c0ae3: jne 0x4c0b05
        pc = 0x4c0ae5; continue;
      case 0x4c0ae5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c0ae5: test eax, eax
        if (!R.zf) { pc = 0x4c0aee; continue; } // 4c0ae7: jne 0x4c0aee
        pc = 0x4c0ae9; continue;
      case 0x4c0ae9:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 4c0ae9: test cl, 0x10
        if (R.zf) { pc = 0x4c0b05; continue; } // 4c0aec: je 0x4c0b05
        pc = 0x4c0aee; continue;
      case 0x4c0aee:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c0aee: mov ecx, dword ptr [esi]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4c0af0: lea eax, [esp + 4]
        R.push((R.eax >>> 0)); // 4c0af4: push eax
        R.push((R.ecx >>> 0)); // 4c0af5: push ecx
        R.call(0x946898, { n: 2, thisEcx: false, calleeClean: false }); // 4c0af6: call 0x946898
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c0afb: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c0afe: cmp eax, -1
        if (R.zf) { pc = 0x4c0b36; continue; } // 4c0b01: je 0x4c0b36
        pc = 0x4c0b03; continue;
      case 0x4c0b03:
        pc = 0x4c0ad1; continue; // 4c0b03: jmp 0x4c0ad1
      case 0x4c0b05:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4c0b05: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4c0b09: mov dword ptr [esi + 8], ecx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c0b0c: lea eax, [esp + 0x18]
        R.push(0xff); // 4c0b10: push 0xff
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 4c0b15: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 4c0b18: push eax
        R.push((R.ecx >>> 0)); // 4c0b19: push ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4c0b1a: mov dword ptr [esi + 4], edx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 4c0b1d: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4c0b22: add esp, 0xc
        R.m.w8(((R.esi + 0x10f) | 0) >>> 0, 0x0); // 4c0b25: mov byte ptr [esi + 0x10f], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c0b2c: xor eax, eax
        R.esi = (R.pop()) | 0; // 4c0b2e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x118, 32)) | 0; // 4c0b2f: add esp, 0x118
        return R.ret(0); // 4c0b35: ret 
      case 0x4c0b36:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4c0b36: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 4c0b39: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x118, 32)) | 0; // 4c0b3a: add esp, 0x118
        return R.ret(0); // 4c0b40: ret 
      default: throw new Error(`f_4c0aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
