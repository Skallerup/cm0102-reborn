// 0x4c7560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4c79a0=1tc, 4d0c60=5c, 549ef0=2tc, 549f70=4tc, 54a110=0t, 54c5b0=2tc, 54c770=2tc, 54cfb0=0t, 5e8290=6, 669bd0=3, 66f4e0=0, 85e410=0t, 85e960=2tc, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c7560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c7560;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c7560:
        R.push(0xffffffff); // 4c7560: push -1
        R.push(0x956c71); // 4c7562: push 0x956c71
        R.eax = (0) | 0; // 4c7567: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4c756d: push eax
        /* fs */ // 4c756e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2d4, 32)) | 0; // 4c7575: sub esp, 0x2d4
        R.push((R.ebx >>> 0)); // 4c757b: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 4c757c: mov ebx, ecx
        R.push((R.esi >>> 0)); // 4c757e: push esi
        R.push((R.edi >>> 0)); // 4c757f: push edi
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 4c7580: lea ecx, [esp + 0x90]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c7587: call 0x85e410
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c758c: mov eax, dword ptr [0xae2364]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4c7591: xor esi, esi
        R.m.w32(((R.esp + 0x2e8) | 0) >>> 0, (R.esi >>> 0)); // 4c7593: mov dword ptr [esp + 0x2e8], esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4c759a: mov dword ptr [ebx + 4], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c759d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c75a0: shl ecx, 4
        R.push((R.ecx >>> 0)); // 4c75a3: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4c75a4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c75a9: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 4c75ac: cmp eax, esi
        if (R.eax) { const n_ = Math.imul(R.m.u32(((R.ebx + 4) | 0) >>> 0), 0x50) >>> 0; for (let k = 0; k < n_; k++) R.m.w8(((R.eax + k) | 0) >>> 0, 0); } R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 4c75ae: mov dword ptr [ebx], eax
        if (!R.zf) { pc = 0x4c7645; continue; } // 4c75b0: jne 0x4c7645
        pc = 0x4c75b6; continue;
      case 0x4c75b6:
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 4c75b6: lea edx, [esp + 0xe0]
        R.eax = (((R.esp + 0x1e0) | 0)) | 0; // 4c75bd: lea eax, [esp + 0x1e0]
        R.push((R.edx >>> 0)); // 4c75c4: push edx
        R.push((R.eax >>> 0)); // 4c75c5: push eax
        R.push((R.esi >>> 0)); // 4c75c6: push esi
        R.push((R.esi >>> 0)); // 4c75c7: push esi
        R.push(0x9a8190); // 4c75c8: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c75cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c75d2: add esp, 0x14
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 4c75d5: lea ecx, [esp + 0xe0]
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 4c75dc: lea edx, [esp + 0x1e0]
        R.push(0x9a8134); // 4c75e3: push 0x9a8134
        R.push(0xd7); // 4c75e8: push 0xd7
        R.push((R.ecx >>> 0)); // 4c75ed: push ecx
        R.push((R.edx >>> 0)); // 4c75ee: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4c75ef: call 0x90d130
        R.push((R.eax >>> 0)); // 4c75f4: push eax
        R.push(0x9a8120); // 4c75f5: push 0x9a8120
        R.push(0xae24d0); // 4c75fa: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 4c75ff: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 4c7604: add esp, 0x1c
        R.push(0x9a8108); // 4c7607: push 0x9a8108
        R.push(0xae28bc); // 4c760c: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c7611: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c7616: add esp, 8
        R.push(0xae24d0); // 4c7619: push 0xae24d0
        R.push(0x9a7ff8); // 4c761e: push 0x9a7ff8
        R.push(0xae26c4); // 4c7623: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 4c7628: call 0x66f4e0
        R.push((R.esi >>> 0)); // 4c762d: push esi
        R.push(0xae26c4); // 4c762e: push 0xae26c4
        R.push(0xae28bc); // 4c7633: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 4c7638: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4c763d: add esp, 0x18
        pc = 0x4c792d; continue; // 4c7640: jmp 0x4c792d
      case 0x4c7645:
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 4c7645: mov dword ptr [ebx + 8], esi
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c7648: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4c764d: mov edi, dword ptr [0xae23bc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 4c7653: cmp eax, esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 4c7655: mov dword ptr [esp + 0xc], esi
        if (R.cLE) { pc = 0x4c792d; continue; } // 4c7659: jle 0x4c792d
        pc = 0x4c765f; continue;
      case 0x4c765f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c765f: xor ecx, ecx
        R.push((R.ebp >>> 0)); // 4c7661: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4c7662: mov dword ptr [esp + 0x14], ecx
        pc = 0x4c7666; continue;
      case 0x4c7666:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c7666: mov eax, dword ptr [0xae2d0c]
        R.push(0x0); // 4c766b: push 0
        R.push(0xffffffff); // 4c766d: push -1
        R.push(0x1); // 4c766f: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7671: mov dl, byte ptr [ecx + eax + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4c7675: and dl, 0x7f
        R.m.w8(((R.ecx + R.eax + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c7678: mov byte ptr [ecx + eax + 0xb], dl
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4c767c: mov eax, dword ptr [edi + 0x39]
        R.push((R.eax >>> 0)); // 4c767f: push eax
        R.push((R.edi >>> 0)); // 4c7680: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 4c7681: mov ecx, ebx
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4c7683: call 0x4d0c60
        R.ebp = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4c7688: mov ebp, dword ptr [edi + 0x39]
        R.m.w32(((R.edi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 4c768b: mov dword ptr [edi + 0x52], eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4c768e: test ebp, ebp
        if (R.zf) { pc = 0x4c77c0; continue; } // 4c7690: je 0x4c77c0
        pc = 0x4c7696; continue;
      case 0x4c7696:
        R.push(0x76c); // 4c7696: push 0x76c
        R.push(0x1f); // 4c769b: push 0x1f
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 4c769d: lea ecx, [esp + 0x84]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4c76a4: call 0x549ef0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c76a9: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c76ab: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 4c76ae: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c76b2: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x48) | 0) >>> 0), 16); // 4c76b7: cmp ax, word ptr [edi + 0x48]
        R.esi = (((R.edi + 0x46) | 0)) | 0; // 4c76bb: lea esi, [edi + 0x46]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 4c76be: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x4c776d; continue; } // 4c76c2: jne 0x4c776d
        pc = 0x4c76c8; continue;
      case 0x4c76c8:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4c76c8: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x4c776d; continue; } // 4c76cb: jne 0x4c776d
        pc = 0x4c76d1; continue;
      case 0x4c76d1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c76d1: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4c76d8: mov word ptr [esp + 0x20], cx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4c76dd: lea ecx, [esp + 0x34]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c76e1: call 0x54a110
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 4c76e6: lea edx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2ec) | 0) >>> 0, 0x1); // 4c76ea: mov byte ptr [esp + 0x2ec], 1
        R.push((R.edx >>> 0)); // 4c76f2: push edx
        R.push(0x0); // 4c76f3: push 0
        R.push((R.ebp >>> 0)); // 4c76f5: push ebp
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 4c76f6: call 0x669bd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4c76fb: add esp, 0xc
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 4c76fe: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4c7702: lea ecx, [esp + 0x34]
        R.push(0xa); // 4c7706: push 0xa
        R.push((R.eax >>> 0)); // 4c7708: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7709: call 0x54c5b0
        R.ecx = ((R.eax >>> 0)) | 0; // 4c770e: mov ecx, eax
        R.m.w8(((R.esp + 0x2ec) | 0) >>> 0, 0x2); // 4c7710: mov byte ptr [esp + 0x2ec], 2
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 4c7718: call 0x54cfb0
        R.push(0xffffffff); // 4c771d: push -1
        R.push(0x6); // 4c771f: push 6
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c7721: mov byte ptr [esp + 0x24], al
        R.m.w8(((R.esp + 0x2f4) | 0) >>> 0, 0x0); // 4c7725: mov byte ptr [esp + 0x2f4], 0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4c772d: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4c7732: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7736: add esp, 4
        R.edx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 4c7739: lea edx, [eax + ecx + 1]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4c773d: mov eax, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 4c7741: push edx
        R.push((R.eax >>> 0)); // 4c7742: push eax
        R.push(0x1c); // 4c7743: push 0x1c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4c7745: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c774a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4c774d: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4c774f: movsx cx, al
        R.push((R.ecx >>> 0)); // 4c7753: push ecx
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 4c7754: lea ecx, [esp + 0x6c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 4c7758: call 0x549f70
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 4c775d: lea edx, [esp + 0x8c]
        R.push((R.eax >>> 0)); // 4c7764: push eax
        R.push((R.edx >>> 0)); // 4c7765: push edx
        pc = 0x4c7766; continue;
      case 0x4c7766:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7766: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7768: call 0x417c10
        pc = 0x4c776d; continue;
      case 0x4c776d:
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 4c776d: lea eax, [esp + 0x6c]
        R.push(0x8); // 4c7771: push 8
        R.push((R.eax >>> 0)); // 4c7773: push eax
        R.ecx = (0xdd6ec8) | 0; // 4c7774: mov ecx, 0xdd6ec8
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 4c7779: call 0x54c770
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c777e: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c7780: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7783: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 4c7787: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 4c778b: mov dword ptr [esp + 0x30], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c778f: mov dx, word ptr [esp + 0x2e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c7794: cmp dx, ax
        if (!R.cBE) { pc = 0x4c77a7; continue; } // 4c7797: ja 0x4c77a7
        pc = 0x4c7799; continue;
      case 0x4c7799:
        if (R.cf) { pc = 0x4c77c0; continue; } // 4c7799: jb 0x4c77c0
        pc = 0x4c779b; continue;
      case 0x4c779b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c779b: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4c779d: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c77a0: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c77a3: test eax, eax
        if (R.zf) { pc = 0x4c77c0; continue; } // 4c77a5: je 0x4c77c0
        pc = 0x4c77a7; continue;
      case 0x4c77a7:
        R.eax = (((R.esp + 0x84) | 0)) | 0; // 4c77a7: lea eax, [esp + 0x84]
        R.push(0x34); // 4c77ae: push 0x34
        R.push((R.eax >>> 0)); // 4c77b0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c77b1: mov ecx, esi
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 4c77b3: call 0x54c770
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 4c77b8: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 4c77bc: push eax
        R.push((R.ecx >>> 0)); // 4c77bd: push ecx
        pc = 0x4c7766; continue; // 4c77be: jmp 0x4c7766
      case 0x4c77c0:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 4c77c0: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c77c3: test eax, eax
        if (R.zf) { pc = 0x4c7832; continue; } // 4c77c5: je 0x4c7832
        pc = 0x4c77c7; continue;
      case 0x4c77c7:
        R.push(0x76c); // 4c77c7: push 0x76c
        R.push(0x1f); // 4c77cc: push 0x1f
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 4c77ce: lea ecx, [esp + 0x5c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4c77d2: call 0x549ef0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c77d7: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c77d9: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 4c77dc: mov dword ptr [esp + 0x3c], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c77e0: mov ax, word ptr [esp + 0x3e]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x33) | 0) >>> 0), 16); // 4c77e5: cmp ax, word ptr [edi + 0x33]
        R.esi = (((R.edi + 0x31) | 0)) | 0; // 4c77e9: lea esi, [edi + 0x31]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 4c77ec: mov dword ptr [esp + 0x40], edx
        if (!R.zf) { pc = 0x4c7832; continue; } // 4c77f0: jne 0x4c7832
        pc = 0x4c77f2; continue;
      case 0x4c77f2:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4c77f2: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x4c7832; continue; } // 4c77f5: jne 0x4c7832
        pc = 0x4c77f7; continue;
      case 0x4c77f7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c77f7: mov cx, word ptr [0xae2c92]
        R.push(0xffffffff); // 4c77fe: push -1
        R.push(0x5); // 4c7800: push 5
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4c7802: mov word ptr [esp + 0x20], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4c7807: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4c780c: mov edx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7810: add esp, 4
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 4c7813: lea ecx, [esp + 0x68]
        R.eax = (((R.eax + R.edx + 0x1) | 0)) | 0; // 4c7817: lea eax, [eax + edx + 1]
        R.push((R.eax >>> 0)); // 4c781b: push eax
        R.push(0x5); // 4c781c: push 5
        R.push(0xa); // 4c781e: push 0xa
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 4c7820: call 0x549f70
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 4c7825: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 4c7829: push eax
        R.push((R.ecx >>> 0)); // 4c782a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c782b: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c782d: call 0x417c10
        pc = 0x4c7832; continue;
      case 0x4c7832:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4c7832: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7835: test eax, eax
        if (R.zf) { pc = 0x4c7907; continue; } // 4c7837: je 0x4c7907
        pc = 0x4c783d; continue;
      case 0x4c783d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c783d: mov al, byte ptr [edi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 4c7840: cmp al, 0xb
        if (R.zf) { pc = 0x4c786c; continue; } // 4c7842: je 0x4c786c
        pc = 0x4c7844; continue;
      case 0x4c7844:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 4c7844: cmp al, 0xc
        if (R.zf) { pc = 0x4c786c; continue; } // 4c7846: je 0x4c786c
        pc = 0x4c7848; continue;
      case 0x4c7848:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 4c7848: cmp al, 0xd
        if (R.zf) { pc = 0x4c786c; continue; } // 4c784a: je 0x4c786c
        pc = 0x4c784c; continue;
      case 0x4c784c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 4c784c: cmp al, 6
        if (R.zf) { pc = 0x4c786c; continue; } // 4c784e: je 0x4c786c
        pc = 0x4c7850; continue;
      case 0x4c7850:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 4c7850: cmp al, 7
        if (R.zf) { pc = 0x4c786c; continue; } // 4c7852: je 0x4c786c
        pc = 0x4c7854; continue;
      case 0x4c7854:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 4c7854: cmp al, 0xf
        if (R.zf) { pc = 0x4c786c; continue; } // 4c7856: je 0x4c786c
        pc = 0x4c7858; continue;
      case 0x4c7858:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 4c7858: cmp al, 9
        if (R.zf) { pc = 0x4c786c; continue; } // 4c785a: je 0x4c786c
        pc = 0x4c785c; continue;
      case 0x4c785c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 4c785c: cmp al, 0xa
        if (R.zf) { pc = 0x4c786c; continue; } // 4c785e: je 0x4c786c
        pc = 0x4c7860; continue;
      case 0x4c7860:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 4c7860: cmp al, 8
        if (R.zf) { pc = 0x4c786c; continue; } // 4c7862: je 0x4c786c
        pc = 0x4c7864; continue;
      case 0x4c7864:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c7864: test al, al
        if (!R.zf) { pc = 0x4c7907; continue; } // 4c7866: jne 0x4c7907
        pc = 0x4c786c; continue;
      case 0x4c786c:
        R.esi = (R.m.u32(((R.edi + 0x52) | 0) >>> 0)) | 0; // 4c786c: mov esi, dword ptr [edi + 0x52]
        R.push(0x1); // 4c786f: push 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 4c7871: mov ecx, ebx
        R.call(0x4c79a0, { n: 1, thisEcx: true, calleeClean: true }); // 4c7873: call 0x4c79a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7878: test eax, eax
        if (R.cL) { pc = 0x4c78a7; continue; } // 4c787a: jl 0x4c78a7
        pc = 0x4c787c; continue;
      case 0x4c787c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c787c: mov ecx, dword ptr [edi]
        R.push((R.esi >>> 0)); // 4c787e: push esi
        R.push((R.edi >>> 0)); // 4c787f: push edi
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c7880: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c7883: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c7886: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c7888: mov ecx, dword ptr [0xae2d0c]
        R.m.w32(((R.edx + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 4c788e: mov dword ptr [edx + ecx], eax
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c7891: mov edx, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7893: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c7896: mov eax, dword ptr [edi]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c7898: shl ecx, 4
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 4c789b: mov dword ptr [ecx + edx], eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c789e: mov eax, dword ptr [ebx]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c78a0: add ecx, eax
        R.call(0x85e960, { n: 2, thisEcx: true, calleeClean: true }); // 4c78a2: call 0x85e960
        pc = 0x4c78a7; continue;
      case 0x4c78a7:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 4c78a7: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c78aa: test eax, eax
        if (R.zf) { pc = 0x4c7907; continue; } // 4c78ac: je 0x4c7907
        pc = 0x4c78ae; continue;
      case 0x4c78ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c78ae: mov al, byte ptr [eax + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4c78b1: cmp al, 1
        if (!R.cL) { pc = 0x4c78bc; continue; } // 4c78b3: jge 0x4c78bc
        pc = 0x4c78b5; continue;
      case 0x4c78b5:
        R.ecx = (0x1) | 0; // 4c78b5: mov ecx, 1
        pc = 0x4c78c8; continue; // 4c78ba: jmp 0x4c78c8
      case 0x4c78bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 4c78bc: cmp al, 0x32
        R.ecx = (0x32) | 0; // 4c78be: mov ecx, 0x32
        if (!R.cLE) { pc = 0x4c78c8; continue; } // 4c78c3: jg 0x4c78c8
        pc = 0x4c78c5; continue;
      case 0x4c78c5:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c78c5: movsx ecx, al
        pc = 0x4c78c8; continue;
      case 0x4c78c8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4c78c8: test edi, edi
        if (!R.zf) { pc = 0x4c78d0; continue; } // 4c78ca: jne 0x4c78d0
        pc = 0x4c78cc; continue;
      case 0x4c78cc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c78cc: xor eax, eax
        pc = 0x4c7902; continue; // 4c78ce: jmp 0x4c7902
      case 0x4c78d0:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c78d0: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c78d2: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c78d8: cmp eax, edx
        if (R.cL) { pc = 0x4c78e0; continue; } // 4c78da: jl 0x4c78e0
        pc = 0x4c78dc; continue;
      case 0x4c78dc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c78dc: xor eax, eax
        pc = 0x4c7902; continue; // 4c78de: jmp 0x4c7902
      case 0x4c78e0:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c78e0: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c78e3: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c78e6: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c78e8: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4c78ed: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c78f0: test eax, eax
        if (!R.cL) { pc = 0x4c78f8; continue; } // 4c78f2: jge 0x4c78f8
        pc = 0x4c78f4; continue;
      case 0x4c78f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c78f4: xor eax, eax
        pc = 0x4c7902; continue; // 4c78f6: jmp 0x4c7902
      case 0x4c78f8:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c78f8: mov edx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c78fa: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c78fd: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4c7900: add eax, edx
        pc = 0x4c7902; continue;
      case 0x4c7902:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c7902: neg cl
        R.m.w8(((R.eax + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c7904: mov byte ptr [eax + 0x3a], cl
        pc = 0x4c7907; continue;
      case 0x4c7907:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7907: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4c790b: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c790f: mov edx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c7915: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4f, 32)) | 0; // 4c7916: add ecx, 0x4f
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 4c7919: add edi, 0x6e
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c791c: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4c791e: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4c7922: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x4c7666; continue; } // 4c7926: jl 0x4c7666
        pc = 0x4c792c; continue;
      case 0x4c792c:
        R.ebp = (R.pop()) | 0; // 4c792c: pop ebp
        pc = 0x4c792d; continue;
      case 0x4c792d:
        R.ecx = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 4c792d: mov ecx, dword ptr [esp + 0x2e0]
        R.edi = (R.pop()) | 0; // 4c7934: pop edi
        R.esi = (R.pop()) | 0; // 4c7935: pop esi
        R.ebx = (R.pop()) | 0; // 4c7936: pop ebx
        /* fs */ // 4c7937: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2e0, 32)) | 0; // 4c793e: add esp, 0x2e0
        return R.ret(0); // 4c7944: ret 
      default: throw new Error(`f_4c7560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
