// 0x90bea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bf90=8, 90d130=0, 944c9f=0, 944cff=8t, 945b13=0, 945bd2=1, 946da0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90bea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90bea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90bea0:
        R.esp = (R.sub((R.esp >>> 0), 0x304, 32)) | 0; // 90bea0: sub esp, 0x304
        R.eax = (((R.esp) | 0)) | 0; // 90bea6: lea eax, [esp]
        R.push((R.esi >>> 0)); // 90beaa: push esi
        R.push((R.edi >>> 0)); // 90beab: push edi
        R.push(0x104); // 90beac: push 0x104
        R.push((R.eax >>> 0)); // 90beb1: push eax
        R.call(0x946da0, { n: 0, thisEcx: false, calleeClean: false }); // 90beb2: call 0x946da0
        R.edi = (R.m.u32(((R.esp + 0x318) | 0) >>> 0)) | 0; // 90beb7: mov edi, dword ptr [esp + 0x318]
        R.esi = (R.m.u32(((R.esp + 0x31c) | 0) >>> 0)) | 0; // 90bebe: mov esi, dword ptr [esp + 0x31c]
        R.push(0x0); // 90bec5: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 90bec7: lea ecx, [esp + 0x14]
        R.push((R.edi >>> 0)); // 90becb: push edi
        R.push((R.ecx >>> 0)); // 90becc: push ecx
        R.push(0x0); // 90becd: push 0
        R.push((R.esi >>> 0)); // 90becf: push esi
        R.call(0x945b13, { n: 0, thisEcx: false, calleeClean: false }); // 90bed0: call 0x945b13
        R.push((R.esi >>> 0)); // 90bed5: push esi
        R.call(0x90bf90, { n: 8, thisEcx: false, calleeClean: false }); // 90bed6: call 0x90bf90
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 90bedb: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bede: test eax, eax
        if (R.zf) { pc = 0x90bef0; continue; } // 90bee0: je 0x90bef0
        pc = 0x90bee2; continue;
      case 0x90bee2:
        R.edi = (R.pop()) | 0; // 90bee2: pop edi
        R.eax = (0x1) | 0; // 90bee3: mov eax, 1
        R.esi = (R.pop()) | 0; // 90bee8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x304, 32)) | 0; // 90bee9: add esp, 0x304
        return R.ret(0); // 90beef: ret 
      case 0x90bef0:
        R.push((R.esi >>> 0)); // 90bef0: push esi
        R.call(0x945bd2, { n: 1, thisEcx: false, calleeClean: false }); // 90bef1: call 0x945bd2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90bef6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bef9: test eax, eax
        if (!R.zf) { pc = 0x90bf0b; continue; } // 90befb: jne 0x90bf0b
        pc = 0x90befd; continue;
      case 0x90befd:
        R.edi = (R.pop()) | 0; // 90befd: pop edi
        R.eax = (0x1) | 0; // 90befe: mov eax, 1
        R.esi = (R.pop()) | 0; // 90bf03: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x304, 32)) | 0; // 90bf04: add esp, 0x304
        return R.ret(0); // 90bf0a: ret 
      case 0x90bf0b:
        R.push((R.edi >>> 0)); // 90bf0b: push edi
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 90bf0c: lea edx, [esp + 0xc]
        R.push(0xad419c); // 90bf10: push 0xad419c
        R.push((R.edx >>> 0)); // 90bf15: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90bf16: call 0x944c9f
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 90bf1b: lea eax, [esp + 0x218]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 90bf22: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 90bf29: push eax
        R.push((R.ecx >>> 0)); // 90bf2a: push ecx
        R.push(0x0); // 90bf2b: push 0
        R.push(0x0); // 90bf2d: push 0
        R.push(0xad4134); // 90bf2f: push 0xad4134
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 90bf34: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 90bf39: add esp, 0x20
        R.edx = (((R.esp + 0x20c) | 0)) | 0; // 90bf3c: lea edx, [esp + 0x20c]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 90bf43: lea eax, [esp + 0x10c]
        R.push(0x28c); // 90bf4a: push 0x28c
        R.push((R.edx >>> 0)); // 90bf4f: push edx
        R.push((R.eax >>> 0)); // 90bf50: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90bf51: call 0x90d130
        R.push((R.eax >>> 0)); // 90bf56: push eax
        R.push(0x9870e8); // 90bf57: push 0x9870e8
        R.push(0xae24d0); // 90bf5c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90bf61: call 0x944c9f
        R.push(0x0); // 90bf66: push 0
        R.push(0xae24d0); // 90bf68: push 0xae24d0
        R.push(0x9870e0); // 90bf6d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90bf72: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90bf77: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 90bf7a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90bf84: xor eax, eax
        R.edi = (R.pop()) | 0; // 90bf86: pop edi
        R.esi = (R.pop()) | 0; // 90bf87: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x304, 32)) | 0; // 90bf88: add esp, 0x304
        return R.ret(0); // 90bf8e: ret 
      default: throw new Error(`f_90bea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
