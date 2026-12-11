// 0x6e0d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6eaea0=5tc, 90d130=0, 944c9f=0, 944cff=8t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e0d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e0d00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e0d00:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6e0d00: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 6e0d04: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e0d0a: test al, al
        R.push((R.esi >>> 0)); // 6e0d0c: push esi
        if (R.cL) { pc = 0x6e0d17; continue; } // 6e0d0d: jl 0x6e0d17
        pc = 0x6e0d0f; continue;
      case 0x6e0d0f:
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 6e0d0f: cmp al, 0x13
        if (R.cLE) { pc = 0x6e0d9e; continue; } // 6e0d11: jle 0x6e0d9e
        pc = 0x6e0d17; continue;
      case 0x6e0d17:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e0d17: movsx eax, al
        R.push((R.eax >>> 0)); // 6e0d1a: push eax
        R.push(0xa15dd0); // 6e0d1b: push 0xa15dd0
        R.push(0xde1f64); // 6e0d20: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6e0d25: call 0x944c9f
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6e0d2a: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6e0d2e: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 6e0d35: push ecx
        R.push((R.edx >>> 0)); // 6e0d36: push edx
        R.push(0x0); // 6e0d37: push 0
        R.push(0x0); // 6e0d39: push 0
        R.push(0xa15da4); // 6e0d3b: push 0xa15da4
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6e0d40: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6e0d45: add esp, 0x20
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 6e0d48: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 6e0d4c: lea ecx, [esp + 0x104]
        R.push(0xc39); // 6e0d53: push 0xc39
        R.push((R.eax >>> 0)); // 6e0d58: push eax
        R.push((R.ecx >>> 0)); // 6e0d59: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6e0d5a: call 0x90d130
        R.push((R.eax >>> 0)); // 6e0d5f: push eax
        R.push(0x9870e8); // 6e0d60: push 0x9870e8
        R.push(0xae24d0); // 6e0d65: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6e0d6a: call 0x944c9f
        R.push(0x0); // 6e0d6f: push 0
        R.push(0xae24d0); // 6e0d71: push 0xae24d0
        R.push(0x9870e0); // 6e0d76: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6e0d7b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6e0d80: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6e0d83: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6e0d8d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6e0d92: call 0x5a8f60
        R.push(0xffffffff); // 6e0d97: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6e0d99: call 0x945934
        pc = 0x6e0d9e; continue;
      case 0x6e0d9e:
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 6e0d9e: mov esi, dword ptr [esp + 0x20c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e0da5: test esi, esi
        if (!R.zf) { pc = 0x6e0db5; continue; } // 6e0da7: jne 0x6e0db5
        pc = 0x6e0da9; continue;
      case 0x6e0da9:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e0da9: xor al, al
        R.esi = (R.pop()) | 0; // 6e0dab: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6e0dac: add esp, 0x200
        return R.ret(3); // 6e0db2: ret 0xc
      case 0x6e0db5:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 6e0db5: mov edx, dword ptr [esp + 0x210]
        R.push((R.edx >>> 0)); // 6e0dbc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0dbd: mov dl, byte ptr [ecx + 0x18]
        R.push((R.eax >>> 0)); // 6e0dc0: push eax
        R.push((R.edx >>> 0)); // 6e0dc1: push edx
        R.edx = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 6e0dc2: mov edx, dword ptr [ecx + 0x12]
        R.push((R.esi >>> 0)); // 6e0dc5: push esi
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e0dc6: movsx eax, al
        R.push((R.edx >>> 0)); // 6e0dc9: push edx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6e0dca: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e0dd1: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6e0dd3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e0dd6: sub edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x23) | 0) >>> 0)) | 0; // 6e0dd8: mov eax, dword ptr [ecx + 0x23]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 6e0ddb: lea ecx, [eax + edx*2]
        R.call(0x6eaea0, { n: 5, thisEcx: true, calleeClean: true }); // 6e0dde: call 0x6eaea0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e0de3: mov al, 1
        R.esi = (R.pop()) | 0; // 6e0de5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6e0de6: add esp, 0x200
        return R.ret(3); // 6e0dec: ret 0xc
      default: throw new Error(`f_6e0d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
