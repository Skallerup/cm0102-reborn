// 0x41cbd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5455a0=0t, 951c50=3t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41cbd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41cbd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41cbd0:
        R.eax = (R.m.u32(((0x989858) | 0) >>> 0)) | 0; // 41cbd0: mov eax, dword ptr [0x989858]
        R.push((R.ebx >>> 0)); // 41cbd5: push ebx
        R.push((R.esi >>> 0)); // 41cbd6: push esi
        R.push((R.edi >>> 0)); // 41cbd7: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cbd8: test eax, eax
        if (R.zf) { pc = 0x41ccbe; continue; } // 41cbda: je 0x41ccbe
        pc = 0x41cbe0; continue;
      case 0x41cbe0:
        R.eax = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cbe0: mov eax, dword ptr [0x989884]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cbe5: test eax, eax
        if (R.zf) { pc = 0x41ccbe; continue; } // 41cbe7: je 0x41ccbe
        pc = 0x41cbed; continue;
      case 0x41cbed:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41cbed: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 41cbf1: test ebx, ebx
        if (!R.zf) { pc = 0x41cc09; continue; } // 41cbf3: jne 0x41cc09
        pc = 0x41cbf5; continue;
      case 0x41cbf5:
        R.eax = (((R.m.u16(((0x989882) | 0) >>> 0)) << 16 >> 16)) | 0; // 41cbf5: movsx eax, word ptr [0x989882]
        R.push((R.eax >>> 0)); // 41cbfc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cbfd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41cc02: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 41cc05: mov edi, eax
        pc = 0x41cc4a; continue; // 41cc07: jmp 0x41cc4a
      case 0x41cc09:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 41cc09: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 41cc0b: or edi, 0xffffffff
        R.sub(R.m.u16(((0x989882) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 41cc0e: cmp word ptr [0x989882], si
        if (R.cLE) { pc = 0x41ccbe; continue; } // 41cc15: jle 0x41ccbe
        pc = 0x41cc1b; continue;
      case 0x41cc1b:
        R.push((R.ebx >>> 0)); // 41cc1b: push ebx
        R.call(0x5455a0, { n: 0, thisEcx: true, calleeClean: false }); // 41cc1c: call 0x5455a0
        R.edx = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cc21: mov edx, dword ptr [0x989884]
        R.push((R.eax >>> 0)); // 41cc27: push eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cc28: movsx ecx, si
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 41cc2b: shl ecx, 4
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 41cc2e: mov eax, dword ptr [ecx + edx]
        R.push((R.eax >>> 0)); // 41cc31: push eax
        R.call(0x951c50, { n: 3, thisEcx: true, calleeClean: false }); // 41cc32: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 41cc37: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cc3a: test eax, eax
        if (!R.zf) { pc = 0x41cc40; continue; } // 41cc3c: jne 0x41cc40
        pc = 0x41cc3e; continue;
      case 0x41cc3e:
        R.edi = ((R.esi >>> 0)) | 0; // 41cc3e: mov edi, esi
        pc = 0x41cc40; continue;
      case 0x41cc40:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 41cc40: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((0x989882) | 0) >>> 0), 16); // 41cc41: cmp si, word ptr [0x989882]
        if (R.cL) { pc = 0x41cc1b; continue; } // 41cc48: jl 0x41cc1b
        pc = 0x41cc4a; continue;
      case 0x41cc4a:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 41cc4a: cmp di, -1
        if (R.zf) { pc = 0x41ccbe; continue; } // 41cc4e: je 0x41ccbe
        pc = 0x41cc50; continue;
      case 0x41cc50:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41cc50: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cc54: test eax, eax
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cc56: movsx esi, di
        if (R.zf) { pc = 0x41cc8c; continue; } // 41cc59: je 0x41cc8c
        pc = 0x41cc5b; continue;
      case 0x41cc5b:
        R.eax = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cc5b: mov eax, dword ptr [0x989884]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41cc60: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41cc63: mov ecx, dword ptr [esi + eax + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41cc67: test ecx, ecx
        if (R.zf) { pc = 0x41ccbe; continue; } // 41cc69: je 0x41ccbe
        pc = 0x41cc6b; continue;
      case 0x41cc6b:
        R.ecx = (((R.m.u16(((R.esi + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 41cc6b: movsx ecx, word ptr [esi + eax + 6]
        R.push((R.ecx >>> 0)); // 41cc70: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cc71: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cc76: movsx edx, ax
        R.eax = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cc79: mov eax, dword ptr [0x989884]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41cc7e: add esp, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41cc81: mov ecx, dword ptr [esi + eax + 0xc]
        R.edi = (R.pop()) | 0; // 41cc85: pop edi
        R.esi = (R.pop()) | 0; // 41cc86: pop esi
        R.ebx = (R.pop()) | 0; // 41cc87: pop ebx
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 41cc88: mov eax, dword ptr [ecx + edx*4]
        return R.ret(0); // 41cc8b: ret 
      case 0x41cc8c:
        R.eax = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cc8c: mov eax, dword ptr [0x989884]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41cc91: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0x8) | 0) >>> 0)) | 0; // 41cc94: mov ecx, dword ptr [esi + eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41cc98: test ecx, ecx
        if (R.zf) { pc = 0x41ccbe; continue; } // 41cc9a: je 0x41ccbe
        pc = 0x41cc9c; continue;
      case 0x41cc9c:
        R.edx = (((R.m.u16(((R.esi + R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 41cc9c: movsx edx, word ptr [esi + eax + 4]
        R.push((R.edx >>> 0)); // 41cca1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cca2: call 0x90cfc0
        R.ecx = (R.m.u32(((0x989884) | 0) >>> 0)) | 0; // 41cca7: mov ecx, dword ptr [0x989884]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41ccad: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41ccb0: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + R.ecx + 0x8) | 0) >>> 0)) | 0; // 41ccb3: mov edx, dword ptr [esi + ecx + 8]
        R.edi = (R.pop()) | 0; // 41ccb7: pop edi
        R.esi = (R.pop()) | 0; // 41ccb8: pop esi
        R.ebx = (R.pop()) | 0; // 41ccb9: pop ebx
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 41ccba: mov eax, dword ptr [edx + eax*4]
        return R.ret(0); // 41ccbd: ret 
      case 0x41ccbe:
        R.edi = (R.pop()) | 0; // 41ccbe: pop edi
        R.esi = (R.pop()) | 0; // 41ccbf: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41ccc0: xor eax, eax
        R.ebx = (R.pop()) | 0; // 41ccc2: pop ebx
        return R.ret(0); // 41ccc3: ret 
      default: throw new Error(`f_41cbd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
