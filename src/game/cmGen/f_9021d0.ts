// 0x9021d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9021d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9021d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9021d0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9021d0: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 9021d4: push edi
        R.ecx = (0xa) | 0; // 9021d5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9021da: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 9021dd: mov edi, edx
        R.str('rep stosd'); // 9021df: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9021e1: mov ecx, dword ptr [esp + 8]
        R.str('stosw'); // 9021e5: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9021e7: mov eax, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cf8d8) | 0) >>> 0)) | 0; // 9021e9: mov edi, dword ptr [0x9cf8d8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 9021ef: cmp eax, edi
        if (R.zf) { pc = 0x90222d; continue; } // 9021f1: je 0x90222d
        pc = 0x9021f3; continue;
      case 0x9021f3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8f8) | 0) >>> 0), 32); // 9021f3: cmp eax, dword ptr [0x9cf8f8]
        if (R.zf) { pc = 0x90222d; continue; } // 9021f9: je 0x90222d
        pc = 0x9021fb; continue;
      case 0x9021fb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8d0) | 0) >>> 0), 32); // 9021fb: cmp eax, dword ptr [0x9cf8d0]
        if (!R.zf) { pc = 0x90220b; continue; } // 902201: jne 0x90220b
        pc = 0x902203; continue;
      case 0x902203:
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x0); // 902203: mov byte ptr [edx + 2], 0
        R.edi = (R.pop()) | 0; // 902207: pop edi
        return R.ret(2); // 902208: ret 8
      case 0x90220b:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 90220b: mov eax, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90220e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 902210: mov eax, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 902215: cmp ecx, eax
        if (!R.zf) { pc = 0x902231; continue; } // 902217: jne 0x902231
        pc = 0x902219; continue;
      case 0x902219:
        R.m.w8(((R.edx + 0x16) | 0) >>> 0, 0x15); // 902219: mov byte ptr [edx + 0x16], 0x15
        R.m.w8(((R.edx + 0x17) | 0) >>> 0, 0x0); // 90221d: mov byte ptr [edx + 0x17], 0
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 902221: mov eax, dword ptr [0x9cf684]
        R.edi = (R.pop()) | 0; // 902226: pop edi
        R.m.w32(((R.edx + 0x26) | 0) >>> 0, (R.eax >>> 0)); // 902227: mov dword ptr [edx + 0x26], eax
        return R.ret(2); // 90222a: ret 8
      case 0x90222d:
        R.m.w8(((R.edx + 0x2) | 0) >>> 0, 0x6); // 90222d: mov byte ptr [edx + 2], 6
        pc = 0x902231; continue;
      case 0x902231:
        R.edi = (R.pop()) | 0; // 902231: pop edi
        return R.ret(2); // 902232: ret 8
      default: throw new Error(`f_9021d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
