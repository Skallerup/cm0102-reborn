// 0x70d690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6c38c0=1tc, 6cb650=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_70de54_1u = [0x0, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0x1, 0xe, 0x2, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0x3, 0x4, 0xe, 0xe, 0x5, 0xe, 0xe, 0xe, 0xe, 0x6, 0x7, 0x8, 0x9, 0xa, 0xb, 0xe, 0xc, 0xd, 0x90, 0x90, 0xdb, 0x70, 0x0, 0x5a, 0xdc, 0x70, 0x0, 0xab, 0xdc, 0x70, 0x0, 0xbf, 0xdb, 0x70, 0x0, 0xe3, 0xdb, 0x70, 0x0, 0x47, 0xdd, 0x70, 0x0, 0x6b, 0xdd, 0x70, 0x0, 0x61, 0xdb, 0x70, 0x0, 0x7e, 0xdc, 0x70, 0x0, 0x12, 0xdc, 0x70, 0x0, 0x36, 0xdc, 0x70, 0x0, 0xcf, 0xdc, 0x70, 0x0, 0xfc, 0xdc, 0x70, 0x0, 0xa, 0xdd, 0x70, 0x0, 0x18, 0xdd, 0x70, 0x0, 0x8f, 0xdd, 0x70, 0x0, 0x0, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x1, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x2, 0xf, 0x3, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x2, 0x4, 0xf, 0x5, 0x6, 0xf, 0xf, 0xf, 0x7, 0x8, 0x9, 0xa, 0x2, 0xb, 0xc, 0xf, 0xd, 0xe, 0x90, 0x90, 0x8a, 0x41, 0x27, 0x84, 0xc0, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x3, 0x7d, 0x3, 0xb0, 0x1, 0xc3, 0x3c, 0x1, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x8, 0x7e, 0x3, 0xb0, 0x1, 0xc3, 0x32, 0xc0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x81, 0x2, 0x1, 0x0, 0x0, 0x3c, 0x2, 0x7c, 0x7, 0x3c, 0x6, 0x7f, 0x3, 0x32, 0xc0, 0xc3, 0xb0, 0x1, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x41, 0x27, 0x3c, 0x1, 0x75, 0x9, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x3, 0x7c, 0xd, 0x84, 0xc0, 0x75, 0xc];
const RO_70debc_1u = [0x0, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x1, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x2, 0xf, 0x3, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0xf, 0x2, 0x4, 0xf, 0x5, 0x6, 0xf, 0xf, 0xf, 0x7, 0x8, 0x9, 0xa, 0x2, 0xb, 0xc, 0xf, 0xd, 0xe, 0x90, 0x90, 0x8a, 0x41, 0x27, 0x84, 0xc0, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x3, 0x7d, 0x3, 0xb0, 0x1, 0xc3, 0x3c, 0x1, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x8, 0x7e, 0x3, 0xb0, 0x1, 0xc3, 0x32, 0xc0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x81, 0x2, 0x1, 0x0, 0x0, 0x3c, 0x2, 0x7c, 0x7, 0x3c, 0x6, 0x7f, 0x3, 0x32, 0xc0, 0xc3, 0xb0, 0x1, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x41, 0x27, 0x3c, 0x1, 0x75, 0x9, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x3, 0x7c, 0xd, 0x84, 0xc0, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x8, 0x7e, 0x3, 0xb0, 0x1, 0xc3, 0x32, 0xc0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x41, 0x27, 0x3c, 0x1, 0x75, 0x9, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x4, 0x7c, 0xd, 0x84, 0xc0, 0x75, 0xc, 0x80, 0xb9, 0x3, 0x1, 0x0, 0x0, 0x7, 0x7e, 0x3, 0xb0, 0x1, 0xc3, 0x32, 0xc0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x41, 0x27, 0xb2, 0x6, 0x3c, 0x1, 0x75, 0xc, 0x53, 0x8a, 0x99, 0x3, 0x1, 0x0, 0x0, 0x3a, 0xda, 0x5b, 0x7d, 0xc, 0x84, 0xc0, 0x75, 0xb, 0x38, 0x91, 0x3];

export function f_70d690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70d690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70d690:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 70d690: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 70d696: push ebx
        R.push((R.ebp >>> 0)); // 70d697: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 70d698: mov ebp, dword ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 70d69f: push esi
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70d6a0: mov edx, dword ptr [esp + 0x224]
        R.push((R.edi >>> 0)); // 70d6a7: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 70d6a8: mov edi, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 70d6aa: xor esi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 70d6ac: mov dword ptr [esp + 0x18], esi
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70d6b0: mov eax, dword ptr [edi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d6b6: mov cl, byte ptr [eax + 0x8ea9]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70d6bc: mov eax, dword ptr [esp + 0x220]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 70d6c3: mov byte ptr [ebp], 0
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 70d6c7: mov byte ptr [edx], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d6ca: mov al, byte ptr [eax]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70d6cc: mov byte ptr [esp + 0x17], cl
        R.sub(((R.eax >>> 0) & 0xff), 0x25, 8); // 70d6d0: cmp al, 0x25
        if (R.zf) { pc = 0x70d7c7; continue; } // 70d6d2: je 0x70d7c7
        pc = 0x70d6d8; continue;
      case 0x70d6d8:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 70d6d8: cmp al, 0x15
        if (R.zf) { pc = 0x70d7c7; continue; } // 70d6da: je 0x70d7c7
        pc = 0x70d6e0; continue;
      case 0x70d6e0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d6e0: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d6e3: mov cl, byte ptr [edi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 70d6e9: cmp dl, 1
        if (!R.zf) { pc = 0x70d70c; continue; } // 70d6ec: jne 0x70d70c
        pc = 0x70d6ee; continue;
      case 0x70d6ee:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70d6ee: cmp cl, 2
        if (R.cL) { pc = 0x70d728; continue; } // 70d6f1: jl 0x70d728
        pc = 0x70d6f3; continue;
      case 0x70d6f3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70d6f3: cmp cl, 6
        if (!R.cLE) { pc = 0x70d728; continue; } // 70d6f6: jg 0x70d728
        pc = 0x70d6f8; continue;
      case 0x70d6f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d6f8: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70d6fe: cmp al, 0xa
        if (R.cL) { pc = 0x70d728; continue; } // 70d700: jl 0x70d728
        pc = 0x70d702; continue;
      case 0x70d702:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70d702: cmp al, 0xb
        if (R.cLE) { pc = 0x70d7c7; continue; } // 70d704: jle 0x70d7c7
        pc = 0x70d70a; continue;
      case 0x70d70a:
        pc = 0x70d728; continue; // 70d70a: jmp 0x70d728
      case 0x70d70c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70d70c: cmp cl, 2
        if (R.cL) { pc = 0x70d728; continue; } // 70d70f: jl 0x70d728
        pc = 0x70d711; continue;
      case 0x70d711:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70d711: cmp cl, 6
        if (!R.cLE) { pc = 0x70d728; continue; } // 70d714: jg 0x70d728
        pc = 0x70d716; continue;
      case 0x70d716:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d716: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d71c: test al, al
        if (R.cL) { pc = 0x70d728; continue; } // 70d71e: jl 0x70d728
        pc = 0x70d720; continue;
      case 0x70d720:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70d720: cmp al, 1
        if (R.cLE) { pc = 0x70d7c7; continue; } // 70d722: jle 0x70d7c7
        pc = 0x70d728; continue;
      case 0x70d728:
        R.eax = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d728: movsx eax, byte ptr [edi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 70d72f: cmp dl, 1
        if (!R.zf) { pc = 0x70d754; continue; } // 70d732: jne 0x70d754
        pc = 0x70d734; continue;
      case 0x70d734:
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 70d734: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 70d737: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d738: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d73a: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d73c: movsx eax, al
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 70d73f: lea ebx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d742: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 70d745: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 70d748: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d749: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d74b: sub eax, edx
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d74d: movsx ecx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 70d750: add ebx, ecx
        pc = 0x70d76f; continue; // 70d752: jmp 0x70d76f
      case 0x70d754:
        R.edx = R.eax < 0 ? -1 : 0; // 70d754: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d755: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d757: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d759: movsx eax, al
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 70d75c: lea ebx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d75f: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 70d762: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 70d765: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d766: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d768: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d76a: movsx edx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 70d76d: add ebx, edx
        pc = 0x70d76f; continue;
      case 0x70d76f:
        R.fpush(R.f32(((R.ebx * 4 + 0xa15e44) | 0))); // 70d76f: fld dword ptr [ebx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 70d776: fstp dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.edi + 0x75) | 0))); // 70d77a: fld dword ptr [edi + 0x75]
        R.st[0] = R.st[0] + 2.0; // 70d77d: fadd dword ptr [0x9689a8]
        R.ftol(); // 70d783: call 0x945640
        R.push((R.eax >>> 0)); // 70d788: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d789: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 70d78e: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[0]; // 70d792: fadd st(0), st(0)
        R.ebx = ((R.eax >>> 0)) | 0; // 70d794: mov ebx, eax
        R.ftol(); // 70d796: call 0x945640
        R.push((R.eax >>> 0)); // 70d79b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d79c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70d7a1: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 70d7a4: cmp ebx, eax
        if (!R.cL) { pc = 0x70d7c7; continue; } // 70d7a6: jge 0x70d7c7
        pc = 0x70d7a8; continue;
      case 0x70d7a8:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70d7a8: mov eax, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 70d7af: pop edi
        R.esi = (R.pop()) | 0; // 70d7b0: pop esi
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 70d7b1: mov byte ptr [eax], 0
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 70d7b4: mov byte ptr [ebp], 0
        R.ebp = (R.pop()) | 0; // 70d7b8: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xffec) & 0xffff) << 0)) | 0; // 70d7b9: mov ax, 0xffec
        R.ebx = (R.pop()) | 0; // 70d7bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70d7be: add esp, 0x20c
        return R.ret(3); // 70d7c4: ret 0xc
      case 0x70d7c7:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70d7c7: mov ecx, dword ptr [edi + 0x19e]
        R.ebx = (R.m.u32(((R.ecx + 0xf582) | 0) >>> 0)) | 0; // 70d7cd: mov ebx, dword ptr [ecx + 0xf582]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 70d7d3: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 70d7d5: mov dword ptr [esp + 0x10], ebx
        if (!R.zf) { pc = 0x70d867; continue; } // 70d7d9: jne 0x70d867
        pc = 0x70d7df; continue;
      case 0x70d7df:
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70d7df: mov edx, dword ptr [esp + 0x220]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d7e6: mov al, byte ptr [edx]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 70d7e8: cmp al, 0x15
        if (R.zf) { pc = 0x70d867; continue; } // 70d7ea: je 0x70d867
        pc = 0x70d7ec; continue;
      case 0x70d7ec:
        R.sub(((R.eax >>> 0) & 0xff), 0x25, 8); // 70d7ec: cmp al, 0x25
        if (R.zf) { pc = 0x70d867; continue; } // 70d7ee: je 0x70d867
        pc = 0x70d7f0; continue;
      case 0x70d7f0:
        R.push((R.eax >>> 0)); // 70d7f0: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 70d7f1: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d7f6: test al, al
        if (!R.zf) { pc = 0x70d867; continue; } // 70d7f8: jne 0x70d867
        pc = 0x70d7fa; continue;
      case 0x70d7fa:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 70d7fa: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 70d7fe: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 70d805: push eax
        R.push((R.ecx >>> 0)); // 70d806: push ecx
        R.push((R.ebx >>> 0)); // 70d807: push ebx
        R.push((R.ebx >>> 0)); // 70d808: push ebx
        R.push(0xa16058); // 70d809: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70d80e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70d813: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 70d816: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 70d81a: lea eax, [esp + 0x11c]
        R.push(0x457f); // 70d821: push 0x457f
        R.push((R.edx >>> 0)); // 70d826: push edx
        R.push((R.eax >>> 0)); // 70d827: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70d828: call 0x90d130
        R.push((R.eax >>> 0)); // 70d82d: push eax
        R.push(0x9870e8); // 70d82e: push 0x9870e8
        R.push(0xae24d0); // 70d833: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70d838: call 0x944c9f
        R.push((R.ebx >>> 0)); // 70d83d: push ebx
        R.push(0xae24d0); // 70d83e: push 0xae24d0
        R.push(0x9870e0); // 70d843: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70d848: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70d84d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 70d850: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 70d856: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 70d85b: call 0x5a8f60
        R.push(0xffffffff); // 70d860: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 70d862: call 0x945934
        pc = 0x70d867; continue;
      case 0x70d867:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 70d867: cmp ebx, edi
        if (!R.zf) { pc = 0x70d874; continue; } // 70d869: jne 0x70d874
        pc = 0x70d86b; continue;
      case 0x70d86b:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70d86b: mov bp, word ptr [ebx + 0x19c]
        pc = 0x70d876; continue; // 70d872: jmp 0x70d876
      case 0x70d874:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 70d874: xor ebp, ebp
        pc = 0x70d876; continue;
      case 0x70d876:
        R.fpush(R.f32(((R.edi + 0x4d) | 0))); // 70d876: fld dword ptr [edi + 0x4d]
        R.ftol(); // 70d879: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70d87e: movsx ecx, ax
        R.eax = (0x2710) | 0; // 70d881: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 70d886: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 70d888: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 70d88a: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 70d88d: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70d892: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 70d894: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 70d897: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70d899: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70d89c: add edx, eax
        R.push((R.edx >>> 0)); // 70d89e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d89f: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 70d8a4: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 70d8a6: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d8aa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d8ad: test eax, eax
        if (!R.zf) { pc = 0x70d915; continue; } // 70d8af: jne 0x70d915
        pc = 0x70d8b1; continue;
      case 0x70d8b1:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70d8b1: mov ecx, dword ptr [edi + 0x19e]
        R.eax = (((R.m.u16(((R.edi + 0x19a) | 0) >>> 0)) << 16 >> 16)) | 0; // 70d8b7: movsx eax, word ptr [edi + 0x19a]
        R.edx = (((R.m.u16(((R.ecx + 0x8ed8) | 0) >>> 0)) << 16 >> 16)) | 0; // 70d8be: movsx edx, word ptr [ecx + 0x8ed8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d8c5: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 70d8c7: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70d8c8: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70d8ca: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 70d8cc: cmp ax, 0xb4
        if (R.cLE) { pc = 0x70d8db; continue; } // 70d8d0: jle 0x70d8db
        pc = 0x70d8d2; continue;
      case 0x70d8d2:
        R.edx = (0x168) | 0; // 70d8d2: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70d8d7: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 70d8d9: mov eax, edx
        pc = 0x70d8db; continue;
      case 0x70d8db:
        R.ecx = (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d8db: movsx ecx, byte ptr [ecx + 0x8ea9]
        R.edx = (0xb4) | 0; // 70d8e2: mov edx, 0xb4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70d8e7: sub edx, eax
        R.eax = (0x5) | 0; // 70d8e9: mov eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 70d8ee: sub eax, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 70d8f0: shl edx, 1
        R.sub((R.eax >>> 0), 0x1, 32); // 70d8f2: cmp eax, 1
        if (!R.cL) { pc = 0x70d8fc; continue; } // 70d8f5: jge 0x70d8fc
        pc = 0x70d8f7; continue;
      case 0x70d8f7:
        R.eax = (0x1) | 0; // 70d8f7: mov eax, 1
        pc = 0x70d8fc; continue;
      case 0x70d8fc:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70d8fc: movsx ecx, ax
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70d8ff: movsx eax, dx
        R.edx = R.eax < 0 ? -1 : 0; // 70d902: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70d903: idiv ecx
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70d905: movsx edx, ax
        R.push((R.edx >>> 0)); // 70d908: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d909: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d90e: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 70d911: mov dword ptr [esp + 0x18], eax
        pc = 0x70d915; continue;
      case 0x70d915:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70d915: mov ecx, dword ptr [edi + 0x19e]
        R.push((R.edi >>> 0)); // 70d91b: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d91c: mov al, byte ptr [ecx + 0x8eaa]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 70d922: dec al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70d924: movsx dx, al
        R.eax = ((R.edx >>> 0)) | 0; // 70d928: mov eax, edx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70d92a: imul eax, edx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70d92d: imul eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70d930: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 70d933: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 70d936: mov dword ptr [esp + 0x14], eax
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70d93a: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70d93f: cmp ax, 1
        if (!R.zf) { pc = 0x70d968; continue; } // 70d943: jne 0x70d968
        pc = 0x70d945; continue;
      case 0x70d945:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d945: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70d948: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d94a: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x70d9a8; continue; } // 70d950: jne 0x70d9a8
        pc = 0x70d952; continue;
      case 0x70d952:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70d952: cmp al, 2
        if (R.cL) { pc = 0x70d968; continue; } // 70d954: jl 0x70d968
        pc = 0x70d956; continue;
      case 0x70d956:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70d956: cmp al, 6
        if (!R.cLE) { pc = 0x70d968; continue; } // 70d958: jg 0x70d968
        pc = 0x70d95a; continue;
      case 0x70d95a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d95a: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70d960: cmp al, 0xa
        if (R.cL) { pc = 0x70d968; continue; } // 70d962: jl 0x70d968
        pc = 0x70d964; continue;
      case 0x70d964:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70d964: cmp al, 0xb
        if (R.cLE) { pc = 0x70d9be; continue; } // 70d966: jle 0x70d9be
        pc = 0x70d968; continue;
      case 0x70d968:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70d968: mov eax, dword ptr [esp + 0x220]
        R.eax = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d96f: movsx eax, byte ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff4, 32)) | 0; // 70d972: add eax, -0xc
        R.sub((R.eax >>> 0), 0x26, 32); // 70d975: cmp eax, 0x26
        if (!R.cBE) { pc = 0x70db3e; continue; } // 70d978: ja 0x70db3e
        pc = 0x70d97e; continue;
      case 0x70d97e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70d97e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70de54_1u, 0x70de54, 1, ((R.eax + 0x70de54) | 0))) & 0xff) << 0)) | 0; // 70d980: mov cl, byte ptr [eax + 0x70de54]
        pc = [0x70db1c, 0x70da73, 0x70d98d, 0x70da30, 0x70d9ed, 0x70db34, 0x70dad2, 0x70dab6, 0x70dac4, 0x70dae0, 0x70daee, 0x70dafc, 0x70db0a, 0x70db13, 0x70db3e][R.ecx >>> 0]; continue; // 70d986: jmp dword ptr [ecx*4 + 0x70de18]
      case 0x70d98d:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x144) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70d98d: mov si, word ptr [edi + 0x144]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70d994: mov ecx, dword ptr [esp + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 70d998: sub si, word ptr [esp + 0x10]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 70d99d: sub esi, ebx
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 70d99f: sub esi, ecx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70d9a1: sub esi, ebp
        pc = 0x70db3e; continue; // 70d9a3: jmp 0x70db3e
      case 0x70d9a8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70d9a8: cmp al, 2
        if (R.cL) { pc = 0x70d968; continue; } // 70d9aa: jl 0x70d968
        pc = 0x70d9ac; continue;
      case 0x70d9ac:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70d9ac: cmp al, 6
        if (!R.cLE) { pc = 0x70d968; continue; } // 70d9ae: jg 0x70d968
        pc = 0x70d9b0; continue;
      case 0x70d9b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d9b0: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d9b6: test al, al
        if (R.cL) { pc = 0x70d968; continue; } // 70d9b8: jl 0x70d968
        pc = 0x70d9ba; continue;
      case 0x70d9ba:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70d9ba: cmp al, 1
        if (!R.cLE) { pc = 0x70d968; continue; } // 70d9bc: jg 0x70d968
        pc = 0x70d9be; continue;
      case 0x70d9be:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d9be: mov cl, byte ptr [esp + 0x17]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70d9c2: mov eax, dword ptr [esp + 0x220]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 70d9c9: cmp cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70d9cc: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 70d9cf: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffd8, 32)) | 0; // 70d9d0: and ecx, 0xffffffd8
        R.ecx = (R.add((R.ecx >>> 0), 0x29, 32)) | 0; // 70d9d3: add ecx, 0x29
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d9d6: movsx edx, cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70d9d9: mov byte ptr [eax], cl
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + R.edx * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70d9db: mov si, word ptr [edi + edx*2 + 0x11a]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70d9e3: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70d9e6: sub esi, ebp
        pc = 0x70db3e; continue; // 70d9e8: jmp 0x70db3e
      case 0x70d9ed:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x15e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70d9ed: mov si, word ptr [edi + 0x15e]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70d9f4: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70d9f7: sub esi, ebp
        R.sub(((R.esi >>> 0) & 0xffff), 0x2, 16); // 70d9f9: cmp si, 2
        if (!R.cL) { pc = 0x70db3e; continue; } // 70d9fd: jge 0x70db3e
        pc = 0x70da03; continue;
      case 0x70da03:
        R.push(0x2); // 70da03: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70da05: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70da0a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70da0d: test eax, eax
        if (R.zf) { pc = 0x70db3e; continue; } // 70da0f: je 0x70db3e
        pc = 0x70da15; continue;
      case 0x70da15:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x174) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70da15: mov si, word ptr [edi + 0x174]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70da1c: mov edx, dword ptr [esp + 0x220]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70da23: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70da26: sub esi, ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x2d); // 70da28: mov byte ptr [edx], 0x2d
        pc = 0x70db3e; continue; // 70da2b: jmp 0x70db3e
      case 0x70da30:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x15c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70da30: mov si, word ptr [edi + 0x15c]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70da37: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70da3a: sub esi, ebp
        R.sub(((R.esi >>> 0) & 0xffff), 0x2, 16); // 70da3c: cmp si, 2
        if (!R.cL) { pc = 0x70db3e; continue; } // 70da40: jge 0x70db3e
        pc = 0x70da46; continue;
      case 0x70da46:
        R.push(0x2); // 70da46: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70da48: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70da4d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70da50: test eax, eax
        if (R.zf) { pc = 0x70db3e; continue; } // 70da52: je 0x70db3e
        pc = 0x70da58; continue;
      case 0x70da58:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x174) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70da58: mov si, word ptr [edi + 0x174]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70da5f: mov eax, dword ptr [esp + 0x220]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70da66: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70da69: sub esi, ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x2d); // 70da6b: mov byte ptr [eax], 0x2d
        pc = 0x70db3e; continue; // 70da6e: jmp 0x70db3e
      case 0x70da73:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x140) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70da73: mov si, word ptr [edi + 0x140]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70da7a: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70da7d: sub esi, ebp
        R.sub(((R.esi >>> 0) & 0xffff), 0x2, 16); // 70da7f: cmp si, 2
        if (!R.cL) { pc = 0x70db3e; continue; } // 70da83: jge 0x70db3e
        pc = 0x70da89; continue;
      case 0x70da89:
        R.push(0x2); // 70da89: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70da8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70da90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70da93: test eax, eax
        if (R.zf) { pc = 0x70db3e; continue; } // 70da95: je 0x70db3e
        pc = 0x70da9b; continue;
      case 0x70da9b:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x174) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70da9b: mov si, word ptr [edi + 0x174]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70daa2: mov ecx, dword ptr [esp + 0x220]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70daa9: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70daac: sub esi, ebp
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2d); // 70daae: mov byte ptr [ecx], 0x2d
        pc = 0x70db3e; continue; // 70dab1: jmp 0x70db3e
      case 0x70dab6:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x170) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70dab6: mov si, word ptr [edi + 0x170]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70dabd: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70dac0: sub esi, ebp
        pc = 0x70db3e; continue; // 70dac2: jmp 0x70db3e
      case 0x70dac4:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x172) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70dac4: mov si, word ptr [edi + 0x172]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70dacb: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70dace: sub esi, ebp
        pc = 0x70db3e; continue; // 70dad0: jmp 0x70db3e
      case 0x70dad2:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x16e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70dad2: mov si, word ptr [edi + 0x16e]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70dad9: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70dadc: sub esi, ebp
        pc = 0x70db3e; continue; // 70dade: jmp 0x70db3e
      case 0x70dae0:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x174) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70dae0: mov si, word ptr [edi + 0x174]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70dae7: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70daea: sub esi, ebp
        pc = 0x70db3e; continue; // 70daec: jmp 0x70db3e
      case 0x70daee:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x176) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70daee: mov si, word ptr [edi + 0x176]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70daf5: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70daf8: sub esi, ebp
        pc = 0x70db3e; continue; // 70dafa: jmp 0x70db3e
      case 0x70dafc:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x178) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70dafc: mov si, word ptr [edi + 0x178]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70db03: sub si, bx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70db06: sub esi, ebp
        pc = 0x70db3e; continue; // 70db08: jmp 0x70db3e
      case 0x70db0a:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x17c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70db0a: mov si, word ptr [edi + 0x17c]
        pc = 0x70db3b; continue; // 70db11: jmp 0x70db3b
      case 0x70db13:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x17e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70db13: mov si, word ptr [edi + 0x17e]
        pc = 0x70db3b; continue; // 70db1a: jmp 0x70db3b
      case 0x70db1c:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x132) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70db1c: mov si, word ptr [edi + 0x132]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70db23: mov ecx, dword ptr [esp + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 70db27: sub si, word ptr [esp + 0x10]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 70db2c: sub esi, ebx
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 70db2e: sub esi, ecx
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 70db30: sub esi, ebp
        pc = 0x70db3e; continue; // 70db32: jmp 0x70db3e
      case 0x70db34:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70db34: mov si, word ptr [edi + 0x164]
        pc = 0x70db3b; continue;
      case 0x70db3b:
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 70db3b: sub si, bp
        pc = 0x70db3e; continue;
      case 0x70db3e:
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 70db3e: mov edx, dword ptr [esp + 0x220]
        R.eax = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 70db45: movsx eax, byte ptr [edx]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70db48: dec eax
        R.sub((R.eax >>> 0), 0x31, 32); // 70db49: cmp eax, 0x31
        if (!R.cBE) { pc = 0x70dd8f; continue; } // 70db4c: ja 0x70dd8f
        pc = 0x70db52; continue;
      case 0x70db52:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70db52: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70debc_1u, 0x70debc, 1, ((R.eax + 0x70debc) | 0))) & 0xff) << 0)) | 0; // 70db54: mov cl, byte ptr [eax + 0x70debc]
        pc = [0x70db90, 0x70dc5a, 0x70dcab, 0x70dbbf, 0x70dbe3, 0x70dd47, 0x70dd6b, 0x70db61, 0x70dc7e, 0x70dc12, 0x70dc36, 0x70dccf, 0x70dcfc, 0x70dd0a, 0x70dd18, 0x70dd8f][R.ecx >>> 0]; continue; // 70db5a: jmp dword ptr [ecx*4 + 0x70de7c]
      case 0x70db61:
        R.push(0x2); // 70db61: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70db63: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70db68: mov edx, dword ptr [esp + 0x22c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70db6f: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 70db72: add al, 2
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70db74: mov byte ptr [edx], al
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70db76: mov eax, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70db7d: pop edi
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 70db7e: mov byte ptr [eax], 1
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70db81: mov ax, si
        R.esi = (R.pop()) | 0; // 70db84: pop esi
        R.ebp = (R.pop()) | 0; // 70db85: pop ebp
        R.ebx = (R.pop()) | 0; // 70db86: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70db87: add esp, 0x20c
        return R.ret(3); // 70db8d: ret 0xc
      case 0x70db90:
        R.push(0x2); // 70db90: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70db92: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70db97: mov ecx, dword ptr [esp + 0x22c]
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70db9e: mov edx, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70dba5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 70dba8: add al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70dbaa: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dbac: mov ax, si
        R.edi = (R.pop()) | 0; // 70dbaf: pop edi
        R.esi = (R.pop()) | 0; // 70dbb0: pop esi
        R.ebp = (R.pop()) | 0; // 70dbb1: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 70dbb2: mov byte ptr [edx], 1
        R.ebx = (R.pop()) | 0; // 70dbb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dbb6: add esp, 0x20c
        return R.ret(3); // 70dbbc: ret 0xc
      case 0x70dbbf:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dbbf: mov eax, dword ptr [esp + 0x228]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dbc6: mov ecx, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70dbcd: pop edi
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 70dbce: mov byte ptr [eax], 2
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dbd1: mov ax, si
        R.esi = (R.pop()) | 0; // 70dbd4: pop esi
        R.ebp = (R.pop()) | 0; // 70dbd5: pop ebp
        R.m.w8(((R.ecx) | 0) >>> 0, 0x1); // 70dbd6: mov byte ptr [ecx], 1
        R.ebx = (R.pop()) | 0; // 70dbd9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dbda: add esp, 0x20c
        return R.ret(3); // 70dbe0: ret 0xc
      case 0x70dbe3:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dbe3: mov ecx, dword ptr [esp + 0x228]
        R.push(0x2); // 70dbea: push 2
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2); // 70dbec: mov byte ptr [ecx], 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70dbef: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dbf4: mov edx, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70dbfb: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70dbfe: inc al
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70dc00: mov byte ptr [edx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dc02: mov ax, si
        R.edi = (R.pop()) | 0; // 70dc05: pop edi
        R.esi = (R.pop()) | 0; // 70dc06: pop esi
        R.ebp = (R.pop()) | 0; // 70dc07: pop ebp
        R.ebx = (R.pop()) | 0; // 70dc08: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dc09: add esp, 0x20c
        return R.ret(3); // 70dc0f: ret 0xc
      case 0x70dc12:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dc12: mov eax, dword ptr [esp + 0x228]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dc19: mov ecx, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70dc20: pop edi
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 70dc21: mov byte ptr [eax], 2
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dc24: mov ax, si
        R.esi = (R.pop()) | 0; // 70dc27: pop esi
        R.ebp = (R.pop()) | 0; // 70dc28: pop ebp
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 70dc29: mov byte ptr [ecx], 0
        R.ebx = (R.pop()) | 0; // 70dc2c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dc2d: add esp, 0x20c
        return R.ret(3); // 70dc33: ret 0xc
      case 0x70dc36:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dc36: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dc3d: mov eax, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70dc44: pop edi
        R.m.w8(((R.edx) | 0) >>> 0, 0x2); // 70dc45: mov byte ptr [edx], 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 70dc48: mov byte ptr [eax], 5
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dc4b: mov ax, si
        R.esi = (R.pop()) | 0; // 70dc4e: pop esi
        R.ebp = (R.pop()) | 0; // 70dc4f: pop ebp
        R.ebx = (R.pop()) | 0; // 70dc50: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dc51: add esp, 0x20c
        return R.ret(3); // 70dc57: ret 0xc
      case 0x70dc5a:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dc5a: mov ecx, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dc61: mov edx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dc68: mov ax, si
        R.edi = (R.pop()) | 0; // 70dc6b: pop edi
        R.esi = (R.pop()) | 0; // 70dc6c: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 70dc6d: mov byte ptr [ecx], 0
        R.ebp = (R.pop()) | 0; // 70dc70: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 70dc71: mov byte ptr [edx], 0
        R.ebx = (R.pop()) | 0; // 70dc74: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dc75: add esp, 0x20c
        return R.ret(3); // 70dc7b: ret 0xc
      case 0x70dc7e:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dc7e: mov eax, dword ptr [esp + 0x228]
        R.push(0x2); // 70dc85: push 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 70dc87: mov byte ptr [eax], 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70dc8a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dc8f: mov ecx, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70dc96: add esp, 4
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70dc99: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dc9b: mov ax, si
        R.edi = (R.pop()) | 0; // 70dc9e: pop edi
        R.esi = (R.pop()) | 0; // 70dc9f: pop esi
        R.ebp = (R.pop()) | 0; // 70dca0: pop ebp
        R.ebx = (R.pop()) | 0; // 70dca1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dca2: add esp, 0x20c
        return R.ret(3); // 70dca8: ret 0xc
      case 0x70dcab:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dcab: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dcb2: mov eax, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70dcb9: pop edi
        R.m.w8(((R.edx) | 0) >>> 0, 0x2); // 70dcba: mov byte ptr [edx], 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 70dcbd: mov byte ptr [eax], 2
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dcc0: mov ax, si
        R.esi = (R.pop()) | 0; // 70dcc3: pop esi
        R.ebp = (R.pop()) | 0; // 70dcc4: pop ebp
        R.ebx = (R.pop()) | 0; // 70dcc5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dcc6: add esp, 0x20c
        return R.ret(3); // 70dccc: ret 0xc
      case 0x70dccf:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dccf: mov ecx, dword ptr [esp + 0x228]
        R.push(0x2); // 70dcd6: push 2
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2); // 70dcd8: mov byte ptr [ecx], 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70dcdb: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dce0: mov edx, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70dce7: add esp, 4
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70dcea: mov byte ptr [edx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dcec: mov ax, si
        R.edi = (R.pop()) | 0; // 70dcef: pop edi
        R.esi = (R.pop()) | 0; // 70dcf0: pop esi
        R.ebp = (R.pop()) | 0; // 70dcf1: pop ebp
        R.ebx = (R.pop()) | 0; // 70dcf2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dcf3: add esp, 0x20c
        return R.ret(3); // 70dcf9: ret 0xc
      case 0x70dcfc:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dcfc: mov eax, dword ptr [esp + 0x228]
        R.push(0x4); // 70dd03: push 4
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 70dd05: mov byte ptr [eax], 2
        pc = 0x70dd24; continue; // 70dd08: jmp 0x70dd24
      case 0x70dd0a:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd0a: mov edx, dword ptr [esp + 0x228]
        R.push(0x4); // 70dd11: push 4
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 70dd13: mov byte ptr [edx], 0
        pc = 0x70dd24; continue; // 70dd16: jmp 0x70dd24
      case 0x70dd18:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd18: mov edx, dword ptr [esp + 0x228]
        R.push(0x2); // 70dd1f: push 2
        R.m.w8(((R.edx) | 0) >>> 0, 0x2); // 70dd21: mov byte ptr [edx], 2
        pc = 0x70dd24; continue;
      case 0x70dd24:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70dd24: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd29: mov ecx, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70dd30: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70dd33: inc al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70dd35: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dd37: mov ax, si
        R.edi = (R.pop()) | 0; // 70dd3a: pop edi
        R.esi = (R.pop()) | 0; // 70dd3b: pop esi
        R.ebp = (R.pop()) | 0; // 70dd3c: pop ebp
        R.ebx = (R.pop()) | 0; // 70dd3d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dd3e: add esp, 0x20c
        return R.ret(3); // 70dd44: ret 0xc
      case 0x70dd47:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd47: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dd4e: mov eax, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 70dd55: pop edi
        R.m.w8(((R.edx) | 0) >>> 0, 0x2); // 70dd56: mov byte ptr [edx], 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 70dd59: mov byte ptr [eax], 0
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dd5c: mov ax, si
        R.esi = (R.pop()) | 0; // 70dd5f: pop esi
        R.ebp = (R.pop()) | 0; // 70dd60: pop ebp
        R.ebx = (R.pop()) | 0; // 70dd61: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dd62: add esp, 0x20c
        return R.ret(3); // 70dd68: ret 0xc
      case 0x70dd6b:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd6b: mov ecx, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dd72: mov edx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70dd79: mov ax, si
        R.edi = (R.pop()) | 0; // 70dd7c: pop edi
        R.esi = (R.pop()) | 0; // 70dd7d: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2); // 70dd7e: mov byte ptr [ecx], 2
        R.ebp = (R.pop()) | 0; // 70dd81: pop ebp
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 70dd82: mov byte ptr [edx], 0
        R.ebx = (R.pop()) | 0; // 70dd85: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70dd86: add esp, 0x20c
        return R.ret(3); // 70dd8c: ret 0xc
      case 0x70dd8f:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70dd8f: mov eax, dword ptr [esp + 0x228]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 70dd96: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 70dd9d: lea edx, [esp + 0x11c]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 70dda4: mov byte ptr [eax], 0
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 70dda7: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 70ddab: push edx
        R.push((R.eax >>> 0)); // 70ddac: push eax
        R.push(0x0); // 70ddad: push 0
        R.push(0x0); // 70ddaf: push 0
        R.push(0xa16058); // 70ddb1: push 0xa16058
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 70ddb6: mov byte ptr [ecx], 0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70ddb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70ddbe: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 70ddc1: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 70ddc8: lea edx, [esp + 0x1c]
        R.push(0x4651); // 70ddcc: push 0x4651
        R.push((R.ecx >>> 0)); // 70ddd1: push ecx
        R.push((R.edx >>> 0)); // 70ddd2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70ddd3: call 0x90d130
        R.push((R.eax >>> 0)); // 70ddd8: push eax
        R.push(0x9870e8); // 70ddd9: push 0x9870e8
        R.push(0xae24d0); // 70ddde: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70dde3: call 0x944c9f
        R.push(0x0); // 70dde8: push 0
        R.push(0xae24d0); // 70ddea: push 0xae24d0
        R.push(0x9870e0); // 70ddef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70ddf4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70ddf9: add esp, 0x24
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 70ddfc: mov ax, si
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 70ddff: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 70de09: pop edi
        R.esi = (R.pop()) | 0; // 70de0a: pop esi
        R.ebp = (R.pop()) | 0; // 70de0b: pop ebp
        R.ebx = (R.pop()) | 0; // 70de0c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 70de0d: add esp, 0x20c
        return R.ret(3); // 70de13: ret 0xc
      default: throw new Error(`f_70d690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
