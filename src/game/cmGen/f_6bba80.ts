// 0x6bba80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bba80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bba80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bba80:
        R.push((R.ebx >>> 0)); // 6bba80: push ebx
        R.push((R.esi >>> 0)); // 6bba81: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bba82: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6bba84: xor ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bba86: mov dl, byte ptr [esi + 0x475a]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bba8c: cmp dl, bl
        if (R.zf) { pc = 0x6bbb49; continue; } // 6bba8e: je 0x6bbb49
        pc = 0x6bba94; continue;
      case 0x6bba94:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bba94: mov eax, dword ptr [esi + 0x4761]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6bba9a: cmp eax, ebx
        if (R.zf) { pc = 0x6bbb49; continue; } // 6bba9c: je 0x6bbb49
        pc = 0x6bbaa2; continue;
      case 0x6bbaa2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbaa2: mov al, byte ptr [eax + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bbaa5: cmp al, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbaa7: sete cl
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bbaaa: cmp cl, 0xff
        if (R.cLE) { pc = 0x6bbb49; continue; } // 6bbaad: jle 0x6bbb49
        pc = 0x6bbab3; continue;
      case 0x6bbab3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbab3: mov cl, byte ptr [esi + 0x8eae]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bbab9: cmp al, cl
        if (R.zf) { pc = 0x6bbb4e; continue; } // 6bbabb: je 0x6bbb4e
        pc = 0x6bbac1; continue;
      case 0x6bbac1:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6bbac1: cmp dl, 8
        if (R.zf) { pc = 0x6bbafb; continue; } // 6bbac4: je 0x6bbafb
        pc = 0x6bbac6; continue;
      case 0x6bbac6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbac6: mov dl, byte ptr [esi + 0x475c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbacc: mov al, byte ptr [esi + 0x475b]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bbad2: cmp cl, bl
        if (!R.zf) { pc = 0x6bbaea; continue; } // 6bbad4: jne 0x6bbaea
        pc = 0x6bbad6; continue;
      case 0x6bbad6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bbad6: cmp al, 2
        if (R.cL) { pc = 0x6bbafb; continue; } // 6bbad8: jl 0x6bbafb
        pc = 0x6bbada; continue;
      case 0x6bbada:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bbada: cmp al, 6
        if (!R.cLE) { pc = 0x6bbafb; continue; } // 6bbadc: jg 0x6bbafb
        pc = 0x6bbade; continue;
      case 0x6bbade:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6bbade: cmp dl, 0xa
        if (R.cL) { pc = 0x6bbafb; continue; } // 6bbae1: jl 0x6bbafb
        pc = 0x6bbae3; continue;
      case 0x6bbae3:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6bbae3: cmp dl, 0xb
        if (R.cLE) { pc = 0x6bbb4e; continue; } // 6bbae6: jle 0x6bbb4e
        pc = 0x6bbae8; continue;
      case 0x6bbae8:
        pc = 0x6bbafb; continue; // 6bbae8: jmp 0x6bbafb
      case 0x6bbaea:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bbaea: cmp al, 2
        if (R.cL) { pc = 0x6bbafb; continue; } // 6bbaec: jl 0x6bbafb
        pc = 0x6bbaee; continue;
      case 0x6bbaee:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bbaee: cmp al, 6
        if (!R.cLE) { pc = 0x6bbafb; continue; } // 6bbaf0: jg 0x6bbafb
        pc = 0x6bbaf2; continue;
      case 0x6bbaf2:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bbaf2: cmp dl, bl
        if (R.cL) { pc = 0x6bbafb; continue; } // 6bbaf4: jl 0x6bbafb
        pc = 0x6bbaf6; continue;
      case 0x6bbaf6:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6bbaf6: cmp dl, 1
        if (R.cLE) { pc = 0x6bbb4e; continue; } // 6bbaf9: jle 0x6bbb4e
        pc = 0x6bbafb; continue;
      case 0x6bbafb:
        R.push(0xc8); // 6bbafb: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbb00: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bbb05: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbb08: test eax, eax
        if (R.zf) { pc = 0x6bbb4e; continue; } // 6bbb0a: je 0x6bbb4e
        pc = 0x6bbb0c; continue;
      case 0x6bbb0c:
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, 0xffff); // 6bbb0c: mov word ptr [esi + 0x475f], 0xffff
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.ebx >>> 0)); // 6bbb15: mov dword ptr [esi + 0x4761], ebx
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.ebx >>> 0)); // 6bbb1b: mov dword ptr [esi + 0x4765], ebx
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bbb21: mov byte ptr [esi + 0x4769], bl
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bbb27: mov byte ptr [esi + 0x475a], bl
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, 0xff); // 6bbb2d: mov byte ptr [esi + 0x475b], 0xff
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, 0xff); // 6bbb34: mov byte ptr [esi + 0x475c], 0xff
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, 0xff); // 6bbb3b: mov byte ptr [esi + 0x475d], 0xff
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, 0xff); // 6bbb42: mov byte ptr [esi + 0x475e], 0xff
        pc = 0x6bbb49; continue;
      case 0x6bbb49:
        R.esi = (R.pop()) | 0; // 6bbb49: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bbb4a: mov al, 1
        R.ebx = (R.pop()) | 0; // 6bbb4c: pop ebx
        return R.ret(0); // 6bbb4d: ret 
      case 0x6bbb4e:
        R.esi = (R.pop()) | 0; // 6bbb4e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6bbb4f: mov al, 2
        R.ebx = (R.pop()) | 0; // 6bbb51: pop ebx
        return R.ret(0); // 6bbb52: ret 
      default: throw new Error(`f_6bba80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
