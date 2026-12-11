// 0x6847c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 442e80=1tc, 447430=2tc, 4a19f0=0t, 4a2450=0t, 4b0700=1, 549ef0=2tc, 54c5b0=2tc, 54c770=2tc, 5e8290=9, 669470=1t, 683ee0=1tc, 685640=1tc, 859e20=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6847c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6847c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6847c0:
        R.push(0xffffffff); // 6847c0: push -1
        R.push(0x95ca21); // 6847c2: push 0x95ca21
        R.eax = (0) | 0; // 6847c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6847cd: push eax
        /* fs */ // 6847ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 6847d5: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 6847db: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 6847dc: mov ebx, dword ptr [esp + 0x234]
        R.push((R.esi >>> 0)); // 6847e3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6847e4: mov esi, ecx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6847e6: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 6847e8: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6847eb: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6847ef: mov dword ptr [esp + 0x1c], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6847f3: mov al, byte ptr [esi + 0xb5]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x0); // 6847f9: mov dword ptr [esp + 0x230], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 684804: test al, al
        if (!R.zf) { pc = 0x684cae; continue; } // 684806: jne 0x684cae
        pc = 0x68480c; continue;
      case 0x68480c:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 68480c: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68480f: test eax, eax
        if (R.zf) { pc = 0x684cae; continue; } // 684811: je 0x684cae
        pc = 0x684817; continue;
      case 0x684817:
        R.sub(R.m.u16(((R.esi + 0xa7) | 0) >>> 0), 0xffff, 16); // 684817: cmp word ptr [esi + 0xa7], -1
        if (!R.zf) { pc = 0x684837; continue; } // 68481f: jne 0x684837
        pc = 0x684821; continue;
      case 0x684821:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684821: mov ax, word ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 684825: test ax, ax
        if (R.cLE) { pc = 0x684837; continue; } // 684828: jle 0x684837
        pc = 0x68482a; continue;
      case 0x68482a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 68482a: dec eax
        { const p = BigInt(((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 68482b: imul ax, word ptr [esi + 0x3c]
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 684830: mov word ptr [esi + 0xa7], ax
        pc = 0x684837; continue;
      case 0x684837:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684837: mov eax, dword ptr [esi + 0xb1]
        R.push((R.ebp >>> 0)); // 68483d: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 68483e: mov ebp, dword ptr [esp + 0x240]
        R.push((R.edi >>> 0)); // 684845: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684846: test eax, eax
        if (R.zf) { pc = 0x6848df; continue; } // 684848: je 0x6848df
        pc = 0x68484e; continue;
      case 0x68484e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68484e: mov cl, byte ptr [eax + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 684851: test cl, cl
        if (!R.zf) { pc = 0x6848df; continue; } // 684853: jne 0x6848df
        pc = 0x684859; continue;
      case 0x684859:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 684859: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x684903; continue; } // 68485d: jne 0x684903
        pc = 0x684863; continue;
      case 0x684863:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 684863: test ebp, ebp
        if (R.zf) { pc = 0x6848df; continue; } // 684865: je 0x6848df
        pc = 0x684867; continue;
      case 0x684867:
        R.eax = (R.m.u32(((R.esi + 0xd1) | 0) >>> 0)) | 0; // 684867: mov eax, dword ptr [esi + 0xd1]
        R.edx = (R.m.u32(((R.esi + 0xd5) | 0) >>> 0)) | 0; // 68486d: mov edx, dword ptr [esi + 0xd5]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 684873: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684877: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 16); // 68487c: cmp cx, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 684880: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x68488b; continue; } // 684884: jne 0x68488b
        pc = 0x684886; continue;
      case 0x684886:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 684886: cmp ax, word ptr [ebx]
        if (R.zf) { pc = 0x6848df; continue; } // 684889: je 0x6848df
        pc = 0x68488b; continue;
      case 0x68488b:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68488b: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 68488e: mov ecx, dword ptr [eax + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 684891: test ecx, ecx
        if (R.zf) { pc = 0x6848df; continue; } // 684893: je 0x6848df
        pc = 0x684895; continue;
      case 0x684895:
        R.push((R.eax >>> 0)); // 684895: push eax
        R.call(0x669470, { n: 1, thisEcx: true, calleeClean: false }); // 684896: call 0x669470
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68489b: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68489e: add esp, 4
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6848a1: lea edx, [eax + eax*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 8 + 0xb63d75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6848a4: mov ax, word ptr [edx*8 + 0xb63d75]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 6848ac: inc ax
        R.sub(((R.eax >>> 0) & 0xffff), 0x16c, 16); // 6848ae: cmp ax, 0x16c
        if (R.cBE) { pc = 0x6848b6; continue; } // 6848b2: jbe 0x6848b6
        pc = 0x6848b4; continue;
      case 0x6848b4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6848b4: xor eax, eax
        pc = 0x6848b6; continue;
      case 0x6848b6:
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6848b6: movsx ecx, word ptr [0xae2c90]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 6848bd: and eax, 0xffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6848c2: cmp eax, ecx
        if (!R.zf) { pc = 0x6848df; continue; } // 6848c4: jne 0x6848df
        pc = 0x6848c6; continue;
      case 0x6848c6:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6848c6: movsx edx, word ptr [esi + 0x40]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6848ca: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6848cc: mov ax, word ptr [0xae2c92]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6848d2: cmp edx, eax
        if (!R.zf) { pc = 0x6848df; continue; } // 6848d4: jne 0x6848df
        pc = 0x6848d6; continue;
      case 0x6848d6:
        R.push(0x0); // 6848d6: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6848d8: mov ecx, esi
        R.call(0x683ee0, { n: 1, thisEcx: true, calleeClean: true }); // 6848da: call 0x683ee0
        pc = 0x6848df; continue;
      case 0x6848df:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 6848df: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x684903; continue; } // 6848e3: jne 0x684903
        pc = 0x6848e5; continue;
      case 0x6848e5:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6848e5: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6848e8: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6848ea: test eax, eax
        if (R.cL) { pc = 0x684903; continue; } // 6848ec: jl 0x684903
        pc = 0x6848ee; continue;
      case 0x6848ee:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6848ee: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 6848f1: push ebp
        R.push((R.ebx >>> 0)); // 6848f2: push ebx
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 6848f3: mov ecx, dword ptr [ecx + edi*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6848f6: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); // 6848f8: call dword ptr [edx + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6848fb: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6848fe: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6848ff: cmp edi, eax
        if (R.cLE) { pc = 0x6848ee; continue; } // 684901: jle 0x6848ee
        pc = 0x684903; continue;
      case 0x684903:
        R.eax = (R.m.u32(((R.esi + 0xc9) | 0) >>> 0)) | 0; // 684903: mov eax, dword ptr [esi + 0xc9]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684909: mov dx, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((R.esi + 0xcd) | 0) >>> 0)) | 0; // 684910: mov ecx, dword ptr [esi + 0xcd]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 684916: mov dword ptr [esp + 0x10], eax
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 68491a: cmp word ptr [esp + 0x12], dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 68491f: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x68494c; continue; } // 684923: jne 0x68494c
        pc = 0x684925; continue;
      case 0x684925:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 684925: cmp ax, word ptr [0xae2c90]
        if (!R.zf) { pc = 0x68494c; continue; } // 68492c: jne 0x68494c
        pc = 0x68492e; continue;
      case 0x68492e:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 68492e: mov eax, dword ptr [esi + 0xdd]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684934: test eax, eax
        if (!R.zf) { pc = 0x68494c; continue; } // 684936: jne 0x68494c
        pc = 0x684938; continue;
      case 0x684938:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 684938: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 68493a: mov ecx, esi
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, 0x0); // 68493c: mov dword ptr [esi + 0xad], 0
        R.callInd(R.m.u32(((R.eax + 0x94) | 0) >>> 0)); // 684946: call dword ptr [eax + 0x94]
        pc = 0x68494c; continue;
      case 0x68494c:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 68494c: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x684acd; continue; } // 684950: jne 0x684acd
        pc = 0x684956; continue;
      case 0x684956:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684956: mov eax, dword ptr [esi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68495c: test eax, eax
        if (R.zf) { pc = 0x684b15; continue; } // 68495e: je 0x684b15
        pc = 0x684964; continue;
      case 0x684964:
        R.eax = (R.m.u32(((R.esi + 0xd1) | 0) >>> 0)) | 0; // 684964: mov eax, dword ptr [esi + 0xd1]
        R.ecx = (R.m.u32(((R.esi + 0xd5) | 0) >>> 0)) | 0; // 68496a: mov ecx, dword ptr [esi + 0xd5]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 684970: mov dword ptr [esp + 0x10], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684974: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 16); // 684979: cmp dx, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 68497d: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x68498c; continue; } // 684981: jne 0x68498c
        pc = 0x684983; continue;
      case 0x684983:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 684983: cmp ax, word ptr [ebx]
        if (R.zf) { pc = 0x684acd; continue; } // 684986: je 0x684acd
        pc = 0x68498c; continue;
      case 0x68498c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68498c: mov eax, dword ptr [esi]
        R.push(0x0); // 68498e: push 0
        R.push(0x0); // 684990: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 684992: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 684994: call dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 684997: mov eax, dword ptr [esi + 0xdd]
        R.ebx = (0x1) | 0; // 68499d: mov ebx, 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6849a2: cmp eax, ebx
        if (!R.zf) { pc = 0x684aa1; continue; } // 6849a4: jne 0x684aa1
        pc = 0x6849aa; continue;
      case 0x6849aa:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6849aa: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6849ad: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6849af: test eax, eax
        if (R.cL) { pc = 0x6849d1; continue; } // 6849b1: jl 0x6849d1
        pc = 0x6849b3; continue;
      case 0x6849b3:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6849b3: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 6849b6: push ebx
        R.push(0x0); // 6849b7: push 0
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 6849b9: mov ecx, dword ptr [ecx + edi*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6849bc: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 6849be: call dword ptr [edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6849c1: test al, al
        if (R.zf) { pc = 0x684aa1; continue; } // 6849c3: je 0x684aa1
        pc = 0x6849c9; continue;
      case 0x6849c9:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6849c9: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6849cc: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6849cd: cmp edi, eax
        if (R.cLE) { pc = 0x6849b3; continue; } // 6849cf: jle 0x6849b3
        pc = 0x6849d1; continue;
      case 0x6849d1:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 6849d1: mov eax, dword ptr [esi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6849d4: mov ecx, dword ptr [esi + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6849d7: dec eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6849d8: cmp ecx, eax
        if (!R.cL) { pc = 0x6849e8; continue; } // 6849da: jge 0x6849e8
        pc = 0x6849dc; continue;
      case 0x6849dc:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6849dc: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 6849de: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x28) | 0) >>> 0)); // 6849e0: call dword ptr [edx + 0x28]
        pc = 0x684aa1; continue; // 6849e3: jmp 0x684aa1
      case 0x6849e8:
        R.eax = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 6849e8: mov eax, dword ptr [esi + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6849eb: test eax, eax
        if (!R.zf) { pc = 0x684aa1; continue; } // 6849ed: jne 0x684aa1
        pc = 0x6849f3; continue;
      case 0x6849f3:
        R.ecx = (R.m.u32(((0xad9da8) | 0) >>> 0)) | 0; // 6849f3: mov ecx, dword ptr [0xad9da8]
        R.push((R.esi >>> 0)); // 6849f9: push esi
        R.call(0x442e80, { n: 1, thisEcx: true, calleeClean: true }); // 6849fa: call 0x442e80
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6849ff: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 684a02: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 684a04: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 684a05: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 684a0a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684a0d: test eax, eax
        if (R.zf) { pc = 0x684a1e; continue; } // 684a0f: je 0x684a1e
        pc = 0x684a11; continue;
      case 0x684a11:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 684a11: mov ecx, dword ptr [0xad9dac]
        R.push((R.ebx >>> 0)); // 684a17: push ebx
        R.push((R.esi >>> 0)); // 684a18: push esi
        R.call(0x447430, { n: 2, thisEcx: true, calleeClean: true }); // 684a19: call 0x447430
        pc = 0x684a1e; continue;
      case 0x684a1e:
        R.eax = (R.m.u32(((R.esi + 0xe6) | 0) >>> 0)) | 0; // 684a1e: mov eax, dword ptr [esi + 0xe6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684a24: test eax, eax
        if (R.zf) { pc = 0x684a8b; continue; } // 684a26: je 0x684a8b
        pc = 0x684a28; continue;
      case 0x684a28:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 684a28: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 684a2c: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 684a33: push edx
        R.push((R.eax >>> 0)); // 684a34: push eax
        R.push(0x0); // 684a35: push 0
        R.push(0x0); // 684a37: push 0
        R.push(0x9f15f4); // 684a39: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 684a3e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 684a43: add esp, 0x14
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 684a46: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 684a4a: lea edx, [esp + 0x130]
        R.push(0x74c); // 684a51: push 0x74c
        R.push((R.ecx >>> 0)); // 684a56: push ecx
        R.push((R.edx >>> 0)); // 684a57: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 684a58: call 0x90d130
        R.push((R.eax >>> 0)); // 684a5d: push eax
        R.push(0x9870e8); // 684a5e: push 0x9870e8
        R.push(0xae24d0); // 684a63: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 684a68: call 0x944c9f
        R.push(0x0); // 684a6d: push 0
        R.push(0xae24d0); // 684a6f: push 0xae24d0
        R.push(0x9870e0); // 684a74: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 684a79: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 684a7e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 684a81: mov dword ptr [0xb67a34], 0
        pc = 0x684a8b; continue;
      case 0x684a8b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 684a8b: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 684a8d: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x30) | 0) >>> 0)); // 684a8f: call dword ptr [eax + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 684a92: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 684a95: test ecx, ecx
        if (R.zf) { pc = 0x684a9e; continue; } // 684a97: je 0x684a9e
        pc = 0x684a99; continue;
      case 0x684a99:
        R.call(0x4a19f0, { n: 0, thisEcx: true, calleeClean: false }); // 684a99: call 0x4a19f0
        pc = 0x684a9e; continue;
      case 0x684a9e:
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 684a9e: mov dword ptr [esi + 0x4c], ebx
        pc = 0x684aa1; continue;
      case 0x684aa1:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 684aa1: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 684aa4: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 684aa6: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 684aa7: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 684aac: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684aaf: test eax, eax
        if (R.zf) { pc = 0x684ac1; continue; } // 684ab1: je 0x684ac1
        pc = 0x684ab3; continue;
      case 0x684ab3:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 684ab3: mov ecx, dword ptr [0xad9dac]
        R.push(0x0); // 684ab9: push 0
        R.push((R.esi >>> 0)); // 684abb: push esi
        R.call(0x447430, { n: 2, thisEcx: true, calleeClean: true }); // 684abc: call 0x447430
        pc = 0x684ac1; continue;
      case 0x684ac1:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 684ac1: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 684ac4: test ecx, ecx
        if (R.zf) { pc = 0x684acd; continue; } // 684ac6: je 0x684acd
        pc = 0x684ac8; continue;
      case 0x684ac8:
        R.call(0x4a2450, { n: 0, thisEcx: true, calleeClean: false }); // 684ac8: call 0x4a2450
        pc = 0x684acd; continue;
      case 0x684acd:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684acd: mov eax, dword ptr [esi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684ad3: test eax, eax
        if (R.zf) { pc = 0x684b15; continue; } // 684ad5: je 0x684b15
        pc = 0x684ad7; continue;
      case 0x684ad7:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 684ad7: test ebp, ebp
        if (R.zf) { pc = 0x684ca8; continue; } // 684ad9: je 0x684ca8
        pc = 0x684adf; continue;
      case 0x684adf:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 684adf: mov eax, dword ptr [esi + 0xdd]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684ae5: test eax, eax
        if (!R.zf) { pc = 0x684b15; continue; } // 684ae7: jne 0x684b15
        pc = 0x684ae9; continue;
      case 0x684ae9:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 684ae9: lea eax, [esp + 0x18]
        R.push(0x4); // 684aed: push 4
        R.push((R.eax >>> 0)); // 684aef: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684af0: lea ecx, [esp + 0x28]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 684af4: call 0x54c770
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 684af9: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x238) | 0) >>> 0, 0x1); // 684afd: mov byte ptr [esp + 0x238], 1
        R.push((R.ecx >>> 0)); // 684b05: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 684b06: mov ecx, esi
        R.call(0x685640, { n: 1, thisEcx: true, calleeClean: true }); // 684b08: call 0x685640
        R.m.w8(((R.esp + 0x238) | 0) >>> 0, 0x0); // 684b0d: mov byte ptr [esp + 0x238], 0
        pc = 0x684b15; continue;
      case 0x684b15:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 684b15: test ebp, ebp
        if (R.zf) { pc = 0x684ca8; continue; } // 684b17: je 0x684ca8
        pc = 0x684b1d; continue;
      case 0x684b1d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684b1d: mov al, byte ptr [esi + 0x52]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 684b20: mov bl, 2
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 684b22: test bl, al
        if (R.zf) { pc = 0x684c90; continue; } // 684b24: je 0x684c90
        pc = 0x684b2a; continue;
      case 0x684b2a:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 684b2a: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x684c90; continue; } // 684b2e: jne 0x684c90
        pc = 0x684b34; continue;
      case 0x684b34:
        R.eax = (R.m.u32(((R.esi + 0xd1) | 0) >>> 0)) | 0; // 684b34: mov eax, dword ptr [esi + 0xd1]
        R.ebp = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 684b3a: mov ebp, dword ptr [esp + 0x240]
        R.edx = (R.m.u32(((R.esi + 0xd5) | 0) >>> 0)) | 0; // 684b41: mov edx, dword ptr [esi + 0xd5]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 684b47: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684b4b: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 684b50: mov dword ptr [esp + 0x14], edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x2) | 0) >>> 0), 16); // 684b54: cmp cx, word ptr [ebp + 2]
        if (!R.zf) { pc = 0x684b64; continue; } // 684b58: jne 0x684b64
        pc = 0x684b5a; continue;
      case 0x684b5a:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp) | 0) >>> 0), 16); // 684b5a: cmp ax, word ptr [ebp]
        if (R.zf) { pc = 0x684c97; continue; } // 684b5e: je 0x684c97
        pc = 0x684b64; continue;
      case 0x684b64:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 684b64: mov eax, dword ptr [esi + 0xdd]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684b6a: test eax, eax
        if (!R.zf) { pc = 0x684c97; continue; } // 684b6c: jne 0x684c97
        pc = 0x684b72; continue;
      case 0x684b72:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684b72: mov edx, dword ptr [esi + 0xb1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684b78: mov al, byte ptr [edx + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 684b7b: test al, al
        if (!R.zf) { pc = 0x684c97; continue; } // 684b7d: jne 0x684c97
        pc = 0x684b83; continue;
      case 0x684b83:
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 684b83: mov eax, dword ptr [esi + 0xba]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684b89: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684b8d: mov dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 684b90: add cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 684b94: push ecx
        R.push((R.edx >>> 0)); // 684b95: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 684b96: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 684b9a: call 0x549ef0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 684b9f: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esp + 0x238) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 684ba2: mov byte ptr [esp + 0x238], bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684ba9: test eax, eax
        if (R.zf) { pc = 0x684c4e; continue; } // 684bab: je 0x684c4e
        pc = 0x684bb1; continue;
      case 0x684bb1:
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 684bb1: mov ecx, dword ptr [eax + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 684bb4: test ecx, ecx
        if (R.zf) { pc = 0x684c11; continue; } // 684bb6: je 0x684c11
        pc = 0x684bb8; continue;
      case 0x684bb8:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 684bb8: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 684bba: mov edx, dword ptr [0x9cf218]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 684bc0: cmp ecx, edx
        if (!R.zf) { pc = 0x684c11; continue; } // 684bc2: jne 0x684c11
        pc = 0x684bc4; continue;
      case 0x684bc4:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 684bc4: mov edi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 684bc8: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 684bcc: lea eax, [esp + 0x28]
        R.push(0x5); // 684bd0: push 5
        R.push((R.eax >>> 0)); // 684bd2: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684bd3: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 684bd7: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 684bdb: mov dword ptr [esp + 0x24], edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 684bdf: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684be4: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 684be9: cmp cx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x684c97; continue; } // 684bed: jne 0x684c97
        pc = 0x684bf3; continue;
      case 0x684bf3:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 684bf3: cmp di, word ptr [eax]
        if (!R.zf) { pc = 0x684c97; continue; } // 684bf6: jne 0x684c97
        pc = 0x684bfc; continue;
      case 0x684bfc:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 684bfc: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 684c02: push 0
        R.push(0x0); // 684c04: push 0
        R.push((R.esi >>> 0)); // 684c06: push esi
        R.call(0x859e20, { n: 3, thisEcx: true, calleeClean: true }); // 684c07: call 0x859e20
        pc = 0x684c97; continue; // 684c0c: jmp 0x684c97
      case 0x684c11:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684c11: test eax, eax
        if (R.zf) { pc = 0x684c4e; continue; } // 684c13: je 0x684c4e
        pc = 0x684c15; continue;
      case 0x684c15:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 684c15: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 684c18: test eax, eax
        if (R.zf) { pc = 0x684c4e; continue; } // 684c1a: je 0x684c4e
        pc = 0x684c1c; continue;
      case 0x684c1c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 684c1c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 684c1e: mov eax, dword ptr [0x9cf360]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 684c23: cmp edx, eax
        if (!R.zf) { pc = 0x684c4e; continue; } // 684c25: jne 0x684c4e
        pc = 0x684c27; continue;
      case 0x684c27:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 684c27: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 684c2b: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684c2f: lea ecx, [esp + 0x28]
        R.push(0x14); // 684c33: push 0x14
        R.push((R.ecx >>> 0)); // 684c35: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684c36: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 684c3a: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 684c3e: mov dword ptr [esp + 0x24], eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 684c42: call 0x54c5b0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684c47: mov dx, word ptr [esp + 0x1a]
        pc = 0x684c73; continue; // 684c4c: jmp 0x684c73
      case 0x684c4e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 684c4e: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 684c52: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684c56: lea ecx, [esp + 0x28]
        R.push(0xe); // 684c5a: push 0xe
        R.push((R.ecx >>> 0)); // 684c5c: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 684c5d: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 684c61: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 684c65: mov dword ptr [esp + 0x24], eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 684c69: call 0x54c5b0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684c6e: mov dx, word ptr [esp + 0x1a]
        pc = 0x684c73; continue;
      case 0x684c73:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 684c73: cmp dx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x684c97; continue; } // 684c77: jne 0x684c97
        pc = 0x684c79; continue;
      case 0x684c79:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 684c79: cmp di, word ptr [eax]
        if (!R.zf) { pc = 0x684c97; continue; } // 684c7c: jne 0x684c97
        pc = 0x684c7e; continue;
      case 0x684c7e:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 684c7e: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 684c84: push 0
        R.push(0x0); // 684c86: push 0
        R.push((R.esi >>> 0)); // 684c88: push esi
        R.call(0x859e20, { n: 3, thisEcx: true, calleeClean: true }); // 684c89: call 0x859e20
        pc = 0x684c97; continue; // 684c8e: jmp 0x684c97
      case 0x684c90:
        R.ebp = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 684c90: mov ebp, dword ptr [esp + 0x240]
        pc = 0x684c97; continue;
      case 0x684c97:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 684c97: lea eax, [esp + 0x28]
        R.push((R.ebp >>> 0)); // 684c9b: push ebp
        R.push((R.eax >>> 0)); // 684c9c: push eax
        R.ecx = (((R.esi + 0xd1) | 0)) | 0; // 684c9d: lea ecx, [esi + 0xd1]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 684ca3: call 0x417c10
        pc = 0x684ca8; continue;
      case 0x684ca8:
        R.edi = (R.pop()) | 0; // 684ca8: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 684ca9: mov al, 1
        R.ebp = (R.pop()) | 0; // 684cab: pop ebp
        pc = 0x684cb0; continue; // 684cac: jmp 0x684cb0
      case 0x684cae:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 684cae: xor al, al
        pc = 0x684cb0; continue;
      case 0x684cb0:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 684cb0: mov ecx, dword ptr [esp + 0x228]
        R.esi = (R.pop()) | 0; // 684cb7: pop esi
        R.ebx = (R.pop()) | 0; // 684cb8: pop ebx
        /* fs */ // 684cb9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 684cc0: add esp, 0x22c
        return R.ret(2); // 684cc6: ret 8
      default: throw new Error(`f_6847c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
