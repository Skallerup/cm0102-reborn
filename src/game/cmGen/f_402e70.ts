// 0x402e70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 403350=0t, 403c80=132t, 5e3730=6, 5e3dd0=5, 5e42b0=1, 5e5df0=7, 5e8290=9, 5ee590=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_402e70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x402e70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x402e70:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 402e70: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 402e76: push ebx
        R.push((R.esi >>> 0)); // 402e77: push esi
        R.push((R.edi >>> 0)); // 402e78: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 402e79: mov esi, ecx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 402e7b: or edi, 0xffffffff
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 402e7e: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0xb76) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 402e80: cmp word ptr [esi + 0xb76], di
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 402e87: mov dword ptr [esp + 0xc], ebx
        if (!R.zf) { pc = 0x402ef0; continue; } // 402e8b: jne 0x402ef0
        pc = 0x402e8d; continue;
      case 0x402e8d:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 402e8d: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 402e91: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 402e98: push eax
        R.push((R.ecx >>> 0)); // 402e99: push ecx
        R.push((R.ebx >>> 0)); // 402e9a: push ebx
        R.push((R.ebx >>> 0)); // 402e9b: push ebx
        R.push(0x9873c0); // 402e9c: push 0x9873c0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 402ea1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402ea6: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 402ea9: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 402ead: lea eax, [esp + 0x11c]
        R.push(0xf5); // 402eb4: push 0xf5
        R.push((R.edx >>> 0)); // 402eb9: push edx
        R.push((R.eax >>> 0)); // 402eba: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 402ebb: call 0x90d130
        R.push((R.eax >>> 0)); // 402ec0: push eax
        R.push(0x9870e8); // 402ec1: push 0x9870e8
        R.push(0xae24d0); // 402ec6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 402ecb: call 0x944c9f
        R.push((R.ebx >>> 0)); // 402ed0: push ebx
        R.push(0xae24d0); // 402ed1: push 0xae24d0
        R.push(0x9870e0); // 402ed6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 402edb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 402ee0: add esp, 0x24
        R.ecx = ((R.esi >>> 0)) | 0; // 402ee3: mov ecx, esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 402ee5: mov dword ptr [0xb67a34], ebx
        R.call(0x403350, { n: 0, thisEcx: true, calleeClean: false }); // 402eeb: call 0x403350
        pc = 0x402ef0; continue;
      case 0x402ef0:
        R.sub(R.m.u32(((R.esp + 0x220) | 0) >>> 0), (R.ebx >>> 0), 32); // 402ef0: cmp dword ptr [esp + 0x220], ebx
        if (R.zf) { pc = 0x402f12; continue; } // 402ef7: je 0x402f12
        pc = 0x402ef9; continue;
      case 0x402ef9:
        R.eax = (R.m.u32(((R.esi + 0x200) | 0) >>> 0)) | 0; // 402ef9: mov eax, dword ptr [esi + 0x200]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 402eff: cmp eax, ebx
        if (R.zf) { pc = 0x402f12; continue; } // 402f01: je 0x402f12
        pc = 0x402f03; continue;
      case 0x402f03:
        R.push((R.eax >>> 0)); // 402f03: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 402f04: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 402f09: add esp, 4
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.ebx >>> 0)); // 402f0c: mov dword ptr [esi + 0x200], ebx
        pc = 0x402f12; continue;
      case 0x402f12:
        R.sub(R.m.u16(((R.esi + 0x20e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 402f12: cmp word ptr [esi + 0x20e], di
        if (R.zf) { pc = 0x402f41; continue; } // 402f19: je 0x402f41
        pc = 0x402f1b; continue;
      case 0x402f1b:
        R.sub(R.m.u32(((R.esi + 0x200) | 0) >>> 0), (R.ebx >>> 0), 32); // 402f1b: cmp dword ptr [esi + 0x200], ebx
        if (!R.zf) { pc = 0x402f41; continue; } // 402f21: jne 0x402f41
        pc = 0x402f23; continue;
      case 0x402f23:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 402f23: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 402f26: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 402f29: mov eax, dword ptr [esi + 4]
        R.push((R.ebx >>> 0)); // 402f2c: push ebx
        R.push((R.ecx >>> 0)); // 402f2d: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 402f2e: mov ecx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 402f30: push edx
        R.push((R.eax >>> 0)); // 402f31: push eax
        R.push((R.ecx >>> 0)); // 402f32: push ecx
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 402f33: call 0x5e3dd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402f38: add esp, 0x14
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.eax >>> 0)); // 402f3b: mov dword ptr [esi + 0x200], eax
        pc = 0x402f41; continue;
      case 0x402f41:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x20c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402f41: mov dx, word ptr [esi + 0x20c]
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 402f48: mov eax, dword ptr [esi + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 402f4b: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 402f4e: push ebx
        R.push((R.edx >>> 0)); // 402f4f: push edx
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 402f50: mov edx, dword ptr [esi + 8]
        R.push((R.eax >>> 0)); // 402f53: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 402f54: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 402f57: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 402f58: mov ecx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 402f5a: push edx
        R.push((R.eax >>> 0)); // 402f5b: push eax
        R.push((R.ecx >>> 0)); // 402f5c: push ecx
        R.call(0x5e5df0, { n: 7, thisEcx: false, calleeClean: false }); // 402f5d: call 0x5e5df0
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 402f62: mov eax, dword ptr [esi + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 402f65: add esp, 0x1c
        R.logic((R.eax >>> 0) & 0x80000, 32); // 402f68: test eax, 0x80000
        if (R.zf) { pc = 0x40302f; continue; } // 402f6d: je 0x40302f
        pc = 0x402f73; continue;
      case 0x402f73:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402f73: mov cl, byte ptr [esi + 0xbac]
        R.edi = (0x1) | 0; // 402f79: mov edi, 1
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 402f7e: cmp cl, 1
        if (R.cBE) { pc = 0x402fc9; continue; } // 402f81: jbe 0x402fc9
        pc = 0x402f83; continue;
      case 0x402f83:
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 402f83: mov ebx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 402f86: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 402f89: sub eax, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 402f8b: and ecx, 0xff
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402f91: movsx edx, di
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 402f94: inc eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 402f95: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 402f98: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 402f99: idiv ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402f9b: mov cx, word ptr [0xae317e]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 402fa2: mov edx, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 402fa5: push ecx
        R.push(0x2); // 402fa6: push 2
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 402fa8: add eax, ebx
        R.push((R.eax >>> 0)); // 402faa: push eax
        R.push((R.edx >>> 0)); // 402fab: push edx
        R.push((R.eax >>> 0)); // 402fac: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 402fad: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 402faf: push eax
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 402fb0: call 0x5e3730
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402fb5: mov cl, byte ptr [esi + 0xbac]
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 402fbb: xor dx, dx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 402fbe: add esp, 0x18
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 402fc1: inc edi
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 402fc2: mov dl, cl
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 402fc4: cmp di, dx
        if (R.cL) { pc = 0x402f83; continue; } // 402fc7: jl 0x402f83
        pc = 0x402fc9; continue;
      case 0x402fc9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402fc9: mov cl, byte ptr [esi + 0xbab]
        R.edi = (0x1) | 0; // 402fcf: mov edi, 1
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 402fd4: cmp cl, 1
        if (R.cBE) { pc = 0x40318b; continue; } // 402fd7: jbe 0x40318b
        pc = 0x402fdd; continue;
      case 0x402fdd:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 402fdd: mov ebx, dword ptr [esi]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 402fdf: mov eax, dword ptr [esi + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 402fe2: sub eax, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 402fe4: and ecx, 0xff
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402fea: movsx edx, di
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 402fed: inc eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 402fee: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 402ff1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 402ff2: idiv ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402ff4: mov cx, word ptr [0xae317e]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 402ffb: mov edx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 402ffe: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 402fff: mov ecx, dword ptr [esi + 4]
        R.push(0x2); // 403002: push 2
        R.push((R.edx >>> 0)); // 403004: push edx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 403005: add eax, ebx
        R.push((R.eax >>> 0)); // 403007: push eax
        R.push((R.ecx >>> 0)); // 403008: push ecx
        R.push((R.eax >>> 0)); // 403009: push eax
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 40300a: call 0x5e3730
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40300f: mov cl, byte ptr [esi + 0xbab]
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 403015: xor dx, dx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 403018: add esp, 0x18
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 40301b: inc edi
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 40301c: mov dl, cl
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 40301e: cmp di, dx
        if (R.cL) { pc = 0x402fdd; continue; } // 403021: jl 0x402fdd
        pc = 0x403023; continue;
      case 0x403023:
        R.edi = (R.pop()) | 0; // 403023: pop edi
        R.esi = (R.pop()) | 0; // 403024: pop esi
        R.ebx = (R.pop()) | 0; // 403025: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 403026: add esp, 0x210
        return R.ret(1); // 40302c: ret 4
      case 0x40302f:
        R.sub(R.m.u32(((R.esi + 0xbed) | 0) >>> 0), (R.ebx >>> 0), 32); // 40302f: cmp dword ptr [esi + 0xbed], ebx
        if (R.zf) { pc = 0x403060; continue; } // 403035: je 0x403060
        pc = 0x403037; continue;
      case 0x403037:
        R.sub(R.m.u32(((R.esi + 0x200) | 0) >>> 0), (R.ebx >>> 0), 32); // 403037: cmp dword ptr [esi + 0x200], ebx
        if (!R.zf) { pc = 0x403060; continue; } // 40303d: jne 0x403060
        pc = 0x40303f; continue;
      case 0x40303f:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 40303f: mov ecx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 403042: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 403045: mov edx, dword ptr [esi + 4]
        R.push((R.ebx >>> 0)); // 403048: push ebx
        R.ecx = (R.sub((R.ecx >>> 0), 0x16, 32)) | 0; // 403049: sub ecx, 0x16
        R.push((R.eax >>> 0)); // 40304c: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 40304d: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 40304f: push ecx
        R.push((R.edx >>> 0)); // 403050: push edx
        R.push((R.eax >>> 0)); // 403051: push eax
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 403052: call 0x5e3dd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 403057: add esp, 0x14
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.eax >>> 0)); // 40305a: mov dword ptr [esi + 0x200], eax
        pc = 0x403060; continue;
      case 0x403060:
        R.push((R.ebp >>> 0)); // 403060: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0xb76) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403061: mov bp, word ptr [esi + 0xb76]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0xb74) | 0) >>> 0), 16); // 403068: cmp bp, word ptr [esi + 0xb74]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 40306f: mov dword ptr [esp + 0x14], ebp
        if (!R.cL) { pc = 0x403179; continue; } // 403073: jge 0x403179
        pc = 0x403079; continue;
      case 0x403079:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 403079: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40307d: test eax, eax
        if (!R.zf) { pc = 0x403179; continue; } // 40307f: jne 0x403179
        pc = 0x403085; continue;
      case 0x403085:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 403085: movsx ecx, bp
        R.edx = (R.m.u32(((R.esi + 0x208) | 0) >>> 0)) | 0; // 403088: mov edx, dword ptr [esi + 0x208]
        R.eax = (((R.esi + R.ecx * 2 + 0x212) | 0)) | 0; // 40308e: lea eax, [esi + ecx*2 + 0x212]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 403095: mov dword ptr [esp + 0x1c], eax
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 403099: movsx ecx, word ptr [eax]
        R.eax = ((R.ecx >>> 0)) | 0; // 40309c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 40309e: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4030a1: add eax, ecx
        R.ecx = (((R.m.u16(((R.esi + 0xb76) | 0) >>> 0)) << 16 >> 16)) | 0; // 4030a3: movsx ecx, word ptr [esi + 0xb76]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 4030aa: lea eax, [eax + eax*2]
        R.edi = (((R.m.u16(((R.esi + R.ecx * 2 + 0x212) | 0) >>> 0)) << 16 >> 16)) | 0; // 4030ad: movsx edi, word ptr [esi + ecx*2 + 0x212]
        R.ecx = ((R.edi >>> 0)) | 0; // 4030b5: mov ecx, edi
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 4030b7: lea eax, [edx + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 4030ba: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4030bd: add ecx, edi
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4030bf: lea edi, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 4030c2: mov ecx, dword ptr [eax + 0x24]
        R.ebx = (R.m.u32(((R.edx + R.edi * 4 + 0x24) | 0) >>> 0)) | 0; // 4030c5: mov ebx, dword ptr [edx + edi*4 + 0x24]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4030c9: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4030cb: mov dl, byte ptr [esi + 0xbac]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 4030d1: sub ecx, ebx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4030d3: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4030d4: cmp ecx, edx
        if (!R.cLE) { pc = 0x40315f; continue; } // 4030d6: jg 0x40315f
        pc = 0x4030dc; continue;
      case 0x4030dc:
        R.edx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 4030dc: mov edx, dword ptr [eax + 0x28]
        R.ebx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 4030df: mov ebx, dword ptr [eax + 0x34]
        R.ebp = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4030e2: mov ebp, dword ptr [eax + 0x2c]
        R.edi = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 4030e5: mov edi, dword ptr [eax + 0x30]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4030e8: test edx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4030ea: mov dword ptr [esp + 0x18], ebx
        if (!R.zf) { pc = 0x403108; continue; } // 4030ee: jne 0x403108
        pc = 0x4030f0; continue;
      case 0x4030f0:
        R.ebp = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 4030f0: mov ebp, dword ptr [eax + 0x20]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4030f3: mov ebx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + R.ebp * 4 + 0x1c) | 0) >>> 0)) | 0; // 4030f5: mov edx, dword ptr [esi + ebp*4 + 0x1c]
        R.ebp = (R.m.u32(((R.esi + R.ebp * 4 + 0x10c) | 0) >>> 0)) | 0; // 4030f9: mov ebp, dword ptr [esi + ebp*4 + 0x10c]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 403100: add edx, ebx
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 403102: add ebp, ebx
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 403104: mov ebx, dword ptr [esp + 0x18]
        pc = 0x403108; continue;
      case 0x403108:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 403108: test edi, edi
        if (!R.zf) { pc = 0x403126; continue; } // 40310a: jne 0x403126
        pc = 0x40310c; continue;
      case 0x40310c:
        R.ebx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 40310c: mov ebx, dword ptr [esi + 0x10]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 40310f: add ebx, ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 403111: mov ecx, dword ptr [esi + 4]
        R.edi = (R.m.u32(((R.esi + R.ebx * 4 + 0x94) | 0) >>> 0)) | 0; // 403114: mov edi, dword ptr [esi + ebx*4 + 0x94]
        R.ebx = (R.m.u32(((R.esi + R.ebx * 4 + 0x184) | 0) >>> 0)) | 0; // 40311b: mov ebx, dword ptr [esi + ebx*4 + 0x184]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 403122: add edi, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 403124: add ebx, ecx
        pc = 0x403126; continue;
      case 0x403126:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 403126: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 40312a: mov dword ptr [eax + 0x10], edx
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 40312d: mov dword ptr [eax + 0x18], ebp
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 403130: mov dword ptr [eax + 0x14], edi
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 403133: mov dword ptr [eax + 0x1c], ebx
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 403136: mov eax, dword ptr [esp + 0x224]
        R.ecx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 40313d: movsx ecx, word ptr [ecx]
        R.push((R.eax >>> 0)); // 403140: push eax
        R.eax = ((R.ecx >>> 0)) | 0; // 403141: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403143: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 403146: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 403148: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x208) | 0) >>> 0)) | 0; // 40314b: mov eax, dword ptr [esi + 0x208]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 403151: lea ecx, [eax + edx*4]
        R.call(0x5ee590, { n: 1, thisEcx: true, calleeClean: true }); // 403154: call 0x5ee590
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 403159: mov ebp, dword ptr [esp + 0x14]
        pc = 0x403167; continue; // 40315d: jmp 0x403167
      case 0x40315f:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 40315f: mov dword ptr [esp + 0x10], 1
        pc = 0x403167; continue;
      case 0x403167:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 403167: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0xb74) | 0) >>> 0), 16); // 403168: cmp bp, word ptr [esi + 0xb74]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 40316f: mov dword ptr [esp + 0x14], ebp
        if (R.cL) { pc = 0x403079; continue; } // 403173: jl 0x403079
        pc = 0x403179; continue;
      case 0x403179:
        R.eax = (R.m.u32(((R.esi + 0xbed) | 0) >>> 0)) | 0; // 403179: mov eax, dword ptr [esi + 0xbed]
        R.ebp = (R.pop()) | 0; // 40317f: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 403180: test eax, eax
        if (R.zf) { pc = 0x40318b; continue; } // 403182: je 0x40318b
        pc = 0x403184; continue;
      case 0x403184:
        R.ecx = ((R.esi >>> 0)) | 0; // 403184: mov ecx, esi
        R.call(0x403c80, { n: 132, thisEcx: true, calleeClean: false }); // 403186: call 0x403c80
        pc = 0x40318b; continue;
      case 0x40318b:
        R.edi = (R.pop()) | 0; // 40318b: pop edi
        R.esi = (R.pop()) | 0; // 40318c: pop esi
        R.ebx = (R.pop()) | 0; // 40318d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 40318e: add esp, 0x210
        return R.ret(1); // 403194: ret 4
      default: throw new Error(`f_402e70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
