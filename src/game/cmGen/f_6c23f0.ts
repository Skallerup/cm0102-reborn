// 0x6c23f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c23f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c23f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c23f0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6c23f0: sub esp, 0xc
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c23f3: movsx edx, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6c23f8: push ebx
        R.push((R.esi >>> 0)); // 6c23f9: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c23fa: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c2401: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2402: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6c2404: mov dword ptr [esp + 0x10], 0
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c240c: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c240f: sub eax, edx
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xff); // 6c2411: mov byte ptr [esp + 0xf], 0xff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c2416: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2418: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c241b: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c2422; continue;
      case 0x6c2422:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2422: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2425: test al, al
        if (R.cL) { pc = 0x6c2713; continue; } // 6c2427: jl 0x6c2713
        pc = 0x6c242d; continue;
      case 0x6c242d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c242d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c242f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c2434: test al, 1
        if (!R.zf) { pc = 0x6c2713; continue; } // 6c2436: jne 0x6c2713
        pc = 0x6c243c; continue;
      case 0x6c243c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c243c: test al, 2
        if (R.zf) { pc = 0x6c244d; continue; } // 6c243e: je 0x6c244d
        pc = 0x6c2440; continue;
      case 0x6c2440:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3e19999a); // 6c2440: mov dword ptr [esp + 0x1c], 0x3e19999a
        pc = 0x6c251f; continue; // 6c2448: jmp 0x6c251f
      case 0x6c244d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c244d: test al, 4
        if (R.zf) { pc = 0x6c245e; continue; } // 6c244f: je 0x6c245e
        pc = 0x6c2451; continue;
      case 0x6c2451:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3e4ccccd); // 6c2451: mov dword ptr [esp + 0x1c], 0x3e4ccccd
        pc = 0x6c251f; continue; // 6c2459: jmp 0x6c251f
      case 0x6c245e:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c245e: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8, 32)) | 0; // 6c2460: and ecx, 8
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2463: test cx, cx
        if (R.zf) { pc = 0x6c2498; continue; } // 6c2466: je 0x6c2498
        pc = 0x6c2468; continue;
      case 0x6c2468:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6c2468: test al, 0x80
        if (!R.zf) { pc = 0x6c2479; continue; } // 6c246a: jne 0x6c2479
        pc = 0x6c246c; continue;
      case 0x6c246c:
        R.edx = ((R.eax >>> 0)) | 0; // 6c246c: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 6c246e: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c2474: test dx, dx
        if (R.zf) { pc = 0x6c2486; continue; } // 6c2477: je 0x6c2486
        pc = 0x6c2479; continue;
      case 0x6c2479:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f000000); // 6c2479: mov dword ptr [esp + 0x1c], 0x3f000000
        pc = 0x6c251f; continue; // 6c2481: jmp 0x6c251f
      case 0x6c2486:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2486: test cx, cx
        if (R.zf) { pc = 0x6c2498; continue; } // 6c2489: je 0x6c2498
        pc = 0x6c248b; continue;
      case 0x6c248b:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3e99999a); // 6c248b: mov dword ptr [esp + 0x1c], 0x3e99999a
        pc = 0x6c251f; continue; // 6c2493: jmp 0x6c251f
      case 0x6c2498:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c2498: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x10, 32)) | 0; // 6c249a: and ecx, 0x10
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c249d: test cx, cx
        if (R.zf) { pc = 0x6c24cc; continue; } // 6c24a0: je 0x6c24cc
        pc = 0x6c24a2; continue;
      case 0x6c24a2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6c24a2: test al, 0x80
        if (!R.zf) { pc = 0x6c24b3; continue; } // 6c24a4: jne 0x6c24b3
        pc = 0x6c24a6; continue;
      case 0x6c24a6:
        R.edx = ((R.eax >>> 0)) | 0; // 6c24a6: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 6c24a8: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c24ae: test dx, dx
        if (R.zf) { pc = 0x6c24bd; continue; } // 6c24b1: je 0x6c24bd
        pc = 0x6c24b3; continue;
      case 0x6c24b3:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f266666); // 6c24b3: mov dword ptr [esp + 0x1c], 0x3f266666
        pc = 0x6c251f; continue; // 6c24bb: jmp 0x6c251f
      case 0x6c24bd:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c24bd: test cx, cx
        if (R.zf) { pc = 0x6c24cc; continue; } // 6c24c0: je 0x6c24cc
        pc = 0x6c24c2; continue;
      case 0x6c24c2:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f4ccccd); // 6c24c2: mov dword ptr [esp + 0x1c], 0x3f4ccccd
        pc = 0x6c251f; continue; // 6c24ca: jmp 0x6c251f
      case 0x6c24cc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c24cc: test al, 0x20
        if (R.zf) { pc = 0x6c24da; continue; } // 6c24ce: je 0x6c24da
        pc = 0x6c24d0; continue;
      case 0x6c24d0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f866666); // 6c24d0: mov dword ptr [esp + 0x1c], 0x3f866666
        pc = 0x6c251f; continue; // 6c24d8: jmp 0x6c251f
      case 0x6c24da:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c24da: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x40, 32)) | 0; // 6c24dc: and ecx, 0x40
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c24df: test cx, cx
        if (R.zf) { pc = 0x6c251f; continue; } // 6c24e2: je 0x6c251f
        pc = 0x6c24e4; continue;
      case 0x6c24e4:
        R.edx = ((R.eax >>> 0)) | 0; // 6c24e4: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6c24e6: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c24ec: test dx, dx
        if (!R.zf) { pc = 0x6c2508; continue; } // 6c24ef: jne 0x6c2508
        pc = 0x6c24f1; continue;
      case 0x6c24f1:
        R.edx = ((R.eax >>> 0)) | 0; // 6c24f1: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 6c24f3: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c24f9: test dx, dx
        if (!R.zf) { pc = 0x6c2508; continue; } // 6c24fc: jne 0x6c2508
        pc = 0x6c24fe; continue;
      case 0x6c24fe:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6c24fe: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c2503: test ax, ax
        if (R.zf) { pc = 0x6c2512; continue; } // 6c2506: je 0x6c2512
        pc = 0x6c2508; continue;
      case 0x6c2508:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f733333); // 6c2508: mov dword ptr [esp + 0x1c], 0x3f733333
        pc = 0x6c251f; continue; // 6c2510: jmp 0x6c251f
      case 0x6c2512:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2512: test cx, cx
        if (R.zf) { pc = 0x6c251f; continue; } // 6c2515: je 0x6c251f
        pc = 0x6c2517; continue;
      case 0x6c2517:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f59999a); // 6c2517: mov dword ptr [esp + 0x1c], 0x3f59999a
        pc = 0x6c251f; continue;
      case 0x6c251f:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c251f: mov ecx, dword ptr [esi + 0x6d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c2522: test ecx, ecx
        if (R.zf) { pc = 0x6c2659; continue; } // 6c2524: je 0x6c2659
        pc = 0x6c252a; continue;
      case 0x6c252a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c252a: mov ax, word ptr [ecx + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 6c252e: cmp ax, 0x8c
        if (R.cLE) { pc = 0x6c2540; continue; } // 6c2532: jle 0x6c2540
        pc = 0x6c2534; continue;
      case 0x6c2534:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2534: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.399999976158142; // 6c2538: fmul dword ptr [0x96d3d4]
        pc = 0x6c2567; continue; // 6c253e: jmp 0x6c2567
      case 0x6c2540:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3c, 16); // 6c2540: cmp ax, 0x3c
        if (!R.cL) { pc = 0x6c2552; continue; } // 6c2544: jge 0x6c2552
        pc = 0x6c2546; continue;
      case 0x6c2546:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2546: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.6000000238418579; // 6c254a: fmul dword ptr [0x96d3d0]
        pc = 0x6c2567; continue; // 6c2550: jmp 0x6c2567
      case 0x6c2552:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c2552: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c2555: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c2559: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.01; // 6c255d: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6c2563: fmul dword ptr [esp + 0x1c]
        pc = 0x6c2567; continue;
      case 0x6c2567:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2567: mov al, byte ptr [ecx + 0x37]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c256a: fstp dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c256e: cmp al, 0xf
        if (R.cLE) { pc = 0x6c257e; continue; } // 6c2570: jle 0x6c257e
        pc = 0x6c2572; continue;
      case 0x6c2572:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2572: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c2576: fmul dword ptr [0x96a33c]
        pc = 0x6c259c; continue; // 6c257c: jmp 0x6c259c
      case 0x6c257e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c257e: cmp al, 6
        if (!R.cL) { pc = 0x6c258e; continue; } // 6c2580: jge 0x6c258e
        pc = 0x6c2582; continue;
      case 0x6c2582:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2582: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.800000011920929; // 6c2586: fmul dword ptr [0x96d38c]
        pc = 0x6c259c; continue; // 6c258c: jmp 0x6c259c
      case 0x6c258e:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c258e: cmp al, 0xa
        if (!R.cL) { pc = 0x6c25a0; continue; } // 6c2590: jge 0x6c25a0
        pc = 0x6c2592; continue;
      case 0x6c2592:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2592: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c2596: fmul dword ptr [0x96b014]
        pc = 0x6c259c; continue;
      case 0x6c259c:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c259c: fstp dword ptr [esp + 0x1c]
        pc = 0x6c25a0; continue;
      case 0x6c25a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25a0: mov al, byte ptr [ecx + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c25a3: cmp al, 0xf
        if (R.cLE) { pc = 0x6c25b3; continue; } // 6c25a5: jle 0x6c25b3
        pc = 0x6c25a7; continue;
      case 0x6c25a7:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c25a7: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c25ab: fmul dword ptr [0x96a33c]
        pc = 0x6c25d1; continue; // 6c25b1: jmp 0x6c25d1
      case 0x6c25b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c25b3: cmp al, 6
        if (!R.cL) { pc = 0x6c25c3; continue; } // 6c25b5: jge 0x6c25c3
        pc = 0x6c25b7; continue;
      case 0x6c25b7:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c25b7: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.800000011920929; // 6c25bb: fmul dword ptr [0x96d38c]
        pc = 0x6c25d1; continue; // 6c25c1: jmp 0x6c25d1
      case 0x6c25c3:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c25c3: cmp al, 0xa
        if (!R.cL) { pc = 0x6c25d5; continue; } // 6c25c5: jge 0x6c25d5
        pc = 0x6c25c7; continue;
      case 0x6c25c7:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c25c7: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c25cb: fmul dword ptr [0x96b014]
        pc = 0x6c25d1; continue;
      case 0x6c25d1:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c25d1: fstp dword ptr [esp + 0x1c]
        pc = 0x6c25d5; continue;
      case 0x6c25d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25d5: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c25d9: test al, al
        if (!R.zf) { pc = 0x6c2631; continue; } // 6c25db: jne 0x6c2631
        pc = 0x6c25dd; continue;
      case 0x6c25dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25dd: mov al, byte ptr [ecx + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25e0: mov dl, byte ptr [ecx + 0x36]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c25e3: add al, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25e5: mov dl, byte ptr [ecx + 0x26]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c25e8: add al, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c25ea: mov dl, byte ptr [ecx + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c25ed: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x4b, 8); // 6c25ef: cmp al, 0x4b
        if (R.cLE) { pc = 0x6c25ff; continue; } // 6c25f1: jle 0x6c25ff
        pc = 0x6c25f3; continue;
      case 0x6c25f3:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c25f3: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.25; // 6c25f7: fmul dword ptr [0x96b010]
        pc = 0x6c262d; continue; // 6c25fd: jmp 0x6c262d
      case 0x6c25ff:
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 6c25ff: cmp al, 0x3c
        if (R.cLE) { pc = 0x6c260f; continue; } // 6c2601: jle 0x6c260f
        pc = 0x6c2603; continue;
      case 0x6c2603:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2603: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c2607: fmul dword ptr [0x96d3b8]
        pc = 0x6c262d; continue; // 6c260d: jmp 0x6c262d
      case 0x6c260f:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6c260f: cmp al, 0x19
        if (!R.cL) { pc = 0x6c261f; continue; } // 6c2611: jge 0x6c261f
        pc = 0x6c2613; continue;
      case 0x6c2613:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2613: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 6c2617: fmul qword ptr [0x969040]
        pc = 0x6c262d; continue; // 6c261d: jmp 0x6c262d
      case 0x6c261f:
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 6c261f: cmp al, 0x28
        if (!R.cL) { pc = 0x6c2631; continue; } // 6c2621: jge 0x6c2631
        pc = 0x6c2623; continue;
      case 0x6c2623:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c2623: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c2627: fmul dword ptr [0x96b014]
        pc = 0x6c262d; continue;
      case 0x6c262d:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c262d: fstp dword ptr [esp + 0x1c]
        pc = 0x6c2631; continue;
      case 0x6c2631:
        R.ecx = (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2631: movsx ecx, byte ptr [ecx + 0x21]
        R.push((R.ecx >>> 0)); // 6c2635: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2636: call 0x90cfc0
        R.push(0x14); // 6c263b: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 6c263d: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c263f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2644: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c2647: cmp edi, eax
        if (!R.cL) { pc = 0x6c2659; continue; } // 6c2649: jge 0x6c2659
        pc = 0x6c264b; continue;
      case 0x6c264b:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6c264b: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 6c264f: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2655: fstp dword ptr [esp + 0x1c]
        pc = 0x6c2659; continue;
      case 0x6c2659:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2659: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c265d: test al, al
        if (R.zf) { pc = 0x6c2691; continue; } // 6c265f: je 0x6c2691
        pc = 0x6c2661; continue;
      case 0x6c2661:
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 6c2661: fld dword ptr [esi + 0xa1]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0x99) | 0)); // 6c2667: fsub dword ptr [esi + 0x99]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0xad) | 0)); // 6c266d: fsub dword ptr [esi + 0xad]
        R.st[0] = R.st[0] + 50.0; // 6c2673: fadd dword ptr [0x969560]
        R.ftol(); // 6c2679: call 0x945640
        R.push((R.eax >>> 0)); // 6c267e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c267f: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c2684: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2688: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c268b: fild dword ptr [esp + 0x14]
        pc = 0x6c26f5; continue; // 6c268f: jmp 0x6c26f5
      case 0x6c2691:
        R.push(0x5); // 6c2691: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2693: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2698: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c269b: test eax, eax
        if (R.zf) { pc = 0x6c26cf; continue; } // 6c269d: je 0x6c26cf
        pc = 0x6c269f; continue;
      case 0x6c269f:
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6c269f: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xc5) | 0)); // 6c26a5: fadd dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x8d) | 0)); // 6c26ab: fadd dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] + 5.0; // 6c26b1: fadd dword ptr [0x968990]
        R.ftol(); // 6c26b7: call 0x945640
        R.push((R.eax >>> 0)); // 6c26bc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c26bd: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c26c2: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c26c6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c26c9: fild dword ptr [esp + 0x14]
        pc = 0x6c26f1; continue; // 6c26cd: jmp 0x6c26f1
      case 0x6c26cf:
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6c26cf: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] + 5.0; // 6c26d5: fadd dword ptr [0x968990]
        R.ftol(); // 6c26db: call 0x945640
        R.push((R.eax >>> 0)); // 6c26e0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c26e1: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6c26e6: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c26ea: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c26ed: fild dword ptr [esp + 0x14]
        pc = 0x6c26f1; continue;
      case 0x6c26f1:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6c26f1: fmul dword ptr [esp + 0x1c]
        pc = 0x6c26f5; continue;
      case 0x6c26f5:
        R.sub(R.m.u8(((R.esp + 0xf) | 0) >>> 0), 0xff, 8); // 6c26f5: cmp byte ptr [esp + 0xf], 0xff
        if (R.zf) { pc = 0x6c2707; continue; } // 6c26fa: je 0x6c2707
        pc = 0x6c26fc; continue;
      case 0x6c26fc:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c26fc: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c2700: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c2702: test ah, 0x41
        if (!R.zf) { pc = 0x6c2711; continue; } // 6c2705: jne 0x6c2711
        pc = 0x6c2707; continue;
      case 0x6c2707:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2707: fstp dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c270b: mov byte ptr [esp + 0xf], bl
        pc = 0x6c2713; continue; // 6c270f: jmp 0x6c2713
      case 0x6c2711:
        R.fpop(); // 6c2711: fstp st(0)
        pc = 0x6c2713; continue;
      case 0x6c2713:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c2713: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c2715: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c271b: cmp bl, 0x14
        if (R.cL) { pc = 0x6c2422; continue; } // 6c271e: jl 0x6c2422
        pc = 0x6c2724; continue;
      case 0x6c2724:
        R.push(0x5); // 6c2724: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2726: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c272b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c272e: test eax, eax
        R.edi = (R.pop()) | 0; // 6c2730: pop edi
        R.esi = (R.pop()) | 0; // 6c2731: pop esi
        R.ebx = (R.pop()) | 0; // 6c2732: pop ebx
        if (R.zf) { pc = 0x6c273f; continue; } // 6c2733: je 0x6c273f
        pc = 0x6c2735; continue;
      case 0x6c2735:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2735: mov al, byte ptr [esp + 3]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c2739: add esp, 0xc
        return R.ret(2); // 6c273c: ret 8
      case 0x6c273f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6c273f: or al, 0xff
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c2741: add esp, 0xc
        return R.ret(2); // 6c2744: ret 8
      default: throw new Error(`f_6c23f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
