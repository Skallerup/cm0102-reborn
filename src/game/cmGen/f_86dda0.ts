// 0x86dda0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cfb0=0t, 5ef270=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86dda0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86dda0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86dda0:
        R.push((R.esi >>> 0)); // 86dda0: push esi
        R.push((R.edi >>> 0)); // 86dda1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 86dda2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 86dda6: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 86dda8: mov ecx, edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 86ddaa: call 0x54cfb0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86ddaf: movsx eax, al
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 86ddb2: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86ddb4: mov cx, word ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86ddb8: cmp eax, ecx
        if (!R.zf) { pc = 0x86ddc6; continue; } // 86ddba: jne 0x86ddc6
        pc = 0x86ddbc; continue;
      case 0x86ddbc:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86ddbc: mov dx, word ptr [edi + 2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x16) | 0) >>> 0), 16); // 86ddc0: cmp dx, word ptr [esi + 0x16]
        if (R.zf) { pc = 0x86de06; continue; } // 86ddc4: je 0x86de06
        pc = 0x86ddc6; continue;
      case 0x86ddc6:
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86ddc6: mov eax, dword ptr [0xae2368]
        R.ecx = (((R.eax + 0x10) | 0)) | 0; // 86ddcb: lea ecx, [eax + 0x10]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 86ddce: mov eax, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86ddd1: test ecx, ecx
        if (R.cLE) { pc = 0x86ddef; continue; } // 86ddd3: jle 0x86ddef
        pc = 0x86ddd5; continue;
      case 0x86ddd5:
        R.eax = (R.add((R.eax >>> 0), 0xce, 32)) | 0; // 86ddd5: add eax, 0xce
        pc = 0x86ddda; continue;
      case 0x86ddda:
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, 0x0); // 86ddda: mov dword ptr [eax - 4], 0
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 86dde1: mov dword ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0xd2, 32)) | 0; // 86dde7: add eax, 0xd2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 86ddec: dec ecx
        if (!R.zf) { pc = 0x86ddda; continue; } // 86dded: jne 0x86ddda
        pc = 0x86ddef; continue;
      case 0x86ddef:
        R.ecx = ((R.edi >>> 0)) | 0; // 86ddef: mov ecx, edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 86ddf1: call 0x54cfb0
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 86ddf6: movsx cx, al
        R.m.w16(((R.esi + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 86ddfa: mov word ptr [esi + 0x14], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86ddfe: mov dx, word ptr [edi + 2]
        R.m.w16(((R.esi + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 86de02: mov word ptr [esi + 0x16], dx
        pc = 0x86de06; continue;
      case 0x86de06:
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 86de06: cmp word ptr [edi], 0
        if (!R.zf) { pc = 0x86de65; continue; } // 86de0a: jne 0x86de65
        pc = 0x86de0c; continue;
      case 0x86de0c:
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86de0c: mov eax, dword ptr [0xae2368]
        R.esi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 86de11: mov esi, dword ptr [esi + 8]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 86de14: add eax, 0x10
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86de17: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86de19: test eax, eax
        if (R.cLE) { pc = 0x86de65; continue; } // 86de1b: jle 0x86de65
        pc = 0x86de1d; continue;
      case 0x86de1d:
        R.esi = (R.add((R.esi >>> 0), 0xb6, 32)) | 0; // 86de1d: add esi, 0xb6
        pc = 0x86de23; continue;
      case 0x86de23:
        R.eax = (R.m.u32(((R.esi + -0x30) | 0) >>> 0)) | 0; // 86de23: mov eax, dword ptr [esi - 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86de26: cmp eax, -1
        if (R.zf) { pc = 0x86de4c; continue; } // 86de29: je 0x86de4c
        pc = 0x86de2b; continue;
      case 0x86de2b:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86de2b: mov ecx, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86de2d: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 86de30: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86de31: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86de37: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86de3a: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 86de3d: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb5ded8) | 0) >>> 0)) | 0; // 86de40: mov ecx, dword ptr [0xb5ded8]
        R.push((R.edx >>> 0)); // 86de46: push edx
        R.call(0x5ef270, { n: 2, thisEcx: false, calleeClean: true }); // 86de47: call 0x5ef270
        pc = 0x86de4c; continue;
      case 0x86de4c:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 86de4c: mov dword ptr [esi], 0
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86de52: mov eax, dword ptr [0xae2368]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 86de57: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 86de58: add eax, 0x10
        R.esi = (R.add((R.esi >>> 0), 0xd2, 32)) | 0; // 86de5b: add esi, 0xd2
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 86de61: cmp edi, eax
        if (R.cL) { pc = 0x86de23; continue; } // 86de63: jl 0x86de23
        pc = 0x86de65; continue;
      case 0x86de65:
        R.edi = (R.pop()) | 0; // 86de65: pop edi
        R.esi = (R.pop()) | 0; // 86de66: pop esi
        return R.ret(1); // 86de67: ret 4
      default: throw new Error(`f_86dda0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
