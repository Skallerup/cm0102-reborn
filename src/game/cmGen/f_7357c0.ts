// 0x7357c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7357c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7357c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7357c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7357c0: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 7357c4: push ebx
        R.push((R.ebp >>> 0)); // 7357c5: push ebp
        R.push((R.esi >>> 0)); // 7357c6: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7357c7: test eax, eax
        R.push((R.edi >>> 0)); // 7357c9: push edi
        if (R.zf) { pc = 0x73581a; continue; } // 7357ca: je 0x73581a
        pc = 0x7357cc; continue;
      case 0x7357cc:
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7357cc: mov edx, dword ptr [eax + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7357cf: test edx, edx
        if (R.zf) { pc = 0x73581a; continue; } // 7357d1: je 0x73581a
        pc = 0x7357d3; continue;
      case 0x7357d3:
        R.edi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7357d3: mov edi, dword ptr [ecx + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7357d6: xor esi, esi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7357d8: test edi, edi
        if (R.cLE) { pc = 0x73581a; continue; } // 7357da: jle 0x73581a
        pc = 0x7357dc; continue;
      case 0x7357dc:
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7357dc: mov ebp, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7357de: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7357e0: mov dword ptr [esp + 0x14], eax
        R.ecx = (((R.ebp + 0x11) | 0)) | 0; // 7357e4: lea ecx, [ebp + 0x11]
        pc = 0x7357e7; continue;
      case 0x7357e7:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7357e7: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + -0x9) | 0) >>> 0)) | 0; // 7357eb: mov eax, dword ptr [ecx - 9]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7357ee: cmp eax, edx
        if (!R.zf) { pc = 0x735812; continue; } // 7357f0: jne 0x735812
        pc = 0x7357f2; continue;
      case 0x7357f2:
        R.sub(R.m.u8(((0xa17be0) | 0) >>> 0), 0xff, 8); // 7357f2: cmp byte ptr [0xa17be0], 0xff
        if (R.zf) { pc = 0x735812; continue; } // 7357f9: je 0x735812
        pc = 0x7357fb; continue;
      case 0x7357fb:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7357fb: mov dx, word ptr [ecx]
        R.eax = (0xa17be0) | 0; // 7357fe: mov eax, 0xa17be0
        pc = 0x735803; continue;
      case 0x735803:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 735803: movsx bx, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 735807: inc eax
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 735808: cmp dx, bx
        if (R.zf) { pc = 0x735824; continue; } // 73580b: je 0x735824
        pc = 0x73580d; continue;
      case 0x73580d:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xff, 8); // 73580d: cmp byte ptr [eax], 0xff
        if (!R.zf) { pc = 0x735803; continue; } // 735810: jne 0x735803
        pc = 0x735812; continue;
      case 0x735812:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 735812: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x17, 32)) | 0; // 735813: add ecx, 0x17
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 735816: cmp esi, edi
        if (R.cL) { pc = 0x7357e7; continue; } // 735818: jl 0x7357e7
        pc = 0x73581a; continue;
      case 0x73581a:
        R.edi = (R.pop()) | 0; // 73581a: pop edi
        R.esi = (R.pop()) | 0; // 73581b: pop esi
        R.ebp = (R.pop()) | 0; // 73581c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 73581d: xor ax, ax
        R.ebx = (R.pop()) | 0; // 735820: pop ebx
        return R.ret(1); // 735821: ret 4
      case 0x735824:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 735824: lea eax, [esi + esi*2]
        R.edi = (R.pop()) | 0; // 735827: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 735828: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 73582b: sub eax, esi
        R.esi = (R.pop()) | 0; // 73582d: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73582e: mov ax, word ptr [eax + ebp + 0x11]
        R.ebp = (R.pop()) | 0; // 735833: pop ebp
        R.ebx = (R.pop()) | 0; // 735834: pop ebx
        return R.ret(1); // 735835: ret 4
      default: throw new Error(`f_7357c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
