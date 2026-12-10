// 0x43f460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4426e0=3, 945e40=4c, 945e80=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_43f460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x43f460;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x43f460:
        R.fpush(R.m.s32(((R.ecx) | 0) >>> 0)); // 43f460: fild dword ptr [ecx]
        R.push((R.ebx >>> 0)); // 43f462: push ebx
        R.push((R.ebp >>> 0)); // 43f463: push ebp
        R.st[0] = R.st[0] * R.f64(((0xad9cb8) | 0)); // 43f464: fmul qword ptr [0xad9cb8]
        R.ftol(); // 43f46a: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 43f46f: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 43f471: mov eax, dword ptr [esp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 43f475: test al, 0x20
        R.ebp = ((R.edx >>> 0)) | 0; // 43f477: mov ebp, edx
        if (!R.zf) { pc = 0x43f4b4; continue; } // 43f479: jne 0x43f4b4
        pc = 0x43f47b; continue;
      case 0x43f47b:
        R.push((R.esi >>> 0)); // 43f47b: push esi
        R.push((R.edi >>> 0)); // 43f47c: push edi
        R.push((R.eax >>> 0)); // 43f47d: push eax
        R.push((R.ebp >>> 0)); // 43f47e: push ebp
        R.push((R.ebx >>> 0)); // 43f47f: push ebx
        R.call(0x4426e0, { n: 3, thisEcx: false, calleeClean: false }); // 43f480: call 0x4426e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 43f485: add esp, 0xc
        R.edi = ((R.edx >>> 0)) | 0; // 43f488: mov edi, edx
        R.esi = ((R.eax >>> 0)) | 0; // 43f48a: mov esi, eax
        R.push(0x0); // 43f48c: push 0
        R.push(0x2); // 43f48e: push 2
        R.push((R.edi >>> 0)); // 43f490: push edi
        R.push((R.esi >>> 0)); // 43f491: push esi
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 43f492: call 0x945e80
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 43f497: add eax, ebx
        R.push((R.edi >>> 0)); // 43f499: push edi
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32, R.cf ? 1 : 0)) | 0; // 43f49a: adc edx, ebp
        R.push((R.esi >>> 0)); // 43f49c: push esi
        R.push((R.edx >>> 0)); // 43f49d: push edx
        R.push((R.eax >>> 0)); // 43f49e: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 43f49f: call 0x945e80
        R.push((R.edi >>> 0)); // 43f4a4: push edi
        R.push((R.esi >>> 0)); // 43f4a5: push esi
        R.push((R.edx >>> 0)); // 43f4a6: push edx
        R.push((R.eax >>> 0)); // 43f4a7: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 43f4a8: call 0x945e40
        R.edi = (R.pop()) | 0; // 43f4ad: pop edi
        R.esi = (R.pop()) | 0; // 43f4ae: pop esi
        R.ebp = (R.pop()) | 0; // 43f4af: pop ebp
        R.ebx = (R.pop()) | 0; // 43f4b0: pop ebx
        return R.ret(1); // 43f4b1: ret 4
      case 0x43f4b4:
        R.edx = ((R.ebp >>> 0)) | 0; // 43f4b4: mov edx, ebp
        R.eax = ((R.ebx >>> 0)) | 0; // 43f4b6: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 43f4b8: pop ebp
        R.ebx = (R.pop()) | 0; // 43f4b9: pop ebx
        return R.ret(1); // 43f4ba: ret 4
      default: throw new Error(`f_43f460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
