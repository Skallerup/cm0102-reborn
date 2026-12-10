// 0x94b3e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b2a0=0, 94c552=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b3e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b3e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b3e0:
        R.push((R.ebp >>> 0)); // 94b3e0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94b3e1: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 94b3e3: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 94b3e6: push ebx
        R.push((R.esi >>> 0)); // 94b3e7: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94b3e8: mov esi, dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 94b3eb: push edi
        R.sub((R.esi >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94b3ec: cmp esi, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x94b5bd; continue; } // 94b3f2: jae 0x94b5bd
        pc = 0x94b3f8; continue;
      case 0x94b3f8:
        R.eax = ((R.esi >>> 0)) | 0; // 94b3f8: mov eax, esi
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94b3fa: and esi, 0x1f
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 94b3fd: sar eax, 5
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94b400: shl esi, 3
        R.ebx = (((R.eax * 4 + 0xde42e0) | 0)) | 0; // 94b403: lea ebx, [eax*4 + 0xde42e0]
        R.eax = (R.m.u32(((R.eax * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 94b40a: mov eax, dword ptr [eax*4 + 0xde42e0]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94b411: add eax, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b413: mov dl, byte ptr [eax + 4]
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 94b416: test dl, 1
        if (R.zf) { pc = 0x94b5bd; continue; } // 94b419: je 0x94b5bd
        pc = 0x94b41f; continue;
      case 0x94b41f:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x8) | 0) >>> 0) & 0x0, 32)); // 94b41f: and dword ptr [ebp - 8], 0
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94b423: mov edi, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 0x0, 32); // 94b426: cmp dword ptr [ebp + 0x10], 0
        R.ecx = ((R.edi >>> 0)) | 0; // 94b42a: mov ecx, edi
        if (R.zf) { pc = 0x94b495; continue; } // 94b42c: je 0x94b495
        pc = 0x94b42e; continue;
      case 0x94b42e:
        R.logic(((R.edx >>> 0) & 0xff) & 0x2, 8); // 94b42e: test dl, 2
        if (!R.zf) { pc = 0x94b495; continue; } // 94b431: jne 0x94b495
        pc = 0x94b433; continue;
      case 0x94b433:
        R.logic(((R.edx >>> 0) & 0xff) & 0x48, 8); // 94b433: test dl, 0x48
        if (R.zf) { pc = 0x94b455; continue; } // 94b436: je 0x94b455
        pc = 0x94b438; continue;
      case 0x94b438:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b438: mov al, byte ptr [eax + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 94b43b: cmp al, 0xa
        if (R.zf) { pc = 0x94b455; continue; } // 94b43d: je 0x94b455
        pc = 0x94b43f; continue;
      case 0x94b43f:
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), -1, 32)); // 94b43f: dec dword ptr [ebp + 0x10]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94b442: mov byte ptr [edi], al
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b444: mov eax, dword ptr [ebx]
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 94b446: lea ecx, [edi + 1]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x1); // 94b449: mov dword ptr [ebp - 8], 1
        R.m.w8(((R.eax + R.esi + 0x5) | 0) >>> 0, 0xa); // 94b450: mov byte ptr [eax + esi + 5], 0xa
        pc = 0x94b455; continue;
      case 0x94b455:
        R.eax = (((R.ebp + -0xc) | 0)) | 0; // 94b455: lea eax, [ebp - 0xc]
        R.push(0x0); // 94b458: push 0
        R.push((R.eax >>> 0)); // 94b45a: push eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b45b: mov eax, dword ptr [ebx]
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 94b45d: push dword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 94b460: push ecx
        R.push(R.m.u32(((R.eax + R.esi) | 0) >>> 0)); // 94b461: push dword ptr [eax + esi]
        R.api('kernel32.dll!ReadFile'); // 94b464: call dword ptr [0x9670e4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b46a: test eax, eax
        if (!R.zf) { pc = 0x94b4a8; continue; } // 94b46c: jne 0x94b4a8
        pc = 0x94b46e; continue;
      case 0x94b46e:
        R.api('kernel32.dll!GetLastError'); // 94b46e: call dword ptr [0x9670e8]
        R.push(0x5); // 94b474: push 5
        R.ecx = (R.pop()) | 0; // 94b476: pop ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94b477: cmp eax, ecx
        if (!R.zf) { pc = 0x94b490; continue; } // 94b479: jne 0x94b490
        pc = 0x94b47b; continue;
      case 0x94b47b:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94b47b: mov dword ptr [0xde2f8c], 9
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.ecx >>> 0)); // 94b485: mov dword ptr [0xde2f90], ecx
        pc = 0x94b5ce; continue; // 94b48b: jmp 0x94b5ce
      case 0x94b490:
        R.sub((R.eax >>> 0), 0x6d, 32); // 94b490: cmp eax, 0x6d
        if (!R.zf) { pc = 0x94b49c; continue; } // 94b493: jne 0x94b49c
        pc = 0x94b495; continue;
      case 0x94b495:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94b495: xor eax, eax
        pc = 0x94b5d1; continue; // 94b497: jmp 0x94b5d1
      case 0x94b49c:
        R.push((R.eax >>> 0)); // 94b49c: push eax
        R.call(0x94b2a0, { n: 0, thisEcx: false, calleeClean: false }); // 94b49d: call 0x94b2a0
        R.ecx = (R.pop()) | 0; // 94b4a2: pop ecx
        pc = 0x94b5ce; continue; // 94b4a3: jmp 0x94b5ce
      case 0x94b4a8:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b4a8: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 94b4aa: mov edx, dword ptr [ebp - 0xc]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.add(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), (R.edx >>> 0), 32)); // 94b4ad: add dword ptr [ebp - 8], edx
        R.ecx = (((R.eax + R.esi + 0x4) | 0)) | 0; // 94b4b0: lea ecx, [eax + esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b4b4: mov al, byte ptr [eax + esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 94b4b8: test al, 0x80
        if (R.zf) { pc = 0x94b5b8; continue; } // 94b4ba: je 0x94b5b8
        pc = 0x94b4c0; continue;
      case 0x94b4c0:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94b4c0: test edx, edx
        if (R.zf) { pc = 0x94b4cd; continue; } // 94b4c2: je 0x94b4cd
        pc = 0x94b4c4; continue;
      case 0x94b4c4:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xa, 8); // 94b4c4: cmp byte ptr [edi], 0xa
        if (!R.zf) { pc = 0x94b4cd; continue; } // 94b4c7: jne 0x94b4cd
        pc = 0x94b4c9; continue;
      case 0x94b4c9:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 94b4c9: or al, 4
        pc = 0x94b4cf; continue; // 94b4cb: jmp 0x94b4cf
      case 0x94b4cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 94b4cd: and al, 0xfb
        pc = 0x94b4cf; continue;
      case 0x94b4cf:
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94b4cf: mov byte ptr [ecx], al
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94b4d1: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94b4d4: mov ecx, dword ptr [ebp - 8]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 94b4d7: mov dword ptr [ebp + 0x10], eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94b4da: add ecx, eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94b4dc: cmp eax, ecx
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 94b4de: mov dword ptr [ebp - 8], ecx
        if (!R.cf) { pc = 0x94b5b2; continue; } // 94b4e1: jae 0x94b5b2
        pc = 0x94b4e7; continue;
      case 0x94b4e7:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94b4e7: mov eax, dword ptr [ebp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b4ea: mov al, byte ptr [eax]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 94b4ec: cmp al, 0x1a
        if (R.zf) { pc = 0x94b5a2; continue; } // 94b4ee: je 0x94b5a2
        pc = 0x94b4f4; continue;
      case 0x94b4f4:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 94b4f4: cmp al, 0xd
        if (R.zf) { pc = 0x94b503; continue; } // 94b4f6: je 0x94b503
        pc = 0x94b4f8; continue;
      case 0x94b4f8:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94b4f8: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94b4fa: inc edi
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 1, 32)); // 94b4fb: inc dword ptr [ebp + 0x10]
        pc = 0x94b594; continue; // 94b4fe: jmp 0x94b594
      case 0x94b503:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 94b503: dec ecx
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.ecx >>> 0), 32); // 94b504: cmp dword ptr [ebp + 0x10], ecx
        if (!R.cf) { pc = 0x94b521; continue; } // 94b507: jae 0x94b521
        pc = 0x94b509; continue;
      case 0x94b509:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94b509: mov eax, dword ptr [ebp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94b50c: inc eax
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xa, 8); // 94b50d: cmp byte ptr [eax], 0xa
        if (!R.zf) { pc = 0x94b518; continue; } // 94b510: jne 0x94b518
        pc = 0x94b512; continue;
      case 0x94b512:
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 0x2, 32)); // 94b512: add dword ptr [ebp + 0x10], 2
        pc = 0x94b576; continue; // 94b516: jmp 0x94b576
      case 0x94b518:
        R.m.w8(((R.edi) | 0) >>> 0, 0xd); // 94b518: mov byte ptr [edi], 0xd
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94b51b: inc edi
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 94b51c: mov dword ptr [ebp + 0x10], eax
        pc = 0x94b594; continue; // 94b51f: jmp 0x94b594
      case 0x94b521:
        R.eax = (((R.ebp + -0xc) | 0)) | 0; // 94b521: lea eax, [ebp - 0xc]
        R.push(0x0); // 94b524: push 0
        R.push((R.eax >>> 0)); // 94b526: push eax
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 1, 32)); // 94b527: inc dword ptr [ebp + 0x10]
        R.eax = (((R.ebp + -0x1) | 0)) | 0; // 94b52a: lea eax, [ebp - 1]
        R.push(0x1); // 94b52d: push 1
        R.push((R.eax >>> 0)); // 94b52f: push eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b530: mov eax, dword ptr [ebx]
        R.push(R.m.u32(((R.eax + R.esi) | 0) >>> 0)); // 94b532: push dword ptr [eax + esi]
        R.api('kernel32.dll!ReadFile'); // 94b535: call dword ptr [0x9670e4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b53b: test eax, eax
        if (!R.zf) { pc = 0x94b549; continue; } // 94b53d: jne 0x94b549
        pc = 0x94b53f; continue;
      case 0x94b53f:
        R.api('kernel32.dll!GetLastError'); // 94b53f: call dword ptr [0x9670e8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b545: test eax, eax
        if (!R.zf) { pc = 0x94b590; continue; } // 94b547: jne 0x94b590
        pc = 0x94b549; continue;
      case 0x94b549:
        R.sub(R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 0x0, 32); // 94b549: cmp dword ptr [ebp - 0xc], 0
        if (R.zf) { pc = 0x94b590; continue; } // 94b54d: je 0x94b590
        pc = 0x94b54f; continue;
      case 0x94b54f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b54f: mov eax, dword ptr [ebx]
        R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) & 0x48, 8); // 94b551: test byte ptr [eax + esi + 4], 0x48
        if (R.zf) { pc = 0x94b56b; continue; } // 94b556: je 0x94b56b
        pc = 0x94b558; continue;
      case 0x94b558:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b558: mov al, byte ptr [ebp - 1]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 94b55b: cmp al, 0xa
        if (R.zf) { pc = 0x94b576; continue; } // 94b55d: je 0x94b576
        pc = 0x94b55f; continue;
      case 0x94b55f:
        R.m.w8(((R.edi) | 0) >>> 0, 0xd); // 94b55f: mov byte ptr [edi], 0xd
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b562: mov ecx, dword ptr [ebx]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94b564: inc edi
        R.m.w8(((R.ecx + R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94b565: mov byte ptr [ecx + esi + 5], al
        pc = 0x94b594; continue; // 94b569: jmp 0x94b594
      case 0x94b56b:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32); // 94b56b: cmp edi, dword ptr [ebp + 0xc]
        if (!R.zf) { pc = 0x94b57b; continue; } // 94b56e: jne 0x94b57b
        pc = 0x94b570; continue;
      case 0x94b570:
        R.sub(R.m.u8(((R.ebp + -0x1) | 0) >>> 0), 0xa, 8); // 94b570: cmp byte ptr [ebp - 1], 0xa
        if (!R.zf) { pc = 0x94b57b; continue; } // 94b574: jne 0x94b57b
        pc = 0x94b576; continue;
      case 0x94b576:
        R.m.w8(((R.edi) | 0) >>> 0, 0xa); // 94b576: mov byte ptr [edi], 0xa
        pc = 0x94b593; continue; // 94b579: jmp 0x94b593
      case 0x94b57b:
        R.push(0x1); // 94b57b: push 1
        R.push(0xffffffff); // 94b57d: push -1
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94b57f: push dword ptr [ebp + 8]
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 94b582: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94b587: add esp, 0xc
        R.sub(R.m.u8(((R.ebp + -0x1) | 0) >>> 0), 0xa, 8); // 94b58a: cmp byte ptr [ebp - 1], 0xa
        if (R.zf) { pc = 0x94b594; continue; } // 94b58e: je 0x94b594
        pc = 0x94b590; continue;
      case 0x94b590:
        R.m.w8(((R.edi) | 0) >>> 0, 0xd); // 94b590: mov byte ptr [edi], 0xd
        pc = 0x94b593; continue;
      case 0x94b593:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94b593: inc edi
        pc = 0x94b594; continue;
      case 0x94b594:
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94b594: mov ecx, dword ptr [ebp - 8]
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.ecx >>> 0), 32); // 94b597: cmp dword ptr [ebp + 0x10], ecx
        if (R.cf) { pc = 0x94b4e7; continue; } // 94b59a: jb 0x94b4e7
        pc = 0x94b5a0; continue;
      case 0x94b5a0:
        pc = 0x94b5b2; continue; // 94b5a0: jmp 0x94b5b2
      case 0x94b5a2:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b5a2: mov eax, dword ptr [ebx]
        R.esi = (((R.eax + R.esi + 0x4) | 0)) | 0; // 94b5a4: lea esi, [eax + esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b5a8: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 94b5aa: test al, 0x40
        if (!R.zf) { pc = 0x94b5b2; continue; } // 94b5ac: jne 0x94b5b2
        pc = 0x94b5ae; continue;
      case 0x94b5ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 94b5ae: or al, 2
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94b5b0: mov byte ptr [esi], al
        pc = 0x94b5b2; continue;
      case 0x94b5b2:
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 94b5b2: sub edi, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.edi >>> 0)); // 94b5b5: mov dword ptr [ebp - 8], edi
        pc = 0x94b5b8; continue;
      case 0x94b5b8:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94b5b8: mov eax, dword ptr [ebp - 8]
        pc = 0x94b5d1; continue; // 94b5bb: jmp 0x94b5d1
      case 0x94b5bd:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94b5bd: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94b5c4: mov dword ptr [0xde2f8c], 9
        pc = 0x94b5ce; continue;
      case 0x94b5ce:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94b5ce: or eax, 0xffffffff
        pc = 0x94b5d1; continue;
      case 0x94b5d1:
        R.edi = (R.pop()) | 0; // 94b5d1: pop edi
        R.esi = (R.pop()) | 0; // 94b5d2: pop esi
        R.ebx = (R.pop()) | 0; // 94b5d3: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 94b5d4: leave 
        return R.ret(0); // 94b5d5: ret 
      default: throw new Error(`f_94b3e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
