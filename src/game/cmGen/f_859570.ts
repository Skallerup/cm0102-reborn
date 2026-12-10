// 0x859570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859570;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859570:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 859570: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 859574: push edi
        R.ecx = (0xa) | 0; // 859575: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 85957a: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 85957d: mov edi, edx
        R.str('rep stosd'); // 85957f: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 859581: mov ecx, dword ptr [esp + 8]
        R.str('stosw'); // 859585: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 859587: mov eax, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 859589: mov edi, dword ptr [0x9cf624]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85958f: cmp eax, edi
        if (R.zf) { pc = 0x8595c1; continue; } // 859591: je 0x8595c1
        pc = 0x859593; continue;
      case 0x859593:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf740) | 0) >>> 0), 32); // 859593: cmp eax, dword ptr [0x9cf740]
        if (R.zf) { pc = 0x8595c1; continue; } // 859599: je 0x8595c1
        pc = 0x85959b; continue;
      case 0x85959b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85959b: mov ax, word ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d0, 16); // 85959f: cmp ax, 0x7d0
        if (!R.zf) { pc = 0x8595ad; continue; } // 8595a3: jne 0x8595ad
        pc = 0x8595a5; continue;
      case 0x8595a5:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x4); // 8595a5: mov byte ptr [edx + 5], 4
        R.edi = (R.pop()) | 0; // 8595a9: pop edi
        return R.ret(2); // 8595aa: ret 8
      case 0x8595ad:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 8595ad: cmp ax, 0x7d1
        if (R.zf) { pc = 0x8595d1; continue; } // 8595b1: je 0x8595d1
        pc = 0x8595b3; continue;
      case 0x8595b3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d2, 16); // 8595b3: cmp ax, 0x7d2
        if (R.zf) { pc = 0x8595d1; continue; } // 8595b7: je 0x8595d1
        pc = 0x8595b9; continue;
      case 0x8595b9:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x2); // 8595b9: mov byte ptr [edx + 5], 2
        R.edi = (R.pop()) | 0; // 8595bd: pop edi
        return R.ret(2); // 8595be: ret 8
      case 0x8595c1:
        R.sub(R.m.u16(((R.ecx + 0x2c) | 0) >>> 0), 0x7d0, 16); // 8595c1: cmp word ptr [ecx + 0x2c], 0x7d0
        if (!R.zf) { pc = 0x8595d1; continue; } // 8595c7: jne 0x8595d1
        pc = 0x8595c9; continue;
      case 0x8595c9:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x4); // 8595c9: mov byte ptr [edx + 5], 4
        R.edi = (R.pop()) | 0; // 8595cd: pop edi
        return R.ret(2); // 8595ce: ret 8
      case 0x8595d1:
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, 0x3); // 8595d1: mov byte ptr [edx + 5], 3
        R.edi = (R.pop()) | 0; // 8595d5: pop edi
        return R.ret(2); // 8595d6: ret 8
      default: throw new Error(`f_859570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
