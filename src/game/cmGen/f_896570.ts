// 0x896570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x896570:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 896570: mov ax, word ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 896575: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 89657b: test ax, ax
        if (R.cL) { pc = 0x8965f0; continue; } // 89657e: jl 0x8965f0
        pc = 0x896580; continue;
      case 0x896580:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 896580: mov edx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 896587: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 896588: test edx, edx
        R.edx = (R.m.u32(((R.ecx + 0x5fd) | 0) >>> 0)) | 0; // 89658a: mov edx, dword ptr [ecx + 0x5fd]
        if (R.zf) { pc = 0x896596; continue; } // 896590: je 0x896596
        pc = 0x896592; continue;
      case 0x896592:
        R.esi = ((R.edx >>> 0)) | 0; // 896592: mov esi, edx
        pc = 0x89659e; continue; // 896594: jmp 0x89659e
      case 0x896596:
        R.esi = (R.m.u32(((R.ecx + 0x5f5) | 0) >>> 0)) | 0; // 896596: mov esi, dword ptr [ecx + 0x5f5]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 89659c: add esi, edx
        pc = 0x89659e; continue;
      case 0x89659e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 89659e: movsx eax, ax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8965a1: cmp eax, esi
        R.esi = (R.pop()) | 0; // 8965a3: pop esi
        if (!R.cL) { pc = 0x8965f0; continue; } // 8965a4: jge 0x8965f0
        pc = 0x8965a6; continue;
      case 0x8965a6:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8965a6: cmp eax, edx
        if (!R.cL) { pc = 0x8965cc; continue; } // 8965a8: jge 0x8965cc
        pc = 0x8965aa; continue;
      case 0x8965aa:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8965aa: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8965ad: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8965b0: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8965b2: lea edx, [eax + edx*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 8965b5: lea edx, [edx + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8965b8: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x5f9) | 0) >>> 0)) | 0; // 8965bb: mov edx, dword ptr [ecx + 0x5f9]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8965c1: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8965c3: add esp, 0x200
        return R.ret(2); // 8965c9: ret 8
      case 0x8965cc:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8965cc: sub eax, edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8965ce: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8965d1: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8965d4: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8965d6: lea edx, [eax + edx*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 8965d9: lea edx, [edx + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8965dc: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x5f1) | 0) >>> 0)) | 0; // 8965df: mov edx, dword ptr [ecx + 0x5f1]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8965e5: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8965e7: add esp, 0x200
        return R.ret(2); // 8965ed: ret 8
      case 0x8965f0:
        R.eax = (((R.esp) | 0)) | 0; // 8965f0: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 8965f4: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 8965fb: push eax
        R.push((R.ecx >>> 0)); // 8965fc: push ecx
        R.push(0x0); // 8965fd: push 0
        R.push(0x0); // 8965ff: push 0
        R.push(0xa8b908); // 896601: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896606: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89660b: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 89660e: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 896612: lea eax, [esp + 0x100]
        R.push(0x265); // 896619: push 0x265
        R.push((R.edx >>> 0)); // 89661e: push edx
        R.push((R.eax >>> 0)); // 89661f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 896620: call 0x90d130
        R.push((R.eax >>> 0)); // 896625: push eax
        R.push(0x9870e8); // 896626: push 0x9870e8
        R.push(0xae24d0); // 89662b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 896630: call 0x944c9f
        R.push(0x0); // 896635: push 0
        R.push(0xae24d0); // 896637: push 0xae24d0
        R.push(0x9870e0); // 89663c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 896641: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896646: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 896649: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896653: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896655: add esp, 0x200
        return R.ret(2); // 89665b: ret 8
      default: throw new Error(`f_896570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
