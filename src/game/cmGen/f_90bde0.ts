// 0x90bde0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90bc50=0, 90cf20=3t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90bde0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90bde0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90bde0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 90bde0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x100, 32)) | 0; // 90bde4: sub esp, 0x100
        R.m.w8(((0xde279c) | 0) >>> 0, 0x0); // 90bdea: mov byte ptr [0xde279c], 0
        R.push((R.esi >>> 0)); // 90bdf1: push esi
        R.push((R.edi >>> 0)); // 90bdf2: push edi
        R.push((R.eax >>> 0)); // 90bdf3: push eax
        R.call(0x90bc50, { n: 0, thisEcx: false, calleeClean: false }); // 90bdf4: call 0x90bc50
        R.edx = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 90bdf9: mov edx, dword ptr [esp + 0x114]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 90be00: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 90be04: push ecx
        R.push((R.edx >>> 0)); // 90be05: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 90be06: mov edi, eax
        R.call(0x90cf20, { n: 3, thisEcx: true, calleeClean: false }); // 90be08: call 0x90cf20
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90be0d: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 90be10: test edi, edi
        if (R.zf) { pc = 0x90be66; continue; } // 90be12: je 0x90be66
        pc = 0x90be14; continue;
      case 0x90be14:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x0, 8); // 90be14: cmp byte ptr [edi], 0
        if (R.zf) { pc = 0x90be66; continue; } // 90be17: je 0x90be66
        pc = 0x90be19; continue;
      case 0x90be19:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90be19: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90be1c: xor eax, eax
        R.str('repne scasb'); // 90be1e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90be20: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90be22: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 90be24: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90be26: mov esi, edi
        R.edi = (0xde279c) | 0; // 90be28: mov edi, 0xde279c
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90be2d: shr ecx, 2
        R.str('rep movsd'); // 90be30: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 90be32: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90be34: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90be36: and ecx, 3
        R.str('rep movsb'); // 90be39: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0x9c3730) | 0; // 90be3b: mov edi, 0x9c3730
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90be40: or ecx, 0xffffffff
        R.str('repne scasb'); // 90be43: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90be45: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90be47: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90be49: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 90be4b: mov edx, ecx
        R.edi = (0xde279c) | 0; // 90be4d: mov edi, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90be52: or ecx, 0xffffffff
        R.str('repne scasb'); // 90be55: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90be57: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90be59: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90be5a: shr ecx, 2
        R.str('rep movsd'); // 90be5d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90be5f: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90be61: and ecx, 3
        R.str('rep movsb'); // 90be64: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x90be66; continue;
      case 0x90be66:
        R.edi = (((R.esp + 0x8) | 0)) | 0; // 90be66: lea edi, [esp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90be6a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90be6d: xor eax, eax
        R.str('repne scasb'); // 90be6f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90be71: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90be73: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90be75: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 90be77: mov edx, ecx
        R.edi = (0xde279c) | 0; // 90be79: mov edi, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90be7e: or ecx, 0xffffffff
        R.str('repne scasb'); // 90be81: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90be83: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90be85: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90be86: shr ecx, 2
        R.str('rep movsd'); // 90be89: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90be8b: mov ecx, edx
        R.eax = (0xde279c) | 0; // 90be8d: mov eax, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90be92: and ecx, 3
        R.str('rep movsb'); // 90be95: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 90be97: pop edi
        R.esi = (R.pop()) | 0; // 90be98: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x100, 32)) | 0; // 90be99: add esp, 0x100
        return R.ret(0); // 90be9f: ret 
      default: throw new Error(`f_90bde0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
