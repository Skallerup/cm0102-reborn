// 0x90ba90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90ba90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90ba90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90ba90:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 90ba90: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 90ba94: sub esp, 0x200
        R.push((R.esi >>> 0)); // 90ba9a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90ba9b: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 90ba9d: cmp eax, esi
        if (!R.zf) { pc = 0x90bad1; continue; } // 90ba9f: jne 0x90bad1
        pc = 0x90baa1; continue;
      case 0x90baa1:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 90baa1: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 90baa5: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 90baac: push eax
        R.push((R.ecx >>> 0)); // 90baad: push ecx
        R.push((R.esi >>> 0)); // 90baae: push esi
        R.push((R.esi >>> 0)); // 90baaf: push esi
        R.push(0xad4134); // 90bab0: push 0xad4134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90bab5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90baba: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 90babd: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 90bac1: lea eax, [esp + 0x104]
        R.push(0x16b); // 90bac8: push 0x16b
        R.push((R.edx >>> 0)); // 90bacd: push edx
        R.push((R.eax >>> 0)); // 90bace: push eax
        pc = 0x90bb0a; continue; // 90bacf: jmp 0x90bb0a
      case 0x90bad1:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 90bad1: mov ecx, dword ptr [esp + 0x20c]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 90bad8: cmp ecx, esi
        if (!R.zf) { pc = 0x90bb40; continue; } // 90bada: jne 0x90bb40
        pc = 0x90badc; continue;
      case 0x90badc:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 90badc: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 90bae3: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 90bae7: push ecx
        R.push((R.edx >>> 0)); // 90bae8: push edx
        R.push((R.esi >>> 0)); // 90bae9: push esi
        R.push((R.esi >>> 0)); // 90baea: push esi
        R.push(0xad4134); // 90baeb: push 0xad4134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90baf0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90baf5: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 90baf8: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 90baff: lea ecx, [esp + 4]
        R.push(0x172); // 90bb03: push 0x172
        R.push((R.eax >>> 0)); // 90bb08: push eax
        R.push((R.ecx >>> 0)); // 90bb09: push ecx
        pc = 0x90bb0a; continue;
      case 0x90bb0a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90bb0a: call 0x90d130
        R.push((R.eax >>> 0)); // 90bb0f: push eax
        R.push(0x9870e8); // 90bb10: push 0x9870e8
        R.push(0xae24d0); // 90bb15: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90bb1a: call 0x944c9f
        R.push((R.esi >>> 0)); // 90bb1f: push esi
        R.push(0xae24d0); // 90bb20: push 0xae24d0
        R.push(0x9870e0); // 90bb25: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90bb2a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90bb2f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 90bb32: mov dword ptr [0xb67a34], esi
        R.esi = (R.pop()) | 0; // 90bb38: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90bb39: add esp, 0x200
        return R.ret(0); // 90bb3f: ret 
      case 0x90bb40:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90bb40: mov edx, dword ptr [esp + 0x210]
        R.esi = ((R.edx >>> 0)) | 0; // 90bb47: mov esi, edx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 90bb49: dec edx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90bb4a: test esi, esi
        if (R.zf) { pc = 0x90bb60; continue; } // 90bb4c: je 0x90bb60
        pc = 0x90bb4e; continue;
      case 0x90bb4e:
        R.push((R.ebx >>> 0)); // 90bb4e: push ebx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 90bb4f: lea esi, [edx + 1]
        pc = 0x90bb52; continue;
      case 0x90bb52:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90bb52: mov bl, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90bb54: mov dl, byte ptr [eax]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90bb56: mov byte ptr [eax], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90bb58: inc eax
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90bb59: mov byte ptr [ecx], dl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 90bb5b: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 90bb5c: dec esi
        if (!R.zf) { pc = 0x90bb52; continue; } // 90bb5d: jne 0x90bb52
        pc = 0x90bb5f; continue;
      case 0x90bb5f:
        R.ebx = (R.pop()) | 0; // 90bb5f: pop ebx
        pc = 0x90bb60; continue;
      case 0x90bb60:
        R.esi = (R.pop()) | 0; // 90bb60: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90bb61: add esp, 0x200
        return R.ret(0); // 90bb67: ret 
      default: throw new Error(`f_90ba90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
