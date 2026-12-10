// 0x8961e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1, 9452ca=1t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8961e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8961e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8961e0:
        R.push((R.ebx >>> 0)); // 8961e0: push ebx
        R.push((R.esi >>> 0)); // 8961e1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8961e2: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8961e4: xor ebx, ebx
        R.push((R.edi >>> 0)); // 8961e6: push edi
        R.eax = (R.m.u32(((R.esi + 0x5f1) | 0) >>> 0)) | 0; // 8961e7: mov eax, dword ptr [esi + 0x5f1]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8961ed: cmp eax, ebx
        if (R.zf) { pc = 0x89621d; continue; } // 8961ef: je 0x89621d
        pc = 0x8961f1; continue;
      case 0x8961f1:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 8961f1: mov ecx, dword ptr [eax - 4]
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 8961f4: lea edi, [eax - 4]
        R.push(0x5a53c0); // 8961f7: push 0x5a53c0
        R.push((R.ecx >>> 0)); // 8961fc: push ecx
        R.push(0x18e3); // 8961fd: push 0x18e3
        R.push((R.eax >>> 0)); // 896202: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 896203: call 0x9462bb
        R.push((R.edi >>> 0)); // 896208: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 896209: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 89620e: add esp, 4
        R.m.w32(((R.esi + 0x5f1) | 0) >>> 0, (R.ebx >>> 0)); // 896211: mov dword ptr [esi + 0x5f1], ebx
        R.m.w32(((R.esi + 0x5f5) | 0) >>> 0, (R.ebx >>> 0)); // 896217: mov dword ptr [esi + 0x5f5], ebx
        pc = 0x89621d; continue;
      case 0x89621d:
        R.eax = (R.m.u32(((R.esi + 0x5f9) | 0) >>> 0)) | 0; // 89621d: mov eax, dword ptr [esi + 0x5f9]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 896223: cmp eax, ebx
        if (R.zf) { pc = 0x896253; continue; } // 896225: je 0x896253
        pc = 0x896227; continue;
      case 0x896227:
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 896227: mov edx, dword ptr [eax - 4]
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 89622a: lea edi, [eax - 4]
        R.push(0x5a53c0); // 89622d: push 0x5a53c0
        R.push((R.edx >>> 0)); // 896232: push edx
        R.push(0x18e3); // 896233: push 0x18e3
        R.push((R.eax >>> 0)); // 896238: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 896239: call 0x9462bb
        R.push((R.edi >>> 0)); // 89623e: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 89623f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 896244: add esp, 4
        R.m.w32(((R.esi + 0x5f9) | 0) >>> 0, (R.ebx >>> 0)); // 896247: mov dword ptr [esi + 0x5f9], ebx
        R.m.w32(((R.esi + 0x5fd) | 0) >>> 0, (R.ebx >>> 0)); // 89624d: mov dword ptr [esi + 0x5fd], ebx
        pc = 0x896253; continue;
      case 0x896253:
        R.eax = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 896253: mov eax, dword ptr [esi + 0x601]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 896259: cmp eax, ebx
        if (R.zf) { pc = 0x896272; continue; } // 89625b: je 0x896272
        pc = 0x89625d; continue;
      case 0x89625d:
        R.push((R.eax >>> 0)); // 89625d: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 89625e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 896263: add esp, 4
        R.m.w32(((R.esi + 0x601) | 0) >>> 0, (R.ebx >>> 0)); // 896266: mov dword ptr [esi + 0x601], ebx
        R.m.w32(((R.esi + 0x605) | 0) >>> 0, (R.ebx >>> 0)); // 89626c: mov dword ptr [esi + 0x605], ebx
        pc = 0x896272; continue;
      case 0x896272:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 896272: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 896274: cmp eax, ebx
        if (R.zf) { pc = 0x896286; continue; } // 896276: je 0x896286
        pc = 0x896278; continue;
      case 0x896278:
        R.push((R.eax >>> 0)); // 896278: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 896279: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 89627e: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 896281: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 896283: mov dword ptr [esi + 4], ebx
        pc = 0x896286; continue;
      case 0x896286:
        R.edi = (R.pop()) | 0; // 896286: pop edi
        R.esi = (R.pop()) | 0; // 896287: pop esi
        R.ebx = (R.pop()) | 0; // 896288: pop ebx
        return R.ret(0); // 896289: ret 
      default: throw new Error(`f_8961e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
