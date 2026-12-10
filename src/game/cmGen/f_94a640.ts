// 0x94a640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94a640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94a640;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94a640:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94a640: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94a644: mov ecx, dword ptr [esp + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94a648: test edx, edx
        if (R.zf) { pc = 0x94a693; continue; } // 94a64a: je 0x94a693
        pc = 0x94a64c; continue;
      case 0x94a64c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94a64c: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94a64e: mov al, byte ptr [esp + 8]
        R.push((R.edi >>> 0)); // 94a652: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 94a653: mov edi, ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 94a655: cmp edx, 4
        if (R.cf) { pc = 0x94a687; continue; } // 94a658: jb 0x94a687
        pc = 0x94a65a; continue;
      case 0x94a65a:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 94a65a: neg ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 94a65c: and ecx, 3
        if (R.zf) { pc = 0x94a669; continue; } // 94a65f: je 0x94a669
        pc = 0x94a661; continue;
      case 0x94a661:
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 94a661: sub edx, ecx
        pc = 0x94a663; continue;
      case 0x94a663:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94a663: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94a665: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 94a666: dec ecx
        if (!R.zf) { pc = 0x94a663; continue; } // 94a667: jne 0x94a663
        pc = 0x94a669; continue;
      case 0x94a669:
        R.ecx = ((R.eax >>> 0)) | 0; // 94a669: mov ecx, eax
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 94a66b: shl eax, 8
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94a66e: add eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 94a670: mov ecx, eax
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 94a672: shl eax, 0x10
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94a675: add eax, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 94a677: mov ecx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 94a679: and edx, 3
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94a67c: shr ecx, 2
        if (R.zf) { pc = 0x94a687; continue; } // 94a67f: je 0x94a687
        pc = 0x94a681; continue;
      case 0x94a681:
        R.str('rep stosd'); // 94a681: rep stosd dword ptr es:[edi], eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94a683: test edx, edx
        if (R.zf) { pc = 0x94a68d; continue; } // 94a685: je 0x94a68d
        pc = 0x94a687; continue;
      case 0x94a687:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94a687: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94a689: inc edi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 94a68a: dec edx
        if (!R.zf) { pc = 0x94a687; continue; } // 94a68b: jne 0x94a687
        pc = 0x94a68d; continue;
      case 0x94a68d:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94a68d: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 94a691: pop edi
        return R.ret(0); // 94a692: ret 
      case 0x94a693:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94a693: mov eax, dword ptr [esp + 4]
        return R.ret(0); // 94a697: ret 
      default: throw new Error(`f_94a640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
