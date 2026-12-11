// 0x59cdd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456770=2tc, 53b900=1, 59cfa0=1tc, 5e8290=9, 669360=1, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59cdd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59cdd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59cdd0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 59cdd0: sub esp, 0x208
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 59cdd6: mov eax, dword ptr [0xdd6ecc]
        R.push((R.ebx >>> 0)); // 59cddb: push ebx
        R.push((R.ebp >>> 0)); // 59cddc: push ebp
        R.push((R.esi >>> 0)); // 59cddd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 59cdde: mov esi, ecx
        R.push((R.edi >>> 0)); // 59cde0: push edi
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 59cde1: mov ecx, dword ptr [0xdd6ec8]
        R.push((R.eax >>> 0)); // 59cde7: push eax
        R.push((R.ecx >>> 0)); // 59cde8: push ecx
        R.ecx = (0xae2c90) | 0; // 59cde9: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 59cdee: mov dword ptr [esp + 0x1c], esi
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 59cdf2: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cdf7: test eax, eax
        if (!R.zf) { pc = 0x59cf3e; continue; } // 59cdf9: jne 0x59cf3e
        pc = 0x59cdff; continue;
      case 0x59cdff:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 59cdff: mov eax, dword ptr [esp + 0x21c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59ce06: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59ce08: cmp eax, ebp
        if (!R.zf) { pc = 0x59ce75; continue; } // 59ce0a: jne 0x59ce75
        pc = 0x59ce0c; continue;
      case 0x59ce0c:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 59ce0c: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 59ce10: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 59ce17: push edx
        R.push((R.eax >>> 0)); // 59ce18: push eax
        R.push((R.ebp >>> 0)); // 59ce19: push ebp
        R.push((R.ebp >>> 0)); // 59ce1a: push ebp
        R.push(0x9c8784); // 59ce1b: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59ce20: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59ce25: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 59ce28: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 59ce2c: lea edx, [esp + 0x118]
        R.push(0x1612); // 59ce33: push 0x1612
        R.push((R.ecx >>> 0)); // 59ce38: push ecx
        R.push((R.edx >>> 0)); // 59ce39: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59ce3a: call 0x90d130
        R.push((R.eax >>> 0)); // 59ce3f: push eax
        R.push(0x9870e8); // 59ce40: push 0x9870e8
        R.push(0xae24d0); // 59ce45: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59ce4a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 59ce4f: push ebp
        R.push(0xae24d0); // 59ce50: push 0xae24d0
        R.push(0x9870e0); // 59ce55: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59ce5a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59ce5f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 59ce62: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 59ce68: pop edi
        R.esi = (R.pop()) | 0; // 59ce69: pop esi
        R.ebp = (R.pop()) | 0; // 59ce6a: pop ebp
        R.ebx = (R.pop()) | 0; // 59ce6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59ce6c: add esp, 0x208
        return R.ret(1); // 59ce72: ret 4
      case 0x59ce75:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59ce75: mov eax, dword ptr [0xae235c]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59ce7a: mov ebx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59ce80: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 59ce82: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x59cf3e; continue; } // 59ce86: jle 0x59cf3e
        pc = 0x59ce8c; continue;
      case 0x59ce8c:
        R.push((R.ebx >>> 0)); // 59ce8c: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59ce8d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59ce92: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ce95: test eax, eax
        if (!R.zf) { pc = 0x59cf3e; continue; } // 59ce97: jne 0x59cf3e
        pc = 0x59ce9d; continue;
      case 0x59ce9d:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 59ce9d: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cea0: test eax, eax
        if (R.zf) { pc = 0x59cf1b; continue; } // 59cea2: je 0x59cf1b
        pc = 0x59cea4; continue;
      case 0x59cea4:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 59cea4: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cea7: test eax, eax
        if (R.zf) { pc = 0x59cf1b; continue; } // 59cea9: je 0x59cf1b
        pc = 0x59ceab; continue;
      case 0x59ceab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59ceab: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59ceb1: test cl, cl
        if (!R.zf) { pc = 0x59cec0; continue; } // 59ceb3: jne 0x59cec0
        pc = 0x59ceb5; continue;
      case 0x59ceb5:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1388, 16); // 59ceb5: cmp word ptr [ebx + 0x80], 0x1388
        if (R.cL) { pc = 0x59cf1b; continue; } // 59cebe: jl 0x59cf1b
        pc = 0x59cec0; continue;
      case 0x59cec0:
        R.push((R.ebx >>> 0)); // 59cec0: push ebx
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 59cec1: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59cec6: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cec9: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 59cecc: lea eax, [eax + eax*8]
        R.ecx = (((R.eax * 8 + 0xb63d60) | 0)) | 0; // 59cecf: lea ecx, [eax*8 + 0xb63d60]
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 59ced6: mov eax, dword ptr [esp + 0x21c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 59cedd: cmp ecx, eax
        if (!R.zf) { pc = 0x59cf1b; continue; } // 59cedf: jne 0x59cf1b
        pc = 0x59cee1; continue;
      case 0x59cee1:
        R.push((R.ebx >>> 0)); // 59cee1: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 59cee2: mov ecx, esi
        R.call(0x59cfa0, { n: 1, thisEcx: true, calleeClean: true }); // 59cee4: call 0x59cfa0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59cee9: mov edx, dword ptr [esi]
        R.ecx = (0x14) | 0; // 59ceeb: mov ecx, 0x14
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 59cef0: lea eax, [edx + ebp]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59cef3: mov edx, dword ptr [esp + 0x14]
        R.esi = (((R.eax + 0x110) | 0)) | 0; // 59cef7: lea esi, [eax + 0x110]
        R.edi = (((R.eax + 0xc0) | 0)) | 0; // 59cefd: lea edi, [eax + 0xc0]
        R.str('rep movsd'); // 59cf03: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59cf05: mov edx, dword ptr [edx]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59cf07: mov esi, dword ptr [esp + 0x14]
        R.ecx = (0x14) | 0; // 59cf0b: mov ecx, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59cf10: xor eax, eax
        R.edi = (((R.edx + R.ebp + 0x110) | 0)) | 0; // 59cf12: lea edi, [edx + ebp + 0x110]
        R.str('rep stosd'); // 59cf19: rep stosd dword ptr es:[edi], eax
        pc = 0x59cf1b; continue;
      case 0x59cf1b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59cf1b: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59cf1f: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59cf25: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x167, 32)) | 0; // 59cf26: add ebp, 0x167
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 59cf2c: add ebx, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59cf32: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59cf34: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x59ce8c; continue; } // 59cf38: jl 0x59ce8c
        pc = 0x59cf3e; continue;
      case 0x59cf3e:
        R.edi = (R.pop()) | 0; // 59cf3e: pop edi
        R.esi = (R.pop()) | 0; // 59cf3f: pop esi
        R.ebp = (R.pop()) | 0; // 59cf40: pop ebp
        R.ebx = (R.pop()) | 0; // 59cf41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59cf42: add esp, 0x208
        return R.ret(1); // 59cf48: ret 4
      default: throw new Error(`f_59cdd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
