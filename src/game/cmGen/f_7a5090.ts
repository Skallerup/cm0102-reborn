// 0x7a5090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a5090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a5090;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a5090:
        R.push((R.ebp >>> 0)); // 7a5090: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7a5091: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7a5095: push esi
        R.push((R.edi >>> 0)); // 7a5096: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a5097: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a509b: xor ecx, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a509d: xor esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a509f: xor dl, dl
        pc = 0x7a50a1; continue;
      case 0x7a50a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a50a1: mov al, byte ptr [esi + edi]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a50a4: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 7a50a5: cmp al, 0x22
        if (!R.zf) { pc = 0x7a50b1; continue; } // 7a50a7: jne 0x7a50b1
        pc = 0x7a50a9; continue;
      case 0x7a50a9:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7a50a9: test dl, dl
        if (!R.zf) { pc = 0x7a50d5; continue; } // 7a50ab: jne 0x7a50d5
        pc = 0x7a50ad; continue;
      case 0x7a50ad:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a50ad: mov dl, 1
        pc = 0x7a50a1; continue; // 7a50af: jmp 0x7a50a1
      case 0x7a50b1:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 7a50b1: cmp al, 0x20
        if (R.zf) { pc = 0x7a50b9; continue; } // 7a50b3: je 0x7a50b9
        pc = 0x7a50b5; continue;
      case 0x7a50b5:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 7a50b5: cmp al, 0xd
        if (!R.zf) { pc = 0x7a50bd; continue; } // 7a50b7: jne 0x7a50bd
        pc = 0x7a50b9; continue;
      case 0x7a50b9:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a50b9: test ecx, ecx
        if (R.zf) { pc = 0x7a50a1; continue; } // 7a50bb: je 0x7a50a1
        pc = 0x7a50bd; continue;
      case 0x7a50bd:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7a50bd: cmp al, 0xa
        if (!R.zf) { pc = 0x7a50c7; continue; } // 7a50bf: jne 0x7a50c7
        pc = 0x7a50c1; continue;
      case 0x7a50c1:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a50c1: test ecx, ecx
        if (R.zf) { pc = 0x7a50a1; continue; } // 7a50c3: je 0x7a50a1
        pc = 0x7a50c5; continue;
      case 0x7a50c5:
        pc = 0x7a50cb; continue; // 7a50c5: jmp 0x7a50cb
      case 0x7a50c7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a50c7: test al, al
        if (R.zf) { pc = 0x7a50d5; continue; } // 7a50c9: je 0x7a50d5
        pc = 0x7a50cb; continue;
      case 0x7a50cb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7a50cb: test dl, dl
        if (R.zf) { pc = 0x7a50a1; continue; } // 7a50cd: je 0x7a50a1
        pc = 0x7a50cf; continue;
      case 0x7a50cf:
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a50cf: mov byte ptr [ecx + ebp], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7a50d2: inc ecx
        pc = 0x7a50a1; continue; // 7a50d3: jmp 0x7a50a1
      case 0x7a50d5:
        R.eax = (((R.esi + R.edi + 0x1) | 0)) | 0; // 7a50d5: lea eax, [esi + edi + 1]
        R.edi = (R.pop()) | 0; // 7a50d9: pop edi
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, 0x0); // 7a50da: mov byte ptr [ecx + ebp], 0
        R.esi = (R.pop()) | 0; // 7a50de: pop esi
        R.ebp = (R.pop()) | 0; // 7a50df: pop ebp
        return R.ret(0); // 7a50e0: ret 
      default: throw new Error(`f_7a5090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
