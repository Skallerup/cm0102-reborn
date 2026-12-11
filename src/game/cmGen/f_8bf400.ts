// 0x8bf400 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc0f0=2tc, 4cf5a0=1tc, 4cf6d0=1tc, 4d01e0=1tc, 53c590=3, 540980=2, 540a50=3, 54c5b0=2tc, 5563f0=1tc, 85a470=2tc, 85add0=2c, 85e410=0t, 85e590=6tc, 8c7070=5tc, 8c7560=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bf400(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bf400;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8bf400:
        R.push(0xffffffff); // 8bf400: push -1
        R.push(0x963b28); // 8bf402: push 0x963b28
        R.eax = (0) | 0; // 8bf407: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8bf40d: push eax
        /* fs */ // 8bf40e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x68, 32)) | 0; // 8bf415: sub esp, 0x68
        R.push((R.ebx >>> 0)); // 8bf418: push ebx
        R.push((R.ebp >>> 0)); // 8bf419: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8bf41a: mov dword ptr [esp + 0x14], ecx
        R.push((R.esi >>> 0)); // 8bf41e: push esi
        R.push((R.edi >>> 0)); // 8bf41f: push edi
        for (let k = 0; k < 0x50; k++) R.m.w8(((R.esp + 0x28 + k) | 0) >>> 0, 0); R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8bf420: lea ecx, [esp + 0x28]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8bf424: call 0x85e410
        R.esi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8bf429: mov esi, dword ptr [esp + 0x8c]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8bf430: lea eax, [esp + 0x18]
        R.push(0x1); // 8bf434: push 1
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bf436: xor ebx, ebx
        R.push((R.eax >>> 0)); // 8bf438: push eax
        R.push((R.esi >>> 0)); // 8bf439: push esi
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 8bf43a: mov dword ptr [esp + 0x8c], ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8bf441: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8bf446: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bf449: cmp eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8bf44b: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x8bf45b; continue; } // 8bf44f: je 0x8bf45b
        pc = 0x8bf451; continue;
      case 0x8bf451:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.ebx >>> 0), 32); // 8bf451: cmp dword ptr [esp + 0x18], ebx
        if (R.zf) { pc = 0x8bf45b; continue; } // 8bf455: je 0x8bf45b
        pc = 0x8bf457; continue;
      case 0x8bf457:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8bf457: mov dword ptr [esp + 0x10], ebx
        pc = 0x8bf45b; continue;
      case 0x8bf45b:
        R.push((R.ebx >>> 0)); // 8bf45b: push ebx
        R.push((R.ebx >>> 0)); // 8bf45c: push ebx
        R.push((R.esi >>> 0)); // 8bf45d: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 8bf45e: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8bf463: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8bf466: cmp al, 0x32
        if (!R.cL) { pc = 0x8bf66a; continue; } // 8bf468: jge 0x8bf66a
        pc = 0x8bf46e; continue;
      case 0x8bf46e:
        R.edi = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 8bf46e: mov edi, dword ptr [esp + 0x88]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf475: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8bf47b: push edi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf47c: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf481: test eax, eax
        if (!R.zf) { pc = 0x8bf66a; continue; } // 8bf483: jne 0x8bf66a
        pc = 0x8bf489; continue;
      case 0x8bf489:
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8bf489: mov eax, dword ptr [esp + 0x90]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bf490: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bf492: mov ecx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf495: mov ax, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8bf49b: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8bf49f: mov dword ptr [esp + 0x24], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf4a3: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8bf4a8: cmp cx, ax
        if (!R.cBE) { pc = 0x8bf66a; continue; } // 8bf4ab: ja 0x8bf66a
        pc = 0x8bf4b1; continue;
      case 0x8bf4b1:
        R.ebp = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8bf4b1: mov ebp, dword ptr [0xae2c90]
        if (R.cf) { pc = 0x8bf4c9; continue; } // 8bf4b7: jb 0x8bf4c9
        pc = 0x8bf4b9; continue;
      case 0x8bf4b9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8bf4b9: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 8bf4bb: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8bf4be: setg cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8bf4c1: cmp ecx, ebx
        if (!R.zf) { pc = 0x8bf66a; continue; } // 8bf4c3: jne 0x8bf66a
        pc = 0x8bf4c9; continue;
      case 0x8bf4c9:
        R.esi = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 8bf4c9: mov esi, dword ptr [esp + 0x94]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bf4d0: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf4d2: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8bf4d5: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8bf4d9: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf4dd: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8bf4e2: cmp dx, ax
        if (R.cf) { pc = 0x8bf66a; continue; } // 8bf4e5: jb 0x8bf66a
        pc = 0x8bf4eb; continue;
      case 0x8bf4eb:
        if (!R.cBE) { pc = 0x8bf4fd; continue; } // 8bf4eb: ja 0x8bf4fd
        pc = 0x8bf4ed; continue;
      case 0x8bf4ed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bf4ed: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 8bf4ef: cmp cx, bp
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8bf4f2: setl al
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bf4f5: cmp eax, ebx
        if (!R.zf) { pc = 0x8bf66a; continue; } // 8bf4f7: jne 0x8bf66a
        pc = 0x8bf4fd; continue;
      case 0x8bf4fd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf4fd: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8bf503: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf504: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf509: test eax, eax
        if (R.zf) { pc = 0x8bf66a; continue; } // 8bf50b: je 0x8bf66a
        pc = 0x8bf511; continue;
      case 0x8bf511:
        R.edx = (R.m.u32(((R.edi + 0x46) | 0) >>> 0)) | 0; // 8bf511: mov edx, dword ptr [edi + 0x46]
        R.eax = (R.m.u32(((R.edi + 0x4a) | 0) >>> 0)) | 0; // 8bf514: mov eax, dword ptr [edi + 0x4a]
        R.ecx = (((R.edi + 0x46) | 0)) | 0; // 8bf517: lea ecx, [edi + 0x46]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8bf51a: mov dword ptr [esp + 0x20], edx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf51e: mov bx, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8bf523: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf527: mov ax, word ptr [esi + 2]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8bf52b: cmp bx, ax
        if (R.cf) { pc = 0x8bf53e; continue; } // 8bf52e: jb 0x8bf53e
        pc = 0x8bf530; continue;
      case 0x8bf530:
        if (!R.cBE) { pc = 0x8bf565; continue; } // 8bf530: ja 0x8bf565
        pc = 0x8bf532; continue;
      case 0x8bf532:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bf532: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 8bf534: cmp dx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8bf537: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf53a: test eax, eax
        if (R.zf) { pc = 0x8bf565; continue; } // 8bf53c: je 0x8bf565
        pc = 0x8bf53e; continue;
      case 0x8bf53e:
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8bf53e: lea edx, [esp + 0x20]
        R.push((R.esi >>> 0)); // 8bf542: push esi
        R.push((R.edx >>> 0)); // 8bf543: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bf544: call 0x417c10
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf549: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8bf54f: lea eax, [esp + 0x20]
        R.push((R.esi >>> 0)); // 8bf553: push esi
        R.push((R.eax >>> 0)); // 8bf554: push eax
        R.push((R.edi >>> 0)); // 8bf555: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf556: call 0x4cf5a0
        R.ecx = ((R.eax >>> 0)) | 0; // 8bf55b: mov ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2d, 32)) | 0; // 8bf55d: add ecx, 0x2d
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bf560: call 0x417c10
        pc = 0x8bf565; continue;
      case 0x8bf565:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8bf565: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8bf569: test ebx, ebx
        if (R.zf) { pc = 0x8bf578; continue; } // 8bf56b: je 0x8bf578
        pc = 0x8bf56d; continue;
      case 0x8bf56d:
        R.ebp = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8bf56d: mov ebp, dword ptr [esp + 0x8c]
        R.eax = ((R.ebx >>> 0)) | 0; // 8bf574: mov eax, ebx
        pc = 0x8bf581; continue; // 8bf576: jmp 0x8bf581
      case 0x8bf578:
        R.ebp = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8bf578: mov ebp, dword ptr [esp + 0x8c]
        R.eax = ((R.ebp >>> 0)) | 0; // 8bf57f: mov eax, ebp
        pc = 0x8bf581; continue;
      case 0x8bf581:
        R.push(0x1); // 8bf581: push 1
        R.push(0x1); // 8bf583: push 1
        R.push(0x0); // 8bf585: push 0
        R.push((R.esi >>> 0)); // 8bf587: push esi
        R.push((R.eax >>> 0)); // 8bf588: push eax
        R.push((R.edi >>> 0)); // 8bf589: push edi
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 8bf58a: lea ecx, [esp + 0x40]
        R.call(0x85e590, { n: 6, thisEcx: true, calleeClean: true }); // 8bf58e: call 0x85e590
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8bf593: mov ecx, dword ptr [esp + 0x90]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8bf59a: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 8bf59e: push ecx
        R.push((R.edx >>> 0)); // 8bf59f: push edx
        R.ecx = (((R.esp + 0x55) | 0)) | 0; // 8bf5a0: lea ecx, [esp + 0x55]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bf5a4: call 0x417c10
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf5a9: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8bf5af: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8bf5b3: push eax
        R.call(0x4d01e0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf5b4: call 0x4d01e0
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 8bf5b9: mov ecx, dword ptr [0xae28f0]
        R.push((R.edi >>> 0)); // 8bf5bf: push edi
        R.call(0x5563f0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf5c0: call 0x5563f0
        R.push(0x1); // 8bf5c5: push 1
        R.push((R.edi >>> 0)); // 8bf5c7: push edi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 8bf5c8: call 0x540980
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf5cd: mov al, byte ptr [edi + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bf5d0: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bf5d3: cmp al, 2
        if (!R.zf) { pc = 0x8bf5db; continue; } // 8bf5d5: jne 0x8bf5db
        pc = 0x8bf5d7; continue;
      case 0x8bf5d7:
        R.m.w8(((R.edi + 0x6d) | 0) >>> 0, 0x10); // 8bf5d7: mov byte ptr [edi + 0x6d], 0x10
        pc = 0x8bf5db; continue;
      case 0x8bf5db:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8bf5db: test ebx, ebx
        R.eax = ((R.ebx >>> 0)) | 0; // 8bf5dd: mov eax, ebx
        if (!R.zf) { pc = 0x8bf5e3; continue; } // 8bf5df: jne 0x8bf5e3
        pc = 0x8bf5e1; continue;
      case 0x8bf5e1:
        R.eax = ((R.ebp >>> 0)) | 0; // 8bf5e1: mov eax, ebp
        pc = 0x8bf5e3; continue;
      case 0x8bf5e3:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8bf5e3: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 8bf5e9: push 0
        R.push((R.eax >>> 0)); // 8bf5eb: push eax
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 8bf5ec: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf5f1: test eax, eax
        if (R.zf) { pc = 0x8bf60b; continue; } // 8bf5f3: je 0x8bf60b
        pc = 0x8bf5f5; continue;
      case 0x8bf5f5:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8bf5f5: test ebx, ebx
        R.eax = ((R.ebx >>> 0)) | 0; // 8bf5f7: mov eax, ebx
        if (!R.zf) { pc = 0x8bf5fd; continue; } // 8bf5f9: jne 0x8bf5fd
        pc = 0x8bf5fb; continue;
      case 0x8bf5fb:
        R.eax = ((R.ebp >>> 0)) | 0; // 8bf5fb: mov eax, ebp
        pc = 0x8bf5fd; continue;
      case 0x8bf5fd:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8bf5fd: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 8bf603: push 0
        R.push((R.eax >>> 0)); // 8bf605: push eax
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 8bf606: call 0x85a470
        pc = 0x8bf60b; continue;
      case 0x8bf60b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8bf60b: test ebx, ebx
        if (R.zf) { pc = 0x8bf620; continue; } // 8bf60d: je 0x8bf620
        pc = 0x8bf60f; continue;
      case 0x8bf60f:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 8bf60f: cmp ebx, ebp
        if (R.zf) { pc = 0x8bf620; continue; } // 8bf611: je 0x8bf620
        pc = 0x8bf613; continue;
      case 0x8bf613:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf613: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8bf619: push ebx
        R.push((R.edi >>> 0)); // 8bf61a: push edi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 8bf61b: call 0x4cc0f0
        pc = 0x8bf620; continue;
      case 0x8bf620:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8bf620: mov ebx, dword ptr [esp + 0x1c]
        R.push(0x0); // 8bf624: push 0
        R.push((R.ebp >>> 0)); // 8bf626: push ebp
        R.push((R.edi >>> 0)); // 8bf627: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8bf628: mov ecx, ebx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8bf62a: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf62f: test eax, eax
        if (R.zf) { pc = 0x8bf66a; continue; } // 8bf631: je 0x8bf66a
        pc = 0x8bf633; continue;
      case 0x8bf633:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8bf633: lea ecx, [esp + 0x20]
        R.push(0x7); // 8bf637: push 7
        R.push((R.ecx >>> 0)); // 8bf639: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8bf63a: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8bf63c: call 0x54c5b0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8bf641: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8bf645: push eax
        R.push((R.edx >>> 0)); // 8bf646: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8bf647: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bf649: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8bf64e: mov eax, dword ptr [esp + 0x90]
        R.edx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 8bf655: mov edx, dword ptr [ebp + 0x53]
        R.push(0x1); // 8bf658: push 1
        R.push(0x1); // 8bf65a: push 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8bf65c: mov cx, word ptr [eax + 2]
        R.push((R.ecx >>> 0)); // 8bf660: push ecx
        R.push((R.edx >>> 0)); // 8bf661: push edx
        R.push((R.edi >>> 0)); // 8bf662: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8bf663: mov ecx, ebx
        R.call(0x8c7070, { n: 5, thisEcx: true, calleeClean: true }); // 8bf665: call 0x8c7070
        pc = 0x8bf66a; continue;
      case 0x8bf66a:
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 8bf66a: mov ecx, dword ptr [esp + 0x78]
        R.edi = (R.pop()) | 0; // 8bf66e: pop edi
        R.esi = (R.pop()) | 0; // 8bf66f: pop esi
        R.ebp = (R.pop()) | 0; // 8bf670: pop ebp
        R.ebx = (R.pop()) | 0; // 8bf671: pop ebx
        /* fs */ // 8bf672: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x74, 32)) | 0; // 8bf679: add esp, 0x74
        return R.ret(4); // 8bf67c: ret 0x10
      default: throw new Error(`f_8bf400: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
