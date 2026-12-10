// 0x94840e – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9483a8=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94840e(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94840e;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94840e:
        R.push((R.ebx >>> 0)); // 94840e: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94840f: mov ebx, dword ptr [esp + 0xc]
        R.eax = ((R.ebx >>> 0)) | 0; // 948413: mov eax, ebx
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 948415: dec ebx
        R.push((R.esi >>> 0)); // 948416: push esi
        R.push((R.edi >>> 0)); // 948417: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948418: test eax, eax
        if (R.cLE) { pc = 0x948442; continue; } // 94841a: jle 0x948442
        pc = 0x94841c; continue;
      case 0x94841c:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 94841c: mov edi, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 948420: mov esi, dword ptr [esp + 0x10]
        pc = 0x948424; continue;
      case 0x948424:
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 948424: movsx eax, byte ptr [esi]
        R.push((R.edi >>> 0)); // 948427: push edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 948428: inc esi
        R.push(R.m.u32(((R.esp + 0x1c) | 0) >>> 0)); // 948429: push dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 94842d: push eax
        R.call(0x9483a8, { n: 3, thisEcx: false, calleeClean: false }); // 94842e: call 0x9483a8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 948433: add esp, 0xc
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0xffffffff, 32); // 948436: cmp dword ptr [edi], -1
        if (R.zf) { pc = 0x948442; continue; } // 948439: je 0x948442
        pc = 0x94843b; continue;
      case 0x94843b:
        R.eax = ((R.ebx >>> 0)) | 0; // 94843b: mov eax, ebx
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 94843d: dec ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94843e: test eax, eax
        if (!R.cLE) { pc = 0x948424; continue; } // 948440: jg 0x948424
        pc = 0x948442; continue;
      case 0x948442:
        R.edi = (R.pop()) | 0; // 948442: pop edi
        R.esi = (R.pop()) | 0; // 948443: pop esi
        R.ebx = (R.pop()) | 0; // 948444: pop ebx
        return R.ret(0); // 948445: ret 
      default: throw new Error(`f_94840e: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
