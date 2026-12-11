// 0x90c510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945e40=4c, 94dac0=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90c510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90c510;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90c510:
        pc = 0x947299; continue; // 90c510: jmp 0x947299
      case 0x947299:
        R.push((R.ebp >>> 0)); // 947299: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94729a: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94729c: push ecx
        R.push((R.ecx >>> 0)); // 94729d: push ecx
        R.eax = (((R.ebp + -0x8) | 0)) | 0; // 94729e: lea eax, [ebp - 8]
        R.push((R.edi >>> 0)); // 9472a1: push edi
        R.push((R.eax >>> 0)); // 9472a2: push eax
        R.api('kernel32.dll!GetSystemTimeAsFileTime'); // 9472a3: call dword ptr [0x967144]
        R.push(0x1); // 9472a9: push 1
        R.push(0x0); // 9472ab: push 0
        R.push(0x0); // 9472ad: push 0
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 9472af: push dword ptr [ebp - 4]
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 9472b2: call 0x945e40
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((0xde2ff0) | 0) >>> 0), 32)) | 0; // 9472b7: sub eax, dword ptr [0xde2ff0]
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 9472bd: mov ecx, dword ptr [ebp - 8]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((0xde2ff4) | 0) >>> 0), 32, R.cf ? 1 : 0)) | 0; // 9472c0: sbb edx, dword ptr [0xde2ff4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9472c6: xor edi, edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9472c8: add eax, ecx
        R.push((R.edi >>> 0)); // 9472ca: push edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 9472cb: adc edx, edi
        R.push(0x2710); // 9472cd: push 0x2710
        R.push((R.edx >>> 0)); // 9472d2: push edx
        R.push((R.eax >>> 0)); // 9472d3: push eax
        R.call(0x94dac0, { n: 4, thisEcx: false, calleeClean: true }); // 9472d4: call 0x94dac0
        R.edi = (R.pop()) | 0; // 9472d9: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 9472da: leave 
        return R.ret(0); // 9472db: ret 
      default: throw new Error(`f_90c510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
