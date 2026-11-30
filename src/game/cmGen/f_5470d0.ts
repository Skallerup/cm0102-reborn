// 0x5470d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 543540=3, 5b2ae0=2tc, 62c3d0=1c, 6e6340=6, 7c1e30=4tcf, 896660=2tc, 8972c0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5470d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5470d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5470d0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 5470d0: sub esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5470d3: mov eax, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 5470d7: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5470d8: xor ebp, ebp
        R.push((R.esi >>> 0)); // 5470da: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5470db: test eax, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5470dd: mov dword ptr [esp + 0xc], ebp
        if (R.zf) { pc = 0x54775c; continue; } // 5470e1: je 0x54775c
        pc = 0x5470e7; continue;
      case 0x5470e7:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5470e7: mov esi, dword ptr [esp + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5470eb: test esi, esi
        if (R.zf) { pc = 0x54775c; continue; } // 5470ed: je 0x54775c
        pc = 0x5470f3; continue;
      case 0x5470f3:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5470f3: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5470f6: mov cl, byte ptr [eax + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 5470f9: cmp cl, 0x14
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5470fc: mov byte ptr [esp + 0xb], cl
        if (!R.zf) { pc = 0x547128; continue; } // 547100: jne 0x547128
        pc = 0x547102; continue;
      case 0x547102:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 547102: cmp byte ptr [eax + 0x19], cl
        if (!R.zf) { pc = 0x547110; continue; } // 547105: jne 0x547110
        pc = 0x547107; continue;
      case 0x547107:
        R.ebp = (0x20) | 0; // 547107: mov ebp, 0x20
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 54710c: mov dword ptr [esp + 0xc], ebp
        pc = 0x547110; continue;
      case 0x547110:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 547110: cmp cl, 0x14
        if (!R.zf) { pc = 0x547128; continue; } // 547113: jne 0x547128
        pc = 0x547115; continue;
      case 0x547115:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0x14, 8); // 547115: cmp byte ptr [eax + 0x17], 0x14
        if (R.zf) { pc = 0x547121; continue; } // 547119: je 0x547121
        pc = 0x54711b; continue;
      case 0x54711b:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x14, 8); // 54711b: cmp byte ptr [eax + 0x18], 0x14
        if (!R.zf) { pc = 0x547128; continue; } // 54711f: jne 0x547128
        pc = 0x547121; continue;
      case 0x547121:
        R.ebp = (R.add((R.ebp >>> 0), 0x10, 32)) | 0; // 547121: add ebp, 0x10
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 547124: mov dword ptr [esp + 0xc], ebp
        pc = 0x547128; continue;
      case 0x547128:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 547128: mov cl, byte ptr [eax + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 54712b: cmp cl, 0x14
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 54712e: mov byte ptr [esp + 0x18], cl
        if (!R.zf) { pc = 0x547147; continue; } // 547132: jne 0x547147
        pc = 0x547134; continue;
      case 0x547134:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 547134: cmp byte ptr [eax + 0x18], 0xf
        if (!R.cL) { pc = 0x547147; continue; } // 547138: jge 0x547147
        pc = 0x54713a; continue;
      case 0x54713a:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0xf, 8); // 54713a: cmp byte ptr [eax + 0x17], 0xf
        if (!R.cL) { pc = 0x547147; continue; } // 54713e: jge 0x547147
        pc = 0x547140; continue;
      case 0x547140:
        R.ebp = (R.add((R.ebp >>> 0), 0x40, 32)) | 0; // 547140: add ebp, 0x40
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 547143: mov dword ptr [esp + 0xc], ebp
        pc = 0x547147; continue;
      case 0x547147:
        R.push((R.ebx >>> 0)); // 547147: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 547148: mov bl, byte ptr [eax + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 54714b: cmp bl, 0x14
        if (!R.zf) { pc = 0x547166; continue; } // 54714e: jne 0x547166
        pc = 0x547150; continue;
      case 0x547150:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 547150: cmp byte ptr [eax + 0x18], 0xf
        if (!R.cL) { pc = 0x547166; continue; } // 547154: jge 0x547166
        pc = 0x547156; continue;
      case 0x547156:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0xf, 8); // 547156: cmp byte ptr [eax + 0x17], 0xf
        if (!R.cL) { pc = 0x547166; continue; } // 54715a: jge 0x547166
        pc = 0x54715c; continue;
      case 0x54715c:
        R.ebp = (R.add((R.ebp >>> 0), 0x80, 32)) | 0; // 54715c: add ebp, 0x80
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 547162: mov dword ptr [esp + 0x10], ebp
        pc = 0x547166; continue;
      case 0x547166:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 547166: mov dl, byte ptr [eax + 0x14]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 547169: cmp dl, 0x14
        if (!R.zf) { pc = 0x547178; continue; } // 54716c: jne 0x547178
        pc = 0x54716e; continue;
      case 0x54716e:
        R.ebp = (R.add((R.ebp >>> 0), 0x100, 32)) | 0; // 54716e: add ebp, 0x100
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 547174: mov dword ptr [esp + 0x10], ebp
        pc = 0x547178; continue;
      case 0x547178:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 547178: mov cl, byte ptr [eax + 0x15]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 54717b: cmp cl, 0x14
        if (!R.zf) { pc = 0x54718a; continue; } // 54717e: jne 0x54718a
        pc = 0x547180; continue;
      case 0x547180:
        R.ebp = (R.add((R.ebp >>> 0), 0x200, 32)) | 0; // 547180: add ebp, 0x200
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 547186: mov dword ptr [esp + 0x10], ebp
        pc = 0x54718a; continue;
      case 0x54718a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54718a: test eax, eax
        R.push((R.edi >>> 0)); // 54718c: push edi
        if (R.zf) { pc = 0x5471d7; continue; } // 54718d: je 0x5471d7
        pc = 0x54718f; continue;
      case 0x54718f:
        R.edi = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 54718f: movsx edi, byte ptr [eax + 0x19]
        R.ebp = (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 547193: movsx ebp, byte ptr [eax + 0x18]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 547197: add edi, ebp
        R.ebp = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 547199: movsx ebp, byte ptr [eax + 0x17]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 54719d: add edi, ebp
        R.ebp = (((R.m.u8(((R.eax + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 54719f: movsx ebp, byte ptr [eax + 0x16]
        R.eax = (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 5471a3: movsx eax, byte ptr [eax + 0x10]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 5471a7: add edi, ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5471a9: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5471ad: movsx ecx, cl
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5471b0: add edi, eax
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5471b2: movsx edx, dl
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5471b5: add edi, ecx
        R.ecx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 5471b7: movsx ecx, byte ptr [esp + 0x20]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5471bc: movsx eax, bl
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5471bf: add edi, edx
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5471c1: movsx edx, byte ptr [esp + 0x13]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5471c6: add edi, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5471c8: add edi, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5471ca: add edi, edx
        R.sub((R.edi >>> 0), 0x6e, 32); // 5471cc: cmp edi, 0x6e
        if (R.cLE) { pc = 0x5471d7; continue; } // 5471cf: jle 0x5471d7
        pc = 0x5471d1; continue;
      case 0x5471d1:
        R.ebp = (R.add((R.ebp >>> 0), 0x800000, 32)) | 0; // 5471d1: add ebp, 0x800000
        pc = 0x5471d7; continue;
      case 0x5471d7:
        R.push(0x4); // 5471d7: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5471d9: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5471de: movsx ecx, byte ptr [esi + 0x5d]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5471e2: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5471e5: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5471e8: cmp ecx, eax
        if (!R.cL) { pc = 0x547264; continue; } // 5471ea: jge 0x547264
        pc = 0x5471ec; continue;
      case 0x5471ec:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5471ec: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x1c) | 0) >>> 0), 0xf, 8); // 5471ef: cmp byte ptr [eax + 0x1c], 0xf
        if (!R.cLE) { pc = 0x5471fb; continue; } // 5471f3: jg 0x5471fb
        pc = 0x5471f5; continue;
      case 0x5471f5:
        R.sub(R.m.u8(((R.eax + 0x25) | 0) >>> 0), 0x6, 8); // 5471f5: cmp byte ptr [eax + 0x25], 6
        if (!R.cL) { pc = 0x547264; continue; } // 5471f9: jge 0x547264
        pc = 0x5471fb; continue;
      case 0x5471fb:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5471fb: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 547201: push 0x40d00000
        R.push(0xb); // 547206: push 0xb
        R.push(0x2); // 547208: push 2
        R.push((R.eax >>> 0)); // 54720a: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54720b: call 0x7c1e30
        R.st[0] = R.st[0] * 3.0; // 547210: fmul dword ptr [0x969584]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547216: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547219: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 54721f: push 0x40d00000
        R.push(0xa); // 547224: push 0xa
        R.push(0x2); // 547226: push 2
        R.push((R.edx >>> 0)); // 547228: push edx
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 547229: fstp dword ptr [esp + 0x30]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54722d: call 0x7c1e30
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 547232: fadd dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547236: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547239: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 54723f: push 0x40d00000
        R.push(0x1); // 547244: push 1
        R.push(0x2); // 547246: push 2
        R.push((R.eax >>> 0)); // 547248: push eax
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 547249: fstp dword ptr [esp + 0x30]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54724d: call 0x7c1e30
        R.st[0] = R.st[0] * 0.5; // 547252: fmul dword ptr [0x968f18]
        R.fcom(R.st[0], R.f32(((R.esp + 0x20) | 0))); R.fpop(); // 547258: fcomp dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 54725c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 54725e: test ah, 1
        if (R.zf) { pc = 0x547264; continue; } // 547261: je 0x547264
        pc = 0x547263; continue;
      case 0x547263:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 547263: inc ebp
        pc = 0x547264; continue;
      case 0x547264:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 547264: mov ecx, dword ptr [esi]
        R.edi = (0x4) | 0; // 547266: mov edi, 4
        R.push((R.ecx >>> 0)); // 54726b: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 54726c: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 547272: call 0x62c3d0
        R.push(0x3e8); // 547277: push 0x3e8
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54727c: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54727f: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 547284: add eax, 0x1f4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547289: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 54728c: cmp ebx, eax
        if (R.cLE) { pc = 0x547295; continue; } // 54728e: jle 0x547295
        pc = 0x547290; continue;
      case 0x547290:
        R.edi = (0x8) | 0; // 547290: mov edi, 8
        pc = 0x547295; continue;
      case 0x547295:
        R.push(0xc); // 547295: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547297: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54729c: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54729f: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5472a2: movsx ecx, byte ptr [edx + 0x34]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5472a6: cmp ecx, eax
        if (!R.cL) { pc = 0x5472ad; continue; } // 5472a8: jge 0x5472ad
        pc = 0x5472aa; continue;
      case 0x5472aa:
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 5472aa: add edi, 3
        pc = 0x5472ad; continue;
      case 0x5472ad:
        R.ebx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5472ad: mov ebx, dword ptr [esi + 0x61]
        R.push((R.edi >>> 0)); // 5472b0: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5472b1: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebx + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5472b6: movsx edx, byte ptr [ebx + 0x3c]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 5472ba: add eax, 8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5472bd: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5472c0: cmp edx, eax
        if (!R.cL) { pc = 0x5472cd; continue; } // 5472c2: jge 0x5472cd
        pc = 0x5472c4; continue;
      case 0x5472c4:
        R.sub(R.m.u8(((R.ebx + 0xf) | 0) >>> 0), 0x14, 8); // 5472c4: cmp byte ptr [ebx + 0xf], 0x14
        if (!R.cL) { pc = 0x5472cd; continue; } // 5472c8: jge 0x5472cd
        pc = 0x5472ca; continue;
      case 0x5472ca:
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5472ca: add ebp, 2
        pc = 0x5472cd; continue;
      case 0x5472cd:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5472cd: mov edi, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 5472d1: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 5472d7: push 0
        R.push((R.esi >>> 0)); // 5472d9: push esi
        R.push((R.edi >>> 0)); // 5472da: push edi
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 5472db: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5472e0: cmp al, 0xff
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5472e2: mov byte ptr [esp + 0x24], al
        if (R.cLE) { pc = 0x547332; continue; } // 5472e6: jle 0x547332
        pc = 0x5472e8; continue;
      case 0x5472e8:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5472e8: cmp al, 0xb
        if (!R.cL) { pc = 0x547332; continue; } // 5472ea: jge 0x547332
        pc = 0x5472ec; continue;
      case 0x5472ec:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5472ec: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 5472f0: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 5472f6: push 0
        R.push((R.eax >>> 0)); // 5472f8: push eax
        R.push(0x0); // 5472f9: push 0
        R.push((R.edi >>> 0)); // 5472fb: push edi
        R.call(0x896660, { n: 2, thisEcx: true, calleeClean: true }); // 5472fc: call 0x896660
        R.ecx = ((R.eax >>> 0)) | 0; // 547301: mov ecx, eax
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 547303: call 0x5b2ae0
        R.push(0x0); // 547308: push 0
        R.push(0xffffffff); // 54730a: push -1
        R.push(0x0); // 54730c: push 0
        R.push(0x800); // 54730e: push 0x800
        R.push((R.eax >>> 0)); // 547313: push eax
        R.push((R.esi >>> 0)); // 547314: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 547315: call 0x6e6340
        R.push(0x28); // 54731a: push 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 54731c: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54731e: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x96, 32)) | 0; // 547323: add eax, 0x96
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 547328: add esp, 0x1c
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 54732b: cmp edi, eax
        if (!R.cL) { pc = 0x547332; continue; } // 54732d: jge 0x547332
        pc = 0x54732f; continue;
      case 0x54732f:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 54732f: add ebp, 4
        pc = 0x547332; continue;
      case 0x547332:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547332: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 547335: push 0x40d00000
        R.push(0x16); // 54733a: push 0x16
        R.push(0x2); // 54733c: push 2
        R.push((R.ecx >>> 0)); // 54733e: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54733f: mov ecx, dword ptr [0xb74350]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 547345: xor edi, edi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547347: call 0x7c1e30
        R.fcom(R.st[0], 180.0); R.fpop(); // 54734c: fcomp dword ptr [0x969570]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 547352: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 547354: test ah, 0x41
        if (!R.zf) { pc = 0x5473c9; continue; } // 547357: jne 0x5473c9
        pc = 0x547359; continue;
      case 0x547359:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547359: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54735c: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 547362: push 0x40d00000
        R.push(0xd); // 547367: push 0xd
        R.push(0x2); // 547369: push 2
        R.push((R.edx >>> 0)); // 54736b: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54736c: call 0x7c1e30
        R.ftol(); // 547371: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 547376: cmp al, 0xa
        if (R.cLE) { pc = 0x547384; continue; } // 547378: jle 0x547384
        pc = 0x54737a; continue;
      case 0x54737a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54737a: movsx eax, al
        R.edi = (0x46) | 0; // 54737d: mov edi, 0x46
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 547382: sub edi, eax
        pc = 0x547384; continue;
      case 0x547384:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547384: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 547387: push 0x40d00000
        R.push(0x5); // 54738c: push 5
        R.push(0x2); // 54738e: push 2
        R.push((R.ecx >>> 0)); // 547390: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547391: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547397: call 0x7c1e30
        R.st[0] = R.st[0] * -50.0; // 54739c: fmul dword ptr [0x969580]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5473a2: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5473a5: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5473ab: push 0x40d00000
        R.push(0x1); // 5473b0: push 1
        R.push(0x2); // 5473b2: push 2
        R.push((R.edx >>> 0)); // 5473b4: push edx
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5473b5: fstp dword ptr [esp + 0x34]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5473b9: call 0x7c1e30
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) / R.st[0]; // 5473be: fdivr dword ptr [esp + 0x24]
        R.ftol(); // 5473c2: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5473c7: add edi, eax
        pc = 0x5473c9; continue;
      case 0x5473c9:
        R.push(0xffffffce); // 5473c9: push -0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5473cb: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5473d0: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5473d3: add eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5473d5: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 5473d8: movsx edx, byte ptr [ecx + 0x37]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5473dc: cmp edx, eax
        if (!R.cL) { pc = 0x5473e6; continue; } // 5473de: jge 0x5473e6
        pc = 0x5473e0; continue;
      case 0x5473e0:
        R.ebp = (R.add((R.ebp >>> 0), 0x400, 32)) | 0; // 5473e0: add ebp, 0x400
        pc = 0x5473e6; continue;
      case 0x5473e6:
        R.push(0xffffffce); // 5473e6: push -0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5473e8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5473ed: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5473f0: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 5473f3: movsx edx, byte ptr [ecx + 0x39]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5473f7: cmp edx, eax
        if (!R.cL) { pc = 0x547457; continue; } // 5473f9: jge 0x547457
        pc = 0x5473fb; continue;
      case 0x5473fb:
        R.push(0xffffffce); // 5473fb: push -0x32
        R.edi = ((R.ecx >>> 0)) | 0; // 5473fd: mov edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5473ff: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 547404: movsx ecx, byte ptr [edi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547408: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 54740b: cmp ecx, eax
        if (!R.cL) { pc = 0x547457; continue; } // 54740d: jge 0x547457
        pc = 0x54740f; continue;
      case 0x54740f:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54740f: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 547415: push 0x40d00000
        R.push(0xe); // 54741a: push 0xe
        R.push(0x2); // 54741c: push 2
        R.push((R.edi >>> 0)); // 54741e: push edi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54741f: call 0x7c1e30
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 547424: fst dword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.0); R.fpop(); // 547428: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 54742e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 547430: test ah, 0x41
        if (!R.zf) { pc = 0x547457; continue; } // 547433: jne 0x547457
        pc = 0x547435; continue;
      case 0x547435:
        R.push(0xa); // 547435: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547437: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 54743c: fld dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547440: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 547443: mov edi, eax
        R.ftol(); // 547445: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54744a: movsx edx, al
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 54744d: cmp edx, edi
        if (!R.cL) { pc = 0x547457; continue; } // 54744f: jge 0x547457
        pc = 0x547451; continue;
      case 0x547451:
        R.ebp = (R.add((R.ebp >>> 0), 0x800, 32)) | 0; // 547451: add ebp, 0x800
        pc = 0x547457; continue;
      case 0x547457:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 547457: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54745d: test ecx, ecx
        if (R.zf) { pc = 0x547485; continue; } // 54745f: je 0x547485
        pc = 0x547461; continue;
      case 0x547461:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 547461: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 547463: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 547464: call 0x62c3d0
        R.push(0x1f4); // 547469: push 0x1f4
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54746e: movsx edi, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547471: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 547476: add eax, 0x2ee
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54747b: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 54747e: cmp edi, eax
        if (R.cLE) { pc = 0x547485; continue; } // 547480: jle 0x547485
        pc = 0x547482; continue;
      case 0x547482:
        R.ebp = (R.add((R.ebp >>> 0), 0x8, 32)) | 0; // 547482: add ebp, 8
        pc = 0x547485; continue;
      case 0x547485:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547485: mov edi, dword ptr [esi + 0x61]
        R.push(0xf); // 547488: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54748a: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 54748f: movsx ecx, byte ptr [edi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547493: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 547496: cmp ecx, eax
        if (!R.cL) { pc = 0x5474a0; continue; } // 547498: jge 0x5474a0
        pc = 0x54749a; continue;
      case 0x54749a:
        R.ebp = (R.add((R.ebp >>> 0), 0x1000, 32)) | 0; // 54749a: add ebp, 0x1000
        pc = 0x5474a0; continue;
      case 0x5474a0:
        R.sub(R.m.u8(((R.edi + 0xf) | 0) >>> 0), 0x14, 8); // 5474a0: cmp byte ptr [edi + 0xf], 0x14
        if (!R.cL) { pc = 0x5474e2; continue; } // 5474a4: jge 0x5474e2
        pc = 0x5474a6; continue;
      case 0x5474a6:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5474a6: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 5474a9: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5474ab: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 5474b0: movsx edx, byte ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5474b4: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5474b7: cmp edx, eax
        if (!R.cL) { pc = 0x5474c1; continue; } // 5474b9: jge 0x5474c1
        pc = 0x5474bb; continue;
      case 0x5474bb:
        R.ebp = (R.add((R.ebp >>> 0), 0x2000, 32)) | 0; // 5474bb: add ebp, 0x2000
        pc = 0x5474c1; continue;
      case 0x5474c1:
        R.sub(R.m.u8(((R.edi + 0xf) | 0) >>> 0), 0x14, 8); // 5474c1: cmp byte ptr [edi + 0xf], 0x14
        if (!R.cL) { pc = 0x5474e2; continue; } // 5474c5: jge 0x5474e2
        pc = 0x5474c7; continue;
      case 0x5474c7:
        R.push(0xc); // 5474c7: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5474c9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5474ce: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5474d1: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5474d4: movsx edx, byte ptr [ecx + 0x44]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5474d8: cmp edx, eax
        if (!R.cL) { pc = 0x5474e2; continue; } // 5474da: jge 0x5474e2
        pc = 0x5474dc; continue;
      case 0x5474dc:
        R.ebp = (R.add((R.ebp >>> 0), 0x4000, 32)) | 0; // 5474dc: add ebp, 0x4000
        pc = 0x5474e2; continue;
      case 0x5474e2:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5474e2: mov edi, dword ptr [esi + 0x61]
        R.push(0xffffffce); // 5474e5: push -0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5474e7: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5474ec: movsx ecx, byte ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5474f0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5474f3: cmp ecx, eax
        if (!R.cL) { pc = 0x5474fd; continue; } // 5474f5: jge 0x5474fd
        pc = 0x5474f7; continue;
      case 0x5474f7:
        R.ebp = (R.add((R.ebp >>> 0), 0x8000, 32)) | 0; // 5474f7: add ebp, 0x8000
        pc = 0x5474fd; continue;
      case 0x5474fd:
        R.sub(R.m.u8(((R.edi + 0xf) | 0) >>> 0), 0x14, 8); // 5474fd: cmp byte ptr [edi + 0xf], 0x14
        if (!R.cL) { pc = 0x547527; continue; } // 547501: jge 0x547527
        pc = 0x547503; continue;
      case 0x547503:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547503: mov edi, dword ptr [esi + 0x61]
        R.push(0x14); // 547506: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547508: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 54750d: movsx edx, byte ptr [edi + 0x25]
        R.ecx = (((R.m.u8(((R.edi + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 547511: movsx ecx, byte ptr [edi + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 547515: add eax, 0x19
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 547518: add edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54751a: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 54751d: cmp edx, eax
        if (R.cLE) { pc = 0x547527; continue; } // 54751f: jle 0x547527
        pc = 0x547521; continue;
      case 0x547521:
        R.ebp = (R.add((R.ebp >>> 0), 0x10000, 32)) | 0; // 547521: add ebp, 0x10000
        pc = 0x547527; continue;
      case 0x547527:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547527: mov edi, dword ptr [esi + 0x61]
        R.push(0xa); // 54752a: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54752c: call 0x90cfc0
        R.edx = (0xc) | 0; // 547531: mov edx, 0xc
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547536: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 547539: sub edx, eax
        R.eax = (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 54753b: movsx eax, byte ptr [edi + 0x21]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 54753f: cmp eax, edx
        if (!R.cL) { pc = 0x547549; continue; } // 547541: jge 0x547549
        pc = 0x547543; continue;
      case 0x547543:
        R.ebp = (R.add((R.ebp >>> 0), 0x20000, 32)) | 0; // 547543: add ebp, 0x20000
        pc = 0x547549; continue;
      case 0x547549:
        R.sub(R.m.u8(((R.edi + 0x11) | 0) >>> 0), 0xf, 8); // 547549: cmp byte ptr [edi + 0x11], 0xf
        if (!R.cL) { pc = 0x5475ca; continue; } // 54754d: jge 0x5475ca
        pc = 0x54754f; continue;
      case 0x54754f:
        R.push(0xb); // 54754f: push 0xb
        R.push((R.edi >>> 0)); // 547551: push edi
        R.push((R.esi >>> 0)); // 547552: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 547553: call 0x543540
        R.push(0x4); // 547558: push 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54755a: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54755c: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 547561: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 547564: add eax, 0xe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 547567: add esp, 0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 54756a: cmp ecx, eax
        if (R.cLE) { pc = 0x5475ca; continue; } // 54756c: jle 0x5475ca
        pc = 0x54756e; continue;
      case 0x54756e:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54756e: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547571: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 547577: push 0x40d00000
        R.push(0xf); // 54757c: push 0xf
        R.push(0x2); // 54757e: push 2
        R.push((R.edx >>> 0)); // 547580: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547581: call 0x7c1e30
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 547586: fst dword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.0); R.fpop(); // 54758a: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 547590: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 547592: test ah, 0x41
        if (!R.zf) { pc = 0x5475ca; continue; } // 547595: jne 0x5475ca
        pc = 0x547597; continue;
      case 0x547597:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547597: mov eax, dword ptr [esi + 0x61]
        R.push(0xb); // 54759a: push 0xb
        R.push((R.eax >>> 0)); // 54759c: push eax
        R.push((R.esi >>> 0)); // 54759d: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 54759e: call 0x543540
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5475a3: fld dword ptr [esp + 0x30]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5475a7: movsx eax, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5475aa: mov dword ptr [esp + 0x30], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5475ae: add esp, 0xc
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5475b1: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.28; // 5475b5: fmul qword ptr [0x969578]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5475bb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5475bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5475bf: test ah, 0x41
        if (!R.zf) { pc = 0x5475ca; continue; } // 5475c2: jne 0x5475ca
        pc = 0x5475c4; continue;
      case 0x5475c4:
        R.ebp = (R.add((R.ebp >>> 0), 0x40000, 32)) | 0; // 5475c4: add ebp, 0x40000
        pc = 0x5475ca; continue;
      case 0x5475ca:
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5475ca: mov edi, dword ptr [esi + 0x61]
        R.push(0x5); // 5475cd: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5475cf: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 5475d4: movsx ecx, byte ptr [edi + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 5475d8: add eax, 0xd
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5475db: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5475de: cmp ecx, eax
        if (R.cLE) { pc = 0x5475e8; continue; } // 5475e0: jle 0x5475e8
        pc = 0x5475e2; continue;
      case 0x5475e2:
        R.ebp = (R.add((R.ebp >>> 0), 0x80000, 32)) | 0; // 5475e2: add ebp, 0x80000
        pc = 0x5475e8; continue;
      case 0x5475e8:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5475e8: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5475ee: push 0x40d00000
        R.push(0x16); // 5475f3: push 0x16
        R.push(0x2); // 5475f5: push 2
        R.push((R.edi >>> 0)); // 5475f7: push edi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5475f8: call 0x7c1e30
        R.fcom(R.st[0], 180.0); R.fpop(); // 5475fd: fcomp dword ptr [0x969570]
        R.edi = (R.pop()) | 0; // 547603: pop edi
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 547604: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 547606: test ah, 0x41
        if (!R.zf) { pc = 0x5476b8; continue; } // 547609: jne 0x5476b8
        pc = 0x54760f; continue;
      case 0x54760f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54760f: mov eax, dword ptr [esi + 0x61]
        R.push(0xc); // 547612: push 0xc
        R.push((R.eax >>> 0)); // 547614: push eax
        R.push((R.esi >>> 0)); // 547615: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 547616: call 0x543540
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54761b: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54761e: mov ecx, dword ptr [0xb74350]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 547624: add esp, 0xc
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 547627: mov bl, al
        R.push(0x40d00000); // 547629: push 0x40d00000
        R.push(0x10); // 54762e: push 0x10
        R.push(0x2); // 547630: push 2
        R.push((R.edx >>> 0)); // 547632: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547633: call 0x7c1e30
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 547638: movsx eax, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 54763b: mov dword ptr [esp + 0x20], eax
        R.push(0x14); // 54763f: push 0x14
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x24) | 0) >>> 0); // 547641: fiadd dword ptr [esp + 0x24]
        R.st[0] = R.st[0] - 10.0; // 547645: fsub dword ptr [0x968a78]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 54764b: fstp dword ptr [esp + 0x20]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54764f: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 547654: add eax, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547657: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 54765a: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 54765e: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); R.fpop(); // 547662: fcomp dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 547666: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 547668: test ah, 0x41
        if (!R.zf) { pc = 0x5476b8; continue; } // 54766b: jne 0x5476b8
        pc = 0x54766d; continue;
      case 0x54766d:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54766d: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 547670: push 0x40d00000
        R.push(0x2); // 547675: push 2
        R.push(0x6); // 547677: push 6
        R.push((R.ecx >>> 0)); // 547679: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54767a: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547680: call 0x7c1e30
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547685: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547688: mov ecx, dword ptr [0xb74350]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 54768e: fstp qword ptr [esp + 0x10]
        R.push(0x40d00000); // 547692: push 0x40d00000
        R.push(0x1); // 547697: push 1
        R.push(0x6); // 547699: push 6
        R.push((R.edx >>> 0)); // 54769b: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54769c: call 0x7c1e30
        R.st[0] = R.st[0] * 0.35; // 5476a1: fmul qword ptr [0x969510]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 5476a7: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5476ab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5476ad: test ah, 0x41
        if (!R.zf) { pc = 0x5476b8; continue; } // 5476b0: jne 0x5476b8
        pc = 0x5476b2; continue;
      case 0x5476b2:
        R.ebp = (R.add((R.ebp >>> 0), 0x100000, 32)) | 0; // 5476b2: add ebp, 0x100000
        pc = 0x5476b8; continue;
      case 0x5476b8:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5476b8: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5476bb: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5476c1: push 0x40d00000
        R.push(0x15); // 5476c6: push 0x15
        R.push(0x2); // 5476c8: push 2
        R.push((R.eax >>> 0)); // 5476ca: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5476cb: call 0x7c1e30
        R.fcom(R.st[0], 3.0); R.fpop(); // 5476d0: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5476d6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5476d8: test ah, 1
        if (R.zf) { pc = 0x547708; continue; } // 5476db: je 0x547708
        pc = 0x5476dd; continue;
      case 0x5476dd:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5476dd: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 5476e0: push 0x40d00000
        R.push(0x10); // 5476e5: push 0x10
        R.push(0x2); // 5476e7: push 2
        R.push((R.ecx >>> 0)); // 5476e9: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5476ea: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5476f0: call 0x7c1e30
        R.fcom(R.st[0], 50.0); R.fpop(); // 5476f5: fcomp qword ptr [0x968ff8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5476fb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5476fd: test ah, 0x41
        if (!R.zf) { pc = 0x547708; continue; } // 547700: jne 0x547708
        pc = 0x547702; continue;
      case 0x547702:
        R.ebp = (R.add((R.ebp >>> 0), 0x200000, 32)) | 0; // 547702: add ebp, 0x200000
        pc = 0x547708; continue;
      case 0x547708:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547708: mov eax, dword ptr [esi + 0x61]
        R.push(0x14); // 54770b: push 0x14
        R.push((R.eax >>> 0)); // 54770d: push eax
        R.push((R.esi >>> 0)); // 54770e: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 54770f: call 0x543540
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 547714: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 547717: cmp al, 7
        if (R.cL) { pc = 0x54774d; continue; } // 547719: jl 0x54774d
        pc = 0x54771b; continue;
      case 0x54771b:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54771b: mov eax, dword ptr [esi + 0x61]
        R.push(0x14); // 54771e: push 0x14
        R.push((R.eax >>> 0)); // 547720: push eax
        R.push((R.esi >>> 0)); // 547721: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 547722: call 0x543540
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547727: mov edx, dword ptr [esi + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54772a: mov bl, al
        R.eax = (0x88888889) | 0; // 54772c: mov eax, 0x88888889
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 547731: add esp, 0xc
        R.ecx = (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 547734: movsx ecx, word ptr [edx + 5]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 547738: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 54773a: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 54773c: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 54773f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 547741: shr eax, 0x1f
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 547744: movsx ecx, bl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 547747: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 547749: cmp ecx, edx
        if (!R.cL) { pc = 0x547753; continue; } // 54774b: jge 0x547753
        pc = 0x54774d; continue;
      case 0x54774d:
        R.ebp = (R.add((R.ebp >>> 0), 0x400000, 32)) | 0; // 54774d: add ebp, 0x400000
        pc = 0x547753; continue;
      case 0x547753:
        R.ebx = (R.pop()) | 0; // 547753: pop ebx
        R.eax = ((R.ebp >>> 0)) | 0; // 547754: mov eax, ebp
        R.esi = (R.pop()) | 0; // 547756: pop esi
        R.ebp = (R.pop()) | 0; // 547757: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 547758: add esp, 0xc
        return R.ret(0); // 54775b: ret 
      case 0x54775c:
        R.esi = (R.pop()) | 0; // 54775c: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54775d: xor eax, eax
        R.ebp = (R.pop()) | 0; // 54775f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 547760: add esp, 0xc
        return R.ret(0); // 547763: ret 
      default: throw new Error(`f_5470d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
