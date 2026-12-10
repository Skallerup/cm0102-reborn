// 0x6d5b50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5b50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6d5b50:
        R.push((R.ebx >>> 0)); // 6d5b50: push ebx
        R.push((R.esi >>> 0)); // 6d5b51: push esi
        R.push((R.edi >>> 0)); // 6d5b52: push edi
        R.esi = (0xb68790) | 0; // 6d5b53: mov esi, 0xb68790
        pc = 0x6d5b58; continue;
      case 0x6d5b58:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d5b58: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xb68670, 32); // 6d5b5a: cmp eax, 0xb68670
        if (R.zf) { pc = 0x6d5bc1; continue; } // 6d5b5f: je 0x6d5bc1
        pc = 0x6d5b61; continue;
      case 0x6d5b61:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5b61: test eax, eax
        if (R.zf) { pc = 0x6d5bc1; continue; } // 6d5b63: je 0x6d5bc1
        pc = 0x6d5b65; continue;
      case 0x6d5b65:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d5b65: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 6d5b67: cmp word ptr [esi + 4], bx
        if (R.cLE) { pc = 0x6d5bb0; continue; } // 6d5b6b: jle 0x6d5bb0
        pc = 0x6d5b6d; continue;
      case 0x6d5b6d:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6d5b6d: xor edi, edi
        pc = 0x6d5b6f; continue;
      case 0x6d5b6f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d5b6f: mov eax, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5b71: add eax, edi
        R.ecx = (R.m.u32(((R.eax + 0x108) | 0) >>> 0)) | 0; // 6d5b73: mov ecx, dword ptr [eax + 0x108]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d5b79: test ecx, ecx
        if (R.zf) { pc = 0x6d5b86; continue; } // 6d5b7b: je 0x6d5b86
        pc = 0x6d5b7d; continue;
      case 0x6d5b7d:
        R.push((R.ecx >>> 0)); // 6d5b7d: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6d5b7e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5b83: add esp, 4
        pc = 0x6d5b86; continue;
      case 0x6d5b86:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d5b86: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edx + R.edi + 0x10c) | 0) >>> 0)) | 0; // 6d5b88: mov ecx, dword ptr [edx + edi + 0x10c]
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 6d5b8f: lea eax, [edx + edi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d5b92: test ecx, ecx
        if (R.zf) { pc = 0x6d5ba1; continue; } // 6d5b94: je 0x6d5ba1
        pc = 0x6d5b96; continue;
      case 0x6d5b96:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d5b96: mov eax, ecx
        R.push((R.eax >>> 0)); // 6d5b98: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6d5b99: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5b9e: add esp, 4
        pc = 0x6d5ba1; continue;
      case 0x6d5ba1:
        R.ecx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5ba1: movsx ecx, word ptr [esi + 4]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6d5ba5: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x110, 32)) | 0; // 6d5ba6: add edi, 0x110
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 6d5bac: cmp ebx, ecx
        if (R.cL) { pc = 0x6d5b6f; continue; } // 6d5bae: jl 0x6d5b6f
        pc = 0x6d5bb0; continue;
      case 0x6d5bb0:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d5bb0: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 6d5bb2: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6d5bb3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5bb8: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 6d5bbb: mov dword ptr [esi], 0
        pc = 0x6d5bc1; continue;
      case 0x6d5bc1:
        R.esi = (R.add((R.esi >>> 0), 0x12, 32)) | 0; // 6d5bc1: add esi, 0x12
        R.sub((R.esi >>> 0), 0xb6b72a, 32); // 6d5bc4: cmp esi, 0xb6b72a
        if (R.cL) { pc = 0x6d5b58; continue; } // 6d5bca: jl 0x6d5b58
        pc = 0x6d5bcc; continue;
      case 0x6d5bcc:
        R.edi = (R.pop()) | 0; // 6d5bcc: pop edi
        R.esi = (R.pop()) | 0; // 6d5bcd: pop esi
        R.m.w8(((0xb6b723) | 0) >>> 0, 0x0); // 6d5bce: mov byte ptr [0xb6b723], 0
        R.m.w32(((0xa1599c) | 0) >>> 0, 0xffffffff); // 6d5bd5: mov dword ptr [0xa1599c], 0xffffffff
        R.ebx = (R.pop()) | 0; // 6d5bdf: pop ebx
        return R.ret(0); // 6d5be0: ret 
      default: throw new Error(`f_6d5b50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
