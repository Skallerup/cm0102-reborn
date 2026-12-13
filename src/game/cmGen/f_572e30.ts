// 0x572e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 572bf0=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 687970=1tc, 68aa80=0t, 79cee0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_572e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x572e30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x572e30:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 572e30: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 572e36: push ebx
        R.push((R.esi >>> 0)); // 572e37: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 572e38: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 572e3a: xor ebx, ebx
        R.push((R.ebx >>> 0)); // 572e3c: push ebx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 572e3d: mov dword ptr [esi + 0x4c], ebx
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 572e40: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 572e45: mov eax, dword ptr [esi + 0xba]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 572e4b: cmp eax, ebx
        if (R.zf) { pc = 0x572e5e; continue; } // 572e4d: je 0x572e5e
        pc = 0x572e4f; continue;
      case 0x572e4f:
        R.push((R.eax >>> 0)); // 572e4f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 572e50: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 572e55: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.ebx >>> 0)); // 572e58: mov dword ptr [esi + 0xba], ebx
        pc = 0x572e5e; continue;
      case 0x572e5e:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 572e5e: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 572e61: cmp ecx, ebx
        if (R.zf) { pc = 0x572e6c; continue; } // 572e63: je 0x572e6c
        pc = 0x572e65; continue;
      case 0x572e65:
        R.push(0x1); // 572e65: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 572e67: call 0x4a1c50
        pc = 0x572e6c; continue;
      case 0x572e6c:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 572e6c: mov eax, dword ptr [esi + 0x30]
        R.push((R.edi >>> 0)); // 572e6f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 572e70: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 572e72: cmp eax, ebx
        if (R.cL) { pc = 0x572e8e; continue; } // 572e74: jl 0x572e8e
        pc = 0x572e76; continue;
      case 0x572e76:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 572e76: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 572e79: mov ecx, dword ptr [eax + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 572e7c: cmp ecx, ebx
        if (R.zf) { pc = 0x572e86; continue; } // 572e7e: je 0x572e86
        pc = 0x572e80; continue;
      case 0x572e80:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 572e80: mov edx, dword ptr [ecx]
        R.push(0x1); // 572e82: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 572e84: call dword ptr [edx]
        pc = 0x572e86; continue;
      case 0x572e86:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 572e86: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 572e89: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 572e8a: cmp edi, eax
        if (R.cLE) { pc = 0x572e76; continue; } // 572e8c: jle 0x572e76
        pc = 0x572e8e; continue;
      case 0x572e8e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 572e8e: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 572e90: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 572e94: mov ecx, esi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 572e96: mov dword ptr [esi + 0x30], 0xffffffff
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 572e9d: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572ea3: test eax, eax
        R.edi = (R.pop()) | 0; // 572ea5: pop edi
        if (!R.zf) { pc = 0x572eda; continue; } // 572ea6: jne 0x572eda
        pc = 0x572ea8; continue;
      case 0x572ea8:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 572ea8: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 572eac: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 572eb3: push ecx
        R.push((R.edx >>> 0)); // 572eb4: push edx
        R.push((R.ebx >>> 0)); // 572eb5: push ebx
        R.push((R.ebx >>> 0)); // 572eb6: push ebx
        R.push(0x9c4374); // 572eb7: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572ebc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572ec1: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 572ec4: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 572ec8: lea ecx, [esp + 0x108]
        R.push(0x29e); // 572ecf: push 0x29e
        R.push((R.eax >>> 0)); // 572ed4: push eax
        pc = 0x572f89; continue; // 572ed5: jmp 0x572f89
      case 0x572eda:
        R.ecx = ((R.esi >>> 0)) | 0; // 572eda: mov ecx, esi
        R.call(0x572bf0, { n: 0, thisEcx: true, calleeClean: false }); // 572edc: call 0x572bf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572ee1: test eax, eax
        if (!R.zf) { pc = 0x572f15; continue; } // 572ee3: jne 0x572f15
        pc = 0x572ee5; continue;
      case 0x572ee5:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 572ee5: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 572eec: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 572ef0: push edx
        R.push((R.eax >>> 0)); // 572ef1: push eax
        R.push((R.ebx >>> 0)); // 572ef2: push ebx
        R.push((R.ebx >>> 0)); // 572ef3: push ebx
        R.push(0x9c4374); // 572ef4: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572ef9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572efe: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 572f01: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 572f08: lea edx, [esp + 8]
        R.push(0x2a5); // 572f0c: push 0x2a5
        R.push((R.ecx >>> 0)); // 572f11: push ecx
        R.push((R.edx >>> 0)); // 572f12: push edx
        pc = 0x572f8a; continue; // 572f13: jmp 0x572f8a
      case 0x572f15:
        R.ecx = ((R.esi >>> 0)) | 0; // 572f15: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 572f17: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572f1c: test eax, eax
        if (!R.zf) { pc = 0x572f50; continue; } // 572f1e: jne 0x572f50
        pc = 0x572f20; continue;
      case 0x572f20:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 572f20: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 572f27: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 572f2b: push eax
        R.push((R.ecx >>> 0)); // 572f2c: push ecx
        R.push((R.ebx >>> 0)); // 572f2d: push ebx
        R.push((R.ebx >>> 0)); // 572f2e: push ebx
        R.push(0x9c4374); // 572f2f: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572f34: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572f39: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 572f3c: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 572f43: lea eax, [esp + 8]
        R.push(0x2ab); // 572f47: push 0x2ab
        R.push((R.edx >>> 0)); // 572f4c: push edx
        R.push((R.eax >>> 0)); // 572f4d: push eax
        pc = 0x572f8a; continue; // 572f4e: jmp 0x572f8a
      case 0x572f50:
        R.push((R.ebx >>> 0)); // 572f50: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 572f51: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 572f53: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572f58: test eax, eax
        if (!R.zf) { pc = 0x572fc1; continue; } // 572f5a: jne 0x572fc1
        pc = 0x572f5c; continue;
      case 0x572f5c:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 572f5c: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 572f63: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 572f67: push ecx
        R.push((R.edx >>> 0)); // 572f68: push edx
        R.push((R.ebx >>> 0)); // 572f69: push ebx
        R.push((R.ebx >>> 0)); // 572f6a: push ebx
        R.push(0x9c4374); // 572f6b: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572f70: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572f75: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 572f78: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 572f7f: lea ecx, [esp + 8]
        R.push(0x2b2); // 572f83: push 0x2b2
        R.push((R.eax >>> 0)); // 572f88: push eax
        pc = 0x572f89; continue;
      case 0x572f89:
        R.push((R.ecx >>> 0)); // 572f89: push ecx
        pc = 0x572f8a; continue;
      case 0x572f8a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 572f8a: call 0x90d130
        R.push((R.eax >>> 0)); // 572f8f: push eax
        R.push(0x9870e8); // 572f90: push 0x9870e8
        R.push(0xae24d0); // 572f95: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 572f9a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 572f9f: push ebx
        R.push(0xae24d0); // 572fa0: push 0xae24d0
        R.push(0x9870e0); // 572fa5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 572faa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 572faf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 572fb2: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 572fb8: pop esi
        R.ebx = (R.pop()) | 0; // 572fb9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 572fba: add esp, 0x200
        return R.ret(0); // 572fc0: ret 
      case 0x572fc1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 572fc1: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 572fc3: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 572fc5: call dword ptr [edx + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 572fc8: mov ecx, esi
        R.call(0x68aa80, { n: 0, thisEcx: true, calleeClean: false }); // 572fca: call 0x68aa80
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 572fcf: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 572fd2: mov ecx, dword ptr [0xb74340]
        R.push((R.eax >>> 0)); // 572fd8: push eax
        R.call(0x79cee0, { n: 1, thisEcx: true, calleeClean: true }); // 572fd9: call 0x79cee0
        R.esi = (R.pop()) | 0; // 572fde: pop esi
        R.ebx = (R.pop()) | 0; // 572fdf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 572fe0: add esp, 0x200
        return R.ret(0); // 572fe6: ret 
      default: throw new Error(`f_572e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
