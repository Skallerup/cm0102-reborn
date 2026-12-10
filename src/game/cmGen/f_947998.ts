// 0x947998 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_947998(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x947998;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x947998:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 947998: mov edx, dword ptr [esp + 4]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 94799c: mov dword ptr [edx], ebp
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 94799e: mov dword ptr [edx + 4], ebx
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 9479a1: mov dword ptr [edx + 8], edi
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 9479a4: mov dword ptr [edx + 0xc], esi
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.esp >>> 0)); // 9479a7: mov dword ptr [edx + 0x10], esp
        R.eax = (R.m.u32(((R.esp) | 0) >>> 0)) | 0; // 9479aa: mov eax, dword ptr [esp]
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9479ad: mov dword ptr [edx + 0x14], eax
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, 0x56433230); // 9479b0: mov dword ptr [edx + 0x20], 0x56433230
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, 0x0); // 9479b7: mov dword ptr [edx + 0x24], 0
        R.eax = (0) | 0; // 9479be: mov eax, dword ptr fs:[0]
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9479c4: mov dword ptr [edx + 0x18], eax
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9479c7: cmp eax, -1
        if (!R.zf) { pc = 0x9479d5; continue; } // 9479ca: jne 0x9479d5
        pc = 0x9479cc; continue;
      case 0x9479cc:
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, 0xffffffff); // 9479cc: mov dword ptr [edx + 0x1c], 0xffffffff
        pc = 0x947a10; continue; // 9479d3: jmp 0x947a10
      case 0x9479d5:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 9479d5: mov ecx, dword ptr [esp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 9479d9: or ecx, ecx
        if (R.zf) { pc = 0x9479e7; continue; } // 9479db: je 0x9479e7
        pc = 0x9479dd; continue;
      case 0x9479dd:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9479dd: mov eax, dword ptr [esp + 0xc]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 9479e1: mov dword ptr [edx + 0x24], eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9479e4: dec ecx
        if (!R.zf) { pc = 0x9479ef; continue; } // 9479e5: jne 0x9479ef
        pc = 0x9479e7; continue;
      case 0x9479e7:
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 9479e7: mov eax, dword ptr [eax + 0xc]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9479ea: mov dword ptr [edx + 0x1c], eax
        pc = 0x947a10; continue; // 9479ed: jmp 0x947a10
      case 0x9479ef:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9479ef: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9479f3: mov dword ptr [edx + 0x1c], eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9479f6: dec ecx
        if (R.zf) { pc = 0x947a10; continue; } // 9479f7: je 0x947a10
        pc = 0x9479f9; continue;
      case 0x9479f9:
        R.push((R.esi >>> 0)); // 9479f9: push esi
        R.push((R.edi >>> 0)); // 9479fa: push edi
        R.esi = (((R.esp + 0x1c) | 0)) | 0; // 9479fb: lea esi, [esp + 0x1c]
        R.edi = (((R.edx + 0x28) | 0)) | 0; // 9479ff: lea edi, [edx + 0x28]
        R.sub((R.ecx >>> 0), 0x6, 32); // 947a02: cmp ecx, 6
        if (R.cBE) { pc = 0x947a0c; continue; } // 947a05: jbe 0x947a0c
        pc = 0x947a07; continue;
      case 0x947a07:
        R.ecx = (0x6) | 0; // 947a07: mov ecx, 6
        pc = 0x947a0c; continue;
      case 0x947a0c:
        R.str('rep movsd'); // 947a0c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edi = (R.pop()) | 0; // 947a0e: pop edi
        R.esi = (R.pop()) | 0; // 947a0f: pop esi
        pc = 0x947a10; continue;
      case 0x947a10:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 947a10: sub eax, eax
        return R.ret(0); // 947a12: ret 
      default: throw new Error(`f_947998: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
