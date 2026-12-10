// 0x7bca90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53c590=3, 5986b0=0t, 5a0590=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7bca90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7bca90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7bca90:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7bca90: sub esp, 8
        R.push((R.ebx >>> 0)); // 7bca93: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7bca94: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 7bca98: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7bca99: xor ebp, ebp
        R.eax = (R.m.u32(((R.ebx + 0x1db) | 0) >>> 0)) | 0; // 7bca9b: mov eax, dword ptr [ebx + 0x1db]
        R.push((R.esi >>> 0)); // 7bcaa1: push esi
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7bcaa2: cmp eax, -1
        R.push((R.edi >>> 0)); // 7bcaa5: push edi
        if (R.cLE) { pc = 0x7bcabb; continue; } // 7bcaa6: jle 0x7bcabb
        pc = 0x7bcaa8; continue;
      case 0x7bcaa8:
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 7bcaa8: lea ebp, [eax + eax*2]
        R.ebp = (((R.ebp + R.ebp * 8) | 0)) | 0; // 7bcaab: lea ebp, [ebp + ebp*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x2, 32)) | 0; // 7bcaaf: shl ebp, 2
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7bcab2: sub ebp, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7bcab4: mov eax, dword ptr [0xae23d0]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7bcab9: add ebp, eax
        pc = 0x7bcabb; continue;
      case 0x7bcabb:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7bcabb: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcabf: test eax, eax
        if (R.zf) { pc = 0x7bcacf; continue; } // 7bcac1: je 0x7bcacf
        pc = 0x7bcac3; continue;
      case 0x7bcac3:
        R.esi = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7bcac3: movsx esi, word ptr [eax]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7bcac6: mov dword ptr [esp + 0x10], esi
        pc = 0x7bcba8; continue; // 7bcaca: jmp 0x7bcba8
      case 0x7bcacf:
        R.fpush(R.m.s32(((R.ebx + 0x77) | 0) >>> 0)); // 7bcacf: fild dword ptr [ebx + 0x77]
        R.esi = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7bcad2: movsx esi, word ptr [ebx + 0x80]
        R.st[0] = R.st[0] * 0.43; // 7bcad9: fmul qword ptr [0x96e2b0]
        R.edi = ((R.esi >>> 0)) | 0; // 7bcadf: mov edi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7bcae1: mov dword ptr [esp + 0x10], esi
        R.st[0] = R.st[0] - 430.0; // 7bcae5: fsub qword ptr [0x96e2a8]
        R.ftol(); // 7bcaeb: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7bcaf0: movsx eax, ax
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7bcaf3: cmp esi, eax
        if (R.cLE) { pc = 0x7bcafb; continue; } // 7bcaf5: jle 0x7bcafb
        pc = 0x7bcaf7; continue;
      case 0x7bcaf7:
        R.eax = ((R.esi >>> 0)) | 0; // 7bcaf7: mov eax, esi
        pc = 0x7bcb07; continue; // 7bcaf9: jmp 0x7bcb07
      case 0x7bcafb:
        R.sub((R.eax >>> 0), 0x2710, 32); // 7bcafb: cmp eax, 0x2710
        if (R.cLE) { pc = 0x7bcb07; continue; } // 7bcb00: jle 0x7bcb07
        pc = 0x7bcb02; continue;
      case 0x7bcb02:
        R.eax = (0x2710) | 0; // 7bcb02: mov eax, 0x2710
        pc = 0x7bcb07; continue;
      case 0x7bcb07:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7bcb07: movsx ebx, ax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7bcb0a: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 7bcb0e: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcb11: test eax, eax
        if (R.zf) { pc = 0x7bcb3c; continue; } // 7bcb13: je 0x7bcb3c
        pc = 0x7bcb15; continue;
      case 0x7bcb15:
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 7bcb15: movsx ecx, word ptr [eax + 0x69]
        R.eax = (0x10624dd3) | 0; // 7bcb19: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7bcb1e: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 7bcb20: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 7bcb23: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7bcb25: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7bcb28: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7bcb2a: cmp ecx, edx
        if (R.cLE) { pc = 0x7bcb3c; continue; } // 7bcb2c: jle 0x7bcb3c
        pc = 0x7bcb2e; continue;
      case 0x7bcb2e:
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7bcb2e: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7bcb31: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 7bcb34: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 7bcb37: shl esi, 2
        R.edi = ((R.esi >>> 0)) | 0; // 7bcb3a: mov edi, esi
        pc = 0x7bcb3c; continue;
      case 0x7bcb3c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7bcb3c: test ebp, ebp
        if (R.zf) { pc = 0x7bcb6b; continue; } // 7bcb3e: je 0x7bcb6b
        pc = 0x7bcb40; continue;
      case 0x7bcb40:
        R.ecx = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 7bcb40: movsx ecx, word ptr [ebp + 0x69]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7bcb44: mov ebp, dword ptr [esp + 0x10]
        R.eax = (0x10624dd3) | 0; // 7bcb48: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7bcb4d: imul ebp
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 7bcb4f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 7bcb52: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7bcb54: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7bcb57: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7bcb59: cmp ecx, edx
        if (R.cLE) { pc = 0x7bcb6f; continue; } // 7bcb5b: jle 0x7bcb6f
        pc = 0x7bcb5d; continue;
      case 0x7bcb5d:
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7bcb5d: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7bcb60: lea eax, [eax + eax*4]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7bcb63: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 7bcb66: shl edi, 3
        pc = 0x7bcb6f; continue; // 7bcb69: jmp 0x7bcb6f
      case 0x7bcb6b:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7bcb6b: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7bcb6f; continue;
      case 0x7bcb6f:
        R.sub((R.esi >>> 0), 0x1f40, 32); // 7bcb6f: cmp esi, 0x1f40
        if (!R.cL) { pc = 0x7bcb85; continue; } // 7bcb75: jge 0x7bcb85
        pc = 0x7bcb77; continue;
      case 0x7bcb77:
        R.edx = (((R.esi + R.ebx) | 0)) | 0; // 7bcb77: lea edx, [esi + ebx]
        R.ecx = (((R.edi + R.ebp * 2) | 0)) | 0; // 7bcb7a: lea ecx, [edi + ebp*2]
        R.eax = (((R.edx + R.esi * 2) | 0)) | 0; // 7bcb7d: lea eax, [edx + esi*2]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 7bcb80: lea eax, [eax + ecx*4]
        pc = 0x7bcb95; continue; // 7bcb83: jmp 0x7bcb95
      case 0x7bcb85:
        R.ecx = (((R.ebp * 8) | 0)) | 0; // 7bcb85: lea ecx, [ebp*8]
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 7bcb8c: add esi, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 7bcb8e: sub ecx, ebp
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7bcb90: add ebx, ecx
        R.eax = (((R.ebx + R.esi * 4) | 0)) | 0; // 7bcb92: lea eax, [ebx + esi*4]
        pc = 0x7bcb95; continue;
      case 0x7bcb95:
        R.edx = R.eax < 0 ? -1 : 0; // 7bcb95: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 7bcb96: and edx, 0xf
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7bcb99: mov ebx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7bcb9d: add eax, edx
        R.esi = ((R.eax >>> 0)) | 0; // 7bcb9f: mov esi, eax
        R.esi = (R.sar((R.esi >>> 0), 0x4, 32)) | 0; // 7bcba1: sar esi, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7bcba4: mov dword ptr [esp + 0x10], esi
        pc = 0x7bcba8; continue;
      case 0x7bcba8:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 7bcba8: cmp byte ptr [ebx + 0x64], 1
        if (R.zf) { pc = 0x7bcbbb; continue; } // 7bcbac: je 0x7bcbbb
        pc = 0x7bcbae; continue;
      case 0x7bcbae:
        R.eax = ((R.esi >>> 0)) | 0; // 7bcbae: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 7bcbb0: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7bcbb1: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7bcbb3: sar eax, 1
        R.esi = ((R.eax >>> 0)) | 0; // 7bcbb5: mov esi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7bcbb7: mov dword ptr [esp + 0x10], esi
        pc = 0x7bcbbb; continue;
      case 0x7bcbbb:
        R.sub((R.esi >>> 0), 0x2328, 32); // 7bcbbb: cmp esi, 0x2328
        if (R.cLE) { pc = 0x7bcbcc; continue; } // 7bcbc1: jle 0x7bcbcc
        pc = 0x7bcbc3; continue;
      case 0x7bcbc3:
        R.edi = (((R.esi + R.esi * 2 + 0x1d4c) | 0)) | 0; // 7bcbc3: lea edi, [esi + esi*2 + 0x1d4c]
        pc = 0x7bcc28; continue; // 7bcbca: jmp 0x7bcc28
      case 0x7bcbcc:
        R.sub((R.esi >>> 0), 0x1b58, 32); // 7bcbcc: cmp esi, 0x1b58
        if (R.cLE) { pc = 0x7bcbe6; continue; } // 7bcbd2: jle 0x7bcbe6
        pc = 0x7bcbd4; continue;
      case 0x7bcbd4:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcbd4: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 4.75; // 7bcbd8: fmul qword ptr [0x96d688]
        R.st[0] = R.st[0] - 8250.0; // 7bcbde: fsub qword ptr [0x96d760]
        pc = 0x7bcc21; continue; // 7bcbe4: jmp 0x7bcc21
      case 0x7bcbe6:
        R.sub((R.esi >>> 0), 0x1388, 32); // 7bcbe6: cmp esi, 0x1388
        if (R.cLE) { pc = 0x7bcc00; continue; } // 7bcbec: jle 0x7bcc00
        pc = 0x7bcbee; continue;
      case 0x7bcbee:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcbee: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 2.5; // 7bcbf2: fmul qword ptr [0x968e18]
        R.st[0] = R.st[0] + 7500.0; // 7bcbf8: fadd qword ptr [0x9690b8]
        pc = 0x7bcc21; continue; // 7bcbfe: jmp 0x7bcc21
      case 0x7bcc00:
        R.sub((R.esi >>> 0), 0xbb8, 32); // 7bcc00: cmp esi, 0xbb8
        if (R.cLE) { pc = 0x7bcc11; continue; } // 7bcc06: jle 0x7bcc11
        pc = 0x7bcc08; continue;
      case 0x7bcc08:
        R.edi = (((R.esi + R.esi * 4 + -0x1388) | 0)) | 0; // 7bcc08: lea edi, [esi + esi*4 - 0x1388]
        pc = 0x7bcc28; continue; // 7bcc0f: jmp 0x7bcc28
      case 0x7bcc11:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcc11: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.6; // 7bcc15: fmul qword ptr [0x969018]
        R.st[0] = R.st[0] + 5000.0; // 7bcc1b: fadd qword ptr [0x9688e8]
        pc = 0x7bcc21; continue;
      case 0x7bcc21:
        R.ftol(); // 7bcc21: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7bcc26: mov edi, eax
        pc = 0x7bcc28; continue;
      case 0x7bcc28:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7bcc28: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 7bcc2c: mov dword ptr [esp + 0x10], edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcc30: test eax, eax
        if (!R.zf) { pc = 0x7bce16; continue; } // 7bcc32: jne 0x7bce16
        pc = 0x7bcc38; continue;
      case 0x7bcc38:
        R.push(0x0); // 7bcc38: push 0
        R.push(0x0); // 7bcc3a: push 0
        R.push((R.ebx >>> 0)); // 7bcc3c: push ebx
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 7bcc3d: call 0x53c590
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7bcc42: mov edx, dword ptr [0xadadfc]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7bcc48: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 7bcc4b: cmp al, 0x10
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7bcc4d: mov byte ptr [esp + 0x1c], al
        if (!R.cL) { pc = 0x7bcc6e; continue; } // 7bcc51: jge 0x7bcc6e
        pc = 0x7bcc53; continue;
      case 0x7bcc53:
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 7bcc53: mov ecx, dword ptr [ebx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7bcc56: test ecx, ecx
        if (R.zf) { pc = 0x7bcc6e; continue; } // 7bcc58: je 0x7bcc6e
        pc = 0x7bcc5a; continue;
      case 0x7bcc5a:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7bcc5a: mov ecx, dword ptr [ecx]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 7bcc5c: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x7bcc6e; continue; } // 7bcc60: je 0x7bcc6e
        pc = 0x7bcc62; continue;
      case 0x7bcc62:
        R.eax = ((R.edi >>> 0)) | 0; // 7bcc62: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 7bcc64: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7bcc65: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7bcc67: sar eax, 1
        pc = 0x7bce14; continue; // 7bcc69: jmp 0x7bce14
      case 0x7bcc6e:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7bcc6e: cmp al, 0x14
        if (!R.cL) { pc = 0x7bccb7; continue; } // 7bcc70: jge 0x7bccb7
        pc = 0x7bcc72; continue;
      case 0x7bcc72:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 7bcc72: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcc75: test eax, eax
        if (R.zf) { pc = 0x7bccb7; continue; } // 7bcc77: je 0x7bccb7
        pc = 0x7bcc79; continue;
      case 0x7bcc79:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7bcc79: mov eax, dword ptr [eax]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 7bcc7b: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x7bccb7; continue; } // 7bcc7f: je 0x7bccb7
        pc = 0x7bcc81; continue;
      case 0x7bcc81:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 7bcc81: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 7bcc87: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 7bcc88: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcc8d: test eax, eax
        if (R.zf) { pc = 0x7bce16; continue; } // 7bcc8f: je 0x7bce16
        pc = 0x7bcc95; continue;
      case 0x7bcc95:
        R.ecx = ((R.eax >>> 0)) | 0; // 7bcc95: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 7bcc97: call 0x5986b0
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 7bcc9c: cmp al, 0xfe
        if (R.zf) { pc = 0x7bcc62; continue; } // 7bcc9e: je 0x7bcc62
        pc = 0x7bcca0; continue;
      case 0x7bcca0:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7bcca0: cmp al, 0xff
        if (!R.zf) { pc = 0x7bce16; continue; } // 7bcca2: jne 0x7bce16
        pc = 0x7bcca8; continue;
      case 0x7bcca8:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcca8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.6666666666666666; // 7bccac: fmul qword ptr [0x96a670]
        pc = 0x7bce0f; continue; // 7bccb2: jmp 0x7bce0f
      case 0x7bccb7:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 7bccb7: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bccba: test eax, eax
        if (R.zf) { pc = 0x7bcd20; continue; } // 7bccbc: je 0x7bcd20
        pc = 0x7bccbe; continue;
      case 0x7bccbe:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7bccbe: mov ecx, dword ptr [eax]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 7bccc0: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x7bcd20; continue; } // 7bccc4: je 0x7bcd20
        pc = 0x7bccc6; continue;
      case 0x7bccc6:
        R.edx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 7bccc6: movsx edx, word ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7bccca: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 7bccce: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.35; // 7bccd2: fmul qword ptr [0x969588]
        R.st[0] = R.st[0] + 20.0; // 7bccd8: fadd qword ptr [0x968ea8]
        R.ftol(); // 7bccde: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7bcce3: mov cl, byte ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7bcce7: sub cl, al
        if (!R.sf) { pc = 0x7bcd20; continue; } // 7bcce9: jns 0x7bcd20
        pc = 0x7bcceb; continue;
      case 0x7bcceb:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf6, 8); // 7bcceb: cmp cl, 0xf6
        if (R.cLE) { pc = 0x7bccf9; continue; } // 7bccee: jle 0x7bccf9
        pc = 0x7bccf0; continue;
      case 0x7bccf0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7bccf0: movsx eax, cl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7bccf3: mov dword ptr [esp + 0x1c], eax
        pc = 0x7bcd01; continue; // 7bccf7: jmp 0x7bcd01
      case 0x7bccf9:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xfffffff6); // 7bccf9: mov dword ptr [esp + 0x1c], 0xfffffff6
        pc = 0x7bcd01; continue;
      case 0x7bcd01:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7bcd01: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.05; // 7bcd05: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 7bcd0b: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 7bcd11: fimul dword ptr [esp + 0x10]
        R.ftol(); // 7bcd15: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7bcd1a: mov edi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 7bcd1c: mov dword ptr [esp + 0x10], edi
        pc = 0x7bcd20; continue;
      case 0x7bcd20:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 7bcd20: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 7bcd26: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 7bcd27: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bcd2c: test eax, eax
        if (R.zf) { pc = 0x7bce16; continue; } // 7bcd2e: je 0x7bce16
        pc = 0x7bcd34; continue;
      case 0x7bcd34:
        R.ecx = ((R.eax >>> 0)) | 0; // 7bcd34: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 7bcd36: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7bcd3b: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 7bcd3e: add eax, 2
        R.sub((R.eax >>> 0), 0x4, 32); // 7bcd41: cmp eax, 4
        if (!R.cBE) { pc = 0x7bce16; continue; } // 7bcd44: ja 0x7bce16
        pc = 0x7bcd4a; continue;
      case 0x7bcd4a:
        pc = [0x7bcde2, 0x7bcdb3, 0x7bce16, 0x7bcd87, 0x7bcd51][R.eax >>> 0]; continue; // 7bcd4a: jmp dword ptr [eax*4 + 0x7bce38]
      case 0x7bcd51:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcd51: fild dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 7bcd55: add edi, 0xfa
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7bcd5b: mov dword ptr [esp + 0x1c], edi
        R.st[0] = R.st[0] * 1.025; // 7bcd5f: fmul qword ptr [0x968fa0]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7bcd65: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7bcd69: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); // 7bcd6d: fcom qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7bcd71: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7bcd73: test ah, 0x41
        if (R.zf) { pc = 0x7bce0f; continue; } // 7bcd76: je 0x7bce0f
        pc = 0x7bcd7c; continue;
      case 0x7bcd7c:
        R.fpop(); // 7bcd7c: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7bcd7e: fld qword ptr [esp + 0x10]
        pc = 0x7bce0f; continue; // 7bcd82: jmp 0x7bce0f
      case 0x7bcd87:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcd87: fild dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x7d, 32)) | 0; // 7bcd8b: add edi, 0x7d
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7bcd8e: mov dword ptr [esp + 0x1c], edi
        R.st[0] = R.st[0] * 1.0125; // 7bcd92: fmul qword ptr [0x96d6b8]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7bcd98: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7bcd9c: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); // 7bcda0: fcom qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7bcda4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7bcda6: test ah, 0x41
        if (R.zf) { pc = 0x7bce0f; continue; } // 7bcda9: je 0x7bce0f
        pc = 0x7bcdab; continue;
      case 0x7bcdab:
        R.fpop(); // 7bcdab: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7bcdad: fld qword ptr [esp + 0x10]
        pc = 0x7bce0f; continue; // 7bcdb1: jmp 0x7bce0f
      case 0x7bcdb3:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcdb3: fild dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0xfffffe0c, 32)) | 0; // 7bcdb7: add edi, 0xfffffe0c
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7bcdbd: mov dword ptr [esp + 0x1c], edi
        R.st[0] = R.st[0] * 0.9523809523809523; // 7bcdc1: fmul qword ptr [0x96e2a0]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7bcdc7: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7bcdcb: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); // 7bcdcf: fcom qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7bcdd3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7bcdd5: test ah, 1
        if (!R.zf) { pc = 0x7bce0f; continue; } // 7bcdd8: jne 0x7bce0f
        pc = 0x7bcdda; continue;
      case 0x7bcdda:
        R.fpop(); // 7bcdda: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7bcddc: fld qword ptr [esp + 0x10]
        pc = 0x7bce0f; continue; // 7bcde0: jmp 0x7bce0f
      case 0x7bcde2:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7bcde2: fild dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0xfffffc18, 32)) | 0; // 7bcde6: add edi, 0xfffffc18
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7bcdec: mov dword ptr [esp + 0x1c], edi
        R.st[0] = R.st[0] * 0.9090909090909091; // 7bcdf0: fmul qword ptr [0x96d718]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7bcdf6: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7bcdfa: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); // 7bcdfe: fcom qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7bce02: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7bce04: test ah, 1
        if (!R.zf) { pc = 0x7bce0f; continue; } // 7bce07: jne 0x7bce0f
        pc = 0x7bce09; continue;
      case 0x7bce09:
        R.fpop(); // 7bce09: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7bce0b: fld qword ptr [esp + 0x10]
        pc = 0x7bce0f; continue;
      case 0x7bce0f:
        R.ftol(); // 7bce0f: call 0x945640
        pc = 0x7bce14; continue;
      case 0x7bce14:
        R.edi = ((R.eax >>> 0)) | 0; // 7bce14: mov edi, eax
        pc = 0x7bce16; continue;
      case 0x7bce16:
        R.sub((R.edi >>> 0), 0x1f4, 32); // 7bce16: cmp edi, 0x1f4
        if (!R.cL) { pc = 0x7bce23; continue; } // 7bce1c: jge 0x7bce23
        pc = 0x7bce1e; continue;
      case 0x7bce1e:
        R.edi = (0x1f4) | 0; // 7bce1e: mov edi, 0x1f4
        pc = 0x7bce23; continue;
      case 0x7bce23:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7bce23: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bce27: test eax, eax
        if (R.zf) { pc = 0x7bce2d; continue; } // 7bce29: je 0x7bce2d
        pc = 0x7bce2b; continue;
      case 0x7bce2b:
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 7bce2b: mov dword ptr [eax], esi
        pc = 0x7bce2d; continue;
      case 0x7bce2d:
        R.eax = ((R.edi >>> 0)) | 0; // 7bce2d: mov eax, edi
        R.edi = (R.pop()) | 0; // 7bce2f: pop edi
        R.esi = (R.pop()) | 0; // 7bce30: pop esi
        R.ebp = (R.pop()) | 0; // 7bce31: pop ebp
        R.ebx = (R.pop()) | 0; // 7bce32: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7bce33: add esp, 8
        return R.ret(0); // 7bce36: ret 
      default: throw new Error(`f_7bca90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
