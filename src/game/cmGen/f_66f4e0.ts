// 0x66f4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 66fbb0=3, 6701f0=5, 944c94=1, 945a60=2, 9470ce=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66f4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66f4e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x66f4e0:
        R.push(0xffffffff); // 66f4e0: push -1
        R.push(0x95c8db); // 66f4e2: push 0x95c8db
        R.eax = (0) | 0; // 66f4e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 66f4ed: push eax
        /* fs */ // 66f4ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x56c, 32)) | 0; // 66f4f5: sub esp, 0x56c
        R.push((R.ebx >>> 0)); // 66f4fb: push ebx
        R.push((R.ebp >>> 0)); // 66f4fc: push ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66f4fd: xor eax, eax
        R.push((R.esi >>> 0)); // 66f4ff: push esi
        R.push((R.edi >>> 0)); // 66f500: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 66f501: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 66f503: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 66f507: mov dword ptr [esp + 0x1c], eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 66f50b: xor ebp, ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 66f50d: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 66f511: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 66f515: mov dword ptr [esp + 0x3c], eax
        R.edx = (R.m.u32(((R.esp + 0x590) | 0) >>> 0)) | 0; // 66f519: mov edx, dword ptr [esp + 0x590]
        R.edi = (R.m.u32(((R.esp + 0x58c) | 0) >>> 0)) | 0; // 66f520: mov edi, dword ptr [esp + 0x58c]
        R.m.w32(((R.esp + 0x584) | 0) >>> 0, (R.eax >>> 0)); // 66f527: mov dword ptr [esp + 0x584], eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x20); // 66f52e: mov byte ptr [esp + 0x13], 0x20
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x20, 8); // 66f533: cmp byte ptr [edx], 0x20
        if (!R.zf) { pc = 0x66f549; continue; } // 66f536: jne 0x66f549
        pc = 0x66f538; continue;
      case 0x66f538:
        R.esi = ((R.edi >>> 0)) | 0; // 66f538: mov esi, edi
        R.ecx = ((R.edx >>> 0)) | 0; // 66f53a: mov ecx, edx
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 66f53c: sub esi, edx
        pc = 0x66f53e; continue;
      case 0x66f53e:
        R.m.w8(((R.esi + R.ecx) | 0) >>> 0, 0x20); // 66f53e: mov byte ptr [esi + ecx], 0x20
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f542: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66f543: inc ecx
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x20, 8); // 66f544: cmp byte ptr [ecx], 0x20
        if (R.zf) { pc = 0x66f53e; continue; } // 66f547: je 0x66f53e
        pc = 0x66f549; continue;
      case 0x66f549:
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 66f549: lea esi, [eax + edx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 66f54c: add eax, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 66f54e: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((0x9eb2dc) | 0) >>> 0)) | 0; // 66f552: mov eax, dword ptr [0x9eb2dc]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 66f557: cmp eax, -1
        if (R.zf) { pc = 0x66f7d9; continue; } // 66f55a: je 0x66f7d9
        pc = 0x66f560; continue;
      case 0x66f560:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f560: test eax, eax
        if (R.zf) { pc = 0x66f7d9; continue; } // 66f562: je 0x66f7d9
        pc = 0x66f568; continue;
      case 0x66f568:
        R.push(0x0); // 66f568: push 0
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 66f56a: lea eax, [esp + 0x38]
        R.push((R.esi >>> 0)); // 66f56e: push esi
        R.push((R.eax >>> 0)); // 66f56f: push eax
        R.call(0x66fbb0, { n: 3, thisEcx: false, calleeClean: false }); // 66f570: call 0x66fbb0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 66f575: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f578: test eax, eax
        if (R.zf) { pc = 0x66f7d9; continue; } // 66f57a: je 0x66f7d9
        pc = 0x66f580; continue;
      case 0x66f580:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 66f580: mov ecx, dword ptr [esp + 0x3c]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 66f584: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x66f7d9; continue; } // 66f587: je 0x66f7d9
        pc = 0x66f58d; continue;
      case 0x66f58d:
        R.ebp = (R.m.u32(((0xb679f4) | 0) >>> 0)) | 0; // 66f58d: mov ebp, dword ptr [0xb679f4]
        R.edi = (((R.esp + 0x594) | 0)) | 0; // 66f593: lea edi, [esp + 0x594]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66f59a: test ebp, ebp
        if (R.zf) { pc = 0x66f5a2; continue; } // 66f59c: je 0x66f5a2
        pc = 0x66f59e; continue;
      case 0x66f59e:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 66f59e: mov edi, dword ptr [esp + 0x14]
        pc = 0x66f5a2; continue;
      case 0x66f5a2:
        R.eax = (((R.esp + 0x21) | 0)) | 0; // 66f5a2: lea eax, [esp + 0x21]
        R.ecx = (0xa) | 0; // 66f5a6: mov ecx, 0xa
        pc = 0x66f5ab; continue;
      case 0x66f5ab:
        R.m.w8(((R.eax + -0x1) | 0) >>> 0, 0xff); // 66f5ab: mov byte ptr [eax - 1], 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 66f5af: mov byte ptr [eax], 0xff
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 66f5b2: add eax, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 66f5b5: dec ecx
        if (!R.zf) { pc = 0x66f5ab; continue; } // 66f5b6: jne 0x66f5ab
        pc = 0x66f5b8; continue;
      case 0x66f5b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f5b8: mov al, byte ptr [esi]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 66f5ba: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f5bc: test al, al
        if (R.zf) { pc = 0x66f612; continue; } // 66f5be: je 0x66f612
        pc = 0x66f5c0; continue;
      case 0x66f5c0:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 66f5c0: lea ecx, [esp + 0x20]
        pc = 0x66f5c4; continue;
      case 0x66f5c4:
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 66f5c4: cmp al, 0x3c
        if (!R.zf) { pc = 0x66f5ce; continue; } // 66f5c6: jne 0x66f5ce
        pc = 0x66f5c8; continue;
      case 0x66f5c8:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 66f5c8: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 66f5c9: add ecx, 2
        pc = 0x66f5d2; continue; // 66f5cc: jmp 0x66f5d2
      case 0x66f5ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66f5ce: cmp al, 0x7b
        if (R.zf) { pc = 0x66f5d6; continue; } // 66f5d0: je 0x66f5d6
        pc = 0x66f5d2; continue;
      case 0x66f5d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5b, 8); // 66f5d2: cmp al, 0x5b
        if (!R.zf) { pc = 0x66f609; continue; } // 66f5d4: jne 0x66f609
        pc = 0x66f5d6; continue;
      case 0x66f5d6:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 66f5d6: test edx, edx
        if (R.cLE) { pc = 0x66f5f9; continue; } // 66f5d8: jle 0x66f5f9
        pc = 0x66f5da; continue;
      case 0x66f5da:
        R.sub(R.m.u8(((R.esi + R.edx + -0x1) | 0) >>> 0), 0x3e, 8); // 66f5da: cmp byte ptr [esi + edx - 1], 0x3e
        if (!R.zf) { pc = 0x66f5f9; continue; } // 66f5df: jne 0x66f5f9
        pc = 0x66f5e1; continue;
      case 0x66f5e1:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 66f5e1: test ebx, ebx
        if (R.cLE) { pc = 0x66f5f9; continue; } // 66f5e3: jle 0x66f5f9
        pc = 0x66f5e5; continue;
      case 0x66f5e5:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66f5e5: test ebp, ebp
        if (R.zf) { pc = 0x66f5ef; continue; } // 66f5e7: je 0x66f5ef
        pc = 0x66f5e9; continue;
      case 0x66f5e9:
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, 0x0); // 66f5e9: mov byte ptr [ecx - 1], 0
        pc = 0x66f609; continue; // 66f5ed: jmp 0x66f609
      case 0x66f5ef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f5ef: mov al, byte ptr [edi]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 66f5f1: add edi, 4
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f5f4: mov byte ptr [ecx - 1], al
        pc = 0x66f609; continue; // 66f5f7: jmp 0x66f609
      case 0x66f5f9:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66f5f9: test ebp, ebp
        if (R.zf) { pc = 0x66f602; continue; } // 66f5fb: je 0x66f602
        pc = 0x66f5fd; continue;
      case 0x66f5fd:
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 66f5fd: mov byte ptr [ecx], 0
        pc = 0x66f609; continue; // 66f600: jmp 0x66f609
      case 0x66f602:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f602: mov al, byte ptr [edi]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 66f604: add edi, 4
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f607: mov byte ptr [ecx], al
        pc = 0x66f609; continue;
      case 0x66f609:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f609: mov al, byte ptr [esi + edx + 1]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 66f60d: inc edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f60e: test al, al
        if (!R.zf) { pc = 0x66f5c4; continue; } // 66f610: jne 0x66f5c4
        pc = 0x66f612; continue;
      case 0x66f612:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66f612: test ebp, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((0x7e) & 0xff) << 0)) | 0; // 66f614: mov bl, 0x7e
        if (R.zf) { pc = 0x66f63a; continue; } // 66f616: je 0x66f63a
        pc = 0x66f618; continue;
      case 0x66f618:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66f618: xor eax, eax
        R.ecx = (0xa) | 0; // 66f61a: mov ecx, 0xa
        pc = 0x66f61f; continue;
      case 0x66f61f:
        R.m.w8(((R.eax + 0xb6619c) | 0) >>> 0, 0x20); // 66f61f: mov byte ptr [eax + 0xb6619c], 0x20
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f626: inc eax
        R.m.w8(((R.eax + 0xb6619c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66f627: mov byte ptr [eax + 0xb6619c], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f62d: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 66f62e: dec ecx
        if (!R.zf) { pc = 0x66f61f; continue; } // 66f62f: jne 0x66f61f
        pc = 0x66f631; continue;
      case 0x66f631:
        R.m.w8(((R.eax + 0xb6619c) | 0) >>> 0, 0x0); // 66f631: mov byte ptr [eax + 0xb6619c], 0
        pc = 0x66f64d; continue; // 66f638: jmp 0x66f64d
      case 0x66f63a:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 66f63a: mov ecx, dword ptr [esp + 0x38]
        R.push((R.edi >>> 0)); // 66f63e: push edi
        R.push((R.ecx >>> 0)); // 66f63f: push ecx
        R.push(0xb6619c); // 66f640: push 0xb6619c
        R.call(0x9470ce, { n: 3, thisEcx: false, calleeClean: false }); // 66f645: call 0x9470ce
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 66f64a: add esp, 0xc
        pc = 0x66f64d; continue;
      case 0x66f64d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb6619c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f64d: mov al, byte ptr [0xb6619c]
        R.m.w32(((0xb66174) | 0) >>> 0, 0xb6619c); // 66f652: mov dword ptr [0xb66174], 0xb6619c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f65c: test al, al
        if (R.zf) { pc = 0x66f681; continue; } // 66f65e: je 0x66f681
        pc = 0x66f660; continue;
      case 0x66f660:
        R.eax = (0xb6619c) | 0; // 66f660: mov eax, 0xb6619c
        R.ecx = (0xb66178) | 0; // 66f665: mov ecx, 0xb66178
        pc = 0x66f66a; continue;
      case 0x66f66a:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 66f66a: cmp byte ptr [eax], bl
        if (!R.zf) { pc = 0x66f679; continue; } // 66f66c: jne 0x66f679
        pc = 0x66f66e; continue;
      case 0x66f66e:
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 66f66e: lea edx, [eax + 1]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 66f671: mov byte ptr [eax], 0
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 66f674: mov dword ptr [ecx], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 66f676: add ecx, 4
        pc = 0x66f679; continue;
      case 0x66f679:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f679: mov dl, byte ptr [eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f67c: inc eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 66f67d: test dl, dl
        if (!R.zf) { pc = 0x66f66a; continue; } // 66f67f: jne 0x66f66a
        pc = 0x66f681; continue;
      case 0x66f681:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 66f681: mov eax, dword ptr [esp + 0x3c]
        R.m.w8(((0xb669c4) | 0) >>> 0, 0x0); // 66f685: mov byte ptr [0xb669c4], 0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 66f68c: xor esi, esi
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 66f68e: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x66f7c8; continue; } // 66f691: je 0x66f7c8
        pc = 0x66f697; continue;
      case 0x66f697:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 66f697: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 66f69b: lea ecx, [esp + 0x40]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 66f69f: mov dword ptr [esp + 0x1c], ecx
        R.edi = ((R.eax >>> 0)) | 0; // 66f6a3: mov edi, eax
        pc = 0x66f6a5; continue;
      case 0x66f6a5:
        R.sub(R.m.u8(((R.edi + R.esi) | 0) >>> 0), 0x20, 8); // 66f6a5: cmp byte ptr [edi + esi], 0x20
        if (!R.zf) { pc = 0x66f6b2; continue; } // 66f6a9: jne 0x66f6b2
        pc = 0x66f6ab; continue;
      case 0x66f6ab:
        R.m.w8(((0xb669c4) | 0) >>> 0, 0x0); // 66f6ab: mov byte ptr [0xb669c4], 0
        pc = 0x66f6b2; continue;
      case 0x66f6b2:
        R.sub(R.m.u8(((R.edi + R.esi) | 0) >>> 0), 0x7b, 8); // 66f6b2: cmp byte ptr [edi + esi], 0x7b
        if (!R.zf) { pc = 0x66f6df; continue; } // 66f6b6: jne 0x66f6df
        pc = 0x66f6b8; continue;
      case 0x66f6b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f6b8: mov al, byte ptr [edi + esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f6bc: inc esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66f6bd: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f6bf: cmp al, 0x7d
        if (R.zf) { pc = 0x66f6d7; continue; } // 66f6c1: je 0x66f6d7
        pc = 0x66f6c3; continue;
      case 0x66f6c3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f6c3: test al, al
        if (R.zf) { pc = 0x66f6d7; continue; } // 66f6c5: je 0x66f6d7
        pc = 0x66f6c7; continue;
      case 0x66f6c7:
        R.m.w8(((R.ecx + 0xb669c4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f6c7: mov byte ptr [ecx + 0xb669c4], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f6cd: mov al, byte ptr [edi + esi + 1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66f6d1: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f6d2: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f6d3: cmp al, 0x7d
        if (!R.zf) { pc = 0x66f6c3; continue; } // 66f6d5: jne 0x66f6c3
        pc = 0x66f6d7; continue;
      case 0x66f6d7:
        R.m.w8(((R.ecx + 0xb669c4) | 0) >>> 0, 0x0); // 66f6d7: mov byte ptr [ecx + 0xb669c4], 0
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f6de: inc esi
        pc = 0x66f6df; continue;
      case 0x66f6df:
        R.sub(R.m.u8(((R.edi + R.esi) | 0) >>> 0), 0x8, 8); // 66f6df: cmp byte ptr [edi + esi], 8
        if (!R.zf) { pc = 0x66f793; continue; } // 66f6e3: jne 0x66f793
        pc = 0x66f6e9; continue;
      case 0x66f6e9:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66f6e9: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 66f6ed: mov edx, dword ptr [edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.edx * 2 + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f6ef: mov bl, byte ptr [esp + edx*2 + 0x20]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 66f6f3: cmp bl, 0xff
        if (!R.zf) { pc = 0x66f707; continue; } // 66f6f6: jne 0x66f707
        pc = 0x66f6f8; continue;
      case 0x66f6f8:
        R.sub(R.m.u8(((R.esp + R.edx * 2 + 0x21) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 66f6f8: cmp byte ptr [esp + edx*2 + 0x21], bl
        if (!R.zf) { pc = 0x66f707; continue; } // 66f6fc: jne 0x66f707
        pc = 0x66f6fe; continue;
      case 0x66f6fe:
        R.eax = (R.m.u32(((R.edx * 4 + 0xb66174) | 0) >>> 0)) | 0; // 66f6fe: mov eax, dword ptr [edx*4 + 0xb66174]
        pc = 0x66f762; continue; // 66f705: jmp 0x66f762
      case 0x66f707:
        R.m.w8(((0xb671ec) | 0) >>> 0, 0x0); // 66f707: mov byte ptr [0xb671ec], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f70e: mov al, byte ptr [edi + esi + 1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66f712: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66f714: cmp al, 0x7b
        if (!R.zf) { pc = 0x66f73e; continue; } // 66f716: jne 0x66f73e
        pc = 0x66f718; continue;
      case 0x66f718:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f718: mov al, byte ptr [edi + esi + 2]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 66f71c: add esi, 2
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f71f: cmp al, 0x7d
        if (R.zf) { pc = 0x66f737; continue; } // 66f721: je 0x66f737
        pc = 0x66f723; continue;
      case 0x66f723:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f723: test al, al
        if (R.zf) { pc = 0x66f737; continue; } // 66f725: je 0x66f737
        pc = 0x66f727; continue;
      case 0x66f727:
        R.m.w8(((R.ecx + 0xb671ec) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f727: mov byte ptr [ecx + 0xb671ec], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f72d: mov al, byte ptr [edi + esi + 1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66f731: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f732: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f733: cmp al, 0x7d
        if (!R.zf) { pc = 0x66f723; continue; } // 66f735: jne 0x66f723
        pc = 0x66f737; continue;
      case 0x66f737:
        R.m.w8(((R.ecx + 0xb671ec) | 0) >>> 0, 0x0); // 66f737: mov byte ptr [ecx + 0xb671ec], 0
        pc = 0x66f73e; continue;
      case 0x66f73e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx * 2 + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f73e: mov al, byte ptr [esp + edx*2 + 0x21]
        R.ecx = (R.m.u32(((R.edx * 4 + 0xb66174) | 0) >>> 0)) | 0; // 66f742: mov ecx, dword ptr [edx*4 + 0xb66174]
        R.push((R.eax >>> 0)); // 66f749: push eax
        R.push((R.ebx >>> 0)); // 66f74a: push ebx
        R.push(0xb671ec); // 66f74b: push 0xb671ec
        R.push(0xb669c4); // 66f750: push 0xb669c4
        R.push((R.ecx >>> 0)); // 66f755: push ecx
        R.call(0x6701f0, { n: 5, thisEcx: false, calleeClean: false }); // 66f756: call 0x6701f0
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 66f75b: mov edi, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66f75f: add esp, 0x14
        pc = 0x66f762; continue;
      case 0x66f762:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f762: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f764: test cl, cl
        if (R.zf) { pc = 0x66f778; continue; } // 66f766: je 0x66f778
        pc = 0x66f768; continue;
      case 0x66f768:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66f768: mov edx, dword ptr [esp + 0x18]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 66f76c: inc ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f76d: inc eax
        R.m.w8(((R.edx + R.ebp + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66f76e: mov byte ptr [edx + ebp - 1], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f772: mov cl, byte ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f774: test cl, cl
        if (!R.zf) { pc = 0x66f768; continue; } // 66f776: jne 0x66f768
        pc = 0x66f778; continue;
      case 0x66f778:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66f778: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f77c: mov al, byte ptr [edi + esi + 1]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 66f780: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f783: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 66f784: cmp al, 0x20
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 66f786: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x66f793; continue; } // 66f78a: jne 0x66f793
        pc = 0x66f78c; continue;
      case 0x66f78c:
        R.m.w8(((0xb669c4) | 0) >>> 0, 0x0); // 66f78c: mov byte ptr [0xb669c4], 0
        pc = 0x66f793; continue;
      case 0x66f793:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f793: mov al, byte ptr [edi + esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f796: test al, al
        if (R.zf) { pc = 0x66f7c4; continue; } // 66f798: je 0x66f7c4
        pc = 0x66f79a; continue;
      case 0x66f79a:
        R.sub(((R.eax >>> 0) & 0xff), 0x25, 8); // 66f79a: cmp al, 0x25
        if (!R.zf) { pc = 0x66f7ab; continue; } // 66f79c: jne 0x66f7ab
        pc = 0x66f79e; continue;
      case 0x66f79e:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 66f79e: cmp byte ptr [esp + 0x13], al
        if (!R.zf) { pc = 0x66f7ab; continue; } // 66f7a2: jne 0x66f7ab
        pc = 0x66f7a4; continue;
      case 0x66f7a4:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x20); // 66f7a4: mov byte ptr [esp + 0x13], 0x20
        pc = 0x66f7b7; continue; // 66f7a9: jmp 0x66f7b7
      case 0x66f7ab:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66f7ab: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f7af: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f7b3: mov byte ptr [ecx + ebp], al
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 66f7b6: inc ebp
        pc = 0x66f7b7; continue;
      case 0x66f7b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f7b7: mov al, byte ptr [edi + esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f7bb: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f7bc: test al, al
        if (!R.zf) { pc = 0x66f6a5; continue; } // 66f7be: jne 0x66f6a5
        pc = 0x66f7c4; continue;
      case 0x66f7c4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 66f7c4: mov dword ptr [esp + 0x14], ebp
        pc = 0x66f7c8; continue;
      case 0x66f7c8:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66f7c8: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 66f7cc: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.edx + R.eax) | 0) >>> 0, 0x0); // 66f7d0: mov byte ptr [edx + eax], 0
        pc = 0x66fb54; continue; // 66f7d4: jmp 0x66fb54
      case 0x66f7d9:
        R.ebx = (R.m.u32(((0xb679f4) | 0) >>> 0)) | 0; // 66f7d9: mov ebx, dword ptr [0xb679f4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 66f7df: test ebx, ebx
        if (!R.zf) { pc = 0x66f7ee; continue; } // 66f7e1: jne 0x66f7ee
        pc = 0x66f7e3; continue;
      case 0x66f7e3:
        R.ecx = (((R.esp + 0x594) | 0)) | 0; // 66f7e3: lea ecx, [esp + 0x594]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 66f7ea: mov dword ptr [esp + 0x14], ecx
        pc = 0x66f7ee; continue;
      case 0x66f7ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f7ee: mov cl, byte ptr [esi]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66f7f0: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66f7f4: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f7f6: test cl, cl
        if (R.zf) { pc = 0x66f8e3; continue; } // 66f7f8: je 0x66f8e3
        pc = 0x66f7fe; continue;
      case 0x66f7fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f7fe: mov cl, byte ptr [esi + eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x7b, 8); // 66f801: cmp cl, 0x7b
        if (R.zf) { pc = 0x66f80b; continue; } // 66f804: je 0x66f80b
        pc = 0x66f806; continue;
      case 0x66f806:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5b, 8); // 66f806: cmp cl, 0x5b
        if (!R.zf) { pc = 0x66f82a; continue; } // 66f809: jne 0x66f82a
        pc = 0x66f80b; continue;
      case 0x66f80b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 66f80b: test ebx, ebx
        if (!R.zf) { pc = 0x66f814; continue; } // 66f80d: jne 0x66f814
        pc = 0x66f80f; continue;
      case 0x66f80f:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x4, 32)); // 66f80f: add dword ptr [esp + 0x14], 4
        pc = 0x66f814; continue;
      case 0x66f814:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f814: mov dl, byte ptr [esi + eax + 1]
        R.sub(((R.edx >>> 0) & 0xff), 0x7d, 8); // 66f818: cmp dl, 0x7d
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f81b: je 0x66f8d6
        pc = 0x66f821; continue;
      case 0x66f821:
        R.sub(((R.edx >>> 0) & 0xff), 0x5d, 8); // 66f821: cmp dl, 0x5d
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f824: je 0x66f8d6
        pc = 0x66f82a; continue;
      case 0x66f82a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7d, 8); // 66f82a: cmp cl, 0x7d
        if (R.zf) { pc = 0x66f834; continue; } // 66f82d: je 0x66f834
        pc = 0x66f82f; continue;
      case 0x66f82f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5d, 8); // 66f82f: cmp cl, 0x5d
        if (!R.zf) { pc = 0x66f852; continue; } // 66f832: jne 0x66f852
        pc = 0x66f834; continue;
      case 0x66f834:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f834: test eax, eax
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f836: je 0x66f8d6
        pc = 0x66f83c; continue;
      case 0x66f83c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f83c: mov dl, byte ptr [esi + eax - 1]
        R.sub(((R.edx >>> 0) & 0xff), 0x7b, 8); // 66f840: cmp dl, 0x7b
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f843: je 0x66f8d6
        pc = 0x66f849; continue;
      case 0x66f849:
        R.sub(((R.edx >>> 0) & 0xff), 0x5b, 8); // 66f849: cmp dl, 0x5b
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f84c: je 0x66f8d6
        pc = 0x66f852; continue;
      case 0x66f852:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3c, 8); // 66f852: cmp cl, 0x3c
        if (!R.zf) { pc = 0x66f86a; continue; } // 66f855: jne 0x66f86a
        pc = 0x66f857; continue;
      case 0x66f857:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f857: test cl, cl
        if (R.zf) { pc = 0x66f865; continue; } // 66f859: je 0x66f865
        pc = 0x66f85b; continue;
      case 0x66f85b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f85b: mov cl, byte ptr [esi + eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f85f: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x25, 8); // 66f860: cmp cl, 0x25
        if (!R.zf) { pc = 0x66f857; continue; } // 66f863: jne 0x66f857
        pc = 0x66f865; continue;
      case 0x66f865:
        R.ebp = (0x1) | 0; // 66f865: mov ebp, 1
        pc = 0x66f86a; continue;
      case 0x66f86a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f86a: mov cl, byte ptr [esi + eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 66f86d: cmp cl, 0x20
        if (!R.zf) { pc = 0x66f8c8; continue; } // 66f870: jne 0x66f8c8
        pc = 0x66f872; continue;
      case 0x66f872:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66f872: test ebp, ebp
        if (R.zf) { pc = 0x66f8c8; continue; } // 66f874: je 0x66f8c8
        pc = 0x66f876; continue;
      case 0x66f876:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f876: test cl, cl
        if (R.zf) { pc = 0x66f884; continue; } // 66f878: je 0x66f884
        pc = 0x66f87a; continue;
      case 0x66f87a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f87a: mov cl, byte ptr [esi + eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f87e: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x3e, 8); // 66f87f: cmp cl, 0x3e
        if (!R.zf) { pc = 0x66f876; continue; } // 66f882: jne 0x66f876
        pc = 0x66f884; continue;
      case 0x66f884:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f884: mov cl, byte ptr [esi + eax + 1]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 66f888: xor ebp, ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f88a: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x7b, 8); // 66f88b: cmp cl, 0x7b
        if (R.zf) { pc = 0x66f895; continue; } // 66f88e: je 0x66f895
        pc = 0x66f890; continue;
      case 0x66f890:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5b, 8); // 66f890: cmp cl, 0x5b
        if (!R.zf) { pc = 0x66f8ac; continue; } // 66f893: jne 0x66f8ac
        pc = 0x66f895; continue;
      case 0x66f895:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 66f895: test ebx, ebx
        if (!R.zf) { pc = 0x66f89e; continue; } // 66f897: jne 0x66f89e
        pc = 0x66f899; continue;
      case 0x66f899:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x4, 32)); // 66f899: add dword ptr [esp + 0x14], 4
        pc = 0x66f89e; continue;
      case 0x66f89e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f89e: mov dl, byte ptr [esi + eax + 1]
        R.sub(((R.edx >>> 0) & 0xff), 0x7d, 8); // 66f8a2: cmp dl, 0x7d
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f8a5: je 0x66f8d6
        pc = 0x66f8a7; continue;
      case 0x66f8a7:
        R.sub(((R.edx >>> 0) & 0xff), 0x5d, 8); // 66f8a7: cmp dl, 0x5d
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f8aa: je 0x66f8d6
        pc = 0x66f8ac; continue;
      case 0x66f8ac:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7d, 8); // 66f8ac: cmp cl, 0x7d
        if (R.zf) { pc = 0x66f8b6; continue; } // 66f8af: je 0x66f8b6
        pc = 0x66f8b1; continue;
      case 0x66f8b1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5d, 8); // 66f8b1: cmp cl, 0x5d
        if (!R.zf) { pc = 0x66f8c8; continue; } // 66f8b4: jne 0x66f8c8
        pc = 0x66f8b6; continue;
      case 0x66f8b6:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f8b6: test eax, eax
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f8b8: je 0x66f8d6
        pc = 0x66f8ba; continue;
      case 0x66f8ba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f8ba: mov dl, byte ptr [esi + eax - 1]
        R.sub(((R.edx >>> 0) & 0xff), 0x7b, 8); // 66f8be: cmp dl, 0x7b
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f8c1: je 0x66f8d6
        pc = 0x66f8c3; continue;
      case 0x66f8c3:
        R.sub(((R.edx >>> 0) & 0xff), 0x5b, 8); // 66f8c3: cmp dl, 0x5b
        if (R.zf) { pc = 0x66f8d6; continue; } // 66f8c6: je 0x66f8d6
        pc = 0x66f8c8; continue;
      case 0x66f8c8:
        R.m.w8(((R.edi + 0xb6619c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66f8c8: mov byte ptr [edi + 0xb6619c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f8ce: mov cl, byte ptr [esi + eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66f8d1: inc edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f8d2: test cl, cl
        if (R.zf) { pc = 0x66f8e3; continue; } // 66f8d4: je 0x66f8e3
        pc = 0x66f8d6; continue;
      case 0x66f8d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f8d6: mov cl, byte ptr [esi + eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66f8da: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66f8db: test cl, cl
        if (!R.zf) { pc = 0x66f7fe; continue; } // 66f8dd: jne 0x66f7fe
        pc = 0x66f8e3; continue;
      case 0x66f8e3:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 66f8e3: test ebx, ebx
        R.m.w8(((R.edi + 0xb6619c) | 0) >>> 0, 0x0); // 66f8e5: mov byte ptr [edi + 0xb6619c], 0
        if (!R.zf) { pc = 0x66fb54; continue; } // 66f8ec: jne 0x66fb54
        pc = 0x66f8f2; continue;
      case 0x66f8f2:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 66f8f2: mov edx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66f8f6: mov esi, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 66f8fa: push edx
        R.push(0xb6619c); // 66f8fb: push 0xb6619c
        R.push((R.esi >>> 0)); // 66f900: push esi
        R.call(0x9470ce, { n: 0, thisEcx: false, calleeClean: false }); // 66f901: call 0x9470ce
        R.push(0x9ed914); // 66f906: push 0x9ed914
        R.push((R.esi >>> 0)); // 66f90b: push esi
        R.call(0x945a60, { n: 5, thisEcx: false, calleeClean: false }); // 66f90c: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66f911: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f914: test eax, eax
        if (!R.zf) { pc = 0x66f92e; continue; } // 66f916: jne 0x66f92e
        pc = 0x66f918; continue;
      case 0x66f918:
        R.push(0x9ed910); // 66f918: push 0x9ed910
        R.push((R.esi >>> 0)); // 66f91d: push esi
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 66f91e: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 66f923: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66f926: test eax, eax
        if (R.zf) { pc = 0x66fb54; continue; } // 66f928: je 0x66fb54
        pc = 0x66f92e; continue;
      case 0x66f92e:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66f92e: mov ebp, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66f932: or ecx, 0xffffffff
        R.edi = ((R.ebp >>> 0)) | 0; // 66f935: mov edi, ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66f937: xor eax, eax
        R.str('repne scasb'); // 66f939: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66f93b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 66f93d: dec ecx
        R.sub((R.ecx >>> 0), 0x3e8, 32); // 66f93e: cmp ecx, 0x3e8
        if (!R.cf) { pc = 0x66fb54; continue; } // 66f944: jae 0x66fb54
        pc = 0x66f94a; continue;
      case 0x66f94a:
        R.edi = ((R.ebp >>> 0)) | 0; // 66f94a: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66f94c: or ecx, 0xffffffff
        R.str('repne scasb'); // 66f94f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66f951: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66f953: sub edi, ecx
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 66f955: lea edx, [esp + 0x194]
        R.eax = ((R.ecx >>> 0)) | 0; // 66f95c: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66f95e: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66f960: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66f962: shr ecx, 2
        R.str('rep movsd'); // 66f965: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66f967: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66f969: and ecx, 3
        R.str('rep movsb'); // 66f96c: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f96e: mov al, byte ptr [esp + 0x194]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 66f975: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 66f977: xor edi, edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66f979: test al, al
        if (R.zf) { pc = 0x66fb50; continue; } // 66f97b: je 0x66fb50
        pc = 0x66f981; continue;
      case 0x66f981:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f981: mov al, byte ptr [esp + esi + 0x194]
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66f988: cmp al, 0x7b
        if (R.zf) { pc = 0x66f99a; continue; } // 66f98a: je 0x66f99a
        pc = 0x66f98c; continue;
      case 0x66f98c:
        R.sub(((R.eax >>> 0) & 0xff), 0x5b, 8); // 66f98c: cmp al, 0x5b
        if (R.zf) { pc = 0x66f99a; continue; } // 66f98e: je 0x66f99a
        pc = 0x66f990; continue;
      case 0x66f990:
        R.m.w8(((R.edi + R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f990: mov byte ptr [edi + ebp], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66f993: inc edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f994: inc esi
        pc = 0x66fb41; continue; // 66f995: jmp 0x66fb41
      case 0x66f99a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 66f99a: test esi, esi
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x0); // 66f99c: mov byte ptr [esp + 0x130], 0
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, 0x0); // 66f9a4: mov byte ptr [esp + 0x68], 0
        if (R.zf) { pc = 0x66fa7a; continue; } // 66f9a9: je 0x66fa7a
        pc = 0x66f9af; continue;
      case 0x66f9af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x193) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f9af: mov al, byte ptr [esp + esi + 0x193]
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 66f9b6: cmp al, 0x20
        if (R.zf) { pc = 0x66fa7a; continue; } // 66f9b8: je 0x66fa7a
        pc = 0x66f9be; continue;
      case 0x66f9be:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 66f9be: cmp al, 0xa
        if (R.zf) { pc = 0x66fa7a; continue; } // 66f9c0: je 0x66fa7a
        pc = 0x66f9c6; continue;
      case 0x66f9c6:
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 66f9c6: lea ecx, [esi + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 66f9c9: xor edx, edx
        R.esi = ((R.ecx >>> 0)) | 0; // 66f9cb: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f9cd: mov al, byte ptr [esp + esi + 0x194]
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f9d4: cmp al, 0x7d
        if (R.zf) { pc = 0x66f9e9; continue; } // 66f9d6: je 0x66f9e9
        pc = 0x66f9d8; continue;
      case 0x66f9d8:
        R.m.w8(((R.esp + R.edx + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66f9d8: mov byte ptr [esp + edx + 0x68], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f9dc: mov al, byte ptr [esp + esi + 0x195]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 66f9e3: inc edx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f9e4: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66f9e5: cmp al, 0x7d
        if (!R.zf) { pc = 0x66f9d8; continue; } // 66f9e7: jne 0x66f9d8
        pc = 0x66f9e9; continue;
      case 0x66f9e9:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66f9e9: inc esi
        R.m.w8(((R.esp + R.edx + 0x68) | 0) >>> 0, 0x0); // 66f9ea: mov byte ptr [esp + edx + 0x68], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 66f9ef: test ecx, ecx
        if (R.zf) { pc = 0x66fa0c; continue; } // 66f9f1: je 0x66fa0c
        pc = 0x66f9f3; continue;
      case 0x66f9f3:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 66f9f3: test edi, edi
        if (R.zf) { pc = 0x66fa0c; continue; } // 66f9f5: je 0x66fa0c
        pc = 0x66f9f7; continue;
      case 0x66f9f7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66f9f7: mov al, byte ptr [esp + ecx + 0x194]
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 66f9fe: cmp al, 0x20
        if (R.zf) { pc = 0x66fa0c; continue; } // 66fa00: je 0x66fa0c
        pc = 0x66fa02; continue;
      case 0x66fa02:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 66fa02: cmp al, 0xa
        if (R.zf) { pc = 0x66fa0c; continue; } // 66fa04: je 0x66fa0c
        pc = 0x66fa06; continue;
      case 0x66fa06:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 66fa06: dec ecx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 66fa07: dec edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 66fa08: test ecx, ecx
        if (!R.zf) { pc = 0x66f9f3; continue; } // 66fa0a: jne 0x66f9f3
        pc = 0x66fa0c; continue;
      case 0x66fa0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x193) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa0c: mov al, byte ptr [esp + ecx + 0x193]
        R.ecx = (((R.esp + R.ecx + 0x193) | 0)) | 0; // 66fa13: lea ecx, [esp + ecx + 0x193]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 66fa1a: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66fa1c: cmp al, 0x7b
        if (R.zf) { pc = 0x66fa36; continue; } // 66fa1e: je 0x66fa36
        pc = 0x66fa20; continue;
      case 0x66fa20:
        R.sub(((R.eax >>> 0) & 0xff), 0x5b, 8); // 66fa20: cmp al, 0x5b
        if (R.zf) { pc = 0x66fa36; continue; } // 66fa22: je 0x66fa36
        pc = 0x66fa24; continue;
      case 0x66fa24:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa24: mov al, byte ptr [ecx]
        R.m.w8(((R.esp + R.edx + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66fa26: mov byte ptr [esp + edx + 0xcc], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa2d: mov al, byte ptr [ecx + 1]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 66fa30: inc edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fa31: inc ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66fa32: cmp al, 0x7b
        if (!R.zf) { pc = 0x66fa20; continue; } // 66fa34: jne 0x66fa20
        pc = 0x66fa36; continue;
      case 0x66fa36:
        R.m.w8(((R.esp + R.edx + 0xcc) | 0) >>> 0, 0x0); // 66fa36: mov byte ptr [esp + edx + 0xcc], 0
        R.push(0x64); // 66fa3e: push 0x64
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 66fa40: lea ecx, [esp + 0x6c]
        R.push(0x64); // 66fa44: push 0x64
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 66fa46: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 66fa4d: push ecx
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 66fa4e: lea eax, [esp + 0xd8]
        R.push((R.edx >>> 0)); // 66fa55: push edx
        R.push((R.eax >>> 0)); // 66fa56: push eax
        R.call(0x6701f0, { n: 5, thisEcx: false, calleeClean: false }); // 66fa57: call 0x6701f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa5c: mov cl, byte ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66fa5e: add esp, 0x14
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66fa61: test cl, cl
        if (R.zf) { pc = 0x66fb41; continue; } // 66fa63: je 0x66fb41
        pc = 0x66fa69; continue;
      case 0x66fa69:
        R.m.w8(((R.edi + R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66fa69: mov byte ptr [edi + ebp], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa6c: mov cl, byte ptr [eax + 1]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66fa6f: inc edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66fa70: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66fa71: test cl, cl
        if (!R.zf) { pc = 0x66fa69; continue; } // 66fa73: jne 0x66fa69
        pc = 0x66fa75; continue;
      case 0x66fa75:
        pc = 0x66fb41; continue; // 66fa75: jmp 0x66fb41
      case 0x66fa7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa7a: mov al, byte ptr [esp + esi + 0x195]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66fa81: xor ecx, ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66fa83: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66fa84: cmp al, 0x7d
        if (R.zf) { pc = 0x66fa9c; continue; } // 66fa86: je 0x66fa9c
        pc = 0x66fa88; continue;
      case 0x66fa88:
        R.m.w8(((R.esp + R.ecx + 0x130) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66fa88: mov byte ptr [esp + ecx + 0x130], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa8f: mov al, byte ptr [esp + esi + 0x195]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fa96: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66fa97: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66fa98: cmp al, 0x7d
        if (!R.zf) { pc = 0x66fa88; continue; } // 66fa9a: jne 0x66fa88
        pc = 0x66fa9c; continue;
      case 0x66fa9c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fa9c: mov al, byte ptr [esp + esi + 0x195]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66faa3: inc esi
        R.m.w8(((R.esp + R.ecx + 0x130) | 0) >>> 0, 0x0); // 66faa4: mov byte ptr [esp + ecx + 0x130], 0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66faac: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66faae: test al, al
        if (R.zf) { pc = 0x66fad2; continue; } // 66fab0: je 0x66fad2
        pc = 0x66fab2; continue;
      case 0x66fab2:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 66fab2: cmp al, 0x20
        if (R.zf) { pc = 0x66fad2; continue; } // 66fab4: je 0x66fad2
        pc = 0x66fab6; continue;
      case 0x66fab6:
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66fab6: cmp al, 0x7b
        if (R.zf) { pc = 0x66fad2; continue; } // 66fab8: je 0x66fad2
        pc = 0x66faba; continue;
      case 0x66faba:
        R.sub(((R.eax >>> 0) & 0xff), 0x5b, 8); // 66faba: cmp al, 0x5b
        if (R.zf) { pc = 0x66fad2; continue; } // 66fabc: je 0x66fad2
        pc = 0x66fabe; continue;
      case 0x66fabe:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66fabe: inc esi
        R.m.w8(((R.esp + R.ecx + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66fabf: mov byte ptr [esp + ecx + 0xcc], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fac6: inc ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fac7: mov al, byte ptr [esp + esi + 0x194]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66face: test al, al
        if (!R.zf) { pc = 0x66fab2; continue; } // 66fad0: jne 0x66fab2
        pc = 0x66fad2; continue;
      case 0x66fad2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fad2: mov al, byte ptr [esp + esi + 0x194]
        R.m.w8(((R.esp + R.ecx + 0xcc) | 0) >>> 0, 0x0); // 66fad9: mov byte ptr [esp + ecx + 0xcc], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x7b, 8); // 66fae1: cmp al, 0x7b
        if (R.zf) { pc = 0x66fae9; continue; } // 66fae3: je 0x66fae9
        pc = 0x66fae5; continue;
      case 0x66fae5:
        R.sub(((R.eax >>> 0) & 0xff), 0x5b, 8); // 66fae5: cmp al, 0x5b
        if (!R.zf) { pc = 0x66fb0e; continue; } // 66fae7: jne 0x66fb0e
        pc = 0x66fae9; continue;
      case 0x66fae9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fae9: mov al, byte ptr [esp + esi + 0x195]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66faf0: xor ecx, ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66faf2: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66faf3: cmp al, 0x7d
        if (R.zf) { pc = 0x66fb08; continue; } // 66faf5: je 0x66fb08
        pc = 0x66faf7; continue;
      case 0x66faf7:
        R.m.w8(((R.esp + R.ecx + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 66faf7: mov byte ptr [esp + ecx + 0x68], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x195) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fafb: mov al, byte ptr [esp + esi + 0x195]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fb02: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66fb03: inc esi
        R.sub(((R.eax >>> 0) & 0xff), 0x7d, 8); // 66fb04: cmp al, 0x7d
        if (!R.zf) { pc = 0x66faf7; continue; } // 66fb06: jne 0x66faf7
        pc = 0x66fb08; continue;
      case 0x66fb08:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 66fb08: inc esi
        R.m.w8(((R.esp + R.ecx + 0x68) | 0) >>> 0, 0x0); // 66fb09: mov byte ptr [esp + ecx + 0x68], 0
        pc = 0x66fb0e; continue;
      case 0x66fb0e:
        R.push(0x64); // 66fb0e: push 0x64
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 66fb10: lea ecx, [esp + 0x6c]
        R.push(0x64); // 66fb14: push 0x64
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 66fb16: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 66fb1d: push ecx
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 66fb1e: lea eax, [esp + 0xd8]
        R.push((R.edx >>> 0)); // 66fb25: push edx
        R.push((R.eax >>> 0)); // 66fb26: push eax
        R.call(0x6701f0, { n: 5, thisEcx: false, calleeClean: false }); // 66fb27: call 0x6701f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fb2c: mov cl, byte ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66fb2e: add esp, 0x14
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66fb31: test cl, cl
        if (R.zf) { pc = 0x66fb41; continue; } // 66fb33: je 0x66fb41
        pc = 0x66fb35; continue;
      case 0x66fb35:
        R.m.w8(((R.edi + R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66fb35: mov byte ptr [edi + ebp], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fb38: mov cl, byte ptr [eax + 1]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66fb3b: inc edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66fb3c: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 66fb3d: test cl, cl
        if (!R.zf) { pc = 0x66fb35; continue; } // 66fb3f: jne 0x66fb35
        pc = 0x66fb41; continue;
      case 0x66fb41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fb41: mov al, byte ptr [esp + esi + 0x194]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 66fb48: test al, al
        if (!R.zf) { pc = 0x66f981; continue; } // 66fb4a: jne 0x66f981
        pc = 0x66fb50; continue;
      case 0x66fb50:
        R.m.w8(((R.edi + R.ebp) | 0) >>> 0, 0x0); // 66fb50: mov byte ptr [edi + ebp], 0
        pc = 0x66fb54; continue;
      case 0x66fb54:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 66fb54: mov eax, dword ptr [esp + 0x34]
        R.edi = (R.pop()) | 0; // 66fb58: pop edi
        R.esi = (R.pop()) | 0; // 66fb59: pop esi
        R.ebp = (R.pop()) | 0; // 66fb5a: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fb5b: test eax, eax
        R.m.w32(((R.esp + 0x578) | 0) >>> 0, 0xffffffff); // 66fb5d: mov dword ptr [esp + 0x578], 0xffffffff
        R.ebx = (R.pop()) | 0; // 66fb68: pop ebx
        if (R.zf) { pc = 0x66fb74; continue; } // 66fb69: je 0x66fb74
        pc = 0x66fb6b; continue;
      case 0x66fb6b:
        R.push((R.eax >>> 0)); // 66fb6b: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fb6c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fb71: add esp, 4
        pc = 0x66fb74; continue;
      case 0x66fb74:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 66fb74: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fb78: test eax, eax
        if (R.zf) { pc = 0x66fb85; continue; } // 66fb7a: je 0x66fb85
        pc = 0x66fb7c; continue;
      case 0x66fb7c:
        R.push((R.eax >>> 0)); // 66fb7c: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fb7d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fb82: add esp, 4
        pc = 0x66fb85; continue;
      case 0x66fb85:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 66fb85: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fb89: test eax, eax
        if (R.zf) { pc = 0x66fb96; continue; } // 66fb8b: je 0x66fb96
        pc = 0x66fb8d; continue;
      case 0x66fb8d:
        R.push((R.eax >>> 0)); // 66fb8d: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fb8e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fb93: add esp, 4
        pc = 0x66fb96; continue;
      case 0x66fb96:
        R.ecx = (R.m.u32(((R.esp + 0x56c) | 0) >>> 0)) | 0; // 66fb96: mov ecx, dword ptr [esp + 0x56c]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 66fb9d: mov eax, dword ptr [esp + 8]
        /* fs */ // 66fba1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x578, 32)) | 0; // 66fba8: add esp, 0x578
        return R.ret(0); // 66fbae: ret 
      default: throw new Error(`f_66f4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
