// 0x5603e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5603e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5603e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5603e0:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5603e0: mov dx, word ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5603e5: sub esp, 0x200
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 5603eb: cmp dx, -1
        if (R.zf) { pc = 0x560480; continue; } // 5603ef: je 0x560480
        pc = 0x5603f5; continue;
      case 0x5603f5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x12f4f6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5603f5: mov ax, word ptr [ecx + 0x12f4f6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa, 16); // 5603fc: cmp ax, 0xfa
        if (R.cL) { pc = 0x56046e; continue; } // 560400: jl 0x56046e
        pc = 0x560402; continue;
      case 0x560402:
        R.eax = (((R.esp) | 0)) | 0; // 560402: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 560406: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 56040d: push eax
        R.push((R.ecx >>> 0)); // 56040e: push ecx
        R.push(0x0); // 56040f: push 0
        R.push(0x0); // 560411: push 0
        R.push(0x9c36ec); // 560413: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 560418: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56041d: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 560420: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 560424: lea eax, [esp + 0x100]
        R.push(0x302); // 56042b: push 0x302
        R.push((R.edx >>> 0)); // 560430: push edx
        R.push((R.eax >>> 0)); // 560431: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 560432: call 0x90d130
        R.push((R.eax >>> 0)); // 560437: push eax
        R.push(0x9870e8); // 560438: push 0x9870e8
        R.push(0xae24d0); // 56043d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 560442: call 0x944c9f
        R.push(0x0); // 560447: push 0
        R.push(0xae24d0); // 560449: push 0xae24d0
        R.push(0x9870e0); // 56044e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 560453: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 560458: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 56045b: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560465: add esp, 0x200
        return R.ret(1); // 56046b: ret 4
      case 0x56046e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56046e: movsx eax, ax
        R.m.w16(((R.ecx + R.eax * 2 + 0x12e9a2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 560471: mov word ptr [ecx + eax*2 + 0x12e9a2], dx
        R.m.w16(((R.ecx + 0x12f4f6) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x12f4f6) | 0) >>> 0), 1, 16)); // 560479: inc word ptr [ecx + 0x12f4f6]
        pc = 0x560480; continue;
      case 0x560480:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560480: add esp, 0x200
        return R.ret(1); // 560486: ret 4
      default: throw new Error(`f_5603e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
