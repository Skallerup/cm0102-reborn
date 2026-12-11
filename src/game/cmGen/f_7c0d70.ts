// 0x7c0d70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 4cf5a0=1tc, 4cf6d0=1tc, 53b900=1, 5c6710=1tc, 5e8290=9, 7c3920=2c, 7c5d80=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c0d70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c0d70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c0d70:
        R.push((R.ebp >>> 0)); // 7c0d70: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 7c0d71: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 7c0d73: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x42c, 32)) | 0; // 7c0d76: sub esp, 0x42c
        R.push((R.ebx >>> 0)); // 7c0d7c: push ebx
        R.push((R.esi >>> 0)); // 7c0d7d: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c0d7e: mov esi, dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 7c0d81: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c0d82: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c0d84: mov dword ptr [esp + 0x14], ecx
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7c0d88: cmp esi, edi
        if (!R.zf) { pc = 0x7c0dbc; continue; } // 7c0d8a: jne 0x7c0dbc
        pc = 0x7c0d8c; continue;
      case 0x7c0d8c:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 7c0d8c: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 7c0d90: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 7c0d97: push eax
        R.push((R.ecx >>> 0)); // 7c0d98: push ecx
        R.push((R.edi >>> 0)); // 7c0d99: push edi
        R.push((R.edi >>> 0)); // 7c0d9a: push edi
        R.push(0xa78310); // 7c0d9b: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0da0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c0da5: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 7c0da8: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 7c0dac: lea eax, [esp + 0x138]
        R.push(0x28c); // 7c0db3: push 0x28c
        R.push((R.edx >>> 0)); // 7c0db8: push edx
        R.push((R.eax >>> 0)); // 7c0db9: push eax
        pc = 0x7c0def; continue; // 7c0dba: jmp 0x7c0def
      case 0x7c0dbc:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edi >>> 0), 32); // 7c0dbc: cmp dword ptr [ebp + 0xc], edi
        if (!R.zf) { pc = 0x7c0e28; continue; } // 7c0dbf: jne 0x7c0e28
        pc = 0x7c0dc1; continue;
      case 0x7c0dc1:
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 7c0dc1: lea ecx, [esp + 0x138]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 7c0dc8: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 7c0dcc: push ecx
        R.push((R.edx >>> 0)); // 7c0dcd: push edx
        R.push((R.edi >>> 0)); // 7c0dce: push edi
        R.push((R.edi >>> 0)); // 7c0dcf: push edi
        R.push(0xa78310); // 7c0dd0: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0dd5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c0dda: add esp, 0x14
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 7c0ddd: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7c0de4: lea ecx, [esp + 0x38]
        R.push(0x294); // 7c0de8: push 0x294
        R.push((R.eax >>> 0)); // 7c0ded: push eax
        R.push((R.ecx >>> 0)); // 7c0dee: push ecx
        pc = 0x7c0def; continue;
      case 0x7c0def:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c0def: call 0x90d130
        R.push((R.eax >>> 0)); // 7c0df4: push eax
        R.push(0x9870e8); // 7c0df5: push 0x9870e8
        R.push(0xae24d0); // 7c0dfa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c0dff: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c0e04: push edi
        R.push(0xae24d0); // 7c0e05: push 0xae24d0
        R.push(0x9870e0); // 7c0e0a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c0e0f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0e14: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c0e17: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0e1d: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c0e1f: pop edi
        R.esi = (R.pop()) | 0; // 7c0e20: pop esi
        R.ebx = (R.pop()) | 0; // 7c0e21: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c0e22: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c0e24: pop ebp
        return R.ret(2); // 7c0e25: ret 8
      case 0x7c0e28:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfffffffe, 32); // 7c0e28: cmp dword ptr [esi], -2
        if (!R.zf) { pc = 0x7c0e46; continue; } // 7c0e2b: jne 0x7c0e46
        pc = 0x7c0e2d; continue;
      case 0x7c0e2d:
        R.push(0x9); // 7c0e2d: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7c0e2f: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7c0e34: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0e36: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 7c0e39: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7c0e3b: sbb bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7c0e3d: mov dword ptr [esp + 0x20], edi
        R.ebx = (R.add((R.ebx >>> 0), 0x3, 32)) | 0; // 7c0e41: add ebx, 3
        pc = 0x7c0e53; continue; // 7c0e44: jmp 0x7c0e53
      case 0x7c0e46:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0e46: mov bl, byte ptr [esp + 0x2b]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7c0e4a: mov dword ptr [esp + 0x20], edi
        pc = 0x7c0e53; continue; // 7c0e4e: jmp 0x7c0e53
      case 0x7c0e50:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c0e50: mov esi, dword ptr [ebp + 8]
        pc = 0x7c0e53; continue;
      case 0x7c0e53:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfffffffe, 32); // 7c0e53: cmp dword ptr [esi], -2
        if (R.zf) { pc = 0x7c0fbf; continue; } // 7c0e56: je 0x7c0fbf
        pc = 0x7c0e5c; continue;
      case 0x7c0e5c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c0e5c: test edi, edi
        if (!R.zf) { pc = 0x7c0e65; continue; } // 7c0e5e: jne 0x7c0e65
        pc = 0x7c0e60; continue;
      case 0x7c0e60:
        R.esi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7c0e60: mov esi, dword ptr [esi + 0x1c]
        pc = 0x7c0e68; continue; // 7c0e63: jmp 0x7c0e68
      case 0x7c0e65:
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7c0e65: mov esi, dword ptr [esi + 0x20]
        pc = 0x7c0e68; continue;
      case 0x7c0e68:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c0e68: mov ebx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 7c0e6b: mov ecx, dword ptr [0xae2c74]
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 7c0e71: mov edx, dword ptr [ebx + 0x14]
        R.push((R.edx >>> 0)); // 7c0e74: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 7c0e75: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0e7a: test eax, eax
        if (R.zf) { pc = 0x7c0e9a; continue; } // 7c0e7c: je 0x7c0e9a
        pc = 0x7c0e7e; continue;
      case 0x7c0e7e:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 7c0e7e: mov eax, dword ptr [ebx + 0x1c]
        R.push((R.eax >>> 0)); // 7c0e81: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7c0e82: call 0x53b900
        R.ebx = ((R.eax >>> 0)) | 0; // 7c0e87: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0e89: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 7c0e8c: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7c0e8e: sbb bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8)) & 0xff) << 0)) | 0; // 7c0e90: and bl, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7c0e93: inc bl
        pc = 0x7c0fbf; continue; // 7c0e95: jmp 0x7c0fbf
      case 0x7c0e9a:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 7c0e9a: mov ecx, dword ptr [ebx + 0x14]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c0e9d: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7c0e9f: mov ecx, dword ptr [0x9cf684]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c0ea5: cmp eax, ecx
        if (R.zf) { pc = 0x7c0fbd; continue; } // 7c0ea7: je 0x7c0fbd
        pc = 0x7c0ead; continue;
      case 0x7c0ead:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 7c0ead: cmp eax, dword ptr [0x9cf798]
        if (R.zf) { pc = 0x7c0fbd; continue; } // 7c0eb3: je 0x7c0fbd
        pc = 0x7c0eb9; continue;
      case 0x7c0eb9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf794) | 0) >>> 0), 32); // 7c0eb9: cmp eax, dword ptr [0x9cf794]
        if (R.zf) { pc = 0x7c0fbd; continue; } // 7c0ebf: je 0x7c0fbd
        pc = 0x7c0ec5; continue;
      case 0x7c0ec5:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x1c) | 0) >>> 0), 32); // 7c0ec5: cmp esi, dword ptr [ebx + 0x1c]
        if (!R.zf) { pc = 0x7c0ed5; continue; } // 7c0ec8: jne 0x7c0ed5
        pc = 0x7c0eca; continue;
      case 0x7c0eca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0eca: mov al, byte ptr [ebx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c0ecd: test al, al
        if (R.zf) { pc = 0x7c0fbd; continue; } // 7c0ecf: je 0x7c0fbd
        pc = 0x7c0ed5; continue;
      case 0x7c0ed5:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x20) | 0) >>> 0), 32); // 7c0ed5: cmp esi, dword ptr [ebx + 0x20]
        if (!R.zf) { pc = 0x7c0ee5; continue; } // 7c0ed8: jne 0x7c0ee5
        pc = 0x7c0eda; continue;
      case 0x7c0eda:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0eda: mov al, byte ptr [ebx + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c0edd: test al, al
        if (R.zf) { pc = 0x7c0fbd; continue; } // 7c0edf: je 0x7c0fbd
        pc = 0x7c0ee5; continue;
      case 0x7c0ee5:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c0ee5: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7c0ee7: mov edx, dword ptr [0xadadfc]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c0eed: xor esi, esi
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 7c0eef: mov eax, dword ptr [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c0ef2: cmp eax, esi
        if (!R.zf) { pc = 0x7c0f26; continue; } // 7c0ef4: jne 0x7c0f26
        pc = 0x7c0ef6; continue;
      case 0x7c0ef6:
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 7c0ef6: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7c0efd: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 7c0f01: push eax
        R.push((R.ecx >>> 0)); // 7c0f02: push ecx
        R.push((R.esi >>> 0)); // 7c0f03: push esi
        R.push((R.esi >>> 0)); // 7c0f04: push esi
        R.push(0xa78310); // 7c0f05: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0f0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c0f0f: add esp, 0x14
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 7c0f12: lea edx, [esp + 0x138]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 7c0f19: lea eax, [esp + 0x38]
        R.push(0x103a); // 7c0f1d: push 0x103a
        R.push((R.edx >>> 0)); // 7c0f22: push edx
        R.push((R.eax >>> 0)); // 7c0f23: push eax
        pc = 0x7c0f8b; continue; // 7c0f24: jmp 0x7c0f8b
      case 0x7c0f26:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0f26: mov al, byte ptr [eax + 0x42]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7c0f29: cmp al, 4
        if (!R.zf) { pc = 0x7c0f34; continue; } // 7c0f2b: jne 0x7c0f34
        pc = 0x7c0f2d; continue;
      case 0x7c0f2d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7c0f2d: mov bl, 5
        pc = 0x7c0fbf; continue; // 7c0f2f: jmp 0x7c0fbf
      case 0x7c0f34:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7c0f34: cmp al, 2
        if (!R.zf) { pc = 0x7c0f3f; continue; } // 7c0f36: jne 0x7c0f3f
        pc = 0x7c0f38; continue;
      case 0x7c0f38:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7c0f38: mov bl, 4
        pc = 0x7c0fbf; continue; // 7c0f3a: jmp 0x7c0fbf
      case 0x7c0f3f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7c0f3f: cmp al, 1
        if (!R.zf) { pc = 0x7c0f57; continue; } // 7c0f41: jne 0x7c0f57
        pc = 0x7c0f43; continue;
      case 0x7c0f43:
        R.push((R.ecx >>> 0)); // 7c0f43: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 7c0f44: call 0x4b0700
        R.ebx = ((R.eax >>> 0)) | 0; // 7c0f49: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0f4b: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 7c0f4e: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7c0f50: sbb bl, bl
        R.ebx = (R.add((R.ebx >>> 0), 0x3, 32)) | 0; // 7c0f52: add ebx, 3
        pc = 0x7c0fbf; continue; // 7c0f55: jmp 0x7c0fbf
      case 0x7c0f57:
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 7c0f57: lea ecx, [esp + 0x238]
        R.edx = (((R.esp + 0x338) | 0)) | 0; // 7c0f5e: lea edx, [esp + 0x338]
        R.push((R.ecx >>> 0)); // 7c0f65: push ecx
        R.push((R.edx >>> 0)); // 7c0f66: push edx
        R.push((R.esi >>> 0)); // 7c0f67: push esi
        R.push((R.esi >>> 0)); // 7c0f68: push esi
        R.push(0xa78310); // 7c0f69: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0f6e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c0f73: add esp, 0x14
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 7c0f76: lea eax, [esp + 0x238]
        R.ecx = (((R.esp + 0x338) | 0)) | 0; // 7c0f7d: lea ecx, [esp + 0x338]
        R.push(0x105d); // 7c0f84: push 0x105d
        R.push((R.eax >>> 0)); // 7c0f89: push eax
        R.push((R.ecx >>> 0)); // 7c0f8a: push ecx
        pc = 0x7c0f8b; continue;
      case 0x7c0f8b:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c0f8b: call 0x90d130
        R.push((R.eax >>> 0)); // 7c0f90: push eax
        R.push(0x9870e8); // 7c0f91: push 0x9870e8
        R.push(0xae24d0); // 7c0f96: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c0f9b: call 0x944c9f
        R.push((R.esi >>> 0)); // 7c0fa0: push esi
        R.push(0xae24d0); // 7c0fa1: push 0xae24d0
        R.push(0x9870e0); // 7c0fa6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c0fab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0fb0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7c0fb3: mov dword ptr [0xb67a34], esi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7c0fb9: mov bl, 2
        pc = 0x7c0fbf; continue; // 7c0fbb: jmp 0x7c0fbf
      case 0x7c0fbd:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7c0fbd: mov bl, 1
        pc = 0x7c0fbf; continue;
      case 0x7c0fbf:
        R.edx = ((R.edi >>> 0)) | 0; // 7c0fbf: mov edx, edi
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7c0fc1: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 7c0fc4: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7c0fc7: add edx, edi
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 7c0fc9: lea eax, [edi + edx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7c0fcc: lea eax, [eax + eax*2]
        R.esi = (((R.edi + R.eax * 4) | 0)) | 0; // 7c0fcf: lea esi, [edi + eax*4]
        R.eax = ((R.ecx >>> 0)) | 0; // 7c0fd2: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7c0fd4: sub eax, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7c0fd6: mov dword ptr [esp + 0x1c], esi
        R.eax = (R.add((R.eax >>> 0), 0x744, 32)) | 0; // 7c0fda: add eax, 0x744
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c0fdf: xor edx, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7c0fe1: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c0fe5: mov dword ptr [esp + 0x18], edx
        R.esi = (((R.esi + R.ecx + 0x190) | 0)) | 0; // 7c0fe9: lea esi, [esi + ecx + 0x190]
        pc = 0x7c0ff0; continue;
      case 0x7c0ff0:
        R.sub((R.edx >>> 0), 0xa, 32); // 7c0ff0: cmp edx, 0xa
        if (R.cLE) { pc = 0x7c0fff; continue; } // 7c0ff3: jle 0x7c0fff
        pc = 0x7c0ff5; continue;
      case 0x7c0ff5:
        R.sub(R.m.u8(((R.esi + 0x32) | 0) >>> 0), 0xff, 8); // 7c0ff5: cmp byte ptr [esi + 0x32], 0xff
        if (R.zf) { pc = 0x7c131e; continue; } // 7c0ff9: je 0x7c131e
        pc = 0x7c0fff; continue;
      case 0x7c0fff:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c0fff: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7c1001: cmp eax, -1
        if (R.zf) { pc = 0x7c131e; continue; } // 7c1004: je 0x7c131e
        pc = 0x7c100a; continue;
      case 0x7c100a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c100a: mov ecx, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 7c100d: cmp ecx, -1
        if (R.zf) { pc = 0x7c131e; continue; } // 7c1010: je 0x7c131e
        pc = 0x7c1016; continue;
      case 0x7c1016:
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7c1016: lea edi, [eax + eax*4]
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 7c1019: lea eax, [eax + edi*2]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7c101c: mov edi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7c1022: lea eax, [eax + eax*4]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 7c1025: lea eax, [edi + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1028: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c102a: mov dword ptr [esp + 0x24], eax
        if (R.zf) { pc = 0x7c1040; continue; } // 7c102e: je 0x7c1040
        pc = 0x7c1030; continue;
      case 0x7c1030:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c1030: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c1032: mov edi, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c1038: cmp eax, edi
        if (!R.cL) { pc = 0x7c131a; continue; } // 7c103a: jge 0x7c131a
        pc = 0x7c1040; continue;
      case 0x7c1040:
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 7c1040: mov edx, dword ptr [0xae23c4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 7c1046: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c104d: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7c104f: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7c1052: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7c1055: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 7c1058: mov dword ptr [esp + 0x30], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c105c: mov al, byte ptr [ecx + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c105f: test al, al
        if (R.zf) { pc = 0x7c1088; continue; } // 7c1061: je 0x7c1088
        pc = 0x7c1063; continue;
      case 0x7c1063:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c1063: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c1067: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1069: mov dl, byte ptr [esi + 0x35]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c106c: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c1070: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0x20) | 0)); // 7c1074: fadd qword ptr [eax + 0x20]
        R.m.wf64(((R.eax + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 7c1077: fstp qword ptr [eax + 0x20]
        R.fpush(R.f64(((R.eax + 0x28) | 0))); // 7c107a: fld qword ptr [eax + 0x28]
        R.st[0] = R.st[0] + 1.0; // 7c107d: fadd qword ptr [0x967890]
        R.m.wf64(((R.eax + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 7c1083: fstp qword ptr [eax + 0x28]
        pc = 0x7c10ab; continue; // 7c1086: jmp 0x7c10ab
      case 0x7c1088:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c1088: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c108a: mov al, byte ptr [esi + 0x35]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c108d: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c1091: mov eax, dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c1095: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0x10) | 0)); // 7c1099: fadd qword ptr [eax + 0x10]
        R.m.wf64(((R.eax + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7c109c: fstp qword ptr [eax + 0x10]
        R.fpush(R.f64(((R.eax + 0x18) | 0))); // 7c109f: fld qword ptr [eax + 0x18]
        R.st[0] = R.st[0] + 1.0; // 7c10a2: fadd qword ptr [0x967890]
        R.m.wf64(((R.eax + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 7c10a8: fstp qword ptr [eax + 0x18]
        pc = 0x7c10ab; continue;
      case 0x7c10ab:
        R.eax = (0x1) | 0; // 7c10ab: mov eax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c10b0: mov dword ptr [esp + 0x10], eax
        pc = 0x7c10b4; continue;
      case 0x7c10b4:
        R.sub((R.eax >>> 0), 0x1, 32); // 7c10b4: cmp eax, 1
        if (!R.zf) { pc = 0x7c1208; continue; } // 7c10b7: jne 0x7c1208
        pc = 0x7c10bd; continue;
      case 0x7c10bd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 7c10bd: cmp bl, 6
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c10c0: mov byte ptr [esp + 0x2c], bl
        if (!R.zf) { pc = 0x7c10d8; continue; } // 7c10c4: jne 0x7c10d8
        pc = 0x7c10c6; continue;
      case 0x7c10c6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 7c10c6: cmp bl, 5
        if (R.zf) { pc = 0x7c1254; continue; } // 7c10c9: je 0x7c1254
        pc = 0x7c10cf; continue;
      case 0x7c10cf:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7c10cf: cmp bl, 1
        if (R.zf) { pc = 0x7c1254; continue; } // 7c10d2: je 0x7c1254
        pc = 0x7c10d8; continue;
      case 0x7c10d8:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7c10d8: mov edi, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7c10dc: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 7c10e0: push edi
        R.push((R.ecx >>> 0)); // 7c10e1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c10e2: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c10e6: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c10eb: test eax, eax
        if (!R.zf) { pc = 0x7c10fe; continue; } // 7c10ed: jne 0x7c10fe
        pc = 0x7c10ef; continue;
      case 0x7c10ef:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7c10ef: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c10f3: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 7c10f7: push edi
        R.push((R.edx >>> 0)); // 7c10f8: push edx
        R.call(0x7c5d80, { n: 2, thisEcx: true, calleeClean: true }); // 7c10f9: call 0x7c5d80
        pc = 0x7c10fe; continue;
      case 0x7c10fe:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c10fe: mov dl, byte ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c1100: mov ecx, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7c1104: inc dl
        R.sub((R.ecx >>> 0), 0xa, 32); // 7c1106: cmp ecx, 0xa
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c1109: mov byte ptr [eax], dl
        if (R.cLE) { pc = 0x7c1110; continue; } // 7c110b: jle 0x7c1110
        pc = 0x7c110d; continue;
      case 0x7c110d:
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x1) | 0) >>> 0), 1, 8)); // 7c110d: inc byte ptr [eax + 1]
        pc = 0x7c1110; continue;
      case 0x7c1110:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1110: mov cl, byte ptr [esi + 0x21]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1113: mov dl, byte ptr [eax + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1116: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1118: mov cl, byte ptr [eax + 3]
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c111b: mov byte ptr [eax + 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c111e: mov dl, byte ptr [esi + 0x22]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1121: add cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1123: mov dl, byte ptr [eax + 4]
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c1126: mov byte ptr [eax + 3], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1129: mov cl, byte ptr [esi + 0x23]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c112c: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c112e: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c1131: mov byte ptr [eax + 4], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1134: mov dl, byte ptr [esi + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1137: add cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1139: mov dl, byte ptr [eax + 6]
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7c113c: mov edi, dword ptr [ebp + 0xc]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c113f: mov byte ptr [eax + 5], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1142: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1145: add dl, cl
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c1147: mov byte ptr [eax + 6], dl
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c114a: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c114e: mov cl, byte ptr [edx + edi + 0x11f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1155: mov dl, byte ptr [eax + 7]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1158: add dl, cl
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c115a: mov ecx, dword ptr [esp + 0x34]
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c115e: mov byte ptr [eax + 7], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1161: mov dl, byte ptr [ecx]
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, R.add(R.m.u8(((R.eax + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 7c1163: add byte ptr [eax + 8], dl
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c1166: mov edx, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c116a: mov dl, byte ptr [edx + edi + 0x11f]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx) | 0) >>> 0), 8); // 7c1171: cmp dl, byte ptr [ecx]
        if (R.cBE) { pc = 0x7c1178; continue; } // 7c1173: jbe 0x7c1178
        pc = 0x7c1175; continue;
      case 0x7c1175:
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x9) | 0) >>> 0), 1, 8)); // 7c1175: inc byte ptr [eax + 9]
        pc = 0x7c1178; continue;
      case 0x7c1178:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c1178: mov edx, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c117c: mov dl, byte ptr [edx + edi + 0x11f]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx) | 0) >>> 0), 8); // 7c1183: cmp dl, byte ptr [ecx]
        if (!R.cf) { pc = 0x7c118a; continue; } // 7c1185: jae 0x7c118a
        pc = 0x7c1187; continue;
      case 0x7c1187:
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0xa) | 0) >>> 0), 1, 8)); // 7c1187: inc byte ptr [eax + 0xa]
        pc = 0x7c118a; continue;
      case 0x7c118a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c118a: mov cl, byte ptr [esi + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c118d: mov dl, byte ptr [eax + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1190: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1192: mov cl, byte ptr [eax + 0xc]
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c1195: mov byte ptr [eax + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1198: mov dl, byte ptr [esi + 0x2d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c119b: add cl, dl
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c119d: mov byte ptr [eax + 0xc], cl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c11a0: mov ecx, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x3c) | 0) >>> 0), 32); // 7c11a3: cmp ecx, dword ptr [edi + 0x3c]
        if (!R.zf) { pc = 0x7c11ab; continue; } // 7c11a6: jne 0x7c11ab
        pc = 0x7c11a8; continue;
      case 0x7c11a8:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0xd) | 0) >>> 0), 1, 8)); // 7c11a8: inc byte ptr [eax + 0xd]
        pc = 0x7c11ab; continue;
      case 0x7c11ab:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11ab: movzx dx, byte ptr [esi + 0x35]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xe) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c11b0: add word ptr [eax + 0xe], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11b4: movzx cx, byte ptr [esi + 0x3e]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x10) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7c11b9: add word ptr [eax + 0x10], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11bd: movzx dx, byte ptr [esi + 0x3f]
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c11c2: add word ptr [eax + 0x12], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11c6: movzx cx, byte ptr [esi + 0x42]
        R.m.w16(((R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x14) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7c11cb: add word ptr [eax + 0x14], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11cf: movzx dx, byte ptr [esi + 0x28]
        R.m.w16(((R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x16) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c11d4: add word ptr [eax + 0x16], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11d8: movzx cx, byte ptr [esi + 0x25]
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x18) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7c11dd: add word ptr [eax + 0x18], cx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c11e1: mov ecx, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c11e5: movzx dx, byte ptr [esi + 0x26]
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c11ea: add word ptr [eax + 0x1a], dx
        R.sub((R.ecx >>> 0), 0xb, 32); // 7c11ee: cmp ecx, 0xb
        if (!R.cL) { pc = 0x7c1228; continue; } // 7c11f1: jge 0x7c1228
        pc = 0x7c11f3; continue;
      case 0x7c11f3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c11f3: mov cl, byte ptr [esi + 0x34]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7c11f6: cmp cl, 0xff
        if (R.cLE) { pc = 0x7c1212; continue; } // 7c11f9: jle 0x7c1212
        pc = 0x7c11fb; continue;
      case 0x7c11fb:
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 7c11fb: mov edx, dword ptr [eax + 0x1c]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c11fe: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c1201: add edx, ecx
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7c1203: mov dword ptr [eax + 0x1c], edx
        pc = 0x7c1254; continue; // 7c1206: jmp 0x7c1254
      case 0x7c1208:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x6); // 7c1208: mov byte ptr [esp + 0x2c], 6
        pc = 0x7c10c6; continue; // 7c120d: jmp 0x7c10c6
      case 0x7c1212:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1212: mov cl, byte ptr [esi + 0x30]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7c1215: cmp cl, 0xff
        if (R.cLE) { pc = 0x7c121f; continue; } // 7c1218: jle 0x7c121f
        pc = 0x7c121a; continue;
      case 0x7c121a:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c121a: movsx edx, cl
        pc = 0x7c1251; continue; // 7c121d: jmp 0x7c1251
      case 0x7c121f:
        R.ecx = (((R.m.u16(((R.edi + 0x4d) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c121f: movsx ecx, word ptr [edi + 0x4d]
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32)); // 7c1223: add dword ptr [eax + 0x1c], ecx
        pc = 0x7c1254; continue; // 7c1226: jmp 0x7c1254
      case 0x7c1228:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1228: mov cl, byte ptr [esi + 0x32]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7c122b: cmp cl, 0xff
        if (R.zf) { pc = 0x7c1254; continue; } // 7c122e: je 0x7c1254
        pc = 0x7c1230; continue;
      case 0x7c1230:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1230: mov dl, byte ptr [esi + 0x34]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 7c1233: cmp dl, 0xff
        if (R.cLE) { pc = 0x7c123d; continue; } // 7c1236: jle 0x7c123d
        pc = 0x7c1238; continue;
      case 0x7c1238:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c1238: movsx edx, dl
        pc = 0x7c124c; continue; // 7c123b: jmp 0x7c124c
      case 0x7c123d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c123d: mov dl, byte ptr [esi + 0x30]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 7c1240: cmp dl, 0xff
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c1243: movsx edx, dl
        if (!R.cLE) { pc = 0x7c124c; continue; } // 7c1246: jg 0x7c124c
        pc = 0x7c1248; continue;
      case 0x7c1248:
        R.edx = (((R.m.u16(((R.edi + 0x4d) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c1248: movsx edx, word ptr [edi + 0x4d]
        pc = 0x7c124c; continue;
      case 0x7c124c:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c124c: movsx ecx, cl
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c124f: sub edx, ecx
        pc = 0x7c1251; continue;
      case 0x7c1251:
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edx >>> 0), 32)); // 7c1251: add dword ptr [eax + 0x1c], edx
        pc = 0x7c1254; continue;
      case 0x7c1254:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c1254: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c1258: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 7c1259: cmp eax, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c125c: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x7c10b4; continue; } // 7c1260: jle 0x7c10b4
        pc = 0x7c1266; continue;
      case 0x7c1266:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c1266: mov eax, dword ptr [esi + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7c1269: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 7c126c: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c126f: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c1271: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 7c1275: mov edi, dword ptr [eax + 0x30]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c1278: add edi, edx
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 7c127a: cmp bl, 2
        if (R.zf) { pc = 0x7c1296; continue; } // 7c127d: je 0x7c1296
        pc = 0x7c127f; continue;
      case 0x7c127f:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c127f: mov ecx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c1282: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7c1284: cmp eax, -1
        if (R.cLE) { pc = 0x7c12e1; continue; } // 7c1287: jle 0x7c12e1
        pc = 0x7c1289; continue;
      case 0x7c1289:
        R.push((R.eax >>> 0)); // 7c1289: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 7c128a: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c128f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1292: test eax, eax
        if (R.zf) { pc = 0x7c12e1; continue; } // 7c1294: je 0x7c12e1
        pc = 0x7c1296; continue;
      case 0x7c1296:
        R.m.w16(((R.edi + 0x20) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x20) | 0) >>> 0), 1, 16)); // 7c1296: inc word ptr [edi + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c129a: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c129e: movzx dx, byte ptr [esi + 0x21]
        R.m.w16(((R.edi + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x22) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c12a3: add word ptr [edi + 0x22], dx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7c12a7: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 7c12ad: push eax
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 7c12ae: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c12b3: test eax, eax
        if (!R.zf) { pc = 0x7c12e1; continue; } // 7c12b5: jne 0x7c12e1
        pc = 0x7c12b7; continue;
      case 0x7c12b7:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c12b7: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7c12bb: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7c12bc: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7c12c2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c12c7: test eax, eax
        if (R.zf) { pc = 0x7c12e1; continue; } // 7c12c9: je 0x7c12e1
        pc = 0x7c12cb; continue;
      case 0x7c12cb:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c12cb: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7c12cf: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 7c12d5: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7c12d6: call 0x4cf5a0
        R.eax = (R.add((R.eax >>> 0), 0x3b, 32)) | 0; // 7c12db: add eax, 0x3b
        R.m.w16(((R.eax) | 0) >>> 0, R.incdec(R.m.u16(((R.eax) | 0) >>> 0), 1, 16)); // 7c12de: inc word ptr [eax]
        pc = 0x7c12e1; continue;
      case 0x7c12e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c12e1: mov al, byte ptr [edi + 0x25]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c12e4: mov cl, byte ptr [edi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c12e7: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c12e9: shl dl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c12ec: shr cl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c12ef: or dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c12f1: mov cl, byte ptr [edi + 0x26]
        R.m.w8(((R.edi + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c12f4: mov byte ptr [edi + 0x24], dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c12f7: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c12f9: shl dl, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7c12fc: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c12ff: or dl, al
        R.m.w8(((R.edi + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c1301: mov byte ptr [edi + 0x25], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1304: mov al, byte ptr [esi + 0x35]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c1307: mov edx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c130b: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7c130d: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c130f: xor al, cl
        R.m.w8(((R.edi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c1311: mov byte ptr [edi + 0x26], al
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c1314: mov edi, dword ptr [esp + 0x20]
        pc = 0x7c131e; continue; // 7c1318: jmp 0x7c131e
      case 0x7c131a:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c131a: mov edi, dword ptr [esp + 0x20]
        pc = 0x7c131e; continue;
      case 0x7c131e:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c131e: inc edx
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 7c131f: add esi, 0x49
        R.sub((R.edx >>> 0), 0x14, 32); // 7c1322: cmp edx, 0x14
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c1325: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x7c0ff0; continue; } // 7c1329: jl 0x7c0ff0
        pc = 0x7c132f; continue;
      case 0x7c132f:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7c132f: inc edi
        R.sub((R.edi >>> 0), 0x2, 32); // 7c1330: cmp edi, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7c1333: mov dword ptr [esp + 0x20], edi
        if (R.cL) { pc = 0x7c0e50; continue; } // 7c1337: jl 0x7c0e50
        pc = 0x7c133d; continue;
      case 0x7c133d:
        R.edi = (R.pop()) | 0; // 7c133d: pop edi
        R.esi = (R.pop()) | 0; // 7c133e: pop esi
        R.eax = (0x1) | 0; // 7c133f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7c1344: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7c1345: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7c1347: pop ebp
        return R.ret(2); // 7c1348: ret 8
      default: throw new Error(`f_7c0d70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
