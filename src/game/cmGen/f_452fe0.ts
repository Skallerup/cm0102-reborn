// 0x452fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_452fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x452fe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x452fe0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 452fe0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 452fe4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452fea: test eax, eax
        if (!R.zf) { pc = 0x45305a; continue; } // 452fec: jne 0x45305a
        pc = 0x452fee; continue;
      case 0x452fee:
        R.eax = (((R.esp) | 0)) | 0; // 452fee: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 452ff2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 452ff9: push eax
        R.push((R.ecx >>> 0)); // 452ffa: push ecx
        R.push(0x0); // 452ffb: push 0
        R.push(0x0); // 452ffd: push 0
        R.push(0x98b6a0); // 452fff: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 453004: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 453009: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 45300c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 453010: lea eax, [esp + 0x100]
        R.push(0x17ed); // 453017: push 0x17ed
        R.push((R.edx >>> 0)); // 45301c: push edx
        R.push((R.eax >>> 0)); // 45301d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 45301e: call 0x90d130
        R.push((R.eax >>> 0)); // 453023: push eax
        R.push(0x9870e8); // 453024: push 0x9870e8
        R.push(0xae24d0); // 453029: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 45302e: call 0x944c9f
        R.push(0x0); // 453033: push 0
        R.push(0xae24d0); // 453035: push 0xae24d0
        R.push(0x9870e0); // 45303a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 45303f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 453044: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 453047: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453051: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 453053: add esp, 0x200
        return R.ret(0); // 453059: ret 
      case 0x45305a:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 45305a: or ecx, 0xffffffff
        R.m.w32(((R.eax + 0x1f1) | 0) >>> 0, 0xbf800000); // 45305d: mov dword ptr [eax + 0x1f1], 0xbf800000
        R.m.w32(((R.eax + 0x1) | 0) >>> 0, (R.ecx >>> 0)); // 453067: mov dword ptr [eax + 1], ecx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 45306a: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.eax + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 45306d: mov dword ptr [eax + 0xe], ecx
        R.m.w32(((R.eax + 0x31) | 0) >>> 0, (R.ecx >>> 0)); // 453070: mov dword ptr [eax + 0x31], ecx
        R.m.w32(((R.eax + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 453073: mov dword ptr [eax + 0x54], ecx
        R.m.w32(((R.eax + 0x77) | 0) >>> 0, (R.ecx >>> 0)); // 453076: mov dword ptr [eax + 0x77], ecx
        R.m.w32(((R.eax + 0x85) | 0) >>> 0, (R.ecx >>> 0)); // 453079: mov dword ptr [eax + 0x85], ecx
        R.m.w32(((R.eax + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 45307f: mov dword ptr [eax + 0xa4], ecx
        R.m.w32(((R.eax + 0xc3) | 0) >>> 0, (R.ecx >>> 0)); // 453085: mov dword ptr [eax + 0xc3], ecx
        R.m.w32(((R.eax + 0xe2) | 0) >>> 0, (R.ecx >>> 0)); // 45308b: mov dword ptr [eax + 0xe2], ecx
        R.m.w32(((R.eax + 0x101) | 0) >>> 0, (R.ecx >>> 0)); // 453091: mov dword ptr [eax + 0x101], ecx
        R.m.w32(((R.eax + 0x118) | 0) >>> 0, (R.ecx >>> 0)); // 453097: mov dword ptr [eax + 0x118], ecx
        R.m.w32(((R.eax + 0x12c) | 0) >>> 0, (R.ecx >>> 0)); // 45309d: mov dword ptr [eax + 0x12c], ecx
        R.m.w32(((R.eax + 0x140) | 0) >>> 0, (R.ecx >>> 0)); // 4530a3: mov dword ptr [eax + 0x140], ecx
        R.m.w32(((R.eax + 0x154) | 0) >>> 0, (R.ecx >>> 0)); // 4530a9: mov dword ptr [eax + 0x154], ecx
        R.m.w8(((R.eax + 0x168) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530af: mov byte ptr [eax + 0x168], cl
        R.m.w8(((R.eax + 0x183) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530b5: mov byte ptr [eax + 0x183], cl
        R.m.w8(((R.eax + 0x19e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530bb: mov byte ptr [eax + 0x19e], cl
        R.m.w8(((R.eax + 0x1d6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530c1: mov byte ptr [eax + 0x1d6], cl
        R.m.w8(((R.eax + 0x210) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530c7: mov byte ptr [eax + 0x210], cl
        R.m.w8(((R.eax + 0x22b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4530cd: mov byte ptr [eax + 0x22b], cl
        R.m.w16(((R.eax + 0x247) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4530d3: mov word ptr [eax + 0x247], cx
        R.m.w16(((R.eax + 0x261) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4530da: mov word ptr [eax + 0x261], cx
        R.m.w32(((R.eax + 0x2a3) | 0) >>> 0, (R.ecx >>> 0)); // 4530e1: mov dword ptr [eax + 0x2a3], ecx
        R.m.w32(((R.eax + 0x2e2) | 0) >>> 0, (R.ecx >>> 0)); // 4530e7: mov dword ptr [eax + 0x2e2], ecx
        R.m.w16(((R.eax + 0x2f9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4530ed: mov word ptr [eax + 0x2f9], cx
        R.m.w32(((R.eax + 0x313) | 0) >>> 0, (R.ecx >>> 0)); // 4530f4: mov dword ptr [eax + 0x313], ecx
        R.m.w32(((R.eax + 0x33c) | 0) >>> 0, (R.ecx >>> 0)); // 4530fa: mov dword ptr [eax + 0x33c], ecx
        R.m.w32(((R.eax + 0x365) | 0) >>> 0, (R.ecx >>> 0)); // 453100: mov dword ptr [eax + 0x365], ecx
        R.m.w32(((R.eax + 0x36b) | 0) >>> 0, (R.ecx >>> 0)); // 453106: mov dword ptr [eax + 0x36b], ecx
        R.m.w32(((R.eax + 0x37d) | 0) >>> 0, (R.ecx >>> 0)); // 45310c: mov dword ptr [eax + 0x37d], ecx
        R.eax = (0x1) | 0; // 453112: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 453117: add esp, 0x200
        return R.ret(0); // 45311d: ret 
      default: throw new Error(`f_452fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
