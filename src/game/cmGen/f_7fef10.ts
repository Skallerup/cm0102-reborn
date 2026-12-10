// 0x7fef10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fef10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fef10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7fef10:
        R.push((R.esi >>> 0)); // 7fef10: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7fef11: mov esi, ecx
        R.push((R.edi >>> 0)); // 7fef13: push edi
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fef14: movsx eax, word ptr [esi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fef1b: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fef1e: shl eax, 8
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7fef21: add eax, esi
        R.edi = (R.m.u32(((R.eax + 0x7da) | 0) >>> 0)) | 0; // 7fef23: mov edi, dword ptr [eax + 0x7da]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7fef29: test edi, edi
        if (R.zf) { pc = 0x7fef9f; continue; } // 7fef2b: je 0x7fef9f
        pc = 0x7fef2d; continue;
      case 0x7fef2d:
        R.push((R.ebx >>> 0)); // 7fef2d: push ebx
        R.push((R.ebp >>> 0)); // 7fef2e: push ebp
        pc = 0x7fef2f; continue;
      case 0x7fef2f:
        R.ecx = (R.m.u32(((R.edi + 0x1f8) | 0) >>> 0)) | 0; // 7fef2f: mov ecx, dword ptr [edi + 0x1f8]
        R.ebx = (((R.edi + 0x14) | 0)) | 0; // 7fef35: lea ebx, [edi + 0x14]
        R.m.w32(((R.eax + 0x7e2) | 0) >>> 0, (R.ecx >>> 0)); // 7fef38: mov dword ptr [eax + 0x7e2], ecx
        R.ebp = (0x3c) | 0; // 7fef3e: mov ebp, 0x3c
        pc = 0x7fef43; continue;
      case 0x7fef43:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7fef43: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fef45: test eax, eax
        if (R.zf) { pc = 0x7fef59; continue; } // 7fef47: je 0x7fef59
        pc = 0x7fef49; continue;
      case 0x7fef49:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7fef49: mov ecx, dword ptr [ebx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fef4c: test ecx, ecx
        if (R.zf) { pc = 0x7fef59; continue; } // 7fef4e: je 0x7fef59
        pc = 0x7fef50; continue;
      case 0x7fef50:
        R.push((R.eax >>> 0)); // 7fef50: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fef51: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fef56: add esp, 4
        pc = 0x7fef59; continue;
      case 0x7fef59:
        R.ebx = (R.add((R.ebx >>> 0), 0x8, 32)) | 0; // 7fef59: add ebx, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7fef5c: dec ebp
        if (!R.zf) { pc = 0x7fef43; continue; } // 7fef5d: jne 0x7fef43
        pc = 0x7fef5f; continue;
      case 0x7fef5f:
        R.push((R.edi >>> 0)); // 7fef5f: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fef60: call 0x944c94
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fef65: movsx eax, word ptr [esi + 0x382a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fef6c: add esp, 4
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fef6f: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fef72: shl edx, 8
        R.m.w16(((R.edx + R.esi + 0x7e8) | 0) >>> 0, R.incdec(R.m.u16(((R.edx + R.esi + 0x7e8) | 0) >>> 0), -1, 16)); // 7fef75: dec word ptr [edx + esi + 0x7e8]
        R.eax = (((R.edx + R.esi + 0x7e8) | 0)) | 0; // 7fef7d: lea eax, [edx + esi + 0x7e8]
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fef84: movsx eax, word ptr [esi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fef8b: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fef8e: shl eax, 8
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7fef91: add eax, esi
        R.edi = (R.m.u32(((R.eax + 0x7e2) | 0) >>> 0)) | 0; // 7fef93: mov edi, dword ptr [eax + 0x7e2]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7fef99: test edi, edi
        if (!R.zf) { pc = 0x7fef2f; continue; } // 7fef9b: jne 0x7fef2f
        pc = 0x7fef9d; continue;
      case 0x7fef9d:
        R.ebp = (R.pop()) | 0; // 7fef9d: pop ebp
        R.ebx = (R.pop()) | 0; // 7fef9e: pop ebx
        pc = 0x7fef9f; continue;
      case 0x7fef9f:
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fef9f: movsx eax, word ptr [esi + 0x382a]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7fefa6: xor ecx, ecx
        R.edi = (R.pop()) | 0; // 7fefa8: pop edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fefa9: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fefac: shl edx, 8
        R.m.w32(((R.edx + R.esi + 0x7da) | 0) >>> 0, (R.ecx >>> 0)); // 7fefaf: mov dword ptr [edx + esi + 0x7da], ecx
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fefb6: movsx eax, word ptr [esi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fefbd: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fefc0: shl eax, 8
        R.m.w32(((R.eax + R.esi + 0x7de) | 0) >>> 0, (R.ecx >>> 0)); // 7fefc3: mov dword ptr [eax + esi + 0x7de], ecx
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fefca: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fefd1: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fefd4: shl edx, 8
        R.m.w32(((R.edx + R.esi + 0x7e2) | 0) >>> 0, (R.ecx >>> 0)); // 7fefd7: mov dword ptr [edx + esi + 0x7e2], ecx
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fefde: movsx eax, word ptr [esi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fefe5: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fefe8: shl eax, 8
        R.m.w16(((R.eax + R.esi + 0x7e8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7fefeb: mov word ptr [eax + esi + 0x7e8], cx
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7feff3: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7feffa: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7feffd: shl edx, 8
        R.m.w16(((R.edx + R.esi + 0x7e6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7ff000: mov word ptr [edx + esi + 0x7e6], cx
        R.esi = (R.pop()) | 0; // 7ff008: pop esi
        return R.ret(0); // 7ff009: ret 
      default: throw new Error(`f_7fef10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
