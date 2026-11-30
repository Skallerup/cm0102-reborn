// 0x5b2ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b2ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b2ae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5b2ae0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b2ae0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5b2ae4: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b2aea: test al, al
        if (R.cL) { pc = 0x5b2b25; continue; } // 5b2aec: jl 0x5b2b25
        pc = 0x5b2aee; continue;
      case 0x5b2aee:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5b2aee: cmp al, 0xa
        if (!R.cLE) { pc = 0x5b2b25; continue; } // 5b2af0: jg 0x5b2b25
        pc = 0x5b2af2; continue;
      case 0x5b2af2:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b2af2: mov edx, dword ptr [esp + 0x208]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5b2af9: test edx, edx
        if (R.zf) { pc = 0x5b2b11; continue; } // 5b2afb: je 0x5b2b11
        pc = 0x5b2afd; continue;
      case 0x5b2afd:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b2afd: movsx eax, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2b00: mov ax, word ptr [ecx + eax*2 + 0x14e]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b2b08: add esp, 0x200
        return R.ret(2); // 5b2b0e: ret 8
      case 0x5b2b11:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b2b11: movsx edx, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2b14: mov ax, word ptr [ecx + edx*2 + 0x12d]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b2b1c: add esp, 0x200
        return R.ret(2); // 5b2b22: ret 8
      case 0x5b2b25:
        R.eax = (((R.esp) | 0)) | 0; // 5b2b25: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5b2b29: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5b2b30: push eax
        R.push((R.ecx >>> 0)); // 5b2b31: push ecx
        R.push(0x0); // 5b2b32: push 0
        R.push(0x0); // 5b2b34: push 0
        R.push(0x9cc3dc); // 5b2b36: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b2b3b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b2b40: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 5b2b43: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5b2b47: lea eax, [esp + 0x100]
        R.push(0x102); // 5b2b4e: push 0x102
        R.push((R.edx >>> 0)); // 5b2b53: push edx
        R.push((R.eax >>> 0)); // 5b2b54: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b2b55: call 0x90d130
        R.push((R.eax >>> 0)); // 5b2b5a: push eax
        R.push(0x9870e8); // 5b2b5b: push 0x9870e8
        R.push(0xae24d0); // 5b2b60: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b2b65: call 0x944c9f
        R.push(0x0); // 5b2b6a: push 0
        R.push(0xae24d0); // 5b2b6c: push 0xae24d0
        R.push(0x9870e0); // 5b2b71: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b2b76: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b2b7b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b2b7e: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffff0000) | (((0x1) & 0xffff) << 0)) | 0; // 5b2b88: mov ax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b2b8c: add esp, 0x200
        return R.ret(2); // 5b2b92: ret 8
      default: throw new Error(`f_5b2ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
