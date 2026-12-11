// 0x41cad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 545880=0t, 951c50=3t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41cad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41cad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41cad0:
        R.eax = (R.m.u32(((0x989858) | 0) >>> 0)) | 0; // 41cad0: mov eax, dword ptr [0x989858]
        R.push((R.ebx >>> 0)); // 41cad5: push ebx
        R.push((R.esi >>> 0)); // 41cad6: push esi
        R.push((R.edi >>> 0)); // 41cad7: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cad8: test eax, eax
        if (R.zf) { pc = 0x41cbbe; continue; } // 41cada: je 0x41cbbe
        pc = 0x41cae0; continue;
      case 0x41cae0:
        R.eax = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cae0: mov eax, dword ptr [0x989870]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cae5: test eax, eax
        if (R.zf) { pc = 0x41cbbe; continue; } // 41cae7: je 0x41cbbe
        pc = 0x41caed; continue;
      case 0x41caed:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41caed: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 41caf1: test ebx, ebx
        if (!R.zf) { pc = 0x41cb09; continue; } // 41caf3: jne 0x41cb09
        pc = 0x41caf5; continue;
      case 0x41caf5:
        R.eax = (((R.m.u16(((0x98986e) | 0) >>> 0)) << 16 >> 16)) | 0; // 41caf5: movsx eax, word ptr [0x98986e]
        R.push((R.eax >>> 0)); // 41cafc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cafd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41cb02: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 41cb05: mov edi, eax
        pc = 0x41cb4a; continue; // 41cb07: jmp 0x41cb4a
      case 0x41cb09:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 41cb09: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 41cb0b: or edi, 0xffffffff
        R.sub(R.m.u16(((0x98986e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 41cb0e: cmp word ptr [0x98986e], si
        if (R.cLE) { pc = 0x41cbbe; continue; } // 41cb15: jle 0x41cbbe
        pc = 0x41cb1b; continue;
      case 0x41cb1b:
        R.push((R.ebx >>> 0)); // 41cb1b: push ebx
        R.call(0x545880, { n: 0, thisEcx: true, calleeClean: false }); // 41cb1c: call 0x545880
        R.edx = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cb21: mov edx, dword ptr [0x989870]
        R.push((R.eax >>> 0)); // 41cb27: push eax
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cb28: movsx ecx, si
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 41cb2b: shl ecx, 4
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 41cb2e: mov eax, dword ptr [ecx + edx]
        R.push((R.eax >>> 0)); // 41cb31: push eax
        R.call(0x951c50, { n: 3, thisEcx: true, calleeClean: false }); // 41cb32: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 41cb37: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cb3a: test eax, eax
        if (!R.zf) { pc = 0x41cb40; continue; } // 41cb3c: jne 0x41cb40
        pc = 0x41cb3e; continue;
      case 0x41cb3e:
        R.edi = ((R.esi >>> 0)) | 0; // 41cb3e: mov edi, esi
        pc = 0x41cb40; continue;
      case 0x41cb40:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 41cb40: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((0x98986e) | 0) >>> 0), 16); // 41cb41: cmp si, word ptr [0x98986e]
        if (R.cL) { pc = 0x41cb1b; continue; } // 41cb48: jl 0x41cb1b
        pc = 0x41cb4a; continue;
      case 0x41cb4a:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 41cb4a: cmp di, -1
        if (R.zf) { pc = 0x41cbbe; continue; } // 41cb4e: je 0x41cbbe
        pc = 0x41cb50; continue;
      case 0x41cb50:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 41cb50: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41cb54: test eax, eax
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cb56: movsx esi, di
        if (R.zf) { pc = 0x41cb8c; continue; } // 41cb59: je 0x41cb8c
        pc = 0x41cb5b; continue;
      case 0x41cb5b:
        R.eax = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cb5b: mov eax, dword ptr [0x989870]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41cb60: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41cb63: mov ecx, dword ptr [esi + eax + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41cb67: test ecx, ecx
        if (R.zf) { pc = 0x41cbbe; continue; } // 41cb69: je 0x41cbbe
        pc = 0x41cb6b; continue;
      case 0x41cb6b:
        R.ecx = (((R.m.u16(((R.esi + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 41cb6b: movsx ecx, word ptr [esi + eax + 6]
        R.push((R.ecx >>> 0)); // 41cb70: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cb71: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cb76: movsx edx, ax
        R.eax = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cb79: mov eax, dword ptr [0x989870]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41cb7e: add esp, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0xc) | 0) >>> 0)) | 0; // 41cb81: mov ecx, dword ptr [esi + eax + 0xc]
        R.edi = (R.pop()) | 0; // 41cb85: pop edi
        R.esi = (R.pop()) | 0; // 41cb86: pop esi
        R.ebx = (R.pop()) | 0; // 41cb87: pop ebx
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 41cb88: mov eax, dword ptr [ecx + edx*4]
        return R.ret(0); // 41cb8b: ret 
      case 0x41cb8c:
        R.eax = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cb8c: mov eax, dword ptr [0x989870]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 41cb91: shl esi, 4
        R.ecx = (R.m.u32(((R.esi + R.eax + 0x8) | 0) >>> 0)) | 0; // 41cb94: mov ecx, dword ptr [esi + eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41cb98: test ecx, ecx
        if (R.zf) { pc = 0x41cbbe; continue; } // 41cb9a: je 0x41cbbe
        pc = 0x41cb9c; continue;
      case 0x41cb9c:
        R.edx = (((R.m.u16(((R.esi + R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 41cb9c: movsx edx, word ptr [esi + eax + 4]
        R.push((R.edx >>> 0)); // 41cba1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41cba2: call 0x90cfc0
        R.ecx = (R.m.u32(((0x989870) | 0) >>> 0)) | 0; // 41cba7: mov ecx, dword ptr [0x989870]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41cbad: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41cbb0: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + R.ecx + 0x8) | 0) >>> 0)) | 0; // 41cbb3: mov edx, dword ptr [esi + ecx + 8]
        R.edi = (R.pop()) | 0; // 41cbb7: pop edi
        R.esi = (R.pop()) | 0; // 41cbb8: pop esi
        R.ebx = (R.pop()) | 0; // 41cbb9: pop ebx
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 41cbba: mov eax, dword ptr [edx + eax*4]
        return R.ret(0); // 41cbbd: ret 
      case 0x41cbbe:
        R.edi = (R.pop()) | 0; // 41cbbe: pop edi
        R.esi = (R.pop()) | 0; // 41cbbf: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41cbc0: xor eax, eax
        R.ebx = (R.pop()) | 0; // 41cbc2: pop ebx
        return R.ret(0); // 41cbc3: ret 
      default: throw new Error(`f_41cad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
