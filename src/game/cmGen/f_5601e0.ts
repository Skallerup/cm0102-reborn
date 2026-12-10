// 0x5601e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5601e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5601e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5601e0:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5601e0: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5601e3: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5601e9: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 5601ea: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 5601ed: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5601f0: cmp edx, esi
        if (R.cBE) { pc = 0x560261; continue; } // 5601f2: jbe 0x560261
        pc = 0x5601f4; continue;
      case 0x5601f4:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5601f4: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5601f8: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5601ff: push eax
        R.push((R.ecx >>> 0)); // 560200: push ecx
        R.push(0x0); // 560201: push 0
        R.push(0x0); // 560203: push 0
        R.push(0x9c3734); // 560205: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56020a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56020f: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 560212: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 560216: lea eax, [esp + 0x104]
        R.push(0x86); // 56021d: push 0x86
        R.push((R.edx >>> 0)); // 560222: push edx
        R.push((R.eax >>> 0)); // 560223: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 560224: call 0x90d130
        R.push((R.eax >>> 0)); // 560229: push eax
        R.push(0x9870e8); // 56022a: push 0x9870e8
        R.push(0xae24d0); // 56022f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 560234: call 0x944c9f
        R.push(0x0); // 560239: push 0
        R.push(0xae24d0); // 56023b: push 0xae24d0
        R.push(0x9870e0); // 560240: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 560245: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56024a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 56024d: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 560257: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560258: add esp, 0x200
        return R.ret(1); // 56025e: ret 4
      case 0x560261:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 560261: mov edx, dword ptr [ecx]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x208) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 560263: mov si, word ptr [esp + 0x208]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 56026b: mov word ptr [eax + edx], si
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 56026f: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 560272: add eax, 2
        R.esi = (R.pop()) | 0; // 560275: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 560276: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 560279: add esp, 0x200
        return R.ret(1); // 56027f: ret 4
      default: throw new Error(`f_5601e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
