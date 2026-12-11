// 0x5c2460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 456770=2tc, 54c770=2tc, 54c8e0=2tc, 54cab0=2tc, 5c27a0=0t, 5c2ae0=0t, 5c5820=3tc, 5c5f40=2tc, 5c8260=2tc, 5cbb00=0t, 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c2460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c2460;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c2460:
        R.eax = (0) | 0; // 5c2460: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5c2466: push -1
        R.push(0x959dc8); // 5c2468: push 0x959dc8
        R.push((R.eax >>> 0)); // 5c246d: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c246e: mov eax, dword ptr [esp + 0x14]
        /* fs */ // 5c2472: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5c2479: sub esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c247c: test eax, eax
        R.push((R.ebx >>> 0)); // 5c247e: push ebx
        R.push((R.ebp >>> 0)); // 5c247f: push ebp
        R.push((R.esi >>> 0)); // 5c2480: push esi
        R.push((R.edi >>> 0)); // 5c2481: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5c2482: mov edi, ecx
        if (R.zf) { pc = 0x5c2785; continue; } // 5c2484: je 0x5c2785
        pc = 0x5c248a; continue;
      case 0x5c248a:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c248a: mov ebp, dword ptr [esp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c248e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34ea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2490: mov cx, word ptr [edi + 0x34ea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2497: mov ax, word ptr [ebp]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c249b: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5c249e: cmp edx, ecx
        if (R.zf) { pc = 0x5c24b6; continue; } // 5c24a0: je 0x5c24b6
        pc = 0x5c24a2; continue;
      case 0x5c24a2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c24a2: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c24a4: mov cx, word ptr [edi + 0x34e8]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c24ab: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5c24ae: cmp edx, ecx
        if (!R.zf) { pc = 0x5c2573; continue; } // 5c24b0: jne 0x5c2573
        pc = 0x5c24b6; continue;
      case 0x5c24b6:
        R.esi = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 5c24b6: mov esi, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 5c24bc: mov eax, dword ptr [0xdd6ecc]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c24c1: lea ecx, [esp + 0x18]
        R.push(0x8); // 5c24c5: push 8
        R.push((R.ecx >>> 0)); // 5c24c7: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c24c8: mov ecx, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c24ca: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c24ce: mov dword ptr [esp + 0x1c], eax
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5c24d2: call 0x54c770
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c24d7: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c24db: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c24e0: cmp dx, cx
        if (!R.cBE) { pc = 0x5c2785; continue; } // 5c24e3: ja 0x5c2785
        pc = 0x5c24e9; continue;
      case 0x5c24e9:
        if (R.cf) { pc = 0x5c24fd; continue; } // 5c24e9: jb 0x5c24fd
        pc = 0x5c24eb; continue;
      case 0x5c24eb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c24eb: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c24ed: cmp si, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c24f0: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c24f3: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c24f5: test eax, eax
        if (!R.zf) { pc = 0x5c2785; continue; } // 5c24f7: jne 0x5c2785
        pc = 0x5c24fd; continue;
      case 0x5c24fd:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5c24fd: lea eax, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 5c2501: push ebp
        R.push((R.eax >>> 0)); // 5c2502: push eax
        R.ecx = (((R.edi + 0xa7) | 0)) | 0; // 5c2503: lea ecx, [edi + 0xa7]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c2509: call 0x417c10
        R.ecx = ((R.edi >>> 0)) | 0; // 5c250e: mov ecx, edi
        R.call(0x5c27a0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2510: call 0x5c27a0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c2515: lea ecx, [esp + 0x10]
        R.push(0x34); // 5c2519: push 0x34
        R.push((R.ecx >>> 0)); // 5c251b: push ecx
        R.ecx = (0xae2c90) | 0; // 5c251c: mov ecx, 0xae2c90
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5c2521: call 0x54cab0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 5c2526: mov dword ptr [esp + 0x30], 0
        R.esi = (((R.edi + 0xb1) | 0)) | 0; // 5c252e: lea esi, [edi + 0xb1]
        R.ebx = (0x7f) | 0; // 5c2534: mov ebx, 0x7f
        pc = 0x5c2539; continue;
      case 0x5c2539:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 5c2539: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x5c2565; continue; } // 5c253c: je 0x5c2565
        pc = 0x5c253e; continue;
      case 0x5c253e:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c253e: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c2542: mov eax, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 5c2546: push edx
        R.push((R.eax >>> 0)); // 5c2547: push eax
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 5c2548: lea ecx, [esi + 4]
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 5c254b: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2550: test eax, eax
        if (R.zf) { pc = 0x5c2565; continue; } // 5c2552: je 0x5c2565
        pc = 0x5c2554; continue;
      case 0x5c2554:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5c2554: mov eax, dword ptr [esi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2557: test eax, eax
        if (R.zf) { pc = 0x5c2565; continue; } // 5c2559: je 0x5c2565
        pc = 0x5c255b; continue;
      case 0x5c255b:
        R.push(0x0); // 5c255b: push 0
        R.push((R.esi >>> 0)); // 5c255d: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5c255e: mov ecx, edi
        R.call(0x5c8260, { n: 2, thisEcx: true, calleeClean: true }); // 5c2560: call 0x5c8260
        pc = 0x5c2565; continue;
      case 0x5c2565:
        R.esi = (R.add((R.esi >>> 0), 0x69, 32)) | 0; // 5c2565: add esi, 0x69
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5c2568: dec ebx
        if (!R.zf) { pc = 0x5c2539; continue; } // 5c2569: jne 0x5c2539
        pc = 0x5c256b; continue;
      case 0x5c256b:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0xffffffff); // 5c256b: mov dword ptr [esp + 0x30], 0xffffffff
        pc = 0x5c2573; continue;
      case 0x5c2573:
        R.ecx = ((R.edi >>> 0)) | 0; // 5c2573: mov ecx, edi
        R.call(0x5c2ae0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2575: call 0x5c2ae0
        R.ecx = ((R.edi >>> 0)) | 0; // 5c257a: mov ecx, edi
        R.call(0x5cbb00, { n: 0, thisEcx: true, calleeClean: false }); // 5c257c: call 0x5cbb00
        R.eax = (R.m.u32(((R.edi + 0x34d0) | 0) >>> 0)) | 0; // 5c2581: mov eax, dword ptr [edi + 0x34d0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2587: test eax, eax
        if (R.zf) { pc = 0x5c25d4; continue; } // 5c2589: je 0x5c25d4
        pc = 0x5c258b; continue;
      case 0x5c258b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c258b: mov cx, word ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c258e: mov edx, dword ptr [eax + 2]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5c2591: test cx, cx
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c2594: mov dword ptr [eax + 0xa], edx
        if (R.cLE) { pc = 0x5c25d4; continue; } // 5c2597: jle 0x5c25d4
        pc = 0x5c2599; continue;
      case 0x5c2599:
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c2599: movsx ebx, cx
        pc = 0x5c259c; continue;
      case 0x5c259c:
        R.ecx = (R.m.u32(((R.edi + 0x34d0) | 0) >>> 0)) | 0; // 5c259c: mov ecx, dword ptr [edi + 0x34d0]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c25a2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c25a7: test eax, eax
        if (R.zf) { pc = 0x5c25c5; continue; } // 5c25a9: je 0x5c25c5
        pc = 0x5c25ab; continue;
      case 0x5c25ab:
        R.ecx = (R.m.u32(((R.edi + 0x34d0) | 0) >>> 0)) | 0; // 5c25ab: mov ecx, dword ptr [edi + 0x34d0]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c25b1: mov esi, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5c25b3: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c25b4: call 0x68d1f0
        R.push(0x0); // 5c25b9: push 0
        R.push(0x1); // 5c25bb: push 1
        R.push((R.esi >>> 0)); // 5c25bd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5c25be: mov ecx, edi
        R.call(0x5c5820, { n: 3, thisEcx: true, calleeClean: true }); // 5c25c0: call 0x5c5820
        pc = 0x5c25c5; continue;
      case 0x5c25c5:
        R.eax = (R.m.u32(((R.edi + 0x34d0) | 0) >>> 0)) | 0; // 5c25c5: mov eax, dword ptr [edi + 0x34d0]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5c25cb: dec ebx
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c25cc: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c25cf: mov dword ptr [eax + 0xa], ecx
        if (!R.zf) { pc = 0x5c259c; continue; } // 5c25d2: jne 0x5c259c
        pc = 0x5c25d4; continue;
      case 0x5c25d4:
        R.eax = (R.m.u32(((R.edi + 0x34d4) | 0) >>> 0)) | 0; // 5c25d4: mov eax, dword ptr [edi + 0x34d4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c25da: test eax, eax
        if (R.zf) { pc = 0x5c260e; continue; } // 5c25dc: je 0x5c260e
        pc = 0x5c25de; continue;
      case 0x5c25de:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c25de: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c25e1: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x34d4) | 0) >>> 0)) | 0; // 5c25e4: mov ecx, dword ptr [edi + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c25ea: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c25ef: test eax, eax
        if (R.zf) { pc = 0x5c260e; continue; } // 5c25f1: je 0x5c260e
        pc = 0x5c25f3; continue;
      case 0x5c25f3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c25f3: mov eax, dword ptr [eax]
        R.push(0x0); // 5c25f5: push 0
        R.push((R.eax >>> 0)); // 5c25f7: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5c25f8: mov ecx, edi
        R.call(0x5c5f40, { n: 2, thisEcx: true, calleeClean: true }); // 5c25fa: call 0x5c5f40
        R.ecx = (R.m.u32(((R.edi + 0x34d4) | 0) >>> 0)) | 0; // 5c25ff: mov ecx, dword ptr [edi + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2605: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c260a: test eax, eax
        if (!R.zf) { pc = 0x5c25f3; continue; } // 5c260c: jne 0x5c25f3
        pc = 0x5c260e; continue;
      case 0x5c260e:
        R.eax = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c260e: mov eax, dword ptr [edi + 0x34c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2614: test eax, eax
        if (R.zf) { pc = 0x5c2690; continue; } // 5c2616: je 0x5c2690
        pc = 0x5c2618; continue;
      case 0x5c2618:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c2618: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c261b: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c261e: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2624: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c2629: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c262b: test esi, esi
        if (R.zf) { pc = 0x5c2690; continue; } // 5c262d: je 0x5c2690
        pc = 0x5c262f; continue;
      case 0x5c262f:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c262f: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2632: test eax, eax
        if (R.zf) { pc = 0x5c263d; continue; } // 5c2634: je 0x5c263d
        pc = 0x5c2636; continue;
      case 0x5c2636:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c2636: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2639: test eax, eax
        if (!R.zf) { pc = 0x5c2649; continue; } // 5c263b: jne 0x5c2649
        pc = 0x5c263d; continue;
      case 0x5c263d:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c263d: mov ecx, dword ptr [edi + 0x34c8]
        R.push((R.esi >>> 0)); // 5c2643: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c2644: call 0x68d1f0
        pc = 0x5c2649; continue;
      case 0x5c2649:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c2649: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c264c: mov edx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c264f: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c2653: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c2657: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c265b: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c2660: cmp dx, ax
        if (!R.cBE) { pc = 0x5c2673; continue; } // 5c2663: ja 0x5c2673
        pc = 0x5c2665; continue;
      case 0x5c2665:
        if (R.cf) { pc = 0x5c267f; continue; } // 5c2665: jb 0x5c267f
        pc = 0x5c2667; continue;
      case 0x5c2667:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c2667: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5c2669: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c266c: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c266f: test eax, eax
        if (R.zf) { pc = 0x5c267f; continue; } // 5c2671: je 0x5c267f
        pc = 0x5c2673; continue;
      case 0x5c2673:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c2673: mov ecx, dword ptr [edi + 0x34c8]
        R.push((R.esi >>> 0)); // 5c2679: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c267a: call 0x68d1f0
        pc = 0x5c267f; continue;
      case 0x5c267f:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c267f: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2685: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c268a: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c268c: test esi, esi
        if (!R.zf) { pc = 0x5c262f; continue; } // 5c268e: jne 0x5c262f
        pc = 0x5c2690; continue;
      case 0x5c2690:
        R.ebx = (((R.edi + 0xb1) | 0)) | 0; // 5c2690: lea ebx, [edi + 0xb1]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x7f); // 5c2696: mov dword ptr [esp + 0x3c], 0x7f
        pc = 0x5c269e; continue;
      case 0x5c269e:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 5c269e: cmp dword ptr [ebx], 0
        if (R.zf) { pc = 0x5c26ef; continue; } // 5c26a1: je 0x5c26ef
        pc = 0x5c26a3; continue;
      case 0x5c26a3:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 5c26a3: mov eax, dword ptr [ebx + 0x65]
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 5c26a6: lea ecx, [ebx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c26a9: test eax, eax
        if (!R.zf) { pc = 0x5c26ef; continue; } // 5c26ab: jne 0x5c26ef
        pc = 0x5c26ad; continue;
      case 0x5c26ad:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c26ad: mov esi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c26b0: mov eax, dword ptr [ebp + 4]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5c26b3: lea edx, [esp + 0x18]
        R.push(0x2); // 5c26b7: push 2
        R.push((R.edx >>> 0)); // 5c26b9: push edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c26ba: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c26be: mov dword ptr [esp + 0x1c], eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c26c2: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c26c7: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c26cb: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c26d0: cmp dx, cx
        if (!R.cBE) { pc = 0x5c26e5; continue; } // 5c26d3: ja 0x5c26e5
        pc = 0x5c26d5; continue;
      case 0x5c26d5:
        if (R.cf) { pc = 0x5c26ef; continue; } // 5c26d5: jb 0x5c26ef
        pc = 0x5c26d7; continue;
      case 0x5c26d7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c26d7: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c26d9: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c26dc: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5c26df: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c26e1: test eax, eax
        if (R.zf) { pc = 0x5c26ef; continue; } // 5c26e3: je 0x5c26ef
        pc = 0x5c26e5; continue;
      case 0x5c26e5:
        R.push(0x0); // 5c26e5: push 0
        R.push((R.ebx >>> 0)); // 5c26e7: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 5c26e8: mov ecx, edi
        R.call(0x5c8260, { n: 2, thisEcx: true, calleeClean: true }); // 5c26ea: call 0x5c8260
        pc = 0x5c26ef; continue;
      case 0x5c26ef:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c26ef: mov eax, dword ptr [esp + 0x3c]
        R.ebx = (R.add((R.ebx >>> 0), 0x69, 32)) | 0; // 5c26f3: add ebx, 0x69
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c26f6: dec eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5c26f7: mov dword ptr [esp + 0x3c], eax
        if (!R.zf) { pc = 0x5c269e; continue; } // 5c26fb: jne 0x5c269e
        pc = 0x5c26fd; continue;
      case 0x5c26fd:
        R.eax = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c26fd: mov eax, dword ptr [edi + 0x34cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2703: test eax, eax
        if (R.zf) { pc = 0x5c2785; continue; } // 5c2705: je 0x5c2785
        pc = 0x5c2707; continue;
      case 0x5c2707:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c2707: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c270a: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c270d: mov ecx, dword ptr [edi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2713: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2718: test eax, eax
        if (R.zf) { pc = 0x5c2785; continue; } // 5c271a: je 0x5c2785
        pc = 0x5c271c; continue;
      case 0x5c271c:
        R.esi = (((R.eax + 0x15) | 0)) | 0; // 5c271c: lea esi, [eax + 0x15]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xa); // 5c271f: mov dword ptr [esp + 0x3c], 0xa
        pc = 0x5c2727; continue;
      case 0x5c2727:
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c2727: mov ebx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c272a: mov eax, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c272d: lea ecx, [esp + 0x20]
        R.push(0x2); // 5c2731: push 2
        R.push((R.ecx >>> 0)); // 5c2733: push ecx
        R.ecx = (((R.esi + -0xc) | 0)) | 0; // 5c2734: lea ecx, [esi - 0xc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 5c2737: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c273b: mov dword ptr [esp + 0x1c], eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c273f: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2744: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2748: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c274d: cmp dx, cx
        if (!R.cBE) { pc = 0x5c2762; continue; } // 5c2750: ja 0x5c2762
        pc = 0x5c2752; continue;
      case 0x5c2752:
        if (R.cf) { pc = 0x5c2768; continue; } // 5c2752: jb 0x5c2768
        pc = 0x5c2754; continue;
      case 0x5c2754:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c2754: xor edx, edx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c2756: cmp bx, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c2759: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c275c: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c275e: test eax, eax
        if (R.zf) { pc = 0x5c2768; continue; } // 5c2760: je 0x5c2768
        pc = 0x5c2762; continue;
      case 0x5c2762:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 5c2762: mov dword ptr [esi], 0
        pc = 0x5c2768; continue;
      case 0x5c2768:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c2768: mov eax, dword ptr [esp + 0x3c]
        R.esi = (R.add((R.esi >>> 0), 0x19, 32)) | 0; // 5c276c: add esi, 0x19
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c276f: dec eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5c2770: mov dword ptr [esp + 0x3c], eax
        if (!R.zf) { pc = 0x5c2727; continue; } // 5c2774: jne 0x5c2727
        pc = 0x5c2776; continue;
      case 0x5c2776:
        R.ecx = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c2776: mov ecx, dword ptr [edi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c277c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2781: test eax, eax
        if (!R.zf) { pc = 0x5c271c; continue; } // 5c2783: jne 0x5c271c
        pc = 0x5c2785; continue;
      case 0x5c2785:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c2785: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 5c2789: pop edi
        R.esi = (R.pop()) | 0; // 5c278a: pop esi
        R.ebp = (R.pop()) | 0; // 5c278b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c278c: mov al, 1
        R.ebx = (R.pop()) | 0; // 5c278e: pop ebx
        /* fs */ // 5c278f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c2796: add esp, 0x24
        return R.ret(2); // 5c2799: ret 8
      default: throw new Error(`f_5c2460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
