// 0x8db8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8db8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8db8a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8db8a0:
        R.eax = (0) | 0; // 8db8a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8db8a6: push -1
        R.push(0x96451b); // 8db8a8: push 0x96451b
        R.push((R.eax >>> 0)); // 8db8ad: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8db8ae: mov eax, dword ptr [esp + 0x1c]
        /* fs */ // 8db8b2: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8db8b9: sub esp, 0xe0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db8bf: test eax, eax
        R.push((R.esi >>> 0)); // 8db8c1: push esi
        R.push((R.edi >>> 0)); // 8db8c2: push edi
        if (!R.zf) { pc = 0x8dba62; continue; } // 8db8c3: jne 0x8dba62
        pc = 0x8db8c9; continue;
      case 0x8db8c9:
        R.edi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 8db8c9: mov edi, dword ptr [esp + 0xf8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8db8d0: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8db8d2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8db8d5: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8db8d8: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8db8de: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8db8e1: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8db8e6: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8db8e9: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8db8ea: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db8ef: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8db8f1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dba62; continue; } // 8db8f6: je 0x8dba62
        pc = 0x8db8fc; continue;
      case 0x8db8fc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8db8fc: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db8ff: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db905: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8db907: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8db90a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db90d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8db90f: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db912: test eax, eax
        if (R.zf) { pc = 0x8dba62; continue; } // 8db914: je 0x8dba62
        pc = 0x8db91a; continue;
      case 0x8db91a:
        R.push(0x0); // 8db91a: push 0
        R.push(0xfa6); // 8db91c: push 0xfa6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8db921: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8db925: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8db92a: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db92c: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 8db930: push eax
        R.push(0x0); // 8db931: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 8db933: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db93e: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8db943: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8db946: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db949: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8db94d: push edx
        R.push(0x1); // 8db94e: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db950: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8db955: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8db958: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8db95b: push ecx
        R.push(0x2); // 8db95c: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8db95e: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db962: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8db967: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db96a: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8db96e: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8db971: push eax
        R.push(0x3); // 8db972: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db974: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8db979: mov ecx, dword ptr [edi + 4]
        R.push((R.ecx >>> 0)); // 8db97c: push ecx
        R.push(0x4); // 8db97d: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8db97f: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db983: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8db988: mov edx, dword ptr [esp + 0xfc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db98f: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8db993: push edx
        R.push(0x5); // 8db994: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db996: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 8db99b: mov eax, dword ptr [edi + 9]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db99e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 8db9a2: push eax
        R.push(0x6); // 8db9a3: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db9a5: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 8db9aa: movsx ecx, byte ptr [esp + 0x100]
        R.push((R.ecx >>> 0)); // 8db9b2: push ecx
        R.push(0x7); // 8db9b3: push 7
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8db9b5: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db9b9: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8db9be: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8db9c4: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8db9c5: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db9ca: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8db9cc: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8db9eb; continue; } // 8db9d1: je 0x8db9eb
        pc = 0x8db9d3; continue;
      case 0x8db9d3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8db9d3: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db9d6: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8db9dc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8db9df: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db9e2: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db9e4: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8db9e6: lea eax, [ecx + edx*4]
        pc = 0x8db9ed; continue; // 8db9e9: jmp 0x8db9ed
      case 0x8db9eb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8db9eb: xor eax, eax
        pc = 0x8db9ed; continue;
      case 0x8db9ed:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8db9ed: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8db9ef: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8db9f3: push edx
        R.push(0x8); // 8db9f4: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db9f6: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 8db9fb: mov eax, dword ptr [edi + 9]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db9fe: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dba04: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dba06: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dba09: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dba0c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dba0e: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8dba11: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 8dba15: push eax
        R.push((R.ecx >>> 0)); // 8dba16: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dba17: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dba1d: call 0x7861e0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dba22: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8dba28: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dba29: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dba2e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dba30: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dba4f; continue; } // 8dba35: je 0x8dba4f
        pc = 0x8dba37; continue;
      case 0x8dba37:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dba37: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dba3a: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dba40: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dba43: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dba46: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dba48: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dba4a: lea eax, [ecx + edx*4]
        pc = 0x8dba51; continue; // 8dba4d: jmp 0x8dba51
      case 0x8dba4f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dba4f: xor eax, eax
        pc = 0x8dba51; continue;
      case 0x8dba51:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dba51: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8dba57: lea edx, [esp + 8]
        R.push((R.eax >>> 0)); // 8dba5b: push eax
        R.push((R.edx >>> 0)); // 8dba5c: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dba5d: call 0x7861e0
        pc = 0x8dba62; continue;
      case 0x8dba62:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8dba62: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 8dba69: pop edi
        R.esi = (R.pop()) | 0; // 8dba6a: pop esi
        /* fs */ // 8dba6b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8dba72: add esp, 0xec
        return R.ret(4); // 8dba78: ret 0x10
      default: throw new Error(`f_8db8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
