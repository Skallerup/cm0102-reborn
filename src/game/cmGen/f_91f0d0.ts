// 0x91f0d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 91f640=128t, 91f800=128t, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91f0d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91f0d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91f0d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 91f0d0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 91f0d6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91f0d7: mov esi, ecx
        R.sub(R.m.u32(((R.esi + 0x30) | 0) >>> 0), 0x1, 32); // 91f0d9: cmp dword ptr [esi + 0x30], 1
        if (!R.zf) { pc = 0x91f0fe; continue; } // 91f0dd: jne 0x91f0fe
        pc = 0x91f0df; continue;
      case 0x91f0df:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 91f0df: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 91f0e4: mov ecx, dword ptr [0x9cf778]
        R.push(0x1); // 91f0ea: push 1
        R.push(0x1); // 91f0ec: push 1
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 91f0ee: mov ecx, dword ptr [eax + ecx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91f0f1: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 91f0f3: call dword ptr [edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91f0f6: test al, al
        if (R.zf) { pc = 0x91f194; continue; } // 91f0f8: je 0x91f194
        pc = 0x91f0fe; continue;
      case 0x91f0fe:
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 91f0fe: mov ecx, dword ptr [esi + 0x2c]
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 91f101: mov eax, dword ptr [esi + 0x30]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 91f104: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 91f105: cmp eax, ecx
        if (R.cL) { pc = 0x91f174; continue; } // 91f107: jl 0x91f174
        pc = 0x91f109; continue;
      case 0x91f109:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 91f109: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 91f10d: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 91f114: push edx
        R.push((R.eax >>> 0)); // 91f115: push eax
        R.push(0x0); // 91f116: push 0
        R.push(0x0); // 91f118: push 0
        R.push(0xad4afc); // 91f11a: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f11f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f124: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 91f127: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 91f12b: lea edx, [esp + 0x104]
        R.push(0x329); // 91f132: push 0x329
        R.push((R.ecx >>> 0)); // 91f137: push ecx
        R.push((R.edx >>> 0)); // 91f138: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f139: call 0x90d130
        R.push((R.eax >>> 0)); // 91f13e: push eax
        R.push(0x9870e8); // 91f13f: push 0x9870e8
        R.push(0xae24d0); // 91f144: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f149: call 0x944c9f
        R.push(0x0); // 91f14e: push 0
        R.push(0xae24d0); // 91f150: push 0xae24d0
        R.push(0x9870e0); // 91f155: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91f15a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91f15f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91f162: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 91f16c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91f16d: add esp, 0x200
        return R.ret(0); // 91f173: ret 
      case 0x91f174:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91f174: inc eax
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 91f175: mov dword ptr [esi + 0x30], eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 91f178: dec eax
        if (R.zf) { pc = 0x91f18d; continue; } // 91f179: je 0x91f18d
        pc = 0x91f17b; continue;
      case 0x91f17b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 91f17b: dec eax
        if (!R.zf) { pc = 0x91f194; continue; } // 91f17c: jne 0x91f194
        pc = 0x91f17e; continue;
      case 0x91f17e:
        R.ecx = ((R.esi >>> 0)) | 0; // 91f17e: mov ecx, esi
        R.call(0x91f800, { n: 128, thisEcx: true, calleeClean: false }); // 91f180: call 0x91f800
        R.esi = (R.pop()) | 0; // 91f185: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91f186: add esp, 0x200
        return R.ret(0); // 91f18c: ret 
      case 0x91f18d:
        R.ecx = ((R.esi >>> 0)) | 0; // 91f18d: mov ecx, esi
        R.call(0x91f640, { n: 128, thisEcx: true, calleeClean: false }); // 91f18f: call 0x91f640
        pc = 0x91f194; continue;
      case 0x91f194:
        R.esi = (R.pop()) | 0; // 91f194: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91f195: add esp, 0x200
        return R.ret(0); // 91f19b: ret 
      default: throw new Error(`f_91f0d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
