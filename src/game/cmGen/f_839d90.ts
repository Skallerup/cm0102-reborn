// 0x839d90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_839d90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x839d90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x839d90:
        R.push((R.ecx >>> 0)); // 839d90: push ecx
        R.push((R.ebx >>> 0)); // 839d91: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 839d92: mov ebx, ecx
        R.push((R.esi >>> 0)); // 839d94: push esi
        R.push((R.edi >>> 0)); // 839d95: push edi
        R.eax = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 839d96: mov eax, dword ptr [ebx + 0xdc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 839d9c: test eax, eax
        if (R.zf) { pc = 0x839df2; continue; } // 839d9e: je 0x839df2
        pc = 0x839da0; continue;
      case 0x839da0:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 839da0: mov eax, dword ptr [0xae235c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 839da5: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 839da7: test eax, eax
        if (R.cLE) { pc = 0x839dd9; continue; } // 839da9: jle 0x839dd9
        pc = 0x839dab; continue;
      case 0x839dab:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 839dab: xor esi, esi
        pc = 0x839dad; continue;
      case 0x839dad:
        R.eax = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 839dad: mov eax, dword ptr [ebx + 0xdc]
        R.ecx = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 839db3: mov ecx, dword ptr [esi + eax]
        R.push((R.ecx >>> 0)); // 839db6: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 839db7: call 0x9452ca
        R.edx = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 839dbc: mov edx, dword ptr [ebx + 0xdc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839dc2: add esp, 4
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 839dc5: inc edi
        R.m.w32(((R.esi + R.edx) | 0) >>> 0, 0x0); // 839dc6: mov dword ptr [esi + edx], 0
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 839dcd: mov eax, dword ptr [0xae235c]
        R.esi = (R.add((R.esi >>> 0), 0x9, 32)) | 0; // 839dd2: add esi, 9
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 839dd5: cmp edi, eax
        if (R.cL) { pc = 0x839dad; continue; } // 839dd7: jl 0x839dad
        pc = 0x839dd9; continue;
      case 0x839dd9:
        R.eax = (R.m.u32(((R.ebx + 0xdc) | 0) >>> 0)) | 0; // 839dd9: mov eax, dword ptr [ebx + 0xdc]
        R.push((R.eax >>> 0)); // 839ddf: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 839de0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839de5: add esp, 4
        R.m.w32(((R.ebx + 0xdc) | 0) >>> 0, 0x0); // 839de8: mov dword ptr [ebx + 0xdc], 0
        pc = 0x839df2; continue;
      case 0x839df2:
        R.esi = (((R.ebx + 0x18) | 0)) | 0; // 839df2: lea esi, [ebx + 0x18]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x2); // 839df5: mov dword ptr [esp + 0xc], 2
        pc = 0x839dfd; continue;
      case 0x839dfd:
        R.edi = (0x10) | 0; // 839dfd: mov edi, 0x10
        pc = 0x839e02; continue;
      case 0x839e02:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 839e02: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 839e04: test eax, eax
        if (R.zf) { pc = 0x839e17; continue; } // 839e06: je 0x839e17
        pc = 0x839e08; continue;
      case 0x839e08:
        R.push((R.eax >>> 0)); // 839e08: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 839e09: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839e0e: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 839e11: mov dword ptr [esi], 0
        pc = 0x839e17; continue;
      case 0x839e17:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 839e17: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 839e1a: dec edi
        if (!R.zf) { pc = 0x839e02; continue; } // 839e1b: jne 0x839e02
        pc = 0x839e1d; continue;
      case 0x839e1d:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 839e1d: mov eax, dword ptr [esp + 0xc]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 839e21: dec eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 839e22: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x839dfd; continue; } // 839e26: jne 0x839dfd
        pc = 0x839e28; continue;
      case 0x839e28:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 839e28: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 839e2a: test eax, eax
        if (R.zf) { pc = 0x839e3d; continue; } // 839e2c: je 0x839e3d
        pc = 0x839e2e; continue;
      case 0x839e2e:
        R.push((R.eax >>> 0)); // 839e2e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 839e2f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839e34: add esp, 4
        R.m.w32(((R.ebx) | 0) >>> 0, 0x0); // 839e37: mov dword ptr [ebx], 0
        pc = 0x839e3d; continue;
      case 0x839e3d:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 839e3d: mov eax, dword ptr [ebx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 839e40: test eax, eax
        if (R.zf) { pc = 0x839e54; continue; } // 839e42: je 0x839e54
        pc = 0x839e44; continue;
      case 0x839e44:
        R.push((R.eax >>> 0)); // 839e44: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 839e45: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 839e4a: add esp, 4
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, 0x0); // 839e4d: mov dword ptr [ebx + 4], 0
        pc = 0x839e54; continue;
      case 0x839e54:
        R.edi = (R.pop()) | 0; // 839e54: pop edi
        R.esi = (R.pop()) | 0; // 839e55: pop esi
        R.ebx = (R.pop()) | 0; // 839e56: pop ebx
        R.ecx = (R.pop()) | 0; // 839e57: pop ecx
        return R.ret(0); // 839e58: ret 
      default: throw new Error(`f_839d90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
