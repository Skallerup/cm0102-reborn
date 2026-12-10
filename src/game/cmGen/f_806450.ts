// 0x806450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_806450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x806450;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x806450:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 806450: xor eax, eax
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, 0x10); // 806452: mov dword ptr [ecx + 8], 0x10
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, 0x800000); // 806459: mov dword ptr [ecx + 0x10], 0x800000
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 806460: mov dword ptr [ecx + 0xc], eax
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 806463: mov dword ptr [ecx + 0x14], eax
        R.push((R.ebx >>> 0)); // 806466: push ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 806467: or eax, 0xffffffff
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 80646a: mov bl, 1
        R.m.w32(((R.ecx) | 0) >>> 0, 0x14140081); // 80646c: mov dword ptr [ecx], 0x14140081
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 806472: mov dword ptr [ecx + 0x18], eax
        R.m.w8(((R.ecx + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 806475: mov byte ptr [ecx + 0x1c], al
        R.m.w32(((R.ecx + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 806478: mov dword ptr [ecx + 0x1e], eax
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 80647b: mov byte ptr [ecx + 0x22], al
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, 0x44aaa884); // 80647e: mov dword ptr [ecx + 4], 0x44aaa884
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 806485: mov byte ptr [ecx + 0x1d], bl
        R.m.w8(((R.ecx + 0x23) | 0) >>> 0, 0x0); // 806488: mov byte ptr [ecx + 0x23], 0
        R.m.w8(((R.ecx + 0x24) | 0) >>> 0, 0x5); // 80648c: mov byte ptr [ecx + 0x24], 5
        R.eax = (((R.ecx + 0x44) | 0)) | 0; // 806490: lea eax, [ecx + 0x44]
        R.edx = (0x1f) | 0; // 806493: mov edx, 0x1f
        pc = 0x806498; continue;
      case 0x806498:
        R.m.w8(((R.eax + -0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 806498: mov byte ptr [eax - 0x1f], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 80649b: mov byte ptr [eax], 0x14
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 80649e: inc eax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 80649f: dec edx
        if (!R.zf) { pc = 0x806498; continue; } // 8064a0: jne 0x806498
        pc = 0x8064a2; continue;
      case 0x8064a2:
        R.m.w8(((R.ecx + 0x63) | 0) >>> 0, 0x0); // 8064a2: mov byte ptr [ecx + 0x63], 0
        R.m.w8(((R.ecx + 0x64) | 0) >>> 0, 0x0); // 8064a6: mov byte ptr [ecx + 0x64], 0
        R.eax = (((R.ecx + 0x71) | 0)) | 0; // 8064aa: lea eax, [ecx + 0x71]
        R.edx = (0xc) | 0; // 8064ad: mov edx, 0xc
        pc = 0x8064b2; continue;
      case 0x8064b2:
        R.m.w8(((R.eax + -0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8064b2: mov byte ptr [eax - 0xc], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x14); // 8064b5: mov byte ptr [eax], 0x14
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8064b8: inc eax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8064b9: dec edx
        if (!R.zf) { pc = 0x8064b2; continue; } // 8064ba: jne 0x8064b2
        pc = 0x8064bc; continue;
      case 0x8064bc:
        R.m.w8(((R.ecx + 0x7d) | 0) >>> 0, 0x0); // 8064bc: mov byte ptr [ecx + 0x7d], 0
        R.m.w8(((R.ecx + 0x7e) | 0) >>> 0, 0x0); // 8064c0: mov byte ptr [ecx + 0x7e], 0
        R.m.w8(((R.ecx + 0x7f) | 0) >>> 0, 0x0); // 8064c4: mov byte ptr [ecx + 0x7f], 0
        R.ebx = (R.pop()) | 0; // 8064c8: pop ebx
        return R.ret(0); // 8064c9: ret 
      default: throw new Error(`f_806450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
