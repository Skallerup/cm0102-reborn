// 0x8be300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 600a50=5, 66f4e0=0, 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 68d2f0=1tc, 7f75f0=2tc, 8c6220=3tc, 8cc5b0=3tc, 8d0f60=1tc, 8d3090=1tc, 8e1780=2c, 8e5680=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8be300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8be300;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8be300:
        R.push(0xffffffff); // 8be300: push -1
        R.push(0x963a6a); // 8be302: push 0x963a6a
        R.eax = (0) | 0; // 8be307: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8be30d: push eax
        /* fs */ // 8be30e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 8be315: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 8be31b: push ebx
        R.push((R.ebp >>> 0)); // 8be31c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 8be31d: mov ebp, dword ptr [esp + 0x23c]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8be324: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8be326: push esi
        R.push((R.edi >>> 0)); // 8be327: push edi
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be328: mov ecx, dword ptr [ebp + 0xc]
        R.edi = (R.m.u32(((R.ebx + 0x85e) | 0) >>> 0)) | 0; // 8be32b: mov edi, dword ptr [ebx + 0x85e]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8be331: mov edx, dword ptr [ebp + 8]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8be334: or eax, 0xffffffff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8be337: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8be33b: mov dword ptr [esp + 0x1c], ecx
        R.ecx = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8be33f: mov ecx, dword ptr [ebx + 0x86e]
        R.m.w32(((R.ebx + 0x85e) | 0) >>> 0, (R.eax >>> 0)); // 8be345: mov dword ptr [ebx + 0x85e], eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be34b: mov eax, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8be34e: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8be352: mov dword ptr [esp + 0x28], edx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8be356: xor esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be358: mov dl, byte ptr [ecx + eax*8 + 1]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 8be35c: mov dword ptr [esp + 0x2c], esi
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8be360: test dl, dl
        if (!R.zf) { pc = 0x8be36c; continue; } // 8be362: jne 0x8be36c
        pc = 0x8be364; continue;
      case 0x8be364:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 8be364: mov dword ptr [esp + 0x2c], 1
        pc = 0x8be36c; continue;
      case 0x8be36c:
        R.sub(R.m.u32(((R.ebp + 0x1b) | 0) >>> 0), (R.esi >>> 0), 32); // 8be36c: cmp dword ptr [ebp + 0x1b], esi
        if (!R.zf) { pc = 0x8be375; continue; } // 8be36f: jne 0x8be375
        pc = 0x8be371; continue;
      case 0x8be371:
        R.m.w8(((R.ebp + 0x40) | 0) >>> 0, 0x0); // 8be371: mov byte ptr [ebp + 0x40], 0
        pc = 0x8be375; continue;
      case 0x8be375:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8be375: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8be378: mov ecx, dword ptr [ebx + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8be37b: cmp ecx, eax
        if (!R.zf) { pc = 0x8be471; continue; } // 8be37d: jne 0x8be471
        pc = 0x8be383; continue;
      case 0x8be383:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be383: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 8be385: add eax, 0x32
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8be388: cmp ecx, esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8be38a: mov dword ptr [ebx + 4], eax
        if (R.zf) { pc = 0x8be460; continue; } // 8be38d: je 0x8be460
        pc = 0x8be393; continue;
      case 0x8be393:
        R.edx = (((R.eax * 4) | 0)) | 0; // 8be393: lea edx, [eax*4]
        R.push((R.edx >>> 0)); // 8be39a: push edx
        R.push((R.ecx >>> 0)); // 8be39b: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8be39c: call 0x945667
        R.edx = ((R.eax >>> 0)) | 0; // 8be3a1: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8be3a3: add esp, 8
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8be3a6: cmp edx, esi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 8be3a8: mov dword ptr [ebx], edx
        if (!R.zf) { pc = 0x8be44b; continue; } // 8be3aa: jne 0x8be44b
        pc = 0x8be3b0; continue;
      case 0x8be3b0:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 8be3b0: lea eax, [esp + 0x34]
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 8be3b4: lea ecx, [esp + 0x134]
        R.push((R.eax >>> 0)); // 8be3bb: push eax
        R.push((R.ecx >>> 0)); // 8be3bc: push ecx
        R.push((R.esi >>> 0)); // 8be3bd: push esi
        R.push((R.esi >>> 0)); // 8be3be: push esi
        R.push(0xa8d514); // 8be3bf: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8be3c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8be3c9: add esp, 0x14
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 8be3cc: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 8be3d0: lea eax, [esp + 0x134]
        R.push(0xa8e940); // 8be3d7: push 0xa8e940
        R.push(0x4d2); // 8be3dc: push 0x4d2
        R.push((R.edx >>> 0)); // 8be3e1: push edx
        R.push((R.eax >>> 0)); // 8be3e2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8be3e3: call 0x90d130
        R.push((R.eax >>> 0)); // 8be3e8: push eax
        R.push(0x9a8120); // 8be3e9: push 0x9a8120
        R.push(0xae24d0); // 8be3ee: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8be3f3: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8be3f8: add esp, 0x1c
        R.push(0x9a8108); // 8be3fb: push 0x9a8108
        R.push(0xae28bc); // 8be400: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8be405: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8be40a: add esp, 8
        R.push(0xae24d0); // 8be40d: push 0xae24d0
        R.push(0x9a7ff8); // 8be412: push 0x9a7ff8
        R.push(0xae26c4); // 8be417: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8be41c: call 0x66f4e0
        R.push((R.esi >>> 0)); // 8be421: push esi
        R.push(0xae26c4); // 8be422: push 0xae26c4
        R.push(0xae28bc); // 8be427: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8be42c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8be431: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8be434: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 8be43a: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 8be43f: call 0x5a8f60
        R.push(0xffffffff); // 8be444: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 8be446: call 0x945934
        pc = 0x8be44b; continue;
      case 0x8be44b:
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8be44b: mov edi, dword ptr [ebx + 4]
        R.ecx = (0x32) | 0; // 8be44e: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be453: xor eax, eax
        R.edi = (((R.edx + R.edi * 4 + -0xc8) | 0)) | 0; // 8be455: lea edi, [edx + edi*4 - 0xc8]
        R.str('rep stosd'); // 8be45c: rep stosd dword ptr es:[edi], eax
        pc = 0x8be46d; continue; // 8be45e: jmp 0x8be46d
      case 0x8be460:
        R.push(0x4); // 8be460: push 4
        R.push((R.eax >>> 0)); // 8be462: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8be463: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8be468: add esp, 8
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 8be46b: mov dword ptr [ebx], eax
        pc = 0x8be46d; continue;
      case 0x8be46d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be46d: mov edi, dword ptr [esp + 0x10]
        pc = 0x8be471; continue;
      case 0x8be471:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8be471: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be474: mov edx, dword ptr [ebx]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8be476: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8be478: cmp eax, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 8be47a: mov dword ptr [esp + 0x24], esi
        if (R.cLE) { pc = 0x8be4e1; continue; } // 8be47e: jle 0x8be4e1
        pc = 0x8be480; continue;
      case 0x8be480:
        pc = 0x8be484; continue; // 8be480: jmp 0x8be484
      case 0x8be482:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8be482: xor esi, esi
        pc = 0x8be484; continue;
      case 0x8be484:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8be484: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8be486: cmp eax, esi
        if (R.zf) { pc = 0x8be4ba; continue; } // 8be488: je 0x8be4ba
        pc = 0x8be48a; continue;
      case 0x8be48a:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8be48a: mov esi, dword ptr [esp + 0x24]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8be48e: inc esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 8be48f: mov dword ptr [esp + 0x24], esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8be493: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 8be497: cmp dword ptr [eax + 0xc], esi
        if (!R.zf) { pc = 0x8be4d4; continue; } // 8be49a: jne 0x8be4d4
        pc = 0x8be49c; continue;
      case 0x8be49c:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8be49c: mov esi, dword ptr [esp + 0x28]
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 8be4a0: cmp dword ptr [eax + 8], esi
        if (!R.zf) { pc = 0x8be4ad; continue; } // 8be4a3: jne 0x8be4ad
        pc = 0x8be4a5; continue;
      case 0x8be4a5:
        R.edi = ((R.ecx >>> 0)) | 0; // 8be4a5: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8be4a7: mov dword ptr [esp + 0x10], edi
        pc = 0x8be4d4; continue; // 8be4ab: jmp 0x8be4d4
      case 0x8be4ad:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0xffffffff, 32); // 8be4ad: cmp dword ptr [esp + 0x14], -1
        if (!R.zf) { pc = 0x8be4d4; continue; } // 8be4b2: jne 0x8be4d4
        pc = 0x8be4b4; continue;
      case 0x8be4b4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8be4b4: mov dword ptr [esp + 0x14], ecx
        pc = 0x8be4d4; continue; // 8be4b8: jmp 0x8be4d4
      case 0x8be4ba:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 8be4ba: cmp edi, -1
        if (!R.zf) { pc = 0x8be4c5; continue; } // 8be4bd: jne 0x8be4c5
        pc = 0x8be4bf; continue;
      case 0x8be4bf:
        R.edi = ((R.ecx >>> 0)) | 0; // 8be4bf: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8be4c1: mov dword ptr [esp + 0x10], edi
        pc = 0x8be4c5; continue;
      case 0x8be4c5:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8be4c5: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 32); // 8be4c9: cmp eax, dword ptr [ebx + 8]
        if (R.zf) { pc = 0x8be4e1; continue; } // 8be4cc: je 0x8be4e1
        pc = 0x8be4ce; continue;
      case 0x8be4ce:
        R.sub(R.m.u32(((R.esp + 0x2c) | 0) >>> 0), (R.esi >>> 0), 32); // 8be4ce: cmp dword ptr [esp + 0x2c], esi
        if (!R.zf) { pc = 0x8be4e1; continue; } // 8be4d2: jne 0x8be4e1
        pc = 0x8be4d4; continue;
      case 0x8be4d4:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8be4d4: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8be4d7: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 8be4d8: add edx, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8be4db: cmp ecx, eax
        if (R.cL) { pc = 0x8be482; continue; } // 8be4dd: jl 0x8be482
        pc = 0x8be4df; continue;
      case 0x8be4df:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8be4df: xor esi, esi
        pc = 0x8be4e1; continue;
      case 0x8be4e1:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 8be4e1: cmp edi, -1
        if (!R.zf) { pc = 0x8be547; continue; } // 8be4e4: jne 0x8be547
        pc = 0x8be4e6; continue;
      case 0x8be4e6:
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 8be4e6: lea ecx, [esp + 0x134]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 8be4ed: lea edx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 8be4f1: push ecx
        R.push((R.edx >>> 0)); // 8be4f2: push edx
        R.push((R.esi >>> 0)); // 8be4f3: push esi
        R.push((R.esi >>> 0)); // 8be4f4: push esi
        R.push(0xa8d514); // 8be4f5: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8be4fa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8be4ff: add esp, 0x14
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 8be502: lea eax, [esp + 0x134]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8be509: lea ecx, [esp + 0x34]
        R.push(0x511); // 8be50d: push 0x511
        R.push((R.eax >>> 0)); // 8be512: push eax
        R.push((R.ecx >>> 0)); // 8be513: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8be514: call 0x90d130
        R.push((R.eax >>> 0)); // 8be519: push eax
        R.push(0x9870e8); // 8be51a: push 0x9870e8
        R.push(0xae24d0); // 8be51f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8be524: call 0x944c9f
        R.push((R.esi >>> 0)); // 8be529: push esi
        R.push(0xae24d0); // 8be52a: push 0xae24d0
        R.push(0x9870e0); // 8be52f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8be534: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8be539: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8be53c: mov dword ptr [0xb67a34], esi
        pc = 0x8be9b2; continue; // 8be542: jmp 0x8be9b2
      case 0x8be547:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be547: mov eax, dword ptr [ebx]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 8be549: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8be54c: cmp eax, esi
        if (R.zf) { pc = 0x8be558; continue; } // 8be54e: je 0x8be558
        pc = 0x8be550; continue;
      case 0x8be550:
        R.push((R.eax >>> 0)); // 8be550: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8be551: mov ecx, ebx
        R.call(0x8d0f60, { n: 1, thisEcx: true, calleeClean: true }); // 8be553: call 0x8d0f60
        pc = 0x8be558; continue;
      case 0x8be558:
        R.push(0x41); // 8be558: push 0x41
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8be55a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8be55f: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8be562: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8be566: cmp eax, esi
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, (R.esi >>> 0)); // 8be568: mov dword ptr [esp + 0x23c], esi
        if (R.zf) { pc = 0x8be57a; continue; } // 8be56f: je 0x8be57a
        pc = 0x8be571; continue;
      case 0x8be571:
        R.ecx = ((R.eax >>> 0)) | 0; // 8be571: mov ecx, eax
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8be573: call 0x8e5680
        pc = 0x8be57c; continue; // 8be578: jmp 0x8be57c
      case 0x8be57a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be57a: xor eax, eax
        pc = 0x8be57c; continue;
      case 0x8be57c:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be57c: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be57e: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, 0xffffffff); // 8be582: mov dword ptr [esp + 0x23c], 0xffffffff
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8be58d: mov dword ptr [edx + ecx*4], eax
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8be590: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be593: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be595: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8be599: inc ecx
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8be59a: mov dword ptr [ebx + 8], ecx
        R.esi = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8be59d: mov esi, dword ptr [edx + eax*4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8be5a0: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 8be5a3: mov dword ptr [esi], ecx
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be5a5: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8be5a8: mov dword ptr [esi + 4], edx
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8be5ab: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8be5ae: mov dword ptr [esi + 8], eax
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be5b1: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8be5b4: mov dword ptr [esi + 0xc], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5b7: mov dl, byte ptr [ebp + 0x10]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be5ba: mov byte ptr [esi + 0x10], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5bd: mov al, byte ptr [ebp + 0x11]
        R.ecx = (((R.ebp + 0x12) | 0)) | 0; // 8be5c0: lea ecx, [ebp + 0x12]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 8be5c3: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 8be5c7: push ecx
        R.push((R.edx >>> 0)); // 8be5c8: push edx
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 8be5c9: lea ecx, [esi + 0x12]
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be5cc: mov byte ptr [esi + 0x11], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8be5cf: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5d4: mov al, byte ptr [ebp + 0x1a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be5d7: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8be5da: mov ecx, dword ptr [ebp + 0x1b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 8be5dd: mov dword ptr [esi + 0x1b], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5e0: mov dl, byte ptr [ebp + 0x1f]
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be5e3: mov byte ptr [esi + 0x1f], dl
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 8be5e6: mov eax, dword ptr [ebp + 0x20]
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8be5e9: mov dword ptr [esi + 0x20], eax
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 8be5ec: mov ecx, dword ptr [ebp + 0x24]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8be5ef: mov dword ptr [esi + 0x24], ecx
        R.edx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 8be5f2: mov edx, dword ptr [ebp + 0x28]
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8be5f5: mov dword ptr [esi + 0x28], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5f8: mov al, byte ptr [ebp + 0x2c]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be5fb: mov byte ptr [esi + 0x2c], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be5fe: mov cl, byte ptr [ebp + 0x2d]
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8be601: mov byte ptr [esi + 0x2d], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be604: mov dl, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be607: mov byte ptr [esi + 0x2e], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be60a: mov al, byte ptr [ebp + 0x2f]
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be60d: mov byte ptr [esi + 0x2f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be610: mov cl, byte ptr [ebp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be613: mov al, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8be616: shl cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8be619: sar cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8be61c: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8be61e: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8be621: xor cl, al
        R.eax = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 8be623: mov eax, dword ptr [esi + 0x31]
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8be626: mov byte ptr [esi + 0x30], cl
        R.edx = (R.m.u32(((R.ebp + 0x31) | 0) >>> 0)) | 0; // 8be629: mov edx, dword ptr [ebp + 0x31]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be62c: xor edx, eax
        R.ecx = (((R.esi + 0x35) | 0)) | 0; // 8be62e: lea ecx, [esi + 0x35]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 8be631: and edx, 0xf
        R.edx = (R.logic((R.edx >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be634: xor edx, eax
        R.eax = (((R.ebp + 0x35) | 0)) | 0; // 8be636: lea eax, [ebp + 0x35]
        R.m.w32(((R.esi + 0x31) | 0) >>> 0, (R.edx >>> 0)); // 8be639: mov dword ptr [esi + 0x31], edx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8be63c: mov edx, dword ptr [eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 8be63e: mov dword ptr [ecx], edx
        R.edx = (((R.esi + 0x3a) | 0)) | 0; // 8be640: lea edx, [esi + 0x3a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be643: mov al, byte ptr [eax + 4]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be646: mov byte ptr [ecx + 4], al
        R.ecx = (((R.ebp + 0x3a) | 0)) | 0; // 8be649: lea ecx, [ebp + 0x3a]
        R.eax = (R.m.u32(((R.ebp + 0x3a) | 0) >>> 0)) | 0; // 8be64c: mov eax, dword ptr [ebp + 0x3a]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 8be64f: mov dword ptr [edx], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be651: mov cl, byte ptr [ecx + 4]
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8be654: mov byte ptr [edx + 4], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be657: mov dl, byte ptr [ebp + 0x3f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be65a: mov byte ptr [esi + 0x3f], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be65d: mov al, byte ptr [ebp + 0x40]
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8be660: mov byte ptr [esi + 0x40], al
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be663: mov ecx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be665: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8be669: mov edx, dword ptr [ecx + eax*4]
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8be66c: mov dword ptr [edx + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be66f: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.ebp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8be673: mov dword ptr [ebp + 0x20], eax
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be676: mov ecx, dword ptr [ebx]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 8be678: or edi, 0xffffffff
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8be67b: mov edx, dword ptr [ecx + eax*4]
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 8be67e: mov dword ptr [edx + 0x28], edi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be681: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be683: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be687: mov edx, dword ptr [eax + ecx*4]
        R.m.w8(((R.edx + 0x2c) | 0) >>> 0, 0x0); // 8be68a: mov byte ptr [edx + 0x2c], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be68e: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be690: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be694: mov edx, dword ptr [eax + ecx*4]
        R.m.w8(((R.edx + 0x10) | 0) >>> 0, 0x0); // 8be697: mov byte ptr [edx + 0x10], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be69b: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be69d: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be6a1: mov eax, dword ptr [eax + ecx*4]
        R.sub(R.m.u8(((R.eax + 0x2d) | 0) >>> 0), 0x2, 8); // 8be6a4: cmp byte ptr [eax + 0x2d], 2
        if (!R.zf) { pc = 0x8be6ae; continue; } // 8be6a8: jne 0x8be6ae
        pc = 0x8be6aa; continue;
      case 0x8be6aa:
        R.m.w8(((R.eax + 0x2d) | 0) >>> 0, 0x1); // 8be6aa: mov byte ptr [eax + 0x2d], 1
        pc = 0x8be6ae; continue;
      case 0x8be6ae:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be6ae: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be6b0: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8be6b4: mov ecx, dword ptr [edx + eax*4]
        R.edx = (R.m.u32(((R.ebx + 0x85a) | 0) >>> 0)) | 0; // 8be6b7: mov edx, dword ptr [ebx + 0x85a]
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8be6bd: mov dword ptr [ecx + 0x24], edx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be6c0: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be6c2: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be6c6: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.edx + 0x24) | 0) >>> 0)) | 0; // 8be6c9: mov eax, dword ptr [edx + 0x24]
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8be6cc: mov dword ptr [ebp + 0x24], eax
        R.ecx = (R.m.u32(((R.ebx + 0x85a) | 0) >>> 0)) | 0; // 8be6cf: mov ecx, dword ptr [ebx + 0x85a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8be6d5: inc ecx
        R.m.w32(((R.ebx + 0x85a) | 0) >>> 0, (R.ecx >>> 0)); // 8be6d6: mov dword ptr [ebx + 0x85a], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be6dc: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be6df: test eax, eax
        if (R.zf) { pc = 0x8be733; continue; } // 8be6e1: je 0x8be733
        pc = 0x8be6e3; continue;
      case 0x8be6e3:
        R.push(0xe); // 8be6e3: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8be6e5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8be6ea: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8be6ed: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be6f1: test eax, eax
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, 0x1); // 8be6f3: mov dword ptr [esp + 0x23c], 1
        if (R.zf) { pc = 0x8be709; continue; } // 8be6fe: je 0x8be709
        pc = 0x8be700; continue;
      case 0x8be700:
        R.ecx = ((R.eax >>> 0)) | 0; // 8be700: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8be702: call 0x68d020
        pc = 0x8be70b; continue; // 8be707: jmp 0x8be70b
      case 0x8be709:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be709: xor eax, eax
        pc = 0x8be70b; continue;
      case 0x8be70b:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be70b: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be70d: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, (R.edi >>> 0)); // 8be711: mov dword ptr [esp + 0x23c], edi
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8be718: mov ecx, dword ptr [ecx + edx*4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8be71b: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be71e: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be721: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be723: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 8be727: push edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be728: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8be72b: mov ecx, dword ptr [edx + 4]
        R.call(0x68d2f0, { n: 1, thisEcx: true, calleeClean: true }); // 8be72e: call 0x68d2f0
        pc = 0x8be733; continue;
      case 0x8be733:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8be733: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8be737: cmp eax, edi
        if (R.zf) { pc = 0x8be7cf; continue; } // 8be739: je 0x8be7cf
        pc = 0x8be73f; continue;
      case 0x8be73f:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be73f: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8be741: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8be744: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8be746: test ecx, ecx
        if (R.zf) { pc = 0x8be76c; continue; } // 8be748: je 0x8be76c
        pc = 0x8be74a; continue;
      case 0x8be74a:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8be74a: lea eax, [esp + 0x10]
        R.push(0x4); // 8be74e: push 4
        R.push((R.eax >>> 0)); // 8be750: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8be751: call 0x68d0d0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be756: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8be758: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be75c: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be75f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be763: mov eax, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8be766: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 8be768: mov dword ptr [eax], ecx
        pc = 0x8be7cf; continue; // 8be76a: jmp 0x8be7cf
      case 0x8be76c:
        R.push(0xe); // 8be76c: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8be76e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8be773: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8be776: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be77a: test eax, eax
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, 0x2); // 8be77c: mov dword ptr [esp + 0x23c], 2
        if (R.zf) { pc = 0x8be794; continue; } // 8be787: je 0x8be794
        pc = 0x8be789; continue;
      case 0x8be789:
        R.ecx = ((R.eax >>> 0)) | 0; // 8be789: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8be78b: call 0x68d020
        R.esi = ((R.eax >>> 0)) | 0; // 8be790: mov esi, eax
        pc = 0x8be796; continue; // 8be792: jmp 0x8be796
      case 0x8be794:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8be794: xor esi, esi
        pc = 0x8be796; continue;
      case 0x8be796:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8be796: lea edx, [esp + 0x14]
        R.push(0x4); // 8be79a: push 4
        R.push((R.edx >>> 0)); // 8be79c: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8be79d: mov ecx, esi
        R.m.w32(((R.esp + 0x244) | 0) >>> 0, (R.edi >>> 0)); // 8be79f: mov dword ptr [esp + 0x244], edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8be7a6: call 0x68d0d0
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8be7ab: lea eax, [esp + 0x10]
        R.push(0x4); // 8be7af: push 4
        R.push((R.eax >>> 0)); // 8be7b1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8be7b2: mov ecx, esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8be7b4: call 0x68d0d0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be7b9: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8be7bb: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8be7bf: mov eax, dword ptr [ecx + edx*4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 8be7c2: mov dword ptr [eax], esi
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be7c4: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be7c6: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8be7ca: mov eax, dword ptr [ecx + edx*4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 8be7cd: mov dword ptr [eax], esi
        pc = 0x8be7cf; continue;
      case 0x8be7cf:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be7cf: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8be7d2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8be7d5: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8be7d8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8be7db: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8be7e0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8be7e3: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8be7e4: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8be7ea: call 0x4cf5a0
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8be7ef: mov esi, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8be7f5: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be7fa: test eax, eax
        if (R.zf) { pc = 0x8be81c; continue; } // 8be7fc: je 0x8be81c
        pc = 0x8be7fe; continue;
      case 0x8be7fe:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be7fe: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8be801: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8be804: cmp dl, 5
        if (R.zf) { pc = 0x8be81c; continue; } // 8be807: je 0x8be81c
        pc = 0x8be809; continue;
      case 0x8be809:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8be809: mov eax, dword ptr [eax + 4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8be80c: lea ecx, [eax + eax*8]
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 8be80f: lea edx, [esi + eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8be812: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8be815: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8be817: lea eax, [edx + ecx*4]
        pc = 0x8be81e; continue; // 8be81a: jmp 0x8be81e
      case 0x8be81c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8be81c: xor eax, eax
        pc = 0x8be81e; continue;
      case 0x8be81e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be81e: mov cl, byte ptr [ebp + 0x2f]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8be821: mov byte ptr [esp + 0x20], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8be826: test cl, cl
        if (R.zf) { pc = 0x8be86b; continue; } // 8be828: je 0x8be86b
        pc = 0x8be82a; continue;
      case 0x8be82a:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8be82a: mov eax, dword ptr [esp + 0x28]
        R.push(0x0); // 8be82e: push 0
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8be830: add esi, eax
        R.push(0x0); // 8be832: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8be834: lea ecx, [eax + eax*8]
        R.push(0x1); // 8be837: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8be839: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8be83c: add ecx, eax
        R.push(0x0); // 8be83e: push 0
        R.edx = (((R.esi + R.ecx * 4) | 0)) | 0; // 8be840: lea edx, [esi + ecx*4]
        R.push((R.edx >>> 0)); // 8be843: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8be844: call 0x600a50
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8be849: mov ecx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8be84d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be850: test eax, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be852: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 8be854: mov edx, dword ptr [eax + ecx*4]
        R.m.w8(((R.edx + 0x2c) | 0) >>> 0, 0x7); // 8be857: mov byte ptr [edx + 0x2c], 7
        if (R.zf) { pc = 0x8be864; continue; } // 8be85b: je 0x8be864
        pc = 0x8be85d; continue;
      case 0x8be85d:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1c); // 8be85d: mov byte ptr [esp + 0x18], 0x1c
        pc = 0x8be8b6; continue; // 8be862: jmp 0x8be8b6
      case 0x8be864:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8be864: mov byte ptr [esp + 0x18], 0
        pc = 0x8be8ae; continue; // 8be869: jmp 0x8be8ae
      case 0x8be86b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be86b: test eax, eax
        if (R.zf) { pc = 0x8be88b; continue; } // 8be86d: je 0x8be88b
        pc = 0x8be86f; continue;
      case 0x8be86f:
        R.push(0x0); // 8be86f: push 0
        R.push(0x0); // 8be871: push 0
        R.push(0x1); // 8be873: push 1
        R.push(0x0); // 8be875: push 0
        R.push((R.eax >>> 0)); // 8be877: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8be878: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8be87d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be880: test eax, eax
        if (R.zf) { pc = 0x8be88b; continue; } // 8be882: je 0x8be88b
        pc = 0x8be884; continue;
      case 0x8be884:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1c); // 8be884: mov byte ptr [esp + 0x18], 0x1c
        pc = 0x8be8b6; continue; // 8be889: jmp 0x8be8b6
      case 0x8be88b:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be88b: mov edx, dword ptr [ebx]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8be88d: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 8be891: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8be892: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8be896: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 8be89a: push ecx
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8be89b: mov ecx, dword ptr [edx + eax*4]
        R.push((R.ecx >>> 0)); // 8be89e: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8be89f: mov ecx, ebx
        R.call(0x8cc5b0, { n: 3, thisEcx: true, calleeClean: true }); // 8be8a1: call 0x8cc5b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be8a6: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8be8aa: test al, al
        if (!R.zf) { pc = 0x8be8b6; continue; } // 8be8ac: jne 0x8be8b6
        pc = 0x8be8ae; continue;
      case 0x8be8ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be8ae: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8be8b2: test al, al
        if (R.zf) { pc = 0x8be8d1; continue; } // 8be8b4: je 0x8be8d1
        pc = 0x8be8b6; continue;
      case 0x8be8b6:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8be8b6: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8be8ba: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be8be: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 8be8c0: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8be8c1: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 8be8c5: push eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8be8c6: mov eax, dword ptr [ecx + edx*4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8be8c9: mov ecx, ebx
        R.push((R.eax >>> 0)); // 8be8cb: push eax
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8be8cc: call 0x8c6220
        pc = 0x8be8d1; continue;
      case 0x8be8d1:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8be8d1: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8be8d3: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8be8d7: mov eax, dword ptr [ecx + edx*4]
        R.sub(R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 0x1, 8); // 8be8da: cmp byte ptr [eax + 0x1f], 1
        if (!R.zf) { pc = 0x8be8f2; continue; } // 8be8de: jne 0x8be8f2
        pc = 0x8be8e0; continue;
      case 0x8be8e0:
        R.ecx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 8be8e0: mov ecx, dword ptr [esp + 0x248]
        R.push((R.ecx >>> 0)); // 8be8e7: push ecx
        R.push((R.eax >>> 0)); // 8be8e8: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8be8e9: mov ecx, ebx
        R.call(0x8e1780, { n: 2, thisEcx: false, calleeClean: true }); // 8be8eb: call 0x8e1780
        pc = 0x8be8fa; continue; // 8be8f0: jmp 0x8be8fa
      case 0x8be8f2:
        R.push((R.eax >>> 0)); // 8be8f2: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8be8f3: mov ecx, ebx
        R.call(0x8d3090, { n: 1, thisEcx: true, calleeClean: true }); // 8be8f5: call 0x8d3090
        pc = 0x8be8fa; continue;
      case 0x8be8fa:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be8fa: mov edx, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8be8fd: mov eax, dword ptr [ebx + 0x86e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be903: mov cl, byte ptr [eax + edx*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8be906: lea eax, [eax + edx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 8be909: or cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8be90c: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be90e: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8be911: mov edx, dword ptr [ebx + 0x86e]
        R.eax = (((R.edx + R.ecx * 8 + 0x1) | 0)) | 0; // 8be917: lea eax, [edx + ecx*8 + 1]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be91b: mov dl, byte ptr [edx + ecx*8 + 1]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8be91f: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be921: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be923: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be926: test eax, eax
        if (R.zf) { pc = 0x8be95a; continue; } // 8be928: je 0x8be95a
        pc = 0x8be92a; continue;
      case 0x8be92a:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8be92a: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8be92d: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be930: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8be933: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be938: test eax, eax
        if (R.zf) { pc = 0x8be95a; continue; } // 8be93a: je 0x8be95a
        pc = 0x8be93c; continue;
      case 0x8be93c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8be93c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8be93e: mov eax, dword ptr [ebx + 0x86e]
        R.eax = (((R.eax + R.edx * 8 + 0x2) | 0)) | 0; // 8be944: lea eax, [eax + edx*8 + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8be948: mov dl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8be94a: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8be94c: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8be94e: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8be951: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be956: test eax, eax
        if (!R.zf) { pc = 0x8be93c; continue; } // 8be958: jne 0x8be93c
        pc = 0x8be95a; continue;
      case 0x8be95a:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8be95a: mov eax, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8be95d: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8be963: add edx, eax
        R.push(0x0); // 8be965: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8be967: lea ecx, [eax + eax*8]
        R.push(0x0); // 8be96a: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8be96c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8be96f: add ecx, eax
        R.push(0x1); // 8be971: push 1
        R.push(0x0); // 8be973: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8be975: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8be978: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8be979: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8be97e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8be981: test eax, eax
        if (R.zf) { pc = 0x8be9b2; continue; } // 8be983: je 0x8be9b2
        pc = 0x8be985; continue;
      case 0x8be985:
        R.ebp = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8be985: mov ebp, dword ptr [ebp + 0xc]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8be988: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8be98e: lea eax, [ebp + ebp*4]
        R.eax = (((R.ebp + R.eax * 2) | 0)) | 0; // 8be992: lea eax, [ebp + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8be996: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 8be999: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2 + 0x61) | 0) >>> 0)) | 0; // 8be99c: mov ecx, dword ptr [edx + ecx*2 + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8be9a0: test ecx, ecx
        if (R.zf) { pc = 0x8be9b2; continue; } // 8be9a2: je 0x8be9b2
        pc = 0x8be9a4; continue;
      case 0x8be9a4:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8be9a4: mov ecx, dword ptr [0xb74448]
        R.push(0x0); // 8be9aa: push 0
        R.push((R.eax >>> 0)); // 8be9ac: push eax
        R.call(0x7f75f0, { n: 2, thisEcx: true, calleeClean: true }); // 8be9ad: call 0x7f75f0
        pc = 0x8be9b2; continue;
      case 0x8be9b2:
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8be9b2: mov ecx, dword ptr [esp + 0x234]
        R.edi = (R.pop()) | 0; // 8be9b9: pop edi
        R.esi = (R.pop()) | 0; // 8be9ba: pop esi
        R.ebp = (R.pop()) | 0; // 8be9bb: pop ebp
        R.ebx = (R.pop()) | 0; // 8be9bc: pop ebx
        /* fs */ // 8be9bd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 8be9c4: add esp, 0x230
        return R.ret(2); // 8be9ca: ret 8
      default: throw new Error(`f_8be300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
