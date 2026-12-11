// 0x5cbb00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 456740=2tc, 456770=2tc, 54a110=0t, 54c770=2tc, 5cbdd0=1tc, 5cbdf0=2tc, 68d080=0t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cbb00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cbb00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cbb00:
        R.push(0xffffffff); // 5cbb00: push -1
        R.push(0x95a3a0); // 5cbb02: push 0x95a3a0
        R.eax = (0) | 0; // 5cbb07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5cbb0d: push eax
        /* fs */ // 5cbb0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 5cbb15: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 5cbb18: push ebx
        R.push((R.ebp >>> 0)); // 5cbb19: push ebp
        R.push((R.esi >>> 0)); // 5cbb1a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5cbb1b: mov esi, ecx
        R.push((R.edi >>> 0)); // 5cbb1d: push edi
        R.ecx = (((R.esp + 0x27) | 0)) | 0; // 5cbb1e: lea ecx, [esp + 0x27]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5cbb22: call 0x54a110
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5cbb27: lea eax, [esp + 0x1c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5cbb2b: xor ebp, ebp
        R.push(0xc); // 5cbb2d: push 0xc
        R.push((R.eax >>> 0)); // 5cbb2f: push eax
        R.ecx = (0xae2c90) | 0; // 5cbb30: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebp >>> 0)); // 5cbb35: mov dword ptr [esp + 0x48], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5cbb39: mov dword ptr [esp + 0x18], ebp
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5cbb3d: call 0x54c770
        R.sub(R.m.u16(((0xae2c90) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5cbb42: cmp word ptr [0xae2c90], bp
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 5cbb49: mov byte ptr [esp + 0x40], 1
        if (!R.zf) { pc = 0x5cbc52; continue; } // 5cbb4e: jne 0x5cbc52
        pc = 0x5cbb54; continue;
      case 0x5cbb54:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5cbb54: mov eax, dword ptr [0xae2350]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5cbb59: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cbb5b: cmp eax, ebp
        if (R.cLE) { pc = 0x5cbb7b; continue; } // 5cbb5d: jle 0x5cbb7b
        pc = 0x5cbb5f; continue;
      case 0x5cbb5f:
        R.ecx = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5cbb5f: mov ecx, dword ptr [esi + 0x34f6]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 5cbb65: mov ecx, dword ptr [ecx + edi*4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5cbb68: cmp ecx, ebp
        if (R.zf) { pc = 0x5cbb71; continue; } // 5cbb6a: je 0x5cbb71
        pc = 0x5cbb6c; continue;
      case 0x5cbb6c:
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 5cbb6c: call 0x68d080
        pc = 0x5cbb71; continue;
      case 0x5cbb71:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5cbb71: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5cbb76: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cbb77: cmp edi, eax
        if (R.cL) { pc = 0x5cbb5f; continue; } // 5cbb79: jl 0x5cbb5f
        pc = 0x5cbb7b; continue;
      case 0x5cbb7b:
        R.edx = (R.m.u32(((R.esi + 0x34fe) | 0) >>> 0)) | 0; // 5cbb7b: mov edx, dword ptr [esi + 0x34fe]
        R.eax = (R.m.u32(((R.esi + 0x34fa) | 0) >>> 0)) | 0; // 5cbb81: mov eax, dword ptr [esi + 0x34fa]
        R.push(0x5cc5f0); // 5cbb87: push 0x5cc5f0
        R.push(0x4); // 5cbb8c: push 4
        R.push((R.edx >>> 0)); // 5cbb8e: push edx
        R.push((R.eax >>> 0)); // 5cbb8f: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5cbb90: call 0x945333
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbb95: mov cx, word ptr [0xae2c92]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5cbb9c: add esp, 0x10
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5cbb9f: mov word ptr [esp + 0x14], cx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cbba4: mov ebx, dword ptr [esp + 0x14]
        R.edx = ((R.ebx >>> 0)) | 0; // 5cbba8: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5cbbaa: and edx, 0xffff
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 5cbbb0: sub edx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 5cbbb3: and edx, 0x80000003
        if (!R.sf) { pc = 0x5cbbc0; continue; } // 5cbbb9: jns 0x5cbbc0
        pc = 0x5cbbbb; continue;
      case 0x5cbbbb:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5cbbbb: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 5cbbbc: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5cbbbf: inc edx
        pc = 0x5cbbc0; continue;
      case 0x5cbbc0:
        if (R.zf) { pc = 0x5cbbdb; continue; } // 5cbbc0: je 0x5cbbdb
        pc = 0x5cbbc2; continue;
      case 0x5cbbc2:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5cbbc2: inc ebx
        R.eax = ((R.ebx >>> 0)) | 0; // 5cbbc3: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5cbbc5: and eax, 0xffff
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 5cbbca: sub eax, 2
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 5cbbcd: and eax, 0x80000003
        if (!R.sf) { pc = 0x5cbbd9; continue; } // 5cbbd2: jns 0x5cbbd9
        pc = 0x5cbbd4; continue;
      case 0x5cbbd4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5cbbd4: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 5cbbd5: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cbbd8: inc eax
        pc = 0x5cbbd9; continue;
      case 0x5cbbd9:
        if (!R.zf) { pc = 0x5cbbc2; continue; } // 5cbbd9: jne 0x5cbbc2
        pc = 0x5cbbdb; continue;
      case 0x5cbbdb:
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbbdb: mov eax, dword ptr [esi + 0x34f0]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5cbbe1: mov dword ptr [esp + 0x14], ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cbbe5: cmp eax, ebp
        if (R.cLE) { pc = 0x5cbc35; continue; } // 5cbbe7: jle 0x5cbc35
        pc = 0x5cbbe9; continue;
      case 0x5cbbe9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5cbbe9: xor edi, edi
        pc = 0x5cbbeb; continue;
      case 0x5cbbeb:
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cbbeb: mov ecx, dword ptr [esi + 0x34ec]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5cbbf1: xor edx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5cbbf3: add ecx, edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbbf5: mov dx, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cbbfc: movsx ax, byte ptr [ecx + 0xb]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5cbc01: add eax, ebx
        R.ebp = ((R.eax >>> 0)) | 0; // 5cbc03: mov ebp, eax
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffff, 32)) | 0; // 5cbc05: and ebp, 0xffff
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 5cbc0b: sub ebp, edx
        R.sub((R.ebp >>> 0), 0x3, 32); // 5cbc0d: cmp ebp, 3
        if (R.cLE) { pc = 0x5cbc17; continue; } // 5cbc10: jle 0x5cbc17
        pc = 0x5cbc12; continue;
      case 0x5cbc12:
        R.eax = (R.add((R.eax >>> 0), 0xfffc, 32)) | 0; // 5cbc12: add eax, 0xfffc
        pc = 0x5cbc17; continue;
      case 0x5cbc17:
        R.push((R.eax >>> 0)); // 5cbc17: push eax
        R.call(0x5cbdd0, { n: 1, thisEcx: true, calleeClean: true }); // 5cbc18: call 0x5cbdd0
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cbc1d: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbc21: mov ecx, dword ptr [esi + 0x34f0]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cbc27: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 5cbc28: add edi, 0x14
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5cbc2b: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5cbc2d: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x5cbbeb; continue; } // 5cbc31: jl 0x5cbbeb
        pc = 0x5cbc33; continue;
      case 0x5cbc33:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5cbc33: xor ebp, ebp
        pc = 0x5cbc35; continue;
      case 0x5cbc35:
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbc35: mov eax, dword ptr [esi + 0x34f0]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cbc3b: mov ecx, dword ptr [esi + 0x34ec]
        R.push(0x5cc610); // 5cbc41: push 0x5cc610
        R.push(0x14); // 5cbc46: push 0x14
        R.push((R.eax >>> 0)); // 5cbc48: push eax
        R.push((R.ecx >>> 0)); // 5cbc49: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5cbc4a: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5cbc4f: add esp, 0x10
        pc = 0x5cbc52; continue;
      case 0x5cbc52:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 5cbc52: mov eax, dword ptr [0xdd6ec8]
        R.edx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 5cbc57: mov edx, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5cbc5d: mov dword ptr [esp + 0x14], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbc61: mov cx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5cbc66: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbc6a: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5cbc6f: cmp cx, dx
        if (!R.cBE) { pc = 0x5cbdb0; continue; } // 5cbc72: ja 0x5cbdb0
        pc = 0x5cbc78; continue;
      case 0x5cbc78:
        if (R.cf) { pc = 0x5cbc8e; continue; } // 5cbc78: jb 0x5cbc8e
        pc = 0x5cbc7a; continue;
      case 0x5cbc7a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5cbc7a: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 5cbc7c: cmp ax, word ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5cbc81: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5cbc84: mov eax, ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5cbc86: cmp eax, ebp
        if (!R.zf) { pc = 0x5cbdb0; continue; } // 5cbc88: jne 0x5cbdb0
        pc = 0x5cbc8e; continue;
      case 0x5cbc8e:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cbc8e: movsx eax, word ptr [0xae2c90]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5cbc95: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x34f4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbc97: mov dx, word ptr [esi + 0x34f4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cbc9e: cmp edx, eax
        if (R.zf) { pc = 0x5cbdb0; continue; } // 5cbca0: je 0x5cbdb0
        pc = 0x5cbca6; continue;
      case 0x5cbca6:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5cbca6: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5cbcaa: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 5cbcae: push ecx
        R.push((R.edx >>> 0)); // 5cbcaf: push edx
        R.ecx = (((R.esp + 0x2f) | 0)) | 0; // 5cbcb0: lea ecx, [esp + 0x2f]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5cbcb4: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbcb9: mov eax, dword ptr [esi + 0x34f0]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cbcbf: mov ecx, dword ptr [esi + 0x34ec]
        R.push(0x5cc610); // 5cbcc5: push 0x5cc610
        R.push(0x14); // 5cbcca: push 0x14
        R.push((R.eax >>> 0)); // 5cbccc: push eax
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5cbccd: lea edx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 5cbcd1: push ecx
        R.push((R.edx >>> 0)); // 5cbcd2: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5cbcd3: call 0x946464
        R.edi = ((R.eax >>> 0)) | 0; // 5cbcd8: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cbcda: add esp, 0x14
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5cbcdd: cmp edi, ebp
        if (R.zf) { pc = 0x5cbdb0; continue; } // 5cbcdf: je 0x5cbdb0
        pc = 0x5cbce5; continue;
      case 0x5cbce5:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x34ec) | 0) >>> 0), 32); // 5cbce5: cmp edi, dword ptr [esi + 0x34ec]
        if (R.cBE) { pc = 0x5cbd2c; continue; } // 5cbceb: jbe 0x5cbd2c
        pc = 0x5cbced; continue;
      case 0x5cbced:
        R.ebx = (((R.edi + 0x3) | 0)) | 0; // 5cbced: lea ebx, [edi + 3]
        pc = 0x5cbcf0; continue;
      case 0x5cbcf0:
        R.eax = (R.m.u32(((R.ebx + -0x10) | 0) >>> 0)) | 0; // 5cbcf0: mov eax, dword ptr [ebx - 0x10]
        R.ecx = (R.m.u32(((R.ebx + -0x14) | 0) >>> 0)) | 0; // 5cbcf3: mov ecx, dword ptr [ebx - 0x14]
        R.ebx = (R.sub((R.ebx >>> 0), 0x14, 32)) | 0; // 5cbcf6: sub ebx, 0x14
        R.push((R.eax >>> 0)); // 5cbcf9: push eax
        R.push((R.ecx >>> 0)); // 5cbcfa: push ecx
        R.ecx = (((R.esp + 0x2f) | 0)) | 0; // 5cbcfb: lea ecx, [esp + 0x2f]
        R.edi = (R.sub((R.edi >>> 0), 0x14, 32)) | 0; // 5cbcff: sub edi, 0x14
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 5cbd02: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cbd07: test eax, eax
        if (!R.zf) { pc = 0x5cbd29; continue; } // 5cbd09: jne 0x5cbd29
        pc = 0x5cbd0b; continue;
      case 0x5cbd0b:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5cbd0b: mov edx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cbd0e: mov eax, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 5cbd10: push edx
        R.push((R.eax >>> 0)); // 5cbd11: push eax
        R.ecx = (((R.esp + 0x2f) | 0)) | 0; // 5cbd12: lea ecx, [esp + 0x2f]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 5cbd16: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cbd1b: test eax, eax
        if (!R.zf) { pc = 0x5cbd29; continue; } // 5cbd1d: jne 0x5cbd29
        pc = 0x5cbd1f; continue;
      case 0x5cbd1f:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x34ec) | 0) >>> 0), 32); // 5cbd1f: cmp edi, dword ptr [esi + 0x34ec]
        if (R.cBE) { pc = 0x5cbd2c; continue; } // 5cbd25: jbe 0x5cbd2c
        pc = 0x5cbd27; continue;
      case 0x5cbd27:
        pc = 0x5cbcf0; continue; // 5cbd27: jmp 0x5cbcf0
      case 0x5cbd29:
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 5cbd29: add edi, 0x14
        pc = 0x5cbd2c; continue;
      case 0x5cbd2c:
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbd2c: mov eax, dword ptr [esi + 0x34f0]
        R.edx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cbd32: mov edx, dword ptr [esi + 0x34ec]
        R.ebp = ((R.edi >>> 0)) | 0; // 5cbd38: mov ebp, edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5cbd3a: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4 + -0x14) | 0)) | 0; // 5cbd3d: lea eax, [edx + ecx*4 - 0x14]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cbd41: cmp edi, eax
        if (!R.cBE) { pc = 0x5cbd96; continue; } // 5cbd43: ja 0x5cbd96
        pc = 0x5cbd45; continue;
      case 0x5cbd45:
        R.ebx = (((R.edi + 0x3) | 0)) | 0; // 5cbd45: lea ebx, [edi + 3]
        pc = 0x5cbd48; continue;
      case 0x5cbd48:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5cbd48: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cbd4b: mov edx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 5cbd4d: push ecx
        R.push((R.edx >>> 0)); // 5cbd4e: push edx
        R.ecx = (((R.esp + 0x2f) | 0)) | 0; // 5cbd4f: lea ecx, [esp + 0x2f]
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 5cbd53: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cbd58: test eax, eax
        if (!R.zf) { pc = 0x5cbd96; continue; } // 5cbd5a: jne 0x5cbd96
        pc = 0x5cbd5c; continue;
      case 0x5cbd5c:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5cbd5c: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5cbd5f: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 5cbd61: push eax
        R.push((R.ecx >>> 0)); // 5cbd62: push ecx
        R.ecx = (((R.esp + 0x2f) | 0)) | 0; // 5cbd63: lea ecx, [esp + 0x2f]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 5cbd67: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cbd6c: test eax, eax
        if (!R.zf) { pc = 0x5cbd96; continue; } // 5cbd6e: jne 0x5cbd96
        pc = 0x5cbd70; continue;
      case 0x5cbd70:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cbd70: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 5cbd74: add edi, 0x14
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cbd77: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x14, 32)) | 0; // 5cbd78: add ebx, 0x14
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cbd7b: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cbd7f: mov eax, dword ptr [esi + 0x34f0]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5cbd85: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cbd88: mov eax, dword ptr [esi + 0x34ec]
        R.ecx = (((R.eax + R.edx * 4 + -0x14) | 0)) | 0; // 5cbd8e: lea ecx, [eax + edx*4 - 0x14]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5cbd92: cmp edi, ecx
        if (R.cBE) { pc = 0x5cbd48; continue; } // 5cbd94: jbe 0x5cbd48
        pc = 0x5cbd96; continue;
      case 0x5cbd96:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cbd96: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 5cbd9a: mov ecx, esi
        R.push((R.edx >>> 0)); // 5cbd9c: push edx
        R.push((R.ebp >>> 0)); // 5cbd9d: push ebp
        R.call(0x5cbdf0, { n: 2, thisEcx: true, calleeClean: true }); // 5cbd9e: call 0x5cbdf0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cbda3: mov ax, word ptr [0xae2c90]
        R.m.w16(((R.esi + 0x34f4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5cbda9: mov word ptr [esi + 0x34f4], ax
        pc = 0x5cbdb0; continue;
      case 0x5cbdb0:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5cbdb0: mov ecx, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 5cbdb4: pop edi
        R.esi = (R.pop()) | 0; // 5cbdb5: pop esi
        R.ebp = (R.pop()) | 0; // 5cbdb6: pop ebp
        R.ebx = (R.pop()) | 0; // 5cbdb7: pop ebx
        /* fs */ // 5cbdb8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 5cbdbf: add esp, 0x34
        return R.ret(0); // 5cbdc2: ret 
      default: throw new Error(`f_5cbb00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
