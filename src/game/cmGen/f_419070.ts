// 0x419070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_419070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x419070;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x419070:
        R.push((R.ebx >>> 0)); // 419070: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 419071: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 419075: push esi
        R.push((R.edi >>> 0)); // 419076: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 419077: test ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 419079: mov edi, ecx
        if (R.zf) { pc = 0x4190bc; continue; } // 41907b: je 0x4190bc
        pc = 0x41907d; continue;
      case 0x41907d:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41907d: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 41907f: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 419085: cmp eax, ecx
        if (!R.cL) { pc = 0x4190bc; continue; } // 419087: jge 0x4190bc
        pc = 0x419089; continue;
      case 0x419089:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 419089: mov eax, dword ptr [edi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41908c: test eax, eax
        if (R.zf) { pc = 0x4190bc; continue; } // 41908e: je 0x4190bc
        pc = 0x419090; continue;
      case 0x419090:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 419090: mov ecx, dword ptr [eax + 2]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 419093: xor esi, esi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 419095: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 419098: mov ecx, dword ptr [edi + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 41909b: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x4190bc; continue; } // 41909e: jle 0x4190bc
        pc = 0x4190a0; continue;
      case 0x4190a0:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4190a0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4190a5: test eax, eax
        if (R.zf) { pc = 0x4190bc; continue; } // 4190a7: je 0x4190bc
        pc = 0x4190a9; continue;
      case 0x4190a9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4190a9: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4190ab: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4190ad: cmp edx, eax
        if (R.zf) { pc = 0x4190c4; continue; } // 4190af: je 0x4190c4
        pc = 0x4190b1; continue;
      case 0x4190b1:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4190b1: mov ecx, dword ptr [edi + 8]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4190b4: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 4190b5: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4190b8: cmp esi, eax
        if (R.cL) { pc = 0x4190a0; continue; } // 4190ba: jl 0x4190a0
        pc = 0x4190bc; continue;
      case 0x4190bc:
        R.edi = (R.pop()) | 0; // 4190bc: pop edi
        R.esi = (R.pop()) | 0; // 4190bd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4190be: xor al, al
        R.ebx = (R.pop()) | 0; // 4190c0: pop ebx
        return R.ret(1); // 4190c1: ret 4
      case 0x4190c4:
        R.edi = (R.pop()) | 0; // 4190c4: pop edi
        R.esi = (R.pop()) | 0; // 4190c5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4190c6: mov al, 1
        R.ebx = (R.pop()) | 0; // 4190c8: pop ebx
        return R.ret(1); // 4190c9: ret 4
      default: throw new Error(`f_419070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
