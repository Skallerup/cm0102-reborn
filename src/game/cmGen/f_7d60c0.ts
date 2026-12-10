// 0x7d60c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 43f460=1tc, 441c10=5, 53b900=1, 53e140=7, 54a650=3tc, 54cfb0=0t, 5e8290=9, 669630=4, 66f4e0=3, 8cc030=6tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945333=4, 9464f0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7d60c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7d60c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7d60c0:
        R.push(0xffffffff); // 7d60c0: push -1
        R.push(0x95fcf6); // 7d60c2: push 0x95fcf6
        R.eax = (0) | 0; // 7d60c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7d60cd: push eax
        /* fs */ // 7d60ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8e4, 32)) | 0; // 7d60d5: sub esp, 0x8e4
        R.eax = (R.m.u32(((R.esp + 0x8f4) | 0) >>> 0)) | 0; // 7d60db: mov eax, dword ptr [esp + 0x8f4]
        R.push((R.ebx >>> 0)); // 7d60e2: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7d60e3: xor ebx, ebx
        R.push((R.eax >>> 0)); // 7d60e5: push eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 7d60e6: mov dword ptr [esp + 0xc], ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7d60ea: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7d60ef: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d60f2: test eax, eax
        if (R.zf) { pc = 0x7d610e; continue; } // 7d60f4: je 0x7d610e
        pc = 0x7d60f6; continue;
      case 0x7d60f6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d60f6: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7d60f8: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x8e4) | 0) >>> 0)) | 0; // 7d60f9: mov ecx, dword ptr [esp + 0x8e4]
        /* fs */ // 7d6100: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x8f0, 32)) | 0; // 7d6107: add esp, 0x8f0
        return R.ret(0); // 7d610d: ret 
      case 0x7d610e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xb74362) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7d610e: mov cx, word ptr [0xb74362]
        R.push((R.ebp >>> 0)); // 7d6115: push ebp
        R.push((R.esi >>> 0)); // 7d6116: push esi
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7d6117: lea edx, [esp + 0x14]
        R.push((R.edi >>> 0)); // 7d611b: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7d611c: mov word ptr [esp + 0x1c], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xb7435a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7d6121: mov cx, word ptr [0xb7435a]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7d6128: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 7d612c: push edx
        R.push((R.eax >>> 0)); // 7d612d: push eax
        R.push((R.ecx >>> 0)); // 7d612e: push ecx
        R.ecx = (0xb74358) | 0; // 7d612f: mov ecx, 0xb74358
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 7d6134: call 0x54cfb0
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7d6139: mov edx, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 7d613d: push eax
        R.push((R.edx >>> 0)); // 7d613e: push edx
        R.ecx = (0xb74360) | 0; // 7d613f: mov ecx, 0xb74360
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 7d6144: call 0x54cfb0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7d6149: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 7d614f: push eax
        R.call(0x8cc030, { n: 6, thisEcx: true, calleeClean: true }); // 7d6150: call 0x8cc030
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7d6155: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7d6159: xor edi, edi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7d615b: cmp ecx, ebx
        if (R.cLE) { pc = 0x7d61e4; continue; } // 7d615d: jle 0x7d61e4
        pc = 0x7d6163; continue;
      case 0x7d6163:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d6163: mov ebp, dword ptr [esp + 0x14]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7d6167: xor esi, esi
        pc = 0x7d6169; continue;
      case 0x7d6169:
        R.edx = (R.m.u32(((R.esp + 0x904) | 0) >>> 0)) | 0; // 7d6169: mov edx, dword ptr [esp + 0x904]
        R.eax = (((R.esi + R.ebp) | 0)) | 0; // 7d6170: lea eax, [esi + ebp]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7d6173: mov edx, dword ptr [edx]
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.edx >>> 0), 32); // 7d6175: cmp dword ptr [eax + 0x10], edx
        if (R.zf) { pc = 0x7d61da; continue; } // 7d6178: je 0x7d61da
        pc = 0x7d617a; continue;
      case 0x7d617a:
        R.sub(R.m.u32(((R.eax + 0x14) | 0) >>> 0), (R.edx >>> 0), 32); // 7d617a: cmp dword ptr [eax + 0x14], edx
        if (R.zf) { pc = 0x7d61da; continue; } // 7d617d: je 0x7d61da
        pc = 0x7d617f; continue;
      case 0x7d617f:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7d617f: dec ecx
        R.esi = (R.sub((R.esi >>> 0), 0x25, 32)) | 0; // 7d6180: sub esi, 0x25
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6183: add ebp, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7d6185: mov dword ptr [esp + 0x18], ecx
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7d6189: lea edx, [ecx + ecx*8]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d618c: dec edi
        R.ecx = (((R.ebp + R.edx * 4) | 0)) | 0; // 7d618d: lea ecx, [ebp + edx*4]
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7d6191: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.add((R.ecx >>> 0), 0x1d, 32)) | 0; // 7d6195: add ecx, 0x1d
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 7d6198: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ecx + -0x19) | 0) >>> 0)) | 0; // 7d619a: mov edx, dword ptr [ecx - 0x19]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7d619d: mov dword ptr [eax + 4], edx
        R.edx = (R.m.u32(((R.ecx + -0x15) | 0) >>> 0)) | 0; // 7d61a0: mov edx, dword ptr [ecx - 0x15]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7d61a3: mov dword ptr [eax + 8], edx
        R.edx = (R.m.u32(((R.ecx + -0x11) | 0) >>> 0)) | 0; // 7d61a6: mov edx, dword ptr [ecx - 0x11]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7d61a9: mov dword ptr [eax + 0xc], edx
        R.edx = (R.m.u32(((R.ecx + -0xd) | 0) >>> 0)) | 0; // 7d61ac: mov edx, dword ptr [ecx - 0xd]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7d61af: mov dword ptr [eax + 0x10], edx
        R.edx = (R.m.u32(((R.ecx + -0x9) | 0) >>> 0)) | 0; // 7d61b2: mov edx, dword ptr [ecx - 9]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7d61b5: mov dword ptr [eax + 0x14], edx
        R.edx = (R.m.u32(((R.ecx + -0x5) | 0) >>> 0)) | 0; // 7d61b8: mov edx, dword ptr [ecx - 5]
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7d61bb: mov dword ptr [eax + 0x18], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d61be: mov dl, byte ptr [ecx - 1]
        R.push((R.ecx >>> 0)); // 7d61c1: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7d61c2: lea ecx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 7d61c6: push ecx
        R.ecx = (((R.eax + 0x1d) | 0)) | 0; // 7d61c7: lea ecx, [eax + 0x1d]
        R.m.w8(((R.eax + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7d61ca: mov byte ptr [eax + 0x1c], dl
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7d61cd: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d61d2: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7d61d6: mov ecx, dword ptr [esp + 0x18]
        pc = 0x7d61da; continue;
      case 0x7d61da:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7d61da: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x25, 32)) | 0; // 7d61db: add esi, 0x25
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 7d61de: cmp edi, ecx
        if (R.cL) { pc = 0x7d6169; continue; } // 7d61e0: jl 0x7d6169
        pc = 0x7d61e2; continue;
      case 0x7d61e2:
        pc = 0x7d61e8; continue; // 7d61e2: jmp 0x7d61e8
      case 0x7d61e4:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d61e4: mov ebp, dword ptr [esp + 0x14]
        pc = 0x7d61e8; continue;
      case 0x7d61e8:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7d61e8: cmp ecx, ebx
        if (R.zf) { pc = 0x7d61fd; continue; } // 7d61ea: je 0x7d61fd
        pc = 0x7d61ec; continue;
      case 0x7d61ec:
        R.push(0x7da130); // 7d61ec: push 0x7da130
        R.push(0x25); // 7d61f1: push 0x25
        R.push((R.ecx >>> 0)); // 7d61f3: push ecx
        R.push((R.ebp >>> 0)); // 7d61f4: push ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7d61f5: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7d61fa: add esp, 0x10
        pc = 0x7d61fd; continue;
      case 0x7d61fd:
        R.edi = (R.m.u32(((R.esp + 0x904) | 0) >>> 0)) | 0; // 7d61fd: mov edi, dword ptr [esp + 0x904]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb74362) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7d6204: mov ax, word ptr [0xb74362]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7d620a: lea edx, [esp + 0x2c]
        R.push(0xc8); // 7d620e: push 0xc8
        R.push((R.edx >>> 0)); // 7d6213: push edx
        R.push((R.edi >>> 0)); // 7d6214: push edi
        R.push((R.eax >>> 0)); // 7d6215: push eax
        R.call(0x669630, { n: 4, thisEcx: false, calleeClean: false }); // 7d6216: call 0x669630
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7d621b: add esp, 0x10
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d621e: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 7d6222: push ecx
        R.push(0xa78c90); // 7d6223: push 0xa78c90
        R.push(0xb74368); // 7d6228: push 0xb74368
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7d622d: call 0x66f4e0
        R.esi = (R.m.u32(((R.esp + 0x918) | 0) >>> 0)) | 0; // 7d6232: mov esi, dword ptr [esp + 0x918]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d6239: add esp, 0xc
        R.push(0xa78950); // 7d623c: push 0xa78950
        R.push((R.esi >>> 0)); // 7d6241: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6242: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6247: add esp, 8
        R.push(0x99cae4); // 7d624a: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d624f: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6250: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6255: add esp, 8
        R.push(0xb74368); // 7d6258: push 0xb74368
        R.push((R.esi >>> 0)); // 7d625d: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d625e: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6263: add esp, 8
        R.push(0x99cae4); // 7d6266: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d626b: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d626c: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6271: add esp, 8
        R.push(0xa78950); // 7d6274: push 0xa78950
        R.push((R.esi >>> 0)); // 7d6279: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d627a: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d627f: add esp, 8
        R.push(0x99cae4); // 7d6282: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d6287: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6288: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d628d: add esp, 8
        R.push(0x99cae4); // 7d6290: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d6295: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6296: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d629b: add esp, 8
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 7d629e: mov byte ptr [esp + 0x13], 1
        pc = 0x7d62a3; continue;
      case 0x7d62a3:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x1, 8); // 7d62a3: cmp byte ptr [esp + 0x13], 1
        if (!R.zf) { pc = 0x7d62b1; continue; } // 7d62a8: jne 0x7d62b1
        pc = 0x7d62aa; continue;
      case 0x7d62aa:
        R.push(0xa78c4c); // 7d62aa: push 0xa78c4c
        pc = 0x7d62b6; continue; // 7d62af: jmp 0x7d62b6
      case 0x7d62b1:
        R.push(0xa78c08); // 7d62b1: push 0xa78c08
        pc = 0x7d62b6; continue;
      case 0x7d62b6:
        R.push(0xb74368); // 7d62b6: push 0xb74368
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7d62bb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d62c0: add esp, 8
        R.push(0xb74368); // 7d62c3: push 0xb74368
        R.push((R.esi >>> 0)); // 7d62c8: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d62c9: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d62ce: add esp, 8
        R.push(0x99cae4); // 7d62d1: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d62d6: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d62d7: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d62dc: add esp, 8
        R.push(0xa78bc0); // 7d62df: push 0xa78bc0
        R.push((R.esi >>> 0)); // 7d62e4: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d62e5: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d62ea: add esp, 8
        R.push(0x99cae4); // 7d62ed: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d62f2: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d62f3: call 0x9464f0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7d62f8: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d62fc: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d62ff: xor eax, eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7d6301: cmp ecx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 7d6303: mov dword ptr [esp + 0x20], ebx
        if (R.cLE) { pc = 0x7d6935; continue; } // 7d6307: jle 0x7d6935
        pc = 0x7d630d; continue;
      case 0x7d630d:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7d630d: xor ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 7d630f: mov dword ptr [esp + 0x1c], ebp
        pc = 0x7d6313; continue;
      case 0x7d6313:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d6313: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d6317: mov cl, byte ptr [esp + 0x13]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 7d631b: add ebp, edx
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7d631d: cmp cl, 1
        if (!R.zf) { pc = 0x7d6331; continue; } // 7d6320: jne 0x7d6331
        pc = 0x7d6322; continue;
      case 0x7d6322:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 7d6322: mov ecx, dword ptr [ebp + 0x10]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7d6325: mov edx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7d6327: cmp ecx, edx
        if (!R.zf) { pc = 0x7d6911; continue; } // 7d6329: jne 0x7d6911
        pc = 0x7d632f; continue;
      case 0x7d632f:
        pc = 0x7d6343; continue; // 7d632f: jmp 0x7d6343
      case 0x7d6331:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 7d6331: cmp cl, 2
        if (!R.zf) { pc = 0x7d6343; continue; } // 7d6334: jne 0x7d6343
        pc = 0x7d6336; continue;
      case 0x7d6336:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7d6336: mov edx, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7d6339: mov ecx, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7d633b: cmp edx, ecx
        if (!R.zf) { pc = 0x7d6911; continue; } // 7d633d: jne 0x7d6911
        pc = 0x7d6343; continue;
      case 0x7d6343:
        R.push(0xff); // 7d6343: push 0xff
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 7d6348: lea eax, [esp + 0x30]
        R.push(0xc8); // 7d634c: push 0xc8
        R.push((R.eax >>> 0)); // 7d6351: push eax
        R.ecx = (((R.ebp + 0x1d) | 0)) | 0; // 7d6352: lea ecx, [ebp + 0x1d]
        R.m.w8(((0xb74368) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6355: mov byte ptr [0xb74368], bl
        R.call(0x54a650, { n: 3, thisEcx: true, calleeClean: true }); // 7d635b: call 0x54a650
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d6360: lea ecx, [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7d6364: test ecx, ecx
        if (R.zf) { pc = 0x7d639a; continue; } // 7d6366: je 0x7d639a
        pc = 0x7d6368; continue;
      case 0x7d6368:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d6368: lea edi, [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d636c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d636f: xor eax, eax
        R.str('repne scasb'); // 7d6371: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6373: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7d6375: dec ecx
        R.sub((R.ecx >>> 0), 0x8, 32); // 7d6376: cmp ecx, 8
        if (!R.cf) { pc = 0x7d6390; continue; } // 7d6379: jae 0x7d6390
        pc = 0x7d637b; continue;
      case 0x7d637b:
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, 0x20); // 7d637b: mov byte ptr [esp + ecx + 0x2c], 0x20
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7d6380: inc ecx
        R.sub((R.ecx >>> 0), 0x8, 32); // 7d6381: cmp ecx, 8
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6384: mov byte ptr [esp + ecx + 0x2c], bl
        if (R.cf) { pc = 0x7d637b; continue; } // 7d6388: jb 0x7d637b
        pc = 0x7d638a; continue;
      case 0x7d638a:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d638a: lea edi, [esp + 0x2c]
        pc = 0x7d63fe; continue; // 7d638e: jmp 0x7d63fe
      case 0x7d6390:
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6390: mov byte ptr [esp + 0x34], bl
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d6394: lea edi, [esp + 0x2c]
        pc = 0x7d63fe; continue; // 7d6398: jmp 0x7d63fe
      case 0x7d639a:
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 7d639a: lea edx, [esp + 0xf4]
        R.eax = (((R.esp + 0x2f4) | 0)) | 0; // 7d63a1: lea eax, [esp + 0x2f4]
        R.push((R.edx >>> 0)); // 7d63a8: push edx
        R.push((R.eax >>> 0)); // 7d63a9: push eax
        R.push((R.ebx >>> 0)); // 7d63aa: push ebx
        R.push((R.ebx >>> 0)); // 7d63ab: push ebx
        R.push(0xa78a50); // 7d63ac: push 0xa78a50
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7d63b1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d63b6: add esp, 0x14
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 7d63b9: lea ecx, [esp + 0xf4]
        R.edx = (((R.esp + 0x2f4) | 0)) | 0; // 7d63c0: lea edx, [esp + 0x2f4]
        R.push(0x640); // 7d63c7: push 0x640
        R.push((R.ecx >>> 0)); // 7d63cc: push ecx
        R.push((R.edx >>> 0)); // 7d63cd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7d63ce: call 0x90d130
        R.push((R.eax >>> 0)); // 7d63d3: push eax
        R.push(0x9870e8); // 7d63d4: push 0x9870e8
        R.push(0xae24d0); // 7d63d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7d63de: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7d63e3: push ebx
        R.push(0xae24d0); // 7d63e4: push 0xae24d0
        R.push(0x9870e0); // 7d63e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7d63ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7d63f3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7d63f6: mov dword ptr [0xb67a34], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7d63fc: xor edi, edi
        pc = 0x7d63fe; continue;
      case 0x7d63fe:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d63fe: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6401: xor eax, eax
        R.str('repne scasb'); // 7d6403: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6405: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6407: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d6409: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d640b: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d640d: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6412: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d6415: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6417: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d6419: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d641a: shr ecx, 2
        R.str('rep movsd'); // 7d641d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d641f: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d6421: and ecx, 3
        R.str('rep movsb'); // 7d6424: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xa78880) | 0; // 7d6426: mov edi, 0xa78880
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d642b: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d642e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6430: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6432: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d6434: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d6436: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d6438: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d643d: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d6440: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6442: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d6444: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d6445: shr ecx, 2
        R.str('rep movsd'); // 7d6448: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d644a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d644c: and ecx, 3
        R.str('rep movsb'); // 7d644f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7d6451: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7d6454: mov edx, dword ptr [ebp + 0xc]
        R.push((R.eax >>> 0)); // 7d6457: push eax
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7d6458: mov eax, dword ptr [ebp + 8]
        R.push(0x1); // 7d645b: push 1
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7d645d: lea ecx, [esp + 0x34]
        R.push(0xc8); // 7d6461: push 0xc8
        R.push((R.ecx >>> 0)); // 7d6466: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7d6467: mov ecx, dword ptr [ebp + 4]
        R.push((R.edx >>> 0)); // 7d646a: push edx
        R.push((R.eax >>> 0)); // 7d646b: push eax
        R.push((R.ecx >>> 0)); // 7d646c: push ecx
        R.call(0x53e140, { n: 7, thisEcx: false, calleeClean: false }); // 7d646d: call 0x53e140
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 7d6472: lea edx, [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7d6476: add esp, 0x1c
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7d6479: test edx, edx
        if (R.zf) { pc = 0x7d64af; continue; } // 7d647b: je 0x7d64af
        pc = 0x7d647d; continue;
      case 0x7d647d:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d647d: lea edi, [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6481: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6484: xor eax, eax
        R.str('repne scasb'); // 7d6486: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6488: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7d648a: dec ecx
        R.sub((R.ecx >>> 0), 0x19, 32); // 7d648b: cmp ecx, 0x19
        if (!R.cf) { pc = 0x7d64a5; continue; } // 7d648e: jae 0x7d64a5
        pc = 0x7d6490; continue;
      case 0x7d6490:
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, 0x20); // 7d6490: mov byte ptr [esp + ecx + 0x2c], 0x20
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7d6495: inc ecx
        R.sub((R.ecx >>> 0), 0x19, 32); // 7d6496: cmp ecx, 0x19
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6499: mov byte ptr [esp + ecx + 0x2c], bl
        if (R.cf) { pc = 0x7d6490; continue; } // 7d649d: jb 0x7d6490
        pc = 0x7d649f; continue;
      case 0x7d649f:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d649f: lea edi, [esp + 0x2c]
        pc = 0x7d6513; continue; // 7d64a3: jmp 0x7d6513
      case 0x7d64a5:
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d64a5: mov byte ptr [esp + 0x45], bl
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d64a9: lea edi, [esp + 0x2c]
        pc = 0x7d6513; continue; // 7d64ad: jmp 0x7d6513
      case 0x7d64af:
        R.eax = (((R.esp + 0x6f4) | 0)) | 0; // 7d64af: lea eax, [esp + 0x6f4]
        R.ecx = (((R.esp + 0x4f4) | 0)) | 0; // 7d64b6: lea ecx, [esp + 0x4f4]
        R.push((R.eax >>> 0)); // 7d64bd: push eax
        R.push((R.ecx >>> 0)); // 7d64be: push ecx
        R.push((R.ebx >>> 0)); // 7d64bf: push ebx
        R.push((R.ebx >>> 0)); // 7d64c0: push ebx
        R.push(0xa78a50); // 7d64c1: push 0xa78a50
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7d64c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d64cb: add esp, 0x14
        R.edx = (((R.esp + 0x6f4) | 0)) | 0; // 7d64ce: lea edx, [esp + 0x6f4]
        R.eax = (((R.esp + 0x4f4) | 0)) | 0; // 7d64d5: lea eax, [esp + 0x4f4]
        R.push(0x640); // 7d64dc: push 0x640
        R.push((R.edx >>> 0)); // 7d64e1: push edx
        R.push((R.eax >>> 0)); // 7d64e2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7d64e3: call 0x90d130
        R.push((R.eax >>> 0)); // 7d64e8: push eax
        R.push(0x9870e8); // 7d64e9: push 0x9870e8
        R.push(0xae24d0); // 7d64ee: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7d64f3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7d64f8: push ebx
        R.push(0xae24d0); // 7d64f9: push 0xae24d0
        R.push(0x9870e0); // 7d64fe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7d6503: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7d6508: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7d650b: mov dword ptr [0xb67a34], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7d6511: xor edi, edi
        pc = 0x7d6513; continue;
      case 0x7d6513:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6513: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6516: xor eax, eax
        R.str('repne scasb'); // 7d6518: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d651a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d651c: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d651e: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d6520: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d6522: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6527: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d652a: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d652c: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d652e: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d652f: shr ecx, 2
        R.str('rep movsd'); // 7d6532: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6534: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d6536: and ecx, 3
        R.str('rep movsb'); // 7d6539: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xa78880) | 0; // 7d653b: mov edi, 0xa78880
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6540: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d6543: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6545: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6547: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d6549: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d654b: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d654d: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6552: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d6555: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6557: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d6559: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d655a: shr ecx, 2
        R.str('rep movsd'); // 7d655d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d655f: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6563: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d6565: and ecx, 3
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7d6568: cmp al, 1
        R.str('rep movsb'); // 7d656a: rep movsb byte ptr es:[edi], byte ptr [esi]
        if (!R.zf) { pc = 0x7d65c1; continue; } // 7d656c: jne 0x7d65c1
        pc = 0x7d656e; continue;
      case 0x7d656e:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7d656e: mov eax, dword ptr [ebp + 0x14]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7d6571: cmp eax, -1
        if (R.cLE) { pc = 0x7d65ad; continue; } // 7d6574: jle 0x7d65ad
        pc = 0x7d6576; continue;
      case 0x7d6576:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7d6576: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7d657c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7d657f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7d6582: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7d6584: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6586: xor eax, eax
        R.edi = (((R.edx + R.ecx * 4 + 0x38) | 0)) | 0; // 7d6588: lea edi, [edx + ecx*4 + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d658c: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d658f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6591: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6593: sub edi, ecx
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7d6595: lea edx, [esp + 0x2c]
        R.eax = ((R.ecx >>> 0)) | 0; // 7d6599: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d659b: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7d659d: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d659f: shr ecx, 2
        R.str('rep movsd'); // 7d65a2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7d65a4: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d65a6: and ecx, 3
        R.str('rep movsb'); // 7d65a9: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x7d661b; continue; // 7d65ab: jmp 0x7d661b
      case 0x7d65ad:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d65ad: lea ecx, [esp + 0x2c]
        R.push(0x98e604); // 7d65b1: push 0x98e604
        R.push((R.ecx >>> 0)); // 7d65b6: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7d65b7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d65bc: add esp, 8
        pc = 0x7d661b; continue; // 7d65bf: jmp 0x7d661b
      case 0x7d65c1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7d65c1: cmp al, 2
        if (!R.zf) { pc = 0x7d6604; continue; } // 7d65c3: jne 0x7d6604
        pc = 0x7d65c5; continue;
      case 0x7d65c5:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 7d65c5: mov eax, dword ptr [ebp + 0x10]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7d65c8: cmp eax, -1
        if (R.cLE) { pc = 0x7d6604; continue; } // 7d65cb: jle 0x7d6604
        pc = 0x7d65cd; continue;
      case 0x7d65cd:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7d65cd: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7d65d3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7d65d6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7d65d9: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7d65db: add ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d65dd: xor eax, eax
        R.edi = (((R.ecx + R.edx * 4 + 0x38) | 0)) | 0; // 7d65df: lea edi, [ecx + edx*4 + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d65e3: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d65e6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d65e8: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d65ea: sub edi, ecx
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7d65ec: lea edx, [esp + 0x2c]
        R.eax = ((R.ecx >>> 0)) | 0; // 7d65f0: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d65f2: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7d65f4: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d65f6: shr ecx, 2
        R.str('rep movsd'); // 7d65f9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7d65fb: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d65fd: and ecx, 3
        R.str('rep movsb'); // 7d6600: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x7d661b; continue; // 7d6602: jmp 0x7d661b
      case 0x7d6604:
        R.push(0xad9c64); // 7d6604: push 0xad9c64
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7d6609: lea ecx, [esp + 0x30]
        R.push(0xa78b88); // 7d660d: push 0xa78b88
        R.push((R.ecx >>> 0)); // 7d6612: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7d6613: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d6618: add esp, 0xc
        pc = 0x7d661b; continue;
      case 0x7d661b:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7d661b: lea edx, [esp + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7d661f: test edx, edx
        if (R.zf) { pc = 0x7d6655; continue; } // 7d6621: je 0x7d6655
        pc = 0x7d6623; continue;
      case 0x7d6623:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d6623: lea edi, [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d6627: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d662a: xor eax, eax
        R.str('repne scasb'); // 7d662c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d662e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7d6630: dec ecx
        R.sub((R.ecx >>> 0), 0x19, 32); // 7d6631: cmp ecx, 0x19
        if (!R.cf) { pc = 0x7d664b; continue; } // 7d6634: jae 0x7d664b
        pc = 0x7d6636; continue;
      case 0x7d6636:
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, 0x20); // 7d6636: mov byte ptr [esp + ecx + 0x2c], 0x20
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7d663b: inc ecx
        R.sub((R.ecx >>> 0), 0x19, 32); // 7d663c: cmp ecx, 0x19
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d663f: mov byte ptr [esp + ecx + 0x2c], bl
        if (R.cf) { pc = 0x7d6636; continue; } // 7d6643: jb 0x7d6636
        pc = 0x7d6645; continue;
      case 0x7d6645:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d6645: lea edi, [esp + 0x2c]
        pc = 0x7d66b9; continue; // 7d6649: jmp 0x7d66b9
      case 0x7d664b:
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d664b: mov byte ptr [esp + 0x45], bl
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d664f: lea edi, [esp + 0x2c]
        pc = 0x7d66b9; continue; // 7d6653: jmp 0x7d66b9
      case 0x7d6655:
        R.eax = (((R.esp + 0x1f4) | 0)) | 0; // 7d6655: lea eax, [esp + 0x1f4]
        R.ecx = (((R.esp + 0x3f4) | 0)) | 0; // 7d665c: lea ecx, [esp + 0x3f4]
        R.push((R.eax >>> 0)); // 7d6663: push eax
        R.push((R.ecx >>> 0)); // 7d6664: push ecx
        R.push((R.ebx >>> 0)); // 7d6665: push ebx
        R.push((R.ebx >>> 0)); // 7d6666: push ebx
        R.push(0xa78a50); // 7d6667: push 0xa78a50
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7d666c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d6671: add esp, 0x14
        R.edx = (((R.esp + 0x1f4) | 0)) | 0; // 7d6674: lea edx, [esp + 0x1f4]
        R.eax = (((R.esp + 0x3f4) | 0)) | 0; // 7d667b: lea eax, [esp + 0x3f4]
        R.push(0x640); // 7d6682: push 0x640
        R.push((R.edx >>> 0)); // 7d6687: push edx
        R.push((R.eax >>> 0)); // 7d6688: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7d6689: call 0x90d130
        R.push((R.eax >>> 0)); // 7d668e: push eax
        R.push(0x9870e8); // 7d668f: push 0x9870e8
        R.push(0xae24d0); // 7d6694: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7d6699: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7d669e: push ebx
        R.push(0xae24d0); // 7d669f: push 0xae24d0
        R.push(0x9870e0); // 7d66a4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7d66a9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7d66ae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7d66b1: mov dword ptr [0xb67a34], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7d66b7: xor edi, edi
        pc = 0x7d66b9; continue;
      case 0x7d66b9:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d66b9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d66bc: xor eax, eax
        R.str('repne scasb'); // 7d66be: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d66c0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d66c2: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d66c4: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d66c6: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d66c8: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d66cd: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d66d0: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d66d2: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d66d4: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d66d5: shr ecx, 2
        R.str('rep movsd'); // 7d66d8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d66da: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d66dc: and ecx, 3
        R.str('rep movsb'); // 7d66df: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xa78880) | 0; // 7d66e1: mov edi, 0xa78880
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d66e6: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d66e9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d66eb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d66ed: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d66ef: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d66f1: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d66f3: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d66f8: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d66fb: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d66fd: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d66ff: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d6700: shr ecx, 2
        R.str('rep movsd'); // 7d6703: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d6705: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d6707: and ecx, 3
        R.str('rep movsb'); // 7d670a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 7d670c: mov eax, dword ptr [ebp + 0x18]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7d670f: cmp eax, ebx
        if (R.zf) { pc = 0x7d67b1; continue; } // 7d6711: je 0x7d67b1
        pc = 0x7d6717; continue;
      case 0x7d6717:
        R.sub(R.m.u8(((R.ebp + 0x1c) | 0) >>> 0), 0x1, 8); // 7d6717: cmp byte ptr [ebp + 0x1c], 1
        if (!R.zf) { pc = 0x7d6770; continue; } // 7d671b: jne 0x7d6770
        pc = 0x7d671d; continue;
      case 0x7d671d:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7d671d: mov dword ptr [esp + 0x24], eax
        R.push(0x5); // 7d6721: push 5
        R.push(0x5); // 7d6723: push 5
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d6725: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x904) | 0) >>> 0, (R.ebx >>> 0)); // 7d6729: mov dword ptr [esp + 0x904], ebx
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 7d6730: call 0x43f460
        R.push((R.edx >>> 0)); // 7d6735: push edx
        R.push((R.eax >>> 0)); // 7d6736: push eax
        R.push(0x7d0); // 7d6737: push 0x7d0
        R.push(0xde1f64); // 7d673c: push 0xde1f64
        R.call(0x441c10, { n: 5, thisEcx: false, calleeClean: false }); // 7d6741: call 0x441c10
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d6746: add esp, 0x14
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 7d6749: lea eax, [esp + 0x2c]
        R.m.w32(((R.esp + 0x8fc) | 0) >>> 0, 0xffffffff); // 7d674d: mov dword ptr [esp + 0x8fc], 0xffffffff
        R.push(0xde1f64); // 7d6758: push 0xde1f64
        R.push(0x98e628); // 7d675d: push 0x98e628
        R.push((R.eax >>> 0)); // 7d6762: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7d6763: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d6768: add esp, 0xc
        pc = 0x7d67f1; continue; // 7d676b: jmp 0x7d67f1
      case 0x7d6770:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7d6770: cmp eax, ebx
        if (R.zf) { pc = 0x7d67b1; continue; } // 7d6772: je 0x7d67b1
        pc = 0x7d6774; continue;
      case 0x7d6774:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7d6774: mov dword ptr [esp + 0x24], eax
        R.push(0x5); // 7d6778: push 5
        R.push(0x5); // 7d677a: push 5
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d677c: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x904) | 0) >>> 0, 0x1); // 7d6780: mov dword ptr [esp + 0x904], 1
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 7d678b: call 0x43f460
        R.push((R.edx >>> 0)); // 7d6790: push edx
        R.push((R.eax >>> 0)); // 7d6791: push eax
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7d6792: lea ecx, [esp + 0x38]
        R.push(0xc8); // 7d6796: push 0xc8
        R.push((R.ecx >>> 0)); // 7d679b: push ecx
        R.call(0x441c10, { n: 5, thisEcx: false, calleeClean: false }); // 7d679c: call 0x441c10
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d67a1: add esp, 0x14
        R.m.w32(((R.esp + 0x8fc) | 0) >>> 0, 0xffffffff); // 7d67a4: mov dword ptr [esp + 0x8fc], 0xffffffff
        pc = 0x7d67f1; continue; // 7d67af: jmp 0x7d67f1
      case 0x7d67b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d67b1: mov al, byte ptr [ebp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7d67b4: cmp al, 1
        if (!R.zf) { pc = 0x7d67bf; continue; } // 7d67b6: jne 0x7d67bf
        pc = 0x7d67b8; continue;
      case 0x7d67b8:
        R.push(0x98e620); // 7d67b8: push 0x98e620
        pc = 0x7d67e4; continue; // 7d67bd: jmp 0x7d67e4
      case 0x7d67bf:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7d67bf: cmp al, 2
        if (!R.zf) { pc = 0x7d67cf; continue; } // 7d67c1: jne 0x7d67cf
        pc = 0x7d67c3; continue;
      case 0x7d67c3:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 7d67c3: lea eax, [esp + 0x2c]
        R.push(0x98e5fc); // 7d67c7: push 0x98e5fc
        R.push((R.eax >>> 0)); // 7d67cc: push eax
        pc = 0x7d67e9; continue; // 7d67cd: jmp 0x7d67e9
      case 0x7d67cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7d67cf: cmp al, 4
        if (!R.zf) { pc = 0x7d67df; continue; } // 7d67d1: jne 0x7d67df
        pc = 0x7d67d3; continue;
      case 0x7d67d3:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7d67d3: lea ecx, [esp + 0x2c]
        R.push(0x98e61c); // 7d67d7: push 0x98e61c
        R.push((R.ecx >>> 0)); // 7d67dc: push ecx
        pc = 0x7d67e9; continue; // 7d67dd: jmp 0x7d67e9
      case 0x7d67df:
        R.push(0x98e614); // 7d67df: push 0x98e614
        pc = 0x7d67e4; continue;
      case 0x7d67e4:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 7d67e4: lea edx, [esp + 0x30]
        R.push((R.edx >>> 0)); // 7d67e8: push edx
        pc = 0x7d67e9; continue;
      case 0x7d67e9:
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7d67e9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d67ee: add esp, 8
        pc = 0x7d67f1; continue;
      case 0x7d67f1:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 7d67f1: lea eax, [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d67f5: test eax, eax
        if (R.zf) { pc = 0x7d682b; continue; } // 7d67f7: je 0x7d682b
        pc = 0x7d67f9; continue;
      case 0x7d67f9:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d67f9: lea edi, [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d67fd: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6800: xor eax, eax
        R.str('repne scasb'); // 7d6802: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6804: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7d6806: dec ecx
        R.sub((R.ecx >>> 0), 0x8, 32); // 7d6807: cmp ecx, 8
        if (!R.cf) { pc = 0x7d6821; continue; } // 7d680a: jae 0x7d6821
        pc = 0x7d680c; continue;
      case 0x7d680c:
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, 0x20); // 7d680c: mov byte ptr [esp + ecx + 0x2c], 0x20
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7d6811: inc ecx
        R.sub((R.ecx >>> 0), 0x8, 32); // 7d6812: cmp ecx, 8
        R.m.w8(((R.esp + R.ecx + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6815: mov byte ptr [esp + ecx + 0x2c], bl
        if (R.cf) { pc = 0x7d680c; continue; } // 7d6819: jb 0x7d680c
        pc = 0x7d681b; continue;
      case 0x7d681b:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d681b: lea edi, [esp + 0x2c]
        pc = 0x7d688f; continue; // 7d681f: jmp 0x7d688f
      case 0x7d6821:
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d6821: mov byte ptr [esp + 0x34], bl
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 7d6825: lea edi, [esp + 0x2c]
        pc = 0x7d688f; continue; // 7d6829: jmp 0x7d688f
      case 0x7d682b:
        R.ecx = (((R.esp + 0x5f4) | 0)) | 0; // 7d682b: lea ecx, [esp + 0x5f4]
        R.edx = (((R.esp + 0x7f4) | 0)) | 0; // 7d6832: lea edx, [esp + 0x7f4]
        R.push((R.ecx >>> 0)); // 7d6839: push ecx
        R.push((R.edx >>> 0)); // 7d683a: push edx
        R.push((R.ebx >>> 0)); // 7d683b: push ebx
        R.push((R.ebx >>> 0)); // 7d683c: push ebx
        R.push(0xa78a50); // 7d683d: push 0xa78a50
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7d6842: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d6847: add esp, 0x14
        R.eax = (((R.esp + 0x5f4) | 0)) | 0; // 7d684a: lea eax, [esp + 0x5f4]
        R.ecx = (((R.esp + 0x7f4) | 0)) | 0; // 7d6851: lea ecx, [esp + 0x7f4]
        R.push(0x640); // 7d6858: push 0x640
        R.push((R.eax >>> 0)); // 7d685d: push eax
        R.push((R.ecx >>> 0)); // 7d685e: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7d685f: call 0x90d130
        R.push((R.eax >>> 0)); // 7d6864: push eax
        R.push(0x9870e8); // 7d6865: push 0x9870e8
        R.push(0xae24d0); // 7d686a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7d686f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7d6874: push ebx
        R.push(0xae24d0); // 7d6875: push 0xae24d0
        R.push(0x9870e0); // 7d687a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7d687f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7d6884: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7d6887: mov dword ptr [0xb67a34], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7d688d: xor edi, edi
        pc = 0x7d688f; continue;
      case 0x7d688f:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d688f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d6892: xor eax, eax
        R.str('repne scasb'); // 7d6894: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d6896: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d6898: sub edi, ecx
        R.push(0xb74368); // 7d689a: push 0xb74368
        R.esi = ((R.edi >>> 0)) | 0; // 7d689f: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d68a1: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d68a3: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d68a8: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d68ab: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d68ad: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d68af: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d68b0: shr ecx, 2
        R.str('rep movsd'); // 7d68b3: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d68b5: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d68b7: and ecx, 3
        R.str('rep movsb'); // 7d68ba: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xa78880) | 0; // 7d68bc: mov edi, 0xa78880
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d68c1: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d68c4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7d68c6: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7d68c8: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7d68ca: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7d68cc: mov edx, ecx
        R.edi = (0xb74368) | 0; // 7d68ce: mov edi, 0xb74368
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7d68d3: or ecx, 0xffffffff
        R.str('repne scasb'); // 7d68d6: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d68d8: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7d68da: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7d68db: shr ecx, 2
        R.str('rep movsd'); // 7d68de: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7d68e0: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7d68e2: and ecx, 3
        R.str('rep movsb'); // 7d68e5: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x910) | 0) >>> 0)) | 0; // 7d68e7: mov esi, dword ptr [esp + 0x910]
        R.push((R.esi >>> 0)); // 7d68ee: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d68ef: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d68f4: add esp, 8
        R.push(0x99cae4); // 7d68f7: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d68fc: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d68fd: call 0x9464f0
        R.edi = (R.m.u32(((R.esp + 0x90c) | 0) >>> 0)) | 0; // 7d6902: mov edi, dword ptr [esp + 0x90c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6909: add esp, 8
        R.eax = (0x1) | 0; // 7d690c: mov eax, 1
        pc = 0x7d6911; continue;
      case 0x7d6911:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7d6911: mov ecx, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7d6915: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7d6919: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7d691d: inc ecx
        R.ebp = (R.add((R.ebp >>> 0), 0x25, 32)) | 0; // 7d691e: add ebp, 0x25
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7d6921: cmp ecx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 7d6923: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 7d6927: mov dword ptr [esp + 0x1c], ebp
        if (R.cL) { pc = 0x7d6313; continue; } // 7d692b: jl 0x7d6313
        pc = 0x7d6931; continue;
      case 0x7d6931:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7d6931: cmp eax, ebx
        if (!R.zf) { pc = 0x7d6968; continue; } // 7d6933: jne 0x7d6968
        pc = 0x7d6935; continue;
      case 0x7d6935:
        R.push(0xad9c64); // 7d6935: push 0xad9c64
        R.push(0xa78b64); // 7d693a: push 0xa78b64
        R.push(0xb74368); // 7d693f: push 0xb74368
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7d6944: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d6949: add esp, 0xc
        R.push(0xb74368); // 7d694c: push 0xb74368
        R.push((R.esi >>> 0)); // 7d6951: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6952: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6957: add esp, 8
        R.push(0x99cae4); // 7d695a: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d695f: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d6960: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6965: add esp, 8
        pc = 0x7d6968; continue;
      case 0x7d6968:
        R.push(0x99cae4); // 7d6968: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d696d: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d696e: call 0x9464f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d6973: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d6977: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7d697a: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7d697c: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7d697e: mov byte ptr [esp + 0x13], al
        if (R.cLE) { pc = 0x7d62a3; continue; } // 7d6982: jle 0x7d62a3
        pc = 0x7d6988; continue;
      case 0x7d6988:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d6988: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7d698c: cmp eax, ebx
        if (R.zf) { pc = 0x7d6999; continue; } // 7d698e: je 0x7d6999
        pc = 0x7d6990; continue;
      case 0x7d6990:
        R.push((R.eax >>> 0)); // 7d6990: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7d6991: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7d6996: add esp, 4
        pc = 0x7d6999; continue;
      case 0x7d6999:
        R.push(0x99cae4); // 7d6999: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d699e: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d699f: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d69a4: add esp, 8
        R.push(0x99cae4); // 7d69a7: push 0x99cae4
        R.push((R.esi >>> 0)); // 7d69ac: push esi
        R.call(0x9464f0, { n: 2, thisEcx: false, calleeClean: false }); // 7d69ad: call 0x9464f0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d69b2: add esp, 8
        R.push(0x9f1308); // 7d69b5: push 0x9f1308
        R.push(0x9a7d28); // 7d69ba: push 0x9a7d28
        R.push((R.esi >>> 0)); // 7d69bf: push esi
        R.call(0x9464f0, { n: 3, thisEcx: false, calleeClean: false }); // 7d69c0: call 0x9464f0
        R.ecx = (R.m.u32(((R.esp + 0x900) | 0) >>> 0)) | 0; // 7d69c5: mov ecx, dword ptr [esp + 0x900]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d69cc: add esp, 0xc
        R.eax = (0x1) | 0; // 7d69cf: mov eax, 1
        /* fs */ // 7d69d4: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 7d69db: pop edi
        R.esi = (R.pop()) | 0; // 7d69dc: pop esi
        R.ebp = (R.pop()) | 0; // 7d69dd: pop ebp
        R.ebx = (R.pop()) | 0; // 7d69de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8f0, 32)) | 0; // 7d69df: add esp, 0x8f0
        return R.ret(0); // 7d69e5: ret 
      default: throw new Error(`f_7d60c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
