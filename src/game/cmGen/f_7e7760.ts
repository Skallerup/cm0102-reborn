// 0x7e7760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d020=0t, 7e78a0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e7760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e7760;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e7760:
        R.push(0xffffffff); // 7e7760: push -1
        R.push(0x96085e); // 7e7762: push 0x96085e
        R.eax = (0) | 0; // 7e7767: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e776d: push eax
        /* fs */ // 7e776e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7e7775: sub esp, 0x204
        R.push((R.esi >>> 0)); // 7e777b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e777c: mov esi, ecx
        R.push((R.edi >>> 0)); // 7e777e: push edi
        R.push(0xe); // 7e777f: push 0xe
        R.m.w32(((R.esi) | 0) >>> 0, 0x96f104); // 7e7781: mov dword ptr [esi], 0x96f104
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7e7787: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e778c: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7e778f: mov dword ptr [esp + 8], eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7e7793: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7e7795: cmp eax, edi
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, (R.edi >>> 0)); // 7e7797: mov dword ptr [esp + 0x214], edi
        if (R.zf) { pc = 0x7e77a9; continue; } // 7e779e: je 0x7e77a9
        pc = 0x7e77a0; continue;
      case 0x7e77a0:
        R.ecx = ((R.eax >>> 0)) | 0; // 7e77a0: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e77a2: call 0x68d020
        pc = 0x7e77ab; continue; // 7e77a7: jmp 0x7e77ab
      case 0x7e77a9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e77a9: xor eax, eax
        pc = 0x7e77ab; continue;
      case 0x7e77ab:
        R.m.w32(((R.esi + 0x7) | 0) >>> 0, (R.eax >>> 0)); // 7e77ab: mov dword ptr [esi + 7], eax
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7e77ae: mov eax, dword ptr [esp + 0x21c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7e77b5: cmp eax, edi
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0xffffffff); // 7e77b7: mov dword ptr [esp + 0x214], 0xffffffff
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.edi >>> 0)); // 7e77c2: mov dword ptr [esi + 0xb], edi
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.edi >>> 0)); // 7e77c5: mov dword ptr [esi + 0xf], edi
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.edi >>> 0)); // 7e77c8: mov dword ptr [esi + 0x13], edi
        if (R.zf) { pc = 0x7e7832; continue; } // 7e77cb: je 0x7e7832
        pc = 0x7e77cd; continue;
      case 0x7e77cd:
        R.push((R.eax >>> 0)); // 7e77cd: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7e77ce: mov ecx, esi
        R.call(0x7e78a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e77d0: call 0x7e78a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e77d5: test eax, eax
        if (!R.zf) { pc = 0x7e7832; continue; } // 7e77d7: jne 0x7e7832
        pc = 0x7e77d9; continue;
      case 0x7e77d9:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e77d9: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e77dd: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7e77e4: push eax
        R.push((R.ecx >>> 0)); // 7e77e5: push ecx
        R.push((R.edi >>> 0)); // 7e77e6: push edi
        R.push((R.edi >>> 0)); // 7e77e7: push edi
        R.push(0xa7a858); // 7e77e8: push 0xa7a858
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e77ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e77f2: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e77f5: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e77f9: lea eax, [esp + 0x10c]
        R.push(0x36); // 7e7800: push 0x36
        R.push((R.edx >>> 0)); // 7e7802: push edx
        R.push((R.eax >>> 0)); // 7e7803: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e7804: call 0x90d130
        R.push((R.eax >>> 0)); // 7e7809: push eax
        R.push(0x9870e8); // 7e780a: push 0x9870e8
        R.push(0xae24d0); // 7e780f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e7814: call 0x944c9f
        R.push((R.edi >>> 0)); // 7e7819: push edi
        R.push(0xae24d0); // 7e781a: push 0xae24d0
        R.push(0x9870e0); // 7e781f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e7824: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e7829: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7e782c: mov dword ptr [0xb67a34], edi
        pc = 0x7e7832; continue;
      case 0x7e7832:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7e7832: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 7e7839: mov eax, esi
        R.edi = (R.pop()) | 0; // 7e783b: pop edi
        R.esi = (R.pop()) | 0; // 7e783c: pop esi
        /* fs */ // 7e783d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7e7844: add esp, 0x210
        return R.ret(1); // 7e784a: ret 4
      default: throw new Error(`f_7e7760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
