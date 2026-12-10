// 0x94fe81 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94ae85=0, 94b2a0=0, 94b3e0=3, 94c552=3, 94fc67=0, 94fcfc=0, 95288c=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fe81(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fe81;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fe81:
        R.push((R.ebp >>> 0)); // 94fe81: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94fe82: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 94fe84: sub esp, 0x1c
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94fe87: mov ecx, dword ptr [ebp + 0xc]
        R.push((R.ebx >>> 0)); // 94fe8a: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94fe8b: xor ebx, ebx
        R.push((R.esi >>> 0)); // 94fe8d: push esi
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 94fe8e: test cl, 0x80
        R.push((R.edi >>> 0)); // 94fe91: push edi
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, 0xc); // 94fe92: mov dword ptr [ebp - 0x1c], 0xc
        R.m.w32(((R.ebp + -0x18) | 0) >>> 0, (R.ebx >>> 0)); // 94fe99: mov dword ptr [ebp - 0x18], ebx
        if (R.zf) { pc = 0x94fea7; continue; } // 94fe9c: je 0x94fea7
        pc = 0x94fe9e; continue;
      case 0x94fe9e:
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.ebx >>> 0)); // 94fe9e: mov dword ptr [ebp - 0x14], ebx
        R.m.w8(((R.ebp + -0x1) | 0) >>> 0, 0x10); // 94fea1: mov byte ptr [ebp - 1], 0x10
        pc = 0x94feb2; continue; // 94fea5: jmp 0x94feb2
      case 0x94fea7:
        R.m.w8(((R.ebp + -0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x1) | 0) >>> 0) & 0x0, 8)); // 94fea7: and byte ptr [ebp - 1], 0
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, 0x1); // 94feab: mov dword ptr [ebp - 0x14], 1
        pc = 0x94feb2; continue;
      case 0x94feb2:
        R.eax = (0x8000) | 0; // 94feb2: mov eax, 0x8000
        R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32); // 94feb7: test eax, ecx
        if (!R.zf) { pc = 0x94fecc; continue; } // 94feb9: jne 0x94fecc
        pc = 0x94febb; continue;
      case 0x94febb:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x40, 8); // 94febb: test ch, 0x40
        if (!R.zf) { pc = 0x94fec8; continue; } // 94febe: jne 0x94fec8
        pc = 0x94fec0; continue;
      case 0x94fec0:
        R.sub(R.m.u32(((0xde32b8) | 0) >>> 0), (R.eax >>> 0), 32); // 94fec0: cmp dword ptr [0xde32b8], eax
        if (R.zf) { pc = 0x94fecc; continue; } // 94fec6: je 0x94fecc
        pc = 0x94fec8; continue;
      case 0x94fec8:
        R.m.w8(((R.ebp + -0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x1) | 0) >>> 0) | 0x80, 8)); // 94fec8: or byte ptr [ebp - 1], 0x80
        pc = 0x94fecc; continue;
      case 0x94fecc:
        R.push(0x3); // 94fecc: push 3
        R.eax = ((R.ecx >>> 0)) | 0; // 94fece: mov eax, ecx
        R.esi = (R.pop()) | 0; // 94fed0: pop esi
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 94fed1: and eax, esi
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 94fed3: sub eax, ebx
        if (R.zf) { pc = 0x94ff04; continue; } // 94fed5: je 0x94ff04
        pc = 0x94fed7; continue;
      case 0x94fed7:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94fed7: dec eax
        if (R.zf) { pc = 0x94fefb; continue; } // 94fed8: je 0x94fefb
        pc = 0x94feda; continue;
      case 0x94feda:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94feda: dec eax
        if (R.zf) { pc = 0x94fef2; continue; } // 94fedb: je 0x94fef2
        pc = 0x94fedd; continue;
      case 0x94fedd:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x16); // 94fedd: mov dword ptr [0xde2f8c], 0x16
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.ebx >>> 0)); // 94fee7: mov dword ptr [0xde2f90], ebx
        pc = 0x950117; continue; // 94feed: jmp 0x950117
      case 0x94fef2:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0xc0000000); // 94fef2: mov dword ptr [ebp - 0xc], 0xc0000000
        pc = 0x94ff0b; continue; // 94fef9: jmp 0x94ff0b
      case 0x94fefb:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0x40000000); // 94fefb: mov dword ptr [ebp - 0xc], 0x40000000
        pc = 0x94ff0b; continue; // 94ff02: jmp 0x94ff0b
      case 0x94ff04:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0x80000000); // 94ff04: mov dword ptr [ebp - 0xc], 0x80000000
        pc = 0x94ff0b; continue;
      case 0x94ff0b:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94ff0b: mov eax, dword ptr [ebp + 0x10]
        R.sub((R.eax >>> 0), 0x10, 32); // 94ff0e: cmp eax, 0x10
        if (R.zf) { pc = 0x94ff39; continue; } // 94ff11: je 0x94ff39
        pc = 0x94ff13; continue;
      case 0x94ff13:
        R.sub((R.eax >>> 0), 0x20, 32); // 94ff13: cmp eax, 0x20
        if (R.zf) { pc = 0x94ff30; continue; } // 94ff16: je 0x94ff30
        pc = 0x94ff18; continue;
      case 0x94ff18:
        R.sub((R.eax >>> 0), 0x30, 32); // 94ff18: cmp eax, 0x30
        if (R.zf) { pc = 0x94ff27; continue; } // 94ff1b: je 0x94ff27
        pc = 0x94ff1d; continue;
      case 0x94ff1d:
        R.sub((R.eax >>> 0), 0x40, 32); // 94ff1d: cmp eax, 0x40
        if (!R.zf) { pc = 0x94fedd; continue; } // 94ff20: jne 0x94fedd
        pc = 0x94ff22; continue;
      case 0x94ff22:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.esi >>> 0)); // 94ff22: mov dword ptr [ebp - 0x10], esi
        pc = 0x94ff3c; continue; // 94ff25: jmp 0x94ff3c
      case 0x94ff27:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x2); // 94ff27: mov dword ptr [ebp - 0x10], 2
        pc = 0x94ff3c; continue; // 94ff2e: jmp 0x94ff3c
      case 0x94ff30:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x1); // 94ff30: mov dword ptr [ebp - 0x10], 1
        pc = 0x94ff3c; continue; // 94ff37: jmp 0x94ff3c
      case 0x94ff39:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.ebx >>> 0)); // 94ff39: mov dword ptr [ebp - 0x10], ebx
        pc = 0x94ff3c; continue;
      case 0x94ff3c:
        R.edx = (0x700) | 0; // 94ff3c: mov edx, 0x700
        R.eax = (0x400) | 0; // 94ff41: mov eax, 0x400
        R.ecx = (R.logic((R.ecx >>> 0) & (R.edx >>> 0), 32)) | 0; // 94ff46: and ecx, edx
        R.edi = (0x100) | 0; // 94ff48: mov edi, 0x100
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 94ff4d: cmp ecx, eax
        if (!R.cLE) { pc = 0x94ff86; continue; } // 94ff4f: jg 0x94ff86
        pc = 0x94ff51; continue;
      case 0x94ff51:
        if (R.zf) { pc = 0x94ff81; continue; } // 94ff51: je 0x94ff81
        pc = 0x94ff53; continue;
      case 0x94ff53:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 94ff53: cmp ecx, ebx
        if (R.zf) { pc = 0x94ff81; continue; } // 94ff55: je 0x94ff81
        pc = 0x94ff57; continue;
      case 0x94ff57:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 94ff57: cmp ecx, edi
        if (R.zf) { pc = 0x94ff78; continue; } // 94ff59: je 0x94ff78
        pc = 0x94ff5b; continue;
      case 0x94ff5b:
        R.sub((R.ecx >>> 0), 0x200, 32); // 94ff5b: cmp ecx, 0x200
        if (R.zf) { pc = 0x94ff9f; continue; } // 94ff61: je 0x94ff9f
        pc = 0x94ff63; continue;
      case 0x94ff63:
        R.sub((R.ecx >>> 0), 0x300, 32); // 94ff63: cmp ecx, 0x300
        if (!R.zf) { pc = 0x94fedd; continue; } // 94ff69: jne 0x94fedd
        pc = 0x94ff6f; continue;
      case 0x94ff6f:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x2); // 94ff6f: mov dword ptr [ebp - 8], 2
        pc = 0x94ffaf; continue; // 94ff76: jmp 0x94ffaf
      case 0x94ff78:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x4); // 94ff78: mov dword ptr [ebp - 8], 4
        pc = 0x94ffaf; continue; // 94ff7f: jmp 0x94ffaf
      case 0x94ff81:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.esi >>> 0)); // 94ff81: mov dword ptr [ebp - 8], esi
        pc = 0x94ffaf; continue; // 94ff84: jmp 0x94ffaf
      case 0x94ff86:
        R.sub((R.ecx >>> 0), 0x500, 32); // 94ff86: cmp ecx, 0x500
        if (R.zf) { pc = 0x94ffa8; continue; } // 94ff8c: je 0x94ffa8
        pc = 0x94ff8e; continue;
      case 0x94ff8e:
        R.sub((R.ecx >>> 0), 0x600, 32); // 94ff8e: cmp ecx, 0x600
        if (R.zf) { pc = 0x94ff9f; continue; } // 94ff94: je 0x94ff9f
        pc = 0x94ff96; continue;
      case 0x94ff96:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 94ff96: cmp ecx, edx
        if (R.zf) { pc = 0x94ffa8; continue; } // 94ff98: je 0x94ffa8
        pc = 0x94ff9a; continue;
      case 0x94ff9a:
        pc = 0x94fedd; continue; // 94ff9a: jmp 0x94fedd
      case 0x94ff9f:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x5); // 94ff9f: mov dword ptr [ebp - 8], 5
        pc = 0x94ffaf; continue; // 94ffa6: jmp 0x94ffaf
      case 0x94ffa8:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, 0x1); // 94ffa8: mov dword ptr [ebp - 8], 1
        pc = 0x94ffaf; continue;
      case 0x94ffaf:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94ffaf: mov eax, dword ptr [ebp + 0xc]
        R.esi = (0x80) | 0; // 94ffb2: mov esi, 0x80
        R.logic((R.edi >>> 0) & (R.eax >>> 0), 32); // 94ffb7: test edi, eax
        if (R.zf) { pc = 0x94ffce; continue; } // 94ffb9: je 0x94ffce
        pc = 0x94ffbb; continue;
      case 0x94ffbb:
        R.ecx = (R.m.u32(((0xde2f94) | 0) >>> 0)) | 0; // 94ffbb: mov ecx, dword ptr [0xde2f94]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 94ffc1: not ecx
        R.ecx = (R.logic((R.ecx >>> 0) & R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32)) | 0; // 94ffc3: and ecx, dword ptr [ebp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 94ffc6: test cl, 0x80
        if (!R.zf) { pc = 0x94ffce; continue; } // 94ffc9: jne 0x94ffce
        pc = 0x94ffcb; continue;
      case 0x94ffcb:
        R.push(0x1); // 94ffcb: push 1
        R.esi = (R.pop()) | 0; // 94ffcd: pop esi
        pc = 0x94ffce; continue;
      case 0x94ffce:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 94ffce: test al, 0x40
        if (R.zf) { pc = 0x94ffdc; continue; } // 94ffd0: je 0x94ffdc
        pc = 0x94ffd2; continue;
      case 0x94ffd2:
        R.esi = (R.logic((R.esi >>> 0) | 0x4000000, 32)) | 0; // 94ffd2: or esi, 0x4000000
        R.m.w8(((R.ebp + -0xa) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0xa) | 0) >>> 0) | 0x1, 8)); // 94ffd8: or byte ptr [ebp - 0xa], 1
        pc = 0x94ffdc; continue;
      case 0x94ffdc:
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 94ffdc: test ah, 0x10
        if (R.zf) { pc = 0x94ffe3; continue; } // 94ffdf: je 0x94ffe3
        pc = 0x94ffe1; continue;
      case 0x94ffe1:
        R.esi = (R.logic((R.esi >>> 0) | (R.edi >>> 0), 32)) | 0; // 94ffe1: or esi, edi
        pc = 0x94ffe3; continue;
      case 0x94ffe3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 94ffe3: test al, 0x20
        if (R.zf) { pc = 0x94ffef; continue; } // 94ffe5: je 0x94ffef
        pc = 0x94ffe7; continue;
      case 0x94ffe7:
        R.esi = (R.logic((R.esi >>> 0) | 0x8000000, 32)) | 0; // 94ffe7: or esi, 0x8000000
        pc = 0x94fff9; continue; // 94ffed: jmp 0x94fff9
      case 0x94ffef:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 94ffef: test al, 0x10
        if (R.zf) { pc = 0x94fff9; continue; } // 94fff1: je 0x94fff9
        pc = 0x94fff3; continue;
      case 0x94fff3:
        R.esi = (R.logic((R.esi >>> 0) | 0x10000000, 32)) | 0; // 94fff3: or esi, 0x10000000
        pc = 0x94fff9; continue;
      case 0x94fff9:
        R.call(0x94fc67, { n: 0, thisEcx: false, calleeClean: false }); // 94fff9: call 0x94fc67
        R.ebx = ((R.eax >>> 0)) | 0; // 94fffe: mov ebx, eax
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 950000: or edi, 0xffffffff
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 950003: cmp ebx, edi
        if (!R.zf) { pc = 0x95001a; continue; } // 950005: jne 0x95001a
        pc = 0x950007; continue;
      case 0x950007:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 950007: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x18); // 95000e: mov dword ptr [0xde2f8c], 0x18
        pc = 0x950058; continue; // 950018: jmp 0x950058
      case 0x95001a:
        R.push(0x0); // 95001a: push 0
        R.push((R.esi >>> 0)); // 95001c: push esi
        R.push(R.m.u32(((R.ebp + -0x8) | 0) >>> 0)); // 95001d: push dword ptr [ebp - 8]
        R.eax = (((R.ebp + -0x1c) | 0)) | 0; // 950020: lea eax, [ebp - 0x1c]
        R.push((R.eax >>> 0)); // 950023: push eax
        R.push(R.m.u32(((R.ebp + -0x10) | 0) >>> 0)); // 950024: push dword ptr [ebp - 0x10]
        R.push(R.m.u32(((R.ebp + -0xc) | 0) >>> 0)); // 950027: push dword ptr [ebp - 0xc]
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 95002a: push dword ptr [ebp + 8]
        R.api('kernel32.dll!CreateFileA'); // 95002d: call dword ptr [0x967060]
        R.esi = ((R.eax >>> 0)) | 0; // 950033: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 950035: cmp esi, edi
        if (R.zf) { pc = 0x95004b; continue; } // 950037: je 0x95004b
        pc = 0x950039; continue;
      case 0x950039:
        R.push((R.esi >>> 0)); // 950039: push esi
        R.api('kernel32.dll!GetFileType'); // 95003a: call dword ptr [0x967094]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 950040: test eax, eax
        if (!R.zf) { pc = 0x95005f; continue; } // 950042: jne 0x95005f
        pc = 0x950044; continue;
      case 0x950044:
        R.push((R.esi >>> 0)); // 950044: push esi
        R.api('kernel32.dll!CloseHandle'); // 950045: call dword ptr [0x9670ec]
        pc = 0x95004b; continue;
      case 0x95004b:
        R.api('kernel32.dll!GetLastError'); // 95004b: call dword ptr [0x9670e8]
        R.push((R.eax >>> 0)); // 950051: push eax
        R.call(0x94b2a0, { n: 0, thisEcx: false, calleeClean: false }); // 950052: call 0x94b2a0
        R.ecx = (R.pop()) | 0; // 950057: pop ecx
        pc = 0x950058; continue;
      case 0x950058:
        R.eax = ((R.edi >>> 0)) | 0; // 950058: mov eax, edi
        pc = 0x950135; continue; // 95005a: jmp 0x950135
      case 0x95005f:
        R.sub((R.eax >>> 0), 0x2, 32); // 95005f: cmp eax, 2
        if (!R.zf) { pc = 0x95006a; continue; } // 950062: jne 0x95006a
        pc = 0x950064; continue;
      case 0x950064:
        R.m.w8(((R.ebp + -0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x1) | 0) >>> 0) | 0x40, 8)); // 950064: or byte ptr [ebp - 1], 0x40
        pc = 0x950073; continue; // 950068: jmp 0x950073
      case 0x95006a:
        R.sub((R.eax >>> 0), 0x3, 32); // 95006a: cmp eax, 3
        if (!R.zf) { pc = 0x950073; continue; } // 95006d: jne 0x950073
        pc = 0x95006f; continue;
      case 0x95006f:
        R.m.w8(((R.ebp + -0x1) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x1) | 0) >>> 0) | 0x8, 8)); // 95006f: or byte ptr [ebp - 1], 8
        pc = 0x950073; continue;
      case 0x950073:
        R.push((R.esi >>> 0)); // 950073: push esi
        R.push((R.ebx >>> 0)); // 950074: push ebx
        R.call(0x94fcfc, { n: 0, thisEcx: false, calleeClean: false }); // 950075: call 0x94fcfc
        R.ecx = (R.pop()) | 0; // 95007a: pop ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 95007b: mov al, byte ptr [ebp - 1]
        R.ecx = (R.pop()) | 0; // 95007e: pop ecx
        R.esi = ((R.ebx >>> 0)) | 0; // 95007f: mov esi, ebx
        R.ecx = ((R.ebx >>> 0)) | 0; // 950081: mov ecx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 950083: or al, 1
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 950085: sar ecx, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 950088: and esi, 0x1f
        R.m.w8(((R.ebp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 95008b: mov byte ptr [ebp + 0xb], al
        R.edi = (((R.ecx * 4 + 0xde42e0) | 0)) | 0; // 95008e: lea edi, [ecx*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 950095: shl esi, 3
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 950098: mov ecx, dword ptr [edi]
        R.m.w8(((R.ebp + 0xb) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0xb) | 0) >>> 0) & 0x48, 8)); // 95009a: and byte ptr [ebp + 0xb], 0x48
        R.m.w8(((R.ecx + R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 95009e: mov byte ptr [ecx + esi + 4], al
        if (!R.zf) { pc = 0x95011c; continue; } // 9500a2: jne 0x95011c
        pc = 0x9500a4; continue;
      case 0x9500a4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 9500a4: test al, 0x80
        if (R.zf) { pc = 0x95011c; continue; } // 9500a6: je 0x95011c
        pc = 0x9500a8; continue;
      case 0x9500a8:
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x2, 8); // 9500a8: test byte ptr [ebp + 0xc], 2
        if (R.zf) { pc = 0x95011c; continue; } // 9500ac: je 0x95011c
        pc = 0x9500ae; continue;
      case 0x9500ae:
        R.push(0x2); // 9500ae: push 2
        R.push(0xffffffff); // 9500b0: push -1
        R.push((R.ebx >>> 0)); // 9500b2: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 9500b3: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9500b8: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9500bb: cmp eax, -1
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 9500be: mov dword ptr [ebp - 0x10], eax
        if (!R.zf) { pc = 0x9500d1; continue; } // 9500c1: jne 0x9500d1
        pc = 0x9500c3; continue;
      case 0x9500c3:
        R.sub(R.m.u32(((0xde2f90) | 0) >>> 0), 0x83, 32); // 9500c3: cmp dword ptr [0xde2f90], 0x83
        if (R.zf) { pc = 0x95011c; continue; } // 9500cd: je 0x95011c
        pc = 0x9500cf; continue;
      case 0x9500cf:
        pc = 0x950110; continue; // 9500cf: jmp 0x950110
      case 0x9500d1:
        R.m.w8(((R.ebp + 0x13) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0x13) | 0) >>> 0) & 0x0, 8)); // 9500d1: and byte ptr [ebp + 0x13], 0
        R.eax = (((R.ebp + 0x13) | 0)) | 0; // 9500d5: lea eax, [ebp + 0x13]
        R.push(0x1); // 9500d8: push 1
        R.push((R.eax >>> 0)); // 9500da: push eax
        R.push((R.ebx >>> 0)); // 9500db: push ebx
        R.call(0x94b3e0, { n: 3, thisEcx: false, calleeClean: false }); // 9500dc: call 0x94b3e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9500e1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9500e4: test eax, eax
        if (!R.zf) { pc = 0x9500fe; continue; } // 9500e6: jne 0x9500fe
        pc = 0x9500e8; continue;
      case 0x9500e8:
        R.sub(R.m.u8(((R.ebp + 0x13) | 0) >>> 0), 0x1a, 8); // 9500e8: cmp byte ptr [ebp + 0x13], 0x1a
        if (!R.zf) { pc = 0x9500fe; continue; } // 9500ec: jne 0x9500fe
        pc = 0x9500ee; continue;
      case 0x9500ee:
        R.push(R.m.u32(((R.ebp + -0x10) | 0) >>> 0)); // 9500ee: push dword ptr [ebp - 0x10]
        R.push((R.ebx >>> 0)); // 9500f1: push ebx
        R.call(0x95288c, { n: 0, thisEcx: false, calleeClean: false }); // 9500f2: call 0x95288c
        R.ecx = (R.pop()) | 0; // 9500f7: pop ecx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9500f8: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 9500fb: pop ecx
        if (R.zf) { pc = 0x950110; continue; } // 9500fc: je 0x950110
        pc = 0x9500fe; continue;
      case 0x9500fe:
        R.push(0x0); // 9500fe: push 0
        R.push(0x0); // 950100: push 0
        R.push((R.ebx >>> 0)); // 950102: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 950103: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 950108: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 95010b: cmp eax, -1
        if (!R.zf) { pc = 0x95011c; continue; } // 95010e: jne 0x95011c
        pc = 0x950110; continue;
      case 0x950110:
        R.push((R.ebx >>> 0)); // 950110: push ebx
        R.call(0x94ae85, { n: 0, thisEcx: false, calleeClean: false }); // 950111: call 0x94ae85
        R.ecx = (R.pop()) | 0; // 950116: pop ecx
        pc = 0x950117; continue;
      case 0x950117:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 950117: or eax, 0xffffffff
        pc = 0x950135; continue; // 95011a: jmp 0x950135
      case 0x95011c:
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x0, 8); // 95011c: cmp byte ptr [ebp + 0xb], 0
        if (!R.zf) { pc = 0x950133; continue; } // 950120: jne 0x950133
        pc = 0x950122; continue;
      case 0x950122:
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x8, 8); // 950122: test byte ptr [ebp + 0xc], 8
        if (R.zf) { pc = 0x950133; continue; } // 950126: je 0x950133
        pc = 0x950128; continue;
      case 0x950128:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 950128: mov eax, dword ptr [edi]
        R.m.w8(((R.eax + R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) | 0x20, 8)); // 95012a: or byte ptr [eax + esi + 4], 0x20
        R.eax = (((R.eax + R.esi + 0x4) | 0)) | 0; // 95012f: lea eax, [eax + esi + 4]
        pc = 0x950133; continue;
      case 0x950133:
        R.eax = ((R.ebx >>> 0)) | 0; // 950133: mov eax, ebx
        pc = 0x950135; continue;
      case 0x950135:
        R.edi = (R.pop()) | 0; // 950135: pop edi
        R.esi = (R.pop()) | 0; // 950136: pop esi
        R.ebx = (R.pop()) | 0; // 950137: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 950138: leave 
        return R.ret(0); // 950139: ret 
      default: throw new Error(`f_94fe81: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
