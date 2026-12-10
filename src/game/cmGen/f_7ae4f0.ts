// 0x7ae4f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1f0=1tc, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae4f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae4f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ae4f0:
        R.push(0xffffffff); // 7ae4f0: push -1
        R.push(0x95f362); // 7ae4f2: push 0x95f362
        R.eax = (0) | 0; // 7ae4f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7ae4fd: push eax
        /* fs */ // 7ae4fe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7ae505: push ecx
        R.push((R.esi >>> 0)); // 7ae506: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ae507: mov esi, ecx
        R.push((R.edi >>> 0)); // 7ae509: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7ae50a: mov dword ptr [esp + 8], esi
        R.eax = (R.m.u32(((R.esi + 0x1ee) | 0) >>> 0)) | 0; // 7ae50e: mov eax, dword ptr [esi + 0x1ee]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x6); // 7ae514: mov dword ptr [esp + 0x14], 6
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ae51c: test eax, eax
        if (R.zf) { pc = 0x7ae533; continue; } // 7ae51e: je 0x7ae533
        pc = 0x7ae520; continue;
      case 0x7ae520:
        R.push((R.eax >>> 0)); // 7ae520: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7ae521: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ae526: add esp, 4
        R.m.w32(((R.esi + 0x1ee) | 0) >>> 0, 0x0); // 7ae529: mov dword ptr [esi + 0x1ee], 0
        pc = 0x7ae533; continue;
      case 0x7ae533:
        R.edi = (R.m.u32(((R.esi + 0x170) | 0) >>> 0)) | 0; // 7ae533: mov edi, dword ptr [esi + 0x170]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7ae539: test edi, edi
        if (R.zf) { pc = 0x7ae55b; continue; } // 7ae53b: je 0x7ae55b
        pc = 0x7ae53d; continue;
      case 0x7ae53d:
        R.push((R.edi >>> 0)); // 7ae53d: push edi
        R.ecx = (0xb74438) | 0; // 7ae53e: mov ecx, 0xb74438
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7ae543: call 0x68d1f0
        R.push((R.edi >>> 0)); // 7ae548: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7ae549: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ae54e: add esp, 4
        R.m.w32(((R.esi + 0x170) | 0) >>> 0, 0x0); // 7ae551: mov dword ptr [esi + 0x170], 0
        pc = 0x7ae55b; continue;
      case 0x7ae55b:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7ae55b: mov ecx, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 7ae55f: pop edi
        R.esi = (R.pop()) | 0; // 7ae560: pop esi
        /* fs */ // 7ae561: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7ae568: add esp, 0x10
        return R.ret(0); // 7ae56b: ret 
      default: throw new Error(`f_7ae4f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
