// 0x452da0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547790=2, 5477d0=2, 547d30=2, 547d60=2, 7c3920=2c, 7e4920=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_452da0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x452da0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x452da0:
        R.push((R.ebp >>> 0)); // 452da0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 452da1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 452da3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 452da6: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 452da9: push ebx
        R.push((R.esi >>> 0)); // 452daa: push esi
        R.push((R.edi >>> 0)); // 452dab: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 452dac: mov edi, dword ptr [ebp + 8]
        R.edx = ((R.ecx >>> 0)) | 0; // 452daf: mov edx, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x33333333); // 452db1: mov dword ptr [esp + 0x28], 0x33333333
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 452db9: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 452dbb: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fe33333); // 452dbf: mov dword ptr [esp + 0x2c], 0x3fe33333
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 452dc7: mov dword ptr [esp + 0x10], 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452dcf: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 452dd2: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0xc08f4000); // 452dda: mov dword ptr [esp + 0x34], 0xc08f4000
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 452de2: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 452de5: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 452de7: sub ecx, eax
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 452de9: mov eax, dword ptr [edx + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + R.ecx * 2 + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 452dec: movsx ax, byte ptr [eax + ecx*2 + 0x10]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 452df2: test ax, ax
        if (!R.zf) { pc = 0x452e11; continue; } // 452df5: jne 0x452e11
        pc = 0x452df7; continue;
      case 0x452df7:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xbb8, 16); // 452df7: cmp word ptr [edi + 0x80], 0xbb8
        if (!R.cL) { pc = 0x452e11; continue; } // 452e00: jge 0x452e11
        pc = 0x452e02; continue;
      case 0x452e02:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452e02: xor eax, eax
        R.edi = (R.pop()) | 0; // 452e04: pop edi
        R.esi = (R.pop()) | 0; // 452e05: pop esi
        R.ebx = (R.pop()) | 0; // 452e06: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 452e07: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 452e09: pop ebp
        return R.ret(2); // 452e0a: ret 8
      case 0x452e0d:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 452e0d: mov edx, dword ptr [esp + 0x18]
        pc = 0x452e11; continue;
      case 0x452e11:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 452e11: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452e15: test eax, eax
        if (!R.zf) { pc = 0x452fb7; continue; } // 452e17: jne 0x452fb7
        pc = 0x452e1d; continue;
      case 0x452e1d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 452e1d: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 452e1f: mov edx, dword ptr [edx + 0x1c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452e22: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 452e25: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 452e28: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 452e2a: sub ecx, eax
        R.eax = (((R.m.u8(((R.edx + R.ecx * 2 + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 452e2c: movsx eax, byte ptr [edx + ecx*2 + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 452e31: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 452e35: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 452e39: fmul qword ptr [esp + 0x28]
        R.ftol(); // 452e3d: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 452e42: mov dword ptr [esp + 0x1c], eax
        R.ebx = (((R.edi + 0xd7) | 0)) | 0; // 452e46: lea ebx, [edi + 0xd7]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 452e4c: mov dword ptr [esp + 0x14], 0x32
        pc = 0x452e54; continue;
      case 0x452e54:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 452e54: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 452e56: test esi, esi
        if (R.zf) { pc = 0x452f7a; continue; } // 452e58: je 0x452f7a
        pc = 0x452e5e; continue;
      case 0x452e5e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 452e5e: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 452e60: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 452e65: cmp ecx, eax
        if (!R.cL) { pc = 0x452f7a; continue; } // 452e67: jge 0x452f7a
        pc = 0x452e6d; continue;
      case 0x452e6d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 452e6d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452e70: test eax, eax
        if (R.zf) { pc = 0x452f7a; continue; } // 452e72: je 0x452f7a
        pc = 0x452e78; continue;
      case 0x452e78:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 452e78: cmp dword ptr [esi + 0x39], edi
        if (!R.zf) { pc = 0x452f7a; continue; } // 452e7b: jne 0x452f7a
        pc = 0x452e81; continue;
      case 0x452e81:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 452e81: mov ecx, dword ptr [0xb74350]
        R.push(0x6); // 452e87: push 6
        R.push((R.eax >>> 0)); // 452e89: push eax
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 452e8a: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452e8f: test eax, eax
        if (R.zf) { pc = 0x452f7a; continue; } // 452e91: je 0x452f7a
        pc = 0x452e97; continue;
      case 0x452e97:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 452e97: mov cl, byte ptr [eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 452e99: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 452e9c: mov dl, cl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 452e9e: cmp dx, word ptr [esp + 0x1c]
        if (R.cL) { pc = 0x452f7a; continue; } // 452ea3: jl 0x452f7a
        pc = 0x452ea9; continue;
      case 0x452ea9:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 452ea9: test cl, cl
        if (R.zf) { pc = 0x452f7a; continue; } // 452eab: je 0x452f7a
        pc = 0x452eb1; continue;
      case 0x452eb1:
        R.edx = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 452eb1: movsx edx, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 452eb5: mov dword ptr [esp + 0x20], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 452eb9: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 452ebf: fild dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 452ec3: mov dword ptr [esp + 0x20], ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 452ec7: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 452ec9: fild dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 452ecd: mov cl, byte ptr [eax + 2]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 452ed0: xor edx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 452ed2: mov dword ptr [esp + 0x20], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 452ed6: mov dl, byte ptr [eax + 6]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 452ed9: fdivp st(1)
        R.push((R.edi >>> 0)); // 452edb: push edi
        R.push((R.esi >>> 0)); // 452edc: push esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 452edd: fild dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 452ee1: mov dword ptr [esp + 0x28], edx
        R.st[0] = R.st[0] * 0.025; // 452ee5: fmul qword ptr [0x967878]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 452eeb: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 452eed: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.016666666666666666; // 452ef1: fmul qword ptr [0x968958]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 452ef7: faddp st(1)
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 452ef9: fstp qword ptr [esp + 0x28]
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 452efd: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452f02: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452f05: test eax, eax
        if (R.zf) { pc = 0x452f15; continue; } // 452f07: je 0x452f15
        pc = 0x452f09; continue;
      case 0x452f09:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 452f09: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.2; // 452f0d: fadd qword ptr [0x968918]
        pc = 0x452f2d; continue; // 452f13: jmp 0x452f2d
      case 0x452f15:
        R.push((R.edi >>> 0)); // 452f15: push edi
        R.push((R.esi >>> 0)); // 452f16: push esi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 452f17: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452f1c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452f1f: test eax, eax
        if (R.zf) { pc = 0x452f31; continue; } // 452f21: je 0x452f31
        pc = 0x452f23; continue;
      case 0x452f23:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 452f23: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] - 2.0; // 452f27: fsub qword ptr [0x968950]
        pc = 0x452f2d; continue;
      case 0x452f2d:
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 452f2d: fstp qword ptr [esp + 0x20]
        pc = 0x452f31; continue;
      case 0x452f31:
        R.push((R.edi >>> 0)); // 452f31: push edi
        R.push((R.esi >>> 0)); // 452f32: push esi
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 452f33: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452f38: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452f3b: test eax, eax
        if (R.zf) { pc = 0x452f4b; continue; } // 452f3d: je 0x452f4b
        pc = 0x452f3f; continue;
      case 0x452f3f:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 452f3f: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.2; // 452f43: fadd qword ptr [0x968918]
        pc = 0x452f63; continue; // 452f49: jmp 0x452f63
      case 0x452f4b:
        R.push((R.edi >>> 0)); // 452f4b: push edi
        R.push((R.esi >>> 0)); // 452f4c: push esi
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 452f4d: call 0x547d30
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 452f52: fld qword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452f56: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452f59: test eax, eax
        if (R.zf) { pc = 0x452f63; continue; } // 452f5b: je 0x452f63
        pc = 0x452f5d; continue;
      case 0x452f5d:
        R.st[0] = R.st[0] - 1.5; // 452f5d: fsub qword ptr [0x968940]
        pc = 0x452f63; continue;
      case 0x452f63:
        R.fcom(R.st[0], R.f64(((R.esp + 0x30) | 0))); // 452f63: fcom qword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 452f67: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 452f69: test ah, 0x41
        if (!R.zf) { pc = 0x452f78; continue; } // 452f6c: jne 0x452f78
        pc = 0x452f6e; continue;
      case 0x452f6e:
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 452f6e: fstp qword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 452f72: mov dword ptr [esp + 0x10], esi
        pc = 0x452f7a; continue; // 452f76: jmp 0x452f7a
      case 0x452f78:
        R.fpop(); // 452f78: fstp st(0)
        pc = 0x452f7a; continue;
      case 0x452f7a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 452f7a: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 452f7e: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 452f81: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 452f82: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x452e54; continue; } // 452f86: jne 0x452e54
        pc = 0x452f8c; continue;
      case 0x452f8c:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 452f8c: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] - 0.1; // 452f90: fsub qword ptr [0x967880]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 452f96: fst qword ptr [esp + 0x28]
        R.fcom(R.st[0], 0.2); R.fpop(); // 452f9a: fcomp qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 452fa0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 452fa2: test ah, 0x41
        if (R.zf) { pc = 0x452e0d; continue; } // 452fa5: je 0x452e0d
        pc = 0x452fab; continue;
      case 0x452fab:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 452fab: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452faf: test eax, eax
        if (R.zf) { pc = 0x452e02; continue; } // 452fb1: je 0x452e02
        pc = 0x452fb7; continue;
      case 0x452fb7:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 452fb7: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 452fba: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x371, 32)) | 0; // 452fbe: add eax, 0x371
        R.push((R.eax >>> 0)); // 452fc3: push eax
        R.push((R.ecx >>> 0)); // 452fc4: push ecx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 452fc5: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452fca: add esp, 8
        R.eax = (0x1) | 0; // 452fcd: mov eax, 1
        R.edi = (R.pop()) | 0; // 452fd2: pop edi
        R.esi = (R.pop()) | 0; // 452fd3: pop esi
        R.ebx = (R.pop()) | 0; // 452fd4: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 452fd5: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 452fd7: pop ebp
        return R.ret(2); // 452fd8: ret 8
      default: throw new Error(`f_452da0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
