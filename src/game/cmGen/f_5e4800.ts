// 0x5e4800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e4800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e4800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e4800:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e4800: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e4805: test eax, eax
        if (R.zf) { pc = 0x5e480d; continue; } // 5e4807: je 0x5e480d
        pc = 0x5e4809; continue;
      case 0x5e4809:
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e4809: xor ax, ax
        return R.ret(0); // 5e480c: ret 
      case 0x5e480d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e480d: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e4811: test eax, eax
        if (!R.zf) { pc = 0x5e481a; continue; } // 5e4813: jne 0x5e481a
        pc = 0x5e4815; continue;
      case 0x5e4815:
        R.eax = (0xae3158) | 0; // 5e4815: mov eax, 0xae3158
        pc = 0x5e481a; continue;
      case 0x5e481a:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5e481a: mov ecx, dword ptr [eax + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5e481d: mov eax, dword ptr [esp + 4]
        R.sub((R.ecx >>> 0), 0x7e0, 32); // 5e4821: cmp ecx, 0x7e0
        if (!R.zf) { pc = 0x5e4855; continue; } // 5e4827: jne 0x5e4855
        pc = 0x5e4829; continue;
      case 0x5e4829:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e4829: mov ecx, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e482d: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e4831: and eax, 0xff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e4836: and ecx, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e483c: and al, 0xf8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffc, 32)) | 0; // 5e483e: and ecx, 0xfffffffc
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e4841: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e4844: or eax, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e4846: and edx, 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e484c: shl eax, 3
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5e484f: shr edx, 3
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e4852: or eax, edx
        return R.ret(0); // 5e4854: ret 
      case 0x5e4855:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e4855: mov ecx, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e4859: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e485d: and eax, 0xff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e4862: and ecx, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e4868: and al, 0xf8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffff8, 32)) | 0; // 5e486a: and ecx, 0xfffffff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e486d: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e4870: or eax, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e4872: and edx, 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e4878: shl eax, 2
        R.edx = (R.shr((R.edx >>> 0), 0x3, 32)) | 0; // 5e487b: shr edx, 3
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e487e: or eax, edx
        return R.ret(0); // 5e4880: ret 
      default: throw new Error(`f_5e4800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
