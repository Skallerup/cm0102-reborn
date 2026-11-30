// 0x5480f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x5480f0, 0x548100, 0x548107, 0x54810f, 0x548116, 0x54811e, 0x548128, 0x548136, 0x548140, 0x54814c]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
function f_5480f0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 5480f0
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5480f0: mov eax, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 5480f4: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5480f5: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5480f9: test esi, esi
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 5480fb: mov byte ptr [eax], 0
        if (R.zf) { pc = 9; continue; } // 5480fe: je 0x54814c
        pc = 1; continue;
      case 1: // 548100
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 548100: mov ecx, dword ptr [esi + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 548103: test ecx, ecx
        if (R.zf) { pc = 9; continue; } // 548105: je 0x54814c
        pc = 2; continue;
      case 2: // 548107
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 548107: mov edx, dword ptr [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54810b: test edx, edx
        if (R.zf) { pc = 9; continue; } // 54810d: je 0x54814c
        pc = 3; continue;
      case 3: // 54810f
        R.ecx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 54810f: mov ecx, dword ptr [ecx + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 548112: test ecx, ecx
        if (R.zf) { pc = 5; continue; } // 548114: je 0x54811e
        pc = 4; continue;
      case 4: // 548116
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 548116: mov dword ptr [edx], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548118: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 54811a: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 54811c: mov byte ptr [eax], cl
        pc = 5; continue;
      case 5: // 54811e
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 54811e: mov ecx, dword ptr [esi + 0x65]
        R.ecx = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 548121: mov ecx, dword ptr [ecx + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 548124: test ecx, ecx
        if (R.zf) { pc = 7; continue; } // 548126: je 0x548136
        pc = 6; continue;
      case 6: // 548128
        R.push((R.edi >>> 0)); // 548128: push edi
        R.edi = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 548129: movsx edi, byte ptr [eax]
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 54812c: mov dword ptr [edx + edi*4], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54812f: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 548131: inc cl
        R.edi = (R.pop()) | 0; // 548133: pop edi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 548134: mov byte ptr [eax], cl
        pc = 7; continue;
      case 7: // 548136
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 548136: mov ecx, dword ptr [esi + 0x65]
        R.ecx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 548139: mov ecx, dword ptr [ecx + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54813c: test ecx, ecx
        if (R.zf) { pc = 9; continue; } // 54813e: je 0x54814c
        pc = 8; continue;
      case 8: // 548140
        R.esi = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 548140: movsx esi, byte ptr [eax]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 548143: mov dword ptr [edx + esi*4], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548146: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 548148: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 54814a: mov byte ptr [eax], cl
        pc = 9; continue;
      case 9: // 54814c
        R.esi = (R.pop()) | 0; // 54814c: pop esi
        R.rv = R.ret(0); return -1; // 54814d: ret 
      default: return pc;
    }
  }
}
export function f_5480f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 10) throw new Error(`f_5480f0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_5480f0_0(R, pc); break;
      default: throw new Error(`f_5480f0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_5480f0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_5480f0.shared = true;
