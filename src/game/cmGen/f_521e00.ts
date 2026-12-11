// 0x521e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_521e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x521e00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x521e00:
        R.push((R.esi >>> 0)); // 521e00: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 521e01: mov esi, ecx
        R.push((R.edi >>> 0)); // 521e03: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521e04: mov al, byte ptr [esi + 0xb1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 521e0a: test al, al
        if (!R.zf) { pc = 0x521e15; continue; } // 521e0c: jne 0x521e15
        pc = 0x521e0e; continue;
      case 0x521e0e:
        R.edi = (R.pop()) | 0; // 521e0e: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 521e0f: xor al, al
        R.esi = (R.pop()) | 0; // 521e11: pop esi
        return R.ret(2); // 521e12: ret 8
      case 0x521e15:
        R.sub(R.m.u32(((R.esp + 0xc) | 0) >>> 0), 0x1, 32); // 521e15: cmp dword ptr [esp + 0xc], 1
        if (!R.zf) { pc = 0x521e58; continue; } // 521e1a: jne 0x521e58
        pc = 0x521e1c; continue;
      case 0x521e1c:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 521e1c: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x521e58; continue; } // 521e20: jne 0x521e58
        pc = 0x521e22; continue;
      case 0x521e22:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 521e22: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 521e25: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 521e27: test eax, eax
        if (R.cL) { pc = 0x521e46; continue; } // 521e29: jl 0x521e46
        pc = 0x521e2b; continue;
      case 0x521e2b:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 521e2b: mov eax, dword ptr [esi + 0xc]
        R.push(0x1); // 521e2e: push 1
        R.push(0x0); // 521e30: push 0
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 521e32: mov ecx, dword ptr [eax + edi*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521e35: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 521e37: call dword ptr [edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 521e3a: test al, al
        if (R.zf) { pc = 0x521e51; continue; } // 521e3c: je 0x521e51
        pc = 0x521e3e; continue;
      case 0x521e3e:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 521e3e: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 521e41: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 521e42: cmp edi, eax
        if (R.cLE) { pc = 0x521e2b; continue; } // 521e44: jle 0x521e2b
        pc = 0x521e46; continue;
      case 0x521e46:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 521e46: mov eax, dword ptr [esi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 521e49: mov ecx, dword ptr [esi + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 521e4c: dec eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 521e4d: cmp ecx, eax
        if (!R.cL) { pc = 0x521e58; continue; } // 521e4f: jge 0x521e58
        pc = 0x521e51; continue;
      case 0x521e51:
        R.edi = (R.pop()) | 0; // 521e51: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 521e52: xor al, al
        R.esi = (R.pop()) | 0; // 521e54: pop esi
        return R.ret(2); // 521e55: ret 8
      case 0x521e58:
        R.edi = (R.pop()) | 0; // 521e58: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 521e59: mov al, 1
        R.esi = (R.pop()) | 0; // 521e5b: pop esi
        return R.ret(2); // 521e5c: ret 8
      default: throw new Error(`f_521e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
