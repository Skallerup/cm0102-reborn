// 0x7fec60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fec60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fec60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7fec60:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fec60: movsx eax, word ptr [ecx + 0x382a]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7fec67: sub esp, 0x200
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fec6d: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fec70: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7fec73: mov ecx, dword ptr [eax + ecx + 0x7e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fec7a: test ecx, ecx
        if (!R.zf) { pc = 0x7fecf2; continue; } // 7fec7c: jne 0x7fecf2
        pc = 0x7fec7e; continue;
      case 0x7fec7e:
        R.ecx = (((R.esp) | 0)) | 0; // 7fec7e: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 7fec82: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 7fec89: push ecx
        R.push((R.edx >>> 0)); // 7fec8a: push edx
        R.push(0x0); // 7fec8b: push 0
        R.push(0x0); // 7fec8d: push 0
        R.push(0xa7ddbc); // 7fec8f: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7fec94: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7fec99: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 7fec9c: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7feca0: lea ecx, [esp + 0x100]
        R.push(0x5e1); // 7feca7: push 0x5e1
        R.push((R.eax >>> 0)); // 7fecac: push eax
        R.push((R.ecx >>> 0)); // 7fecad: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7fecae: call 0x90d130
        R.push((R.eax >>> 0)); // 7fecb3: push eax
        R.push(0x9870e8); // 7fecb4: push 0x9870e8
        R.push(0xae24d0); // 7fecb9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7fecbe: call 0x944c9f
        R.push(0x0); // 7fecc3: push 0
        R.push(0xae24d0); // 7fecc5: push 0xae24d0
        R.push(0x9870e0); // 7fecca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7feccf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7fecd4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7fecd7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7fece1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7fece6: call 0x5a8f60
        R.push(0xffffffff); // 7feceb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7feced: call 0x945934
        pc = 0x7fecf2; continue;
      case 0x7fecf2:
        R.eax = (R.m.u32(((R.ecx + 0x1f4) | 0) >>> 0)) | 0; // 7fecf2: mov eax, dword ptr [ecx + 0x1f4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fecf8: test eax, eax
        if (R.zf) { pc = 0x7fed19; continue; } // 7fecfa: je 0x7fed19
        pc = 0x7fecfc; continue;
      case 0x7fecfc:
        R.eax = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 7fecfc: mov eax, dword ptr [esp + 0x204]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fed03: test eax, eax
        if (!R.zf) { pc = 0x7fed0e; continue; } // 7fed05: jne 0x7fed0e
        pc = 0x7fed07; continue;
      case 0x7fed07:
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 7fed07: mov eax, dword ptr [ecx + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fed0a: test eax, eax
        if (!R.zf) { pc = 0x7fed19; continue; } // 7fed0c: jne 0x7fed19
        pc = 0x7fed0e; continue;
      case 0x7fed0e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7fed0e: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fed10: add esp, 0x200
        return R.ret(1); // 7fed16: ret 4
      case 0x7fed19:
        R.eax = (0x1) | 0; // 7fed19: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fed1e: add esp, 0x200
        return R.ret(1); // 7fed24: ret 4
      default: throw new Error(`f_7fec60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
