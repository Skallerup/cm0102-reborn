// 0x43f4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4426e0=3, 945e40=4c, 945e80=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_43f4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x43f4e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x43f4e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 43f4e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 43f4e3: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 43f4e4: mov ebx, ecx
        R.push((R.esi >>> 0)); // 43f4e6: push esi
        R.push((R.edi >>> 0)); // 43f4e7: push edi
        R.fpush(R.m.s32(((R.ebx) | 0) >>> 0)); // 43f4e8: fild dword ptr [ebx]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 43f4ea: mov dword ptr [esp + 0xc], ebx
        R.st[0] = R.st[0] * R.f64(((0xad9cb8) | 0)); // 43f4ee: fmul qword ptr [0xad9cb8]
        R.ftol(); // 43f4f4: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 43f4f9: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 43f4fb: mov eax, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 43f4ff: test al, 0x20
        R.edi = ((R.edx >>> 0)) | 0; // 43f501: mov edi, edx
        if (!R.zf) { pc = 0x43f543; continue; } // 43f503: jne 0x43f543
        pc = 0x43f505; continue;
      case 0x43f505:
        R.push((R.ebp >>> 0)); // 43f505: push ebp
        R.push((R.eax >>> 0)); // 43f506: push eax
        R.push((R.edi >>> 0)); // 43f507: push edi
        R.push((R.esi >>> 0)); // 43f508: push esi
        R.call(0x4426e0, { n: 3, thisEcx: false, calleeClean: false }); // 43f509: call 0x4426e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 43f50e: add esp, 0xc
        R.ebx = ((R.edx >>> 0)) | 0; // 43f511: mov ebx, edx
        R.ebp = ((R.eax >>> 0)) | 0; // 43f513: mov ebp, eax
        R.push(0x0); // 43f515: push 0
        R.push(0x2); // 43f517: push 2
        R.push((R.ebx >>> 0)); // 43f519: push ebx
        R.push((R.ebp >>> 0)); // 43f51a: push ebp
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 43f51b: call 0x945e80
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 43f520: add eax, esi
        R.push((R.ebx >>> 0)); // 43f522: push ebx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 43f523: adc edx, edi
        R.push((R.ebp >>> 0)); // 43f525: push ebp
        R.push((R.edx >>> 0)); // 43f526: push edx
        R.push((R.eax >>> 0)); // 43f527: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 43f528: call 0x945e80
        R.push((R.ebx >>> 0)); // 43f52d: push ebx
        R.push((R.ebp >>> 0)); // 43f52e: push ebp
        R.push((R.edx >>> 0)); // 43f52f: push edx
        R.push((R.eax >>> 0)); // 43f530: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 43f531: call 0x945e40
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 43f536: mov ebx, dword ptr [esp + 0x10]
        R.esi = ((R.eax >>> 0)) | 0; // 43f53a: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 43f53c: mov eax, dword ptr [esp + 0x1c]
        R.edi = ((R.edx >>> 0)) | 0; // 43f540: mov edi, edx
        R.ebp = (R.pop()) | 0; // 43f542: pop ebp
        pc = 0x43f543; continue;
      case 0x43f543:
        R.push((R.eax >>> 0)); // 43f543: push eax
        R.eax = ((R.esi >>> 0)) | 0; // 43f544: mov eax, esi
        R.eax = (R.add((R.eax >>> 0), 0x1, 32)) | 0; // 43f546: add eax, 1
        R.ecx = ((R.edi >>> 0)) | 0; // 43f549: mov ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), 0x0, 32, R.cf ? 1 : 0)) | 0; // 43f54b: adc ecx, 0
        R.push((R.ecx >>> 0)); // 43f54e: push ecx
        R.push((R.eax >>> 0)); // 43f54f: push eax
        R.call(0x4426e0, { n: 3, thisEcx: false, calleeClean: false }); // 43f550: call 0x4426e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 43f555: add esp, 0xc
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 43f558: add eax, esi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 43f55a: adc edx, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 43f55c: mov dword ptr [esp + 0xc], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 43f560: mov dword ptr [esp + 0x10], edx
        R.fpush(R.i64(((R.esp + 0xc) | 0))); // 43f564: fild qword ptr [esp + 0xc]
        R.st[0] = R.st[0] / R.f64(((0xad9cb8) | 0)); // 43f568: fdiv qword ptr [0xad9cb8]
        R.ftol(); // 43f56e: call 0x945640
        R.edi = (R.pop()) | 0; // 43f573: pop edi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 43f574: mov dword ptr [ebx], eax
        R.esi = (R.pop()) | 0; // 43f576: pop esi
        R.ebx = (R.pop()) | 0; // 43f577: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 43f578: add esp, 8
        return R.ret(1); // 43f57b: ret 4
      default: throw new Error(`f_43f4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
