// 0x539ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=6, 945667=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_539ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x539ae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x539ae0:
        R.ecx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 539ae0: mov ecx, dword ptr [0xae237c]
        R.push((R.ebx >>> 0)); // 539ae6: push ebx
        R.push((R.ebp >>> 0)); // 539ae7: push ebp
        R.push((R.esi >>> 0)); // 539ae8: push esi
        R.esi = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 539ae9: mov esi, dword ptr [0xae23d4]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 539aef: xor ebp, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 539af1: xor ebx, ebx
        R.eax = ((R.esi >>> 0)) | 0; // 539af3: mov eax, esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 539af5: test ecx, ecx
        if (R.cLE) { pc = 0x539b3a; continue; } // 539af7: jle 0x539b3a
        pc = 0x539af9; continue;
      case 0x539af9:
        R.push((R.edi >>> 0)); // 539af9: push edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 539afa: xor edx, edx
        pc = 0x539afc; continue;
      case 0x539afc:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 539afc: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 539aff: test ecx, ecx
        if (R.zf) { pc = 0x539b2b; continue; } // 539b01: je 0x539b2b
        pc = 0x539b03; continue;
      case 0x539b03:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 539b03: mov ecx, dword ptr [ecx + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 539b06: test ecx, ecx
        if (R.zf) { pc = 0x539b13; continue; } // 539b08: je 0x539b13
        pc = 0x539b0a; continue;
      case 0x539b0a:
        R.sub(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0), 0x0, 8); // 539b0a: cmp byte ptr [ecx + 0x11c], 0
        if (R.zf) { pc = 0x539b2b; continue; } // 539b11: je 0x539b2b
        pc = 0x539b13; continue;
      case 0x539b13:
        R.edi = (((R.edx + R.esi) | 0)) | 0; // 539b13: lea edi, [edx + esi]
        R.ecx = (0x6) | 0; // 539b16: mov ecx, 6
        R.esi = ((R.eax >>> 0)) | 0; // 539b1b: mov esi, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 539b1d: inc ebx
        R.str('rep movsd'); // 539b1e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 539b20: movsw word ptr es:[edi], word ptr [esi]
        R.esi = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 539b22: mov esi, dword ptr [0xae23d4]
        R.edx = (R.add((R.edx >>> 0), 0x1a, 32)) | 0; // 539b28: add edx, 0x1a
        pc = 0x539b2b; continue;
      case 0x539b2b:
        R.ecx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 539b2b: mov ecx, dword ptr [0xae237c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 539b31: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x1a, 32)) | 0; // 539b32: add eax, 0x1a
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 539b35: cmp ebp, ecx
        if (R.cL) { pc = 0x539afc; continue; } // 539b37: jl 0x539afc
        pc = 0x539b39; continue;
      case 0x539b39:
        R.edi = (R.pop()) | 0; // 539b39: pop edi
        pc = 0x539b3a; continue;
      case 0x539b3a:
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 539b3a: lea eax, [ebx + ebx*2]
        R.ecx = (((R.ebx + R.eax * 4) | 0)) | 0; // 539b3d: lea ecx, [ebx + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 539b40: shl ecx, 1
        R.push((R.ecx >>> 0)); // 539b42: push ecx
        R.push((R.esi >>> 0)); // 539b43: push esi
        R.call(0x945667, { n: 0, thisEcx: true, calleeClean: false }); // 539b44: call 0x945667
        R.ebp = (R.m.u32(((0xae2384) | 0) >>> 0)) | 0; // 539b49: mov ebp, dword ptr [0xae2384]
        R.ecx = ((R.ebx >>> 0)) | 0; // 539b4f: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 539b51: sub ecx, ebp
        R.push(0x540780); // 539b53: push 0x540780
        R.push(0x1a); // 539b58: push 0x1a
        R.push((R.ebx >>> 0)); // 539b5a: push ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 539b5b: lea edx, [ecx + ecx*2]
        R.push((R.eax >>> 0)); // 539b5e: push eax
        R.m.w32(((0xae23d4) | 0) >>> 0, (R.eax >>> 0)); // 539b5f: mov dword ptr [0xae23d4], eax
        R.m.w32(((0xae237c) | 0) >>> 0, (R.ebx >>> 0)); // 539b64: mov dword ptr [0xae237c], ebx
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 539b6a: lea ecx, [ecx + edx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 539b6d: lea edx, [eax + ecx*2]
        R.m.w32(((0xae23dc) | 0) >>> 0, (R.edx >>> 0)); // 539b70: mov dword ptr [0xae23dc], edx
        R.call(0x945333, { n: 6, thisEcx: false, calleeClean: false }); // 539b76: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 539b7b: add esp, 0x18
        R.esi = (R.pop()) | 0; // 539b7e: pop esi
        R.ebp = (R.pop()) | 0; // 539b7f: pop ebp
        R.ebx = (R.pop()) | 0; // 539b80: pop ebx
        return R.ret(0); // 539b81: ret 
      default: throw new Error(`f_539ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
