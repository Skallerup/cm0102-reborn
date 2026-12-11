// 0x6951e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 695240=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6951e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6951e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6951e0:
        R.push((R.ebx >>> 0)); // 6951e0: push ebx
        R.push((R.esi >>> 0)); // 6951e1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6951e2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 6951e6: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 6951e7: mov ebx, ecx
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfffffffe, 32); // 6951e9: cmp dword ptr [esi], -2
        if (R.zf) { pc = 0x69522b; continue; } // 6951ec: je 0x69522b
        pc = 0x6951ee; continue;
      case 0x6951ee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6951ee: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6951f1: test al, al
        if (R.zf) { pc = 0x69522b; continue; } // 6951f3: je 0x69522b
        pc = 0x6951f5; continue;
      case 0x6951f5:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6951f5: mov eax, dword ptr [esi + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6951f8: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6951fc: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 695202: test ecx, ecx
        if (R.zf) { pc = 0x695212; continue; } // 695204: je 0x695212
        pc = 0x695206; continue;
      case 0x695206:
        R.push(0x1); // 695206: push 1
        R.push((R.edi >>> 0)); // 695208: push edi
        R.push((R.esi >>> 0)); // 695209: push esi
        R.push((R.eax >>> 0)); // 69520a: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 69520b: mov ecx, ebx
        R.call(0x695240, { n: 4, thisEcx: true, calleeClean: true }); // 69520d: call 0x695240
        pc = 0x695212; continue;
      case 0x695212:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 695212: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 695215: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69521b: test ecx, ecx
        if (R.zf) { pc = 0x69522b; continue; } // 69521d: je 0x69522b
        pc = 0x69521f; continue;
      case 0x69521f:
        R.push(0x0); // 69521f: push 0
        R.push((R.edi >>> 0)); // 695221: push edi
        R.push((R.esi >>> 0)); // 695222: push esi
        R.push((R.eax >>> 0)); // 695223: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 695224: mov ecx, ebx
        R.call(0x695240, { n: 4, thisEcx: true, calleeClean: true }); // 695226: call 0x695240
        pc = 0x69522b; continue;
      case 0x69522b:
        R.edi = (R.pop()) | 0; // 69522b: pop edi
        R.esi = (R.pop()) | 0; // 69522c: pop esi
        R.ebx = (R.pop()) | 0; // 69522d: pop ebx
        return R.ret(2); // 69522e: ret 8
      default: throw new Error(`f_6951e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
