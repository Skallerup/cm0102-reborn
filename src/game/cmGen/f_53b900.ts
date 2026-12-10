// 0x53b900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53b900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53b900;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53b900:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53b900: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 53b904: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b90a: test eax, eax
        if (!R.zf) { pc = 0x53b97a; continue; } // 53b90c: jne 0x53b97a
        pc = 0x53b90e; continue;
      case 0x53b90e:
        R.eax = (((R.esp) | 0)) | 0; // 53b90e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 53b912: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 53b919: push eax
        R.push((R.ecx >>> 0)); // 53b91a: push ecx
        R.push(0x0); // 53b91b: push 0
        R.push(0x0); // 53b91d: push 0
        R.push(0x9b5ac8); // 53b91f: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53b924: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53b929: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 53b92c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 53b930: lea eax, [esp + 0x100]
        R.push(0x349f); // 53b937: push 0x349f
        R.push((R.edx >>> 0)); // 53b93c: push edx
        R.push((R.eax >>> 0)); // 53b93d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53b93e: call 0x90d130
        R.push((R.eax >>> 0)); // 53b943: push eax
        R.push(0x9870e8); // 53b944: push 0x9870e8
        R.push(0xae24d0); // 53b949: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53b94e: call 0x944c9f
        R.push(0x0); // 53b953: push 0
        R.push(0xae24d0); // 53b955: push 0xae24d0
        R.push(0x9870e0); // 53b95a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53b95f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53b964: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53b967: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53b971: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53b973: add esp, 0x200
        return R.ret(0); // 53b979: ret 
      case 0x53b97a:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 53b97a: mov ecx, dword ptr [0xae2350]
        R.push((R.esi >>> 0)); // 53b980: push esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53b981: mov esi, dword ptr [eax]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 53b983: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53b986: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 53b98c: sub ecx, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 53b98e: xor edx, edx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 53b990: cmp esi, ecx
        R.esi = (R.pop()) | 0; // 53b992: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 53b993: setge dl
        R.eax = ((R.edx >>> 0)) | 0; // 53b996: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53b998: add esp, 0x200
        return R.ret(0); // 53b99e: ret 
      default: throw new Error(`f_53b900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
