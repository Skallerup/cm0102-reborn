// 0x8386f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5ca030=128t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8386f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8386f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8386f0:
        R.eax = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 8386f0: mov eax, dword ptr [0xae2378]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8386f5: sub esp, 0x200
        R.m.w32(((0xadadf8) | 0) >>> 0, (R.eax >>> 0)); // 8386fb: mov dword ptr [0xadadf8], eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 838700: shl eax, 2
        R.push(0x1); // 838703: push 1
        R.push((R.eax >>> 0)); // 838705: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 838706: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83870b: add esp, 8
        R.m.w32(((0xadadfc) | 0) >>> 0, (R.eax >>> 0)); // 83870e: mov dword ptr [0xadadfc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 838713: test eax, eax
        if (!R.zf) { pc = 0x838781; continue; } // 838715: jne 0x838781
        pc = 0x838717; continue;
      case 0x838717:
        R.ecx = (((R.esp) | 0)) | 0; // 838717: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 83871b: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 838722: push ecx
        R.push((R.edx >>> 0)); // 838723: push edx
        R.push((R.eax >>> 0)); // 838724: push eax
        R.push((R.eax >>> 0)); // 838725: push eax
        R.push(0xa801dc); // 838726: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83872b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 838730: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 838733: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 838737: lea ecx, [esp + 0x100]
        R.push(0x3896); // 83873e: push 0x3896
        R.push((R.eax >>> 0)); // 838743: push eax
        R.push((R.ecx >>> 0)); // 838744: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 838745: call 0x90d130
        R.push((R.eax >>> 0)); // 83874a: push eax
        R.push(0x9870e8); // 83874b: push 0x9870e8
        R.push(0xae24d0); // 838750: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 838755: call 0x944c9f
        R.push(0x0); // 83875a: push 0
        R.push(0xae24d0); // 83875c: push 0xae24d0
        R.push(0x9870e0); // 838761: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 838766: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 83876b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 83876e: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 838778: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 83877a: add esp, 0x200
        return R.ret(0); // 838780: ret 
      case 0x838781:
        R.push((R.esi >>> 0)); // 838781: push esi
        R.push((R.edi >>> 0)); // 838782: push edi
        R.edx = (0xb63d6c) | 0; // 838783: mov edx, 0xb63d6c
        pc = 0x838788; continue;
      case 0x838788:
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 838788: mov ecx, dword ptr [edx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83878b: test ecx, ecx
        if (R.zf) { pc = 0x8387b5; continue; } // 83878d: je 0x8387b5
        pc = 0x83878f; continue;
      case 0x83878f:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83878f: mov ecx, dword ptr [edx]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 838791: xor esi, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 838793: test ecx, ecx
        if (R.cLE) { pc = 0x8387b5; continue; } // 838795: jle 0x8387b5
        pc = 0x838797; continue;
      case 0x838797:
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 838797: mov ecx, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 83879a: mov ecx, dword ptr [ecx + esi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83879d: test ecx, ecx
        if (R.zf) { pc = 0x8387ae; continue; } // 83879f: je 0x8387ae
        pc = 0x8387a1; continue;
      case 0x8387a1:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8387a1: mov edi, dword ptr [ecx + 4]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8387a4: mov edi, dword ptr [edi]
        R.m.w32(((R.eax + R.edi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 8387a6: mov dword ptr [eax + edi*4], ecx
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 8387a9: mov eax, dword ptr [0xadadfc]
        pc = 0x8387ae; continue;
      case 0x8387ae:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8387ae: mov ecx, dword ptr [edx]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8387b0: inc esi
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8387b1: cmp esi, ecx
        if (R.cL) { pc = 0x838797; continue; } // 8387b3: jl 0x838797
        pc = 0x8387b5; continue;
      case 0x8387b5:
        R.edx = (R.add((R.edx >>> 0), 0x48, 32)) | 0; // 8387b5: add edx, 0x48
        R.sub((R.edx >>> 0), 0xb64744, 32); // 8387b8: cmp edx, 0xb64744
        if (R.cL) { pc = 0x838788; continue; } // 8387be: jl 0x838788
        pc = 0x8387c0; continue;
      case 0x8387c0:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8387c0: mov ecx, dword ptr [0xae2c74]
        R.call(0x5ca030, { n: 128, thisEcx: true, calleeClean: false }); // 8387c6: call 0x5ca030
        R.edi = (R.pop()) | 0; // 8387cb: pop edi
        R.eax = (0x1) | 0; // 8387cc: mov eax, 1
        R.esi = (R.pop()) | 0; // 8387d1: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8387d2: add esp, 0x200
        return R.ret(0); // 8387d8: ret 
      default: throw new Error(`f_8386f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
