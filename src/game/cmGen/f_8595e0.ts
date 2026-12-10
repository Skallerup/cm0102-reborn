// 0x8595e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8595e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8595e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8595e0:
        R.push((R.esi >>> 0)); // 8595e0: push esi
        R.push((R.edi >>> 0)); // 8595e1: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8595e2: mov edi, dword ptr [esp + 0x10]
        R.esi = ((R.ecx >>> 0)) | 0; // 8595e6: mov esi, ecx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 8595e8: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8595eb: test eax, eax
        if (R.zf) { pc = 0x85961d; continue; } // 8595ed: je 0x85961d
        pc = 0x8595ef; continue;
      case 0x8595ef:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8595ef: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 8595f1: mov edx, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8595f7: cmp ecx, edx
        if (R.zf) { pc = 0x85961d; continue; } // 8595f9: je 0x85961d
        pc = 0x8595fb; continue;
      case 0x8595fb:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8595fb: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 859601: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 859602: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859607: test eax, eax
        if (!R.zf) { pc = 0x85961d; continue; } // 859609: jne 0x85961d
        pc = 0x85960b; continue;
      case 0x85960b:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 85960b: mov edx, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 85960f: push edi
        R.push((R.edx >>> 0)); // 859610: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 859611: mov ecx, esi
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 859613: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 859618: pop edi
        R.esi = (R.pop()) | 0; // 859619: pop esi
        return R.ret(2); // 85961a: ret 8
      case 0x85961d:
        R.edi = (R.pop()) | 0; // 85961d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85961e: xor al, al
        R.esi = (R.pop()) | 0; // 859620: pop esi
        return R.ret(2); // 859621: ret 8
      default: throw new Error(`f_8595e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
