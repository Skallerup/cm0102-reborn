// 0x8cd450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b610=1, 53b620=1, 540a50=3, 5e8290=9, 600a50=5, 68d1b0=0t, 86d800=1tc, 8c1780=1tc, 8c1af0=5tc, 8c5cf0=3tc, 8c5e40=2tc, 8cca10=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cd450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cd450;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cd450:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 8cd450: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 8cd456: push ebx
        R.push((R.ebp >>> 0)); // 8cd457: push ebp
        R.push((R.esi >>> 0)); // 8cd458: push esi
        R.push((R.edi >>> 0)); // 8cd459: push edi
        R.edi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cd45a: mov edi, dword ptr [esp + 0x234]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8cd461: xor esi, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cd463: xor bl, bl
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 8cd465: cmp edi, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8cd467: mov dword ptr [esp + 0x24], ecx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cd46b: mov byte ptr [esp + 0x12], bl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cd46f: mov byte ptr [esp + 0x10], bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cd473: mov byte ptr [esp + 0x11], bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cd477: mov byte ptr [esp + 0x13], bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 8cd47b: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 8cd47f: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x412e8480); // 8cd483: mov dword ptr [esp + 0x2c], 0x412e8480
        if (!R.zf) { pc = 0x8cd4f8; continue; } // 8cd48b: jne 0x8cd4f8
        pc = 0x8cd48d; continue;
      case 0x8cd48d:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 8cd48d: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 8cd491: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 8cd498: push eax
        R.push((R.ecx >>> 0)); // 8cd499: push ecx
        R.push((R.esi >>> 0)); // 8cd49a: push esi
        R.push((R.esi >>> 0)); // 8cd49b: push esi
        R.push(0xa8d514); // 8cd49c: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cd4a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cd4a6: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8cd4a9: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 8cd4ad: lea eax, [esp + 0x130]
        R.push(0x2c3b); // 8cd4b4: push 0x2c3b
        R.push((R.edx >>> 0)); // 8cd4b9: push edx
        R.push((R.eax >>> 0)); // 8cd4ba: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cd4bb: call 0x90d130
        R.push((R.eax >>> 0)); // 8cd4c0: push eax
        R.push(0x9870e8); // 8cd4c1: push 0x9870e8
        R.push(0xae24d0); // 8cd4c6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cd4cb: call 0x944c9f
        R.push((R.esi >>> 0)); // 8cd4d0: push esi
        R.push(0xae24d0); // 8cd4d1: push 0xae24d0
        R.push(0x9870e0); // 8cd4d6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cd4db: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cd4e0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8cd4e3: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cd4e9: xor eax, eax
        R.edi = (R.pop()) | 0; // 8cd4eb: pop edi
        R.esi = (R.pop()) | 0; // 8cd4ec: pop esi
        R.ebp = (R.pop()) | 0; // 8cd4ed: pop ebp
        R.ebx = (R.pop()) | 0; // 8cd4ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 8cd4ef: add esp, 0x220
        return R.ret(4); // 8cd4f5: ret 0x10
      case 0x8cd4f8:
        R.push(0x1); // 8cd4f8: push 1
        R.push((R.esi >>> 0)); // 8cd4fa: push esi
        R.push((R.edi >>> 0)); // 8cd4fb: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8cd4fc: call 0x540a50
        R.ebp = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 8cd501: mov ebp, dword ptr [esp + 0x244]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8cd508: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8cd50a: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cd50e: add esp, 0xc
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 8cd511: cmp ecx, dword ptr [ebp + 8]
        if (!R.zf) { pc = 0x8cd6a2; continue; } // 8cd514: jne 0x8cd6a2
        pc = 0x8cd51a; continue;
      case 0x8cd51a:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8cd51a: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cd51d: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd523: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cd526: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd529: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cd52c: lea esi, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd52f: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd535: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd536: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd53b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cd53d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cd589; continue; } // 8cd542: je 0x8cd589
        pc = 0x8cd544; continue;
      case 0x8cd544:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd544: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cd547: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cd549: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8cd54c: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8cd54f: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd552: test eax, eax
        if (R.zf) { pc = 0x8cd589; continue; } // 8cd554: je 0x8cd589
        pc = 0x8cd556; continue;
      case 0x8cd556:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd556: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd55c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd55d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd562: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cd564: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cd583; continue; } // 8cd569: je 0x8cd583
        pc = 0x8cd56b; continue;
      case 0x8cd56b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cd56b: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cd56e: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cd574: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cd577: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd57a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd57c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cd57e: lea eax, [edx + ecx*4]
        pc = 0x8cd585; continue; // 8cd581: jmp 0x8cd585
      case 0x8cd583:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cd583: xor eax, eax
        pc = 0x8cd585; continue;
      case 0x8cd585:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8cd585: cmp eax, edi
        if (R.zf) { pc = 0x8cd5ae; continue; } // 8cd587: je 0x8cd5ae
        pc = 0x8cd589; continue;
      case 0x8cd589:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd589: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd58f: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd590: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd595: test eax, eax
        if (R.zf) { pc = 0x8cd5b1; continue; } // 8cd597: je 0x8cd5b1
        pc = 0x8cd599; continue;
      case 0x8cd599:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd599: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd59f: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd5a0: call 0x4cf6d0
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cd5a5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8cd5a8: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cd5aa: cmp eax, ecx
        if (!R.zf) { pc = 0x8cd5b1; continue; } // 8cd5ac: jne 0x8cd5b1
        pc = 0x8cd5ae; continue;
      case 0x8cd5ae:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8cd5ae: or bl, 0xff
        pc = 0x8cd5b1; continue;
      case 0x8cd5b1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd5b1: mov cl, byte ptr [ebp + 0x11]
        R.push((R.ecx >>> 0)); // 8cd5b4: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cd5b5: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd5ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd5bd: test eax, eax
        if (R.zf) { pc = 0x8cd5c3; continue; } // 8cd5bf: je 0x8cd5c3
        pc = 0x8cd5c1; continue;
      case 0x8cd5c1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cd5c1: inc bl
        pc = 0x8cd5c3; continue;
      case 0x8cd5c3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd5c3: mov dl, byte ptr [ebp + 0x11]
        R.push((R.edx >>> 0)); // 8cd5c6: push edx
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 8cd5c7: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd5cc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd5cf: test eax, eax
        if (R.zf) { pc = 0x8cd608; continue; } // 8cd5d1: je 0x8cd608
        pc = 0x8cd5d3; continue;
      case 0x8cd5d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd5d3: mov al, byte ptr [ebp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8cd5d6: cmp al, 8
        if (R.zf) { pc = 0x8cd603; continue; } // 8cd5d8: je 0x8cd603
        pc = 0x8cd5da; continue;
      case 0x8cd5da:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8cd5da: cmp al, 0xf
        if (R.zf) { pc = 0x8cd603; continue; } // 8cd5dc: je 0x8cd603
        pc = 0x8cd5de; continue;
      case 0x8cd5de:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8cd5de: cmp al, 9
        if (!R.zf) { pc = 0x8cd5e9; continue; } // 8cd5e0: jne 0x8cd5e9
        pc = 0x8cd5e2; continue;
      case 0x8cd5e2:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 8cd5e2: mov byte ptr [esp + 0x11], 1
        pc = 0x8cd608; continue; // 8cd5e7: jmp 0x8cd608
      case 0x8cd5e9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8cd5e9: cmp al, 0xa
        if (!R.zf) { pc = 0x8cd5f4; continue; } // 8cd5eb: jne 0x8cd5f4
        pc = 0x8cd5ed; continue;
      case 0x8cd5ed:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 8cd5ed: mov byte ptr [esp + 0x10], 1
        pc = 0x8cd608; continue; // 8cd5f2: jmp 0x8cd608
      case 0x8cd5f4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8cd5f4: cmp al, 6
        if (R.zf) { pc = 0x8cd5fc; continue; } // 8cd5f6: je 0x8cd5fc
        pc = 0x8cd5f8; continue;
      case 0x8cd5f8:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8cd5f8: cmp al, 0xd
        if (!R.zf) { pc = 0x8cd608; continue; } // 8cd5fa: jne 0x8cd608
        pc = 0x8cd5fc; continue;
      case 0x8cd5fc:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8cd5fc: mov byte ptr [esp + 0x13], 1
        pc = 0x8cd608; continue; // 8cd601: jmp 0x8cd608
      case 0x8cd603:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 8cd603: mov byte ptr [esp + 0x12], 1
        pc = 0x8cd608; continue;
      case 0x8cd608:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd608: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd60b: test eax, eax
        if (R.zf) { pc = 0x8cd794; continue; } // 8cd60d: je 0x8cd794
        pc = 0x8cd613; continue;
      case 0x8cd613:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8cd613: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8cd616: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd619: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd61c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd621: test eax, eax
        if (R.zf) { pc = 0x8cd794; continue; } // 8cd623: je 0x8cd794
        pc = 0x8cd629; continue;
      case 0x8cd629:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cd629: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cd62b: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd631: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cd634: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd637: lea eax, [eax + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd63a: mov dl, byte ptr [ecx + eax*2 + 0x3d]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cd63e: lea esi, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 8cd641: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cd642: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd647: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd64a: test eax, eax
        if (R.zf) { pc = 0x8cd650; continue; } // 8cd64c: je 0x8cd650
        pc = 0x8cd64e; continue;
      case 0x8cd64e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8cd64e: dec bl
        pc = 0x8cd650; continue;
      case 0x8cd650:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd650: mov al, byte ptr [esi + 0x3d]
        R.push((R.eax >>> 0)); // 8cd653: push eax
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 8cd654: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd659: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd65c: test eax, eax
        if (R.zf) { pc = 0x8cd691; continue; } // 8cd65e: je 0x8cd691
        pc = 0x8cd660; continue;
      case 0x8cd660:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd660: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8cd663: cmp al, 8
        if (R.zf) { pc = 0x8cd68d; continue; } // 8cd665: je 0x8cd68d
        pc = 0x8cd667; continue;
      case 0x8cd667:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8cd667: cmp al, 0xf
        if (R.zf) { pc = 0x8cd68d; continue; } // 8cd669: je 0x8cd68d
        pc = 0x8cd66b; continue;
      case 0x8cd66b:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8cd66b: cmp al, 9
        if (!R.zf) { pc = 0x8cd675; continue; } // 8cd66d: jne 0x8cd675
        pc = 0x8cd66f; continue;
      case 0x8cd66f:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x11) | 0) >>> 0), -1, 8)); // 8cd66f: dec byte ptr [esp + 0x11]
        pc = 0x8cd691; continue; // 8cd673: jmp 0x8cd691
      case 0x8cd675:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8cd675: cmp al, 0xa
        if (!R.zf) { pc = 0x8cd67f; continue; } // 8cd677: jne 0x8cd67f
        pc = 0x8cd679; continue;
      case 0x8cd679:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x10) | 0) >>> 0), -1, 8)); // 8cd679: dec byte ptr [esp + 0x10]
        pc = 0x8cd691; continue; // 8cd67d: jmp 0x8cd691
      case 0x8cd67f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8cd67f: cmp al, 6
        if (R.zf) { pc = 0x8cd687; continue; } // 8cd681: je 0x8cd687
        pc = 0x8cd683; continue;
      case 0x8cd683:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8cd683: cmp al, 0xd
        if (!R.zf) { pc = 0x8cd691; continue; } // 8cd685: jne 0x8cd691
        pc = 0x8cd687; continue;
      case 0x8cd687:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 8cd687: dec byte ptr [esp + 0x13]
        pc = 0x8cd691; continue; // 8cd68b: jmp 0x8cd691
      case 0x8cd68d:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), -1, 8)); // 8cd68d: dec byte ptr [esp + 0x12]
        pc = 0x8cd691; continue;
      case 0x8cd691:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd691: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd694: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd699: test eax, eax
        if (!R.zf) { pc = 0x8cd629; continue; } // 8cd69b: jne 0x8cd629
        pc = 0x8cd69d; continue;
      case 0x8cd69d:
        pc = 0x8cd794; continue; // 8cd69d: jmp 0x8cd794
      case 0x8cd6a2:
        R.sub(R.m.u32(((R.ebp + 0x4) | 0) >>> 0), (R.esi >>> 0), 32); // 8cd6a2: cmp dword ptr [ebp + 4], esi
        if (R.zf) { pc = 0x8cdb6e; continue; } // 8cd6a5: je 0x8cdb6e
        pc = 0x8cd6ab; continue;
      case 0x8cd6ab:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8cd6ab: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd6ae: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cd6b1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd6b4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cd6b7: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd6bc: mov cl, byte ptr [eax + edx*2 + 0x3d]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8cd6c0: lea esi, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8cd6c3: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cd6c4: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd6c9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd6cc: test eax, eax
        if (R.zf) { pc = 0x8cd6d3; continue; } // 8cd6ce: je 0x8cd6d3
        pc = 0x8cd6d0; continue;
      case 0x8cd6d0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8cd6d0: or bl, 0xff
        pc = 0x8cd6d3; continue;
      case 0x8cd6d3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd6d3: mov dl, byte ptr [esi + 0x3d]
        R.push((R.edx >>> 0)); // 8cd6d6: push edx
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 8cd6d7: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd6dc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd6df: test eax, eax
        if (R.zf) { pc = 0x8cd718; continue; } // 8cd6e1: je 0x8cd718
        pc = 0x8cd6e3; continue;
      case 0x8cd6e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd6e3: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8cd6e6: cmp al, 8
        if (R.zf) { pc = 0x8cd713; continue; } // 8cd6e8: je 0x8cd713
        pc = 0x8cd6ea; continue;
      case 0x8cd6ea:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8cd6ea: cmp al, 0xf
        if (R.zf) { pc = 0x8cd713; continue; } // 8cd6ec: je 0x8cd713
        pc = 0x8cd6ee; continue;
      case 0x8cd6ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8cd6ee: cmp al, 9
        if (!R.zf) { pc = 0x8cd6f9; continue; } // 8cd6f0: jne 0x8cd6f9
        pc = 0x8cd6f2; continue;
      case 0x8cd6f2:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xff); // 8cd6f2: mov byte ptr [esp + 0x11], 0xff
        pc = 0x8cd718; continue; // 8cd6f7: jmp 0x8cd718
      case 0x8cd6f9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8cd6f9: cmp al, 0xa
        if (!R.zf) { pc = 0x8cd704; continue; } // 8cd6fb: jne 0x8cd704
        pc = 0x8cd6fd; continue;
      case 0x8cd6fd:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 8cd6fd: mov byte ptr [esp + 0x10], 0xff
        pc = 0x8cd718; continue; // 8cd702: jmp 0x8cd718
      case 0x8cd704:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8cd704: cmp al, 6
        if (R.zf) { pc = 0x8cd70c; continue; } // 8cd706: je 0x8cd70c
        pc = 0x8cd708; continue;
      case 0x8cd708:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8cd708: cmp al, 0xd
        if (!R.zf) { pc = 0x8cd718; continue; } // 8cd70a: jne 0x8cd718
        pc = 0x8cd70c; continue;
      case 0x8cd70c:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 8cd70c: mov byte ptr [esp + 0x13], 0xff
        pc = 0x8cd718; continue; // 8cd711: jmp 0x8cd718
      case 0x8cd713:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 8cd713: mov byte ptr [esp + 0x12], 0xff
        pc = 0x8cd718; continue;
      case 0x8cd718:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd718: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd71b: test eax, eax
        if (R.zf) { pc = 0x8cd794; continue; } // 8cd71d: je 0x8cd794
        pc = 0x8cd71f; continue;
      case 0x8cd71f:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8cd71f: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8cd722: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd725: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd728: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8cd72d: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cd72f: test esi, esi
        if (R.zf) { pc = 0x8cd794; continue; } // 8cd731: je 0x8cd794
        pc = 0x8cd733; continue;
      case 0x8cd733:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd733: mov dl, byte ptr [esi + 6]
        R.push((R.edx >>> 0)); // 8cd736: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cd737: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd73c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd73f: test eax, eax
        if (R.zf) { pc = 0x8cd745; continue; } // 8cd741: je 0x8cd745
        pc = 0x8cd743; continue;
      case 0x8cd743:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cd743: inc bl
        pc = 0x8cd745; continue;
      case 0x8cd745:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd745: mov al, byte ptr [esi + 6]
        R.push((R.eax >>> 0)); // 8cd748: push eax
        R.call(0x53b610, { n: 1, thisEcx: false, calleeClean: false }); // 8cd749: call 0x53b610
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cd74e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd751: test eax, eax
        if (R.zf) { pc = 0x8cd786; continue; } // 8cd753: je 0x8cd786
        pc = 0x8cd755; continue;
      case 0x8cd755:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd755: mov al, byte ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8cd758: cmp al, 8
        if (R.zf) { pc = 0x8cd782; continue; } // 8cd75a: je 0x8cd782
        pc = 0x8cd75c; continue;
      case 0x8cd75c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8cd75c: cmp al, 0xf
        if (R.zf) { pc = 0x8cd782; continue; } // 8cd75e: je 0x8cd782
        pc = 0x8cd760; continue;
      case 0x8cd760:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8cd760: cmp al, 9
        if (!R.zf) { pc = 0x8cd76a; continue; } // 8cd762: jne 0x8cd76a
        pc = 0x8cd764; continue;
      case 0x8cd764:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 1, 8)); // 8cd764: inc byte ptr [esp + 0x11]
        pc = 0x8cd786; continue; // 8cd768: jmp 0x8cd786
      case 0x8cd76a:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8cd76a: cmp al, 0xa
        if (!R.zf) { pc = 0x8cd774; continue; } // 8cd76c: jne 0x8cd774
        pc = 0x8cd76e; continue;
      case 0x8cd76e:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 1, 8)); // 8cd76e: inc byte ptr [esp + 0x10]
        pc = 0x8cd786; continue; // 8cd772: jmp 0x8cd786
      case 0x8cd774:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8cd774: cmp al, 6
        if (R.zf) { pc = 0x8cd77c; continue; } // 8cd776: je 0x8cd77c
        pc = 0x8cd778; continue;
      case 0x8cd778:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8cd778: cmp al, 0xd
        if (!R.zf) { pc = 0x8cd786; continue; } // 8cd77a: jne 0x8cd786
        pc = 0x8cd77c; continue;
      case 0x8cd77c:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 8cd77c: inc byte ptr [esp + 0x13]
        pc = 0x8cd786; continue; // 8cd780: jmp 0x8cd786
      case 0x8cd782:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8cd782: inc byte ptr [esp + 0x12]
        pc = 0x8cd786; continue;
      case 0x8cd786:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd786: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd789: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8cd78e: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cd790: test esi, esi
        if (!R.zf) { pc = 0x8cd733; continue; } // 8cd792: jne 0x8cd733
        pc = 0x8cd794; continue;
      case 0x8cd794:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8cd794: test bl, bl
        if (R.cLE) { pc = 0x8cda1e; continue; } // 8cd796: jle 0x8cda1e
        pc = 0x8cd79c; continue;
      case 0x8cd79c:
        R.esi = (((R.edi + 0xd7) | 0)) | 0; // 8cd79c: lea esi, [edi + 0xd7]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cd7a2: mov edi, dword ptr [0xae2364]
        R.ecx = ((R.esi >>> 0)) | 0; // 8cd7a8: mov ecx, esi
        R.edx = (0x32) | 0; // 8cd7aa: mov edx, 0x32
        pc = 0x8cd7af; continue;
      case 0x8cd7af:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cd7af: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd7b1: test eax, eax
        if (R.zf) { pc = 0x8cd7bb; continue; } // 8cd7b3: je 0x8cd7bb
        pc = 0x8cd7b5; continue;
      case 0x8cd7b5:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8cd7b5: cmp dword ptr [eax], edi
        if (!R.cL) { pc = 0x8cd7bb; continue; } // 8cd7b7: jge 0x8cd7bb
        pc = 0x8cd7b9; continue;
      case 0x8cd7b9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cd7b9: inc bl
        pc = 0x8cd7bb; continue;
      case 0x8cd7bb:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cd7bb: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cd7be: dec edx
        if (!R.zf) { pc = 0x8cd7af; continue; } // 8cd7bf: jne 0x8cd7af
        pc = 0x8cd7c1; continue;
      case 0x8cd7c1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cd7c1: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cd7c5: test ecx, ecx
        if (R.zf) { pc = 0x8cd7e6; continue; } // 8cd7c7: je 0x8cd7e6
        pc = 0x8cd7c9; continue;
      case 0x8cd7c9:
        R.ecx = (R.add((R.ecx >>> 0), 0xd7, 32)) | 0; // 8cd7c9: add ecx, 0xd7
        R.edx = (0x32) | 0; // 8cd7cf: mov edx, 0x32
        pc = 0x8cd7d4; continue;
      case 0x8cd7d4:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cd7d4: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd7d6: test eax, eax
        if (R.zf) { pc = 0x8cd7e0; continue; } // 8cd7d8: je 0x8cd7e0
        pc = 0x8cd7da; continue;
      case 0x8cd7da:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8cd7da: cmp dword ptr [eax], edi
        if (!R.cL) { pc = 0x8cd7e0; continue; } // 8cd7dc: jge 0x8cd7e0
        pc = 0x8cd7de; continue;
      case 0x8cd7de:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cd7de: inc bl
        pc = 0x8cd7e0; continue;
      case 0x8cd7e0:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cd7e0: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cd7e3: dec edx
        if (!R.zf) { pc = 0x8cd7d4; continue; } // 8cd7e4: jne 0x8cd7d4
        pc = 0x8cd7e6; continue;
      case 0x8cd7e6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 8cd7e6: cmp bl, 0x32
        if (R.cLE) { pc = 0x8cda24; continue; } // 8cd7e9: jle 0x8cda24
        pc = 0x8cd7ef; continue;
      case 0x8cd7ef:
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 8cd7ef: mov eax, dword ptr [esp + 0x23c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd7f6: test eax, eax
        if (R.zf) { pc = 0x8cd813; continue; } // 8cd7f8: je 0x8cd813
        pc = 0x8cd7fa; continue;
      case 0x8cd7fa:
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cd7fa: mov ecx, dword ptr [esp + 0x234]
        R.push((R.ecx >>> 0)); // 8cd801: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8cd802: mov ecx, dword ptr [esp + 0x28]
        R.call(0x8c1780, { n: 1, thisEcx: true, calleeClean: true }); // 8cd806: call 0x8c1780
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cd80b: mov edi, dword ptr [0xae2364]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cd811: sub bl, al
        pc = 0x8cd813; continue;
      case 0x8cd813:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 8cd813: cmp bl, 0x32
        if (R.cLE) { pc = 0x8cda24; continue; } // 8cd816: jle 0x8cda24
        pc = 0x8cd81c; continue;
      case 0x8cd81c:
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cd81c: mov edx, dword ptr [esp + 0x234]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8cd823: mov ecx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cd826: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cd828: cmp eax, ecx
        if (!R.zf) { pc = 0x8cd9e7; continue; } // 8cd82a: jne 0x8cd9e7
        pc = 0x8cd830; continue;
      case 0x8cd830:
        R.push(0x0); // 8cd830: push 0
        R.push(0x0); // 8cd832: push 0
        R.push(0x1); // 8cd834: push 1
        R.ecx = ((R.edx >>> 0)) | 0; // 8cd836: mov ecx, edx
        R.push(0x1); // 8cd838: push 1
        R.push((R.ecx >>> 0)); // 8cd83a: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8cd83b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cd840: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd843: test eax, eax
        if (!R.zf) { pc = 0x8cd9e7; continue; } // 8cd845: jne 0x8cd9e7
        pc = 0x8cd84b; continue;
      case 0x8cd84b:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8cd84b: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd84e: test eax, eax
        if (!R.zf) { pc = 0x8cd9e7; continue; } // 8cd850: jne 0x8cd9e7
        pc = 0x8cd856; continue;
      case 0x8cd856:
        R.ebp = ((R.esi >>> 0)) | 0; // 8cd856: mov ebp, esi
        R.ebx = (0x32) | 0; // 8cd858: mov ebx, 0x32
        pc = 0x8cd85d; continue;
      case 0x8cd85d:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8cd85d: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cd860: test esi, esi
        if (R.zf) { pc = 0x8cd999; continue; } // 8cd862: je 0x8cd999
        pc = 0x8cd868; continue;
      case 0x8cd868:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cd868: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cd86a: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8cd86f: cmp edx, eax
        if (!R.cL) { pc = 0x8cd999; continue; } // 8cd871: jge 0x8cd999
        pc = 0x8cd877; continue;
      case 0x8cd877:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd877: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd87d: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd87e: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd883: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd885: jne 0x8cd999
        pc = 0x8cd88b; continue;
      case 0x8cd88b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd88b: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd891: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd892: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd897: test eax, eax
        if (R.zf) { pc = 0x8cd999; continue; } // 8cd899: je 0x8cd999
        pc = 0x8cd89f; continue;
      case 0x8cd89f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd89f: mov cl, byte ptr [eax + 0x3d]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cd8a2: movsx eax, cl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8cd8a5: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 8cd8a9: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 100.0; // 8cd8ad: fadd qword ptr [0x9688a8]
        R.st[0] = R.st[0] * R.m.s32(((R.esi + 0x52) | 0) >>> 0); // 8cd8b3: fimul dword ptr [esi + 0x52]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 8cd8b6: fst qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 8cd8ba: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8cd8be: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8cd8c0: test ah, 1
        if (R.zf) { pc = 0x8cd999; continue; } // 8cd8c3: je 0x8cd999
        pc = 0x8cd8c9; continue;
      case 0x8cd8c9:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cd8c9: test cl, cl
        if (!R.cLE) { pc = 0x8cd999; continue; } // 8cd8cb: jg 0x8cd999
        pc = 0x8cd8d1; continue;
      case 0x8cd8d1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd8d1: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd8d7: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd8d8: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd8dd: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cd8df: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cd8fc; continue; } // 8cd8e4: je 0x8cd8fc
        pc = 0x8cd8e6; continue;
      case 0x8cd8e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd8e6: mov cl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cd8e9: xor eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cd8eb: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8cd8ee: cmp cl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8cd8f1: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd8f4: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd8f6: jne 0x8cd999
        pc = 0x8cd8fc; continue;
      case 0x8cd8fc:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd8fc: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cd902: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd903: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd908: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd90a: jne 0x8cd999
        pc = 0x8cd910; continue;
      case 0x8cd910:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8cd910: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 8cd916: push eax
        R.push((R.eax >>> 0)); // 8cd917: push eax
        R.push((R.esi >>> 0)); // 8cd918: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 8cd919: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd91e: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd920: jne 0x8cd999
        pc = 0x8cd922; continue;
      case 0x8cd922:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8cd922: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 8cd928: push eax
        R.push((R.esi >>> 0)); // 8cd929: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 8cd92a: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd92f: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd931: jne 0x8cd999
        pc = 0x8cd933; continue;
      case 0x8cd933:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8cd933: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 8cd939: push eax
        R.push((R.esi >>> 0)); // 8cd93a: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 8cd93b: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd940: test eax, eax
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd942: jne 0x8cd999
        pc = 0x8cd944; continue;
      case 0x8cd944:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8cd944: mov eax, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.eax + 0x92e) | 0) >>> 0)) | 0; // 8cd949: mov edx, dword ptr [eax + 0x92e]
        R.edi = (((R.eax + 0x92c) | 0)) | 0; // 8cd94f: lea edi, [eax + 0x92c]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cd955: mov ecx, edi
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8cd957: mov dword ptr [edi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd95a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd95f: test eax, eax
        if (R.zf) { pc = 0x8cd976; continue; } // 8cd961: je 0x8cd976
        pc = 0x8cd963; continue;
      case 0x8cd963:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cd963: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cd965: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8cd967: cmp ecx, edx
        if (R.zf) { pc = 0x8cd999; continue; } // 8cd969: je 0x8cd999
        pc = 0x8cd96b; continue;
      case 0x8cd96b:
        R.ecx = ((R.edi >>> 0)) | 0; // 8cd96b: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cd96d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd972: test eax, eax
        if (!R.zf) { pc = 0x8cd963; continue; } // 8cd974: jne 0x8cd963
        pc = 0x8cd976; continue;
      case 0x8cd976:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd976: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8cd979: cmp al, 0xb
        if (R.zf) { pc = 0x8cd985; continue; } // 8cd97b: je 0x8cd985
        pc = 0x8cd97d; continue;
      case 0x8cd97d:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8cd97d: cmp al, 0xf
        if (R.zf) { pc = 0x8cd985; continue; } // 8cd97f: je 0x8cd985
        pc = 0x8cd981; continue;
      case 0x8cd981:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8cd981: cmp al, 0xd
        if (!R.zf) { pc = 0x8cd999; continue; } // 8cd983: jne 0x8cd999
        pc = 0x8cd985; continue;
      case 0x8cd985:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cd985: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cd989: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 8cd98d: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8cd991: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8cd995: mov dword ptr [esp + 0x2c], eax
        pc = 0x8cd999; continue;
      case 0x8cd999:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 8cd999: add ebp, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 8cd99c: dec ebx
        if (!R.zf) { pc = 0x8cd85d; continue; } // 8cd99d: jne 0x8cd85d
        pc = 0x8cd9a3; continue;
      case 0x8cd9a3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cd9a3: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd9a7: test eax, eax
        if (R.zf) { pc = 0x8cd9e0; continue; } // 8cd9a9: je 0x8cd9e0
        pc = 0x8cd9ab; continue;
      case 0x8cd9ab:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 8cd9ab: mov ecx, dword ptr [0xdd7f00]
        R.esi = ((R.eax >>> 0)) | 0; // 8cd9b1: mov esi, eax
        R.push((R.esi >>> 0)); // 8cd9b3: push esi
        R.call(0x86d800, { n: 1, thisEcx: true, calleeClean: true }); // 8cd9b4: call 0x86d800
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cd9b9: mov ecx, dword ptr [esp + 0x234]
        R.push(0x0); // 8cd9c0: push 0
        R.push(0xffffffff); // 8cd9c2: push -1
        R.push(0x0); // 8cd9c4: push 0
        R.push((R.ecx >>> 0)); // 8cd9c6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8cd9c7: mov ecx, dword ptr [esp + 0x34]
        R.push((R.esi >>> 0)); // 8cd9cb: push esi
        R.call(0x8c1af0, { n: 5, thisEcx: true, calleeClean: true }); // 8cd9cc: call 0x8c1af0
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cd9d1: mov edi, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 8cd9d7: mov ebp, dword ptr [esp + 0x238]
        pc = 0x8cda24; continue; // 8cd9de: jmp 0x8cda24
      case 0x8cd9e0:
        R.ebp = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 8cd9e0: mov ebp, dword ptr [esp + 0x238]
        pc = 0x8cd9e7; continue;
      case 0x8cd9e7:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 8cd9e7: mov eax, dword ptr [esp + 0x240]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd9ee: test eax, eax
        if (R.zf) { pc = 0x8cdb5f; continue; } // 8cd9f0: je 0x8cdb5f
        pc = 0x8cd9f6; continue;
      case 0x8cd9f6:
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cd9f6: mov edx, dword ptr [esp + 0x234]
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8cd9fd: mov esi, dword ptr [ebp + 8]
        R.edi = (R.pop()) | 0; // 8cda00: pop edi
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cda01: mov ecx, dword ptr [edx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8cda03: xor edx, edx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8cda05: cmp ecx, esi
        R.esi = (R.pop()) | 0; // 8cda07: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8cda08: setne dl
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 8cda0b: add edx, 4
        R.ebp = (R.pop()) | 0; // 8cda0e: pop ebp
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8cda0f: mov word ptr [eax], dx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cda12: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cda14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 8cda15: add esp, 0x220
        return R.ret(4); // 8cda1b: ret 0x10
      case 0x8cda1e:
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cda1e: mov edi, dword ptr [0xae2364]
        pc = 0x8cda24; continue;
      case 0x8cda24:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cda24: mov dl, byte ptr [esp + 0x12]
        R.ebx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cda28: mov ebx, dword ptr [esp + 0x234]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cda2f: test dl, dl
        if (R.cLE) { pc = 0x8cda82; continue; } // 8cda31: jle 0x8cda82
        pc = 0x8cda33; continue;
      case 0x8cda33:
        R.eax = (((R.ebx + 0x19f) | 0)) | 0; // 8cda33: lea eax, [ebx + 0x19f]
        R.ecx = (0x5) | 0; // 8cda39: mov ecx, 5
        pc = 0x8cda3e; continue;
      case 0x8cda3e:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 8cda3e: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x8cda45; continue; } // 8cda41: je 0x8cda45
        pc = 0x8cda43; continue;
      case 0x8cda43:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cda43: inc dl
        pc = 0x8cda45; continue;
      case 0x8cda45:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8cda45: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8cda48: dec ecx
        if (!R.zf) { pc = 0x8cda3e; continue; } // 8cda49: jne 0x8cda3e
        pc = 0x8cda4b; continue;
      case 0x8cda4b:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cda4b: mov esi, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cda4f: mov byte ptr [esp + 0x12], dl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cda53: test esi, esi
        if (R.zf) { pc = 0x8cda76; continue; } // 8cda55: je 0x8cda76
        pc = 0x8cda57; continue;
      case 0x8cda57:
        R.ecx = (((R.esi + 0x19f) | 0)) | 0; // 8cda57: lea ecx, [esi + 0x19f]
        R.edx = (0x5) | 0; // 8cda5d: mov edx, 5
        pc = 0x8cda62; continue;
      case 0x8cda62:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cda62: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cda64: test eax, eax
        if (R.zf) { pc = 0x8cda70; continue; } // 8cda66: je 0x8cda70
        pc = 0x8cda68; continue;
      case 0x8cda68:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8cda68: cmp dword ptr [eax], edi
        if (!R.cL) { pc = 0x8cda70; continue; } // 8cda6a: jge 0x8cda70
        pc = 0x8cda6c; continue;
      case 0x8cda6c:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8cda6c: inc byte ptr [esp + 0x12]
        pc = 0x8cda70; continue;
      case 0x8cda70:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cda70: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cda73: dec edx
        if (!R.zf) { pc = 0x8cda62; continue; } // 8cda74: jne 0x8cda62
        pc = 0x8cda76; continue;
      case 0x8cda76:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x5, 8); // 8cda76: cmp byte ptr [esp + 0x12], 5
        if (R.cLE) { pc = 0x8cda86; continue; } // 8cda7b: jle 0x8cda86
        pc = 0x8cda7d; continue;
      case 0x8cda7d:
        pc = 0x8cdb42; continue; // 8cda7d: jmp 0x8cdb42
      case 0x8cda82:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cda82: mov esi, dword ptr [esp + 0x14]
        pc = 0x8cda86; continue;
      case 0x8cda86:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cda86: mov dl, byte ptr [esp + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cda8a: test dl, dl
        if (R.cLE) { pc = 0x8cdad4; continue; } // 8cda8c: jle 0x8cdad4
        pc = 0x8cda8e; continue;
      case 0x8cda8e:
        R.eax = (((R.ebx + 0x1cf) | 0)) | 0; // 8cda8e: lea eax, [ebx + 0x1cf]
        R.ecx = (0x3) | 0; // 8cda94: mov ecx, 3
        pc = 0x8cda99; continue;
      case 0x8cda99:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 8cda99: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x8cdaa0; continue; } // 8cda9c: je 0x8cdaa0
        pc = 0x8cda9e; continue;
      case 0x8cda9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cda9e: inc dl
        pc = 0x8cdaa0; continue;
      case 0x8cdaa0:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8cdaa0: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8cdaa3: dec ecx
        if (!R.zf) { pc = 0x8cda99; continue; } // 8cdaa4: jne 0x8cda99
        pc = 0x8cdaa6; continue;
      case 0x8cdaa6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cdaa6: test esi, esi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cdaa8: mov byte ptr [esp + 0x10], dl
        if (R.zf) { pc = 0x8cdacd; continue; } // 8cdaac: je 0x8cdacd
        pc = 0x8cdaae; continue;
      case 0x8cdaae:
        R.ecx = (((R.esi + 0x1cf) | 0)) | 0; // 8cdaae: lea ecx, [esi + 0x1cf]
        R.edx = (0x3) | 0; // 8cdab4: mov edx, 3
        pc = 0x8cdab9; continue;
      case 0x8cdab9:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cdab9: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdabb: test eax, eax
        if (R.zf) { pc = 0x8cdac7; continue; } // 8cdabd: je 0x8cdac7
        pc = 0x8cdabf; continue;
      case 0x8cdabf:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8cdabf: cmp dword ptr [eax], edi
        if (!R.cL) { pc = 0x8cdac7; continue; } // 8cdac1: jge 0x8cdac7
        pc = 0x8cdac3; continue;
      case 0x8cdac3:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 1, 8)); // 8cdac3: inc byte ptr [esp + 0x10]
        pc = 0x8cdac7; continue;
      case 0x8cdac7:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cdac7: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cdaca: dec edx
        if (!R.zf) { pc = 0x8cdab9; continue; } // 8cdacb: jne 0x8cdab9
        pc = 0x8cdacd; continue;
      case 0x8cdacd:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x3, 8); // 8cdacd: cmp byte ptr [esp + 0x10], 3
        if (!R.cLE) { pc = 0x8cdb42; continue; } // 8cdad2: jg 0x8cdb42
        pc = 0x8cdad4; continue;
      case 0x8cdad4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cdad4: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cdad8: test dl, dl
        if (R.cLE) { pc = 0x8cdb22; continue; } // 8cdada: jle 0x8cdb22
        pc = 0x8cdadc; continue;
      case 0x8cdadc:
        R.eax = (((R.ebx + 0x1b3) | 0)) | 0; // 8cdadc: lea eax, [ebx + 0x1b3]
        R.ecx = (0x7) | 0; // 8cdae2: mov ecx, 7
        pc = 0x8cdae7; continue;
      case 0x8cdae7:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 8cdae7: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x8cdaee; continue; } // 8cdaea: je 0x8cdaee
        pc = 0x8cdaec; continue;
      case 0x8cdaec:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cdaec: inc dl
        pc = 0x8cdaee; continue;
      case 0x8cdaee:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8cdaee: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8cdaf1: dec ecx
        if (!R.zf) { pc = 0x8cdae7; continue; } // 8cdaf2: jne 0x8cdae7
        pc = 0x8cdaf4; continue;
      case 0x8cdaf4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cdaf4: test esi, esi
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cdaf6: mov byte ptr [esp + 0x11], dl
        if (R.zf) { pc = 0x8cdb1b; continue; } // 8cdafa: je 0x8cdb1b
        pc = 0x8cdafc; continue;
      case 0x8cdafc:
        R.ecx = (((R.esi + 0x1b3) | 0)) | 0; // 8cdafc: lea ecx, [esi + 0x1b3]
        R.edx = (0x7) | 0; // 8cdb02: mov edx, 7
        pc = 0x8cdb07; continue;
      case 0x8cdb07:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cdb07: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdb09: test eax, eax
        if (R.zf) { pc = 0x8cdb15; continue; } // 8cdb0b: je 0x8cdb15
        pc = 0x8cdb0d; continue;
      case 0x8cdb0d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8cdb0d: cmp dword ptr [eax], edi
        if (!R.cL) { pc = 0x8cdb15; continue; } // 8cdb0f: jge 0x8cdb15
        pc = 0x8cdb11; continue;
      case 0x8cdb11:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 1, 8)); // 8cdb11: inc byte ptr [esp + 0x11]
        pc = 0x8cdb15; continue;
      case 0x8cdb15:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cdb15: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8cdb18: dec edx
        if (!R.zf) { pc = 0x8cdb07; continue; } // 8cdb19: jne 0x8cdb07
        pc = 0x8cdb1b; continue;
      case 0x8cdb1b:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x7, 8); // 8cdb1b: cmp byte ptr [esp + 0x11], 7
        if (!R.cLE) { pc = 0x8cdb42; continue; } // 8cdb20: jg 0x8cdb42
        pc = 0x8cdb22; continue;
      case 0x8cdb22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cdb22: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cdb26: test al, al
        if (R.cLE) { pc = 0x8cdb6e; continue; } // 8cdb28: jle 0x8cdb6e
        pc = 0x8cdb2a; continue;
      case 0x8cdb2a:
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 8cdb2a: mov eax, dword ptr [ebx + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdb30: test eax, eax
        if (!R.zf) { pc = 0x8cdb42; continue; } // 8cdb32: jne 0x8cdb42
        pc = 0x8cdb34; continue;
      case 0x8cdb34:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cdb34: test esi, esi
        if (R.zf) { pc = 0x8cdb6e; continue; } // 8cdb36: je 0x8cdb6e
        pc = 0x8cdb38; continue;
      case 0x8cdb38:
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 8cdb38: mov eax, dword ptr [esi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdb3e: test eax, eax
        if (R.zf) { pc = 0x8cdb6e; continue; } // 8cdb40: je 0x8cdb6e
        pc = 0x8cdb42; continue;
      case 0x8cdb42:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 8cdb42: mov eax, dword ptr [esp + 0x240]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdb49: test eax, eax
        if (R.zf) { pc = 0x8cdb5f; continue; } // 8cdb4b: je 0x8cdb5f
        pc = 0x8cdb4d; continue;
      case 0x8cdb4d:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8cdb4d: mov ecx, dword ptr [ebx]
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8cdb4f: mov esi, dword ptr [ebp + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8cdb52: xor edx, edx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8cdb54: cmp ecx, esi
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8cdb56: setne dl
        R.edx = (R.add((R.edx >>> 0), 0x22, 32)) | 0; // 8cdb59: add edx, 0x22
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8cdb5c: mov word ptr [eax], dx
        pc = 0x8cdb5f; continue;
      case 0x8cdb5f:
        R.edi = (R.pop()) | 0; // 8cdb5f: pop edi
        R.esi = (R.pop()) | 0; // 8cdb60: pop esi
        R.ebp = (R.pop()) | 0; // 8cdb61: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cdb62: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cdb64: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 8cdb65: add esp, 0x220
        return R.ret(4); // 8cdb6b: ret 0x10
      case 0x8cdb6e:
        R.edi = (R.pop()) | 0; // 8cdb6e: pop edi
        R.esi = (R.pop()) | 0; // 8cdb6f: pop esi
        R.ebp = (R.pop()) | 0; // 8cdb70: pop ebp
        R.eax = (0x1) | 0; // 8cdb71: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8cdb76: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 8cdb77: add esp, 0x220
        return R.ret(4); // 8cdb7d: ret 0x10
      default: throw new Error(`f_8cd450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
