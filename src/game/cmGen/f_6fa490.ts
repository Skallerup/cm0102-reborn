// 0x6fa490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb9a0=9tc, 6cd490=1tc, 6cfd70=4tc, 6d6f70=7tc, 6f09b0=2tcf, 6fad40=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6fa490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6fa490;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6fa490:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 6fa490: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 6fa493: push ebx
        R.push((R.ebp >>> 0)); // 6fa494: push ebp
        R.push((R.esi >>> 0)); // 6fa495: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6fa496: mov esi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa498: xor bl, bl
        R.push((R.edi >>> 0)); // 6fa49a: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fa49b: mov ax, word ptr [esi + 0x19a]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6fa4a2: mov byte ptr [esp + 0x13], 0
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 6fa4a7: cmp ax, 0x32
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6fa4ab: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa4b0: mov byte ptr [esp + 0x15], bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa4b4: mov byte ptr [esp + 0x14], bl
        if (R.cL) { pc = 0x6fa4c0; continue; } // 6fa4b8: jl 0x6fa4c0
        pc = 0x6fa4ba; continue;
      case 0x6fa4ba:
        R.sub(((R.eax >>> 0) & 0xffff), 0x136, 16); // 6fa4ba: cmp ax, 0x136
        if (R.cLE) { pc = 0x6fa4d8; continue; } // 6fa4be: jle 0x6fa4d8
        pc = 0x6fa4c0; continue;
      case 0x6fa4c0:
        R.sub(R.m.u8(((R.esi + 0x27) | 0) >>> 0), 0x1, 8); // 6fa4c0: cmp byte ptr [esi + 0x27], 1
        if (!R.zf) { pc = 0x6fa4d3; continue; } // 6fa4c4: jne 0x6fa4d3
        pc = 0x6fa4c6; continue;
      case 0x6fa4c6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x136, 16); // 6fa4c6: cmp ax, 0x136
        if (R.cLE) { pc = 0x6fa4e4; continue; } // 6fa4ca: jle 0x6fa4e4
        pc = 0x6fa4cc; continue;
      case 0x6fa4cc:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6fa4cc: mov byte ptr [esp + 0x12], 1
        pc = 0x6fa4d8; continue; // 6fa4d1: jmp 0x6fa4d8
      case 0x6fa4d3:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 6fa4d3: mov byte ptr [esp + 0x14], 1
        pc = 0x6fa4d8; continue;
      case 0x6fa4d8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 6fa4d8: cmp ax, 0x28
        if (R.cLE) { pc = 0x6fa4e9; continue; } // 6fa4dc: jle 0x6fa4e9
        pc = 0x6fa4de; continue;
      case 0x6fa4de:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 6fa4de: cmp ax, 0x8c
        if (!R.cL) { pc = 0x6fa4e9; continue; } // 6fa4e2: jge 0x6fa4e9
        pc = 0x6fa4e4; continue;
      case 0x6fa4e4:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fa4e4: mov byte ptr [esp + 0x13], 1
        pc = 0x6fa4e9; continue;
      case 0x6fa4e9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6fa4e9: cmp ax, 0x82
        if (R.cLE) { pc = 0x6fa50f; continue; } // 6fa4ed: jle 0x6fa50f
        pc = 0x6fa4ef; continue;
      case 0x6fa4ef:
        R.sub(((R.eax >>> 0) & 0xffff), 0xe6, 16); // 6fa4ef: cmp ax, 0xe6
        if (!R.cL) { pc = 0x6fa50f; continue; } // 6fa4f3: jge 0x6fa50f
        pc = 0x6fa4f5; continue;
      case 0x6fa4f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa4f5: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fa4f8: test cl, cl
        if (!R.zf) { pc = 0x6fa509; continue; } // 6fa4fa: jne 0x6fa509
        pc = 0x6fa4fc; continue;
      case 0x6fa4fc:
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 6fa4fc: cmp ax, 0xb4
        if (!R.cLE) { pc = 0x6fa523; continue; } // 6fa500: jg 0x6fa523
        pc = 0x6fa502; continue;
      case 0x6fa502:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fa502: mov byte ptr [esp + 0x13], 1
        pc = 0x6fa50f; continue; // 6fa507: jmp 0x6fa50f
      case 0x6fa509:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6fa509: mov bl, 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa50b: mov byte ptr [esp + 0x15], bl
        pc = 0x6fa50f; continue;
      case 0x6fa50f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa50f: mov cl, byte ptr [esp + 0x12]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fa513: test cl, cl
        if (!R.zf) { pc = 0x6fa528; continue; } // 6fa515: jne 0x6fa528
        pc = 0x6fa517; continue;
      case 0x6fa517:
        R.sub(((R.eax >>> 0) & 0xffff), 0xdc, 16); // 6fa517: cmp ax, 0xdc
        if (R.cLE) { pc = 0x6fa528; continue; } // 6fa51b: jle 0x6fa528
        pc = 0x6fa51d; continue;
      case 0x6fa51d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x140, 16); // 6fa51d: cmp ax, 0x140
        if (!R.cL) { pc = 0x6fa528; continue; } // 6fa521: jge 0x6fa528
        pc = 0x6fa523; continue;
      case 0x6fa523:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6fa523: mov byte ptr [esp + 0x12], 1
        pc = 0x6fa528; continue;
      case 0x6fa528:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa528: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa52b: test al, al
        if (!R.zf) { pc = 0x6fa561; continue; } // 6fa52d: jne 0x6fa561
        pc = 0x6fa52f; continue;
      case 0x6fa52f:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa52f: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6fa536: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6fa539: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa53a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa53c: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa53e: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fa541: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa544: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fa54b: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fa54e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa54f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa551: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa553: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa556: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6fa558: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6fa56c; continue; // 6fa55f: jmp 0x6fa56c
      case 0x6fa561:
        R.push(0x0); // 6fa561: push 0
        R.push(0x4); // 6fa563: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6fa565: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6fa567: call 0x6f09b0
        pc = 0x6fa56c; continue;
      case 0x6fa56c:
        R.fcom(R.st[0], 5.0); R.fpop(); // 6fa56c: fcomp qword ptr [0x9688a0]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa572: mov cl, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6fa576: mov dl, 6
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fa578: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fa57a: test ah, 1
        if (R.zf) { pc = 0x6fa5d9; continue; } // 6fa57d: je 0x6fa5d9
        pc = 0x6fa57f; continue;
      case 0x6fa57f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa57f: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fa585: cmp al, 2
        if (R.cL) { pc = 0x6fa58d; continue; } // 6fa587: jl 0x6fa58d
        pc = 0x6fa589; continue;
      case 0x6fa589:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fa589: cmp al, dl
        if (R.cLE) { pc = 0x6fa5d9; continue; } // 6fa58b: jle 0x6fa5d9
        pc = 0x6fa58d; continue;
      case 0x6fa58d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6fa58d: cmp cl, 4
        if (R.zf) { pc = 0x6fa5d9; continue; } // 6fa590: je 0x6fa5d9
        pc = 0x6fa592; continue;
      case 0x6fa592:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa592: mov al, byte ptr [esi + 0x27]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x5e); // 6fa595: mov dword ptr [esp + 0x20], 0x5e
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa59d: test al, al
        R.push(0x2); // 6fa59f: push 2
        if (!R.zf) { pc = 0x6fa5b5; continue; } // 6fa5a1: jne 0x6fa5b5
        pc = 0x6fa5a3; continue;
      case 0x6fa5a3:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa5a3: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6fa5a8: mov cl, 0xb
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa5aa: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa5ad: sub cl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa5af: mov byte ptr [esp + 0x18], cl
        pc = 0x6fa5c1; continue; // 6fa5b3: jmp 0x6fa5c1
      case 0x6fa5b5:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa5b5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa5ba: add esp, 4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa5bd: mov byte ptr [esp + 0x18], al
        pc = 0x6fa5c1; continue;
      case 0x6fa5c1:
        R.push(0x3); // 6fa5c1: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa5c3: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 6fa5c8: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa5ca: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6fa5cd: add bl, 3
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa5d0: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa15; continue; // 6fa5d4: jmp 0x6faa15
      case 0x6fa5d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa5d9: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fa5dc: cmp al, 1
        if (!R.zf) { pc = 0x6fa5ec; continue; } // 6fa5de: jne 0x6fa5ec
        pc = 0x6fa5e0; continue;
      case 0x6fa5e0:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6fa5e0: cmp byte ptr [esi + 0x103], dl
        if (!R.cL) { pc = 0x6fa7f6; continue; } // 6fa5e6: jge 0x6fa7f6
        pc = 0x6fa5ec; continue;
      case 0x6fa5ec:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa5ec: test al, al
        if (!R.zf) { pc = 0x6fa5fc; continue; } // 6fa5ee: jne 0x6fa5fc
        pc = 0x6fa5f0; continue;
      case 0x6fa5f0:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6fa5f0: cmp byte ptr [esi + 0x103], dl
        if (R.cL) { pc = 0x6fa7f6; continue; } // 6fa5f6: jl 0x6fa7f6
        pc = 0x6fa5fc; continue;
      case 0x6fa5fc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6fa5fc: cmp cl, 4
        if (!R.zf) { pc = 0x6fa6eb; continue; } // 6fa5ff: jne 0x6fa6eb
        pc = 0x6fa605; continue;
      case 0x6fa605:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fa605: test bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x5c); // 6fa607: mov dword ptr [esp + 0x20], 0x5c
        if (R.zf) { pc = 0x6fa62d; continue; } // 6fa60f: je 0x6fa62d
        pc = 0x6fa611; continue;
      case 0x6fa611:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa611: mov eax, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa617: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa619: mov bl, byte ptr [eax + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa61f: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa624: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa626: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6fa629: dec bl
        pc = 0x6fa676; continue; // 6fa62b: jmp 0x6fa676
      case 0x6fa62d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa62d: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa631: test al, al
        if (R.zf) { pc = 0x6fa655; continue; } // 6fa633: je 0x6fa655
        pc = 0x6fa635; continue;
      case 0x6fa635:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa635: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa63b: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa63d: mov bl, byte ptr [ecx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa643: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa648: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa64a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa64d: inc al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa64f: mov byte ptr [esp + 0x18], al
        pc = 0x6fa67a; continue; // 6fa653: jmp 0x6fa67a
      case 0x6fa655:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa655: mov edx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa65b: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa65d: mov bl, byte ptr [edx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa663: call 0x90cfc0
        R.push(0x2); // 6fa668: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa66a: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa66c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa671: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa674: add bl, al
        pc = 0x6fa676; continue;
      case 0x6fa676:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa676: mov byte ptr [esp + 0x18], bl
        pc = 0x6fa67a; continue;
      case 0x6fa67a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa67a: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa67e: test al, al
        if (R.zf) { pc = 0x6fa6a5; continue; } // 6fa680: je 0x6fa6a5
        pc = 0x6fa682; continue;
      case 0x6fa682:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa682: mov eax, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa688: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa68a: mov bl, byte ptr [eax + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa690: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa695: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa697: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6fa69a: dec bl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa69c: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa20; continue; // 6fa6a0: jmp 0x6faa20
      case 0x6fa6a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa6a5: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa6a9: test al, al
        if (R.zf) { pc = 0x6fa6da; continue; } // 6fa6ab: je 0x6fa6da
        pc = 0x6fa6ad; continue;
      case 0x6fa6ad:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa6ad: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa6b3: push 2
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa6b5: mov dl, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fa6bb: mov byte ptr [esp + 0x19], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa6bf: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa6c4: mov cl, byte ptr [esp + 0x19]
        R.ebx = ((R.eax >>> 0)) | 0; // 6fa6c8: mov ebx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa6ca: add bl, cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa6cc: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa6cf: inc bl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa6d1: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa20; continue; // 6fa6d5: jmp 0x6faa20
      case 0x6fa6da:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa6da: mov eax, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa6e0: mov bl, byte ptr [eax + 0x8ea7]
        pc = 0x6fa8e3; continue; // 6fa6e6: jmp 0x6fa8e3
      case 0x6fa6eb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fa6eb: test bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x5d); // 6fa6ed: mov dword ptr [esp + 0x20], 0x5d
        if (R.zf) { pc = 0x6fa714; continue; } // 6fa6f5: je 0x6fa714
        pc = 0x6fa6f7; continue;
      case 0x6fa6f7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa6f7: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x4); // 6fa6fd: push 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa6ff: mov bl, byte ptr [ecx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa705: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa70a: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa70c: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa70f: sub bl, 2
        pc = 0x6fa75d; continue; // 6fa712: jmp 0x6fa75d
      case 0x6fa714:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa714: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa718: test al, al
        if (R.zf) { pc = 0x6fa73c; continue; } // 6fa71a: je 0x6fa73c
        pc = 0x6fa71c; continue;
      case 0x6fa71c:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa71c: mov edx, dword ptr [esi + 0x19e]
        R.push(0x4); // 6fa722: push 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa724: mov bl, byte ptr [edx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa72a: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa72f: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa731: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa734: add al, 2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa736: mov byte ptr [esp + 0x18], al
        pc = 0x6fa761; continue; // 6fa73a: jmp 0x6fa761
      case 0x6fa73c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa73c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x3); // 6fa742: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa744: mov bl, byte ptr [eax + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa74a: call 0x90cfc0
        R.push(0x3); // 6fa74f: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa751: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa753: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa758: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa75b: add bl, al
        pc = 0x6fa75d; continue;
      case 0x6fa75d:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa75d: mov byte ptr [esp + 0x18], bl
        pc = 0x6fa761; continue;
      case 0x6fa761:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa761: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa765: test al, al
        if (R.zf) { pc = 0x6fa786; continue; } // 6fa767: je 0x6fa786
        pc = 0x6fa769; continue;
      case 0x6fa769:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa769: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x4); // 6fa76f: push 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa771: mov bl, byte ptr [ecx + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa777: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa77c: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa77e: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa781: sub bl, 2
        pc = 0x6fa7d6; continue; // 6fa784: jmp 0x6fa7d6
      case 0x6fa786:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa786: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa78a: test al, al
        if (R.zf) { pc = 0x6fa7b5; continue; } // 6fa78c: je 0x6fa7b5
        pc = 0x6fa78e; continue;
      case 0x6fa78e:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa78e: mov edx, dword ptr [esi + 0x19e]
        R.push(0x4); // 6fa794: push 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa796: mov al, byte ptr [edx + 0x8ea7]
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa79c: mov byte ptr [esp + 0x1a], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa7a0: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa7a5: mov cl, byte ptr [esp + 0x1a]
        R.ebx = ((R.eax >>> 0)) | 0; // 6fa7a9: mov ebx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa7ab: add bl, cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa7ad: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa7b0: add bl, 2
        pc = 0x6fa7d6; continue; // 6fa7b3: jmp 0x6fa7d6
      case 0x6fa7b5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa7b5: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3); // 6fa7bb: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa7bd: mov bl, byte ptr [ecx + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa7c3: call 0x90cfc0
        R.push(0x3); // 6fa7c8: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa7ca: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa7cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa7d1: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa7d4: add bl, al
        pc = 0x6fa7d6; continue;
      case 0x6fa7d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa7d6: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa7d9: mov byte ptr [esp + 0x1c], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa7dd: test al, al
        if (R.zf) { pc = 0x6fa9f3; continue; } // 6fa7df: je 0x6fa9f3
        pc = 0x6fa7e5; continue;
      case 0x6fa7e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa7e5: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa7e9: test al, al
        if (!R.zf) { pc = 0x6faa15; continue; } // 6fa7eb: jne 0x6faa15
        pc = 0x6fa7f1; continue;
      case 0x6fa7f1:
        pc = 0x6faa0b; continue; // 6fa7f1: jmp 0x6faa0b
      case 0x6fa7f6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6fa7f6: cmp cl, 4
        if (!R.zf) { pc = 0x6fa901; continue; } // 6fa7f9: jne 0x6fa901
        pc = 0x6fa7ff; continue;
      case 0x6fa7ff:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fa7ff: test bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x5b); // 6fa801: mov dword ptr [esp + 0x20], 0x5b
        if (R.zf) { pc = 0x6fa828; continue; } // 6fa809: je 0x6fa828
        pc = 0x6fa80b; continue;
      case 0x6fa80b:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa80b: mov edx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa811: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa813: mov bl, byte ptr [edx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa819: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa81e: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa820: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa823: sub bl, 2
        pc = 0x6fa871; continue; // 6fa826: jmp 0x6fa871
      case 0x6fa828:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa828: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa82c: test al, al
        if (R.zf) { pc = 0x6fa850; continue; } // 6fa82e: je 0x6fa850
        pc = 0x6fa830; continue;
      case 0x6fa830:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa830: mov eax, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa836: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa838: mov bl, byte ptr [eax + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa83e: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa843: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa845: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa848: add al, 2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa84a: mov byte ptr [esp + 0x18], al
        pc = 0x6fa875; continue; // 6fa84e: jmp 0x6fa875
      case 0x6fa850:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa850: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa856: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa858: mov bl, byte ptr [ecx + 0x8ea8]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa85e: call 0x90cfc0
        R.push(0x2); // 6fa863: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa865: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa867: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa86c: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa86f: add bl, al
        pc = 0x6fa871; continue;
      case 0x6fa871:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa871: mov byte ptr [esp + 0x18], bl
        pc = 0x6fa875; continue;
      case 0x6fa875:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa875: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa879: test al, al
        if (R.zf) { pc = 0x6fa8a1; continue; } // 6fa87b: je 0x6fa8a1
        pc = 0x6fa87d; continue;
      case 0x6fa87d:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa87d: mov edx, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa883: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa885: mov bl, byte ptr [edx + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa88b: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa890: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa892: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa895: sub bl, 2
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa898: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa20; continue; // 6fa89c: jmp 0x6faa20
      case 0x6fa8a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa8a1: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa8a5: test al, al
        if (R.zf) { pc = 0x6fa8d7; continue; } // 6fa8a7: je 0x6fa8d7
        pc = 0x6fa8a9; continue;
      case 0x6fa8a9:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa8a9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x2); // 6fa8af: push 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa8b1: mov cl, byte ptr [eax + 0x8ea7]
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa8b7: mov byte ptr [esp + 0x1a], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa8bb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa8c0: mov cl, byte ptr [esp + 0x1a]
        R.ebx = ((R.eax >>> 0)) | 0; // 6fa8c4: mov ebx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa8c6: add bl, cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa8c8: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa8cb: add bl, 2
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa8ce: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa20; continue; // 6fa8d2: jmp 0x6faa20
      case 0x6fa8d7:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa8d7: mov edx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa8dd: mov bl, byte ptr [edx + 0x8ea7]
        pc = 0x6fa8e3; continue;
      case 0x6fa8e3:
        R.push(0x2); // 6fa8e3: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa8e5: call 0x90cfc0
        R.push(0x2); // 6fa8ea: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa8ec: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa8ee: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa8f3: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa8f6: add bl, al
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa8f8: mov byte ptr [esp + 0x1c], bl
        pc = 0x6faa20; continue; // 6fa8fc: jmp 0x6faa20
      case 0x6fa901:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa901: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa907: mov cl, byte ptr [eax + 0x8ea9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa90d: inc cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa90f: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6fa911: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffcb, 32)) | 0; // 6fa913: and ecx, 0xffffffcb
        R.ecx = (R.add((R.ecx >>> 0), 0x3e, 32)) | 0; // 6fa916: add ecx, 0x3e
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fa919: test bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6fa91b: mov dword ptr [esp + 0x20], ecx
        if (R.zf) { pc = 0x6fa938; continue; } // 6fa91f: je 0x6fa938
        pc = 0x6fa921; continue;
      case 0x6fa921:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa921: mov bl, byte ptr [eax + 0x8ea8]
        R.push(0x5); // 6fa927: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa929: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa92e: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa930: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6fa933: sub bl, 4
        pc = 0x6fa96f; continue; // 6fa936: jmp 0x6fa96f
      case 0x6fa938:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa938: mov cl, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa93c: mov bl, byte ptr [eax + 0x8ea8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fa942: test cl, cl
        if (R.zf) { pc = 0x6fa95a; continue; } // 6fa944: je 0x6fa95a
        pc = 0x6fa946; continue;
      case 0x6fa946:
        R.push(0x5); // 6fa946: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa948: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa94d: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa94f: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6fa952: add al, 4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa954: mov byte ptr [esp + 0x18], al
        pc = 0x6fa973; continue; // 6fa958: jmp 0x6fa973
      case 0x6fa95a:
        R.push(0x3); // 6fa95a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa95c: call 0x90cfc0
        R.push(0x3); // 6fa961: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa963: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa965: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa96a: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa96d: add bl, al
        pc = 0x6fa96f; continue;
      case 0x6fa96f:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa96f: mov byte ptr [esp + 0x18], bl
        pc = 0x6fa973; continue;
      case 0x6fa973:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa973: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa977: test al, al
        if (R.zf) { pc = 0x6fa998; continue; } // 6fa979: je 0x6fa998
        pc = 0x6fa97b; continue;
      case 0x6fa97b:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa97b: mov edx, dword ptr [esi + 0x19e]
        R.push(0x5); // 6fa981: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa983: mov bl, byte ptr [edx + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa989: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa98e: sub bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa990: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6fa993: sub bl, 3
        pc = 0x6fa9e8; continue; // 6fa996: jmp 0x6fa9e8
      case 0x6fa998:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa998: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa99c: test al, al
        if (R.zf) { pc = 0x6fa9c7; continue; } // 6fa99e: je 0x6fa9c7
        pc = 0x6fa9a0; continue;
      case 0x6fa9a0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa9a0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x5); // 6fa9a6: push 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9a8: mov cl, byte ptr [eax + 0x8ea7]
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa9ae: mov byte ptr [esp + 0x1a], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa9b2: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9b7: mov cl, byte ptr [esp + 0x1a]
        R.ebx = ((R.eax >>> 0)) | 0; // 6fa9bb: mov ebx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa9bd: add bl, cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa9bf: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6fa9c2: add bl, 3
        pc = 0x6fa9e8; continue; // 6fa9c5: jmp 0x6fa9e8
      case 0x6fa9c7:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa9c7: mov edx, dword ptr [esi + 0x19e]
        R.push(0x3); // 6fa9cd: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9cf: mov bl, byte ptr [edx + 0x8ea7]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa9d5: call 0x90cfc0
        R.push(0x3); // 6fa9da: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa9dc: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa9de: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fa9e3: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa9e6: add bl, al
        pc = 0x6fa9e8; continue;
      case 0x6fa9e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9e8: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa9eb: mov byte ptr [esp + 0x1c], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa9ef: test al, al
        if (!R.zf) { pc = 0x6faa03; continue; } // 6fa9f1: jne 0x6faa03
        pc = 0x6fa9f3; continue;
      case 0x6fa9f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9f3: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa9f7: test al, al
        if (!R.zf) { pc = 0x6faa15; continue; } // 6fa9f9: jne 0x6faa15
        pc = 0x6fa9fb; continue;
      case 0x6fa9fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa9fb: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6fa9ff: add al, 2
        pc = 0x6faa11; continue; // 6faa01: jmp 0x6faa11
      case 0x6faa03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa03: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa07: test al, al
        if (!R.zf) { pc = 0x6faa15; continue; } // 6faa09: jne 0x6faa15
        pc = 0x6faa0b; continue;
      case 0x6faa0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa0b: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6faa0f: add al, 0xfe
        pc = 0x6faa11; continue;
      case 0x6faa11:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6faa11: mov byte ptr [esp + 0x18], al
        pc = 0x6faa15; continue;
      case 0x6faa15:
        R.sub(R.m.u8(((R.esp + 0x28) | 0) >>> 0), 0xff, 8); // 6faa15: cmp byte ptr [esp + 0x28], 0xff
        if (R.zf) { pc = 0x6fab26; continue; } // 6faa1a: je 0x6fab26
        pc = 0x6faa20; continue;
      case 0x6faa20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa20: mov al, byte ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa24: test al, al
        if (!R.zf) { pc = 0x6faa69; continue; } // 6faa26: jne 0x6faa69
        pc = 0x6faa28; continue;
      case 0x6faa28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa28: mov al, byte ptr [esi + 0x10b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa2e: test al, al
        if (!R.zf) { pc = 0x6faa44; continue; } // 6faa30: jne 0x6faa44
        pc = 0x6faa32; continue;
      case 0x6faa32:
        R.push(0x3); // 6faa32: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6faa34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6faa39: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6faa3c: test eax, eax
        if (R.zf) { pc = 0x6fab26; continue; } // 6faa3e: je 0x6fab26
        pc = 0x6faa44; continue;
      case 0x6faa44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa44: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa47: test al, al
        if (!R.zf) { pc = 0x6faa58; continue; } // 6faa49: jne 0x6faa58
        pc = 0x6faa4b; continue;
      case 0x6faa4b:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x2, 8); // 6faa4b: cmp byte ptr [esi + 0x103], 2
        if (R.cL) { pc = 0x6fab26; continue; } // 6faa52: jl 0x6fab26
        pc = 0x6faa58; continue;
      case 0x6faa58:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6faa58: cmp al, 1
        if (!R.zf) { pc = 0x6faa69; continue; } // 6faa5a: jne 0x6faa69
        pc = 0x6faa5c; continue;
      case 0x6faa5c:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x9, 8); // 6faa5c: cmp byte ptr [esi + 0x103], 9
        if (!R.cLE) { pc = 0x6fab26; continue; } // 6faa63: jg 0x6fab26
        pc = 0x6faa69; continue;
      case 0x6faa69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa69: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa6c: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa6e: mov al, byte ptr [esp + 0x12]
        if (!R.zf) { pc = 0x6faabb; continue; } // 6faa72: jne 0x6faabb
        pc = 0x6faa74; continue;
      case 0x6faa74:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa74: test al, al
        if (R.zf) { pc = 0x6faa7c; continue; } // 6faa76: je 0x6faa7c
        pc = 0x6faa78; continue;
      case 0x6faa78:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6faa78: mov al, 1
        pc = 0x6faa96; continue; // 6faa7a: jmp 0x6faa96
      case 0x6faa7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa7c: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faa80: test al, al
        if (!R.zf) { pc = 0x6faa94; continue; } // 6faa82: jne 0x6faa94
        pc = 0x6faa84; continue;
      case 0x6faa84:
        R.push(0x2); // 6faa84: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6faa86: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6faa8b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6faa8e: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6faa90: mov al, 1
        if (!R.zf) { pc = 0x6faa96; continue; } // 6faa92: jne 0x6faa96
        pc = 0x6faa94; continue;
      case 0x6faa94:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 6faa94: mov al, 7
        pc = 0x6faa96; continue;
      case 0x6faa96:
        R.ebp = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6faa96: movsx ebp, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faa9d: mov dl, byte ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 6faaa1: mov cl, 0xa
        pc = 0x6faaa3; continue;
      case 0x6faaa3:
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6faaa3: movsx edi, cl
        R.edi = (R.sub((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6faaa6: sub edi, ebp
        R.sub((R.edi >>> 0), 0x5, 32); // 6faaa8: cmp edi, 5
        if (!R.cLE) { pc = 0x6faab7; continue; } // 6faaab: jg 0x6faab7
        pc = 0x6faaad; continue;
      case 0x6faaad:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 6faaad: cmp dl, 4
        if (!R.zf) { pc = 0x6fab02; continue; } // 6faab0: jne 0x6fab02
        pc = 0x6faab2; continue;
      case 0x6faab2:
        R.sub((R.edi >>> 0), 0x3, 32); // 6faab2: cmp edi, 3
        if (R.cLE) { pc = 0x6fab02; continue; } // 6faab5: jle 0x6fab02
        pc = 0x6faab7; continue;
      case 0x6faab7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6faab7: dec cl
        pc = 0x6faaa3; continue; // 6faab9: jmp 0x6faaa3
      case 0x6faabb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faabb: test al, al
        if (R.zf) { pc = 0x6faac3; continue; } // 6faabd: je 0x6faac3
        pc = 0x6faabf; continue;
      case 0x6faabf:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6faabf: mov al, 1
        pc = 0x6faadd; continue; // 6faac1: jmp 0x6faadd
      case 0x6faac3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faac3: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faac7: test al, al
        if (!R.zf) { pc = 0x6faadb; continue; } // 6faac9: jne 0x6faadb
        pc = 0x6faacb; continue;
      case 0x6faacb:
        R.push(0x2); // 6faacb: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6faacd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6faad2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6faad5: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6faad7: mov al, 1
        if (!R.zf) { pc = 0x6faadd; continue; } // 6faad9: jne 0x6faadd
        pc = 0x6faadb; continue;
      case 0x6faadb:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 6faadb: mov al, 7
        pc = 0x6faadd; continue;
      case 0x6faadd:
        R.ebp = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6faadd: movsx ebp, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6faae4: mov cl, 1
        pc = 0x6faae6; continue;
      case 0x6faae6:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6faae6: movsx edx, cl
        R.edi = ((R.ebp >>> 0)) | 0; // 6faae9: mov edi, ebp
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6faaeb: sub edi, edx
        R.sub((R.edi >>> 0), 0x5, 32); // 6faaed: cmp edi, 5
        if (!R.cLE) { pc = 0x6faafe; continue; } // 6faaf0: jg 0x6faafe
        pc = 0x6faaf2; continue;
      case 0x6faaf2:
        R.sub(R.m.u8(((R.esp + 0x28) | 0) >>> 0), 0x4, 8); // 6faaf2: cmp byte ptr [esp + 0x28], 4
        if (!R.zf) { pc = 0x6fab02; continue; } // 6faaf7: jne 0x6fab02
        pc = 0x6faaf9; continue;
      case 0x6faaf9:
        R.sub((R.edi >>> 0), 0x3, 32); // 6faaf9: cmp edi, 3
        if (R.cLE) { pc = 0x6fab02; continue; } // 6faafc: jle 0x6fab02
        pc = 0x6faafe; continue;
      case 0x6faafe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6faafe: inc cl
        pc = 0x6faae6; continue; // 6fab00: jmp 0x6faae6
      case 0x6fab02:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fab02: movsx eax, al
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fab05: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fab08: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fab0a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fab0b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6fab0d: sar eax, 1
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fab0f: mov byte ptr [esp + 0x1c], al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fab13: movsx eax, cl
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fab16: movsx ecx, byte ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fab1b: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6fab1d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fab1e: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6fab20: sar eax, 1
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fab22: mov byte ptr [esp + 0x18], al
        pc = 0x6fab26; continue;
      case 0x6fab26:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab26: mov cl, byte ptr [esi + 0x2b]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6fab29: mov edi, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6fab2d: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6fab31: mov ebx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fab35: inc cl
        R.push((R.edi >>> 0)); // 6fab37: push edi
        R.push((R.edx >>> 0)); // 6fab38: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab39: mov dl, byte ptr [esi + 0x102]
        R.eax = (((R.esp + 0x1f) | 0)) | 0; // 6fab3f: lea eax, [esp + 0x1f]
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fab43: mov byte ptr [esi + 0x2b], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab46: mov cl, byte ptr [esi + 0x103]
        R.push(0x0); // 6fab4c: push 0
        R.push((R.eax >>> 0)); // 6fab4e: push eax
        R.push((R.ebx >>> 0)); // 6fab4f: push ebx
        R.push((R.ecx >>> 0)); // 6fab50: push ecx
        R.push((R.edx >>> 0)); // 6fab51: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6fab52: mov ecx, esi
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, 0x1); // 6fab54: mov byte ptr [esp + 0x33], 1
        R.call(0x6fad40, { n: 7, thisEcx: true, calleeClean: true }); // 6fab59: call 0x6fad40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fab5e: test al, al
        if (R.zf) { pc = 0x6fac7c; continue; } // 6fab60: je 0x6fac7c
        pc = 0x6fab66; continue;
      case 0x6fab66:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x36, 16); // 6fab66: cmp bx, 0x36
        if (R.zf) { pc = 0x6fac46; continue; } // 6fab6a: je 0x6fac46
        pc = 0x6fab70; continue;
      case 0x6fab70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab70: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab76: mov cl, byte ptr [esi + 0x27]
        R.push(0x0); // 6fab79: push 0
        R.push((R.edi >>> 0)); // 6fab7b: push edi
        R.push((R.eax >>> 0)); // 6fab7c: push eax
        R.push((R.ecx >>> 0)); // 6fab7d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fab7e: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cfd70, { n: 4, thisEcx: true, calleeClean: true }); // 6fab84: call 0x6cfd70
        R.edi = ((R.eax >>> 0)) | 0; // 6fab89: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fab8b: test edi, edi
        if (R.zf) { pc = 0x6fac46; continue; } // 6fab8d: je 0x6fac46
        pc = 0x6fab93; continue;
      case 0x6fab93:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fab93: mov bl, byte ptr [edi + 0x27]
        R.ecx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fab96: movsx ecx, byte ptr [edi + 0x103]
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fab9d: movsx eax, byte ptr [edi + 0x102]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6faba4: test bl, bl
        if (!R.zf) { pc = 0x6fabb8; continue; } // 6faba6: jne 0x6fabb8
        pc = 0x6faba8; continue;
      case 0x6faba8:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6faba8: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fabab: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fabac: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabae: sub eax, edx
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fabb0: movsx ebp, al
        R.eax = (((R.ecx + -0xb) | 0)) | 0; // 6fabb3: lea eax, [ecx - 0xb]
        pc = 0x6fabc5; continue; // 6fabb6: jmp 0x6fabc5
      case 0x6fabb8:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fabb8: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fabbb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fabbc: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabbe: sub eax, edx
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fabc0: movsx ebp, al
        R.eax = ((R.ecx >>> 0)) | 0; // 6fabc3: mov eax, ecx
        pc = 0x6fabc5; continue;
      case 0x6fabc5:
        R.edx = R.eax < 0 ? -1 : 0; // 6fabc5: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fabc6: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabc8: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fabca: movsx eax, al
        R.edx = (((R.ebp + R.eax * 8) | 0)) | 0; // 6fabcd: lea edx, [ebp + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabd1: add eax, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fabd3: test bl, bl
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6fabd5: fld dword ptr [eax*4 + 0xa15e44]
        if (!R.zf) { pc = 0x6fabf1; continue; } // 6fabdc: jne 0x6fabf1
        pc = 0x6fabde; continue;
      case 0x6fabde:
        R.eax = (((R.ecx + -0xb) | 0)) | 0; // 6fabde: lea eax, [ecx - 0xb]
        R.edx = R.eax < 0 ? -1 : 0; // 6fabe1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fabe2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabe4: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fabe6: movsx eax, al
        R.ecx = (((R.ebp + R.eax * 8) | 0)) | 0; // 6fabe9: lea ecx, [ebp + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fabed: add eax, ecx
        pc = 0x6fac01; continue; // 6fabef: jmp 0x6fac01
      case 0x6fabf1:
        R.eax = ((R.ecx >>> 0)) | 0; // 6fabf1: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6fabf3: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fabf4: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabf6: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fabf8: movsx eax, al
        R.edx = (((R.ebp + R.eax * 8) | 0)) | 0; // 6fabfb: lea edx, [ebp + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fabff: add eax, edx
        pc = 0x6fac01; continue;
      case 0x6fac01:
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6fac01: fld dword ptr [eax*4 + 0xa15e44]
        R.st[0] = R.st[0] * R.st[1]; // 6fac08: fmul st(1)
        R.st[0] = R.st[0] + R.st[0]; // 6fac0a: fadd st(0), st(0)
        R.ftol(); // 6fac0c: call 0x945640
        R.push((R.eax >>> 0)); // 6fac11: push eax
        R.fpop(); // 6fac12: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fac14: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fac19: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fac1c: test eax, eax
        if (!R.zf) { pc = 0x6fac86; continue; } // 6fac1e: jne 0x6fac86
        pc = 0x6fac20; continue;
      case 0x6fac20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac20: mov al, byte ptr [edi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac26: mov cl, byte ptr [edi + 0x102]
        R.push(0xffffffff); // 6fac2c: push -1
        R.push(0xffffffff); // 6fac2e: push -1
        R.push((R.eax >>> 0)); // 6fac30: push eax
        R.push((R.ecx >>> 0)); // 6fac31: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fac32: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x8); // 6fac38: push 8
        R.push(0x0); // 6fac3a: push 0
        R.push(0x0); // 6fac3c: push 0
        R.push((R.edi >>> 0)); // 6fac3e: push edi
        R.push(0xffffffff); // 6fac3f: push -1
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6fac41: call 0x6bb9a0
        pc = 0x6fac46; continue;
      case 0x6fac46:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fac46: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac4c: mov al, byte ptr [ecx + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fac52: test al, al
        if (!R.zf) { pc = 0x6fac7c; continue; } // 6fac54: jne 0x6fac7c
        pc = 0x6fac56; continue;
      case 0x6fac56:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac56: mov al, byte ptr [ecx + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fac5c: test al, al
        if (R.cL) { pc = 0x6fac73; continue; } // 6fac5e: jl 0x6fac73
        pc = 0x6fac60; continue;
      case 0x6fac60:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac60: mov dl, byte ptr [ecx + 0x8ea8]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fac66: test dl, dl
        if (R.cL) { pc = 0x6fac73; continue; } // 6fac68: jl 0x6fac73
        pc = 0x6fac6a; continue;
      case 0x6fac6a:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6fac6a: cmp al, 9
        if (!R.cL) { pc = 0x6fac73; continue; } // 6fac6c: jge 0x6fac73
        pc = 0x6fac6e; continue;
      case 0x6fac6e:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 6fac6e: cmp dl, 0xc
        if (R.cL) { pc = 0x6fac7c; continue; } // 6fac71: jl 0x6fac7c
        pc = 0x6fac73; continue;
      case 0x6fac73:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac73: mov dl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fac76: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6fac77: call 0x6cd490
        pc = 0x6fac7c; continue;
      case 0x6fac7c:
        R.edi = (R.pop()) | 0; // 6fac7c: pop edi
        R.esi = (R.pop()) | 0; // 6fac7d: pop esi
        R.ebp = (R.pop()) | 0; // 6fac7e: pop ebp
        R.ebx = (R.pop()) | 0; // 6fac7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fac80: add esp, 0x14
        return R.ret(2); // 6fac83: ret 8
      case 0x6fac86:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac86: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fac89: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fac8c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fac92: push 0
        R.push(0xffffffff); // 6fac94: push -1
        R.push(0xffffffff); // 6fac96: push -1
        R.push((R.edx >>> 0)); // 6fac98: push edx
        R.push((R.ecx >>> 0)); // 6fac99: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fac9a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6faca0: push eax
        R.push(0x1f78); // 6faca1: push 0x1f78
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6faca6: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6facab: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6facae: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6facb4: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6facb7: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6facba: lea edx, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6facbd: mov bl, byte ptr [ecx + edx*2 + 0xf5ca]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5ca) | 0)) | 0; // 6facc4: lea eax, [ecx + edx*2 + 0xf5ca]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6faccb: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6faccd: mov byte ptr [eax], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faccf: mov dl, byte ptr [edi + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6facd2: inc dl
        R.m.w8(((R.edi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6facd4: mov byte ptr [edi + 0x13], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6facd7: mov cl, byte ptr [esi + 1]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6facda: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6face0: dec cl
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6face2: mov byte ptr [esi + 1], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6face5: mov cl, byte ptr [edi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6faceb: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6facf1: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6facf7: mov al, byte ptr [edi + 0x103]
        R.edi = (R.pop()) | 0; // 6facfd: pop edi
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6facfe: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fad04: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x7); // 6fad0a: mov byte ptr [ecx + 0x8eb2], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fad11: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fad14: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fad16: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fad1c: sete dl
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fad1f: mov byte ptr [eax + 0x8eae], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fad25: mov ecx, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 6fad2b: pop esi
        R.ebp = (R.pop()) | 0; // 6fad2c: pop ebp
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 6fad2d: mov dword ptr [ecx + 0xf582], 0
        R.ebx = (R.pop()) | 0; // 6fad37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fad38: add esp, 0x14
        return R.ret(2); // 6fad3b: ret 8
      default: throw new Error(`f_6fa490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
