// 0x6bab90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bab90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bab90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bab90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bab90: mov al, byte ptr [ecx + 0x475a]
        R.push((R.ebx >>> 0)); // 6bab96: push ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bab97: test al, al
        if (R.zf) { pc = 0x6babb1; continue; } // 6bab99: je 0x6babb1
        pc = 0x6bab9b; continue;
      case 0x6bab9b:
        R.eax = (R.m.u32(((R.ecx + 0x4761) | 0) >>> 0)) | 0; // 6bab9b: mov eax, dword ptr [ecx + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baba1: test eax, eax
        if (R.zf) { pc = 0x6babb1; continue; } // 6baba3: je 0x6babb1
        pc = 0x6baba5; continue;
      case 0x6baba5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baba5: mov dl, byte ptr [eax + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6baba8: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6babaa: sete al
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6babad: cmp al, 0xff
        if (!R.zf) { pc = 0x6babb5; continue; } // 6babaf: jne 0x6babb5
        pc = 0x6babb1; continue;
      case 0x6babb1:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6babb1: xor al, al
        R.ebx = (R.pop()) | 0; // 6babb3: pop ebx
        return R.ret(0); // 6babb4: ret 
      case 0x6babb5:
        if (R.cLE) { pc = 0x6bac31; continue; } // 6babb5: jle 0x6bac31
        pc = 0x6babb7; continue;
      case 0x6babb7:
        R.eax = (R.m.u32(((R.ecx + 0xf582) | 0) >>> 0)) | 0; // 6babb7: mov eax, dword ptr [ecx + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6babbd: test eax, eax
        if (R.zf) { pc = 0x6bac31; continue; } // 6babbf: je 0x6bac31
        pc = 0x6babc1; continue;
      case 0x6babc1:
        R.eax = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6babc1: movsx eax, byte ptr [eax + 0x27]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6babc5: xor ebx, ebx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6babc7: test dl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6babc9: sete bl
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6babcc: cmp eax, ebx
        if (!R.zf) { pc = 0x6bac31; continue; } // 6babce: jne 0x6bac31
        pc = 0x6babd0; continue;
      case 0x6babd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6babd0: mov al, byte ptr [ecx + 0x8ea8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6babd6: mov bl, byte ptr [ecx + 0x475c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6babdc: cmp al, bl
        if (R.cLE) { pc = 0x6babe7; continue; } // 6babde: jle 0x6babe7
        pc = 0x6babe0; continue;
      case 0x6babe0:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6babe0: cmp dl, 1
        if (R.zf) { pc = 0x6babf1; continue; } // 6babe3: je 0x6babf1
        pc = 0x6babe5; continue;
      case 0x6babe5:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6babe5: cmp al, bl
        pc = 0x6babe7; continue;
      case 0x6babe7:
        if (!R.cL) { pc = 0x6bac31; continue; } // 6babe7: jge 0x6bac31
        pc = 0x6babe9; continue;
      case 0x6babe9:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6babe9: xor ebx, ebx
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6babeb: cmp dl, bl
        if (!R.zf) { pc = 0x6bac31; continue; } // 6babed: jne 0x6bac31
        pc = 0x6babef; continue;
      case 0x6babef:
        pc = 0x6babf3; continue; // 6babef: jmp 0x6babf3
      case 0x6babf1:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6babf1: xor ebx, ebx
        pc = 0x6babf3; continue;
      case 0x6babf3:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6babf3: or eax, 0xffffffff
        R.m.w32(((R.ecx + 0x4761) | 0) >>> 0, (R.ebx >>> 0)); // 6babf6: mov dword ptr [ecx + 0x4761], ebx
        R.m.w16(((R.ecx + 0x475f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6babfc: mov word ptr [ecx + 0x475f], ax
        R.m.w32(((R.ecx + 0x4765) | 0) >>> 0, (R.ebx >>> 0)); // 6bac03: mov dword ptr [ecx + 0x4765], ebx
        R.m.w8(((R.ecx + 0x4769) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bac09: mov byte ptr [ecx + 0x4769], bl
        R.m.w8(((R.ecx + 0x475a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bac0f: mov byte ptr [ecx + 0x475a], bl
        R.m.w8(((R.ecx + 0x475b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bac15: mov byte ptr [ecx + 0x475b], al
        R.m.w8(((R.ecx + 0x475c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bac1b: mov byte ptr [ecx + 0x475c], al
        R.m.w8(((R.ecx + 0x475d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bac21: mov byte ptr [ecx + 0x475d], al
        R.m.w8(((R.ecx + 0x475e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bac27: mov byte ptr [ecx + 0x475e], al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bac2d: xor al, al
        R.ebx = (R.pop()) | 0; // 6bac2f: pop ebx
        return R.ret(0); // 6bac30: ret 
      case 0x6bac31:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bac31: mov al, 1
        R.ebx = (R.pop()) | 0; // 6bac33: pop ebx
        return R.ret(0); // 6bac34: ret 
      default: throw new Error(`f_6bab90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
