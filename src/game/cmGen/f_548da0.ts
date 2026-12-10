// 0x548da0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 5481a0=2t, 54cdb0=2tc, 7c1e30=4tcf, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_548da0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x548da0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x548da0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 548da0: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 548da3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 548da4: mov ebx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 548da8: push esi
        R.push((R.edi >>> 0)); // 548da9: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 548daa: test ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 548dac: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffd8f0); // 548db4: mov dword ptr [esp + 0x10], 0xffffd8f0
        if (R.zf) { pc = 0x5490ef; continue; } // 548dbc: je 0x5490ef
        pc = 0x548dc2; continue;
      case 0x548dc2:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 548dc2: mov edi, dword ptr [esp + 0x24]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 548dc6: test edi, edi
        if (R.zf) { pc = 0x5490ef; continue; } // 548dc8: je 0x5490ef
        pc = 0x548dce; continue;
      case 0x548dce:
        R.eax = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548dce: mov eax, dword ptr [0xb74350]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548dd3: test eax, eax
        if (R.zf) { pc = 0x5490ef; continue; } // 548dd5: je 0x5490ef
        pc = 0x548ddb; continue;
      case 0x548ddb:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548ddb: mov eax, dword ptr [ebx]
        R.ecx = (0x6) | 0; // 548ddd: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 548de2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548de3: idiv ecx
        R.eax = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 548de5: movsx eax, byte ptr [ebx + 0x59]
        R.ecx = (((R.edx + 0x6) | 0)) | 0; // 548de9: lea ecx, [edx + 6]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 548dec: cmp eax, ecx
        if (R.cL) { pc = 0x5490ef; continue; } // 548dee: jl 0x5490ef
        pc = 0x548df4; continue;
      case 0x548df4:
        R.eax = (((R.m.u8(((R.ebx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 548df4: movsx eax, byte ptr [ebx + 0x57]
        R.ecx = (0xf) | 0; // 548df8: mov ecx, 0xf
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 548dfd: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 548dff: cmp eax, ecx
        if (!R.cLE) { pc = 0x5490ef; continue; } // 548e01: jg 0x5490ef
        pc = 0x548e07; continue;
      case 0x548e07:
        R.edx = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 548e07: mov edx, dword ptr [ebx + 0x42]
        R.eax = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 548e0a: mov eax, dword ptr [ebx + 0x3e]
        R.push((R.edx >>> 0)); // 548e0d: push edx
        R.push((R.eax >>> 0)); // 548e0e: push eax
        R.ecx = (0xae2c90) | 0; // 548e0f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 548e14: call 0x54cdb0
        R.ecx = ((R.eax >>> 0)) | 0; // 548e19: mov ecx, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548e1b: mov eax, dword ptr [ebx]
        R.edx = R.eax < 0 ? -1 : 0; // 548e1d: cdq 
        R.esi = (0x1c) | 0; // 548e1e: mov esi, 0x1c
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548e23: idiv esi
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 548e25: add edx, 0xe
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 548e28: cmp ecx, edx
        if (R.cL) { pc = 0x5490ef; continue; } // 548e2a: jl 0x5490ef
        pc = 0x548e30; continue;
      case 0x548e30:
        R.edx = (((R.edi + 0xd7) | 0)) | 0; // 548e30: lea edx, [edi + 0xd7]
        R.push((R.ebp >>> 0)); // 548e36: push ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 548e37: mov dword ptr [esp + 0x24], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x32); // 548e3b: mov dword ptr [esp + 0x18], 0x32
        pc = 0x548e43; continue;
      case 0x548e43:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 548e43: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 548e47: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 548e49: test esi, esi
        if (R.zf) { pc = 0x5490c9; continue; } // 548e4b: je 0x5490c9
        pc = 0x548e51; continue;
      case 0x548e51:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548e51: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548e54: test eax, eax
        if (R.zf) { pc = 0x5490c9; continue; } // 548e56: je 0x5490c9
        pc = 0x548e5c; continue;
      case 0x548e5c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 548e5c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 548e5e: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 548e64: cmp eax, ecx
        if (!R.cL) { pc = 0x5490c9; continue; } // 548e66: jge 0x5490c9
        pc = 0x548e6c; continue;
      case 0x548e6c:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 548e6c: cmp esi, ebx
        if (R.zf) { pc = 0x5490c9; continue; } // 548e6e: je 0x5490c9
        pc = 0x548e74; continue;
      case 0x548e74:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548e74: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 548e76: add eax, ecx
        R.ecx = (0x3) | 0; // 548e78: mov ecx, 3
        R.edx = R.eax < 0 ? -1 : 0; // 548e7d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548e7e: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 548e80: test edx, edx
        if (R.zf) { pc = 0x5490c9; continue; } // 548e82: je 0x5490c9
        pc = 0x548e88; continue;
      case 0x548e88:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 548e88: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548e8b: test eax, eax
        if (R.zf) { pc = 0x548eaa; continue; } // 548e8d: je 0x548eaa
        pc = 0x548e8f; continue;
      case 0x548e8f:
        R.sub(R.m.u32(((R.eax + 0x28) | 0) >>> 0), (R.esi >>> 0), 32); // 548e8f: cmp dword ptr [eax + 0x28], esi
        if (R.zf) { pc = 0x5490c9; continue; } // 548e92: je 0x5490c9
        pc = 0x548e98; continue;
      case 0x548e98:
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.esi >>> 0), 32); // 548e98: cmp dword ptr [eax + 0x2c], esi
        if (R.zf) { pc = 0x5490c9; continue; } // 548e9b: je 0x5490c9
        pc = 0x548ea1; continue;
      case 0x548ea1:
        R.sub(R.m.u32(((R.eax + 0x30) | 0) >>> 0), (R.esi >>> 0), 32); // 548ea1: cmp dword ptr [eax + 0x30], esi
        if (R.zf) { pc = 0x5490c9; continue; } // 548ea4: je 0x5490c9
        pc = 0x548eaa; continue;
      case 0x548eaa:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0xb, 8); // 548eaa: cmp byte ptr [esi + 0x5a], 0xb
        if (!R.cL) { pc = 0x548ec9; continue; } // 548eae: jge 0x548ec9
        pc = 0x548eb0; continue;
      case 0x548eb0:
        R.push((R.esi >>> 0)); // 548eb0: push esi
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 548eb1: call 0x5481a0
        R.push((R.ebx >>> 0)); // 548eb6: push ebx
        R.ebp = ((R.eax >>> 0)) | 0; // 548eb7: mov ebp, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 548eb9: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 548ebe: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 548ec1: cmp ebp, eax
        if (R.zf) { pc = 0x5490c9; continue; } // 548ec3: je 0x5490c9
        pc = 0x548ec9; continue;
      case 0x548ec9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 548ec9: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 548ecf: push edi
        R.push((R.esi >>> 0)); // 548ed0: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 548ed1: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 548ed6: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 548ed8: test ebp, ebp
        if (R.zf) { pc = 0x5490c9; continue; } // 548eda: je 0x5490c9
        pc = 0x548ee0; continue;
      case 0x548ee0:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548ee0: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 548ee3: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 548ee7: cmp ax, 0x109a
        if (R.cLE) { pc = 0x5490c9; continue; } // 548eeb: jle 0x5490c9
        pc = 0x548ef1; continue;
      case 0x548ef1:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 548ef1: movsx ecx, word ptr [edi + 0x80]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 548ef8: movsx edx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x2ee, 32)) | 0; // 548efb: sub ecx, 0x2ee
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 548f01: cmp edx, ecx
        if (R.cLE) { pc = 0x5490c9; continue; } // 548f03: jle 0x5490c9
        pc = 0x548f09; continue;
      case 0x548f09:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 548f09: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 548f0f: push 0
        R.push((R.esi >>> 0)); // 548f11: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 548f12: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548f17: test eax, eax
        if (!R.zf) { pc = 0x5490c9; continue; } // 548f19: jne 0x5490c9
        pc = 0x548f1f; continue;
      case 0x548f1f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548f1f: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 548f22: cmp word ptr [eax + 5], 0x64
        if (R.cLE) { pc = 0x5490c9; continue; } // 548f27: jle 0x5490c9
        pc = 0x548f2d; continue;
      case 0x548f2d:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548f2d: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 548f33: push 0x40d00000
        R.push(0x11); // 548f38: push 0x11
        R.push(0x6); // 548f3a: push 6
        R.push((R.eax >>> 0)); // 548f3c: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 548f3d: call 0x7c1e30
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548f42: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548f45: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 548f4b: fstp dword ptr [esp + 0x10]
        R.push(0x40d00000); // 548f4f: push 0x40d00000
        R.push(0x1); // 548f54: push 1
        R.push(0x6); // 548f56: push 6
        R.push((R.eax >>> 0)); // 548f58: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 548f59: call 0x7c1e30
        R.fcom(R.st[0], 5.0); R.fpop(); // 548f5e: fcomp dword ptr [0x968990]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548f64: mov ecx, dword ptr [esi + 0x61]
        R.edi = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 548f67: movsx edi, word ptr [ecx + 0xb]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548f6b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 548f6d: test ah, 0x41
        if (!R.zf) { pc = 0x548fec; continue; } // 548f70: jne 0x548fec
        pc = 0x548f72; continue;
      case 0x548f72:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548f72: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 548f78: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 548f7b: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548f81: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 548f83: test ah, 0x40
        if (!R.zf) { pc = 0x548f90; continue; } // 548f86: jne 0x548f90
        pc = 0x548f88; continue;
      case 0x548f88:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 548f88: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 548f8b: fdiv qword ptr [edx + 0x18]
        pc = 0x548f96; continue; // 548f8e: jmp 0x548f96
      case 0x548f90:
        R.fpush(6.8); // 548f90: fld qword ptr [0x968998]
        pc = 0x548f96; continue;
      case 0x548f96:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 548f96: fld dword ptr [esp + 0x10]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 548f9a: fxch st(1)
        R.st[0] = R.st[0] + 0.2; // 548f9c: fadd qword ptr [0x968918]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 548fa2: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548fa4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 548fa6: test ah, 1
        if (R.zf) { pc = 0x548fb3; continue; } // 548fa9: je 0x548fb3
        pc = 0x548fab; continue;
      case 0x548fab:
        R.edi = (R.add((R.edi >>> 0), 0x1f4, 32)) | 0; // 548fab: add edi, 0x1f4
        pc = 0x548fec; continue; // 548fb1: jmp 0x548fec
      case 0x548fb3:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 548fb3: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 548fb6: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548fbc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 548fbe: test ah, 0x40
        if (!R.zf) { pc = 0x548fcb; continue; } // 548fc1: jne 0x548fcb
        pc = 0x548fc3; continue;
      case 0x548fc3:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 548fc3: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 548fc6: fdiv qword ptr [edx + 0x18]
        pc = 0x548fd1; continue; // 548fc9: jmp 0x548fd1
      case 0x548fcb:
        R.fpush(6.8); // 548fcb: fld qword ptr [0x968998]
        pc = 0x548fd1; continue;
      case 0x548fd1:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 548fd1: fld dword ptr [esp + 0x10]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 548fd5: fxch st(1)
        R.st[0] = R.st[0] + 0.1; // 548fd7: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 548fdd: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548fdf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 548fe1: test ah, 1
        if (R.zf) { pc = 0x548fec; continue; } // 548fe4: je 0x548fec
        pc = 0x548fe6; continue;
      case 0x548fe6:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 548fe6: add edi, 0xfa
        pc = 0x548fec; continue;
      case 0x548fec:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 548fec: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548fef: test eax, eax
        if (R.zf) { pc = 0x549008; continue; } // 548ff1: je 0x549008
        pc = 0x548ff3; continue;
      case 0x548ff3:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 548ff3: cmp dword ptr [eax + 0x1c], esi
        if (R.zf) { pc = 0x549002; continue; } // 548ff6: je 0x549002
        pc = 0x548ff8; continue;
      case 0x548ff8:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 548ff8: cmp dword ptr [eax + 0x20], esi
        if (R.zf) { pc = 0x549002; continue; } // 548ffb: je 0x549002
        pc = 0x548ffd; continue;
      case 0x548ffd:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 548ffd: cmp dword ptr [eax + 0x24], esi
        if (!R.zf) { pc = 0x549008; continue; } // 549000: jne 0x549008
        pc = 0x549002; continue;
      case 0x549002:
        R.edi = (R.add((R.edi >>> 0), 0x4e2, 32)) | 0; // 549002: add edi, 0x4e2
        pc = 0x549008; continue;
      case 0x549008:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 549008: mov cl, byte ptr [ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 54900b: cmp cl, 0x14
        if (!R.zf) { pc = 0x549015; continue; } // 54900e: jne 0x549015
        pc = 0x549010; continue;
      case 0x549010:
        R.edi = (R.add((R.edi >>> 0), 0x4b, 32)) | 0; // 549010: add edi, 0x4b
        pc = 0x54901d; continue; // 549013: jmp 0x54901d
      case 0x549015:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 549015: cmp cl, 0xf
        if (R.cLE) { pc = 0x54901d; continue; } // 549018: jle 0x54901d
        pc = 0x54901a; continue;
      case 0x54901a:
        R.edi = (R.add((R.edi >>> 0), 0x32, 32)) | 0; // 54901a: add edi, 0x32
        pc = 0x54901d; continue;
      case 0x54901d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54901d: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 549020: cmp al, 0xf
        if (R.cLE) { pc = 0x54902c; continue; } // 549022: jle 0x54902c
        pc = 0x549024; continue;
      case 0x549024:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 549024: add edi, 0xfa
        pc = 0x549033; continue; // 54902a: jmp 0x549033
      case 0x54902c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 54902c: cmp al, 6
        if (!R.cL) { pc = 0x549033; continue; } // 54902e: jge 0x549033
        pc = 0x549030; continue;
      case 0x549030:
        R.edi = (R.sub((R.edi >>> 0), 0x64, 32)) | 0; // 549030: sub edi, 0x64
        pc = 0x549033; continue;
      case 0x549033:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 549033: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 549035: mov edx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 549037: add eax, edx
        R.ecx = (0x1f4) | 0; // 549039: mov ecx, 0x1f4
        R.edx = R.eax < 0 ? -1 : 0; // 54903e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54903f: idiv ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 549041: add edi, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 549043: mov dl, byte ptr [ebp + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 549046: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 549049: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54904c: dec eax
        if (R.zf) { pc = 0x549065; continue; } // 54904d: je 0x549065
        pc = 0x54904f; continue;
      case 0x54904f:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54904f: dec eax
        if (R.zf) { pc = 0x54905d; continue; } // 549050: je 0x54905d
        pc = 0x549052; continue;
      case 0x549052:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 549052: dec eax
        if (!R.zf) { pc = 0x54906b; continue; } // 549053: jne 0x54906b
        pc = 0x549055; continue;
      case 0x549055:
        R.edi = (R.add((R.edi >>> 0), 0x96, 32)) | 0; // 549055: add edi, 0x96
        pc = 0x54906b; continue; // 54905b: jmp 0x54906b
      case 0x54905d:
        R.edi = (R.add((R.edi >>> 0), 0x12c, 32)) | 0; // 54905d: add edi, 0x12c
        pc = 0x54906b; continue; // 549063: jmp 0x54906b
      case 0x549065:
        R.edi = (R.add((R.edi >>> 0), 0x2ee, 32)) | 0; // 549065: add edi, 0x2ee
        pc = 0x54906b; continue;
      case 0x54906b:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 54906b: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.ebx + 0x1a) | 0) >>> 0)) | 0; // 54906f: mov eax, dword ptr [ebx + 0x1a]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 549072: cmp eax, dword ptr [ecx + 0x53]
        if (R.zf) { pc = 0x5490b7; continue; } // 549075: je 0x5490b7
        pc = 0x549077; continue;
      case 0x549077:
        R.sub(R.m.u32(((R.esi + 0x1a) | 0) >>> 0), (R.eax >>> 0), 32); // 549077: cmp dword ptr [esi + 0x1a], eax
        if (!R.zf) { pc = 0x5490b7; continue; } // 54907a: jne 0x5490b7
        pc = 0x54907c; continue;
      case 0x54907c:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x20020, 32); // 54907c: test dword ptr [ebp + 0x45], 0x20020
        if (R.zf) { pc = 0x54908d; continue; } // 549083: je 0x54908d
        pc = 0x549085; continue;
      case 0x549085:
        R.edi = (R.add((R.edi >>> 0), 0x6d6, 32)) | 0; // 549085: add edi, 0x6d6
        pc = 0x5490b7; continue; // 54908b: jmp 0x5490b7
      case 0x54908d:
        R.edx = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 54908d: mov edx, dword ptr [ebx + 0x42]
        R.eax = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 549090: mov eax, dword ptr [ebx + 0x3e]
        R.push((R.edx >>> 0)); // 549093: push edx
        R.push((R.eax >>> 0)); // 549094: push eax
        R.ecx = (0xae2c90) | 0; // 549095: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 54909a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x15e, 32); // 54909f: cmp eax, 0x15e
        if (!R.cL) { pc = 0x5490b4; continue; } // 5490a4: jge 0x5490b4
        pc = 0x5490a6; continue;
      case 0x5490a6:
        R.sub(R.m.u8(((R.ebx + 0x18) | 0) >>> 0), 0x18, 8); // 5490a6: cmp byte ptr [ebx + 0x18], 0x18
        if (!R.cL) { pc = 0x5490b4; continue; } // 5490aa: jge 0x5490b4
        pc = 0x5490ac; continue;
      case 0x5490ac:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 5490ac: add edi, 0xfa
        pc = 0x5490b7; continue; // 5490b2: jmp 0x5490b7
      case 0x5490b4:
        R.edi = (R.add((R.edi >>> 0), 0x7d, 32)) | 0; // 5490b4: add edi, 0x7d
        pc = 0x5490b7; continue;
      case 0x5490b7:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 5490b7: cmp edi, dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x5490c5; continue; } // 5490bb: jle 0x5490c5
        pc = 0x5490bd; continue;
      case 0x5490bd:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5490bd: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5490c1: mov dword ptr [esp + 0x14], edi
        pc = 0x5490c5; continue;
      case 0x5490c5:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5490c5: mov edi, dword ptr [esp + 0x28]
        pc = 0x5490c9; continue;
      case 0x5490c9:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5490c9: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5490cd: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5490d1: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5490d4: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5490d5: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5490d9: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x548e43; continue; } // 5490dd: jne 0x548e43
        pc = 0x5490e3; continue;
      case 0x5490e3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5490e3: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.pop()) | 0; // 5490e7: pop ebp
        R.edi = (R.pop()) | 0; // 5490e8: pop edi
        R.esi = (R.pop()) | 0; // 5490e9: pop esi
        R.ebx = (R.pop()) | 0; // 5490ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5490eb: add esp, 0x10
        return R.ret(0); // 5490ee: ret 
      case 0x5490ef:
        R.edi = (R.pop()) | 0; // 5490ef: pop edi
        R.esi = (R.pop()) | 0; // 5490f0: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5490f1: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5490f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5490f4: add esp, 0x10
        return R.ret(0); // 5490f7: ret 
      default: throw new Error(`f_548da0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
