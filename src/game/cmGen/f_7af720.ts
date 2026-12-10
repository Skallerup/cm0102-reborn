// 0x7af720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 5e8290=9, 795750=2tc, 7af870=1tc, 7e4920=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7af720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7af720;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7af720:
        R.push(0xffffffff); // 7af720: push -1
        R.push(0x95f3a6); // 7af722: push 0x95f3a6
        R.eax = (0) | 0; // 7af727: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7af72d: push eax
        /* fs */ // 7af72e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 7af735: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 7af73b: push ebx
        R.push((R.esi >>> 0)); // 7af73c: push esi
        R.push((R.edi >>> 0)); // 7af73d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7af73e: mov edi, ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7af740: lea ecx, [esp + 0x1c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7af744: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7af749: xor ebx, ebx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7af74b: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, (R.ebx >>> 0)); // 7af74f: mov dword ptr [esp + 0x24c], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7af756: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7af75b: mov esi, dword ptr [esp + 0x254]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, 0x1); // 7af762: mov dword ptr [esp + 0x24c], 1
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7af76d: cmp esi, ebx
        if (!R.zf) { pc = 0x7af7d1; continue; } // 7af76f: jne 0x7af7d1
        pc = 0x7af771; continue;
      case 0x7af771:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 7af771: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7af775: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7af77c: push eax
        R.push((R.ecx >>> 0)); // 7af77d: push ecx
        R.push((R.ebx >>> 0)); // 7af77e: push ebx
        R.push((R.ebx >>> 0)); // 7af77f: push ebx
        R.push(0xa701b0); // 7af780: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7af785: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af78a: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 7af78d: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7af791: lea eax, [esp + 0x144]
        R.push(0x369); // 7af798: push 0x369
        R.push((R.edx >>> 0)); // 7af79d: push edx
        R.push((R.eax >>> 0)); // 7af79e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7af79f: call 0x90d130
        R.push((R.eax >>> 0)); // 7af7a4: push eax
        R.push(0x9870e8); // 7af7a5: push 0x9870e8
        R.push(0xae24d0); // 7af7aa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7af7af: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7af7b4: push ebx
        R.push(0xae24d0); // 7af7b5: push 0xae24d0
        R.push(0x9870e0); // 7af7ba: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7af7bf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7af7c4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7af7c7: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7af7cd: xor eax, eax
        pc = 0x7af847; continue; // 7af7cf: jmp 0x7af847
      case 0x7af7d1:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7af7d1: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7af7d5: push ecx
        R.push((R.esi >>> 0)); // 7af7d6: push esi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 7af7d7: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7af7dc: add esp, 8
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 7af7df: lea edx, [esp + 0x3c]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7af7e3: lea ecx, [esp + 0x24]
        R.push(0xae2c90); // 7af7e7: push 0xae2c90
        R.push((R.edx >>> 0)); // 7af7ec: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7af7ed: call 0x417c10
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7af7f2: mov eax, dword ptr [edi]
        R.push((R.esi >>> 0)); // 7af7f4: push esi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7af7f5: mov byte ptr [esp + 0x30], bl
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.ebx >>> 0)); // 7af7f9: mov dword ptr [esp + 0x31], ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af7fd: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.ebx >>> 0)); // 7af800: mov dword ptr [esp + 0x35], ebx
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7af804: mov byte ptr [esp + 0x39], bl
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7af808: mov byte ptr [esp + 0x3a], bl
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7af80c: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xb7433c) | 0) >>> 0)) | 0; // 7af80f: mov ecx, dword ptr [0xb7433c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af815: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7af818: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7af81d: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 7af820: push eax
        R.call(0x795750, { n: 2, thisEcx: true, calleeClean: true }); // 7af821: call 0x795750
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7af826: cmp eax, ebx
        if (R.zf) { pc = 0x7af836; continue; } // 7af828: je 0x7af836
        pc = 0x7af82a; continue;
      case 0x7af82a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x113) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af82a: mov cl, byte ptr [eax + 0x113]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7af830: mov byte ptr [esp + 0x38], cl
        pc = 0x7af83b; continue; // 7af834: jmp 0x7af83b
      case 0x7af836:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0xff); // 7af836: mov byte ptr [esp + 0x38], 0xff
        pc = 0x7af83b; continue;
      case 0x7af83b:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7af83b: lea edx, [esp + 0xc]
        R.ecx = ((R.edi >>> 0)) | 0; // 7af83f: mov ecx, edi
        R.push((R.edx >>> 0)); // 7af841: push edx
        R.call(0x7af870, { n: 1, thisEcx: true, calleeClean: true }); // 7af842: call 0x7af870
        pc = 0x7af847; continue;
      case 0x7af847:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 7af847: mov ecx, dword ptr [esp + 0x244]
        R.edi = (R.pop()) | 0; // 7af84e: pop edi
        R.esi = (R.pop()) | 0; // 7af84f: pop esi
        R.ebx = (R.pop()) | 0; // 7af850: pop ebx
        /* fs */ // 7af851: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 7af858: add esp, 0x244
        return R.ret(1); // 7af85e: ret 4
      default: throw new Error(`f_7af720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
