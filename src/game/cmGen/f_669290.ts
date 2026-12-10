// 0x669290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669290:
        R.push((R.esi >>> 0)); // 669290: push esi
        R.push((R.edi >>> 0)); // 669291: push edi
        R.esi = (0xb63d6c) | 0; // 669292: mov esi, 0xb63d6c
        pc = 0x669297; continue;
      case 0x669297:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 669297: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66929a: test eax, eax
        if (R.zf) { pc = 0x6692e0; continue; } // 66929c: je 0x6692e0
        pc = 0x66929e; continue;
      case 0x66929e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 66929e: mov eax, dword ptr [esi]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6692a0: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6692a2: test eax, eax
        if (R.cLE) { pc = 0x6692c7; continue; } // 6692a4: jle 0x6692c7
        pc = 0x6692a6; continue;
      case 0x6692a6:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6692a6: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 6692a9: mov ecx, dword ptr [eax + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6692ac: test ecx, ecx
        if (R.zf) { pc = 0x6692c0; continue; } // 6692ae: je 0x6692c0
        pc = 0x6692b0; continue;
      case 0x6692b0:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6692b0: mov edx, dword ptr [ecx]
        R.push(0x1); // 6692b2: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 6692b4: call dword ptr [edx]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6692b6: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.eax + R.edi * 4) | 0) >>> 0, 0x0); // 6692b9: mov dword ptr [eax + edi*4], 0
        pc = 0x6692c0; continue;
      case 0x6692c0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6692c0: mov eax, dword ptr [esi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6692c2: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6692c3: cmp edi, eax
        if (R.cL) { pc = 0x6692a6; continue; } // 6692c5: jl 0x6692a6
        pc = 0x6692c7; continue;
      case 0x6692c7:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6692c7: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 6692ca: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6692cb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6692d0: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 6692d3: mov dword ptr [esi + 4], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 6692da: mov dword ptr [esi], 0
        pc = 0x6692e0; continue;
      case 0x6692e0:
        R.esi = (R.add((R.esi >>> 0), 0x48, 32)) | 0; // 6692e0: add esi, 0x48
        R.sub((R.esi >>> 0), 0xb64744, 32); // 6692e3: cmp esi, 0xb64744
        if (R.cL) { pc = 0x669297; continue; } // 6692e9: jl 0x669297
        pc = 0x6692eb; continue;
      case 0x6692eb:
        R.edi = (R.pop()) | 0; // 6692eb: pop edi
        R.esi = (R.pop()) | 0; // 6692ec: pop esi
        return R.ret(0); // 6692ed: ret 
      default: throw new Error(`f_669290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
