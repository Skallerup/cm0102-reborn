// 0x7103e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bce20=3tc, 6c38c0=1tc, 6cb960=3c, 6f09b0=2tcf, 7109f0=1tc, 713fc0=1tc, 714d40=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7103e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7103e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7103e0:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 7103e0: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 7103e3: push ebx
        R.push((R.esi >>> 0)); // 7103e4: push esi
        R.push((R.edi >>> 0)); // 7103e5: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 7103e6: mov esi, ecx
        pc = 0x7103e8; continue;
      case 0x7103e8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7103e8: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 7103ee: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x71044f; continue; } // 7103f4: je 0x71044f
        pc = 0x7103f6; continue;
      case 0x7103f6:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7103f6: test ecx, ecx
        if (R.zf) { pc = 0x710402; continue; } // 7103f8: je 0x710402
        pc = 0x7103fa; continue;
      case 0x7103fa:
        R.push((R.esi >>> 0)); // 7103fa: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7103fb: call 0x6c38c0
        pc = 0x710404; continue; // 710400: jmp 0x710404
      case 0x710402:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 710402: xor eax, eax
        pc = 0x710404; continue;
      case 0x710404:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 710404: test al, 1
        if (!R.zf) { pc = 0x71044f; continue; } // 710406: jne 0x71044f
        pc = 0x710408; continue;
      case 0x710408:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 710408: fld dword ptr [esi + 0x4d]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 71040b: fstp dword ptr [esp + 0x14]
        R.push(0x41); // 71040f: push 0x41
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710411: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 710416: mov dword ptr [esp + 0x14], eax
        R.push(0xa); // 71041a: push 0xa
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 71041c: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 710420: fstp qword ptr [esp + 0x20]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710424: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 710429: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 71042d: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 710430: fild dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 710434: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.0078125; // 710438: fmul qword ptr [0x96d818]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 71043e: faddp st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 710440: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 710444: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 710446: test ah, 0x41
        if (!R.zf) { pc = 0x7106d4; continue; } // 710449: jne 0x7106d4
        pc = 0x71044f; continue;
      case 0x71044f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71044f: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 710455: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x7104e7; continue; } // 71045b: je 0x7104e7
        pc = 0x710461; continue;
      case 0x710461:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 710461: test ecx, ecx
        if (R.zf) { pc = 0x71046d; continue; } // 710463: je 0x71046d
        pc = 0x710465; continue;
      case 0x710465:
        R.push((R.esi >>> 0)); // 710465: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 710466: call 0x6c38c0
        pc = 0x71046f; continue; // 71046b: jmp 0x71046f
      case 0x71046d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71046d: xor eax, eax
        pc = 0x71046f; continue;
      case 0x71046f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 71046f: test al, 1
        if (!R.zf) { pc = 0x7104e7; continue; } // 710471: jne 0x7104e7
        pc = 0x710473; continue;
      case 0x710473:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710473: mov edi, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710479: mov al, byte ptr [esi + 0x27]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71047c: xor edx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71047e: mov cl, byte ptr [edi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710484: test al, al
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710486: movsx ebx, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 710489: sete dl
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 71048c: cmp ebx, edx
        if (R.zf) { pc = 0x7104cb; continue; } // 71048e: je 0x7104cb
        pc = 0x710490; continue;
      case 0x710490:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 710490: cmp al, cl
        if (R.zf) { pc = 0x7104e7; continue; } // 710492: je 0x7104e7
        pc = 0x710494; continue;
      case 0x710494:
        R.ecx = (R.m.u32(((R.edi + 0xf57a) | 0) >>> 0)) | 0; // 710494: mov ecx, dword ptr [edi + 0xf57a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71049a: test ecx, ecx
        if (R.zf) { pc = 0x7104a3; continue; } // 71049c: je 0x7104a3
        pc = 0x71049e; continue;
      case 0x71049e:
        R.sub(R.m.u8(((R.ecx + 0x27) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 71049e: cmp byte ptr [ecx + 0x27], al
        if (R.zf) { pc = 0x7104e7; continue; } // 7104a1: je 0x7104e7
        pc = 0x7104a3; continue;
      case 0x7104a3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7104a3: mov cl, byte ptr [edi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7104a9: mov dl, byte ptr [edi + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7104af: test al, al
        R.push((R.ecx >>> 0)); // 7104b1: push ecx
        R.push((R.edx >>> 0)); // 7104b2: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7104b3: sete al
        R.push((R.eax >>> 0)); // 7104b6: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7104b7: mov ecx, edi
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 7104b9: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7104be: test al, al
        if (R.zf) { pc = 0x7104cb; continue; } // 7104c0: je 0x7104cb
        pc = 0x7104c2; continue;
      case 0x7104c2:
        R.sub(R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0), 0xff, 8); // 7104c2: cmp byte ptr [edi + 0x8ea9], 0xff
        if (!R.zf) { pc = 0x7104e7; continue; } // 7104c9: jne 0x7104e7
        pc = 0x7104cb; continue;
      case 0x7104cb:
        R.push(0x14); // 7104cb: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7104cd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7104d2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7104d5: test eax, eax
        if (!R.zf) { pc = 0x7104e7; continue; } // 7104d7: jne 0x7104e7
        pc = 0x7104d9; continue;
      case 0x7104d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7104d9: mov al, byte ptr [esi + 0x10d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7104df: test al, al
        if (R.zf) { pc = 0x710768; continue; } // 7104e1: je 0x710768
        pc = 0x7104e7; continue;
      case 0x7104e7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7104e7: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 7104ed: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x7105a1; continue; } // 7104f3: je 0x7105a1
        pc = 0x7104f9; continue;
      case 0x7104f9:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7104f9: movsx edx, byte ptr [esi + 0x27]
        R.sub(R.m.u8(((R.edx + R.ecx + 0x1ab) | 0) >>> 0), 0x5, 8); // 7104fd: cmp byte ptr [edx + ecx + 0x1ab], 5
        if (!R.zf) { pc = 0x7105a1; continue; } // 710505: jne 0x7105a1
        pc = 0x71050b; continue;
      case 0x71050b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71050b: test ecx, ecx
        if (R.zf) { pc = 0x710517; continue; } // 71050d: je 0x710517
        pc = 0x71050f; continue;
      case 0x71050f:
        R.push((R.esi >>> 0)); // 71050f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 710510: call 0x6c38c0
        pc = 0x710519; continue; // 710515: jmp 0x710519
      case 0x710517:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 710517: xor eax, eax
        pc = 0x710519; continue;
      case 0x710519:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 710519: test al, 1
        if (!R.zf) { pc = 0x7105a1; continue; } // 71051b: jne 0x7105a1
        pc = 0x710521; continue;
      case 0x710521:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710521: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710524: test al, al
        if (!R.zf) { pc = 0x71055a; continue; } // 710526: jne 0x71055a
        pc = 0x710528; continue;
      case 0x710528:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 710528: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 71052f: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 710532: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710533: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 710535: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710537: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 71053a: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 71053d: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 710544: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 710547: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710548: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71054a: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71054c: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 71054f: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 710551: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x710565; continue; // 710558: jmp 0x710565
      case 0x71055a:
        R.push(0x0); // 71055a: push 0
        R.push(0x4); // 71055c: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 71055e: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 710560: call 0x6f09b0
        pc = 0x710565; continue;
      case 0x710565:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 710565: fstp dword ptr [esp + 0x10]
        R.push(0xc); // 710569: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71056b: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 710570: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710574: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 710577: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 71057b: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71057f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 710581: test ah, 0x41
        if (!R.zf) { pc = 0x7105a1; continue; } // 710584: jne 0x7105a1
        pc = 0x710586; continue;
      case 0x710586:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710586: mov bl, byte ptr [esi + 0x10d]
        R.push(0xa); // 71058c: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71058e: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710593: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710596: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 710599: cmp ecx, eax
        if (R.cL) { pc = 0x710827; continue; } // 71059b: jl 0x710827
        pc = 0x7105a1; continue;
      case 0x7105a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7105a1: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7105a4: test al, al
        if (R.zf) { pc = 0x7105ba; continue; } // 7105a6: je 0x7105ba
        pc = 0x7105a8; continue;
      case 0x7105a8:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7105a8: mov edx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.edx + 0xf582) | 0) >>> 0), 32); // 7105ae: cmp esi, dword ptr [edx + 0xf582]
        if (!R.zf) { pc = 0x7108e1; continue; } // 7105b4: jne 0x7108e1
        pc = 0x7105ba; continue;
      case 0x7105ba:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7105ba: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 7105c0: cmp esi, dword ptr [eax + 0xf582]
        if (!R.zf) { pc = 0x710975; continue; } // 7105c6: jne 0x710975
        pc = 0x7105cc; continue;
      case 0x7105cc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7105cc: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7105d2: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7105d4: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7105d6: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x710650; continue; } // 7105da: jle 0x710650
        pc = 0x7105dc; continue;
      case 0x7105dc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7105dc: mov dl, byte ptr [esi + 0x103]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7105e2: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7105e5: mov al, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 7105eb: push edx
        R.edi = (((R.esi + R.ecx * 4 + 0x1ae) | 0)) | 0; // 7105ec: lea edi, [esi + ecx*4 + 0x1ae]
        R.push((R.eax >>> 0)); // 7105f3: push eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7105f4: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 7105f6: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7105f7: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 7105fd: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710602: test al, al
        if (R.zf) { pc = 0x71063c; continue; } // 710604: je 0x71063c
        pc = 0x710606; continue;
      case 0x710606:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710606: mov dl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71060c: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 710612: push 0x384
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710617: mov byte ptr [esp + 0x13], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71061b: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 710620: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710625: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 710628: imul ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 71062b: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71062e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 710631: cmp ecx, eax
        if (!R.cLE) { pc = 0x71063c; continue; } // 710633: jg 0x71063c
        pc = 0x710635; continue;
      case 0x710635:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 710635: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 710637: call 0x714d40
        pc = 0x71063c; continue;
      case 0x71063c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71063c: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710640: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 710646: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 710648: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71064a: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x7105dc; continue; } // 71064e: jl 0x7105dc
        pc = 0x710650; continue;
      case 0x710650:
        R.push(0x0); // 710650: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 710652: mov ecx, esi
        R.call(0x7109f0, { n: 1, thisEcx: true, calleeClean: true }); // 710654: call 0x7109f0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710659: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a7) | 0) >>> 0, 0x0); // 71065f: mov byte ptr [eax + 0x1a7], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710666: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 71066c: cmp esi, dword ptr [eax + 0xf582]
        if (R.zf) { pc = 0x7109e4; continue; } // 710672: je 0x7109e4
        pc = 0x710678; continue;
      case 0x710678:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0x6d, 16); // 710678: cmp word ptr [esi + 0x198], 0x6d
        if (R.zf) { pc = 0x7109e4; continue; } // 710680: je 0x7109e4
        pc = 0x710686; continue;
      case 0x710686:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710686: mov cl, byte ptr [esi + 0x2b]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 710689: test cl, cl
        if (!R.zf) { pc = 0x7109e4; continue; } // 71068b: jne 0x7109e4
        pc = 0x710691; continue;
      case 0x710691:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710691: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 710697: test cl, cl
        if (!R.zf) { pc = 0x7109e4; continue; } // 710699: jne 0x7109e4
        pc = 0x71069f; continue;
      case 0x71069f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71069f: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7106a5: test al, al
        if (R.zf) { pc = 0x7109e4; continue; } // 7106a7: je 0x7109e4
        pc = 0x7106ad; continue;
      case 0x7106ad:
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 7106ad: fld dword ptr [esi + 0x7d]
        R.ftol(); // 7106b0: call 0x945640
        R.push((R.eax >>> 0)); // 7106b5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7106b6: call 0x90cfc0
        R.push(0x5); // 7106bb: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 7106bd: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7106bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7106c4: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7106c7: cmp edi, eax
        if (R.cLE) { pc = 0x7109e4; continue; } // 7106c9: jle 0x7109e4
        pc = 0x7106cf; continue;
      case 0x7106cf:
        pc = 0x7103e8; continue; // 7106cf: jmp 0x7103e8
      case 0x7106d4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7106d4: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7106da: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7106dc: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7106de: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x710758; continue; } // 7106e2: jle 0x710758
        pc = 0x7106e4; continue;
      case 0x7106e4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7106e4: mov dl, byte ptr [esi + 0x103]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7106ea: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7106ed: mov al, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 7106f3: push edx
        R.edi = (((R.esi + R.ecx * 4 + 0x1ae) | 0)) | 0; // 7106f4: lea edi, [esi + ecx*4 + 0x1ae]
        R.push((R.eax >>> 0)); // 7106fb: push eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7106fc: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 7106fe: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7106ff: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 710705: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71070a: test al, al
        if (R.zf) { pc = 0x710744; continue; } // 71070c: je 0x710744
        pc = 0x71070e; continue;
      case 0x71070e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71070e: mov dl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710714: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 71071a: push 0x384
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 71071f: mov byte ptr [esp + 0x13], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710723: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 710728: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71072d: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 710730: imul ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 710733: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710736: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 710739: cmp ecx, eax
        if (!R.cLE) { pc = 0x710744; continue; } // 71073b: jg 0x710744
        pc = 0x71073d; continue;
      case 0x71073d:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 71073d: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 71073f: call 0x714d40
        pc = 0x710744; continue;
      case 0x710744:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710744: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710748: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 71074e: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 710750: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710752: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x7106e4; continue; } // 710756: jl 0x7106e4
        pc = 0x710758; continue;
      case 0x710758:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x67); // 710758: mov word ptr [esi + 0x198], 0x67
        R.edi = (R.pop()) | 0; // 710761: pop edi
        R.esi = (R.pop()) | 0; // 710762: pop esi
        R.ebx = (R.pop()) | 0; // 710763: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 710764: add esp, 0x14
        return R.ret(0); // 710767: ret 
      case 0x710768:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710768: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71076e: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 710770: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710772: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x7107ec; continue; } // 710776: jle 0x7107ec
        pc = 0x710778; continue;
      case 0x710778:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710778: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71077e: mov dl, byte ptr [esi + 0x102]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710784: movsx eax, al
        R.push((R.ecx >>> 0)); // 710787: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710788: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (((R.esi + R.eax * 4 + 0x1ae) | 0)) | 0; // 71078e: lea edi, [esi + eax*4 + 0x1ae]
        R.push((R.edx >>> 0)); // 710795: push edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 710796: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 710798: push eax
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 710799: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71079e: test al, al
        if (R.zf) { pc = 0x7107d8; continue; } // 7107a0: je 0x7107d8
        pc = 0x7107a2; continue;
      case 0x7107a2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7107a2: mov cl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7107a8: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 7107ae: push 0x384
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7107b3: mov byte ptr [esp + 0x13], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7107b7: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7107bc: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7107c1: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 7107c4: imul edx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 7107c7: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7107ca: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7107cd: cmp edx, eax
        if (!R.cLE) { pc = 0x7107d8; continue; } // 7107cf: jg 0x7107d8
        pc = 0x7107d1; continue;
      case 0x7107d1:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7107d1: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 7107d3: call 0x714d40
        pc = 0x7107d8; continue;
      case 0x7107d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7107d8: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7107dc: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7107e2: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7107e4: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7107e6: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x710778; continue; } // 7107ea: jl 0x710778
        pc = 0x7107ec; continue;
      case 0x7107ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7107ec: mov al, byte ptr [esi + 0x2b]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff1, 16)); // 7107ef: add word ptr [esi + 0x35], -0xf
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7107f4: test al, al
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x67); // 7107f6: mov word ptr [esi + 0x198], 0x67
        if (!R.zf) { pc = 0x710805; continue; } // 7107ff: jne 0x710805
        pc = 0x710801; continue;
      case 0x710801:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, 0x1); // 710801: mov byte ptr [esi + 0x2b], 1
        pc = 0x710805; continue;
      case 0x710805:
        R.push(0x5); // 710805: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710807: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71080c: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 71080f: add eax, 5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 710812: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 710816: fild dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 71081a: pop edi
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 71081b: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 71081e: fstp dword ptr [esi + 0x4d]
        R.esi = (R.pop()) | 0; // 710821: pop esi
        R.ebx = (R.pop()) | 0; // 710822: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 710823: add esp, 0x14
        return R.ret(0); // 710826: ret 
      case 0x710827:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710827: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71082d: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71082f: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710831: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x7108ab; continue; } // 710835: jle 0x7108ab
        pc = 0x710837; continue;
      case 0x710837:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710837: mov cl, byte ptr [esi + 0x102]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71083d: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710840: mov al, byte ptr [esi + 0x103]
        R.edi = (((R.esi + R.edx * 4 + 0x1ae) | 0)) | 0; // 710846: lea edi, [esi + edx*4 + 0x1ae]
        R.push((R.eax >>> 0)); // 71084d: push eax
        R.push((R.ecx >>> 0)); // 71084e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71084f: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 710855: mov edx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 710857: push edx
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 710858: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71085d: test al, al
        if (R.zf) { pc = 0x710897; continue; } // 71085f: je 0x710897
        pc = 0x710861; continue;
      case 0x710861:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710861: mov al, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710867: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 71086d: push 0x384
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710872: mov byte ptr [esp + 0x13], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710876: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 71087b: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710880: movsx ecx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 710883: imul ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 710886: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710889: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 71088c: cmp ecx, eax
        if (!R.cLE) { pc = 0x710897; continue; } // 71088e: jg 0x710897
        pc = 0x710890; continue;
      case 0x710890:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 710890: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 710892: call 0x714d40
        pc = 0x710897; continue;
      case 0x710897:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710897: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71089b: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7108a1: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7108a3: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7108a5: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x710837; continue; } // 7108a9: jl 0x710837
        pc = 0x7108ab; continue;
      case 0x7108ab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7108ab: mov al, byte ptr [esi + 0x2b]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x67); // 7108ae: mov word ptr [esi + 0x198], 0x67
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7108b7: test al, al
        if (!R.zf) { pc = 0x7108bf; continue; } // 7108b9: jne 0x7108bf
        pc = 0x7108bb; continue;
      case 0x7108bb:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, 0x1); // 7108bb: mov byte ptr [esi + 0x2b], 1
        pc = 0x7108bf; continue;
      case 0x7108bf:
        R.push(0x5); // 7108bf: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7108c1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7108c6: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 7108c9: add eax, 5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7108cc: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7108d0: fild dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 7108d4: pop edi
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 7108d5: fadd dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 7108d8: fstp dword ptr [esi + 0x4d]
        R.esi = (R.pop()) | 0; // 7108db: pop esi
        R.ebx = (R.pop()) | 0; // 7108dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7108dd: add esp, 0x14
        return R.ret(0); // 7108e0: ret 
      case 0x7108e1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7108e1: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7108e7: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7108e9: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7108eb: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x710965; continue; } // 7108ef: jle 0x710965
        pc = 0x7108f1; continue;
      case 0x7108f1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7108f1: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7108f7: mov dl, byte ptr [esi + 0x102]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7108fd: movsx eax, al
        R.push((R.ecx >>> 0)); // 710900: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710901: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (((R.esi + R.eax * 4 + 0x1ae) | 0)) | 0; // 710907: lea edi, [esi + eax*4 + 0x1ae]
        R.push((R.edx >>> 0)); // 71090e: push edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 71090f: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 710911: push eax
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 710912: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710917: test al, al
        if (R.zf) { pc = 0x710951; continue; } // 710919: je 0x710951
        pc = 0x71091b; continue;
      case 0x71091b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71091b: mov cl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710921: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 710927: push 0x384
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 71092c: mov byte ptr [esp + 0x13], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710930: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 710935: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71093a: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 71093d: imul edx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 710940: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710943: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 710946: cmp edx, eax
        if (!R.cLE) { pc = 0x710951; continue; } // 710948: jg 0x710951
        pc = 0x71094a; continue;
      case 0x71094a:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 71094a: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 71094c: call 0x714d40
        pc = 0x710951; continue;
      case 0x710951:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710951: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710955: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 71095b: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 71095d: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71095f: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x7108f1; continue; } // 710963: jl 0x7108f1
        pc = 0x710965; continue;
      case 0x710965:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x67); // 710965: mov word ptr [esi + 0x198], 0x67
        R.edi = (R.pop()) | 0; // 71096e: pop edi
        R.esi = (R.pop()) | 0; // 71096f: pop esi
        R.ebx = (R.pop()) | 0; // 710970: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 710971: add esp, 0x14
        return R.ret(0); // 710974: ret 
      case 0x710975:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710975: mov edi, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71097b: mov al, byte ptr [esi + 0x27]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71097e: xor edx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710980: mov cl, byte ptr [edi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710986: test al, al
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710988: movsx ebx, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71098b: sete dl
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 71098e: cmp ebx, edx
        if (R.zf) { pc = 0x7109dd; continue; } // 710990: je 0x7109dd
        pc = 0x710992; continue;
      case 0x710992:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 710992: cmp al, cl
        if (R.zf) { pc = 0x7109cd; continue; } // 710994: je 0x7109cd
        pc = 0x710996; continue;
      case 0x710996:
        R.ecx = (R.m.u32(((R.edi + 0xf57a) | 0) >>> 0)) | 0; // 710996: mov ecx, dword ptr [edi + 0xf57a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71099c: test ecx, ecx
        if (R.zf) { pc = 0x7109a5; continue; } // 71099e: je 0x7109a5
        pc = 0x7109a0; continue;
      case 0x7109a0:
        R.sub(R.m.u8(((R.ecx + 0x27) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7109a0: cmp byte ptr [ecx + 0x27], al
        if (R.zf) { pc = 0x7109cd; continue; } // 7109a3: je 0x7109cd
        pc = 0x7109a5; continue;
      case 0x7109a5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7109a5: mov cl, byte ptr [edi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7109ab: mov dl, byte ptr [edi + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7109b1: test al, al
        R.push((R.ecx >>> 0)); // 7109b3: push ecx
        R.push((R.edx >>> 0)); // 7109b4: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7109b5: sete al
        R.push((R.eax >>> 0)); // 7109b8: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7109b9: mov ecx, edi
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 7109bb: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7109c0: test al, al
        if (R.zf) { pc = 0x7109dd; continue; } // 7109c2: je 0x7109dd
        pc = 0x7109c4; continue;
      case 0x7109c4:
        R.sub(R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0), 0xff, 8); // 7109c4: cmp byte ptr [edi + 0x8ea9], 0xff
        if (R.zf) { pc = 0x7109dd; continue; } // 7109cb: je 0x7109dd
        pc = 0x7109cd; continue;
      case 0x7109cd:
        R.push(0x1); // 7109cd: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 7109cf: mov ecx, esi
        R.call(0x713fc0, { n: 1, thisEcx: true, calleeClean: true }); // 7109d1: call 0x713fc0
        R.edi = (R.pop()) | 0; // 7109d6: pop edi
        R.esi = (R.pop()) | 0; // 7109d7: pop esi
        R.ebx = (R.pop()) | 0; // 7109d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7109d9: add esp, 0x14
        return R.ret(0); // 7109dc: ret 
      case 0x7109dd:
        R.ecx = ((R.esi >>> 0)) | 0; // 7109dd: mov ecx, esi
        R.call(0x714d40, { n: 5, thisEcx: true, calleeClean: false }); // 7109df: call 0x714d40
        pc = 0x7109e4; continue;
      case 0x7109e4:
        R.edi = (R.pop()) | 0; // 7109e4: pop edi
        R.esi = (R.pop()) | 0; // 7109e5: pop esi
        R.ebx = (R.pop()) | 0; // 7109e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7109e7: add esp, 0x14
        return R.ret(0); // 7109ea: ret 
      default: throw new Error(`f_7103e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
