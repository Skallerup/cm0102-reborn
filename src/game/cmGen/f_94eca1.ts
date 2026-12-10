// 0x94eca1 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94eca1(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94eca1;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94eca1:
        R.push((R.ebp >>> 0)); // 94eca1: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94eca2: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94eca4: mov eax, dword ptr [ebp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94eca7: test eax, eax
        if (!R.zf) { pc = 0x94ecad; continue; } // 94eca9: jne 0x94ecad
        pc = 0x94ecab; continue;
      case 0x94ecab:
        R.ebp = (R.pop()) | 0; // 94ecab: pop ebp
        return R.ret(0); // 94ecac: ret 
      case 0x94ecad:
        R.sub(R.m.u32(((0xde3048) | 0) >>> 0), 0x0, 32); // 94ecad: cmp dword ptr [0xde3048], 0
        if (!R.zf) { pc = 0x94ecc8; continue; } // 94ecb4: jne 0x94ecc8
        pc = 0x94ecb6; continue;
      case 0x94ecb6:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 94ecb6: mov cx, word ptr [ebp + 0xc]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xff, 16); // 94ecba: cmp cx, 0xff
        if (!R.cBE) { pc = 0x94ecfa; continue; } // 94ecbf: ja 0x94ecfa
        pc = 0x94ecc1; continue;
      case 0x94ecc1:
        R.push(0x1); // 94ecc1: push 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94ecc3: mov byte ptr [eax], cl
        R.eax = (R.pop()) | 0; // 94ecc5: pop eax
        R.ebp = (R.pop()) | 0; // 94ecc6: pop ebp
        return R.ret(0); // 94ecc7: ret 
      case 0x94ecc8:
        R.ecx = (((R.ebp + 0x8) | 0)) | 0; // 94ecc8: lea ecx, [ebp + 8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + 0x8) | 0) >>> 0) & 0x0, 32)); // 94eccb: and dword ptr [ebp + 8], 0
        R.push((R.ecx >>> 0)); // 94eccf: push ecx
        R.push(0x0); // 94ecd0: push 0
        R.push(R.m.u32(((0xad91dc) | 0) >>> 0)); // 94ecd2: push dword ptr [0xad91dc]
        R.push((R.eax >>> 0)); // 94ecd8: push eax
        R.eax = (((R.ebp + 0xc) | 0)) | 0; // 94ecd9: lea eax, [ebp + 0xc]
        R.push(0x1); // 94ecdc: push 1
        R.push((R.eax >>> 0)); // 94ecde: push eax
        R.push(0x220); // 94ecdf: push 0x220
        R.push(R.m.u32(((0xde3058) | 0) >>> 0)); // 94ece4: push dword ptr [0xde3058]
        R.api('kernel32.dll!WideCharToMultiByte'); // 94ecea: call dword ptr [0x9670d8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94ecf0: test eax, eax
        if (R.zf) { pc = 0x94ecfa; continue; } // 94ecf2: je 0x94ecfa
        pc = 0x94ecf4; continue;
      case 0x94ecf4:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x0, 32); // 94ecf4: cmp dword ptr [ebp + 8], 0
        if (R.zf) { pc = 0x94ed07; continue; } // 94ecf8: je 0x94ed07
        pc = 0x94ecfa; continue;
      case 0x94ecfa:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x2a); // 94ecfa: mov dword ptr [0xde2f8c], 0x2a
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94ed04: or eax, 0xffffffff
        pc = 0x94ed07; continue;
      case 0x94ed07:
        R.ebp = (R.pop()) | 0; // 94ed07: pop ebp
        return R.ret(0); // 94ed08: ret 
      default: throw new Error(`f_94eca1: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
