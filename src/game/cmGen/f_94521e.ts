// 0x94521e – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452b2=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94521e(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94521e;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94521e:
        R.push((R.ebx >>> 0)); // 94521e: push ebx
        R.push((R.esi >>> 0)); // 94521f: push esi
        R.push((R.edi >>> 0)); // 945220: push edi
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 945221: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 945225: push eax
        R.push(0xfffffffe); // 945226: push -2
        R.push(0x9451fc); // 945228: push 0x9451fc
        R.push(0); // 94522d: push dword ptr fs:[0]
        /* fs */ // 945234: mov dword ptr fs:[0], esp
        pc = 0x94523b; continue;
      case 0x94523b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 94523b: mov eax, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 94523f: mov ebx, dword ptr [eax + 8]
        R.esi = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 945242: mov esi, dword ptr [eax + 0xc]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 945245: cmp esi, -1
        if (R.zf) { pc = 0x945278; continue; } // 945248: je 0x945278
        pc = 0x94524a; continue;
      case 0x94524a:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 94524a: cmp esi, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x945278; continue; } // 94524e: je 0x945278
        pc = 0x945250; continue;
      case 0x945250:
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 945250: lea esi, [esi + esi*2]
        R.ecx = (R.m.u32(((R.ebx + R.esi * 4) | 0) >>> 0)) | 0; // 945253: mov ecx, dword ptr [ebx + esi*4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 945256: mov dword ptr [esp + 8], ecx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 94525a: mov dword ptr [eax + 0xc], ecx
        R.sub(R.m.u32(((R.ebx + R.esi * 4 + 0x4) | 0) >>> 0), 0x0, 32); // 94525d: cmp dword ptr [ebx + esi*4 + 4], 0
        if (!R.zf) { pc = 0x945276; continue; } // 945262: jne 0x945276
        pc = 0x945264; continue;
      case 0x945264:
        R.push(0x101); // 945264: push 0x101
        R.eax = (R.m.u32(((R.ebx + R.esi * 4 + 0x8) | 0) >>> 0)) | 0; // 945269: mov eax, dword ptr [ebx + esi*4 + 8]
        R.call(0x9452b2, { n: 1, thisEcx: true, calleeClean: true }); // 94526d: call 0x9452b2
        R.callInd(R.m.u32(((R.ebx + R.esi * 4 + 0x8) | 0) >>> 0)); // 945272: call dword ptr [ebx + esi*4 + 8]
        pc = 0x945276; continue;
      case 0x945276:
        pc = 0x94523b; continue; // 945276: jmp 0x94523b
      case 0x945278:
        /* fs */ // 945278: pop dword ptr fs:[0]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94527f: add esp, 0xc
        R.edi = (R.pop()) | 0; // 945282: pop edi
        R.esi = (R.pop()) | 0; // 945283: pop esi
        R.ebx = (R.pop()) | 0; // 945284: pop ebx
        return R.ret(0); // 945285: ret 
      default: throw new Error(`f_94521e: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
