// 0x7e4be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e4be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e4be0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e4be0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e4be0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7e4be6: push esi
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7e4be7: mov esi, dword ptr [esp + 0x208]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e4bee: test esi, esi
        if (R.zf) { pc = 0x7e4c29; continue; } // 7e4bf0: je 0x7e4c29
        pc = 0x7e4bf2; continue;
      case 0x7e4bf2:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7e4bf2: mov edx, dword ptr [esp + 0x20c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7e4bf9: test edx, edx
        if (R.zf) { pc = 0x7e4c29; continue; } // 7e4bfb: je 0x7e4c29
        pc = 0x7e4bfd; continue;
      case 0x7e4bfd:
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4bfd: movsx eax, byte ptr [esi + 0x19]
        R.ecx = (((R.m.u8(((R.edx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4c01: movsx ecx, byte ptr [edx + 0x1a]
        R.push((R.edi >>> 0)); // 7e4c05: push edi
        R.edi = (((R.ecx + R.eax) | 0)) | 0; // 7e4c06: lea edi, [ecx + eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e4c09: test edi, edi
        R.edi = (R.pop()) | 0; // 7e4c0b: pop edi
        if (R.zf) { pc = 0x7e4c8c; continue; } // 7e4c0c: je 0x7e4c8c
        pc = 0x7e4c0e; continue;
      case 0x7e4c0e:
        R.edx = (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4c0e: movsx edx, byte ptr [edx + 0x19]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7e4c12: add edx, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4c14: movsx ecx, byte ptr [esi + 0x1a]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e4c18: add ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4c1a: xor eax, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7e4c1c: cmp ecx, edx
        R.esi = (R.pop()) | 0; // 7e4c1e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7e4c1f: setg al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4c22: add esp, 0x200
        return R.ret(0); // 7e4c28: ret 
      case 0x7e4c29:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7e4c29: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7e4c2d: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 7e4c34: push edx
        R.push((R.eax >>> 0)); // 7e4c35: push eax
        R.push(0x0); // 7e4c36: push 0
        R.push(0x0); // 7e4c38: push 0
        R.push(0xa7a088); // 7e4c3a: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4c3f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4c44: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7e4c47: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7e4c4b: lea edx, [esp + 0x104]
        R.push(0x107); // 7e4c52: push 0x107
        R.push((R.ecx >>> 0)); // 7e4c57: push ecx
        R.push((R.edx >>> 0)); // 7e4c58: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e4c59: call 0x90d130
        R.push((R.eax >>> 0)); // 7e4c5e: push eax
        R.push(0x9870e8); // 7e4c5f: push 0x9870e8
        R.push(0xae24d0); // 7e4c64: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e4c69: call 0x944c9f
        R.push(0x0); // 7e4c6e: push 0
        R.push(0xae24d0); // 7e4c70: push 0xae24d0
        R.push(0x9870e0); // 7e4c75: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e4c7a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e4c7f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e4c82: mov dword ptr [0xb67a34], 0
        pc = 0x7e4c8c; continue;
      case 0x7e4c8c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4c8c: xor eax, eax
        R.esi = (R.pop()) | 0; // 7e4c8e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4c8f: add esp, 0x200
        return R.ret(0); // 7e4c95: ret 
      default: throw new Error(`f_7e4be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
