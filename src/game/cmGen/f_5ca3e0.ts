// 0x5ca3e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ca3e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ca3e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ca3e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5ca3e0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5ca3e6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ca3e7: mov esi, ecx
        R.m.w32(((R.esi + 0x34fe) | 0) >>> 0, 0x0); // 5ca3e9: mov dword ptr [esi + 0x34fe], 0
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5ca3f3: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax * 4) | 0)) | 0; // 5ca3f8: lea ecx, [eax*4]
        R.push((R.ecx >>> 0)); // 5ca3ff: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5ca400: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ca405: add esp, 4
        R.m.w32(((R.esi + 0x34fa) | 0) >>> 0, (R.eax >>> 0)); // 5ca408: mov dword ptr [esi + 0x34fa], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ca40e: test eax, eax
        if (!R.zf) { pc = 0x5ca47d; continue; } // 5ca410: jne 0x5ca47d
        pc = 0x5ca412; continue;
      case 0x5ca412:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5ca412: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5ca416: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 5ca41d: push edx
        R.push((R.eax >>> 0)); // 5ca41e: push eax
        R.push(0x0); // 5ca41f: push 0
        R.push(0x0); // 5ca421: push 0
        R.push(0x9cd0a0); // 5ca423: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ca428: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca42d: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5ca430: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5ca434: lea edx, [esp + 0x104]
        R.push(0x15af); // 5ca43b: push 0x15af
        R.push((R.ecx >>> 0)); // 5ca440: push ecx
        R.push((R.edx >>> 0)); // 5ca441: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ca442: call 0x90d130
        R.push((R.eax >>> 0)); // 5ca447: push eax
        R.push(0x9870e8); // 5ca448: push 0x9870e8
        R.push(0xae24d0); // 5ca44d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ca452: call 0x944c9f
        R.push(0x0); // 5ca457: push 0
        R.push(0xae24d0); // 5ca459: push 0xae24d0
        R.push(0x9870e0); // 5ca45e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ca463: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ca468: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ca46b: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 5ca475: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ca476: add esp, 0x200
        return R.ret(0); // 5ca47c: ret 
      case 0x5ca47d:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5ca47d: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5ca483: mov eax, dword ptr [0xae23a8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ca488: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ca48a: test edx, edx
        if (R.cLE) { pc = 0x5ca4c3; continue; } // 5ca48c: jle 0x5ca4c3
        pc = 0x5ca48e; continue;
      case 0x5ca48e:
        R.push((R.ebx >>> 0)); // 5ca48e: push ebx
        pc = 0x5ca48f; continue;
      case 0x5ca48f:
        R.edx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5ca48f: mov edx, dword ptr [eax + 0x71]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ca492: test edx, edx
        if (R.zf) { pc = 0x5ca4b2; continue; } // 5ca494: je 0x5ca4b2
        pc = 0x5ca496; continue;
      case 0x5ca496:
        R.edx = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5ca496: mov edx, dword ptr [esi + 0x34fe]
        R.ebx = (R.m.u32(((R.esi + 0x34fa) | 0) >>> 0)) | 0; // 5ca49c: mov ebx, dword ptr [esi + 0x34fa]
        R.m.w32(((R.ebx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5ca4a2: mov dword ptr [ebx + edx*4], eax
        R.edx = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5ca4a5: mov edx, dword ptr [esi + 0x34fe]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ca4ab: inc edx
        R.m.w32(((R.esi + 0x34fe) | 0) >>> 0, (R.edx >>> 0)); // 5ca4ac: mov dword ptr [esi + 0x34fe], edx
        pc = 0x5ca4b2; continue;
      case 0x5ca4b2:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5ca4b2: mov edx, dword ptr [0xae2350]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5ca4b8: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x122, 32)) | 0; // 5ca4b9: add eax, 0x122
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ca4be: cmp ecx, edx
        if (R.cL) { pc = 0x5ca48f; continue; } // 5ca4c0: jl 0x5ca48f
        pc = 0x5ca4c2; continue;
      case 0x5ca4c2:
        R.ebx = (R.pop()) | 0; // 5ca4c2: pop ebx
        pc = 0x5ca4c3; continue;
      case 0x5ca4c3:
        R.eax = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5ca4c3: mov eax, dword ptr [esi + 0x34fe]
        R.ecx = (R.m.u32(((R.esi + 0x34fa) | 0) >>> 0)) | 0; // 5ca4c9: mov ecx, dword ptr [esi + 0x34fa]
        R.push(0x5cc5f0); // 5ca4cf: push 0x5cc5f0
        R.push(0x4); // 5ca4d4: push 4
        R.push((R.eax >>> 0)); // 5ca4d6: push eax
        R.push((R.ecx >>> 0)); // 5ca4d7: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5ca4d8: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ca4dd: add esp, 0x10
        R.esi = (R.pop()) | 0; // 5ca4e0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5ca4e1: add esp, 0x200
        return R.ret(0); // 5ca4e7: ret 
      default: throw new Error(`f_5ca3e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
