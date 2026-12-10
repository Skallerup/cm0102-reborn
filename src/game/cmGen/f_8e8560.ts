// 0x8e8560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 53d980=3, 8e8c40=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8560;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8560:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8e8560: sub esp, 8
        R.push((R.ebx >>> 0)); // 8e8563: push ebx
        R.push((R.ebp >>> 0)); // 8e8564: push ebp
        R.push((R.esi >>> 0)); // 8e8565: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8e8566: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 8e856a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8e856b: mov edi, ecx
        R.edx = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 8e856d: mov edx, dword ptr [0x9cf4dc]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8e8573: mov byte ptr [esp + 0x14], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8578: mov cl, byte ptr [edi + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e857b: mov al, byte ptr [edi + 0x13]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8e857e: mov byte ptr [esp + 0x12], cl
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e8582: mov ecx, dword ptr [esi + 0x53]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e8585: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 8e8589: mov byte ptr [esp + 0x16], 0
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8e858e: mov eax, dword ptr [ecx]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 8e8590: mov byte ptr [esp + 0x17], 0
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8e8595: cmp eax, edx
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 8e8597: mov byte ptr [esp + 0x15], 0
        if (!R.zf) { pc = 0x8e85b8; continue; } // 8e859c: jne 0x8e85b8
        pc = 0x8e859e; continue;
      case 0x8e859e:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 8e859e: mov edx, dword ptr [esi + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8e85a1: test edx, edx
        if (R.zf) { pc = 0x8e85b1; continue; } // 8e85a3: je 0x8e85b1
        pc = 0x8e85a5; continue;
      case 0x8e85a5:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8e85a5: mov edx, dword ptr [edx]
        R.ebx = (R.m.u32(((0x9cf8d8) | 0) >>> 0)) | 0; // 8e85a7: mov ebx, dword ptr [0x9cf8d8]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 8e85ad: cmp edx, ebx
        if (R.zf) { pc = 0x8e85b8; continue; } // 8e85af: je 0x8e85b8
        pc = 0x8e85b1; continue;
      case 0x8e85b1:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8e85b1: mov byte ptr [esp + 0x13], 0
        pc = 0x8e85f4; continue; // 8e85b6: jmp 0x8e85f4
      case 0x8e85b8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 8e85b8: cmp eax, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x8e85f4; continue; } // 8e85be: jne 0x8e85f4
        pc = 0x8e85c0; continue;
      case 0x8e85c0:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 8e85c0: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e85c3: test eax, eax
        if (R.zf) { pc = 0x8e85ef; continue; } // 8e85c5: je 0x8e85ef
        pc = 0x8e85c7; continue;
      case 0x8e85c7:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e85c7: mov edx, dword ptr [eax]
        R.ebx = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 8e85c9: mov ebx, dword ptr [0x9cf624]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 8e85cf: cmp edx, ebx
        if (!R.zf) { pc = 0x8e85da; continue; } // 8e85d1: jne 0x8e85da
        pc = 0x8e85d3; continue;
      case 0x8e85d3:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x4); // 8e85d3: mov byte ptr [esp + 0x12], 4
        pc = 0x8e85f4; continue; // 8e85d8: jmp 0x8e85f4
      case 0x8e85da:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e85da: test eax, eax
        if (R.zf) { pc = 0x8e85ef; continue; } // 8e85dc: je 0x8e85ef
        pc = 0x8e85de; continue;
      case 0x8e85de:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e85de: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf628) | 0) >>> 0)) | 0; // 8e85e0: mov edx, dword ptr [0x9cf628]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8e85e6: cmp eax, edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x3); // 8e85e8: mov byte ptr [esp + 0x12], 3
        if (R.zf) { pc = 0x8e85f4; continue; } // 8e85ed: je 0x8e85f4
        pc = 0x8e85ef; continue;
      case 0x8e85ef:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 8e85ef: mov byte ptr [esp + 0x12], 0
        pc = 0x8e85f4; continue;
      case 0x8e85f4:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8e85f4: mov ebp, dword ptr [esp + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8e85f8: test ebp, ebp
        if (R.zf) { pc = 0x8e86aa; continue; } // 8e85fa: je 0x8e86aa
        pc = 0x8e8600; continue;
      case 0x8e8600:
        R.push(0x1); // 8e8600: push 1
        R.push((R.ecx >>> 0)); // 8e8602: push ecx
        R.push((R.ebp >>> 0)); // 8e8603: push ebp
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e8604: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8609: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e860c: test eax, eax
        if (R.zf) { pc = 0x8e86aa; continue; } // 8e860e: je 0x8e86aa
        pc = 0x8e8614; continue;
      case 0x8e8614:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0xff, 8); // 8e8614: cmp byte ptr [esp + 0x13], 0xff
        if (R.zf) { pc = 0x8e86aa; continue; } // 8e8619: je 0x8e86aa
        pc = 0x8e861f; continue;
      case 0x8e861f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e861f: xor bl, bl
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 8e8621: add esi, 0xd7
        pc = 0x8e8627; continue;
      case 0x8e8627:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e8627: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8629: test eax, eax
        if (R.zf) { pc = 0x8e8656; continue; } // 8e862b: je 0x8e8656
        pc = 0x8e862d; continue;
      case 0x8e862d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e862d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8e862f: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e8635: cmp ecx, edx
        if (!R.cL) { pc = 0x8e8656; continue; } // 8e8637: jge 0x8e8656
        pc = 0x8e8639; continue;
      case 0x8e8639:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e8639: mov edx, dword ptr [esp + 0x1c]
        R.push(0x1); // 8e863d: push 1
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8e863f: mov ecx, dword ptr [edx + 0x53]
        R.push((R.ecx >>> 0)); // 8e8642: push ecx
        R.push((R.eax >>> 0)); // 8e8643: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e8644: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8649: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e864c: test eax, eax
        if (R.zf) { pc = 0x8e8656; continue; } // 8e864e: je 0x8e8656
        pc = 0x8e8650; continue;
      case 0x8e8650:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 1, 8)); // 8e8650: inc byte ptr [esp + 0x14]
        pc = 0x8e865a; continue; // 8e8654: jmp 0x8e865a
      case 0x8e8656:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 1, 8)); // 8e8656: inc byte ptr [esp + 0x16]
        pc = 0x8e865a; continue;
      case 0x8e865a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e865a: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e865e: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e8662: cmp cl, al
        if (R.zf) { pc = 0x8e8689; continue; } // 8e8664: je 0x8e8689
        pc = 0x8e8666; continue;
      case 0x8e8666:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e8666: movsx edx, al
        R.ecx = (0x32) | 0; // 8e8669: mov ecx, 0x32
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8e866e: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e8670: movsx edx, byte ptr [esp + 0x16]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8e8675: cmp edx, ecx
        if (!R.cLE) { pc = 0x8e8683; continue; } // 8e8677: jg 0x8e8683
        pc = 0x8e8679; continue;
      case 0x8e8679:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e8679: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e867b: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 8e867e: cmp bl, 0x32
        if (R.cL) { pc = 0x8e8627; continue; } // 8e8681: jl 0x8e8627
        pc = 0x8e8683; continue;
      case 0x8e8683:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 8e8683: cmp byte ptr [esp + 0x14], al
        if (!R.zf) { pc = 0x8e86a6; continue; } // 8e8687: jne 0x8e86a6
        pc = 0x8e8689; continue;
      case 0x8e8689:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8e8689: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e868d: test eax, eax
        if (R.zf) { pc = 0x8e87f2; continue; } // 8e868f: je 0x8e87f2
        pc = 0x8e8695; continue;
      case 0x8e8695:
        R.edi = (R.pop()) | 0; // 8e8695: pop edi
        R.esi = (R.pop()) | 0; // 8e8696: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x14); // 8e8697: mov word ptr [eax], 0x14
        R.ebp = (R.pop()) | 0; // 8e869c: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e869d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e869f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e86a0: add esp, 8
        return R.ret(5); // 8e86a3: ret 0x14
      case 0x8e86a6:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e86a6: mov esi, dword ptr [esp + 0x1c]
        pc = 0x8e86aa; continue;
      case 0x8e86aa:
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 8e86aa: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e86ad: test eax, eax
        if (R.zf) { pc = 0x8e87a3; continue; } // 8e86af: je 0x8e87a3
        pc = 0x8e86b5; continue;
      case 0x8e86b5:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8e86b5: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e86b8: test eax, eax
        if (R.zf) { pc = 0x8e87a3; continue; } // 8e86ba: je 0x8e87a3
        pc = 0x8e86c0; continue;
      case 0x8e86c0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e86c0: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 8e86c2: mov ecx, dword ptr [0x9cfa10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8e86c8: cmp eax, ecx
        if (!R.zf) { pc = 0x8e87a3; continue; } // 8e86ca: jne 0x8e87a3
        pc = 0x8e86d0; continue;
      case 0x8e86d0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8e86d0: test ebp, ebp
        if (R.zf) { pc = 0x8e87a3; continue; } // 8e86d2: je 0x8e87a3
        pc = 0x8e86d8; continue;
      case 0x8e86d8:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e86d8: mov ecx, dword ptr [esi + 0x53]
        R.push(0x1); // 8e86db: push 1
        R.push((R.ecx >>> 0)); // 8e86dd: push ecx
        R.push((R.ebp >>> 0)); // 8e86de: push ebp
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e86df: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e86e4: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e86e7: test eax, eax
        if (R.zf) { pc = 0x8e87a3; continue; } // 8e86e9: je 0x8e87a3
        pc = 0x8e86ef; continue;
      case 0x8e86ef:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e86ef: mov edx, dword ptr [esi + 0x53]
        R.push((R.edx >>> 0)); // 8e86f2: push edx
        R.push((R.ebp >>> 0)); // 8e86f3: push ebp
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 8e86f4: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e86f9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e86fc: test eax, eax
        if (!R.zf) { pc = 0x8e87a3; continue; } // 8e86fe: jne 0x8e87a3
        pc = 0x8e8704; continue;
      case 0x8e8704:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0xff, 8); // 8e8704: cmp byte ptr [esp + 0x12], 0xff
        if (R.zf) { pc = 0x8e87a3; continue; } // 8e8709: je 0x8e87a3
        pc = 0x8e870f; continue;
      case 0x8e870f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e870f: xor bl, bl
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 8e8711: add esi, 0xd7
        pc = 0x8e8717; continue;
      case 0x8e8717:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e8717: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8719: test eax, eax
        if (R.zf) { pc = 0x8e8757; continue; } // 8e871b: je 0x8e8757
        pc = 0x8e871d; continue;
      case 0x8e871d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e871d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8e871f: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e8725: cmp ecx, edx
        if (!R.cL) { pc = 0x8e8757; continue; } // 8e8727: jge 0x8e8757
        pc = 0x8e8729; continue;
      case 0x8e8729:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e8729: mov edx, dword ptr [esp + 0x1c]
        R.push(0x1); // 8e872d: push 1
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8e872f: mov ecx, dword ptr [edx + 0x53]
        R.push((R.ecx >>> 0)); // 8e8732: push ecx
        R.push((R.eax >>> 0)); // 8e8733: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e8734: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8739: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e873c: test eax, eax
        if (R.zf) { pc = 0x8e8757; continue; } // 8e873e: je 0x8e8757
        pc = 0x8e8740; continue;
      case 0x8e8740:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e8740: mov edx, dword ptr [esi]
        R.push(0x0); // 8e8742: push 0
        R.push((R.edx >>> 0)); // 8e8744: push edx
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 8e8745: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e874a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e874d: test eax, eax
        if (!R.zf) { pc = 0x8e8757; continue; } // 8e874f: jne 0x8e8757
        pc = 0x8e8751; continue;
      case 0x8e8751:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 1, 8)); // 8e8751: inc byte ptr [esp + 0x15]
        pc = 0x8e875b; continue; // 8e8755: jmp 0x8e875b
      case 0x8e8757:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x17) | 0) >>> 0), 1, 8)); // 8e8757: inc byte ptr [esp + 0x17]
        pc = 0x8e875b; continue;
      case 0x8e875b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e875b: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e875f: mov cl, byte ptr [esp + 0x15]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e8763: cmp cl, al
        if (R.zf) { pc = 0x8e878a; continue; } // 8e8765: je 0x8e878a
        pc = 0x8e8767; continue;
      case 0x8e8767:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e8767: movsx ecx, al
        R.edx = (0x32) | 0; // 8e876a: mov edx, 0x32
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e876f: sub edx, ecx
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e8771: movsx ecx, byte ptr [esp + 0x17]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e8776: cmp ecx, edx
        if (!R.cLE) { pc = 0x8e8784; continue; } // 8e8778: jg 0x8e8784
        pc = 0x8e877a; continue;
      case 0x8e877a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e877a: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e877c: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 8e877f: cmp bl, 0x32
        if (R.cL) { pc = 0x8e8717; continue; } // 8e8782: jl 0x8e8717
        pc = 0x8e8784; continue;
      case 0x8e8784:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 8e8784: cmp byte ptr [esp + 0x15], al
        if (!R.zf) { pc = 0x8e87a3; continue; } // 8e8788: jne 0x8e87a3
        pc = 0x8e878a; continue;
      case 0x8e878a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8e878a: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e878e: test eax, eax
        if (R.zf) { pc = 0x8e87f2; continue; } // 8e8790: je 0x8e87f2
        pc = 0x8e8792; continue;
      case 0x8e8792:
        R.edi = (R.pop()) | 0; // 8e8792: pop edi
        R.esi = (R.pop()) | 0; // 8e8793: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x15); // 8e8794: mov word ptr [eax], 0x15
        R.ebp = (R.pop()) | 0; // 8e8799: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e879a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e879c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e879d: add esp, 8
        return R.ret(5); // 8e87a0: ret 0x14
      case 0x8e87a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e87a3: mov al, byte ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e87a6: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e87a8: test al, al
        if (R.cLE) { pc = 0x8e87d4; continue; } // 8e87aa: jle 0x8e87d4
        pc = 0x8e87ac; continue;
      case 0x8e87ac:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8e87ac: mov esi, dword ptr [esp + 0x28]
        pc = 0x8e87b0; continue;
      case 0x8e87b0:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e87b0: movsx eax, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8e87b3: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e87b6: mov eax, dword ptr [edi + 4]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8e87b9: lea ecx, [eax + edx*4]
        R.push((R.ecx >>> 0)); // 8e87bc: push ecx
        R.push((R.esi >>> 0)); // 8e87bd: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8e87be: mov ecx, edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 8e87c0: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e87c5: test eax, eax
        if (!R.zf) { pc = 0x8e87d6; continue; } // 8e87c7: jne 0x8e87d6
        pc = 0x8e87c9; continue;
      case 0x8e87c9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e87c9: mov al, byte ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e87cc: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e87ce: cmp bl, al
        if (R.cL) { pc = 0x8e87b0; continue; } // 8e87d0: jl 0x8e87b0
        pc = 0x8e87d2; continue;
      case 0x8e87d2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e87d2: test al, al
        pc = 0x8e87d4; continue;
      case 0x8e87d4:
        if (!R.zf) { pc = 0x8e87e5; continue; } // 8e87d4: jne 0x8e87e5
        pc = 0x8e87d6; continue;
      case 0x8e87d6:
        R.edi = (R.pop()) | 0; // 8e87d6: pop edi
        R.esi = (R.pop()) | 0; // 8e87d7: pop esi
        R.ebp = (R.pop()) | 0; // 8e87d8: pop ebp
        R.eax = (0x1) | 0; // 8e87d9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8e87de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e87df: add esp, 8
        return R.ret(5); // 8e87e2: ret 0x14
      case 0x8e87e5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8e87e5: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e87e9: test eax, eax
        if (R.zf) { pc = 0x8e87f2; continue; } // 8e87eb: je 0x8e87f2
        pc = 0x8e87ed; continue;
      case 0x8e87ed:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 8e87ed: mov word ptr [eax], 9
        pc = 0x8e87f2; continue;
      case 0x8e87f2:
        R.edi = (R.pop()) | 0; // 8e87f2: pop edi
        R.esi = (R.pop()) | 0; // 8e87f3: pop esi
        R.ebp = (R.pop()) | 0; // 8e87f4: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e87f5: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e87f7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e87f8: add esp, 8
        return R.ret(5); // 8e87fb: ret 0x14
      default: throw new Error(`f_8e8560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
