// 0x5c75a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 5ae870=4tc, 5c6b70=3c, 5c75a0=9tc, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c75a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c75a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c75a0:
        R.push(0xffffffff); // 5c75a0: push -1
        R.push(0x95a22f); // 5c75a2: push 0x95a22f
        R.eax = (0) | 0; // 5c75a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c75ad: push eax
        /* fs */ // 5c75ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x448, 32)) | 0; // 5c75b5: sub esp, 0x448
        R.eax = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 5c75bb: mov eax, dword ptr [esp + 0x460]
        R.edx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c75c2: mov edx, dword ptr [esp + 0x468]
        R.push((R.ebx >>> 0)); // 5c75c9: push ebx
        R.push((R.ebp >>> 0)); // 5c75ca: push ebp
        R.push((R.esi >>> 0)); // 5c75cb: push esi
        R.ebp = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c75cc: mov ebp, dword ptr [esp + 0x468]
        R.push((R.edi >>> 0)); // 5c75d3: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5c75d4: mov edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 5c75d6: mov ecx, dword ptr [esp + 0x474]
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 5c75dd: mov dword ptr [eax], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c75e3: xor al, al
        R.sub(R.m.u16(((R.esp + 0x480) | 0) >>> 0), 0x0, 16); // 5c75e5: cmp word ptr [esp + 0x480], 0
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5c75ee: mov dword ptr [ecx], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 5c75f4: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.edx) | 0) >>> 0, 0x0); // 5c75f8: mov dword ptr [edx], 0
        if (R.cLE) { pc = 0x5c7640; continue; } // 5c75fe: jle 0x5c7640
        pc = 0x5c7600; continue;
      case 0x5c7600:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c7600: mov esi, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c7603: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 5c7606: mov dword ptr [esp + 0x20], esi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c760a: mov dx, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5c760f: mov dword ptr [esp + 0x24], ecx
        pc = 0x5c7613; continue;
      case 0x5c7613:
        R.ebx = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c7613: mov ebx, dword ptr [esp + 0x47c]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c761a: movsx ecx, al
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.ecx * 8 + 0x2) | 0) >>> 0), 16); // 5c761d: cmp dx, word ptr [ebx + ecx*8 + 2]
        R.ecx = (((R.ebx + R.ecx * 8) | 0)) | 0; // 5c7622: lea ecx, [ebx + ecx*8]
        if (!R.zf) { pc = 0x5c7630; continue; } // 5c7625: jne 0x5c7630
        pc = 0x5c7627; continue;
      case 0x5c7627:
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ecx) | 0) >>> 0), 16); // 5c7627: cmp si, word ptr [ecx]
        if (R.zf) { pc = 0x5c806a; continue; } // 5c762a: je 0x5c806a
        pc = 0x5c7630; continue;
      case 0x5c7630:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c7630: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c7632: movsx cx, al
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x480) | 0) >>> 0), 16); // 5c7636: cmp cx, word ptr [esp + 0x480]
        if (R.cL) { pc = 0x5c7613; continue; } // 5c763e: jl 0x5c7613
        pc = 0x5c7640; continue;
      case 0x5c7640:
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c7640: mov ebx, dword ptr [esp + 0x468]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c7647: xor edx, edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5c7649: mov dword ptr [esp + 0x28], edx
        pc = 0x5c764d; continue;
      case 0x5c764d:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c764d: movsx ecx, dx
        R.eax = (((R.ecx * 8) | 0)) | 0; // 5c7650: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c7657: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c7659: lea eax, [eax + eax*2]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5c765c: lea esi, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.edi + 0xb1) | 0) >>> 0)) | 0; // 5c765f: mov eax, dword ptr [esi + edi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7666: test eax, eax
        if (R.zf) { pc = 0x5c77da; continue; } // 5c7668: je 0x5c77da
        pc = 0x5c766e; continue;
      case 0x5c766e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c766e: xor al, al
        pc = 0x5c7670; continue;
      case 0x5c7670:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c7670: movsx ecx, al
        R.ecx = (((R.esi + R.ecx * 4) | 0)) | 0; // 5c7673: lea ecx, [esi + ecx*4]
        R.sub(R.m.u32(((R.ecx + R.edi + 0xc6) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c7676: cmp dword ptr [ecx + edi + 0xc6], ebx
        if (R.zf) { pc = 0x5c768a; continue; } // 5c767d: je 0x5c768a
        pc = 0x5c767f; continue;
      case 0x5c767f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c767f: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5c7681: cmp al, 4
        if (R.cL) { pc = 0x5c7670; continue; } // 5c7683: jl 0x5c7670
        pc = 0x5c7685; continue;
      case 0x5c7685:
        pc = 0x5c77da; continue; // 5c7685: jmp 0x5c77da
      case 0x5c768a:
        R.eax = (((R.m.u8(((R.esi + R.edi + 0xbd) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c768a: movsx eax, byte ptr [esi + edi + 0xbd]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c7692: cmp eax, 0xb
        if (!R.cBE) { pc = 0x5c76a6; continue; } // 5c7695: ja 0x5c76a6
        pc = 0x5c7697; continue;
      case 0x5c7697:
        pc = [0x5c7709, 0x5c769e, 0x5c76a2, 0x5c7709, 0x5c7709, 0x5c76a6, 0x5c76a6, 0x5c76a6, 0x5c76a6, 0x5c76a6, 0x5c769e, 0x5c7709][R.eax >>> 0]; continue; // 5c7697: jmp dword ptr [eax*4 + 0x5c81cc]
      case 0x5c769e:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c769e: mov bl, 2
        pc = 0x5c770b; continue; // 5c76a0: jmp 0x5c770b
      case 0x5c76a2:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c76a2: mov bl, 3
        pc = 0x5c770b; continue; // 5c76a4: jmp 0x5c770b
      case 0x5c76a6:
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 5c76a6: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5c76ad: lea eax, [esp + 0x58]
        R.push((R.edx >>> 0)); // 5c76b1: push edx
        R.push((R.eax >>> 0)); // 5c76b2: push eax
        R.push(0x0); // 5c76b3: push 0
        R.push(0x0); // 5c76b5: push 0
        R.push(0x9cd0a0); // 5c76b7: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c76bc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c76c1: add esp, 0x14
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 5c76c4: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 5c76cb: lea edx, [esp + 0x58]
        R.push(0xf18); // 5c76cf: push 0xf18
        R.push((R.ecx >>> 0)); // 5c76d4: push ecx
        R.push((R.edx >>> 0)); // 5c76d5: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c76d6: call 0x90d130
        R.push((R.eax >>> 0)); // 5c76db: push eax
        R.push(0x9870e8); // 5c76dc: push 0x9870e8
        R.push(0xae24d0); // 5c76e1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c76e6: call 0x944c9f
        R.push(0x0); // 5c76eb: push 0
        R.push(0xae24d0); // 5c76ed: push 0xae24d0
        R.push(0x9870e0); // 5c76f2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c76f7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c76fc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c76ff: mov dword ptr [0xb67a34], 0
        pc = 0x5c7709; continue;
      case 0x5c7709:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c7709: mov bl, 1
        pc = 0x5c770b; continue;
      case 0x5c770b:
        R.ecx = (R.m.u32(((R.esi + R.edi + 0xb5) | 0) >>> 0)) | 0; // 5c770b: mov ecx, dword ptr [esi + edi + 0xb5]
        R.edx = (R.m.u32(((R.esi + R.edi + 0xb9) | 0) >>> 0)) | 0; // 5c7712: mov edx, dword ptr [esi + edi + 0xb9]
        R.eax = (((R.esi + R.edi + 0xb5) | 0)) | 0; // 5c7719: lea eax, [esi + edi + 0xb5]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c7720: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5c7724: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0x0); // 5c7728: mov dword ptr [esp + 0x460], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5c7733: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5c7737: mov dword ptr [esp + 0x24], edx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5c773b: lea eax, [esp + 0x40]
        R.push(0x1); // 5c773f: push 1
        R.push((R.eax >>> 0)); // 5c7741: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7742: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x468) | 0) >>> 0, 0x1); // 5c7746: mov byte ptr [esp + 0x468], 1
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c774e: call 0x54c8e0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c7753: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5c7757: push eax
        R.push((R.ecx >>> 0)); // 5c7758: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7759: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c775d: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c7762: movsx dx, bl
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 5c7766: lea eax, [esp + 0x50]
        R.push((R.edx >>> 0)); // 5c776a: push edx
        R.push((R.eax >>> 0)); // 5c776b: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c776c: lea ecx, [esp + 0x28]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7770: call 0x54c5b0
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c7775: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c7779: push eax
        R.push((R.ecx >>> 0)); // 5c777a: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c777b: lea ecx, [esp + 0x28]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c777f: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7784: mov ax, word ptr [ebp + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7788: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c778d: cmp cx, ax
        if (R.cf) { pc = 0x5c77a6; continue; } // 5c7790: jb 0x5c77a6
        pc = 0x5c7792; continue;
      case 0x5c7792:
        if (!R.cBE) { pc = 0x5c77c4; continue; } // 5c7792: ja 0x5c77c4
        pc = 0x5c7794; continue;
      case 0x5c7794:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7794: mov dx, word ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c7799: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c779b: cmp dx, word ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c779f: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c77a2: test ecx, ecx
        if (R.zf) { pc = 0x5c77c4; continue; } // 5c77a4: je 0x5c77c4
        pc = 0x5c77a6; continue;
      case 0x5c77a6:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c77a6: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c77ab: cmp cx, ax
        if (!R.cBE) { pc = 0x5c77ea; continue; } // 5c77ae: ja 0x5c77ea
        pc = 0x5c77b0; continue;
      case 0x5c77b0:
        if (R.cf) { pc = 0x5c77c4; continue; } // 5c77b0: jb 0x5c77c4
        pc = 0x5c77b2; continue;
      case 0x5c77b2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c77b2: mov cx, word ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c77b7: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c77b9: cmp cx, word ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c77bd: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c77c0: test eax, eax
        if (!R.zf) { pc = 0x5c77ea; continue; } // 5c77c2: jne 0x5c77ea
        pc = 0x5c77c4; continue;
      case 0x5c77c4:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c77c4: mov edx, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c77c8: mov ebx, dword ptr [esp + 0x468]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0xffffffff); // 5c77cf: mov dword ptr [esp + 0x460], 0xffffffff
        pc = 0x5c77da; continue;
      case 0x5c77da:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c77da: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0x7f, 16); // 5c77db: cmp dx, 0x7f
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5c77df: mov dword ptr [esp + 0x28], edx
        if (!R.cL) { pc = 0x5c7822; continue; } // 5c77e3: jge 0x5c7822
        pc = 0x5c77e5; continue;
      case 0x5c77e5:
        pc = 0x5c764d; continue; // 5c77e5: jmp 0x5c764d
      case 0x5c77ea:
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c77ea: movsx ecx, word ptr [esp + 0x28]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 5c77ef: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c77f6: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c77f8: lea eax, [eax + eax*2]
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 5c77fb: lea edx, [edi + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c77fe: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x470) | 0) >>> 0)) | 0; // 5c7800: mov edx, dword ptr [esp + 0x470]
        R.ecx = (((R.eax + 0xb1) | 0)) | 0; // 5c7807: lea ecx, [eax + 0xb1]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5c780d: mov dword ptr [edx], ecx
        R.edx = (R.m.u32(((R.eax + 0x116) | 0) >>> 0)) | 0; // 5c780f: mov edx, dword ptr [eax + 0x116]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5c7815: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5c7817: sete al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5c781a: add eax, 2
        pc = 0x5c81b0; continue; // 5c781d: jmp 0x5c81b0
      case 0x5c7822:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c7822: xor edx, edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5c7824: mov dword ptr [esp + 0x28], edx
        pc = 0x5c7828; continue;
      case 0x5c7828:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c7828: movsx ecx, dx
        R.eax = (((R.ecx * 8) | 0)) | 0; // 5c782b: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c7832: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c7834: lea eax, [eax + eax*2]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5c7837: lea esi, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.edi + 0xb1) | 0) >>> 0)) | 0; // 5c783a: mov eax, dword ptr [esi + edi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7841: test eax, eax
        if (R.zf) { pc = 0x5c7a01; continue; } // 5c7843: je 0x5c7a01
        pc = 0x5c7849; continue;
      case 0x5c7849:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c7849: xor al, al
        pc = 0x5c784b; continue;
      case 0x5c784b:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c784b: movsx ecx, al
        R.ecx = (((R.esi + R.ecx * 4) | 0)) | 0; // 5c784e: lea ecx, [esi + ecx*4]
        R.sub(R.m.u32(((R.ecx + R.edi + 0xc6) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c7851: cmp dword ptr [ecx + edi + 0xc6], ebx
        if (R.zf) { pc = 0x5c7865; continue; } // 5c7858: je 0x5c7865
        pc = 0x5c785a; continue;
      case 0x5c785a:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c785a: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5c785c: cmp al, 4
        if (R.cL) { pc = 0x5c784b; continue; } // 5c785e: jl 0x5c784b
        pc = 0x5c7860; continue;
      case 0x5c7860:
        pc = 0x5c7a01; continue; // 5c7860: jmp 0x5c7a01
      case 0x5c7865:
        R.eax = (((R.m.u8(((R.esi + R.edi + 0xbd) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c7865: movsx eax, byte ptr [esi + edi + 0xbd]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c786d: cmp eax, 0xb
        if (!R.cBE) { pc = 0x5c7881; continue; } // 5c7870: ja 0x5c7881
        pc = 0x5c7872; continue;
      case 0x5c7872:
        pc = [0x5c78e4, 0x5c7879, 0x5c787d, 0x5c78e4, 0x5c78e4, 0x5c7881, 0x5c7881, 0x5c7881, 0x5c7881, 0x5c7881, 0x5c7879, 0x5c78e4][R.eax >>> 0]; continue; // 5c7872: jmp dword ptr [eax*4 + 0x5c81fc]
      case 0x5c7879:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c7879: mov bl, 2
        pc = 0x5c78e6; continue; // 5c787b: jmp 0x5c78e6
      case 0x5c787d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c787d: mov bl, 3
        pc = 0x5c78e6; continue; // 5c787f: jmp 0x5c78e6
      case 0x5c7881:
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 5c7881: lea edx, [esp + 0x58]
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 5c7885: lea eax, [esp + 0x158]
        R.push((R.edx >>> 0)); // 5c788c: push edx
        R.push((R.eax >>> 0)); // 5c788d: push eax
        R.push(0x0); // 5c788e: push 0
        R.push(0x0); // 5c7890: push 0
        R.push(0x9cd0a0); // 5c7892: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c7897: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c789c: add esp, 0x14
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5c789f: lea ecx, [esp + 0x58]
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 5c78a3: lea edx, [esp + 0x158]
        R.push(0xf18); // 5c78aa: push 0xf18
        R.push((R.ecx >>> 0)); // 5c78af: push ecx
        R.push((R.edx >>> 0)); // 5c78b0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c78b1: call 0x90d130
        R.push((R.eax >>> 0)); // 5c78b6: push eax
        R.push(0x9870e8); // 5c78b7: push 0x9870e8
        R.push(0xae24d0); // 5c78bc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c78c1: call 0x944c9f
        R.push(0x0); // 5c78c6: push 0
        R.push(0xae24d0); // 5c78c8: push 0xae24d0
        R.push(0x9870e0); // 5c78cd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c78d2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c78d7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c78da: mov dword ptr [0xb67a34], 0
        pc = 0x5c78e4; continue;
      case 0x5c78e4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c78e4: mov bl, 1
        pc = 0x5c78e6; continue;
      case 0x5c78e6:
        R.eax = (((R.m.u8(((R.esp + 0x484) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c78e6: movsx eax, byte ptr [esp + 0x484]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c78ee: cmp eax, 0xb
        if (!R.cBE) { pc = 0x5c7902; continue; } // 5c78f1: ja 0x5c7902
        pc = 0x5c78f3; continue;
      case 0x5c78f3:
        pc = [0x5c796b, 0x5c78fa, 0x5c78fe, 0x5c796b, 0x5c796b, 0x5c7902, 0x5c7902, 0x5c7902, 0x5c7902, 0x5c7902, 0x5c78fa, 0x5c796b][R.eax >>> 0]; continue; // 5c78f3: jmp dword ptr [eax*4 + 0x5c822c]
      case 0x5c78fa:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c78fa: mov al, 2
        pc = 0x5c796d; continue; // 5c78fc: jmp 0x5c796d
      case 0x5c78fe:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c78fe: mov al, 3
        pc = 0x5c796d; continue; // 5c7900: jmp 0x5c796d
      case 0x5c7902:
        R.eax = (((R.esp + 0x258) | 0)) | 0; // 5c7902: lea eax, [esp + 0x258]
        R.ecx = (((R.esp + 0x358) | 0)) | 0; // 5c7909: lea ecx, [esp + 0x358]
        R.push((R.eax >>> 0)); // 5c7910: push eax
        R.push((R.ecx >>> 0)); // 5c7911: push ecx
        R.push(0x0); // 5c7912: push 0
        R.push(0x0); // 5c7914: push 0
        R.push(0x9cd0a0); // 5c7916: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c791b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c7920: add esp, 0x14
        R.edx = (((R.esp + 0x258) | 0)) | 0; // 5c7923: lea edx, [esp + 0x258]
        R.eax = (((R.esp + 0x358) | 0)) | 0; // 5c792a: lea eax, [esp + 0x358]
        R.push(0xf18); // 5c7931: push 0xf18
        R.push((R.edx >>> 0)); // 5c7936: push edx
        R.push((R.eax >>> 0)); // 5c7937: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c7938: call 0x90d130
        R.push((R.eax >>> 0)); // 5c793d: push eax
        R.push(0x9870e8); // 5c793e: push 0x9870e8
        R.push(0xae24d0); // 5c7943: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c7948: call 0x944c9f
        R.push(0x0); // 5c794d: push 0
        R.push(0xae24d0); // 5c794f: push 0xae24d0
        R.push(0x9870e0); // 5c7954: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c7959: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c795e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c7961: mov dword ptr [0xb67a34], 0
        pc = 0x5c796b; continue;
      case 0x5c796b:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c796b: mov al, 1
        pc = 0x5c796d; continue;
      case 0x5c796d:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c796d: movsx cx, al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5c7971: inc ecx
        R.esi = (((R.esi + R.edi + 0xb5) | 0)) | 0; // 5c7972: lea esi, [esi + edi + 0xb5]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5c7979: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5c797d: push ecx
        R.push((R.edx >>> 0)); // 5c797e: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c797f: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7981: call 0x54c8e0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c7986: movsx ax, bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5c798a: inc eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c798b: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5c798f: push eax
        R.push((R.ecx >>> 0)); // 5c7990: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c7991: mov ecx, esi
        R.m.w32(((R.esp + 0x468) | 0) >>> 0, 0x2); // 5c7993: mov dword ptr [esp + 0x468], 2
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c799e: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c79a3: mov ax, word ptr [ebp + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c79a7: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c79ac: cmp cx, ax
        if (R.cf) { pc = 0x5c79c5; continue; } // 5c79af: jb 0x5c79c5
        pc = 0x5c79b1; continue;
      case 0x5c79b1:
        if (!R.cBE) { pc = 0x5c79eb; continue; } // 5c79b1: ja 0x5c79eb
        pc = 0x5c79b3; continue;
      case 0x5c79b3:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c79b3: mov dx, word ptr [esp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c79b8: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c79ba: cmp dx, word ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c79be: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c79c1: test ecx, ecx
        if (R.zf) { pc = 0x5c79eb; continue; } // 5c79c3: je 0x5c79eb
        pc = 0x5c79c5; continue;
      case 0x5c79c5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c79c5: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c79ca: cmp cx, ax
        if (!R.cBE) { pc = 0x5c7dd8; continue; } // 5c79cd: ja 0x5c7dd8
        pc = 0x5c79d3; continue;
      case 0x5c79d3:
        if (R.cf) { pc = 0x5c79eb; continue; } // 5c79d3: jb 0x5c79eb
        pc = 0x5c79d5; continue;
      case 0x5c79d5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c79d5: mov cx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c79da: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c79dc: cmp cx, word ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c79e0: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c79e3: test eax, eax
        if (!R.zf) { pc = 0x5c7dd8; continue; } // 5c79e5: jne 0x5c7dd8
        pc = 0x5c79eb; continue;
      case 0x5c79eb:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c79eb: mov edx, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c79ef: mov ebx, dword ptr [esp + 0x468]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0xffffffff); // 5c79f6: mov dword ptr [esp + 0x460], 0xffffffff
        pc = 0x5c7a01; continue;
      case 0x5c7a01:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c7a01: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0x7f, 16); // 5c7a02: cmp dx, 0x7f
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5c7a06: mov dword ptr [esp + 0x28], edx
        if (R.cL) { pc = 0x5c7828; continue; } // 5c7a0a: jl 0x5c7828
        pc = 0x5c7a10; continue;
      case 0x5c7a10:
        R.eax = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c7a10: mov eax, dword ptr [edi + 0x34c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7a16: test eax, eax
        if (R.zf) { pc = 0x5c7c27; continue; } // 5c7a18: je 0x5c7c27
        pc = 0x5c7a1e; continue;
      case 0x5c7a1e:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c7a1e: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c7a21: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c7a24: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c7a2a: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c7a2f: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c7a31: test esi, esi
        if (R.zf) { pc = 0x5c7c27; continue; } // 5c7a33: je 0x5c7c27
        pc = 0x5c7a39; continue;
      case 0x5c7a39:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c7a39: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7a3c: test eax, eax
        if (R.zf) { pc = 0x5c7b3f; continue; } // 5c7a3e: je 0x5c7b3f
        pc = 0x5c7a44; continue;
      case 0x5c7a44:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c7a44: mov ecx, dword ptr [esi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c7a47: test ecx, ecx
        if (R.zf) { pc = 0x5c7b3f; continue; } // 5c7a49: je 0x5c7b3f
        pc = 0x5c7a4f; continue;
      case 0x5c7a4f:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c7a4f: cmp eax, ebx
        if (R.zf) { pc = 0x5c7a5f; continue; } // 5c7a51: je 0x5c7a5f
        pc = 0x5c7a53; continue;
      case 0x5c7a53:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5c7a53: cmp ecx, ebx
        if (!R.zf) { pc = 0x5c7b3f; continue; } // 5c7a55: jne 0x5c7b3f
        pc = 0x5c7a5b; continue;
      case 0x5c7a5b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c7a5b: cmp eax, ebx
        if (!R.zf) { pc = 0x5c7a63; continue; } // 5c7a5d: jne 0x5c7a63
        pc = 0x5c7a5f; continue;
      case 0x5c7a5f:
        R.ebx = ((R.ecx >>> 0)) | 0; // 5c7a5f: mov ebx, ecx
        pc = 0x5c7a65; continue; // 5c7a61: jmp 0x5c7a65
      case 0x5c7a63:
        R.ebx = ((R.eax >>> 0)) | 0; // 5c7a63: mov ebx, eax
        pc = 0x5c7a65; continue;
      case 0x5c7a65:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c7a65: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c7a67: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c7a6a: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5c7a6e: mov dword ptr [esp + 0x2c], ecx
        R.edx = ((R.eax >>> 0)) | 0; // 5c7a72: mov edx, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5c7a74: mov eax, ecx
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0x3); // 5c7a76: mov dword ptr [esp + 0x460], 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5c7a81: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c7a85: mov dword ptr [esp + 0x1c], eax
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c7a89: lea ecx, [esp + 0x48]
        R.push(0x1); // 5c7a8d: push 1
        R.push((R.ecx >>> 0)); // 5c7a8f: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c7a90: lea ecx, [esp + 0x30]
        R.m.w8(((R.esp + 0x468) | 0) >>> 0, 0x4); // 5c7a94: mov byte ptr [esp + 0x468], 4
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7a9c: call 0x54c8e0
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5c7aa1: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 5c7aa5: push eax
        R.push((R.edx >>> 0)); // 5c7aa6: push edx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c7aa7: lea ecx, [esp + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7aab: call 0x417c10
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5c7ab0: lea eax, [esp + 0x40]
        R.push(0x1); // 5c7ab4: push 1
        R.push((R.eax >>> 0)); // 5c7ab6: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7ab7: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7abb: call 0x54c5b0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c7ac0: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 5c7ac4: push eax
        R.push((R.ecx >>> 0)); // 5c7ac5: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7ac6: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7aca: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c7acf: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c7ad2: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5c7ad5: mov dword ptr [esp + 0x20], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ad9: mov ax, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5c7ade: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ae2: mov dx, word ptr [esp + 0x2a]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5c7ae7: cmp ax, dx
        if (R.cf) { pc = 0x5c7b29; continue; } // 5c7aea: jb 0x5c7b29
        pc = 0x5c7aec; continue;
      case 0x5c7aec:
        if (!R.cBE) { pc = 0x5c7afc; continue; } // 5c7aec: ja 0x5c7afc
        pc = 0x5c7aee; continue;
      case 0x5c7aee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7aee: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x28) | 0) >>> 0), 16); // 5c7af0: cmp cx, word ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c7af5: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7af8: test eax, eax
        if (!R.zf) { pc = 0x5c7b29; continue; } // 5c7afa: jne 0x5c7b29
        pc = 0x5c7afc; continue;
      case 0x5c7afc:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c7afc: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c7aff: mov eax, dword ptr [ebp + 4]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7b02: mov di, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c7b07: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c7b0b: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7b0f: mov ax, word ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c7b14: cmp ax, di
        if (!R.cBE) { pc = 0x5c7b29; continue; } // 5c7b17: ja 0x5c7b29
        pc = 0x5c7b19; continue;
      case 0x5c7b19:
        if (R.cf) { pc = 0x5c7b59; continue; } // 5c7b19: jb 0x5c7b59
        pc = 0x5c7b1b; continue;
      case 0x5c7b1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7b1b: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 5c7b1d: cmp cx, word ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c7b22: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7b25: test eax, eax
        if (R.zf) { pc = 0x5c7b59; continue; } // 5c7b27: je 0x5c7b59
        pc = 0x5c7b29; continue;
      case 0x5c7b29:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c7b29: mov edi, dword ptr [esp + 0x38]
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c7b2d: mov ebx, dword ptr [esp + 0x468]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0xffffffff); // 5c7b34: mov dword ptr [esp + 0x460], 0xffffffff
        pc = 0x5c7b3f; continue;
      case 0x5c7b3f:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c7b3f: mov ecx, dword ptr [edi + 0x34c8]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c7b45: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c7b4a: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c7b4c: test esi, esi
        if (R.zf) { pc = 0x5c7c27; continue; } // 5c7b4e: je 0x5c7c27
        pc = 0x5c7b54; continue;
      case 0x5c7b54:
        pc = 0x5c7a39; continue; // 5c7b54: jmp 0x5c7a39
      case 0x5c7b59:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c7b59: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c7b5b: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c7b5e: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5c7b62: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7b66: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x2) | 0) >>> 0), 16); // 5c7b6b: cmp cx, word ptr [ebp + 2]
        if (!R.zf) { pc = 0x5c7beb; continue; } // 5c7b6f: jne 0x5c7beb
        pc = 0x5c7b71; continue;
      case 0x5c7b71:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c7b71: cmp ax, word ptr [ebp]
        if (!R.zf) { pc = 0x5c7beb; continue; } // 5c7b75: jne 0x5c7beb
        pc = 0x5c7b77; continue;
      case 0x5c7b77:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c7b77: mov edi, dword ptr [esp + 0x38]
        R.push(0x0); // 5c7b7b: push 0
        R.push((R.ebx >>> 0)); // 5c7b7d: push ebx
        R.push((R.ebp >>> 0)); // 5c7b7e: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5c7b7f: mov ecx, edi
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c7b81: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7b86: test eax, eax
        if (!R.zf) { pc = 0x5c7be1; continue; } // 5c7b88: jne 0x5c7be1
        pc = 0x5c7b8a; continue;
      case 0x5c7b8a:
        R.ecx = (R.m.u32(((R.edi + 0x34c8) | 0) >>> 0)) | 0; // 5c7b8a: mov ecx, dword ptr [edi + 0x34c8]
        R.push((R.esi >>> 0)); // 5c7b90: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c7b91: call 0x68d1f0
        R.edx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 5c7b96: mov edx, dword ptr [esp + 0x484]
        R.eax = (R.m.u32(((R.esp + 0x480) | 0) >>> 0)) | 0; // 5c7b9d: mov eax, dword ptr [esp + 0x480]
        R.ecx = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c7ba4: mov ecx, dword ptr [esp + 0x47c]
        R.push(0x1); // 5c7bab: push 1
        R.push((R.edx >>> 0)); // 5c7bad: push edx
        R.edx = (R.m.u32(((R.esp + 0x480) | 0) >>> 0)) | 0; // 5c7bae: mov edx, dword ptr [esp + 0x480]
        R.push((R.eax >>> 0)); // 5c7bb5: push eax
        R.eax = (R.m.u32(((R.esp + 0x480) | 0) >>> 0)) | 0; // 5c7bb6: mov eax, dword ptr [esp + 0x480]
        R.push((R.ecx >>> 0)); // 5c7bbd: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x480) | 0) >>> 0)) | 0; // 5c7bbe: mov ecx, dword ptr [esp + 0x480]
        R.push((R.edx >>> 0)); // 5c7bc5: push edx
        R.edx = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c7bc6: mov edx, dword ptr [esp + 0x47c]
        R.push((R.eax >>> 0)); // 5c7bcd: push eax
        R.push((R.ecx >>> 0)); // 5c7bce: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5c7bcf: mov ecx, dword ptr [0xae2c74]
        R.push((R.ebp >>> 0)); // 5c7bd5: push ebp
        R.push((R.edx >>> 0)); // 5c7bd6: push edx
        R.call(0x5c75a0, { n: 9, thisEcx: true, calleeClean: true }); // 5c7bd7: call 0x5c75a0
        pc = 0x5c81b0; continue; // 5c7bdc: jmp 0x5c81b0
      case 0x5c7be1:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7be1: mov dx, word ptr [esp + 0x2a]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7be6: mov di, word ptr [esp + 0x1a]
        pc = 0x5c7beb; continue;
      case 0x5c7beb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7beb: mov ax, word ptr [ebp + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c7bef: cmp dx, ax
        if (!R.zf) { pc = 0x5c7c03; continue; } // 5c7bf2: jne 0x5c7c03
        pc = 0x5c7bf4; continue;
      case 0x5c7bf4:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7bf4: mov cx, word ptr [esp + 0x28]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c7bf9: cmp cx, word ptr [ebp]
        if (R.zf) { pc = 0x5c7dd8; continue; } // 5c7bfd: je 0x5c7dd8
        pc = 0x5c7c03; continue;
      case 0x5c7c03:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c7c03: cmp di, ax
        if (!R.zf) { pc = 0x5c7c17; continue; } // 5c7c06: jne 0x5c7c17
        pc = 0x5c7c08; continue;
      case 0x5c7c08:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7c08: mov dx, word ptr [esp + 0x18]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c7c0d: cmp dx, word ptr [ebp]
        if (R.zf) { pc = 0x5c7dd8; continue; } // 5c7c11: je 0x5c7dd8
        pc = 0x5c7c17; continue;
      case 0x5c7c17:
        R.eax = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 5c7c17: mov eax, dword ptr [esp + 0x474]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 5c7c1e: mov dword ptr [eax], esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5c7c20: mov al, 5
        pc = 0x5c81b0; continue; // 5c7c22: jmp 0x5c81b0
      case 0x5c7c27:
        R.eax = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c7c27: mov eax, dword ptr [edi + 0x34cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7c2d: test eax, eax
        if (R.zf) { pc = 0x5c7d74; continue; } // 5c7c2f: je 0x5c7d74
        pc = 0x5c7c35; continue;
      case 0x5c7c35:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c7c35: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c7c38: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c7c3b: mov ecx, dword ptr [edi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c7c41: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c7c46: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c7c48: test esi, esi
        if (R.zf) { pc = 0x5c7d74; continue; } // 5c7c4a: je 0x5c7d74
        pc = 0x5c7c50; continue;
      case 0x5c7c50:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c7c50: cmp dword ptr [esi], ebx
        if (!R.zf) { pc = 0x5c7d32; continue; } // 5c7c52: jne 0x5c7d32
        pc = 0x5c7c58; continue;
      case 0x5c7c58:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5c7c58: lea edx, [esp + 0x10]
        R.push(0x1); // 5c7c5c: push 1
        R.push((R.edx >>> 0)); // 5c7c5e: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7c5f: mov ecx, ebp
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7c61: call 0x54c8e0
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5c7c66: lea eax, [esp + 0x20]
        R.push(0x1); // 5c7c6a: push 1
        R.push((R.eax >>> 0)); // 5c7c6c: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7c6d: mov ecx, ebp
        R.m.w32(((R.esp + 0x468) | 0) >>> 0, 0x5); // 5c7c6f: mov dword ptr [esp + 0x468], 5
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7c7a: call 0x54c5b0
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c7c7f: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c7c83: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c7c87: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5c7c8b: mov dword ptr [esp + 0x1c], edx
        R.m.w8(((R.esp + 0x460) | 0) >>> 0, 0x7); // 5c7c8f: mov byte ptr [esp + 0x460], 7
        pc = 0x5c7c97; continue;
      case 0x5c7c97:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7c97: mov ax, word ptr [esp + 0x22]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7c9c: mov di, word ptr [esp + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c7ca1: cmp ax, di
        if (R.cf) { pc = 0x5c7d1c; continue; } // 5c7ca4: jb 0x5c7d1c
        pc = 0x5c7ca6; continue;
      case 0x5c7ca6:
        if (!R.cBE) { pc = 0x5c7cbb; continue; } // 5c7ca6: ja 0x5c7cbb
        pc = 0x5c7ca8; continue;
      case 0x5c7ca8:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ca8: mov cx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7cad: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c7caf: cmp word ptr [esp + 0x20], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c7cb4: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7cb7: test eax, eax
        if (!R.zf) { pc = 0x5c7d1c; continue; } // 5c7cb9: jne 0x5c7d1c
        pc = 0x5c7cbb; continue;
      case 0x5c7cbb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c7cbb: mov bl, byte ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c7cbe: xor cl, cl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5c7cc0: test bl, bl
        if (R.cLE) { pc = 0x5c7cf8; continue; } // 5c7cc2: jle 0x5c7cf8
        pc = 0x5c7cc4; continue;
      case 0x5c7cc4:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c7cc4: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5c7cc7: lea eax, [eax + eax*4]
        R.edx = (((R.esi + R.eax * 4) | 0)) | 0; // 5c7cca: lea edx, [esi + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c7ccd: add eax, edx
        R.edx = (R.m.u32(((R.eax + 0x15) | 0) >>> 0)) | 0; // 5c7ccf: mov edx, dword ptr [eax + 0x15]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5c7cd2: test edx, edx
        if (R.zf) { pc = 0x5c7cf2; continue; } // 5c7cd4: je 0x5c7cf2
        pc = 0x5c7cd6; continue;
      case 0x5c7cd6:
        R.edx = (R.m.u32(((R.eax + 0x9) | 0) >>> 0)) | 0; // 5c7cd6: mov edx, dword ptr [eax + 9]
        R.eax = (R.m.u32(((R.eax + 0xd) | 0) >>> 0)) | 0; // 5c7cd9: mov eax, dword ptr [eax + 0xd]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5c7cdc: mov dword ptr [esp + 0x28], edx
        R.sub(R.m.u16(((R.esp + 0x2a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5c7ce0: cmp word ptr [esp + 0x2a], di
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c7ce5: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 0x5c7cf2; continue; } // 5c7ce9: jne 0x5c7cf2
        pc = 0x5c7ceb; continue;
      case 0x5c7ceb:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 5c7ceb: cmp dx, word ptr [esp + 0x18]
        if (R.zf) { pc = 0x5c7d48; continue; } // 5c7cf0: je 0x5c7d48
        pc = 0x5c7cf2; continue;
      case 0x5c7cf2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c7cf2: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c7cf4: cmp cl, bl
        if (R.cL) { pc = 0x5c7cc4; continue; } // 5c7cf6: jl 0x5c7cc4
        pc = 0x5c7cf8; continue;
      case 0x5c7cf8:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c7cf8: lea ecx, [esp + 0x30]
        R.push(0x1); // 5c7cfc: push 1
        R.push((R.ecx >>> 0)); // 5c7cfe: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7cff: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7d03: call 0x54c5b0
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 5c7d08: lea edx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c7d0c: push eax
        R.push((R.edx >>> 0)); // 5c7d0d: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7d0e: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7d12: call 0x417c10
        pc = 0x5c7c97; continue; // 5c7d17: jmp 0x5c7c97
      case 0x5c7d1c:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c7d1c: mov edi, dword ptr [esp + 0x38]
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c7d20: mov ebx, dword ptr [esp + 0x468]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0xffffffff); // 5c7d27: mov dword ptr [esp + 0x460], 0xffffffff
        pc = 0x5c7d32; continue;
      case 0x5c7d32:
        R.ecx = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c7d32: mov ecx, dword ptr [edi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c7d38: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c7d3d: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c7d3f: test esi, esi
        if (R.zf) { pc = 0x5c7d74; continue; } // 5c7d41: je 0x5c7d74
        pc = 0x5c7d43; continue;
      case 0x5c7d43:
        pc = 0x5c7c50; continue; // 5c7d43: jmp 0x5c7c50
      case 0x5c7d48:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c7d48: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c7d4b: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c7d4e: mov dword ptr [esp + 0x10], eax
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5c7d52: cmp word ptr [esp + 0x12], di
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5c7d57: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x5c7dd8; continue; } // 5c7d5b: jne 0x5c7dd8
        pc = 0x5c7d5d; continue;
      case 0x5c7d5d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 5c7d5d: cmp ax, word ptr [esp + 0x18]
        if (!R.zf) { pc = 0x5c7dd8; continue; } // 5c7d62: jne 0x5c7dd8
        pc = 0x5c7d64; continue;
      case 0x5c7d64:
        R.edx = (R.m.u32(((R.esp + 0x478) | 0) >>> 0)) | 0; // 5c7d64: mov edx, dword ptr [esp + 0x478]
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 5c7d6b: mov al, 6
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 5c7d6d: mov dword ptr [edx], esi
        pc = 0x5c81b0; continue; // 5c7d6f: jmp 0x5c81b0
      case 0x5c7d74:
        R.ebx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 5c7d74: mov ebx, dword ptr [esp + 0x484]
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 5c7d7b: cmp bl, 0xb
        if (R.zf) { pc = 0x5c7e32; continue; } // 5c7d7e: je 0x5c7e32
        pc = 0x5c7d84; continue;
      case 0x5c7d84:
        R.esi = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c7d84: mov esi, dword ptr [esp + 0x468]
        R.push((R.ebx >>> 0)); // 5c7d8b: push ebx
        R.push((R.esi >>> 0)); // 5c7d8c: push esi
        R.push((R.ebp >>> 0)); // 5c7d8d: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5c7d8e: mov ecx, edi
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c7d90: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7d95: test eax, eax
        if (!R.zf) { pc = 0x5c7da0; continue; } // 5c7d97: jne 0x5c7da0
        pc = 0x5c7d99; continue;
      case 0x5c7d99:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c7d99: mov al, 2
        pc = 0x5c81b0; continue; // 5c7d9b: jmp 0x5c81b0
      case 0x5c7da0:
        R.eax = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 5c7da0: mov eax, dword ptr [esp + 0x488]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7da7: test eax, eax
        if (R.zf) { pc = 0x5c7ddf; continue; } // 5c7da9: je 0x5c7ddf
        pc = 0x5c7dab; continue;
      case 0x5c7dab:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5c7dab: cmp bl, 1
        if (R.zf) { pc = 0x5c7db9; continue; } // 5c7dae: je 0x5c7db9
        pc = 0x5c7db0; continue;
      case 0x5c7db0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5c7db0: cmp bl, 2
        if (R.zf) { pc = 0x5c7db9; continue; } // 5c7db3: je 0x5c7db9
        pc = 0x5c7db5; continue;
      case 0x5c7db5:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5c7db5: test bl, bl
        if (!R.zf) { pc = 0x5c7ddf; continue; } // 5c7db7: jne 0x5c7ddf
        pc = 0x5c7db9; continue;
      case 0x5c7db9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7db9: mov ax, word ptr [ebp + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7dbd: mov cx, word ptr [ebp]
        R.push(0xffffffff); // 5c7dc1: push -1
        R.push((R.eax >>> 0)); // 5c7dc3: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5c7dc4: mov eax, dword ptr [esi + 0x69]
        R.push((R.ecx >>> 0)); // 5c7dc7: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c7dc8: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 5c7dce: push eax
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 5c7dcf: call 0x5ae870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7dd4: test eax, eax
        if (R.zf) { pc = 0x5c7ddf; continue; } // 5c7dd6: je 0x5c7ddf
        pc = 0x5c7dd8; continue;
      case 0x5c7dd8:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c7dd8: mov al, 2
        pc = 0x5c81b0; continue; // 5c7dda: jmp 0x5c81b0
      case 0x5c7ddf:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5c7ddf: mov ecx, dword ptr [0xae2c94]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5c7de5: mov esi, dword ptr [0xae2c90]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5c7deb: lea edx, [esp + 0x30]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5c7def: mov dword ptr [esp + 0x14], ecx
        R.push(0x7); // 5c7df3: push 7
        R.push((R.edx >>> 0)); // 5c7df5: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7df6: mov ecx, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c7df8: mov dword ptr [esp + 0x18], esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7dfc: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7e01: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7e05: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c7e0a: cmp dx, cx
        if (!R.cBE) { pc = 0x5c81aa; continue; } // 5c7e0d: ja 0x5c81aa
        pc = 0x5c7e13; continue;
      case 0x5c7e13:
        if (R.cf) { pc = 0x5c81ae; continue; } // 5c7e13: jb 0x5c81ae
        pc = 0x5c7e19; continue;
      case 0x5c7e19:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c7e19: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c7e1b: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c7e1e: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5c7e21: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7e23: test eax, eax
        if (R.zf) { pc = 0x5c81ae; continue; } // 5c7e25: je 0x5c81ae
        pc = 0x5c7e2b; continue;
      case 0x5c7e2b:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c7e2b: mov al, 2
        pc = 0x5c81b0; continue; // 5c7e2d: jmp 0x5c81b0
      case 0x5c7e32:
        R.sub(R.m.u16(((R.esp + 0x480) | 0) >>> 0), 0x0, 16); // 5c7e32: cmp word ptr [esp + 0x480], 0
        if (R.zf) { pc = 0x5c8143; continue; } // 5c7e3b: je 0x5c8143
        pc = 0x5c7e41; continue;
      case 0x5c7e41:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7e41: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c7e45: call 0x54a110
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5c7e4a: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, 0x8); // 5c7e4e: mov dword ptr [esp + 0x460], 8
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c7e59: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c7e5e: mov esi, dword ptr [esp + 0x47c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7e65: mov ax, word ptr [ebp + 2]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 5c7e69: mov bl, 9
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c7e6b: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c7e6d: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c7e70: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c7e74: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7e78: mov dx, word ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x460) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c7e7d: mov byte ptr [esp + 0x460], bl
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c7e84: cmp dx, ax
        if (!R.cBE) { pc = 0x5c7e9a; continue; } // 5c7e87: ja 0x5c7e9a
        pc = 0x5c7e89; continue;
      case 0x5c7e89:
        if (R.cf) { pc = 0x5c7ebf; continue; } // 5c7e89: jb 0x5c7ebf
        pc = 0x5c7e8b; continue;
      case 0x5c7e8b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c7e8b: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c7e8d: cmp cx, word ptr [ebp]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c7e91: setg dl
        R.ecx = ((R.edx >>> 0)) | 0; // 5c7e94: mov ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c7e96: test ecx, ecx
        if (R.zf) { pc = 0x5c7ebf; continue; } // 5c7e98: je 0x5c7ebf
        pc = 0x5c7e9a; continue;
      case 0x5c7e9a:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c7e9a: lea eax, [esp + 0x30]
        R.push((R.ebp >>> 0)); // 5c7e9e: push ebp
        R.push((R.eax >>> 0)); // 5c7e9f: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c7ea0: lea ecx, [esp + 0x28]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7ea4: call 0x417c10
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c7ea9: lea ecx, [esp + 0x30]
        R.push(0x1); // 5c7ead: push 1
        R.push((R.ecx >>> 0)); // 5c7eaf: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c7eb0: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7eb2: call 0x54c8e0
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 5c7eb7: lea edx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c7ebb: push eax
        R.push((R.edx >>> 0)); // 5c7ebc: push edx
        pc = 0x5c7f30; continue; // 5c7ebd: jmp 0x5c7f30
      case 0x5c7ebf:
        R.ecx = (((R.m.u16(((R.esp + 0x480) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c7ebf: movsx ecx, word ptr [esp + 0x480]
        R.edx = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c7ec7: mov edx, dword ptr [esp + 0x47c]
        R.esi = (R.m.u32(((R.edx + R.ecx * 8 + -0x4) | 0) >>> 0)) | 0; // 5c7ece: mov esi, dword ptr [edx + ecx*8 - 4]
        R.ecx = (((R.edx + R.ecx * 8 + -0x8) | 0)) | 0; // 5c7ed2: lea ecx, [edx + ecx*8 - 8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5c7ed6: mov dword ptr [esp + 0x14], esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c7eda: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5c7edc: mov dword ptr [esp + 0x10], edx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ee0: mov si, word ptr [esp + 0x12]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c7ee5: cmp si, ax
        if (R.cf) { pc = 0x5c7f01; continue; } // 5c7ee8: jb 0x5c7f01
        pc = 0x5c7eea; continue;
      case 0x5c7eea:
        if (!R.cBE) { pc = 0x5c7fbb; continue; } // 5c7eea: ja 0x5c7fbb
        pc = 0x5c7ef0; continue;
      case 0x5c7ef0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7ef0: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c7ef2: cmp dx, word ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c7ef6: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7ef9: test eax, eax
        if (R.zf) { pc = 0x5c7fbb; continue; } // 5c7efb: je 0x5c7fbb
        pc = 0x5c7f01; continue;
      case 0x5c7f01:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c7f01: lea eax, [esp + 0x30]
        R.push(0x1); // 5c7f05: push 1
        R.push((R.eax >>> 0)); // 5c7f07: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7f08: call 0x54c5b0
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c7f0d: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c7f11: push eax
        R.push((R.ecx >>> 0)); // 5c7f12: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c7f13: lea ecx, [esp + 0x28]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7f17: call 0x417c10
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5c7f1c: lea edx, [esp + 0x30]
        R.push(0x1); // 5c7f20: push 1
        R.push((R.edx >>> 0)); // 5c7f22: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7f23: mov ecx, ebp
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7f25: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5c7f2a: push eax
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 5c7f2b: lea eax, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5c7f2f: push eax
        pc = 0x5c7f30; continue;
      case 0x5c7f30:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 5c7f30: lea ecx, [esp + 0x40]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7f34: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c7f39: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c7f3d: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c7f41: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5c7f45: mov dword ptr [esp + 0x1c], edx
        R.esi = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c7f49: mov esi, dword ptr [esp + 0x468]
        R.m.w8(((R.esp + 0x460) | 0) >>> 0, 0xa); // 5c7f50: mov byte ptr [esp + 0x460], 0xa
        pc = 0x5c7f58; continue;
      case 0x5c7f58:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7f58: mov ax, word ptr [esp + 0x3a]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7f5d: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c7f62: cmp ax, cx
        if (!R.cBE) { pc = 0x5c7f7c; continue; } // 5c7f65: ja 0x5c7f7c
        pc = 0x5c7f67; continue;
      case 0x5c7f67:
        if (R.cf) { pc = 0x5c7fb4; continue; } // 5c7f67: jb 0x5c7fb4
        pc = 0x5c7f69; continue;
      case 0x5c7f69:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7f69: mov cx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7f6e: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c7f70: cmp word ptr [esp + 0x38], cx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c7f75: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7f78: test eax, eax
        if (R.zf) { pc = 0x5c7fb4; continue; } // 5c7f7a: je 0x5c7fb4
        pc = 0x5c7f7c; continue;
      case 0x5c7f7c:
        R.push(0x0); // 5c7f7c: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5c7f7e: lea edx, [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5c7f82: push esi
        R.push((R.edx >>> 0)); // 5c7f83: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5c7f84: mov ecx, edi
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c7f86: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7f8b: test eax, eax
        if (R.zf) { pc = 0x5c7dd8; continue; } // 5c7f8d: je 0x5c7dd8
        pc = 0x5c7f93; continue;
      case 0x5c7f93:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c7f93: lea eax, [esp + 0x30]
        R.push(0x1); // 5c7f97: push 1
        R.push((R.eax >>> 0)); // 5c7f99: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7f9a: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7f9e: call 0x54c5b0
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c7fa3: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5c7fa7: push eax
        R.push((R.ecx >>> 0)); // 5c7fa8: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c7fa9: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c7fad: call 0x417c10
        pc = 0x5c7f58; continue; // 5c7fb2: jmp 0x5c7f58
      case 0x5c7fb4:
        R.m.w8(((R.esp + 0x460) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c7fb4: mov byte ptr [esp + 0x460], bl
        pc = 0x5c7fbb; continue;
      case 0x5c7fbb:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5c7fbb: lea edx, [esp + 0x28]
        R.push(0x1); // 5c7fbf: push 1
        R.push((R.edx >>> 0)); // 5c7fc1: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7fc2: mov ecx, ebp
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7fc4: call 0x54c8e0
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5c7fc9: lea eax, [esp + 0x40]
        R.push(0x1); // 5c7fcd: push 1
        R.push((R.eax >>> 0)); // 5c7fcf: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c7fd0: mov ecx, ebp
        R.m.w8(((R.esp + 0x468) | 0) >>> 0, 0xb); // 5c7fd2: mov byte ptr [esp + 0x468], 0xb
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c7fda: call 0x54c5b0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c7fdf: xor dl, dl
        R.sub(R.m.u16(((R.esp + 0x480) | 0) >>> 0), 0x0, 16); // 5c7fe1: cmp word ptr [esp + 0x480], 0
        R.m.w8(((R.esp + 0x460) | 0) >>> 0, 0xc); // 5c7fea: mov byte ptr [esp + 0x460], 0xc
        if (R.cLE) { pc = 0x5c8071; continue; } // 5c7ff2: jle 0x5c8071
        pc = 0x5c7ff4; continue;
      case 0x5c7ff4:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ff4: mov si, word ptr [esp + 0x2a]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c7ff9: mov edi, dword ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7ffd: mov bx, word ptr [esp + 0x42]
        pc = 0x5c8002; continue;
      case 0x5c8002:
        R.eax = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c8002: mov eax, dword ptr [esp + 0x47c]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c8009: movsx ecx, dl
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + R.ecx * 8 + 0x2) | 0) >>> 0), 16); // 5c800c: cmp si, word ptr [eax + ecx*8 + 2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5c8011: lea eax, [eax + ecx*8]
        if (!R.zf) { pc = 0x5c801f; continue; } // 5c8014: jne 0x5c801f
        pc = 0x5c8016; continue;
      case 0x5c8016:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c8016: cmp di, word ptr [eax]
        if (R.zf) { pc = 0x5c7dd8; continue; } // 5c8019: je 0x5c7dd8
        pc = 0x5c801f; continue;
      case 0x5c801f:
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 5c801f: cmp bx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x5c8033; continue; } // 5c8023: jne 0x5c8033
        pc = 0x5c8025; continue;
      case 0x5c8025:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8025: mov cx, word ptr [esp + 0x40]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c802a: cmp cx, word ptr [eax]
        if (R.zf) { pc = 0x5c7dd8; continue; } // 5c802d: je 0x5c7dd8
        pc = 0x5c8033; continue;
      case 0x5c8033:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c8033: mov ecx, dword ptr [ebp]
        R.ebp = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c8036: mov ebp, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c8039: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5c803d: mov dword ptr [esp + 0x14], ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8041: mov bp, word ptr [esp + 0x12]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 5c8046: cmp bp, word ptr [eax + 2]
        if (!R.zf) { pc = 0x5c8051; continue; } // 5c804a: jne 0x5c8051
        pc = 0x5c804c; continue;
      case 0x5c804c:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c804c: cmp cx, word ptr [eax]
        if (R.zf) { pc = 0x5c806a; continue; } // 5c804f: je 0x5c806a
        pc = 0x5c8051; continue;
      case 0x5c8051:
        R.ebp = (R.m.u32(((R.esp + 0x46c) | 0) >>> 0)) | 0; // 5c8051: mov ebp, dword ptr [esp + 0x46c]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c8058: inc dl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c805a: movsx ax, dl
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x480) | 0) >>> 0), 16); // 5c805e: cmp ax, word ptr [esp + 0x480]
        if (!R.cL) { pc = 0x5c8071; continue; } // 5c8066: jge 0x5c8071
        pc = 0x5c8068; continue;
      case 0x5c8068:
        pc = 0x5c8002; continue; // 5c8068: jmp 0x5c8002
      case 0x5c806a:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5c806a: mov al, 4
        pc = 0x5c81b0; continue; // 5c806c: jmp 0x5c81b0
      case 0x5c8071:
        R.esi = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 5c8071: mov esi, dword ptr [esp + 0x47c]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c8078: lea ecx, [esp + 0x30]
        R.push(0x3); // 5c807c: push 3
        R.push((R.ecx >>> 0)); // 5c807e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c807f: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c8081: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c8086: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c8088: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c808b: mov ax, word ptr [ebp + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c808f: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c8093: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8097: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c809c: cmp dx, ax
        if (!R.cBE) { pc = 0x5c80b0; continue; } // 5c809f: ja 0x5c80b0
        pc = 0x5c80a1; continue;
      case 0x5c80a1:
        if (R.cf) { pc = 0x5c80b7; continue; } // 5c80a1: jb 0x5c80b7
        pc = 0x5c80a3; continue;
      case 0x5c80a3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c80a3: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c80a5: cmp cx, word ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c80a9: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c80ac: test eax, eax
        if (R.zf) { pc = 0x5c80b7; continue; } // 5c80ae: je 0x5c80b7
        pc = 0x5c80b0; continue;
      case 0x5c80b0:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c80b0: mov al, 2
        pc = 0x5c81b0; continue; // 5c80b2: jmp 0x5c81b0
      case 0x5c80b7:
        R.ecx = (((R.m.u16(((R.esp + 0x480) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c80b7: movsx ecx, word ptr [esp + 0x480]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5c80bf: lea eax, [esp + 0x30]
        R.push(0x3); // 5c80c3: push 3
        R.push((R.eax >>> 0)); // 5c80c5: push eax
        R.ecx = (((R.esi + R.ecx * 8 + -0x8) | 0)) | 0; // 5c80c6: lea ecx, [esi + ecx*8 - 8]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c80ca: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c80cf: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c80d1: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c80d4: mov ax, word ptr [ebp + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c80d8: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c80dc: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c80e0: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c80e5: cmp dx, ax
        if (R.cf) { pc = 0x5c80f9; continue; } // 5c80e8: jb 0x5c80f9
        pc = 0x5c80ea; continue;
      case 0x5c80ea:
        if (!R.cBE) { pc = 0x5c8100; continue; } // 5c80ea: ja 0x5c8100
        pc = 0x5c80ec; continue;
      case 0x5c80ec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c80ec: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 5c80ee: cmp cx, word ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c80f2: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c80f5: test eax, eax
        if (R.zf) { pc = 0x5c8100; continue; } // 5c80f7: je 0x5c8100
        pc = 0x5c80f9; continue;
      case 0x5c80f9:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c80f9: mov al, 2
        pc = 0x5c81b0; continue; // 5c80fb: jmp 0x5c81b0
      case 0x5c8100:
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5c8100: mov esi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5c8106: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c810b: lea ecx, [esp + 0x30]
        R.push(0x7); // 5c810f: push 7
        R.push((R.ecx >>> 0)); // 5c8111: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c8112: mov ecx, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c8114: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c8118: mov dword ptr [esp + 0x1c], eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c811c: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8121: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8125: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c812a: cmp dx, cx
        if (!R.cBE) { pc = 0x5c81aa; continue; } // 5c812d: ja 0x5c81aa
        pc = 0x5c812f; continue;
      case 0x5c812f:
        if (R.cf) { pc = 0x5c81ae; continue; } // 5c812f: jb 0x5c81ae
        pc = 0x5c8131; continue;
      case 0x5c8131:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c8131: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c8133: cmp si, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c8136: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c8139: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c813b: test eax, eax
        if (R.zf) { pc = 0x5c81ae; continue; } // 5c813d: je 0x5c81ae
        pc = 0x5c813f; continue;
      case 0x5c813f:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c813f: mov al, 2
        pc = 0x5c81b0; continue; // 5c8141: jmp 0x5c81b0
      case 0x5c8143:
        R.ecx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 5c8143: mov ecx, dword ptr [esp + 0x468]
        R.eax = (R.m.u32(((R.esp + 0x470) | 0) >>> 0)) | 0; // 5c814a: mov eax, dword ptr [esp + 0x470]
        R.push(0x0); // 5c8151: push 0
        R.push((R.ecx >>> 0)); // 5c8153: push ecx
        R.push((R.ebp >>> 0)); // 5c8154: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5c8155: mov ecx, edi
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 5c8157: mov dword ptr [eax], 0
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c815d: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8162: test eax, eax
        if (!R.zf) { pc = 0x5c816a; continue; } // 5c8164: jne 0x5c816a
        pc = 0x5c8166; continue;
      case 0x5c8166:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c8166: mov al, 2
        pc = 0x5c81b0; continue; // 5c8168: jmp 0x5c81b0
      case 0x5c816a:
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5c816a: mov esi, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5c8170: mov edx, dword ptr [0xae2c94]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 5c8176: lea eax, [esp + 0x48]
        R.push(0x7); // 5c817a: push 7
        R.push((R.eax >>> 0)); // 5c817c: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c817d: mov ecx, ebp
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 5c817f: mov dword ptr [esp + 0x48], esi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 5c8183: mov dword ptr [esp + 0x4c], edx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c8187: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c818c: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c8190: mov dx, word ptr [esp + 0x42]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c8195: cmp dx, cx
        if (!R.cBE) { pc = 0x5c81aa; continue; } // 5c8198: ja 0x5c81aa
        pc = 0x5c819a; continue;
      case 0x5c819a:
        if (R.cf) { pc = 0x5c81ae; continue; } // 5c819a: jb 0x5c81ae
        pc = 0x5c819c; continue;
      case 0x5c819c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c819c: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c819e: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c81a1: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5c81a4: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c81a6: test eax, eax
        if (R.zf) { pc = 0x5c81ae; continue; } // 5c81a8: je 0x5c81ae
        pc = 0x5c81aa; continue;
      case 0x5c81aa:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c81aa: mov al, 2
        pc = 0x5c81b0; continue; // 5c81ac: jmp 0x5c81b0
      case 0x5c81ae:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c81ae: mov al, 1
        pc = 0x5c81b0; continue;
      case 0x5c81b0:
        R.ecx = (R.m.u32(((R.esp + 0x458) | 0) >>> 0)) | 0; // 5c81b0: mov ecx, dword ptr [esp + 0x458]
        R.edi = (R.pop()) | 0; // 5c81b7: pop edi
        R.esi = (R.pop()) | 0; // 5c81b8: pop esi
        R.ebp = (R.pop()) | 0; // 5c81b9: pop ebp
        R.ebx = (R.pop()) | 0; // 5c81ba: pop ebx
        /* fs */ // 5c81bb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x454, 32)) | 0; // 5c81c2: add esp, 0x454
        return R.ret(9); // 5c81c8: ret 0x24
      default: throw new Error(`f_5c75a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
