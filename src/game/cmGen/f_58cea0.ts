// 0x58cea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54cfb0=0t, 58d7a0=1tc, 58dd50=6t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58cea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58cea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58cea0:
        R.push(0xffffffff); // 58cea0: push -1
        R.push(0x958e0b); // 58cea2: push 0x958e0b
        R.eax = (0) | 0; // 58cea7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 58cead: push eax
        /* fs */ // 58ceae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 58ceb5: sub esp, 0xc
        R.push((R.esi >>> 0)); // 58ceb8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58ceb9: mov esi, ecx
        R.push((R.edi >>> 0)); // 58cebb: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 58cebc: mov dword ptr [esp + 8], esi
        R.edi = (((R.esi + 0x5) | 0)) | 0; // 58cec0: lea edi, [esi + 5]
        R.ecx = ((R.edi >>> 0)) | 0; // 58cec3: mov ecx, edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 58cec5: call 0x54a110
        R.ecx = (0xdd6ec8) | 0; // 58ceca: mov ecx, 0xdd6ec8
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 58cecf: mov dword ptr [esp + 0x1c], 0
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 58ced7: call 0x54cfb0
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58cedc: mov byte ptr [esi + 4], al
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 58cedf: lea eax, [esp + 0xc]
        R.push(0xdd6ec8); // 58cee3: push 0xdd6ec8
        R.push((R.eax >>> 0)); // 58cee8: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 58cee9: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 58ceeb: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 58cef0: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58cef4: test eax, eax
        if (R.zf) { pc = 0x58cf04; continue; } // 58cef6: je 0x58cf04
        pc = 0x58cef8; continue;
      case 0x58cef8:
        R.push((R.eax >>> 0)); // 58cef8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58cef9: mov ecx, esi
        R.call(0x58d7a0, { n: 1, thisEcx: true, calleeClean: true }); // 58cefb: call 0x58d7a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58cf00: test eax, eax
        if (!R.zf) { pc = 0x58cf0b; continue; } // 58cf02: jne 0x58cf0b
        pc = 0x58cf04; continue;
      case 0x58cf04:
        R.ecx = ((R.esi >>> 0)) | 0; // 58cf04: mov ecx, esi
        R.call(0x58dd50, { n: 6, thisEcx: true, calleeClean: false }); // 58cf06: call 0x58dd50
        pc = 0x58cf0b; continue;
      case 0x58cf0b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58cf0b: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 58cf0f: mov eax, esi
        R.edi = (R.pop()) | 0; // 58cf11: pop edi
        R.esi = (R.pop()) | 0; // 58cf12: pop esi
        /* fs */ // 58cf13: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58cf1a: add esp, 0x18
        return R.ret(1); // 58cf1d: ret 4
      default: throw new Error(`f_58cea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
