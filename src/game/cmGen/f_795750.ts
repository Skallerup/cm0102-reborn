// 0x795750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_795750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x795750;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x795750:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 795750: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 795754: push ebx
        R.push((R.ebp >>> 0)); // 795755: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 795756: mov ebx, ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 795758: mov ecx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 79575a: push esi
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 79575b: mov esi, dword ptr [0xae2364]
        R.push((R.edi >>> 0)); // 795761: push edi
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 795762: sub esi, ecx
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 795764: dec esi
        if (R.sf) { pc = 0x7957a0; continue; } // 795765: js 0x7957a0
        pc = 0x795767; continue;
      case 0x795767:
        R.sub((R.esi >>> 0), 0x10, 32); // 795767: cmp esi, 0x10
        if (!R.cL) { pc = 0x7957a0; continue; } // 79576a: jge 0x7957a0
        pc = 0x79576c; continue;
      case 0x79576c:
        R.eax = (R.m.u32(((R.ebx + R.esi * 8) | 0) >>> 0)) | 0; // 79576c: mov eax, dword ptr [ebx + esi*8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79576f: xor edi, edi
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 795771: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 795774: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebx + R.esi * 8) | 0) >>> 0)) | 0; // 795777: mov ecx, dword ptr [ebx + esi*8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 79577a: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x7957a0; continue; } // 79577d: jle 0x7957a0
        pc = 0x79577f; continue;
      case 0x79577f:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79577f: mov ebp, dword ptr [esp + 0x18]
        pc = 0x795783; continue;
      case 0x795783:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 795783: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 795788: test eax, eax
        if (R.zf) { pc = 0x7957a0; continue; } // 79578a: je 0x7957a0
        pc = 0x79578c; continue;
      case 0x79578c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79578c: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 79578e: mov ecx, dword ptr [ebp]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 795791: cmp edx, ecx
        if (R.zf) { pc = 0x7957a2; continue; } // 795793: je 0x7957a2
        pc = 0x795795; continue;
      case 0x795795:
        R.ecx = (R.m.u32(((R.ebx + R.esi * 8) | 0) >>> 0)) | 0; // 795795: mov ecx, dword ptr [ebx + esi*8]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 795798: inc edi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 795799: movsx eax, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 79579c: cmp edi, eax
        if (R.cL) { pc = 0x795783; continue; } // 79579e: jl 0x795783
        pc = 0x7957a0; continue;
      case 0x7957a0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7957a0: xor eax, eax
        pc = 0x7957a2; continue;
      case 0x7957a2:
        R.edi = (R.pop()) | 0; // 7957a2: pop edi
        R.esi = (R.pop()) | 0; // 7957a3: pop esi
        R.ebp = (R.pop()) | 0; // 7957a4: pop ebp
        R.ebx = (R.pop()) | 0; // 7957a5: pop ebx
        return R.ret(2); // 7957a6: ret 8
      default: throw new Error(`f_795750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
