// 0x90cb20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90cb20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90cb20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90cb20:
        R.push((R.ebx >>> 0)); // 90cb20: push ebx
        R.push((R.esi >>> 0)); // 90cb21: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90cb22: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 90cb26: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90cb27: test esi, esi
        if (R.zf) { pc = 0x90cb96; continue; } // 90cb29: je 0x90cb96
        pc = 0x90cb2b; continue;
      case 0x90cb2b:
        R.edi = ((R.esi >>> 0)) | 0; // 90cb2b: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cb2d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cb30: xor eax, eax
        R.str('repne scasb'); // 90cb32: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cb34: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90cb36: dec ecx
        if (R.zf) { pc = 0x90cb96; continue; } // 90cb37: je 0x90cb96
        pc = 0x90cb39; continue;
      case 0x90cb39:
        R.edi = ((R.esi >>> 0)) | 0; // 90cb39: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cb3b: or ecx, 0xffffffff
        R.str('repne scasb'); // 90cb3e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cb40: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90cb42: dec ecx
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90cb43: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 90cb47: mov eax, ecx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90cb49: mov ebx, dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 90cb4d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90cb4e: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 90cb50: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 90cb52: mov edx, eax
        pc = 0x90cb54; continue;
      case 0x90cb54:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 90cb54: test edx, edx
        if (!R.cLE) { pc = 0x90cb5c; continue; } // 90cb56: jg 0x90cb5c
        pc = 0x90cb58; continue;
      case 0x90cb58:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90cb58: cmp eax, ecx
        if (!R.cL) { pc = 0x90cb96; continue; } // 90cb5a: jge 0x90cb96
        pc = 0x90cb5c; continue;
      case 0x90cb5c:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 90cb5c: test ebx, ebx
        if (R.zf) { pc = 0x90cb6a; continue; } // 90cb5e: je 0x90cb6a
        pc = 0x90cb60; continue;
      case 0x90cb60:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 90cb60: test edx, edx
        if (R.cLE) { pc = 0x90cb6a; continue; } // 90cb62: jle 0x90cb6a
        pc = 0x90cb64; continue;
      case 0x90cb64:
        R.sub(R.m.u8(((R.edx + R.esi) | 0) >>> 0), 0x20, 8); // 90cb64: cmp byte ptr [edx + esi], 0x20
        if (R.zf) { pc = 0x90cb7c; continue; } // 90cb68: je 0x90cb7c
        pc = 0x90cb6a; continue;
      case 0x90cb6a:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 90cb6a: test edi, edi
        if (R.zf) { pc = 0x90cb78; continue; } // 90cb6c: je 0x90cb78
        pc = 0x90cb6e; continue;
      case 0x90cb6e:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90cb6e: cmp eax, ecx
        if (!R.cL) { pc = 0x90cb78; continue; } // 90cb70: jge 0x90cb78
        pc = 0x90cb72; continue;
      case 0x90cb72:
        R.sub(R.m.u8(((R.eax + R.esi) | 0) >>> 0), 0x20, 8); // 90cb72: cmp byte ptr [eax + esi], 0x20
        if (R.zf) { pc = 0x90cb89; continue; } // 90cb76: je 0x90cb89
        pc = 0x90cb78; continue;
      case 0x90cb78:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 90cb78: dec edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90cb79: inc eax
        pc = 0x90cb54; continue; // 90cb7a: jmp 0x90cb54
      case 0x90cb7c:
        R.m.w8(((R.edx + R.esi) | 0) >>> 0, 0xa); // 90cb7c: mov byte ptr [edx + esi], 0xa
        R.edi = (R.pop()) | 0; // 90cb80: pop edi
        R.esi = (R.pop()) | 0; // 90cb81: pop esi
        R.eax = (0x1) | 0; // 90cb82: mov eax, 1
        R.ebx = (R.pop()) | 0; // 90cb87: pop ebx
        return R.ret(0); // 90cb88: ret 
      case 0x90cb89:
        R.m.w8(((R.eax + R.esi) | 0) >>> 0, 0xa); // 90cb89: mov byte ptr [eax + esi], 0xa
        R.edi = (R.pop()) | 0; // 90cb8d: pop edi
        R.esi = (R.pop()) | 0; // 90cb8e: pop esi
        R.eax = (0x1) | 0; // 90cb8f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 90cb94: pop ebx
        return R.ret(0); // 90cb95: ret 
      case 0x90cb96:
        R.edi = (R.pop()) | 0; // 90cb96: pop edi
        R.esi = (R.pop()) | 0; // 90cb97: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cb98: xor eax, eax
        R.ebx = (R.pop()) | 0; // 90cb9a: pop ebx
        return R.ret(0); // 90cb9b: ret 
      default: throw new Error(`f_90cb20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
