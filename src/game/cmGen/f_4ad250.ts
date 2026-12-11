// 0x4ad250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2ec0=2cf, 4a3250=2tc, 4a4850=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad250;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ad250:
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad250: mov ecx, dword ptr [0xadae10]
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad256: sub esp, 0x20c
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad25c: mov al, byte ptr [ecx + 0x25]
        R.push((R.ebx >>> 0)); // 4ad25f: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4ad260: mov ebx, dword ptr [esp + 0x214]
        R.push((R.ebp >>> 0)); // 4ad267: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 4ad268: mov ebp, dword ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4ad26f: cmp al, 0xff
        if (R.zf) { pc = 0x4ad653; continue; } // 4ad271: je 0x4ad653
        pc = 0x4ad277; continue;
      case 0x4ad277:
        R.push((R.esi >>> 0)); // 4ad277: push esi
        R.push((R.edi >>> 0)); // 4ad278: push edi
        R.push((R.eax >>> 0)); // 4ad279: push eax
        R.push((R.ebx >>> 0)); // 4ad27a: push ebx
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4ad27b: call 0x4a3250
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad280: mov ecx, dword ptr [0xadae10]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad286: fstp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad28a: mov al, byte ptr [ecx + 0x25]
        R.push((R.eax >>> 0)); // 4ad28d: push eax
        R.push((R.ebp >>> 0)); // 4ad28e: push ebp
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4ad28f: call 0x4a3250
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad294: mov ecx, dword ptr [0xadae10]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad29a: fstp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad29e: mov al, byte ptr [ecx + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 4ad2a1: cmp al, 0x11
        if (!R.zf) { pc = 0x4ad44d; continue; } // 4ad2a3: jne 0x4ad44d
        pc = 0x4ad2a9; continue;
      case 0x4ad2a9:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4ad2a9: mov eax, dword ptr [ebx + 8]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ad2ac: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad2b2: add edi, eax
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad2b4: mov esi, ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad2b6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ad2b9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad2bc: add edx, eax
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 4ad2be: lea eax, [edi + edx*4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ad2c1: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad2c3: cmp eax, edi
        if (!R.zf) { pc = 0x4ad3d9; continue; } // 4ad2c5: jne 0x4ad3d9
        pc = 0x4ad2cb; continue;
      case 0x4ad2cb:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4ad2cb: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 4ad2cf: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 4ad2d6: push eax
        R.push((R.ecx >>> 0)); // 4ad2d7: push ecx
        R.push((R.edi >>> 0)); // 4ad2d8: push edi
        R.push((R.edi >>> 0)); // 4ad2d9: push edi
        R.push(0x99ca94); // 4ad2da: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad2df: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad2e4: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4ad2e7: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4ad2eb: lea eax, [esp + 0x11c]
        R.push(0x8e2); // 4ad2f2: push 0x8e2
        R.push((R.edx >>> 0)); // 4ad2f7: push edx
        R.push((R.eax >>> 0)); // 4ad2f8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad2f9: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad2fe: push eax
        R.push(0x9870e8); // 4ad2ff: push 0x9870e8
        R.push(0xae24d0); // 4ad304: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad309: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad30e: push edi
        R.push(0xae24d0); // 4ad30f: push 0xae24d0
        R.push(0x9870e0); // 4ad314: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad319: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad31e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad321: mov dword ptr [0xb67a34], edi
        pc = 0x4ad327; continue;
      case 0x4ad327:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 4ad327: mov dword ptr [esp + 0x10], 0
        pc = 0x4ad32f; continue;
      case 0x4ad32f:
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad32f: mov ecx, dword ptr [0xadae10]
        R.push(0x1); // 4ad335: push 1
        R.push((R.ebx >>> 0)); // 4ad337: push ebx
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4ad338: call 0x4a3250
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 4ad33d: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 4ad341: fmul qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ad347: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad349: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad34b: test ah, 0x41
        if (!R.zf) { pc = 0x4ad358; continue; } // 4ad34e: jne 0x4ad358
        pc = 0x4ad350; continue;
      case 0x4ad350:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4ad350: mov dword ptr [esp + 0x14], 0
        pc = 0x4ad358; continue;
      case 0x4ad358:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ad358: mov eax, dword ptr [ebp + 8]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ad35b: mov ebp, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad361: mov ecx, dword ptr [0xadae10]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad367: add ebp, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad369: lea edx, [eax + eax*8]
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad36c: mov esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ad36e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad371: add edx, eax
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 4ad373: lea eax, [ebp + edx*4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad377: cmp eax, edi
        if (!R.zf) { pc = 0x4ad3fa; continue; } // 4ad379: jne 0x4ad3fa
        pc = 0x4ad37b; continue;
      case 0x4ad37b:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4ad37b: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4ad382: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4ad386: push eax
        R.push((R.ecx >>> 0)); // 4ad387: push ecx
        R.push((R.edi >>> 0)); // 4ad388: push edi
        R.push((R.edi >>> 0)); // 4ad389: push edi
        R.push(0x99ca94); // 4ad38a: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad38f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad394: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 4ad397: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4ad39e: lea eax, [esp + 0x1c]
        R.push(0x8e2); // 4ad3a2: push 0x8e2
        R.push((R.edx >>> 0)); // 4ad3a7: push edx
        R.push((R.eax >>> 0)); // 4ad3a8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad3a9: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad3ae: push eax
        R.push(0x9870e8); // 4ad3af: push 0x9870e8
        R.push(0xae24d0); // 4ad3b4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad3b9: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad3be: push edi
        R.push(0xae24d0); // 4ad3bf: push 0xae24d0
        R.push(0x9870e0); // 4ad3c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad3c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad3ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad3d1: mov dword ptr [0xb67a34], edi
        pc = 0x4ad414; continue; // 4ad3d7: jmp 0x4ad414
      case 0x4ad3d9:
        R.push((R.eax >>> 0)); // 4ad3d9: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4ad3da: call 0x4a4850
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad3df: cmp eax, edi
        if (R.zf) { pc = 0x4ad327; continue; } // 4ad3e1: je 0x4ad327
        pc = 0x4ad3e7; continue;
      case 0x4ad3e7:
        R.push(0x1); // 4ad3e7: push 1
        R.push((R.eax >>> 0)); // 4ad3e9: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad3ea: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad3ec: call 0x4a2ec0
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad3f1: fstp dword ptr [esp + 0x10]
        pc = 0x4ad32f; continue; // 4ad3f5: jmp 0x4ad32f
      case 0x4ad3fa:
        R.push((R.eax >>> 0)); // 4ad3fa: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4ad3fb: call 0x4a4850
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad400: cmp eax, edi
        if (R.zf) { pc = 0x4ad414; continue; } // 4ad402: je 0x4ad414
        pc = 0x4ad404; continue;
      case 0x4ad404:
        R.push(0x1); // 4ad404: push 1
        R.push((R.eax >>> 0)); // 4ad406: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad407: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad409: call 0x4a2ec0
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad40e: fstp dword ptr [esp + 0x10]
        pc = 0x4ad41c; continue; // 4ad412: jmp 0x4ad41c
      case 0x4ad414:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 4ad414: mov dword ptr [esp + 0x10], 0
        pc = 0x4ad41c; continue;
      case 0x4ad41c:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4ad41c: mov ebp, dword ptr [esp + 0x224]
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad423: mov ecx, dword ptr [0xadae10]
        R.push(0x1); // 4ad429: push 1
        R.push((R.ebp >>> 0)); // 4ad42b: push ebp
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4ad42c: call 0x4a3250
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 4ad431: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 4ad435: fmul qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ad43b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad43d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad43f: test ah, 0x41
        if (!R.zf) { pc = 0x4ad5de; continue; } // 4ad442: jne 0x4ad5de
        pc = 0x4ad448; continue;
      case 0x4ad448:
        pc = 0x4ad5d6; continue; // 4ad448: jmp 0x4ad5d6
      case 0x4ad44d:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 4ad44d: cmp al, 0xd
        if (R.zf) { pc = 0x4ad461; continue; } // 4ad44f: je 0x4ad461
        pc = 0x4ad451; continue;
      case 0x4ad451:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 4ad451: cmp al, 0xe
        if (R.zf) { pc = 0x4ad461; continue; } // 4ad453: je 0x4ad461
        pc = 0x4ad455; continue;
      case 0x4ad455:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 4ad455: cmp al, 0xf
        if (R.zf) { pc = 0x4ad461; continue; } // 4ad457: je 0x4ad461
        pc = 0x4ad459; continue;
      case 0x4ad459:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 4ad459: cmp al, 0x10
        if (!R.zf) { pc = 0x4ad5e4; continue; } // 4ad45b: jne 0x4ad5e4
        pc = 0x4ad461; continue;
      case 0x4ad461:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4ad461: mov eax, dword ptr [ebx + 8]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ad464: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad46a: add edi, eax
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad46c: mov esi, ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad46e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ad471: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad474: add edx, eax
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 4ad476: lea eax, [edi + edx*4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ad479: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad47b: cmp eax, edi
        if (!R.zf) { pc = 0x4ad582; continue; } // 4ad47d: jne 0x4ad582
        pc = 0x4ad483; continue;
      case 0x4ad483:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4ad483: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4ad48a: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4ad48e: push eax
        R.push((R.ecx >>> 0)); // 4ad48f: push ecx
        R.push((R.edi >>> 0)); // 4ad490: push edi
        R.push((R.edi >>> 0)); // 4ad491: push edi
        R.push(0x99ca94); // 4ad492: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad497: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad49c: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 4ad49f: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4ad4a6: lea eax, [esp + 0x1c]
        R.push(0x8e2); // 4ad4aa: push 0x8e2
        R.push((R.edx >>> 0)); // 4ad4af: push edx
        R.push((R.eax >>> 0)); // 4ad4b0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad4b1: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad4b6: push eax
        R.push(0x9870e8); // 4ad4b7: push 0x9870e8
        R.push(0xae24d0); // 4ad4bc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad4c1: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad4c6: push edi
        R.push(0xae24d0); // 4ad4c7: push 0xae24d0
        R.push(0x9870e0); // 4ad4cc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad4d1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad4d6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad4d9: mov dword ptr [0xb67a34], edi
        pc = 0x4ad4df; continue;
      case 0x4ad4df:
        R.fpush(0.0); // 4ad4df: fld dword ptr [0x968970]
        pc = 0x4ad4e5; continue;
      case 0x4ad4e5:
        R.fpush(R.m.s32(((R.ebx + 0x29) | 0) >>> 0)); // 4ad4e5: fild dword ptr [ebx + 0x29]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ad4e8: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4ad4ea: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ad4f0: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad4f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad4f4: test ah, 0x41
        if (!R.zf) { pc = 0x4ad501; continue; } // 4ad4f7: jne 0x4ad501
        pc = 0x4ad4f9; continue;
      case 0x4ad4f9:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4ad4f9: mov dword ptr [esp + 0x14], 0
        pc = 0x4ad501; continue;
      case 0x4ad501:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ad501: mov eax, dword ptr [ebp + 8]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4ad504: mov ebp, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad50a: mov ecx, dword ptr [0xadae10]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad510: add ebp, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad512: lea edx, [eax + eax*8]
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad515: mov esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4ad517: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ad51a: add edx, eax
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 4ad51c: lea eax, [ebp + edx*4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad520: cmp eax, edi
        if (!R.zf) { pc = 0x4ad59f; continue; } // 4ad522: jne 0x4ad59f
        pc = 0x4ad524; continue;
      case 0x4ad524:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4ad524: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4ad52b: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4ad52f: push eax
        R.push((R.ecx >>> 0)); // 4ad530: push ecx
        R.push((R.edi >>> 0)); // 4ad531: push edi
        R.push((R.edi >>> 0)); // 4ad532: push edi
        R.push(0x99ca94); // 4ad533: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad538: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad53d: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 4ad540: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4ad547: lea eax, [esp + 0x1c]
        R.push(0x8e2); // 4ad54b: push 0x8e2
        R.push((R.edx >>> 0)); // 4ad550: push edx
        R.push((R.eax >>> 0)); // 4ad551: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad552: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad557: push eax
        R.push(0x9870e8); // 4ad558: push 0x9870e8
        R.push(0xae24d0); // 4ad55d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad562: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad567: push edi
        R.push(0xae24d0); // 4ad568: push 0xae24d0
        R.push(0x9870e0); // 4ad56d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad572: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad577: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad57a: mov dword ptr [0xb67a34], edi
        pc = 0x4ad5b5; continue; // 4ad580: jmp 0x4ad5b5
      case 0x4ad582:
        R.push((R.eax >>> 0)); // 4ad582: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4ad583: call 0x4a4850
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad588: cmp eax, edi
        if (R.zf) { pc = 0x4ad4df; continue; } // 4ad58a: je 0x4ad4df
        pc = 0x4ad590; continue;
      case 0x4ad590:
        R.push(0x1); // 4ad590: push 1
        R.push((R.eax >>> 0)); // 4ad592: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad593: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad595: call 0x4a2ec0
        pc = 0x4ad4e5; continue; // 4ad59a: jmp 0x4ad4e5
      case 0x4ad59f:
        R.push((R.eax >>> 0)); // 4ad59f: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4ad5a0: call 0x4a4850
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad5a5: cmp eax, edi
        if (R.zf) { pc = 0x4ad5b5; continue; } // 4ad5a7: je 0x4ad5b5
        pc = 0x4ad5a9; continue;
      case 0x4ad5a9:
        R.push(0x1); // 4ad5a9: push 1
        R.push((R.eax >>> 0)); // 4ad5ab: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad5ac: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad5ae: call 0x4a2ec0
        pc = 0x4ad5bb; continue; // 4ad5b3: jmp 0x4ad5bb
      case 0x4ad5b5:
        R.fpush(0.0); // 4ad5b5: fld dword ptr [0x968970]
        pc = 0x4ad5bb; continue;
      case 0x4ad5bb:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4ad5bb: mov ebp, dword ptr [esp + 0x224]
        R.fpush(R.m.s32(((R.ebp + 0x29) | 0) >>> 0)); // 4ad5c2: fild dword ptr [ebp + 0x29]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ad5c5: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4ad5c7: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ad5cd: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad5cf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad5d1: test ah, 0x41
        if (!R.zf) { pc = 0x4ad5de; continue; } // 4ad5d4: jne 0x4ad5de
        pc = 0x4ad5d6; continue;
      case 0x4ad5d6:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 4ad5d6: mov dword ptr [esp + 0x18], 0
        pc = 0x4ad5de; continue;
      case 0x4ad5de:
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad5de: mov ecx, dword ptr [0xadae10]
        pc = 0x4ad5e4; continue;
      case 0x4ad5e4:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 4ad5e4: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 4ad5e8: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad5ec: mov al, byte ptr [ecx + 0x25]
        R.edi = (R.pop()) | 0; // 4ad5ef: pop edi
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 4ad5f0: cmp al, 0x12
        R.esi = (R.pop()) | 0; // 4ad5f2: pop esi
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad5f3: fnstsw ax
        if (!R.zf) { pc = 0x4ad625; continue; } // 4ad5f5: jne 0x4ad625
        pc = 0x4ad5f7; continue;
      case 0x4ad5f7:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ad5f7: test ah, 1
        if (R.zf) { pc = 0x4ad608; continue; } // 4ad5fa: je 0x4ad608
        pc = 0x4ad5fc; continue;
      case 0x4ad5fc:
        R.ebp = (R.pop()) | 0; // 4ad5fc: pop ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4ad5fd: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 4ad600: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad601: add esp, 0x20c
        return R.ret(0); // 4ad607: ret 
      case 0x4ad608:
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 4ad608: fld dword ptr [esp + 0xc]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 4ad60c: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad610: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad612: test ah, 0x41
        if (!R.zf) { pc = 0x4ad653; continue; } // 4ad615: jne 0x4ad653
        pc = 0x4ad617; continue;
      case 0x4ad617:
        R.ebp = (R.pop()) | 0; // 4ad617: pop ebp
        R.eax = (0x1) | 0; // 4ad618: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ad61d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad61e: add esp, 0x20c
        return R.ret(0); // 4ad624: ret 
      case 0x4ad625:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ad625: test ah, 1
        if (R.zf) { pc = 0x4ad638; continue; } // 4ad628: je 0x4ad638
        pc = 0x4ad62a; continue;
      case 0x4ad62a:
        R.ebp = (R.pop()) | 0; // 4ad62a: pop ebp
        R.eax = (0x1) | 0; // 4ad62b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ad630: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad631: add esp, 0x20c
        return R.ret(0); // 4ad637: ret 
      case 0x4ad638:
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 4ad638: fld dword ptr [esp + 0xc]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 4ad63c: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad640: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad642: test ah, 0x41
        if (!R.zf) { pc = 0x4ad653; continue; } // 4ad645: jne 0x4ad653
        pc = 0x4ad647; continue;
      case 0x4ad647:
        R.ebp = (R.pop()) | 0; // 4ad647: pop ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4ad648: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 4ad64b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad64c: add esp, 0x20c
        return R.ret(0); // 4ad652: ret 
      case 0x4ad653:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ad653: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4ad655: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ad658: cmp eax, ecx
        if (R.cLE) { pc = 0x4ad66a; continue; } // 4ad65a: jle 0x4ad66a
        pc = 0x4ad65c; continue;
      case 0x4ad65c:
        R.ebp = (R.pop()) | 0; // 4ad65c: pop ebp
        R.eax = (0x1) | 0; // 4ad65d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4ad662: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad663: add esp, 0x20c
        return R.ret(0); // 4ad669: ret 
      case 0x4ad66a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ad66a: xor edx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ad66c: cmp eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ad66e: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4ad671: dec edx
        R.ebp = (R.pop()) | 0; // 4ad672: pop ebp
        R.eax = ((R.edx >>> 0)) | 0; // 4ad673: mov eax, edx
        R.ebx = (R.pop()) | 0; // 4ad675: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4ad676: add esp, 0x20c
        return R.ret(0); // 4ad67c: ret 
      default: throw new Error(`f_4ad250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
