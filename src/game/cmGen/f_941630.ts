// 0x941630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944250=3, 944350=1, 9443a0=2, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941630;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x941630:
        R.push((R.ebp >>> 0)); // 941630: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 941631: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 941633: mov eax, dword ptr [ebp + 0x1c]
        R.push((R.esi >>> 0)); // 941636: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 941637: test eax, eax
        if (R.zf) { pc = 0x941668; continue; } // 941639: je 0x941668
        pc = 0x94163b; continue;
      case 0x94163b:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94163b: mov eax, dword ptr [ebp + 8]
        R.push(0x0); // 94163e: push 0
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 941640: add eax, 0x10
        R.push((R.eax >>> 0)); // 941643: push eax
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 941644: call 0x947998
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 941649: mov ecx, dword ptr [ebp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94164c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94164f: test eax, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 941651: mov dword ptr [ecx], eax
        if (R.zf) { pc = 0x941668; continue; } // 941653: je 0x941668
        pc = 0x941655; continue;
      case 0x941655:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 941655: mov edx, dword ptr [ebp + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 941658: xor esi, esi
        R.push((R.edx >>> 0)); // 94165a: push edx
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 94165b: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 941660: add esp, 4
        R.eax = ((R.esi >>> 0)) | 0; // 941663: mov eax, esi
        R.esi = (R.pop()) | 0; // 941665: pop esi
        R.ebp = (R.pop()) | 0; // 941666: pop ebp
        return R.ret(0); // 941667: ret 
      case 0x941668:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 941668: mov eax, dword ptr [ebp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94166b: test eax, eax
        if (R.zf) { pc = 0x941681; continue; } // 94166d: je 0x941681
        pc = 0x94166f; continue;
      case 0x94166f:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94166f: mov esi, dword ptr [ebp + 8]
        R.push(0x2); // 941672: push 2
        R.push(0x1d); // 941674: push 0x1d
        R.push((R.esi >>> 0)); // 941676: push esi
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 941677: call 0x944250
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94167c: add esp, 0xc
        pc = 0x94168f; continue; // 94167f: jmp 0x94168f
      case 0x941681:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 941681: mov esi, dword ptr [ebp + 8]
        R.push(0x1d); // 941684: push 0x1d
        R.push((R.esi >>> 0)); // 941686: push esi
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 941687: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94168c: add esp, 8
        pc = 0x94168f; continue;
      case 0x94168f:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94168f: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.eax + 0x11) | 0) >>> 0, (R.esi >>> 0)); // 941692: mov dword ptr [eax + 0x11], esi
        R.esi = (R.pop()) | 0; // 941695: pop esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 941696: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 941698: mov ecx, dword ptr [ebp + 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 94169b: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 94169d: mov edx, dword ptr [ebp + 0x14]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9416a0: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 9416a3: mov dword ptr [eax + 0xc], ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 9416a6: add ecx, edx
        R.m.w32(((R.eax + 0x15) | 0) >>> 0, 0x0); // 9416a8: mov dword ptr [eax + 0x15], 0
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 9416af: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.eax + 0x19) | 0) >>> 0, 0x0); // 9416b2: mov dword ptr [eax + 0x19], 0
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, 0x2); // 9416b9: mov byte ptr [eax + 0x10], 2
        R.ebp = (R.pop()) | 0; // 9416bd: pop ebp
        return R.ret(0); // 9416be: ret 
      default: throw new Error(`f_941630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
