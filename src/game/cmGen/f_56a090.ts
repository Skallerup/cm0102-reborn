// 0x56a090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56a090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56a090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x56a090:
        R.push((R.ebx >>> 0)); // 56a090: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 56a091: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 56a095: push esi
        R.push((R.edi >>> 0)); // 56a096: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 56a097: test ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 56a099: mov esi, ecx
        if (R.zf) { pc = 0x56a0ee; continue; } // 56a09b: je 0x56a0ee
        pc = 0x56a09d; continue;
      case 0x56a09d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56a09d: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a0a0: test eax, eax
        if (R.zf) { pc = 0x56a0ee; continue; } // 56a0a2: je 0x56a0ee
        pc = 0x56a0a4; continue;
      case 0x56a0a4:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56a0a4: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 56a0a6: add eax, ecx
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 56a0a8: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x56a0ee; continue; } // 56a0ab: je 0x56a0ee
        pc = 0x56a0ad; continue;
      case 0x56a0ad:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 56a0ad: mov byte ptr [eax], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a0b0: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a0b2: test eax, eax
        if (R.zf) { pc = 0x56a0ee; continue; } // 56a0b4: je 0x56a0ee
        pc = 0x56a0b6; continue;
      case 0x56a0b6:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 56a0b6: mov edx, dword ptr [eax + 2]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56a0b9: xor edi, edi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 56a0bb: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a0be: mov ecx, dword ptr [esi]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 56a0c0: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x56a0ee; continue; } // 56a0c3: jle 0x56a0ee
        pc = 0x56a0c5; continue;
      case 0x56a0c5:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 56a0c5: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a0ca: test eax, eax
        if (R.zf) { pc = 0x56a0ee; continue; } // 56a0cc: je 0x56a0ee
        pc = 0x56a0ce; continue;
      case 0x56a0ce:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56a0ce: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56a0d0: mov edx, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56a0d2: cmp ecx, edx
        if (R.zf) { pc = 0x56a0e6; continue; } // 56a0d4: je 0x56a0e6
        pc = 0x56a0d6; continue;
      case 0x56a0d6:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a0d6: mov ecx, dword ptr [esi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56a0d8: inc edi
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 56a0d9: movsx edx, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56a0dc: cmp edi, edx
        if (R.cL) { pc = 0x56a0c5; continue; } // 56a0de: jl 0x56a0c5
        pc = 0x56a0e0; continue;
      case 0x56a0e0:
        R.edi = (R.pop()) | 0; // 56a0e0: pop edi
        R.esi = (R.pop()) | 0; // 56a0e1: pop esi
        R.ebx = (R.pop()) | 0; // 56a0e2: pop ebx
        return R.ret(1); // 56a0e3: ret 4
      case 0x56a0e6:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a0e6: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 56a0e8: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 56a0e9: call 0x68d1f0
        pc = 0x56a0ee; continue;
      case 0x56a0ee:
        R.edi = (R.pop()) | 0; // 56a0ee: pop edi
        R.esi = (R.pop()) | 0; // 56a0ef: pop esi
        R.ebx = (R.pop()) | 0; // 56a0f0: pop ebx
        return R.ret(1); // 56a0f1: ret 4
      default: throw new Error(`f_56a090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
