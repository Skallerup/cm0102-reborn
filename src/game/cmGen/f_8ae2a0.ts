// 0x8ae2a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c34=0, 944c3a=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ae2a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ae2a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8ae2a0:
        R.push((R.ebx >>> 0)); // 8ae2a0: push ebx
        R.push((R.esi >>> 0)); // 8ae2a1: push esi
        R.push((R.edi >>> 0)); // 8ae2a2: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 8ae2a3: mov ebx, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8ae2a5: xor edi, edi
        R.sub(R.m.u16(((R.ebx + 0x4) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 8ae2a7: cmp word ptr [ebx + 4], di
        if (R.cLE) { pc = 0x8ae2d7; continue; } // 8ae2ab: jle 0x8ae2d7
        pc = 0x8ae2ad; continue;
      case 0x8ae2ad:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8ae2ad: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ae2af: test eax, eax
        if (R.zf) { pc = 0x8ae2d0; continue; } // 8ae2b1: je 0x8ae2d0
        pc = 0x8ae2b3; continue;
      case 0x8ae2b3:
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ae2b3: movsx esi, di
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 8ae2b6: shl esi, 2
        R.eax = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 8ae2b9: mov eax, dword ptr [esi + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae2bc: cmp eax, -1
        if (R.zf) { pc = 0x8ae2d0; continue; } // 8ae2bf: je 0x8ae2d0
        pc = 0x8ae2c1; continue;
      case 0x8ae2c1:
        R.push((R.eax >>> 0)); // 8ae2c1: push eax
        R.call(0x944c3a, { n: 0, thisEcx: false, calleeClean: false }); // 8ae2c2: call 0x944c3a
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8ae2c7: mov eax, dword ptr [ebx]
        R.m.w32(((R.esi + R.eax) | 0) >>> 0, 0xffffffff); // 8ae2c9: mov dword ptr [esi + eax], 0xffffffff
        pc = 0x8ae2d0; continue;
      case 0x8ae2d0:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8ae2d0: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x4) | 0) >>> 0), 16); // 8ae2d1: cmp di, word ptr [ebx + 4]
        if (R.cL) { pc = 0x8ae2ad; continue; } // 8ae2d5: jl 0x8ae2ad
        pc = 0x8ae2d7; continue;
      case 0x8ae2d7:
        R.esi = (((R.ebx + 0x2d8) | 0)) | 0; // 8ae2d7: lea esi, [ebx + 0x2d8]
        R.edi = (0x14) | 0; // 8ae2dd: mov edi, 0x14
        pc = 0x8ae2e2; continue;
      case 0x8ae2e2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ae2e2: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae2e4: cmp eax, -1
        if (R.zf) { pc = 0x8ae2f5; continue; } // 8ae2e7: je 0x8ae2f5
        pc = 0x8ae2e9; continue;
      case 0x8ae2e9:
        R.push((R.eax >>> 0)); // 8ae2e9: push eax
        R.call(0x944c3a, { n: 0, thisEcx: false, calleeClean: false }); // 8ae2ea: call 0x944c3a
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 8ae2ef: mov dword ptr [esi], 0xffffffff
        pc = 0x8ae2f5; continue;
      case 0x8ae2f5:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8ae2f5: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8ae2f8: dec edi
        if (!R.zf) { pc = 0x8ae2e2; continue; } // 8ae2f9: jne 0x8ae2e2
        pc = 0x8ae2fb; continue;
      case 0x8ae2fb:
        R.esi = (((R.ebx + 0x288) | 0)) | 0; // 8ae2fb: lea esi, [ebx + 0x288]
        R.edi = (0x14) | 0; // 8ae301: mov edi, 0x14
        pc = 0x8ae306; continue;
      case 0x8ae306:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ae306: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae308: cmp eax, -1
        if (R.zf) { pc = 0x8ae319; continue; } // 8ae30b: je 0x8ae319
        pc = 0x8ae30d; continue;
      case 0x8ae30d:
        R.push((R.eax >>> 0)); // 8ae30d: push eax
        R.call(0x944c3a, { n: 0, thisEcx: false, calleeClean: false }); // 8ae30e: call 0x944c3a
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 8ae313: mov dword ptr [esi], 0xffffffff
        pc = 0x8ae319; continue;
      case 0x8ae319:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8ae319: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8ae31c: dec edi
        if (!R.zf) { pc = 0x8ae306; continue; } // 8ae31d: jne 0x8ae306
        pc = 0x8ae31f; continue;
      case 0x8ae31f:
        R.eax = (R.m.u32(((R.ebx + 0x4b6) | 0) >>> 0)) | 0; // 8ae31f: mov eax, dword ptr [ebx + 0x4b6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ae325: test eax, eax
        if (R.zf) { pc = 0x8ae338; continue; } // 8ae327: je 0x8ae338
        pc = 0x8ae329; continue;
      case 0x8ae329:
        R.call(0x944c34, { n: 0, thisEcx: false, calleeClean: false }); // 8ae329: call 0x944c34
        R.m.w32(((R.ebx + 0x4b6) | 0) >>> 0, 0x0); // 8ae32e: mov dword ptr [ebx + 0x4b6], 0
        pc = 0x8ae338; continue;
      case 0x8ae338:
        R.edi = (R.pop()) | 0; // 8ae338: pop edi
        R.esi = (R.pop()) | 0; // 8ae339: pop esi
        R.ebx = (R.pop()) | 0; // 8ae33a: pop ebx
        return R.ret(0); // 8ae33b: ret 
      default: throw new Error(`f_8ae2a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
