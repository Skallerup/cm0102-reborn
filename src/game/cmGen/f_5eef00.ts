// 0x5eef00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e42b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5eef00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5eef00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5eef00:
        R.push((R.ebp >>> 0)); // 5eef00: push ebp
        R.push((R.edi >>> 0)); // 5eef01: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5eef02: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 5eef04: mov eax, dword ptr [edi + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5eef07: test eax, eax
        if (R.zf) { pc = 0x5eef1b; continue; } // 5eef09: je 0x5eef1b
        pc = 0x5eef0b; continue;
      case 0x5eef0b:
        R.push((R.eax >>> 0)); // 5eef0b: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 5eef0c: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5eef11: add esp, 4
        R.m.w32(((R.edi + 0x4c) | 0) >>> 0, 0x0); // 5eef14: mov dword ptr [edi + 0x4c], 0
        pc = 0x5eef1b; continue;
      case 0x5eef1b:
        R.ebp = (R.m.u32(((R.edi + 0x5c) | 0) >>> 0)) | 0; // 5eef1b: mov ebp, dword ptr [edi + 0x5c]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5eef1e: test ebp, ebp
        if (R.zf) { pc = 0x5eef7d; continue; } // 5eef20: je 0x5eef7d
        pc = 0x5eef22; continue;
      case 0x5eef22:
        R.push((R.esi >>> 0)); // 5eef22: push esi
        R.esi = (((R.edi + 0x80) | 0)) | 0; // 5eef23: lea esi, [edi + 0x80]
        R.eax = (0xae2920) | 0; // 5eef29: mov eax, 0xae2920
        pc = 0x5eef2e; continue;
      case 0x5eef2e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eef2e: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5eef30: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 5eef32: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x5eef52; continue; } // 5eef34: jne 0x5eef52
        pc = 0x5eef36; continue;
      case 0x5eef36:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5eef36: test cl, cl
        if (R.zf) { pc = 0x5eef4e; continue; } // 5eef38: je 0x5eef4e
        pc = 0x5eef3a; continue;
      case 0x5eef3a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eef3a: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5eef3d: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 5eef3f: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x5eef52; continue; } // 5eef42: jne 0x5eef52
        pc = 0x5eef44; continue;
      case 0x5eef44:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5eef44: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5eef47: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5eef4a: test cl, cl
        if (!R.zf) { pc = 0x5eef2e; continue; } // 5eef4c: jne 0x5eef2e
        pc = 0x5eef4e; continue;
      case 0x5eef4e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eef4e: xor eax, eax
        pc = 0x5eef57; continue; // 5eef50: jmp 0x5eef57
      case 0x5eef52:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5eef52: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5eef54: sbb eax, -1
        pc = 0x5eef57; continue;
      case 0x5eef57:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5eef57: test eax, eax
        R.esi = (R.pop()) | 0; // 5eef59: pop esi
        if (R.zf) { pc = 0x5eef6f; continue; } // 5eef5a: je 0x5eef6f
        pc = 0x5eef5c; continue;
      case 0x5eef5c:
        R.push((R.ebp >>> 0)); // 5eef5c: push ebp
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 5eef5d: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5eef62: add esp, 4
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, 0x0); // 5eef65: mov dword ptr [edi + 0x5c], 0
        R.edi = (R.pop()) | 0; // 5eef6c: pop edi
        R.ebp = (R.pop()) | 0; // 5eef6d: pop ebp
        return R.ret(0); // 5eef6e: ret 
      case 0x5eef6f:
        R.m.w16(((0xae291c) | 0) >>> 0, R.incdec(R.m.u16(((0xae291c) | 0) >>> 0), -1, 16)); // 5eef6f: dec word ptr [0xae291c]
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, 0x0); // 5eef76: mov dword ptr [edi + 0x5c], 0
        pc = 0x5eef7d; continue;
      case 0x5eef7d:
        R.edi = (R.pop()) | 0; // 5eef7d: pop edi
        R.ebp = (R.pop()) | 0; // 5eef7e: pop ebp
        return R.ret(0); // 5eef7f: ret 
      default: throw new Error(`f_5eef00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
