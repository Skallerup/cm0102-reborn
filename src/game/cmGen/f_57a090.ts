// 0x57a090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4a30=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x57a090:
        R.push((R.ebx >>> 0)); // 57a090: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 57a091: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 57a095: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 57a096: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 57a09a: mov eax, dword ptr [ebx + 0x14]
        R.push((R.edi >>> 0)); // 57a09d: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a09e: test eax, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 57a0a0: mov edi, ecx
        if (R.zf) { pc = 0x57a0ed; continue; } // 57a0a2: je 0x57a0ed
        pc = 0x57a0a4; continue;
      case 0x57a0a4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57a0a4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf74c) | 0) >>> 0)) | 0; // 57a0a6: mov ecx, dword ptr [0x9cf74c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 57a0ac: cmp eax, ecx
        if (R.zf) { pc = 0x57a0b8; continue; } // 57a0ae: je 0x57a0b8
        pc = 0x57a0b0; continue;
      case 0x57a0b0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf750) | 0) >>> 0), 32); // 57a0b0: cmp eax, dword ptr [0x9cf750]
        if (!R.zf) { pc = 0x57a0ed; continue; } // 57a0b6: jne 0x57a0ed
        pc = 0x57a0b8; continue;
      case 0x57a0b8:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 57a0b8: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 57a0bb: test ecx, ecx
        if (R.zf) { pc = 0x57a0ed; continue; } // 57a0bd: je 0x57a0ed
        pc = 0x57a0bf; continue;
      case 0x57a0bf:
        R.push((R.ecx >>> 0)); // 57a0bf: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 57a0c0: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 57a0c6: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 57a0c9: mov ecx, dword ptr [edx + 8]
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 57a0cc: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a0d1: test eax, eax
        if (R.zf) { pc = 0x57a0ed; continue; } // 57a0d3: je 0x57a0ed
        pc = 0x57a0d5; continue;
      case 0x57a0d5:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 57a0d5: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 57a0d8: test ecx, ecx
        if (R.zf) { pc = 0x57a0ed; continue; } // 57a0da: je 0x57a0ed
        pc = 0x57a0dc; continue;
      case 0x57a0dc:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 57a0dc: mov eax, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57a0df: mov edx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 57a0e1: cmp eax, edx
        if (R.zf) { pc = 0x57a0ed; continue; } // 57a0e3: je 0x57a0ed
        pc = 0x57a0e5; continue;
      case 0x57a0e5:
        R.edi = (R.pop()) | 0; // 57a0e5: pop edi
        R.esi = (R.pop()) | 0; // 57a0e6: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 57a0e7: mov al, 1
        R.ebx = (R.pop()) | 0; // 57a0e9: pop ebx
        return R.ret(2); // 57a0ea: ret 8
      case 0x57a0ed:
        R.push((R.ebx >>> 0)); // 57a0ed: push ebx
        R.push((R.esi >>> 0)); // 57a0ee: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 57a0ef: mov ecx, edi
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 57a0f1: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 57a0f6: pop edi
        R.esi = (R.pop()) | 0; // 57a0f7: pop esi
        R.ebx = (R.pop()) | 0; // 57a0f8: pop ebx
        return R.ret(2); // 57a0f9: ret 8
      default: throw new Error(`f_57a090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
