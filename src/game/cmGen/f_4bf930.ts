// 0x4bf930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4bfa30=6, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4bf930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4bf930;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4bf930:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4bf930: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4bf934: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4bf93a: test eax, eax
        R.push((R.esi >>> 0)); // 4bf93c: push esi
        if (R.zf) { pc = 0x4bf9b4; continue; } // 4bf93d: je 0x4bf9b4
        pc = 0x4bf93f; continue;
      case 0x4bf93f:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4bf93f: mov edx, dword ptr [esp + 0x210]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4bf946: test edx, edx
        if (R.zf) { pc = 0x4bf9b4; continue; } // 4bf948: je 0x4bf9b4
        pc = 0x4bf94a; continue;
      case 0x4bf94a:
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4bf94a: mov esi, dword ptr [esp + 0x214]
        R.sub((R.esi >>> 0), 0x67, 32); // 4bf951: cmp esi, 0x67
        if (R.cL) { pc = 0x4bf9b4; continue; } // 4bf954: jl 0x4bf9b4
        pc = 0x4bf956; continue;
      case 0x4bf956:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 4bf956: mov ecx, dword ptr [eax + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4bf959: test ecx, ecx
        if (!R.zf) { pc = 0x4bf98f; continue; } // 4bf95b: jne 0x4bf98f
        pc = 0x4bf95d; continue;
      case 0x4bf95d:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4bf95d: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 4bf961: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 4bf968: push eax
        R.push((R.ecx >>> 0)); // 4bf969: push ecx
        R.push(0x0); // 4bf96a: push 0
        R.push(0x0); // 4bf96c: push 0
        R.push(0x99ec20); // 4bf96e: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4bf973: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4bf978: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4bf97b: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4bf97f: lea eax, [esp + 0x104]
        R.push(0x258f); // 4bf986: push 0x258f
        R.push((R.edx >>> 0)); // 4bf98b: push edx
        R.push((R.eax >>> 0)); // 4bf98c: push eax
        pc = 0x4bf9e4; continue; // 4bf98d: jmp 0x4bf9e4
      case 0x4bf98f:
        R.push((R.esi >>> 0)); // 4bf98f: push esi
        R.push((R.edx >>> 0)); // 4bf990: push edx
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4bf991: mov edx, dword ptr [esp + 0x214]
        R.push((R.edx >>> 0)); // 4bf998: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4bf999: mov dx, word ptr [eax + 0x30]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4bf99d: mov ax, word ptr [eax + 0x32]
        R.push((R.edx >>> 0)); // 4bf9a1: push edx
        R.push((R.eax >>> 0)); // 4bf9a2: push eax
        R.push((R.ecx >>> 0)); // 4bf9a3: push ecx
        R.call(0x4bfa30, { n: 6, thisEcx: false, calleeClean: false }); // 4bf9a4: call 0x4bfa30
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4bf9a9: add esp, 0x18
        R.esi = (R.pop()) | 0; // 4bf9ac: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4bf9ad: add esp, 0x200
        return R.ret(0); // 4bf9b3: ret 
      case 0x4bf9b4:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 4bf9b4: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4bf9bb: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 4bf9bf: push ecx
        R.push((R.edx >>> 0)); // 4bf9c0: push edx
        R.push(0x0); // 4bf9c1: push 0
        R.push(0x0); // 4bf9c3: push 0
        R.push(0x99ec20); // 4bf9c5: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4bf9ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4bf9cf: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4bf9d2: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 4bf9d9: lea ecx, [esp + 4]
        R.push(0x2587); // 4bf9dd: push 0x2587
        R.push((R.eax >>> 0)); // 4bf9e2: push eax
        R.push((R.ecx >>> 0)); // 4bf9e3: push ecx
        pc = 0x4bf9e4; continue;
      case 0x4bf9e4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4bf9e4: call 0x90d130
        R.push((R.eax >>> 0)); // 4bf9e9: push eax
        R.push(0x9870e8); // 4bf9ea: push 0x9870e8
        R.push(0xae24d0); // 4bf9ef: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4bf9f4: call 0x944c9f
        R.push(0x0); // 4bf9f9: push 0
        R.push(0xae24d0); // 4bf9fb: push 0xae24d0
        R.push(0x9870e0); // 4bfa00: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4bfa05: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4bfa0a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4bfa0d: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfa17: xor eax, eax
        R.esi = (R.pop()) | 0; // 4bfa19: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4bfa1a: add esp, 0x200
        return R.ret(0); // 4bfa20: ret 
      default: throw new Error(`f_4bf930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
