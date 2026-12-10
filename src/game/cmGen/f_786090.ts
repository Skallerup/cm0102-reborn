// 0x786090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7861e0=2c, 7862d0=2tc, 7863f0=2tc, 786640=2tc, 786780=1tc, 786860=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786090:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 786090: movsx eax, byte ptr [esp + 0x18]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 786095: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x5, 32); // 78609b: cmp eax, 5
        if (!R.cBE) { pc = 0x786157; continue; } // 78609e: ja 0x786157
        pc = 0x7860a4; continue;
      case 0x7860a4:
        pc = [0x7860ab, 0x7860c9, 0x7860e7, 0x786105, 0x786141, 0x786123][R.eax >>> 0]; continue; // 7860a4: jmp dword ptr [eax*4 + 0x7861c8]
      case 0x7860ab:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7860ab: mov eax, dword ptr [esp + 0x208]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 7860b2: mov edx, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 7860b9: push eax
        R.push((R.edx >>> 0)); // 7860ba: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 7860bb: call 0x7861e0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7860c0: add esp, 0x200
        return R.ret(6); // 7860c6: ret 0x18
      case 0x7860c9:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7860c9: mov eax, dword ptr [esp + 0x20c]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 7860d0: mov edx, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 7860d7: push eax
        R.push((R.edx >>> 0)); // 7860d8: push edx
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 7860d9: call 0x7862d0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7860de: add esp, 0x200
        return R.ret(6); // 7860e4: ret 0x18
      case 0x7860e7:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7860e7: mov eax, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 7860ee: mov edx, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 7860f5: push eax
        R.push((R.edx >>> 0)); // 7860f6: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 7860f7: call 0x7863f0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7860fc: add esp, 0x200
        return R.ret(6); // 786102: ret 0x18
      case 0x786105:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 786105: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 78610c: mov edx, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 786113: push eax
        R.push((R.edx >>> 0)); // 786114: push edx
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 786115: call 0x786640
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78611a: add esp, 0x200
        return R.ret(6); // 786120: ret 0x18
      case 0x786123:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 786123: mov eax, dword ptr [esp + 0x20c]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 78612a: mov edx, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 786131: push eax
        R.push((R.edx >>> 0)); // 786132: push edx
        R.call(0x786860, { n: 2, thisEcx: false, calleeClean: true }); // 786133: call 0x786860
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786138: add esp, 0x200
        return R.ret(6); // 78613e: ret 0x18
      case 0x786141:
        R.eax = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 786141: mov eax, dword ptr [esp + 0x204]
        R.push((R.eax >>> 0)); // 786148: push eax
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 786149: call 0x786780
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78614e: add esp, 0x200
        return R.ret(6); // 786154: ret 0x18
      case 0x786157:
        R.ecx = (((R.esp) | 0)) | 0; // 786157: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 78615b: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 786162: push ecx
        R.push((R.edx >>> 0)); // 786163: push edx
        R.push(0x0); // 786164: push 0
        R.push(0x0); // 786166: push 0
        R.push(0xa693ec); // 786168: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78616d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786172: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 786175: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 786179: lea ecx, [esp + 0x100]
        R.push(0x1fd3); // 786180: push 0x1fd3
        R.push((R.eax >>> 0)); // 786185: push eax
        R.push((R.ecx >>> 0)); // 786186: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786187: call 0x90d130
        R.push((R.eax >>> 0)); // 78618c: push eax
        R.push(0x9870e8); // 78618d: push 0x9870e8
        R.push(0xae24d0); // 786192: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786197: call 0x944c9f
        R.push(0x0); // 78619c: push 0
        R.push(0xae24d0); // 78619e: push 0xae24d0
        R.push(0x9870e0); // 7861a3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7861a8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7861ad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7861b0: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7861ba: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7861bc: add esp, 0x200
        return R.ret(6); // 7861c2: ret 0x18
      default: throw new Error(`f_786090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
