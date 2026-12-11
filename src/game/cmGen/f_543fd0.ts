// 0x543fd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_543fd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x543fd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x543fd0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 543fd0: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 543fd4: sub esp, 0x204
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 543fda: test edx, edx
        if (R.zf) { pc = 0x544248; continue; } // 543fdc: je 0x544248
        pc = 0x543fe2; continue;
      case 0x543fe2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 543fe2: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 543fe9: cmp cl, 1
        if (R.cL) { pc = 0x544248; continue; } // 543fec: jl 0x544248
        pc = 0x543ff2; continue;
      case 0x543ff2:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 543ff2: cmp cl, 0xc
        if (!R.cLE) { pc = 0x544248; continue; } // 543ff5: jg 0x544248
        pc = 0x543ffb; continue;
      case 0x543ffb:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 543ffb: mov eax, dword ptr [esp + 0x20c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544002: test eax, eax
        if (!R.zf) { pc = 0x54403b; continue; } // 544004: jne 0x54403b
        pc = 0x544006; continue;
      case 0x544006:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 544006: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 54400a: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 544011: push eax
        R.push((R.ecx >>> 0)); // 544012: push ecx
        R.push(0x0); // 544013: push 0
        R.push(0x0); // 544015: push 0
        R.push(0x9b5ac8); // 544017: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54401c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544021: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 544024: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 544028: lea eax, [esp + 0x104]
        R.push(0x4a89); // 54402f: push 0x4a89
        R.push((R.edx >>> 0)); // 544034: push edx
        R.push((R.eax >>> 0)); // 544035: push eax
        pc = 0x544278; continue; // 544036: jmp 0x544278
      case 0x54403b:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54403b: movsx ecx, cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 54403e: dec ecx
        R.sub((R.ecx >>> 0), 0xb, 32); // 54403f: cmp ecx, 0xb
        if (!R.cBE) { pc = 0x544216; continue; } // 544042: ja 0x544216
        pc = 0x544048; continue;
      case 0x544048:
        pc = [0x54404f, 0x544059, 0x5440ec, 0x544144, 0x54414e, 0x54416a, 0x544186, 0x544190, 0x5441af, 0x5441ce, 0x5441ed, 0x54420c][R.ecx >>> 0]; continue; // 544048: jmp dword ptr [ecx*4 + 0x5442b4]
      case 0x54404f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54404f: mov al, byte ptr [edx + 0x56]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 544052: add esp, 0x204
        return R.ret(0); // 544058: ret 
      case 0x544059:
        R.ecx = (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 544059: movsx ecx, byte ptr [eax + 0x11]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 54405d: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 544061: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544065: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 544069: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 54406d: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 54406f: fild dword ptr [esp]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 544073: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 544075: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 54407b: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 544081: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 544083: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 544085: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 54408b: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 54408d: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 54408f: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 544095: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 54409b: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5440a1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5440a3: test ah, 0x41
        if (!R.zf) { pc = 0x5440b7; continue; } // 5440a6: jne 0x5440b7
        pc = 0x5440a8; continue;
      case 0x5440a8:
        R.fpush(R.st[0]); // 5440a8: fld st(0)
        R.fcom(R.st[0], 20.0); R.fpop(); // 5440aa: fcomp qword ptr [0x968ea8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5440b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5440b2: test ah, 1
        if (R.zf) { pc = 0x5440d8; continue; } // 5440b5: je 0x5440d8
        pc = 0x5440b7; continue;
      case 0x5440b7:
        R.fcom(R.st[0], 1.0); // 5440b7: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5440bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5440bf: test ah, 0x41
        if (R.zf) { pc = 0x5440e0; continue; } // 5440c2: je 0x5440e0
        pc = 0x5440c4; continue;
      case 0x5440c4:
        R.fpop(); // 5440c4: fstp st(0)
        R.fpush(1.0); // 5440c6: fld qword ptr [0x967890]
        R.ftol(); // 5440cc: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5440d1: add esp, 0x204
        return R.ret(0); // 5440d7: ret 
      case 0x5440d8:
        R.fpop(); // 5440d8: fstp st(0)
        R.fpush(20.0); // 5440da: fld qword ptr [0x968ea8]
        pc = 0x5440e0; continue;
      case 0x5440e0:
        R.ftol(); // 5440e0: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5440e5: add esp, 0x204
        return R.ret(0); // 5440eb: ret 
      case 0x5440ec:
        R.ecx = (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 5440ec: movsx ecx, byte ptr [eax + 0x10]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5440f0: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 5440f4: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5440f8: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 5440fc: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 544100: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544102: fild dword ptr [esp]
        pc = 0x544106; continue;
      case 0x544106:
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 544106: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 544108: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 10.0; // 54410e: fadd qword ptr [0x9688b0]
        R.fpush(R.st[0]); // 544114: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 544116: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 544118: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 54411e: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 544120: faddp st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 544122: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.5; // 544128: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 54412e: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 544134: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 544136: test ah, 0x41
        if (!R.zf) { pc = 0x5440b7; continue; } // 544139: jne 0x5440b7
        pc = 0x54413f; continue;
      case 0x54413f:
        pc = 0x5440a8; continue; // 54413f: jmp 0x5440a8
      case 0x544144:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544144: mov al, byte ptr [edx + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 544147: add esp, 0x204
        return R.ret(0); // 54414d: ret 
      case 0x54414e:
        R.ecx = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 54414e: movsx ecx, byte ptr [eax + 0x17]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 544152: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 544156: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 54415a: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 54415e: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 544162: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544164: fild dword ptr [esp]
        pc = 0x544106; continue; // 544168: jmp 0x544106
      case 0x54416a:
        R.ecx = (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 54416a: movsx ecx, byte ptr [eax + 0x18]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 54416e: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 544172: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544176: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 54417a: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 54417e: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544180: fild dword ptr [esp]
        pc = 0x544106; continue; // 544184: jmp 0x544106
      case 0x544186:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544186: mov al, byte ptr [eax + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 544189: add esp, 0x204
        return R.ret(0); // 54418f: ret 
      case 0x544190:
        R.ecx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 544190: movsx ecx, byte ptr [eax + 0x19]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 544194: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 544198: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 54419c: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 5441a0: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5441a4: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441a6: fild dword ptr [esp]
        pc = 0x544106; continue; // 5441aa: jmp 0x544106
      case 0x5441af:
        R.ecx = (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5441af: movsx ecx, byte ptr [eax + 0x1b]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5441b3: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 5441b7: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441bb: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 5441bf: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5441c3: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441c5: fild dword ptr [esp]
        pc = 0x544106; continue; // 5441c9: jmp 0x544106
      case 0x5441ce:
        R.ecx = (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5441ce: movsx ecx, byte ptr [eax + 0x1e]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5441d2: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 5441d6: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441da: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 5441de: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 5441e2: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441e4: fild dword ptr [esp]
        pc = 0x544106; continue; // 5441e8: jmp 0x544106
      case 0x5441ed:
        R.ecx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 5441ed: movsx ecx, byte ptr [eax + 0x21]
        R.edx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5441f1: movsx edx, word ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 5441f5: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 5441f9: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 5441fd: mov dword ptr [esp], edx
        R.st[0] = R.st[0] + R.st[0]; // 544201: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 544203: fild dword ptr [esp]
        pc = 0x544106; continue; // 544207: jmp 0x544106
      case 0x54420c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54420c: mov al, byte ptr [eax + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 54420f: add esp, 0x204
        return R.ret(0); // 544215: ret 
      case 0x544216:
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 544216: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 54421d: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 544221: push eax
        R.push((R.ecx >>> 0)); // 544222: push ecx
        R.push(0x0); // 544223: push 0
        R.push(0x0); // 544225: push 0
        R.push(0x9b5ac8); // 544227: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54422c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544231: add esp, 0x14
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 544234: lea edx, [esp + 0x104]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 54423b: lea eax, [esp + 4]
        R.push(0x4aa9); // 54423f: push 0x4aa9
        R.push((R.edx >>> 0)); // 544244: push edx
        R.push((R.eax >>> 0)); // 544245: push eax
        pc = 0x544278; continue; // 544246: jmp 0x544278
      case 0x544248:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 544248: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 54424f: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 544253: push ecx
        R.push((R.edx >>> 0)); // 544254: push edx
        R.push(0x0); // 544255: push 0
        R.push(0x0); // 544257: push 0
        R.push(0x9b5ac8); // 544259: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54425e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544263: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 544266: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 54426d: lea ecx, [esp + 4]
        R.push(0x4a82); // 544271: push 0x4a82
        R.push((R.eax >>> 0)); // 544276: push eax
        R.push((R.ecx >>> 0)); // 544277: push ecx
        pc = 0x544278; continue;
      case 0x544278:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 544278: call 0x90d130
        R.push((R.eax >>> 0)); // 54427d: push eax
        R.push(0x9870e8); // 54427e: push 0x9870e8
        R.push(0xae24d0); // 544283: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 544288: call 0x944c9f
        R.push(0x0); // 54428d: push 0
        R.push(0xae24d0); // 54428f: push 0xae24d0
        R.push(0x9870e0); // 544294: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 544299: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54429e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5442a1: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5442ab: or al, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5442ad: add esp, 0x204
        return R.ret(0); // 5442b3: ret 
      default: throw new Error(`f_543fd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
