// 0x7d43c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7d43c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7d43c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7d43c0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7d43c0: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 7d43c4: push edi
        R.ecx = (0xa) | 0; // 7d43c5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7d43ca: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 7d43cd: mov edi, edx
        R.str('rep stosd'); // 7d43cf: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7d43d1: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7d43d3: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 7d43d7: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d43d8: test eax, eax
        if (R.zf) { pc = 0x7d43f1; continue; } // 7d43da: je 0x7d43f1
        pc = 0x7d43dc; continue;
      case 0x7d43dc:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 7d43dc: mov eax, dword ptr [eax + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7d43df: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf7c0) | 0) >>> 0)) | 0; // 7d43e1: mov eax, dword ptr [0x9cf7c0]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7d43e6: cmp ecx, eax
        if (!R.zf) { pc = 0x7d43f1; continue; } // 7d43e8: jne 0x7d43f1
        pc = 0x7d43ea; continue;
      case 0x7d43ea:
        R.m.w8(((R.edx + 0x3) | 0) >>> 0, 0x3); // 7d43ea: mov byte ptr [edx + 3], 3
        return R.ret(2); // 7d43ee: ret 8
      case 0x7d43f1:
        R.m.w8(((R.edx + 0x3) | 0) >>> 0, 0x4); // 7d43f1: mov byte ptr [edx + 3], 4
        return R.ret(2); // 7d43f5: ret 8
      default: throw new Error(`f_7d43c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
