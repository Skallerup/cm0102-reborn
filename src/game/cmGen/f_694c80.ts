// 0x694c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5986b0=0t, 5a0590=1tc, 6a3770=2tc, 84abe0=1tc, 869aa0=3tc, 896c60=4tc, 8c4950=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_694c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x694c80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x694c80:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 694c80: sub esp, 8
        R.push((R.ebx >>> 0)); // 694c83: push ebx
        R.push((R.ebp >>> 0)); // 694c84: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 694c85: mov ebp, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 694c89: push esi
        R.push((R.edi >>> 0)); // 694c8a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 694c8b: mov edi, ecx
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 694c8d: mov ebx, dword ptr [ebp]
        R.push(0x1); // 694c90: push 1
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694c92: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 694c94: push ebp
        R.eax = (((R.ebx + R.ebx * 8) | 0)) | 0; // 694c95: lea eax, [ebx + ebx*8]
        R.esi = (((R.ebx + R.eax * 8) | 0)) | 0; // 694c98: lea esi, [ebx + eax*8]
        R.eax = (((R.esi + R.ecx + 0x2) | 0)) | 0; // 694c9b: lea eax, [esi + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 694c9f: mov cl, byte ptr [esi + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 694ca3: or cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 694ca6: mov byte ptr [eax], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 694ca8: mov ecx, edi
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 694caa: call 0x6a3770
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694caf: mov edx, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 694cb1: mov cl, byte ptr [esi + edx + 2]
        R.eax = (((R.esi + R.edx + 0x2) | 0)) | 0; // 694cb5: lea eax, [esi + edx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 694cb9: or cl, 1
        R.edx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 694cbc: lea edx, [ebx + ebx*8]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 694cbf: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 694cc1: mov eax, dword ptr [0xde1f54]
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 694cc6: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 694ccc: mov eax, dword ptr [ecx + 0xdc]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, 0x2); // 694cd2: mov byte ptr [eax + edx + 4], 2
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 694cd7: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 694cdd: mov ecx, dword ptr [ebp + 0x53]
        R.edx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 694ce0: mov edx, dword ptr [eax + 0x1a]
        R.ebx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 694ce3: mov ebx, dword ptr [eax + 0x69]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 694ce6: cmp ecx, edx
        if (!R.zf) { pc = 0x694d4d; continue; } // 694ce8: jne 0x694d4d
        pc = 0x694cea; continue;
      case 0x694cea:
        R.eax = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 694cea: movsx eax, word ptr [ebx + 0xa]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 694cee: movsx edx, word ptr [ebp + 0x80]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 694cf5: sub edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 694cf7: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 694cfb: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694cff: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 694d03: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 694d09: fiadd dword ptr [esp + 0x10]
        R.ftol(); // 694d0d: call 0x945640
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694d12: mov word ptr [ebx + 0xa], ax
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 694d16: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d1c: movsx ecx, word ptr [ebp + 0x80]
        R.ebx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 694d23: mov ebx, dword ptr [eax + 0x69]
        R.eax = (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d26: movsx eax, word ptr [ebx + 8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 694d2a: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 694d2c: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 694d30: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694d34: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 694d38: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 694d3e: fiadd dword ptr [esp + 0x10]
        R.ftol(); // 694d42: call 0x945640
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694d47: mov word ptr [ebx + 8], ax
        pc = 0x694d7f; continue; // 694d4b: jmp 0x694d7f
      case 0x694d4d:
        R.edx = (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d4d: movsx edx, word ptr [ebx + 0xc]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d51: movsx eax, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d58: movsx ecx, word ptr [ebx + 0xa]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 694d5c: sub eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 694d5e: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694d62: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 694d66: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] * 0.1; // 694d6a: fmul qword ptr [0x967880]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694d70: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 694d74: faddp st(1)
        R.ftol(); // 694d76: call 0x945640
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694d7b: mov word ptr [ebx + 0xa], ax
        pc = 0x694d7f; continue;
      case 0x694d7f:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 694d7f: mov edx, dword ptr [ebp + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 694d85: mov eax, dword ptr [edx + 0x69]
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 694d88: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 694d8c: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694d90: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 694d94: fst dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 694d98: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694d9e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 694da0: test ah, 0x40
        if (R.zf) { pc = 0x694dcd; continue; } // 694da3: je 0x694dcd
        pc = 0x694da5; continue;
      case 0x694da5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 694da5: mov ax, word ptr [ebp + 0x80]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 694dac: test ax, ax
        if (R.zf) { pc = 0x694dc3; continue; } // 694daf: je 0x694dc3
        pc = 0x694db1; continue;
      case 0x694db1:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 694db1: movsx eax, ax
        R.edx = R.eax < 0 ? -1 : 0; // 694db4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 694db5: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 694db7: sar eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 694db9: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694dbd: fild dword ptr [esp + 0x1c]
        pc = 0x694df8; continue; // 694dc1: jmp 0x694df8
      case 0x694dc3:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x459c4000); // 694dc3: mov dword ptr [esp + 0x1c], 0x459c4000
        pc = 0x694dfc; continue; // 694dcb: jmp 0x694dfc
      case 0x694dcd:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 694dcd: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 500.0); R.fpop(); // 694dd1: fcomp dword ptr [0x96d1a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694dd7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 694dd9: test ah, 1
        if (R.zf) { pc = 0x694dfc; continue; } // 694ddc: je 0x694dfc
        pc = 0x694dde; continue;
      case 0x694dde:
        R.push(0x3e8); // 694dde: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694de3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694de8: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 694deb: add eax, 0x1f4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 694df0: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694df4: fild dword ptr [esp + 0x1c]
        pc = 0x694df8; continue;
      case 0x694df8:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 694df8: fstp dword ptr [esp + 0x1c]
        pc = 0x694dfc; continue;
      case 0x694dfc:
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 694dfc: movsx edx, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 694e03: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 694e07: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); // 694e0b: fcom dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694e11: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 694e13: test ah, 0x40
        if (R.zf) { pc = 0x694e20; continue; } // 694e16: je 0x694e20
        pc = 0x694e18; continue;
      case 0x694e18:
        R.fpop(); // 694e18: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 694e1a: fld dword ptr [esp + 0x1c]
        pc = 0x694e49; continue; // 694e1e: jmp 0x694e49
      case 0x694e20:
        R.fcom(R.st[0], 500.0); // 694e20: fcom dword ptr [0x96d1a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694e26: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 694e28: test ah, 1
        if (R.zf) { pc = 0x694e49; continue; } // 694e2b: je 0x694e49
        pc = 0x694e2d; continue;
      case 0x694e2d:
        R.push(0x2ee); // 694e2d: push 0x2ee
        R.fpop(); // 694e32: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694e34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694e39: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 694e3c: add eax, 0xfa
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 694e41: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 694e45: fild dword ptr [esp + 0x10]
        pc = 0x694e49; continue;
      case 0x694e49:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 694e49: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.st[1]; // 694e4d: fdiv st(1)
        R.st[0] = R.st[0] * 7500.0; // 694e4f: fmul dword ptr [0x96d1a4]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 694e55: fstp dword ptr [esp + 0x1c]
        R.fpop(); // 694e59: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 694e5b: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 694e5f: fcomp dword ptr [0x96d1b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694e65: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 694e67: test ah, 0x41
        if (!R.zf) { pc = 0x694e76; continue; } // 694e6a: jne 0x694e76
        pc = 0x694e6c; continue;
      case 0x694e6c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x461c4000); // 694e6c: mov dword ptr [esp + 0x1c], 0x461c4000
        pc = 0x694e8f; continue; // 694e74: jmp 0x694e8f
      case 0x694e76:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 694e76: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 6500.0); R.fpop(); // 694e7a: fcomp dword ptr [0x96d1ac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 694e80: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 694e82: test ah, 1
        if (R.zf) { pc = 0x694e8f; continue; } // 694e85: je 0x694e8f
        pc = 0x694e87; continue;
      case 0x694e87:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x45cb2000); // 694e87: mov dword ptr [esp + 0x1c], 0x45cb2000
        pc = 0x694e8f; continue;
      case 0x694e8f:
        R.push(0x1f4); // 694e8f: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694e94: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 694e99: mov dword ptr [esp + 0x14], eax
        R.push(0x1f4); // 694e9d: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 694ea2: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x24) | 0)); // 694ea6: fadd dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 694eaa: fstp dword ptr [esp + 0x1c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694eae: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 694eb3: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 694eb7: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 694eba: fild dword ptr [esp + 0x10]
        R.st[0] = R.f32(((R.esp + 0x14) | 0)) - R.st[0]; // 694ebe: fsubr dword ptr [esp + 0x14]
        R.ftol(); // 694ec2: call 0x945640
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694ec7: mov ecx, dword ptr [edi]
        R.m.w16(((R.esi + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694ec9: mov word ptr [esi + ecx + 6], ax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694ece: mov edx, dword ptr [edi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 694ed0: mov ax, word ptr [esi + edx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x186a, 16); // 694ed5: cmp ax, 0x186a
        if (!R.cL) { pc = 0x694ef6; continue; } // 694ed9: jge 0x694ef6
        pc = 0x694edb; continue;
      case 0x694edb:
        R.push(0x4e2); // 694edb: push 0x4e2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694ee0: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694ee5: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694ee7: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x186a, 32)) | 0; // 694eea: add eax, 0x186a
        R.m.w16(((R.esi + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694eef: mov word ptr [esi + ecx + 6], ax
        pc = 0x694f17; continue; // 694ef4: jmp 0x694f17
      case 0x694ef6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x251c, 16); // 694ef6: cmp ax, 0x251c
        if (R.cLE) { pc = 0x694f17; continue; } // 694efa: jle 0x694f17
        pc = 0x694efc; continue;
      case 0x694efc:
        R.push(0x1f4); // 694efc: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f01: call 0x90cfc0
        R.edx = (0x2710) | 0; // 694f06: mov edx, 0x2710
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694f0b: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 694f0e: sub edx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694f10: mov eax, dword ptr [edi]
        R.m.w16(((R.esi + R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 694f12: mov word ptr [esi + eax + 6], dx
        pc = 0x694f17; continue;
      case 0x694f17:
        R.push(0x1f4); // 694f17: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f1c: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694f21: mov ecx, dword ptr [edi]
        R.push(0x1f4); // 694f23: push 0x1f4
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 694f28: mov bx, word ptr [esi + ecx + 6]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 694f2d: sub bx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f30: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694f35: mov edx, dword ptr [edi]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 694f37: add ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 694f39: add esp, 8
        R.m.w16(((R.esi + R.edx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 694f3c: mov word ptr [esi + edx + 8], bx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694f41: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.eax + 0x8) | 0)) | 0; // 694f43: lea ecx, [esi + eax + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 694f47: mov ax, word ptr [esi + eax + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x186a, 16); // 694f4c: cmp ax, 0x186a
        if (!R.cL) { pc = 0x694f6d; continue; } // 694f50: jge 0x694f6d
        pc = 0x694f52; continue;
      case 0x694f52:
        R.push(0x4e2); // 694f52: push 0x4e2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f57: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694f5c: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694f5e: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x186a, 32)) | 0; // 694f61: add eax, 0x186a
        R.m.w16(((R.esi + R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694f66: mov word ptr [esi + ecx + 8], ax
        pc = 0x694f78; continue; // 694f6b: jmp 0x694f78
      case 0x694f6d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 694f6d: cmp ax, 0x2710
        if (R.cLE) { pc = 0x694f78; continue; } // 694f71: jle 0x694f78
        pc = 0x694f73; continue;
      case 0x694f73:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 694f73: mov word ptr [ecx], 0x2710
        pc = 0x694f78; continue;
      case 0x694f78:
        R.push(0x1f4); // 694f78: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f7d: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 694f82: mov dword ptr [esp + 0x18], eax
        R.push(0x1f4); // 694f86: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 694f8b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x24) | 0)); // 694f8f: fadd dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 694f93: fstp dword ptr [esp + 0x18]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694f97: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 694f9c: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 694fa0: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 694fa3: fild dword ptr [esp + 0x14]
        R.st[0] = R.f32(((R.esp + 0x10) | 0)) - R.st[0]; // 694fa7: fsubr dword ptr [esp + 0x10]
        R.ftol(); // 694fab: call 0x945640
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694fb0: mov edx, dword ptr [edi]
        R.m.w16(((R.esi + R.edx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694fb2: mov word ptr [esi + edx + 0xa], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694fb7: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.eax + 0xa) | 0)) | 0; // 694fb9: lea ecx, [esi + eax + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 694fbd: mov ax, word ptr [esi + eax + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 694fc2: cmp ax, 0x1482
        if (!R.cL) { pc = 0x694fe3; continue; } // 694fc6: jge 0x694fe3
        pc = 0x694fc8; continue;
      case 0x694fc8:
        R.push(0xfa); // 694fc8: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694fcd: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 694fd2: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 694fd4: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1482, 32)) | 0; // 694fd7: add eax, 0x1482
        R.m.w16(((R.esi + R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 694fdc: mov word ptr [esi + ecx + 0xa], ax
        pc = 0x694fee; continue; // 694fe1: jmp 0x694fee
      case 0x694fe3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 694fe3: cmp ax, 0x2710
        if (R.cLE) { pc = 0x694fee; continue; } // 694fe7: jle 0x694fee
        pc = 0x694fe9; continue;
      case 0x694fe9:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 694fe9: mov word ptr [ecx], 0x2710
        pc = 0x694fee; continue;
      case 0x694fee:
        R.push(0x1f4); // 694fee: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 694ff3: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 694ff8: mov dword ptr [esp + 0x18], eax
        R.push(0x1f4); // 694ffc: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 695001: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x24) | 0)); // 695005: fadd dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 695009: fstp dword ptr [esp + 0x1c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69500d: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 695012: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 695016: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 695019: fild dword ptr [esp + 0x1c]
        R.st[0] = R.f32(((R.esp + 0x14) | 0)) - R.st[0]; // 69501d: fsubr dword ptr [esp + 0x14]
        R.ftol(); // 695021: call 0x945640
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695026: mov edx, dword ptr [edi]
        R.m.w16(((R.esi + R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 695028: mov word ptr [esi + edx + 0xc], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69502d: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.eax + 0xc) | 0)) | 0; // 69502f: lea ecx, [esi + eax + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695033: mov ax, word ptr [esi + eax + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 695038: cmp ax, 0x1676
        if (!R.cL) { pc = 0x695059; continue; } // 69503c: jge 0x695059
        pc = 0x69503e; continue;
      case 0x69503e:
        R.push(0xfa); // 69503e: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 695043: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695048: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69504a: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1676, 32)) | 0; // 69504d: add eax, 0x1676
        R.m.w16(((R.esi + R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 695052: mov word ptr [esi + ecx + 0xc], ax
        pc = 0x695064; continue; // 695057: jmp 0x695064
      case 0x695059:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 695059: cmp ax, 0x2710
        if (R.cLE) { pc = 0x695064; continue; } // 69505d: jle 0x695064
        pc = 0x69505f; continue;
      case 0x69505f:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 69505f: mov word ptr [ecx], 0x2710
        pc = 0x695064; continue;
      case 0x695064:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695064: mov edx, dword ptr [edi]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 695066: xor ebx, ebx
        R.push(0x1); // 695068: push 1
        R.push((R.ebp >>> 0)); // 69506a: push ebp
        R.m.w16(((R.esi + R.edx + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 69506b: mov word ptr [esi + edx + 0x10], bx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695070: mov eax, dword ptr [edi]
        R.m.w16(((R.esi + R.eax + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 695072: mov word ptr [esi + eax + 0x12], bx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695077: mov ecx, dword ptr [edi]
        R.m.w16(((R.esi + R.ecx + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 695079: mov word ptr [esi + ecx + 0x14], bx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69507e: mov edx, dword ptr [edi]
        R.m.w16(((R.esi + R.edx + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 695080: mov word ptr [esi + edx + 0x16], bx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695085: mov eax, dword ptr [edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695087: mov dl, byte ptr [esi + eax + 2]
        R.eax = (((R.esi + R.eax + 0x2) | 0)) | 0; // 69508b: lea eax, [esi + eax + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 69508f: and dl, 0xf7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 695092: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695094: mov ecx, dword ptr [edi]
        R.eax = (((R.esi + R.ecx + 0x2) | 0)) | 0; // 695096: lea eax, [esi + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69509a: mov cl, byte ptr [esi + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 69509e: and cl, 0xfb
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6950a1: mov byte ptr [eax], cl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950a3: mov edx, dword ptr [edi]
        R.eax = (((R.esi + R.edx + 0x2) | 0)) | 0; // 6950a5: lea eax, [esi + edx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6950a9: mov dl, byte ptr [esi + edx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 6950ad: and dl, 0xfd
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6950b0: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950b2: mov eax, dword ptr [edi]
        R.m.w32(((R.esi + R.eax + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 6950b4: mov dword ptr [esi + eax + 0x38], ebx
        R.m.w32(((R.esi + R.eax + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 6950b8: mov dword ptr [esi + eax + 0x3c], ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950bc: mov ecx, dword ptr [edi]
        R.m.w8(((R.esi + R.ecx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6950be: mov byte ptr [esi + ecx + 4], bl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950c2: mov edx, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6950c4: mov cl, byte ptr [esi + edx + 3]
        R.eax = (((R.esi + R.edx + 0x3) | 0)) | 0; // 6950c8: lea eax, [esi + edx + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 6950cc: and cl, 0xe1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6950cf: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950d1: mov eax, dword ptr [edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6950d3: mov dl, byte ptr [esi + eax + 2]
        R.eax = (((R.esi + R.eax + 0x2) | 0)) | 0; // 6950d7: lea eax, [esi + eax + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 6950db: and dl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6950de: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950e0: mov ecx, dword ptr [edi]
        R.m.w32(((R.esi + R.ecx + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6950e2: mov dword ptr [esi + ecx + 0x28], ebx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950e6: mov edx, dword ptr [edi]
        R.m.w8(((R.esi + R.edx + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6950e8: mov byte ptr [esi + edx + 5], bl
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950ec: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6950ee: mov cl, byte ptr [esi + eax + 3]
        R.eax = (((R.esi + R.eax + 0x3) | 0)) | 0; // 6950f2: lea eax, [esi + eax + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6950f6: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6950f9: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6950fb: mov ecx, dword ptr [edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6950fd: mov dl, byte ptr [esi + ecx + 0x40]
        R.esi = (((R.esi + R.ecx + 0x40) | 0)) | 0; // 695101: lea esi, [esi + ecx + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 695105: and dl, 7
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 695108: mov byte ptr [esi], dl
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 69510a: mov edx, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 695110: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 695116: push edx
        R.call(0x869aa0, { n: 3, thisEcx: true, calleeClean: true }); // 695117: call 0x869aa0
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 69511c: mov ecx, dword ptr [ebp + 0xcf]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 695122: mov eax, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 695127: add eax, -0x10
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 69512a: cmp dword ptr [ecx], eax
        if (R.cL) { pc = 0x69517f; continue; } // 69512c: jl 0x69517f
        pc = 0x69512e; continue;
      case 0x69512e:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 69512e: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 695134: push ebp
        R.call(0x8c4950, { n: 1, thisEcx: true, calleeClean: true }); // 695135: call 0x8c4950
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 69513a: mov edx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 695140: push ebp
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 695141: mov ecx, dword ptr [edx + 0x856]
        R.call(0x84abe0, { n: 1, thisEcx: true, calleeClean: true }); // 695147: call 0x84abe0
        R.esi = (((R.ebp + 0xd7) | 0)) | 0; // 69514c: lea esi, [ebp + 0xd7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 695152: mov dword ptr [esp + 0x1c], 0x32
        pc = 0x69515a; continue;
      case 0x69515a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69515a: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 69515c: cmp eax, ebx
        if (R.zf) { pc = 0x695171; continue; } // 69515e: je 0x695171
        pc = 0x695160; continue;
      case 0x695160:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 695160: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 695166: push 1
        R.push(0x1); // 695168: push 1
        R.push((R.eax >>> 0)); // 69516a: push eax
        R.push((R.ebp >>> 0)); // 69516b: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 69516c: call 0x896c60
        pc = 0x695171; continue;
      case 0x695171:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 695171: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 695175: add esi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 695178: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 695179: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x69515a; continue; } // 69517d: jne 0x69515a
        pc = 0x69517f; continue;
      case 0x69517f:
        R.push((R.ebp >>> 0)); // 69517f: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 695180: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695185: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695188: test eax, eax
        if (!R.zf) { pc = 0x6951be; continue; } // 69518a: jne 0x6951be
        pc = 0x69518c; continue;
      case 0x69518c:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 69518c: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebp >>> 0)); // 695192: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 695193: call 0x5a0590
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 695198: cmp eax, ebx
        if (R.zf) { pc = 0x6951be; continue; } // 69519a: je 0x6951be
        pc = 0x69519c; continue;
      case 0x69519c:
        R.ecx = ((R.eax >>> 0)) | 0; // 69519c: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 69519e: call 0x5986b0
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6951a3: mov ebp, dword ptr [ebp]
        R.ecx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 6951a6: lea ecx, [ebp + ebp*8]
        R.edx = (((R.ebp + R.ecx * 8) | 0)) | 0; // 6951aa: lea edx, [ebp + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6951ae: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 6951b0: pop edi
        R.esi = (R.pop()) | 0; // 6951b1: pop esi
        R.ebp = (R.pop()) | 0; // 6951b2: pop ebp
        R.m.w8(((R.edx + R.ecx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6951b3: mov byte ptr [edx + ecx + 1], al
        R.ebx = (R.pop()) | 0; // 6951b7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6951b8: add esp, 8
        return R.ret(1); // 6951bb: ret 4
      case 0x6951be:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6951be: mov ebp, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6951c1: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 6951c3: pop edi
        R.esi = (R.pop()) | 0; // 6951c4: pop esi
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 6951c5: lea edx, [ebp + ebp*8]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 6951c9: lea eax, [ebp + edx*8]
        R.ebp = (R.pop()) | 0; // 6951cd: pop ebp
        R.m.w8(((R.eax + R.ecx + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6951ce: mov byte ptr [eax + ecx + 1], bl
        R.ebx = (R.pop()) | 0; // 6951d2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6951d3: add esp, 8
        return R.ret(1); // 6951d6: ret 4
      default: throw new Error(`f_694c80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
