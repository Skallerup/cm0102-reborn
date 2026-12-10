// 0x56a030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56a030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56a030;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x56a030:
        R.push((R.ebx >>> 0)); // 56a030: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 56a031: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 56a035: push esi
        R.push((R.edi >>> 0)); // 56a036: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 56a037: test ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 56a039: mov esi, ecx
        if (R.zf) { pc = 0x56a07c; continue; } // 56a03b: je 0x56a07c
        pc = 0x56a03d; continue;
      case 0x56a03d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56a03d: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a040: test eax, eax
        if (R.zf) { pc = 0x56a07c; continue; } // 56a042: je 0x56a07c
        pc = 0x56a044; continue;
      case 0x56a044:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56a044: mov ecx, dword ptr [ebx]
        R.sub(R.m.u8(((R.ecx + R.eax) | 0) >>> 0), 0x0, 8); // 56a046: cmp byte ptr [ecx + eax], 0
        if (R.zf) { pc = 0x56a07c; continue; } // 56a04a: je 0x56a07c
        pc = 0x56a04c; continue;
      case 0x56a04c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a04c: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a04e: test eax, eax
        if (R.zf) { pc = 0x56a07c; continue; } // 56a050: je 0x56a07c
        pc = 0x56a052; continue;
      case 0x56a052:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 56a052: mov edx, dword ptr [eax + 2]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56a055: xor edi, edi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 56a057: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a05a: mov ecx, dword ptr [esi]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 56a05c: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x56a07c; continue; } // 56a05f: jle 0x56a07c
        pc = 0x56a061; continue;
      case 0x56a061:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 56a061: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a066: test eax, eax
        if (R.zf) { pc = 0x56a07c; continue; } // 56a068: je 0x56a07c
        pc = 0x56a06a; continue;
      case 0x56a06a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56a06a: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56a06c: mov edx, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56a06e: cmp ecx, edx
        if (R.zf) { pc = 0x56a085; continue; } // 56a070: je 0x56a085
        pc = 0x56a072; continue;
      case 0x56a072:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a072: mov ecx, dword ptr [esi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56a074: inc edi
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 56a075: movsx edx, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56a078: cmp edi, edx
        if (R.cL) { pc = 0x56a061; continue; } // 56a07a: jl 0x56a061
        pc = 0x56a07c; continue;
      case 0x56a07c:
        R.edi = (R.pop()) | 0; // 56a07c: pop edi
        R.esi = (R.pop()) | 0; // 56a07d: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 56a07e: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 56a081: pop ebx
        return R.ret(1); // 56a082: ret 4
      case 0x56a085:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 56a085: mov eax, dword ptr [eax + 4]
        R.edi = (R.pop()) | 0; // 56a088: pop edi
        R.esi = (R.pop()) | 0; // 56a089: pop esi
        R.ebx = (R.pop()) | 0; // 56a08a: pop ebx
        return R.ret(1); // 56a08b: ret 4
      default: throw new Error(`f_56a030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
