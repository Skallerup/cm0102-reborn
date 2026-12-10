// 0x7f64c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f64c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f64c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f64c0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7f64c0: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 7f64c4: push esi
        R.push((R.edi >>> 0)); // 7f64c5: push edi
        R.ecx = (0xa) | 0; // 7f64c6: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7f64cb: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 7f64ce: mov edi, edx
        R.str('rep stosd'); // 7f64d0: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f64d2: mov ecx, dword ptr [esp + 0xc]
        R.str('stosw'); // 7f64d6: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 7f64d8: mov eax, dword ptr [ecx + 0x14]
        R.esi = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7f64db: mov esi, dword ptr [0x9cf684]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7f64e1: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7f64e3: cmp eax, esi
        R.esi = (R.m.u32(((0x9cf5dc) | 0) >>> 0)) | 0; // 7f64e5: mov esi, dword ptr [0x9cf5dc]
        if (!R.zf) { pc = 0x7f6510; continue; } // 7f64eb: jne 0x7f6510
        pc = 0x7f64ed; continue;
      case 0x7f64ed:
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 7f64ed: mov ecx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 7f64f0: mov ecx, dword ptr [ecx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f64f3: test ecx, ecx
        if (R.zf) { pc = 0x7f6510; continue; } // 7f64f5: je 0x7f6510
        pc = 0x7f64f7; continue;
      case 0x7f64f7:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 7f64f7: cmp dword ptr [ecx], esi
        if (!R.zf) { pc = 0x7f6510; continue; } // 7f64f9: jne 0x7f6510
        pc = 0x7f64fb; continue;
      case 0x7f64fb:
        R.m.w8(((R.edx + 0x16) | 0) >>> 0, 0x15); // 7f64fb: mov byte ptr [edx + 0x16], 0x15
        R.m.w8(((R.edx + 0x17) | 0) >>> 0, 0x3); // 7f64ff: mov byte ptr [edx + 0x17], 3
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7f6503: mov eax, dword ptr [0x9cf684]
        R.edi = (R.pop()) | 0; // 7f6508: pop edi
        R.m.w32(((R.edx + 0x26) | 0) >>> 0, (R.eax >>> 0)); // 7f6509: mov dword ptr [edx + 0x26], eax
        R.esi = (R.pop()) | 0; // 7f650c: pop esi
        return R.ret(2); // 7f650d: ret 8
      case 0x7f6510:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7f6510: cmp eax, esi
        if (!R.zf) { pc = 0x7f6525; continue; } // 7f6512: jne 0x7f6525
        pc = 0x7f6514; continue;
      case 0x7f6514:
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, 0x15); // 7f6514: mov byte ptr [edx + 6], 0x15
        R.m.w8(((R.edx + 0x8) | 0) >>> 0, 0x2); // 7f6518: mov byte ptr [edx + 8], 2
        R.ecx = (R.m.u32(((0x9cf5dc) | 0) >>> 0)) | 0; // 7f651c: mov ecx, dword ptr [0x9cf5dc]
        R.m.w32(((R.edx + 0x26) | 0) >>> 0, (R.ecx >>> 0)); // 7f6522: mov dword ptr [edx + 0x26], ecx
        pc = 0x7f6525; continue;
      case 0x7f6525:
        R.edi = (R.pop()) | 0; // 7f6525: pop edi
        R.esi = (R.pop()) | 0; // 7f6526: pop esi
        return R.ret(2); // 7f6527: ret 8
      default: throw new Error(`f_7f64c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
