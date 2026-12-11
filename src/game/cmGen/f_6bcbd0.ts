// 0x6bcbd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d0d0=2tc, 6f4600=0t, 714c60=1tc, 714d30=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bcbd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bcbd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bcbd0:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 6bcbd0: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 6bcbd3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bcbd4: mov ebx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 6bcbd8: push ebp
        R.push((R.esi >>> 0)); // 6bcbd9: push esi
        R.push((R.edi >>> 0)); // 6bcbda: push edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bcbdb: mov edi, dword ptr [esp + 0x3c]
        R.eax = (0xfffffc18) | 0; // 6bcbdf: mov eax, 0xfffffc18
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6bcbe4: xor ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6bcbe6: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6bcbea: mov dword ptr [esp + 0x14], eax
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6bcbee: mov word ptr [ebx], bp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6bcbf1: mov byte ptr [esp + 0x13], 0
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcbf6: movsx eax, byte ptr [edi + 0x102]
        R.edx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcbfd: movsx edx, byte ptr [edi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bcc04: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 6bcc07: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6bcc0b: mov dword ptr [esp + 0x1c], ebp
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6bcc0f: lea eax, [edx + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bcc12: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bcc15: lea eax, [eax + eax*8]
        R.esi = (((R.ecx + R.eax * 2 + 0x215e) | 0)) | 0; // 6bcc18: lea esi, [ecx + eax*2 + 0x215e]
        R.ecx = ((R.edi >>> 0)) | 0; // 6bcc1f: mov ecx, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 6bcc21: mov dword ptr [esp + 0x34], esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bcc25: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcc2a: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bcc2c: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcc2f: movsx eax, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 6bcc32: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bcc36: mov dword ptr [esp + 0x30], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcc3a: mov cl, byte ptr [eax + esi + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bcc3e: test cl, cl
        if (R.cLE) { pc = 0x6bcde0; continue; } // 6bcc40: jle 0x6bcde0
        pc = 0x6bcc46; continue;
      case 0x6bcc46:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bcc46: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6bcc49: lea edx, [eax + ecx*2]
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 6bcc4c: lea esi, [esi + edx*4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6bcc4f: mov dword ptr [esp + 0x28], esi
        pc = 0x6bcc53; continue;
      case 0x6bcc53:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6bcc53: mov esi, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcc55: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcc58: test al, al
        if (R.cL) { pc = 0x6bcdb3; continue; } // 6bcc5a: jl 0x6bcdb3
        pc = 0x6bcc60; continue;
      case 0x6bcc60:
        R.push((R.esi >>> 0)); // 6bcc60: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6bcc61: mov ecx, edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6bcc63: xor ebp, ebp
        R.call(0x714c60, { n: 1, thisEcx: true, calleeClean: true }); // 6bcc65: call 0x714c60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcc6a: test al, al
        if (R.zf) { pc = 0x6bcce8; continue; } // 6bcc6c: je 0x6bcce8
        pc = 0x6bcc6e; continue;
      case 0x6bcc6e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcc6e: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcc72: mov al, byte ptr [esi + 0x10a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bcc78: mov bp, word ptr [edi + 0x19c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6bcc7f: add cl, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bcc82: mov byte ptr [esp + 0x13], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcc86: mov cl, byte ptr [edi + 0x107]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bcc8c: mov byte ptr [esp + 0x3c], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6bcc90: mov ecx, esi
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcc92: mov byte ptr [esp + 0x40], al
        R.call(0x6f4600, { n: 0, thisEcx: true, calleeClean: false }); // 6bcc96: call 0x6f4600
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcc9b: movsx edx, al
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6bcc9e: movsx ecx, bp
        R.eax = (0x66666667) | 0; // 6bcca1: mov eax, 0x66666667
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6bcca6: mov dword ptr [esp + 0x2c], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bccaa: imul ecx
        R.ecx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bccac: movsx ecx, byte ptr [esp + 0x40]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6bccb1: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6bccb4: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bccb6: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bccb9: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6bccbb: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bccbf: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bccc1: movsx edx, byte ptr [esp + 0x3c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bccc6: sub ecx, edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bccc8: add eax, ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bccca: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6bccce: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 1.7; // 6bccd2: fmul qword ptr [0x96d2e0]
        R.ftol(); // 6bccd8: call 0x945640
        R.m.w16(((R.ebx) | 0) >>> 0, R.add(R.m.u16(((R.ebx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6bccdd: add word ptr [ebx], ax
        R.ebp = (((R.eax + R.eax) | 0)) | 0; // 6bcce0: lea ebp, [eax + eax]
        pc = 0x6bcd73; continue; // 6bcce3: jmp 0x6bcd73
      case 0x6bcce8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcce8: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcceb: test al, al
        if (R.cL) { pc = 0x6bcd73; continue; } // 6bcced: jl 0x6bcd73
        pc = 0x6bccf3; continue;
      case 0x6bccf3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bccf3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bccf5: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6bccfa: cmp ax, 1
        if (R.zf) { pc = 0x6bcd73; continue; } // 6bccfe: je 0x6bcd73
        pc = 0x6bcd00; continue;
      case 0x6bcd00:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcd00: mov cl, byte ptr [esi + 0x10a]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bcd06: test cl, cl
        if (!R.zf) { pc = 0x6bcd1c; continue; } // 6bcd08: jne 0x6bcd1c
        pc = 0x6bcd0a; continue;
      case 0x6bcd0a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bcd0a: mov dx, word ptr [esi + 0x198]
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6bcd11: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6bcd17: test dx, dx
        if (R.zf) { pc = 0x6bcd73; continue; } // 6bcd1a: je 0x6bcd73
        pc = 0x6bcd1c; continue;
      case 0x6bcd1c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcd1c: mov dl, byte ptr [esp + 0x13]
        R.eax = (0x66666667) | 0; // 6bcd20: mov eax, 0x66666667
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcd25: inc dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bcd27: mov byte ptr [esp + 0x13], dl
        R.edx = (((R.m.u16(((R.edi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bcd2b: movsx edx, word ptr [edi + 0x19c]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bcd32: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6bcd34: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6bcd37: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bcd39: shr eax, 0x1f
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcd3c: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bcd3f: add edx, eax
        R.eax = (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcd41: movsx eax, byte ptr [esi + 0x2b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bcd45: sub ecx, edx
        R.edx = (((R.m.u8(((R.edi + 0x107) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcd47: movsx edx, byte ptr [edi + 0x107]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bcd4e: sub ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6bcd50: inc eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 6bcd51: mov dword ptr [esp + 0x40], ecx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6bcd55: fild dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bcd59: mov dword ptr [esp + 0x40], eax
        R.st[0] = R.st[0] * 1.7; // 6bcd5d: fmul qword ptr [0x96d2e0]
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6bcd63: fild dword ptr [esp + 0x40]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6bcd67: fdivp st(1)
        R.ftol(); // 6bcd69: call 0x945640
        R.ebp = ((R.eax >>> 0)) | 0; // 6bcd6e: mov ebp, eax
        R.m.w16(((R.ebx) | 0) >>> 0, R.add(R.m.u16(((R.ebx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16)); // 6bcd70: add word ptr [ebx], bp
        pc = 0x6bcd73; continue;
      case 0x6bcd73:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bcd73: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bcd77: test eax, eax
        if (R.zf) { pc = 0x6bcdb3; continue; } // 6bcd79: je 0x6bcdb3
        pc = 0x6bcd7b; continue;
      case 0x6bcd7b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5, 16); // 6bcd7b: cmp bp, 5
        if (R.cLE) { pc = 0x6bcdb3; continue; } // 6bcd7f: jle 0x6bcdb3
        pc = 0x6bcd81; continue;
      case 0x6bcd81:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bcd81: mov eax, dword ptr [esp + 0x20]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6bcd85: cmp bp, ax
        if (R.cLE) { pc = 0x6bcda4; continue; } // 6bcd88: jle 0x6bcda4
        pc = 0x6bcd8a; continue;
      case 0x6bcd8a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bcd8a: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bcd8e: test ecx, ecx
        if (R.zf) { pc = 0x6bcd9a; continue; } // 6bcd90: je 0x6bcd9a
        pc = 0x6bcd92; continue;
      case 0x6bcd92:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6bcd92: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6bcd96: mov dword ptr [esp + 0x14], eax
        pc = 0x6bcd9a; continue;
      case 0x6bcd9a:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6bcd9a: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 6bcd9e: mov dword ptr [esp + 0x20], ebp
        pc = 0x6bcdb3; continue; // 6bcda2: jmp 0x6bcdb3
      case 0x6bcda4:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 6bcda4: cmp bp, word ptr [esp + 0x14]
        if (R.cLE) { pc = 0x6bcdb3; continue; } // 6bcda9: jle 0x6bcdb3
        pc = 0x6bcdab; continue;
      case 0x6bcdab:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 6bcdab: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6bcdaf: mov dword ptr [esp + 0x14], ebp
        pc = 0x6bcdb3; continue;
      case 0x6bcdb3:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bcdb3: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bcdb7: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bcdbb: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcdbf: mov esi, dword ptr [esp + 0x28]
        R.ecx = (((R.m.u8(((R.ecx + R.edx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcdc3: movsx ecx, byte ptr [ecx + edx + 0x58]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6bcdc8: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 6bcdc9: add esi, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6bcdcc: cmp eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6bcdce: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6bcdd2: mov dword ptr [esp + 0x28], esi
        if (R.cL) { pc = 0x6bcc53; continue; } // 6bcdd6: jl 0x6bcc53
        pc = 0x6bcddc; continue;
      case 0x6bcddc:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bcddc: mov ebp, dword ptr [esp + 0x18]
        pc = 0x6bcde0; continue;
      case 0x6bcde0:
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bcde0: mov esi, dword ptr [esp + 0x44]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6bcde4: test esi, esi
        if (R.zf) { pc = 0x6bce0e; continue; } // 6bcde6: je 0x6bce0e
        pc = 0x6bcde8; continue;
      case 0x6bcde8:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6bcde8: test ebp, ebp
        if (R.zf) { pc = 0x6bcdf9; continue; } // 6bcdea: je 0x6bcdf9
        pc = 0x6bcdec; continue;
      case 0x6bcdec:
        R.push(0x1be); // 6bcdec: push 0x1be
        R.push((R.ebp >>> 0)); // 6bcdf1: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6bcdf2: mov ecx, esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6bcdf4: call 0x68d0d0
        pc = 0x6bcdf9; continue;
      case 0x6bcdf9:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bcdf9: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bcdfd: test eax, eax
        if (R.zf) { pc = 0x6bce0e; continue; } // 6bcdff: je 0x6bce0e
        pc = 0x6bce01; continue;
      case 0x6bce01:
        R.push(0x1be); // 6bce01: push 0x1be
        R.push((R.eax >>> 0)); // 6bce06: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bce07: mov ecx, esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6bce09: call 0x68d0d0
        pc = 0x6bce0e; continue;
      case 0x6bce0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce0e: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6bce12: pop edi
        R.esi = (R.pop()) | 0; // 6bce13: pop esi
        R.ebp = (R.pop()) | 0; // 6bce14: pop ebp
        R.ebx = (R.pop()) | 0; // 6bce15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6bce16: add esp, 0x28
        return R.ret(3); // 6bce19: ret 0xc
      default: throw new Error(`f_6bcbd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
