// 0x6dbc50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 48f150=1tc, 4a4850=1tc, 4b02e0=2, 4b0700=1, 4cf5a0=1tc, 4cf6d0=1tc, 53b900=1, 53c590=3, 540a50=3, 549ef0=2tc, 54a110=0t, 54c5b0=2tc, 55d270=4tc, 5a8f60=0, 5acbe0=9tc, 5b2ae0=2tc, 5b50d0=1tc, 5b5270=1tc, 5b57c0=1tc, 5cc7d0=0, 5e8290=9, 5fd210=1c, 5fea50=2c, 600a50=5, 62c400=1tc, 68d020=0t, 68d040=0t, 68d1b0=0t, 6ddab0=0t, 6df460=0t, 6e0230=4tc, 6e0d00=3c, 6e1940=2tc, 6e2000=15, 6e8910=0, 7757d0=5tc, 8968f0=3tc, 896a90=4tc, 896c60=4tc, 896fe0=4tc, 8972c0=3tc, 897760=3tc, 8c7560=3tc, 8cf5e0=2tc, 8cf880=6c, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6dbc50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6dbc50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6dbc50:
        R.push(0xffffffff); // 6dbc50: push -1
        R.push(0x95d452); // 6dbc52: push 0x95d452
        R.eax = (0) | 0; // 6dbc57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6dbc5d: push eax
        /* fs */ // 6dbc5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x73c, 32)) | 0; // 6dbc65: sub esp, 0x73c
        R.push((R.ebx >>> 0)); // 6dbc6b: push ebx
        R.push((R.ebp >>> 0)); // 6dbc6c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6dbc6d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6dbc6f: push esi
        R.push((R.edi >>> 0)); // 6dbc70: push edi
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 6dbc71: lea ecx, [esp + 0x80]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6dbc78: xor esi, esi
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, 0x0); // 6dbc7a: mov byte ptr [esp + 0x2f], 0
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, 0x0); // 6dbc7f: mov byte ptr [esp + 0x37], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 6dbc84: call 0x68d020
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 6dbc89: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x754) | 0) >>> 0, (R.esi >>> 0)); // 6dbc8d: mov dword ptr [esp + 0x754], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6dbc94: mov dword ptr [esp + 0x20], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 6dbc98: call 0x54a110
        R.eax = (((R.esp + 0xac) | 0)) | 0; // 6dbc9d: lea eax, [esp + 0xac]
        R.push(0x2); // 6dbca4: push 2
        R.push((R.eax >>> 0)); // 6dbca6: push eax
        R.ecx = (0xae2c90) | 0; // 6dbca7: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x75c) | 0) >>> 0, 0x1); // 6dbcac: mov byte ptr [esp + 0x75c], 1
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dbcb4: call 0x54c5b0
        R.eax = (R.m.u32(((R.esp + 0x75c) | 0) >>> 0)) | 0; // 6dbcb9: mov eax, dword ptr [esp + 0x75c]
        R.m.w8(((R.esp + 0x754) | 0) >>> 0, 0x2); // 6dbcc0: mov byte ptr [esp + 0x754], 2
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6dbcc8: cmp eax, esi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x0); // 6dbcca: mov byte ptr [esp + 0x30], 0
        R.m.w8(((R.esp + 0x2e) | 0) >>> 0, 0x0); // 6dbccf: mov byte ptr [esp + 0x2e], 0
        if (!R.zf) { pc = 0x6dbd49; continue; } // 6dbcd4: jne 0x6dbd49
        pc = 0x6dbcd6; continue;
      case 0x6dbcd6:
        R.ecx = (((R.esp + 0x36c) | 0)) | 0; // 6dbcd6: lea ecx, [esp + 0x36c]
        R.edx = (((R.esp + 0x46c) | 0)) | 0; // 6dbcdd: lea edx, [esp + 0x46c]
        R.push((R.ecx >>> 0)); // 6dbce4: push ecx
        R.push((R.edx >>> 0)); // 6dbce5: push edx
        R.push((R.esi >>> 0)); // 6dbce6: push esi
        R.push((R.esi >>> 0)); // 6dbce7: push esi
        R.push(0xa15da4); // 6dbce8: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dbced: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dbcf2: add esp, 0x14
        R.eax = (((R.esp + 0x36c) | 0)) | 0; // 6dbcf5: lea eax, [esp + 0x36c]
        R.ecx = (((R.esp + 0x46c) | 0)) | 0; // 6dbcfc: lea ecx, [esp + 0x46c]
        R.push(0x174); // 6dbd03: push 0x174
        R.push((R.eax >>> 0)); // 6dbd08: push eax
        R.push((R.ecx >>> 0)); // 6dbd09: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dbd0a: call 0x90d130
        R.push((R.eax >>> 0)); // 6dbd0f: push eax
        R.push(0x9870e8); // 6dbd10: push 0x9870e8
        R.push(0xae24d0); // 6dbd15: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dbd1a: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dbd1f: push esi
        R.push(0xae24d0); // 6dbd20: push 0xae24d0
        R.push(0x9870e0); // 6dbd25: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dbd2a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dbd2f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dbd32: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dbd38: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dbd3d: call 0x5a8f60
        R.push(0xffffffff); // 6dbd42: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dbd44: call 0x945934
        pc = 0x6dbd49; continue;
      case 0x6dbd49:
        R.ecx = (0x19) | 0; // 6dbd49: mov ecx, 0x19
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dbd4e: xor eax, eax
        R.edi = (((R.esp + 0xe8) | 0)) | 0; // 6dbd50: lea edi, [esp + 0xe8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6dbd57: xor edx, edx
        R.str('rep stosd'); // 6dbd59: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 6dbd5b: mov ecx, 0x32
        R.edi = (((R.esp + 0x14c) | 0)) | 0; // 6dbd60: lea edi, [esp + 0x14c]
        R.str('rep stosd'); // 6dbd67: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dbd69: mov eax, dword ptr [ebp + 0x12]
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbd6c: mov ecx, dword ptr [ebp + 0x2f]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.edx >>> 0)); // 6dbd6f: mov dword ptr [esp + 0x90], edx
        R.push(0x1); // 6dbd76: push 1
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6dbd78: mov eax, dword ptr [eax + 0x4792]
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.edx >>> 0)); // 6dbd7e: mov dword ptr [esp + 0x98], edx
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.edx >>> 0)); // 6dbd85: mov dword ptr [esp + 0x9c], edx
        R.push((R.esi >>> 0)); // 6dbd8c: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbd8d: mov al, byte ptr [eax + 0x4d]
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.edx >>> 0)); // 6dbd90: mov dword ptr [esp + 0xa4], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6dbd97: and al, 0xf
        R.push((R.ecx >>> 0)); // 6dbd99: push ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6dbd9a: add al, 0xb
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.edx >>> 0)); // 6dbd9c: mov dword ptr [esp + 0xac], edx
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dbda3: mov byte ptr [esp + 0x1f], al
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 6dbda7: call 0x53c590
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbdac: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbdae: mov al, byte ptr [ebp + 0x19]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6dbdb1: add esp, 0xc
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dbdb4: mov byte ptr [esp + 0x12], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dbdb8: test al, al
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x0); // 6dbdba: mov byte ptr [ebp + 0x16], 0
        if (!R.zf) { pc = 0x6dc59f; continue; } // 6dbdbe: jne 0x6dc59f
        pc = 0x6dbdc4; continue;
      case 0x6dbdc4:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbdc4: mov eax, dword ptr [ebp + 0x2f]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1770, 16); // 6dbdc7: cmp word ptr [eax + 0x80], 0x1770
        if (R.cL) { pc = 0x6dc59f; continue; } // 6dbdd0: jl 0x6dc59f
        pc = 0x6dbdd6; continue;
      case 0x6dbdd6:
        R.edx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dbdd6: mov edx, dword ptr [ebp + 0x37]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0xfffffffe, 32); // 6dbdd9: cmp dword ptr [edx], -2
        if (R.zf) { pc = 0x6dc59f; continue; } // 6dbddc: je 0x6dc59f
        pc = 0x6dbde2; continue;
      case 0x6dbde2:
        R.push((R.esi >>> 0)); // 6dbde2: push esi
        R.push((R.esi >>> 0)); // 6dbde3: push esi
        R.push(0x1); // 6dbde4: push 1
        R.push((R.esi >>> 0)); // 6dbde6: push esi
        R.push((R.eax >>> 0)); // 6dbde7: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dbde8: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dbded: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbdf0: test eax, eax
        if (!R.zf) { pc = 0x6dc59f; continue; } // 6dbdf2: jne 0x6dc59f
        pc = 0x6dbdf8; continue;
      case 0x6dbdf8:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbdf8: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dbdfb: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dbdfc: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dbe01: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbe04: test eax, eax
        if (!R.zf) { pc = 0x6dc59f; continue; } // 6dbe06: jne 0x6dc59f
        pc = 0x6dbe0c; continue;
      case 0x6dbe0c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 6dbe0c: cmp bl, 0x1e
        if (R.cLE) { pc = 0x6dc59f; continue; } // 6dbe0f: jle 0x6dc59f
        pc = 0x6dbe15; continue;
      case 0x6dbe15:
        R.ecx = (((R.esp + 0xa4) | 0)) | 0; // 6dbe15: lea ecx, [esp + 0xa4]
        R.push(0x1); // 6dbe1c: push 1
        R.push((R.ecx >>> 0)); // 6dbe1e: push ecx
        R.ecx = (0xae2c90) | 0; // 6dbe1f: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dbe24: call 0x54c5b0
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 6dbe29: lea edx, [esp + 0x40]
        R.push(0x7); // 6dbe2d: push 7
        R.push((R.edx >>> 0)); // 6dbe2f: push edx
        R.ecx = (0xae2c90) | 0; // 6dbe30: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x75c) | 0) >>> 0, 0x3); // 6dbe35: mov byte ptr [esp + 0x75c], 3
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dbe3d: call 0x54c5b0
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbe42: mov ecx, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dbe45: push 1
        R.push(0xfffffffe); // 6dbe47: push -2
        R.eax = (((R.esp + 0x88) | 0)) | 0; // 6dbe49: lea eax, [esp + 0x88]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6dbe50: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6dbe52: mov ecx, dword ptr [esp + 0x48]
        R.push(0xffffffff); // 6dbe56: push -1
        R.push((R.eax >>> 0)); // 6dbe58: push eax
        R.eax = (R.m.u32(((R.esp + 0x52) | 0) >>> 0)) | 0; // 6dbe59: mov eax, dword ptr [esp + 0x52]
        R.push((R.edx >>> 0)); // 6dbe5d: push edx
        R.edx = (R.m.u32(((R.esp + 0xba) | 0) >>> 0)) | 0; // 6dbe5e: mov edx, dword ptr [esp + 0xba]
        R.push((R.eax >>> 0)); // 6dbe65: push eax
        R.eax = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 6dbe66: mov eax, dword ptr [esp + 0xbc]
        R.push((R.ecx >>> 0)); // 6dbe6d: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6dbe6e: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 6dbe74: push edx
        R.push((R.eax >>> 0)); // 6dbe75: push eax
        R.m.w8(((R.esp + 0x778) | 0) >>> 0, 0x4); // 6dbe76: mov byte ptr [esp + 0x778], 4
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 6dbe7e: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6dbe83: test ax, ax
        if (R.zf) { pc = 0x6dc597; continue; } // 6dbe86: je 0x6dc597
        pc = 0x6dbe8c; continue;
      case 0x6dbe8c:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dbe8c: mov ecx, dword ptr [ebp + 0x37]
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 6dbe8f: mov edx, dword ptr [0x9cf6f8]
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6dbe95: mov eax, dword ptr [ecx + 0x14]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dbe98: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6dbe9a: cmp esi, edx
        if (!R.zf) { pc = 0x6dbee9; continue; } // 6dbe9c: jne 0x6dbee9
        pc = 0x6dbe9e; continue;
      case 0x6dbe9e:
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 6dbe9e: mov eax, dword ptr [0x9cf6f0]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6dbea3: mov edx, dword ptr [0xae23d0]
        R.edi = (R.m.u32(((R.esp + 0x75c) | 0) >>> 0)) | 0; // 6dbea9: mov edi, dword ptr [esp + 0x75c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6dbeb0: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6dbeb3: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6dbeb6: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dbeb9: sub ecx, eax
        R.eax = (((R.m.u16(((R.ecx + R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dbebb: movsx eax, word ptr [ecx + edx + 0x69]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dbec0: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 6dbec3: lea eax, [eax + ecx*4]
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dbec6: movsx ecx, word ptr [edi + 0x80]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6dbecd: lea esi, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dbed0: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dbed5: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6dbed7: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6dbed9: add edx, esi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6dbedb: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dbede: add eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6dbee0: mov dword ptr [esp + 0x14], eax
        pc = 0x6dbfa3; continue; // 6dbee4: jmp 0x6dbfa3
      case 0x6dbee9:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dbee9: movsx eax, word ptr [eax + 0x69]
        R.edi = (R.m.u32(((R.esp + 0x75c) | 0) >>> 0)) | 0; // 6dbeed: mov edi, dword ptr [esp + 0x75c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dbef4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6dbef7: lea eax, [eax + edx*4]
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dbefa: movsx edx, word ptr [edi + 0x80]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dbf01: lea ebx, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dbf04: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dbf09: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 6dbf0b: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6dbf0d: add edx, ebx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6dbf0f: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dbf12: add eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6dbf14: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbf18: mov al, byte ptr [ecx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6dbf1b: cmp al, 8
        if (!R.zf) { pc = 0x6dbf91; continue; } // 6dbf1d: jne 0x6dbf91
        pc = 0x6dbf1f; continue;
      case 0x6dbf1f:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x1, 8); // 6dbf1f: cmp byte ptr [ebp + 0x18], 1
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf23: je 0x6dbf9f
        pc = 0x6dbf25; continue;
      case 0x6dbf25:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dbf25: mov ax, word ptr [ecx + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6dbf29: cmp ax, 0x78
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf2d: je 0x6dbf9f
        pc = 0x6dbf2f; continue;
      case 0x6dbf2f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x79, 16); // 6dbf2f: cmp ax, 0x79
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf33: je 0x6dbf9f
        pc = 0x6dbf35; continue;
      case 0x6dbf35:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7a, 16); // 6dbf35: cmp ax, 0x7a
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf39: je 0x6dbf9f
        pc = 0x6dbf3b; continue;
      case 0x6dbf3b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7b, 16); // 6dbf3b: cmp ax, 0x7b
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf3f: je 0x6dbf9f
        pc = 0x6dbf41; continue;
      case 0x6dbf41:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 6dbf41: cmp ax, 0x7c
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf45: je 0x6dbf9f
        pc = 0x6dbf47; continue;
      case 0x6dbf47:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6dbf47: cmp ax, 0x82
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf4b: je 0x6dbf9f
        pc = 0x6dbf4d; continue;
      case 0x6dbf4d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x83, 16); // 6dbf4d: cmp ax, 0x83
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf51: je 0x6dbf9f
        pc = 0x6dbf53; continue;
      case 0x6dbf53:
        R.sub(((R.eax >>> 0) & 0xffff), 0x84, 16); // 6dbf53: cmp ax, 0x84
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf57: je 0x6dbf9f
        pc = 0x6dbf59; continue;
      case 0x6dbf59:
        R.sub(((R.eax >>> 0) & 0xffff), 0x85, 16); // 6dbf59: cmp ax, 0x85
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf5d: je 0x6dbf9f
        pc = 0x6dbf5f; continue;
      case 0x6dbf5f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x86, 16); // 6dbf5f: cmp ax, 0x86
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf63: je 0x6dbf9f
        pc = 0x6dbf65; continue;
      case 0x6dbf65:
        R.sub(((R.eax >>> 0) & 0xffff), 0x87, 16); // 6dbf65: cmp ax, 0x87
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf69: je 0x6dbf9f
        pc = 0x6dbf6b; continue;
      case 0x6dbf6b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6dbf6b: cmp ax, 0x96
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf6f: je 0x6dbf9f
        pc = 0x6dbf71; continue;
      case 0x6dbf71:
        R.sub(((R.eax >>> 0) & 0xffff), 0x97, 16); // 6dbf71: cmp ax, 0x97
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf75: je 0x6dbf9f
        pc = 0x6dbf77; continue;
      case 0x6dbf77:
        R.sub(((R.eax >>> 0) & 0xffff), 0x98, 16); // 6dbf77: cmp ax, 0x98
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf7b: je 0x6dbf9f
        pc = 0x6dbf7d; continue;
      case 0x6dbf7d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x99, 16); // 6dbf7d: cmp ax, 0x99
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf81: je 0x6dbf9f
        pc = 0x6dbf83; continue;
      case 0x6dbf83:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9a, 16); // 6dbf83: cmp ax, 0x9a
        if (R.zf) { pc = 0x6dbf9f; continue; } // 6dbf87: je 0x6dbf9f
        pc = 0x6dbf89; continue;
      case 0x6dbf89:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9b, 16); // 6dbf89: cmp ax, 0x9b
        if (!R.zf) { pc = 0x6dbfa3; continue; } // 6dbf8d: jne 0x6dbfa3
        pc = 0x6dbf8f; continue;
      case 0x6dbf8f:
        pc = 0x6dbf9f; continue; // 6dbf8f: jmp 0x6dbf9f
      case 0x6dbf91:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cf6e8) | 0) >>> 0), 32); // 6dbf91: cmp esi, dword ptr [0x9cf6e8]
        if (!R.zf) { pc = 0x6dbfa3; continue; } // 6dbf97: jne 0x6dbfa3
        pc = 0x6dbf99; continue;
      case 0x6dbf99:
        R.sub(R.m.u8(((R.ecx + 0x42) | 0) >>> 0), 0xff, 8); // 6dbf99: cmp byte ptr [ecx + 0x42], 0xff
        if (!R.zf) { pc = 0x6dbfa3; continue; } // 6dbf9d: jne 0x6dbfa3
        pc = 0x6dbf9f; continue;
      case 0x6dbf9f:
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6dbf9f: mov byte ptr [ebp + 0x16], 1
        pc = 0x6dbfa3; continue;
      case 0x6dbfa3:
        R.ecx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dbfa3: movsx ecx, byte ptr [ebp + 0x18]
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dbfa7: mov edx, dword ptr [ebp + 0x12]
        R.eax = (((R.m.u8(((R.ecx + R.edx + 0x1ad) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dbfaa: movsx eax, byte ptr [ecx + edx + 0x1ad]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6dbfb2: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dbfb6: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.06666666666666667; // 6dbfba: fmul qword ptr [0x96d438]
        R.st[0] = R.st[0] + 1.0; // 6dbfc0: fadd qword ptr [0x967890]
        R.fcom(R.st[0], 1.4); // 6dbfc6: fcom qword ptr [0x968dc0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dbfcc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dbfce: test ah, 0x41
        if (!R.zf) { pc = 0x6dbfdb; continue; } // 6dbfd1: jne 0x6dbfdb
        pc = 0x6dbfd3; continue;
      case 0x6dbfd3:
        R.fpop(); // 6dbfd3: fstp st(0)
        R.fpush(1.4); // 6dbfd5: fld qword ptr [0x968dc0]
        pc = 0x6dbfdb; continue;
      case 0x6dbfdb:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6dbfdb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 6dbfdf: fmul st(1)
        R.ftol(); // 6dbfe1: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbfe6: mov ecx, dword ptr [ebp + 0x2f]
        R.esi = ((R.eax >>> 0)) | 0; // 6dbfe9: mov esi, eax
        R.push((R.ecx >>> 0)); // 6dbfeb: push ecx
        R.push((R.edi >>> 0)); // 6dbfec: push edi
        R.fpop(); // 6dbfed: fstp st(0)
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 6dbfef: mov dword ptr [esp + 0x1c], esi
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dbff3: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dbff8: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dbffb: test al, al
        if (R.zf) { pc = 0x6dc01a; continue; } // 6dbffd: je 0x6dc01a
        pc = 0x6dbfff; continue;
      case 0x6dbfff:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6dbfff: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.75; // 6dc003: fmul qword ptr [0x968f98]
        R.ftol(); // 6dc009: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6dc00e: mov esi, eax
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6dc010: mov byte ptr [ebp + 0x16], 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6dc014: mov dword ptr [esp + 0x14], esi
        pc = 0x6dc04a; continue; // 6dc018: jmp 0x6dc04a
      case 0x6dc01a:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc01a: mov eax, dword ptr [ebp + 0x2f]
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0xb3) | 0) >>> 0), 32); // 6dc01d: cmp edi, dword ptr [eax + 0xb3]
        if (R.zf) { pc = 0x6dc035; continue; } // 6dc023: je 0x6dc035
        pc = 0x6dc025; continue;
      case 0x6dc025:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0xb7) | 0) >>> 0), 32); // 6dc025: cmp edi, dword ptr [eax + 0xb7]
        if (R.zf) { pc = 0x6dc035; continue; } // 6dc02b: je 0x6dc035
        pc = 0x6dc02d; continue;
      case 0x6dc02d:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0xbb) | 0) >>> 0), 32); // 6dc02d: cmp edi, dword ptr [eax + 0xbb]
        if (!R.zf) { pc = 0x6dc04a; continue; } // 6dc033: jne 0x6dc04a
        pc = 0x6dc035; continue;
      case 0x6dc035:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6dc035: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 6dc039: fmul qword ptr [0x968940]
        R.ftol(); // 6dc03f: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6dc044: mov esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6dc046: mov dword ptr [esp + 0x14], esi
        pc = 0x6dc04a; continue;
      case 0x6dc04a:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc04a: mov edx, dword ptr [ebp + 0x2f]
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc04d: mov eax, dword ptr [ebp + 0x37]
        R.push((R.edx >>> 0)); // 6dc050: push edx
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6dc051: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc057: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6dc059: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6dc05c: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc061: test eax, eax
        if (!R.zf) { pc = 0x6dc097; continue; } // 6dc063: jne 0x6dc097
        pc = 0x6dc065; continue;
      case 0x6dc065:
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dc065: mov byte ptr [ebp + 0x16], al
        R.eax = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6dc068: mov eax, dword ptr [ebp + 0x1b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc06b: test eax, eax
        if (R.zf) { pc = 0x6dc08c; continue; } // 6dc06d: je 0x6dc08c
        pc = 0x6dc06f; continue;
      case 0x6dc06f:
        R.eax = (((R.m.u8(((R.eax + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dc06f: movsx eax, byte ptr [eax + 0x5c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6dc073: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dc077: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.04; // 6dc07b: fmul qword ptr [0x968a90]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6dc081: fimul dword ptr [esp + 0x14]
        R.ftol(); // 6dc085: call 0x945640
        pc = 0x6dc093; continue; // 6dc08a: jmp 0x6dc093
      case 0x6dc08c:
        R.eax = ((R.esi >>> 0)) | 0; // 6dc08c: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 6dc08e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dc08f: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6dc091: sar eax, 1
        pc = 0x6dc093; continue;
      case 0x6dc093:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6dc093: mov dword ptr [esp + 0x14], eax
        pc = 0x6dc097; continue;
      case 0x6dc097:
        R.ecx = (R.m.u32(((R.esp + 0x82) | 0) >>> 0)) | 0; // 6dc097: mov ecx, dword ptr [esp + 0x82]
        R.m.w32(((R.esp + 0x8a) | 0) >>> 0, (R.ecx >>> 0)); // 6dc09e: mov dword ptr [esp + 0x8a], ecx
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 6dc0a5: lea ecx, [esp + 0x80]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6dc0ac: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 6dc0b1: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6dc0b3: test ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 6dc0b5: mov dword ptr [esp + 0x20], ebx
        if (R.zf) { pc = 0x6dc597; continue; } // 6dc0b9: je 0x6dc597
        pc = 0x6dc0bf; continue;
      case 0x6dc0bf:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0xfffffffe, 32); // 6dc0bf: cmp dword ptr [ebx], -2
        if (R.zf) { pc = 0x6dc597; continue; } // 6dc0c2: je 0x6dc597
        pc = 0x6dc0c8; continue;
      case 0x6dc0c8:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc0c8: mov dx, word ptr [ebx + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc0cc: mov ax, word ptr [ebx + 0x2a]
        R.push((R.edx >>> 0)); // 6dc0d0: push edx
        R.push((R.eax >>> 0)); // 6dc0d1: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6dc0d2: lea ecx, [esp + 0x2c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc0d6: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6dc0db: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6dc0df: push eax
        R.push((R.ecx >>> 0)); // 6dc0e0: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 6dc0e1: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x75c) | 0) >>> 0, 0x5); // 6dc0e5: mov byte ptr [esp + 0x75c], 5
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6dc0ed: call 0x417c10
        R.edi = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc0f2: mov edi, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 6dc0f5: mov ecx, dword ptr [ebx + 0x1c]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 6dc0f8: mov eax, dword ptr [ebx + 0x14]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 6dc0fb: cmp edi, ecx
        R.m.w8(((R.esp + 0x754) | 0) >>> 0, 0x4); // 6dc0fd: mov byte ptr [esp + 0x754], 4
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc105: mov edx, dword ptr [eax]
        if (!R.zf) { pc = 0x6dc1e2; continue; } // 6dc107: jne 0x6dc1e2
        pc = 0x6dc10d; continue;
      case 0x6dc10d:
        R.ecx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 6dc10d: mov ecx, dword ptr [0x9cf6f8]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6dc113: cmp edx, ecx
        R.ecx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 6dc115: mov ecx, dword ptr [ebx + 0x20]
        if (!R.zf) { pc = 0x6dc154; continue; } // 6dc118: jne 0x6dc154
        pc = 0x6dc11a; continue;
      case 0x6dc11a:
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 6dc11a: mov eax, dword ptr [0x9cf6f0]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6dc11f: lea edx, [eax + eax*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6dc122: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6dc125: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc128: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6dc12a: mov eax, dword ptr [0xae23d0]
        R.eax = (((R.m.u16(((R.edx + R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc12f: movsx eax, word ptr [edx + eax + 0x69]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc134: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6dc137: lea eax, [eax + edx*4]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc13a: movsx edx, word ptr [ecx + 0x80]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc141: lea esi, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dc144: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dc149: imul edx
        R.eax = ((R.esi >>> 0)) | 0; // 6dc14b: mov eax, esi
        R.esi = ((R.edx >>> 0)) | 0; // 6dc14d: mov esi, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 6dc14f: shr esi, 0x1f
        pc = 0x6dc176; continue; // 6dc152: jmp 0x6dc176
      case 0x6dc154:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc154: movsx eax, word ptr [eax + 0x69]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc158: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6dc15b: lea eax, [eax + edx*4]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc15e: movsx edx, word ptr [ecx + 0x80]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc165: lea esi, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dc168: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dc16d: imul edx
        R.eax = ((R.esi >>> 0)) | 0; // 6dc16f: mov eax, esi
        R.esi = ((R.edx >>> 0)) | 0; // 6dc171: mov esi, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 6dc173: shr esi, 0x1f
        pc = 0x6dc176; continue;
      case 0x6dc176:
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc176: add edx, eax
        R.push((R.edi >>> 0)); // 6dc178: push edi
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6dc179: add esi, edx
        R.push((R.ecx >>> 0)); // 6dc17b: push ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6dc17c: mov dword ptr [esp + 0x20], esi
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dc180: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dc185: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc188: test al, al
        if (R.zf) { pc = 0x6dc198; continue; } // 6dc18a: je 0x6dc198
        pc = 0x6dc18c; continue;
      case 0x6dc18c:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc18c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.5; // 6dc190: fmul qword ptr [0x968940]
        pc = 0x6dc1c0; continue; // 6dc196: jmp 0x6dc1c0
      case 0x6dc198:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc198: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 6dc19b: mov ecx, dword ptr [ebx + 0x20]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xb3) | 0) >>> 0), 32); // 6dc19e: cmp ecx, dword ptr [eax + 0xb3]
        if (R.zf) { pc = 0x6dc1b6; continue; } // 6dc1a4: je 0x6dc1b6
        pc = 0x6dc1a6; continue;
      case 0x6dc1a6:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xb7) | 0) >>> 0), 32); // 6dc1a6: cmp ecx, dword ptr [eax + 0xb7]
        if (R.zf) { pc = 0x6dc1b6; continue; } // 6dc1ac: je 0x6dc1b6
        pc = 0x6dc1ae; continue;
      case 0x6dc1ae:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xbb) | 0) >>> 0), 32); // 6dc1ae: cmp ecx, dword ptr [eax + 0xbb]
        if (!R.zf) { pc = 0x6dc1cb; continue; } // 6dc1b4: jne 0x6dc1cb
        pc = 0x6dc1b6; continue;
      case 0x6dc1b6:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc1b6: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.35; // 6dc1ba: fmul qword ptr [0x969588]
        pc = 0x6dc1c0; continue;
      case 0x6dc1c0:
        R.ftol(); // 6dc1c0: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6dc1c5: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6dc1c7: mov dword ptr [esp + 0x18], esi
        pc = 0x6dc1cb; continue;
      case 0x6dc1cb:
        R.edi = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc1cb: mov edi, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 6dc1ce: mov ecx, dword ptr [ebx + 0x18]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 6dc1d1: cmp ecx, dword ptr [edi + 0x69]
        if (R.zf) { pc = 0x6dc2d0; continue; } // 6dc1d4: je 0x6dc2d0
        pc = 0x6dc1da; continue;
      case 0x6dc1da:
        R.edx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 6dc1da: mov edx, dword ptr [ebx + 0x20]
        pc = 0x6dc2a9; continue; // 6dc1dd: jmp 0x6dc2a9
      case 0x6dc1e2:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 6dc1e2: cmp edx, dword ptr [0x9cf6f8]
        if (!R.zf) { pc = 0x6dc224; continue; } // 6dc1e8: jne 0x6dc224
        pc = 0x6dc1ea; continue;
      case 0x6dc1ea:
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 6dc1ea: mov eax, dword ptr [0x9cf6f0]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6dc1ef: lea edx, [eax + eax*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6dc1f2: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6dc1f5: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc1f8: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6dc1fa: mov eax, dword ptr [0xae23d0]
        R.eax = (((R.m.u16(((R.edx + R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc1ff: movsx eax, word ptr [edx + eax + 0x69]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc204: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6dc207: lea eax, [eax + edx*4]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc20a: movsx edx, word ptr [ecx + 0x80]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc211: lea esi, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dc214: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dc219: imul edx
        R.eax = ((R.esi >>> 0)) | 0; // 6dc21b: mov eax, esi
        R.esi = ((R.edx >>> 0)) | 0; // 6dc21d: mov esi, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 6dc21f: shr esi, 0x1f
        pc = 0x6dc246; continue; // 6dc222: jmp 0x6dc246
      case 0x6dc224:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc224: movsx eax, word ptr [eax + 0x69]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc228: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6dc22b: lea eax, [eax + edx*4]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dc22e: movsx edx, word ptr [ecx + 0x80]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc235: lea esi, [eax + eax*8]
        R.eax = (0x55555556) | 0; // 6dc238: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dc23d: imul edx
        R.eax = ((R.esi >>> 0)) | 0; // 6dc23f: mov eax, esi
        R.esi = ((R.edx >>> 0)) | 0; // 6dc241: mov esi, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 6dc243: shr esi, 0x1f
        pc = 0x6dc246; continue;
      case 0x6dc246:
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc246: add edx, eax
        R.push((R.edi >>> 0)); // 6dc248: push edi
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6dc249: add esi, edx
        R.push((R.ecx >>> 0)); // 6dc24b: push ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6dc24c: mov dword ptr [esp + 0x20], esi
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 6dc250: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dc255: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc258: test al, al
        if (R.zf) { pc = 0x6dc268; continue; } // 6dc25a: je 0x6dc268
        pc = 0x6dc25c; continue;
      case 0x6dc25c:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc25c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.5; // 6dc260: fmul qword ptr [0x968940]
        pc = 0x6dc290; continue; // 6dc266: jmp 0x6dc290
      case 0x6dc268:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc268: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 6dc26b: mov ecx, dword ptr [ebx + 0x1c]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xb3) | 0) >>> 0), 32); // 6dc26e: cmp ecx, dword ptr [eax + 0xb3]
        if (R.zf) { pc = 0x6dc286; continue; } // 6dc274: je 0x6dc286
        pc = 0x6dc276; continue;
      case 0x6dc276:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xb7) | 0) >>> 0), 32); // 6dc276: cmp ecx, dword ptr [eax + 0xb7]
        if (R.zf) { pc = 0x6dc286; continue; } // 6dc27c: je 0x6dc286
        pc = 0x6dc27e; continue;
      case 0x6dc27e:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xbb) | 0) >>> 0), 32); // 6dc27e: cmp ecx, dword ptr [eax + 0xbb]
        if (!R.zf) { pc = 0x6dc29b; continue; } // 6dc284: jne 0x6dc29b
        pc = 0x6dc286; continue;
      case 0x6dc286:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc286: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.35; // 6dc28a: fmul qword ptr [0x969588]
        pc = 0x6dc290; continue;
      case 0x6dc290:
        R.ftol(); // 6dc290: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6dc295: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6dc297: mov dword ptr [esp + 0x18], esi
        pc = 0x6dc29b; continue;
      case 0x6dc29b:
        R.edi = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc29b: mov edi, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 6dc29e: mov ecx, dword ptr [ebx + 0x18]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 6dc2a1: cmp ecx, dword ptr [edi + 0x69]
        if (R.zf) { pc = 0x6dc2d0; continue; } // 6dc2a4: je 0x6dc2d0
        pc = 0x6dc2a6; continue;
      case 0x6dc2a6:
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 6dc2a6: mov edx, dword ptr [ebx + 0x1c]
        pc = 0x6dc2a9; continue;
      case 0x6dc2a9:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 6dc2a9: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6dc2ac: mov ecx, dword ptr [edx + 0x53]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc2af: fild dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6dc2b3: cmp eax, ecx
        if (R.zf) { pc = 0x6dc2bf; continue; } // 6dc2b5: je 0x6dc2bf
        pc = 0x6dc2b7; continue;
      case 0x6dc2b7:
        R.st[0] = R.st[0] * 1.2; // 6dc2b7: fmul qword ptr [0x968978]
        pc = 0x6dc2c5; continue; // 6dc2bd: jmp 0x6dc2c5
      case 0x6dc2bf:
        R.st[0] = R.st[0] * 1.1; // 6dc2bf: fmul qword ptr [0x9689c0]
        pc = 0x6dc2c5; continue;
      case 0x6dc2c5:
        R.ftol(); // 6dc2c5: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6dc2ca: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6dc2cc: mov dword ptr [esp + 0x18], esi
        pc = 0x6dc2d0; continue;
      case 0x6dc2d0:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6dc2d0: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6dc2d2: mov edx, dword ptr [0xadadfc]
        R.push((R.edi >>> 0)); // 6dc2d8: push edi
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6dc2d9: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6dc2dc: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc2e1: test eax, eax
        if (!R.zf) { pc = 0x6dc2f9; continue; } // 6dc2e3: jne 0x6dc2f9
        pc = 0x6dc2e5; continue;
      case 0x6dc2e5:
        R.eax = (0x55555556) | 0; // 6dc2e5: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6dc2ea: imul esi
        R.eax = ((R.edx >>> 0)) | 0; // 6dc2ec: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6dc2ee: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc2f1: add edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6dc2f3: mov dword ptr [esp + 0x18], edx
        pc = 0x6dc365; continue; // 6dc2f7: jmp 0x6dc365
      case 0x6dc2f9:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc2f9: mov ecx, dword ptr [ebp + 0x37]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6dc2fc: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 6dc2fe: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6dc2ff: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dc304: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc307: test eax, eax
        if (R.zf) { pc = 0x6dc365; continue; } // 6dc309: je 0x6dc365
        pc = 0x6dc30b; continue;
      case 0x6dc30b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc30b: mov al, byte ptr [ebx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6dc30e: cmp al, 8
        if (R.zf) { pc = 0x6dc316; continue; } // 6dc310: je 0x6dc316
        pc = 0x6dc312; continue;
      case 0x6dc312:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6dc312: cmp al, 7
        if (!R.zf) { pc = 0x6dc365; continue; } // 6dc314: jne 0x6dc365
        pc = 0x6dc316; continue;
      case 0x6dc316:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6dc316: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6dc318: cmp eax, -1
        if (R.cLE) { pc = 0x6dc365; continue; } // 6dc31b: jle 0x6dc365
        pc = 0x6dc31d; continue;
      case 0x6dc31d:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6dc31d: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6dc323: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc326: test eax, eax
        if (R.zf) { pc = 0x6dc365; continue; } // 6dc328: je 0x6dc365
        pc = 0x6dc32a; continue;
      case 0x6dc32a:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6dc32a: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6dc32d: test ecx, ecx
        if (R.zf) { pc = 0x6dc365; continue; } // 6dc32f: je 0x6dc365
        pc = 0x6dc331; continue;
      case 0x6dc331:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc331: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dc334: push edx
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6dc335: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc33a: test eax, eax
        if (R.zf) { pc = 0x6dc35a; continue; } // 6dc33c: je 0x6dc35a
        pc = 0x6dc33e; continue;
      case 0x6dc33e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc33e: mov cl, byte ptr [eax + 0x72]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dc341: test cl, cl
        if (R.zf) { pc = 0x6dc35a; continue; } // 6dc343: je 0x6dc35a
        pc = 0x6dc345; continue;
      case 0x6dc345:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6dc345: cmp cl, 6
        if (R.cBE) { pc = 0x6dc365; continue; } // 6dc348: jbe 0x6dc365
        pc = 0x6dc34a; continue;
      case 0x6dc34a:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 6dc34a: lea eax, [esi + esi*2]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 6dc34d: and ecx, 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6dc353: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 6dc355: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6dc356: idiv ecx
        pc = 0x6dc361; continue; // 6dc358: jmp 0x6dc361
      case 0x6dc35a:
        R.eax = ((R.esi >>> 0)) | 0; // 6dc35a: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 6dc35c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dc35d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6dc35f: sar eax, 1
        pc = 0x6dc361; continue;
      case 0x6dc361:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6dc361: mov dword ptr [esp + 0x18], eax
        pc = 0x6dc365; continue;
      case 0x6dc365:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 6dc365: lea eax, [esp + 0x48]
        R.push(0x1); // 6dc369: push 1
        R.push((R.eax >>> 0)); // 6dc36b: push eax
        R.ecx = (0xae2c90) | 0; // 6dc36c: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc371: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc376: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc378: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc37b: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc37f: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc384: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc389: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc3a5; continue; } // 6dc38d: jne 0x6dc3a5
        pc = 0x6dc38f; continue;
      case 0x6dc38f:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc38f: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc3a5; continue; } // 6dc394: jne 0x6dc3a5
        pc = 0x6dc396; continue;
      case 0x6dc396:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc396: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.36; // 6dc39a: fmul qword ptr [0x96d4c0]
        pc = 0x6dc50f; continue; // 6dc3a0: jmp 0x6dc50f
      case 0x6dc3a5:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc3a5: lea ecx, [esp + 0x48]
        R.push(0x2); // 6dc3a9: push 2
        R.push((R.ecx >>> 0)); // 6dc3ab: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc3ac: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc3b1: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc3b6: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc3b8: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc3bb: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc3bf: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc3c4: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc3c9: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc3e5; continue; } // 6dc3cd: jne 0x6dc3e5
        pc = 0x6dc3cf; continue;
      case 0x6dc3cf:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc3cf: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc3e5; continue; } // 6dc3d4: jne 0x6dc3e5
        pc = 0x6dc3d6; continue;
      case 0x6dc3d6:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc3d6: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.24; // 6dc3da: fmul qword ptr [0x96d4b8]
        pc = 0x6dc50f; continue; // 6dc3e0: jmp 0x6dc50f
      case 0x6dc3e5:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc3e5: lea ecx, [esp + 0x48]
        R.push(0x3); // 6dc3e9: push 3
        R.push((R.ecx >>> 0)); // 6dc3eb: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc3ec: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc3f1: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc3f6: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc3f8: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc3fb: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc3ff: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc404: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc409: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc425; continue; } // 6dc40d: jne 0x6dc425
        pc = 0x6dc40f; continue;
      case 0x6dc40f:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc40f: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc425; continue; } // 6dc414: jne 0x6dc425
        pc = 0x6dc416; continue;
      case 0x6dc416:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc416: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.12; // 6dc41a: fmul qword ptr [0x96d4b0]
        pc = 0x6dc50f; continue; // 6dc420: jmp 0x6dc50f
      case 0x6dc425:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc425: lea ecx, [esp + 0x48]
        R.push(0x4); // 6dc429: push 4
        R.push((R.ecx >>> 0)); // 6dc42b: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc42c: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc431: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc436: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc438: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc43b: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc43f: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc444: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc449: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc45a; continue; } // 6dc44d: jne 0x6dc45a
        pc = 0x6dc44f; continue;
      case 0x6dc44f:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc44f: cmp cx, word ptr [esp + 0x38]
        if (R.zf) { pc = 0x6dc518; continue; } // 6dc454: je 0x6dc518
        pc = 0x6dc45a; continue;
      case 0x6dc45a:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc45a: lea ecx, [esp + 0x48]
        R.push(0x5); // 6dc45e: push 5
        R.push((R.ecx >>> 0)); // 6dc460: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc461: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc466: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc46b: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc46d: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc470: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc474: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc479: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc47e: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc497; continue; } // 6dc482: jne 0x6dc497
        pc = 0x6dc484; continue;
      case 0x6dc484:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc484: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc497; continue; } // 6dc489: jne 0x6dc497
        pc = 0x6dc48b; continue;
      case 0x6dc48b:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc48b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.88; // 6dc48f: fmul qword ptr [0x96d4a8]
        pc = 0x6dc50f; continue; // 6dc495: jmp 0x6dc50f
      case 0x6dc497:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc497: lea ecx, [esp + 0x48]
        R.push(0x6); // 6dc49b: push 6
        R.push((R.ecx >>> 0)); // 6dc49d: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc49e: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc4a3: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc4a8: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc4aa: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc4ad: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc4b1: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc4b6: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc4bb: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc4d4; continue; } // 6dc4bf: jne 0x6dc4d4
        pc = 0x6dc4c1; continue;
      case 0x6dc4c1:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc4c1: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc4d4; continue; } // 6dc4c6: jne 0x6dc4d4
        pc = 0x6dc4c8; continue;
      case 0x6dc4c8:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc4c8: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.76; // 6dc4cc: fmul qword ptr [0x96d4a0]
        pc = 0x6dc50f; continue; // 6dc4d2: jmp 0x6dc50f
      case 0x6dc4d4:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6dc4d4: lea ecx, [esp + 0x48]
        R.push(0x7); // 6dc4d8: push 7
        R.push((R.ecx >>> 0)); // 6dc4da: push ecx
        R.ecx = (0xae2c90) | 0; // 6dc4db: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc4e0: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dc4e5: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc4e7: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dc4ea: mov dword ptr [esp + 0x24], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dc4ee: mov ax, word ptr [esp + 0x26]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3a) | 0) >>> 0), 16); // 6dc4f3: cmp ax, word ptr [esp + 0x3a]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6dc4f8: mov dword ptr [esp + 0x28], edx
        if (!R.zf) { pc = 0x6dc518; continue; } // 6dc4fc: jne 0x6dc518
        pc = 0x6dc4fe; continue;
      case 0x6dc4fe:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6dc4fe: cmp cx, word ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6dc518; continue; } // 6dc503: jne 0x6dc518
        pc = 0x6dc505; continue;
      case 0x6dc505:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc505: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.64; // 6dc509: fmul qword ptr [0x96d498]
        pc = 0x6dc50f; continue;
      case 0x6dc50f:
        R.ftol(); // 6dc50f: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6dc514: mov dword ptr [esp + 0x18], eax
        pc = 0x6dc518; continue;
      case 0x6dc518:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dc518: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6dc51c: fild dword ptr [esp + 0x14]
        R.fpush(R.st[0]); // 6dc520: fld st(0)
        R.st[0] = R.st[0] + R.st[0]; // 6dc522: fadd st(0), st(0)
        R.fpush(R.st[2]); // 6dc524: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dc526: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dc528: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dc52a: test ah, 0x41
        if (!R.zf) { pc = 0x6dc54a; continue; } // 6dc52d: jne 0x6dc54a
        pc = 0x6dc52f; continue;
      case 0x6dc52f:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x28, 8); // 6dc52f: cmp byte ptr [esp + 0x12], 0x28
        if (R.cLE) { pc = 0x6dc54a; continue; } // 6dc534: jle 0x6dc54a
        pc = 0x6dc536; continue;
      case 0x6dc536:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x1b58, 32); // 6dc536: cmp dword ptr [esp + 0x14], 0x1b58
        if (!R.cL) { pc = 0x6dc54a; continue; } // 6dc53e: jge 0x6dc54a
        pc = 0x6dc540; continue;
      case 0x6dc540:
        R.fpop(); // 6dc540: fstp st(0)
        R.fpop(); // 6dc542: fstp st(0)
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, 0x0); // 6dc544: mov byte ptr [ebp + 0x1a], 0
        pc = 0x6dc597; continue; // 6dc548: jmp 0x6dc597
      case 0x6dc54a:
        R.fpush(R.st[0]); // 6dc54a: fld st(0)
        R.st[0] = R.st[0] * 1.4; // 6dc54c: fmul qword ptr [0x968dc0]
        R.fpush(R.st[2]); // 6dc552: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dc554: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dc556: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dc558: test ah, 0x41
        if (!R.zf) { pc = 0x6dc578; continue; } // 6dc55b: jne 0x6dc578
        pc = 0x6dc55d; continue;
      case 0x6dc55d:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x23, 8); // 6dc55d: cmp byte ptr [esp + 0x12], 0x23
        if (R.cLE) { pc = 0x6dc578; continue; } // 6dc562: jle 0x6dc578
        pc = 0x6dc564; continue;
      case 0x6dc564:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x2134, 32); // 6dc564: cmp dword ptr [esp + 0x14], 0x2134
        if (!R.cL) { pc = 0x6dc578; continue; } // 6dc56c: jge 0x6dc578
        pc = 0x6dc56e; continue;
      case 0x6dc56e:
        R.fpop(); // 6dc56e: fstp st(0)
        R.fpop(); // 6dc570: fstp st(0)
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, 0x1); // 6dc572: mov byte ptr [ebp + 0x1a], 1
        pc = 0x6dc597; continue; // 6dc576: jmp 0x6dc597
      case 0x6dc578:
        R.st[0] = R.st[0] * 1.1; // 6dc578: fmul qword ptr [0x9689c0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6dc57e: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dc580: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dc582: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dc584: test ah, 0x41
        if (!R.zf) { pc = 0x6dc597; continue; } // 6dc587: jne 0x6dc597
        pc = 0x6dc589; continue;
      case 0x6dc589:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x2710, 32); // 6dc589: cmp dword ptr [esp + 0x14], 0x2710
        if (!R.cL) { pc = 0x6dc597; continue; } // 6dc591: jge 0x6dc597
        pc = 0x6dc593; continue;
      case 0x6dc593:
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, 0x2); // 6dc593: mov byte ptr [ebp + 0x1a], 2
        pc = 0x6dc597; continue;
      case 0x6dc597:
        R.m.w8(((R.esp + 0x754) | 0) >>> 0, 0x2); // 6dc597: mov byte ptr [esp + 0x754], 2
        pc = 0x6dc59f; continue;
      case 0x6dc59f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc59f: mov al, byte ptr [ebp + 0x1a]
        R.edi = (0x10) | 0; // 6dc5a2: mov edi, 0x10
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6dc5a7: cmp al, 3
        R.esi = (0x40) | 0; // 6dc5a9: mov esi, 0x40
        if (R.zf) { pc = 0x6dc9cd; continue; } // 6dc5ae: je 0x6dc9cd
        pc = 0x6dc5b4; continue;
      case 0x6dc5b4:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc5b4: mov ecx, dword ptr [ebp + 0x2f]
        R.push(0x0); // 6dc5b7: push 0
        R.push(0x0); // 6dc5b9: push 0
        R.push(0x1); // 6dc5bb: push 1
        R.push(0x0); // 6dc5bd: push 0
        R.push((R.ecx >>> 0)); // 6dc5bf: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dc5c0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dc5c5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc5c8: test eax, eax
        if (!R.zf) { pc = 0x6dc9cd; continue; } // 6dc5ca: jne 0x6dc9cd
        pc = 0x6dc5d0; continue;
      case 0x6dc5d0:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc5d0: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dc5d3: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dc5d4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dc5d9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc5dc: test eax, eax
        if (!R.zf) { pc = 0x6dc9cd; continue; } // 6dc5de: jne 0x6dc9cd
        pc = 0x6dc5e4; continue;
      case 0x6dc5e4:
        R.eax = (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dc5e4: movsx eax, byte ptr [ebp + 0x1a]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6dc5e8: sub eax, 0
        if (R.zf) { pc = 0x6dc64a; continue; } // 6dc5eb: je 0x6dc64a
        pc = 0x6dc5ed; continue;
      case 0x6dc5ed:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dc5ed: dec eax
        if (R.zf) { pc = 0x6dc612; continue; } // 6dc5ee: je 0x6dc612
        pc = 0x6dc5f0; continue;
      case 0x6dc5f0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dc5f0: dec eax
        if (!R.zf) { pc = 0x6dc6ae; continue; } // 6dc5f1: jne 0x6dc6ae
        pc = 0x6dc5f7; continue;
      case 0x6dc5f7:
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, 0x4); // 6dc5f7: mov word ptr [esp + 0x50], 4
        R.m.w16(((R.esp + 0x52) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6dc5fe: mov word ptr [esp + 0x52], di
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x2); // 6dc603: mov byte ptr [esp + 0x30], 2
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc608: mov word ptr [esp + 0x54], si
        pc = 0x6dc6ae; continue; // 6dc60d: jmp 0x6dc6ae
      case 0x6dc612:
        R.eax = (0x4) | 0; // 6dc612: mov eax, 4
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, 0x204); // 6dc617: mov word ptr [esp + 0x54], 0x204
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc61e: mov word ptr [esp + 0x50], ax
        R.m.w16(((R.esp + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc623: mov word ptr [esp + 0x52], ax
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6dc628: mov word ptr [esp + 0x56], di
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6dc62d: mov word ptr [esp + 0x58], di
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, 0x210); // 6dc632: mov word ptr [esp + 0x5a], 0x210
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc639: mov word ptr [esp + 0x5c], si
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x7); // 6dc63e: mov byte ptr [esp + 0x30], 7
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc643: mov word ptr [esp + 0x5e], si
        pc = 0x6dc6ae; continue; // 6dc648: jmp 0x6dc6ae
      case 0x6dc64a:
        R.eax = (0x204) | 0; // 6dc64a: mov eax, 0x204
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, 0x1); // 6dc64f: mov word ptr [esp + 0x50], 1
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc656: mov word ptr [esp + 0x56], ax
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc65b: mov word ptr [esp + 0x58], ax
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc660: mov word ptr [esp + 0x5a], ax
        R.eax = (0x210) | 0; // 6dc665: mov eax, 0x210
        R.m.w16(((R.esp + 0x52) | 0) >>> 0, 0x804); // 6dc66a: mov word ptr [esp + 0x52], 0x804
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, 0x84); // 6dc671: mov word ptr [esp + 0x54], 0x84
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, 0x810); // 6dc678: mov word ptr [esp + 0x5c], 0x810
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, 0x90); // 6dc67f: mov word ptr [esp + 0x5e], 0x90
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc686: mov word ptr [esp + 0x60], ax
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc68b: mov word ptr [esp + 0x62], ax
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dc690: mov word ptr [esp + 0x64], ax
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc695: mov word ptr [esp + 0x66], si
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc69a: mov word ptr [esp + 0x68], si
        R.m.w16(((R.esp + 0x6a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc69f: mov word ptr [esp + 0x6a], si
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0xe); // 6dc6a4: mov byte ptr [esp + 0x30], 0xe
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6dc6a9: mov word ptr [esp + 0x6c], si
        pc = 0x6dc6ae; continue;
      case 0x6dc6ae:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dc6ae: mov edi, dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6dc6b2: mov byte ptr [esp + 0x18], 0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6dc6b7: xor ebx, ebx
        pc = 0x6dc6b9; continue;
      case 0x6dc6b9:
        R.eax = (R.m.u32(((R.ebp + 0x27) | 0) >>> 0)) | 0; // 6dc6b9: mov eax, dword ptr [ebp + 0x27]
        R.esi = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 6dc6bc: mov esi, dword ptr [ebx + eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6dc6bf: test esi, esi
        if (R.zf) { pc = 0x6dc87c; continue; } // 6dc6c1: je 0x6dc87c
        pc = 0x6dc6c7; continue;
      case 0x6dc6c7:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6dc6c7: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc6ca: test eax, eax
        if (R.zf) { pc = 0x6dc87c; continue; } // 6dc6cc: je 0x6dc87c
        pc = 0x6dc6d2; continue;
      case 0x6dc6d2:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x10, 8); // 6dc6d2: cmp byte ptr [esi + 0x18], 0x10
        if (!R.cL) { pc = 0x6dc6ed; continue; } // 6dc6d6: jge 0x6dc6ed
        pc = 0x6dc6d8; continue;
      case 0x6dc6d8:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc6d8: mov ecx, dword ptr [ebp + 0x37]
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6dc6db: mov eax, dword ptr [ecx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc6de: test eax, eax
        if (R.zf) { pc = 0x6dc6ed; continue; } // 6dc6e0: je 0x6dc6ed
        pc = 0x6dc6e2; continue;
      case 0x6dc6e2:
        R.sub(R.m.u16(((R.eax + 0x69) | 0) >>> 0), 0xa, 16); // 6dc6e2: cmp word ptr [eax + 0x69], 0xa
        if (!R.cLE) { pc = 0x6dc87c; continue; } // 6dc6e7: jg 0x6dc87c
        pc = 0x6dc6ed; continue;
      case 0x6dc6ed:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6dc6ed: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 6dc6f3: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 6dc6f4: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6dc6f9: cmp al, 2
        if (R.zf) { pc = 0x6dc87c; continue; } // 6dc6fb: je 0x6dc87c
        pc = 0x6dc701; continue;
      case 0x6dc701:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc701: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc704: test al, al
        if (R.zf) { pc = 0x6dc72e; continue; } // 6dc706: je 0x6dc72e
        pc = 0x6dc708; continue;
      case 0x6dc708:
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc708: mov eax, dword ptr [ebp + 0x37]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6dc70b: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6dc78c; continue; } // 6dc70e: je 0x6dc78c
        pc = 0x6dc710; continue;
      case 0x6dc710:
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6dc710: mov edx, dword ptr [eax + 0x14]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6dc713: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 6dc719: push 0
        R.push(0x1); // 6dc71b: push 1
        R.push((R.edx >>> 0)); // 6dc71d: push edx
        R.push((R.esi >>> 0)); // 6dc71e: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 6dc71f: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc724: test eax, eax
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc726: jne 0x6dc87c
        pc = 0x6dc72c; continue;
      case 0x6dc72c:
        pc = 0x6dc78c; continue; // 6dc72c: jmp 0x6dc78c
      case 0x6dc72e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6dc72e: test edi, edi
        if (R.zf) { pc = 0x6dc78c; continue; } // 6dc730: je 0x6dc78c
        pc = 0x6dc732; continue;
      case 0x6dc732:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc732: mov ecx, dword ptr [ebp + 0x37]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6dc735: mov eax, dword ptr [edi + 0x14]
        R.sub(R.m.u32(((R.ecx + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 6dc738: cmp dword ptr [ecx + 0x14], eax
        if (R.zf) { pc = 0x6dc756; continue; } // 6dc73b: je 0x6dc756
        pc = 0x6dc73d; continue;
      case 0x6dc73d:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6dc73d: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 6dc743: push 0
        R.push(0x1); // 6dc745: push 1
        R.push((R.eax >>> 0)); // 6dc747: push eax
        R.push((R.esi >>> 0)); // 6dc748: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 6dc749: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc74e: test eax, eax
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc750: jne 0x6dc87c
        pc = 0x6dc756; continue;
      case 0x6dc756:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6dc756: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 6dc75c: push edi
        R.push((R.esi >>> 0)); // 6dc75d: push esi
        R.call(0x8cf5e0, { n: 2, thisEcx: true, calleeClean: true }); // 6dc75e: call 0x8cf5e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc763: test al, al
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc765: jne 0x6dc87c
        pc = 0x6dc76b; continue;
      case 0x6dc76b:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc76b: mov edx, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6dc76e: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 6dc774: push 0
        R.push(0x0); // 6dc776: push 0
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 6dc778: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 6dc77c: push edx
        R.push((R.eax >>> 0)); // 6dc77d: push eax
        R.push((R.esi >>> 0)); // 6dc77e: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 6dc77f: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc784: test eax, eax
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc786: jne 0x6dc87c
        pc = 0x6dc78c; continue;
      case 0x6dc78c:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dc78c: mov ecx, dword ptr [ebp + 0x37]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 6dc78f: mov eax, dword ptr [0x9cf684]
        R.push(0x0); // 6dc794: push 0
        R.push(0x0); // 6dc796: push 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6dc798: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6dc79a: cmp edx, eax
        if (!R.zf) { pc = 0x6dc7c0; continue; } // 6dc79c: jne 0x6dc7c0
        pc = 0x6dc79e; continue;
      case 0x6dc79e:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc79e: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 6dc7a1: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 6dc7a8: push eax
        R.push((R.ecx >>> 0)); // 6dc7a9: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6dc7aa: mov ecx, dword ptr [0xb74318]
        R.push((R.esi >>> 0)); // 6dc7b0: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 6dc7b1: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc7b6: test eax, eax
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc7b8: jne 0x6dc87c
        pc = 0x6dc7be; continue;
      case 0x6dc7be:
        pc = 0x6dc7dd; continue; // 6dc7be: jmp 0x6dc7dd
      case 0x6dc7c0:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc7c0: mov edx, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6dc7c3: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 6dc7c9: push edx
        R.push(0xae2c90); // 6dc7ca: push 0xae2c90
        R.push((R.esi >>> 0)); // 6dc7cf: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 6dc7d0: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc7d5: test eax, eax
        if (!R.zf) { pc = 0x6dc87c; continue; } // 6dc7d7: jne 0x6dc87c
        pc = 0x6dc7dd; continue;
      case 0x6dc7dd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dc7dd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dc7e3: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dc7e4: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc7e9: test eax, eax
        if (R.zf) { pc = 0x6dc868; continue; } // 6dc7eb: je 0x6dc868
        pc = 0x6dc7ed; continue;
      case 0x6dc7ed:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dc7ed: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dc7f3: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6dc7f4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc7f9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6dc7fb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6dc81a; continue; } // 6dc800: je 0x6dc81a
        pc = 0x6dc802; continue;
      case 0x6dc802:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc802: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6dc805: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc80b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6dc80e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc811: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc813: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6dc815: lea eax, [edx + ecx*4]
        pc = 0x6dc81c; continue; // 6dc818: jmp 0x6dc81c
      case 0x6dc81a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dc81a: xor eax, eax
        pc = 0x6dc81c; continue;
      case 0x6dc81c:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x2f) | 0) >>> 0), 32); // 6dc81c: cmp eax, dword ptr [ebp + 0x2f]
        if (R.zf) { pc = 0x6dc87c; continue; } // 6dc81f: je 0x6dc87c
        pc = 0x6dc821; continue;
      case 0x6dc821:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dc821: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dc827: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6dc828: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc82d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6dc82f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6dc84e; continue; } // 6dc834: je 0x6dc84e
        pc = 0x6dc836; continue;
      case 0x6dc836:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dc836: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6dc839: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dc83f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6dc842: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc845: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dc847: add edx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 6dc849: lea edi, [edx + ecx*4]
        pc = 0x6dc850; continue; // 6dc84c: jmp 0x6dc850
      case 0x6dc84e:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dc84e: xor edi, edi
        pc = 0x6dc850; continue;
      case 0x6dc850:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc850: mov eax, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dc853: push 1
        R.push(0x0); // 6dc855: push 0
        R.push((R.eax >>> 0)); // 6dc857: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6dc858: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6dc85d: add esp, 0xc
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6dc860: cmp edi, eax
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dc862: mov edi, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x6dc87c; continue; } // 6dc866: je 0x6dc87c
        pc = 0x6dc868; continue;
      case 0x6dc868:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc868: mov al, byte ptr [esp + 0x18]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dc86c: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dc86f: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0x278) | 0) >>> 0, (R.esi >>> 0)); // 6dc871: mov dword ptr [esp + ecx*4 + 0x278], esi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dc878: mov byte ptr [esp + 0x18], al
        pc = 0x6dc87c; continue;
      case 0x6dc87c:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6dc87c: add ebx, 4
        R.sub((R.ebx >>> 0), 0xc8, 32); // 6dc87f: cmp ebx, 0xc8
        if (R.cL) { pc = 0x6dc6b9; continue; } // 6dc885: jl 0x6dc6b9
        pc = 0x6dc88b; continue;
      case 0x6dc88b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc88b: mov al, byte ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6dc88f: mov edi, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc893: test al, al
        if (R.zf) { pc = 0x6dc92c; continue; } // 6dc895: je 0x6dc92c
        pc = 0x6dc89b; continue;
      case 0x6dc89b:
        R.edx = (((R.esp + 0x278) | 0)) | 0; // 6dc89b: lea edx, [esp + 0x278]
        R.push((R.edi >>> 0)); // 6dc8a2: push edi
        R.push((R.edx >>> 0)); // 6dc8a3: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dc8a4: mov ecx, ebp
        R.call(0x6e1940, { n: 2, thisEcx: true, calleeClean: true }); // 6dc8a6: call 0x6e1940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc8ab: test eax, eax
        R.m.w32(((R.ebp + 0x3b) | 0) >>> 0, (R.eax >>> 0)); // 6dc8ad: mov dword ptr [ebp + 0x3b], eax
        if (!R.zf) { pc = 0x6dc92c; continue; } // 6dc8b0: jne 0x6dc92c
        pc = 0x6dc8b2; continue;
      case 0x6dc8b2:
        R.eax = (((R.esp + 0x46c) | 0)) | 0; // 6dc8b2: lea eax, [esp + 0x46c]
        R.ecx = (((R.esp + 0x36c) | 0)) | 0; // 6dc8b9: lea ecx, [esp + 0x36c]
        R.push((R.eax >>> 0)); // 6dc8c0: push eax
        R.push((R.ecx >>> 0)); // 6dc8c1: push ecx
        R.push(0x0); // 6dc8c2: push 0
        R.push(0x0); // 6dc8c4: push 0
        R.push(0xa15da4); // 6dc8c6: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dc8cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dc8d0: add esp, 0x14
        R.edx = (((R.esp + 0x46c) | 0)) | 0; // 6dc8d3: lea edx, [esp + 0x46c]
        R.eax = (((R.esp + 0x36c) | 0)) | 0; // 6dc8da: lea eax, [esp + 0x36c]
        R.push(0x302); // 6dc8e1: push 0x302
        R.push((R.edx >>> 0)); // 6dc8e6: push edx
        R.push((R.eax >>> 0)); // 6dc8e7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dc8e8: call 0x90d130
        R.push((R.eax >>> 0)); // 6dc8ed: push eax
        R.push(0x9870e8); // 6dc8ee: push 0x9870e8
        R.push(0xae24d0); // 6dc8f3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dc8f8: call 0x944c9f
        R.push(0x0); // 6dc8fd: push 0
        R.push(0xae24d0); // 6dc8ff: push 0xae24d0
        R.push(0x9870e0); // 6dc904: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dc909: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dc90e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6dc911: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dc91b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dc920: call 0x5a8f60
        R.push(0xffffffff); // 6dc925: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dc927: call 0x945934
        pc = 0x6dc92c; continue;
      case 0x6dc92c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc92c: mov al, byte ptr [ebp + 0x19]
        R.esi = (0x8520c2) | 0; // 6dc92f: mov esi, 0x8520c2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc934: test al, al
        if (!R.zf) { pc = 0x6dc93f; continue; } // 6dc936: jne 0x6dc93f
        pc = 0x6dc938; continue;
      case 0x6dc938:
        R.esi = (0xa520c2) | 0; // 6dc938: mov esi, 0xa520c2
        pc = 0x6dc994; continue; // 6dc93d: jmp 0x6dc994
      case 0x6dc93f:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc93f: mov ecx, dword ptr [ebp + 0x2f]
        R.push(0x0); // 6dc942: push 0
        R.push(0x0); // 6dc944: push 0
        R.push(0x1); // 6dc946: push 1
        R.push(0x1); // 6dc948: push 1
        R.push((R.ecx >>> 0)); // 6dc94a: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dc94b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dc950: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc953: test eax, eax
        if (R.zf) { pc = 0x6dc994; continue; } // 6dc955: je 0x6dc994
        pc = 0x6dc957; continue;
      case 0x6dc957:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc957: mov edx, dword ptr [ebp + 0x2f]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6dc95a: mov eax, dword ptr [edx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc960: test eax, eax
        if (R.zf) { pc = 0x6dc994; continue; } // 6dc962: je 0x6dc994
        pc = 0x6dc964; continue;
      case 0x6dc964:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6dc964: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6dc96a: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6dc96b: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dc970: test eax, eax
        if (R.zf) { pc = 0x6dc994; continue; } // 6dc972: je 0x6dc994
        pc = 0x6dc974; continue;
      case 0x6dc974:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc974: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6dc977: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6dc97d: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6dc97e: mov ecx, dword ptr [0xb63c98]
        R.push(0x3); // 6dc984: push 3
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6dc986: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dc98b: test al, al
        if (R.zf) { pc = 0x6dc994; continue; } // 6dc98d: je 0x6dc994
        pc = 0x6dc98f; continue;
      case 0x6dc98f:
        R.esi = (0xc520c2) | 0; // 6dc98f: mov esi, 0xc520c2
        pc = 0x6dc994; continue;
      case 0x6dc994:
        R.edx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6dc994: mov edx, dword ptr [ebp + 0x1b]
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc997: mov eax, dword ptr [ebp + 0x2f]
        R.push(0x0); // 6dc99a: push 0
        R.push(0x0); // 6dc99c: push 0
        R.push(0x0); // 6dc99e: push 0
        R.push(0x0); // 6dc9a0: push 0
        R.push(0x0); // 6dc9a2: push 0
        R.push((R.edx >>> 0)); // 6dc9a4: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6dc9a5: mov edx, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 6dc9a9: push ebp
        R.push((R.eax >>> 0)); // 6dc9aa: push eax
        R.ecx = (((R.esp + 0x58c) | 0)) | 0; // 6dc9ab: lea ecx, [esp + 0x58c]
        R.push((R.esi >>> 0)); // 6dc9b2: push esi
        R.push((R.ecx >>> 0)); // 6dc9b3: push ecx
        R.push(0x0); // 6dc9b4: push 0
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 6dc9b6: lea eax, [esp + 0x7c]
        R.push((R.edx >>> 0)); // 6dc9ba: push edx
        R.push((R.eax >>> 0)); // 6dc9bb: push eax
        R.ecx = (((R.esp + 0x2ac) | 0)) | 0; // 6dc9bc: lea ecx, [esp + 0x2ac]
        R.push((R.edi >>> 0)); // 6dc9c3: push edi
        R.push((R.ecx >>> 0)); // 6dc9c4: push ecx
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6dc9c5: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6dc9ca: add esp, 0x3c
        pc = 0x6dc9cd; continue;
      case 0x6dc9cd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x760) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dc9cd: mov bl, byte ptr [esp + 0x760]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6dc9d4: cmp bl, 2
        if (!R.zf) { pc = 0x6dc9f1; continue; } // 6dc9d7: jne 0x6dc9f1
        pc = 0x6dc9d9; continue;
      case 0x6dc9d9:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dc9d9: movsx edx, byte ptr [ebp + 0x19]
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dc9dd: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dc9e0: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 6dc9e6: push 0
        R.push(0x0); // 6dc9e8: push 0
        R.push((R.edx >>> 0)); // 6dc9ea: push edx
        R.push((R.eax >>> 0)); // 6dc9eb: push eax
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6dc9ec: call 0x896fe0
        pc = 0x6dc9f1; continue;
      case 0x6dc9f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dc9f1: xor eax, eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6dc9f3: mov byte ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6dc9f8: mov dword ptr [esp + 0x20], eax
        pc = 0x6dc9fc; continue;
      case 0x6dc9fc:
        R.ecx = (R.m.u32(((R.ebp + 0x27) | 0) >>> 0)) | 0; // 6dc9fc: mov ecx, dword ptr [ebp + 0x27]
        R.esi = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 6dc9ff: mov esi, dword ptr [eax + ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6dca02: test esi, esi
        if (R.zf) { pc = 0x6dcd64; continue; } // 6dca04: je 0x6dcd64
        pc = 0x6dca0a; continue;
      case 0x6dca0a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6dca0a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dca0d: test eax, eax
        if (R.zf) { pc = 0x6dcd64; continue; } // 6dca0f: je 0x6dcd64
        pc = 0x6dca15; continue;
      case 0x6dca15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dca15: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dca18: test al, al
        if (!R.zf) { pc = 0x6dca37; continue; } // 6dca1a: jne 0x6dca37
        pc = 0x6dca1c; continue;
      case 0x6dca1c:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x10, 8); // 6dca1c: cmp byte ptr [esi + 0x18], 0x10
        if (!R.cL) { pc = 0x6dca37; continue; } // 6dca20: jge 0x6dca37
        pc = 0x6dca22; continue;
      case 0x6dca22:
        R.edx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dca22: mov edx, dword ptr [ebp + 0x37]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 6dca25: mov eax, dword ptr [edx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dca28: test eax, eax
        if (R.zf) { pc = 0x6dca37; continue; } // 6dca2a: je 0x6dca37
        pc = 0x6dca2c; continue;
      case 0x6dca2c:
        R.sub(R.m.u16(((R.eax + 0x69) | 0) >>> 0), 0xa, 16); // 6dca2c: cmp word ptr [eax + 0x69], 0xa
        if (!R.cLE) { pc = 0x6dcd64; continue; } // 6dca31: jg 0x6dcd64
        pc = 0x6dca37; continue;
      case 0x6dca37:
        R.sub(R.m.u8(((R.ebp + 0x1a) | 0) >>> 0), 0x3, 8); // 6dca37: cmp byte ptr [ebp + 0x1a], 3
        if (R.zf) { pc = 0x6dcafc; continue; } // 6dca3b: je 0x6dcafc
        pc = 0x6dca41; continue;
      case 0x6dca41:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dca41: mov eax, dword ptr [ebp + 0x2f]
        R.push(0x0); // 6dca44: push 0
        R.push(0x0); // 6dca46: push 0
        R.push(0x1); // 6dca48: push 1
        R.push(0x0); // 6dca4a: push 0
        R.push((R.eax >>> 0)); // 6dca4c: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dca4d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dca52: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dca55: test eax, eax
        if (R.zf) { pc = 0x6dcab3; continue; } // 6dca57: je 0x6dcab3
        pc = 0x6dca59; continue;
      case 0x6dca59:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dca59: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6dca5c: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dca5d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dca62: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dca65: test eax, eax
        if (R.zf) { pc = 0x6dca78; continue; } // 6dca67: je 0x6dca78
        pc = 0x6dca69; continue;
      case 0x6dca69:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x8, 8); // 6dca69: test byte ptr [esi + 0x5e], 8
        if (R.zf) { pc = 0x6dcd64; continue; } // 6dca6d: je 0x6dcd64
        pc = 0x6dca73; continue;
      case 0x6dca73:
        pc = 0x6dcb16; continue; // 6dca73: jmp 0x6dcb16
      case 0x6dca78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dca78: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dca7b: test al, al
        if (R.zf) { pc = 0x6dcaa1; continue; } // 6dca7d: je 0x6dcaa1
        pc = 0x6dca7f; continue;
      case 0x6dca7f:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x1, 8); // 6dca7f: test byte ptr [esi + 0x5e], 1
        if (R.zf) { pc = 0x6dcaa1; continue; } // 6dca83: je 0x6dcaa1
        pc = 0x6dca85; continue;
      case 0x6dca85:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dca85: mov ecx, dword ptr [0xde1d08]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dca8b: movsx edx, al
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dca8e: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dca91: push edx
        R.push((R.esi >>> 0)); // 6dca92: push esi
        R.push((R.eax >>> 0)); // 6dca93: push eax
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dca94: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dca99: cmp al, 0xff
        if (R.zf) { pc = 0x6dcd64; continue; } // 6dca9b: je 0x6dcd64
        pc = 0x6dcaa1; continue;
      case 0x6dcaa1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcaa1: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcaa4: test al, al
        if (!R.zf) { pc = 0x6dcb16; continue; } // 6dcaa6: jne 0x6dcb16
        pc = 0x6dcaa8; continue;
      case 0x6dcaa8:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x2, 8); // 6dcaa8: test byte ptr [esi + 0x5e], 2
        if (R.zf) { pc = 0x6dcb16; continue; } // 6dcaac: je 0x6dcb16
        pc = 0x6dcaae; continue;
      case 0x6dcaae:
        pc = 0x6dcd64; continue; // 6dcaae: jmp 0x6dcd64
      case 0x6dcab3:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6dcab3: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6dcab5: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6dcaba: cmp ecx, eax
        if (!R.cL) { pc = 0x6dcb16; continue; } // 6dcabc: jge 0x6dcb16
        pc = 0x6dcabe; continue;
      case 0x6dcabe:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcabe: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dcac1: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dcac2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dcac7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcaca: test eax, eax
        if (R.zf) { pc = 0x6dcada; continue; } // 6dcacc: je 0x6dcada
        pc = 0x6dcace; continue;
      case 0x6dcace:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x4, 8); // 6dcace: test byte ptr [esi + 0x5e], 4
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dcad2: jne 0x6dcd64
        pc = 0x6dcad8; continue;
      case 0x6dcad8:
        pc = 0x6dcb16; continue; // 6dcad8: jmp 0x6dcb16
      case 0x6dcada:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcada: mov cl, byte ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dcade: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dcae0: test cl, cl
        if (R.cLE) { pc = 0x6dcb16; continue; } // 6dcae2: jle 0x6dcb16
        pc = 0x6dcae4; continue;
      case 0x6dcae4:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dcae4: movsx edx, al
        R.sub(R.m.u32(((R.esp + R.edx * 4 + 0x56c) | 0) >>> 0), (R.esi >>> 0), 32); // 6dcae7: cmp dword ptr [esp + edx*4 + 0x56c], esi
        if (R.zf) { pc = 0x6dcd64; continue; } // 6dcaee: je 0x6dcd64
        pc = 0x6dcaf4; continue;
      case 0x6dcaf4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dcaf4: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6dcaf6: cmp al, cl
        if (R.cL) { pc = 0x6dcae4; continue; } // 6dcaf8: jl 0x6dcae4
        pc = 0x6dcafa; continue;
      case 0x6dcafa:
        pc = 0x6dcb16; continue; // 6dcafa: jmp 0x6dcb16
      case 0x6dcafc:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcafc: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dcaff: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dcb00: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dcb05: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcb08: test eax, eax
        if (R.zf) { pc = 0x6dcb16; continue; } // 6dcb0a: je 0x6dcb16
        pc = 0x6dcb0c; continue;
      case 0x6dcb0c:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x8, 8); // 6dcb0c: test byte ptr [esi + 0x5e], 8
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dcb10: jne 0x6dcd64
        pc = 0x6dcb16; continue;
      case 0x6dcb16:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcb16: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6dcb19: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dcb1a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dcb1f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcb22: test eax, eax
        if (!R.zf) { pc = 0x6dcb66; continue; } // 6dcb24: jne 0x6dcb66
        pc = 0x6dcb26; continue;
      case 0x6dcb26:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcb26: mov edx, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6dcb29: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 6dcb2f: push eax
        R.push((R.edx >>> 0)); // 6dcb30: push edx
        R.push((R.esi >>> 0)); // 6dcb31: push esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 6dcb32: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcb37: test eax, eax
        if (R.zf) { pc = 0x6dcb66; continue; } // 6dcb39: je 0x6dcb66
        pc = 0x6dcb3b; continue;
      case 0x6dcb3b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcb3b: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dcb3e: jne 0x6dcd64
        pc = 0x6dcb44; continue;
      case 0x6dcb44:
        R.eax = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dcb44: movsx eax, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcb48: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dcb4b: push eax
        R.push((R.esi >>> 0)); // 6dcb4c: push esi
        R.push((R.ecx >>> 0)); // 6dcb4d: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dcb4e: mov ecx, dword ptr [0xde1d08]
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dcb54: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dcb59: cmp al, 0xff
        if (R.cLE) { pc = 0x6dcd64; continue; } // 6dcb5b: jle 0x6dcd64
        pc = 0x6dcb61; continue;
      case 0x6dcb61:
        pc = 0x6dcd4d; continue; // 6dcb61: jmp 0x6dcd4d
      case 0x6dcb66:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6dcb66: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 6dcb6c: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 6dcb6d: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6dcb72: cmp al, 2
        if (R.zf) { pc = 0x6dcd2f; continue; } // 6dcb74: je 0x6dcd2f
        pc = 0x6dcb7a; continue;
      case 0x6dcb7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcb7a: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcb7d: test al, al
        if (R.zf) { pc = 0x6dcb95; continue; } // 6dcb7f: je 0x6dcb95
        pc = 0x6dcb81; continue;
      case 0x6dcb81:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6dcb81: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 6dcb87: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 6dcb88: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcb8d: test al, al
        if (!R.zf) { pc = 0x6dcd2f; continue; } // 6dcb8f: jne 0x6dcd2f
        pc = 0x6dcb95; continue;
      case 0x6dcb95:
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dcb95: mov eax, dword ptr [ebp + 0x37]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6dcb98: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6dcbb5; continue; } // 6dcb9b: je 0x6dcbb5
        pc = 0x6dcb9d; continue;
      case 0x6dcb9d:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6dcb9d: mov ecx, dword ptr [eax + 0x14]
        R.push(0x0); // 6dcba0: push 0
        R.push(0x1); // 6dcba2: push 1
        R.push((R.ecx >>> 0)); // 6dcba4: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6dcba5: mov ecx, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 6dcbab: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 6dcbac: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcbb1: test eax, eax
        if (!R.zf) { pc = 0x6dcbef; continue; } // 6dcbb3: jne 0x6dcbef
        pc = 0x6dcbb5; continue;
      case 0x6dcbb5:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcbb5: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6dcbb8: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 6dcbbe: push 0
        R.push(0x0); // 6dcbc0: push 0
        R.push((R.eax >>> 0)); // 6dcbc2: push eax
        R.push(0xae2c90); // 6dcbc3: push 0xae2c90
        R.push((R.esi >>> 0)); // 6dcbc8: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 6dcbc9: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcbce: test eax, eax
        if (!R.zf) { pc = 0x6dccb1; continue; } // 6dcbd0: jne 0x6dccb1
        pc = 0x6dcbd6; continue;
      case 0x6dcbd6:
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dcbd6: mov eax, dword ptr [ebp + 0x37]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6dcbd9: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6dcc26; continue; } // 6dcbdc: je 0x6dcc26
        pc = 0x6dcbde; continue;
      case 0x6dcbde:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6dcbde: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 6dcbe4: push eax
        R.push((R.esi >>> 0)); // 6dcbe5: push esi
        R.call(0x8cf5e0, { n: 2, thisEcx: true, calleeClean: true }); // 6dcbe6: call 0x8cf5e0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcbeb: test al, al
        if (R.zf) { pc = 0x6dcc26; continue; } // 6dcbed: je 0x6dcc26
        pc = 0x6dcbef; continue;
      case 0x6dcbef:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcbef: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dcbf2: jne 0x6dcd64
        pc = 0x6dcbf8; continue;
      case 0x6dcbf8:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dcbf8: movsx edx, byte ptr [ebp + 0x19]
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcbfc: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dcbff: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6dcc05: push edx
        R.push((R.esi >>> 0)); // 6dcc06: push esi
        R.push((R.eax >>> 0)); // 6dcc07: push eax
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dcc08: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dcc0d: cmp al, 0xff
        if (R.cLE) { pc = 0x6dcd64; continue; } // 6dcc0f: jle 0x6dcd64
        pc = 0x6dcc15; continue;
      case 0x6dcc15:
        R.ecx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dcc15: movsx ecx, byte ptr [ebp + 0x19]
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcc19: mov edx, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dcc1c: push 1
        R.push((R.ecx >>> 0)); // 6dcc1e: push ecx
        R.push((R.esi >>> 0)); // 6dcc1f: push esi
        R.push((R.edx >>> 0)); // 6dcc20: push edx
        pc = 0x6dcd59; continue; // 6dcc21: jmp 0x6dcd59
      case 0x6dcc26:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dcc26: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dcc2c: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dcc2d: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcc32: test eax, eax
        if (R.zf) { pc = 0x6dcce5; continue; } // 6dcc34: je 0x6dcce5
        pc = 0x6dcc3a; continue;
      case 0x6dcc3a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dcc3a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dcc40: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6dcc41: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcc46: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6dcc48: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6dcc67; continue; } // 6dcc4d: je 0x6dcc67
        pc = 0x6dcc4f; continue;
      case 0x6dcc4f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dcc4f: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6dcc52: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dcc58: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6dcc5b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dcc5e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dcc60: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6dcc62: lea eax, [edx + ecx*4]
        pc = 0x6dcc69; continue; // 6dcc65: jmp 0x6dcc69
      case 0x6dcc67:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dcc67: xor eax, eax
        pc = 0x6dcc69; continue;
      case 0x6dcc69:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x2f) | 0) >>> 0), 32); // 6dcc69: cmp eax, dword ptr [ebp + 0x2f]
        if (R.zf) { pc = 0x6dccb1; continue; } // 6dcc6c: je 0x6dccb1
        pc = 0x6dcc6e; continue;
      case 0x6dcc6e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6dcc6e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6dcc74: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6dcc75: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcc7a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6dcc7c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6dcc9b; continue; } // 6dcc81: je 0x6dcc9b
        pc = 0x6dcc83; continue;
      case 0x6dcc83:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6dcc83: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6dcc86: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6dcc8c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6dcc8f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dcc92: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dcc94: add edx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 6dcc96: lea edi, [edx + ecx*4]
        pc = 0x6dcc9d; continue; // 6dcc99: jmp 0x6dcc9d
      case 0x6dcc9b:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dcc9b: xor edi, edi
        pc = 0x6dcc9d; continue;
      case 0x6dcc9d:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcc9d: mov eax, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dcca0: push 1
        R.push(0x0); // 6dcca2: push 0
        R.push((R.eax >>> 0)); // 6dcca4: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6dcca5: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6dccaa: add esp, 0xc
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6dccad: cmp edi, eax
        if (!R.zf) { pc = 0x6dcce5; continue; } // 6dccaf: jne 0x6dcce5
        pc = 0x6dccb1; continue;
      case 0x6dccb1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dccb1: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dccb4: jne 0x6dcd64
        pc = 0x6dccba; continue;
      case 0x6dccba:
        R.ecx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dccba: movsx ecx, byte ptr [ebp + 0x19]
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dccbe: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6dccc1: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dccc2: mov ecx, dword ptr [0xde1d08]
        R.push((R.esi >>> 0)); // 6dccc8: push esi
        R.push((R.edx >>> 0)); // 6dccc9: push edx
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dccca: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dcccf: cmp al, 0xff
        if (R.cLE) { pc = 0x6dcd64; continue; } // 6dccd1: jle 0x6dcd64
        pc = 0x6dccd7; continue;
      case 0x6dccd7:
        R.eax = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dccd7: movsx eax, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dccdb: mov ecx, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dccde: push 1
        R.push((R.eax >>> 0)); // 6dcce0: push eax
        R.push((R.esi >>> 0)); // 6dcce1: push esi
        R.push((R.ecx >>> 0)); // 6dcce2: push ecx
        pc = 0x6dcd59; continue; // 6dcce3: jmp 0x6dcd59
      case 0x6dcce5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcce5: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd19; continue; } // 6dcce8: jne 0x6dcd19
        pc = 0x6dccea; continue;
      case 0x6dccea:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dccea: movsx edx, byte ptr [ebp + 0x19]
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dccee: mov eax, dword ptr [ebp + 0x2f]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dccf1: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6dccf7: push edx
        R.push((R.esi >>> 0)); // 6dccf8: push esi
        R.push((R.eax >>> 0)); // 6dccf9: push eax
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dccfa: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dccff: cmp al, 0xff
        if (R.cLE) { pc = 0x6dcd19; continue; } // 6dcd01: jle 0x6dcd19
        pc = 0x6dcd03; continue;
      case 0x6dcd03:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x13) | 0) >>> 0), 8); // 6dcd03: cmp al, byte ptr [esp + 0x13]
        if (!R.cL) { pc = 0x6dcd19; continue; } // 6dcd07: jge 0x6dcd19
        pc = 0x6dcd09; continue;
      case 0x6dcd09:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dcd09: movsx ecx, al
        R.m.w8(((R.esp + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dcd0c: mov byte ptr [esp + 0x2e], bl
        R.m.w8(((R.esp + R.ecx + 0x90) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dcd10: mov byte ptr [esp + ecx + 0x90], bl
        pc = 0x6dcd64; continue; // 6dcd17: jmp 0x6dcd64
      case 0x6dcd19:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcd19: mov al, byte ptr [esp + 0x18]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dcd1d: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dcd20: inc al
        R.m.w32(((R.esp + R.edx * 4 + 0x278) | 0) >>> 0, (R.esi >>> 0)); // 6dcd22: mov dword ptr [esp + edx*4 + 0x278], esi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dcd29: mov byte ptr [esp + 0x18], al
        pc = 0x6dcd64; continue; // 6dcd2d: jmp 0x6dcd64
      case 0x6dcd2f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcd2f: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd64; continue; } // 6dcd32: jne 0x6dcd64
        pc = 0x6dcd34; continue;
      case 0x6dcd34:
        R.eax = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dcd34: movsx eax, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcd38: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dcd3b: push eax
        R.push((R.esi >>> 0)); // 6dcd3c: push esi
        R.push((R.ecx >>> 0)); // 6dcd3d: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dcd3e: mov ecx, dword ptr [0xde1d08]
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 6dcd44: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6dcd49: cmp al, 0xff
        if (R.cLE) { pc = 0x6dcd64; continue; } // 6dcd4b: jle 0x6dcd64
        pc = 0x6dcd4d; continue;
      case 0x6dcd4d:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dcd4d: movsx edx, byte ptr [ebp + 0x19]
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcd51: mov eax, dword ptr [ebp + 0x2f]
        R.push(0x1); // 6dcd54: push 1
        R.push((R.edx >>> 0)); // 6dcd56: push edx
        R.push((R.esi >>> 0)); // 6dcd57: push esi
        R.push((R.eax >>> 0)); // 6dcd58: push eax
        pc = 0x6dcd59; continue;
      case 0x6dcd59:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dcd59: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 6dcd5f: call 0x896c60
        pc = 0x6dcd64; continue;
      case 0x6dcd64:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dcd64: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6dcd68: add eax, 4
        R.sub((R.eax >>> 0), 0xc8, 32); // 6dcd6b: cmp eax, 0xc8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6dcd70: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x6dc9fc; continue; } // 6dcd74: jl 0x6dc9fc
        pc = 0x6dcd7a; continue;
      case 0x6dcd7a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcd7a: cmp bl, 1
        if (!R.zf) { pc = 0x6dcd90; continue; } // 6dcd7d: jne 0x6dcd90
        pc = 0x6dcd7f; continue;
      case 0x6dcd7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcd7f: mov al, byte ptr [esp + 0x2e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcd83: test al, al
        if (!R.zf) { pc = 0x6dcd90; continue; } // 6dcd85: jne 0x6dcd90
        pc = 0x6dcd87; continue;
      case 0x6dcd87:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6dcd87: mov bl, 2
        R.m.w8(((R.esp + 0x760) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dcd89: mov byte ptr [esp + 0x760], bl
        pc = 0x6dcd90; continue;
      case 0x6dcd90:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcd90: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6dcd93: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dcd94: call 0x53b900
        R.esi = ((R.eax >>> 0)) | 0; // 6dcd99: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcd9b: mov al, byte ptr [ebp + 0x19]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dcd9e: add esp, 4
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 6dcda1: neg esi
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6dcda3: sbb esi, esi
        R.esi = (R.logic((R.esi >>> 0) & 0x1fbffd2, 32)) | 0; // 6dcda5: and esi, 0x1fbffd2
        R.esi = (R.add((R.esi >>> 0), 0xca0ca, 32)) | 0; // 6dcdab: add esi, 0xca0ca
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcdb1: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6dcdb3: mov dword ptr [esp + 0x14], esi
        if (R.zf) { pc = 0x6dcdc4; continue; } // 6dcdb7: je 0x6dcdc4
        pc = 0x6dcdb9; continue;
      case 0x6dcdb9:
        R.esi = (R.logic((R.esi >>> 0) | 0x20100, 32)) | 0; // 6dcdb9: or esi, 0x20100
        pc = 0x6dce9a; continue; // 6dcdbf: jmp 0x6dce9a
      case 0x6dcdc4:
        R.edx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dcdc4: mov edx, dword ptr [ebp + 0x37]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcdc7: mov al, byte ptr [edx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6dcdca: cmp al, 1
        if (R.zf) { pc = 0x6dcdd2; continue; } // 6dcdcc: je 0x6dcdd2
        pc = 0x6dcdce; continue;
      case 0x6dcdce:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6dcdce: cmp al, 9
        if (!R.zf) { pc = 0x6dce16; continue; } // 6dcdd0: jne 0x6dce16
        pc = 0x6dcdd2; continue;
      case 0x6dcdd2:
        R.push(0x7d0); // 6dcdd2: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dcdd7: call 0x90cfc0
        R.push(0xfffff060); // 6dcddc: push 0xfffff060
        R.edi = ((R.eax >>> 0)) | 0; // 6dcde1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dcde3: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dcde8: mov edx, dword ptr [ebp + 0x2f]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6dcdeb: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x764) | 0) >>> 0)) | 0; // 6dcded: mov eax, dword ptr [esp + 0x764]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dcdf4: add esp, 8
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dcdf7: movsx ecx, word ptr [eax + 0x80]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dcdfe: movsx eax, word ptr [edx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6dce05: sub eax, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dce07: cmp eax, edi
        if (R.cLE) { pc = 0x6dce16; continue; } // 6dce09: jle 0x6dce16
        pc = 0x6dce0b; continue;
      case 0x6dce0b:
        R.esi = (R.logic((R.esi >>> 0) | 0x100, 32)) | 0; // 6dce0b: or esi, 0x100
        pc = 0x6dcea0; continue; // 6dce11: jmp 0x6dcea0
      case 0x6dce16:
        R.edi = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dce16: mov edi, dword ptr [ebp + 0x2f]
        R.push(0xbb8); // 6dce19: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dce1e: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x760) | 0) >>> 0)) | 0; // 6dce23: mov edx, dword ptr [esp + 0x760]
        R.eax = (R.add((R.eax >>> 0), 0xbb8, 32)) | 0; // 6dce2a: add eax, 0xbb8
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dce2f: movsx ecx, word ptr [edi + 0x80]
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dce36: movsx edx, word ptr [edx + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6dce3d: sub ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dce3f: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6dce42: cmp ecx, eax
        if (R.cLE) { pc = 0x6dce53; continue; } // 6dce44: jle 0x6dce53
        pc = 0x6dce46; continue;
      case 0x6dce46:
        R.esi = (R.logic((R.esi >>> 0) | 0x100, 32)) | 0; // 6dce46: or esi, 0x100
        R.push((R.edi >>> 0)); // 6dce4c: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6dce4d: mov dword ptr [esp + 0x18], esi
        pc = 0x6dce80; continue; // 6dce51: jmp 0x6dce80
      case 0x6dce53:
        R.sub(R.m.u8(((R.ebp + 0x1a) | 0) >>> 0), 0x3, 8); // 6dce53: cmp byte ptr [ebp + 0x1a], 3
        if (!R.zf) { pc = 0x6dce94; continue; } // 6dce57: jne 0x6dce94
        pc = 0x6dce59; continue;
      case 0x6dce59:
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dce59: mov eax, dword ptr [ebp + 0x37]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dce5c: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6dce5e: cmp eax, -1
        if (R.cLE) { pc = 0x6dce7c; continue; } // 6dce61: jle 0x6dce7c
        pc = 0x6dce63; continue;
      case 0x6dce63:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6dce63: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6dce69: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dce6c: test eax, eax
        if (R.zf) { pc = 0x6dce7c; continue; } // 6dce6e: je 0x6dce7c
        pc = 0x6dce70; continue;
      case 0x6dce70:
        R.push((R.edi >>> 0)); // 6dce70: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 6dce71: mov ecx, eax
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6dce73: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dce78: test eax, eax
        if (R.zf) { pc = 0x6dce94; continue; } // 6dce7a: je 0x6dce94
        pc = 0x6dce7c; continue;
      case 0x6dce7c:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dce7c: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dce7f: push edx
        pc = 0x6dce80; continue;
      case 0x6dce80:
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6dce80: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dce85: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dce88: test eax, eax
        if (!R.zf) { pc = 0x6dcea4; continue; } // 6dce8a: jne 0x6dcea4
        pc = 0x6dce8c; continue;
      case 0x6dce8c:
        R.esi = (R.logic((R.esi >>> 0) | 0x10000, 32)) | 0; // 6dce8c: or esi, 0x10000
        pc = 0x6dcea0; continue; // 6dce92: jmp 0x6dcea0
      case 0x6dce94:
        R.esi = (R.logic((R.esi >>> 0) | 0x100, 32)) | 0; // 6dce94: or esi, 0x100
        pc = 0x6dce9a; continue;
      case 0x6dce9a:
        R.esi = (R.logic((R.esi >>> 0) ^ 0x80000, 32)) | 0; // 6dce9a: xor esi, 0x80000
        pc = 0x6dcea0; continue;
      case 0x6dcea0:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6dcea0: mov dword ptr [esp + 0x14], esi
        pc = 0x6dcea4; continue;
      case 0x6dcea4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcea4: mov al, byte ptr [ebp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcea7: test al, al
        if (R.zf) { pc = 0x6dceb5; continue; } // 6dcea9: je 0x6dceb5
        pc = 0x6dceab; continue;
      case 0x6dceab:
        R.esi = (R.logic((R.esi >>> 0) | 0x800000, 32)) | 0; // 6dceab: or esi, 0x800000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6dceb1: mov dword ptr [esp + 0x14], esi
        pc = 0x6dceb5; continue;
      case 0x6dceb5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dceb5: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dceb9: test al, al
        if (R.zf) { pc = 0x6dd03b; continue; } // 6dcebb: je 0x6dd03b
        pc = 0x6dcec1; continue;
      case 0x6dcec1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6dcec1: cmp bl, 2
        if (!R.zf) { pc = 0x6dd03b; continue; } // 6dcec4: jne 0x6dd03b
        pc = 0x6dceca; continue;
      case 0x6dceca:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6dceca: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x278) | 0)) | 0; // 6dcece: lea ecx, [esp + 0x278]
        R.push((R.eax >>> 0)); // 6dced5: push eax
        R.push((R.ecx >>> 0)); // 6dced6: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dced7: mov ecx, ebp
        R.call(0x6e1940, { n: 2, thisEcx: true, calleeClean: true }); // 6dced9: call 0x6e1940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcede: test eax, eax
        R.m.w32(((R.ebp + 0x3b) | 0) >>> 0, (R.eax >>> 0)); // 6dcee0: mov dword ptr [ebp + 0x3b], eax
        if (!R.zf) { pc = 0x6dcf5f; continue; } // 6dcee3: jne 0x6dcf5f
        pc = 0x6dcee5; continue;
      case 0x6dcee5:
        R.edx = (((R.esp + 0x46c) | 0)) | 0; // 6dcee5: lea edx, [esp + 0x46c]
        R.eax = (((R.esp + 0x36c) | 0)) | 0; // 6dceec: lea eax, [esp + 0x36c]
        R.push((R.edx >>> 0)); // 6dcef3: push edx
        R.push((R.eax >>> 0)); // 6dcef4: push eax
        R.push(0x0); // 6dcef5: push 0
        R.push(0x0); // 6dcef7: push 0
        R.push(0xa15da4); // 6dcef9: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dcefe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dcf03: add esp, 0x14
        R.ecx = (((R.esp + 0x46c) | 0)) | 0; // 6dcf06: lea ecx, [esp + 0x46c]
        R.edx = (((R.esp + 0x36c) | 0)) | 0; // 6dcf0d: lea edx, [esp + 0x36c]
        R.push(0x42b); // 6dcf14: push 0x42b
        R.push((R.ecx >>> 0)); // 6dcf19: push ecx
        R.push((R.edx >>> 0)); // 6dcf1a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dcf1b: call 0x90d130
        R.push((R.eax >>> 0)); // 6dcf20: push eax
        R.push(0x9870e8); // 6dcf21: push 0x9870e8
        R.push(0xae24d0); // 6dcf26: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dcf2b: call 0x944c9f
        R.push(0x0); // 6dcf30: push 0
        R.push(0xae24d0); // 6dcf32: push 0xae24d0
        R.push(0x9870e0); // 6dcf37: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dcf3c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dcf41: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6dcf44: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dcf4e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dcf53: call 0x5a8f60
        R.push(0xffffffff); // 6dcf58: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dcf5a: call 0x945934
        pc = 0x6dcf5f; continue;
      case 0x6dcf5f:
        R.logic((R.esi >>> 0) & 0x80000, 32); // 6dcf5f: test esi, 0x80000
        if (R.zf) { pc = 0x6dd03b; continue; } // 6dcf65: je 0x6dd03b
        pc = 0x6dcf6b; continue;
      case 0x6dcf6b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dcf6b: xor bl, bl
        pc = 0x6dcf6d; continue;
      case 0x6dcf6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dcf6d: mov al, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dcf71: xor cl, cl
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dcf73: movsx esi, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dcf76: test al, al
        R.m.w16(((R.esp + R.esi * 2 + 0x40) | 0) >>> 0, 0xd8f0); // 6dcf78: mov word ptr [esp + esi*2 + 0x40], 0xd8f0
        R.m.w16(((R.esp + R.esi * 2 + 0x24) | 0) >>> 0, 0xffff); // 6dcf7f: mov word ptr [esp + esi*2 + 0x24], 0xffff
        if (R.cLE) { pc = 0x6dd017; continue; } // 6dcf86: jle 0x6dd017
        pc = 0x6dcf8c; continue;
      case 0x6dcf8c:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dcf8c: mov di, word ptr [esp + 0x24]
        R.eax = (((R.esp + 0x278) | 0)) | 0; // 6dcf91: lea eax, [esp + 0x278]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6dcf98: mov dword ptr [esp + 0x20], eax
        pc = 0x6dcf9c; continue;
      case 0x6dcf9c:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dcf9c: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6dcfa0: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dcfa2: test eax, eax
        if (R.zf) { pc = 0x6dd002; continue; } // 6dcfa4: je 0x6dd002
        pc = 0x6dcfa6; continue;
      case 0x6dcfa6:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dcfa6: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 6dcfa8: cmp edx, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x6dd002; continue; } // 6dcfae: jge 0x6dd002
        pc = 0x6dcfb0; continue;
      case 0x6dcfb0:
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6dcfb0: mov edx, dword ptr [eax + 0x61]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6dcfb3: test edx, edx
        if (R.zf) { pc = 0x6dd002; continue; } // 6dcfb5: je 0x6dd002
        pc = 0x6dcfb7; continue;
      case 0x6dcfb7:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6dcfb7: test bl, bl
        if (R.zf) { pc = 0x6dcfe0; continue; } // 6dcfb9: je 0x6dcfe0
        pc = 0x6dcfbb; continue;
      case 0x6dcfbb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6dcfbb: cmp bl, 1
        if (!R.zf) { pc = 0x6dcfcb; continue; } // 6dcfbe: jne 0x6dcfcb
        pc = 0x6dcfc0; continue;
      case 0x6dcfc0:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6dcfc0: movsx ax, cl
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6dcfc4: cmp di, ax
        if (!R.zf) { pc = 0x6dcfe0; continue; } // 6dcfc7: jne 0x6dcfe0
        pc = 0x6dcfc9; continue;
      case 0x6dcfc9:
        pc = 0x6dd002; continue; // 6dcfc9: jmp 0x6dd002
      case 0x6dcfcb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6dcfcb: cmp bl, 2
        if (!R.zf) { pc = 0x6dd002; continue; } // 6dcfce: jne 0x6dd002
        pc = 0x6dcfd0; continue;
      case 0x6dcfd0:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6dcfd0: movsx ax, cl
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6dcfd4: cmp di, ax
        if (R.zf) { pc = 0x6dd002; continue; } // 6dcfd7: je 0x6dd002
        pc = 0x6dcfd9; continue;
      case 0x6dcfd9:
        R.sub(R.m.u16(((R.esp + 0x26) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6dcfd9: cmp word ptr [esp + 0x26], ax
        if (R.zf) { pc = 0x6dd002; continue; } // 6dcfde: je 0x6dd002
        pc = 0x6dcfe0; continue;
      case 0x6dcfe0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dcfe0: mov ax, word ptr [edx + 0xd]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0xb) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6dcfe4: add ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + R.esi * 2 + 0x40) | 0) >>> 0), 16); // 6dcfe8: cmp ax, word ptr [esp + esi*2 + 0x40]
        if (R.cLE) { pc = 0x6dd002; continue; } // 6dcfed: jle 0x6dd002
        pc = 0x6dcfef; continue;
      case 0x6dcfef:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6dcfef: movsx dx, cl
        R.m.w16(((R.esp + R.esi * 2 + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6dcff3: mov word ptr [esp + esi*2 + 0x24], dx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dcff8: mov di, word ptr [esp + 0x24]
        R.m.w16(((R.esp + R.esi * 2 + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dcffd: mov word ptr [esp + esi*2 + 0x40], ax
        pc = 0x6dd002; continue;
      case 0x6dd002:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dd002: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd006: mov al, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd00a: inc cl
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6dd00c: add edx, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6dd00f: cmp cl, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6dd011: mov dword ptr [esp + 0x20], edx
        if (R.cL) { pc = 0x6dcf9c; continue; } // 6dd015: jl 0x6dcf9c
        pc = 0x6dd017; continue;
      case 0x6dd017:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dd017: mov ax, word ptr [esp + esi*2 + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6dd01c: cmp ax, 0xffff
        if (R.cLE) { pc = 0x6dd030; continue; } // 6dd020: jle 0x6dd030
        pc = 0x6dd022; continue;
      case 0x6dd022:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6dd022: movsx eax, ax
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x278) | 0) >>> 0)) | 0; // 6dd025: mov ecx, dword ptr [esp + eax*4 + 0x278]
        R.m.w32(((R.ebp + R.esi * 4 + 0x6) | 0) >>> 0, (R.ecx >>> 0)); // 6dd02c: mov dword ptr [ebp + esi*4 + 6], ecx
        pc = 0x6dd030; continue;
      case 0x6dd030:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd030: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6dd032: cmp bl, 3
        if (R.cL) { pc = 0x6dcf6d; continue; } // 6dd035: jl 0x6dcf6d
        pc = 0x6dd03b; continue;
      case 0x6dd03b:
        R.edx = (R.m.u32(((R.esp + 0x760) | 0) >>> 0)) | 0; // 6dd03b: mov edx, dword ptr [esp + 0x760]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6dd042: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6dd046: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6dd04a: push edx
        R.push((R.eax >>> 0)); // 6dd04b: push eax
        R.edx = (((R.esp + 0x280) | 0)) | 0; // 6dd04c: lea edx, [esp + 0x280]
        R.push((R.ecx >>> 0)); // 6dd053: push ecx
        R.push((R.edx >>> 0)); // 6dd054: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dd055: mov ecx, ebp
        R.call(0x6e0230, { n: 4, thisEcx: true, calleeClean: true }); // 6dd057: call 0x6e0230
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd05c: movsx eax, byte ptr [esp + 0x13]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dd061: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dd063: xor bl, bl
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6dd065: xor esi, esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dd067: cmp eax, edi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd069: mov byte ptr [esp + 0x12], bl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd06d: mov byte ptr [esp + 0x20], bl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd071: mov byte ptr [esp + 0x40], bl
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6dd075: mov dword ptr [esp + 0x30], eax
        if (R.cLE) { pc = 0x6dd2c9; continue; } // 6dd079: jle 0x6dd2c9
        pc = 0x6dd07f; continue;
      case 0x6dd07f:
        R.sub(R.m.u8(((R.esp + 0x760) | 0) >>> 0), 0x1, 8); // 6dd07f: cmp byte ptr [esp + 0x760], 1
        if (!R.zf) { pc = 0x6dd1ae; continue; } // 6dd087: jne 0x6dd1ae
        pc = 0x6dd08d; continue;
      case 0x6dd08d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x90) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd08d: mov al, byte ptr [esp + esi + 0x90]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd094: test al, al
        if (!R.zf) { pc = 0x6dd2bc; continue; } // 6dd096: jne 0x6dd2bc
        pc = 0x6dd09c; continue;
      case 0x6dd09c:
        R.sub((R.esi >>> 0), 0xa, 32); // 6dd09c: cmp esi, 0xa
        if (!R.cLE) { pc = 0x6dd108; continue; } // 6dd09f: jg 0x6dd108
        pc = 0x6dd0a1; continue;
      case 0x6dd0a1:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd0a1: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x0); // 6dd0a4: push 0
        R.push((R.esi >>> 0)); // 6dd0a6: push esi
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd0a7: movsx edi, bl
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6dd0aa: call 0x5b2ae0
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd0af: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x1); // 6dd0b2: push 1
        R.push((R.esi >>> 0)); // 6dd0b4: push esi
        R.m.w16(((R.esp + R.edi * 2 + 0xf0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd0b5: mov word ptr [esp + edi*2 + 0xf0], ax
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6dd0bd: call 0x5b2ae0
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd0c2: mov ecx, dword ptr [ebp + 0x2b]
        R.push((R.esi >>> 0)); // 6dd0c5: push esi
        R.m.w16(((R.esp + R.edi * 2 + 0x218) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd0c6: mov word ptr [esp + edi*2 + 0x218], ax
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6dd0ce: call 0x5b5270
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd0d3: mov ecx, dword ptr [ebp + 0x2b]
        R.m.w32(((R.esp + R.edi * 8 + 0x5bc) | 0) >>> 0, (R.eax >>> 0)); // 6dd0d6: mov dword ptr [esp + edi*8 + 0x5bc], eax
        R.push((R.esi >>> 0)); // 6dd0dd: push esi
        R.m.w32(((R.esp + R.edi * 8 + 0x5c4) | 0) >>> 0, (R.edx >>> 0)); // 6dd0de: mov dword ptr [esp + edi*8 + 0x5c4], edx
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd0e5: call 0x5b57c0
        R.m.w8(((R.esp + R.edi + 0xb4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd0ea: mov byte ptr [esp + edi + 0xb4], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd0f1: mov al, byte ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd0f5: inc al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd0f7: inc bl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd0f9: mov byte ptr [esp + 0x20], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd0fd: mov byte ptr [esp + 0x12], bl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dd101: xor edi, edi
        pc = 0x6dd2bc; continue; // 6dd103: jmp 0x6dd2bc
      case 0x6dd108:
        R.edi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd108: movsx edi, byte ptr [esp + 0x12]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dd10d: xor eax, eax
        R.push(0xa); // 6dd10f: push 0xa
        R.m.w32(((R.esp + R.edi * 8 + 0x5c0) | 0) >>> 0, (R.eax >>> 0)); // 6dd111: mov dword ptr [esp + edi*8 + 0x5c0], eax
        R.m.w32(((R.esp + R.edi * 8 + 0x5c4) | 0) >>> 0, (R.eax >>> 0)); // 6dd118: mov dword ptr [esp + edi*8 + 0x5c4], eax
        R.m.w8(((R.esp + R.edi + 0xb8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd11f: mov byte ptr [esp + edi + 0xb8], al
        R.ebx = (((R.esp + R.edi * 2 + 0xec) | 0)) | 0; // 6dd126: lea ebx, [esp + edi*2 + 0xec]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dd12d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dd132: add esp, 4
        R.sub((R.esi >>> 0), 0xc, 32); // 6dd135: cmp esi, 0xc
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd138: mov word ptr [ebx], ax
        R.m.w16(((R.esp + R.edi * 2 + 0x214) | 0) >>> 0, 0x0); // 6dd13b: mov word ptr [esp + edi*2 + 0x214], 0
        if (!R.zf) { pc = 0x6dd170; continue; } // 6dd145: jne 0x6dd170
        pc = 0x6dd147; continue;
      case 0x6dd147:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd147: mov al, byte ptr [esp + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd14b: test al, al
        if (!R.zf) { pc = 0x6dd170; continue; } // 6dd14d: jne 0x6dd170
        pc = 0x6dd14f; continue;
      case 0x6dd14f:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0xe, 8); // 6dd14f: cmp byte ptr [esp + 0x13], 0xe
        if (!R.cLE) { pc = 0x6dd164; continue; } // 6dd154: jg 0x6dd164
        pc = 0x6dd156; continue;
      case 0x6dd156:
        R.push(0x14); // 6dd156: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dd158: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dd15d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd160: test eax, eax
        if (!R.zf) { pc = 0x6dd170; continue; } // 6dd162: jne 0x6dd170
        pc = 0x6dd164; continue;
      case 0x6dd164:
        R.m.w16(((R.ebx) | 0) >>> 0, 0x1); // 6dd164: mov word ptr [ebx], 1
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, 0x1); // 6dd169: mov byte ptr [esp + 0x2f], 1
        pc = 0x6dd193; continue; // 6dd16e: jmp 0x6dd193
      case 0x6dd170:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dd170: mov ax, word ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 6dd173: cmp ax, 3
        if (!R.cL) { pc = 0x6dd180; continue; } // 6dd177: jge 0x6dd180
        pc = 0x6dd179; continue;
      case 0x6dd179:
        R.m.w16(((R.ebx) | 0) >>> 0, 0x4); // 6dd179: mov word ptr [ebx], 4
        pc = 0x6dd193; continue; // 6dd17e: jmp 0x6dd193
      case 0x6dd180:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6dd180: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 6dd182: cmp ax, 6
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6dd186: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dd189: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffd0, 32)) | 0; // 6dd18a: and ecx, 0xffffffd0
        R.ecx = (R.add((R.ecx >>> 0), 0x40, 32)) | 0; // 6dd18d: add ecx, 0x40
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6dd190: mov word ptr [ebx], cx
        pc = 0x6dd193; continue;
      case 0x6dd193:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd193: mov al, byte ptr [esp + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd197: mov bl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd19b: inc al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd19d: inc bl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd19f: mov byte ptr [esp + 0x40], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd1a3: mov byte ptr [esp + 0x12], bl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dd1a7: xor edi, edi
        pc = 0x6dd2bc; continue; // 6dd1a9: jmp 0x6dd2bc
      case 0x6dd1ae:
        R.sub((R.esi >>> 0), 0xa, 32); // 6dd1ae: cmp esi, 0xa
        if (!R.cLE) { pc = 0x6dd214; continue; } // 6dd1b1: jg 0x6dd214
        pc = 0x6dd1b3; continue;
      case 0x6dd1b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd1b3: mov al, byte ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd1b7: mov ecx, dword ptr [ebp + 0x2b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd1ba: inc bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd1bc: inc al
        R.push((R.edi >>> 0)); // 6dd1be: push edi
        R.push((R.esi >>> 0)); // 6dd1bf: push esi
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd1c0: mov byte ptr [esp + 0x1a], bl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd1c4: mov byte ptr [esp + 0x28], al
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6dd1c8: call 0x5b2ae0
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd1cd: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x1); // 6dd1d0: push 1
        R.push((R.esi >>> 0)); // 6dd1d2: push esi
        R.m.w16(((R.esp + R.esi * 2 + 0xf0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd1d3: mov word ptr [esp + esi*2 + 0xf0], ax
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6dd1db: call 0x5b2ae0
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd1e0: mov ecx, dword ptr [ebp + 0x2b]
        R.push((R.esi >>> 0)); // 6dd1e3: push esi
        R.m.w16(((R.esp + R.esi * 2 + 0x218) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd1e4: mov word ptr [esp + esi*2 + 0x218], ax
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6dd1ec: call 0x5b5270
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd1f1: mov ecx, dword ptr [ebp + 0x2b]
        R.m.w32(((R.esp + R.esi * 8 + 0x5bc) | 0) >>> 0, (R.eax >>> 0)); // 6dd1f4: mov dword ptr [esp + esi*8 + 0x5bc], eax
        R.push((R.esi >>> 0)); // 6dd1fb: push esi
        R.m.w32(((R.esp + R.esi * 8 + 0x5c4) | 0) >>> 0, (R.edx >>> 0)); // 6dd1fc: mov dword ptr [esp + esi*8 + 0x5c4], edx
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd203: call 0x5b57c0
        R.m.w8(((R.esp + R.esi + 0xb4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd208: mov byte ptr [esp + esi + 0xb4], al
        pc = 0x6dd2bc; continue; // 6dd20f: jmp 0x6dd2bc
      case 0x6dd214:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd214: mov al, byte ptr [esp + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd218: inc bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd21a: inc al
        R.m.w32(((R.esp + R.esi * 8 + 0x5bc) | 0) >>> 0, (R.edi >>> 0)); // 6dd21c: mov dword ptr [esp + esi*8 + 0x5bc], edi
        R.push(0xa); // 6dd223: push 0xa
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd225: mov byte ptr [esp + 0x16], bl
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd229: mov byte ptr [esp + 0x44], al
        R.m.w32(((R.esp + R.esi * 8 + 0x5c4) | 0) >>> 0, (R.edi >>> 0)); // 6dd22d: mov dword ptr [esp + esi*8 + 0x5c4], edi
        R.m.w8(((R.esp + R.esi + 0xb8) | 0) >>> 0, 0x0); // 6dd234: mov byte ptr [esp + esi + 0xb8], 0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dd23c: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd241: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dd244: add esp, 4
        R.sub((R.esi >>> 0), 0xc, 32); // 6dd247: cmp esi, 0xc
        R.m.w16(((R.esp + R.esi * 2 + 0xe8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6dd24a: mov word ptr [esp + esi*2 + 0xe8], ax
        R.m.w16(((R.esp + R.edx * 2 + 0x214) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6dd252: mov word ptr [esp + edx*2 + 0x214], di
        if (!R.zf) { pc = 0x6dd28a; continue; } // 6dd25a: jne 0x6dd28a
        pc = 0x6dd25c; continue;
      case 0x6dd25c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd25c: mov al, byte ptr [esp + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd260: test al, al
        if (!R.zf) { pc = 0x6dd28a; continue; } // 6dd262: jne 0x6dd28a
        pc = 0x6dd264; continue;
      case 0x6dd264:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0xe, 8); // 6dd264: cmp byte ptr [esp + 0x13], 0xe
        if (!R.cLE) { pc = 0x6dd279; continue; } // 6dd269: jg 0x6dd279
        pc = 0x6dd26b; continue;
      case 0x6dd26b:
        R.push(0xa); // 6dd26b: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6dd26d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dd272: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd275: test eax, eax
        if (!R.zf) { pc = 0x6dd28a; continue; } // 6dd277: jne 0x6dd28a
        pc = 0x6dd279; continue;
      case 0x6dd279:
        R.m.w16(((R.esp + 0x100) | 0) >>> 0, 0x1); // 6dd279: mov word ptr [esp + 0x100], 1
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, 0x1); // 6dd283: mov byte ptr [esp + 0x2f], 1
        pc = 0x6dd2bc; continue; // 6dd288: jmp 0x6dd2bc
      case 0x6dd28a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0xe8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dd28a: mov ax, word ptr [esp + esi*2 + 0xe8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 6dd292: cmp ax, 3
        if (!R.cL) { pc = 0x6dd2a4; continue; } // 6dd296: jge 0x6dd2a4
        pc = 0x6dd298; continue;
      case 0x6dd298:
        R.m.w16(((R.esp + R.esi * 2 + 0xe8) | 0) >>> 0, 0x4); // 6dd298: mov word ptr [esp + esi*2 + 0xe8], 4
        pc = 0x6dd2bc; continue; // 6dd2a2: jmp 0x6dd2bc
      case 0x6dd2a4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6dd2a4: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 6dd2a6: cmp ax, 6
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6dd2aa: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dd2ad: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffd0, 32)) | 0; // 6dd2ae: and ecx, 0xffffffd0
        R.ecx = (R.add((R.ecx >>> 0), 0x40, 32)) | 0; // 6dd2b1: add ecx, 0x40
        R.m.w16(((R.esp + R.esi * 2 + 0xe8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6dd2b4: mov word ptr [esp + esi*2 + 0xe8], cx
        pc = 0x6dd2bc; continue;
      case 0x6dd2bc:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd2bc: mov eax, dword ptr [esp + 0x30]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6dd2c0: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6dd2c1: cmp esi, eax
        if (R.cL) { pc = 0x6dd07f; continue; } // 6dd2c3: jl 0x6dd07f
        pc = 0x6dd2c9; continue;
      case 0x6dd2c9:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd2c9: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edi >>> 0)); // 6dd2cc: push edi
        R.push((R.edi >>> 0)); // 6dd2cd: push edi
        R.push(0x1); // 6dd2ce: push 1
        R.push(0x1); // 6dd2d0: push 1
        R.push((R.edx >>> 0)); // 6dd2d2: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dd2d3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dd2d8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd2db: test eax, eax
        if (R.zf) { pc = 0x6dd326; continue; } // 6dd2dd: je 0x6dd326
        pc = 0x6dd2df; continue;
      case 0x6dd2df:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd2df: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd2e2: test al, al
        if (!R.zf) { pc = 0x6dd326; continue; } // 6dd2e4: jne 0x6dd326
        pc = 0x6dd2e6; continue;
      case 0x6dd2e6:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd2e6: mov eax, dword ptr [ebp + 0x2f]
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6dd2e9: mov eax, dword ptr [eax + 0xcf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dd2ef: cmp eax, edi
        if (R.zf) { pc = 0x6dd326; continue; } // 6dd2f1: je 0x6dd326
        pc = 0x6dd2f3; continue;
      case 0x6dd2f3:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6dd2f3: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6dd2f9: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6dd2fa: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd2ff: test eax, eax
        if (R.zf) { pc = 0x6dd326; continue; } // 6dd301: je 0x6dd326
        pc = 0x6dd303; continue;
      case 0x6dd303:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd303: mov ecx, dword ptr [ebp + 0x2f]
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6dd306: mov edx, dword ptr [ecx + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6dd30c: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 6dd312: push edx
        R.push(0x3); // 6dd313: push 3
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6dd315: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd31a: test al, al
        if (R.zf) { pc = 0x6dd326; continue; } // 6dd31c: je 0x6dd326
        pc = 0x6dd31e; continue;
      case 0x6dd31e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.logic(R.m.u32(((R.esp + 0x14) | 0) >>> 0) | 0x400000, 32)); // 6dd31e: or dword ptr [esp + 0x14], 0x400000
        pc = 0x6dd326; continue;
      case 0x6dd326:
        R.eax = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd326: mov eax, dword ptr [ebp + 0x2b]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 6dd329: lea ecx, [esp + 0x214]
        R.push((R.ecx >>> 0)); // 6dd330: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6dd331: mov ecx, dword ptr [ebp + 0x1b]
        R.eax = (R.m.u32(((R.eax + 0x584) | 0) >>> 0)) | 0; // 6dd334: mov eax, dword ptr [eax + 0x584]
        R.edx = (((R.esp + 0xb8) | 0)) | 0; // 6dd33a: lea edx, [esp + 0xb8]
        R.push((R.eax >>> 0)); // 6dd341: push eax
        R.eax = (((R.esp + 0x5c4) | 0)) | 0; // 6dd342: lea eax, [esp + 0x5c4]
        R.push((R.edx >>> 0)); // 6dd349: push edx
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd34a: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dd34d: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6dd34e: mov eax, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 6dd352: push edi
        R.push((R.ecx >>> 0)); // 6dd353: push ecx
        R.push((R.ebp >>> 0)); // 6dd354: push ebp
        R.push((R.edx >>> 0)); // 6dd355: push edx
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6dd356: mov edx, dword ptr [esp + 0x60]
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 6dd35a: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 6dd361: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6dd362: mov eax, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 6dd366: push ecx
        R.push((R.edx >>> 0)); // 6dd367: push edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6dd368: mov edx, dword ptr [esp + 0x44]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6dd36c: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 6dd373: push eax
        R.push((R.ecx >>> 0)); // 6dd374: push ecx
        R.eax = (((R.esp + 0x2ac) | 0)) | 0; // 6dd375: lea eax, [esp + 0x2ac]
        R.push((R.edx >>> 0)); // 6dd37c: push edx
        R.push((R.eax >>> 0)); // 6dd37d: push eax
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6dd37e: call 0x6e2000
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6dd383: mov ecx, dword ptr [esp + 0x6c]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6dd387: add esp, 0x3c
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6dd38a: lea eax, [ecx - 1]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dd38d: cmp eax, edi
        if (R.cLE) { pc = 0x6dd44e; continue; } // 6dd38f: jle 0x6dd44e
        pc = 0x6dd395; continue;
      case 0x6dd395:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6dd395: mov dword ptr [esp + 0x20], 1
        R.edi = (((R.esp + 0x14c) | 0)) | 0; // 6dd39d: lea edi, [esp + 0x14c]
        pc = 0x6dd3a4; continue;
      case 0x6dd3a4:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd3a4: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dd3a8: mov ecx, dword ptr [esp + 0x20]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6dd3ac: cmp ecx, eax
        if (!R.cL) { pc = 0x6dd43c; continue; } // 6dd3ae: jge 0x6dd43c
        pc = 0x6dd3b4; continue;
      case 0x6dd3b4:
        R.esi = ((R.eax >>> 0)) | 0; // 6dd3b4: mov esi, eax
        R.ebx = (((R.edi + 0x4) | 0)) | 0; // 6dd3b6: lea ebx, [edi + 4]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6dd3b9: sub esi, ecx
        pc = 0x6dd3bb; continue;
      case 0x6dd3bb:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6dd3bb: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd3bd: test eax, eax
        if (R.zf) { pc = 0x6dd42e; continue; } // 6dd3bf: je 0x6dd42e
        pc = 0x6dd3c1; continue;
      case 0x6dd3c1:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32); // 6dd3c1: cmp eax, dword ptr [ebx]
        if (!R.zf) { pc = 0x6dd42e; continue; } // 6dd3c3: jne 0x6dd42e
        pc = 0x6dd3c5; continue;
      case 0x6dd3c5:
        R.edx = (((R.esp + 0x46c) | 0)) | 0; // 6dd3c5: lea edx, [esp + 0x46c]
        R.eax = (((R.esp + 0x36c) | 0)) | 0; // 6dd3cc: lea eax, [esp + 0x36c]
        R.push((R.edx >>> 0)); // 6dd3d3: push edx
        R.push((R.eax >>> 0)); // 6dd3d4: push eax
        R.push(0x0); // 6dd3d5: push 0
        R.push(0x0); // 6dd3d7: push 0
        R.push(0xa15da4); // 6dd3d9: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dd3de: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dd3e3: add esp, 0x14
        R.ecx = (((R.esp + 0x46c) | 0)) | 0; // 6dd3e6: lea ecx, [esp + 0x46c]
        R.edx = (((R.esp + 0x36c) | 0)) | 0; // 6dd3ed: lea edx, [esp + 0x36c]
        R.push(0x4c9); // 6dd3f4: push 0x4c9
        R.push((R.ecx >>> 0)); // 6dd3f9: push ecx
        R.push((R.edx >>> 0)); // 6dd3fa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dd3fb: call 0x90d130
        R.push((R.eax >>> 0)); // 6dd400: push eax
        R.push(0x9870e8); // 6dd401: push 0x9870e8
        R.push(0xae24d0); // 6dd406: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dd40b: call 0x944c9f
        R.push(0x0); // 6dd410: push 0
        R.push(0xae24d0); // 6dd412: push 0xae24d0
        R.push(0x9870e0); // 6dd417: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dd41c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dd421: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6dd424: mov dword ptr [0xb67a34], 0
        pc = 0x6dd42e; continue;
      case 0x6dd42e:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6dd42e: add ebx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6dd431: dec esi
        if (!R.zf) { pc = 0x6dd3bb; continue; } // 6dd432: jne 0x6dd3bb
        pc = 0x6dd434; continue;
      case 0x6dd434:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd434: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dd438: mov ecx, dword ptr [esp + 0x20]
        pc = 0x6dd43c; continue;
      case 0x6dd43c:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6dd43c: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 6dd43d: add edi, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6dd440: mov dword ptr [esp + 0x20], ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dd444: dec ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dd445: dec eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6dd446: cmp ecx, eax
        if (R.cL) { pc = 0x6dd3a4; continue; } // 6dd448: jl 0x6dd3a4
        pc = 0x6dd44e; continue;
      case 0x6dd44e:
        R.eax = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dd44e: mov eax, dword ptr [ebp + 0x37]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6dd451: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6dd622; continue; } // 6dd454: je 0x6dd622
        pc = 0x6dd45a; continue;
      case 0x6dd45a:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 6dd45a: lea ecx, [esp + 0x78]
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 6dd45e: lea edx, [esp + 0x14c]
        R.push((R.ecx >>> 0)); // 6dd465: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6dd466: mov ecx, dword ptr [0xde1f54]
        R.push(0x2); // 6dd46c: push 2
        R.push((R.edx >>> 0)); // 6dd46e: push edx
        R.push(0x0); // 6dd46f: push 0
        R.push((R.eax >>> 0)); // 6dd471: push eax
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd472: mov eax, dword ptr [ebp + 0x2f]
        R.m.w8(((R.esp + 0x42) | 0) >>> 0, 0x0); // 6dd475: mov byte ptr [esp + 0x42], 0
        R.push((R.eax >>> 0)); // 6dd47a: push eax
        R.call(0x8cf880, { n: 6, thisEcx: false, calleeClean: true }); // 6dd47b: call 0x8cf880
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd480: test eax, eax
        if (R.zf) { pc = 0x6dd622; continue; } // 6dd482: je 0x6dd622
        pc = 0x6dd488; continue;
      case 0x6dd488:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd488: mov al, byte ptr [esp + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6dd48c: cmp al, 1
        if (R.zf) { pc = 0x6dd498; continue; } // 6dd48e: je 0x6dd498
        pc = 0x6dd490; continue;
      case 0x6dd490:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6dd490: cmp al, 2
        if (R.zf) { pc = 0x6dd622; continue; } // 6dd492: je 0x6dd622
        pc = 0x6dd498; continue;
      case 0x6dd498:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd498: mov bl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd49c: inc al
        R.ecx = (0xb) | 0; // 6dd49e: mov ecx, 0xb
        R.esi = (((R.esp + 0x14c) | 0)) | 0; // 6dd4a3: lea esi, [esp + 0x14c]
        R.edi = (((R.esp + 0x340) | 0)) | 0; // 6dd4aa: lea edi, [esp + 0x340]
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6dd4b1: cmp bl, 0xb
        R.m.w8(((R.esp + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd4b4: mov byte ptr [esp + 0x2e], al
        R.str('rep movsd'); // 6dd4b8: rep movsd dword ptr es:[edi], dword ptr [esi]
        if (R.cLE) { pc = 0x6dd4f9; continue; } // 6dd4ba: jle 0x6dd4f9
        pc = 0x6dd4bc; continue;
      case 0x6dd4bc:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd4bc: mov esi, dword ptr [esp + 0x30]
        R.push(0x4); // 6dd4c0: push 4
        R.ecx = (((R.esi + -0xb) | 0)) | 0; // 6dd4c2: lea ecx, [esi - 0xb]
        R.push((R.ecx >>> 0)); // 6dd4c5: push ecx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 6dd4c6: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dd4cb: add esp, 8
        R.ecx = ((R.eax >>> 0)) | 0; // 6dd4ce: mov ecx, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6dd4d0: cmp bl, 0xb
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dd4d3: mov dword ptr [esp + 0x24], ecx
        if (R.cLE) { pc = 0x6dd501; continue; } // 6dd4d7: jle 0x6dd501
        pc = 0x6dd4d9; continue;
      case 0x6dd4d9:
        R.edx = (((R.esp + 0x178) | 0)) | 0; // 6dd4d9: lea edx, [esp + 0x178]
        R.eax = (((R.esp + 0x178) | 0)) | 0; // 6dd4e0: lea eax, [esp + 0x178]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6dd4e7: sub ecx, edx
        R.edx = (((R.esi + -0xb) | 0)) | 0; // 6dd4e9: lea edx, [esi - 0xb]
        pc = 0x6dd4ec; continue;
      case 0x6dd4ec:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dd4ec: mov esi, dword ptr [eax]
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6dd4ee: mov dword ptr [ecx + eax], esi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6dd4f1: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6dd4f4: dec edx
        if (!R.zf) { pc = 0x6dd4ec; continue; } // 6dd4f5: jne 0x6dd4ec
        pc = 0x6dd4f7; continue;
      case 0x6dd4f7:
        pc = 0x6dd501; continue; // 6dd4f7: jmp 0x6dd501
      case 0x6dd4f9:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6dd4f9: mov dword ptr [esp + 0x24], 0
        pc = 0x6dd501; continue;
      case 0x6dd501:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd501: mov al, byte ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6dd505: mov byte ptr [esp + 0x20], 0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6dd50a: cmp al, bl
        if (R.cLE) { pc = 0x6dd581; continue; } // 6dd50c: jle 0x6dd581
        pc = 0x6dd50e; continue;
      case 0x6dd50e:
        R.push(0x4); // 6dd50e: push 4
        R.push(0x32); // 6dd510: push 0x32
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 6dd512: call 0x945501
        R.edi = ((R.eax >>> 0)) | 0; // 6dd517: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd519: mov al, byte ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dd51d: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd520: test al, al
        if (R.cLE) { pc = 0x6dd583; continue; } // 6dd522: jle 0x6dd583
        pc = 0x6dd524; continue;
      case 0x6dd524:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd524: movsx eax, al
        R.ebx = (((R.esp + 0x278) | 0)) | 0; // 6dd527: lea ebx, [esp + 0x278]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6dd52e: mov dword ptr [esp + 0x40], eax
        pc = 0x6dd532; continue;
      case 0x6dd532:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6dd532: mov ecx, dword ptr [ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dd534: xor dl, dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6dd536: test ecx, ecx
        if (R.zf) { pc = 0x6dd56d; continue; } // 6dd538: je 0x6dd56d
        pc = 0x6dd53a; continue;
      case 0x6dd53a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd53a: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd53e: test al, al
        if (R.cLE) { pc = 0x6dd55d; continue; } // 6dd540: jle 0x6dd55d
        pc = 0x6dd542; continue;
      case 0x6dd542:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd542: mov esi, dword ptr [esp + 0x30]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6dd546: lea eax, [esp + 0x14c]
        pc = 0x6dd54d; continue;
      case 0x6dd54d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 6dd54d: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x6dd553; continue; } // 6dd54f: jne 0x6dd553
        pc = 0x6dd551; continue;
      case 0x6dd551:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6dd551: mov dl, 1
        pc = 0x6dd553; continue;
      case 0x6dd553:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6dd553: add eax, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6dd556: dec esi
        if (!R.zf) { pc = 0x6dd54d; continue; } // 6dd557: jne 0x6dd54d
        pc = 0x6dd559; continue;
      case 0x6dd559:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dd559: test dl, dl
        if (!R.zf) { pc = 0x6dd56d; continue; } // 6dd55b: jne 0x6dd56d
        pc = 0x6dd55d; continue;
      case 0x6dd55d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd55d: mov al, byte ptr [esp + 0x20]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd561: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd564: inc al
        R.m.w32(((R.edi + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 6dd566: mov dword ptr [edi + edx*4], ecx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dd569: mov byte ptr [esp + 0x20], al
        pc = 0x6dd56d; continue;
      case 0x6dd56d:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6dd56d: mov eax, dword ptr [esp + 0x40]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6dd571: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dd574: dec eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6dd575: mov dword ptr [esp + 0x40], eax
        if (!R.zf) { pc = 0x6dd532; continue; } // 6dd579: jne 0x6dd532
        pc = 0x6dd57b; continue;
      case 0x6dd57b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd57b: mov bl, byte ptr [esp + 0x13]
        pc = 0x6dd583; continue; // 6dd57f: jmp 0x6dd583
      case 0x6dd581:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dd581: xor edi, edi
        pc = 0x6dd583; continue;
      case 0x6dd583:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6dd583: mov esi, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 6dd587: lea eax, [esp + 0xb4]
        R.push(0x0); // 6dd58e: push 0
        R.ecx = (((R.esp + 0x5c0) | 0)) | 0; // 6dd590: lea ecx, [esp + 0x5c0]
        R.push((R.eax >>> 0)); // 6dd597: push eax
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 6dd598: lea edx, [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 6dd59f: push ecx
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 6dd5a0: lea eax, [esp + 0xf4]
        R.push((R.edx >>> 0)); // 6dd5a7: push edx
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 6dd5a8: lea ecx, [esp + 0x15c]
        R.push((R.eax >>> 0)); // 6dd5af: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6dd5b0: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 6dd5b4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6dd5b5: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 6dd5b9: push edi
        R.edx = (((R.esp + 0x35c) | 0)) | 0; // 6dd5ba: lea edx, [esp + 0x35c]
        R.push((R.esi >>> 0)); // 6dd5c1: push esi
        R.push((R.edx >>> 0)); // 6dd5c2: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6dd5c3: sub bl, 0xb
        R.push((R.eax >>> 0)); // 6dd5c6: push eax
        R.eax = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6dd5c7: mov eax, dword ptr [ebp + 0x1b]
        R.push((R.ebx >>> 0)); // 6dd5ca: push ebx
        R.push(0xb); // 6dd5cb: push 0xb
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 6dd5cd: lea edx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 6dd5d4: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd5d5: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6dd5d8: push edx
        R.push((R.eax >>> 0)); // 6dd5d9: push eax
        R.push((R.ecx >>> 0)); // 6dd5da: push ecx
        R.call(0x6e8910, { n: 0, thisEcx: false, calleeClean: false }); // 6dd5db: call 0x6e8910
        R.push((R.esi >>> 0)); // 6dd5e0: push esi
        R.call(0x9452ca, { n: 17, thisEcx: true, calleeClean: false }); // 6dd5e1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 6dd5e6: add esp, 0x44
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6dd5e9: test edi, edi
        if (R.zf) { pc = 0x6dd5f6; continue; } // 6dd5eb: je 0x6dd5f6
        pc = 0x6dd5ed; continue;
      case 0x6dd5ed:
        R.push((R.edi >>> 0)); // 6dd5ed: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6dd5ee: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dd5f3: add esp, 4
        pc = 0x6dd5f6; continue;
      case 0x6dd5f6:
        R.ecx = (R.m.u32(((R.ebp + 0x37) | 0) >>> 0)) | 0; // 6dd5f6: mov ecx, dword ptr [ebp + 0x37]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 6dd5f9: lea edx, [esp + 0x78]
        R.push((R.edx >>> 0)); // 6dd5fd: push edx
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd5fe: mov edx, dword ptr [ebp + 0x2f]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 6dd601: lea eax, [esp + 0x150]
        R.push(0x2); // 6dd608: push 2
        R.push((R.eax >>> 0)); // 6dd60a: push eax
        R.push(0x0); // 6dd60b: push 0
        R.push((R.ecx >>> 0)); // 6dd60d: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6dd60e: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 6dd614: push edx
        R.call(0x8cf880, { n: 6, thisEcx: false, calleeClean: true }); // 6dd615: call 0x8cf880
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd61a: test eax, eax
        if (!R.zf) { pc = 0x6dd488; continue; } // 6dd61c: jne 0x6dd488
        pc = 0x6dd622; continue;
      case 0x6dd622:
        R.sub(R.m.u8(((R.esp + 0x760) | 0) >>> 0), 0x1, 8); // 6dd622: cmp byte ptr [esp + 0x760], 1
        if (!R.zf) { pc = 0x6dd6b3; continue; } // 6dd62a: jne 0x6dd6b3
        pc = 0x6dd630; continue;
      case 0x6dd630:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd630: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dd634: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd636: test al, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6dd638: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd63d: mov byte ptr [esp + 0x24], bl
        if (R.cLE) { pc = 0x6dd6b3; continue; } // 6dd641: jle 0x6dd6b3
        pc = 0x6dd643; continue;
      case 0x6dd643:
        R.edi = (((R.esp + 0x90) | 0)) | 0; // 6dd643: lea edi, [esp + 0x90]
        R.esi = (((R.esp + 0x36c) | 0)) | 0; // 6dd64a: lea esi, [esp + 0x36c]
        pc = 0x6dd651; continue;
      case 0x6dd651:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x0, 8); // 6dd651: cmp byte ptr [edi], 0
        if (R.zf) { pc = 0x6dd677; continue; } // 6dd654: je 0x6dd677
        pc = 0x6dd656; continue;
      case 0x6dd656:
        R.eax = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd656: movsx eax, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6dd65a: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd65e: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dd661: push eax
        R.push((R.ecx >>> 0)); // 6dd662: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dd663: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6dd669: push edx
        R.call(0x8968f0, { n: 3, thisEcx: true, calleeClean: true }); // 6dd66a: call 0x8968f0
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 6dd66f: mov dword ptr [esi], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd671: mov al, byte ptr [esp + 0x13]
        pc = 0x6dd68d; continue; // 6dd675: jmp 0x6dd68d
      case 0x6dd677:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd677: mov cl, byte ptr [esp + 0x12]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd67b: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd67e: inc cl
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0x14c) | 0) >>> 0)) | 0; // 6dd680: mov edx, dword ptr [esp + edx*4 + 0x14c]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6dd687: mov byte ptr [esp + 0x12], cl
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 6dd68b: mov dword ptr [esi], edx
        pc = 0x6dd68d; continue;
      case 0x6dd68d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd68d: inc bl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6dd68f: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 6dd690: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6dd693: cmp bl, al
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dd695: mov byte ptr [esp + 0x24], bl
        if (R.cL) { pc = 0x6dd651; continue; } // 6dd699: jl 0x6dd651
        pc = 0x6dd69b; continue;
      case 0x6dd69b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dd69b: test al, al
        if (R.cLE) { pc = 0x6dd6b3; continue; } // 6dd69d: jle 0x6dd6b3
        pc = 0x6dd69f; continue;
      case 0x6dd69f:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd69f: mov ecx, dword ptr [esp + 0x30]
        R.esi = (((R.esp + 0x36c) | 0)) | 0; // 6dd6a3: lea esi, [esp + 0x36c]
        R.edi = (((R.esp + 0x14c) | 0)) | 0; // 6dd6aa: lea edi, [esp + 0x14c]
        R.str('rep movsd'); // 6dd6b1: rep movsd dword ptr es:[edi], dword ptr [esi]
        pc = 0x6dd6b3; continue;
      case 0x6dd6b3:
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 6dd6b3: lea eax, [esp + 0x14c]
        R.push(0xb); // 6dd6ba: push 0xb
        R.push((R.eax >>> 0)); // 6dd6bc: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dd6bd: mov ecx, ebp
        R.call(0x6e1940, { n: 2, thisEcx: true, calleeClean: true }); // 6dd6bf: call 0x6e1940
        R.edi = ((R.eax >>> 0)) | 0; // 6dd6c4: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd6c6: mov eax, dword ptr [esp + 0x30]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6dd6ca: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd6cc: test eax, eax
        if (R.cLE) { pc = 0x6dd730; continue; } // 6dd6ce: jle 0x6dd730
        pc = 0x6dd6d0; continue;
      case 0x6dd6d0:
        R.esi = (((R.esp + 0x14c) | 0)) | 0; // 6dd6d0: lea esi, [esp + 0x14c]
        pc = 0x6dd6d7; continue;
      case 0x6dd6d7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6dd6d7: mov ecx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 6dd6d9: push ebx
        R.push((R.ecx >>> 0)); // 6dd6da: push ecx
        R.push((R.ebx >>> 0)); // 6dd6db: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dd6dc: mov ecx, ebp
        R.call(0x6e0d00, { n: 3, thisEcx: false, calleeClean: true }); // 6dd6de: call 0x6e0d00
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6dd6e3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd6e5: test eax, eax
        if (R.zf) { pc = 0x6dd724; continue; } // 6dd6e7: je 0x6dd724
        pc = 0x6dd6e9; continue;
      case 0x6dd6e9:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd6e9: movsx edx, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dd6ed: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6dd6f3: push edx
        R.push((R.eax >>> 0)); // 6dd6f4: push eax
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd6f5: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.ebx >>> 0)); // 6dd6f8: push ebx
        R.push((R.eax >>> 0)); // 6dd6f9: push eax
        R.call(0x896a90, { n: 4, thisEcx: true, calleeClean: true }); // 6dd6fa: call 0x896a90
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd6ff: mov cl, byte ptr [esp + 0x37]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6dd703: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dd705: inc cl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dd707: cmp eax, edi
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6dd709: mov byte ptr [esp + 0x37], cl
        if (!R.zf) { pc = 0x6dd724; continue; } // 6dd70d: jne 0x6dd724
        pc = 0x6dd70f; continue;
      case 0x6dd70f:
        R.ecx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd70f: movsx ecx, byte ptr [ebp + 0x19]
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dd713: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6dd716: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dd717: mov ecx, dword ptr [0xde1d08]
        R.push((R.ebx >>> 0)); // 6dd71d: push ebx
        R.push((R.edx >>> 0)); // 6dd71e: push edx
        R.call(0x897760, { n: 3, thisEcx: true, calleeClean: true }); // 6dd71f: call 0x897760
        pc = 0x6dd724; continue;
      case 0x6dd724:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6dd724: mov eax, dword ptr [esp + 0x30]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6dd728: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 6dd729: add esi, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6dd72c: cmp ebx, eax
        if (R.cL) { pc = 0x6dd6d7; continue; } // 6dd72e: jl 0x6dd6d7
        pc = 0x6dd730; continue;
      case 0x6dd730:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dd730: mov ecx, ebp
        R.call(0x6ddab0, { n: 0, thisEcx: true, calleeClean: false }); // 6dd732: call 0x6ddab0
        R.edi = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd737: mov edi, dword ptr [ebp + 0x2b]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6dd73a: test edi, edi
        R.eax = ((R.edi >>> 0)) | 0; // 6dd73c: mov eax, edi
        if (!R.zf) { pc = 0x6dd745; continue; } // 6dd73e: jne 0x6dd745
        pc = 0x6dd740; continue;
      case 0x6dd740:
        R.eax = (0xa15934) | 0; // 6dd740: mov eax, 0xa15934
        pc = 0x6dd745; continue;
      case 0x6dd745:
        R.esi = (0xa1594c) | 0; // 6dd745: mov esi, 0xa1594c
        pc = 0x6dd74a; continue;
      case 0x6dd74a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd74a: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dd74c: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 6dd74e: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x6dd76e; continue; } // 6dd750: jne 0x6dd76e
        pc = 0x6dd752; continue;
      case 0x6dd752:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dd752: test cl, cl
        if (R.zf) { pc = 0x6dd76a; continue; } // 6dd754: je 0x6dd76a
        pc = 0x6dd756; continue;
      case 0x6dd756:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd756: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dd759: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 6dd75b: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x6dd76e; continue; } // 6dd75e: jne 0x6dd76e
        pc = 0x6dd760; continue;
      case 0x6dd760:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6dd760: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 6dd763: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dd766: test cl, cl
        if (!R.zf) { pc = 0x6dd74a; continue; } // 6dd768: jne 0x6dd74a
        pc = 0x6dd76a; continue;
      case 0x6dd76a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dd76a: xor eax, eax
        pc = 0x6dd773; continue; // 6dd76c: jmp 0x6dd773
      case 0x6dd76e:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6dd76e: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6dd770: sbb eax, -1
        pc = 0x6dd773; continue;
      case 0x6dd773:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd773: test eax, eax
        if (R.zf) { pc = 0x6dd7bb; continue; } // 6dd775: je 0x6dd7bb
        pc = 0x6dd777; continue;
      case 0x6dd777:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6dd777: test edi, edi
        R.eax = ((R.edi >>> 0)) | 0; // 6dd779: mov eax, edi
        if (!R.zf) { pc = 0x6dd782; continue; } // 6dd77b: jne 0x6dd782
        pc = 0x6dd77d; continue;
      case 0x6dd77d:
        R.eax = (0xa15934) | 0; // 6dd77d: mov eax, 0xa15934
        pc = 0x6dd782; continue;
      case 0x6dd782:
        R.esi = (0xa1593c) | 0; // 6dd782: mov esi, 0xa1593c
        pc = 0x6dd787; continue;
      case 0x6dd787:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd787: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dd789: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 6dd78b: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x6dd7ab; continue; } // 6dd78d: jne 0x6dd7ab
        pc = 0x6dd78f; continue;
      case 0x6dd78f:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dd78f: test cl, cl
        if (R.zf) { pc = 0x6dd7a7; continue; } // 6dd791: je 0x6dd7a7
        pc = 0x6dd793; continue;
      case 0x6dd793:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd793: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dd796: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 6dd798: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x6dd7ab; continue; } // 6dd79b: jne 0x6dd7ab
        pc = 0x6dd79d; continue;
      case 0x6dd79d:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6dd79d: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 6dd7a0: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dd7a3: test cl, cl
        if (!R.zf) { pc = 0x6dd787; continue; } // 6dd7a5: jne 0x6dd787
        pc = 0x6dd7a7; continue;
      case 0x6dd7a7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dd7a7: xor eax, eax
        pc = 0x6dd7b0; continue; // 6dd7a9: jmp 0x6dd7b0
      case 0x6dd7ab:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6dd7ab: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 6dd7ad: sbb eax, -1
        pc = 0x6dd7b0; continue;
      case 0x6dd7b0:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd7b0: test eax, eax
        if (R.zf) { pc = 0x6dd7bb; continue; } // 6dd7b2: je 0x6dd7bb
        pc = 0x6dd7b4; continue;
      case 0x6dd7b4:
        R.esi = (0x1) | 0; // 6dd7b4: mov esi, 1
        pc = 0x6dd7bd; continue; // 6dd7b9: jmp 0x6dd7bd
      case 0x6dd7bb:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6dd7bb: xor esi, esi
        pc = 0x6dd7bd; continue;
      case 0x6dd7bd:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dd7bd: mov ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 6dd7bf: mov dword ptr [esp + 0x24], esi
        R.call(0x6df460, { n: 0, thisEcx: true, calleeClean: false }); // 6dd7c3: call 0x6df460
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dd7c8: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dd7cb: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6dd7cc: cmp eax, 4
        if (!R.cBE) { pc = 0x6dd9eb; continue; } // 6dd7cf: ja 0x6dd9eb
        pc = 0x6dd7d5; continue;
      case 0x6dd7d5:
        pc = [0x6dd7dc, 0x6dd9eb, 0x6dd899, 0x6dd8fd, 0x6dd97b][R.eax >>> 0]; continue; // 6dd7d5: jmp dword ptr [eax*4 + 0x6dda98]
      case 0x6dd7dc:
        R.ecx = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd7dc: mov ecx, dword ptr [ebp + 0x1f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6dd7df: test ecx, ecx
        if (R.zf) { pc = 0x6dd86d; continue; } // 6dd7e1: je 0x6dd86d
        pc = 0x6dd7e7; continue;
      case 0x6dd7e7:
        R.eax = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd7e7: movsx eax, byte ptr [ebp + 0x18]
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd7eb: mov edx, dword ptr [ebp + 0x12]
        R.fpush(R.f32(((R.edx + R.eax * 4 + 0x476a) | 0))); // 6dd7ee: fld dword ptr [edx + eax*4 + 0x476a]
        R.fcom(R.st[0], 2.5); R.fpop(); // 6dd7f5: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dd7fb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dd7fd: test ah, 1
        if (R.zf) { pc = 0x6dd86d; continue; } // 6dd800: je 0x6dd86d
        pc = 0x6dd802; continue;
      case 0x6dd802:
        R.sub(R.m.u8(((R.ecx + 0xe) | 0) >>> 0), 0x6, 8); // 6dd802: cmp byte ptr [ecx + 0xe], 6
        if (R.cLE) { pc = 0x6dd810; continue; } // 6dd806: jle 0x6dd810
        pc = 0x6dd808; continue;
      case 0x6dd808:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6dd808: test esi, esi
        if (!R.zf) { pc = 0x6dda24; continue; } // 6dd80a: jne 0x6dda24
        pc = 0x6dd810; continue;
      case 0x6dd810:
        R.push(0x20000); // 6dd810: push 0x20000
        pc = 0x6dd815; continue;
      case 0x6dd815:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd815: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd818: call 0x5b50d0
        pc = 0x6dd81d; continue;
      case 0x6dd81d:
        R.push(0x800); // 6dd81d: push 0x800
        pc = 0x6dd822; continue;
      case 0x6dd822:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd822: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd825: call 0x5b50d0
        R.push(0x2000); // 6dd82a: push 0x2000
        pc = 0x6dd82f; continue;
      case 0x6dd82f:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd82f: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd832: call 0x5b50d0
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 6dd837: lea ecx, [esp + 0x80]
        R.m.w32(((R.esp + 0x754) | 0) >>> 0, 0xffffffff); // 6dd83e: mov dword ptr [esp + 0x754], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 6dd849: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x74c) | 0) >>> 0)) | 0; // 6dd84e: mov ecx, dword ptr [esp + 0x74c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd855: mov al, byte ptr [esp + 0x37]
        R.edi = (R.pop()) | 0; // 6dd859: pop edi
        R.esi = (R.pop()) | 0; // 6dd85a: pop esi
        R.ebp = (R.pop()) | 0; // 6dd85b: pop ebp
        R.ebx = (R.pop()) | 0; // 6dd85c: pop ebx
        /* fs */ // 6dd85d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x748, 32)) | 0; // 6dd864: add esp, 0x748
        return R.ret(2); // 6dd86a: ret 8
      case 0x6dd86d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6dd86d: test esi, esi
        if (!R.zf) { pc = 0x6dda24; continue; } // 6dd86f: jne 0x6dda24
        pc = 0x6dd875; continue;
      case 0x6dd875:
        R.eax = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd875: movsx eax, byte ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd879: mov ecx, dword ptr [ebp + 0x12]
        R.fpush(R.f32(((R.ecx + R.eax * 4 + 0x476a) | 0))); // 6dd87c: fld dword ptr [ecx + eax*4 + 0x476a]
        R.fcom(R.st[0], 10.0); R.fpop(); // 6dd883: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dd889: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dd88b: test ah, 0x41
        if (R.zf) { pc = 0x6dda24; continue; } // 6dd88e: je 0x6dda24
        pc = 0x6dd894; continue;
      case 0x6dd894:
        pc = 0x6dd810; continue; // 6dd894: jmp 0x6dd810
      case 0x6dd899:
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd899: mov eax, dword ptr [ebp + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd89c: test eax, eax
        if (R.zf) { pc = 0x6dd8e6; continue; } // 6dd89e: je 0x6dd8e6
        pc = 0x6dd8a0; continue;
      case 0x6dd8a0:
        R.sub(R.m.u8(((R.eax + 0xe) | 0) >>> 0), 0x10, 8); // 6dd8a0: cmp byte ptr [eax + 0xe], 0x10
        if (R.cLE) { pc = 0x6dd8ad; continue; } // 6dd8a4: jle 0x6dd8ad
        pc = 0x6dd8a6; continue;
      case 0x6dd8a6:
        R.push(0x20000); // 6dd8a6: push 0x20000
        pc = 0x6dd8b2; continue; // 6dd8ab: jmp 0x6dd8b2
      case 0x6dd8ad:
        R.push(0x8000); // 6dd8ad: push 0x8000
        pc = 0x6dd8b2; continue;
      case 0x6dd8b2:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd8b2: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd8b5: call 0x5b50d0
        R.edx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd8ba: movsx edx, byte ptr [ebp + 0x18]
        R.eax = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd8be: mov eax, dword ptr [ebp + 0x12]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6dd8c1: xor ecx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd8c3: mov bl, byte ptr [edx + eax + 0x1ad]
        R.edx = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd8ca: mov edx, dword ptr [ebp + 0x1f]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6dd8cd: test bl, bl
        R.eax = (((R.m.u8(((R.edx + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd8cf: movsx eax, byte ptr [edx + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6dd8d3: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6dd8d6: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6dd8d7: and ecx, 3
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 6dd8da: add ecx, 0xa
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6dd8dd: cmp eax, ecx
        if (R.cL) { pc = 0x6dd8f3; continue; } // 6dd8df: jl 0x6dd8f3
        pc = 0x6dd8e1; continue;
      case 0x6dd8e1:
        pc = 0x6dd81d; continue; // 6dd8e1: jmp 0x6dd81d
      case 0x6dd8e6:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd8e6: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x8000); // 6dd8e9: push 0x8000
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd8ee: call 0x5b50d0
        pc = 0x6dd8f3; continue;
      case 0x6dd8f3:
        R.push(0x1000); // 6dd8f3: push 0x1000
        pc = 0x6dd822; continue; // 6dd8f8: jmp 0x6dd822
      case 0x6dd8fd:
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd8fd: mov eax, dword ptr [ebp + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd900: test eax, eax
        if (R.zf) { pc = 0x6dd957; continue; } // 6dd902: je 0x6dd957
        pc = 0x6dd904; continue;
      case 0x6dd904:
        R.sub(R.m.u8(((R.eax + 0xe) | 0) >>> 0), 0x12, 8); // 6dd904: cmp byte ptr [eax + 0xe], 0x12
        if (R.cLE) { pc = 0x6dd911; continue; } // 6dd908: jle 0x6dd911
        pc = 0x6dd90a; continue;
      case 0x6dd90a:
        R.push(0x20000); // 6dd90a: push 0x20000
        pc = 0x6dd916; continue; // 6dd90f: jmp 0x6dd916
      case 0x6dd911:
        R.push(0x8000); // 6dd911: push 0x8000
        pc = 0x6dd916; continue;
      case 0x6dd916:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd916: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd919: call 0x5b50d0
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd91e: mov eax, dword ptr [ebp + 0x1f]
        R.sub(R.m.u8(((R.eax + 0xe) | 0) >>> 0), 0xc, 8); // 6dd921: cmp byte ptr [eax + 0xe], 0xc
        if (R.cLE) { pc = 0x6dd964; continue; } // 6dd925: jle 0x6dd964
        pc = 0x6dd927; continue;
      case 0x6dd927:
        R.ecx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd927: movsx ecx, byte ptr [ebp + 0x18]
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd92b: mov edx, dword ptr [ebp + 0x12]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6dd92e: xor ebx, ebx
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd930: movsx eax, byte ptr [eax + 0x13]
        R.sub(R.m.u8(((R.ecx + R.edx + 0x1ad) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6dd934: cmp byte ptr [ecx + edx + 0x1ad], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6dd93b: setle bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6dd93e: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x3, 32)) | 0; // 6dd93f: and ebx, 3
        R.ebx = (R.add((R.ebx >>> 0), 0xa, 32)) | 0; // 6dd942: add ebx, 0xa
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6dd945: cmp eax, ebx
        if (!R.cL) { pc = 0x6dd81d; continue; } // 6dd947: jge 0x6dd81d
        pc = 0x6dd94d; continue;
      case 0x6dd94d:
        R.push(0x1000); // 6dd94d: push 0x1000
        pc = 0x6dd822; continue; // 6dd952: jmp 0x6dd822
      case 0x6dd957:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd957: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x8000); // 6dd95a: push 0x8000
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd95f: call 0x5b50d0
        pc = 0x6dd964; continue;
      case 0x6dd964:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd964: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x800); // 6dd967: push 0x800
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd96c: call 0x5b50d0
        R.push(0x4000); // 6dd971: push 0x4000
        pc = 0x6dd82f; continue; // 6dd976: jmp 0x6dd82f
      case 0x6dd97b:
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd97b: mov eax, dword ptr [ebp + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd97e: test eax, eax
        if (R.zf) { pc = 0x6dd9d4; continue; } // 6dd980: je 0x6dd9d4
        pc = 0x6dd982; continue;
      case 0x6dd982:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd982: mov al, byte ptr [eax + 0xe]
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6dd985: cmp al, 0x10
        if (R.cLE) { pc = 0x6dd990; continue; } // 6dd987: jle 0x6dd990
        pc = 0x6dd989; continue;
      case 0x6dd989:
        R.push(0x10000); // 6dd989: push 0x10000
        pc = 0x6dd9a0; continue; // 6dd98e: jmp 0x6dd9a0
      case 0x6dd990:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6dd990: cmp al, 0xc
        if (R.cLE) { pc = 0x6dd99b; continue; } // 6dd992: jle 0x6dd99b
        pc = 0x6dd994; continue;
      case 0x6dd994:
        R.push(0x20000); // 6dd994: push 0x20000
        pc = 0x6dd9a0; continue; // 6dd999: jmp 0x6dd9a0
      case 0x6dd99b:
        R.push(0x8000); // 6dd99b: push 0x8000
        pc = 0x6dd9a0; continue;
      case 0x6dd9a0:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd9a0: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd9a3: call 0x5b50d0
        R.ecx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd9a8: movsx ecx, byte ptr [ebp + 0x18]
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd9ac: mov edx, dword ptr [ebp + 0x12]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dd9af: xor eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd9b1: mov bl, byte ptr [ecx + edx + 0x1ad]
        R.ecx = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd9b8: mov ecx, dword ptr [ebp + 0x1f]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6dd9bb: test bl, bl
        R.edx = (((R.m.u8(((R.ecx + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd9bd: movsx edx, byte ptr [ecx + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6dd9c1: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6dd9c4: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 6dd9c5: and eax, 3
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6dd9c8: add eax, 0xa
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6dd9cb: cmp edx, eax
        if (R.cL) { pc = 0x6dd9e1; continue; } // 6dd9cd: jl 0x6dd9e1
        pc = 0x6dd9cf; continue;
      case 0x6dd9cf:
        pc = 0x6dd81d; continue; // 6dd9cf: jmp 0x6dd81d
      case 0x6dd9d4:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dd9d4: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x20000); // 6dd9d7: push 0x20000
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dd9dc: call 0x5b50d0
        pc = 0x6dd9e1; continue;
      case 0x6dd9e1:
        R.push(0x1000); // 6dd9e1: push 0x1000
        pc = 0x6dd822; continue; // 6dd9e6: jmp 0x6dd822
      case 0x6dd9eb:
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dd9eb: mov eax, dword ptr [ebp + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dd9ee: test eax, eax
        if (R.zf) { pc = 0x6dd810; continue; } // 6dd9f0: je 0x6dd810
        pc = 0x6dd9f6; continue;
      case 0x6dd9f6:
        R.ecx = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dd9f6: movsx ecx, byte ptr [ebp + 0x18]
        R.esi = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dd9fa: mov esi, dword ptr [ebp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dd9fd: mov al, byte ptr [eax + 0xe]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6dda00: xor edx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dda02: mov cl, byte ptr [ecx + esi + 0x1ad]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dda09: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6dda0b: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6dda0e: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dda0f: and edx, 3
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dda12: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), 0xf, 32)) | 0; // 6dda15: add edx, 0xf
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6dda18: cmp edi, edx
        if (R.cLE) { pc = 0x6dda2e; continue; } // 6dda1a: jle 0x6dda2e
        pc = 0x6dda1c; continue;
      case 0x6dda1c:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6dda1c: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6dda20: test edx, edx
        if (R.zf) { pc = 0x6dda2e; continue; } // 6dda22: je 0x6dda2e
        pc = 0x6dda24; continue;
      case 0x6dda24:
        R.push(0x10000); // 6dda24: push 0x10000
        pc = 0x6dd815; continue; // 6dda29: jmp 0x6dd815
      case 0x6dda2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6dda2e: cmp al, 5
        if (!R.cLE) { pc = 0x6dd810; continue; } // 6dda30: jg 0x6dd810
        pc = 0x6dda36; continue;
      case 0x6dda36:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dda36: test cl, cl
        if (R.zf) { pc = 0x6dd810; continue; } // 6dda38: je 0x6dd810
        pc = 0x6dda3e; continue;
      case 0x6dda3e:
        R.fpush(R.f32(((R.esi + R.ebx * 4 + 0x476a) | 0))); // 6dda3e: fld dword ptr [esi + ebx*4 + 0x476a]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6dda45: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dda4b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dda4d: test ah, 0x41
        if (R.zf) { pc = 0x6dd810; continue; } // 6dda50: je 0x6dd810
        pc = 0x6dda56; continue;
      case 0x6dda56:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6dda56: mov ecx, dword ptr [ebp + 0x2b]
        R.push(0x8000); // 6dda59: push 0x8000
        R.call(0x5b50d0, { n: 1, thisEcx: true, calleeClean: true }); // 6dda5e: call 0x5b50d0
        R.eax = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dda63: movsx eax, byte ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6dda67: mov ecx, dword ptr [ebp + 0x12]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6dda6a: xor edx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dda6c: mov bl, byte ptr [eax + ecx + 0x1ad]
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6dda73: mov eax, dword ptr [ebp + 0x1f]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6dda76: test bl, bl
        R.ecx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dda78: movsx ecx, byte ptr [eax + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6dda7c: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6dda7f: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6dda80: and edx, 3
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6dda83: add edx, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6dda86: cmp ecx, edx
        if (!R.cL) { pc = 0x6dd81d; continue; } // 6dda88: jge 0x6dd81d
        pc = 0x6dda8e; continue;
      case 0x6dda8e:
        R.push(0x1000); // 6dda8e: push 0x1000
        pc = 0x6dd822; continue; // 6dda93: jmp 0x6dd822
      default: throw new Error(`f_6dbc50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
