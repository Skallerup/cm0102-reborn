// 0x686940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 868c50=2tc, 869480=3tc, 86a1c0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_686940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x686940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x686940:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686940: mov al, byte ptr [esp + 8]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 686944: cmp al, 5
        if (!R.zf) { pc = 0x686961; continue; } // 686946: jne 0x686961
        pc = 0x686948; continue;
      case 0x686948:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 686948: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 68694b: mov ecx, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 68694f: push eax
        R.push((R.ecx >>> 0)); // 686950: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 686951: mov ecx, dword ptr [0xdd7f00]
        R.call(0x868c50, { n: 2, thisEcx: true, calleeClean: true }); // 686957: call 0x868c50
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68695c: xor eax, eax
        return R.ret(6); // 68695e: ret 0x18
      case 0x686961:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 686961: test al, al
        if (!R.zf) { pc = 0x686980; continue; } // 686963: jne 0x686980
        pc = 0x686965; continue;
      case 0x686965:
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 686965: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 686968: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 68696c: mov ecx, dword ptr [0xdd7f00]
        R.push(0x64); // 686972: push 0x64
        R.push((R.edx >>> 0)); // 686974: push edx
        R.push((R.eax >>> 0)); // 686975: push eax
        R.call(0x869480, { n: 3, thisEcx: true, calleeClean: true }); // 686976: call 0x869480
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68697b: xor eax, eax
        return R.ret(6); // 68697d: ret 0x18
      case 0x686980:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 686980: cmp al, 3
        if (!R.zf) { pc = 0x686998; continue; } // 686982: jne 0x686998
        pc = 0x686984; continue;
      case 0x686984:
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 686984: mov ecx, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 686987: mov edx, dword ptr [esp + 4]
        R.push((R.ecx >>> 0)); // 68698b: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 68698c: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 686992: push edx
        R.call(0x86a1c0, { n: 2, thisEcx: true, calleeClean: true }); // 686993: call 0x86a1c0
        pc = 0x686998; continue;
      case 0x686998:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 686998: xor eax, eax
        return R.ret(6); // 68699a: ret 0x18
      default: throw new Error(`f_686940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
