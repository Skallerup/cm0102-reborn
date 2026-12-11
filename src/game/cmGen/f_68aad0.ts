// 0x68aad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68aad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68aad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68aad0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68aad0: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 68aad4: push ebx
        R.push((R.esi >>> 0)); // 68aad5: push esi
        R.push((R.edi >>> 0)); // 68aad6: push edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68aad7: mov dl, byte ptr [eax + 0x43]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68aada: mov bl, byte ptr [eax + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68aadd: cmp dl, bl
        R.esi = ((R.ecx >>> 0)) | 0; // 68aadf: mov esi, ecx
        if (R.zf) { pc = 0x68ab07; continue; } // 68aae1: je 0x68ab07
        pc = 0x68aae3; continue;
      case 0x68aae3:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68aae3: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 68aae7: mov edi, dword ptr [eax + 0x1c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 68aaea: cmp ecx, edi
        if (!R.zf) { pc = 0x68aaf2; continue; } // 68aaec: jne 0x68aaf2
        pc = 0x68aaee; continue;
      case 0x68aaee:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68aaee: cmp dl, bl
        if (!R.cLE) { pc = 0x68aafb; continue; } // 68aaf0: jg 0x68aafb
        pc = 0x68aaf2; continue;
      case 0x68aaf2:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x20) | 0) >>> 0), 32); // 68aaf2: cmp ecx, dword ptr [eax + 0x20]
        if (!R.zf) { pc = 0x68ab51; continue; } // 68aaf5: jne 0x68ab51
        pc = 0x68aaf7; continue;
      case 0x68aaf7:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68aaf7: cmp dl, bl
        if (!R.cL) { pc = 0x68ab51; continue; } // 68aaf9: jge 0x68ab51
        pc = 0x68aafb; continue;
      case 0x68aafb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68aafb: mov al, byte ptr [esi + 0xc2]
        R.edi = (R.pop()) | 0; // 68ab01: pop edi
        R.esi = (R.pop()) | 0; // 68ab02: pop esi
        R.ebx = (R.pop()) | 0; // 68ab03: pop ebx
        return R.ret(2); // 68ab04: ret 8
      case 0x68ab07:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xab) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68ab07: mov cx, word ptr [esi + 0xab]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 68ab0e: test cl, 2
        if (R.zf) { pc = 0x68ab2a; continue; } // 68ab11: je 0x68ab2a
        pc = 0x68ab13; continue;
      case 0x68ab13:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ab13: mov dl, byte ptr [eax + 0x47]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ab16: mov bl, byte ptr [eax + 0x48]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68ab19: cmp dl, bl
        if (R.zf) { pc = 0x68ab2a; continue; } // 68ab1b: je 0x68ab2a
        pc = 0x68ab1d; continue;
      case 0x68ab1d:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68ab1d: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 68ab21: mov edi, dword ptr [eax + 0x1c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 68ab24: cmp ecx, edi
        if (!R.zf) { pc = 0x68aaf2; continue; } // 68ab26: jne 0x68aaf2
        pc = 0x68ab28; continue;
      case 0x68ab28:
        pc = 0x68aaee; continue; // 68ab28: jmp 0x68aaee
      case 0x68ab2a:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x21, 8); // 68ab2a: test cl, 0x21
        if (R.zf) { pc = 0x68ab59; continue; } // 68ab2d: je 0x68ab59
        pc = 0x68ab2f; continue;
      case 0x68ab2f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ab2f: mov dl, byte ptr [eax + 0x49]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ab32: mov bl, byte ptr [eax + 0x4a]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68ab35: cmp dl, bl
        if (R.zf) { pc = 0x68ab59; continue; } // 68ab37: je 0x68ab59
        pc = 0x68ab39; continue;
      case 0x68ab39:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68ab39: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 68ab3d: mov edi, dword ptr [eax + 0x1c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 68ab40: cmp ecx, edi
        if (!R.zf) { pc = 0x68ab48; continue; } // 68ab42: jne 0x68ab48
        pc = 0x68ab44; continue;
      case 0x68ab44:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68ab44: cmp dl, bl
        if (!R.cLE) { pc = 0x68ab59; continue; } // 68ab46: jg 0x68ab59
        pc = 0x68ab48; continue;
      case 0x68ab48:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x20) | 0) >>> 0), 32); // 68ab48: cmp ecx, dword ptr [eax + 0x20]
        if (!R.zf) { pc = 0x68ab51; continue; } // 68ab4b: jne 0x68ab51
        pc = 0x68ab4d; continue;
      case 0x68ab4d:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 68ab4d: cmp dl, bl
        if (R.cL) { pc = 0x68ab59; continue; } // 68ab4f: jl 0x68ab59
        pc = 0x68ab51; continue;
      case 0x68ab51:
        R.edi = (R.pop()) | 0; // 68ab51: pop edi
        R.esi = (R.pop()) | 0; // 68ab52: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68ab53: xor al, al
        R.ebx = (R.pop()) | 0; // 68ab55: pop ebx
        return R.ret(2); // 68ab56: ret 8
      case 0x68ab59:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ab59: mov al, byte ptr [esi + 0xc3]
        R.edi = (R.pop()) | 0; // 68ab5f: pop edi
        R.esi = (R.pop()) | 0; // 68ab60: pop esi
        R.ebx = (R.pop()) | 0; // 68ab61: pop ebx
        return R.ret(2); // 68ab62: ret 8
      default: throw new Error(`f_68aad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
