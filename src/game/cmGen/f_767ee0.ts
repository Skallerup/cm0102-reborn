// 0x767ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 767fa0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767ee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767ee0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 767ee0: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 767ee4: push ebx
        R.push((R.ebp >>> 0)); // 767ee5: push ebp
        R.push((R.esi >>> 0)); // 767ee6: push esi
        R.push((R.edi >>> 0)); // 767ee7: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 767ee8: mov edi, ecx
        R.ebp = (((R.eax + 0x190) | 0)) | 0; // 767eea: lea ebp, [eax + 0x190]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x2); // 767ef0: mov dword ptr [esp + 0x18], 2
        pc = 0x767ef8; continue;
      case 0x767ef8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 767ef8: xor bl, bl
        R.esi = ((R.ebp >>> 0)) | 0; // 767efa: mov esi, ebp
        pc = 0x767efc; continue;
      case 0x767efc:
        R.sub(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), 0xfb, 8); // 767efc: cmp byte ptr [esi + 0x1d], 0xfb
        if (R.zf) { pc = 0x767f37; continue; } // 767f00: je 0x767f37
        pc = 0x767f02; continue;
      case 0x767f02:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 767f02: cmp bl, 0xb
        if (R.cL) { pc = 0x767f0d; continue; } // 767f05: jl 0x767f0d
        pc = 0x767f07; continue;
      case 0x767f07:
        R.sub(R.m.u8(((R.esi + 0x32) | 0) >>> 0), 0xff, 8); // 767f07: cmp byte ptr [esi + 0x32], 0xff
        if (R.zf) { pc = 0x767f37; continue; } // 767f0b: je 0x767f37
        pc = 0x767f0d; continue;
      case 0x767f0d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 767f0d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 767f0f: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 767f12: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 767f15: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 767f18: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 767f1d: lea eax, [eax + edx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767f20: test eax, eax
        if (R.zf) { pc = 0x767f2f; continue; } // 767f22: je 0x767f2f
        pc = 0x767f24; continue;
      case 0x767f24:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 767f24: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 767f26: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 767f2b: cmp ecx, eax
        if (!R.cL) { pc = 0x767f37; continue; } // 767f2d: jge 0x767f37
        pc = 0x767f2f; continue;
      case 0x767f2f:
        R.push((R.esi >>> 0)); // 767f2f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 767f30: mov ecx, edi
        R.call(0x767fa0, { n: 1, thisEcx: true, calleeClean: true }); // 767f32: call 0x767fa0
        pc = 0x767f37; continue;
      case 0x767f37:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 767f37: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 767f39: add esi, 0x49
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 767f3c: cmp bl, 0x14
        if (R.cL) { pc = 0x767efc; continue; } // 767f3f: jl 0x767efc
        pc = 0x767f41; continue;
      case 0x767f41:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 767f41: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x625, 32)) | 0; // 767f45: add ebp, 0x625
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 767f4b: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 767f4c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x767ef8; continue; } // 767f50: jne 0x767ef8
        pc = 0x767f52; continue;
      case 0x767f52:
        R.edi = (R.pop()) | 0; // 767f52: pop edi
        R.esi = (R.pop()) | 0; // 767f53: pop esi
        R.ebp = (R.pop()) | 0; // 767f54: pop ebp
        R.ebx = (R.pop()) | 0; // 767f55: pop ebx
        return R.ret(2); // 767f56: ret 8
      default: throw new Error(`f_767ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
