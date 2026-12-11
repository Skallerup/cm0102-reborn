// 0x84be20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4134c0=2tc, 4ca6d0=2tc, 54c5b0=2tc, 54c8e0=2tc, 54cfb0=0t, 5acbe0=9tc, 5e8290=9, 62c080=2tc, 62c400=1tc, 6b7e50=0t, 6b7f20=4tc, 6b97a0=0t, 6b98c0=1tc, 729ff0=3c, 7757d0=5tc, 7c0d70=2tc, 8c39f0=2tc, 90d130=0, 90d2f0=3tc, 90d6b0=1tc, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 94627a=1, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84be20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84be20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x84be20:
        R.push(0xffffffff); // 84be20: push -1
        R.push(0x962624); // 84be22: push 0x962624
        R.eax = (0) | 0; // 84be27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 84be2d: push eax
        /* fs */ // 84be2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e0, 32)) | 0; // 84be35: sub esp, 0x2e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xdd7160) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84be3b: mov al, byte ptr [0xdd7160]
        R.push((R.ebx >>> 0)); // 84be40: push ebx
        R.push((R.ebp >>> 0)); // 84be41: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 84be42: mov ebx, ecx
        R.push((R.esi >>> 0)); // 84be44: push esi
        R.push((R.edi >>> 0)); // 84be45: push edi
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 84be46: test al, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 84be48: mov dword ptr [esp + 0x24], ebx
        if (!R.zf) { pc = 0x84be81; continue; } // 84be4c: jne 0x84be81
        pc = 0x84be4e; continue;
      case 0x84be4e:
        R.push(0x453c10); // 84be4e: push 0x453c10
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 84be53: mov cl, al
        R.push(0x453c30); // 84be55: push 0x453c30
        R.push(0x2); // 84be5a: push 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 84be5c: or cl, 1
        R.push(0x625); // 84be5f: push 0x625
        R.push(0xdd7287); // 84be64: push 0xdd7287
        R.m.w8(((0xdd7160) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 84be69: mov byte ptr [0xdd7160], cl
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 84be6f: call 0x9463af
        R.push(0x84c500); // 84be74: push 0x84c500
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 84be79: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84be7e: add esp, 4
        pc = 0x84be81; continue;
      case 0x84be81:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84be81: mov eax, dword ptr [ebx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 84be83: mov dword ptr [esp + 0x14], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84be8b: test eax, eax
        if (R.cLE) { pc = 0x84bf4c; continue; } // 84be8d: jle 0x84bf4c
        pc = 0x84be93; continue;
      case 0x84be93:
        R.push((R.eax >>> 0)); // 84be93: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84be94: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84be99: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 84be9c: mov edi, eax
        pc = 0x84be9e; continue;
      case 0x84be9e:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84be9e: mov ecx, dword ptr [ebx]
        R.eax = (0x1b4e81b5) | 0; // 84bea0: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 84bea5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 84bea7: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 84beaa: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 84beac: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 84beaf: add edx, eax
        R.push((R.edx >>> 0)); // 84beb1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84beb2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84beb7: mov ecx, dword ptr [ebx]
        R.esi = ((R.edi >>> 0)) | 0; // 84beb9: mov esi, edi
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bebb: sub esi, eax
        R.eax = (0x1b4e81b5) | 0; // 84bebd: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 84bec2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 84bec4: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 84bec7: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 84bec9: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 84becc: add edx, ecx
        R.push((R.edx >>> 0)); // 84bece: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84becf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84bed4: add esp, 8
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bed7: add esi, eax
        if (R.sf) { pc = 0x84be9e; continue; } // 84bed9: js 0x84be9e
        pc = 0x84bedb; continue;
      case 0x84bedb:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32); // 84bedb: cmp esi, dword ptr [ebx]
        if (!R.cL) { pc = 0x84be9e; continue; } // 84bedd: jge 0x84be9e
        pc = 0x84bedf; continue;
      case 0x84bedf:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84bedf: mov eax, dword ptr [ebx + 4]
        R.edx = ((R.edi >>> 0)) | 0; // 84bee2: mov edx, edi
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 84bee4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 84bee7: add edx, edi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 84bee9: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 84beec: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84beed: call 0x90cfc0
        R.edx = ((R.esi >>> 0)) | 0; // 84bef2: mov edx, esi
        R.ebp = ((R.eax >>> 0)) | 0; // 84bef4: mov ebp, eax
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84bef6: mov eax, dword ptr [ebx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 84bef9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 84befc: add edx, esi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 84befe: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 84bf01: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84bf02: call 0x90cfc0
        R.edx = ((R.edi >>> 0)) | 0; // 84bf07: mov edx, edi
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84bf09: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 84bf0c: shl edx, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 84bf0f: add ebp, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84bf11: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 84bf14: add edi, ebp
        R.ebp = ((R.esi >>> 0)) | 0; // 84bf16: mov ebp, esi
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 84bf18: shl ebp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 84bf1b: add eax, ebp
        R.edx = (R.m.u32(((R.ecx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 84bf1d: mov edx, dword ptr [ecx + edi*4 + 4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bf21: add esi, eax
        R.edi = (((R.ecx + R.edi * 4 + 0x4) | 0)) | 0; // 84bf23: lea edi, [ecx + edi*4 + 4]
        R.esi = (((R.esi * 4 + 0x4) | 0)) | 0; // 84bf27: lea esi, [esi*4 + 4]
        R.eax = (R.m.u32(((R.esi + R.ecx) | 0) >>> 0)) | 0; // 84bf2e: mov eax, dword ptr [esi + ecx]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 84bf31: mov dword ptr [edi], eax
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84bf33: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esi + R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 84bf36: mov dword ptr [esi + ecx], edx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bf39: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84bf3d: mov eax, dword ptr [ebx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 84bf3f: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 84bf40: cmp ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 84bf42: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x84be93; continue; } // 84bf46: jl 0x84be93
        pc = 0x84bf4c; continue;
      case 0x84bf4c:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84bf4c: mov eax, dword ptr [ebx]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84bf4e: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bf50: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 84bf52: mov dword ptr [esp + 0x2c], edi
        if (R.cLE) { pc = 0x84c4e3; continue; } // 84bf56: jle 0x84c4e3
        pc = 0x84bf5c; continue;
      case 0x84bf5c:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 84bf5c: xor esi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 84bf5e: mov dword ptr [esp + 0x18], esi
        pc = 0x84bf62; continue;
      case 0x84bf62:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 84bf62: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 84bf69: cdq 
        R.ecx = (0x7) | 0; // 84bf6a: mov ecx, 7
        R.ebp = (0x7) | 0; // 84bf6f: mov ebp, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 84bf74: idiv ecx
        R.eax = ((R.edi >>> 0)) | 0; // 84bf76: mov eax, edi
        R.ecx = ((R.edx >>> 0)) | 0; // 84bf78: mov ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 84bf7a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 84bf7b: idiv ebp
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 84bf7d: cmp ecx, edx
        if (!R.zf) { pc = 0x84c4cd; continue; } // 84bf7f: jne 0x84c4cd
        pc = 0x84bf85; continue;
      case 0x84bf85:
        R.ecx = (0xae2c90) | 0; // 84bf85: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 84bf8a: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 84bf8f: cmp al, 4
        if (R.cLE) { pc = 0x84bfa5; continue; } // 84bf91: jle 0x84bfa5
        pc = 0x84bf93; continue;
      case 0x84bf93:
        R.ecx = (0xae2c90) | 0; // 84bf93: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 84bf98: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 84bf9d: cmp al, 7
        if (R.cL) { pc = 0x84c4cd; continue; } // 84bf9f: jl 0x84c4cd
        pc = 0x84bfa5; continue;
      case 0x84bfa5:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84bfa5: mov eax, dword ptr [ebx + 4]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 84bfa8: mov byte ptr [esp + 0x12], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 84bfad: mov dword ptr [esp + 0x14], 0
        R.sub(R.m.u32(((R.eax + R.esi) | 0) >>> 0), 0x0, 32); // 84bfb5: cmp dword ptr [eax + esi], 0
        if (R.cLE) { pc = 0x84c159; continue; } // 84bfb9: jle 0x84c159
        pc = 0x84bfbf; continue;
      case 0x84bfbf:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 84bfbf: add esi, 4
        R.ebp = (((R.esp + 0xb0) | 0)) | 0; // 84bfc2: lea ebp, [esp + 0xb0]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 84bfc9: mov dword ptr [esp + 0x20], esi
        pc = 0x84bfcd; continue;
      case 0x84bfcd:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84bfcd: mov edx, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 84bfd1: lea ecx, [esp + 0xa0]
        R.push(0x2); // 84bfd8: push 2
        R.push((R.ecx >>> 0)); // 84bfda: push ecx
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 84bfdb: mov eax, dword ptr [edx + eax]
        R.ecx = (0xae2c90) | 0; // 84bfde: mov ecx, 0xae2c90
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 84bfe3: mov dword ptr [ebp], eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 84bfe6: call 0x54c8e0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84bfeb: mov edi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 84bfed: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.edi >>> 0)); // 84bff0: mov dword ptr [esp + 0x98], edi
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.edx >>> 0)); // 84bff7: mov dword ptr [esp + 0x9c], edx
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 84bffe: lea eax, [esp + 0xa8]
        R.push(0x3); // 84c005: push 3
        R.push((R.eax >>> 0)); // 84c007: push eax
        R.ecx = (0xae2c90) | 0; // 84c008: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x300) | 0) >>> 0, 0x0); // 84c00d: mov dword ptr [esp + 0x300], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 84c018: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84c01d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 84c01f: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 84c022: mov dword ptr [esp + 0x90], ecx
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 84c029: mov dword ptr [esp + 0x94], edx
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 84c030: mov esi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x92) | 0) >>> 0)) | 0; // 84c033: mov eax, dword ptr [esp + 0x92]
        R.push(0xffffffff); // 84c03a: push -1
        R.push(0xfffffffe); // 84c03c: push -2
        R.push(0xffffffff); // 84c03e: push -1
        R.push(0x0); // 84c040: push 0
        R.push((R.esi >>> 0)); // 84c042: push esi
        R.push((R.eax >>> 0)); // 84c043: push eax
        R.push((R.ecx >>> 0)); // 84c044: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xb6) | 0) >>> 0)) | 0; // 84c045: mov ecx, dword ptr [esp + 0xb6]
        R.push((R.ecx >>> 0)); // 84c04c: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 84c04d: mov ecx, dword ptr [0xae2a58]
        R.push((R.edi >>> 0)); // 84c053: push edi
        R.m.w8(((R.esp + 0x31c) | 0) >>> 0, 0x1); // 84c054: mov byte ptr [esp + 0x31c], 1
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 84c05c: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 84c061: test ax, ax
        if (!R.zf) { pc = 0x84c10f; continue; } // 84c064: jne 0x84c10f
        pc = 0x84c06a; continue;
      case 0x84c06a:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84c06a: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 84c06f: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 84c072: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 84c075: add edx, esi
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 84c077: lea ecx, [eax + esi]
        R.edi = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 84c07a: mov edi, dword ptr [ecx + edx*4 + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 84c07e: test edi, edi
        if (R.zf) { pc = 0x84c10f; continue; } // 84c080: je 0x84c10f
        pc = 0x84c086; continue;
      case 0x84c086:
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 84c086: lea edx, [esi + esi*8]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 84c089: mov byte ptr [esp + 0x13], 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 84c08e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 84c091: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 84c093: add eax, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 84c095: mov dword ptr [esp + 0x1c], 0x32
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 84c09d: lea edi, [eax + edx*4]
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 84c0a0: lea eax, [edi + 0xd7]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 84c0a6: mov dword ptr [esp + 0x28], eax
        pc = 0x84c0aa; continue;
      case 0x84c0aa:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 84c0aa: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 84c0ae: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 84c0b0: test esi, esi
        if (R.zf) { pc = 0x84c0e9; continue; } // 84c0b2: je 0x84c0e9
        pc = 0x84c0b4; continue;
      case 0x84c0b4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 84c0b4: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c0b7: test eax, eax
        if (R.zf) { pc = 0x84c0e9; continue; } // 84c0b9: je 0x84c0e9
        pc = 0x84c0bb; continue;
      case 0x84c0bb:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 84c0bb: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 84c0c1: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 84c0c2: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 84c0c7: cmp al, 2
        if (R.zf) { pc = 0x84c0e9; continue; } // 84c0c9: je 0x84c0e9
        pc = 0x84c0cb; continue;
      case 0x84c0cb:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 84c0cb: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 84c0d1: push 0
        R.push(0x0); // 84c0d3: push 0
        R.push((R.edi >>> 0)); // 84c0d5: push edi
        R.push(0xae2c90); // 84c0d6: push 0xae2c90
        R.push((R.esi >>> 0)); // 84c0db: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 84c0dc: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c0e1: test eax, eax
        if (!R.zf) { pc = 0x84c0e9; continue; } // 84c0e3: jne 0x84c0e9
        pc = 0x84c0e5; continue;
      case 0x84c0e5:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 84c0e5: inc byte ptr [esp + 0x13]
        pc = 0x84c0e9; continue;
      case 0x84c0e9:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 84c0e9: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 84c0ed: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 84c0f1: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84c0f4: dec eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 84c0f5: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 84c0f9: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x84c0aa; continue; } // 84c0fd: jne 0x84c0aa
        pc = 0x84c0ff; continue;
      case 0x84c0ff:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c0ff: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84c103: mov cl, byte ptr [esp + 0x13]
        R.eax = (((R.esp + R.edx + 0x30) | 0)) | 0; // 84c107: lea eax, [esp + edx + 0x30]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 84c10b: mov byte ptr [eax], cl
        pc = 0x84c11a; continue; // 84c10d: jmp 0x84c11a
      case 0x84c10f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c10f: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + R.edx + 0x30) | 0)) | 0; // 84c113: lea eax, [esp + edx + 0x30]
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 84c117: mov byte ptr [eax], 0xff
        pc = 0x84c11a; continue;
      case 0x84c11a:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 84c11a: cmp byte ptr [eax], 0
        if (R.cLE) { pc = 0x84c123; continue; } // 84c11d: jle 0x84c123
        pc = 0x84c11f; continue;
      case 0x84c11f:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 84c11f: inc byte ptr [esp + 0x12]
        pc = 0x84c123; continue;
      case 0x84c123:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84c123: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84c127: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c12b: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 84c12f: add eax, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 84c132: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84c136: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 84c139: inc ecx
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 84c13a: add ebp, 4
        R.esi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 84c13d: mov esi, dword ptr [eax + edx]
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0xffffffff); // 84c140: mov dword ptr [esp + 0x2f8], 0xffffffff
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 84c14b: cmp ecx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 84c14d: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x84bfcd; continue; } // 84c151: jl 0x84bfcd
        pc = 0x84c157; continue;
      case 0x84c157:
        R.esi = ((R.edx >>> 0)) | 0; // 84c157: mov esi, edx
        pc = 0x84c159; continue;
      case 0x84c159:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 84c159: mov ecx, dword ptr [ebx + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84c15c: xor eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 84c15e: mov dword ptr [esp + 0x1c], eax
        R.ebx = (R.m.u32(((R.ecx + R.esi) | 0) >>> 0)) | 0; // 84c162: mov ebx, dword ptr [ecx + esi]
        R.ecx = (((R.ebx + -0x1) | 0)) | 0; // 84c165: lea ecx, [ebx - 1]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 84c168: test ecx, ecx
        if (R.cLE) { pc = 0x84c1ca; continue; } // 84c16a: jle 0x84c1ca
        pc = 0x84c16c; continue;
      case 0x84c16c:
        R.edx = (0x1) | 0; // 84c16c: mov edx, 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 84c171: lea ecx, [esp + 0x30]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 84c175: sub edx, ecx
        R.edi = (((R.esp + 0xb0) | 0)) | 0; // 84c177: lea edi, [esp + 0xb0]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 84c17e: mov dword ptr [esp + 0x20], edx
        pc = 0x84c182; continue;
      case 0x84c182:
        R.esi = (((R.esp + R.eax + 0x30) | 0)) | 0; // 84c182: lea esi, [esp + eax + 0x30]
        R.ebp = (((R.esi + R.edx) | 0)) | 0; // 84c186: lea ebp, [esi + edx]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 84c189: cmp ebp, ebx
        if (!R.cL) { pc = 0x84c1bb; continue; } // 84c18b: jge 0x84c1bb
        pc = 0x84c18d; continue;
      case 0x84c18d:
        R.eax = (((R.edi + 0x4) | 0)) | 0; // 84c18d: lea eax, [edi + 4]
        pc = 0x84c190; continue;
      case 0x84c190:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84c190: mov cl, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.ebp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84c192: mov dl, byte ptr [esp + ebp + 0x30]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 84c196: cmp cl, dl
        if (!R.cL) { pc = 0x84c1ab; continue; } // 84c198: jge 0x84c1ab
        pc = 0x84c19a; continue;
      case 0x84c19a:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84c19a: movsx ecx, cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 84c19d: mov byte ptr [esi], dl
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84c19f: mov edx, dword ptr [eax]
        R.m.w8(((R.esp + R.ebp + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 84c1a1: mov byte ptr [esp + ebp + 0x30], cl
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 84c1a5: mov ecx, dword ptr [edi]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 84c1a7: mov dword ptr [edi], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 84c1a9: mov dword ptr [eax], ecx
        pc = 0x84c1ab; continue;
      case 0x84c1ab:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 84c1ab: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 84c1ac: add eax, 4
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 84c1af: cmp ebp, ebx
        if (R.cL) { pc = 0x84c190; continue; } // 84c1b1: jl 0x84c190
        pc = 0x84c1b3; continue;
      case 0x84c1b3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 84c1b3: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84c1b7: mov edx, dword ptr [esp + 0x20]
        pc = 0x84c1bb; continue;
      case 0x84c1bb:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84c1bb: inc eax
        R.ecx = (((R.ebx + -0x1) | 0)) | 0; // 84c1bc: lea ecx, [ebx - 1]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 84c1bf: add edi, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84c1c2: cmp eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 84c1c4: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x84c182; continue; } // 84c1c8: jl 0x84c182
        pc = 0x84c1ca; continue;
      case 0x84c1ca:
        R.edi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 84c1ca: movsx edi, byte ptr [esp + 0x12]
        R.ebx = ((R.edi >>> 0)) | 0; // 84c1cf: mov ebx, edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 84c1d1: xor ebp, ebp
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 84c1d3: imul ebx, edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 84c1d6: test ebx, ebx
        if (R.cLE) { pc = 0x84c223; continue; } // 84c1d8: jle 0x84c223
        pc = 0x84c1da; continue;
      case 0x84c1da:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x2, 8); // 84c1da: cmp byte ptr [esp + 0x12], 2
        if (R.cLE) { pc = 0x84c223; continue; } // 84c1df: jle 0x84c223
        pc = 0x84c1e1; continue;
      case 0x84c1e1:
        R.push((R.edi >>> 0)); // 84c1e1: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84c1e2: call 0x90cfc0
        R.push((R.edi >>> 0)); // 84c1e7: push edi
        R.esi = ((R.eax >>> 0)) | 0; // 84c1e8: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84c1ea: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + R.esi + 0x38) | 0) >>> 0)) << 24 >> 24)) | 0; // 84c1ef: movsx ecx, byte ptr [esp + esi + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84c1f4: mov dl, byte ptr [esp + eax + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84c1f8: add esp, 8
        R.m.w8(((R.esp + R.esi + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 84c1fb: mov byte ptr [esp + esi + 0x30], dl
        R.edx = (R.m.u32(((R.esp + R.esi * 4 + 0xb0) | 0) >>> 0)) | 0; // 84c1ff: mov edx, dword ptr [esp + esi*4 + 0xb0]
        R.m.w8(((R.esp + R.eax + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 84c206: mov byte ptr [esp + eax + 0x30], cl
        R.eax = (((R.esp + R.eax * 4 + 0xb0) | 0)) | 0; // 84c20a: lea eax, [esp + eax*4 + 0xb0]
        R.ecx = (((R.esp + R.esi * 4 + 0xb0) | 0)) | 0; // 84c211: lea ecx, [esp + esi*4 + 0xb0]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 84c218: inc ebp
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84c219: mov esi, dword ptr [eax]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 84c21b: cmp ebp, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 84c21d: mov dword ptr [ecx], esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 84c21f: mov dword ptr [eax], edx
        if (R.cL) { pc = 0x84c1da; continue; } // 84c221: jl 0x84c1da
        pc = 0x84c223; continue;
      case 0x84c223:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 84c223: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84c227: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 84c22b: mov dword ptr [esp + 0x14], 0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 84c233: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 84c236: mov eax, dword ptr [ecx + edx]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84c239: dec eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c23a: test eax, eax
        if (R.cLE) { pc = 0x84c4c1; continue; } // 84c23c: jle 0x84c4c1
        pc = 0x84c242; continue;
      case 0x84c242:
        R.edi = (((R.esp + 0xb4) | 0)) | 0; // 84c242: lea edi, [esp + 0xb4]
        pc = 0x84c249; continue;
      case 0x84c249:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c249: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + R.ecx + 0x31) | 0)) | 0; // 84c24d: lea eax, [esp + ecx + 0x31]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84c251: mov cl, byte ptr [esp + ecx + 0x30]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 84c255: test cl, cl
        if (R.cLE) { pc = 0x84c4c1; continue; } // 84c257: jle 0x84c4c1
        pc = 0x84c25d; continue;
      case 0x84c25d:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xff, 8); // 84c25d: cmp byte ptr [eax], 0xff
        if (R.cLE) { pc = 0x84c4c1; continue; } // 84c260: jle 0x84c4c1
        pc = 0x84c266; continue;
      case 0x84c266:
        for (let k = 0; k < 0x4f; k++) R.m.w8(((R.esp + 0x40 + k) | 0) >>> 0, 0); R.eax = (R.m.u32(((R.edi + -0x4) | 0) >>> 0)) | 0; // 84c266: mov eax, dword ptr [edi - 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84c269: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 84c26f: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 84c271: mov dword ptr [esp + 0x4c], eax
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 84c275: lea esi, [eax + eax*8]
        R.m.w16(((R.esp + 0x8d) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x8d) | 0) >>> 0) & 0xff00, 16)); // 84c278: and word ptr [esp + 0x8d], 0xff00
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 84c282: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84c285: add esi, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 84c287: add eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 84c289: add edx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 84c28b: xor ebx, ebx
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 84c28d: lea eax, [eax + esi*4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 84c290: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 84c294: mov dword ptr [esp + 0x5c], eax
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 84c298: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 84c29b: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 84c29e: add eax, ecx
        R.push((R.ebx >>> 0)); // 84c2a0: push ebx
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 84c2a1: or ebp, 0xffffffff
        R.push(0xfffffffe); // 84c2a4: push -2
        R.ecx = (((R.edx + R.eax * 4) | 0)) | 0; // 84c2a6: lea ecx, [edx + eax*4]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 84c2a9: lea edx, [esp + 0x48]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 84c2ad: mov dword ptr [esp + 0x68], ecx
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 84c2b1: mov ecx, dword ptr [0xde2f70]
        R.push((R.edx >>> 0)); // 84c2b7: push edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0xfffffffe); // 84c2b8: mov dword ptr [esp + 0x4c], 0xfffffffe
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 84c2c0: mov dword ptr [esp + 0x60], ebx
        R.m.w8(((R.esp + 0x8c) | 0) >>> 0, 0x1); // 84c2c4: mov byte ptr [esp + 0x8c], 1
        R.m.w8(((R.esp + 0x8d) | 0) >>> 0, 0x1); // 84c2cc: mov byte ptr [esp + 0x8d], 1
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 84c2d4: mov dword ptr [esp + 0x64], ebx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebp >>> 0)); // 84c2d8: mov dword ptr [esp + 0x50], ebp
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 84c2dc: mov byte ptr [esp + 0x88], bl
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, 0x2); // 84c2e3: mov byte ptr [esp + 0x86], 2
        R.m.w8(((R.esp + 0x8f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 84c2eb: mov byte ptr [esp + 0x8f], bl
        R.m.w8(((R.esp + 0x90) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 84c2f2: mov byte ptr [esp + 0x90], bl
        R.m.w8(((R.esp + 0x91) | 0) >>> 0, 0xff); // 84c2f9: mov byte ptr [esp + 0x91], 0xff
        R.m.w8(((R.esp + 0x92) | 0) >>> 0, 0xff); // 84c301: mov byte ptr [esp + 0x92], 0xff
        R.m.w8(((R.esp + 0x93) | 0) >>> 0, 0xff); // 84c309: mov byte ptr [esp + 0x93], 0xff
        R.m.w8(((R.esp + 0x94) | 0) >>> 0, 0xff); // 84c311: mov byte ptr [esp + 0x94], 0xff
        R.m.w8(((R.esp + 0x95) | 0) >>> 0, 0xff); // 84c319: mov byte ptr [esp + 0x95], 0xff
        R.m.w8(((R.esp + 0x96) | 0) >>> 0, 0xff); // 84c321: mov byte ptr [esp + 0x96], 0xff
        R.m.w8(((R.esp + 0x97) | 0) >>> 0, 0xff); // 84c329: mov byte ptr [esp + 0x97], 0xff
        R.m.w8(((R.esp + 0x98) | 0) >>> 0, 0xff); // 84c331: mov byte ptr [esp + 0x98], 0xff
        R.call(0x90d2f0, { n: 3, thisEcx: true, calleeClean: true }); // 84c339: call 0x90d2f0
        R.push(0xf63b); // 84c33e: push 0xf63b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 84c343: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84c348: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 84c34b: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 84c34f: cmp eax, ebx
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0x2); // 84c351: mov dword ptr [esp + 0x2f8], 2
        if (R.zf) { pc = 0x84c369; continue; } // 84c35c: je 0x84c369
        pc = 0x84c35e; continue;
      case 0x84c35e:
        R.ecx = ((R.eax >>> 0)) | 0; // 84c35e: mov ecx, eax
        R.call(0x6b7e50, { n: 0, thisEcx: true, calleeClean: false }); // 84c360: call 0x6b7e50
        R.esi = ((R.eax >>> 0)) | 0; // 84c365: mov esi, eax
        pc = 0x84c36b; continue; // 84c367: jmp 0x84c36b
      case 0x84c369:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 84c369: xor esi, esi
        pc = 0x84c36b; continue;
      case 0x84c36b:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 84c36b: cmp esi, ebx
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, (R.ebp >>> 0)); // 84c36d: mov dword ptr [esp + 0x2f8], ebp
        if (!R.zf) { pc = 0x84c3dd; continue; } // 84c374: jne 0x84c3dd
        pc = 0x84c376; continue;
      case 0x84c376:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 84c376: lea eax, [esp + 0xf0]
        R.ecx = (((R.esp + 0x1f0) | 0)) | 0; // 84c37d: lea ecx, [esp + 0x1f0]
        R.push((R.eax >>> 0)); // 84c384: push eax
        R.push((R.ecx >>> 0)); // 84c385: push ecx
        R.push((R.ebx >>> 0)); // 84c386: push ebx
        R.push((R.ebx >>> 0)); // 84c387: push ebx
        R.push(0xa8278c); // 84c388: push 0xa8278c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 84c38d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84c392: add esp, 0x14
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 84c395: lea edx, [esp + 0xf0]
        R.eax = (((R.esp + 0x1f0) | 0)) | 0; // 84c39c: lea eax, [esp + 0x1f0]
        R.push(0x15e); // 84c3a3: push 0x15e
        R.push((R.edx >>> 0)); // 84c3a8: push edx
        R.push((R.eax >>> 0)); // 84c3a9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 84c3aa: call 0x90d130
        R.push((R.eax >>> 0)); // 84c3af: push eax
        R.push(0x9870e8); // 84c3b0: push 0x9870e8
        R.push(0xae24d0); // 84c3b5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 84c3ba: call 0x944c9f
        R.push((R.ebx >>> 0)); // 84c3bf: push ebx
        R.push(0xae24d0); // 84c3c0: push 0xae24d0
        R.push(0x9870e0); // 84c3c5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 84c3ca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 84c3cf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 84c3d2: mov dword ptr [0xb67a34], ebx
        pc = 0x84c4a6; continue; // 84c3d8: jmp 0x84c4a6
      case 0x84c3dd:
        R.push((R.ebx >>> 0)); // 84c3dd: push ebx
        R.push((R.ebx >>> 0)); // 84c3de: push ebx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 84c3df: lea ecx, [esp + 0x48]
        R.push(0x1); // 84c3e3: push 1
        R.push((R.ecx >>> 0)); // 84c3e5: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 84c3e6: mov ecx, esi
        R.call(0x6b7f20, { n: 4, thisEcx: true, calleeClean: true }); // 84c3e8: call 0x6b7f20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84c3ed: test al, al
        if (R.zf) { pc = 0x84c4a6; continue; } // 84c3ef: je 0x84c4a6
        pc = 0x84c3f5; continue;
      case 0x84c3f5:
        R.push((R.ebp >>> 0)); // 84c3f5: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 84c3f6: mov ecx, esi
        R.call(0x6b98c0, { n: 1, thisEcx: true, calleeClean: true }); // 84c3f8: call 0x6b98c0
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 84c3fd: mov ecx, dword ptr [0xb6b7c0]
        R.push((R.ebx >>> 0)); // 84c403: push ebx
        R.push(0xdd7168); // 84c404: push 0xdd7168
        R.push((R.esi >>> 0)); // 84c409: push esi
        R.call(0x729ff0, { n: 3, thisEcx: false, calleeClean: true }); // 84c40a: call 0x729ff0
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 84c40f: mov ecx, dword ptr [0xb74350]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 84c415: lea edx, [esp + 0x40]
        R.push(0xdd7168); // 84c419: push 0xdd7168
        R.push((R.edx >>> 0)); // 84c41e: push edx
        R.call(0x7c0d70, { n: 2, thisEcx: true, calleeClean: true }); // 84c41f: call 0x7c0d70
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 84c424: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 84c42a: lea eax, [esp + 0x40]
        R.push(0xdd7168); // 84c42e: push 0xdd7168
        R.push((R.eax >>> 0)); // 84c433: push eax
        R.call(0x4ca6d0, { n: 2, thisEcx: true, calleeClean: true }); // 84c434: call 0x4ca6d0
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 84c439: lea ecx, [esp + 0x40]
        R.push(0xdd7168); // 84c43d: push 0xdd7168
        R.push((R.ecx >>> 0)); // 84c442: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 84c443: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c080, { n: 2, thisEcx: true, calleeClean: true }); // 84c449: call 0x62c080
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 84c44e: mov ecx, dword ptr [0xad9c60]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 84c454: lea edx, [esp + 0x40]
        R.push(0xdd7168); // 84c458: push 0xdd7168
        R.push((R.edx >>> 0)); // 84c45d: push edx
        R.call(0x4134c0, { n: 2, thisEcx: true, calleeClean: true }); // 84c45e: call 0x4134c0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 84c463: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 84c469: lea eax, [esp + 0x40]
        R.push(0xdd7168); // 84c46d: push 0xdd7168
        R.push((R.eax >>> 0)); // 84c472: push eax
        R.call(0x8c39f0, { n: 2, thisEcx: true, calleeClean: true }); // 84c473: call 0x8c39f0
        R.ecx = ((R.esi >>> 0)) | 0; // 84c478: mov ecx, esi
        R.call(0x6b97a0, { n: 0, thisEcx: true, calleeClean: false }); // 84c47a: call 0x6b97a0
        R.push((R.esi >>> 0)); // 84c47f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 84c480: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84c485: add esp, 4
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 84c488: lea ecx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 84c48c: push ecx
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 84c48d: mov ecx, dword ptr [0xde2f70]
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 84c493: call 0x90d6b0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c498: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 84c49c: add ecx, 2
        R.edi = (R.add((R.edi >>> 0), 0x8, 32)) | 0; // 84c49f: add edi, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 84c4a2: mov dword ptr [esp + 0x14], ecx
        pc = 0x84c4a6; continue;
      case 0x84c4a6:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 84c4a6: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84c4aa: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 84c4ae: mov eax, dword ptr [edx + 4]
        R.edx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 84c4b1: mov edx, dword ptr [eax + ecx]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c4b4: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 84c4b8: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 84c4b9: cmp eax, edx
        if (R.cL) { pc = 0x84c249; continue; } // 84c4bb: jl 0x84c249
        pc = 0x84c4c1; continue;
      case 0x84c4c1:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c4c1: mov edi, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 84c4c5: mov ebx, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84c4c9: mov esi, dword ptr [esp + 0x18]
        pc = 0x84c4cd; continue;
      case 0x84c4cd:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84c4cd: mov eax, dword ptr [ebx]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 84c4cf: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x44, 32)) | 0; // 84c4d0: add esi, 0x44
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 84c4d3: cmp edi, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 84c4d5: mov dword ptr [esp + 0x2c], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 84c4d9: mov dword ptr [esp + 0x18], esi
        if (R.cL) { pc = 0x84bf62; continue; } // 84c4dd: jl 0x84bf62
        pc = 0x84c4e3; continue;
      case 0x84c4e3:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 84c4e3: mov ecx, dword ptr [esp + 0x2f0]
        R.edi = (R.pop()) | 0; // 84c4ea: pop edi
        R.esi = (R.pop()) | 0; // 84c4eb: pop esi
        R.ebp = (R.pop()) | 0; // 84c4ec: pop ebp
        R.ebx = (R.pop()) | 0; // 84c4ed: pop ebx
        /* fs */ // 84c4ee: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2ec, 32)) | 0; // 84c4f5: add esp, 0x2ec
        return R.ret(0); // 84c4fb: ret 
      default: throw new Error(`f_84be20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
