// 0x9488e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9488e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9488e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9488e0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9488e0: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & 0x3, 32); // 9488e4: test ecx, 3
        if (R.zf) { pc = 0x948900; continue; } // 9488ea: je 0x948900
        pc = 0x9488ec; continue;
      case 0x9488ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9488ec: mov al, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 9488ee: inc ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9488ef: test al, al
        if (R.zf) { pc = 0x948933; continue; } // 9488f1: je 0x948933
        pc = 0x9488f3; continue;
      case 0x9488f3:
        R.logic((R.ecx >>> 0) & 0x3, 32); // 9488f3: test ecx, 3
        if (!R.zf) { pc = 0x9488ec; continue; } // 9488f9: jne 0x9488ec
        pc = 0x9488fb; continue;
      case 0x9488fb:
        R.eax = (R.add((R.eax >>> 0), 0x0, 32)) | 0; // 9488fb: add eax, 0
        pc = 0x948900; continue;
      case 0x948900:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 948900: mov eax, dword ptr [ecx]
        R.edx = (0x7efefeff) | 0; // 948902: mov edx, 0x7efefeff
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 948907: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ 0xffffffff, 32)) | 0; // 948909: xor eax, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94890c: xor eax, edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 94890e: add ecx, 4
        R.logic((R.eax >>> 0) & 0x81010100, 32); // 948911: test eax, 0x81010100
        if (R.zf) { pc = 0x948900; continue; } // 948916: je 0x948900
        pc = 0x948918; continue;
      case 0x948918:
        R.eax = (R.m.u32(((R.ecx + -0x4) | 0) >>> 0)) | 0; // 948918: mov eax, dword ptr [ecx - 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94891b: test al, al
        if (R.zf) { pc = 0x948951; continue; } // 94891d: je 0x948951
        pc = 0x94891f; continue;
      case 0x94891f:
        R.logic(((R.eax >>> 8) & 0xff) & ((R.eax >>> 8) & 0xff), 8); // 94891f: test ah, ah
        if (R.zf) { pc = 0x948947; continue; } // 948921: je 0x948947
        pc = 0x948923; continue;
      case 0x948923:
        R.logic((R.eax >>> 0) & 0xff0000, 32); // 948923: test eax, 0xff0000
        if (R.zf) { pc = 0x94893d; continue; } // 948928: je 0x94893d
        pc = 0x94892a; continue;
      case 0x94892a:
        R.logic((R.eax >>> 0) & 0xff000000, 32); // 94892a: test eax, 0xff000000
        if (R.zf) { pc = 0x948933; continue; } // 94892f: je 0x948933
        pc = 0x948931; continue;
      case 0x948931:
        pc = 0x948900; continue; // 948931: jmp 0x948900
      case 0x948933:
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 948933: lea eax, [ecx - 1]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948936: mov ecx, dword ptr [esp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94893a: sub eax, ecx
        return R.ret(0); // 94893c: ret 
      case 0x94893d:
        R.eax = (((R.ecx + -0x2) | 0)) | 0; // 94893d: lea eax, [ecx - 2]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948940: mov ecx, dword ptr [esp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 948944: sub eax, ecx
        return R.ret(0); // 948946: ret 
      case 0x948947:
        R.eax = (((R.ecx + -0x3) | 0)) | 0; // 948947: lea eax, [ecx - 3]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94894a: mov ecx, dword ptr [esp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94894e: sub eax, ecx
        return R.ret(0); // 948950: ret 
      case 0x948951:
        R.eax = (((R.ecx + -0x4) | 0)) | 0; // 948951: lea eax, [ecx - 4]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948954: mov ecx, dword ptr [esp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 948958: sub eax, ecx
        return R.ret(0); // 94895a: ret 
      default: throw new Error(`f_9488e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
