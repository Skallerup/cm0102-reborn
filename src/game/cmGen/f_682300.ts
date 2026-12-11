// 0x682300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c650=4t, 944c94=1, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682300;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x682300:
        R.push(0xffffffff); // 682300: push -1
        R.push(0x95c954); // 682302: push 0x95c954
        R.eax = (0) | 0; // 682307: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68230d: push eax
        /* fs */ // 68230e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 682315: push ecx
        R.push((R.esi >>> 0)); // 682316: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 682317: mov esi, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 682319: mov dword ptr [esp + 4], esi
        R.m.w32(((R.esi) | 0) >>> 0, 0x96d020); // 68231d: mov dword ptr [esi], 0x96d020
        R.eax = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 682323: mov eax, dword ptr [esi + 0xea]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x2); // 682329: mov dword ptr [esp + 0x10], 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682331: test eax, eax
        if (R.zf) { pc = 0x682354; continue; } // 682333: je 0x682354
        pc = 0x682335; continue;
      case 0x682335:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 682335: mov ecx, dword ptr [eax - 4]
        R.push((R.edi >>> 0)); // 682338: push edi
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 682339: lea edi, [eax - 4]
        R.push(0x5a53c0); // 68233c: push 0x5a53c0
        R.push((R.ecx >>> 0)); // 682341: push ecx
        R.push(0x10); // 682342: push 0x10
        R.push((R.eax >>> 0)); // 682344: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 682345: call 0x9462bb
        R.push((R.edi >>> 0)); // 68234a: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68234b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 682350: add esp, 4
        R.edi = (R.pop()) | 0; // 682353: pop edi
        pc = 0x682354; continue;
      case 0x682354:
        R.ecx = ((R.esi >>> 0)) | 0; // 682354: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 682356: mov dword ptr [esp + 0x10], 0xffffffff
        R.call(0x48c650, { n: 4, thisEcx: true, calleeClean: false }); // 68235e: call 0x48c650
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 682363: mov ecx, dword ptr [esp + 8]
        R.esi = (R.pop()) | 0; // 682367: pop esi
        /* fs */ // 682368: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68236f: add esp, 0x10
        return R.ret(0); // 682372: ret 
      default: throw new Error(`f_682300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
