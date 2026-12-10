// 0x93e8c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93e970=7, 93fb70=1, 944180=2, 944350=1, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93e8c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93e8c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93e8c0:
        R.push((R.ebp >>> 0)); // 93e8c0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 93e8c1: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e8c3: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 93e8c6: push esi
        R.push((R.edi >>> 0)); // 93e8c7: push edi
        R.push(0x0); // 93e8c8: push 0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93e8ca: mov ecx, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 93e8cd: add ecx, 0x10
        R.push((R.ecx >>> 0)); // 93e8d0: push ecx
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 93e8d1: call 0x947998
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 93e8d6: mov edx, dword ptr [ebp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e8d9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e8dc: test eax, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93e8de: mov dword ptr [edx], eax
        if (!R.zf) { pc = 0x93e954; continue; } // 93e8e0: jne 0x93e954
        pc = 0x93e8e2; continue;
      case 0x93e8e2:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e8e2: mov esi, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e8e5: mov eax, dword ptr [esi + 4]
        R.sub(R.m.u32(((R.eax + 0x9c) | 0) >>> 0), 0xaa005501, 32); // 93e8e8: cmp dword ptr [eax + 0x9c], 0xaa005501
        if (R.zf) { pc = 0x93e902; continue; } // 93e8f2: je 0x93e902
        pc = 0x93e8f4; continue;
      case 0x93e8f4:
        R.push(0x2723); // 93e8f4: push 0x2723
        R.push((R.eax >>> 0)); // 93e8f9: push eax
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93e8fa: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e8ff: add esp, 8
        pc = 0x93e902; continue;
      case 0x93e902:
        R.edi = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 93e902: mov edi, dword ptr [ebp + 0x1c]
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 93e905: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 93e908: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93e90b: mov edx, dword ptr [ebp + 0x10]
        R.push((R.edi >>> 0)); // 93e90e: push edi
        R.push((R.eax >>> 0)); // 93e90f: push eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 93e910: mov eax, dword ptr [ebp + 0xc]
        R.push((R.ecx >>> 0)); // 93e913: push ecx
        R.push((R.edx >>> 0)); // 93e914: push edx
        R.push(0x0); // 93e915: push 0
        R.push((R.eax >>> 0)); // 93e917: push eax
        R.push((R.esi >>> 0)); // 93e918: push esi
        R.m.w32(((R.esi + 0xe2) | 0) >>> 0, 0x0); // 93e919: mov dword ptr [esi + 0xe2], 0
        R.call(0x93e970, { n: 7, thisEcx: false, calleeClean: false }); // 93e923: call 0x93e970
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93e928: add esp, 0x1c
        R.m.w32(((R.esi + 0x90) | 0) >>> 0, 0x1); // 93e92b: mov dword ptr [esi + 0x90], 1
        R.logic((R.edi >>> 0) & 0x100, 32); // 93e935: test edi, 0x100
        R.m.w32(((R.esi + 0xac) | 0) >>> 0, 0x0); // 93e93b: mov dword ptr [esi + 0xac], 0
        if (R.zf) { pc = 0x93e963; continue; } // 93e945: je 0x93e963
        pc = 0x93e947; continue;
      case 0x93e947:
        R.push((R.esi >>> 0)); // 93e947: push esi
        R.call(0x93fb70, { n: 1, thisEcx: false, calleeClean: false }); // 93e948: call 0x93fb70
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e94d: add esp, 4
        R.edi = (R.pop()) | 0; // 93e950: pop edi
        R.esi = (R.pop()) | 0; // 93e951: pop esi
        R.ebp = (R.pop()) | 0; // 93e952: pop ebp
        return R.ret(0); // 93e953: ret 
      case 0x93e954:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e954: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 93e957: mov edx, dword ptr [ecx + 4]
        R.push((R.edx >>> 0)); // 93e95a: push edx
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 93e95b: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e960: add esp, 4
        pc = 0x93e963; continue;
      case 0x93e963:
        R.edi = (R.pop()) | 0; // 93e963: pop edi
        R.esi = (R.pop()) | 0; // 93e964: pop esi
        R.ebp = (R.pop()) | 0; // 93e965: pop ebp
        return R.ret(0); // 93e966: ret 
      default: throw new Error(`f_93e8c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
