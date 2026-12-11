// 0x904580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 5e8290=9, 669340=1, 9050d0=6c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_904580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x904580;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x904580:
        R.esp = (R.sub((R.esp >>> 0), 0x248, 32)) | 0; // 904580: sub esp, 0x248
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904586: mov eax, dword ptr [0x9cf6f0]
        R.push((R.ebx >>> 0)); // 90458b: push ebx
        R.push((R.ebp >>> 0)); // 90458c: push ebp
        R.push((R.esi >>> 0)); // 90458d: push esi
        R.push((R.edi >>> 0)); // 90458e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 90458f: mov edi, ecx
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 904591: mov ebx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 904597: lea ecx, [eax + eax*2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 90459a: xor ebp, ebp
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 90459c: mov byte ptr [esp + 0x17], 1
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 9045a1: lea ecx, [ecx + ecx*8]
        R.push((R.ebp >>> 0)); // 9045a4: push ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 9045a5: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9045a8: sub ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 9045aa: mov dword ptr [esp + 0x20], ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9045ae: add ecx, ebx
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 9045b0: mov byte ptr [esp + 0x40], 0
        R.push((R.ecx >>> 0)); // 9045b5: push ecx
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, 0x3); // 9045b6: mov byte ptr [esp + 0x45], 3
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 9045bb: mov byte ptr [esp + 0x54], 0
        R.m.w8(((R.esp + 0x55) | 0) >>> 0, 0x4); // 9045c0: mov byte ptr [esp + 0x55], 4
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x0); // 9045c5: mov byte ptr [esp + 0x50], 0
        R.m.w8(((R.esp + 0x51) | 0) >>> 0, 0x1); // 9045ca: mov byte ptr [esp + 0x51], 1
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x0); // 9045cf: mov byte ptr [esp + 0x58], 0
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, 0x1); // 9045d4: mov byte ptr [esp + 0x59], 1
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 9045d9: mov byte ptr [esp + 0x48], 0
        R.m.w8(((R.esp + 0x49) | 0) >>> 0, 0x0); // 9045de: mov byte ptr [esp + 0x49], 0
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 9045e3: mov byte ptr [esp + 0x38], 0
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, 0x0); // 9045e8: mov byte ptr [esp + 0x39], 0
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, 0x2); // 9045ed: mov byte ptr [esp + 0x3a], 2
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 9045f2: mov byte ptr [esp + 0x4c], 0
        R.m.w8(((R.esp + 0x4d) | 0) >>> 0, 0x0); // 9045f7: mov byte ptr [esp + 0x4d], 0
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ebp >>> 0)); // 9045fc: mov dword ptr [esp + 0x5c], ebp
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 904600: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 904605: add esp, 8
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 904608: or edx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90460b: cmp eax, ebp
        if (R.zf) { pc = 0x904670; continue; } // 90460d: je 0x904670
        pc = 0x90460f; continue;
      case 0x90460f:
        R.ebx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 90460f: mov ebx, dword ptr [eax + 0x53]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 904612: cmp ebx, ebp
        if (R.zf) { pc = 0x904670; continue; } // 904614: je 0x904670
        pc = 0x904616; continue;
      case 0x904616:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), (R.edx >>> 0), 32); // 904616: cmp dword ptr [eax + 0x1db], edx
        if (!R.zf) { pc = 0x904670; continue; } // 90461c: jne 0x904670
        pc = 0x90461e; continue;
      case 0x90461e:
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 90461e: mov ecx, dword ptr [0x9cf6f0]
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, 0x1); // 904624: mov byte ptr [eax + 0x1df], 1
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 90462b: mov dword ptr [eax + 0x1db], ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 904631: xor ecx, ecx
        R.esi = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904633: movsx esi, byte ptr [edi + 0x438]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 90463a: cmp esi, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 90463c: mov dword ptr [esp + 0x1c], 1
        if (R.cLE) { pc = 0x90465a; continue; } // 904644: jle 0x90465a
        pc = 0x904646; continue;
      case 0x904646:
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 904646: mov ebp, dword ptr [ebx]
        R.ebx = ((R.edi >>> 0)) | 0; // 904648: mov ebx, edi
        pc = 0x90464a; continue;
      case 0x90464a:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.ebp >>> 0), 32); // 90464a: cmp dword ptr [ebx], ebp
        if (R.zf) { pc = 0x904658; continue; } // 90464c: je 0x904658
        pc = 0x90464e; continue;
      case 0x90464e:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 90464e: inc ecx
        R.ebx = (R.add((R.ebx >>> 0), 0x12, 32)) | 0; // 90464f: add ebx, 0x12
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 904652: cmp ecx, esi
        if (R.cL) { pc = 0x90464a; continue; } // 904654: jl 0x90464a
        pc = 0x904656; continue;
      case 0x904656:
        pc = 0x90465a; continue; // 904656: jmp 0x90465a
      case 0x904658:
        R.edx = ((R.ecx >>> 0)) | 0; // 904658: mov edx, ecx
        pc = 0x90465a; continue;
      case 0x90465a:
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 90465a: lea edx, [edx + edx*8]
        R.ecx = (((R.edi + R.edx * 2 + 0x11) | 0)) | 0; // 90465d: lea ecx, [edi + edx*2 + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904661: mov dl, byte ptr [edi + edx*2 + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904665: inc dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904667: mov byte ptr [ecx], dl
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904669: mov eax, dword ptr [eax + 0x53]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 90466c: mov dword ptr [esp + 0x54], eax
        pc = 0x904670; continue;
      case 0x904670:
        R.ecx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904670: movsx ecx, byte ptr [edi + 0x438]
        R.push((R.ecx >>> 0)); // 904677: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 904678: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 90467d: movsx edx, byte ptr [edi + 0x438]
        R.push((R.edx >>> 0)); // 904684: push edx
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904685: mov byte ptr [esp + 0x2b], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 904689: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90468e: mov bl, al
        R.eax = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904690: movsx eax, byte ptr [edi + 0x438]
        R.push((R.eax >>> 0)); // 904697: push eax
        R.m.w8(((R.esp + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904698: mov byte ptr [esp + 0x2e], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 90469c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9046a1: add esp, 0xc
        pc = 0x9046a4; continue;
      case 0x9046a4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9046a4: mov cl, byte ptr [esp + 0x23]
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9046a8: mov byte ptr [esp + 0x21], al
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 9046ac: cmp cl, bl
        if (R.zf) { pc = 0x9046b8; continue; } // 9046ae: je 0x9046b8
        pc = 0x9046b0; continue;
      case 0x9046b0:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 9046b0: cmp cl, al
        if (R.zf) { pc = 0x9046b8; continue; } // 9046b2: je 0x9046b8
        pc = 0x9046b4; continue;
      case 0x9046b4:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 9046b4: cmp bl, al
        if (!R.zf) { pc = 0x9046dd; continue; } // 9046b6: jne 0x9046dd
        pc = 0x9046b8; continue;
      case 0x9046b8:
        R.ecx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9046b8: movsx ecx, byte ptr [edi + 0x438]
        R.push((R.ecx >>> 0)); // 9046bf: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9046c0: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9046c5: movsx edx, byte ptr [edi + 0x438]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 9046cc: mov bl, al
        R.push((R.edx >>> 0)); // 9046ce: push edx
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9046cf: mov byte ptr [esp + 0x2a], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9046d3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9046d8: add esp, 8
        pc = 0x9046a4; continue; // 9046db: jmp 0x9046a4
      case 0x9046dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9046dd: mov al, byte ptr [edi + 0x438]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 9046e3: mov byte ptr [esp + 0x1b], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9046e8: test al, al
        if (R.cLE) { pc = 0x904e22; continue; } // 9046ea: jle 0x904e22
        pc = 0x9046f0; continue;
      case 0x9046f0:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 9046f0: mov ebx, dword ptr [esp + 0x25c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9046f7: mov cl, byte ptr [esp + 0x1b]
        pc = 0x9046fb; continue;
      case 0x9046fb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 9046fb: cmp cl, 6
        if (!R.cL) { pc = 0x90470e; continue; } // 9046fe: jge 0x90470e
        pc = 0x904700; continue;
      case 0x904700:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 904700: mov ax, word ptr [esp + 0x3c]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 904705: mov word ptr [esp + 0x10], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90470a: xor al, al
        pc = 0x904779; continue; // 90470c: jmp 0x904779
      case 0x90470e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 90470e: cmp cl, 8
        if (!R.cL) { pc = 0x904721; continue; } // 904711: jge 0x904721
        pc = 0x904713; continue;
      case 0x904713:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 904713: mov dx, word ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904718: xor al, al
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 90471a: mov word ptr [esp + 0x10], dx
        pc = 0x904779; continue; // 90471f: jmp 0x904779
      case 0x904721:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 904721: cmp cl, 0xf
        if (!R.cL) { pc = 0x904732; continue; } // 904724: jge 0x904732
        pc = 0x904726; continue;
      case 0x904726:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 904726: mov ax, word ptr [esp + 0x48]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90472b: mov word ptr [esp + 0x10], ax
        pc = 0x904777; continue; // 904730: jmp 0x904777
      case 0x904732:
        R.sub(((R.ecx >>> 0) & 0xff), 0x11, 8); // 904732: cmp cl, 0x11
        if (!R.cL) { pc = 0x904745; continue; } // 904735: jge 0x904745
        pc = 0x904737; continue;
      case 0x904737:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 904737: mov dx, word ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 90473c: mov al, 2
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 90473e: mov word ptr [esp + 0x10], dx
        pc = 0x904779; continue; // 904743: jmp 0x904779
      case 0x904745:
        R.sub(((R.ecx >>> 0) & 0xff), 0x15, 8); // 904745: cmp cl, 0x15
        if (!R.cL) { pc = 0x904758; continue; } // 904748: jge 0x904758
        pc = 0x90474a; continue;
      case 0x90474a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90474a: mov ax, word ptr [esp + 0x40]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90474f: mov word ptr [esp + 0x10], ax
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 904754: mov al, 3
        pc = 0x904779; continue; // 904756: jmp 0x904779
      case 0x904758:
        R.sub(((R.ecx >>> 0) & 0xff), 0x30, 8); // 904758: cmp cl, 0x30
        if (!R.cL) { pc = 0x90476d; continue; } // 90475b: jge 0x90476d
        pc = 0x90475d; continue;
      case 0x90475d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90475d: mov dx, word ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904762: mov al, byte ptr [esp + 0x32]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 904766: mov word ptr [esp + 0x10], dx
        pc = 0x904779; continue; // 90476b: jmp 0x904779
      case 0x90476d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90476d: mov dx, word ptr [esp + 0x44]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 904772: mov word ptr [esp + 0x10], dx
        pc = 0x904777; continue;
      case 0x904777:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 904777: mov al, 1
        pc = 0x904779; continue;
      case 0x904779:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904779: mov byte ptr [esp + 0x12], al
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 90477d: mov edx, dword ptr [esp + 0x54]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904781: movsx eax, cl
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 904784: mov dword ptr [esp + 0x34], eax
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 904788: lea eax, [eax + eax*8]
        R.ebp = (((R.edi + R.eax * 2) | 0)) | 0; // 90478b: lea ebp, [edi + eax*2]
        R.eax = (R.m.u32(((R.edi + R.eax * 2 + 0x4) | 0) >>> 0)) | 0; // 90478e: mov eax, dword ptr [edi + eax*2 + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 904792: cmp eax, edx
        if (!R.zf) { pc = 0x90479a; continue; } // 904794: jne 0x90479a
        pc = 0x904796; continue;
      case 0x904796:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x11) | 0) >>> 0), -1, 8)); // 904796: dec byte ptr [esp + 0x11]
        pc = 0x90479a; continue;
      case 0x90479a:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x23) | 0) >>> 0), 8); // 90479a: cmp cl, byte ptr [esp + 0x23]
        if (R.zf) { pc = 0x9047ac; continue; } // 90479e: je 0x9047ac
        pc = 0x9047a0; continue;
      case 0x9047a0:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x22) | 0) >>> 0), 8); // 9047a0: cmp cl, byte ptr [esp + 0x22]
        if (R.zf) { pc = 0x9047ac; continue; } // 9047a4: je 0x9047ac
        pc = 0x9047a6; continue;
      case 0x9047a6:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x21) | 0) >>> 0), 8); // 9047a6: cmp cl, byte ptr [esp + 0x21]
        if (!R.zf) { pc = 0x9047b0; continue; } // 9047aa: jne 0x9047b0
        pc = 0x9047ac; continue;
      case 0x9047ac:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 9047ac: inc byte ptr [esp + 0x12]
        pc = 0x9047b0; continue;
      case 0x9047b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9047b0: xor al, al
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 9047b2: xor esi, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 9047b4: mov cl, 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9047b6: mov byte ptr [esp + 0x16], al
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 9047ba: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 9047be: mov dword ptr [esp + 0x38], esi
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9047c2: mov byte ptr [esp + 0x19], cl
        pc = 0x9047c6; continue;
      case 0x9047c6:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9047c6: movsx edx, cl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 9047c9: mov byte ptr [esp + 0x18], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9047ce: mov dl, byte ptr [esp + edx + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 9047d2: test dl, dl
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9047d4: mov byte ptr [esp + 0x2b], dl
        if (R.cLE) { pc = 0x904bb7; continue; } // 9047d8: jle 0x904bb7
        pc = 0x9047de; continue;
      case 0x9047de:
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9047de: mov byte ptr [esp + 0x1a], cl
        pc = 0x9047e2; continue;
      case 0x9047e2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9047e2: test al, al
        if (!R.zf) { pc = 0x904ad8; continue; } // 9047e4: jne 0x904ad8
        pc = 0x9047ea; continue;
      case 0x9047ea:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9047ea: mov eax, dword ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9047ed: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 9047f3: test cl, cl
        if (R.zf) { pc = 0x904b28; continue; } // 9047f5: je 0x904b28
        pc = 0x9047fb; continue;
      case 0x9047fb:
        R.push((R.eax >>> 0)); // 9047fb: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 9047fc: call 0x669340
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904801: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 904804: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 904807: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d7e) | 0) >>> 0)) | 0; // 90480a: mov eax, dword ptr [eax*8 + 0xb63d7e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904811: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 904813: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x904889; continue; } // 904817: jne 0x904889
        pc = 0x904819; continue;
      case 0x904819:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 904819: lea ecx, [esp + 0x58]
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 90481d: lea edx, [esp + 0x158]
        R.push((R.ecx >>> 0)); // 904824: push ecx
        R.push((R.edx >>> 0)); // 904825: push edx
        R.push((R.eax >>> 0)); // 904826: push eax
        R.push((R.eax >>> 0)); // 904827: push eax
        R.push(0xaa1a1c); // 904828: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90482d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 904832: add esp, 0x14
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 904835: lea eax, [esp + 0x58]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 904839: lea ecx, [esp + 0x158]
        R.push(0x418); // 904840: push 0x418
        R.push((R.eax >>> 0)); // 904845: push eax
        R.push((R.ecx >>> 0)); // 904846: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 904847: call 0x90d130
        R.push((R.eax >>> 0)); // 90484c: push eax
        R.push(0x9870e8); // 90484d: push 0x9870e8
        R.push(0xae24d0); // 904852: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 904857: call 0x944c9f
        R.push(0x0); // 90485c: push 0
        R.push(0xae24d0); // 90485e: push 0xae24d0
        R.push(0x9870e0); // 904863: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 904868: call 0x5e8290
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90486d: mov al, byte ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 904871: add esp, 0x24
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 904874: dec al
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 904876: mov dword ptr [0xb67a34], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904880: mov byte ptr [esp + 0x18], al
        pc = 0x904b95; continue; // 904884: jmp 0x904b95
      case 0x904889:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 904889: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 90488d: push 0
        R.push((R.edx >>> 0)); // 90488f: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 904890: call 0x4afd80
        R.esi = ((R.eax >>> 0)) | 0; // 904895: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 904897: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90489a: test esi, esi
        if (R.zf) { pc = 0x9048a5; continue; } // 90489c: je 0x9048a5
        pc = 0x90489e; continue;
      case 0x90489e:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90489e: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9048a1: test eax, eax
        if (!R.zf) { pc = 0x9048c1; continue; } // 9048a3: jne 0x9048c1
        pc = 0x9048a5; continue;
      case 0x9048a5:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9048a5: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 9048a8: mov ecx, dword ptr [esp + 0x260]
        R.push(0x0); // 9048af: push 0
        R.push(0x1); // 9048b1: push 1
        R.push(0x1); // 9048b3: push 1
        R.push((R.eax >>> 0)); // 9048b5: push eax
        R.push((R.ecx >>> 0)); // 9048b6: push ecx
        R.push((R.ebx >>> 0)); // 9048b7: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 9048b8: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 9048ba: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 9048bf: mov esi, eax
        pc = 0x9048c1; continue;
      case 0x9048c1:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 9048c1: cmp dword ptr [esi + 0x1db], -1
        if (R.zf) { pc = 0x904a30; continue; } // 9048c8: je 0x904a30
        pc = 0x9048ce; continue;
      case 0x9048ce:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9048ce: mov edx, dword ptr [esp + 0x24]
        R.push(0x1); // 9048d2: push 1
        R.push((R.edx >>> 0)); // 9048d4: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 9048d5: call 0x4afd80
        R.esi = ((R.eax >>> 0)) | 0; // 9048da: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9048dc: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9048df: test esi, esi
        if (R.zf) { pc = 0x9048f8; continue; } // 9048e1: je 0x9048f8
        pc = 0x9048e3; continue;
      case 0x9048e3:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 9048e3: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9048e6: test eax, eax
        if (R.zf) { pc = 0x9048f8; continue; } // 9048e8: je 0x9048f8
        pc = 0x9048ea; continue;
      case 0x9048ea:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9048ea: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9048ed: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 9048ef: mov eax, dword ptr [0x9cf244]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9048f4: cmp ecx, eax
        if (!R.zf) { pc = 0x904914; continue; } // 9048f6: jne 0x904914
        pc = 0x9048f8; continue;
      case 0x9048f8:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9048f8: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 9048fb: mov eax, dword ptr [esp + 0x260]
        R.push(0x0); // 904902: push 0
        R.push(0x1); // 904904: push 1
        R.push(0x1); // 904906: push 1
        R.push((R.edx >>> 0)); // 904908: push edx
        R.push((R.eax >>> 0)); // 904909: push eax
        R.push((R.ebx >>> 0)); // 90490a: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 90490b: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 90490d: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 904912: mov esi, eax
        pc = 0x904914; continue;
      case 0x904914:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904914: cmp dword ptr [esi + 0x1db], -1
        if (R.zf) { pc = 0x904a30; continue; } // 90491b: je 0x904a30
        pc = 0x904921; continue;
      case 0x904921:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 904921: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904926: test eax, eax
        if (R.zf) { pc = 0x904ab7; continue; } // 904928: je 0x904ab7
        pc = 0x90492e; continue;
      case 0x90492e:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90492e: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 904932: mov eax, dword ptr [ebp + 4]
        R.push((R.eax >>> 0)); // 904935: push eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 904936: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 904938: mov dword ptr [esp + 0x28], edx
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 90493c: call 0x669340
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904941: movsx eax, al
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 904944: xor edx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 904946: add esp, 4
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 904949: lea ecx, [eax + eax*8]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 90494c: mov eax, dword ptr [0xadadfc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx * 8 + 0xb63d7b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 904951: mov dx, word ptr [ecx*8 + 0xb63d7b]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 904959: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 90495d: mov eax, dword ptr [eax + ecx*4]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 904960: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 904964: cmp ecx, edx
        if (R.zf) { pc = 0x904ab7; continue; } // 904966: je 0x904ab7
        pc = 0x90496c; continue;
      case 0x90496c:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 90496c: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 90496f: mov ecx, dword ptr [0x9cf488]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 904975: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 904977: cmp eax, ecx
        if (R.zf) { pc = 0x904ab7; continue; } // 904979: je 0x904ab7
        pc = 0x90497f; continue;
      case 0x90497f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 90497f: cmp eax, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x904ab7; continue; } // 904985: je 0x904ab7
        pc = 0x90498b; continue;
      case 0x90498b:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90498b: mov ebx, dword ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 90498f: or edx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904992: xor eax, eax
        R.ecx = (((R.edi + 0x440) | 0)) | 0; // 904994: lea ecx, [edi + 0x440]
        pc = 0x90499a; continue;
      case 0x90499a:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 90499a: cmp dword ptr [ecx], ebx
        if (R.zf) { pc = 0x9049c7; continue; } // 90499c: je 0x9049c7
        pc = 0x90499e; continue;
      case 0x90499e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90499e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 90499f: add ecx, 0xc
        R.sub((R.eax >>> 0), 0x32, 32); // 9049a2: cmp eax, 0x32
        if (R.cL) { pc = 0x90499a; continue; } // 9049a5: jl 0x90499a
        pc = 0x9049a7; continue;
      case 0x9049a7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9049a7: xor ecx, ecx
        pc = 0x9049a9; continue;
      case 0x9049a9:
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 9049a9: cmp edx, -1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9049ac: mov dword ptr [esp + 0x2c], ecx
        if (R.zf) { pc = 0x9049f5; continue; } // 9049b0: je 0x9049f5
        pc = 0x9049b2; continue;
      case 0x9049b2:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 9049b2: mov ebx, dword ptr [0xae23b4]
        R.eax = (((R.edx + R.edx * 8) | 0)) | 0; // 9049b8: lea eax, [edx + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 9049bb: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9049be: add eax, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 9049c0: add ebx, edx
        R.eax = (((R.ebx + R.eax * 4) | 0)) | 0; // 9049c2: lea eax, [ebx + eax*4]
        pc = 0x9049f7; continue; // 9049c5: jmp 0x9049f7
      case 0x9049c7:
        R.edx = (((R.eax + R.eax * 2 + 0x111) | 0)) | 0; // 9049c7: lea edx, [eax + eax*2 + 0x111]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 9049ce: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 9049d1: mov ecx, dword ptr [edi + edx*4]
        R.edx = (R.m.u32(((R.edi + R.eax * 4 + 0x448) | 0) >>> 0)) | 0; // 9049d4: mov edx, dword ptr [edi + eax*4 + 0x448]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 9049db: cmp ecx, -1
        if (R.zf) { pc = 0x9049a7; continue; } // 9049de: je 0x9049a7
        pc = 0x9049e0; continue;
      case 0x9049e0:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 9049e0: mov ebx, dword ptr [0xae23b4]
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 9049e6: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 9049e9: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9049ec: add eax, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9049ee: add ebx, ecx
        R.ecx = (((R.ebx + R.eax * 4) | 0)) | 0; // 9049f0: lea ecx, [ebx + eax*4]
        pc = 0x9049a9; continue; // 9049f3: jmp 0x9049a9
      case 0x9049f5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9049f5: xor eax, eax
        pc = 0x9049f7; continue;
      case 0x9049f7:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9049f7: test ecx, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 9049f9: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x904a23; continue; } // 9049fd: jne 0x904a23
        pc = 0x9049ff; continue;
      case 0x9049ff:
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 9049ff: mov edx, dword ptr [esp + 0x260]
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 904a06: mov ebx, dword ptr [esp + 0x25c]
        R.push((R.ecx >>> 0)); // 904a0d: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904a0e: mov ecx, dword ptr [ebp]
        R.push(0x1); // 904a11: push 1
        R.push(0x1); // 904a13: push 1
        R.push((R.ecx >>> 0)); // 904a15: push ecx
        R.push((R.edx >>> 0)); // 904a16: push edx
        R.push((R.ebx >>> 0)); // 904a17: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 904a18: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904a1a: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 904a1f: mov esi, eax
        pc = 0x904a30; continue; // 904a21: jmp 0x904a30
      case 0x904a23:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904a23: test eax, eax
        if (R.zf) { pc = 0x904a29; continue; } // 904a25: je 0x904a29
        pc = 0x904a27; continue;
      case 0x904a27:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 904a27: xor esi, esi
        pc = 0x904a29; continue;
      case 0x904a29:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 904a29: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x904a30; continue;
      case 0x904a30:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904a30: mov cl, byte ptr [esp + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904a34: inc cl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 904a36: test esi, esi
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904a38: mov byte ptr [esp + 0x16], cl
        if (R.zf) { pc = 0x904b95; continue; } // 904a3c: je 0x904b95
        pc = 0x904a42; continue;
      case 0x904a42:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904a42: mov eax, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 904a45: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904a49: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 904a4b: mov dword ptr [esp + 0x24], ecx
        if (R.zf) { pc = 0x904b7f; continue; } // 904a4f: je 0x904b7f
        pc = 0x904a55; continue;
      case 0x904a55:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904a55: cmp dword ptr [esi + 0x1db], -1
        if (!R.zf) { pc = 0x904b7f; continue; } // 904a5c: jne 0x904b7f
        pc = 0x904a62; continue;
      case 0x904a62:
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904a62: mov edx, dword ptr [0x9cf6f0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904a68: mov al, byte ptr [esp + 0x19]
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 904a6c: mov dword ptr [esi + 0x1db], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904a72: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 904a76: inc edx
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 904a77: cmp ecx, -1
        R.m.w8(((R.esi + 0x1df) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904a7a: mov byte ptr [esi + 0x1df], al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 904a80: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x904b70; continue; } // 904a84: jne 0x904b70
        pc = 0x904a8a; continue;
      case 0x904a8a:
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904a8a: movsx edx, byte ptr [edi + 0x438]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904a91: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904a93: test edx, edx
        if (R.cLE) { pc = 0x904b70; continue; } // 904a95: jle 0x904b70
        pc = 0x904a9b; continue;
      case 0x904a9b:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904a9b: mov ecx, dword ptr [esi + 0x53]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 904a9e: mov esi, dword ptr [ecx]
        R.ecx = ((R.edi >>> 0)) | 0; // 904aa0: mov ecx, edi
        pc = 0x904aa2; continue;
      case 0x904aa2:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 904aa2: cmp dword ptr [ecx], esi
        if (R.zf) { pc = 0x904b68; continue; } // 904aa4: je 0x904b68
        pc = 0x904aaa; continue;
      case 0x904aaa:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 904aaa: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x12, 32)) | 0; // 904aab: add ecx, 0x12
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 904aae: cmp eax, edx
        if (R.cL) { pc = 0x904aa2; continue; } // 904ab0: jl 0x904aa2
        pc = 0x904ab2; continue;
      case 0x904ab2:
        pc = 0x904b6c; continue; // 904ab2: jmp 0x904b6c
      case 0x904ab7:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904ab7: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 904aba: mov ecx, dword ptr [esp + 0x260]
        R.push(0x0); // 904ac1: push 0
        R.push(0x1); // 904ac3: push 1
        R.push(0x1); // 904ac5: push 1
        R.push((R.eax >>> 0)); // 904ac7: push eax
        R.push((R.ecx >>> 0)); // 904ac8: push ecx
        R.push((R.ebx >>> 0)); // 904ac9: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 904aca: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904acc: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 904ad1: mov esi, eax
        pc = 0x904a30; continue; // 904ad3: jmp 0x904a30
      case 0x904ad8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 904ad8: cmp al, 1
        if (!R.zf) { pc = 0x904b28; continue; } // 904ada: jne 0x904b28
        pc = 0x904adc; continue;
      case 0x904adc:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 904adc: mov eax, dword ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904adf: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 904ae5: test cl, cl
        if (R.zf) { pc = 0x904ab7; continue; } // 904ae7: je 0x904ab7
        pc = 0x904ae9; continue;
      case 0x904ae9:
        R.push((R.eax >>> 0)); // 904ae9: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 904aea: call 0x669340
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904aef: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 904af2: add esp, 4
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 904af5: lea ecx, [eax + eax*8]
        R.push(0x0); // 904af8: push 0
        R.eax = (R.m.u32(((R.ecx * 8 + 0xb63d82) | 0) >>> 0)) | 0; // 904afa: mov eax, dword ptr [ecx*8 + 0xb63d82]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904b01: test eax, eax
        if (R.zf) { pc = 0x904b49; continue; } // 904b03: je 0x904b49
        pc = 0x904b05; continue;
      case 0x904b05:
        R.push((R.eax >>> 0)); // 904b05: push eax
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 904b06: call 0x4afd80
        R.esi = ((R.eax >>> 0)) | 0; // 904b0b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 904b0d: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 904b10: test esi, esi
        if (R.zf) { pc = 0x904b28; continue; } // 904b12: je 0x904b28
        pc = 0x904b14; continue;
      case 0x904b14:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904b14: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904b17: test eax, eax
        if (R.zf) { pc = 0x904b28; continue; } // 904b19: je 0x904b28
        pc = 0x904b1b; continue;
      case 0x904b1b:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904b1b: cmp dword ptr [esi + 0x1db], -1
        if (R.zf) { pc = 0x904a30; continue; } // 904b22: je 0x904a30
        pc = 0x904b28; continue;
      case 0x904b28:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904b28: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 904b2b: mov eax, dword ptr [esp + 0x260]
        R.push(0x0); // 904b32: push 0
        R.push(0x1); // 904b34: push 1
        R.push(0x1); // 904b36: push 1
        R.push((R.edx >>> 0)); // 904b38: push edx
        R.push((R.eax >>> 0)); // 904b39: push eax
        R.push((R.ebx >>> 0)); // 904b3a: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 904b3b: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904b3d: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 904b42: mov esi, eax
        pc = 0x904a30; continue; // 904b44: jmp 0x904a30
      case 0x904b49:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904b49: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 904b4c: mov edx, dword ptr [esp + 0x264]
        R.push(0x1); // 904b53: push 1
        R.push(0x1); // 904b55: push 1
        R.push((R.ecx >>> 0)); // 904b57: push ecx
        R.push((R.edx >>> 0)); // 904b58: push edx
        R.push((R.ebx >>> 0)); // 904b59: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 904b5a: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904b5c: call 0x9050d0
        R.esi = ((R.eax >>> 0)) | 0; // 904b61: mov esi, eax
        pc = 0x904a30; continue; // 904b63: jmp 0x904a30
      case 0x904b68:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 904b68: mov dword ptr [esp + 0x24], eax
        pc = 0x904b6c; continue;
      case 0x904b6c:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 904b6c: mov ecx, dword ptr [esp + 0x24]
        pc = 0x904b70; continue;
      case 0x904b70:
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 904b70: lea edx, [ecx + ecx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904b73: mov cl, byte ptr [edi + edx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904b77: inc cl
        R.eax = (((R.edi + R.edx * 2 + 0x11) | 0)) | 0; // 904b79: lea eax, [edi + edx*2 + 0x11]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904b7d: mov byte ptr [eax], cl
        pc = 0x904b7f; continue;
      case 0x904b7f:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 904b7f: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 904b84: movsx ecx, word ptr [esp + 0x1c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 904b89: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904b8b: inc ecx
        R.sub((R.ecx >>> 0), 0x76, 32); // 904b8c: cmp ecx, 0x76
        if (!R.cL) { pc = 0x904e22; continue; } // 904b8f: jge 0x904e22
        pc = 0x904b95; continue;
      case 0x904b95:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904b95: mov al, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904b99: mov cl, byte ptr [esp + 0x2b]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904b9d: inc al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904b9f: mov byte ptr [esp + 0x18], al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 904ba3: cmp al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904ba5: mov al, byte ptr [esp + 0x16]
        if (R.cL) { pc = 0x9047e2; continue; } // 904ba9: jl 0x9047e2
        pc = 0x904baf; continue;
      case 0x904baf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904baf: mov cl, byte ptr [esp + 0x19]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 904bb3: mov esi, dword ptr [esp + 0x2c]
        pc = 0x904bb7; continue;
      case 0x904bb7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904bb7: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 904bb9: cmp cl, 3
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904bbc: mov byte ptr [esp + 0x19], cl
        if (R.cL) { pc = 0x9047c6; continue; } // 904bc0: jl 0x9047c6
        pc = 0x904bc6; continue;
      case 0x904bc6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 904bc6: test esi, esi
        if (R.zf) { pc = 0x904e0a; continue; } // 904bc8: je 0x904e0a
        pc = 0x904bce; continue;
      case 0x904bce:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 904bce: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904bd2: test eax, eax
        if (R.zf) { pc = 0x904e0a; continue; } // 904bd4: je 0x904e0a
        pc = 0x904bda; continue;
      case 0x904bda:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904bda: mov dl, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904bde: inc dl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904be0: mov byte ptr [esp + 0x17], dl
        R.edx = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 904be4: mov edx, dword ptr [esi + 0x1db]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 904bea: cmp edx, -1
        if (R.zf) { pc = 0x904ca3; continue; } // 904bed: je 0x904ca3
        pc = 0x904bf3; continue;
      case 0x904bf3:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904bf3: cmp dword ptr [eax + 0x1db], -1
        if (R.zf) { pc = 0x904c9a; continue; } // 904bfa: je 0x904c9a
        pc = 0x904c00; continue;
      case 0x904c00:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904c00: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 904c03: mov eax, dword ptr [esp + 0x260]
        R.push(0x0); // 904c0a: push 0
        R.push(0x1); // 904c0c: push 1
        R.push(0x1); // 904c0e: push 1
        R.push((R.edx >>> 0)); // 904c10: push edx
        R.push((R.eax >>> 0)); // 904c11: push eax
        R.push((R.ebx >>> 0)); // 904c12: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 904c13: mov ecx, edi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904c15: call 0x9050d0
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 904c1a: mov esi, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904c1e: test eax, eax
        if (R.zf) { pc = 0x904e0a; continue; } // 904c20: je 0x904e0a
        pc = 0x904c26; continue;
      case 0x904c26:
        R.ebp = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904c26: mov ebp, dword ptr [eax + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 904c29: test ebp, ebp
        if (R.zf) { pc = 0x904e0a; continue; } // 904c2b: je 0x904e0a
        pc = 0x904c31; continue;
      case 0x904c31:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904c31: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x904e0a; continue; } // 904c38: jne 0x904e0a
        pc = 0x904c3e; continue;
      case 0x904c3e:
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904c3e: mov ecx, dword ptr [0x9cf6f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904c44: mov dl, byte ptr [esp + 0x1a]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 904c48: mov dword ptr [eax + 0x1db], ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904c4e: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904c52: inc ecx
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 904c53: cmp esi, -1
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904c56: mov byte ptr [eax + 0x1df], dl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 904c5c: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x904c8e; continue; } // 904c60: jne 0x904c8e
        pc = 0x904c62; continue;
      case 0x904c62:
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904c62: movsx edx, byte ptr [edi + 0x438]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904c69: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904c6b: test edx, edx
        if (R.cLE) { pc = 0x904c8e; continue; } // 904c6d: jle 0x904c8e
        pc = 0x904c6f; continue;
      case 0x904c6f:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 904c6f: mov ebp, dword ptr [ebp]
        R.ecx = ((R.edi >>> 0)) | 0; // 904c72: mov ecx, edi
        pc = 0x904c74; continue;
      case 0x904c74:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 904c74: cmp dword ptr [ecx], ebp
        if (R.zf) { pc = 0x904c8c; continue; } // 904c76: je 0x904c8c
        pc = 0x904c78; continue;
      case 0x904c78:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 904c78: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x12, 32)) | 0; // 904c79: add ecx, 0x12
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 904c7c: cmp eax, edx
        if (R.cL) { pc = 0x904c74; continue; } // 904c7e: jl 0x904c74
        pc = 0x904c80; continue;
      case 0x904c80:
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 904c80: lea eax, [esi + esi*8]
        R.eax = (((R.edi + R.eax * 2 + 0x11) | 0)) | 0; // 904c83: lea eax, [edi + eax*2 + 0x11]
        pc = 0x904e08; continue; // 904c87: jmp 0x904e08
      case 0x904c8c:
        R.esi = ((R.eax >>> 0)) | 0; // 904c8c: mov esi, eax
        pc = 0x904c8e; continue;
      case 0x904c8e:
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 904c8e: lea eax, [esi + esi*8]
        R.eax = (((R.edi + R.eax * 2 + 0x11) | 0)) | 0; // 904c91: lea eax, [edi + eax*2 + 0x11]
        pc = 0x904e08; continue; // 904c95: jmp 0x904e08
      case 0x904c9a:
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 904c9a: cmp edx, -1
        if (!R.zf) { pc = 0x904da1; continue; } // 904c9d: jne 0x904da1
        pc = 0x904ca3; continue;
      case 0x904ca3:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904ca3: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x904d9a; continue; } // 904caa: jne 0x904d9a
        pc = 0x904cb0; continue;
      case 0x904cb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904cb0: mov al, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 904cb4: mov dl, 0xa
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 904cb6: imul dl
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904cb8: mov edx, dword ptr [esi + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904cbb: add al, cl
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 904cbd: mov ecx, dword ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904cc1: mov byte ptr [esp + 0x1a], al
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904cc5: test edx, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 904cc7: mov dword ptr [esp + 0x2c], ecx
        if (R.zf) { pc = 0x904d26; continue; } // 904ccb: je 0x904d26
        pc = 0x904ccd; continue;
      case 0x904ccd:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904ccd: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904cd1: mov edx, dword ptr [0x9cf6f0]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 904cd7: inc ebp
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 904cd8: cmp ecx, -1
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 904cdb: mov dword ptr [esi + 0x1db], edx
        R.m.w8(((R.esi + 0x1df) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904ce1: mov byte ptr [esi + 0x1df], al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 904ce7: mov dword ptr [esp + 0x1c], ebp
        if (!R.zf) { pc = 0x904d13; continue; } // 904ceb: jne 0x904d13
        pc = 0x904ced; continue;
      case 0x904ced:
        R.ebp = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904ced: movsx ebp, byte ptr [edi + 0x438]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 904cf4: xor ecx, ecx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 904cf6: test ebp, ebp
        if (R.cLE) { pc = 0x904d13; continue; } // 904cf8: jle 0x904d13
        pc = 0x904cfa; continue;
      case 0x904cfa:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904cfa: mov edx, dword ptr [esi + 0x53]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 904cfd: mov esi, dword ptr [edx]
        R.edx = ((R.edi >>> 0)) | 0; // 904cff: mov edx, edi
        pc = 0x904d01; continue;
      case 0x904d01:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.esi >>> 0), 32); // 904d01: cmp dword ptr [edx], esi
        if (R.zf) { pc = 0x904d0f; continue; } // 904d03: je 0x904d0f
        pc = 0x904d05; continue;
      case 0x904d05:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904d05: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x12, 32)) | 0; // 904d06: add edx, 0x12
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 904d09: cmp ecx, ebp
        if (R.cL) { pc = 0x904d01; continue; } // 904d0b: jl 0x904d01
        pc = 0x904d0d; continue;
      case 0x904d0d:
        pc = 0x904d13; continue; // 904d0d: jmp 0x904d13
      case 0x904d0f:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 904d0f: mov dword ptr [esp + 0x2c], ecx
        pc = 0x904d13; continue;
      case 0x904d13:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 904d13: mov ecx, dword ptr [esp + 0x2c]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 904d17: lea ecx, [ecx + ecx*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904d1a: mov dl, byte ptr [edi + ecx*2 + 0x11]
        R.ecx = (((R.edi + R.ecx * 2 + 0x11) | 0)) | 0; // 904d1e: lea ecx, [edi + ecx*2 + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904d22: inc dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904d24: mov byte ptr [ecx], dl
        pc = 0x904d26; continue;
      case 0x904d26:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 904d26: mov ecx, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 904d2a: mov esi, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 904d2e: mov edx, dword ptr [ecx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904d31: test edx, edx
        if (R.zf) { pc = 0x904e0a; continue; } // 904d33: je 0x904e0a
        pc = 0x904d39; continue;
      case 0x904d39:
        R.sub(R.m.u32(((R.ecx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904d39: cmp dword ptr [ecx + 0x1db], -1
        if (!R.zf) { pc = 0x904e0a; continue; } // 904d40: jne 0x904e0a
        pc = 0x904d46; continue;
      case 0x904d46:
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904d46: mov edx, dword ptr [0x9cf6f0]
        R.m.w8(((R.ecx + 0x1df) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904d4c: mov byte ptr [ecx + 0x1df], al
        R.m.w32(((R.ecx + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 904d52: mov dword ptr [ecx + 0x1db], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904d58: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 904d5c: inc edx
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 904d5d: cmp esi, -1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 904d60: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x904d91; continue; } // 904d64: jne 0x904d91
        pc = 0x904d66; continue;
      case 0x904d66:
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904d66: movsx edx, byte ptr [edi + 0x438]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904d6d: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904d6f: test edx, edx
        if (R.cLE) { pc = 0x904d91; continue; } // 904d71: jle 0x904d91
        pc = 0x904d73; continue;
      case 0x904d73:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 904d73: mov ecx, dword ptr [ecx + 0x53]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 904d76: mov ebp, dword ptr [ecx]
        R.ecx = ((R.edi >>> 0)) | 0; // 904d78: mov ecx, edi
        pc = 0x904d7a; continue;
      case 0x904d7a:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 904d7a: cmp dword ptr [ecx], ebp
        if (R.zf) { pc = 0x904d8f; continue; } // 904d7c: je 0x904d8f
        pc = 0x904d7e; continue;
      case 0x904d7e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 904d7e: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x12, 32)) | 0; // 904d7f: add ecx, 0x12
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 904d82: cmp eax, edx
        if (R.cL) { pc = 0x904d7a; continue; } // 904d84: jl 0x904d7a
        pc = 0x904d86; continue;
      case 0x904d86:
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 904d86: lea edx, [esi + esi*8]
        R.eax = (((R.edi + R.edx * 2 + 0x11) | 0)) | 0; // 904d89: lea eax, [edi + edx*2 + 0x11]
        pc = 0x904e08; continue; // 904d8d: jmp 0x904e08
      case 0x904d8f:
        R.esi = ((R.eax >>> 0)) | 0; // 904d8f: mov esi, eax
        pc = 0x904d91; continue;
      case 0x904d91:
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 904d91: lea edx, [esi + esi*8]
        R.eax = (((R.edi + R.edx * 2 + 0x11) | 0)) | 0; // 904d94: lea eax, [edi + edx*2 + 0x11]
        pc = 0x904e08; continue; // 904d98: jmp 0x904e08
      case 0x904d9a:
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 904d9a: cmp edx, -1
        if (!R.zf) { pc = 0x904da1; continue; } // 904d9d: jne 0x904da1
        pc = 0x904d9f; continue;
      case 0x904d9f:
        R.eax = ((R.esi >>> 0)) | 0; // 904d9f: mov eax, esi
        pc = 0x904da1; continue;
      case 0x904da1:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 904da1: mov esi, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904da5: test eax, eax
        if (R.zf) { pc = 0x904e0a; continue; } // 904da7: je 0x904e0a
        pc = 0x904da9; continue;
      case 0x904da9:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904da9: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 904dac: test ecx, ecx
        if (R.zf) { pc = 0x904e0a; continue; } // 904dae: je 0x904e0a
        pc = 0x904db0; continue;
      case 0x904db0:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904db0: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x904e0a; continue; } // 904db7: jne 0x904e0a
        pc = 0x904db9; continue;
      case 0x904db9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904db9: mov dl, byte ptr [esp + 0x1a]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 904dbd: mov ecx, dword ptr [0x9cf6f0]
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904dc3: mov byte ptr [eax + 0x1df], dl
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904dc9: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 904dcd: inc edx
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 904dce: cmp esi, -1
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 904dd1: mov dword ptr [eax + 0x1db], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 904dd7: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x904e01; continue; } // 904ddb: jne 0x904e01
        pc = 0x904ddd; continue;
      case 0x904ddd:
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904ddd: movsx edx, byte ptr [edi + 0x438]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 904de4: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904de6: test edx, edx
        if (R.cLE) { pc = 0x904e01; continue; } // 904de8: jle 0x904e01
        pc = 0x904dea; continue;
      case 0x904dea:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904dea: mov eax, dword ptr [eax + 0x53]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 904ded: mov ebp, dword ptr [eax]
        R.eax = ((R.edi >>> 0)) | 0; // 904def: mov eax, edi
        pc = 0x904df1; continue;
      case 0x904df1:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 904df1: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x904dff; continue; } // 904df3: je 0x904dff
        pc = 0x904df5; continue;
      case 0x904df5:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904df5: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 904df6: add eax, 0x12
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 904df9: cmp ecx, edx
        if (R.cL) { pc = 0x904df1; continue; } // 904dfb: jl 0x904df1
        pc = 0x904dfd; continue;
      case 0x904dfd:
        pc = 0x904e01; continue; // 904dfd: jmp 0x904e01
      case 0x904dff:
        R.esi = ((R.ecx >>> 0)) | 0; // 904dff: mov esi, ecx
        pc = 0x904e01; continue;
      case 0x904e01:
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 904e01: lea ecx, [esi + esi*8]
        R.eax = (((R.edi + R.ecx * 2 + 0x11) | 0)) | 0; // 904e04: lea eax, [edi + ecx*2 + 0x11]
        pc = 0x904e08; continue;
      case 0x904e08:
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 904e08: inc byte ptr [eax]
        pc = 0x904e0a; continue;
      case 0x904e0a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904e0a: mov cl, byte ptr [esp + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904e0e: mov al, byte ptr [edi + 0x438]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904e14: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 904e16: cmp cl, al
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904e18: mov byte ptr [esp + 0x1b], cl
        if (R.cL) { pc = 0x9046fb; continue; } // 904e1c: jl 0x9046fb
        pc = 0x904e22; continue;
      case 0x904e22:
        R.edi = (R.pop()) | 0; // 904e22: pop edi
        R.esi = (R.pop()) | 0; // 904e23: pop esi
        R.ebp = (R.pop()) | 0; // 904e24: pop ebp
        R.ebx = (R.pop()) | 0; // 904e25: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x248, 32)) | 0; // 904e26: add esp, 0x248
        return R.ret(2); // 904e2c: ret 8
      default: throw new Error(`f_904580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
