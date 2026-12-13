// 0x59fae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59fae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59fae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59fae0:
        R.eax = (0) | 0; // 59fae0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 59fae6: push -1
        R.push(0x9590eb); // 59fae8: push 0x9590eb
        R.push((R.eax >>> 0)); // 59faed: push eax
        /* fs */ // 59faee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 59faf5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 59fafb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 59fafc: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59fb03: test esi, esi
        if (R.zf) { pc = 0x59fb72; continue; } // 59fb05: je 0x59fb72
        pc = 0x59fb07; continue;
      case 0x59fb07:
        R.push(0x0); // 59fb07: push 0
        R.push(0x1788); // 59fb09: push 0x1788
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fb0e: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 59fb12: call 0x77bbe0
        R.eax = (((R.m.u16(((R.esp + 0xf8) | 0) >>> 0)) << 16 >> 16)) | 0; // 59fb17: movsx eax, word ptr [esp + 0xf8]
        R.push((R.eax >>> 0)); // 59fb1f: push eax
        R.push(0x1); // 59fb20: push 1
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fb22: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 59fb26: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fb31: call 0x785790
        R.sub(R.m.u16(((R.esp + 0xfc) | 0) >>> 0), 0x2, 16); // 59fb36: cmp word ptr [esp + 0xfc], 2
        if (!R.zf) { pc = 0x59fb48; continue; } // 59fb3f: jne 0x59fb48
        pc = 0x59fb41; continue;
      case 0x59fb41:
        R.eax = (0x2) | 0; // 59fb41: mov eax, 2
        pc = 0x59fb52; continue; // 59fb46: jmp 0x59fb52
      case 0x59fb48:
        R.push(0x2); // 59fb48: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59fb4a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59fb4f: add esp, 4
        pc = 0x59fb52; continue;
      case 0x59fb52:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59fb52: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 59fb55: push ecx
        R.push(0x2); // 59fb56: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 59fb58: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59fb5c: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 59fb61: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 59fb67: lea edx, [esp + 4]
        R.push((R.esi >>> 0)); // 59fb6b: push esi
        R.push((R.edx >>> 0)); // 59fb6c: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 59fb6d: call 0x7861e0
        pc = 0x59fb72; continue;
      case 0x59fb72:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 59fb72: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 59fb79: pop esi
        /* fs */ // 59fb7a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 59fb81: add esp, 0xec
        return R.ret(3); // 59fb87: ret 0xc
      default: throw new Error(`f_59fae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
