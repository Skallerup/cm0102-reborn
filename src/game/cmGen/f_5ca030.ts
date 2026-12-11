// 0x5ca030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ca030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ca030;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ca030:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ca030: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 5ca035: mov edx, dword ptr [0x9cf668]
        R.push((R.ebx >>> 0)); // 5ca03b: push ebx
        R.push((R.ebp >>> 0)); // 5ca03c: push ebp
        R.push((R.esi >>> 0)); // 5ca03d: push esi
        R.esi = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5ca03e: mov esi, dword ptr [0xae2c74]
        R.push((R.edi >>> 0)); // 5ca044: push edi
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 5ca045: mov dword ptr [eax + edx*4], esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ca048: xor esi, esi
        R.eax = (((R.ecx + 0x116) | 0)) | 0; // 5ca04a: lea eax, [ecx + 0x116]
        R.edi = (0x7f) | 0; // 5ca050: mov edi, 0x7f
        pc = 0x5ca055; continue;
      case 0x5ca055:
        R.edx = (R.m.u32(((R.eax + -0x65) | 0) >>> 0)) | 0; // 5ca055: mov edx, dword ptr [eax - 0x65]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ca058: test edx, edx
        if (R.zf) { pc = 0x5ca075; continue; } // 5ca05a: je 0x5ca075
        pc = 0x5ca05c; continue;
      case 0x5ca05c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ca05c: mov edx, dword ptr [eax]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ca05e: test edx, edx
        if (R.zf) { pc = 0x5ca075; continue; } // 5ca060: je 0x5ca075
        pc = 0x5ca062; continue;
      case 0x5ca062:
        R.ebx = (((R.m.u16(((R.ecx + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ca062: movsx ebx, word ptr [ecx + 0xaf]
        R.ebp = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ca069: mov ebp, dword ptr [0xadadfc]
        R.ebx = (R.add((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 5ca06f: add ebx, esi
        R.m.w32(((R.ebp + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 5ca071: mov dword ptr [ebp + ebx*4], edx
        pc = 0x5ca075; continue;
      case 0x5ca075:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5ca075: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 5ca076: add eax, 0x69
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5ca079: dec edi
        if (!R.zf) { pc = 0x5ca055; continue; } // 5ca07a: jne 0x5ca055
        pc = 0x5ca07c; continue;
      case 0x5ca07c:
        R.edi = (R.pop()) | 0; // 5ca07c: pop edi
        R.esi = (R.pop()) | 0; // 5ca07d: pop esi
        R.ebp = (R.pop()) | 0; // 5ca07e: pop ebp
        R.ebx = (R.pop()) | 0; // 5ca07f: pop ebx
        return R.ret(0); // 5ca080: ret 
      default: throw new Error(`f_5ca030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
