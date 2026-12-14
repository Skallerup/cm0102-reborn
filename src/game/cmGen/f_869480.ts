// 0x869480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5f0=2tc, 53d980=3, 544710=3, 54a110=0t, 54cdb0=2tc, 58e340=3tc, 5e8290=9, 849ce0=4tc, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_869480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x869480;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x869480:
        R.push(0xffffffff); // 869480: push -1
        R.push(0x962b96); // 869482: push 0x962b96
        R.eax = (0) | 0; // 869487: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86948d: push eax
        /* fs */ // 86948e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x47c, 32)) | 0; // 869495: sub esp, 0x47c
        R.push((R.ebx >>> 0)); // 86949b: push ebx
        R.push((R.ebp >>> 0)); // 86949c: push ebp
        R.push((R.esi >>> 0)); // 86949d: push esi
        R.esi = (R.m.u32(((R.esp + 0x498) | 0) >>> 0)) | 0; // 86949e: mov esi, dword ptr [esp + 0x498]
        R.push((R.edi >>> 0)); // 8694a5: push edi
        R.edi = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 8694a6: mov edi, dword ptr [esp + 0x4a0]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8694ad: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8694af: mov dword ptr [esp + 0x14], ecx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8694b3: cmp esi, ebx
        R.ebp = ((R.edi >>> 0)) | 0; // 8694b5: mov ebp, edi
        if (R.zf) { pc = 0x869a20; continue; } // 8694b7: je 0x869a20
        pc = 0x8694bd; continue;
      case 0x8694bd:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8694bd: cmp edi, ebx
        if (R.zf) { pc = 0x869a20; continue; } // 8694bf: je 0x869a20
        pc = 0x8694c5; continue;
      case 0x8694c5:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8694c5: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8694c9: call 0x54a110
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8694ce: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 8694d2: push 0xae2c90
        R.push((R.eax >>> 0)); // 8694d7: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8694d8: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x49c) | 0) >>> 0, (R.ebx >>> 0)); // 8694dc: mov dword ptr [esp + 0x49c], ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8694e3: call 0x417c10
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8694e8: mov edx, dword ptr [edi]
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1f4, 16)); // 8694ea: add word ptr [esi + 0x80], 0x1f4
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8694f3: mov ax, word ptr [esi + 0x80]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8694fa: mov ecx, dword ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 8694fc: cmp ax, 0x2710
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x8); // 869500: mov byte ptr [esp + 0x2c], 8
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 869505: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x2d) | 0) >>> 0, (R.edx >>> 0)); // 869509: mov dword ptr [esp + 0x2d], edx
        if (R.cLE) { pc = 0x869518; continue; } // 86950d: jle 0x869518
        pc = 0x86950f; continue;
      case 0x86950f:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x2710); // 86950f: mov word ptr [esi + 0x80], 0x2710
        pc = 0x869518; continue;
      case 0x869518:
        R.ecx = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 869518: mov ecx, dword ptr [esi + 0x7b]
        R.sub((R.ecx >>> 0), 0x249f0, 32); // 86951b: cmp ecx, 0x249f0
        if (!R.cL) { pc = 0x86953c; continue; } // 869521: jge 0x86953c
        pc = 0x869523; continue;
      case 0x869523:
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 869523: mov eax, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 869526: add eax, 0x1f4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86952b: cmp ecx, eax
        if (!R.cL) { pc = 0x86953c; continue; } // 86952d: jge 0x86953c
        pc = 0x86952f; continue;
      case 0x86952f:
        R.eax = (((R.m.u16(((R.edi + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86952f: movsx eax, word ptr [edi + 0x69]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 869533: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 869536: lea eax, [ecx + edx*2]
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.eax >>> 0)); // 869539: mov dword ptr [esi + 0x7b], eax
        pc = 0x86953c; continue;
      case 0x86953c:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86953c: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 869542: cmp eax, ebx
        if (R.zf) { pc = 0x8697ec; continue; } // 869544: je 0x8697ec
        pc = 0x86954a; continue;
      case 0x86954a:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebx >>> 0), 32); // 86954a: cmp dword ptr [eax + 0x69], ebx
        if (R.zf) { pc = 0x8696e3; continue; } // 86954d: je 0x8696e3
        pc = 0x869553; continue;
      case 0x869553:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869553: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 869555: mov edx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 86955b: mov edx, dword ptr [edx + ecx*4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 86955e: cmp edx, ebx
        if (R.zf) { pc = 0x869582; continue; } // 869560: je 0x869582
        pc = 0x869562; continue;
      case 0x869562:
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 869562: mov ecx, dword ptr [edx + 0x1c]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 869565: cmp ecx, -1
        if (R.cLE) { pc = 0x869582; continue; } // 869568: jle 0x869582
        pc = 0x86956a; continue;
      case 0x86956a:
        R.ebp = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86956a: lea ebp, [ecx + ecx*2]
        R.ebp = (((R.ebp + R.ebp * 8) | 0)) | 0; // 86956d: lea ebp, [ebp + ebp*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x2, 32)) | 0; // 869571: shl ebp, 2
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 869574: sub ebp, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 869576: mov ecx, dword ptr [0xae23d0]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 86957c: add ebp, ecx
        if (!R.zf) { pc = 0x869582; continue; } // 86957e: jne 0x869582
        pc = 0x869580; continue;
      case 0x869580:
        R.ebp = ((R.edi >>> 0)) | 0; // 869580: mov ebp, edi
        pc = 0x869582; continue;
      case 0x869582:
        R.ecx = (((R.m.u8(((R.edx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 869582: movsx ecx, byte ptr [edx + 0x42]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 869586: dec ecx
        if (R.zf) { pc = 0x869594; continue; } // 869587: je 0x869594
        pc = 0x869589; continue;
      case 0x869589:
        R.edi = (0x190) | 0; // 869589: mov edi, 0x190
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 86958e: mov dword ptr [esp + 0x10], edi
        pc = 0x8695bd; continue; // 869592: jmp 0x8695bd
      case 0x869594:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 869594: mov ecx, dword ptr [esi + 0x53]
        R.push(0x1); // 869597: push 1
        R.push((R.ecx >>> 0)); // 869599: push ecx
        R.push((R.eax >>> 0)); // 86959a: push eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xc8); // 86959b: mov dword ptr [esp + 0x1c], 0xc8
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8695a3: call 0x53d980
        R.edi = ((R.eax >>> 0)) | 0; // 8695a8: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8695aa: add esp, 0xc
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 8695ad: neg edi
        R.edi = (R.sub((R.edi >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 8695af: sbb edi, edi
        R.edi = (R.logic((R.edi >>> 0) & 0xffffff38, 32)) | 0; // 8695b1: and edi, 0xffffff38
        R.edi = (R.add((R.edi >>> 0), 0x190, 32)) | 0; // 8695b7: add edi, 0x190
        pc = 0x8695bd; continue;
      case 0x8695bd:
        R.eax = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 8695bd: movsx eax, word ptr [ebp + 0x69]
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 8695c1: mov edx, dword ptr [esi + 0xcf]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8695c7: lea eax, [eax + eax*4]
        R.ebx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 8695ca: mov ebx, dword ptr [edx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8695cd: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 8695d0: shl eax, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8695d3: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8695d7: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 8695db: fmul qword ptr [0x96ff88]
        R.ftol(); // 8695e1: call 0x945640
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0xa) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 8695e6: add word ptr [ebx + 0xa], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8695ea: mov ax, word ptr [ebp + 0x69]
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 8695ee: mov ecx, dword ptr [esi + 0xcf]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(400); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 8695f4: imul ax, ax, 0x190
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 8695f9: mov ecx, dword ptr [ecx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8695fc: mov dx, word ptr [ecx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 869600: cmp ax, dx
        if (R.cLE) { pc = 0x86960a; continue; } // 869603: jle 0x86960a
        pc = 0x869605; continue;
      case 0x869605:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869605: movsx eax, ax
        pc = 0x869619; continue; // 869608: jmp 0x869619
      case 0x86960a:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 86960a: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 86960f: mov eax, 0x2710
        if (!R.cLE) { pc = 0x869619; continue; } // 869614: jg 0x869619
        pc = 0x869616; continue;
      case 0x869616:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869616: movsx eax, dx
        pc = 0x869619; continue;
      case 0x869619:
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 869619: mov word ptr [ecx + 0xa], ax
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86961d: mov edx, dword ptr [esi + 0xcf]
        R.eax = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 869623: movsx eax, word ptr [ebp + 0x69]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869627: movsx ecx, di
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 86962a: imul eax, ecx
        R.ebx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 86962d: mov ebx, dword ptr [edx + 0x69]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 869630: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 869634: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 869638: fmul qword ptr [0x96ff88]
        R.ftol(); // 86963e: call 0x945640
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x8) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 869643: add word ptr [ebx + 8], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 869647: mov ax, word ptr [ebp + 0x69]
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86964b: mov edx, dword ptr [esi + 0xcf]
        { const p = BigInt(((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 869651: imul ax, di
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 869655: mov ecx, dword ptr [edx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 869658: mov dx, word ptr [ecx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 86965c: cmp ax, dx
        if (R.cLE) { pc = 0x869666; continue; } // 86965f: jle 0x869666
        pc = 0x869661; continue;
      case 0x869661:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869661: movsx eax, ax
        pc = 0x869675; continue; // 869664: jmp 0x869675
      case 0x869666:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 869666: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 86966b: mov eax, 0x2710
        if (!R.cLE) { pc = 0x869675; continue; } // 869670: jg 0x869675
        pc = 0x869672; continue;
      case 0x869672:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869672: movsx eax, dx
        pc = 0x869675; continue;
      case 0x869675:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 869675: mov ebx, dword ptr [esp + 0x10]
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 869679: mov word ptr [ecx + 8], ax
        R.ecx = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86967d: movsx ecx, word ptr [ebp + 0x69]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 869681: movsx edx, bx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 869684: imul ecx, edx
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 869687: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86968d: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 869691: fild dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 869695: mov edi, dword ptr [eax + 0x69]
        R.st[0] = R.st[0] * 0.1639344262295082; // 869698: fmul qword ptr [0x96ff88]
        R.ftol(); // 86969e: call 0x945640
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xc) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 8696a3: add word ptr [edi + 0xc], ax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8696a7: mov bp, word ptr [ebp + 0x69]
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 8696ab: mov eax, dword ptr [esi + 0xcf]
        { const p = BigInt(((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.ebp >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = ((R.ebp & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 8696b1: imul bp, bx
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8696b5: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8696b8: mov ax, word ptr [ecx + 0xc]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8696bc: cmp bp, ax
        if (R.cLE) { pc = 0x8696c6; continue; } // 8696bf: jle 0x8696c6
        pc = 0x8696c1; continue;
      case 0x8696c1:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8696c1: movsx eax, bp
        pc = 0x8696d6; continue; // 8696c4: jmp 0x8696d6
      case 0x8696c6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 8696c6: cmp ax, 0x2710
        if (R.cLE) { pc = 0x8696d3; continue; } // 8696ca: jle 0x8696d3
        pc = 0x8696cc; continue;
      case 0x8696cc:
        R.eax = (0x2710) | 0; // 8696cc: mov eax, 0x2710
        pc = 0x8696d6; continue; // 8696d1: jmp 0x8696d6
      case 0x8696d3:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8696d3: movsx eax, ax
        pc = 0x8696d6; continue;
      case 0x8696d6:
        R.edi = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 8696d6: mov edi, dword ptr [esp + 0x4a0]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8696dd: mov word ptr [ecx + 0xc], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8696e1: xor ebx, ebx
        pc = 0x8696e3; continue;
      case 0x8696e3:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 8696e3: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8696e9: cmp eax, ebx
        if (R.zf) { pc = 0x869715; continue; } // 8696eb: je 0x869715
        pc = 0x8696ed; continue;
      case 0x8696ed:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8696ed: lea ecx, [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8696f1: test ecx, ecx
        if (R.zf) { pc = 0x869715; continue; } // 8696f3: je 0x869715
        pc = 0x8696f5; continue;
      case 0x8696f5:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8696f5: mov ebp, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8696f9: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8696fb: lea ecx, [esp + 0x20]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8696ff: mov eax, dword ptr [ebp + 0xc]
        R.push((R.ecx >>> 0)); // 869702: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869703: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 869706: lea eax, [eax + edx*8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869709: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86970c: push edx
        R.push((R.eax >>> 0)); // 86970d: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86970e: call 0x58e340
        pc = 0x86977b; continue; // 869713: jmp 0x86977b
      case 0x869715:
        R.eax = (((R.esp + 0x18c) | 0)) | 0; // 869715: lea eax, [esp + 0x18c]
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 86971c: lea ecx, [esp + 0x8c]
        R.push((R.eax >>> 0)); // 869723: push eax
        R.push((R.ecx >>> 0)); // 869724: push ecx
        R.push((R.ebx >>> 0)); // 869725: push ebx
        R.push((R.ebx >>> 0)); // 869726: push ebx
        R.push(0xa83b78); // 869727: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86972c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869731: add esp, 0x14
        R.edx = (((R.esp + 0x18c) | 0)) | 0; // 869734: lea edx, [esp + 0x18c]
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 86973b: lea eax, [esp + 0x8c]
        R.push(0x1010); // 869742: push 0x1010
        R.push((R.edx >>> 0)); // 869747: push edx
        R.push((R.eax >>> 0)); // 869748: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869749: call 0x90d130
        R.push((R.eax >>> 0)); // 86974e: push eax
        R.push(0x9870e8); // 86974f: push 0x9870e8
        R.push(0xae24d0); // 869754: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869759: call 0x944c9f
        R.push((R.ebx >>> 0)); // 86975e: push ebx
        R.push(0xae24d0); // 86975f: push 0xae24d0
        R.push(0x9870e0); // 869764: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869769: call 0x5e8290
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 86976e: mov ebp, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 869772: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 869775: mov dword ptr [0xb67a34], ebx
        pc = 0x86977b; continue;
      case 0x86977b:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86977b: mov ecx, dword ptr [esi + 0xcf]
        R.push(0x1); // 869781: push 1
        R.push((R.ecx >>> 0)); // 869783: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 869784: mov ecx, ebp
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 869786: call 0x86f5b0
        R.ecx = ((R.eax >>> 0)) | 0; // 86978b: mov ecx, eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 86978d: cmp ecx, ebx
        if (R.zf) { pc = 0x8697f0; continue; } // 86978f: je 0x8697f0
        pc = 0x869791; continue;
      case 0x869791:
        R.eax = (((R.m.u16(((R.edi + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 869791: movsx eax, word ptr [edi + 0x69]
        R.edx = (((R.m.u8(((R.esp + 0x4a4) | 0) >>> 0)) << 24 >> 24)) | 0; // 869795: movsx edx, byte ptr [esp + 0x4a4]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 86979d: imul eax, edx
        R.edi = (R.m.u32(((R.ecx + 0xba) | 0) >>> 0)) | 0; // 8697a0: mov edi, dword ptr [ecx + 0xba]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8697a6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8697a9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8697ac: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8697af: lea edx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 8697b2: mov eax, 0x51eb851f
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 8697b7: shl edx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8697ba: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8697bc: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8697bf: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8697c1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8697c4: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0xb6) | 0) >>> 0)) | 0; // 8697c6: mov eax, dword ptr [ecx + 0xb6]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8697cc: add eax, edx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8697ce: add edi, edx
        R.m.w32(((R.ecx + 0xb6) | 0) >>> 0, (R.eax >>> 0)); // 8697d0: mov dword ptr [ecx + 0xb6], eax
        R.eax = (R.m.u32(((R.ecx + 0xca) | 0) >>> 0)) | 0; // 8697d6: mov eax, dword ptr [ecx + 0xca]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8697dc: add eax, edx
        R.m.w32(((R.ecx + 0xba) | 0) >>> 0, (R.edi >>> 0)); // 8697de: mov dword ptr [ecx + 0xba], edi
        R.m.w32(((R.ecx + 0xca) | 0) >>> 0, (R.eax >>> 0)); // 8697e4: mov dword ptr [ecx + 0xca], eax
        pc = 0x8697f0; continue; // 8697ea: jmp 0x8697f0
      case 0x8697ec:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8697ec: mov ebp, dword ptr [esp + 0x14]
        pc = 0x8697f0; continue;
      case 0x8697f0:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 8697f0: mov eax, dword ptr [esi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8697f6: cmp eax, ebx
        if (R.zf) { pc = 0x869884; continue; } // 8697f8: je 0x869884
        pc = 0x8697fe; continue;
      case 0x8697fe:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8697fe: lea ecx, [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 869802: test ecx, ecx
        if (R.zf) { pc = 0x869822; continue; } // 869804: je 0x869822
        pc = 0x869806; continue;
      case 0x869806:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 869806: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 869808: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 86980b: lea ecx, [esp + 0x20]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86980f: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 869812: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869813: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869816: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 869819: push edx
        R.push((R.eax >>> 0)); // 86981a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86981b: call 0x58e340
        pc = 0x869884; continue; // 869820: jmp 0x869884
      case 0x869822:
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 869822: lea eax, [esp + 0x8c]
        R.ecx = (((R.esp + 0x18c) | 0)) | 0; // 869829: lea ecx, [esp + 0x18c]
        R.push((R.eax >>> 0)); // 869830: push eax
        R.push((R.ecx >>> 0)); // 869831: push ecx
        R.push((R.ebx >>> 0)); // 869832: push ebx
        R.push((R.ebx >>> 0)); // 869833: push ebx
        R.push(0xa83b78); // 869834: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869839: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86983e: add esp, 0x14
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 869841: lea edx, [esp + 0x8c]
        R.eax = (((R.esp + 0x18c) | 0)) | 0; // 869848: lea eax, [esp + 0x18c]
        R.push(0x1010); // 86984f: push 0x1010
        R.push((R.edx >>> 0)); // 869854: push edx
        R.push((R.eax >>> 0)); // 869855: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869856: call 0x90d130
        R.push((R.eax >>> 0)); // 86985b: push eax
        R.push(0x9870e8); // 86985c: push 0x9870e8
        R.push(0xae24d0); // 869861: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869866: call 0x944c9f
        R.push((R.ebx >>> 0)); // 86986b: push ebx
        R.push(0xae24d0); // 86986c: push 0xae24d0
        R.push(0x9870e0); // 869871: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869876: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86987b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 86987e: mov dword ptr [0xb67a34], ebx
        pc = 0x869884; continue;
      case 0x869884:
        R.ebp = (((R.esi + 0xd7) | 0)) | 0; // 869884: lea ebp, [esi + 0xd7]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x32); // 86988a: mov dword ptr [esp + 0x10], 0x32
        pc = 0x869892; continue;
      case 0x869892:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 869892: mov edi, dword ptr [ebp]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 869895: cmp edi, ebx
        if (R.zf) { pc = 0x869977; continue; } // 869897: je 0x869977
        pc = 0x86989d; continue;
      case 0x86989d:
        R.sub(R.m.u32(((R.edi + 0x61) | 0) >>> 0), (R.ebx >>> 0), 32); // 86989d: cmp dword ptr [edi + 0x61], ebx
        if (R.zf) { pc = 0x869977; continue; } // 8698a0: je 0x869977
        pc = 0x8698a6; continue;
      case 0x8698a6:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8698a6: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8698a8: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8698ad: cmp ecx, eax
        if (!R.cL) { pc = 0x869977; continue; } // 8698af: jge 0x869977
        pc = 0x8698b5; continue;
      case 0x8698b5:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 8698b5: cmp edi, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x869977; continue; } // 8698bb: je 0x869977
        pc = 0x8698c1; continue;
      case 0x8698c1:
        R.push(0x1); // 8698c1: push 1
        R.push(0xf); // 8698c3: push 0xf
        R.push((R.edi >>> 0)); // 8698c5: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 8698c6: call 0x544710
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8698cb: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8698d1: add esp, 0xc
        R.push((R.esi >>> 0)); // 8698d4: push esi
        R.push((R.edi >>> 0)); // 8698d5: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8698d6: call 0x4cf5f0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8698db: cmp eax, ebx
        if (R.zf) { pc = 0x869977; continue; } // 8698dd: je 0x869977
        pc = 0x8698e3; continue;
      case 0x8698e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8698e3: mov cl, byte ptr [eax + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8698e6: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), 0x4b, 32)) | 0; // 8698e9: add edx, 0x4b
        R.sub((R.edx >>> 0), 0x64, 32); // 8698ec: cmp edx, 0x64
        if (R.cLE) { pc = 0x8698f7; continue; } // 8698ef: jle 0x8698f7
        pc = 0x8698f1; continue;
      case 0x8698f1:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x64); // 8698f1: mov byte ptr [eax + 0x44], 0x64
        pc = 0x869908; continue; // 8698f5: jmp 0x869908
      case 0x8698f7:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 8698f7: cmp edx, -0x64
        if (!R.cL) { pc = 0x869902; continue; } // 8698fa: jge 0x869902
        pc = 0x8698fc; continue;
      case 0x8698fc:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x9c); // 8698fc: mov byte ptr [eax + 0x44], 0x9c
        pc = 0x869908; continue; // 869900: jmp 0x869908
      case 0x869902:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x4b, 8)) & 0xff) << 0)) | 0; // 869902: add cl, 0x4b
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 869905: mov byte ptr [eax + 0x44], cl
        pc = 0x869908; continue;
      case 0x869908:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 869908: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 86990b: shr cl, 4
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 86990e: test cl, cl
        if (R.cLE) { pc = 0x869977; continue; } // 869910: jle 0x869977
        pc = 0x869912; continue;
      case 0x869912:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 869912: cmp cl, 3
        if (R.cLE) { pc = 0x86991c; continue; } // 869915: jle 0x86991c
        pc = 0x869917; continue;
      case 0x869917:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 869917: cmp cl, 5
        if (!R.zf) { pc = 0x869977; continue; } // 86991a: jne 0x869977
        pc = 0x86991c; continue;
      case 0x86991c:
        R.sub(R.m.u32(((0xde1f54) | 0) >>> 0), (R.ebx >>> 0), 32); // 86991c: cmp dword ptr [0xde1f54], ebx
        if (R.zf) { pc = 0x869977; continue; } // 869922: je 0x869977
        pc = 0x869924; continue;
      case 0x869924:
        R.edx = (R.m.u32(((R.eax + 0x29) | 0) >>> 0)) | 0; // 869924: mov edx, dword ptr [eax + 0x29]
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 869927: mov eax, dword ptr [eax + 0x25]
        R.push((R.edx >>> 0)); // 86992a: push edx
        R.push((R.eax >>> 0)); // 86992b: push eax
        R.ecx = (0xae2c90) | 0; // 86992c: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869931: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x12c, 32); // 869936: cmp eax, 0x12c
        if (R.cLE) { pc = 0x869977; continue; } // 86993b: jle 0x869977
        pc = 0x86993d; continue;
      case 0x86993d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86993d: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 869943: push ebx
        R.push((R.ebx >>> 0)); // 869944: push ebx
        R.push((R.edi >>> 0)); // 869945: push edi
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 869946: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.esi >>> 0)); // 86994c: push esi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 86994d: call 0x849ce0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 869952: cmp eax, ebx
        if (R.zf) { pc = 0x869977; continue; } // 869954: je 0x869977
        pc = 0x869956; continue;
      case 0x869956:
        R.edx = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 869956: mov edx, dword ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869959: mov eax, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 86995b: cmp edx, eax
        if (!R.zf) { pc = 0x869977; continue; } // 86995d: jne 0x869977
        pc = 0x86995f; continue;
      case 0x86995f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86995f: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 869965: push 1
        R.push(0x3ff00000); // 869967: push 0x3ff00000
        R.push((R.ebx >>> 0)); // 86996c: push ebx
        R.push(0xffffffff); // 86996d: push -1
        R.push((R.ebx >>> 0)); // 86996f: push ebx
        R.push((R.ebx >>> 0)); // 869970: push ebx
        R.push((R.edi >>> 0)); // 869971: push edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 869972: call 0x4cda70
        pc = 0x869977; continue;
      case 0x869977:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 869977: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 86997b: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 86997e: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86997f: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x869892; continue; } // 869983: jne 0x869892
        pc = 0x869989; continue;
      case 0x869989:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 869989: lea ecx, [esp + 0x58]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86998d: call 0x54a110
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 869992: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 869996: push 0xae2c90
        R.push((R.eax >>> 0)); // 86999b: push eax
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 86999c: lea ecx, [esp + 0x60]
        R.m.w8(((R.esp + 0x49c) | 0) >>> 0, 0x1); // 8699a0: mov byte ptr [esp + 0x49c], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8699a8: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 8699ad: mov ecx, dword ptr [esp + 0x4a0]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 8699b4: lea eax, [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8699b8: test eax, eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8699ba: mov edx, dword ptr [ecx]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x8); // 8699bc: mov byte ptr [esp + 0x60], 8
        R.m.w32(((R.esp + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 8699c1: mov dword ptr [esp + 0x61], edx
        if (R.zf) { pc = 0x8699ea; continue; } // 8699c5: je 0x8699ea
        pc = 0x8699c7; continue;
      case 0x8699c7:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8699c7: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8699cb: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 8699cd: mov eax, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8699d0: mov ecx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8699d3: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 8699d6: lea edx, [esp + 0x58]
        R.push((R.edx >>> 0)); // 8699da: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 8699db: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 8699de: push edx
        R.push((R.eax >>> 0)); // 8699df: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 8699e0: call 0x58e340
        pc = 0x869a82; continue; // 8699e5: jmp 0x869a82
      case 0x8699ea:
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 8699ea: lea eax, [esp + 0x8c]
        R.ecx = (((R.esp + 0x18c) | 0)) | 0; // 8699f1: lea ecx, [esp + 0x18c]
        R.push((R.eax >>> 0)); // 8699f8: push eax
        R.push((R.ecx >>> 0)); // 8699f9: push ecx
        R.push((R.ebx >>> 0)); // 8699fa: push ebx
        R.push((R.ebx >>> 0)); // 8699fb: push ebx
        R.push(0xa83b78); // 8699fc: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869a01: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869a06: add esp, 0x14
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 869a09: lea edx, [esp + 0x8c]
        R.eax = (((R.esp + 0x18c) | 0)) | 0; // 869a10: lea eax, [esp + 0x18c]
        R.push(0x102c); // 869a17: push 0x102c
        R.push((R.edx >>> 0)); // 869a1c: push edx
        R.push((R.eax >>> 0)); // 869a1d: push eax
        pc = 0x869a54; continue; // 869a1e: jmp 0x869a54
      case 0x869a20:
        R.ecx = (((R.esp + 0x28c) | 0)) | 0; // 869a20: lea ecx, [esp + 0x28c]
        R.edx = (((R.esp + 0x38c) | 0)) | 0; // 869a27: lea edx, [esp + 0x38c]
        R.push((R.ecx >>> 0)); // 869a2e: push ecx
        R.push((R.edx >>> 0)); // 869a2f: push edx
        R.push((R.ebx >>> 0)); // 869a30: push ebx
        R.push((R.ebx >>> 0)); // 869a31: push ebx
        R.push(0xa83b78); // 869a32: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869a37: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 869a3c: add esp, 0x14
        R.eax = (((R.esp + 0x28c) | 0)) | 0; // 869a3f: lea eax, [esp + 0x28c]
        R.ecx = (((R.esp + 0x38c) | 0)) | 0; // 869a46: lea ecx, [esp + 0x38c]
        R.push(0x301); // 869a4d: push 0x301
        R.push((R.eax >>> 0)); // 869a52: push eax
        R.push((R.ecx >>> 0)); // 869a53: push ecx
        pc = 0x869a54; continue;
      case 0x869a54:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869a54: call 0x90d130
        R.push((R.eax >>> 0)); // 869a59: push eax
        R.push(0x9870e8); // 869a5a: push 0x9870e8
        R.push(0xae24d0); // 869a5f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869a64: call 0x944c9f
        R.push((R.ebx >>> 0)); // 869a69: push ebx
        R.push(0xae24d0); // 869a6a: push 0xae24d0
        R.push(0x9870e0); // 869a6f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869a74: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 869a79: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 869a7c: mov dword ptr [0xb67a34], ebx
        pc = 0x869a82; continue;
      case 0x869a82:
        R.ecx = (R.m.u32(((R.esp + 0x48c) | 0) >>> 0)) | 0; // 869a82: mov ecx, dword ptr [esp + 0x48c]
        R.edi = (R.pop()) | 0; // 869a89: pop edi
        R.esi = (R.pop()) | 0; // 869a8a: pop esi
        R.ebp = (R.pop()) | 0; // 869a8b: pop ebp
        R.ebx = (R.pop()) | 0; // 869a8c: pop ebx
        /* fs */ // 869a8d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x488, 32)) | 0; // 869a94: add esp, 0x488
        return R.ret(3); // 869a9a: ret 0xc
      default: throw new Error(`f_869480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
