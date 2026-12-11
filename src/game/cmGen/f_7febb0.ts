// 0x7febb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7febb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7febb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7febb0:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7febb0: movsx eax, word ptr [ecx + 0x382a]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7febb7: sub esp, 0x200
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7febbd: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7febc0: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7febc3: mov ecx, dword ptr [eax + ecx + 0x7e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7febca: test ecx, ecx
        if (!R.zf) { pc = 0x7fec42; continue; } // 7febcc: jne 0x7fec42
        pc = 0x7febce; continue;
      case 0x7febce:
        R.ecx = (((R.esp) | 0)) | 0; // 7febce: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 7febd2: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 7febd9: push ecx
        R.push((R.edx >>> 0)); // 7febda: push edx
        R.push(0x0); // 7febdb: push 0
        R.push(0x0); // 7febdd: push 0
        R.push(0xa7ddbc); // 7febdf: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7febe4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7febe9: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 7febec: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7febf0: lea ecx, [esp + 0x100]
        R.push(0x5ce); // 7febf7: push 0x5ce
        R.push((R.eax >>> 0)); // 7febfc: push eax
        R.push((R.ecx >>> 0)); // 7febfd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7febfe: call 0x90d130
        R.push((R.eax >>> 0)); // 7fec03: push eax
        R.push(0x9870e8); // 7fec04: push 0x9870e8
        R.push(0xae24d0); // 7fec09: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7fec0e: call 0x944c9f
        R.push(0x0); // 7fec13: push 0
        R.push(0xae24d0); // 7fec15: push 0xae24d0
        R.push(0x9870e0); // 7fec1a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7fec1f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7fec24: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7fec27: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7fec31: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7fec36: call 0x5a8f60
        R.push(0xffffffff); // 7fec3b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7fec3d: call 0x945934
        pc = 0x7fec42; continue;
      case 0x7fec42:
        R.edx = (R.m.u32(((R.ecx + 0x1f8) | 0) >>> 0)) | 0; // 7fec42: mov edx, dword ptr [ecx + 0x1f8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7fec48: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7fec4a: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7fec4c: sete al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fec4f: add esp, 0x200
        return R.ret(0); // 7fec55: ret 
      default: throw new Error(`f_7febb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
