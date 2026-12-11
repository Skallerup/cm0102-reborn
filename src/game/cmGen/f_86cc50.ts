// 0x86cc50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 58e340=3tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86cc50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86cc50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86cc50:
        R.push(0xffffffff); // 86cc50: push -1
        R.push(0x962d3b); // 86cc52: push 0x962d3b
        R.eax = (0) | 0; // 86cc57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86cc5d: push eax
        /* fs */ // 86cc5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x240, 32)) | 0; // 86cc65: sub esp, 0x240
        R.push((R.esi >>> 0)); // 86cc6b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 86cc6c: mov esi, ecx
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 86cc6e: lea ecx, [esp + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86cc72: call 0x54a110
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 86cc77: lea eax, [esp + 0x3c]
        R.push(0xae2c90); // 86cc7b: push 0xae2c90
        R.push((R.eax >>> 0)); // 86cc80: push eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86cc81: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x254) | 0) >>> 0, 0x0); // 86cc85: mov dword ptr [esp + 0x254], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86cc90: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 86cc95: mov eax, dword ptr [esp + 0x254]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x6); // 86cc9c: mov byte ptr [esp + 0x10], 6
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 86cca1: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86cca4: test ecx, ecx
        if (R.zf) { pc = 0x86ccb0; continue; } // 86cca6: je 0x86ccb0
        pc = 0x86cca8; continue;
      case 0x86cca8:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86cca8: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 86ccaa: mov dword ptr [esp + 0xc], ecx
        pc = 0x86ccb8; continue; // 86ccae: jmp 0x86ccb8
      case 0x86ccb0:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0xffffffff); // 86ccb0: mov dword ptr [esp + 0xc], 0xffffffff
        pc = 0x86ccb8; continue;
      case 0x86ccb8:
        R.edx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 86ccb8: mov edx, dword ptr [esp + 0x258]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ccbf: test eax, eax
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86ccc1: mov ecx, dword ptr [edx]
        R.edx = (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 86ccc3: movsx edx, byte ptr [eax + 0x18]
        R.m.w32(((R.esp + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 86ccc7: mov dword ptr [esp + 0x11], ecx
        R.m.w32(((R.esp + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 86cccb: mov dword ptr [esp + 0x15], edx
        if (R.zf) { pc = 0x86ccf4; continue; } // 86cccf: je 0x86ccf4
        pc = 0x86ccd1; continue;
      case 0x86ccd1:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 86ccd1: lea ecx, [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86ccd5: test ecx, ecx
        if (R.zf) { pc = 0x86ccf4; continue; } // 86ccd7: je 0x86ccf4
        pc = 0x86ccd9; continue;
      case 0x86ccd9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ccd9: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86ccdb: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 86ccde: lea ecx, [esp + 4]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86cce2: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86cce5: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86cce6: mov ecx, dword ptr [esi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86cce8: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86cceb: push edx
        R.push((R.eax >>> 0)); // 86ccec: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86cced: call 0x58e340
        pc = 0x86cd57; continue; // 86ccf2: jmp 0x86cd57
      case 0x86ccf4:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 86ccf4: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 86ccf8: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 86ccff: push eax
        R.push((R.ecx >>> 0)); // 86cd00: push ecx
        R.push(0x0); // 86cd01: push 0
        R.push(0x0); // 86cd03: push 0
        R.push(0xa83b78); // 86cd05: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86cd0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86cd0f: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 86cd12: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 86cd16: lea eax, [esp + 0x144]
        R.push(0x1010); // 86cd1d: push 0x1010
        R.push((R.edx >>> 0)); // 86cd22: push edx
        R.push((R.eax >>> 0)); // 86cd23: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86cd24: call 0x90d130
        R.push((R.eax >>> 0)); // 86cd29: push eax
        R.push(0x9870e8); // 86cd2a: push 0x9870e8
        R.push(0xae24d0); // 86cd2f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86cd34: call 0x944c9f
        R.push(0x0); // 86cd39: push 0
        R.push(0xae24d0); // 86cd3b: push 0xae24d0
        R.push(0x9870e0); // 86cd40: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86cd45: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86cd4a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86cd4d: mov dword ptr [0xb67a34], 0
        pc = 0x86cd57; continue;
      case 0x86cd57:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 86cd57: mov ecx, dword ptr [esp + 0x244]
        R.esi = (R.pop()) | 0; // 86cd5e: pop esi
        /* fs */ // 86cd5f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24c, 32)) | 0; // 86cd66: add esp, 0x24c
        return R.ret(2); // 86cd6c: ret 8
      default: throw new Error(`f_86cc50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
