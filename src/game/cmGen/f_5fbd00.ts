// 0x5fbd00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fbd00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fbd00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fbd00:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5fbd00: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fbd04: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5fbd0a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5fbd0b: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5fbd0d: cmp eax, esi
        if (!R.zf) { pc = 0x5fbd57; continue; } // 5fbd0f: jne 0x5fbd57
        pc = 0x5fbd11; continue;
      case 0x5fbd11:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fbd11: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbd18: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fbd1b: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fbd1e: mov eax, dword ptr [eax + 0xb74c26]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5fbd24: cmp eax, esi
        if (!R.zf) { pc = 0x5fbd57; continue; } // 5fbd26: jne 0x5fbd57
        pc = 0x5fbd28; continue;
      case 0x5fbd28:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5fbd28: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5fbd2c: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 5fbd33: push ecx
        R.push((R.edx >>> 0)); // 5fbd34: push edx
        R.push((R.esi >>> 0)); // 5fbd35: push esi
        R.push((R.esi >>> 0)); // 5fbd36: push esi
        R.push(0x9cf11c); // 5fbd37: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fbd3c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fbd41: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5fbd44: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5fbd48: lea ecx, [esp + 0x104]
        R.push(0x12d); // 5fbd4f: push 0x12d
        R.push((R.eax >>> 0)); // 5fbd54: push eax
        pc = 0x5fbdd6; continue; // 5fbd55: jmp 0x5fbdd6
      case 0x5fbd57:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fbd57: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fbd59: mov eax, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fbd5e: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 5fbd60: add edx, 0x10
        if (R.sf) { pc = 0x5fbda9; continue; } // 5fbd63: js 0x5fbda9
        pc = 0x5fbd65; continue;
      case 0x5fbd65:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5fbd65: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fbd68: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5fbd69: cmp edx, eax
        if (!R.cLE) { pc = 0x5fbda9; continue; } // 5fbd6b: jg 0x5fbda9
        pc = 0x5fbd6d; continue;
      case 0x5fbd6d:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5fbd6d: lea eax, [edx + edx*4]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fbd70: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbd72: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbd75: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fbd77: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbd79: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fbd7c: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbd7e: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbd81: lea edx, [eax + eax*4]
        R.eax = (((R.m.u8(((R.ecx + R.edx + 0x9a69) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fbd84: movsx eax, byte ptr [ecx + edx + 0x9a69]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fbd8c: add ecx, eax
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbd8e: lea esi, [eax + eax*8]
        R.esi = (((R.eax + R.esi * 8) | 0)) | 0; // 5fbd91: lea esi, [eax + esi*8]
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 5fbd94: lea esi, [esi + esi*2]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 5fbd97: lea esi, [esi + esi*8]
        R.eax = (((R.ecx + R.esi * 4) | 0)) | 0; // 5fbd9a: lea eax, [ecx + esi*4]
        R.esi = (R.pop()) | 0; // 5fbd9d: pop esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fbd9e: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbda0: add esp, 0x200
        return R.ret(1); // 5fbda6: ret 4
      case 0x5fbda9:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5fbda9: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5fbdb0: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 5fbdb4: push ecx
        R.push((R.edx >>> 0)); // 5fbdb5: push edx
        R.push((R.esi >>> 0)); // 5fbdb6: push esi
        R.push((R.esi >>> 0)); // 5fbdb7: push esi
        R.push(0x9cf11c); // 5fbdb8: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fbdbd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fbdc2: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5fbdc5: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5fbdcc: lea ecx, [esp + 4]
        R.push(0x139); // 5fbdd0: push 0x139
        R.push((R.eax >>> 0)); // 5fbdd5: push eax
        pc = 0x5fbdd6; continue;
      case 0x5fbdd6:
        R.push((R.ecx >>> 0)); // 5fbdd6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fbdd7: call 0x90d130
        R.push((R.eax >>> 0)); // 5fbddc: push eax
        R.push(0x9870e8); // 5fbddd: push 0x9870e8
        R.push(0xae24d0); // 5fbde2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fbde7: call 0x944c9f
        R.push((R.esi >>> 0)); // 5fbdec: push esi
        R.push(0xae24d0); // 5fbded: push 0xae24d0
        R.push(0x9870e0); // 5fbdf2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fbdf7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fbdfc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5fbdff: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fbe05: xor eax, eax
        R.esi = (R.pop()) | 0; // 5fbe07: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbe08: add esp, 0x200
        return R.ret(1); // 5fbe0e: ret 4
      default: throw new Error(`f_5fbd00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
