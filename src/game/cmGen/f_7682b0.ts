// 0x7682b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7682b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7682b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7682b0:
        R.push((R.esi >>> 0)); // 7682b0: push esi
        R.push((R.edi >>> 0)); // 7682b1: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 7682b2: mov esi, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7682b4: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7682b6: cmp word ptr [esi + 8], di
        R.m.w32(((R.esi) | 0) >>> 0, 0x96da10); // 7682ba: mov dword ptr [esi], 0x96da10
        if (R.cLE) { pc = 0x7682dc; continue; } // 7682c0: jle 0x7682dc
        pc = 0x7682c2; continue;
      case 0x7682c2:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7682c2: mov ecx, dword ptr [esi + 4]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7682c5: movsx eax, di
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 7682c8: mov ecx, dword ptr [ecx + eax*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7682cb: test ecx, ecx
        if (R.zf) { pc = 0x7682d5; continue; } // 7682cd: je 0x7682d5
        pc = 0x7682cf; continue;
      case 0x7682cf:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7682cf: mov edx, dword ptr [ecx]
        R.push(0x1); // 7682d1: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 7682d3: call dword ptr [edx]
        pc = 0x7682d5; continue;
      case 0x7682d5:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7682d5: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 7682d6: cmp di, word ptr [esi + 8]
        if (R.cL) { pc = 0x7682c2; continue; } // 7682da: jl 0x7682c2
        pc = 0x7682dc; continue;
      case 0x7682dc:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7682dc: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7682df: test eax, eax
        if (R.zf) { pc = 0x7682ec; continue; } // 7682e1: je 0x7682ec
        pc = 0x7682e3; continue;
      case 0x7682e3:
        R.push((R.eax >>> 0)); // 7682e3: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7682e4: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7682e9: add esp, 4
        pc = 0x7682ec; continue;
      case 0x7682ec:
        R.esi = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 7682ec: mov esi, dword ptr [esi + 0xa]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7682ef: test esi, esi
        if (R.zf) { pc = 0x768303; continue; } // 7682f1: je 0x768303
        pc = 0x7682f3; continue;
      case 0x7682f3:
        R.ecx = ((R.esi >>> 0)) | 0; // 7682f3: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 7682f5: call 0x58e330
        R.push((R.esi >>> 0)); // 7682fa: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7682fb: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 768300: add esp, 4
        pc = 0x768303; continue;
      case 0x768303:
        R.edi = (R.pop()) | 0; // 768303: pop edi
        R.esi = (R.pop()) | 0; // 768304: pop esi
        return R.ret(0); // 768305: ret 
      default: throw new Error(`f_7682b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
