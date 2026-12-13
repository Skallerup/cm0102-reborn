// 0x55e1d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f110=2c, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55e1d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55e1d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x55e1d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 55e1d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 55e1d4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e1da: test eax, eax
        if (!R.zf) { pc = 0x55e252; continue; } // 55e1dc: jne 0x55e252
        pc = 0x55e1de; continue;
      case 0x55e1de:
        R.eax = (((R.esp) | 0)) | 0; // 55e1de: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 55e1e2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 55e1e9: push eax
        R.push((R.ecx >>> 0)); // 55e1ea: push ecx
        R.push(0x0); // 55e1eb: push 0
        R.push(0x0); // 55e1ed: push 0
        R.push(0x9b8f18); // 55e1ef: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55e1f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55e1f9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 55e1fc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 55e200: lea eax, [esp + 0x100]
        R.push(0x16f4); // 55e207: push 0x16f4
        R.push((R.edx >>> 0)); // 55e20c: push edx
        R.push((R.eax >>> 0)); // 55e20d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55e20e: call 0x90d130
        R.push((R.eax >>> 0)); // 55e213: push eax
        R.push(0x9870e8); // 55e214: push 0x9870e8
        R.push(0xae24d0); // 55e219: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55e21e: call 0x944c9f
        R.push(0x0); // 55e223: push 0
        R.push(0xae24d0); // 55e225: push 0xae24d0
        R.push(0x9870e0); // 55e22a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55e22f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55e234: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 55e237: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 55e241: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 55e246: call 0x5a8f60
        R.push(0xffffffff); // 55e24b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 55e24d: call 0x945934
        pc = 0x55e252; continue;
      case 0x55e252:
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 55e252: mov edx, dword ptr [eax + 0x61]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 55e255: test edx, edx
        if (!R.zf) { pc = 0x55e2cd; continue; } // 55e257: jne 0x55e2cd
        pc = 0x55e259; continue;
      case 0x55e259:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 55e259: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 55e260: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 55e264: push ecx
        R.push((R.edx >>> 0)); // 55e265: push edx
        R.push(0x0); // 55e266: push 0
        R.push(0x0); // 55e268: push 0
        R.push(0x9b8f18); // 55e26a: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55e26f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55e274: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 55e277: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 55e27e: lea ecx, [esp]
        R.push(0x16f8); // 55e282: push 0x16f8
        R.push((R.eax >>> 0)); // 55e287: push eax
        R.push((R.ecx >>> 0)); // 55e288: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55e289: call 0x90d130
        R.push((R.eax >>> 0)); // 55e28e: push eax
        R.push(0x9870e8); // 55e28f: push 0x9870e8
        R.push(0xae24d0); // 55e294: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55e299: call 0x944c9f
        R.push(0x0); // 55e29e: push 0
        R.push(0xae24d0); // 55e2a0: push 0xae24d0
        R.push(0x9870e0); // 55e2a5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55e2aa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55e2af: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 55e2b2: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 55e2bc: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 55e2c1: call 0x5a8f60
        R.push(0xffffffff); // 55e2c6: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 55e2c8: call 0x945934
        pc = 0x55e2cd; continue;
      case 0x55e2cd:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55e2cd: mov eax, dword ptr [eax]
        R.edx = (((R.eax * 8) | 0)) | 0; // 55e2cf: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55e2d6: sub edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 55e2d8: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 55e2db: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 55e2de: mov ecx, dword ptr [ecx + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55e2e1: add eax, edx
        R.edx = (((R.eax + 0x18) | 0)) | 0; // 55e2e3: lea edx, [eax + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 55e2e6: add eax, 0x14
        R.push((R.edx >>> 0)); // 55e2e9: push edx
        R.push((R.eax >>> 0)); // 55e2ea: push eax
        R.call(0x58f110, { n: 2, thisEcx: false, calleeClean: true }); // 55e2eb: call 0x58f110
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55e2f0: add esp, 0x200
        return R.ret(1); // 55e2f6: ret 4
      default: throw new Error(`f_55e1d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
