// 0x4ce4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cd6d0=4tc, 4d0c60=5c, 4d49a0=2tc, 53b610=1, 53b620=1, 547a10=3, 547d90=3, 54a110=0t, 54c5b0=2tc, 54cdb0=2tc, 5e8290=9, 600a50=5, 68d020=0t, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 68d1f0=1tc, 69fc60=1tc, 7549b0=1tc, 7a6e20=0t, 7a6e30=3tc, 7f7270=1tc, 844780=5tcf, 846920=6tcf, 849f00=3tc, 85e410=0t, 85fc50=7tc, 866830=2tcf, 8b2880=2tc, 8c2180=5tc, 8c28c0=3tc, 8c38b0=1tc, 8c5410=1tc, 8c5430=1tc, 8c61e0=1tc, 8c7560=3tc, 8cd150=1tc, 8e82f0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ce4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ce4e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ce4e0:
        R.push((R.ebp >>> 0)); // 4ce4e0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 4ce4e1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 4ce4e3: and esp, 0xfffffff8
        R.push(0xffffffff); // 4ce4e6: push -1
        R.push(0x956dfb); // 4ce4e8: push 0x956dfb
        R.eax = (0) | 0; // 4ce4ed: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4ce4f3: push eax
        /* fs */ // 4ce4f4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x34c, 32)) | 0; // 4ce4fb: sub esp, 0x34c
        R.push((R.ebx >>> 0)); // 4ce501: push ebx
        R.push((R.esi >>> 0)); // 4ce502: push esi
        R.push((R.edi >>> 0)); // 4ce503: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 4ce504: mov ebx, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ce506: xor edi, edi
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 4ce508: lea ecx, [esp + 0x88]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 4ce50f: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 4ce513: mov dword ptr [esp + 0x3c], 0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x40060000); // 4ce51b: mov dword ptr [esp + 0x40], 0x40060000
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 4ce523: mov dword ptr [esp + 0x24], edi
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4ce527: call 0x85e410
        R.ecx = (((R.esp + 0xd9) | 0)) | 0; // 4ce52c: lea ecx, [esp + 0xd9]
        R.m.w32(((R.esp + 0x360) | 0) >>> 0, (R.edi >>> 0)); // 4ce533: mov dword ptr [esp + 0x360], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ce53a: call 0x54a110
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4ce53f: lea ecx, [esp + 0x58]
        R.m.w32(((R.esp + 0x360) | 0) >>> 0, 0x1); // 4ce543: mov dword ptr [esp + 0x360], 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 4ce54e: mov dword ptr [esp + 0x20], edi
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4ce552: call 0x68d020
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 4ce557: lea ecx, [esp + 0x78]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x2); // 4ce55b: mov byte ptr [esp + 0x360], 2
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4ce563: call 0x68d020
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4ce568: lea ecx, [esp + 0x108]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x3); // 4ce56f: mov byte ptr [esp + 0x360], 3
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4ce577: call 0x85e410
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 4ce57c: lea ecx, [esp + 0xf8]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x4); // 4ce583: mov byte ptr [esp + 0x360], 4
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edi >>> 0)); // 4ce58b: mov dword ptr [esp + 0x68], edi
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4ce58f: call 0x68d020
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ce594: mov esi, dword ptr [ebp + 8]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x5); // 4ce597: mov byte ptr [esp + 0x360], 5
        R.push((R.esi >>> 0)); // 4ce59f: push esi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 4ce5a0: mov dword ptr [esp + 0x3c], edi
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ce5a4: movsx eax, byte ptr [esi + 0x5b]
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ce5a8: movsx ecx, byte ptr [esi + 0x57]
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ce5ac: movsx edx, byte ptr [esi + 0x59]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce5b0: sub eax, ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce5b2: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.eax + R.edx + -0x9) | 0)) | 0; // 4ce5b8: lea eax, [eax + edx - 9]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 4ce5bc: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 4ce5c0: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.0033333333333333335; // 4ce5c4: fmul qword ptr [0x968e60]
        R.m.wf64(((R.esp + 0x70) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce5ca: fstp qword ptr [esp + 0x70]
        R.call(0x8cd150, { n: 1, thisEcx: true, calleeClean: true }); // 4ce5ce: call 0x8cd150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce5d3: test eax, eax
        if (R.zf) { pc = 0x4ce60b; continue; } // 4ce5d5: je 0x4ce60b
        pc = 0x4ce5d7; continue;
      case 0x4ce5d7:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 4ce5d7: lea ecx, [esp + 0x4c]
        R.push(0x2); // 4ce5db: push 2
        R.push((R.ecx >>> 0)); // 4ce5dd: push ecx
        R.ecx = (0xae2c90) | 0; // 4ce5de: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4ce5e3: call 0x54c5b0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce5e8: mov dl, byte ptr [0xae2c88]
        R.push(0x3); // 4ce5ee: push 3
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 4ce5f0: lea eax, [esp + 0x50]
        R.push((R.edx >>> 0)); // 4ce5f4: push edx
        R.push((R.eax >>> 0)); // 4ce5f5: push eax
        R.push((R.esi >>> 0)); // 4ce5f6: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 4ce5f7: mov ecx, ebx
        R.m.w8(((R.esp + 0x370) | 0) >>> 0, 0x6); // 4ce5f9: mov byte ptr [esp + 0x370], 6
        R.call(0x4cd6d0, { n: 4, thisEcx: true, calleeClean: true }); // 4ce601: call 0x4cd6d0
        pc = 0x4cf449; continue; // 4ce606: jmp 0x4cf449
      case 0x4ce60b:
        R.eax = (R.m.u32(((R.ebx + 0x34) | 0) >>> 0)) | 0; // 4ce60b: mov eax, dword ptr [ebx + 0x34]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ce60e: cmp eax, edi
        if (R.zf) { pc = 0x4cec96; continue; } // 4ce610: je 0x4cec96
        pc = 0x4ce616; continue;
      case 0x4ce616:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4ce616: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4ce619: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebx + 0x34) | 0) >>> 0)) | 0; // 4ce61c: mov ecx, dword ptr [ebx + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4ce61f: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ce624: cmp eax, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4ce626: mov dword ptr [esp + 0xc], eax
        if (R.zf) { pc = 0x4cec96; continue; } // 4ce62a: je 0x4cec96
        pc = 0x4ce630; continue;
      case 0x4ce630:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ce630: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ce632: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4ce634: cmp edx, ecx
        if (!R.zf) { pc = 0x4cec76; continue; } // 4ce636: jne 0x4cec76
        pc = 0x4ce63c; continue;
      case 0x4ce63c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x62) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce63c: mov dl, byte ptr [eax + 0x62]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 4ce63f: test dl, dl
        if (R.zf) { pc = 0x4cec76; continue; } // 4ce641: je 0x4cec76
        pc = 0x4ce647; continue;
      case 0x4ce647:
        R.edx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 4ce647: mov edx, dword ptr [eax + 0x59]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 4ce64a: cmp edx, -1
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce64d: mov edx, dword ptr [0xae23b4]
        if (!R.zf) { pc = 0x4ce701; continue; } // 4ce653: jne 0x4ce701
        pc = 0x4ce659; continue;
      case 0x4ce659:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4ce659: cmp esi, edi
        if (!R.zf) { pc = 0x4ce661; continue; } // 4ce65b: jne 0x4ce661
        pc = 0x4ce65d; continue;
      case 0x4ce65d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4ce65d: xor ecx, ecx
        pc = 0x4ce694; continue; // 4ce65f: jmp 0x4ce694
      case 0x4ce661:
        R.sub((R.ecx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 4ce661: cmp ecx, dword ptr [0xae2364]
        if (R.cL) { pc = 0x4ce66d; continue; } // 4ce667: jl 0x4ce66d
        pc = 0x4ce669; continue;
      case 0x4ce669:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4ce669: xor ecx, ecx
        pc = 0x4ce694; continue; // 4ce66b: jmp 0x4ce694
      case 0x4ce66d:
        R.ebx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4ce66d: lea ebx, [ecx + ecx*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4ce670: shl ebx, 4
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce673: sub ebx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ce675: mov ecx, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.ebx + R.ecx) | 0) >>> 0)) | 0; // 4ce67b: mov ecx, dword ptr [ebx + ecx]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4ce67e: cmp ecx, edi
        if (!R.cL) { pc = 0x4ce686; continue; } // 4ce680: jge 0x4ce686
        pc = 0x4ce682; continue;
      case 0x4ce682:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4ce682: xor ecx, ecx
        pc = 0x4ce694; continue; // 4ce684: jmp 0x4ce694
      case 0x4ce686:
        R.ebx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4ce686: mov ebx, dword ptr [0xae1050]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4ce68c: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ce68f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32)) | 0; // 4ce692: add ecx, dword ptr [ebx]
        pc = 0x4ce694; continue;
      case 0x4ce694:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4ce694: cmp ecx, edi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.ecx >>> 0)); // 4ce696: mov dword ptr [0xae1080], ecx
        if (R.zf) { pc = 0x4ce6b0; continue; } // 4ce69c: je 0x4ce6b0
        pc = 0x4ce69e; continue;
      case 0x4ce69e:
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4ce69e: mov ecx, dword ptr [ecx + 4]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4ce6a1: lea edi, [ecx + ecx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4ce6a4: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce6a7: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4ce6a9: add ecx, edx
        R.ebx = (((R.ecx + R.edi * 4) | 0)) | 0; // 4ce6ab: lea ebx, [ecx + edi*4]
        pc = 0x4ce6b2; continue; // 4ce6ae: jmp 0x4ce6b2
      case 0x4ce6b0:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4ce6b0: xor ebx, ebx
        pc = 0x4ce6b2; continue;
      case 0x4ce6b2:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce6b2: mov ecx, dword ptr [eax + 4]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4ce6b5: lea edi, [ecx + ecx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4ce6b8: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce6bb: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4ce6bd: add ecx, edx
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 4ce6bf: lea ecx, [ecx + edi*4]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 4ce6c2: cmp ebx, ecx
        if (R.zf) { pc = 0x4ce6ff; continue; } // 4ce6c4: je 0x4ce6ff
        pc = 0x4ce6c6; continue;
      case 0x4ce6c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce6c6: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4ce6c9: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4ce6cc: cmp cl, 5
        if (R.zf) { pc = 0x4ce6ff; continue; } // 4ce6cf: je 0x4ce6ff
        pc = 0x4ce6d1; continue;
      case 0x4ce6d1:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ce6d1: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 4ce6d5: push eax
        R.ecx = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 4ce6d6: mov ecx, dword ptr [edx + 0x34]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4ce6d9: call 0x68d1f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ce6de: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ce6e0: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ce6e6: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ce6e9: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce6ec: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x8) | 0)) | 0; // 4ce6ee: lea eax, [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce6f2: mov cl, byte ptr [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4ce6f6: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce6f8: mov byte ptr [eax], cl
        pc = 0x4cec76; continue; // 4ce6fa: jmp 0x4cec76
      case 0x4ce6ff:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ce6ff: xor edi, edi
        pc = 0x4ce701; continue;
      case 0x4ce701:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce701: mov cl, byte ptr [eax + 0x50]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ce704: test cl, cl
        if (!R.zf) { pc = 0x4cec69; continue; } // 4ce706: jne 0x4cec69
        pc = 0x4ce70c; continue;
      case 0x4ce70c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce70c: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4ce70f: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4ce712: cmp cl, 5
        if (!R.zf) { pc = 0x4ce791; continue; } // 4ce715: jne 0x4ce791
        pc = 0x4ce717; continue;
      case 0x4ce717:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce717: mov eax, dword ptr [eax + 4]
        R.push((R.edi >>> 0)); // 4ce71a: push edi
        R.push(0x8); // 4ce71b: push 8
        R.push(0x1); // 4ce71d: push 1
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce71f: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 4ce725: push edi
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce726: lea edi, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce729: add edx, eax
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4ce72b: mov ecx, dword ptr [ecx + 0x856]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4ce731: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce734: add edi, eax
        R.edx = (((R.edx + R.edi * 4) | 0)) | 0; // 4ce736: lea edx, [edx + edi*4]
        R.push((R.edx >>> 0)); // 4ce739: push edx
        R.push((R.esi >>> 0)); // 4ce73a: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 4ce73b: call 0x846920
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); // 4ce740: fcom qword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 4ce744: fst qword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce748: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce74a: test ah, 0x41
        if (!R.zf) { pc = 0x4ce76a; continue; } // 4ce74d: jne 0x4ce76a
        pc = 0x4ce74f; continue;
      case 0x4ce74f:
        R.fcom(R.st[0], 3.15); // 4ce74f: fcom qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce755: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ce757: test ah, 1
        if (!R.zf) { pc = 0x4ce76a; continue; } // 4ce75a: jne 0x4ce76a
        pc = 0x4ce75c; continue;
      case 0x4ce75c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce75c: mov eax, dword ptr [esp + 0xc]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce760: fstp qword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4ce764: mov dword ptr [esp + 0x24], eax
        pc = 0x4ce77c; continue; // 4ce768: jmp 0x4ce77c
      case 0x4ce76a:
        R.fpop(); // 4ce76a: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4ce76c: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 4ce774: mov dword ptr [esp + 0x18], 0
        pc = 0x4ce77c; continue;
      case 0x4ce77c:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 4ce77c: mov dword ptr [esp + 0x4c], 0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x0); // 4ce784: mov dword ptr [esp + 0x50], 0
        pc = 0x4ceae2; continue; // 4ce78c: jmp 0x4ceae2
      case 0x4ce791:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 4ce791: cmp cl, 6
        if (!R.zf) { pc = 0x4ce82c; continue; } // 4ce794: jne 0x4ce82c
        pc = 0x4ce79a; continue;
      case 0x4ce79a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce79a: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce79d: mov ecx, dword ptr [0xde1f54]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce7a3: add edx, eax
        R.push((R.edi >>> 0)); // 4ce7a5: push edi
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce7a6: lea ebx, [eax + eax*8]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4ce7a9: mov ecx, dword ptr [ecx + 0x856]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4ce7af: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce7b2: add ebx, eax
        R.edx = (((R.edx + R.ebx * 4) | 0)) | 0; // 4ce7b4: lea edx, [edx + ebx*4]
        R.push((R.edx >>> 0)); // 4ce7b7: push edx
        R.push((R.esi >>> 0)); // 4ce7b8: push esi
        R.call(0x849f00, { n: 3, thisEcx: true, calleeClean: true }); // 4ce7b9: call 0x849f00
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ce7be: mov byte ptr [esp + 0x48], al
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce7c2: mov eax, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 4ce7c7: mov edx, dword ptr [esp + 0x48]
        R.push((R.edi >>> 0)); // 4ce7cb: push edi
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4ce7cc: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ce7d2: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 4ce7d6: push edx
        R.push(0x1); // 4ce7d7: push 1
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce7d9: mov eax, dword ptr [eax + 4]
        R.push((R.edi >>> 0)); // 4ce7dc: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce7dd: mov edi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce7e3: lea edx, [eax + eax*8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce7e6: add edi, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ce7e8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce7eb: add edx, eax
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 4ce7ed: lea eax, [edi + edx*4]
        R.push((R.eax >>> 0)); // 4ce7f0: push eax
        R.push((R.esi >>> 0)); // 4ce7f1: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 4ce7f2: call 0x846920
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); // 4ce7f7: fcom qword ptr [esp + 0x3c]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 4ce7fb: fst qword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce7ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce801: test ah, 0x41
        if (!R.zf) { pc = 0x4ce76a; continue; } // 4ce804: jne 0x4ce76a
        pc = 0x4ce80a; continue;
      case 0x4ce80a:
        R.fcom(R.st[0], 3.15); // 4ce80a: fcom qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce810: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ce812: test ah, 1
        if (!R.zf) { pc = 0x4ce76a; continue; } // 4ce815: jne 0x4ce76a
        pc = 0x4ce81b; continue;
      case 0x4ce81b:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce81b: mov ecx, dword ptr [esp + 0xc]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce81f: fstp qword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 4ce823: mov dword ptr [esp + 0x24], ecx
        pc = 0x4ce77c; continue; // 4ce827: jmp 0x4ce77c
      case 0x4ce82c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce82c: mov bl, byte ptr [eax + 0x4f]
        R.ecx = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 4ce82f: mov ecx, dword ptr [eax + 0x59]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shr(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4ce832: shr bl, 4
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4ce835: cmp ecx, -1
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4ce838: mov byte ptr [esp + 0x48], bl
        if (R.zf) { pc = 0x4ce863; continue; } // 4ce83c: je 0x4ce863
        pc = 0x4ce83e; continue;
      case 0x4ce83e:
        R.push((R.ecx >>> 0)); // 4ce83e: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce83f: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 4ce845: call 0x8c61e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ce84a: mov ecx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 4ce84c: push esi
        R.call(0x8e82f0, { n: 1, thisEcx: true, calleeClean: true }); // 4ce84d: call 0x8e82f0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ce852: cmp eax, edi
        if (R.zf) { pc = 0x4ce859; continue; } // 4ce854: je 0x4ce859
        pc = 0x4ce856; continue;
      case 0x4ce856:
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4ce856: mov byte ptr [eax + 5], bl
        pc = 0x4ce859; continue;
      case 0x4ce859:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce859: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce85d: mov edx, dword ptr [0xae23b4]
        pc = 0x4ce863; continue;
      case 0x4ce863:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce863: mov cl, byte ptr [eax + 0x61]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce866: mov eax, dword ptr [eax + 4]
        R.push(0x0); // 4ce869: push 0
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 4ce86b: mov edi, dword ptr [esp + 0x4c]
        R.push(0x0); // 4ce86f: push 0
        R.push((R.ecx >>> 0)); // 4ce871: push ecx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce872: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce875: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ce877: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce87a: add ecx, eax
        R.push((R.edi >>> 0)); // 4ce87c: push edi
        R.push(0xffffffff); // 4ce87d: push -1
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4ce87f: lea edx, [edx + ecx*4]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 4ce882: lea ecx, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 4ce889: push edx
        R.push((R.esi >>> 0)); // 4ce88a: push esi
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 4ce88b: call 0x85fc50
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 4ce890: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4ce897: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 4ce89e: push eax
        R.push((R.esi >>> 0)); // 4ce89f: push esi
        R.call(0x866830, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 4ce8a0: call 0x866830
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4ce8a5: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 4ce8a9: fild dword ptr [esp + 0x34]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 4ce8ad: fst qword ptr [esp + 0x4c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 4ce8b1: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce8b7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce8b9: test ah, 0x41
        if (!R.zf) { pc = 0x4cead2; continue; } // 4ce8bc: jne 0x4cead2
        pc = 0x4ce8c2; continue;
      case 0x4ce8c2:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4ce8c2: lea ecx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 4ce8c9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ce8ca: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 4ce8ce: push esi
        R.call(0x866830, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 4ce8cf: call 0x866830
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4ce8d4: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4ce8d8: mov eax, dword ptr [esi + 0x69]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 4ce8db: fild dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce8df: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce8e1: mov eax, dword ptr [esp + 0xc]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x4c) | 0)); // 4ce8e5: fdiv qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x6c) | 0)); // 4ce8e9: fsub qword ptr [esp + 0x6c]
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce8ed: fstp qword ptr [esp + 0x14]
        if (R.zf) { pc = 0x4ce988; continue; } // 4ce8f1: je 0x4ce988
        pc = 0x4ce8f7; continue;
      case 0x4ce8f7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce8f7: mov dl, byte ptr [eax + 0x61]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 4ce8fa: cmp dl, 0xb
        if (R.zf) { pc = 0x4ce988; continue; } // 4ce8fd: je 0x4ce988
        pc = 0x4ce903; continue;
      case 0x4ce903:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce903: mov eax, dword ptr [eax + 4]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce906: mov ebx, dword ptr [0xae23b4]
        R.push(0x0); // 4ce90c: push 0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce90e: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 4ce914: push edx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce915: lea edx, [eax + eax*8]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4ce918: mov ecx, dword ptr [ecx + 0x856]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce91e: add ebx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ce920: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce923: add edx, eax
        R.push(0x0); // 4ce925: push 0
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 4ce927: lea eax, [ebx + edx*4]
        R.push((R.eax >>> 0)); // 4ce92a: push eax
        R.push((R.esi >>> 0)); // 4ce92b: push esi
        R.call(0x844780, { n: 5, thisEcx: true, calleeClean: true, float: true }); // 4ce92c: call 0x844780
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce931: mov ecx, dword ptr [esp + 0xc]
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce935: fstp qword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce939: mov dl, byte ptr [ecx + 0x61]
        R.push((R.edx >>> 0)); // 4ce93c: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4ce93d: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ce942: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce945: test eax, eax
        if (R.zf) { pc = 0x4ce9bc; continue; } // 4ce947: je 0x4ce9bc
        pc = 0x4ce949; continue;
      case 0x4ce949:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce949: mov eax, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ce94e: mov edx, dword ptr [esp + 0xc]
        R.push(0x0); // 4ce952: push 0
        R.push((R.edi >>> 0)); // 4ce954: push edi
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4ce955: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4ce95b: mov eax, dword ptr [edx + 4]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce95e: mov edi, dword ptr [0xae23b4]
        R.push(0x0); // 4ce964: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce966: lea edx, [eax + eax*8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce969: add edi, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ce96b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce96e: add edx, eax
        R.push(0x0); // 4ce970: push 0
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 4ce972: lea eax, [edi + edx*4]
        R.push((R.eax >>> 0)); // 4ce975: push eax
        R.push((R.esi >>> 0)); // 4ce976: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 4ce977: call 0x846920
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x2c) | 0)); // 4ce97c: fadd qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.5; // 4ce980: fmul qword ptr [0x968968]
        pc = 0x4ce9b8; continue; // 4ce986: jmp 0x4ce9b8
      case 0x4ce988:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce988: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ce98b: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4ce991: push 0
        R.push((R.edi >>> 0)); // 4ce993: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ce994: mov edi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ce99a: lea edx, [eax + eax*8]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4ce99d: mov ecx, dword ptr [ecx + 0x856]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce9a3: add edi, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ce9a5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce9a8: add edx, eax
        R.push(0x0); // 4ce9aa: push 0
        R.push(0x0); // 4ce9ac: push 0
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 4ce9ae: lea eax, [edi + edx*4]
        R.push((R.eax >>> 0)); // 4ce9b1: push eax
        R.push((R.esi >>> 0)); // 4ce9b2: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 4ce9b3: call 0x846920
        pc = 0x4ce9b8; continue;
      case 0x4ce9b8:
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce9b8: fstp qword ptr [esp + 0x2c]
        pc = 0x4ce9bc; continue;
      case 0x4ce9bc:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ce9bc: mov edx, dword ptr [0xae2d0c]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4ce9c2: mov edi, dword ptr [0xae2364]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ce9c8: test esi, esi
        if (!R.zf) { pc = 0x4ce9d0; continue; } // 4ce9ca: jne 0x4ce9d0
        pc = 0x4ce9cc; continue;
      case 0x4ce9cc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce9cc: xor eax, eax
        pc = 0x4ce9fb; continue; // 4ce9ce: jmp 0x4ce9fb
      case 0x4ce9d0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ce9d0: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ce9d2: cmp eax, edi
        if (R.cL) { pc = 0x4ce9da; continue; } // 4ce9d4: jl 0x4ce9da
        pc = 0x4ce9d6; continue;
      case 0x4ce9d6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce9d6: xor eax, eax
        pc = 0x4ce9fb; continue; // 4ce9d8: jmp 0x4ce9fb
      case 0x4ce9da:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ce9da: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ce9dd: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ce9e0: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4ce9e2: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce9e5: test eax, eax
        if (!R.cL) { pc = 0x4ce9ed; continue; } // 4ce9e7: jge 0x4ce9ed
        pc = 0x4ce9e9; continue;
      case 0x4ce9e9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce9e9: xor eax, eax
        pc = 0x4ce9fb; continue; // 4ce9eb: jmp 0x4ce9fb
      case 0x4ce9ed:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4ce9ed: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ce9f3: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4ce9f6: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4ce9f9: add eax, dword ptr [ecx]
        pc = 0x4ce9fb; continue;
      case 0x4ce9fb:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4ce9fb: fld qword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce9ff: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cea01: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4ceabd; continue; } // 4cea06: je 0x4ceabd
        pc = 0x4cea0c; continue;
      case 0x4cea0c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cea0c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cea0f: mov ecx, dword ptr [0xae23b4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cea15: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4cea18: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cea1b: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cea1d: add eax, ecx
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 4cea1f: lea eax, [eax + ebx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cea22: test eax, eax
        if (R.zf) { pc = 0x4ceabd; continue; } // 4cea24: je 0x4ceabd
        pc = 0x4cea2a; continue;
      case 0x4cea2a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cea2a: test esi, esi
        if (!R.zf) { pc = 0x4cea32; continue; } // 4cea2c: jne 0x4cea32
        pc = 0x4cea2e; continue;
      case 0x4cea2e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cea2e: xor eax, eax
        pc = 0x4cea5d; continue; // 4cea30: jmp 0x4cea5d
      case 0x4cea32:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cea32: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4cea34: cmp eax, edi
        if (R.cL) { pc = 0x4cea3c; continue; } // 4cea36: jl 0x4cea3c
        pc = 0x4cea38; continue;
      case 0x4cea38:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cea38: xor eax, eax
        pc = 0x4cea5d; continue; // 4cea3a: jmp 0x4cea5d
      case 0x4cea3c:
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 4cea3c: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4cea3f: shl edi, 4
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4cea42: sub edi, eax
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 4cea44: mov eax, dword ptr [edi + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cea47: test eax, eax
        if (!R.cL) { pc = 0x4cea4f; continue; } // 4cea49: jge 0x4cea4f
        pc = 0x4cea4b; continue;
      case 0x4cea4b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cea4b: xor eax, eax
        pc = 0x4cea5d; continue; // 4cea4d: jmp 0x4cea5d
      case 0x4cea4f:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cea4f: mov edx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cea55: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cea58: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 4cea5b: add eax, dword ptr [edx]
        pc = 0x4cea5d; continue;
      case 0x4cea5d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cea5d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cea5f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4cea78; continue; } // 4cea64: je 0x4cea78
        pc = 0x4cea66; continue;
      case 0x4cea66:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cea66: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cea69: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cea6c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cea6f: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cea71: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cea73: lea eax, [ecx + edx*4]
        pc = 0x4cea7a; continue; // 4cea76: jmp 0x4cea7a
      case 0x4cea78:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cea78: xor eax, eax
        pc = 0x4cea7a; continue;
      case 0x4cea7a:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cea7a: mov ecx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cea7e: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x4) | 0) >>> 0), 32); // 4cea80: cmp eax, dword ptr [ecx + 4]
        if (!R.zf) { pc = 0x4ceabd; continue; } // 4cea83: jne 0x4ceabd
        pc = 0x4cea85; continue;
      case 0x4cea85:
        R.fcom(R.st[0], 0.99); // 4cea85: fcom qword ptr [0x968e50]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 4cea8b: mov dword ptr [esp + 0x28], 1
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cea93: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cea95: test ah, 1
        if (!R.zf) { pc = 0x4ceac5; continue; } // 4cea98: jne 0x4ceac5
        pc = 0x4cea9a; continue;
      case 0x4cea9a:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 4cea9a: fld qword ptr [esp + 0x2c]
        R.fcom(R.st[0], 3.15); R.fpop(); // 4cea9e: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ceaa4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ceaa6: test ah, 0x41
        if (R.zf) { pc = 0x4ceac5; continue; } // 4ceaa9: je 0x4ceac5
        pc = 0x4ceaab; continue;
      case 0x4ceaab:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x33333333); // 4ceaab: mov dword ptr [esp + 0x2c], 0x33333333
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x40093333); // 4ceab3: mov dword ptr [esp + 0x30], 0x40093333
        pc = 0x4ceac5; continue; // 4ceabb: jmp 0x4ceac5
      case 0x4ceabd:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 4ceabd: mov dword ptr [esp + 0x28], 0
        pc = 0x4ceac5; continue;
      case 0x4ceac5:
        R.fcom(R.st[0], 0.6); R.fpop(); // 4ceac5: fcomp qword ptr [0x968e48]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ceacb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ceacd: test ah, 1
        if (R.zf) { pc = 0x4ceae2; continue; } // 4cead0: je 0x4ceae2
        pc = 0x4cead2; continue;
      case 0x4cead2:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4cead2: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 4ceada: mov dword ptr [esp + 0x18], 0
        pc = 0x4ceae2; continue;
      case 0x4ceae2:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ceae2: mov edx, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceae6: mov al, byte ptr [edx + 0x61]
        R.push((R.eax >>> 0)); // 4ceae9: push eax
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 4ceaea: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ceaef: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ceaf2: test eax, eax
        if (R.zf) { pc = 0x4ceb0c; continue; } // 4ceaf4: je 0x4ceb0c
        pc = 0x4ceaf6; continue;
      case 0x4ceaf6:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4ceaf6: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ceaf9: test eax, eax
        if (!R.zf) { pc = 0x4ceb0c; continue; } // 4ceafb: jne 0x4ceb0c
        pc = 0x4ceafd; continue;
      case 0x4ceafd:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4ceafd: mov ecx, dword ptr [0xb7434c]
        R.call(0x7a6e20, { n: 0, thisEcx: true, calleeClean: false }); // 4ceb03: call 0x7a6e20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4ceb08: test al, al
        if (R.zf) { pc = 0x4ceb68; continue; } // 4ceb0a: je 0x4ceb68
        pc = 0x4ceb0c; continue;
      case 0x4ceb0c:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4ceb0c: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.5); R.fpop(); // 4ceb10: fcomp qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ceb16: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ceb18: test ah, 0x41
        if (!R.zf) { pc = 0x4ceb78; continue; } // 4ceb1b: jne 0x4ceb78
        pc = 0x4ceb1d; continue;
      case 0x4ceb1d:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ceb1d: mov ecx, dword ptr [esp + 0xc]
        R.push(0x0); // 4ceb21: push 0
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4ceb23: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ceb26: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ceb2c: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ceb2e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ceb31: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ceb34: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4ceb36: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ceb39: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 4ceb3f: push edx
        R.push((R.esi >>> 0)); // 4ceb40: push esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 4ceb41: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ceb46: test eax, eax
        if (R.zf) { pc = 0x4ceb78; continue; } // 4ceb48: je 0x4ceb78
        pc = 0x4ceb4a; continue;
      case 0x4ceb4a:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4ceb4a: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4ceb4f: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ceb55: mov edx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 4ceb59: push eax
        R.push((R.ecx >>> 0)); // 4ceb5a: push ecx
        R.ecx = (((R.edx + 0x2d) | 0)) | 0; // 4ceb5b: lea ecx, [edx + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4ceb5e: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x5a, 32); // 4ceb63: cmp eax, 0x5a
        if (!R.cL) { pc = 0x4ceb78; continue; } // 4ceb66: jge 0x4ceb78
        pc = 0x4ceb68; continue;
      case 0x4ceb68:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4ceb68: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 4ceb70: mov dword ptr [esp + 0x18], 0
        pc = 0x4ceb78; continue;
      case 0x4ceb78:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4ceb78: lea eax, [esp + 0xc]
        R.push(0x4); // 4ceb7c: push 4
        R.push((R.eax >>> 0)); // 4ceb7e: push eax
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 4ceb7f: lea ecx, [esp + 0x60]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4ceb83: call 0x68d0d0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4ceb88: lea ecx, [esp + 0x14]
        R.push(0x8); // 4ceb8c: push 8
        R.push((R.ecx >>> 0)); // 4ceb8e: push ecx
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 4ceb8f: lea ecx, [esp + 0x80]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4ceb96: call 0x68d0d0
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 4ceb9b: fld qword ptr [esp + 0x4c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 4ceb9f: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ceba5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4ceba7: test ah, 0x40
        if (!R.zf) { pc = 0x4cec76; continue; } // 4cebaa: jne 0x4cec76
        pc = 0x4cebb0; continue;
      case 0x4cebb0:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4cebb0: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.9); R.fpop(); // 4cebb4: fcomp qword ptr [0x9689d8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cebba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cebbc: test ah, 1
        if (R.zf) { pc = 0x4cec17; continue; } // 4cebbf: je 0x4cec17
        pc = 0x4cebc1; continue;
      case 0x4cebc1:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4cebc1: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.8); R.fpop(); // 4cebc5: fcomp qword ptr [0x9689b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cebcb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cebcd: test ah, 0x41
        if (!R.zf) { pc = 0x4cebe3; continue; } // 4cebd0: jne 0x4cebe3
        pc = 0x4cebd2; continue;
      case 0x4cebd2:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 4cebd2: fld qword ptr [esp + 0x2c]
        R.fcom(R.st[0], 3.15); R.fpop(); // 4cebd6: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cebdc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cebde: test ah, 0x41
        if (R.zf) { pc = 0x4cec28; continue; } // 4cebe1: je 0x4cec28
        pc = 0x4cebe3; continue;
      case 0x4cebe3:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4cebe3: fld qword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.7); R.fpop(); // 4cebe7: fcomp qword ptr [0x968e40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cebed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cebef: test ah, 0x41
        if (!R.zf) { pc = 0x4cec05; continue; } // 4cebf2: jne 0x4cec05
        pc = 0x4cebf4; continue;
      case 0x4cebf4:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 4cebf4: fld qword ptr [esp + 0x2c]
        R.fcom(R.st[0], 3.5); R.fpop(); // 4cebf8: fcomp qword ptr [0x968e38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cebfe: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cec00: test ah, 0x41
        if (R.zf) { pc = 0x4cec17; continue; } // 4cec03: je 0x4cec17
        pc = 0x4cec05; continue;
      case 0x4cec05:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4cec05: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cec09: test eax, eax
        if (R.zf) { pc = 0x4cec76; continue; } // 4cec0b: je 0x4cec76
        pc = 0x4cec0d; continue;
      case 0x4cec0d:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cec0d: mov edx, dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 4cec11: mov dword ptr [esp + 0x20], edx
        pc = 0x4cec76; continue; // 4cec15: jmp 0x4cec76
      case 0x4cec17:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 4cec17: fld qword ptr [esp + 0x2c]
        R.fcom(R.st[0], 3.15); R.fpop(); // 4cec1b: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cec21: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cec23: test ah, 0x41
        if (!R.zf) { pc = 0x4cec2e; continue; } // 4cec26: jne 0x4cec2e
        pc = 0x4cec28; continue;
      case 0x4cec28:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 4cec28: fld qword ptr [esp + 0x2c]
        pc = 0x4cec34; continue; // 4cec2c: jmp 0x4cec34
      case 0x4cec2e:
        R.fpush(3.15); // 4cec2e: fld qword ptr [0x968e58]
        pc = 0x4cec34; continue;
      case 0x4cec34:
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); // 4cec34: fst qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x14) | 0)); // 4cec38: fmul qword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); // 4cec3c: fcom qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cec40: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cec42: test ah, 0x41
        if (!R.zf) { pc = 0x4cec55; continue; } // 4cec45: jne 0x4cec55
        pc = 0x4cec47; continue;
      case 0x4cec47:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cec47: mov eax, dword ptr [esp + 0xc]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 4cec4b: fstp qword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4cec4f: mov dword ptr [esp + 0x24], eax
        pc = 0x4cec76; continue; // 4cec53: jmp 0x4cec76
      case 0x4cec55:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4cec55: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cec59: test eax, eax
        R.fpop(); // 4cec5b: fstp st(0)
        if (R.zf) { pc = 0x4cec76; continue; } // 4cec5d: je 0x4cec76
        pc = 0x4cec5f; continue;
      case 0x4cec5f:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cec5f: mov ecx, dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 4cec63: mov dword ptr [esp + 0x20], ecx
        pc = 0x4cec76; continue; // 4cec67: jmp 0x4cec76
      case 0x4cec69:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 4cec69: cmp cl, 2
        if (!R.zf) { pc = 0x4cec76; continue; } // 4cec6c: jne 0x4cec76
        pc = 0x4cec6e; continue;
      case 0x4cec6e:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x1); // 4cec6e: mov dword ptr [esp + 0x38], 1
        pc = 0x4cec76; continue;
      case 0x4cec76:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cec76: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 4cec7a: mov ecx, dword ptr [edx + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cec7d: call 0x68d1b0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4cec82: xor edi, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4cec84: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4cec88: cmp eax, edi
        if (!R.zf) { pc = 0x4ce630; continue; } // 4cec8a: jne 0x4ce630
        pc = 0x4cec90; continue;
      case 0x4cec90:
        R.sub(R.m.u32(((R.esp + 0x38) | 0) >>> 0), (R.edi >>> 0), 32); // 4cec90: cmp dword ptr [esp + 0x38], edi
        if (!R.zf) { pc = 0x4cecab; continue; } // 4cec94: jne 0x4cecab
        pc = 0x4cec96; continue;
      case 0x4cec96:
        R.sub(R.m.u32(((R.esi + 0x69) | 0) >>> 0), (R.edi >>> 0), 32); // 4cec96: cmp dword ptr [esi + 0x69], edi
        if (R.zf) { pc = 0x4cecaf; continue; } // 4cec99: je 0x4cecaf
        pc = 0x4cec9b; continue;
      case 0x4cec9b:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 4cec9b: mov ecx, dword ptr [0xb67a44]
        R.push((R.esi >>> 0)); // 4ceca1: push esi
        R.call(0x69fc60, { n: 1, thisEcx: true, calleeClean: true }); // 4ceca2: call 0x69fc60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4ceca7: test al, al
        if (R.zf) { pc = 0x4cecaf; continue; } // 4ceca9: je 0x4cecaf
        pc = 0x4cecab; continue;
      case 0x4cecab:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 4cecab: mov dword ptr [esp + 0x24], edi
        pc = 0x4cecaf; continue;
      case 0x4cecaf:
        R.ecx = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 4cecaf: mov ecx, dword ptr [esp + 0x7a]
        R.eax = (R.m.u32(((R.esp + 0x5a) | 0) >>> 0)) | 0; // 4cecb3: mov eax, dword ptr [esp + 0x5a]
        R.m.w32(((R.esp + 0x82) | 0) >>> 0, (R.ecx >>> 0)); // 4cecb7: mov dword ptr [esp + 0x82], ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4cecbe: lea ecx, [esp + 0x58]
        R.m.w32(((R.esp + 0x62) | 0) >>> 0, (R.eax >>> 0)); // 4cecc2: mov dword ptr [esp + 0x62], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cecc6: call 0x68d1b0
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4ceccb: mov ebx, dword ptr [esp + 0x24]
        R.edi = ((R.eax >>> 0)) | 0; // 4ceccf: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4cecd1: test edi, edi
        if (R.zf) { pc = 0x4ced79; continue; } // 4cecd3: je 0x4ced79
        pc = 0x4cecd9; continue;
      case 0x4cecd9:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 4cecd9: lea ecx, [esp + 0x78]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cecdd: call 0x68d1b0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cece2: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cece4: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4cece7: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4ceceb: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cecef: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4cecf1: cmp eax, ebx
        if (!R.zf) { pc = 0x4ced1b; continue; } // 4cecf3: jne 0x4ced1b
        pc = 0x4cecf5; continue;
      case 0x4cecf5:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4cecf5: mov ecx, dword ptr [esp + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cecf9: test ecx, ecx
        if (!R.zf) { pc = 0x4ced1b; continue; } // 4cecfb: jne 0x4ced1b
        pc = 0x4cecfd; continue;
      case 0x4cecfd:
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, 0x2); // 4cecfd: mov byte ptr [eax + 0x50], 2
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 4ced01: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.esi >>> 0)); // 4ced07: push esi
        R.call(0x7549b0, { n: 1, thisEcx: true, calleeClean: true }); // 4ced08: call 0x7549b0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ced0d: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 4ced13: push esi
        R.call(0x8c5410, { n: 1, thisEcx: true, calleeClean: true }); // 4ced14: call 0x8c5410
        pc = 0x4ced66; continue; // 4ced19: jmp 0x4ced66
      case 0x4ced1b:
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, 0x1); // 4ced1b: mov byte ptr [eax + 0x50], 1
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4ced1f: mov edi, dword ptr [edi]
        R.eax = (R.m.u32(((R.edi + 0x59) | 0) >>> 0)) | 0; // 4ced21: mov eax, dword ptr [edi + 0x59]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4ced24: cmp eax, -1
        if (R.zf) { pc = 0x4ced39; continue; } // 4ced27: je 0x4ced39
        pc = 0x4ced29; continue;
      case 0x4ced29:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ced29: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4ced2f: push ebx
        R.push((R.eax >>> 0)); // 4ced30: push eax
        R.push((R.esi >>> 0)); // 4ced31: push esi
        R.call(0x8c28c0, { n: 3, thisEcx: true, calleeClean: true }); // 4ced32: call 0x8c28c0
        pc = 0x4ced66; continue; // 4ced37: jmp 0x4ced66
      case 0x4ced39:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4ced39: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ced3d: cmp eax, edi
        if (!R.zf) { pc = 0x4ced59; continue; } // 4ced3f: jne 0x4ced59
        pc = 0x4ced41; continue;
      case 0x4ced41:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4ced41: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ced44: test ecx, ecx
        if (R.zf) { pc = 0x4ced59; continue; } // 4ced46: je 0x4ced59
        pc = 0x4ced48; continue;
      case 0x4ced48:
        R.sub(R.m.u8(((R.eax + 0x61) | 0) >>> 0), 0xb, 8); // 4ced48: cmp byte ptr [eax + 0x61], 0xb
        if (!R.zf) { pc = 0x4ced59; continue; } // 4ced4c: jne 0x4ced59
        pc = 0x4ced4e; continue;
      case 0x4ced4e:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4ced4e: test ebx, ebx
        if (!R.zf) { pc = 0x4ced59; continue; } // 4ced50: jne 0x4ced59
        pc = 0x4ced52; continue;
      case 0x4ced52:
        R.eax = (0x1) | 0; // 4ced52: mov eax, 1
        pc = 0x4ced5b; continue; // 4ced57: jmp 0x4ced5b
      case 0x4ced59:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ced59: xor eax, eax
        pc = 0x4ced5b; continue;
      case 0x4ced5b:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ced5b: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 4ced5f: push eax
        R.push((R.edi >>> 0)); // 4ced60: push edi
        R.call(0x4d49a0, { n: 2, thisEcx: true, calleeClean: true }); // 4ced61: call 0x4d49a0
        pc = 0x4ced66; continue;
      case 0x4ced66:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4ced66: lea ecx, [esp + 0x58]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4ced6a: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 4ced6f: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4ced71: test edi, edi
        if (!R.zf) { pc = 0x4cecd9; continue; } // 4ced73: jne 0x4cecd9
        pc = 0x4ced79; continue;
      case 0x4ced79:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4ced79: test ebx, ebx
        if (R.zf) { pc = 0x4cf071; continue; } // 4ced7b: je 0x4cf071
        pc = 0x4ced81; continue;
      case 0x4ced81:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ced81: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.ecx >>> 0)); // 4ced83: mov dword ptr [esp + 0x88], ecx
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4ced8a: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 4ced8d: mov dword ptr [esp + 0x8c], edx
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4ced94: mov eax, dword ptr [ebx + 8]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 4ced97: mov dword ptr [esp + 0x90], eax
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4ced9e: mov ecx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 4ceda1: mov dword ptr [esp + 0x94], ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4ceda8: mov ecx, ebx
        R.edx = (((R.esp + 0x88) | 0)) | 0; // 4cedaa: lea edx, [esp + 0x88]
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 4cedb1: lea eax, [esp + 0x98]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cedb8: sub ecx, edx
        R.edx = (0x3) | 0; // 4cedba: mov edx, 3
        pc = 0x4cedbf; continue;
      case 0x4cedbf:
        R.edi = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4cedbf: mov edi, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 4cedc2: mov dword ptr [eax], edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cedc4: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cedc7: dec edx
        if (!R.zf) { pc = 0x4cedbf; continue; } // 4cedc8: jne 0x4cedbf
        pc = 0x4cedca; continue;
      case 0x4cedca:
        R.edi = (((R.esp + 0xa4) | 0)) | 0; // 4cedca: lea edi, [esp + 0xa4]
        R.eax = (0x5) | 0; // 4cedd1: mov eax, 5
        pc = 0x4cedd6; continue;
      case 0x4cedd6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cedd6: mov dl, byte ptr [edi + ecx]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cedd9: mov byte ptr [edi], dl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4ceddb: inc edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4ceddc: dec eax
        if (!R.zf) { pc = 0x4cedd6; continue; } // 4ceddd: jne 0x4cedd6
        pc = 0x4ceddf; continue;
      case 0x4ceddf:
        R.eax = (R.m.u32(((R.ebx + 0x21) | 0) >>> 0)) | 0; // 4ceddf: mov eax, dword ptr [ebx + 0x21]
        R.ecx = (((R.ebx + 0x25) | 0)) | 0; // 4cede2: lea ecx, [ebx + 0x25]
        R.edx = (((R.esp + 0x6c) | 0)) | 0; // 4cede5: lea edx, [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 4cede9: push ecx
        R.push((R.edx >>> 0)); // 4cedea: push edx
        R.ecx = (((R.esp + 0xb5) | 0)) | 0; // 4cedeb: lea ecx, [esp + 0xb5]
        R.m.w32(((R.esp + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 4cedf2: mov dword ptr [esp + 0xb1], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cedf9: call 0x417c10
        R.eax = (((R.ebx + 0x2d) | 0)) | 0; // 4cedfe: lea eax, [ebx + 0x2d]
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 4cee01: lea ecx, [esp + 0x6c]
        R.push((R.eax >>> 0)); // 4cee05: push eax
        R.push((R.ecx >>> 0)); // 4cee06: push ecx
        R.ecx = (((R.esp + 0xbd) | 0)) | 0; // 4cee07: lea ecx, [esp + 0xbd]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cee0e: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee13: mov dl, byte ptr [ebx + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xbd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee16: mov al, byte ptr [esp + 0xbd]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cee1d: shl dl, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cee20: sar dl, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee23: xor dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cee25: and dl, 0x3f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee28: xor al, dl
        R.m.w8(((R.esp + 0xbd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cee2a: mov byte ptr [esp + 0xbd], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee31: mov cl, byte ptr [ebx + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cee34: shl cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cee36: sar cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee38: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cee3a: and cl, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee3d: xor al, cl
        R.m.w8(((R.esp + 0xbd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cee3f: mov byte ptr [esp + 0xbd], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee46: mov cl, byte ptr [ebx + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cee49: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee4b: xor dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cee4d: and dl, 0x7f
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cee50: xor dl, cl
        R.m.w8(((R.esp + 0xbd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cee52: mov byte ptr [esp + 0xbd], dl
        R.eax = (R.m.u32(((R.ebx + 0x36) | 0) >>> 0)) | 0; // 4cee59: mov eax, dword ptr [ebx + 0x36]
        R.m.w32(((R.esp + 0xbe) | 0) >>> 0, (R.eax >>> 0)); // 4cee5c: mov dword ptr [esp + 0xbe], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee63: mov cl, byte ptr [ebx + 0x3a]
        R.m.w8(((R.esp + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cee66: mov byte ptr [esp + 0xc2], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cee6d: mov dx, word ptr [ebx + 0x3b]
        R.m.w16(((R.esp + 0xc3) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4cee71: mov word ptr [esp + 0xc3], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee79: mov al, byte ptr [ebx + 0x3d]
        R.m.w8(((R.esp + 0xc5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cee7c: mov byte ptr [esp + 0xc5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee83: mov cl, byte ptr [ebx + 0x3e]
        R.m.w8(((R.esp + 0xc6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cee86: mov byte ptr [esp + 0xc6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cee8d: mov dl, byte ptr [ebx + 0x3f]
        R.m.w8(((R.esp + 0xc7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cee90: mov byte ptr [esp + 0xc7], dl
        R.eax = (R.m.u32(((R.ebx + 0x40) | 0) >>> 0)) | 0; // 4cee97: mov eax, dword ptr [ebx + 0x40]
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.eax >>> 0)); // 4cee9a: mov dword ptr [esp + 0xc8], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceea1: mov cl, byte ptr [ebx + 0x44]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ceea4: mov byte ptr [esp + 0xcc], cl
        R.edx = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 4ceeab: mov edx, dword ptr [ebx + 0x45]
        R.m.w32(((R.esp + 0xcd) | 0) >>> 0, (R.edx >>> 0)); // 4ceeae: mov dword ptr [esp + 0xcd], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceeb5: mov al, byte ptr [ebx + 0x49]
        R.m.w8(((R.esp + 0xd1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ceeb8: mov byte ptr [esp + 0xd1], al
        R.ecx = (R.m.u32(((R.ebx + 0x4a) | 0) >>> 0)) | 0; // 4ceebf: mov ecx, dword ptr [ebx + 0x4a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceec2: mov al, byte ptr [esp + 0xd7]
        R.m.w32(((R.esp + 0xd2) | 0) >>> 0, (R.ecx >>> 0)); // 4ceec9: mov dword ptr [esp + 0xd2], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceed0: mov dl, byte ptr [ebx + 0x4e]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ceed3: mov cl, al
        R.m.w8(((R.esp + 0xd6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ceed5: mov byte ptr [esp + 0xd6], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceedc: mov dl, byte ptr [ebx + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ceedf: xor cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4ceee1: and cl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ceee4: xor al, cl
        R.m.w8(((R.esp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ceee6: mov byte ptr [esp + 0xd7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ceeed: mov cl, byte ptr [ebx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ceef0: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4ceef2: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ceef4: xor al, cl
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 4ceef6: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ceefa: mov byte ptr [esp + 0xd7], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cef01: mov dl, byte ptr [ebx + 0x50]
        R.eax = (((R.ebx + 0x51) | 0)) | 0; // 4cef04: lea eax, [ebx + 0x51]
        R.m.w8(((R.esp + 0xd8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cef07: mov byte ptr [esp + 0xd8], dl
        R.push((R.eax >>> 0)); // 4cef0e: push eax
        R.push((R.ecx >>> 0)); // 4cef0f: push ecx
        R.ecx = (((R.esp + 0xe1) | 0)) | 0; // 4cef10: lea ecx, [esp + 0xe1]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cef17: call 0x417c10
        R.edx = (R.m.u32(((R.ebx + 0x59) | 0) >>> 0)) | 0; // 4cef1c: mov edx, dword ptr [ebx + 0x59]
        R.m.w32(((R.esp + 0xe1) | 0) >>> 0, (R.edx >>> 0)); // 4cef1f: mov dword ptr [esp + 0xe1], edx
        R.eax = (R.m.u32(((R.ebx + 0x5d) | 0) >>> 0)) | 0; // 4cef26: mov eax, dword ptr [ebx + 0x5d]
        R.m.w32(((R.esp + 0xe5) | 0) >>> 0, (R.eax >>> 0)); // 4cef29: mov dword ptr [esp + 0xe5], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cef30: mov cl, byte ptr [ebx + 0x61]
        R.m.w8(((R.esp + 0xe9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cef33: mov byte ptr [esp + 0xe9], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x62) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cef3a: mov dl, byte ptr [ebx + 0x62]
        R.eax = (((R.ebx + 0x63) | 0)) | 0; // 4cef3d: lea eax, [ebx + 0x63]
        R.m.w8(((R.esp + 0xea) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cef40: mov byte ptr [esp + 0xea], dl
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cef47: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0xeb) | 0) >>> 0, (R.ecx >>> 0)); // 4cef49: mov dword ptr [esp + 0xeb], ecx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cef50: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xef) | 0) >>> 0, (R.edx >>> 0)); // 4cef53: mov dword ptr [esp + 0xef], edx
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 4cef5a: mov eax, dword ptr [eax + 8]
        R.m.w32(((R.esp + 0xf3) | 0) >>> 0, (R.eax >>> 0)); // 4cef5d: mov dword ptr [esp + 0xf3], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xbd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cef64: mov al, byte ptr [esp + 0xbd]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cef6b: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4cef6d: cmp al, 5
        if (R.zf) { pc = 0x4cf096; continue; } // 4cef6f: je 0x4cf096
        pc = 0x4cef75; continue;
      case 0x4cef75:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 4cef75: cmp al, 6
        if (R.zf) { pc = 0x4cf096; continue; } // 4cef77: je 0x4cf096
        pc = 0x4cef7d; continue;
      case 0x4cef7d:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 4cef7d: fld qword ptr [esp + 0x3c]
        R.fcom(R.st[0], 10.0); R.fpop(); // 4cef81: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cef87: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cef89: test ah, 0x41
        if (!R.zf) { pc = 0x4cf096; continue; } // 4cef8c: jne 0x4cf096
        pc = 0x4cef92; continue;
      case 0x4cef92:
        R.fpush(40.0); // 4cef92: fld qword ptr [0x968e30]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x3c) | 0)); // 4cef98: fsub qword ptr [esp + 0x3c]
        R.fpush(5.0); // 4cef9c: fld qword ptr [0x9688a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4cefa2: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cefa4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cefa6: test ah, 0x41
        if (!R.zf) { pc = 0x4cefb3; continue; } // 4cefa9: jne 0x4cefb3
        pc = 0x4cefab; continue;
      case 0x4cefab:
        R.fpop(); // 4cefab: fstp st(0)
        R.fpush(5.0); // 4cefad: fld qword ptr [0x9688a0]
        pc = 0x4cefb3; continue;
      case 0x4cefb3:
        R.ftol(); // 4cefb3: call 0x945640
        R.push((R.eax >>> 0)); // 4cefb8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cefb9: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cefbe: movsx ecx, byte ptr [esi + 0x59]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cefc2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cefc5: cmp ecx, eax
        if (R.cLE) { pc = 0x4cf096; continue; } // 4cefc7: jle 0x4cf096
        pc = 0x4cefcd; continue;
      case 0x4cefcd:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 4cefcd: mov eax, dword ptr [esp + 0x8c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cefd4: cmp eax, -1
        if (R.cLE) { pc = 0x4cf096; continue; } // 4cefd7: jle 0x4cf096
        pc = 0x4cefdd; continue;
      case 0x4cefdd:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cefdd: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cefe3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cefe6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cefe9: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cefeb: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cefed: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 4ceff0: mov ecx, dword ptr [ecx + edx*4 + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ceff7: test ecx, ecx
        if (R.zf) { pc = 0x4cf096; continue; } // 4ceff9: je 0x4cf096
        pc = 0x4cefff; continue;
      case 0x4cefff:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1194, 16); // 4cefff: cmp word ptr [eax + 0x80], 0x1194
        if (!R.cLE) { pc = 0x4cf018; continue; } // 4cf008: jg 0x4cf018
        pc = 0x4cf00a; continue;
      case 0x4cf00a:
        R.push(0x4); // 4cf00a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cf00c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cf011: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf014: test eax, eax
        if (!R.zf) { pc = 0x4cf096; continue; } // 4cf016: jne 0x4cf096
        pc = 0x4cf018; continue;
      case 0x4cf018:
        R.push(0x2); // 4cf018: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cf01a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cf01f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf022: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 4cf024: mov eax, dword ptr [esp + 0x8c]
        R.push(0x1); // 4cf02b: push 1
        if (R.zf) { pc = 0x4cf052; continue; } // 4cf02d: je 0x4cf052
        pc = 0x4cf02f; continue;
      case 0x4cf02f:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf02f: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf035: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf038: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf03b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf03d: add ecx, eax
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 4cf03f: mov edx, dword ptr [ecx + edx*4 + 0xcf]
        R.push((R.edx >>> 0)); // 4cf046: push edx
        R.push((R.esi >>> 0)); // 4cf047: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 4cf048: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cf04d: add esp, 0xc
        pc = 0x4cf096; continue; // 4cf050: jmp 0x4cf096
      case 0x4cf052:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf052: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf058: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf05b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf05e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf060: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cf062: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4cf065: push eax
        R.push((R.esi >>> 0)); // 4cf066: push esi
        R.call(0x547d90, { n: 3, thisEcx: false, calleeClean: false }); // 4cf067: call 0x547d90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cf06c: add esp, 0xc
        pc = 0x4cf096; continue; // 4cf06f: jmp 0x4cf096
      case 0x4cf071:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cf071: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf075: test eax, eax
        if (R.zf) { pc = 0x4cf096; continue; } // 4cf077: je 0x4cf096
        pc = 0x4cf079; continue;
      case 0x4cf079:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf079: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf07b: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf081: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf084: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf087: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xb) | 0)) | 0; // 4cf089: lea eax, [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf08d: mov cl, byte ptr [ecx + edx + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4cf091: or cl, 0x80
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf094: mov byte ptr [eax], cl
        pc = 0x4cf096; continue;
      case 0x4cf096:
        R.eax = (R.m.u32(((R.esp + 0x5a) | 0) >>> 0)) | 0; // 4cf096: mov eax, dword ptr [esp + 0x5a]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4cf09a: lea ecx, [esp + 0x58]
        R.m.w32(((R.esp + 0x62) | 0) >>> 0, (R.eax >>> 0)); // 4cf09e: mov dword ptr [esp + 0x62], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf0a2: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 4cf0a7: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4cf0a9: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 4cf0ab: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x4cf3a8; continue; } // 4cf0af: je 0x4cf3a8
        pc = 0x4cf0b5; continue;
      case 0x4cf0b5:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cf0b5: test ebx, ebx
        if (R.zf) { pc = 0x4cf354; continue; } // 4cf0b7: je 0x4cf354
        pc = 0x4cf0bd; continue;
      case 0x4cf0bd:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf0bd: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 4cf0bf: mov eax, dword ptr [esp + 0x8c]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4cf0c6: mov edx, dword ptr [ecx + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4cf0c9: cmp edx, eax
        R.eax = (R.m.u32(((R.esp + 0xe1) | 0) >>> 0)) | 0; // 4cf0cb: mov eax, dword ptr [esp + 0xe1]
        if (R.zf) { pc = 0x4cf145; continue; } // 4cf0d2: je 0x4cf145
        pc = 0x4cf0d4; continue;
      case 0x4cf0d4:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cf0d4: cmp eax, -1
        if (R.zf) { pc = 0x4cf129; continue; } // 4cf0d7: je 0x4cf129
        pc = 0x4cf0d9; continue;
      case 0x4cf0d9:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cf0d9: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 4cf0dd: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cf0e0: test ecx, ecx
        if (!R.zf) { pc = 0x4cf118; continue; } // 4cf0e2: jne 0x4cf118
        pc = 0x4cf0e4; continue;
      case 0x4cf0e4:
        R.push(0xe); // 4cf0e4: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4cf0e6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cf0eb: add esp, 4
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 4cf0ee: mov dword ptr [esp + 0x38], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf0f2: test eax, eax
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x7); // 4cf0f4: mov byte ptr [esp + 0x360], 7
        if (R.zf) { pc = 0x4cf107; continue; } // 4cf0fc: je 0x4cf107
        pc = 0x4cf0fe; continue;
      case 0x4cf0fe:
        R.ecx = ((R.eax >>> 0)) | 0; // 4cf0fe: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4cf100: call 0x68d020
        pc = 0x4cf109; continue; // 4cf105: jmp 0x4cf109
      case 0x4cf107:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf107: xor eax, eax
        pc = 0x4cf109; continue;
      case 0x4cf109:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cf109: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x5); // 4cf10d: mov byte ptr [esp + 0x360], 5
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 4cf115: mov dword ptr [ecx + 0x38], eax
        pc = 0x4cf118; continue;
      case 0x4cf118:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cf118: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf11c: mov edx, dword ptr [edi]
        R.push(0x6f); // 4cf11e: push 0x6f
        R.push((R.edx >>> 0)); // 4cf120: push edx
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 4cf121: mov ecx, dword ptr [eax + 0x38]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4cf124: call 0x68d0d0
        pc = 0x4cf129; continue;
      case 0x4cf129:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf129: mov ecx, dword ptr [edi]
        R.push(0x4); // 4cf12b: push 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf12d: add ecx, 4
        R.push((R.ecx >>> 0)); // 4cf130: push ecx
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 4cf131: lea ecx, [esp + 0x100]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4cf138: call 0x68d0d0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf13d: mov edx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 4cf13f: push edx
        pc = 0x4cf35d; continue; // 4cf140: jmp 0x4cf35d
      case 0x4cf145:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cf145: cmp eax, -1
        if (!R.zf) { pc = 0x4cf385; continue; } // 4cf148: jne 0x4cf385
        pc = 0x4cf14e; continue;
      case 0x4cf14e:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cf14e: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.esp + 0x88) | 0)) | 0; // 4cf154: lea eax, [esp + 0x88]
        R.push((R.eax >>> 0)); // 4cf15b: push eax
        R.call(0x8c38b0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf15c: call 0x8c38b0
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 4cf161: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 4cf163: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cf165: inc eax
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 4cf166: mov dword ptr [esp + 0x68], eax
        if (!R.zf) { pc = 0x4cf31b; continue; } // 4cf16a: jne 0x4cf31b
        pc = 0x4cf170; continue;
      case 0x4cf170:
        R.ecx = (R.m.u32(((R.esp + 0xe9) | 0) >>> 0)) | 0; // 4cf170: mov ecx, dword ptr [esp + 0xe9]
        R.push((R.ecx >>> 0)); // 4cf177: push ecx
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 4cf178: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cf17d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf180: test eax, eax
        if (R.zf) { pc = 0x4cf23a; continue; } // 4cf182: je 0x4cf23a
        pc = 0x4cf188; continue;
      case 0x4cf188:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4cf188: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf18b: test eax, eax
        if (!R.zf) { pc = 0x4cf23a; continue; } // 4cf18d: jne 0x4cf23a
        pc = 0x4cf193; continue;
      case 0x4cf193:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4cf193: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 4cf197: lea eax, [esp + 0x48]
        R.push((R.edx >>> 0)); // 4cf19b: push edx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 4cf19c: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 4cf1a0: push eax
        R.push((R.ecx >>> 0)); // 4cf1a1: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4cf1a2: mov ecx, dword ptr [0xb7434c]
        R.call(0x7a6e30, { n: 3, thisEcx: true, calleeClean: true }); // 4cf1a8: call 0x7a6e30
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 4cf1ad: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf1b1: test eax, eax
        if (R.cL) { pc = 0x4cf1d1; continue; } // 4cf1b3: jl 0x4cf1d1
        pc = 0x4cf1b5; continue;
      case 0x4cf1b5:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2368) | 0) >>> 0), 32); // 4cf1b5: cmp eax, dword ptr [0xae2368]
        if (!R.cLE) { pc = 0x4cf1d1; continue; } // 4cf1bb: jg 0x4cf1d1
        pc = 0x4cf1bd; continue;
      case 0x4cf1bd:
        R.edx = ((R.eax >>> 0)) | 0; // 4cf1bd: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf1bf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf1c2: add edx, eax
        R.eax = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 4cf1c4: mov eax, dword ptr [0xae23c0]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 4cf1c9: lea ecx, [eax + edx*4]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 4cf1cc: mov dword ptr [esi + 0x69], ecx
        pc = 0x4cf23a; continue; // 4cf1cf: jmp 0x4cf23a
      case 0x4cf1d1:
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 4cf1d1: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x258) | 0)) | 0; // 4cf1d8: lea eax, [esp + 0x258]
        R.push((R.edx >>> 0)); // 4cf1df: push edx
        R.push((R.eax >>> 0)); // 4cf1e0: push eax
        R.push(0x0); // 4cf1e1: push 0
        R.push(0x0); // 4cf1e3: push 0
        R.push(0x9a8190); // 4cf1e5: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4cf1ea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cf1ef: add esp, 0x14
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 4cf1f2: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x258) | 0)) | 0; // 4cf1f9: lea edx, [esp + 0x258]
        R.push(0x13b4); // 4cf200: push 0x13b4
        R.push((R.ecx >>> 0)); // 4cf205: push ecx
        R.push((R.edx >>> 0)); // 4cf206: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4cf207: call 0x90d130
        R.push((R.eax >>> 0)); // 4cf20c: push eax
        R.push(0x9870e8); // 4cf20d: push 0x9870e8
        R.push(0xae24d0); // 4cf212: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4cf217: call 0x944c9f
        R.push(0x0); // 4cf21c: push 0
        R.push(0xae24d0); // 4cf21e: push 0xae24d0
        R.push(0x9870e0); // 4cf223: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4cf228: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4cf22d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4cf230: mov dword ptr [0xb67a34], 0
        pc = 0x4cf23a; continue;
      case 0x4cf23a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cf23a: test esi, esi
        if (!R.zf) { pc = 0x4cf242; continue; } // 4cf23c: jne 0x4cf242
        pc = 0x4cf23e; continue;
      case 0x4cf23e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf23e: xor eax, eax
        pc = 0x4cf279; continue; // 4cf240: jmp 0x4cf279
      case 0x4cf242:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf242: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cf244: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cf24a: cmp eax, ecx
        if (R.cL) { pc = 0x4cf252; continue; } // 4cf24c: jl 0x4cf252
        pc = 0x4cf24e; continue;
      case 0x4cf24e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf24e: xor eax, eax
        pc = 0x4cf279; continue; // 4cf250: jmp 0x4cf279
      case 0x4cf252:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf252: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf258: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf25b: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf25e: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cf260: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf263: test eax, eax
        if (!R.cL) { pc = 0x4cf26b; continue; } // 4cf265: jge 0x4cf26b
        pc = 0x4cf267; continue;
      case 0x4cf267:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf267: xor eax, eax
        pc = 0x4cf279; continue; // 4cf269: jmp 0x4cf279
      case 0x4cf26b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cf26b: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf271: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cf274: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4cf277: add eax, dword ptr [ecx]
        pc = 0x4cf279; continue;
      case 0x4cf279:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf279: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cf27b: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4cf2e9; continue; } // 4cf280: je 0x4cf2e9
        pc = 0x4cf282; continue;
      case 0x4cf282:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cf282: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf285: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf28b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf28d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf290: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf293: add edx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cf295: lea edi, [ecx + edx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4cf298: test edi, edi
        if (R.zf) { pc = 0x4cf2eb; continue; } // 4cf29a: je 0x4cf2eb
        pc = 0x4cf29c; continue;
      case 0x4cf29c:
        R.push(0x0); // 4cf29c: push 0
        R.push(0x0); // 4cf29e: push 0
        R.push(0x1); // 4cf2a0: push 1
        R.push(0x1); // 4cf2a2: push 1
        R.push((R.edi >>> 0)); // 4cf2a4: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4cf2a5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cf2aa: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf2ad: test eax, eax
        if (R.zf) { pc = 0x4cf2eb; continue; } // 4cf2af: je 0x4cf2eb
        pc = 0x4cf2b1; continue;
      case 0x4cf2b1:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4cf2b1: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 4cf2b4: mov ecx, dword ptr [0xde1f44]
        R.push(0x0); // 4cf2ba: push 0
        R.push((R.edx >>> 0)); // 4cf2bc: push edx
        R.call(0x8b2880, { n: 2, thisEcx: true, calleeClean: true }); // 4cf2bd: call 0x8b2880
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 4cf2c2: mov eax, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 4cf2c8: mov ecx, dword ptr [0xb74448]
        R.push((R.eax >>> 0)); // 4cf2ce: push eax
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 4cf2cf: call 0x7f7270
        R.logic(R.m.u8(((R.esp + 0xd6) | 0) >>> 0) & 0x4, 8); // 4cf2d4: test byte ptr [esp + 0xd6], 4
        if (R.zf) { pc = 0x4cf317; continue; } // 4cf2dc: je 0x4cf317
        pc = 0x4cf2de; continue;
      case 0x4cf2de:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cf2de: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf2e1: test eax, eax
        if (R.zf) { pc = 0x4cf317; continue; } // 4cf2e3: je 0x4cf317
        pc = 0x4cf2e5; continue;
      case 0x4cf2e5:
        R.push(0x1); // 4cf2e5: push 1
        pc = 0x4cf305; continue; // 4cf2e7: jmp 0x4cf305
      case 0x4cf2e9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4cf2e9: xor edi, edi
        pc = 0x4cf2eb; continue;
      case 0x4cf2eb:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4cf2eb: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf2ee: test eax, eax
        if (R.zf) { pc = 0x4cf317; continue; } // 4cf2f0: je 0x4cf317
        pc = 0x4cf2f2; continue;
      case 0x4cf2f2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf2f2: mov dl, byte ptr [esp + 0xd6]
        R.push(0x0); // 4cf2f9: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 4cf2fb: or dl, 4
        R.m.w8(((R.esp + 0xda) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cf2fe: mov byte ptr [esp + 0xda], dl
        pc = 0x4cf305; continue;
      case 0x4cf305:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cf305: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 4cf309: push -1
        R.push(0x0); // 4cf30b: push 0
        R.push((R.edi >>> 0)); // 4cf30d: push edi
        R.push((R.esi >>> 0)); // 4cf30e: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4cf30f: call 0x4d0c60
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 4cf314: mov dword ptr [esi + 0x52], eax
        pc = 0x4cf317; continue;
      case 0x4cf317:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cf317: mov edi, dword ptr [esp + 0x20]
        pc = 0x4cf31b; continue;
      case 0x4cf31b:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf31b: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cf31d: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4cf321: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 4cf322: mov ecx, dword ptr [edx + 0x34]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf325: call 0x68d1f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf32a: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf32c: mov edx, dword ptr [0xae2d0c]
        R.push((R.esi >>> 0)); // 4cf332: push esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf333: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf336: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf339: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x8) | 0)) | 0; // 4cf33b: lea eax, [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf33f: mov cl, byte ptr [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4cf343: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf345: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cf347: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c5430, { n: 1, thisEcx: true, calleeClean: true }); // 4cf34d: call 0x8c5430
        pc = 0x4cf385; continue; // 4cf352: jmp 0x4cf385
      case 0x4cf354:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cf354: mov edi, dword ptr [edi]
        R.sub(R.m.u8(((R.edi + 0x50) | 0) >>> 0), 0x3, 8); // 4cf356: cmp byte ptr [edi + 0x50], 3
        if (R.zf) { pc = 0x4cf385; continue; } // 4cf35a: je 0x4cf385
        pc = 0x4cf35c; continue;
      case 0x4cf35c:
        R.push((R.edi >>> 0)); // 4cf35c: push edi
        pc = 0x4cf35d; continue;
      case 0x4cf35d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cf35d: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 4cf361: mov ecx, dword ptr [eax + 0x34]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf364: call 0x68d1f0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf369: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf36b: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf371: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf374: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf377: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x8) | 0)) | 0; // 4cf379: lea eax, [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf37d: mov cl, byte ptr [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4cf381: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf383: mov byte ptr [eax], cl
        pc = 0x4cf385; continue;
      case 0x4cf385:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4cf385: lea ecx, [esp + 0x58]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf389: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 4cf38e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4cf390: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 4cf392: mov dword ptr [esp + 0x20], edi
        if (!R.zf) { pc = 0x4cf0b5; continue; } // 4cf396: jne 0x4cf0b5
        pc = 0x4cf39c; continue;
      case 0x4cf39c:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 4cf39c: mov eax, dword ptr [esp + 0x68]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf3a0: test eax, eax
        if (!R.zf) { pc = 0x4cf449; continue; } // 4cf3a2: jne 0x4cf449
        pc = 0x4cf3a8; continue;
      case 0x4cf3a8:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cf3a8: test ebx, ebx
        if (R.zf) { pc = 0x4cf449; continue; } // 4cf3aa: je 0x4cf449
        pc = 0x4cf3b0; continue;
      case 0x4cf3b0:
        R.sub(R.m.u32(((R.esp + 0xe1) | 0) >>> 0), 0xffffffff, 32); // 4cf3b0: cmp dword ptr [esp + 0xe1], -1
        if (R.zf) { pc = 0x4cf41a; continue; } // 4cf3b8: je 0x4cf41a
        pc = 0x4cf3ba; continue;
      case 0x4cf3ba:
        R.eax = (R.m.u32(((R.esp + 0xe9) | 0) >>> 0)) | 0; // 4cf3ba: mov eax, dword ptr [esp + 0xe9]
        R.push((R.eax >>> 0)); // 4cf3c1: push eax
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 4cf3c2: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cf3c7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf3ca: test eax, eax
        if (R.zf) { pc = 0x4cf3ec; continue; } // 4cf3cc: je 0x4cf3ec
        pc = 0x4cf3ce; continue;
      case 0x4cf3ce:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4cf3ce: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf3d1: test eax, eax
        if (!R.zf) { pc = 0x4cf3ec; continue; } // 4cf3d3: jne 0x4cf3ec
        pc = 0x4cf3d5; continue;
      case 0x4cf3d5:
        R.ecx = (((R.ebx + 0x6b) | 0)) | 0; // 4cf3d5: lea ecx, [ebx + 0x6b]
        R.edx = (((R.ebx + 0x67) | 0)) | 0; // 4cf3d8: lea edx, [ebx + 0x67]
        R.push((R.ecx >>> 0)); // 4cf3db: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4cf3dc: mov ecx, dword ptr [0xb7434c]
        R.ebx = (R.add((R.ebx >>> 0), 0x63, 32)) | 0; // 4cf3e2: add ebx, 0x63
        R.push((R.edx >>> 0)); // 4cf3e5: push edx
        R.push((R.ebx >>> 0)); // 4cf3e6: push ebx
        R.call(0x7a6e30, { n: 3, thisEcx: true, calleeClean: true }); // 4cf3e7: call 0x7a6e30
        pc = 0x4cf3ec; continue;
      case 0x4cf3ec:
        R.ecx = (R.m.u32(((R.esp + 0xe9) | 0) >>> 0)) | 0; // 4cf3ec: mov ecx, dword ptr [esp + 0xe9]
        R.eax = (((R.esp + 0xf8) | 0)) | 0; // 4cf3f3: lea eax, [esp + 0xf8]
        R.push((R.eax >>> 0)); // 4cf3fa: push eax
        R.eax = (R.m.u32(((R.esp + 0xe5) | 0) >>> 0)) | 0; // 4cf3fb: mov eax, dword ptr [esp + 0xe5]
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 4cf402: lea edx, [esp + 0x8c]
        R.push((R.ecx >>> 0)); // 4cf409: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cf40a: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 4cf410: push edx
        R.push((R.eax >>> 0)); // 4cf411: push eax
        R.push((R.esi >>> 0)); // 4cf412: push esi
        R.call(0x8c2180, { n: 5, thisEcx: true, calleeClean: true }); // 4cf413: call 0x8c2180
        pc = 0x4cf42d; continue; // 4cf418: jmp 0x4cf42d
      case 0x4cf41a:
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 4cf41a: lea ecx, [esp + 0x88]
        R.push(0x0); // 4cf421: push 0
        R.push((R.ecx >>> 0)); // 4cf423: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cf424: mov ecx, dword ptr [esp + 0x18]
        R.call(0x4d49a0, { n: 2, thisEcx: true, calleeClean: true }); // 4cf428: call 0x4d49a0
        pc = 0x4cf42d; continue;
      case 0x4cf42d:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf42d: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf42f: mov eax, dword ptr [0xae2d0c]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 4cf434: lea edx, [esi + esi*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf437: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4cf43a: sub edx, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf43c: mov cl, byte ptr [edx + eax + 0xb]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 4cf440: lea eax, [edx + eax + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cf444: and cl, 0x7f
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf447: mov byte ptr [eax], cl
        pc = 0x4cf449; continue;
      case 0x4cf449:
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 4cf449: lea ecx, [esp + 0xf8]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x4); // 4cf450: mov byte ptr [esp + 0x360], 4
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4cf458: call 0x68d040
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 4cf45d: lea ecx, [esp + 0x78]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x2); // 4cf461: mov byte ptr [esp + 0x360], 2
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4cf469: call 0x68d040
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 4cf46e: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x360) | 0) >>> 0, 0x1); // 4cf472: mov byte ptr [esp + 0x360], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4cf47a: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x358) | 0) >>> 0)) | 0; // 4cf47f: mov ecx, dword ptr [esp + 0x358]
        R.edi = (R.pop()) | 0; // 4cf486: pop edi
        R.esi = (R.pop()) | 0; // 4cf487: pop esi
        /* fs */ // 4cf488: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 4cf48f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4cf490: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4cf492: pop ebp
        return R.ret(1); // 4cf493: ret 4
      default: throw new Error(`f_4ce4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
