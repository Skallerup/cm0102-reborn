// 0x90c140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945bfe=0t, 946a22=11, 946aae=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90c140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90c140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90c140:
        R.push((R.ebx >>> 0)); // 90c140: push ebx
        R.push((R.esi >>> 0)); // 90c141: push esi
        R.push((R.edi >>> 0)); // 90c142: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 90c143: mov edi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 90c147: push edi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 90c148: call 0x946aae
        R.push(0x2); // 90c14d: push 2
        R.push(0x4); // 90c14f: push 4
        R.push((R.edi >>> 0)); // 90c151: push edi
        R.ebx = ((R.eax >>> 0)) | 0; // 90c152: mov ebx, eax
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 90c154: call 0x946a22
        R.push((R.edi >>> 0)); // 90c159: push edi
        R.push(0x1); // 90c15a: push 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 90c15c: lea eax, [esp + 0x28]
        R.push(0x4); // 90c160: push 4
        R.push((R.eax >>> 0)); // 90c162: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 90c163: call 0x945bfe
        R.esi = ((R.eax >>> 0)) | 0; // 90c168: mov esi, eax
        R.push(0x0); // 90c16a: push 0
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 90c16c: dec esi
        R.push((R.ebx >>> 0)); // 90c16d: push ebx
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 90c16e: neg esi
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90c170: sbb esi, esi
        R.push((R.edi >>> 0)); // 90c172: push edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90c173: inc esi
        R.call(0x946a22, { n: 11, thisEcx: false, calleeClean: false }); // 90c174: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 90c179: add esp, 0x2c
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90c17c: test esi, esi
        R.edi = (R.pop()) | 0; // 90c17e: pop edi
        R.esi = (R.pop()) | 0; // 90c17f: pop esi
        R.ebx = (R.pop()) | 0; // 90c180: pop ebx
        if (R.zf) { pc = 0x90c195; continue; } // 90c181: je 0x90c195
        pc = 0x90c183; continue;
      case 0x90c183:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 90c183: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), 0xf1fffff1, 32); // 90c187: cmp eax, 0xf1fffff1
        if (R.zf) { pc = 0x90c19a; continue; } // 90c18c: je 0x90c19a
        pc = 0x90c18e; continue;
      case 0x90c18e:
        R.sub((R.eax >>> 0), 0xf2fffff2, 32); // 90c18e: cmp eax, 0xf2fffff2
        if (R.zf) { pc = 0x90c19a; continue; } // 90c193: je 0x90c19a
        pc = 0x90c195; continue;
      case 0x90c195:
        R.eax = (0xf3fffff3) | 0; // 90c195: mov eax, 0xf3fffff3
        pc = 0x90c19a; continue;
      case 0x90c19a:
        return R.ret(0); // 90c19a: ret 
      default: throw new Error(`f_90c140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
