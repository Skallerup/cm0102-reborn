// 0x682f70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_682f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x682f70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x682f70:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 682f70: sub esp, 0x200
        R.push((R.esi >>> 0)); // 682f76: push esi
        R.push((R.edi >>> 0)); // 682f77: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 682f78: mov edi, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 682f7a: xor esi, esi
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 682f7c: cmp word ptr [edi + 0x3e], si
        if (!R.zf) { pc = 0x682fde; continue; } // 682f80: jne 0x682fde
        pc = 0x682f82; continue;
      case 0x682f82:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 682f82: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 682f86: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 682f8d: push eax
        R.push((R.ecx >>> 0)); // 682f8e: push ecx
        R.push((R.esi >>> 0)); // 682f8f: push esi
        R.push((R.esi >>> 0)); // 682f90: push esi
        R.push(0x9f15f4); // 682f91: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 682f96: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 682f9b: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 682f9e: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 682fa2: lea eax, [esp + 0x108]
        R.push(0x214); // 682fa9: push 0x214
        R.push((R.edx >>> 0)); // 682fae: push edx
        R.push((R.eax >>> 0)); // 682faf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 682fb0: call 0x90d130
        R.push((R.eax >>> 0)); // 682fb5: push eax
        R.push(0x9870e8); // 682fb6: push 0x9870e8
        R.push(0xae24d0); // 682fbb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 682fc0: call 0x944c9f
        R.push((R.esi >>> 0)); // 682fc5: push esi
        R.push(0xae24d0); // 682fc6: push 0xae24d0
        R.push(0x9870e0); // 682fcb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 682fd0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 682fd5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 682fd8: mov dword ptr [0xb67a34], esi
        pc = 0x682fde; continue;
      case 0x682fde:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682fde: mov cx, word ptr [edi + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 682fe2: cmp cx, si
        if (R.cLE) { pc = 0x682ffa; continue; } // 682fe5: jle 0x682ffa
        pc = 0x682fe7; continue;
      case 0x682fe7:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 682fe7: mov edx, dword ptr [esp + 0x20c]
        R.eax = ((R.edx >>> 0)) | 0; // 682fee: mov eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682ff0: movsx ecx, cx
        pc = 0x682ff3; continue;
      case 0x682ff3:
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 682ff3: add esi, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 682ff5: add eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 682ff7: dec ecx
        if (!R.zf) { pc = 0x682ff3; continue; } // 682ff8: jne 0x682ff3
        pc = 0x682ffa; continue;
      case 0x682ffa:
        R.eax = ((R.esi >>> 0)) | 0; // 682ffa: mov eax, esi
        R.edi = (R.pop()) | 0; // 682ffc: pop edi
        R.esi = (R.pop()) | 0; // 682ffd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 682ffe: add esp, 0x200
        return R.ret(1); // 683004: ret 4
      default: throw new Error(`f_682f70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
