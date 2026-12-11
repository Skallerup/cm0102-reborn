// 0x448cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 449590=3c, 452710=2tc, 5e8290=9, 7e4920=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448cb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448cb0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 448cb0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 448cb4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448cba: test eax, eax
        R.push((R.ebx >>> 0)); // 448cbc: push ebx
        R.push((R.esi >>> 0)); // 448cbd: push esi
        R.push((R.edi >>> 0)); // 448cbe: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 448cbf: mov ebx, ecx
        if (R.zf) { pc = 0x448db8; continue; } // 448cc1: je 0x448db8
        pc = 0x448cc7; continue;
      case 0x448cc7:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 448cc7: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 448cce: test edi, edi
        if (R.zf) { pc = 0x448db8; continue; } // 448cd0: je 0x448db8
        pc = 0x448cd6; continue;
      case 0x448cd6:
        R.push(0x1); // 448cd6: push 1
        R.push((R.edi >>> 0)); // 448cd8: push edi
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 448cd9: call 0x452710
        R.esi = ((R.eax >>> 0)) | 0; // 448cde: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 448ce0: test esi, esi
        if (!R.zf) { pc = 0x448d17; continue; } // 448ce2: jne 0x448d17
        pc = 0x448ce4; continue;
      case 0x448ce4:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 448ce4: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 448ce8: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 448cef: push eax
        R.push((R.ecx >>> 0)); // 448cf0: push ecx
        R.push((R.esi >>> 0)); // 448cf1: push esi
        R.push((R.esi >>> 0)); // 448cf2: push esi
        R.push(0x98b6a0); // 448cf3: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 448cf8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 448cfd: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 448d00: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 448d04: lea eax, [esp + 0x10c]
        R.push(0x702); // 448d0b: push 0x702
        R.push((R.edx >>> 0)); // 448d10: push edx
        R.push((R.eax >>> 0)); // 448d11: push eax
        pc = 0x448de8; continue; // 448d12: jmp 0x448de8
      case 0x448d17:
        R.push(0x1); // 448d17: push 1
        R.push((R.edi >>> 0)); // 448d19: push edi
        R.push(0x17); // 448d1a: push 0x17
        R.ecx = ((R.ebx >>> 0)) | 0; // 448d1c: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 448d1e: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448d23: test eax, eax
        if (R.zf) { pc = 0x448d5f; continue; } // 448d25: je 0x448d5f
        pc = 0x448d27; continue;
      case 0x448d27:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x247) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448d27: mov ax, word ptr [esi + 0x247]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448d2e: mov cx, word ptr [esp + 0x218]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 448d36: cmp ax, 0xffff
        if (R.zf) { pc = 0x448d41; continue; } // 448d3a: je 0x448d41
        pc = 0x448d3c; continue;
      case 0x448d3c:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 448d3c: cmp cx, ax
        if (R.cLE) { pc = 0x448d5f; continue; } // 448d3f: jle 0x448d5f
        pc = 0x448d41; continue;
      case 0x448d41:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 448d41: mov edx, dword ptr [esp + 0x210]
        R.m.w16(((R.esi + 0x247) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 448d48: mov word ptr [esi + 0x247], cx
        R.ecx = (((R.esi + 0x249) | 0)) | 0; // 448d4f: lea ecx, [esi + 0x249]
        R.push((R.ecx >>> 0)); // 448d55: push ecx
        R.push((R.edx >>> 0)); // 448d56: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 448d57: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 448d5c: add esp, 8
        pc = 0x448d5f; continue;
      case 0x448d5f:
        R.push(0x1); // 448d5f: push 1
        R.push((R.edi >>> 0)); // 448d61: push edi
        R.push(0x18); // 448d62: push 0x18
        R.ecx = ((R.ebx >>> 0)) | 0; // 448d64: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 448d66: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448d6b: test eax, eax
        if (R.zf) { pc = 0x448da7; continue; } // 448d6d: je 0x448da7
        pc = 0x448d6f; continue;
      case 0x448d6f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x261) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448d6f: mov ax, word ptr [esi + 0x261]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x21c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448d76: mov cx, word ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 448d7e: cmp ax, 0xffff
        if (R.zf) { pc = 0x448d89; continue; } // 448d82: je 0x448d89
        pc = 0x448d84; continue;
      case 0x448d84:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 448d84: cmp cx, ax
        if (R.cLE) { pc = 0x448da7; continue; } // 448d87: jle 0x448da7
        pc = 0x448d89; continue;
      case 0x448d89:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 448d89: mov eax, dword ptr [esp + 0x210]
        R.m.w16(((R.esi + 0x261) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 448d90: mov word ptr [esi + 0x261], cx
        R.esi = (R.add((R.esi >>> 0), 0x263, 32)) | 0; // 448d97: add esi, 0x263
        R.push((R.esi >>> 0)); // 448d9d: push esi
        R.push((R.eax >>> 0)); // 448d9e: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 448d9f: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 448da4: add esp, 8
        pc = 0x448da7; continue;
      case 0x448da7:
        R.edi = (R.pop()) | 0; // 448da7: pop edi
        R.esi = (R.pop()) | 0; // 448da8: pop esi
        R.eax = (0x1) | 0; // 448da9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 448dae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 448daf: add esp, 0x200
        return R.ret(4); // 448db5: ret 0x10
      case 0x448db8:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 448db8: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 448dbf: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 448dc3: push ecx
        R.push((R.edx >>> 0)); // 448dc4: push edx
        R.push(0x0); // 448dc5: push 0
        R.push(0x0); // 448dc7: push 0
        R.push(0x98b6a0); // 448dc9: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 448dce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 448dd3: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 448dd6: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 448ddd: lea ecx, [esp + 0xc]
        R.push(0x6fa); // 448de1: push 0x6fa
        R.push((R.eax >>> 0)); // 448de6: push eax
        R.push((R.ecx >>> 0)); // 448de7: push ecx
        pc = 0x448de8; continue;
      case 0x448de8:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 448de8: call 0x90d130
        R.push((R.eax >>> 0)); // 448ded: push eax
        R.push(0x9870e8); // 448dee: push 0x9870e8
        R.push(0xae24d0); // 448df3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 448df8: call 0x944c9f
        R.push(0x0); // 448dfd: push 0
        R.push(0xae24d0); // 448dff: push 0xae24d0
        R.push(0x9870e0); // 448e04: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 448e09: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 448e0e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 448e11: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 448e1b: xor eax, eax
        R.edi = (R.pop()) | 0; // 448e1d: pop edi
        R.esi = (R.pop()) | 0; // 448e1e: pop esi
        R.ebx = (R.pop()) | 0; // 448e1f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 448e20: add esp, 0x200
        return R.ret(4); // 448e26: ret 0x10
      default: throw new Error(`f_448cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
