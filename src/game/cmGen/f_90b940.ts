// 0x90b940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90b940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90b940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90b940:
        R.push(0xffffffff); // 90b940: push -1
        R.push(0x96553b); // 90b942: push 0x96553b
        R.eax = (0) | 0; // 90b947: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90b94d: push eax
        /* fs */ // 90b94e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 90b955: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90b95b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 90b962: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 90b969: push ebx
        R.push((R.esi >>> 0)); // 90b96a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 90b96b: mov esi, ecx
        R.push((R.eax >>> 0)); // 90b96d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 90b96e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90b975: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 90b97c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90b97d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 90b984: push edx
        R.push((R.eax >>> 0)); // 90b985: push eax
        R.push((R.ecx >>> 0)); // 90b986: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 90b987: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 90b989: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 90b98d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90b992: xor ebx, ebx
        R.push(0xc); // 90b994: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 90b996: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x970a38); // 90b99d: mov dword ptr [esi], 0x970a38
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 90b9a3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90b9a7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90b9ac: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90b9af: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 90b9b1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x90ba11; continue; } // 90b9b4: jne 0x90ba11
        pc = 0x90b9b6; continue;
      case 0x90b9b6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 90b9b6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 90b9ba: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 90b9c1: push edx
        R.push((R.eax >>> 0)); // 90b9c2: push eax
        R.push((R.ebx >>> 0)); // 90b9c3: push ebx
        R.push((R.ebx >>> 0)); // 90b9c4: push ebx
        R.push(0xaa211c); // 90b9c5: push 0xaa211c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90b9ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90b9cf: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 90b9d2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 90b9d6: lea edx, [esp + 0x10c]
        R.push(0x54); // 90b9dd: push 0x54
        R.push((R.ecx >>> 0)); // 90b9df: push ecx
        R.push((R.edx >>> 0)); // 90b9e0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90b9e1: call 0x90d130
        R.push((R.eax >>> 0)); // 90b9e6: push eax
        R.push(0x9870e8); // 90b9e7: push 0x9870e8
        R.push(0xae24d0); // 90b9ec: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90b9f1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 90b9f6: push ebx
        R.push(0xae24d0); // 90b9f7: push 0xae24d0
        R.push(0x9870e0); // 90b9fc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90ba01: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90ba06: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 90ba09: mov dword ptr [0xb67a34], ebx
        pc = 0x90ba41; continue; // 90ba0f: jmp 0x90ba41
      case 0x90ba11:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 90ba11: mov cl, 7
        R.m.w8(((R.eax) | 0) >>> 0, 0x19); // 90ba13: mov byte ptr [eax], 0x19
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90ba16: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x3); // 90ba19: mov byte ptr [eax + 2], 3
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90ba1d: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90ba20: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 90ba23: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 90ba27: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 90ba2a: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x19); // 90ba2d: mov byte ptr [eax], 0x19
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90ba30: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 90ba33: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 90ba37: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90ba3b: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90ba3e: mov byte ptr [eax + 5], bl
        pc = 0x90ba41; continue;
      case 0x90ba41:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 90ba41: mov ecx, dword ptr [esp + 0x20c]
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x4); // 90ba48: mov byte ptr [esi + 0x13], 4
        R.eax = ((R.esi >>> 0)) | 0; // 90ba4c: mov eax, esi
        R.esi = (R.pop()) | 0; // 90ba4e: pop esi
        R.ebx = (R.pop()) | 0; // 90ba4f: pop ebx
        /* fs */ // 90ba50: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 90ba57: add esp, 0x210
        return R.ret(5); // 90ba5d: ret 0x14
      default: throw new Error(`f_90b940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
