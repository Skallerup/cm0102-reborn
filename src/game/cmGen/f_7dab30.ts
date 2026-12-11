// 0x7dab30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7dab30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7dab30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7dab30:
        R.push((R.ebp >>> 0)); // 7dab30: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7dab31: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7dab35: push esi
        R.push((R.edi >>> 0)); // 7dab36: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7dab37: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7dab3b: xor ecx, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7dab3d: xor esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dab3f: xor dl, dl
        pc = 0x7dab41; continue;
      case 0x7dab41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dab41: mov al, byte ptr [esi + edi]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7dab44: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 7dab45: cmp al, 0x22
        if (!R.zf) { pc = 0x7dab51; continue; } // 7dab47: jne 0x7dab51
        pc = 0x7dab49; continue;
      case 0x7dab49:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7dab49: test dl, dl
        if (!R.zf) { pc = 0x7dab7a; continue; } // 7dab4b: jne 0x7dab7a
        pc = 0x7dab4d; continue;
      case 0x7dab4d:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7dab4d: mov dl, 1
        pc = 0x7dab41; continue; // 7dab4f: jmp 0x7dab41
      case 0x7dab51:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 7dab51: cmp al, 0x20
        if (R.zf) { pc = 0x7dab59; continue; } // 7dab53: je 0x7dab59
        pc = 0x7dab55; continue;
      case 0x7dab55:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 7dab55: cmp al, 0xd
        if (!R.zf) { pc = 0x7dab5d; continue; } // 7dab57: jne 0x7dab5d
        pc = 0x7dab59; continue;
      case 0x7dab59:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7dab59: test ecx, ecx
        if (R.zf) { pc = 0x7dab41; continue; } // 7dab5b: je 0x7dab41
        pc = 0x7dab5d; continue;
      case 0x7dab5d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7dab5d: cmp al, 0xa
        if (!R.zf) { pc = 0x7dab67; continue; } // 7dab5f: jne 0x7dab67
        pc = 0x7dab61; continue;
      case 0x7dab61:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7dab61: test ecx, ecx
        if (R.zf) { pc = 0x7dab41; continue; } // 7dab63: je 0x7dab41
        pc = 0x7dab65; continue;
      case 0x7dab65:
        pc = 0x7dab6b; continue; // 7dab65: jmp 0x7dab6b
      case 0x7dab67:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dab67: test al, al
        if (R.zf) { pc = 0x7dab7a; continue; } // 7dab69: je 0x7dab7a
        pc = 0x7dab6b; continue;
      case 0x7dab6b:
        R.sub((R.ecx >>> 0), 0x61, 32); // 7dab6b: cmp ecx, 0x61
        if (!R.cLE) { pc = 0x7dab7a; continue; } // 7dab6e: jg 0x7dab7a
        pc = 0x7dab70; continue;
      case 0x7dab70:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7dab70: test dl, dl
        if (R.zf) { pc = 0x7dab41; continue; } // 7dab72: je 0x7dab41
        pc = 0x7dab74; continue;
      case 0x7dab74:
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dab74: mov byte ptr [ecx + ebp], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7dab77: inc ecx
        pc = 0x7dab41; continue; // 7dab78: jmp 0x7dab41
      case 0x7dab7a:
        R.eax = (((R.esi + R.edi + 0x1) | 0)) | 0; // 7dab7a: lea eax, [esi + edi + 1]
        R.edi = (R.pop()) | 0; // 7dab7e: pop edi
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, 0x0); // 7dab7f: mov byte ptr [ecx + ebp], 0
        R.esi = (R.pop()) | 0; // 7dab83: pop esi
        R.ebp = (R.pop()) | 0; // 7dab84: pop ebp
        return R.ret(2); // 7dab85: ret 8
      default: throw new Error(`f_7dab30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
