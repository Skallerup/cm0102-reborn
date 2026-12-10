// 0x5885c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5885c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5885c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5885c0:
        R.eax = (0) | 0; // 5885c0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5885c6: push -1
        R.push(0x958bbb); // 5885c8: push 0x958bbb
        R.push((R.eax >>> 0)); // 5885cd: push eax
        /* fs */ // 5885ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 5885d5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 5885db: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 5885dc: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5885e3: test esi, esi
        if (R.zf) { pc = 0x5886af; continue; } // 5885e5: je 0x5886af
        pc = 0x5885eb; continue;
      case 0x5885eb:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5885eb: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5885ee: test eax, eax
        if (R.zf) { pc = 0x5886af; continue; } // 5885f0: je 0x5886af
        pc = 0x5885f6; continue;
      case 0x5885f6:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5885f6: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5885f9: test eax, eax
        if (R.zf) { pc = 0x5886af; continue; } // 5885fb: je 0x5886af
        pc = 0x588601; continue;
      case 0x588601:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 588601: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 588607: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 588608: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58860d: test eax, eax
        if (R.zf) { pc = 0x5886af; continue; } // 58860f: je 0x5886af
        pc = 0x588615; continue;
      case 0x588615:
        R.push(0x0); // 588615: push 0
        R.push(0xbcd); // 588617: push 0xbcd
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58861c: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 588620: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 588625: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 588627: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 58862b: push eax
        R.push(0x0); // 58862c: push 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 58862e: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588639: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58863e: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 588641: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 588644: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 588648: push edx
        R.push(0x1); // 588649: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58864b: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 588650: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 588653: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 588656: push ecx
        R.push(0x2); // 588657: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588659: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58865d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 588662: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 588665: lea ecx, [esp + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 588669: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 58866c: push eax
        R.push(0x3); // 58866d: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58866f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 588674: mov ecx, dword ptr [esi + 0x39]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 588677: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 588679: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 58867d: push edx
        R.push(0x4); // 58867e: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588680: call 0x785790
        R.push(0x3); // 588685: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588687: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58868c: add esp, 4
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 58868f: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 588693: push eax
        R.push(0x5); // 588694: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588696: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 58869b: mov eax, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 58869e: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 5886a2: push eax
        R.push((R.ecx >>> 0)); // 5886a3: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5886a4: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5886aa: call 0x7861e0
        pc = 0x5886af; continue;
      case 0x5886af:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5886af: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 5886b6: pop esi
        /* fs */ // 5886b7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5886be: add esp, 0xec
        return R.ret(0); // 5886c4: ret 
      default: throw new Error(`f_5885c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
