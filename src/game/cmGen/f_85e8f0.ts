// 0x85e8f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a650=3tc, 66f4e0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e8f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e8f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85e8f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e8f0: mov al, byte ptr [ecx + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 85e8f3: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 85e8f5: cmp al, 3
        if (!R.zf) { pc = 0x85e90e; continue; } // 85e8f7: jne 0x85e90e
        pc = 0x85e8f9; continue;
      case 0x85e8f9:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e8f9: mov eax, dword ptr [esp + 4]
        R.push(0xa8370c); // 85e8fd: push 0xa8370c
        R.push((R.eax >>> 0)); // 85e902: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 85e903: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85e908: add esp, 8
        return R.ret(1); // 85e90b: ret 4
      case 0x85e90e:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 85e90e: cmp al, 4
        if (!R.zf) { pc = 0x85e92c; continue; } // 85e910: jne 0x85e92c
        pc = 0x85e912; continue;
      case 0x85e912:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e912: mov ecx, dword ptr [esp + 4]
        R.push(0xad9c64); // 85e916: push 0xad9c64
        R.push(0xa836e4); // 85e91b: push 0xa836e4
        R.push((R.ecx >>> 0)); // 85e920: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 85e921: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85e926: add esp, 0xc
        return R.ret(1); // 85e929: ret 4
      case 0x85e92c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 85e92c: cmp al, 1
        if (!R.zf) { pc = 0x85e945; continue; } // 85e92e: jne 0x85e945
        pc = 0x85e930; continue;
      case 0x85e930:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e930: mov edx, dword ptr [esp + 4]
        R.push(0xa836dc); // 85e934: push 0xa836dc
        R.push((R.edx >>> 0)); // 85e939: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 85e93a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85e93f: add esp, 8
        return R.ret(1); // 85e942: ret 4
      case 0x85e945:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e945: mov eax, dword ptr [esp + 4]
        R.push(0xff); // 85e949: push 0xff
        R.push(0xc8); // 85e94e: push 0xc8
        R.push((R.eax >>> 0)); // 85e953: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2d, 32)) | 0; // 85e954: add ecx, 0x2d
        R.call(0x54a650, { n: 3, thisEcx: true, calleeClean: true }); // 85e957: call 0x54a650
        return R.ret(1); // 85e95c: ret 4
      default: throw new Error(`f_85e8f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
