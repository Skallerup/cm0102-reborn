// 0x8983f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8983f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8983f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8983f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8983f0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8983f4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8983fa: test eax, eax
        R.push((R.esi >>> 0)); // 8983fc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8983fd: mov esi, ecx
        if (!R.zf) { pc = 0x898470; continue; } // 8983ff: jne 0x898470
        pc = 0x898401; continue;
      case 0x898401:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 898401: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 898405: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 89840c: push eax
        R.push((R.ecx >>> 0)); // 89840d: push ecx
        R.push(0x0); // 89840e: push 0
        R.push(0x0); // 898410: push 0
        R.push(0xa8b908); // 898412: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 898417: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89841c: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 89841f: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 898423: lea eax, [esp + 0x104]
        R.push(0x778); // 89842a: push 0x778
        R.push((R.edx >>> 0)); // 89842f: push edx
        R.push((R.eax >>> 0)); // 898430: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 898431: call 0x90d130
        R.push((R.eax >>> 0)); // 898436: push eax
        R.push(0x9870e8); // 898437: push 0x9870e8
        R.push(0xae24d0); // 89843c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 898441: call 0x944c9f
        R.push(0x0); // 898446: push 0
        R.push(0xae24d0); // 898448: push 0xae24d0
        R.push(0x9870e0); // 89844d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 898452: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 898457: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89845a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 898464: xor eax, eax
        R.esi = (R.pop()) | 0; // 898466: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 898467: add esp, 0x200
        return R.ret(3); // 89846d: ret 0xc
      case 0x898470:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 898470: mov ecx, dword ptr [esp + 0x210]
        R.push((R.ecx >>> 0)); // 898477: push ecx
        R.push((R.eax >>> 0)); // 898478: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 898479: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89847b: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 898480: cmp eax, -1
        if (!R.zf) { pc = 0x898491; continue; } // 898483: jne 0x898491
        pc = 0x898485; continue;
      case 0x898485:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 898485: xor eax, eax
        R.esi = (R.pop()) | 0; // 898487: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 898488: add esp, 0x200
        return R.ret(3); // 89848e: ret 0xc
      case 0x898491:
        R.esi = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 898491: mov esi, dword ptr [esi + 0x601]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 898497: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 89849a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 89849d: add edx, eax
        R.push((R.edi >>> 0)); // 89849f: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8984a0: mov edi, dword ptr [esp + 0x210]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 8984a7: add esi, edx
        R.ecx = (0x24) | 0; // 8984a9: mov ecx, 0x24
        R.eax = (0x1) | 0; // 8984ae: mov eax, 1
        R.str('rep movsd'); // 8984b3: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsb'); // 8984b5: movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 8984b6: pop edi
        R.esi = (R.pop()) | 0; // 8984b7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8984b8: add esp, 0x200
        return R.ret(3); // 8984be: ret 0xc
      default: throw new Error(`f_8983f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
