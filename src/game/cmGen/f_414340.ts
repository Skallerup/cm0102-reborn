// 0x414340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_414340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x414340;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x414340:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 414340: sub esp, 0x200
        R.push((R.esi >>> 0)); // 414346: push esi
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 414347: mov esi, dword ptr [esp + 0x208]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41434e: test esi, esi
        if (!R.zf) { pc = 0x4143ba; continue; } // 414350: jne 0x4143ba
        pc = 0x414352; continue;
      case 0x414352:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 414352: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 414356: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 41435d: push eax
        R.push((R.ecx >>> 0)); // 41435e: push ecx
        R.push((R.esi >>> 0)); // 41435f: push esi
        R.push((R.esi >>> 0)); // 414360: push esi
        R.push(0x987e24); // 414361: push 0x987e24
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 414366: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 41436b: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 41436e: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 414372: lea eax, [esp + 0x104]
        R.push(0x2b3); // 414379: push 0x2b3
        R.push((R.edx >>> 0)); // 41437e: push edx
        R.push((R.eax >>> 0)); // 41437f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 414380: call 0x90d130
        R.push((R.eax >>> 0)); // 414385: push eax
        R.push(0x9870e8); // 414386: push 0x9870e8
        R.push(0xae24d0); // 41438b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 414390: call 0x944c9f
        R.push((R.esi >>> 0)); // 414395: push esi
        R.push(0xae24d0); // 414396: push 0xae24d0
        R.push(0x9870e0); // 41439b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4143a0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4143a5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 4143a8: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4143ae: xor eax, eax
        R.esi = (R.pop()) | 0; // 4143b0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4143b1: add esp, 0x200
        return R.ret(1); // 4143b7: ret 4
      case 0x4143ba:
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 4143ba: mov ecx, dword ptr [ecx + 8]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4143bd: xor dl, dl
        pc = 0x4143bf; continue;
      case 0x4143bf:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4143bf: movsx eax, dl
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 4143c2: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4143c5: test eax, eax
        if (R.zf) { pc = 0x4143d4; continue; } // 4143c7: je 0x4143d4
        pc = 0x4143c9; continue;
      case 0x4143c9:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x1, 8); // 4143c9: cmp byte ptr [eax + 0x12], 1
        if (!R.zf) { pc = 0x4143d4; continue; } // 4143cd: jne 0x4143d4
        pc = 0x4143cf; continue;
      case 0x4143cf:
        R.sub(R.m.u32(((R.eax + 0xe) | 0) >>> 0), (R.esi >>> 0), 32); // 4143cf: cmp dword ptr [eax + 0xe], esi
        if (R.zf) { pc = 0x4143dd; continue; } // 4143d2: je 0x4143dd
        pc = 0x4143d4; continue;
      case 0x4143d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4143d4: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x1e, 8); // 4143d6: cmp dl, 0x1e
        if (R.cL) { pc = 0x4143bf; continue; } // 4143d9: jl 0x4143bf
        pc = 0x4143db; continue;
      case 0x4143db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4143db: xor eax, eax
        pc = 0x4143dd; continue;
      case 0x4143dd:
        R.esi = (R.pop()) | 0; // 4143dd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4143de: add esp, 0x200
        return R.ret(1); // 4143e4: ret 4
      default: throw new Error(`f_414340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
