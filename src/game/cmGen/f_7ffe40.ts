// 0x7ffe40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ffe40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ffe40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ffe40:
        R.push((R.ebx >>> 0)); // 7ffe40: push ebx
        R.push((R.ebp >>> 0)); // 7ffe41: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7ffe42: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7ffe46: push esi
        R.push((R.edi >>> 0)); // 7ffe47: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7ffe48: xor ebx, ebx
        pc = 0x7ffe4a; continue;
      case 0x7ffe4a:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffe4a: movsx eax, bx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ffe4d: xor edx, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2 + 0x380a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ffe4f: mov di, word ptr [ecx + eax*2 + 0x380a]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 7ffe57: test di, di
        if (R.cLE) { pc = 0x7ffe7b; continue; } // 7ffe5a: jle 0x7ffe7b
        pc = 0x7ffe5c; continue;
      case 0x7ffe5c:
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffe5c: shl eax, 4
        R.esi = ((R.eax >>> 0)) | 0; // 7ffe5f: mov esi, eax
        pc = 0x7ffe61; continue;
      case 0x7ffe61:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffe61: movsx eax, dx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7ffe64: add eax, esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ffe66: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffe69: shl eax, 4
        R.sub(R.m.u32(((R.eax + R.ecx + 0x7d6) | 0) >>> 0), (R.ebp >>> 0), 32); // 7ffe6c: cmp dword ptr [eax + ecx + 0x7d6], ebp
        if (R.zf) { pc = 0x7ffe8e; continue; } // 7ffe73: je 0x7ffe8e
        pc = 0x7ffe75; continue;
      case 0x7ffe75:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7ffe75: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7ffe76: cmp dx, di
        if (R.cL) { pc = 0x7ffe61; continue; } // 7ffe79: jl 0x7ffe61
        pc = 0x7ffe7b; continue;
      case 0x7ffe7b:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7ffe7b: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), 0x10, 16); // 7ffe7c: cmp bx, 0x10
        if (R.cL) { pc = 0x7ffe4a; continue; } // 7ffe80: jl 0x7ffe4a
        pc = 0x7ffe82; continue;
      case 0x7ffe82:
        R.edi = (R.pop()) | 0; // 7ffe82: pop edi
        R.esi = (R.pop()) | 0; // 7ffe83: pop esi
        R.ebp = (R.pop()) | 0; // 7ffe84: pop ebp
        R.eax = (0x1) | 0; // 7ffe85: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7ffe8a: pop ebx
        return R.ret(1); // 7ffe8b: ret 4
      case 0x7ffe8e:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffe8e: movsx eax, bx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffe91: movsx edx, dx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffe94: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ffe97: add eax, edx
        R.edi = (R.pop()) | 0; // 7ffe99: pop edi
        R.esi = (R.pop()) | 0; // 7ffe9a: pop esi
        R.ebp = (R.pop()) | 0; // 7ffe9b: pop ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ffe9c: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 7ffe9f: pop ebx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffea0: shl eax, 4
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x7f2) | 0) >>> 0)) | 0; // 7ffea3: mov eax, dword ptr [eax + ecx + 0x7f2]
        return R.ret(1); // 7ffeaa: ret 4
      default: throw new Error(`f_7ffe40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
