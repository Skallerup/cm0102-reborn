// 0x5ef330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5ef5e0=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ef330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ef330;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ef330:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ef330: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5ef334: sub esp, 0x204
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ef33a: test edx, edx
        R.push((R.esi >>> 0)); // 5ef33c: push esi
        R.push((R.edi >>> 0)); // 5ef33d: push edi
        if (R.zf) { pc = 0x5ef561; continue; } // 5ef33e: je 0x5ef561
        pc = 0x5ef344; continue;
      case 0x5ef344:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5ef344: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ef34b: test eax, eax
        if (R.cL) { pc = 0x5ef561; continue; } // 5ef34d: jl 0x5ef561
        pc = 0x5ef353; continue;
      case 0x5ef353:
        R.esi = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5ef353: mov esi, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5ef359: dec esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5ef35a: cmp eax, esi
        if (!R.cLE) { pc = 0x5ef561; continue; } // 5ef35c: jg 0x5ef561
        pc = 0x5ef362; continue;
      case 0x5ef362:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5ef362: mov esi, dword ptr [0xae2364]
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5ef368: mov edi, dword ptr [edx]
        R.esi = (R.add((R.esi >>> 0), 0xfffffff0, 32)) | 0; // 5ef36a: add esi, -0x10
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5ef36d: cmp edi, esi
        if (R.cL) { pc = 0x5ef5c4; continue; } // 5ef36f: jl 0x5ef5c4
        pc = 0x5ef375; continue;
      case 0x5ef375:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 5ef375: cmp eax, dword ptr [0x9cf218]
        if (!R.zf) { pc = 0x5ef387; continue; } // 5ef37b: jne 0x5ef387
        pc = 0x5ef37d; continue;
      case 0x5ef37d:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x1); // 5ef37d: mov byte ptr [esp + 8], 1
        pc = 0x5ef543; continue; // 5ef382: jmp 0x5ef543
      case 0x5ef387:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 5ef387: cmp eax, dword ptr [0x9cf224]
        if (!R.zf) { pc = 0x5ef399; continue; } // 5ef38d: jne 0x5ef399
        pc = 0x5ef38f; continue;
      case 0x5ef38f:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x2); // 5ef38f: mov byte ptr [esp + 8], 2
        pc = 0x5ef543; continue; // 5ef394: jmp 0x5ef543
      case 0x5ef399:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 5ef399: cmp eax, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x5ef3ab; continue; } // 5ef39f: jne 0x5ef3ab
        pc = 0x5ef3a1; continue;
      case 0x5ef3a1:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x3); // 5ef3a1: mov byte ptr [esp + 8], 3
        pc = 0x5ef543; continue; // 5ef3a6: jmp 0x5ef543
      case 0x5ef3ab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 5ef3ab: cmp eax, dword ptr [0x9cf260]
        if (!R.zf) { pc = 0x5ef3bd; continue; } // 5ef3b1: jne 0x5ef3bd
        pc = 0x5ef3b3; continue;
      case 0x5ef3b3:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x4); // 5ef3b3: mov byte ptr [esp + 8], 4
        pc = 0x5ef543; continue; // 5ef3b8: jmp 0x5ef543
      case 0x5ef3bd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2ac) | 0) >>> 0), 32); // 5ef3bd: cmp eax, dword ptr [0x9cf2ac]
        if (!R.zf) { pc = 0x5ef3cf; continue; } // 5ef3c3: jne 0x5ef3cf
        pc = 0x5ef3c5; continue;
      case 0x5ef3c5:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x5); // 5ef3c5: mov byte ptr [esp + 8], 5
        pc = 0x5ef543; continue; // 5ef3ca: jmp 0x5ef543
      case 0x5ef3cf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 5ef3cf: cmp eax, dword ptr [0x9cf2c0]
        if (!R.zf) { pc = 0x5ef3e1; continue; } // 5ef3d5: jne 0x5ef3e1
        pc = 0x5ef3d7; continue;
      case 0x5ef3d7:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x6); // 5ef3d7: mov byte ptr [esp + 8], 6
        pc = 0x5ef543; continue; // 5ef3dc: jmp 0x5ef543
      case 0x5ef3e1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 5ef3e1: cmp eax, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x5ef3f3; continue; } // 5ef3e7: jne 0x5ef3f3
        pc = 0x5ef3e9; continue;
      case 0x5ef3e9:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x7); // 5ef3e9: mov byte ptr [esp + 8], 7
        pc = 0x5ef543; continue; // 5ef3ee: jmp 0x5ef543
      case 0x5ef3f3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 5ef3f3: cmp eax, dword ptr [0x9cf2fc]
        if (!R.zf) { pc = 0x5ef405; continue; } // 5ef3f9: jne 0x5ef405
        pc = 0x5ef3fb; continue;
      case 0x5ef3fb:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x8); // 5ef3fb: mov byte ptr [esp + 8], 8
        pc = 0x5ef543; continue; // 5ef400: jmp 0x5ef543
      case 0x5ef405:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 5ef405: cmp eax, dword ptr [0x9cf300]
        if (!R.zf) { pc = 0x5ef417; continue; } // 5ef40b: jne 0x5ef417
        pc = 0x5ef40d; continue;
      case 0x5ef40d:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x9); // 5ef40d: mov byte ptr [esp + 8], 9
        pc = 0x5ef543; continue; // 5ef412: jmp 0x5ef543
      case 0x5ef417:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 5ef417: cmp eax, dword ptr [0x9cf314]
        if (!R.zf) { pc = 0x5ef429; continue; } // 5ef41d: jne 0x5ef429
        pc = 0x5ef41f; continue;
      case 0x5ef41f:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xa); // 5ef41f: mov byte ptr [esp + 8], 0xa
        pc = 0x5ef543; continue; // 5ef424: jmp 0x5ef543
      case 0x5ef429:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf31c) | 0) >>> 0), 32); // 5ef429: cmp eax, dword ptr [0x9cf31c]
        if (!R.zf) { pc = 0x5ef43b; continue; } // 5ef42f: jne 0x5ef43b
        pc = 0x5ef431; continue;
      case 0x5ef431:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xb); // 5ef431: mov byte ptr [esp + 8], 0xb
        pc = 0x5ef543; continue; // 5ef436: jmp 0x5ef543
      case 0x5ef43b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 5ef43b: cmp eax, dword ptr [0x9cf338]
        if (!R.zf) { pc = 0x5ef44d; continue; } // 5ef441: jne 0x5ef44d
        pc = 0x5ef443; continue;
      case 0x5ef443:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xc); // 5ef443: mov byte ptr [esp + 8], 0xc
        pc = 0x5ef543; continue; // 5ef448: jmp 0x5ef543
      case 0x5ef44d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 5ef44d: cmp eax, dword ptr [0x9cf2dc]
        if (!R.zf) { pc = 0x5ef45f; continue; } // 5ef453: jne 0x5ef45f
        pc = 0x5ef455; continue;
      case 0x5ef455:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xd); // 5ef455: mov byte ptr [esp + 8], 0xd
        pc = 0x5ef543; continue; // 5ef45a: jmp 0x5ef543
      case 0x5ef45f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 5ef45f: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x5ef471; continue; } // 5ef465: jne 0x5ef471
        pc = 0x5ef467; continue;
      case 0x5ef467:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xe); // 5ef467: mov byte ptr [esp + 8], 0xe
        pc = 0x5ef543; continue; // 5ef46c: jmp 0x5ef543
      case 0x5ef471:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 5ef471: cmp eax, dword ptr [0x9cf36c]
        if (!R.zf) { pc = 0x5ef483; continue; } // 5ef477: jne 0x5ef483
        pc = 0x5ef479; continue;
      case 0x5ef479:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0xf); // 5ef479: mov byte ptr [esp + 8], 0xf
        pc = 0x5ef543; continue; // 5ef47e: jmp 0x5ef543
      case 0x5ef483:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 5ef483: cmp eax, dword ptr [0x9cf3e4]
        if (!R.zf) { pc = 0x5ef495; continue; } // 5ef489: jne 0x5ef495
        pc = 0x5ef48b; continue;
      case 0x5ef48b:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x10); // 5ef48b: mov byte ptr [esp + 8], 0x10
        pc = 0x5ef543; continue; // 5ef490: jmp 0x5ef543
      case 0x5ef495:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 5ef495: cmp eax, dword ptr [0x9cf408]
        if (!R.zf) { pc = 0x5ef4a7; continue; } // 5ef49b: jne 0x5ef4a7
        pc = 0x5ef49d; continue;
      case 0x5ef49d:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x11); // 5ef49d: mov byte ptr [esp + 8], 0x11
        pc = 0x5ef543; continue; // 5ef4a2: jmp 0x5ef543
      case 0x5ef4a7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf430) | 0) >>> 0), 32); // 5ef4a7: cmp eax, dword ptr [0x9cf430]
        if (!R.zf) { pc = 0x5ef4b9; continue; } // 5ef4ad: jne 0x5ef4b9
        pc = 0x5ef4af; continue;
      case 0x5ef4af:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x12); // 5ef4af: mov byte ptr [esp + 8], 0x12
        pc = 0x5ef543; continue; // 5ef4b4: jmp 0x5ef543
      case 0x5ef4b9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 5ef4b9: cmp eax, dword ptr [0x9cf434]
        if (!R.zf) { pc = 0x5ef4c8; continue; } // 5ef4bf: jne 0x5ef4c8
        pc = 0x5ef4c1; continue;
      case 0x5ef4c1:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x13); // 5ef4c1: mov byte ptr [esp + 8], 0x13
        pc = 0x5ef543; continue; // 5ef4c6: jmp 0x5ef543
      case 0x5ef4c8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf448) | 0) >>> 0), 32); // 5ef4c8: cmp eax, dword ptr [0x9cf448]
        if (!R.zf) { pc = 0x5ef4d7; continue; } // 5ef4ce: jne 0x5ef4d7
        pc = 0x5ef4d0; continue;
      case 0x5ef4d0:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x14); // 5ef4d0: mov byte ptr [esp + 8], 0x14
        pc = 0x5ef543; continue; // 5ef4d5: jmp 0x5ef543
      case 0x5ef4d7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 5ef4d7: cmp eax, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 0x5ef4e6; continue; } // 5ef4dd: jne 0x5ef4e6
        pc = 0x5ef4df; continue;
      case 0x5ef4df:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x15); // 5ef4df: mov byte ptr [esp + 8], 0x15
        pc = 0x5ef543; continue; // 5ef4e4: jmp 0x5ef543
      case 0x5ef4e6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 5ef4e6: cmp eax, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x5ef4f5; continue; } // 5ef4ec: jne 0x5ef4f5
        pc = 0x5ef4ee; continue;
      case 0x5ef4ee:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x16); // 5ef4ee: mov byte ptr [esp + 8], 0x16
        pc = 0x5ef543; continue; // 5ef4f3: jmp 0x5ef543
      case 0x5ef4f5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 5ef4f5: cmp eax, dword ptr [0x9cf4a8]
        if (!R.zf) { pc = 0x5ef504; continue; } // 5ef4fb: jne 0x5ef504
        pc = 0x5ef4fd; continue;
      case 0x5ef4fd:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x17); // 5ef4fd: mov byte ptr [esp + 8], 0x17
        pc = 0x5ef543; continue; // 5ef502: jmp 0x5ef543
      case 0x5ef504:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4dc) | 0) >>> 0), 32); // 5ef504: cmp eax, dword ptr [0x9cf4dc]
        if (!R.zf) { pc = 0x5ef513; continue; } // 5ef50a: jne 0x5ef513
        pc = 0x5ef50c; continue;
      case 0x5ef50c:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x18); // 5ef50c: mov byte ptr [esp + 8], 0x18
        pc = 0x5ef543; continue; // 5ef511: jmp 0x5ef543
      case 0x5ef513:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 5ef513: cmp eax, dword ptr [0x9cf4f8]
        if (!R.zf) { pc = 0x5ef522; continue; } // 5ef519: jne 0x5ef522
        pc = 0x5ef51b; continue;
      case 0x5ef51b:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x19); // 5ef51b: mov byte ptr [esp + 8], 0x19
        pc = 0x5ef543; continue; // 5ef520: jmp 0x5ef543
      case 0x5ef522:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 5ef522: cmp eax, dword ptr [0x9cf510]
        if (!R.zf) { pc = 0x5ef531; continue; } // 5ef528: jne 0x5ef531
        pc = 0x5ef52a; continue;
      case 0x5ef52a:
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x1a); // 5ef52a: mov byte ptr [esp + 8], 0x1a
        pc = 0x5ef543; continue; // 5ef52f: jmp 0x5ef543
      case 0x5ef531:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf484) | 0) >>> 0), 32); // 5ef531: cmp eax, dword ptr [0x9cf484]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5ef537: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5ef53a: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x1c, 32)) | 0; // 5ef53b: and eax, 0x1c
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5ef53e: dec eax
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ef53f: mov byte ptr [esp + 8], al
        pc = 0x5ef543; continue;
      case 0x5ef543:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5ef543: mov eax, dword ptr [esp + 0x218]
        R.push((R.eax >>> 0)); // 5ef54a: push eax
        R.push((R.edx >>> 0)); // 5ef54b: push edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ef54c: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 5ef550: push edx
        R.call(0x5ef5e0, { n: 3, thisEcx: true, calleeClean: true }); // 5ef551: call 0x5ef5e0
        R.edi = (R.pop()) | 0; // 5ef556: pop edi
        R.esi = (R.pop()) | 0; // 5ef557: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ef558: add esp, 0x204
        return R.ret(3); // 5ef55e: ret 0xc
      case 0x5ef561:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5ef561: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5ef565: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5ef56c: push eax
        R.push((R.ecx >>> 0)); // 5ef56d: push ecx
        R.push(0x0); // 5ef56e: push 0
        R.push(0x0); // 5ef570: push 0
        R.push(0x9ce408); // 5ef572: push 0x9ce408
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ef577: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ef57c: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5ef57f: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5ef583: lea eax, [esp + 0x10c]
        R.push(0x11b); // 5ef58a: push 0x11b
        R.push((R.edx >>> 0)); // 5ef58f: push edx
        R.push((R.eax >>> 0)); // 5ef590: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ef591: call 0x90d130
        R.push((R.eax >>> 0)); // 5ef596: push eax
        R.push(0x9870e8); // 5ef597: push 0x9870e8
        R.push(0xae24d0); // 5ef59c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ef5a1: call 0x944c9f
        R.push(0x0); // 5ef5a6: push 0
        R.push(0xae24d0); // 5ef5a8: push 0xae24d0
        R.push(0x9870e0); // 5ef5ad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ef5b2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ef5b7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ef5ba: mov dword ptr [0xb67a34], 0
        pc = 0x5ef5c4; continue;
      case 0x5ef5c4:
        R.edi = (R.pop()) | 0; // 5ef5c4: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef5c5: xor eax, eax
        R.esi = (R.pop()) | 0; // 5ef5c7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ef5c8: add esp, 0x204
        return R.ret(3); // 5ef5ce: ret 0xc
      default: throw new Error(`f_5ef330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
