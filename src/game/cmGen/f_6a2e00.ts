// 0x6a2e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 544820=1, 77bbe0=2tc, 785790=2tc, 7858c0=3tc, 7863f0=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a2e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a2e00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a2e00:
        R.eax = (0) | 0; // 6a2e00: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6a2e06: push -1
        R.push(0x95ce0b); // 6a2e08: push 0x95ce0b
        R.push((R.eax >>> 0)); // 6a2e0d: push eax
        /* fs */ // 6a2e0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a2e15: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 6a2e1b: push ebx
        R.push((R.ebp >>> 0)); // 6a2e1c: push ebp
        R.push((R.esi >>> 0)); // 6a2e1d: push esi
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 6a2e1e: mov esi, dword ptr [esp + 0x104]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6a2e25: test esi, esi
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2e27: je 0x6a3041
        pc = 0x6a2e2d; continue;
      case 0x6a2e2d:
        R.ebp = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 6a2e2d: mov ebp, dword ptr [esp + 0x10c]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6a2e34: test ebp, ebp
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2e36: je 0x6a3041
        pc = 0x6a2e3c; continue;
      case 0x6a2e3c:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a2e3c: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a2e41: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a2e47: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6a2e4e: mov dword ptr [esp + 0xc], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6a2e52: mov dword ptr [esp + 0x10], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a2e56: mov cx, word ptr [esp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6a2e5b: cmp cx, dx
        if (!R.cBE) { pc = 0x6a3041; continue; } // 6a2e5e: ja 0x6a3041
        pc = 0x6a2e64; continue;
      case 0x6a2e64:
        if (R.cf) { pc = 0x6a2e7c; continue; } // 6a2e64: jb 0x6a2e7c
        pc = 0x6a2e66; continue;
      case 0x6a2e66:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a2e66: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a2e68: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a2e6f: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 6a2e72: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a2e74: test eax, eax
        if (!R.zf) { pc = 0x6a3041; continue; } // 6a2e76: jne 0x6a3041
        pc = 0x6a2e7c; continue;
      case 0x6a2e7c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a2e7c: mov bl, byte ptr [esp + 0x110]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6a2e83: cmp bl, 5
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2e86: je 0x6a3041
        pc = 0x6a2e8c; continue;
      case 0x6a2e8c:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6a2e8c: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a2e8f: test eax, eax
        if (R.zf) { pc = 0x6a2eb2; continue; } // 6a2e91: je 0x6a2eb2
        pc = 0x6a2e93; continue;
      case 0x6a2e93:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a2e93: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6a2e99: test cl, cl
        if (R.zf) { pc = 0x6a2eb2; continue; } // 6a2e9b: je 0x6a2eb2
        pc = 0x6a2e9d; continue;
      case 0x6a2e9d:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6a2e9d: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a2ea0: test eax, eax
        if (R.zf) { pc = 0x6a2eb2; continue; } // 6a2ea2: je 0x6a2eb2
        pc = 0x6a2ea4; continue;
      case 0x6a2ea4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a2ea4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a2ea6: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 6a2eac: cmp dword ptr [ecx + eax*4], 0
        if (!R.zf) { pc = 0x6a2ed4; continue; } // 6a2eb0: jne 0x6a2ed4
        pc = 0x6a2eb2; continue;
      case 0x6a2eb2:
        R.push((R.ebp >>> 0)); // 6a2eb2: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a2eb3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a2eb8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a2ebb: test eax, eax
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2ebd: je 0x6a3041
        pc = 0x6a2ec3; continue;
      case 0x6a2ec3:
        R.edx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6a2ec3: mov edx, dword ptr [ebp + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a2ec6: mov al, byte ptr [edx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a2ecc: test al, al
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2ece: je 0x6a3041
        pc = 0x6a2ed4; continue;
      case 0x6a2ed4:
        R.push((R.edi >>> 0)); // 6a2ed4: push edi
        R.push(0x0); // 6a2ed5: push 0
        R.push(0x1787); // 6a2ed7: push 0x1787
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2edc: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a2ee0: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a2ee5: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a2ee7: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6a2eeb: push eax
        R.push(0x0); // 6a2eec: push 0
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, 0x0); // 6a2eee: mov dword ptr [esp + 0x108], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2ef9: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a2efe: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a2f01: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a2f04: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a2f08: push edx
        R.push(0x1); // 6a2f09: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f0b: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a2f10: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6a2f13: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 6a2f16: push ecx
        R.push(0x2); // 6a2f17: push 2
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2f19: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f1d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6a2f22: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a2f25: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6a2f29: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6a2f2c: push eax
        R.push(0x3); // 6a2f2d: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f2f: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 6a2f34: mov edi, dword ptr [esp + 0x10c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a2f3b: test edi, edi
        if (R.zf) { pc = 0x6a2f44; continue; } // 6a2f3d: je 0x6a2f44
        pc = 0x6a2f3f; continue;
      case 0x6a2f3f:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a2f3f: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 6a2f41: push ecx
        pc = 0x6a2f46; continue; // 6a2f42: jmp 0x6a2f46
      case 0x6a2f44:
        R.push(0xffffffff); // 6a2f44: push -1
        pc = 0x6a2f46; continue;
      case 0x6a2f46:
        R.push(0x4); // 6a2f46: push 4
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2f48: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f4c: call 0x785790
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a2f51: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a2f54: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a2f58: push edx
        R.push(0x5); // 6a2f59: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f5b: call 0x785790
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a2f60: movsx eax, bl
        R.push((R.eax >>> 0)); // 6a2f63: push eax
        R.push(0x6); // 6a2f64: push 6
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2f66: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f6a: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a2f6f: test edi, edi
        if (R.zf) { pc = 0x6a2f8e; continue; } // 6a2f71: je 0x6a2f8e
        pc = 0x6a2f73; continue;
      case 0x6a2f73:
        R.push((R.edi >>> 0)); // 6a2f73: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a2f74: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a2f79: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a2f7c: test eax, eax
        if (R.zf) { pc = 0x6a2f87; continue; } // 6a2f7e: je 0x6a2f87
        pc = 0x6a2f80; continue;
      case 0x6a2f80:
        R.ecx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a2f80: movsx ecx, byte ptr [esi + 0x28]
        R.push((R.ecx >>> 0)); // 6a2f84: push ecx
        pc = 0x6a2f90; continue; // 6a2f85: jmp 0x6a2f90
      case 0x6a2f87:
        R.edx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a2f87: movsx edx, byte ptr [esi + 0x3d]
        R.push((R.edx >>> 0)); // 6a2f8b: push edx
        pc = 0x6a2f90; continue; // 6a2f8c: jmp 0x6a2f90
      case 0x6a2f8e:
        R.push(0xffffffff); // 6a2f8e: push -1
        pc = 0x6a2f90; continue;
      case 0x6a2f90:
        R.push(0x7); // 6a2f90: push 7
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2f92: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2f96: call 0x785790
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6a2f9b: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a2fa0: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 6a2fa2: add eax, -0x10
        R.edi = (R.pop()) | 0; // 6a2fa5: pop edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6a2fa6: cmp ecx, eax
        if (R.cL) { pc = 0x6a2ff2; continue; } // 6a2fa8: jl 0x6a2ff2
        pc = 0x6a2faa; continue;
      case 0x6a2faa:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a2faa: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6a2fad: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 6a2fb1: push ecx
        R.push((R.edx >>> 0)); // 6a2fb2: push edx
        R.push(0x8); // 6a2fb3: push 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2fb5: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x8); // 6a2fb9: mov byte ptr [esp + 0x18], 8
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 6a2fbe: call 0x7858c0
        R.eax = (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a2fc3: movsx eax, byte ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 6a2fc8: push eax
        R.push(0x7); // 6a2fc9: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a2fcb: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a2fcf: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a2fd4: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6a2fd7: mov eax, dword ptr [esp + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6a2fdb: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 6a2fdf: push ecx
        R.push((R.edx >>> 0)); // 6a2fe0: push edx
        R.push((R.eax >>> 0)); // 6a2fe1: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a2fe2: lea ecx, [esp + 0x20]
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 6a2fe6: call 0x7858c0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a2feb: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6a2fef: push ecx
        pc = 0x6a3036; continue; // 6a2ff0: jmp 0x6a3036
      case 0x6a2ff2:
        R.push((R.ebp >>> 0)); // 6a2ff2: push ebp
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 6a2ff3: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a2ff8: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a2ffb: test al, al
        if (R.zf) { pc = 0x6a3041; continue; } // 6a2ffd: je 0x6a3041
        pc = 0x6a2fff; continue;
      case 0x6a2fff:
        R.push((R.ebp >>> 0)); // 6a2fff: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a3000: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3005: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3008: test eax, eax
        if (!R.zf) { pc = 0x6a3031; continue; } // 6a300a: jne 0x6a3031
        pc = 0x6a300c; continue;
      case 0x6a300c:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1c52, 16); // 6a300c: cmp word ptr [ebp + 0x80], 0x1c52
        if (!R.cLE) { pc = 0x6a3031; continue; } // 6a3015: jg 0x6a3031
        pc = 0x6a3017; continue;
      case 0x6a3017:
        R.ebp = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6a3017: mov ebp, dword ptr [ebp + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6a301a: test ebp, ebp
        if (R.zf) { pc = 0x6a3041; continue; } // 6a301c: je 0x6a3041
        pc = 0x6a301e; continue;
      case 0x6a301e:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a301e: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a3024: lea edx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 6a3028: push ebp
        R.push((R.edx >>> 0)); // 6a3029: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 6a302a: call 0x7863f0
        pc = 0x6a3041; continue; // 6a302f: jmp 0x6a3041
      case 0x6a3031:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6a3031: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 6a3035: push eax
        pc = 0x6a3036; continue;
      case 0x6a3036:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a3036: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 6a303c: call 0x786780
        pc = 0x6a3041; continue;
      case 0x6a3041:
        R.ecx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 6a3041: mov ecx, dword ptr [esp + 0xf4]
        R.esi = (R.pop()) | 0; // 6a3048: pop esi
        R.ebp = (R.pop()) | 0; // 6a3049: pop ebp
        R.ebx = (R.pop()) | 0; // 6a304a: pop ebx
        /* fs */ // 6a304b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a3052: add esp, 0xf4
        return R.ret(4); // 6a3058: ret 0x10
      default: throw new Error(`f_6a2e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
