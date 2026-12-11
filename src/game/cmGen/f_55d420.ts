// 0x55d420 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6699d0=1, 7db100=1tc, 7db360=1tc, 7db5b0=1tc, 7db8f0=1tc, 7dbca0=1tc, 7dc080=1tc, 7dc3c0=1tc, 7dc700=1tc, 7dcae0=1tc, 7dcf90=1tc, 7dd400=1tc, 7dd660=1tc, 7dd990=1tc, 7ddcc0=1tc, 7de2e0=1tc, 7de620=1tc, 7de960=1tc, 7ded90=1tc, 7df180=1tc, 7df480=1tc, 7df960=1tc, 7dfd70=1tc, 7e01b0=1tc, 7e0490=1tc, 7e0730=1tc, 7e0af0=1tc, 7e0ef0=1tc, 7e1150=1tc, 7e13d0=1tc, 7e1610=1tc, 7e1a60=1tc, 7e1e00=1tc, 7e21a0=1tc, 7e2470=1tc, 7e29e0=1tc, 7e2c30=1tc, 7e2f80=1tc, 7e32d0=1tc, 7e3650=1tc, 7e3a10=1tc, 7e3d60=1tc, 7e40f0=1tc, 7e43c0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55d420(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55d420;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x55d420:
        R.eax = (0) | 0; // 55d420: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 55d426: push -1
        R.push(0x957fd6); // 55d428: push 0x957fd6
        R.push((R.eax >>> 0)); // 55d42d: push eax
        /* fs */ // 55d42e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 55d435: sub esp, 0x204
        R.push((R.ebp >>> 0)); // 55d43b: push ebp
        R.push((R.esi >>> 0)); // 55d43c: push esi
        R.push(0x4); // 55d43d: push 4
        R.esi = ((R.ecx >>> 0)) | 0; // 55d43f: mov esi, ecx
        R.push(0x2b); // 55d441: push 0x2b
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 55d443: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55d448: add esp, 8
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 55d44b: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d44d: test eax, eax
        if (!R.zf) { pc = 0x55d4b9; continue; } // 55d44f: jne 0x55d4b9
        pc = 0x55d451; continue;
      case 0x55d451:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 55d451: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 55d455: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 55d45c: push eax
        R.push((R.ecx >>> 0)); // 55d45d: push ecx
        R.push(0x0); // 55d45e: push 0
        R.push(0x0); // 55d460: push 0
        R.push(0x9b8f18); // 55d462: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55d467: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55d46c: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 55d46f: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 55d473: lea eax, [esp + 0x10c]
        R.push(0x161e); // 55d47a: push 0x161e
        R.push((R.edx >>> 0)); // 55d47f: push edx
        R.push((R.eax >>> 0)); // 55d480: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55d481: call 0x90d130
        R.push((R.eax >>> 0)); // 55d486: push eax
        R.push(0x9870e8); // 55d487: push 0x9870e8
        R.push(0xae24d0); // 55d48c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55d491: call 0x944c9f
        R.push(0x0); // 55d496: push 0
        R.push(0xae24d0); // 55d498: push 0xae24d0
        R.push(0x9870e0); // 55d49d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55d4a2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55d4a7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 55d4aa: mov dword ptr [0xb67a34], 0
        pc = 0x55e1a9; continue; // 55d4b4: jmp 0x55e1a9
      case 0x55d4b9:
        R.push(0x23); // 55d4b9: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d4bb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d4c0: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 55d4c3: mov dword ptr [esp + 8], eax
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 55d4c7: mov ebp, dword ptr [esp + 0x21c]
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0x0); // 55d4ce: mov dword ptr [esp + 0x214], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d4d9: test eax, eax
        if (R.zf) { pc = 0x55d4e7; continue; } // 55d4db: je 0x55d4e7
        pc = 0x55d4dd; continue;
      case 0x55d4dd:
        R.push((R.ebp >>> 0)); // 55d4dd: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d4de: mov ecx, eax
        R.call(0x7df180, { n: 1, thisEcx: true, calleeClean: true }); // 55d4e0: call 0x7df180
        pc = 0x55d4e9; continue; // 55d4e5: jmp 0x55d4e9
      case 0x55d4e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d4e7: xor eax, eax
        pc = 0x55d4e9; continue;
      case 0x55d4e9:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d4e9: mov ecx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 55d4eb: push edi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 55d4ec: or edi, 0xffffffff
        R.push(0x23); // 55d4ef: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d4f1: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 55d4f8: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d4fa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d4ff: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d502: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d506: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1); // 55d508: mov dword ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x55d51f; continue; } // 55d513: je 0x55d51f
        pc = 0x55d515; continue;
      case 0x55d515:
        R.push((R.ebp >>> 0)); // 55d515: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d516: mov ecx, eax
        R.call(0x7dd400, { n: 1, thisEcx: true, calleeClean: true }); // 55d518: call 0x7dd400
        pc = 0x55d521; continue; // 55d51d: jmp 0x55d521
      case 0x55d51f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d51f: xor eax, eax
        pc = 0x55d521; continue;
      case 0x55d521:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d521: mov edx, dword ptr [esi]
        R.push(0x23); // 55d523: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d525: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 55d52c: mov dword ptr [edx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d52f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d534: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d537: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d53b: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x2); // 55d53d: mov dword ptr [esp + 0x218], 2
        if (R.zf) { pc = 0x55d554; continue; } // 55d548: je 0x55d554
        pc = 0x55d54a; continue;
      case 0x55d54a:
        R.push((R.ebp >>> 0)); // 55d54a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d54b: mov ecx, eax
        R.call(0x7e29e0, { n: 1, thisEcx: true, calleeClean: true }); // 55d54d: call 0x7e29e0
        pc = 0x55d556; continue; // 55d552: jmp 0x55d556
      case 0x55d554:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d554: xor eax, eax
        pc = 0x55d556; continue;
      case 0x55d556:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d556: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d558: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 55d55f: mov dword ptr [ecx + 8], eax
        R.eax = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 55d562: mov eax, dword ptr [0x9cf218]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d567: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d56a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d56d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d56f: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d574: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d57b: test cl, cl
        if (R.zf) { pc = 0x55d5b4; continue; } // 55d57d: je 0x55d5b4
        pc = 0x55d57f; continue;
      case 0x55d57f:
        R.push(0x23); // 55d57f: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d581: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d586: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d589: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d58d: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x3); // 55d58f: mov dword ptr [esp + 0x218], 3
        if (R.zf) { pc = 0x55d5a6; continue; } // 55d59a: je 0x55d5a6
        pc = 0x55d59c; continue;
      case 0x55d59c:
        R.push((R.ebp >>> 0)); // 55d59c: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d59d: mov ecx, eax
        R.call(0x7db100, { n: 1, thisEcx: true, calleeClean: true }); // 55d59f: call 0x7db100
        pc = 0x55d5a8; continue; // 55d5a4: jmp 0x55d5a8
      case 0x55d5a6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d5a6: xor eax, eax
        pc = 0x55d5a8; continue;
      case 0x55d5a8:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d5a8: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d5aa: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d5b1: mov dword ptr [ecx + 0xc], eax
        pc = 0x55d5b4; continue;
      case 0x55d5b4:
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 55d5b4: mov eax, dword ptr [0x9cf244]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d5b9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d5bc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d5bf: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d5c1: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d5c6: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d5cd: test cl, cl
        if (R.zf) { pc = 0x55d63b; continue; } // 55d5cf: je 0x55d63b
        pc = 0x55d5d1; continue;
      case 0x55d5d1:
        R.push(0x23); // 55d5d1: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d5d3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d5d8: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d5db: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d5df: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x4); // 55d5e1: mov dword ptr [esp + 0x218], 4
        if (R.zf) { pc = 0x55d5f8; continue; } // 55d5ec: je 0x55d5f8
        pc = 0x55d5ee; continue;
      case 0x55d5ee:
        R.push((R.ebp >>> 0)); // 55d5ee: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d5ef: mov ecx, eax
        R.call(0x7dbca0, { n: 1, thisEcx: true, calleeClean: true }); // 55d5f1: call 0x7dbca0
        pc = 0x55d5fa; continue; // 55d5f6: jmp 0x55d5fa
      case 0x55d5f8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d5f8: xor eax, eax
        pc = 0x55d5fa; continue;
      case 0x55d5fa:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d5fa: mov ecx, dword ptr [esi]
        R.push(0x23); // 55d5fc: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d5fe: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 55d605: mov dword ptr [ecx + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d608: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d60d: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d610: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d614: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x5); // 55d616: mov dword ptr [esp + 0x218], 5
        if (R.zf) { pc = 0x55d62d; continue; } // 55d621: je 0x55d62d
        pc = 0x55d623; continue;
      case 0x55d623:
        R.push((R.ebp >>> 0)); // 55d623: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d624: mov ecx, eax
        R.call(0x7db8f0, { n: 1, thisEcx: true, calleeClean: true }); // 55d626: call 0x7db8f0
        pc = 0x55d62f; continue; // 55d62b: jmp 0x55d62f
      case 0x55d62d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d62d: xor eax, eax
        pc = 0x55d62f; continue;
      case 0x55d62f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d62f: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d631: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 55d638: mov dword ptr [edx + 0x14], eax
        pc = 0x55d63b; continue;
      case 0x55d63b:
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 55d63b: mov eax, dword ptr [0x9cf260]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d640: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d646: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55d649: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d64c: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d64e: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55d655: test al, al
        if (R.zf) { pc = 0x55d6c3; continue; } // 55d657: je 0x55d6c3
        pc = 0x55d659; continue;
      case 0x55d659:
        R.push(0x23); // 55d659: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d65b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d660: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d663: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d667: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x6); // 55d669: mov dword ptr [esp + 0x218], 6
        if (R.zf) { pc = 0x55d680; continue; } // 55d674: je 0x55d680
        pc = 0x55d676; continue;
      case 0x55d676:
        R.push((R.ebp >>> 0)); // 55d676: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d677: mov ecx, eax
        R.call(0x7dc080, { n: 1, thisEcx: true, calleeClean: true }); // 55d679: call 0x7dc080
        pc = 0x55d682; continue; // 55d67e: jmp 0x55d682
      case 0x55d680:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d680: xor eax, eax
        pc = 0x55d682; continue;
      case 0x55d682:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d682: mov ecx, dword ptr [esi]
        R.push(0x23); // 55d684: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d686: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 55d68d: mov dword ptr [ecx + 0x18], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d690: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d695: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d698: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d69c: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x7); // 55d69e: mov dword ptr [esp + 0x218], 7
        if (R.zf) { pc = 0x55d6b5; continue; } // 55d6a9: je 0x55d6b5
        pc = 0x55d6ab; continue;
      case 0x55d6ab:
        R.push((R.ebp >>> 0)); // 55d6ab: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d6ac: mov ecx, eax
        R.call(0x7dc3c0, { n: 1, thisEcx: true, calleeClean: true }); // 55d6ae: call 0x7dc3c0
        pc = 0x55d6b7; continue; // 55d6b3: jmp 0x55d6b7
      case 0x55d6b5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d6b5: xor eax, eax
        pc = 0x55d6b7; continue;
      case 0x55d6b7:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d6b7: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d6b9: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 55d6c0: mov dword ptr [edx + 0x1c], eax
        pc = 0x55d6c3; continue;
      case 0x55d6c3:
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 55d6c3: mov eax, dword ptr [0x9cf2c0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d6c8: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d6ce: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55d6d1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d6d4: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d6d6: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55d6dd: test al, al
        if (R.zf) { pc = 0x55d716; continue; } // 55d6df: je 0x55d716
        pc = 0x55d6e1; continue;
      case 0x55d6e1:
        R.push(0x23); // 55d6e1: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d6e3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d6e8: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d6eb: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d6ef: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x8); // 55d6f1: mov dword ptr [esp + 0x218], 8
        if (R.zf) { pc = 0x55d708; continue; } // 55d6fc: je 0x55d708
        pc = 0x55d6fe; continue;
      case 0x55d6fe:
        R.push((R.ebp >>> 0)); // 55d6fe: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d6ff: mov ecx, eax
        R.call(0x7dcae0, { n: 1, thisEcx: true, calleeClean: true }); // 55d701: call 0x7dcae0
        pc = 0x55d70a; continue; // 55d706: jmp 0x55d70a
      case 0x55d708:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d708: xor eax, eax
        pc = 0x55d70a; continue;
      case 0x55d70a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d70a: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d70c: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 55d713: mov dword ptr [ecx + 0x20], eax
        pc = 0x55d716; continue;
      case 0x55d716:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 55d716: mov eax, dword ptr [0x9cf2e4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d71b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d71e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d721: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d723: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d728: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d72f: test cl, cl
        if (R.zf) { pc = 0x55d768; continue; } // 55d731: je 0x55d768
        pc = 0x55d733; continue;
      case 0x55d733:
        R.push(0x2b); // 55d733: push 0x2b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d735: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d73a: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d73d: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d741: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x9); // 55d743: mov dword ptr [esp + 0x218], 9
        if (R.zf) { pc = 0x55d75a; continue; } // 55d74e: je 0x55d75a
        pc = 0x55d750; continue;
      case 0x55d750:
        R.push((R.ebp >>> 0)); // 55d750: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d751: mov ecx, eax
        R.call(0x7dcf90, { n: 1, thisEcx: true, calleeClean: true }); // 55d753: call 0x7dcf90
        pc = 0x55d75c; continue; // 55d758: jmp 0x55d75c
      case 0x55d75a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d75a: xor eax, eax
        pc = 0x55d75c; continue;
      case 0x55d75c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d75c: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d75e: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 55d765: mov dword ptr [ecx + 0x24], eax
        pc = 0x55d768; continue;
      case 0x55d768:
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 55d768: mov eax, dword ptr [0x9cf2fc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d76d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d770: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d773: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d775: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d77a: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d781: test cl, cl
        if (R.zf) { pc = 0x55d7ef; continue; } // 55d783: je 0x55d7ef
        pc = 0x55d785; continue;
      case 0x55d785:
        R.push(0x23); // 55d785: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d787: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d78c: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d78f: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d793: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xa); // 55d795: mov dword ptr [esp + 0x218], 0xa
        if (R.zf) { pc = 0x55d7ac; continue; } // 55d7a0: je 0x55d7ac
        pc = 0x55d7a2; continue;
      case 0x55d7a2:
        R.push((R.ebp >>> 0)); // 55d7a2: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d7a3: mov ecx, eax
        R.call(0x7dd990, { n: 1, thisEcx: true, calleeClean: true }); // 55d7a5: call 0x7dd990
        pc = 0x55d7ae; continue; // 55d7aa: jmp 0x55d7ae
      case 0x55d7ac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d7ac: xor eax, eax
        pc = 0x55d7ae; continue;
      case 0x55d7ae:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d7ae: mov ecx, dword ptr [esi]
        R.push(0x23); // 55d7b0: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d7b2: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 55d7b9: mov dword ptr [ecx + 0x28], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d7bc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d7c1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d7c4: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d7c8: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xb); // 55d7ca: mov dword ptr [esp + 0x218], 0xb
        if (R.zf) { pc = 0x55d7e1; continue; } // 55d7d5: je 0x55d7e1
        pc = 0x55d7d7; continue;
      case 0x55d7d7:
        R.push((R.ebp >>> 0)); // 55d7d7: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d7d8: mov ecx, eax
        R.call(0x7dd660, { n: 1, thisEcx: true, calleeClean: true }); // 55d7da: call 0x7dd660
        pc = 0x55d7e3; continue; // 55d7df: jmp 0x55d7e3
      case 0x55d7e1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d7e1: xor eax, eax
        pc = 0x55d7e3; continue;
      case 0x55d7e3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d7e3: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d7e5: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 55d7ec: mov dword ptr [edx + 0x2c], eax
        pc = 0x55d7ef; continue;
      case 0x55d7ef:
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 55d7ef: mov eax, dword ptr [0x9cf300]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d7f4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d7fa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55d7fd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d800: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d802: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55d809: test al, al
        if (R.zf) { pc = 0x55d842; continue; } // 55d80b: je 0x55d842
        pc = 0x55d80d; continue;
      case 0x55d80d:
        R.push(0x23); // 55d80d: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d80f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d814: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d817: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d81b: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xc); // 55d81d: mov dword ptr [esp + 0x218], 0xc
        if (R.zf) { pc = 0x55d834; continue; } // 55d828: je 0x55d834
        pc = 0x55d82a; continue;
      case 0x55d82a:
        R.push((R.ebp >>> 0)); // 55d82a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d82b: mov ecx, eax
        R.call(0x7ddcc0, { n: 1, thisEcx: true, calleeClean: true }); // 55d82d: call 0x7ddcc0
        pc = 0x55d836; continue; // 55d832: jmp 0x55d836
      case 0x55d834:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d834: xor eax, eax
        pc = 0x55d836; continue;
      case 0x55d836:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d836: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d838: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 55d83f: mov dword ptr [ecx + 0x30], eax
        pc = 0x55d842; continue;
      case 0x55d842:
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 55d842: mov eax, dword ptr [0x9cf314]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d847: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d84a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d84d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d84f: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d854: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d85b: test cl, cl
        if (R.zf) { pc = 0x55d8c9; continue; } // 55d85d: je 0x55d8c9
        pc = 0x55d85f; continue;
      case 0x55d85f:
        R.push(0x23); // 55d85f: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d861: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d866: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d869: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d86d: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xd); // 55d86f: mov dword ptr [esp + 0x218], 0xd
        if (R.zf) { pc = 0x55d886; continue; } // 55d87a: je 0x55d886
        pc = 0x55d87c; continue;
      case 0x55d87c:
        R.push((R.ebp >>> 0)); // 55d87c: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d87d: mov ecx, eax
        R.call(0x7de620, { n: 1, thisEcx: true, calleeClean: true }); // 55d87f: call 0x7de620
        pc = 0x55d888; continue; // 55d884: jmp 0x55d888
      case 0x55d886:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d886: xor eax, eax
        pc = 0x55d888; continue;
      case 0x55d888:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d888: mov ecx, dword ptr [esi]
        R.push(0x23); // 55d88a: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d88c: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 55d893: mov dword ptr [ecx + 0x34], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d896: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d89b: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d89e: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d8a2: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xe); // 55d8a4: mov dword ptr [esp + 0x218], 0xe
        if (R.zf) { pc = 0x55d8bb; continue; } // 55d8af: je 0x55d8bb
        pc = 0x55d8b1; continue;
      case 0x55d8b1:
        R.push((R.ebp >>> 0)); // 55d8b1: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d8b2: mov ecx, eax
        R.call(0x7de2e0, { n: 1, thisEcx: true, calleeClean: true }); // 55d8b4: call 0x7de2e0
        pc = 0x55d8bd; continue; // 55d8b9: jmp 0x55d8bd
      case 0x55d8bb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d8bb: xor eax, eax
        pc = 0x55d8bd; continue;
      case 0x55d8bd:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d8bd: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d8bf: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 55d8c6: mov dword ptr [edx + 0x38], eax
        pc = 0x55d8c9; continue;
      case 0x55d8c9:
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 55d8c9: mov eax, dword ptr [0x9cf338]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d8ce: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d8d4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55d8d7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d8da: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d8dc: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55d8e3: test al, al
        if (R.zf) { pc = 0x55d91c; continue; } // 55d8e5: je 0x55d91c
        pc = 0x55d8e7; continue;
      case 0x55d8e7:
        R.push(0x23); // 55d8e7: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d8e9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d8ee: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d8f1: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d8f5: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0xf); // 55d8f7: mov dword ptr [esp + 0x218], 0xf
        if (R.zf) { pc = 0x55d90e; continue; } // 55d902: je 0x55d90e
        pc = 0x55d904; continue;
      case 0x55d904:
        R.push((R.ebp >>> 0)); // 55d904: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d905: mov ecx, eax
        R.call(0x7ded90, { n: 1, thisEcx: true, calleeClean: true }); // 55d907: call 0x7ded90
        pc = 0x55d910; continue; // 55d90c: jmp 0x55d910
      case 0x55d90e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d90e: xor eax, eax
        pc = 0x55d910; continue;
      case 0x55d910:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d910: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d912: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 55d919: mov dword ptr [ecx + 0x3c], eax
        pc = 0x55d91c; continue;
      case 0x55d91c:
        R.eax = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 55d91c: mov eax, dword ptr [0x9cf2dc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d921: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d924: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d927: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d929: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d92e: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d935: test cl, cl
        if (R.zf) { pc = 0x55d96e; continue; } // 55d937: je 0x55d96e
        pc = 0x55d939; continue;
      case 0x55d939:
        R.push(0x23); // 55d939: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d93b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d940: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d943: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d947: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x10); // 55d949: mov dword ptr [esp + 0x218], 0x10
        if (R.zf) { pc = 0x55d960; continue; } // 55d954: je 0x55d960
        pc = 0x55d956; continue;
      case 0x55d956:
        R.push((R.ebp >>> 0)); // 55d956: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d957: mov ecx, eax
        R.call(0x7df480, { n: 1, thisEcx: true, calleeClean: true }); // 55d959: call 0x7df480
        pc = 0x55d962; continue; // 55d95e: jmp 0x55d962
      case 0x55d960:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d960: xor eax, eax
        pc = 0x55d962; continue;
      case 0x55d962:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d962: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d964: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 55d96b: mov dword ptr [ecx + 0x40], eax
        pc = 0x55d96e; continue;
      case 0x55d96e:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 55d96e: mov eax, dword ptr [0x9cf360]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55d973: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55d976: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55d979: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d97b: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d980: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55d987: test cl, cl
        if (R.zf) { pc = 0x55d9f5; continue; } // 55d989: je 0x55d9f5
        pc = 0x55d98b; continue;
      case 0x55d98b:
        R.push(0x23); // 55d98b: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d98d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d992: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d995: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d999: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x11); // 55d99b: mov dword ptr [esp + 0x218], 0x11
        if (R.zf) { pc = 0x55d9b2; continue; } // 55d9a6: je 0x55d9b2
        pc = 0x55d9a8; continue;
      case 0x55d9a8:
        R.push((R.ebp >>> 0)); // 55d9a8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d9a9: mov ecx, eax
        R.call(0x7dfd70, { n: 1, thisEcx: true, calleeClean: true }); // 55d9ab: call 0x7dfd70
        pc = 0x55d9b4; continue; // 55d9b0: jmp 0x55d9b4
      case 0x55d9b2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d9b2: xor eax, eax
        pc = 0x55d9b4; continue;
      case 0x55d9b4:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d9b4: mov ecx, dword ptr [esi]
        R.push(0x23); // 55d9b6: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55d9b8: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 55d9bf: mov dword ptr [ecx + 0x44], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55d9c2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55d9c7: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55d9ca: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d9ce: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x12); // 55d9d0: mov dword ptr [esp + 0x218], 0x12
        if (R.zf) { pc = 0x55d9e7; continue; } // 55d9db: je 0x55d9e7
        pc = 0x55d9dd; continue;
      case 0x55d9dd:
        R.push((R.ebp >>> 0)); // 55d9dd: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55d9de: mov ecx, eax
        R.call(0x7df960, { n: 1, thisEcx: true, calleeClean: true }); // 55d9e0: call 0x7df960
        pc = 0x55d9e9; continue; // 55d9e5: jmp 0x55d9e9
      case 0x55d9e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d9e7: xor eax, eax
        pc = 0x55d9e9; continue;
      case 0x55d9e9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d9e9: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55d9eb: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 55d9f2: mov dword ptr [edx + 0x48], eax
        pc = 0x55d9f5; continue;
      case 0x55d9f5:
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 55d9f5: mov eax, dword ptr [0x9cf36c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55d9fa: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55da00: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55da03: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55da06: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55da08: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55da0f: test al, al
        if (R.zf) { pc = 0x55da7d; continue; } // 55da11: je 0x55da7d
        pc = 0x55da13; continue;
      case 0x55da13:
        R.push(0x23); // 55da13: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55da15: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55da1a: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55da1d: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55da21: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x13); // 55da23: mov dword ptr [esp + 0x218], 0x13
        if (R.zf) { pc = 0x55da3a; continue; } // 55da2e: je 0x55da3a
        pc = 0x55da30; continue;
      case 0x55da30:
        R.push((R.ebp >>> 0)); // 55da30: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55da31: mov ecx, eax
        R.call(0x7e0490, { n: 1, thisEcx: true, calleeClean: true }); // 55da33: call 0x7e0490
        pc = 0x55da3c; continue; // 55da38: jmp 0x55da3c
      case 0x55da3a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55da3a: xor eax, eax
        pc = 0x55da3c; continue;
      case 0x55da3c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55da3c: mov ecx, dword ptr [esi]
        R.push(0x23); // 55da3e: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55da40: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 55da47: mov dword ptr [ecx + 0x4c], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55da4a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55da4f: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55da52: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55da56: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x14); // 55da58: mov dword ptr [esp + 0x218], 0x14
        if (R.zf) { pc = 0x55da6f; continue; } // 55da63: je 0x55da6f
        pc = 0x55da65; continue;
      case 0x55da65:
        R.push((R.ebp >>> 0)); // 55da65: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55da66: mov ecx, eax
        R.call(0x7e01b0, { n: 1, thisEcx: true, calleeClean: true }); // 55da68: call 0x7e01b0
        pc = 0x55da71; continue; // 55da6d: jmp 0x55da71
      case 0x55da6f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55da6f: xor eax, eax
        pc = 0x55da71; continue;
      case 0x55da71:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55da71: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55da73: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 55da7a: mov dword ptr [edx + 0x50], eax
        pc = 0x55da7d; continue;
      case 0x55da7d:
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 55da7d: mov eax, dword ptr [0x9cf408]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55da82: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55da88: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55da8b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55da8e: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55da90: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55da97: test al, al
        if (R.zf) { pc = 0x55db05; continue; } // 55da99: je 0x55db05
        pc = 0x55da9b; continue;
      case 0x55da9b:
        R.push(0x23); // 55da9b: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55da9d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55daa2: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55daa5: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55daa9: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x15); // 55daab: mov dword ptr [esp + 0x218], 0x15
        if (R.zf) { pc = 0x55dac2; continue; } // 55dab6: je 0x55dac2
        pc = 0x55dab8; continue;
      case 0x55dab8:
        R.push((R.ebp >>> 0)); // 55dab8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dab9: mov ecx, eax
        R.call(0x7e1150, { n: 1, thisEcx: true, calleeClean: true }); // 55dabb: call 0x7e1150
        pc = 0x55dac4; continue; // 55dac0: jmp 0x55dac4
      case 0x55dac2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dac2: xor eax, eax
        pc = 0x55dac4; continue;
      case 0x55dac4:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dac4: mov ecx, dword ptr [esi]
        R.push(0x23); // 55dac6: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55dac8: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 55dacf: mov dword ptr [ecx + 0x54], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dad2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dad7: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dada: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dade: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x16); // 55dae0: mov dword ptr [esp + 0x218], 0x16
        if (R.zf) { pc = 0x55daf7; continue; } // 55daeb: je 0x55daf7
        pc = 0x55daed; continue;
      case 0x55daed:
        R.push((R.ebp >>> 0)); // 55daed: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55daee: mov ecx, eax
        R.call(0x7e0ef0, { n: 1, thisEcx: true, calleeClean: true }); // 55daf0: call 0x7e0ef0
        pc = 0x55daf9; continue; // 55daf5: jmp 0x55daf9
      case 0x55daf7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55daf7: xor eax, eax
        pc = 0x55daf9; continue;
      case 0x55daf9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55daf9: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dafb: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 55db02: mov dword ptr [edx + 0x58], eax
        pc = 0x55db05; continue;
      case 0x55db05:
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 55db05: mov eax, dword ptr [0x9cf434]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55db0a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55db10: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55db13: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55db16: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55db18: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55db1f: test al, al
        if (R.zf) { pc = 0x55db58; continue; } // 55db21: je 0x55db58
        pc = 0x55db23; continue;
      case 0x55db23:
        R.push(0x23); // 55db23: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55db25: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55db2a: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55db2d: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55db31: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x17); // 55db33: mov dword ptr [esp + 0x218], 0x17
        if (R.zf) { pc = 0x55db4a; continue; } // 55db3e: je 0x55db4a
        pc = 0x55db40; continue;
      case 0x55db40:
        R.push((R.ebp >>> 0)); // 55db40: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55db41: mov ecx, eax
        R.call(0x7e1a60, { n: 1, thisEcx: true, calleeClean: true }); // 55db43: call 0x7e1a60
        pc = 0x55db4c; continue; // 55db48: jmp 0x55db4c
      case 0x55db4a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55db4a: xor eax, eax
        pc = 0x55db4c; continue;
      case 0x55db4c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55db4c: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55db4e: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 55db55: mov dword ptr [ecx + 0x5c], eax
        pc = 0x55db58; continue;
      case 0x55db58:
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 55db58: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55db5d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55db60: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55db63: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55db65: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55db6a: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55db71: test cl, cl
        if (R.zf) { pc = 0x55dbdf; continue; } // 55db73: je 0x55dbdf
        pc = 0x55db75; continue;
      case 0x55db75:
        R.push(0x23); // 55db75: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55db77: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55db7c: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55db7f: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55db83: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x18); // 55db85: mov dword ptr [esp + 0x218], 0x18
        if (R.zf) { pc = 0x55db9c; continue; } // 55db90: je 0x55db9c
        pc = 0x55db92; continue;
      case 0x55db92:
        R.push((R.ebp >>> 0)); // 55db92: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55db93: mov ecx, eax
        R.call(0x7e2470, { n: 1, thisEcx: true, calleeClean: true }); // 55db95: call 0x7e2470
        pc = 0x55db9e; continue; // 55db9a: jmp 0x55db9e
      case 0x55db9c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55db9c: xor eax, eax
        pc = 0x55db9e; continue;
      case 0x55db9e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55db9e: mov ecx, dword ptr [esi]
        R.push(0x23); // 55dba0: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55dba2: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 55dba9: mov dword ptr [ecx + 0x60], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dbac: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dbb1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dbb4: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dbb8: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x19); // 55dbba: mov dword ptr [esp + 0x218], 0x19
        if (R.zf) { pc = 0x55dbd1; continue; } // 55dbc5: je 0x55dbd1
        pc = 0x55dbc7; continue;
      case 0x55dbc7:
        R.push((R.ebp >>> 0)); // 55dbc7: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dbc8: mov ecx, eax
        R.call(0x7e21a0, { n: 1, thisEcx: true, calleeClean: true }); // 55dbca: call 0x7e21a0
        pc = 0x55dbd3; continue; // 55dbcf: jmp 0x55dbd3
      case 0x55dbd1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dbd1: xor eax, eax
        pc = 0x55dbd3; continue;
      case 0x55dbd3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dbd3: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dbd5: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 55dbdc: mov dword ptr [edx + 0x64], eax
        pc = 0x55dbdf; continue;
      case 0x55dbdf:
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 55dbdf: mov eax, dword ptr [0x9cf488]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dbe4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dbea: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55dbed: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dbf0: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dbf2: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55dbf9: test al, al
        if (R.zf) { pc = 0x55dc67; continue; } // 55dbfb: je 0x55dc67
        pc = 0x55dbfd; continue;
      case 0x55dbfd:
        R.push(0x23); // 55dbfd: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dbff: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dc04: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dc07: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dc0b: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1a); // 55dc0d: mov dword ptr [esp + 0x218], 0x1a
        if (R.zf) { pc = 0x55dc24; continue; } // 55dc18: je 0x55dc24
        pc = 0x55dc1a; continue;
      case 0x55dc1a:
        R.push((R.ebp >>> 0)); // 55dc1a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dc1b: mov ecx, eax
        R.call(0x7e2f80, { n: 1, thisEcx: true, calleeClean: true }); // 55dc1d: call 0x7e2f80
        pc = 0x55dc26; continue; // 55dc22: jmp 0x55dc26
      case 0x55dc24:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dc24: xor eax, eax
        pc = 0x55dc26; continue;
      case 0x55dc26:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dc26: mov ecx, dword ptr [esi]
        R.push(0x23); // 55dc28: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55dc2a: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 55dc31: mov dword ptr [ecx + 0x68], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dc34: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dc39: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dc3c: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dc40: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1b); // 55dc42: mov dword ptr [esp + 0x218], 0x1b
        if (R.zf) { pc = 0x55dc59; continue; } // 55dc4d: je 0x55dc59
        pc = 0x55dc4f; continue;
      case 0x55dc4f:
        R.push((R.ebp >>> 0)); // 55dc4f: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dc50: mov ecx, eax
        R.call(0x7e2c30, { n: 1, thisEcx: true, calleeClean: true }); // 55dc52: call 0x7e2c30
        pc = 0x55dc5b; continue; // 55dc57: jmp 0x55dc5b
      case 0x55dc59:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dc59: xor eax, eax
        pc = 0x55dc5b; continue;
      case 0x55dc5b:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dc5b: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dc5d: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 55dc64: mov dword ptr [edx + 0x6c], eax
        pc = 0x55dc67; continue;
      case 0x55dc67:
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 55dc67: mov eax, dword ptr [0x9cf4a8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dc6c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dc72: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55dc75: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dc78: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dc7a: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55dc81: test al, al
        if (R.zf) { pc = 0x55dcef; continue; } // 55dc83: je 0x55dcef
        pc = 0x55dc85; continue;
      case 0x55dc85:
        R.push(0x23); // 55dc85: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dc87: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dc8c: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dc8f: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dc93: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1c); // 55dc95: mov dword ptr [esp + 0x218], 0x1c
        if (R.zf) { pc = 0x55dcac; continue; } // 55dca0: je 0x55dcac
        pc = 0x55dca2; continue;
      case 0x55dca2:
        R.push((R.ebp >>> 0)); // 55dca2: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dca3: mov ecx, eax
        R.call(0x7e3650, { n: 1, thisEcx: true, calleeClean: true }); // 55dca5: call 0x7e3650
        pc = 0x55dcae; continue; // 55dcaa: jmp 0x55dcae
      case 0x55dcac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dcac: xor eax, eax
        pc = 0x55dcae; continue;
      case 0x55dcae:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dcae: mov ecx, dword ptr [esi]
        R.push(0x23); // 55dcb0: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55dcb2: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 55dcb9: mov dword ptr [ecx + 0x70], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dcbc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dcc1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dcc4: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dcc8: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1d); // 55dcca: mov dword ptr [esp + 0x218], 0x1d
        if (R.zf) { pc = 0x55dce1; continue; } // 55dcd5: je 0x55dce1
        pc = 0x55dcd7; continue;
      case 0x55dcd7:
        R.push((R.ebp >>> 0)); // 55dcd7: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dcd8: mov ecx, eax
        R.call(0x7e32d0, { n: 1, thisEcx: true, calleeClean: true }); // 55dcda: call 0x7e32d0
        pc = 0x55dce3; continue; // 55dcdf: jmp 0x55dce3
      case 0x55dce1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dce1: xor eax, eax
        pc = 0x55dce3; continue;
      case 0x55dce3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dce3: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dce5: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 55dcec: mov dword ptr [edx + 0x74], eax
        pc = 0x55dcef; continue;
      case 0x55dcef:
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 55dcef: mov eax, dword ptr [0x9cf4f8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dcf4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dcfa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55dcfd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dd00: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dd02: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55dd09: test al, al
        if (R.zf) { pc = 0x55dd42; continue; } // 55dd0b: je 0x55dd42
        pc = 0x55dd0d; continue;
      case 0x55dd0d:
        R.push(0x23); // 55dd0d: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dd0f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dd14: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dd17: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dd1b: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1e); // 55dd1d: mov dword ptr [esp + 0x218], 0x1e
        if (R.zf) { pc = 0x55dd34; continue; } // 55dd28: je 0x55dd34
        pc = 0x55dd2a; continue;
      case 0x55dd2a:
        R.push((R.ebp >>> 0)); // 55dd2a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dd2b: mov ecx, eax
        R.call(0x7e40f0, { n: 1, thisEcx: true, calleeClean: true }); // 55dd2d: call 0x7e40f0
        pc = 0x55dd36; continue; // 55dd32: jmp 0x55dd36
      case 0x55dd34:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dd34: xor eax, eax
        pc = 0x55dd36; continue;
      case 0x55dd36:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dd36: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dd38: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 55dd3f: mov dword ptr [ecx + 0x78], eax
        pc = 0x55dd42; continue;
      case 0x55dd42:
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 55dd42: mov eax, dword ptr [0x9cf430]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dd47: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55dd4a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dd4d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dd4f: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dd54: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55dd5b: test cl, cl
        if (R.zf) { pc = 0x55dd94; continue; } // 55dd5d: je 0x55dd94
        pc = 0x55dd5f; continue;
      case 0x55dd5f:
        R.push(0x23); // 55dd5f: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dd61: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dd66: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dd69: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dd6d: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x1f); // 55dd6f: mov dword ptr [esp + 0x218], 0x1f
        if (R.zf) { pc = 0x55dd86; continue; } // 55dd7a: je 0x55dd86
        pc = 0x55dd7c; continue;
      case 0x55dd7c:
        R.push((R.ebp >>> 0)); // 55dd7c: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dd7d: mov ecx, eax
        R.call(0x7e1610, { n: 1, thisEcx: true, calleeClean: true }); // 55dd7f: call 0x7e1610
        pc = 0x55dd88; continue; // 55dd84: jmp 0x55dd88
      case 0x55dd86:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dd86: xor eax, eax
        pc = 0x55dd88; continue;
      case 0x55dd88:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dd88: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dd8a: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 55dd91: mov dword ptr [ecx + 0x7c], eax
        pc = 0x55dd94; continue;
      case 0x55dd94:
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 55dd94: mov eax, dword ptr [0x9cf31c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dd99: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55dd9c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dd9f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dda1: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dda6: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55ddad: test cl, cl
        if (R.zf) { pc = 0x55dde9; continue; } // 55ddaf: je 0x55dde9
        pc = 0x55ddb1; continue;
      case 0x55ddb1:
        R.push(0x23); // 55ddb1: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55ddb3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55ddb8: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55ddbb: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55ddbf: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x20); // 55ddc1: mov dword ptr [esp + 0x218], 0x20
        if (R.zf) { pc = 0x55ddd8; continue; } // 55ddcc: je 0x55ddd8
        pc = 0x55ddce; continue;
      case 0x55ddce:
        R.push((R.ebp >>> 0)); // 55ddce: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55ddcf: mov ecx, eax
        R.call(0x7de960, { n: 1, thisEcx: true, calleeClean: true }); // 55ddd1: call 0x7de960
        pc = 0x55ddda; continue; // 55ddd6: jmp 0x55ddda
      case 0x55ddd8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55ddd8: xor eax, eax
        pc = 0x55ddda; continue;
      case 0x55ddda:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55ddda: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dddc: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 55dde3: mov dword ptr [ecx + 0x80], eax
        pc = 0x55dde9; continue;
      case 0x55dde9:
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 55dde9: mov eax, dword ptr [0x9cf2ac]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55ddee: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55ddf1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55ddf4: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55ddf6: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55ddfb: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55de02: test cl, cl
        if (R.zf) { pc = 0x55de3e; continue; } // 55de04: je 0x55de3e
        pc = 0x55de06; continue;
      case 0x55de06:
        R.push(0x23); // 55de06: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55de08: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55de0d: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55de10: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55de14: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x21); // 55de16: mov dword ptr [esp + 0x218], 0x21
        if (R.zf) { pc = 0x55de2d; continue; } // 55de21: je 0x55de2d
        pc = 0x55de23; continue;
      case 0x55de23:
        R.push((R.ebp >>> 0)); // 55de23: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55de24: mov ecx, eax
        R.call(0x7dc700, { n: 1, thisEcx: true, calleeClean: true }); // 55de26: call 0x7dc700
        pc = 0x55de2f; continue; // 55de2b: jmp 0x55de2f
      case 0x55de2d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55de2d: xor eax, eax
        pc = 0x55de2f; continue;
      case 0x55de2f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55de2f: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55de31: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 55de38: mov dword ptr [ecx + 0x84], eax
        pc = 0x55de3e; continue;
      case 0x55de3e:
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 55de3e: mov eax, dword ptr [0x9cf224]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55de43: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55de46: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55de49: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55de4b: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55de50: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55de57: test cl, cl
        if (R.zf) { pc = 0x55de93; continue; } // 55de59: je 0x55de93
        pc = 0x55de5b; continue;
      case 0x55de5b:
        R.push(0x23); // 55de5b: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55de5d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55de62: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55de65: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55de69: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x22); // 55de6b: mov dword ptr [esp + 0x218], 0x22
        if (R.zf) { pc = 0x55de82; continue; } // 55de76: je 0x55de82
        pc = 0x55de78; continue;
      case 0x55de78:
        R.push((R.ebp >>> 0)); // 55de78: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55de79: mov ecx, eax
        R.call(0x7db5b0, { n: 1, thisEcx: true, calleeClean: true }); // 55de7b: call 0x7db5b0
        pc = 0x55de84; continue; // 55de80: jmp 0x55de84
      case 0x55de82:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55de82: xor eax, eax
        pc = 0x55de84; continue;
      case 0x55de84:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55de84: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55de86: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 55de8d: mov dword ptr [ecx + 0x88], eax
        pc = 0x55de93; continue;
      case 0x55de93:
        R.ecx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 55de93: mov ecx, dword ptr [0x9cfa18]
        R.eax = ((R.ecx >>> 0)) | 0; // 55de99: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55de9b: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55de9e: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 55dea0: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 55dea3: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 55dea8: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 55deab: push ecx
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 55deac: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55deb1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55deb4: test eax, eax
        if (R.zf) { pc = 0x55def0; continue; } // 55deb6: je 0x55def0
        pc = 0x55deb8; continue;
      case 0x55deb8:
        R.push(0x23); // 55deb8: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55deba: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55debf: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dec2: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dec6: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x23); // 55dec8: mov dword ptr [esp + 0x218], 0x23
        if (R.zf) { pc = 0x55dedf; continue; } // 55ded3: je 0x55dedf
        pc = 0x55ded5; continue;
      case 0x55ded5:
        R.push((R.ebp >>> 0)); // 55ded5: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55ded6: mov ecx, eax
        R.call(0x7e13d0, { n: 1, thisEcx: true, calleeClean: true }); // 55ded8: call 0x7e13d0
        pc = 0x55dee1; continue; // 55dedd: jmp 0x55dee1
      case 0x55dedf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dedf: xor eax, eax
        pc = 0x55dee1; continue;
      case 0x55dee1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dee1: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dee3: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x8c) | 0) >>> 0, (R.eax >>> 0)); // 55deea: mov dword ptr [edx + 0x8c], eax
        pc = 0x55def0; continue;
      case 0x55def0:
        R.eax = (R.m.u32(((0x9cf3e4) | 0) >>> 0)) | 0; // 55def0: mov eax, dword ptr [0x9cf3e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55def5: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55defb: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55defe: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55df01: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55df03: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55df0a: test al, al
        if (R.zf) { pc = 0x55df46; continue; } // 55df0c: je 0x55df46
        pc = 0x55df0e; continue;
      case 0x55df0e:
        R.push(0x23); // 55df0e: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55df10: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55df15: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55df18: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55df1c: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x24); // 55df1e: mov dword ptr [esp + 0x218], 0x24
        if (R.zf) { pc = 0x55df35; continue; } // 55df29: je 0x55df35
        pc = 0x55df2b; continue;
      case 0x55df2b:
        R.push((R.ebp >>> 0)); // 55df2b: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55df2c: mov ecx, eax
        R.call(0x7e0af0, { n: 1, thisEcx: true, calleeClean: true }); // 55df2e: call 0x7e0af0
        pc = 0x55df37; continue; // 55df33: jmp 0x55df37
      case 0x55df35:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55df35: xor eax, eax
        pc = 0x55df37; continue;
      case 0x55df37:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55df37: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55df39: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 55df40: mov dword ptr [ecx + 0x90], eax
        pc = 0x55df46; continue;
      case 0x55df46:
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 55df46: mov eax, dword ptr [0x9cf4dc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55df4b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55df4e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55df51: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55df53: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55df58: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55df5f: test cl, cl
        if (R.zf) { pc = 0x55dfd3; continue; } // 55df61: je 0x55dfd3
        pc = 0x55df63; continue;
      case 0x55df63:
        R.push(0x23); // 55df63: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55df65: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55df6a: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55df6d: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55df71: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x25); // 55df73: mov dword ptr [esp + 0x218], 0x25
        if (R.zf) { pc = 0x55df8a; continue; } // 55df7e: je 0x55df8a
        pc = 0x55df80; continue;
      case 0x55df80:
        R.push((R.ebp >>> 0)); // 55df80: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55df81: mov ecx, eax
        R.call(0x7e3d60, { n: 1, thisEcx: true, calleeClean: true }); // 55df83: call 0x7e3d60
        pc = 0x55df8c; continue; // 55df88: jmp 0x55df8c
      case 0x55df8a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55df8a: xor eax, eax
        pc = 0x55df8c; continue;
      case 0x55df8c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55df8c: mov ecx, dword ptr [esi]
        R.push(0x23); // 55df8e: push 0x23
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 55df90: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.ecx + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 55df97: mov dword ptr [ecx + 0x94], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55df9d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dfa2: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dfa5: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dfa9: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x26); // 55dfab: mov dword ptr [esp + 0x218], 0x26
        if (R.zf) { pc = 0x55dfc2; continue; } // 55dfb6: je 0x55dfc2
        pc = 0x55dfb8; continue;
      case 0x55dfb8:
        R.push((R.ebp >>> 0)); // 55dfb8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55dfb9: mov ecx, eax
        R.call(0x7e3a10, { n: 1, thisEcx: true, calleeClean: true }); // 55dfbb: call 0x7e3a10
        pc = 0x55dfc4; continue; // 55dfc0: jmp 0x55dfc4
      case 0x55dfc2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55dfc2: xor eax, eax
        pc = 0x55dfc4; continue;
      case 0x55dfc4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55dfc4: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55dfc6: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0x98) | 0) >>> 0, (R.eax >>> 0)); // 55dfcd: mov dword ptr [edx + 0x98], eax
        pc = 0x55dfd3; continue;
      case 0x55dfd3:
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 55dfd3: mov eax, dword ptr [0x9cf448]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55dfd8: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55dfde: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55dfe1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55dfe4: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55dfe6: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55dfed: test al, al
        if (R.zf) { pc = 0x55e029; continue; } // 55dfef: je 0x55e029
        pc = 0x55dff1; continue;
      case 0x55dff1:
        R.push(0x23); // 55dff1: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55dff3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55dff8: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55dffb: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55dfff: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x27); // 55e001: mov dword ptr [esp + 0x218], 0x27
        if (R.zf) { pc = 0x55e018; continue; } // 55e00c: je 0x55e018
        pc = 0x55e00e; continue;
      case 0x55e00e:
        R.push((R.ebp >>> 0)); // 55e00e: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55e00f: mov ecx, eax
        R.call(0x7e1e00, { n: 1, thisEcx: true, calleeClean: true }); // 55e011: call 0x7e1e00
        pc = 0x55e01a; continue; // 55e016: jmp 0x55e01a
      case 0x55e018:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e018: xor eax, eax
        pc = 0x55e01a; continue;
      case 0x55e01a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e01a: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55e01c: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 55e023: mov dword ptr [ecx + 0x9c], eax
        pc = 0x55e029; continue;
      case 0x55e029:
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 55e029: mov eax, dword ptr [0x9cf510]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55e02e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55e031: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55e034: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55e036: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e03b: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55e042: test cl, cl
        if (R.zf) { pc = 0x55e07e; continue; } // 55e044: je 0x55e07e
        pc = 0x55e046; continue;
      case 0x55e046:
        R.push(0x23); // 55e046: push 0x23
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55e048: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e04d: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55e050: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e054: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x28); // 55e056: mov dword ptr [esp + 0x218], 0x28
        if (R.zf) { pc = 0x55e06d; continue; } // 55e061: je 0x55e06d
        pc = 0x55e063; continue;
      case 0x55e063:
        R.push((R.ebp >>> 0)); // 55e063: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55e064: mov ecx, eax
        R.call(0x7e43c0, { n: 1, thisEcx: true, calleeClean: true }); // 55e066: call 0x7e43c0
        pc = 0x55e06f; continue; // 55e06b: jmp 0x55e06f
      case 0x55e06d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e06d: xor eax, eax
        pc = 0x55e06f; continue;
      case 0x55e06f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e06f: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55e071: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 55e078: mov dword ptr [ecx + 0xa0], eax
        pc = 0x55e07e; continue;
      case 0x55e07e:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 55e07e: mov eax, dword ptr [0xdd7110]
        R.push(0x23); // 55e083: push 0x23
        R.edx = R.eax < 0 ? -1 : 0; // 55e085: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 55e086: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55e088: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e044, 32); // 55e08a: cmp eax, 0x3e044
        if (!R.cL) { pc = 0x55e0d9; continue; } // 55e08f: jge 0x55e0d9
        pc = 0x55e091; continue;
      case 0x55e091:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55e091: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e096: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55e099: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e09d: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x29); // 55e09f: mov dword ptr [esp + 0x218], 0x29
        if (R.zf) { pc = 0x55e0c6; continue; } // 55e0aa: je 0x55e0c6
        pc = 0x55e0ac; continue;
      case 0x55e0ac:
        R.push(0x0); // 55e0ac: push 0
        R.ecx = ((R.eax >>> 0)) | 0; // 55e0ae: mov ecx, eax
        R.call(0x7db360, { n: 1, thisEcx: true, calleeClean: true }); // 55e0b0: call 0x7db360
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e0b5: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55e0b7: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 55e0be: mov dword ptr [edx + 0xa4], eax
        pc = 0x55e10f; continue; // 55e0c4: jmp 0x55e10f
      case 0x55e0c6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e0c6: mov edx, dword ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e0c8: xor eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55e0ca: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.edx + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 55e0d1: mov dword ptr [edx + 0xa4], eax
        pc = 0x55e10f; continue; // 55e0d7: jmp 0x55e10f
      case 0x55e0d9:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55e0d9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e0de: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 55e0e1: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e0e5: test eax, eax
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x2a); // 55e0e7: mov dword ptr [esp + 0x218], 0x2a
        if (R.zf) { pc = 0x55e0fe; continue; } // 55e0f2: je 0x55e0fe
        pc = 0x55e0f4; continue;
      case 0x55e0f4:
        R.push((R.ebp >>> 0)); // 55e0f4: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55e0f5: mov ecx, eax
        R.call(0x7db360, { n: 1, thisEcx: true, calleeClean: true }); // 55e0f7: call 0x7db360
        pc = 0x55e100; continue; // 55e0fc: jmp 0x55e100
      case 0x55e0fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e0fe: xor eax, eax
        pc = 0x55e100; continue;
      case 0x55e100:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e100: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 55e102: mov dword ptr [esp + 0x218], edi
        R.m.w32(((R.ecx + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 55e109: mov dword ptr [ecx + 0xa4], eax
        pc = 0x55e10f; continue;
      case 0x55e10f:
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 55e10f: mov eax, dword ptr [0x9cf484]
        R.edi = (R.pop()) | 0; // 55e114: pop edi
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 55e115: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55e118: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55e11b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 55e11d: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e122: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55e129: test cl, cl
        if (R.zf) { pc = 0x55e1a9; continue; } // 55e12b: je 0x55e1a9
        pc = 0x55e12d; continue;
      case 0x55e12d:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 55e12d: mov eax, dword ptr [0xdd7110]
        R.push(0x23); // 55e132: push 0x23
        R.edx = R.eax < 0 ? -1 : 0; // 55e134: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 55e135: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55e137: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e047, 32); // 55e139: cmp eax, 0x3e047
        if (!R.cL) { pc = 0x55e17a; continue; } // 55e13e: jge 0x55e17a
        pc = 0x55e140; continue;
      case 0x55e140:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55e140: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e145: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 55e148: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e14c: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0x2b); // 55e14e: mov dword ptr [esp + 0x214], 0x2b
        if (R.zf) { pc = 0x55e16e; continue; } // 55e159: je 0x55e16e
        pc = 0x55e15b; continue;
      case 0x55e15b:
        R.push(0x0); // 55e15b: push 0
        R.ecx = ((R.eax >>> 0)) | 0; // 55e15d: mov ecx, eax
        R.call(0x7e0730, { n: 1, thisEcx: true, calleeClean: true }); // 55e15f: call 0x7e0730
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e164: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 55e166: mov dword ptr [ecx + 0xa8], eax
        pc = 0x55e1a9; continue; // 55e16c: jmp 0x55e1a9
      case 0x55e16e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e16e: mov ecx, dword ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e170: xor eax, eax
        R.m.w32(((R.ecx + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 55e172: mov dword ptr [ecx + 0xa8], eax
        pc = 0x55e1a9; continue; // 55e178: jmp 0x55e1a9
      case 0x55e17a:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 55e17a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e17f: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 55e182: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e186: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0x2c); // 55e188: mov dword ptr [esp + 0x214], 0x2c
        if (R.zf) { pc = 0x55e19f; continue; } // 55e193: je 0x55e19f
        pc = 0x55e195; continue;
      case 0x55e195:
        R.push((R.ebp >>> 0)); // 55e195: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 55e196: mov ecx, eax
        R.call(0x7e0730, { n: 1, thisEcx: true, calleeClean: true }); // 55e198: call 0x7e0730
        pc = 0x55e1a1; continue; // 55e19d: jmp 0x55e1a1
      case 0x55e19f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e19f: xor eax, eax
        pc = 0x55e1a1; continue;
      case 0x55e1a1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e1a1: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 55e1a3: mov dword ptr [edx + 0xa8], eax
        pc = 0x55e1a9; continue;
      case 0x55e1a9:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 55e1a9: mov ecx, dword ptr [esp + 0x20c]
        R.esi = (R.pop()) | 0; // 55e1b0: pop esi
        R.ebp = (R.pop()) | 0; // 55e1b1: pop ebp
        /* fs */ // 55e1b2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 55e1b9: add esp, 0x210
        return R.ret(1); // 55e1bf: ret 4
      default: throw new Error(`f_55d420: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
