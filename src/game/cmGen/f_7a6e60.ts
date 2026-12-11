// 0x7a6e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7a7150=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a6e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a6e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a6e60:
        R.push((R.ecx >>> 0)); // 7a6e60: push ecx
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a6e61: mov eax, dword ptr [0xae2364]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7a6e66: mov dword ptr [esp], ecx
        R.push((R.ebx >>> 0)); // 7a6e6a: push ebx
        R.push((R.ebp >>> 0)); // 7a6e6b: push ebp
        R.ecx = (((R.eax + -0x10) | 0)) | 0; // 7a6e6c: lea ecx, [eax - 0x10]
        R.push((R.esi >>> 0)); // 7a6e6f: push esi
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7a6e70: mov esi, dword ptr [0xae23bc]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a6e76: xor ebp, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a6e78: xor ebx, ebx
        R.push((R.edi >>> 0)); // 7a6e7a: push edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a6e7b: test ecx, ecx
        R.edi = (0xfffffc18) | 0; // 7a6e7d: mov edi, 0xfffffc18
        if (R.cLE) { pc = 0x7a6ebf; continue; } // 7a6e82: jle 0x7a6ebf
        pc = 0x7a6e84; continue;
      case 0x7a6e84:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7a6e84: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6e87: test eax, eax
        if (R.zf) { pc = 0x7a6eab; continue; } // 7a6e89: je 0x7a6eab
        pc = 0x7a6e8b; continue;
      case 0x7a6e8b:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a6e8b: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a6e8f: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7a6e91: cmp ecx, edx
        if (!R.zf) { pc = 0x7a6eab; continue; } // 7a6e93: jne 0x7a6eab
        pc = 0x7a6e95; continue;
      case 0x7a6e95:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a6e95: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 7a6e99: push esi
        R.call(0x7a7150, { n: 1, thisEcx: false, calleeClean: true }); // 7a6e9a: call 0x7a7150
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a6e9f: cmp eax, edi
        if (R.cLE) { pc = 0x7a6eab; continue; } // 7a6ea1: jle 0x7a6eab
        pc = 0x7a6ea3; continue;
      case 0x7a6ea3:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6ea3: test eax, eax
        if (R.cLE) { pc = 0x7a6eab; continue; } // 7a6ea5: jle 0x7a6eab
        pc = 0x7a6ea7; continue;
      case 0x7a6ea7:
        R.edi = ((R.eax >>> 0)) | 0; // 7a6ea7: mov edi, eax
        R.ebp = ((R.esi >>> 0)) | 0; // 7a6ea9: mov ebp, esi
        pc = 0x7a6eab; continue;
      case 0x7a6eab:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a6eab: mov eax, dword ptr [0xae2364]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a6eb0: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 7a6eb1: add esi, 0x6e
        R.ecx = (((R.eax + -0x10) | 0)) | 0; // 7a6eb4: lea ecx, [eax - 0x10]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 7a6eb7: cmp ebx, ecx
        if (R.cL) { pc = 0x7a6e84; continue; } // 7a6eb9: jl 0x7a6e84
        pc = 0x7a6ebb; continue;
      case 0x7a6ebb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a6ebb: test ebp, ebp
        if (!R.zf) { pc = 0x7a6efa; continue; } // 7a6ebd: jne 0x7a6efa
        pc = 0x7a6ebf; continue;
      case 0x7a6ebf:
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7a6ebf: mov esi, dword ptr [0xae23bc]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 7a6ec5: add eax, -0x10
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a6ec8: xor ebx, ebx
        R.edi = (0xffffc568) | 0; // 7a6eca: mov edi, 0xffffc568
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6ecf: test eax, eax
        if (R.cLE) { pc = 0x7a6efa; continue; } // 7a6ed1: jle 0x7a6efa
        pc = 0x7a6ed3; continue;
      case 0x7a6ed3:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a6ed3: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 7a6ed7: push esi
        R.call(0x7a7150, { n: 1, thisEcx: false, calleeClean: true }); // 7a6ed8: call 0x7a7150
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a6edd: cmp eax, edi
        if (R.cLE) { pc = 0x7a6ee9; continue; } // 7a6edf: jle 0x7a6ee9
        pc = 0x7a6ee1; continue;
      case 0x7a6ee1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6ee1: test eax, eax
        if (R.cLE) { pc = 0x7a6ee9; continue; } // 7a6ee3: jle 0x7a6ee9
        pc = 0x7a6ee5; continue;
      case 0x7a6ee5:
        R.edi = ((R.eax >>> 0)) | 0; // 7a6ee5: mov edi, eax
        R.ebp = ((R.esi >>> 0)) | 0; // 7a6ee7: mov ebp, esi
        pc = 0x7a6ee9; continue;
      case 0x7a6ee9:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a6ee9: mov edx, dword ptr [0xae2364]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a6eef: inc ebx
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 7a6ef0: add edx, -0x10
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 7a6ef3: add esi, 0x6e
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 7a6ef6: cmp ebx, edx
        if (R.cL) { pc = 0x7a6ed3; continue; } // 7a6ef8: jl 0x7a6ed3
        pc = 0x7a6efa; continue;
      case 0x7a6efa:
        R.edi = (R.pop()) | 0; // 7a6efa: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 7a6efb: mov eax, ebp
        R.esi = (R.pop()) | 0; // 7a6efd: pop esi
        R.ebp = (R.pop()) | 0; // 7a6efe: pop ebp
        R.ebx = (R.pop()) | 0; // 7a6eff: pop ebx
        R.ecx = (R.pop()) | 0; // 7a6f00: pop ecx
        return R.ret(1); // 7a6f01: ret 4
      default: throw new Error(`f_7a6e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
