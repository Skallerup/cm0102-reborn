// 0x41c9d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5453f0=0t, 951c50=3t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41c9d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41c9d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41c9d0:
        R.eax = (R.m.u32(((0x989858) | 0) >>> 0)) | 0; // 41c9d0: mov eax, dword ptr [0x989858]
        R.push((R.ebx >>> 0)); // 41c9d5: push ebx
        R.push((R.esi >>> 0)); // 41c9d6: push esi
        R.push((R.edi >>> 0)); // 41c9d7: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c9d8: test eax, eax
        if (R.zf) { pc = 0x41cabe; continue; } // 41c9da: je 0x41cabe
        pc = 0x41c9e0; continue;
      case 0x41c9e0:
        R.eax = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41c9e0: mov eax, dword ptr [0x989866]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41c9e5: test eax, eax
        if (R.zf) { pc = 0x41cabe; continue; } // 41c9e7: je 0x41cabe
        pc = 0x41c9ed; continue;
      case 0x41c9ed:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41c9ed: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 41c9f1: test ebx, ebx
        if (!R.zf) { pc = 0x41ca09; continue; } // 41c9f3: jne 0x41ca09
        pc = 0x41c9f5; continue;
      case 0x41c9f5:
        R.eax = (((R.m.u16(((0x989864) | 0) >>> 0)) << 16 >> 16)) | 0; // 41c9f5: movsx eax, word ptr [0x989864]
        R.push((R.eax >>> 0)); // 41c9fc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41c9fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41ca02: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 41ca05: mov edi, eax
        pc = 0x41ca4a; continue; // 41ca07: jmp 0x41ca4a
      case 0x41ca09:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 41ca09: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 41ca0b: or edi, 0xffffffff
        R.sub(R.m.u16(((0x989864) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 41ca0e: cmp word ptr [0x989864], si
        if (R.cLE) { pc = 0x41cabe; continue; } // 41ca15: jle 0x41cabe
        pc = 0x41ca1b; continue;
      case 0x41ca1b:
        R.push((R.ebx >>> 0)); // 41ca1b: push ebx
        R.call(0x5453f0, { n: 0, thisEcx: true, calleeClean: false }); // 41ca1c: call 0x5453f0
        R.edx = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41ca21: mov edx, dword ptr [0x989866]
        R.push((R.eax >>> 0)); // 41ca27: push eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41ca28: movsx ecx, si
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 41ca2b: shl ecx, 4
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 41ca2e: mov eax, dword ptr [ecx + edx]
        R.push((R.eax >>> 0)); // 41ca31: push eax
        R.call(0x951c50, { n: 3, thisEcx: true, calleeClean: false }); // 41ca32: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 41ca37: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41ca3a: test eax, eax
        if (!R.zf) { pc = 0x41ca40; continue; } // 41ca3c: jne 0x41ca40
        pc = 0x41ca3e; continue;
      case 0x41ca3e:
        R.edi = ((R.esi >>> 0)) | 0; // 41ca3e: mov edi, esi
        pc = 0x41ca40; continue;
      case 0x41ca40:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 41ca40: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((0x989864) | 0) >>> 0), 16); // 41ca41: cmp si, word ptr [0x989864]
        if (R.cL) { pc = 0x41ca1b; continue; } // 41ca48: jl 0x41ca1b
        pc = 0x41ca4a; continue;
      case 0x41ca4a:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 41ca4a: cmp di, -1
        if (R.zf) { pc = 0x41cabe; continue; } // 41ca4e: je 0x41cabe
        pc = 0x41ca50; continue;
      case 0x41ca50:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41ca50: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41ca54: test eax, eax
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41ca56: movsx esi, di
        if (R.zf) { pc = 0x41ca8c; continue; } // 41ca59: je 0x41ca8c
        pc = 0x41ca5b; continue;
      case 0x41ca5b:
        R.eax = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41ca5b: mov eax, dword ptr [0x989866]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41ca60: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41ca63: mov ecx, dword ptr [esi + eax + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41ca67: test ecx, ecx
        if (R.zf) { pc = 0x41cabe; continue; } // 41ca69: je 0x41cabe
        pc = 0x41ca6b; continue;
      case 0x41ca6b:
        R.ecx = (((R.m.u16(((R.esi + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 41ca6b: movsx ecx, word ptr [esi + eax + 6]
        R.push((R.ecx >>> 0)); // 41ca70: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41ca71: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41ca76: movsx edx, ax
        R.eax = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41ca79: mov eax, dword ptr [0x989866]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41ca7e: add esp, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41ca81: mov ecx, dword ptr [esi + eax + 0xc]
        R.edi = (R.pop()) | 0; // 41ca85: pop edi
        R.esi = (R.pop()) | 0; // 41ca86: pop esi
        R.ebx = (R.pop()) | 0; // 41ca87: pop ebx
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 41ca88: mov eax, dword ptr [ecx + edx*4]
        return R.ret(0); // 41ca8b: ret 
      case 0x41ca8c:
        R.eax = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41ca8c: mov eax, dword ptr [0x989866]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41ca91: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0x8) | 0) >>> 0)) | 0; // 41ca94: mov ecx, dword ptr [esi + eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41ca98: test ecx, ecx
        if (R.zf) { pc = 0x41cabe; continue; } // 41ca9a: je 0x41cabe
        pc = 0x41ca9c; continue;
      case 0x41ca9c:
        R.edx = (((R.m.u16(((R.esi + R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 41ca9c: movsx edx, word ptr [esi + eax + 4]
        R.push((R.edx >>> 0)); // 41caa1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41caa2: call 0x90cfc0
        R.ecx = (R.m.u32(((0x989866) | 0) >>> 0)) | 0; // 41caa7: mov ecx, dword ptr [0x989866]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41caad: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cab0: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + R.ecx + 0x8) | 0) >>> 0)) | 0; // 41cab3: mov edx, dword ptr [esi + ecx + 8]
        R.edi = (R.pop()) | 0; // 41cab7: pop edi
        R.esi = (R.pop()) | 0; // 41cab8: pop esi
        R.ebx = (R.pop()) | 0; // 41cab9: pop ebx
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 41caba: mov eax, dword ptr [edx + eax*4]
        return R.ret(0); // 41cabd: ret 
      case 0x41cabe:
        R.edi = (R.pop()) | 0; // 41cabe: pop edi
        R.esi = (R.pop()) | 0; // 41cabf: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41cac0: xor eax, eax
        R.ebx = (R.pop()) | 0; // 41cac2: pop ebx
        return R.ret(0); // 41cac3: ret 
      default: throw new Error(`f_41c9d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
