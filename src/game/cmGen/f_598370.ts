// 0x598370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 4cf6d0=1tc, 5968d0=2tc, 864550=6cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_598370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x598370;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x598370:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 598370: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 598373: push ebx
        R.push((R.ebp >>> 0)); // 598374: push ebp
        R.push((R.esi >>> 0)); // 598375: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 598376: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 598378: xor eax, eax
        R.push((R.edi >>> 0)); // 59837a: push edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59837b: mov dword ptr [esi + 0x10], eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 59837e: mov dword ptr [esi + 0xc], eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 598381: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 598384: mov edx, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 59838a: mov byte ptr [esp + 0x13], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x32); // 59838f: mov dword ptr [esp + 0x18], 0x32
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 598397: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 59839a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59839d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59839f: add edx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 5983a1: lea ebp, [edx + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5983a4: mov dword ptr [esp + 0x14], ebp
        R.ebx = (((R.ebp + 0xd7) | 0)) | 0; // 5983a8: lea ebx, [ebp + 0xd7]
        pc = 0x5983ae; continue;
      case 0x5983ae:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5983ae: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5983b0: test eax, eax
        if (R.zf) { pc = 0x59843a; continue; } // 5983b2: je 0x59843a
        pc = 0x5983b8; continue;
      case 0x5983b8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5983b8: mov cl, byte ptr [esp + 0x13]
        R.push((R.ebp >>> 0)); // 5983bc: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5983bd: inc cl
        R.push((R.eax >>> 0)); // 5983bf: push eax
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5983c0: mov byte ptr [esp + 0x1b], cl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5983c4: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5983ca: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5983cf: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5983d1: test edi, edi
        if (R.zf) { pc = 0x59843a; continue; } // 5983d3: je 0x59843a
        pc = 0x5983d5; continue;
      case 0x5983d5:
        R.ebp = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 5983d5: mov ebp, dword ptr [edi + 0xc]
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5983d8: cmp ebp, -1
        if (!R.zf) { pc = 0x5983fa; continue; } // 5983db: jne 0x5983fa
        pc = 0x5983dd; continue;
      case 0x5983dd:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5983dd: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5983e1: mov ecx, dword ptr [ebx]
        R.push(0x0); // 5983e3: push 0
        R.push(0xb); // 5983e5: push 0xb
        R.push((R.ebp >>> 0)); // 5983e7: push ebp
        R.push(0x0); // 5983e8: push 0
        R.push((R.eax >>> 0)); // 5983ea: push eax
        R.push((R.ecx >>> 0)); // 5983eb: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 5983ec: mov ecx, edi
        R.call(0x864550, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 5983ee: call 0x864550
        R.ftol(); // 5983f3: call 0x945640
        R.ebp = ((R.eax >>> 0)) | 0; // 5983f8: mov ebp, eax
        pc = 0x5983fa; continue;
      case 0x5983fa:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5983fa: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5983fc: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 598402: push edx
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 598403: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 598408: test eax, eax
        if (R.zf) { pc = 0x598426; continue; } // 59840a: je 0x598426
        pc = 0x59840c; continue;
      case 0x59840c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59840c: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 59840f: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 598411: cmp al, 6
        if (R.zf) { pc = 0x598426; continue; } // 598413: je 0x598426
        pc = 0x598415; continue;
      case 0x598415:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 598415: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 598417: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 598418: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 59841e: call 0x4cf6d0
        R.ebp = (R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32)) | 0; // 598423: sub ebp, dword ptr [eax + 0xc]
        pc = 0x598426; continue;
      case 0x598426:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x10) | 0) >>> 0), 32); // 598426: cmp ebp, dword ptr [esi + 0x10]
        if (R.cLE) { pc = 0x59842e; continue; } // 598429: jle 0x59842e
        pc = 0x59842b; continue;
      case 0x59842b:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 59842b: mov dword ptr [esi + 0x10], ebp
        pc = 0x59842e; continue;
      case 0x59842e:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 59842e: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 598431: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 598433: mov ebp, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 598437: mov dword ptr [esi + 0xc], eax
        pc = 0x59843a; continue;
      case 0x59843a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59843a: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 59843e: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 598441: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 598442: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x5983ae; continue; } // 598446: jne 0x5983ae
        pc = 0x59844c; continue;
      case 0x59844c:
        R.edi = (((R.ebp + 0x19f) | 0)) | 0; // 59844c: lea edi, [ebp + 0x19f]
        R.ebx = (0x5) | 0; // 598452: mov ebx, 5
        pc = 0x598457; continue;
      case 0x598457:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 598457: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 598459: test eax, eax
        if (R.zf) { pc = 0x598485; continue; } // 59845b: je 0x598485
        pc = 0x59845d; continue;
      case 0x59845d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 59845d: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 598463: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 598464: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 598469: test eax, eax
        if (R.zf) { pc = 0x598485; continue; } // 59846b: je 0x598485
        pc = 0x59846d; continue;
      case 0x59846d:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 59846d: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 598470: mov edx, dword ptr [esi + 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 598473: cmp ecx, edx
        if (R.cLE) { pc = 0x59847a; continue; } // 598475: jle 0x59847a
        pc = 0x598477; continue;
      case 0x598477:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 598477: mov dword ptr [esi + 0x10], ecx
        pc = 0x59847a; continue;
      case 0x59847a:
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 59847a: mov edx, dword ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 59847d: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 598480: add eax, edx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 598482: mov dword ptr [esi + 0xc], eax
        pc = 0x598485; continue;
      case 0x598485:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 598485: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 598488: dec ebx
        if (!R.zf) { pc = 0x598457; continue; } // 598489: jne 0x598457
        pc = 0x59848b; continue;
      case 0x59848b:
        R.edi = (((R.ebp + 0x1b3) | 0)) | 0; // 59848b: lea edi, [ebp + 0x1b3]
        R.ebx = (0x7) | 0; // 598491: mov ebx, 7
        pc = 0x598496; continue;
      case 0x598496:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 598496: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 598498: test eax, eax
        if (R.zf) { pc = 0x5984c4; continue; } // 59849a: je 0x5984c4
        pc = 0x59849c; continue;
      case 0x59849c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 59849c: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5984a2: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5984a3: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5984a8: test eax, eax
        if (R.zf) { pc = 0x5984c4; continue; } // 5984aa: je 0x5984c4
        pc = 0x5984ac; continue;
      case 0x5984ac:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5984ac: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5984af: mov edx, dword ptr [esi + 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5984b2: cmp ecx, edx
        if (R.cLE) { pc = 0x5984b9; continue; } // 5984b4: jle 0x5984b9
        pc = 0x5984b6; continue;
      case 0x5984b6:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5984b6: mov dword ptr [esi + 0x10], ecx
        pc = 0x5984b9; continue;
      case 0x5984b9:
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5984b9: mov eax, dword ptr [eax + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5984bc: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5984bf: add ecx, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5984c1: mov dword ptr [esi + 0xc], ecx
        pc = 0x5984c4; continue;
      case 0x5984c4:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5984c4: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5984c7: dec ebx
        if (!R.zf) { pc = 0x598496; continue; } // 5984c8: jne 0x598496
        pc = 0x5984ca; continue;
      case 0x5984ca:
        R.edi = (((R.ebp + 0x1cf) | 0)) | 0; // 5984ca: lea edi, [ebp + 0x1cf]
        R.ebx = (0x3) | 0; // 5984d0: mov ebx, 3
        pc = 0x5984d5; continue;
      case 0x5984d5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5984d5: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5984d7: test eax, eax
        if (R.zf) { pc = 0x598503; continue; } // 5984d9: je 0x598503
        pc = 0x5984db; continue;
      case 0x5984db:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5984db: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5984e1: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5984e2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5984e7: test eax, eax
        if (R.zf) { pc = 0x598503; continue; } // 5984e9: je 0x598503
        pc = 0x5984eb; continue;
      case 0x5984eb:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5984eb: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5984ee: mov edx, dword ptr [esi + 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5984f1: cmp ecx, edx
        if (R.cLE) { pc = 0x5984f8; continue; } // 5984f3: jle 0x5984f8
        pc = 0x5984f5; continue;
      case 0x5984f5:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5984f5: mov dword ptr [esi + 0x10], ecx
        pc = 0x5984f8; continue;
      case 0x5984f8:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5984f8: mov ecx, dword ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5984fb: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5984fe: add eax, ecx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 598500: mov dword ptr [esi + 0xc], eax
        pc = 0x598503; continue;
      case 0x598503:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 598503: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 598506: dec ebx
        if (!R.zf) { pc = 0x5984d5; continue; } // 598507: jne 0x5984d5
        pc = 0x598509; continue;
      case 0x598509:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 598509: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 59850d: mov bl, 1
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 59850f: cmp al, 0xf
        if (!R.cL) { pc = 0x5985b4; continue; } // 598511: jge 0x5985b4
        pc = 0x598517; continue;
      case 0x598517:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 598517: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 59851e: cmp ax, 0x128e
        if (R.cLE) { pc = 0x59852e; continue; } // 598522: jle 0x59852e
        pc = 0x598524; continue;
      case 0x598524:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 598524: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x79e, 32)) | 0; // 598527: sub eax, 0x79e
        pc = 0x598569; continue; // 59852c: jmp 0x598569
      case 0x59852e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8ca, 16); // 59852e: cmp ax, 0x8ca
        if (R.cLE) { pc = 0x598553; continue; } // 598532: jle 0x598553
        pc = 0x598534; continue;
      case 0x598534:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 598534: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x8ca, 32)) | 0; // 598537: sub edx, 0x8ca
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59853d: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 598541: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 598545: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 550.0; // 59854b: fadd qword ptr [0x96a620]
        pc = 0x598564; continue; // 598551: jmp 0x598564
      case 0x598553:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 598553: movsx eax, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 598556: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59855a: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 59855e: fmul qword ptr [0x9689e0]
        pc = 0x598564; continue;
      case 0x598564:
        R.ftol(); // 598564: call 0x945640
        pc = 0x598569; continue;
      case 0x598569:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 598569: mov cl, byte ptr [ebp + 0x64]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59856c: mov dword ptr [esp + 0x14], eax
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 598570: cmp cl, bl
        if (R.zf) { pc = 0x598583; continue; } // 598572: je 0x598583
        pc = 0x598574; continue;
      case 0x598574:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 598574: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 598578: fmul qword ptr [0x968968]
        R.ftol(); // 59857e: call 0x945640
        pc = 0x598583; continue;
      case 0x598583:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 598583: mov ecx, dword ptr [ebp + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 598586: test ecx, ecx
        if (R.zf) { pc = 0x5985a2; continue; } // 598588: je 0x5985a2
        pc = 0x59858a; continue;
      case 0x59858a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59858a: mov cl, byte ptr [ecx + 0x7e]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 59858d: cmp cl, bl
        if (!R.cL) { pc = 0x598595; continue; } // 59858f: jge 0x598595
        pc = 0x598591; continue;
      case 0x598591:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 598591: mov cl, bl
        pc = 0x59859c; continue; // 598593: jmp 0x59859c
      case 0x598595:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 598595: cmp cl, 3
        if (R.cLE) { pc = 0x59859c; continue; } // 598598: jle 0x59859c
        pc = 0x59859a; continue;
      case 0x59859a:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 59859a: mov cl, 3
        pc = 0x59859c; continue;
      case 0x59859c:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59859c: movsx ecx, cl
        R.edx = R.eax < 0 ? -1 : 0; // 59859f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5985a0: idiv ecx
        pc = 0x5985a2; continue;
      case 0x5985a2:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5985a2: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (0xf) | 0; // 5985a7: mov ecx, 0xf
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5985ac: sub ecx, edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5985ae: imul ecx, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0xc) | 0) >>> 0), (R.ecx >>> 0), 32)); // 5985b1: add dword ptr [esi + 0xc], ecx
        pc = 0x5985b4; continue;
      case 0x5985b4:
        R.sub(R.m.u8(((R.ebp + 0x64) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5985b4: cmp byte ptr [ebp + 0x64], bl
        if (!R.zf) { pc = 0x59864f; continue; } // 5985b7: jne 0x59864f
        pc = 0x5985bd; continue;
      case 0x5985bd:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 5985bd: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5985c0: test eax, eax
        if (R.zf) { pc = 0x598633; continue; } // 5985c2: je 0x598633
        pc = 0x5985c4; continue;
      case 0x5985c4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5985c4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5985c6: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5985cc: cmp eax, ecx
        if (R.zf) { pc = 0x5985d8; continue; } // 5985ce: je 0x5985d8
        pc = 0x5985d0; continue;
      case 0x5985d0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 5985d0: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x598633; continue; } // 5985d6: jne 0x598633
        pc = 0x5985d8; continue;
      case 0x5985d8:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5985d8: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 5985df: cmp ax, 0x1482
        if (R.cLE) { pc = 0x598600; continue; } // 5985e3: jle 0x598600
        pc = 0x5985e5; continue;
      case 0x5985e5:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5985e5: movsx eax, ax
        R.edx = ((R.eax >>> 0)) | 0; // 5985e8: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5985ea: imul edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5985ed: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 5985f1: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.001; // 5985f5: fmul qword ptr [0x96a350]
        pc = 0x598687; continue; // 5985fb: jmp 0x598687
      case 0x598600:
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb2, 16); // 598600: cmp ax, 0xcb2
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 598604: movsx eax, ax
        if (R.cLE) { pc = 0x59861e; continue; } // 598607: jle 0x59861e
        pc = 0x598609; continue;
      case 0x598609:
        R.ecx = ((R.eax >>> 0)) | 0; // 598609: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59860b: imul ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 59860e: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 598612: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0008; // 598616: fmul qword ptr [0x96a618]
        pc = 0x598687; continue; // 59861c: jmp 0x598687
      case 0x59861e:
        R.edx = ((R.eax >>> 0)) | 0; // 59861e: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 598620: imul edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 598623: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 598627: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0006; // 59862b: fmul qword ptr [0x96a610]
        pc = 0x598687; continue; // 598631: jmp 0x598687
      case 0x598633:
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 598633: movsx eax, word ptr [ebp + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 59863a: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59863c: imul ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 59863f: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 598643: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0004; // 598647: fmul qword ptr [0x96a608]
        pc = 0x598687; continue; // 59864d: jmp 0x598687
      case 0x59864f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59864f: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb2, 16); // 598656: cmp ax, 0xcb2
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59865a: movsx eax, ax
        if (R.cLE) { pc = 0x598674; continue; } // 59865d: jle 0x598674
        pc = 0x59865f; continue;
      case 0x59865f:
        R.edx = ((R.eax >>> 0)) | 0; // 59865f: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 598661: imul edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 598664: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 598668: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0002; // 59866c: fmul qword ptr [0x96a600]
        pc = 0x598687; continue; // 598672: jmp 0x598687
      case 0x598674:
        R.ecx = ((R.eax >>> 0)) | 0; // 598674: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 598676: imul ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 598679: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59867d: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0001; // 598681: fmul qword ptr [0x96a5c0]
        pc = 0x598687; continue;
      case 0x598687:
        R.st[0] = R.st[0] + R.m.s32(((R.esi + 0xc) | 0) >>> 0); // 598687: fiadd dword ptr [esi + 0xc]
        R.ftol(); // 59868a: call 0x945640
        R.push(0xffffffff); // 59868f: push -1
        R.push(0x0); // 598691: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 598693: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 598695: mov dword ptr [esi + 0xc], eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 598698: call 0x5968d0
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59869d: mov dword ptr [esi + 0x14], eax
        R.edi = (R.pop()) | 0; // 5986a0: pop edi
        R.esi = (R.pop()) | 0; // 5986a1: pop esi
        R.ebp = (R.pop()) | 0; // 5986a2: pop ebp
        R.ebx = (R.pop()) | 0; // 5986a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5986a4: add esp, 0xc
        return R.ret(0); // 5986a7: ret 
      default: throw new Error(`f_598370: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
