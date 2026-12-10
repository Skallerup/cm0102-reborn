// 0x936840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_936840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x936840;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x936840:
        R.push((R.esi >>> 0)); // 936840: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 936841: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 936845: test esi, esi
        if (R.zf) { pc = 0x9368d1; continue; } // 936847: je 0x9368d1
        pc = 0x93684d; continue;
      case 0x93684d:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xa5a0f5a5, 32); // 93684d: cmp dword ptr [esi], 0xa5a0f5a5
        if (!R.zf) { pc = 0x936861; continue; } // 936853: jne 0x936861
        pc = 0x936855; continue;
      case 0x936855:
        R.sub(R.m.u32(((R.esi + 0x44c) | 0) >>> 0), 0xfa55af0, 32); // 936855: cmp dword ptr [esi + 0x44c], 0xfa55af0
        if (R.zf) { pc = 0x936866; continue; } // 93685f: je 0x936866
        pc = 0x936861; continue;
      case 0x936861:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 936861: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 936864: pop esi
        return R.ret(0); // 936865: ret 
      case 0x936866:
        R.eax = (R.m.u32(((R.esi + 0x3d0) | 0) >>> 0)) | 0; // 936866: mov eax, dword ptr [esi + 0x3d0]
        R.push((R.edi >>> 0)); // 93686c: push edi
        R.edi = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 93686d: mov edi, dword ptr [esi + 0x444]
        R.push((R.eax >>> 0)); // 936873: push eax
        R.push((R.edi >>> 0)); // 936874: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 936875: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x3c8) | 0) >>> 0)) | 0; // 93687a: mov ecx, dword ptr [esi + 0x3c8]
        R.push((R.ecx >>> 0)); // 936880: push ecx
        R.push((R.edi >>> 0)); // 936881: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 936882: call 0x9445d0
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 936887: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 93688a: push edx
        R.push((R.edi >>> 0)); // 93688b: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93688c: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 936891: mov eax, dword ptr [esi + 0x28]
        R.push((R.eax >>> 0)); // 936894: push eax
        R.push((R.edi >>> 0)); // 936895: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 936896: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 93689b: mov ecx, dword ptr [esi + 0x2c]
        R.push((R.ecx >>> 0)); // 93689e: push ecx
        R.push((R.edi >>> 0)); // 93689f: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9368a0: call 0x9445d0
        R.edx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 9368a5: mov edx, dword ptr [esi + 0x34]
        R.push((R.edx >>> 0)); // 9368a8: push edx
        R.push((R.edi >>> 0)); // 9368a9: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9368aa: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 9368af: mov eax, dword ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 9368b2: push eax
        R.push((R.edi >>> 0)); // 9368b3: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9368b4: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x58) | 0) >>> 0)) | 0; // 9368b9: mov ecx, dword ptr [esi + 0x58]
        R.push((R.ecx >>> 0)); // 9368bc: push ecx
        R.push((R.edi >>> 0)); // 9368bd: push edi
        R.call(0x9445d0, { n: 16, thisEcx: false, calleeClean: false }); // 9368be: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9368c3: add esp, 0x40
        R.push((R.esi >>> 0)); // 9368c6: push esi
        R.push((R.edi >>> 0)); // 9368c7: push edi
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 9368c8: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9368cd: add esp, 8
        R.edi = (R.pop()) | 0; // 9368d0: pop edi
        pc = 0x9368d1; continue;
      case 0x9368d1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9368d1: xor eax, eax
        R.esi = (R.pop()) | 0; // 9368d3: pop esi
        return R.ret(0); // 9368d4: ret 
      default: throw new Error(`f_936840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
