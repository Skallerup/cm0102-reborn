// 0x91def0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91def0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91def0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91def0:
        R.push((R.ecx >>> 0)); // 91def0: push ecx
        R.edx = (((R.m.u8(((R.ecx + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91def1: movsx edx, byte ptr [ecx + 0x100]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 91def8: mov eax, dword ptr [ecx + 0xc]
        R.push((R.ebx >>> 0)); // 91defb: push ebx
        R.ecx = (((R.m.u8(((R.ecx + 0x101) | 0) >>> 0)) << 24 >> 24)) | 0; // 91defc: movsx ecx, byte ptr [ecx + 0x101]
        R.ebx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91df03: mov ebx, dword ptr [eax + edx*4]
        R.push((R.ebp >>> 0)); // 91df06: push ebp
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 91df07: mov eax, dword ptr [eax + ecx*4]
        R.push((R.esi >>> 0)); // 91df0a: push esi
        R.push((R.edi >>> 0)); // 91df0b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91df0c: xor edi, edi
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 91df0e: cmp word ptr [ebx + 0x3e], di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91df12: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x91df65; continue; } // 91df16: jle 0x91df65
        pc = 0x91df18; continue;
      case 0x91df18:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91df18: mov bp, word ptr [eax + 0x3e]
        pc = 0x91df1c; continue;
      case 0x91df1c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 91df1c: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 91df1e: test bp, bp
        if (R.cLE) { pc = 0x91df59; continue; } // 91df21: jle 0x91df59
        pc = 0x91df23; continue;
      case 0x91df23:
        R.edx = (R.m.u32(((R.eax + 0xa7) | 0) >>> 0)) | 0; // 91df23: mov edx, dword ptr [eax + 0xa7]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91df29: movsx eax, di
        R.esi = (((R.eax * 8) | 0)) | 0; // 91df2c: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 91df33: sub esi, eax
        R.esi = (((R.eax + R.esi * 4) | 0)) | 0; // 91df35: lea esi, [eax + esi*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 91df38: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 91df3b: mov esi, dword ptr [ebx + 0xb1]
        R.esi = (R.m.u32(((R.eax + R.esi) | 0) >>> 0)) | 0; // 91df41: mov esi, dword ptr [eax + esi]
        pc = 0x91df44; continue;
      case 0x91df44:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91df44: movsx eax, cx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 91df47: lea eax, [eax + eax*2]
        R.sub((R.esi >>> 0), R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0), 32); // 91df4a: cmp esi, dword ptr [edx + eax*2]
        if (R.zf) { pc = 0x91df55; continue; } // 91df4d: je 0x91df55
        pc = 0x91df4f; continue;
      case 0x91df4f:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 91df4f: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 91df50: cmp cx, bp
        if (R.cL) { pc = 0x91df44; continue; } // 91df53: jl 0x91df44
        pc = 0x91df55; continue;
      case 0x91df55:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91df55: mov eax, dword ptr [esp + 0x10]
        pc = 0x91df59; continue;
      case 0x91df59:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 91df59: cmp cx, bp
        if (R.zf) { pc = 0x91df6d; continue; } // 91df5c: je 0x91df6d
        pc = 0x91df5e; continue;
      case 0x91df5e:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91df5e: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 16); // 91df5f: cmp di, word ptr [ebx + 0x3e]
        if (R.cL) { pc = 0x91df1c; continue; } // 91df63: jl 0x91df1c
        pc = 0x91df65; continue;
      case 0x91df65:
        R.edi = (R.pop()) | 0; // 91df65: pop edi
        R.esi = (R.pop()) | 0; // 91df66: pop esi
        R.ebp = (R.pop()) | 0; // 91df67: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91df68: xor eax, eax
        R.ebx = (R.pop()) | 0; // 91df6a: pop ebx
        R.ecx = (R.pop()) | 0; // 91df6b: pop ecx
        return R.ret(0); // 91df6c: ret 
      case 0x91df6d:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91df6d: movsx eax, di
        R.edi = (R.pop()) | 0; // 91df70: pop edi
        R.esi = (R.pop()) | 0; // 91df71: pop esi
        R.ecx = (((R.eax * 8) | 0)) | 0; // 91df72: lea ecx, [eax*8]
        R.ebp = (R.pop()) | 0; // 91df79: pop ebp
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91df7a: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 91df7c: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 91df7f: mov ecx, dword ptr [ebx + 0xb1]
        R.ebx = (R.pop()) | 0; // 91df85: pop ebx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 91df86: lea eax, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 91df89: mov eax, dword ptr [eax + ecx]
        R.ecx = (R.pop()) | 0; // 91df8c: pop ecx
        return R.ret(0); // 91df8d: ret 
      default: throw new Error(`f_91def0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
