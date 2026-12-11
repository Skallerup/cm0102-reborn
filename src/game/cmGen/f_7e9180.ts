// 0x7e9180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e9180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e9180;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e9180:
        R.eax = (R.m.u32(((R.ecx + 0x13) | 0) >>> 0)) | 0; // 7e9180: mov eax, dword ptr [ecx + 0x13]
        R.push((R.edi >>> 0)); // 7e9183: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7e9184: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e9186: test eax, eax
        if (R.cLE) { pc = 0x7e91ca; continue; } // 7e9188: jle 0x7e91ca
        pc = 0x7e918a; continue;
      case 0x7e918a:
        R.push((R.ebx >>> 0)); // 7e918a: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7e918b: mov ebx, dword ptr [esp + 0xc]
        R.push((R.ebp >>> 0)); // 7e918f: push ebp
        R.push((R.esi >>> 0)); // 7e9190: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e9191: xor esi, esi
        pc = 0x7e9193; continue;
      case 0x7e9193:
        R.edx = (R.m.u32(((R.ecx + 0xb) | 0) >>> 0)) | 0; // 7e9193: mov edx, dword ptr [ecx + 0xb]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7e9196: add edx, esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7e9198: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7e919a: cmp eax, -1
        if (R.zf) { pc = 0x7e91bc; continue; } // 7e919d: je 0x7e91bc
        pc = 0x7e919f; continue;
      case 0x7e919f:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7e919f: test ebx, ebx
        if (R.zf) { pc = 0x7e91b8; continue; } // 7e91a1: je 0x7e91b8
        pc = 0x7e91a3; continue;
      case 0x7e91a3:
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 7e91a3: lea ebp, [eax + eax*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 7e91a6: lea eax, [eax + ebp*2]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7e91a9: mov ebp, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7e91af: lea eax, [eax + eax*4]
        R.sub(R.m.u32(((R.ebp + R.eax * 2 + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 7e91b2: cmp dword ptr [ebp + eax*2 + 0x39], ebx
        if (!R.zf) { pc = 0x7e91bc; continue; } // 7e91b6: jne 0x7e91bc
        pc = 0x7e91b8; continue;
      case 0x7e91b8:
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, 0x0); // 7e91b8: mov byte ptr [edx + 4], 0
        pc = 0x7e91bc; continue;
      case 0x7e91bc:
        R.eax = (R.m.u32(((R.ecx + 0x13) | 0) >>> 0)) | 0; // 7e91bc: mov eax, dword ptr [ecx + 0x13]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7e91bf: inc edi
        R.esi = (R.add((R.esi >>> 0), 0xe, 32)) | 0; // 7e91c0: add esi, 0xe
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7e91c3: cmp edi, eax
        if (R.cL) { pc = 0x7e9193; continue; } // 7e91c5: jl 0x7e9193
        pc = 0x7e91c7; continue;
      case 0x7e91c7:
        R.esi = (R.pop()) | 0; // 7e91c7: pop esi
        R.ebp = (R.pop()) | 0; // 7e91c8: pop ebp
        R.ebx = (R.pop()) | 0; // 7e91c9: pop ebx
        pc = 0x7e91ca; continue;
      case 0x7e91ca:
        R.edi = (R.pop()) | 0; // 7e91ca: pop edi
        return R.ret(1); // 7e91cb: ret 4
      default: throw new Error(`f_7e9180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
