// 0x4c79a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c79a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c79a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c79a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4c79a0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4c79a4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c79aa: test eax, eax
        R.push((R.esi >>> 0)); // 4c79ac: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4c79ad: mov esi, ecx
        if (!R.zf) { pc = 0x4c79cd; continue; } // 4c79af: jne 0x4c79cd
        pc = 0x4c79b1; continue;
      case 0x4c79b1:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4c79b1: mov edx, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c79b4: mov ecx, dword ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c79b6: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4c79b8: test edx, edx
        if (R.cLE) { pc = 0x4c79cd; continue; } // 4c79ba: jle 0x4c79cd
        pc = 0x4c79bc; continue;
      case 0x4c79bc:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 4c79bc: cmp dword ptr [ecx], -1
        if (R.zf) { pc = 0x4c7ab4; continue; } // 4c79bf: je 0x4c7ab4
        pc = 0x4c79c5; continue;
      case 0x4c79c5:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c79c5: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x50, 32)) | 0; // 4c79c6: add ecx, 0x50
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c79c9: cmp eax, edx
        if (R.cL) { pc = 0x4c79bc; continue; } // 4c79cb: jl 0x4c79bc
        pc = 0x4c79cd; continue;
      case 0x4c79cd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c79cd: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4c79d0: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4c79d3: cmp ecx, eax
        if (!R.zf) { pc = 0x4c7aa8; continue; } // 4c79d5: jne 0x4c7aa8
        pc = 0x4c79db; continue;
      case 0x4c79db:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c79db: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 4c79dd: add eax, 0xc8
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4c79e2: test ecx, ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4c79e4: mov dword ptr [esi + 4], eax
        if (R.zf) { pc = 0x4c79fb; continue; } // 4c79e7: je 0x4c79fb
        pc = 0x4c79e9; continue;
      case 0x4c79e9:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c79e9: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c79ec: shl eax, 4
        R.push((R.eax >>> 0)); // 4c79ef: push eax
        R.push((R.ecx >>> 0)); // 4c79f0: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4c79f1: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c79f6: add esp, 8
        pc = 0x4c7a0a; continue; // 4c79f9: jmp 0x4c7a0a
      case 0x4c79fb:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c79fb: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c79fe: shl ecx, 4
        R.push((R.ecx >>> 0)); // 4c7a01: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4c7a02: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7a07: add esp, 4
        pc = 0x4c7a0a; continue;
      case 0x4c7a0a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7a0a: test eax, eax
        if (R.eax) { const b_ = (R.eax + Math.imul((R.m.u32(((R.esi + 4) | 0) >>> 0) - 200) | 0, 0x50)) | 0; for (let k = 0; k < 200 * 0x50; k++) R.m.w8(((b_ + k) | 0) >>> 0, 0); } R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4c7a0c: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x4c7aa8; continue; } // 4c7a0e: jne 0x4c7aa8
        pc = 0x4c7a14; continue;
      case 0x4c7a14:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4c7a14: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4c7a18: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 4c7a1f: push edx
        R.push((R.eax >>> 0)); // 4c7a20: push eax
        R.push(0x0); // 4c7a21: push 0
        R.push(0x0); // 4c7a23: push 0
        R.push(0x9a8190); // 4c7a25: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c7a2a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c7a2f: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 4c7a32: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 4c7a36: lea edx, [esp + 0x104]
        R.push(0x9a81c4); // 4c7a3d: push 0x9a81c4
        R.push(0x175); // 4c7a42: push 0x175
        R.push((R.ecx >>> 0)); // 4c7a47: push ecx
        R.push((R.edx >>> 0)); // 4c7a48: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4c7a49: call 0x90d130
        R.push((R.eax >>> 0)); // 4c7a4e: push eax
        R.push(0x9a8120); // 4c7a4f: push 0x9a8120
        R.push(0xae24d0); // 4c7a54: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 4c7a59: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 4c7a5e: add esp, 0x1c
        R.push(0x9a8108); // 4c7a61: push 0x9a8108
        R.push(0xae28bc); // 4c7a66: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c7a6b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c7a70: add esp, 8
        R.push(0xae24d0); // 4c7a73: push 0xae24d0
        R.push(0x9a7ff8); // 4c7a78: push 0x9a7ff8
        R.push(0xae26c4); // 4c7a7d: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 4c7a82: call 0x66f4e0
        R.push(0x0); // 4c7a87: push 0
        R.push(0xae26c4); // 4c7a89: push 0xae26c4
        R.push(0xae28bc); // 4c7a8e: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 4c7a93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4c7a98: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4c7a9b: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 4c7a9e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4c7a9f: add esp, 0x200
        return R.ret(1); // 4c7aa5: ret 4
      case 0x4c7aa8:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4c7aa8: mov eax, dword ptr [esi + 8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c7aab: inc eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4c7aac: mov dword ptr [esi + 8], eax
        R.esi = ((R.eax >>> 0)) | 0; // 4c7aaf: mov esi, eax
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 4c7ab1: lea eax, [esi - 1]
        pc = 0x4c7ab4; continue;
      case 0x4c7ab4:
        R.esi = (R.pop()) | 0; // 4c7ab4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4c7ab5: add esp, 0x200
        return R.ret(1); // 4c7abb: ret 4
      default: throw new Error(`f_4c79a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
