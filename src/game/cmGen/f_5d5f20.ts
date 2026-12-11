// 0x5d5f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cfb0=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=5t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5f20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d5f20:
        R.push((R.ebp >>> 0)); // 5d5f20: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 5d5f21: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 5d5f23: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5d5f26: sub esp, 0x208
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5f2c: mov al, byte ptr [0x9cd218]
        R.push((R.ebx >>> 0)); // 5d5f31: push ebx
        R.push((R.ebp >>> 0)); // 5d5f32: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5f33: xor bl, bl
        R.push((R.esi >>> 0)); // 5d5f35: push esi
        R.push((R.edi >>> 0)); // 5d5f36: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d5f37: test al, al
        if (R.zf) { pc = 0x5d5f80; continue; } // 5d5f39: je 0x5d5f80
        pc = 0x5d5f3b; continue;
      case 0x5d5f3b:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5d5f3b: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5d5f41: mov eax, dword ptr [0xae23a8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5d5f46: xor ebp, ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d5f48: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5d5f4a: cmp edx, ebp
        if (R.cLE) { pc = 0x5d5f77; continue; } // 5d5f4c: jle 0x5d5f77
        pc = 0x5d5f4e; continue;
      case 0x5d5f4e:
        R.eax = (R.add((R.eax >>> 0), 0xd0, 32)) | 0; // 5d5f4e: add eax, 0xd0
        pc = 0x5d5f53; continue;
      case 0x5d5f53:
        R.fpush(R.f64(((R.eax + -0x28) | 0))); // 5d5f53: fld qword ptr [eax - 0x28]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d5f56: inc ecx
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); // 5d5f57: fst qword ptr [eax]
        R.m.wf64(((R.eax + -0x8) | 0) >>> 0, R.st[0]); // 5d5f59: fst qword ptr [eax - 8]
        R.m.wf64(((R.eax + -0x10) | 0) >>> 0, R.st[0]); // 5d5f5c: fst qword ptr [eax - 0x10]
        R.m.wf64(((R.eax + -0x18) | 0) >>> 0, R.st[0]); // 5d5f5f: fst qword ptr [eax - 0x18]
        R.m.wf64(((R.eax + -0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d5f62: fstp qword ptr [eax - 0x20]
        R.esi = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5d5f65: mov esi, dword ptr [0xae2350]
        R.eax = (R.add((R.eax >>> 0), 0x122, 32)) | 0; // 5d5f6b: add eax, 0x122
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d5f70: movsx edx, cx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5d5f73: cmp edx, esi
        if (R.cL) { pc = 0x5d5f53; continue; } // 5d5f75: jl 0x5d5f53
        pc = 0x5d5f77; continue;
      case 0x5d5f77:
        R.m.w8(((0x9cd218) | 0) >>> 0, 0x0); // 5d5f77: mov byte ptr [0x9cd218], 0
        pc = 0x5d5f82; continue; // 5d5f7e: jmp 0x5d5f82
      case 0x5d5f80:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5d5f80: xor ebp, ebp
        pc = 0x5d5f82; continue;
      case 0x5d5f82:
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d5f82: mov esi, dword ptr [0xae2c90]
        R.ecx = (0xae2c90) | 0; // 5d5f88: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 5d5f8d: call 0x54cfb0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d5f92: movsx eax, al
        R.sub(R.m.u16(((R.eax * 2 + 0x9cd200) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5d5f95: cmp word ptr [eax*2 + 0x9cd200], si
        if (!R.zf) { pc = 0x5d619d; continue; } // 5d5f9d: jne 0x5d619d
        pc = 0x5d5fa3; continue;
      case 0x5d5fa3:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5d5fa3: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d5fa8: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5d5fab: shl ecx, 2
        R.push((R.ecx >>> 0)); // 5d5fae: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5d5faf: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 5d5fb4: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5fb6: add esp, 4
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5d5fb9: cmp edi, ebp
        if (!R.zf) { pc = 0x5d6021; continue; } // 5d5fbb: jne 0x5d6021
        pc = 0x5d5fbd; continue;
      case 0x5d5fbd:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5d5fbd: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5d5fc1: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 5d5fc8: push edx
        R.push((R.eax >>> 0)); // 5d5fc9: push eax
        R.push((R.ebp >>> 0)); // 5d5fca: push ebp
        R.push((R.ebp >>> 0)); // 5d5fcb: push ebp
        R.push(0x9cd2a4); // 5d5fcc: push 0x9cd2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5d5fd1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d5fd6: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5d5fd9: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 5d5fdd: lea edx, [esp + 0x118]
        R.push(0x156d); // 5d5fe4: push 0x156d
        R.push((R.ecx >>> 0)); // 5d5fe9: push ecx
        R.push((R.edx >>> 0)); // 5d5fea: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5d5feb: call 0x90d130
        R.push((R.eax >>> 0)); // 5d5ff0: push eax
        R.push(0x9870e8); // 5d5ff1: push 0x9870e8
        R.push(0xae24d0); // 5d5ff6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5d5ffb: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5d6000: push ebp
        R.push(0xae24d0); // 5d6001: push 0xae24d0
        R.push(0x9870e0); // 5d6006: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5d600b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5d6010: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5d6013: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 5d6019: pop edi
        R.esi = (R.pop()) | 0; // 5d601a: pop esi
        R.ebp = (R.pop()) | 0; // 5d601b: pop ebp
        R.ebx = (R.pop()) | 0; // 5d601c: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5d601d: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5d601f: pop ebp
        return R.ret(0); // 5d6020: ret 
      case 0x5d6021:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0x9cd216) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d6021: mov ax, word ptr [0x9cd216]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5d6027: cmp ax, word ptr [0xae2c90]
        if (!R.zf) { pc = 0x5d6032; continue; } // 5d602e: jne 0x5d6032
        pc = 0x5d6030; continue;
      case 0x5d6030:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5d6030: mov bl, 1
        pc = 0x5d6032; continue;
      case 0x5d6032:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5d6032: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5d6038: mov eax, dword ptr [0xae23a8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5d603d: xor esi, esi
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5d603f: cmp edx, ebp
        if (R.cLE) { pc = 0x5d6186; continue; } // 5d6041: jle 0x5d6186
        pc = 0x5d6047; continue;
      case 0x5d6047:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d6047: xor ecx, ecx
        pc = 0x5d6049; continue;
      case 0x5d6049:
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5d6049: lea ecx, [ecx + ecx*2]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d604c: test bl, bl
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 5d604e: lea ecx, [edi + ecx*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5d6051: mov dword ptr [ecx], eax
        R.fpush(R.f64(((R.eax + 0xc0) | 0))); // 5d6053: fld qword ptr [eax + 0xc0]
        R.st[0] = R.st[0] * 0.6; // 5d6059: fmul qword ptr [0x968e48]
        R.fpush(R.f64(((R.eax + 0xb8) | 0))); // 5d605f: fld qword ptr [eax + 0xb8]
        R.st[0] = R.st[0] * 0.4; // 5d6065: fmul qword ptr [0x968e00]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d606b: faddp st(1)
        R.fpush(R.f64(((R.eax + 0xb0) | 0))); // 5d606d: fld qword ptr [eax + 0xb0]
        R.st[0] = R.st[0] * 0.2; // 5d6073: fmul qword ptr [0x968918]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d6079: faddp st(1)
        R.fpush(R.f64(((R.eax + 0xc8) | 0))); // 5d607b: fld qword ptr [eax + 0xc8]
        R.st[0] = R.st[0] * 0.8; // 5d6081: fmul qword ptr [0x9689b0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d6087: faddp st(1)
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xd8) | 0)); // 5d6089: fadd qword ptr [eax + 0xd8]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xd0) | 0)); // 5d608f: fadd qword ptr [eax + 0xd0]
        R.m.wf64(((R.ecx + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 5d6095: fstp qword ptr [ecx + 4]
        if (R.zf) { pc = 0x5d616f; continue; } // 5d6098: je 0x5d616f
        pc = 0x5d609e; continue;
      case 0x5d609e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x121) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d609e: mov cl, byte ptr [eax + 0x121]
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 5d60a4: cmp cl, 0xc
        if (!R.cL) { pc = 0x5d60e4; continue; } // 5d60a7: jge 0x5d60e4
        pc = 0x5d60a9; continue;
      case 0x5d60a9:
        R.edx = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d60a9: movsx edx, word ptr [eax + 0x8e]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d60b0: movsx ecx, cl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d60b3: mov dword ptr [esp + 0x14], edx
        R.edx = (0xc) | 0; // 5d60b7: mov edx, 0xc
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d60bc: fild dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d60c0: sub edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d60c2: mov dword ptr [esp + 0x14], edx
        R.st[0] = R.st[0] * 0.05; // 5d60c6: fmul qword ptr [0x967888]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d60cc: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5d60d0: fmulp st(1)
        R.st[0] = R.st[0] * 3.0; // 5d60d2: fmul qword ptr [0x968930]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xd8) | 0)); // 5d60d8: fadd qword ptr [eax + 0xd8]
        R.m.wf64(((R.eax + 0xd8) | 0) >>> 0, R.st[0]); R.fpop(); // 5d60de: fstp qword ptr [eax + 0xd8]
        pc = 0x5d60e4; continue;
      case 0x5d60e4:
        R.ecx = (R.m.u32(((R.eax + 0xb8) | 0) >>> 0)) | 0; // 5d60e4: mov ecx, dword ptr [eax + 0xb8]
        R.edx = (R.m.u32(((R.eax + 0xbc) | 0) >>> 0)) | 0; // 5d60ea: mov edx, dword ptr [eax + 0xbc]
        R.m.w32(((R.eax + 0xb0) | 0) >>> 0, (R.ecx >>> 0)); // 5d60f0: mov dword ptr [eax + 0xb0], ecx
        R.ecx = (R.m.u32(((R.eax + 0xc0) | 0) >>> 0)) | 0; // 5d60f6: mov ecx, dword ptr [eax + 0xc0]
        R.m.w32(((R.eax + 0xb4) | 0) >>> 0, (R.edx >>> 0)); // 5d60fc: mov dword ptr [eax + 0xb4], edx
        R.edx = (R.m.u32(((R.eax + 0xc4) | 0) >>> 0)) | 0; // 5d6102: mov edx, dword ptr [eax + 0xc4]
        R.m.w32(((R.eax + 0xb8) | 0) >>> 0, (R.ecx >>> 0)); // 5d6108: mov dword ptr [eax + 0xb8], ecx
        R.ecx = (R.m.u32(((R.eax + 0xc8) | 0) >>> 0)) | 0; // 5d610e: mov ecx, dword ptr [eax + 0xc8]
        R.m.w32(((R.eax + 0xbc) | 0) >>> 0, (R.edx >>> 0)); // 5d6114: mov dword ptr [eax + 0xbc], edx
        R.edx = (R.m.u32(((R.eax + 0xcc) | 0) >>> 0)) | 0; // 5d611a: mov edx, dword ptr [eax + 0xcc]
        R.m.w32(((R.eax + 0xc0) | 0) >>> 0, (R.ecx >>> 0)); // 5d6120: mov dword ptr [eax + 0xc0], ecx
        R.ecx = (R.m.u32(((R.eax + 0xd0) | 0) >>> 0)) | 0; // 5d6126: mov ecx, dword ptr [eax + 0xd0]
        R.m.w32(((R.eax + 0xc4) | 0) >>> 0, (R.edx >>> 0)); // 5d612c: mov dword ptr [eax + 0xc4], edx
        R.edx = (R.m.u32(((R.eax + 0xd4) | 0) >>> 0)) | 0; // 5d6132: mov edx, dword ptr [eax + 0xd4]
        R.m.w32(((R.eax + 0xc8) | 0) >>> 0, (R.ecx >>> 0)); // 5d6138: mov dword ptr [eax + 0xc8], ecx
        R.ecx = (R.m.u32(((R.eax + 0xd8) | 0) >>> 0)) | 0; // 5d613e: mov ecx, dword ptr [eax + 0xd8]
        R.m.w32(((R.eax + 0xcc) | 0) >>> 0, (R.edx >>> 0)); // 5d6144: mov dword ptr [eax + 0xcc], edx
        R.edx = (R.m.u32(((R.eax + 0xdc) | 0) >>> 0)) | 0; // 5d614a: mov edx, dword ptr [eax + 0xdc]
        R.m.w32(((R.eax + 0xd0) | 0) >>> 0, (R.ecx >>> 0)); // 5d6150: mov dword ptr [eax + 0xd0], ecx
        R.m.w32(((R.eax + 0xd8) | 0) >>> 0, (R.ebp >>> 0)); // 5d6156: mov dword ptr [eax + 0xd8], ebp
        R.m.w32(((R.eax + 0xd4) | 0) >>> 0, (R.edx >>> 0)); // 5d615c: mov dword ptr [eax + 0xd4], edx
        R.m.w32(((R.eax + 0xdc) | 0) >>> 0, (R.ebp >>> 0)); // 5d6162: mov dword ptr [eax + 0xdc], ebp
        R.m.w8(((R.eax + 0x121) | 0) >>> 0, 0x0); // 5d6168: mov byte ptr [eax + 0x121], 0
        pc = 0x5d616f; continue;
      case 0x5d616f:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5d616f: mov edx, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5d6175: inc esi
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6176: movsx ecx, si
        R.eax = (R.add((R.eax >>> 0), 0x122, 32)) | 0; // 5d6179: add eax, 0x122
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5d617e: cmp ecx, edx
        if (R.cL) { pc = 0x5d6049; continue; } // 5d6180: jl 0x5d6049
        pc = 0x5d6186; continue;
      case 0x5d6186:
        R.push(0x4afba0); // 5d6186: push 0x4afba0
        R.push(0xc); // 5d618b: push 0xc
        R.push((R.edx >>> 0)); // 5d618d: push edx
        R.push((R.edi >>> 0)); // 5d618e: push edi
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 5d618f: call 0x945333
        R.push((R.edi >>> 0)); // 5d6194: push edi
        R.call(0x9452ca, { n: 5, thisEcx: true, calleeClean: false }); // 5d6195: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d619a: add esp, 0x14
        pc = 0x5d619d; continue;
      case 0x5d619d:
        R.edi = (R.pop()) | 0; // 5d619d: pop edi
        R.esi = (R.pop()) | 0; // 5d619e: pop esi
        R.ebp = (R.pop()) | 0; // 5d619f: pop ebp
        R.ebx = (R.pop()) | 0; // 5d61a0: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5d61a1: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5d61a3: pop ebp
        return R.ret(0); // 5d61a4: ret 
      default: throw new Error(`f_5d5f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
