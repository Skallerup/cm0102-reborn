// 0x94fc67 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e46=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fc67(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fc67;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fc67:
        R.push((R.ebx >>> 0)); // 94fc67: push ebx
        R.push((R.esi >>> 0)); // 94fc68: push esi
        R.push((R.edi >>> 0)); // 94fc69: push edi
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 94fc6a: or ebx, 0xffffffff
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 94fc6d: xor edi, edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 94fc6f: xor esi, esi
        R.ecx = (0xde42e0) | 0; // 94fc71: mov ecx, 0xde42e0
        pc = 0x94fc76; continue;
      case 0x94fc76:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94fc76: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94fc78: test eax, eax
        if (R.zf) { pc = 0x94fcb3; continue; } // 94fc7a: je 0x94fcb3
        pc = 0x94fc7c; continue;
      case 0x94fc7c:
        R.edx = (((R.eax + 0x100) | 0)) | 0; // 94fc7c: lea edx, [eax + 0x100]
        pc = 0x94fc82; continue;
      case 0x94fc82:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 94fc82: cmp eax, edx
        if (!R.cf) { pc = 0x94fca2; continue; } // 94fc84: jae 0x94fca2
        pc = 0x94fc86; continue;
      case 0x94fc86:
        R.logic(R.m.u8(((R.eax + 0x4) | 0) >>> 0) & 0x1, 8); // 94fc86: test byte ptr [eax + 4], 1
        if (R.zf) { pc = 0x94fc91; continue; } // 94fc8a: je 0x94fc91
        pc = 0x94fc8c; continue;
      case 0x94fc8c:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 94fc8c: add eax, 8
        pc = 0x94fc82; continue; // 94fc8f: jmp 0x94fc82
      case 0x94fc91:
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | 0xffffffff, 32)); // 94fc91: or dword ptr [eax], 0xffffffff
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 94fc94: sub eax, dword ptr [ecx]
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 94fc96: sar eax, 3
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94fc99: add eax, esi
        R.ebx = ((R.eax >>> 0)) | 0; // 94fc9b: mov ebx, eax
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 94fc9d: cmp ebx, -1
        if (!R.zf) { pc = 0x94fcf6; continue; } // 94fca0: jne 0x94fcf6
        pc = 0x94fca2; continue;
      case 0x94fca2:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 94fca2: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94fca5: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x20, 32)) | 0; // 94fca6: add esi, 0x20
        R.sub((R.ecx >>> 0), 0xde43e0, 32); // 94fca9: cmp ecx, 0xde43e0
        if (R.cL) { pc = 0x94fc76; continue; } // 94fcaf: jl 0x94fc76
        pc = 0x94fcb1; continue;
      case 0x94fcb1:
        pc = 0x94fcf6; continue; // 94fcb1: jmp 0x94fcf6
      case 0x94fcb3:
        R.esi = (0x100) | 0; // 94fcb3: mov esi, 0x100
        R.push((R.esi >>> 0)); // 94fcb8: push esi
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 94fcb9: call 0x944e46
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94fcbe: test eax, eax
        R.ecx = (R.pop()) | 0; // 94fcc0: pop ecx
        if (R.zf) { pc = 0x94fcf6; continue; } // 94fcc1: je 0x94fcf6
        pc = 0x94fcc3; continue;
      case 0x94fcc3:
        R.m.w32(((0xde43e0) | 0) >>> 0, R.add(R.m.u32(((0xde43e0) | 0) >>> 0), 0x20, 32)); // 94fcc3: add dword ptr [0xde43e0], 0x20
        R.ecx = (((R.edi * 4 + 0xde42e0) | 0)) | 0; // 94fcca: lea ecx, [edi*4 + 0xde42e0]
        R.edx = (((R.eax + 0x100) | 0)) | 0; // 94fcd1: lea edx, [eax + 0x100]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 94fcd7: mov dword ptr [ecx], eax
        pc = 0x94fcd9; continue;
      case 0x94fcd9:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 94fcd9: cmp eax, edx
        if (!R.cf) { pc = 0x94fcf1; continue; } // 94fcdb: jae 0x94fcf1
        pc = 0x94fcdd; continue;
      case 0x94fcdd:
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x4) | 0) >>> 0) & 0x0, 8)); // 94fcdd: and byte ptr [eax + 4], 0
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | 0xffffffff, 32)); // 94fce1: or dword ptr [eax], 0xffffffff
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0xa); // 94fce4: mov byte ptr [eax + 5], 0xa
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94fce8: mov edx, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 94fcea: add eax, 8
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 94fced: add edx, esi
        pc = 0x94fcd9; continue; // 94fcef: jmp 0x94fcd9
      case 0x94fcf1:
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 94fcf1: shl edi, 5
        R.ebx = ((R.edi >>> 0)) | 0; // 94fcf4: mov ebx, edi
        pc = 0x94fcf6; continue;
      case 0x94fcf6:
        R.edi = (R.pop()) | 0; // 94fcf6: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 94fcf7: mov eax, ebx
        R.esi = (R.pop()) | 0; // 94fcf9: pop esi
        R.ebx = (R.pop()) | 0; // 94fcfa: pop ebx
        return R.ret(0); // 94fcfb: ret 
      default: throw new Error(`f_94fc67: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
