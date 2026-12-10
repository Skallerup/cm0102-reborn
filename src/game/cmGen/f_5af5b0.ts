// 0x5af5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af5b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af5b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5af5b0: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 5af5b4: push ebx
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5af5b5: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af5b8: test eax, eax
        if (R.zf) { pc = 0x5af60f; continue; } // 5af5ba: je 0x5af60f
        pc = 0x5af5bc; continue;
      case 0x5af5bc:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5af5bc: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5af5be: mov eax, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5af5c3: cmp ecx, eax
        if (!R.zf) { pc = 0x5af5ce; continue; } // 5af5c5: jne 0x5af5ce
        pc = 0x5af5c7; continue;
      case 0x5af5c7:
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 5af5c7: mov eax, dword ptr [0x9cf510]
        pc = 0x5af5d6; continue; // 5af5cc: jmp 0x5af5d6
      case 0x5af5ce:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 5af5ce: cmp ecx, dword ptr [0x9cf510]
        if (!R.zf) { pc = 0x5af60f; continue; } // 5af5d4: jne 0x5af60f
        pc = 0x5af5d6; continue;
      case 0x5af5d6:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5af5d6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5af5dc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5af5df: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5af5e2: add ecx, eax
        R.edx = (((R.edx + R.ecx * 2) | 0)) | 0; // 5af5e4: lea edx, [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5af5e7: xor cl, cl
        pc = 0x5af5e9; continue;
      case 0x5af5e9:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5af5e9: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5af5ec: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 5af5ef: mov eax, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af5f6: test eax, eax
        if (R.zf) { pc = 0x5af608; continue; } // 5af5f8: je 0x5af608
        pc = 0x5af5fa; continue;
      case 0x5af5fa:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af5fa: mov bl, byte ptr [eax + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5af600: test bl, bl
        if (R.zf) { pc = 0x5af608; continue; } // 5af602: je 0x5af608
        pc = 0x5af604; continue;
      case 0x5af604:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5af604: cmp eax, edx
        if (R.zf) { pc = 0x5af613; continue; } // 5af606: je 0x5af613
        pc = 0x5af608; continue;
      case 0x5af608:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5af608: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 5af60a: cmp cl, 0x23
        if (R.cL) { pc = 0x5af5e9; continue; } // 5af60d: jl 0x5af5e9
        pc = 0x5af60f; continue;
      case 0x5af60f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5af60f: or al, 0xff
        R.ebx = (R.pop()) | 0; // 5af611: pop ebx
        return R.ret(0); // 5af612: ret 
      case 0x5af613:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5af613: movsx eax, cl
        R.ebx = (R.pop()) | 0; // 5af616: pop ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5af617: lea ecx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx * 8 + 0xb63d74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af61a: mov al, byte ptr [ecx*8 + 0xb63d74]
        return R.ret(0); // 5af621: ret 
      default: throw new Error(`f_5af5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
