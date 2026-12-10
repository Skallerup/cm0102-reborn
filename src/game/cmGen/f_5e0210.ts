// 0x5e0210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6181d0=4t, 66f4e0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e0210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e0210;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e0210:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e0210: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 5e0214: sub esp, 0x64
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0217: test eax, eax
        R.push((R.esi >>> 0)); // 5e0219: push esi
        if (!R.zf) { pc = 0x5e02b6; continue; } // 5e021a: jne 0x5e02b6
        pc = 0x5e0220; continue;
      case 0x5e0220:
        R.esi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5e0220: mov esi, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5e0224: mov eax, dword ptr [0x9cf314]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5e0229: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e022c: test ecx, ecx
        if (R.zf) { pc = 0x5e023b; continue; } // 5e022e: je 0x5e023b
        pc = 0x5e0230; continue;
      case 0x5e0230:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5e0230: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e0233: test ecx, ecx
        if (R.zf) { pc = 0x5e023b; continue; } // 5e0235: je 0x5e023b
        pc = 0x5e0237; continue;
      case 0x5e0237:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 5e0237: cmp dword ptr [ecx], eax
        if (!R.zf) { pc = 0x5e02b6; continue; } // 5e0239: jne 0x5e02b6
        pc = 0x5e023b; continue;
      case 0x5e023b:
        R.push((R.edi >>> 0)); // 5e023b: push edi
        R.edi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5e023c: mov edi, dword ptr [esp + 0x78]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e0240: test edi, edi
        if (R.zf) { pc = 0x5e02ac; continue; } // 5e0242: je 0x5e02ac
        pc = 0x5e0244; continue;
      case 0x5e0244:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e0244: lea edx, [eax + eax*8]
        R.push(0x2); // 5e0247: push 2
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e0249: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e024c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e024e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5e0253: lea ecx, [esp + 0xc]
        R.push(0x64); // 5e0257: push 0x64
        R.push((R.ecx >>> 0)); // 5e0259: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e025a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e025d: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 5e025e: call 0x6181d0
        R.edx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5e0263: mov edx, dword ptr [esp + 0x80]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5e026a: mov eax, dword ptr [esi + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e026d: add esp, 0x10
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5e0270: cmp edx, eax
        if (!R.zf) { pc = 0x5e0295; continue; } // 5e0272: jne 0x5e0295
        pc = 0x5e0274; continue;
      case 0x5e0274:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e0274: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 5e0278: push eax
        R.push(0x64); // 5e0279: push 0x64
        R.push(0x64); // 5e027b: push 0x64
        R.push(0x9cd5cc); // 5e027d: push 0x9cd5cc
        R.push((R.edi >>> 0)); // 5e0282: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5e0283: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e0288: add esp, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e028b: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e028d: pop edi
        R.esi = (R.pop()) | 0; // 5e028e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5e028f: add esp, 0x64
        return R.ret(5); // 5e0292: ret 0x14
      case 0x5e0295:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5e0295: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 5e0299: push ecx
        R.push(0x64); // 5e029a: push 0x64
        R.push(0x64); // 5e029c: push 0x64
        R.push(0x9cd574); // 5e029e: push 0x9cd574
        R.push((R.edi >>> 0)); // 5e02a3: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5e02a4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e02a9: add esp, 0x14
        pc = 0x5e02ac; continue;
      case 0x5e02ac:
        R.edi = (R.pop()) | 0; // 5e02ac: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e02ad: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e02af: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5e02b0: add esp, 0x64
        return R.ret(5); // 5e02b3: ret 0x14
      case 0x5e02b6:
        R.eax = (0x1) | 0; // 5e02b6: mov eax, 1
        R.esi = (R.pop()) | 0; // 5e02bb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 5e02bc: add esp, 0x64
        return R.ret(5); // 5e02bf: ret 0x14
      default: throw new Error(`f_5e0210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
