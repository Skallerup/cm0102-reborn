// 0x7a8470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8470:
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a8470: mov edx, dword ptr [ecx + 0x40]
        R.push((R.ebx >>> 0)); // 7a8473: push ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a8474: xor eax, eax
        R.push((R.esi >>> 0)); // 7a8476: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a8477: test edx, edx
        R.push((R.edi >>> 0)); // 7a8479: push edi
        if (R.cLE) { pc = 0x7a84fb; continue; } // 7a847a: jle 0x7a84fb
        pc = 0x7a847c; continue;
      case 0x7a847c:
        R.esi = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 7a847c: mov esi, dword ptr [ecx + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a847f: mov edi, dword ptr [esp + 0x10]
        pc = 0x7a8483; continue;
      case 0x7a8483:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.edi >>> 0), 32); // 7a8483: cmp dword ptr [esi], edi
        if (R.zf) { pc = 0x7a8495; continue; } // 7a8485: je 0x7a8495
        pc = 0x7a8487; continue;
      case 0x7a8487:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a8487: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 7a8488: add esi, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7a848b: cmp eax, edx
        if (R.cL) { pc = 0x7a8483; continue; } // 7a848d: jl 0x7a8483
        pc = 0x7a848f; continue;
      case 0x7a848f:
        R.edi = (R.pop()) | 0; // 7a848f: pop edi
        R.esi = (R.pop()) | 0; // 7a8490: pop esi
        R.ebx = (R.pop()) | 0; // 7a8491: pop ebx
        return R.ret(1); // 7a8492: ret 4
      case 0x7a8495:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a8495: dec edx
        R.esi = ((R.eax >>> 0)) | 0; // 7a8496: mov esi, eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7a8498: cmp eax, edx
        if (!R.cL) { pc = 0x7a84ca; continue; } // 7a849a: jge 0x7a84ca
        pc = 0x7a849c; continue;
      case 0x7a849c:
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7a849c: shl eax, 4
        pc = 0x7a849f; continue;
      case 0x7a849f:
        R.edx = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 7a849f: mov edx, dword ptr [ecx + 0x3c]
        R.edi = (((R.eax + R.edx + 0x10) | 0)) | 0; // 7a84a2: lea edi, [eax + edx + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a84a6: add edx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a84a8: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 7a84a9: add eax, 0x10
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a84ac: mov ebx, dword ptr [edi]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebx >>> 0)); // 7a84ae: mov dword ptr [edx], ebx
        R.ebx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7a84b0: mov ebx, dword ptr [edi + 4]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 7a84b3: mov dword ptr [edx + 4], ebx
        R.ebx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 7a84b6: mov ebx, dword ptr [edi + 8]
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 7a84b9: mov dword ptr [edx + 8], ebx
        R.edi = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7a84bc: mov edi, dword ptr [edi + 0xc]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 7a84bf: mov dword ptr [edx + 0xc], edi
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a84c2: mov edx, dword ptr [ecx + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a84c5: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 7a84c6: cmp esi, edx
        if (R.cL) { pc = 0x7a849f; continue; } // 7a84c8: jl 0x7a849f
        pc = 0x7a84ca; continue;
      case 0x7a84ca:
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a84ca: mov edx, dword ptr [ecx + 0x40]
        R.esi = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 7a84cd: mov esi, dword ptr [ecx + 0x3c]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a84d0: shl edx, 4
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7a84d3: or eax, 0xffffffff
        R.m.w32(((R.edx + R.esi + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a84d6: mov dword ptr [edx + esi - 0x10], eax
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a84da: mov edx, dword ptr [ecx + 0x40]
        R.esi = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 7a84dd: mov esi, dword ptr [ecx + 0x3c]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a84e0: shl edx, 4
        R.m.w32(((R.edx + R.esi + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 7a84e3: mov dword ptr [edx + esi - 0xc], eax
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a84e7: mov edx, dword ptr [ecx + 0x40]
        R.esi = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 7a84ea: mov esi, dword ptr [ecx + 0x3c]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a84ed: shl edx, 4
        R.m.w32(((R.edx + R.esi + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a84f0: mov dword ptr [edx + esi - 8], eax
        R.eax = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 7a84f4: mov eax, dword ptr [ecx + 0x40]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a84f7: dec eax
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 7a84f8: mov dword ptr [ecx + 0x40], eax
        pc = 0x7a84fb; continue;
      case 0x7a84fb:
        R.edi = (R.pop()) | 0; // 7a84fb: pop edi
        R.esi = (R.pop()) | 0; // 7a84fc: pop esi
        R.ebx = (R.pop()) | 0; // 7a84fd: pop ebx
        return R.ret(1); // 7a84fe: ret 4
      default: throw new Error(`f_7a8470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
