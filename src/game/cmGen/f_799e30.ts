// 0x799e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=0, 53b3d0=2, 53d900=1, 53d940=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_799e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x799e30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x799e30:
        R.esp = (R.sub((R.esp >>> 0), 0x254, 32)) | 0; // 799e30: sub esp, 0x254
        R.push((R.ebx >>> 0)); // 799e36: push ebx
        R.push((R.ebp >>> 0)); // 799e37: push ebp
        R.push((R.edi >>> 0)); // 799e38: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 799e39: mov edi, ecx
        R.push(0x18); // 799e3b: push 0x18
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 799e3d: mov byte ptr [esp + 0x13], 0
        R.m.w16(((R.edi + 0xf2) | 0) >>> 0, 0x6); // 799e42: mov word ptr [edi + 0xf2], 6
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 799e4b: xor bl, bl
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 799e4d: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 799e52: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799e54: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 799e57: cmp eax, ebp
        R.m.w32(((R.edi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 799e59: mov dword ptr [edi + 0xee], eax
        if (!R.zf) { pc = 0x799ec9; continue; } // 799e5f: jne 0x799ec9
        pc = 0x799e61; continue;
      case 0x799e61:
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 799e61: lea eax, [esp + 0x60]
        R.ecx = (((R.esp + 0x160) | 0)) | 0; // 799e65: lea ecx, [esp + 0x160]
        R.push((R.eax >>> 0)); // 799e6c: push eax
        R.push((R.ecx >>> 0)); // 799e6d: push ecx
        R.push((R.ebp >>> 0)); // 799e6e: push ebp
        R.push((R.ebp >>> 0)); // 799e6f: push ebp
        R.push(0xa6a0ec); // 799e70: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 799e75: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 799e7a: add esp, 0x14
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 799e7d: lea edx, [esp + 0x60]
        R.eax = (((R.esp + 0x160) | 0)) | 0; // 799e81: lea eax, [esp + 0x160]
        R.push(0x39e); // 799e88: push 0x39e
        R.push((R.edx >>> 0)); // 799e8d: push edx
        R.push((R.eax >>> 0)); // 799e8e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 799e8f: call 0x90d130
        R.push((R.eax >>> 0)); // 799e94: push eax
        R.push(0x9870e8); // 799e95: push 0x9870e8
        R.push(0xae24d0); // 799e9a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 799e9f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 799ea4: push ebp
        R.push(0xae24d0); // 799ea5: push 0xae24d0
        R.push(0x9870e0); // 799eaa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 799eaf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 799eb4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 799eb7: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799ebd: xor eax, eax
        R.edi = (R.pop()) | 0; // 799ebf: pop edi
        R.ebp = (R.pop()) | 0; // 799ec0: pop ebp
        R.ebx = (R.pop()) | 0; // 799ec1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 799ec2: add esp, 0x254
        return R.ret(0); // 799ec8: ret 
      case 0x799ec9:
        R.sub(R.m.u32(((0xae2350) | 0) >>> 0), (R.ebp >>> 0), 32); // 799ec9: cmp dword ptr [0xae2350], ebp
        if (R.cLE) { pc = 0x799f90; continue; } // 799ecf: jle 0x799f90
        pc = 0x799ed5; continue;
      case 0x799ed5:
        R.push((R.esi >>> 0)); // 799ed5: push esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799ed6: xor eax, eax
        pc = 0x799ed8; continue;
      case 0x799ed8:
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799ed8: mov ecx, dword ptr [0xae23a8]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 799ede: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 799ee1: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 799ee4: add esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 799ee6: shl esi, 1
        R.edx = (((R.esi + R.ecx) | 0)) | 0; // 799ee8: lea edx, [esi + ecx]
        R.ecx = (R.m.u32(((R.esi + R.ecx + 0x71) | 0) >>> 0)) | 0; // 799eeb: mov ecx, dword ptr [esi + ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 799eef: test ecx, ecx
        if (R.zf) { pc = 0x799f7d; continue; } // 799ef1: je 0x799f7d
        pc = 0x799ef7; continue;
      case 0x799ef7:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 799ef7: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 799ef9: cmp ecx, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x799f7d; continue; } // 799eff: jne 0x799f7d
        pc = 0x799f01; continue;
      case 0x799f01:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 799f01: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x799f7d; continue; } // 799f07: je 0x799f7d
        pc = 0x799f09; continue;
      case 0x799f09:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3f4) | 0) >>> 0), 32); // 799f09: cmp eax, dword ptr [0x9cf3f4]
        if (R.zf) { pc = 0x799f7d; continue; } // 799f0f: je 0x799f7d
        pc = 0x799f11; continue;
      case 0x799f11:
        R.push((R.edx >>> 0)); // 799f11: push edx
        R.call(0x53d900, { n: 1, thisEcx: false, calleeClean: false }); // 799f12: call 0x53d900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799f17: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 799f1a: test eax, eax
        if (R.zf) { pc = 0x799f49; continue; } // 799f1c: je 0x799f49
        pc = 0x799f1e; continue;
      case 0x799f1e:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0xa, 8); // 799f1e: cmp byte ptr [esp + 0x13], 0xa
        if (!R.cL) { pc = 0x799f49; continue; } // 799f23: jge 0x799f49
        pc = 0x799f25; continue;
      case 0x799f25:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799f25: mov edx, dword ptr [0xae23a8]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 799f2b: add esi, edx
        R.push((R.esi >>> 0)); // 799f2d: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 799f2e: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 799f33: mov cl, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799f37: add esp, 4
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 799f3a: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 799f3d: inc cl
        R.m.w32(((R.esp + R.edx * 4 + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 799f3f: mov dword ptr [esp + edx*4 + 0x3c], eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 799f43: mov byte ptr [esp + 0x13], cl
        pc = 0x799f7d; continue; // 799f47: jmp 0x799f7d
      case 0x799f49:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799f49: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 799f4e: lea ecx, [esi + eax]
        R.push((R.ecx >>> 0)); // 799f51: push ecx
        R.call(0x53d940, { n: 1, thisEcx: false, calleeClean: false }); // 799f52: call 0x53d940
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799f57: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 799f5a: test eax, eax
        if (R.zf) { pc = 0x799f7d; continue; } // 799f5c: je 0x799f7d
        pc = 0x799f5e; continue;
      case 0x799f5e:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 799f5e: cmp bl, 0xa
        if (!R.cL) { pc = 0x799f7d; continue; } // 799f61: jge 0x799f7d
        pc = 0x799f63; continue;
      case 0x799f63:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799f63: mov edx, dword ptr [0xae23a8]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 799f69: add esi, edx
        R.push((R.esi >>> 0)); // 799f6b: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 799f6c: call 0x53b3d0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 799f71: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799f74: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 799f77: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 799f79: mov dword ptr [esp + ecx*4 + 0x14], eax
        pc = 0x799f7d; continue;
      case 0x799f7d:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 799f7d: mov ecx, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 799f83: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 799f84: movsx eax, bp
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 799f87: cmp eax, ecx
        if (R.cL) { pc = 0x799ed8; continue; } // 799f89: jl 0x799ed8
        pc = 0x799f8f; continue;
      case 0x799f8f:
        R.esi = (R.pop()) | 0; // 799f8f: pop esi
        pc = 0x799f90; continue;
      case 0x799f90:
        R.push(0x2); // 799f90: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 799f92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799f97: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 799f9a: test eax, eax
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 799f9c: mov eax, dword ptr [0x9cf224]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 799fa1: lea edx, [eax + eax*8]
        if (R.zf) { pc = 0x799feb; continue; } // 799fa4: je 0x799feb
        pc = 0x799fa6; continue;
      case 0x799fa6:
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 799fa6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 799fa9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799fab: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 799fb0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 799fb3: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 799fb4: call 0x53b3d0
        R.edx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 799fb9: mov edx, dword ptr [edi + 0xee]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 799fbf: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((0x9cf3f4) | 0) >>> 0)) | 0; // 799fc1: mov eax, dword ptr [0x9cf3f4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799fc6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 799fcc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 799fcf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 799fd2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 799fd4: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 799fd7: push eax
        R.call(0x53b3d0, { n: 2, thisEcx: false, calleeClean: false }); // 799fd8: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 799fdd: mov ecx, dword ptr [edi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 799fe3: add esp, 8
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 799fe6: mov dword ptr [ecx + 0xc], eax
        pc = 0x79a02e; continue; // 799fe9: jmp 0x79a02e
      case 0x799feb:
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 799feb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 799fee: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 799ff0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 799ff5: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 799ff8: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 799ff9: call 0x53b3d0
        R.edx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 799ffe: mov edx, dword ptr [edi + 0xee]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 79a004: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((0x9cf3f4) | 0) >>> 0)) | 0; // 79a007: mov eax, dword ptr [0x9cf3f4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79a00c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 79a012: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 79a015: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79a018: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 79a01a: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 79a01d: push eax
        R.call(0x53b3d0, { n: 2, thisEcx: false, calleeClean: false }); // 79a01e: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a023: mov ecx, dword ptr [edi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79a029: add esp, 8
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 79a02c: mov dword ptr [ecx], eax
        pc = 0x79a02e; continue;
      case 0x79a02e:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79a02e: movsx dx, byte ptr [esp + 0xf]
        R.push(0x2); // 79a034: push 2
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 79a036: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 79a03a: push edx
        R.push((R.eax >>> 0)); // 79a03b: push eax
        R.call(0x4afbd0, { n: 0, thisEcx: false, calleeClean: false }); // 79a03c: call 0x4afbd0
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79a041: movsx cx, bl
        R.push(0x2); // 79a045: push 2
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 79a047: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 79a04b: push ecx
        R.push((R.edx >>> 0)); // 79a04c: push edx
        R.call(0x4afbd0, { n: 0, thisEcx: false, calleeClean: false }); // 79a04d: call 0x4afbd0
        R.push(0x2); // 79a052: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79a054: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 79a059: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79a05c: test eax, eax
        if (R.zf) { pc = 0x79a07c; continue; } // 79a05e: je 0x79a07c
        pc = 0x79a060; continue;
      case 0x79a060:
        R.eax = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a060: mov eax, dword ptr [edi + 0xee]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 79a066: mov ecx, dword ptr [esp + 0x38]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 79a06a: mov dword ptr [eax + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a06d: mov edx, dword ptr [edi + 0xee]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 79a073: mov eax, dword ptr [esp + 0x3c]
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 79a077: mov dword ptr [edx + 0x10], eax
        pc = 0x79a096; continue; // 79a07a: jmp 0x79a096
      case 0x79a07c:
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a07c: mov ecx, dword ptr [edi + 0xee]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 79a082: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 79a086: mov dword ptr [ecx + 0x10], edx
        R.eax = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a089: mov eax, dword ptr [edi + 0xee]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 79a08f: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 79a093: mov dword ptr [eax + 4], ecx
        pc = 0x79a096; continue;
      case 0x79a096:
        R.push(0x2); // 79a096: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79a098: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79a09d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79a0a0: test eax, eax
        if (R.zf) { pc = 0x79a0cd; continue; } // 79a0a2: je 0x79a0cd
        pc = 0x79a0a4; continue;
      case 0x79a0a4:
        R.edx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a0a4: mov edx, dword ptr [edi + 0xee]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79a0aa: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79a0ae: mov dword ptr [edx + 8], eax
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a0b1: mov ecx, dword ptr [edi + 0xee]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79a0b7: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 79a0bb: pop edi
        R.ebp = (R.pop()) | 0; // 79a0bc: pop ebp
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 79a0bd: mov dword ptr [ecx + 0x14], edx
        R.eax = (0x1) | 0; // 79a0c0: mov eax, 1
        R.ebx = (R.pop()) | 0; // 79a0c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 79a0c6: add esp, 0x254
        return R.ret(0); // 79a0cc: ret 
      case 0x79a0cd:
        R.eax = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a0cd: mov eax, dword ptr [edi + 0xee]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79a0d3: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 79a0d7: mov dword ptr [eax + 0x14], ecx
        R.edx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 79a0da: mov edx, dword ptr [edi + 0xee]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79a0e0: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 79a0e4: pop edi
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79a0e5: mov dword ptr [edx + 8], eax
        R.ebp = (R.pop()) | 0; // 79a0e8: pop ebp
        R.eax = (0x1) | 0; // 79a0e9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 79a0ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 79a0ef: add esp, 0x254
        return R.ret(0); // 79a0f5: ret 
      default: throw new Error(`f_799e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
