// 0x92e7f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6827d0=1tc, 6835c0=0t, 7e9180=1tc, 90d130=0, 92d0f0=1tc, 92d540=2tc, 92e940=0t, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92e7f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92e7f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92e7f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 92e7f0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 92e7f6: push ebx
        R.push((R.esi >>> 0)); // 92e7f7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92e7f8: mov esi, ecx
        R.call(0x92e940, { n: 0, thisEcx: true, calleeClean: false }); // 92e7fa: call 0x92e940
        R.ebx = ((R.eax >>> 0)) | 0; // 92e7ff: mov ebx, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92e801: mov ecx, esi
        R.push((R.ebx >>> 0)); // 92e803: push ebx
        R.call(0x92d0f0, { n: 1, thisEcx: true, calleeClean: true }); // 92e804: call 0x92d0f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92e809: test eax, eax
        if (!R.zf) { pc = 0x92e83f; continue; } // 92e80b: jne 0x92e83f
        pc = 0x92e80d; continue;
      case 0x92e80d:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92e80d: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 92e811: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 92e818: push eax
        R.push((R.ecx >>> 0)); // 92e819: push ecx
        R.push(0x0); // 92e81a: push 0
        R.push(0x0); // 92e81c: push 0
        R.push(0xad5888); // 92e81e: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e823: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e828: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 92e82b: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 92e82f: lea eax, [esp + 0x108]
        R.push(0x46d); // 92e836: push 0x46d
        R.push((R.edx >>> 0)); // 92e83b: push edx
        R.push((R.eax >>> 0)); // 92e83c: push eax
        pc = 0x92e8b7; continue; // 92e83d: jmp 0x92e8b7
      case 0x92e83f:
        R.ecx = ((R.esi >>> 0)) | 0; // 92e83f: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 92e841: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92e846: test eax, eax
        if (!R.zf) { pc = 0x92e87a; continue; } // 92e848: jne 0x92e87a
        pc = 0x92e84a; continue;
      case 0x92e84a:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 92e84a: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 92e851: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 92e855: push ecx
        R.push((R.edx >>> 0)); // 92e856: push edx
        R.push((R.eax >>> 0)); // 92e857: push eax
        R.push((R.eax >>> 0)); // 92e858: push eax
        R.push(0xad5888); // 92e859: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e85e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e863: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 92e866: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 92e86d: lea ecx, [esp + 8]
        R.push(0x473); // 92e871: push 0x473
        R.push((R.eax >>> 0)); // 92e876: push eax
        R.push((R.ecx >>> 0)); // 92e877: push ecx
        pc = 0x92e8b7; continue; // 92e878: jmp 0x92e8b7
      case 0x92e87a:
        R.push(0x0); // 92e87a: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 92e87c: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 92e87e: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92e883: test eax, eax
        if (!R.zf) { pc = 0x92e8f3; continue; } // 92e885: jne 0x92e8f3
        pc = 0x92e887; continue;
      case 0x92e887:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 92e887: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 92e88e: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 92e892: push edx
        R.push((R.eax >>> 0)); // 92e893: push eax
        R.push(0x0); // 92e894: push 0
        R.push(0x0); // 92e896: push 0
        R.push(0xad5888); // 92e898: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e89d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e8a2: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 92e8a5: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 92e8ac: lea edx, [esp + 8]
        R.push(0x47a); // 92e8b0: push 0x47a
        R.push((R.ecx >>> 0)); // 92e8b5: push ecx
        R.push((R.edx >>> 0)); // 92e8b6: push edx
        pc = 0x92e8b7; continue;
      case 0x92e8b7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e8b7: call 0x90d130
        R.push((R.eax >>> 0)); // 92e8bc: push eax
        R.push(0x9870e8); // 92e8bd: push 0x9870e8
        R.push(0xae24d0); // 92e8c2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e8c7: call 0x944c9f
        R.push(0x0); // 92e8cc: push 0
        R.push(0xae24d0); // 92e8ce: push 0xae24d0
        R.push(0x9870e0); // 92e8d3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e8d8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e8dd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92e8e0: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 92e8ea: pop esi
        R.ebx = (R.pop()) | 0; // 92e8eb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92e8ec: add esp, 0x200
        return R.ret(0); // 92e8f2: ret 
      case 0x92e8f3:
        R.push((R.edi >>> 0)); // 92e8f3: push edi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 92e8f4: mov dword ptr [esi + 0x45], 1
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92e8fb: xor edi, edi
        pc = 0x92e8fd; continue;
      case 0x92e8fd:
        R.push((R.ebx >>> 0)); // 92e8fd: push ebx
        R.push((R.edi >>> 0)); // 92e8fe: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 92e8ff: mov ecx, esi
        R.call(0x92d540, { n: 2, thisEcx: true, calleeClean: true }); // 92e901: call 0x92d540
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 92e906: inc edi
        R.sub((R.edi >>> 0), 0x7, 32); // 92e907: cmp edi, 7
        if (R.cL) { pc = 0x92e8fd; continue; } // 92e90a: jl 0x92e8fd
        pc = 0x92e90c; continue;
      case 0x92e90c:
        R.push((R.ebx >>> 0)); // 92e90c: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92e90d: call 0x9452ca
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92e912: mov eax, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e914: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 92e917: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 92e919: call dword ptr [eax + 0x5c]
        R.edx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 92e91c: mov edx, dword ptr [0xae28f0]
        R.push(0x0); // 92e922: push 0
        R.ecx = (((R.m.u8(((R.esi + 0x50) | 0) >>> 0)) << 24 >> 24)) | 0; // 92e924: movsx ecx, byte ptr [esi + 0x50]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 92e928: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 92e92a: mov ecx, dword ptr [eax + ecx*4]
        R.call(0x7e9180, { n: 1, thisEcx: true, calleeClean: true }); // 92e92d: call 0x7e9180
        R.edi = (R.pop()) | 0; // 92e932: pop edi
        R.esi = (R.pop()) | 0; // 92e933: pop esi
        R.ebx = (R.pop()) | 0; // 92e934: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92e935: add esp, 0x200
        return R.ret(0); // 92e93b: ret 
      default: throw new Error(`f_92e7f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
