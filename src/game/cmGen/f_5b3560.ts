// 0x5b3560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b59a0=0t, 5b73a0=6, 5b7e60=4, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b3560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b3560;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b3560:
        R.esp = (R.sub((R.esp >>> 0), 0x280, 32)) | 0; // 5b3560: sub esp, 0x280
        R.push((R.ebx >>> 0)); // 5b3566: push ebx
        R.push((R.ebp >>> 0)); // 5b3567: push ebp
        R.push((R.esi >>> 0)); // 5b3568: push esi
        R.push((R.edi >>> 0)); // 5b3569: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5b356a: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b356c: mov cl, byte ptr [esp + 0x294]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 5b3573: mov dword ptr [esp + 0x4c], edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b3577: test cl, cl
        if (R.cL) { pc = 0x5b3bf2; continue; } // 5b3579: jl 0x5b3bf2
        pc = 0x5b357f; continue;
      case 0x5b357f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5b357f: cmp cl, 0xa
        if (!R.cLE) { pc = 0x5b3bf2; continue; } // 5b3582: jg 0x5b3bf2
        pc = 0x5b3588; continue;
      case 0x5b3588:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3588: mov al, byte ptr [esp + 0x298]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b358f: test al, al
        if (R.cL) { pc = 0x5b3bba; continue; } // 5b3591: jl 0x5b3bba
        pc = 0x5b3597; continue;
      case 0x5b3597:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5b3597: cmp al, 1
        if (!R.cLE) { pc = 0x5b3bba; continue; } // 5b3599: jg 0x5b3bba
        pc = 0x5b359f; continue;
      case 0x5b359f:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x29c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b359f: mov bx, word ptr [esp + 0x29c]
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b35a7: test bx, bx
        if (R.cL) { pc = 0x5b3b82; continue; } // 5b35aa: jl 0x5b3b82
        pc = 0x5b35b0; continue;
      case 0x5b35b0:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 5b35b0: cmp bx, 2
        if (!R.cLE) { pc = 0x5b3b82; continue; } // 5b35b4: jg 0x5b3b82
        pc = 0x5b35ba; continue;
      case 0x5b35ba:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x29e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b35ba: mov si, word ptr [esp + 0x29e]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b35c2: test si, si
        if (R.cL) { pc = 0x5b3b82; continue; } // 5b35c5: jl 0x5b3b82
        pc = 0x5b35cb; continue;
      case 0x5b35cb:
        R.sub(((R.esi >>> 0) & 0xffff), 0x3, 16); // 5b35cb: cmp si, 3
        if (!R.cLE) { pc = 0x5b3b82; continue; } // 5b35cf: jg 0x5b3b82
        pc = 0x5b35d5; continue;
      case 0x5b35d5:
        R.edx = (R.m.u32(((R.esp + 0x2a0) | 0) >>> 0)) | 0; // 5b35d5: mov edx, dword ptr [esp + 0x2a0]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b35dc: test dx, dx
        if (R.cL) { pc = 0x5b3b48; continue; } // 5b35df: jl 0x5b3b48
        pc = 0x5b35e5; continue;
      case 0x5b35e5:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1a, 16); // 5b35e5: cmp dx, 0x1a
        if (!R.cLE) { pc = 0x5b3b48; continue; } // 5b35e9: jg 0x5b3b48
        pc = 0x5b35ef; continue;
      case 0x5b35ef:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b35ef: mov bp, word ptr [esp + 0x2a2]
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 5b35f7: test bp, bp
        if (R.cL) { pc = 0x5b3b48; continue; } // 5b35fa: jl 0x5b3b48
        pc = 0x5b3600; continue;
      case 0x5b3600:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x23, 16); // 5b3600: cmp bp, 0x23
        if (!R.cLE) { pc = 0x5b3b48; continue; } // 5b3604: jg 0x5b3b48
        pc = 0x5b360a; continue;
      case 0x5b360a:
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b360a: movsx ebp, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b360d: movsx eax, al
        R.ecx = (((R.ebp + R.ebp) | 0)) | 0; // 5b3610: lea ecx, [ebp + ebp]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 5b3614: mov dword ptr [esp + 0x20], ebp
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b3618: add eax, ecx
        R.m.w8(((R.esp + 0x298) | 0) >>> 0, 0x0); // 5b361a: mov byte ptr [esp + 0x298], 0
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b3622: movsx ecx, bx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5b3625: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5b3628: mov dword ptr [esp + 0x14], 0
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b3630: add eax, ecx
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b3632: movsx ecx, si
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 5b3635: lea eax, [ecx + eax*4]
        R.ecx = (((R.esp + 0x1a) | 0)) | 0; // 5b3638: lea ecx, [esp + 0x1a]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5b363c: mov dword ptr [esp + 0x24], ecx
        R.ecx = (0x9cc368) | 0; // 5b3640: mov ecx, 0x9cc368
        R.m.w32(((R.edi + R.eax * 4 + 0x164) | 0) >>> 0, (R.edx >>> 0)); // 5b3645: mov dword ptr [edi + eax*4 + 0x164], edx
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5b364c: lea eax, [ebp + ebp*2]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5b3650: lea edx, [esp + 0x38]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5b3654: shl eax, 5
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 5b3657: mov dword ptr [esp + 0x48], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5b365b: mov dword ptr [esp + 0x1c], eax
        pc = 0x5b365f; continue;
      case 0x5b365f:
        R.sub(R.m.u16(((0x9cc368) | 0) >>> 0), 0xffff, 16); // 5b365f: cmp word ptr [0x9cc368], -1
        R.m.w32(((R.edx) | 0) >>> 0, 0x7fffffff); // 5b3667: mov dword ptr [edx], 0x7fffffff
        if (R.zf) { pc = 0x5b37e9; continue; } // 5b366d: je 0x5b37e9
        pc = 0x5b3673; continue;
      case 0x5b3673:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5b3673: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5b3677: mov dword ptr [esp + 0x28], ecx
        pc = 0x5b3681; continue; // 5b367b: jmp 0x5b3681
      case 0x5b367d:
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5b367d: mov edi, dword ptr [esp + 0x4c]
        pc = 0x5b3681; continue;
      case 0x5b3681:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b3681: mov edx, dword ptr [esp + 0x1c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5b3685: xor ebp, ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b3687: xor eax, eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5b3689: mov dword ptr [esp + 0x44], eax
        R.esi = (((R.edx + R.edi + 0x164) | 0)) | 0; // 5b368d: lea esi, [edx + edi + 0x164]
        pc = 0x5b3694; continue;
      case 0x5b3694:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b3694: xor edi, edi
        R.m.w16(((R.esp + 0x29c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b3696: mov word ptr [esp + 0x29c], ax
        pc = 0x5b369e; continue;
      case 0x5b369e:
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 5b369e: mov edx, dword ptr [esp + 0x298]
        R.eax = (((R.esp + 0x2a0) | 0)) | 0; // 5b36a5: lea eax, [esp + 0x2a0]
        R.m.w16(((R.esp + 0x29e) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5b36ac: mov word ptr [esp + 0x29e], di
        R.ecx = (R.m.u32(((R.esp + 0x29c) | 0) >>> 0)) | 0; // 5b36b4: mov ecx, dword ptr [esp + 0x29c]
        R.push((R.eax >>> 0)); // 5b36bb: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5b36bc: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 5b36c0: push ecx
        R.push((R.edx >>> 0)); // 5b36c1: push edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b36c2: mov cx, word ptr [eax]
        R.push((R.ecx >>> 0)); // 5b36c5: push ecx
        R.call(0x5b7e60, { n: 4, thisEcx: false, calleeClean: false }); // 5b36c6: call 0x5b7e60
        R.eax = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b36cb: movsx eax, word ptr [esi + 2]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5b36cf: add esp, 0x10
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5b36d2: add esi, 4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5b36d5: lea ecx, [eax + eax*2]
        R.eax = (0x38e38e39) | 0; // 5b36d8: mov eax, 0x38e38e39
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5b36dd: shl ecx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b36e0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b36e2: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5b36e5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b36e7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b36ea: add edx, eax
        R.eax = (((R.m.u16(((R.esp + 0x2a2) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b36ec: movsx eax, word ptr [esp + 0x2a2]
        R.ebx = ((R.edx >>> 0)) | 0; // 5b36f4: mov ebx, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5b36f6: lea ecx, [eax + eax*2]
        R.eax = (0x38e38e39) | 0; // 5b36f9: mov eax, 0x38e38e39
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5b36fe: shl ecx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b3701: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b3703: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 5b3706: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b3708: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b370b: add edx, ecx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b370d: sub ebx, edx
        R.eax = ((R.ebx >>> 0)) | 0; // 5b370f: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 5b3711: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 5b3712: mov ebx, eax
        R.eax = (((R.m.u16(((R.esi + -0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b3714: movsx eax, word ptr [esi - 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b3718: xor ebx, edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b371a: lea ecx, [eax + eax*8]
        R.eax = (0x4bda12f7) | 0; // 5b371d: mov eax, 0x4bda12f7
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3722: sub ebx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b3724: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b3726: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5b3729: mov eax, edx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 5b372b: mov dword ptr [esp + 0x60], ebx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5b372f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b3732: add edx, eax
        R.eax = (((R.m.u16(((R.esp + 0x2a0) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b3734: movsx eax, word ptr [esp + 0x2a0]
        R.ebx = ((R.edx >>> 0)) | 0; // 5b373c: mov ebx, edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b373e: lea ecx, [eax + eax*8]
        R.eax = (0x4bda12f7) | 0; // 5b3741: mov eax, 0x4bda12f7
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b3746: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5b3748: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 5b374b: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b374d: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b3750: add edx, ecx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3752: sub ebx, edx
        R.eax = ((R.ebx >>> 0)) | 0; // 5b3754: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 5b3756: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b3757: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3759: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5b375b: mov edx, dword ptr [esp + 0x60]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b375f: add eax, ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5b3761: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x4, 16); // 5b3762: cmp di, 4
        R.ebp = (((R.eax + R.edx) | 0)) | 0; // 5b3766: lea ebp, [eax + edx]
        if (R.cL) { pc = 0x5b369e; continue; } // 5b3769: jl 0x5b369e
        pc = 0x5b376f; continue;
      case 0x5b376f:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5b376f: mov eax, dword ptr [esp + 0x44]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b3773: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 5b3774: cmp ax, 3
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5b3778: mov dword ptr [esp + 0x44], eax
        if (R.cL) { pc = 0x5b3694; continue; } // 5b377c: jl 0x5b3694
        pc = 0x5b3782; continue;
      case 0x5b3782:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b3782: mov eax, dword ptr [esp + 0x30]
        R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x2, 8); // 5b3786: test byte ptr [eax], 2
        if (R.zf) { pc = 0x5b378d; continue; } // 5b3789: je 0x5b378d
        pc = 0x5b378b; continue;
      case 0x5b378b:
        R.ebp = (R.add((R.ebp >>> 0), (R.ebp >>> 0), 32)) | 0; // 5b378b: add ebp, ebp
        pc = 0x5b378d; continue;
      case 0x5b378d:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5b378d: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5b3791: mov eax, dword ptr [edx]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5b3793: cmp ebp, eax
        if (!R.cLE) { pc = 0x5b37c3; continue; } // 5b3795: jg 0x5b37c3
        pc = 0x5b3797; continue;
      case 0x5b3797:
        if (!R.cL) { pc = 0x5b37a0; continue; } // 5b3797: jge 0x5b37a0
        pc = 0x5b3799; continue;
      case 0x5b3799:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b3799: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 5b379d: mov byte ptr [ecx], 0
        pc = 0x5b37a0; continue;
      case 0x5b37a0:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b37a0: mov esi, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b37a4: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b37a8: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 5b37ac: mov dword ptr [edx], ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b37ae: mov al, byte ptr [esi]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b37b0: movsx edi, al
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5b37b3: add edi, ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b37b5: mov bx, word ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b37b8: inc al
        R.m.w16(((R.esp + R.edi * 2 + 0x64) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5b37ba: mov word ptr [esp + edi*2 + 0x64], bx
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b37bf: mov byte ptr [esi], al
        pc = 0x5b37c7; continue; // 5b37c1: jmp 0x5b37c7
      case 0x5b37c3:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b37c3: mov ecx, dword ptr [esp + 0x28]
        pc = 0x5b37c7; continue;
      case 0x5b37c7:
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5b37c7: add ecx, 2
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5b37ca: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5b37ce: mov dword ptr [esp + 0x30], ecx
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0xffff, 16); // 5b37d2: cmp word ptr [ecx], -1
        if (!R.zf) { pc = 0x5b367d; continue; } // 5b37d6: jne 0x5b367d
        pc = 0x5b37dc; continue;
      case 0x5b37dc:
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5b37dc: mov edi, dword ptr [esp + 0x4c]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b37e0: mov ebp, dword ptr [esp + 0x20]
        R.ecx = (0x9cc368) | 0; // 5b37e4: mov ecx, 0x9cc368
        pc = 0x5b37e9; continue;
      case 0x5b37e9:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b37e9: mov esi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b37ed: mov al, byte ptr [esp + 0x298]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b37f4: mov ebx, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), 0x30, 32)) | 0; // 5b37f8: add esi, 0x30
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5b37fb: mov dword ptr [esp + 0x1c], esi
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b37ff: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3803: inc al
        R.ebx = (R.add((R.ebx >>> 0), 0xb, 32)) | 0; // 5b3805: add ebx, 0xb
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5b3808: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 5b3809: add edx, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5b380c: cmp al, 2
        R.m.w8(((R.esp + 0x298) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b380e: mov byte ptr [esp + 0x298], al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5b3815: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 5b3819: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 5b381d: mov dword ptr [esp + 0x48], edx
        if (R.cL) { pc = 0x5b365f; continue; } // 5b3821: jl 0x5b365f
        pc = 0x5b3827; continue;
      case 0x5b3827:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5b3827: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5b382b: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b382f: xor eax, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5b3831: cmp edx, ecx
        R.edx = (((R.esp + 0x1a) | 0)) | 0; // 5b3833: lea edx, [esp + 0x1a]
        R.m.w32(((R.edi + 0x187f) | 0) >>> 0, (R.eax >>> 0)); // 5b3837: mov dword ptr [edi + 0x187f], eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, !R.cLE ? 1 : 0); // 5b383d: setg byte ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b3842: mov byte ptr [esp + 0x13], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3846: xor cl, cl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5b3848: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5b384c: mov dword ptr [esp + 0x14], eax
        pc = 0x5b3850; continue;
      case 0x5b3850:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b3850: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3854: xor al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3856: mov dl, byte ptr [edx]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5b3858: test dl, dl
        if (R.cLE) { pc = 0x5b3884; continue; } // 5b385a: jle 0x5b3884
        pc = 0x5b385c; continue;
      case 0x5b385c:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b385c: mov esi, dword ptr [esp + 0x14]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3860: movsx ebx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b3863: add ebx, esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + R.ebp * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3865: mov si, word ptr [edi + ebp*2 + 0x12d]
        R.sub(R.m.u16(((R.esp + R.ebx * 2 + 0x64) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5b386d: cmp word ptr [esp + ebx*2 + 0x64], si
        if (R.zf) { pc = 0x5b387c; continue; } // 5b3872: je 0x5b387c
        pc = 0x5b3874; continue;
      case 0x5b3874:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3874: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5b3876: cmp al, dl
        if (R.cL) { pc = 0x5b385c; continue; } // 5b3878: jl 0x5b385c
        pc = 0x5b387a; continue;
      case 0x5b387a:
        pc = 0x5b3884; continue; // 5b387a: jmp 0x5b3884
      case 0x5b387c:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b387c: mov byte ptr [esp + 0x12], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b3880: mov byte ptr [esp + 0x13], al
        pc = 0x5b3884; continue;
      case 0x5b3884:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b3884: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b3888: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b388c: inc cl
        R.esi = (R.add((R.esi >>> 0), 0xb, 32)) | 0; // 5b388e: add esi, 0xb
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b3891: inc edx
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5b3892: cmp cl, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5b3895: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5b3899: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x5b3850; continue; } // 5b389d: jl 0x5b3850
        pc = 0x5b389f; continue;
      case 0x5b389f:
        R.esi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b389f: movsx esi, byte ptr [esp + 0x12]
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b38a4: movsx edx, byte ptr [esp + 0x13]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5b38a9: lea eax, [esi + esi*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 5b38ac: lea ecx, [esi + eax*2]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b38af: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5b38b1: mov dword ptr [esp + 0x14], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.edx * 2 + 0x64) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b38b5: mov ax, word ptr [esp + edx*2 + 0x64]
        R.sub(R.m.u16(((R.edi + R.ebp * 2 + 0x12d) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5b38ba: cmp word ptr [edi + ebp*2 + 0x12d], ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5b38c2: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x5b3911; continue; } // 5b38c6: je 0x5b3911
        pc = 0x5b38c8; continue;
      case 0x5b38c8:
        R.ecx = ((R.edi >>> 0)) | 0; // 5b38c8: mov ecx, edi
        R.m.w16(((R.edi + R.ebp * 2 + 0x12d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b38ca: mov word ptr [edi + ebp*2 + 0x12d], ax
        R.call(0x5b59a0, { n: 0, thisEcx: true, calleeClean: false }); // 5b38d2: call 0x5b59a0
        R.m.w8(((R.edi + R.ebp + 0x143) | 0) >>> 0, 0x1); // 5b38d7: mov byte ptr [edi + ebp + 0x143], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b38df: xor al, al
        R.edx = (((R.edi + 0x143) | 0)) | 0; // 5b38e1: lea edx, [edi + 0x143]
        R.ecx = (((R.edi + 0x12d) | 0)) | 0; // 5b38e7: lea ecx, [edi + 0x12d]
        pc = 0x5b38ed; continue;
      case 0x5b38ed:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x294) | 0) >>> 0), 8); // 5b38ed: cmp al, byte ptr [esp + 0x294]
        if (R.zf) { pc = 0x5b3903; continue; } // 5b38f4: je 0x5b3903
        pc = 0x5b38f6; continue;
      case 0x5b38f6:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b38f6: mov bx, word ptr [esp + 0x20]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5b38fb: cmp word ptr [ecx], bx
        if (!R.zf) { pc = 0x5b3903; continue; } // 5b38fe: jne 0x5b3903
        pc = 0x5b3900; continue;
      case 0x5b3900:
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 5b3900: mov byte ptr [edx], 0
        pc = 0x5b3903; continue;
      case 0x5b3903:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3903: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5b3905: add ecx, 2
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b3908: inc edx
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5b3909: cmp al, 0xb
        if (R.cL) { pc = 0x5b38ed; continue; } // 5b390b: jl 0x5b38ed
        pc = 0x5b390d; continue;
      case 0x5b390d:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b390d: mov ecx, dword ptr [esp + 0x14]
        pc = 0x5b3911; continue;
      case 0x5b3911:
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 5b3911: lea edx, [esp + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3915: xor al, al
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5b3917: sub edx, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3919: mov dl, byte ptr [edx]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5b391b: test dl, dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b391d: mov byte ptr [esp + 0x12], dl
        if (R.cLE) { pc = 0x5b3941; continue; } // 5b3921: jle 0x5b3941
        pc = 0x5b3923; continue;
      case 0x5b3923:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + R.ebp * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3923: mov bx, word ptr [edi + ebp*2 + 0x12d]
        pc = 0x5b392b; continue;
      case 0x5b392b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b392b: movsx edx, al
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b392e: sub edx, ecx
        R.sub(R.m.u16(((R.esp + R.edx * 2 + 0x7a) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5b3930: cmp word ptr [esp + edx*2 + 0x7a], bx
        if (R.zf) { pc = 0x5b39a1; continue; } // 5b3935: je 0x5b39a1
        pc = 0x5b3937; continue;
      case 0x5b3937:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3937: mov dl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b393b: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5b393d: cmp al, dl
        if (R.cL) { pc = 0x5b392b; continue; } // 5b393f: jl 0x5b392b
        pc = 0x5b3941; continue;
      case 0x5b3941:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3941: xor bl, bl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5b3943: test dl, dl
        if (R.cLE) { pc = 0x5b39ed; continue; } // 5b3945: jle 0x5b39ed
        pc = 0x5b394b; continue;
      case 0x5b394b:
        R.edx = (((R.esp + 0x2e) | 0)) | 0; // 5b394b: lea edx, [esp + 0x2e]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5b394f: lea eax, [esp + 0x34]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3953: movsx ecx, bl
        R.push((R.edx >>> 0)); // 5b3956: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b3957: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5b395b: sub ecx, edx
        R.push((R.eax >>> 0)); // 5b395d: push eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.ecx * 2 + 0x82) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b395e: mov dx, word ptr [esp + ecx*2 + 0x82]
        R.push((R.edx >>> 0)); // 5b3966: push edx
        R.call(0x5b73a0, { n: 0, thisEcx: false, calleeClean: false }); // 5b3967: call 0x5b73a0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.ebp * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b396c: mov dx, word ptr [edi + ebp*2 + 0x12d]
        R.eax = (((R.esp + 0x42) | 0)) | 0; // 5b3974: lea eax, [esp + 0x42]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 5b3978: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 5b397c: push eax
        R.push((R.ecx >>> 0)); // 5b397d: push ecx
        R.push((R.edx >>> 0)); // 5b397e: push edx
        R.call(0x5b73a0, { n: 6, thisEcx: false, calleeClean: false }); // 5b397f: call 0x5b73a0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x46) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3984: mov ax, word ptr [esp + 0x46]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5b3989: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x36) | 0) >>> 0), 16); // 5b398c: cmp ax, word ptr [esp + 0x36]
        if (R.zf) { pc = 0x5b39c5; continue; } // 5b3991: je 0x5b39c5
        pc = 0x5b3993; continue;
      case 0x5b3993:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3993: mov al, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3997: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5b3999: cmp bl, al
        if (R.cL) { pc = 0x5b394b; continue; } // 5b399b: jl 0x5b394b
        pc = 0x5b399d; continue;
      case 0x5b399d:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b399d: mov dl, al
        pc = 0x5b39ed; continue; // 5b399f: jmp 0x5b39ed
      case 0x5b39a1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b39a1: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b39a4: sub eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.eax * 2 + 0x7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b39a6: mov cx, word ptr [esp + eax*2 + 0x7a]
        R.eax = (0x1) | 0; // 5b39ab: mov eax, 1
        R.m.w16(((R.edi + R.ebp * 2 + 0x14e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b39b0: mov word ptr [edi + ebp*2 + 0x14e], cx
        R.edi = (R.pop()) | 0; // 5b39b8: pop edi
        R.esi = (R.pop()) | 0; // 5b39b9: pop esi
        R.ebp = (R.pop()) | 0; // 5b39ba: pop ebp
        R.ebx = (R.pop()) | 0; // 5b39bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 5b39bc: add esp, 0x280
        return R.ret(4); // 5b39c2: ret 0x10
      case 0x5b39c5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b39c5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b39c9: movsx ecx, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b39cc: sub ecx, eax
        R.eax = (0x1) | 0; // 5b39ce: mov eax, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.ecx * 2 + 0x7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b39d3: mov dx, word ptr [esp + ecx*2 + 0x7a]
        R.m.w16(((R.edi + R.ebp * 2 + 0x14e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5b39d8: mov word ptr [edi + ebp*2 + 0x14e], dx
        R.edi = (R.pop()) | 0; // 5b39e0: pop edi
        R.esi = (R.pop()) | 0; // 5b39e1: pop esi
        R.ebp = (R.pop()) | 0; // 5b39e2: pop ebp
        R.ebx = (R.pop()) | 0; // 5b39e3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 5b39e4: add esp, 0x280
        return R.ret(4); // 5b39ea: ret 0x10
      case 0x5b39ed:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 5b39ed: cmp dl, 2
        if (!R.zf) { pc = 0x5b3b1d; continue; } // 5b39f0: jne 0x5b3b1d
        pc = 0x5b39f6; continue;
      case 0x5b39f6:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5b39f6: lea eax, [esi + esi*4]
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 5b39f9: lea ecx, [esp + 0x7c]
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, 0x1); // 5b39fd: mov word ptr [esp + 0x50], 1
        R.m.w16(((R.esp + 0x52) | 0) >>> 0, 0x2); // 5b3a04: mov word ptr [esp + 0x52], 2
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 5b3a0b: lea eax, [esi + eax*2]
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, 0x4); // 5b3a0e: mov word ptr [esp + 0x54], 4
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5b3a15: shl eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b3a17: sub ecx, eax
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, 0x8); // 5b3a19: mov word ptr [esp + 0x56], 8
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, 0x10); // 5b3a20: mov word ptr [esp + 0x58], 0x10
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, 0x20); // 5b3a27: mov word ptr [esp + 0x5a], 0x20
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3a2e: mov dx, word ptr [ecx]
        R.ecx = (((R.esp + 0x7a) | 0)) | 0; // 5b3a31: lea ecx, [esp + 0x7a]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b3a35: sub ecx, eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5b3a37: or eax, 0xffffffff
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b3a3a: mov word ptr [esp + 0x5e], ax
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b3a3f: mov word ptr [esp + 0x42], ax
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3a44: mov si, word ptr [ecx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5b3a47: mov dword ptr [esp + 0x20], edx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, 0x40); // 5b3a4b: mov word ptr [esp + 0x5c], 0x40
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, 0x80); // 5b3a52: mov word ptr [esp + 0x38], 0x80
        R.m.w16(((R.esp + 0x3a) | 0) >>> 0, 0x100); // 5b3a59: mov word ptr [esp + 0x3a], 0x100
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, 0x200); // 5b3a60: mov word ptr [esp + 0x3c], 0x200
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, 0x400); // 5b3a67: mov word ptr [esp + 0x3e], 0x400
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, 0x800); // 5b3a6e: mov word ptr [esp + 0x40], 0x800
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3a75: xor cl, cl
        R.eax = (0x1) | 0; // 5b3a77: mov eax, 1
        pc = 0x5b3a7c; continue;
      case 0x5b3a7c:
        R.ebx = ((R.eax >>> 0)) | 0; // 5b3a7c: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) & (R.esi >>> 0), 32)) | 0; // 5b3a7e: and ebx, esi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b3a80: test bx, bx
        if (R.zf) { pc = 0x5b3a89; continue; } // 5b3a83: je 0x5b3a89
        pc = 0x5b3a85; continue;
      case 0x5b3a85:
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b3a85: mov byte ptr [esp + 0x1a], cl
        pc = 0x5b3a89; continue;
      case 0x5b3a89:
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5b3a89: and eax, edx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b3a8b: test ax, ax
        if (R.zf) { pc = 0x5b3a94; continue; } // 5b3a8e: je 0x5b3a94
        pc = 0x5b3a90; continue;
      case 0x5b3a90:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b3a90: mov byte ptr [esp + 0x12], cl
        pc = 0x5b3a94; continue;
      case 0x5b3a94:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3a94: inc cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3a96: movsx eax, cl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.eax * 2 + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3a99: mov ax, word ptr [esp + eax*2 + 0x50]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5b3a9e: cmp ax, 0xffff
        if (!R.zf) { pc = 0x5b3a7c; continue; } // 5b3aa2: jne 0x5b3a7c
        pc = 0x5b3aa4; continue;
      case 0x5b3aa4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3aa4: mov dl, byte ptr [esp + 0x1a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b3aa8: xor cl, cl
        R.eax = (0x80) | 0; // 5b3aaa: mov eax, 0x80
        pc = 0x5b3aaf; continue;
      case 0x5b3aaf:
        R.ebx = ((R.eax >>> 0)) | 0; // 5b3aaf: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) & (R.esi >>> 0), 32)) | 0; // 5b3ab1: and ebx, esi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b3ab3: test bx, bx
        if (R.zf) { pc = 0x5b3abc; continue; } // 5b3ab6: je 0x5b3abc
        pc = 0x5b3ab8; continue;
      case 0x5b3ab8:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b3ab8: mov byte ptr [esp + 0x13], cl
        pc = 0x5b3abc; continue;
      case 0x5b3abc:
        R.eax = (R.logic((R.eax >>> 0) & R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 5b3abc: and eax, dword ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b3ac0: test ax, ax
        if (R.zf) { pc = 0x5b3ac7; continue; } // 5b3ac3: je 0x5b3ac7
        pc = 0x5b3ac5; continue;
      case 0x5b3ac5:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5b3ac5: mov dl, cl
        pc = 0x5b3ac7; continue;
      case 0x5b3ac7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b3ac7: inc cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3ac9: movsx eax, cl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.eax * 2 + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3acc: mov ax, word ptr [esp + eax*2 + 0x38]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5b3ad1: cmp ax, 0xffff
        if (!R.zf) { pc = 0x5b3aaf; continue; } // 5b3ad5: jne 0x5b3aaf
        pc = 0x5b3ad7; continue;
      case 0x5b3ad7:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b3ad7: movsx ecx, byte ptr [esp + 0x13]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3adc: movsx eax, dl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b3adf: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5b3ae1: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3ae2: sub eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b3ae4: movsx edx, byte ptr [esp + 0x1a]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b3ae9: mov ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b3aeb: movsx eax, byte ptr [esp + 0x12]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3af0: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5b3af2: cdq 
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5b3af3: sar ecx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5b3af5: sub eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.ecx * 2 + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3af7: mov cx, word ptr [esp + ecx*2 + 0x38]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5b3afc: sar eax, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) | R.m.u16(((R.esp + R.eax * 2 + 0x50) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5b3afe: or cx, word ptr [esp + eax*2 + 0x50]
        R.eax = (0x1) | 0; // 5b3b03: mov eax, 1
        R.m.w16(((R.edi + R.ebp * 2 + 0x14e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b3b08: mov word ptr [edi + ebp*2 + 0x14e], cx
        R.edi = (R.pop()) | 0; // 5b3b10: pop edi
        R.esi = (R.pop()) | 0; // 5b3b11: pop esi
        R.ebp = (R.pop()) | 0; // 5b3b12: pop ebp
        R.ebx = (R.pop()) | 0; // 5b3b13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 5b3b14: add esp, 0x280
        return R.ret(4); // 5b3b1a: ret 0x10
      case 0x5b3b1d:
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 5b3b1d: lea edx, [esi + esi*4]
        R.ecx = (((R.esp + 0x7a) | 0)) | 0; // 5b3b20: lea ecx, [esp + 0x7a]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 5b3b24: lea eax, [esi + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5b3b27: shl eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b3b29: sub ecx, eax
        R.eax = (0x1) | 0; // 5b3b2b: mov eax, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3b30: mov dx, word ptr [ecx]
        R.m.w16(((R.edi + R.ebp * 2 + 0x14e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5b3b33: mov word ptr [edi + ebp*2 + 0x14e], dx
        R.edi = (R.pop()) | 0; // 5b3b3b: pop edi
        R.esi = (R.pop()) | 0; // 5b3b3c: pop esi
        R.ebp = (R.pop()) | 0; // 5b3b3d: pop ebp
        R.ebx = (R.pop()) | 0; // 5b3b3e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 5b3b3f: add esp, 0x280
        return R.ret(4); // 5b3b45: ret 0x10
      case 0x5b3b48:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 5b3b48: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 5b3b4f: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 5b3b56: push eax
        R.push((R.ecx >>> 0)); // 5b3b57: push ecx
        R.push(0x0); // 5b3b58: push 0
        R.push(0x0); // 5b3b5a: push 0
        R.push(0x9cc3dc); // 5b3b5c: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3b61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3b66: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 5b3b69: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 5b3b70: lea eax, [esp + 0x190]
        R.push(0x2cf); // 5b3b77: push 0x2cf
        R.push((R.edx >>> 0)); // 5b3b7c: push edx
        pc = 0x5b3c27; continue; // 5b3b7d: jmp 0x5b3c27
      case 0x5b3b82:
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 5b3b82: lea ecx, [esp + 0x190]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 5b3b89: lea edx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 5b3b90: push ecx
        R.push((R.edx >>> 0)); // 5b3b91: push edx
        R.push(0x0); // 5b3b92: push 0
        R.push(0x0); // 5b3b94: push 0
        R.push(0x9cc3dc); // 5b3b96: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3b9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3ba0: add esp, 0x14
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 5b3ba3: lea eax, [esp + 0x190]
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 5b3baa: lea ecx, [esp + 0x90]
        R.push(0x2c6); // 5b3bb1: push 0x2c6
        R.push((R.eax >>> 0)); // 5b3bb6: push eax
        R.push((R.ecx >>> 0)); // 5b3bb7: push ecx
        pc = 0x5b3c28; continue; // 5b3bb8: jmp 0x5b3c28
      case 0x5b3bba:
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 5b3bba: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 5b3bc1: lea eax, [esp + 0x90]
        R.push((R.edx >>> 0)); // 5b3bc8: push edx
        R.push((R.eax >>> 0)); // 5b3bc9: push eax
        R.push(0x0); // 5b3bca: push 0
        R.push(0x0); // 5b3bcc: push 0
        R.push(0x9cc3dc); // 5b3bce: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3bd3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3bd8: add esp, 0x14
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 5b3bdb: lea ecx, [esp + 0x190]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 5b3be2: lea edx, [esp + 0x90]
        R.push(0x2bd); // 5b3be9: push 0x2bd
        R.push((R.ecx >>> 0)); // 5b3bee: push ecx
        R.push((R.edx >>> 0)); // 5b3bef: push edx
        pc = 0x5b3c28; continue; // 5b3bf0: jmp 0x5b3c28
      case 0x5b3bf2:
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 5b3bf2: lea eax, [esp + 0x190]
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 5b3bf9: lea ecx, [esp + 0x90]
        R.push((R.eax >>> 0)); // 5b3c00: push eax
        R.push((R.ecx >>> 0)); // 5b3c01: push ecx
        R.push(0x0); // 5b3c02: push 0
        R.push(0x0); // 5b3c04: push 0
        R.push(0x9cc3dc); // 5b3c06: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3c0b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3c10: add esp, 0x14
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 5b3c13: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 5b3c1a: lea eax, [esp + 0x90]
        R.push(0x2b5); // 5b3c21: push 0x2b5
        R.push((R.edx >>> 0)); // 5b3c26: push edx
        pc = 0x5b3c27; continue;
      case 0x5b3c27:
        R.push((R.eax >>> 0)); // 5b3c27: push eax
        pc = 0x5b3c28; continue;
      case 0x5b3c28:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b3c28: call 0x90d130
        R.push((R.eax >>> 0)); // 5b3c2d: push eax
        R.push(0x9870e8); // 5b3c2e: push 0x9870e8
        R.push(0xae24d0); // 5b3c33: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b3c38: call 0x944c9f
        R.push(0x0); // 5b3c3d: push 0
        R.push(0xae24d0); // 5b3c3f: push 0xae24d0
        R.push(0x9870e0); // 5b3c44: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b3c49: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b3c4e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b3c51: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b3c5b: xor eax, eax
        R.edi = (R.pop()) | 0; // 5b3c5d: pop edi
        R.esi = (R.pop()) | 0; // 5b3c5e: pop esi
        R.ebp = (R.pop()) | 0; // 5b3c5f: pop ebp
        R.ebx = (R.pop()) | 0; // 5b3c60: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 5b3c61: add esp, 0x280
        return R.ret(4); // 5b3c67: ret 0x10
      default: throw new Error(`f_5b3560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
