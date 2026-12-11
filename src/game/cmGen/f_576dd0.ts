// 0x576dd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 577f70=0t, 5780c0=0t, 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 687b10=1tc, 68a850=133t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_576dd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x576dd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x576dd0:
        R.push(0xffffffff); // 576dd0: push -1
        R.push(0x958489); // 576dd2: push 0x958489
        R.eax = (0) | 0; // 576dd7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 576ddd: push eax
        /* fs */ // 576dde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 576de5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 576deb: push ebx
        R.push((R.esi >>> 0)); // 576dec: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 576ded: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 576def: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 576df3: call 0x682200
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 576df8: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576dff: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 576e07: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 576e09: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 576e0c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 576e0e: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 576e10: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969e84); // 576e17: mov dword ptr [esi], 0x969e84
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 576e1d: mov word ptr [esi + 0x40], ax
        R.m.w16(((R.esi + 0xe2) | 0) >>> 0, 0x1770); // 576e21: mov word ptr [esi + 0xe2], 0x1770
        R.m.w16(((R.esi + 0xe4) | 0) >>> 0, 0x3e8); // 576e2a: mov word ptr [esi + 0xe4], 0x3e8
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 576e33: mov byte ptr [esi + 0x50], 9
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 576e37: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576e3c: test eax, eax
        if (!R.zf) { pc = 0x576fe3; continue; } // 576e3e: jne 0x576fe3
        pc = 0x576e44; continue;
      case 0x576e44:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 576e44: or eax, 0xffffffff
        R.push(0x4); // 576e47: push 4
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 576e49: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 576e4c: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 576e4f: mov dword ptr [esi + 0x2c], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 576e56: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 576e5b: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 576e5e: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 576e60: mov dword ptr [esi + 0xc], eax
        R.call(0x5780c0, { n: 0, thisEcx: true, calleeClean: false }); // 576e63: call 0x5780c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576e68: test eax, eax
        if (!R.zf) { pc = 0x576e9c; continue; } // 576e6a: jne 0x576e9c
        pc = 0x576e6c; continue;
      case 0x576e6c:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 576e6c: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 576e70: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 576e77: push edx
        R.push((R.eax >>> 0)); // 576e78: push eax
        R.push((R.ebx >>> 0)); // 576e79: push ebx
        R.push((R.ebx >>> 0)); // 576e7a: push ebx
        R.push(0x9c4424); // 576e7b: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576e80: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576e85: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 576e88: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 576e8c: lea edx, [esp + 0x110]
        R.push(0x4e); // 576e93: push 0x4e
        R.push((R.ecx >>> 0)); // 576e95: push ecx
        R.push((R.edx >>> 0)); // 576e96: push edx
        pc = 0x576fac; continue; // 576e97: jmp 0x576fac
      case 0x576e9c:
        R.ecx = ((R.esi >>> 0)) | 0; // 576e9c: mov ecx, esi
        R.call(0x577f70, { n: 0, thisEcx: true, calleeClean: false }); // 576e9e: call 0x577f70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576ea3: test eax, eax
        if (!R.zf) { pc = 0x576ed6; continue; } // 576ea5: jne 0x576ed6
        pc = 0x576ea7; continue;
      case 0x576ea7:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 576ea7: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 576eae: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 576eb2: push eax
        R.push((R.ecx >>> 0)); // 576eb3: push ecx
        R.push((R.ebx >>> 0)); // 576eb4: push ebx
        R.push((R.ebx >>> 0)); // 576eb5: push ebx
        R.push(0x9c4424); // 576eb6: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576ebb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576ec0: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 576ec3: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 576eca: lea eax, [esp + 0x10]
        R.push(0x55); // 576ece: push 0x55
        R.push((R.edx >>> 0)); // 576ed0: push edx
        pc = 0x576fab; continue; // 576ed1: jmp 0x576fab
      case 0x576ed6:
        R.ecx = ((R.esi >>> 0)) | 0; // 576ed6: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 576ed8: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576edd: test eax, eax
        if (!R.zf) { pc = 0x576f11; continue; } // 576edf: jne 0x576f11
        pc = 0x576ee1; continue;
      case 0x576ee1:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 576ee1: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 576ee8: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 576eec: push ecx
        R.push((R.edx >>> 0)); // 576eed: push edx
        R.push((R.ebx >>> 0)); // 576eee: push ebx
        R.push((R.ebx >>> 0)); // 576eef: push ebx
        R.push(0x9c4424); // 576ef0: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576ef5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576efa: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 576efd: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 576f04: lea ecx, [esp + 0x10]
        R.push(0x5c); // 576f08: push 0x5c
        R.push((R.eax >>> 0)); // 576f0a: push eax
        R.push((R.ecx >>> 0)); // 576f0b: push ecx
        pc = 0x576fac; continue; // 576f0c: jmp 0x576fac
      case 0x576f11:
        R.push((R.ebx >>> 0)); // 576f11: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 576f12: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 576f14: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576f19: test eax, eax
        if (!R.zf) { pc = 0x576f4a; continue; } // 576f1b: jne 0x576f4a
        pc = 0x576f1d; continue;
      case 0x576f1d:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 576f1d: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 576f24: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 576f28: push edx
        R.push((R.eax >>> 0)); // 576f29: push eax
        R.push((R.ebx >>> 0)); // 576f2a: push ebx
        R.push((R.ebx >>> 0)); // 576f2b: push ebx
        R.push(0x9c4424); // 576f2c: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576f31: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576f36: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 576f39: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 576f40: lea edx, [esp + 0x10]
        R.push(0x65); // 576f44: push 0x65
        R.push((R.ecx >>> 0)); // 576f46: push ecx
        R.push((R.edx >>> 0)); // 576f47: push edx
        pc = 0x576fac; continue; // 576f48: jmp 0x576fac
      case 0x576f4a:
        R.push(0x5ce); // 576f4a: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 576f4f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 576f54: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 576f57: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 576f5b: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 576f5d: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x576f71; continue; } // 576f65: je 0x576f71
        pc = 0x576f67; continue;
      case 0x576f67:
        R.push((R.esi >>> 0)); // 576f67: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 576f68: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 576f6a: call 0x49ee70
        pc = 0x576f73; continue; // 576f6f: jmp 0x576f73
      case 0x576f71:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 576f71: xor eax, eax
        pc = 0x576f73; continue;
      case 0x576f73:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 576f73: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 576f75: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 576f7c: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x576fdc; continue; } // 576f7f: jne 0x576fdc
        pc = 0x576f81; continue;
      case 0x576f81:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 576f81: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 576f88: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 576f8c: push eax
        R.push((R.ecx >>> 0)); // 576f8d: push ecx
        R.push((R.ebx >>> 0)); // 576f8e: push ebx
        R.push((R.ebx >>> 0)); // 576f8f: push ebx
        R.push(0x9c4424); // 576f90: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576f95: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576f9a: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 576f9d: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 576fa4: lea eax, [esp + 0x10]
        R.push(0x6d); // 576fa8: push 0x6d
        R.push((R.edx >>> 0)); // 576faa: push edx
        pc = 0x576fab; continue;
      case 0x576fab:
        R.push((R.eax >>> 0)); // 576fab: push eax
        pc = 0x576fac; continue;
      case 0x576fac:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 576fac: call 0x90d130
        R.push((R.eax >>> 0)); // 576fb1: push eax
        R.push(0x9870e8); // 576fb2: push 0x9870e8
        R.push(0xae24d0); // 576fb7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 576fbc: call 0x944c9f
        R.push((R.ebx >>> 0)); // 576fc1: push ebx
        R.push(0xae24d0); // 576fc2: push 0xae24d0
        R.push(0x9870e0); // 576fc7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 576fcc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 576fd1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 576fd4: mov dword ptr [0xb67a34], ebx
        pc = 0x576fe3; continue; // 576fda: jmp 0x576fe3
      case 0x576fdc:
        R.ecx = ((R.esi >>> 0)) | 0; // 576fdc: mov ecx, esi
        R.call(0x68a850, { n: 133, thisEcx: true, calleeClean: false }); // 576fde: call 0x68a850
        pc = 0x576fe3; continue;
      case 0x576fe3:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 576fe3: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 576fea: mov eax, esi
        R.esi = (R.pop()) | 0; // 576fec: pop esi
        R.ebx = (R.pop()) | 0; // 576fed: pop ebx
        /* fs */ // 576fee: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 576ff5: add esp, 0x214
        return R.ret(2); // 576ffb: ret 8
      default: throw new Error(`f_576dd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
