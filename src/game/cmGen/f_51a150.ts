// 0x51a150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 49f570=4tc, 4b0870=1, 519c90=1c, 51e870=2tc, 521b30=2tc, 521d60=2tc, 522240=4tc, 549ef0=2tc, 54a3f0=0t, 54c5b0=2tc, 5999a0=1tc, 5a0590=1tc, 5aa680=2tc, 5ab510=1tc, 5ac920=11tc, 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 85c260=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51a150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51a150;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51a150:
        R.push(0xffffffff); // 51a150: push -1
        R.push(0x957689); // 51a152: push 0x957689
        R.eax = (0) | 0; // 51a157: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51a15d: push eax
        /* fs */ // 51a15e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x298, 32)) | 0; // 51a165: sub esp, 0x298
        R.push((R.ebx >>> 0)); // 51a16b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2ac) | 0) >>> 0)) | 0; // 51a16c: mov ebx, dword ptr [esp + 0x2ac]
        R.push((R.ebp >>> 0)); // 51a173: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 51a174: mov ebp, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a176: mov al, byte ptr [ebx + 0x42]
        R.push((R.esi >>> 0)); // 51a179: push esi
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51a17a: mov ecx, dword ptr [ebp + 4]
        R.push((R.edi >>> 0)); // 51a17d: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51a17e: xor edi, edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 51a180: xor esi, esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51a182: mov edx, dword ptr [ecx]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 51a184: cmp ebx, edi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51a186: mov byte ptr [esp + 0x17], al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 51a18a: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 51a18e: mov dword ptr [esp + 0x20], esi
        if (!R.zf) { pc = 0x51a1cd; continue; } // 51a192: jne 0x51a1cd
        pc = 0x51a194; continue;
      case 0x51a194:
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51a194: lea edx, [esp + 0xa8]
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51a19b: lea eax, [esp + 0x1a8]
        R.push((R.edx >>> 0)); // 51a1a2: push edx
        R.push((R.eax >>> 0)); // 51a1a3: push eax
        R.push((R.edi >>> 0)); // 51a1a4: push edi
        R.push((R.edi >>> 0)); // 51a1a5: push edi
        R.push(0x9b55ac); // 51a1a6: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a1ab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a1b0: add esp, 0x14
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51a1b3: lea ecx, [esp + 0xa8]
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51a1ba: lea edx, [esp + 0x1a8]
        R.push(0x467); // 51a1c1: push 0x467
        R.push((R.ecx >>> 0)); // 51a1c6: push ecx
        R.push((R.edx >>> 0)); // 51a1c7: push edx
        pc = 0x51a376; continue; // 51a1c8: jmp 0x51a376
      case 0x51a1cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a1cd: mov cl, byte ptr [ebp + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 51a1d0: cmp cl, 0xff
        if (!R.zf) { pc = 0x51a271; continue; } // 51a1d3: jne 0x51a271
        pc = 0x51a1d9; continue;
      case 0x51a1d9:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51a1d9: cmp al, cl
        if (R.zf) { pc = 0x51a271; continue; } // 51a1db: je 0x51a271
        pc = 0x51a1e1; continue;
      case 0x51a1e1:
        R.edx = (R.m.u32(((R.ebp + 0x30) | 0) >>> 0)) | 0; // 51a1e1: mov edx, dword ptr [ebp + 0x30]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51a1e4: movsx ecx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 51a1e7: cmp ecx, edx
        if (!R.cLE) { pc = 0x51a208; continue; } // 51a1e9: jg 0x51a208
        pc = 0x51a1eb; continue;
      case 0x51a1eb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51a1eb: test al, al
        if (R.cL) { pc = 0x51a208; continue; } // 51a1ed: jl 0x51a208
        pc = 0x51a1ef; continue;
      case 0x51a1ef:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 51a1ef: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 51a1f2: mov ecx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51a1f5: mov eax, dword ptr [esp + 0x2bc]
        R.push((R.eax >>> 0)); // 51a1fc: push eax
        R.push((R.ebx >>> 0)); // 51a1fd: push ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51a1fe: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x4) | 0) >>> 0)); // 51a200: call dword ptr [edx + 4]
        pc = 0x51bff6; continue; // 51a203: jmp 0x51bff6
      case 0x51a208:
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51a208: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51a20f: lea edx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 51a216: push ecx
        R.push((R.edx >>> 0)); // 51a217: push edx
        R.push((R.edi >>> 0)); // 51a218: push edi
        R.push((R.edi >>> 0)); // 51a219: push edi
        R.push(0x9b55ac); // 51a21a: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a21f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a224: add esp, 0x14
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51a227: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51a22e: lea ecx, [esp + 0xa8]
        R.push(0x473); // 51a235: push 0x473
        R.push((R.eax >>> 0)); // 51a23a: push eax
        R.push((R.ecx >>> 0)); // 51a23b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51a23c: call 0x90d130
        R.push((R.eax >>> 0)); // 51a241: push eax
        R.push(0x9870e8); // 51a242: push 0x9870e8
        R.push(0xae24d0); // 51a247: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51a24c: call 0x944c9f
        R.push((R.edi >>> 0)); // 51a251: push edi
        R.push(0xae24d0); // 51a252: push 0xae24d0
        R.push(0x9870e0); // 51a257: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51a25c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51a261: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51a264: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51a26a: xor eax, eax
        pc = 0x51bff6; continue; // 51a26c: jmp 0x51bff6
      case 0x51a271:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51a271: cmp cl, al
        if (!R.zf) { pc = 0x51abeb; continue; } // 51a273: jne 0x51abeb
        pc = 0x51a279; continue;
      case 0x51a279:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51a279: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a27e: mov eax, dword ptr [eax + edx*4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 51a281: cmp eax, edi
        if (R.zf) { pc = 0x51a29e; continue; } // 51a283: je 0x51a29e
        pc = 0x51a285; continue;
      case 0x51a285:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 51a285: mov eax, dword ptr [eax + 8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 51a288: cmp eax, edi
        if (R.zf) { pc = 0x51a29e; continue; } // 51a28a: je 0x51a29e
        pc = 0x51a28c; continue;
      case 0x51a28c:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51a28c: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.edi >>> 0)); // 51a293: push edi
        R.push((R.edi >>> 0)); // 51a294: push edi
        R.push((R.ecx >>> 0)); // 51a295: push ecx
        R.push((R.ebx >>> 0)); // 51a296: push ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 51a297: mov ecx, eax
        R.call(0x49f570, { n: 4, thisEcx: true, calleeClean: true }); // 51a299: call 0x49f570
        pc = 0x51a29e; continue;
      case 0x51a29e:
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a29e: movsx eax, word ptr [ebp + 0x40]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51a2a2: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a2a4: mov dx, word ptr [ebx + 0x28]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 51a2a8: cmp edx, eax
        if (R.cL) { pc = 0x51bff3; continue; } // 51a2aa: jl 0x51bff3
        pc = 0x51a2b0; continue;
      case 0x51a2b0:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a2b0: mov cx, word ptr [ebp + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 51a2b4: cmp cx, di
        if (R.cLE) { pc = 0x51a2d4; continue; } // 51a2b7: jle 0x51a2d4
        pc = 0x51a2b9; continue;
      case 0x51a2b9:
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a2b9: mov eax, dword ptr [ebp + 0xa3]
        R.eax = (R.add((R.eax >>> 0), 0x1c, 32)) | 0; // 51a2bf: add eax, 0x1c
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51a2c2: movsx ecx, cx
        pc = 0x51a2c5; continue;
      case 0x51a2c5:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a2c5: mov dx, word ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x68, 32)) | 0; // 51a2c8: add eax, 0x68
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 51a2cb: add esi, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51a2cd: dec ecx
        if (!R.zf) { pc = 0x51a2c5; continue; } // 51a2ce: jne 0x51a2c5
        pc = 0x51a2d0; continue;
      case 0x51a2d0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 51a2d0: mov dword ptr [esp + 0x20], esi
        pc = 0x51a2d4; continue;
      case 0x51a2d4:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a2d4: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a2d8: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51a2db: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a2de: mov eax, dword ptr [ebp + 0xa3]
        R.eax = (R.m.u32(((R.eax + R.edx * 8 + 0x5c) | 0) >>> 0)) | 0; // 51a2e4: mov eax, dword ptr [eax + edx*8 + 0x5c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 51a2e8: cmp eax, edi
        if (R.cLE) { pc = 0x51a32e; continue; } // 51a2ea: jle 0x51a32e
        pc = 0x51a2ec; continue;
      case 0x51a2ec:
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51a2ec: mov ecx, dword ptr [ebx + 0x1c]
        R.push((R.eax >>> 0)); // 51a2ef: push eax
        R.push((R.ecx >>> 0)); // 51a2f0: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 51a2f1: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 51a2f7: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 51a2fc: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 51a2fe: call 0x5999a0
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a303: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a307: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a30d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 51a310: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 8 + 0x5c) | 0) >>> 0)) | 0; // 51a313: mov edx, dword ptr [ecx + eax*8 + 0x5c]
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 51a317: mov eax, dword ptr [ebx + 0x20]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 51a31a: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 51a320: push edx
        R.push((R.eax >>> 0)); // 51a321: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 51a322: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 51a327: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 51a329: call 0x5999a0
        pc = 0x51a32e; continue;
      case 0x51a32e:
        R.push((R.ebx >>> 0)); // 51a32e: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a32f: mov ecx, ebp
        R.call(0x519c90, { n: 1, thisEcx: false, calleeClean: true }); // 51a331: call 0x519c90
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 51a336: cmp eax, -1
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 51a339: mov dword ptr [esp + 0xa0], eax
        if (!R.zf) { pc = 0x51a3a9; continue; } // 51a340: jne 0x51a3a9
        pc = 0x51a342; continue;
      case 0x51a342:
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51a342: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51a349: lea edx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 51a350: push ecx
        R.push((R.edx >>> 0)); // 51a351: push edx
        R.push((R.edi >>> 0)); // 51a352: push edi
        R.push((R.edi >>> 0)); // 51a353: push edi
        R.push(0x9b55ac); // 51a354: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a359: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a35e: add esp, 0x14
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51a361: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51a368: lea ecx, [esp + 0xa8]
        R.push(0x4a3); // 51a36f: push 0x4a3
        R.push((R.eax >>> 0)); // 51a374: push eax
        R.push((R.ecx >>> 0)); // 51a375: push ecx
        pc = 0x51a376; continue;
      case 0x51a376:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51a376: call 0x90d130
        R.push((R.eax >>> 0)); // 51a37b: push eax
        R.push(0x9870e8); // 51a37c: push 0x9870e8
        R.push(0xae24d0); // 51a381: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51a386: call 0x944c9f
        R.push((R.edi >>> 0)); // 51a38b: push edi
        R.push(0xae24d0); // 51a38c: push 0xae24d0
        R.push(0x9870e0); // 51a391: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51a396: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51a39b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51a39e: mov dword ptr [0xb67a34], edi
        pc = 0x51bff3; continue; // 51a3a4: jmp 0x51bff3
      case 0x51a3a9:
        R.eax = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 51a3a9: mov eax, dword ptr [esp + 0xa0]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a3b0: movsx edx, word ptr [ebx + 0x34]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 51a3b4: lea esi, [eax + eax*2]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 51a3b7: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51a3ba: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 51a3bc: sub esi, eax
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a3be: mov eax, dword ptr [ebp + 0xad]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.esi >>> 0)); // 51a3c4: mov dword ptr [esp + 0x84], esi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a3cb: mov ecx, dword ptr [eax + edx*4]
        R.edx = (((R.m.u8(((R.ecx + R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 51a3ce: movsx edx, byte ptr [ecx + esi + 0x32]
        R.edi = (((R.m.u16(((R.ecx + R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a3d3: movsx edi, word ptr [ecx + esi + 6]
        R.eax = (((R.ecx + R.esi) | 0)) | 0; // 51a3d8: lea eax, [ecx + esi]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 51a3db: mov dword ptr [esp + 0x2c], edi
        R.ecx = (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 51a3df: movsx ecx, byte ptr [eax + 0x33]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 51a3e3: add ecx, edx
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 51a3e5: mov dword ptr [esp + 0x94], ecx
        R.ecx = (R.sub((R.ecx >>> 0), 0x0, 32)) | 0; // 51a3ec: sub ecx, 0
        if (R.zf) { pc = 0x51a449; continue; } // 51a3ef: je 0x51a449
        pc = 0x51a3f1; continue;
      case 0x51a3f1:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51a3f1: dec ecx
        if (R.zf) { pc = 0x51a43d; continue; } // 51a3f2: je 0x51a43d
        pc = 0x51a3f4; continue;
      case 0x51a3f4:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51a3f4: dec ecx
        if (R.zf) { pc = 0x51a431; continue; } // 51a3f5: je 0x51a431
        pc = 0x51a3f7; continue;
      case 0x51a3f7:
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51a3f7: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51a3fe: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 51a405: push eax
        R.push((R.ecx >>> 0)); // 51a406: push ecx
        R.push(0x0); // 51a407: push 0
        R.push(0x0); // 51a409: push 0
        R.push(0x9b55ac); // 51a40b: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a410: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a415: add esp, 0x14
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51a418: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51a41f: lea eax, [esp + 0xa8]
        R.push(0x4be); // 51a426: push 0x4be
        R.push((R.edx >>> 0)); // 51a42b: push edx
        pc = 0x51bfbf; continue; // 51a42c: jmp 0x51bfbf
      case 0x51a431:
        R.ecx = (((R.ebx + 0x43) | 0)) | 0; // 51a431: lea ecx, [ebx + 0x43]
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 51a434: add eax, 0x28
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51a437: mov dword ptr [esp + 0x24], ecx
        pc = 0x51a453; continue; // 51a43b: jmp 0x51a453
      case 0x51a43d:
        R.ecx = (((R.ebx + 0x43) | 0)) | 0; // 51a43d: lea ecx, [ebx + 0x43]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 51a440: add eax, 0x1e
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51a443: mov dword ptr [esp + 0x24], ecx
        pc = 0x51a453; continue; // 51a447: jmp 0x51a453
      case 0x51a449:
        R.ecx = (((R.ebx + 0x43) | 0)) | 0; // 51a449: lea ecx, [ebx + 0x43]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 51a44c: add eax, 0x14
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51a44f: mov dword ptr [esp + 0x24], ecx
        pc = 0x51a453; continue;
      case 0x51a453:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51a453: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 51a455: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 51a457: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 51a45a: mov dword ptr [eax + 4], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a45d: mov cx, word ptr [ecx + 8]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51a461: mov word ptr [eax + 8], cx
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a465: mov edx, dword ptr [ebp + 0xad]
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a46b: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 51a46f: mov ecx, dword ptr [edx + eax*4]
        R.edx = (((R.m.u16(((R.ecx + R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a472: movsx edx, word ptr [ecx + esi + 0x12]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 51a477: add ecx, esi
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 51a479: mov dword ptr [esp + 0x8c], edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a480: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 51a483: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a486: mov edx, dword ptr [ebp + 0xa3]
        R.sub(R.m.u8(((R.edx + R.eax * 8 + 0x21) | 0) >>> 0), 0x2, 8); // 51a48c: cmp byte ptr [edx + eax*8 + 0x21], 2
        if (!R.zf) { pc = 0x51a4ac; continue; } // 51a491: jne 0x51a4ac
        pc = 0x51a493; continue;
      case 0x51a493:
        R.sub(R.m.u32(((R.esp + 0x94) | 0) >>> 0), 0x2, 32); // 51a493: cmp dword ptr [esp + 0x94], 2
        if (R.zf) { pc = 0x51a4ac; continue; } // 51a49b: je 0x51a4ac
        pc = 0x51a49d; continue;
      case 0x51a49d:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51a49d: mov eax, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 51a4a0: push ebx
        R.push((R.ecx >>> 0)); // 51a4a1: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a4a2: mov ecx, ebp
        R.callInd(R.m.u32(((R.eax + 0x9c) | 0) >>> 0)); // 51a4a4: call dword ptr [eax + 0x9c]
        pc = 0x51a4b8; continue; // 51a4aa: jmp 0x51a4b8
      case 0x51a4ac:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51a4ac: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 51a4af: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a4b0: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 51a4b2: call dword ptr [edx + 0x98]
        pc = 0x51a4b8; continue;
      case 0x51a4b8:
        R.ecx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a4b8: mov ecx, dword ptr [ebp + 0xad]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 51a4be: mov dword ptr [esp + 0x9c], eax
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a4c5: movsx eax, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 51a4c9: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51a4cc: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((R.edx + R.esi) | 0)) | 0; // 51a4d2: lea eax, [edx + esi]
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51a4d5: mov edx, dword ptr [ebx + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51a4d8: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a4dc: movsx eax, word ptr [eax]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51a4df: lea eax, [eax + eax*2]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0), 32); // 51a4e2: cmp edx, dword ptr [ecx + eax*2]
        if (!R.zf) { pc = 0x51a503; continue; } // 51a4e5: jne 0x51a503
        pc = 0x51a4e7; continue;
      case 0x51a4e7:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51a4e7: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a4eb: mov al, byte ptr [ebx + 0x3d]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51a4ee: mov byte ptr [ecx + 4], al
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a4f1: mov eax, dword ptr [ebp + 0xad]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a4f7: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a4fb: mov ecx, dword ptr [eax + edx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a4fe: mov dl, byte ptr [ebx + 0x3e]
        pc = 0x51a51d; continue; // 51a501: jmp 0x51a51d
      case 0x51a503:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51a503: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a507: mov al, byte ptr [ebx + 0x3e]
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51a50a: mov byte ptr [ecx + 4], al
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a50d: mov eax, dword ptr [ebp + 0xad]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a513: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a517: mov ecx, dword ptr [eax + edx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a51a: mov dl, byte ptr [ebx + 0x3d]
        pc = 0x51a51d; continue;
      case 0x51a51d:
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 51a51d: mov eax, dword ptr [esp + 0x9c]
        R.m.w8(((R.ecx + R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51a524: mov byte ptr [ecx + esi + 5], dl
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 51a528: or ecx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 51a52b: cmp eax, ecx
        if (!R.zf) { pc = 0x51a569; continue; } // 51a52d: jne 0x51a569
        pc = 0x51a52f; continue;
      case 0x51a52f:
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51a52f: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51a536: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 51a53d: push eax
        R.push((R.ecx >>> 0)); // 51a53e: push ecx
        R.push(0x0); // 51a53f: push 0
        R.push(0x0); // 51a541: push 0
        R.push(0x9b55ac); // 51a543: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a548: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a54d: add esp, 0x14
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51a550: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51a557: lea eax, [esp + 0xa8]
        R.push(0x4e6); // 51a55e: push 0x4e6
        R.push((R.edx >>> 0)); // 51a563: push edx
        pc = 0x51bfbf; continue; // 51a564: jmp 0x51bfbf
      case 0x51a569:
        R.sub((R.eax >>> 0), 0x3, 32); // 51a569: cmp eax, 3
        if (!R.zf) { pc = 0x51a6d8; continue; } // 51a56c: jne 0x51a6d8
        pc = 0x51a572; continue;
      case 0x51a572:
        R.ecx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a572: movsx ecx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a576: mov edx, dword ptr [ebp + 0xad]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 51a57c: mov eax, dword ptr [edx + ecx*4]
        R.m.w8(((R.eax + R.esi + 0x33) | 0) >>> 0, 0x1); // 51a57f: mov byte ptr [eax + esi + 0x33], 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a584: mov cx, word ptr [ebx + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a588: mov dx, word ptr [ebx + 0x2a]
        R.push((R.ecx >>> 0)); // 51a58c: push ecx
        R.push((R.edx >>> 0)); // 51a58d: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a58e: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51a592: call 0x549ef0
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 51a597: lea eax, [esp + 0x2c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 51a59b: xor esi, esi
        R.push(0x1); // 51a59d: push 1
        R.push((R.eax >>> 0)); // 51a59f: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a5a0: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x2b8) | 0) >>> 0, (R.esi >>> 0)); // 51a5a4: mov dword ptr [esp + 0x2b8], esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51a5ab: call 0x54c5b0
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51a5b0: lea ecx, [esp + 0x8c]
        R.push((R.eax >>> 0)); // 51a5b7: push eax
        R.push((R.ecx >>> 0)); // 51a5b8: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a5b9: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51a5bd: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51a5c2: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 51a5c6: mov edx, dword ptr [esp + 0x1a]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 51a5ca: mov ecx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 51a5cd: mov dword ptr [esp + 0x94], eax
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a5d4: movsx eax, word ptr [ebx + 0x34]
        R.push(0xffffffff); // 51a5d8: push -1
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.edx >>> 0)); // 51a5da: mov dword ptr [esp + 0xa0], edx
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 51a5e1: mov edx, dword ptr [ebx + 0x10]
        R.push(0xffffffff); // 51a5e4: push -1
        R.push(0xffffffff); // 51a5e6: push -1
        R.push((R.ecx >>> 0)); // 51a5e8: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 51a5e9: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 51a5eb: push edx
        R.push((R.eax >>> 0)); // 51a5ec: push eax
        R.push((R.ecx >>> 0)); // 51a5ed: push ecx
        R.edx = (((R.esp + 0x33) | 0)) | 0; // 51a5ee: lea edx, [esp + 0x33]
        R.push(0x1); // 51a5f2: push 1
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 51a5f4: lea eax, [esp + 0xb4]
        R.push((R.edx >>> 0)); // 51a5fb: push edx
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 51a5fc: lea ecx, [esp + 0xc0]
        R.push((R.eax >>> 0)); // 51a603: push eax
        R.push((R.ecx >>> 0)); // 51a604: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51a605: mov ecx, dword ptr [0xae2a58]
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x0); // 51a60b: mov byte ptr [esp + 0x43], 0
        R.call(0x5ac920, { n: 11, thisEcx: true, calleeClean: true }); // 51a610: call 0x5ac920
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 51a615: cmp eax, esi
        if (!R.zf) { pc = 0x51a685; continue; } // 51a617: jne 0x51a685
        pc = 0x51a619; continue;
      case 0x51a619:
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51a619: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51a620: lea eax, [esp + 0xa8]
        R.push((R.edx >>> 0)); // 51a627: push edx
        R.push((R.eax >>> 0)); // 51a628: push eax
        R.push((R.esi >>> 0)); // 51a629: push esi
        R.push((R.esi >>> 0)); // 51a62a: push esi
        R.push(0x9b55ac); // 51a62b: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51a630: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51a635: add esp, 0x14
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51a638: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51a63f: lea edx, [esp + 0xa8]
        R.push(0x4fe); // 51a646: push 0x4fe
        R.push((R.ecx >>> 0)); // 51a64b: push ecx
        R.push((R.edx >>> 0)); // 51a64c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51a64d: call 0x90d130
        R.push((R.eax >>> 0)); // 51a652: push eax
        R.push(0x9870e8); // 51a653: push 0x9870e8
        R.push(0xae24d0); // 51a658: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51a65d: call 0x944c9f
        R.push((R.esi >>> 0)); // 51a662: push esi
        R.push(0xae24d0); // 51a663: push 0xae24d0
        R.push(0x9870e0); // 51a668: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51a66d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51a672: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 51a675: mov dword ptr [0xb67a34], esi
        R.eax = (0x3) | 0; // 51a67b: mov eax, 3
        pc = 0x51bff6; continue; // 51a680: jmp 0x51bff6
      case 0x51a685:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a685: mov cx, word ptr [ebx + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 51a689: test cl, 0x10
        if (!R.zf) { pc = 0x51a6c2; continue; } // 51a68c: jne 0x51a6c2
        pc = 0x51a68e; continue;
      case 0x51a68e:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x2000, 32)) | 0; // 51a68e: and ecx, 0x2000
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51a694: test cx, cx
        if (!R.zf) { pc = 0x51a6c2; continue; } // 51a697: jne 0x51a6c2
        pc = 0x51a699; continue;
      case 0x51a699:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a699: mov cl, byte ptr [ebx + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51a69c: mov edx, dword ptr [esp + 0x24]
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51a6a0: mov byte ptr [eax + 0x4b], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a6a3: mov cl, byte ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 51a6a5: mov edx, dword ptr [esp + 0xa0]
        R.m.w8(((R.eax + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51a6ac: mov byte ptr [eax + 0x4c], cl
        R.push((R.edx >>> 0)); // 51a6af: push edx
        R.push((R.eax >>> 0)); // 51a6b0: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a6b1: mov ecx, ebp
        R.call(0x521d60, { n: 2, thisEcx: true, calleeClean: true }); // 51a6b3: call 0x521d60
        R.eax = (0x3) | 0; // 51a6b8: mov eax, 3
        pc = 0x51bff6; continue; // 51a6bd: jmp 0x51bff6
      case 0x51a6c2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a6c2: mov cl, byte ptr [ebx + 0x3e]
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51a6c5: mov byte ptr [eax + 0x3d], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a6c8: mov dl, byte ptr [ebx + 0x3d]
        R.m.w8(((R.eax + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51a6cb: mov byte ptr [eax + 0x3e], dl
        R.eax = (0x3) | 0; // 51a6ce: mov eax, 3
        pc = 0x51bff6; continue; // 51a6d3: jmp 0x51bff6
      case 0x51a6d8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51a6d8: test eax, eax
        if (!R.zf) { pc = 0x51ab1a; continue; } // 51a6da: jne 0x51ab1a
        pc = 0x51a6e0; continue;
      case 0x51a6e0:
        R.sub(R.m.u16(((R.ebp + 0x3c) | 0) >>> 0), 0x1, 16); // 51a6e0: cmp word ptr [ebp + 0x3c], 1
        if (!R.zf) { pc = 0x51a803; continue; } // 51a6e5: jne 0x51a803
        pc = 0x51a6eb; continue;
      case 0x51a6eb:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a6eb: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a6ef: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51a6f2: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a6f5: mov ecx, dword ptr [ebp + 0xa3]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 51a6fb: lea ecx, [ecx + edx*8]
        R.sub(R.m.u8(((R.ecx + 0x21) | 0) >>> 0), 0x2, 8); // 51a6fe: cmp byte ptr [ecx + 0x21], 2
        if (!R.cL) { pc = 0x51a803; continue; } // 51a702: jge 0x51a803
        pc = 0x51a708; continue;
      case 0x51a708:
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a708: mov edx, dword ptr [ebp + 0xad]
        R.edx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 51a70e: mov edx, dword ptr [edx + eax*4]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 51a711: add esi, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a713: mov dl, byte ptr [esi + 0x32]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x20) | 0) >>> 0), 8); // 51a716: cmp dl, byte ptr [ecx + 0x20]
        if (R.cL) { pc = 0x51a803; continue; } // 51a719: jl 0x51a803
        pc = 0x51a71f; continue;
      case 0x51a71f:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 51a71f: cmp edi, -1
        if (R.zf) { pc = 0x51a775; continue; } // 51a722: je 0x51a775
        pc = 0x51a724; continue;
      case 0x51a724:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51a724: mov ecx, dword ptr [ebp + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 51a727: add ecx, 4
        R.push((R.ecx >>> 0)); // 51a72a: push ecx
        R.push((R.eax >>> 0)); // 51a72b: push eax
        R.push(0x9b5678); // 51a72c: push 0x9b5678
        R.push(0xde1f64); // 51a731: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51a736: call 0x944c9f
        R.edx = (((R.esp + 0x1b8) | 0)) | 0; // 51a73b: lea edx, [esp + 0x1b8]
        R.eax = (((R.esp + 0xb8) | 0)) | 0; // 51a742: lea eax, [esp + 0xb8]
        R.push((R.edx >>> 0)); // 51a749: push edx
        R.push((R.eax >>> 0)); // 51a74a: push eax
        R.push(0x0); // 51a74b: push 0
        R.push(0x0); // 51a74d: push 0
        R.push(0x9b55ac); // 51a74f: push 0x9b55ac
        R.call(0x944cff, { n: 9, thisEcx: true, calleeClean: false }); // 51a754: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51a759: add esp, 0x24
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51a75c: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51a763: lea edx, [esp + 0xa8]
        R.push(0x51f); // 51a76a: push 0x51f
        R.push((R.ecx >>> 0)); // 51a76f: push ecx
        pc = 0x51abb7; continue; // 51a770: jmp 0x51abb7
      case 0x51a775:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a775: mov ax, word ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51a778: mov edx, dword ptr [ebp + 0xa7]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a77e: mov si, word ptr [esi + 2]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51a782: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51a785: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0, 0x1); // 51a788: mov byte ptr [edx + ecx*2 + 5], 1
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51a78d: mov edx, dword ptr [ebp + 0xa7]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51a793: movsx ecx, si
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51a796: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0, 0x1); // 51a799: mov byte ptr [edx + ecx*2 + 5], 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a79e: mov cx, word ptr [ebx + 0x34]
        R.push((R.ecx >>> 0)); // 51a7a2: push ecx
        R.push((R.eax >>> 0)); // 51a7a3: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a7a4: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51a7a6: call 0x521b30
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a7ab: mov dx, word ptr [ebx + 0x34]
        R.ecx = ((R.ebp >>> 0)) | 0; // 51a7af: mov ecx, ebp
        R.push((R.edx >>> 0)); // 51a7b1: push edx
        R.push((R.esi >>> 0)); // 51a7b2: push esi
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51a7b3: call 0x521b30
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51a7b8: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51a7bc: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51a7be: test dx, dx
        R.ebx = (0x1) | 0; // 51a7c1: mov ebx, 1
        if (R.cLE) { pc = 0x51a7f3; continue; } // 51a7c6: jle 0x51a7f3
        pc = 0x51a7c8; continue;
      case 0x51a7c8:
        R.esi = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51a7c8: mov esi, dword ptr [ebp + 0xa7]
        pc = 0x51a7ce; continue;
      case 0x51a7ce:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51a7ce: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51a7d1: lea ecx, [ecx + ecx*2]
        R.sub(R.m.u8(((R.esi + R.ecx * 2 + 0x5) | 0) >>> 0), 0x0, 8); // 51a7d4: cmp byte ptr [esi + ecx*2 + 5], 0
        if (R.zf) { pc = 0x51a7f1; continue; } // 51a7d9: je 0x51a7f1
        pc = 0x51a7db; continue;
      case 0x51a7db:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51a7db: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 51a7dc: cmp ax, dx
        if (R.cL) { pc = 0x51a7ce; continue; } // 51a7df: jl 0x51a7ce
        pc = 0x51a7e1; continue;
      case 0x51a7e1:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51a7e1: mov byte ptr [ebp + 0xb1], bl
        R.eax = (0x1) | 0; // 51a7e7: mov eax, 1
        pc = 0x51bff6; continue; // 51a7ec: jmp 0x51bff6
      case 0x51a7f1:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51a7f1: xor ebx, ebx
        pc = 0x51a7f3; continue;
      case 0x51a7f3:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51a7f3: mov byte ptr [ebp + 0xb1], bl
        R.eax = (0x1) | 0; // 51a7f9: mov eax, 1
        pc = 0x51bff6; continue; // 51a7fe: jmp 0x51bff6
      case 0x51a803:
        R.ecx = (0x13) | 0; // 51a803: mov ecx, 0x13
        R.esi = ((R.ebx >>> 0)) | 0; // 51a808: mov esi, ebx
        R.edi = (((R.esp + 0x34) | 0)) | 0; // 51a80a: lea edi, [esp + 0x34]
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a80e: mov eax, dword ptr [ebp + 0xad]
        R.str('rep movsd'); // 51a814: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a816: movsx edx, word ptr [ebx + 0x34]
        R.str('movsw'); // 51a81a: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 51a81c: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a81d: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 51a820: mov edx, dword ptr [esp + 0x84]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a827: mov al, byte ptr [ecx + edx + 0x32]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51a82b: test al, al
        if (!R.zf) { pc = 0x51a8a4; continue; } // 51a82d: jne 0x51a8a4
        pc = 0x51a82f; continue;
      case 0x51a82f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a82f: mov ax, word ptr [ebx + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a833: mov cx, word ptr [ebx + 0x2a]
        R.push((R.eax >>> 0)); // 51a837: push eax
        R.push((R.ecx >>> 0)); // 51a838: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a839: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51a83d: call 0x549ef0
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a842: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a846: mov ecx, dword ptr [ebp + 0xa3]
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, 0x1); // 51a84c: mov dword ptr [esp + 0x2b0], 1
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a857: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 51a85a: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a85d: movzx dx, byte ptr [ecx + eax*8 + 0x22]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 51a863: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 51a867: push edx
        R.push((R.eax >>> 0)); // 51a868: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a869: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51a86d: call 0x54c5b0
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 51a872: lea ecx, [esp + 0xa0]
        R.push((R.eax >>> 0)); // 51a879: push eax
        R.push((R.ecx >>> 0)); // 51a87a: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a87b: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51a87f: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a884: mov dx, word ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a889: mov ax, word ptr [esp + 0x1a]
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 51a88e: or esi, 0xffffffff
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51a891: mov word ptr [esp + 0x5e], dx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51a896: mov word ptr [esp + 0x5c], ax
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, (R.esi >>> 0)); // 51a89b: mov dword ptr [esp + 0x2b0], esi
        pc = 0x51a8a7; continue; // 51a8a2: jmp 0x51a8a7
      case 0x51a8a4:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 51a8a4: or esi, 0xffffffff
        pc = 0x51a8a7; continue;
      case 0x51a8a7:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 51a8a7: lea ecx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 51a8ab: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51a8ac: mov ecx, dword ptr [0xae2a58]
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 51a8b2: call 0x5ab510
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51a8b7: mov edx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51a8bb: mov eax, dword ptr [esp + 0x5e]
        R.push((R.edx >>> 0)); // 51a8bf: push edx
        R.push((R.eax >>> 0)); // 51a8c0: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51a8c1: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51a8c5: call 0x549ef0
        R.ecx = ((R.eax >>> 0)) | 0; // 51a8ca: mov ecx, eax
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, 0x2); // 51a8cc: mov dword ptr [esp + 0x2b0], 2
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 51a8d7: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 51a8dc: cmp ax, 5
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, (R.esi >>> 0)); // 51a8e0: mov dword ptr [esp + 0x2b0], esi
        if (R.zf) { pc = 0x51a8f4; continue; } // 51a8e7: je 0x51a8f4
        pc = 0x51a8e9; continue;
      case 0x51a8e9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 51a8e9: cmp ax, 6
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x2); // 51a8ed: mov byte ptr [esp + 0x73], 2
        if (!R.zf) { pc = 0x51a8f9; continue; } // 51a8f2: jne 0x51a8f9
        pc = 0x51a8f4; continue;
      case 0x51a8f4:
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x1); // 51a8f4: mov byte ptr [esp + 0x73], 1
        pc = 0x51a8f9; continue;
      case 0x51a8f9:
        R.ecx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a8f9: movsx ecx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a8fd: mov edx, dword ptr [ebp + 0xad]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 51a903: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 51a906: mov ecx, dword ptr [esp + 0x84]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51a90d: mov dl, byte ptr [eax + ecx + 0x32]
        R.eax = (((R.eax + R.ecx + 0x32) | 0)) | 0; // 51a911: lea eax, [eax + ecx + 0x32]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 51a915: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51a917: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51a919: mov eax, dword ptr [ebp + 0xad]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a91f: movsx edx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51a923: mov edx, dword ptr [eax + edx*4]
        R.sub(R.m.u8(((R.edx + R.ecx + 0x32) | 0) >>> 0), 0x1, 8); // 51a926: cmp byte ptr [edx + ecx + 0x32], 1
        if (!R.zf) { pc = 0x51a93d; continue; } // 51a92b: jne 0x51a93d
        pc = 0x51a92d; continue;
      case 0x51a92d:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 51a92d: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 51a931: push eax
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 51a932: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51a937: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51a93a: inc eax
        pc = 0x51a94d; continue; // 51a93b: jmp 0x51a94d
      case 0x51a93d:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 51a93d: mov ecx, dword ptr [esp + 0x64]
        R.push((R.ecx >>> 0)); // 51a941: push ecx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 51a942: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51a947: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 51a94a: add eax, 2
        pc = 0x51a94d; continue;
      case 0x51a94d:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51a94d: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51a951: mov edx, dword ptr [esp + 0x40]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51a955: mov edi, dword ptr [esp + 0x44]
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51a959: mov word ptr [esp + 0x64], ax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51a95e: mov eax, dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 51a962: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 51a966: mov dword ptr [esp + 0x54], eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 51a96a: mov dword ptr [esp + 0x40], edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 51a96e: mov dword ptr [esp + 0x44], edx
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 51a972: mov edx, dword ptr [esp + 0x4c]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x69) | 0) >>> 0), 32); // 51a976: cmp edx, dword ptr [eax + 0x69]
        if (!R.zf) { pc = 0x51a992; continue; } // 51a979: jne 0x51a992
        pc = 0x51a97b; continue;
      case 0x51a97b:
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 51a97b: mov eax, dword ptr [ecx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51a97e: test eax, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 51a980: mov dword ptr [esp + 0x4c], eax
        if (R.zf) { pc = 0x51a98e; continue; } // 51a984: je 0x51a98e
        pc = 0x51a986; continue;
      case 0x51a986:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51a986: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 51a988: mov dword ptr [esp + 0x38], eax
        pc = 0x51a992; continue; // 51a98c: jmp 0x51a992
      case 0x51a98e:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 51a98e: mov dword ptr [esp + 0x38], esi
        pc = 0x51a992; continue;
      case 0x51a992:
        R.eax = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 51a992: mov eax, dword ptr [esp + 0x94]
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xf4ff, 16)); // 51a999: and word ptr [esp + 0x81], 0xf4ff
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51a9a3: test eax, eax
        R.m.w8(((R.esp + 0x77) | 0) >>> 0, 0xff); // 51a9a5: mov byte ptr [esp + 0x77], 0xff
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, 0xff); // 51a9aa: mov byte ptr [esp + 0x78], 0xff
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0xff); // 51a9af: mov byte ptr [esp + 0x79], 0xff
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0xff); // 51a9b4: mov byte ptr [esp + 0x7a], 0xff
        R.m.w8(((R.esp + 0x7b) | 0) >>> 0, 0xff); // 51a9b9: mov byte ptr [esp + 0x7b], 0xff
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0xff); // 51a9be: mov byte ptr [esp + 0x7c], 0xff
        R.m.w8(((R.esp + 0x7d) | 0) >>> 0, 0xff); // 51a9c3: mov byte ptr [esp + 0x7d], 0xff
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, 0xff); // 51a9c8: mov byte ptr [esp + 0x7e], 0xff
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51a9cd: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51a9d2: mov byte ptr [esp + 0x80], 0xff
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 51a9da: mov dword ptr [esp + 0x3c], esi
        if (!R.zf) { pc = 0x51aa0d; continue; } // 51a9de: jne 0x51aa0d
        pc = 0x51a9e0; continue;
      case 0x51a9e0:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51a9e0: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51a9e4: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51a9e7: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51a9ea: mov eax, dword ptr [ebp + 0xa3]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 8 + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51a9f0: mov cx, word ptr [eax + edx*8 + 0xf]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 51a9f5: lea eax, [eax + edx*8]
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51a9f8: mov word ptr [esp + 0x6c], cx
        R.sub(R.m.u8(((R.eax + 0x20) | 0) >>> 0), 0x1, 8); // 51a9fd: cmp byte ptr [eax + 0x20], 1
        if (R.cLE) { pc = 0x51aa30; continue; } // 51aa01: jle 0x51aa30
        pc = 0x51aa03; continue;
      case 0x51aa03:
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x82) | 0) >>> 0) | 0x4, 8)); // 51aa03: or byte ptr [esp + 0x82], 4
        pc = 0x51aa3a; continue; // 51aa0b: jmp 0x51aa3a
      case 0x51aa0d:
        R.sub((R.eax >>> 0), 0x1, 32); // 51aa0d: cmp eax, 1
        if (!R.zf) { pc = 0x51aac5; continue; } // 51aa10: jne 0x51aac5
        pc = 0x51aa16; continue;
      case 0x51aa16:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51aa16: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51aa1a: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51aa20: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 51aa23: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 8 + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aa26: mov dx, word ptr [ecx + eax*8 + 0x11]
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51aa2b: mov word ptr [esp + 0x6c], dx
        pc = 0x51aa30; continue;
      case 0x51aa30:
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xfbff, 16)); // 51aa30: and word ptr [esp + 0x81], 0xfbff
        pc = 0x51aa3a; continue;
      case 0x51aa3a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51aa3a: mov al, byte ptr [esp + 0x17]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51aa3e: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51aa44: mov edx, dword ptr [esp + 0x5c]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51aa48: mov esi, dword ptr [0xae2c90]
        R.m.w8(((R.esp + 0x76) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51aa4e: mov byte ptr [esp + 0x76], al
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51aa52: mov eax, dword ptr [esp + 0x5e]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51aa56: mov dword ptr [esp + 0x1c], ecx
        R.push((R.edx >>> 0)); // 51aa5a: push edx
        R.push((R.eax >>> 0)); // 51aa5b: push eax
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 51aa5c: lea ecx, [esp + 0x9c]
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0x0); // 51aa63: mov byte ptr [esp + 0x79], 0
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0x0); // 51aa68: mov byte ptr [esp + 0x7a], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 51aa6d: mov dword ptr [esp + 0x20], esi
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51aa71: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aa76: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aa7a: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51aa7f: cmp dx, cx
        if (R.cf) { pc = 0x51aab9; continue; } // 51aa82: jb 0x51aab9
        pc = 0x51aa84; continue;
      case 0x51aa84:
        if (!R.cBE) { pc = 0x51aa94; continue; } // 51aa84: ja 0x51aa94
        pc = 0x51aa86; continue;
      case 0x51aa86:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51aa86: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51aa88: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51aa8b: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 51aa8e: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51aa90: test eax, eax
        if (!R.zf) { pc = 0x51aab9; continue; } // 51aa92: jne 0x51aab9
        pc = 0x51aa94; continue;
      case 0x51aa94:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51aa94: lea edx, [esp + 0x18]
        R.push(0x1); // 51aa98: push 1
        R.push((R.edx >>> 0)); // 51aa9a: push edx
        R.ecx = (0xae2c90) | 0; // 51aa9b: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51aaa0: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aaa5: mov ax, word ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aaaa: mov cx, word ptr [esp + 0x1a]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51aaaf: mov word ptr [esp + 0x5e], ax
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51aab4: mov word ptr [esp + 0x5c], cx
        pc = 0x51aab9; continue;
      case 0x51aab9:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 51aab9: lea edx, [esp + 0x34]
        R.push(0x1); // 51aabd: push 1
        R.push((R.edx >>> 0)); // 51aabf: push edx
        pc = 0x51aec6; continue; // 51aac0: jmp 0x51aec6
      case 0x51aac5:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51aac5: mov eax, dword ptr [ebp + 4]
        R.ecx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51aac8: movsx ecx, word ptr [ebx + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 51aacc: add eax, 4
        R.push((R.eax >>> 0)); // 51aacf: push eax
        R.push((R.ecx >>> 0)); // 51aad0: push ecx
        R.push(0x9b5628); // 51aad1: push 0x9b5628
        R.push(0xde1f64); // 51aad6: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51aadb: call 0x944c9f
        R.edx = (((R.esp + 0x1b8) | 0)) | 0; // 51aae0: lea edx, [esp + 0x1b8]
        R.eax = (((R.esp + 0xb8) | 0)) | 0; // 51aae7: lea eax, [esp + 0xb8]
        R.push((R.edx >>> 0)); // 51aaee: push edx
        R.push((R.eax >>> 0)); // 51aaef: push eax
        R.push(0x0); // 51aaf0: push 0
        R.push(0x0); // 51aaf2: push 0
        R.push(0x9b55ac); // 51aaf4: push 0x9b55ac
        R.call(0x944cff, { n: 9, thisEcx: true, calleeClean: false }); // 51aaf9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51aafe: add esp, 0x24
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51ab01: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51ab08: lea edx, [esp + 0xa8]
        R.push(0x5aa); // 51ab0f: push 0x5aa
        R.push((R.ecx >>> 0)); // 51ab14: push ecx
        pc = 0x51abb7; continue; // 51ab15: jmp 0x51abb7
      case 0x51ab1a:
        R.sub((R.eax >>> 0), 0x4, 32); // 51ab1a: cmp eax, 4
        if (!R.zf) { pc = 0x51aedb; continue; } // 51ab1d: jne 0x51aedb
        pc = 0x51ab23; continue;
      case 0x51ab23:
        R.sub(R.m.u16(((R.ebp + 0x3c) | 0) >>> 0), 0x1, 16); // 51ab23: cmp word ptr [ebp + 0x3c], 1
        if (!R.zf) { pc = 0x51ac80; continue; } // 51ab28: jne 0x51ac80
        pc = 0x51ab2e; continue;
      case 0x51ab2e:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ab2e: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51ab32: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51ab35: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ab38: mov ecx, dword ptr [ebp + 0xa3]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 51ab3e: lea ecx, [ecx + edx*8]
        R.sub(R.m.u8(((R.ecx + 0x21) | 0) >>> 0), 0x2, 8); // 51ab41: cmp byte ptr [ecx + 0x21], 2
        if (!R.cL) { pc = 0x51ac80; continue; } // 51ab45: jge 0x51ac80
        pc = 0x51ab4b; continue;
      case 0x51ab4b:
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51ab4b: mov edx, dword ptr [ebp + 0xad]
        R.edx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 51ab51: mov edx, dword ptr [edx + eax*4]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 51ab54: add esi, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ab56: mov dl, byte ptr [esi + 0x32]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x20) | 0) >>> 0), 8); // 51ab59: cmp dl, byte ptr [ecx + 0x20]
        if (R.cL) { pc = 0x51ac80; continue; } // 51ab5c: jl 0x51ac80
        pc = 0x51ab62; continue;
      case 0x51ab62:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 51ab62: cmp edi, -1
        if (R.zf) { pc = 0x51abf2; continue; } // 51ab65: je 0x51abf2
        pc = 0x51ab6b; continue;
      case 0x51ab6b:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51ab6b: mov ecx, dword ptr [ebp + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 51ab6e: add ecx, 4
        R.push((R.ecx >>> 0)); // 51ab71: push ecx
        R.push((R.eax >>> 0)); // 51ab72: push eax
        R.push(0x9b5678); // 51ab73: push 0x9b5678
        R.push(0xde1f64); // 51ab78: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51ab7d: call 0x944c9f
        R.edx = (((R.esp + 0x1b8) | 0)) | 0; // 51ab82: lea edx, [esp + 0x1b8]
        R.eax = (((R.esp + 0xb8) | 0)) | 0; // 51ab89: lea eax, [esp + 0xb8]
        R.push((R.edx >>> 0)); // 51ab90: push edx
        R.push((R.eax >>> 0)); // 51ab91: push eax
        R.push(0x0); // 51ab92: push 0
        R.push(0x0); // 51ab94: push 0
        R.push(0x9b55ac); // 51ab96: push 0x9b55ac
        R.call(0x944cff, { n: 9, thisEcx: true, calleeClean: false }); // 51ab9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51aba0: add esp, 0x24
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51aba3: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51abaa: lea edx, [esp + 0xa8]
        R.push(0x5c7); // 51abb1: push 0x5c7
        R.push((R.ecx >>> 0)); // 51abb6: push ecx
        pc = 0x51abb7; continue;
      case 0x51abb7:
        R.push((R.edx >>> 0)); // 51abb7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51abb8: call 0x90d130
        R.push((R.eax >>> 0)); // 51abbd: push eax
        R.push(0x9870e8); // 51abbe: push 0x9870e8
        R.push(0xae24d0); // 51abc3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51abc8: call 0x944c9f
        R.push(0x0); // 51abcd: push 0
        R.push(0xae24d0); // 51abcf: push 0xae24d0
        R.push(0x9870e0); // 51abd4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51abd9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51abde: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51abe1: mov dword ptr [0xb67a34], 0
        pc = 0x51abeb; continue;
      case 0x51abeb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51abeb: xor eax, eax
        pc = 0x51bff6; continue; // 51abed: jmp 0x51bff6
      case 0x51abf2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51abf2: mov ax, word ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51abf5: mov edx, dword ptr [ebp + 0xa7]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51abfb: mov si, word ptr [esi + 2]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51abff: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51ac02: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0, 0x1); // 51ac05: mov byte ptr [edx + ecx*2 + 5], 1
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51ac0a: mov edx, dword ptr [ebp + 0xa7]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ac10: movsx ecx, si
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51ac13: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0, 0x1); // 51ac16: mov byte ptr [edx + ecx*2 + 5], 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ac1b: mov cx, word ptr [ebx + 0x34]
        R.push((R.ecx >>> 0)); // 51ac1f: push ecx
        R.push((R.eax >>> 0)); // 51ac20: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51ac21: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51ac23: call 0x521b30
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ac28: mov dx, word ptr [ebx + 0x34]
        R.ecx = ((R.ebp >>> 0)) | 0; // 51ac2c: mov ecx, ebp
        R.push((R.edx >>> 0)); // 51ac2e: push edx
        R.push((R.esi >>> 0)); // 51ac2f: push esi
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51ac30: call 0x521b30
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51ac35: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51ac39: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51ac3b: test dx, dx
        R.ebx = (0x1) | 0; // 51ac3e: mov ebx, 1
        if (R.cLE) { pc = 0x51ac70; continue; } // 51ac43: jle 0x51ac70
        pc = 0x51ac45; continue;
      case 0x51ac45:
        R.esi = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51ac45: mov esi, dword ptr [ebp + 0xa7]
        pc = 0x51ac4b; continue;
      case 0x51ac4b:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ac4b: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51ac4e: lea ecx, [ecx + ecx*2]
        R.sub(R.m.u8(((R.esi + R.ecx * 2 + 0x5) | 0) >>> 0), 0x0, 8); // 51ac51: cmp byte ptr [esi + ecx*2 + 5], 0
        if (R.zf) { pc = 0x51ac6e; continue; } // 51ac56: je 0x51ac6e
        pc = 0x51ac58; continue;
      case 0x51ac58:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51ac58: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 51ac59: cmp ax, dx
        if (R.cL) { pc = 0x51ac4b; continue; } // 51ac5c: jl 0x51ac4b
        pc = 0x51ac5e; continue;
      case 0x51ac5e:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51ac5e: mov byte ptr [ebp + 0xb1], bl
        R.eax = (0x1) | 0; // 51ac64: mov eax, 1
        pc = 0x51bff6; continue; // 51ac69: jmp 0x51bff6
      case 0x51ac6e:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51ac6e: xor ebx, ebx
        pc = 0x51ac70; continue;
      case 0x51ac70:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51ac70: mov byte ptr [ebp + 0xb1], bl
        R.eax = (0x1) | 0; // 51ac76: mov eax, 1
        pc = 0x51bff6; continue; // 51ac7b: jmp 0x51bff6
      case 0x51ac80:
        R.ecx = (0x13) | 0; // 51ac80: mov ecx, 0x13
        R.esi = ((R.ebx >>> 0)) | 0; // 51ac85: mov esi, ebx
        R.edi = (((R.esp + 0x34) | 0)) | 0; // 51ac87: lea edi, [esp + 0x34]
        R.str('rep movsd'); // 51ac8b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 51ac8d: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 51ac8f: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51ac90: mov edx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51ac94: mov eax, dword ptr [esp + 0x5e]
        R.push((R.edx >>> 0)); // 51ac98: push edx
        R.push((R.eax >>> 0)); // 51ac99: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51ac9a: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51ac9e: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aca3: mov cx, word ptr [ebx + 0x38]
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, 0x3); // 51aca7: mov dword ptr [esp + 0x2b0], 3
        R.ecx = (R.logic((R.ecx >>> 0) & 0x2000, 32)) | 0; // 51acb2: and ecx, 0x2000
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51acb8: test cx, cx
        if (R.zf) { pc = 0x51acd8; continue; } // 51acbb: je 0x51acd8
        pc = 0x51acbd; continue;
      case 0x51acbd:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 51acbd: lea edx, [esp + 0x2c]
        R.push(0x4); // 51acc1: push 4
        R.push((R.edx >>> 0)); // 51acc3: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51acc4: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51acc8: call 0x54c5b0
        R.push((R.eax >>> 0)); // 51accd: push eax
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 51acce: lea eax, [esp + 0x98]
        R.push((R.eax >>> 0)); // 51acd5: push eax
        pc = 0x51acf1; continue; // 51acd6: jmp 0x51acf1
      case 0x51acd8:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 51acd8: lea ecx, [esp + 0x2c]
        R.push(0x7); // 51acdc: push 7
        R.push((R.ecx >>> 0)); // 51acde: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51acdf: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51ace3: call 0x54c5b0
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 51ace8: lea edx, [esp + 0x94]
        R.push((R.eax >>> 0)); // 51acef: push eax
        R.push((R.edx >>> 0)); // 51acf0: push edx
        pc = 0x51acf1; continue;
      case 0x51acf1:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51acf1: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51acf5: call 0x417c10
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51acfa: mov cx, word ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51acff: mov ax, word ptr [esp + 0x18]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ad04: mov word ptr [esp + 0x5c], cx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51ad09: lea ecx, [esp + 0x18]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51ad0d: mov word ptr [esp + 0x5e], ax
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51ad12: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51ad17: mov byte ptr [esp + 0x80], 0xff
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 51ad1f: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 51ad24: cmp ax, 5
        if (R.zf) { pc = 0x51ad35; continue; } // 51ad28: je 0x51ad35
        pc = 0x51ad2a; continue;
      case 0x51ad2a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 51ad2a: cmp ax, 6
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x2); // 51ad2e: mov byte ptr [esp + 0x73], 2
        if (!R.zf) { pc = 0x51ad3a; continue; } // 51ad33: jne 0x51ad3a
        pc = 0x51ad35; continue;
      case 0x51ad35:
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x1); // 51ad35: mov byte ptr [esp + 0x73], 1
        pc = 0x51ad3a; continue;
      case 0x51ad3a:
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ad3a: movsx edx, word ptr [ebx + 0x34]
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51ad3e: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51ad44: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 51ad47: mov edx, dword ptr [esp + 0x84]
        R.eax = (((R.ecx + R.edx + 0x32) | 0)) | 0; // 51ad4e: lea eax, [ecx + edx + 0x32]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ad52: mov dl, byte ptr [ecx + edx + 0x32]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 51ad56: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51ad58: mov byte ptr [eax], dl
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ad5a: movsx eax, word ptr [ebx + 0x34]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51ad5e: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51ad61: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ad64: mov eax, dword ptr [ebp + 0xa3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8 + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ad6a: mov cl, byte ptr [eax + edx*8 + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51ad6e: test cl, cl
        if (R.zf) { pc = 0x51ad82; continue; } // 51ad70: je 0x51ad82
        pc = 0x51ad72; continue;
      case 0x51ad72:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 51ad72: mov ecx, dword ptr [esp + 0x64]
        R.push((R.ecx >>> 0)); // 51ad76: push ecx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 51ad77: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51ad7c: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51ad7f: inc eax
        pc = 0x51ad92; continue; // 51ad80: jmp 0x51ad92
      case 0x51ad82:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 51ad82: mov edx, dword ptr [esp + 0x64]
        R.push((R.edx >>> 0)); // 51ad86: push edx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 51ad87: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51ad8c: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 51ad8f: add eax, 5
        pc = 0x51ad92; continue;
      case 0x51ad92:
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51ad92: mov word ptr [esp + 0x64], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ad97: mov ax, word ptr [ebx + 0x38]
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51ad9b: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51ada0: test ax, ax
        if (!R.zf) { pc = 0x51adc5; continue; } // 51ada3: jne 0x51adc5
        pc = 0x51ada5; continue;
      case 0x51ada5:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51ada5: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51ada9: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51adad: mov edx, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 51adb1: mov dword ptr [esp + 0x54], eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51adb5: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 51adb9: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 51adbd: mov dword ptr [esp + 0x40], edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 51adc1: mov dword ptr [esp + 0x44], eax
        pc = 0x51adc5; continue;
      case 0x51adc5:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51adc5: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 51adc9: mov eax, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x69) | 0) >>> 0), 32); // 51adcd: cmp eax, dword ptr [ecx + 0x69]
        if (!R.zf) { pc = 0x51adf1; continue; } // 51add0: jne 0x51adf1
        pc = 0x51add2; continue;
      case 0x51add2:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51add2: mov edx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 51add6: mov eax, dword ptr [edx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51add9: test eax, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 51addb: mov dword ptr [esp + 0x4c], eax
        if (R.zf) { pc = 0x51ade9; continue; } // 51addf: je 0x51ade9
        pc = 0x51ade1; continue;
      case 0x51ade1:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51ade1: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 51ade3: mov dword ptr [esp + 0x38], eax
        pc = 0x51adf1; continue; // 51ade7: jmp 0x51adf1
      case 0x51ade9:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 51ade9: mov dword ptr [esp + 0x38], 0xffffffff
        pc = 0x51adf1; continue;
      case 0x51adf1:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51adf1: movsx eax, word ptr [ebx + 0x34]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51adf5: mov esi, dword ptr [0xae2c90]
        R.m.w8(((R.esp + 0x77) | 0) >>> 0, 0xff); // 51adfb: mov byte ptr [esp + 0x77], 0xff
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51ae00: lea ecx, [eax + eax*2]
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, 0xff); // 51ae03: mov byte ptr [esp + 0x78], 0xff
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0xff); // 51ae08: mov byte ptr [esp + 0x79], 0xff
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0xff); // 51ae0d: mov byte ptr [esp + 0x7a], 0xff
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51ae12: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ae15: mov eax, dword ptr [ebp + 0xa3]
        R.m.w8(((R.esp + 0x7b) | 0) >>> 0, 0xff); // 51ae1b: mov byte ptr [esp + 0x7b], 0xff
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0xff); // 51ae20: mov byte ptr [esp + 0x7c], 0xff
        R.m.w8(((R.esp + 0x7d) | 0) >>> 0, 0xff); // 51ae25: mov byte ptr [esp + 0x7d], 0xff
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, 0xff); // 51ae2a: mov byte ptr [esp + 0x7e], 0xff
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51ae2f: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51ae34: mov byte ptr [esp + 0x80], 0xff
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 51ae3c: mov dword ptr [esp + 0x3c], 0xffffffff
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 8 + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ae44: mov cx, word ptr [eax + edx*8 + 0x11]
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51ae49: mov eax, dword ptr [esp + 0x5c]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51ae4d: mov edx, dword ptr [0xae2c94]
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xf0ff, 16)); // 51ae53: and word ptr [esp + 0x81], 0xf0ff
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ae5d: mov word ptr [esp + 0x6c], cx
        R.ecx = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51ae62: mov ecx, dword ptr [esp + 0x5e]
        R.push((R.eax >>> 0)); // 51ae66: push eax
        R.push((R.ecx >>> 0)); // 51ae67: push ecx
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 51ae68: lea ecx, [esp + 0x9c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 51ae6f: mov dword ptr [esp + 0x34], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 51ae73: mov dword ptr [esp + 0x38], edx
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51ae77: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ae7c: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ae80: mov dx, word ptr [esp + 0x2e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51ae85: cmp dx, cx
        if (R.cf) { pc = 0x51aebf; continue; } // 51ae88: jb 0x51aebf
        pc = 0x51ae8a; continue;
      case 0x51ae8a:
        if (!R.cBE) { pc = 0x51ae9a; continue; } // 51ae8a: ja 0x51ae9a
        pc = 0x51ae8c; continue;
      case 0x51ae8c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51ae8c: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51ae8e: cmp si, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51ae91: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 51ae94: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51ae96: test eax, eax
        if (!R.zf) { pc = 0x51aebf; continue; } // 51ae98: jne 0x51aebf
        pc = 0x51ae9a; continue;
      case 0x51ae9a:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 51ae9a: lea eax, [esp + 0x2c]
        R.push(0x1); // 51ae9e: push 1
        R.push((R.eax >>> 0)); // 51aea0: push eax
        R.ecx = (0xae2c90) | 0; // 51aea1: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51aea6: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aeab: mov cx, word ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51aeb0: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51aeb5: mov word ptr [esp + 0x5e], cx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51aeba: mov word ptr [esp + 0x5c], dx
        pc = 0x51aebf; continue;
      case 0x51aebf:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 51aebf: lea eax, [esp + 0x34]
        R.push(0x1); // 51aec3: push 1
        R.push((R.eax >>> 0)); // 51aec5: push eax
        pc = 0x51aec6; continue;
      case 0x51aec6:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51aec6: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51aecc: call 0x5aa680
        R.eax = (0x1) | 0; // 51aed1: mov eax, 1
        pc = 0x51bff6; continue; // 51aed6: jmp 0x51bff6
      case 0x51aedb:
        R.sub((R.eax >>> 0), 0x1, 32); // 51aedb: cmp eax, 1
        if (!R.zf) { pc = 0x51b24b; continue; } // 51aede: jne 0x51b24b
        pc = 0x51aee4; continue;
      case 0x51aee4:
        R.eax = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51aee4: movsx eax, word ptr [ebp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51aee8: mov dword ptr [esp + 0x24], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51aeec: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51aef2: lea edx, [eax + eax*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 51aef5: lea edx, [eax + edx*4]
        R.sub(R.m.u16(((R.ecx + R.edx * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 51aef8: cmp word ptr [ecx + edx*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x51af06; continue; } // 51aeff: jne 0x51af06
        pc = 0x51af01; continue;
      case 0x51af01:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51af01: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 51af02: mov dword ptr [esp + 0x24], eax
        pc = 0x51af06; continue;
      case 0x51af06:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 51af06: cmp edi, -1
        if (!R.zf) { pc = 0x51b07d; continue; } // 51af09: jne 0x51b07d
        pc = 0x51af0f; continue;
      case 0x51af0f:
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51af0f: movsx edx, word ptr [ebx + 0x34]
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51af13: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51af19: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51af1c: mov eax, dword ptr [ebp + 0xa7]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51af22: add esi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51af24: mov cx, word ptr [esi]
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51af27: movsx edi, cx
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 51af2a: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 51af2d: mov edi, dword ptr [eax + edi*2]
        R.sub((R.edi >>> 0), R.m.u32(((R.ebx + 0x1c) | 0) >>> 0), 32); // 51af30: cmp edi, dword ptr [ebx + 0x1c]
        if (!R.zf) { pc = 0x51af47; continue; } // 51af33: jne 0x51af47
        pc = 0x51af35; continue;
      case 0x51af35:
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 51af35: mov dword ptr [esp + 0x84], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51af3c: mov cx, word ptr [esi + 2]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51af40: mov word ptr [esp + 0x10], cx
        pc = 0x51af57; continue; // 51af45: jmp 0x51af57
      case 0x51af47:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51af47: mov si, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51af4b: mov dword ptr [esp + 0x10], ecx
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 51af4f: mov word ptr [esp + 0x84], si
        pc = 0x51af57; continue;
      case 0x51af57:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 51af57: lea ecx, [edx + edx*2]
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 51af5a: lea edx, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51af5d: mov ecx, dword ptr [ebp + 0xa3]
        R.sub(R.m.u16(((R.ecx + R.edx * 8 + 0x7) | 0) >>> 0), 0x8c, 16); // 51af63: cmp word ptr [ecx + edx*8 + 7], 0x8c
        R.ecx = (((R.m.u16(((R.esp + 0x84) | 0) >>> 0)) << 16 >> 16)) | 0; // 51af6a: movsx ecx, word ptr [esp + 0x84]
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51af72: lea edi, [ecx + ecx*2]
        if (!R.zf) { pc = 0x51af95; continue; } // 51af75: jne 0x51af95
        pc = 0x51af77; continue;
      case 0x51af77:
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51af77: shl edi, 1
        R.m.w8(((R.edi + R.eax + 0x5) | 0) >>> 0, 0x3); // 51af79: mov byte ptr [edi + eax + 5], 3
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 51af7e: movsx eax, word ptr [esp + 0x10]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 51af83: lea esi, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51af86: mov eax, dword ptr [ebp + 0xa7]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51af8c: shl esi, 1
        R.m.w8(((R.eax + R.esi + 0x5) | 0) >>> 0, 0x4); // 51af8e: mov byte ptr [eax + esi + 5], 4
        pc = 0x51afb1; continue; // 51af93: jmp 0x51afb1
      case 0x51af95:
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51af95: shl edi, 1
        R.m.w8(((R.edi + R.eax + 0x5) | 0) >>> 0, 0x1); // 51af97: mov byte ptr [edi + eax + 5], 1
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51af9c: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 51afa2: movsx eax, word ptr [esp + 0x10]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 51afa7: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51afaa: shl esi, 1
        R.m.w8(((R.ecx + R.esi + 0x5) | 0) >>> 0, 0x2); // 51afac: mov byte ptr [ecx + esi + 5], 2
        pc = 0x51afb1; continue;
      case 0x51afb1:
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51afb1: mov edx, dword ptr [ebp + 0xa7]
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51afb7: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51afbe: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51afbf: mov cl, byte ptr [ebp + 0x44]
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 51afc2: lea eax, [edx + edi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51afc5: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 51afc8: push ebx
        R.push((R.ecx >>> 0)); // 51afc9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51afca: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51afcd: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51afcf: push ecx
        R.push((R.eax >>> 0)); // 51afd0: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51afd1: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51afd3: call dword ptr [edx + 0x40]
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51afd6: mov ecx, dword ptr [ebp + 0xa7]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51afdc: mov edx, dword ptr [ebp]
        R.eax = (((R.ecx + R.esi) | 0)) | 0; // 51afdf: lea eax, [ecx + esi]
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51afe2: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51afe9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51afea: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51afed: push ebx
        R.push((R.ecx >>> 0)); // 51afee: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51afef: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51aff2: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51aff4: push ecx
        R.push((R.eax >>> 0)); // 51aff5: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51aff6: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51aff8: call dword ptr [edx + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51affb: mov cx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 51afff: mov edx, dword ptr [esp + 0x84]
        R.push((R.ecx >>> 0)); // 51b006: push ecx
        R.push((R.edx >>> 0)); // 51b007: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b008: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b00a: call 0x521b30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b00f: mov ax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b013: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 51b017: push eax
        R.push((R.ecx >>> 0)); // 51b018: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b019: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b01b: call 0x521b30
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b020: mov eax, dword ptr [ebp + 0xa7]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b026: mov dx, word ptr [ebx + 0x34]
        R.push((R.ebx >>> 0)); // 51b02a: push ebx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 51b02b: add esi, eax
        R.push((R.edx >>> 0)); // 51b02d: push edx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 51b02e: add edi, eax
        R.push((R.esi >>> 0)); // 51b030: push esi
        R.push((R.edi >>> 0)); // 51b031: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b032: mov ecx, ebp
        R.call(0x522240, { n: 4, thisEcx: true, calleeClean: true }); // 51b034: call 0x522240
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51b039: xor eax, eax
        R.edx = (0x1) | 0; // 51b03b: mov edx, 1
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 51b040: cmp word ptr [esp + 0x20], ax
        if (R.cLE) { pc = 0x51b3ea; continue; } // 51b045: jle 0x51b3ea
        pc = 0x51b04b; continue;
      case 0x51b04b:
        R.esi = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b04b: mov esi, dword ptr [ebp + 0xa7]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51b051: mov edi, dword ptr [esp + 0x20]
        pc = 0x51b055; continue;
      case 0x51b055:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b055: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51b058: lea ecx, [ecx + ecx*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b05b: mov bl, byte ptr [esi + ecx*2 + 5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 51b05f: test bl, bl
        if (R.zf) { pc = 0x51b3e8; continue; } // 51b061: je 0x51b3e8
        pc = 0x51b067; continue;
      case 0x51b067:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51b067: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 51b068: cmp ax, di
        if (R.cL) { pc = 0x51b055; continue; } // 51b06b: jl 0x51b055
        pc = 0x51b06d; continue;
      case 0x51b06d:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51b06d: mov byte ptr [ebp + 0xb1], dl
        R.eax = (0x1) | 0; // 51b073: mov eax, 1
        pc = 0x51bff6; continue; // 51b078: jmp 0x51bff6
      case 0x51b07d:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b07d: movsx eax, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b081: mov edx, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 51b087: mov ecx, dword ptr [edx + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b08a: mov ax, word ptr [esi + ecx]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b08e: add esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51b090: mov dword ptr [esp + 0x10], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b094: movsx eax, ax
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0x0, 16); // 51b097: cmp word ptr [esi + 8], 0
        if (R.zf) { pc = 0x51b161; continue; } // 51b09c: je 0x51b161
        pc = 0x51b0a2; continue;
      case 0x51b0a2:
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b0a2: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b0a8: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 51b0ab: mov eax, dword ptr [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51b0ae: mov ecx, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 51b0b1: cmp eax, ecx
        if (!R.zf) { pc = 0x51b0cb; continue; } // 51b0b3: jne 0x51b0cb
        pc = 0x51b0b5; continue;
      case 0x51b0b5:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b0b5: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b0b9: mov cx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b0bd: mov dword ptr [esp + 0x84], eax
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b0c4: mov word ptr [esp + 0x10], cx
        pc = 0x51b0de; continue; // 51b0c9: jmp 0x51b0de
      case 0x51b0cb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b0cb: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b0cf: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b0d3: mov dword ptr [esp + 0x84], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51b0da: mov dword ptr [esp + 0x10], ecx
        pc = 0x51b0de; continue;
      case 0x51b0de:
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b0de: mov ecx, dword ptr [esp + 0x8c]
        R.esi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b0e5: lea esi, [edi + edi*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 51b0e8: shl ecx, 2
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 51b0eb: lea esi, [esi + esi*8]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 51b0ee: mov edx, dword ptr [ecx + edx]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b0f1: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 51b0f3: sub esi, edi
        R.m.w16(((R.edx + R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b0f5: mov word ptr [edx + esi], ax
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b0f9: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b0ff: movsx eax, ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b102: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b105: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51b108: shl eax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51b10a: mov dword ptr [esp + 0x20], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b10e: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b110: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b117: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b118: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b11b: push ebx
        R.push((R.ecx >>> 0)); // 51b11c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b11d: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b120: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b122: push ecx
        R.push((R.eax >>> 0)); // 51b123: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b124: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b126: call dword ptr [edx + 0x40]
        R.ecx = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b129: movsx ecx, word ptr [ebp + 0x3c]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b12d: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 51b131: sub ecx, 3
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51b134: cmp edx, ecx
        if (!R.zf) { pc = 0x51b5bd; continue; } // 51b136: jne 0x51b5bd
        pc = 0x51b13c; continue;
      case 0x51b13c:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51b13c: cmp dword ptr [esp + 0x24], -1
        if (R.cLE) { pc = 0x51b5bd; continue; } // 51b141: jle 0x51b5bd
        pc = 0x51b147; continue;
      case 0x51b147:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b147: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51b14d: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 51b151: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b154: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.edx + R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b158: mov word ptr [edx + esi], ax
        pc = 0x51b21d; continue; // 51b15c: jmp 0x51b21d
      case 0x51b161:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51b161: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b164: mov eax, dword ptr [ebp + 0xa7]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 51b16a: mov ecx, dword ptr [eax + ecx*2]
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51b16d: mov eax, dword ptr [ebx + 0x1c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51b170: cmp ecx, eax
        if (!R.zf) { pc = 0x51b18a; continue; } // 51b172: jne 0x51b18a
        pc = 0x51b174; continue;
      case 0x51b174:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b174: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b178: mov cx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b17c: mov dword ptr [esp + 0x84], eax
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b183: mov word ptr [esp + 0x10], cx
        pc = 0x51b19d; continue; // 51b188: jmp 0x51b19d
      case 0x51b18a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b18a: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b18e: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b192: mov dword ptr [esp + 0x84], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51b199: mov dword ptr [esp + 0x10], ecx
        pc = 0x51b19d; continue;
      case 0x51b19d:
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b19d: mov ecx, dword ptr [esp + 0x8c]
        R.esi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b1a4: lea esi, [edi + edi*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 51b1a7: shl ecx, 2
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 51b1aa: lea esi, [esi + esi*8]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 51b1ad: mov edx, dword ptr [ecx + edx]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b1b0: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 51b1b2: sub esi, edi
        R.m.w16(((R.edx + R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b1b4: mov word ptr [edx + esi + 2], ax
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b1b9: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b1bf: movsx eax, ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b1c2: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b1c5: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51b1c8: shl eax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51b1ca: mov dword ptr [esp + 0x20], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b1ce: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b1d0: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b1d7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b1d8: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b1db: push ebx
        R.push((R.ecx >>> 0)); // 51b1dc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b1dd: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b1e0: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b1e2: push ecx
        R.push((R.eax >>> 0)); // 51b1e3: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b1e4: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b1e6: call dword ptr [edx + 0x40]
        R.ecx = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b1e9: movsx ecx, word ptr [ebp + 0x3c]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b1ed: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 51b1f1: sub ecx, 3
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51b1f4: cmp edx, ecx
        if (!R.zf) { pc = 0x51b5bd; continue; } // 51b1f6: jne 0x51b5bd
        pc = 0x51b1fc; continue;
      case 0x51b1fc:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51b1fc: cmp dword ptr [esp + 0x24], -1
        if (R.cLE) { pc = 0x51b5bd; continue; } // 51b201: jle 0x51b5bd
        pc = 0x51b207; continue;
      case 0x51b207:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b207: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51b20d: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 51b211: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b214: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.edx + R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b218: mov word ptr [edx + esi + 2], ax
        pc = 0x51b21d; continue;
      case 0x51b21d:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b21d: mov ecx, dword ptr [esp + 0x2bc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b224: mov dl, byte ptr [ebp + 0x44]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b227: movsx edi, ax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b22a: mov eax, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 51b22d: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b22e: mov ecx, dword ptr [ebp + 0xa7]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b234: lea edi, [edi + edi*2]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51b237: shl edi, 1
        R.push((R.ebx >>> 0)); // 51b239: push ebx
        R.push((R.edx >>> 0)); // 51b23a: push edx
        R.edx = (R.m.u32(((R.ecx + R.edi) | 0) >>> 0)) | 0; // 51b23b: mov edx, dword ptr [ecx + edi]
        R.push(0xffffffff); // 51b23e: push -1
        R.push((R.edx >>> 0)); // 51b240: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b241: mov ecx, ebp
        R.callInd(R.m.u32(((R.eax + 0x40) | 0) >>> 0)); // 51b243: call dword ptr [eax + 0x40]
        pc = 0x51b5f7; continue; // 51b246: jmp 0x51b5f7
      case 0x51b24b:
        R.sub((R.eax >>> 0), 0x2, 32); // 51b24b: cmp eax, 2
        if (!R.zf) { pc = 0x51bf8a; continue; } // 51b24e: jne 0x51bf8a
        pc = 0x51b254; continue;
      case 0x51b254:
        R.eax = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b254: movsx eax, word ptr [ebp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51b258: mov dword ptr [esp + 0x24], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51b25c: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51b262: lea edx, [eax + eax*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 51b265: lea edx, [eax + edx*4]
        R.sub(R.m.u16(((R.ecx + R.edx * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 51b268: cmp word ptr [ecx + edx*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x51b276; continue; } // 51b26f: jne 0x51b276
        pc = 0x51b271; continue;
      case 0x51b271:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51b271: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 51b272: mov dword ptr [esp + 0x24], eax
        pc = 0x51b276; continue;
      case 0x51b276:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 51b276: cmp edi, -1
        if (!R.zf) { pc = 0x51b3fa; continue; } // 51b279: jne 0x51b3fa
        pc = 0x51b27f; continue;
      case 0x51b27f:
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b27f: movsx edx, word ptr [ebx + 0x34]
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b283: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 51b289: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b28c: mov eax, dword ptr [ebp + 0xa7]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 51b292: add ecx, esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b294: mov si, word ptr [ecx]
        R.edi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b297: movsx edi, si
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b29a: lea edi, [edi + edi*2]
        R.edi = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 51b29d: mov edi, dword ptr [eax + edi*2]
        R.sub((R.edi >>> 0), R.m.u32(((R.ebx + 0x1c) | 0) >>> 0), 32); // 51b2a0: cmp edi, dword ptr [ebx + 0x1c]
        if (!R.zf) { pc = 0x51b2b7; continue; } // 51b2a3: jne 0x51b2b7
        pc = 0x51b2a5; continue;
      case 0x51b2a5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b2a5: mov cx, word ptr [ecx + 2]
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.esi >>> 0)); // 51b2a9: mov dword ptr [esp + 0x8c], esi
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b2b0: mov word ptr [esp + 0x24], cx
        pc = 0x51b2c7; continue; // 51b2b5: jmp 0x51b2c7
      case 0x51b2b7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b2b7: mov cx, word ptr [ecx + 2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 51b2bb: mov dword ptr [esp + 0x24], esi
        R.m.w16(((R.esp + 0x8c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b2bf: mov word ptr [esp + 0x8c], cx
        pc = 0x51b2c7; continue;
      case 0x51b2c7:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 51b2c7: lea ecx, [edx + edx*2]
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 51b2ca: lea edx, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51b2cd: mov ecx, dword ptr [ebp + 0xa3]
        R.sub(R.m.u16(((R.ecx + R.edx * 8 + 0x7) | 0) >>> 0), 0x8c, 16); // 51b2d3: cmp word ptr [ecx + edx*8 + 7], 0x8c
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b2da: movsx ecx, word ptr [esp + 0x24]
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51b2df: lea edi, [ecx + ecx*2]
        if (!R.zf) { pc = 0x51b305; continue; } // 51b2e2: jne 0x51b305
        pc = 0x51b2e4; continue;
      case 0x51b2e4:
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51b2e4: shl edi, 1
        R.m.w8(((R.edi + R.eax + 0x5) | 0) >>> 0, 0x3); // 51b2e6: mov byte ptr [edi + eax + 5], 3
        R.eax = (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b2eb: movsx eax, word ptr [esp + 0x8c]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 51b2f3: lea esi, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b2f6: mov eax, dword ptr [ebp + 0xa7]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b2fc: shl esi, 1
        R.m.w8(((R.eax + R.esi + 0x5) | 0) >>> 0, 0x4); // 51b2fe: mov byte ptr [eax + esi + 5], 4
        pc = 0x51b324; continue; // 51b303: jmp 0x51b324
      case 0x51b305:
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51b305: shl edi, 1
        R.m.w8(((R.edi + R.eax + 0x5) | 0) >>> 0, 0x1); // 51b307: mov byte ptr [edi + eax + 5], 1
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b30c: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b312: movsx eax, word ptr [esp + 0x8c]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 51b31a: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b31d: shl esi, 1
        R.m.w8(((R.ecx + R.esi + 0x5) | 0) >>> 0, 0x2); // 51b31f: mov byte ptr [ecx + esi + 5], 2
        pc = 0x51b324; continue;
      case 0x51b324:
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b324: mov edx, dword ptr [ebp + 0xa7]
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b32a: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b331: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b332: mov cl, byte ptr [ebp + 0x44]
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 51b335: lea eax, [edx + edi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b338: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 51b33b: push ebx
        R.push((R.ecx >>> 0)); // 51b33c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b33d: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b340: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b342: push ecx
        R.push((R.eax >>> 0)); // 51b343: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b344: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b346: call dword ptr [edx + 0x40]
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b349: mov ecx, dword ptr [ebp + 0xa7]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b34f: mov edx, dword ptr [ebp]
        R.eax = (((R.ecx + R.esi) | 0)) | 0; // 51b352: lea eax, [ecx + esi]
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b355: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b35c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b35d: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b360: push ebx
        R.push((R.ecx >>> 0)); // 51b361: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b362: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b365: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b367: push ecx
        R.push((R.eax >>> 0)); // 51b368: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b369: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b36b: call dword ptr [edx + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b36e: mov cx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51b372: mov edx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 51b376: push ecx
        R.push((R.edx >>> 0)); // 51b377: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b378: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b37a: call 0x521b30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b37f: mov ax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b383: mov ecx, dword ptr [esp + 0x8c]
        R.push((R.eax >>> 0)); // 51b38a: push eax
        R.push((R.ecx >>> 0)); // 51b38b: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b38c: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b38e: call 0x521b30
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b393: mov eax, dword ptr [ebp + 0xa7]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b399: mov dx, word ptr [ebx + 0x34]
        R.push((R.ebx >>> 0)); // 51b39d: push ebx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 51b39e: add esi, eax
        R.push((R.edx >>> 0)); // 51b3a0: push edx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 51b3a1: add edi, eax
        R.push((R.esi >>> 0)); // 51b3a3: push esi
        R.push((R.edi >>> 0)); // 51b3a4: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b3a5: mov ecx, ebp
        R.call(0x522240, { n: 4, thisEcx: true, calleeClean: true }); // 51b3a7: call 0x522240
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51b3ac: xor eax, eax
        R.edx = (0x1) | 0; // 51b3ae: mov edx, 1
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 51b3b3: cmp word ptr [esp + 0x20], ax
        if (R.cLE) { pc = 0x51b3ea; continue; } // 51b3b8: jle 0x51b3ea
        pc = 0x51b3ba; continue;
      case 0x51b3ba:
        R.esi = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b3ba: mov esi, dword ptr [ebp + 0xa7]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51b3c0: mov edi, dword ptr [esp + 0x20]
        pc = 0x51b3c4; continue;
      case 0x51b3c4:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b3c4: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51b3c7: lea ecx, [ecx + ecx*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b3ca: mov bl, byte ptr [esi + ecx*2 + 5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 51b3ce: test bl, bl
        if (R.zf) { pc = 0x51b3e8; continue; } // 51b3d0: je 0x51b3e8
        pc = 0x51b3d2; continue;
      case 0x51b3d2:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51b3d2: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 51b3d3: cmp ax, di
        if (R.cL) { pc = 0x51b3c4; continue; } // 51b3d6: jl 0x51b3c4
        pc = 0x51b3d8; continue;
      case 0x51b3d8:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51b3d8: mov byte ptr [ebp + 0xb1], dl
        R.eax = (0x1) | 0; // 51b3de: mov eax, 1
        pc = 0x51bff6; continue; // 51b3e3: jmp 0x51bff6
      case 0x51b3e8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51b3e8: xor edx, edx
        pc = 0x51b3ea; continue;
      case 0x51b3ea:
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51b3ea: mov byte ptr [ebp + 0xb1], dl
        R.eax = (0x1) | 0; // 51b3f0: mov eax, 1
        pc = 0x51bff6; continue; // 51b3f5: jmp 0x51bff6
      case 0x51b3fa:
        R.eax = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b3fa: movsx eax, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b3fe: mov edx, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 51b404: mov ecx, dword ptr [edx + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b407: mov ax, word ptr [esi + ecx]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b40b: add esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51b40d: mov dword ptr [esp + 0x10], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b411: movsx eax, ax
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0x0, 16); // 51b414: cmp word ptr [esi + 8], 0
        if (R.zf) { pc = 0x51b4de; continue; } // 51b419: je 0x51b4de
        pc = 0x51b41f; continue;
      case 0x51b41f:
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b41f: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b425: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 51b428: mov eax, dword ptr [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51b42b: mov ecx, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 51b42e: cmp eax, ecx
        if (!R.zf) { pc = 0x51b447; continue; } // 51b430: jne 0x51b447
        pc = 0x51b432; continue;
      case 0x51b432:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b432: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b436: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b43a: mov dword ptr [esp + 0x84], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51b441: mov dword ptr [esp + 0x10], ecx
        pc = 0x51b45b; continue; // 51b445: jmp 0x51b45b
      case 0x51b447:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b447: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b44b: mov cx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b44f: mov dword ptr [esp + 0x84], eax
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b456: mov word ptr [esp + 0x10], cx
        pc = 0x51b45b; continue;
      case 0x51b45b:
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b45b: mov ecx, dword ptr [esp + 0x8c]
        R.esi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b462: lea esi, [edi + edi*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 51b465: shl ecx, 2
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 51b468: lea esi, [esi + esi*8]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 51b46b: mov edx, dword ptr [ecx + edx]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b46e: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 51b470: sub esi, edi
        R.m.w16(((R.edx + R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b472: mov word ptr [edx + esi], ax
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b476: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b47c: movsx eax, ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b47f: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b482: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51b485: shl eax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51b487: mov dword ptr [esp + 0x20], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b48b: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b48d: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b494: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b495: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b498: push ebx
        R.push((R.ecx >>> 0)); // 51b499: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b49a: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b49d: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b49f: push ecx
        R.push((R.eax >>> 0)); // 51b4a0: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b4a1: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b4a3: call dword ptr [edx + 0x40]
        R.ecx = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b4a6: movsx ecx, word ptr [ebp + 0x3c]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b4aa: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 51b4ae: sub ecx, 3
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51b4b1: cmp edx, ecx
        if (!R.zf) { pc = 0x51b5bd; continue; } // 51b4b3: jne 0x51b5bd
        pc = 0x51b4b9; continue;
      case 0x51b4b9:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51b4b9: cmp dword ptr [esp + 0x24], -1
        if (R.cLE) { pc = 0x51b5bd; continue; } // 51b4be: jle 0x51b5bd
        pc = 0x51b4c4; continue;
      case 0x51b4c4:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b4c4: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51b4ca: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 51b4ce: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b4d1: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.edx + R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b4d5: mov word ptr [edx + esi], ax
        pc = 0x51b592; continue; // 51b4d9: jmp 0x51b592
      case 0x51b4de:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51b4de: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b4e1: mov eax, dword ptr [ebp + 0xa7]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 51b4e7: mov ecx, dword ptr [eax + ecx*2]
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 51b4ea: mov eax, dword ptr [ebx + 0x1c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51b4ed: cmp ecx, eax
        if (!R.zf) { pc = 0x51b506; continue; } // 51b4ef: jne 0x51b506
        pc = 0x51b4f1; continue;
      case 0x51b4f1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b4f1: mov ax, word ptr [esi + 2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b4f5: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b4f9: mov dword ptr [esp + 0x84], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51b500: mov dword ptr [esp + 0x10], ecx
        pc = 0x51b51a; continue; // 51b504: jmp 0x51b51a
      case 0x51b506:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b506: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b50a: mov cx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 51b50e: mov dword ptr [esp + 0x84], eax
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b515: mov word ptr [esp + 0x10], cx
        pc = 0x51b51a; continue;
      case 0x51b51a:
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b51a: mov ecx, dword ptr [esp + 0x8c]
        R.esi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b521: lea esi, [edi + edi*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 51b524: shl ecx, 2
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 51b527: lea esi, [esi + esi*8]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 51b52a: mov edx, dword ptr [ecx + edx]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 51b52d: shl esi, 1
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 51b52f: sub esi, edi
        R.m.w16(((R.edx + R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b531: mov word ptr [edx + esi + 2], ax
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b536: mov ecx, dword ptr [ebp + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b53c: movsx eax, ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b53f: mov edx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51b542: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51b545: shl eax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51b547: mov dword ptr [esp + 0x20], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b54b: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b54d: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b554: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b555: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b558: push ebx
        R.push((R.ecx >>> 0)); // 51b559: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b55a: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b55d: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b55f: push ecx
        R.push((R.eax >>> 0)); // 51b560: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b561: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b563: call dword ptr [edx + 0x40]
        R.ecx = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b566: movsx ecx, word ptr [ebp + 0x3c]
        R.edx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b56a: movsx edx, word ptr [ebx + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 51b56e: sub ecx, 3
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51b571: cmp edx, ecx
        if (!R.zf) { pc = 0x51b5bd; continue; } // 51b573: jne 0x51b5bd
        pc = 0x51b575; continue;
      case 0x51b575:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51b575: cmp dword ptr [esp + 0x24], -1
        if (R.cLE) { pc = 0x51b5bd; continue; } // 51b57a: jle 0x51b5bd
        pc = 0x51b57c; continue;
      case 0x51b57c:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b57c: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51b582: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 51b586: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b589: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.edx + R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b58d: mov word ptr [edx + esi + 2], ax
        pc = 0x51b592; continue;
      case 0x51b592:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b592: mov ecx, dword ptr [esp + 0x2bc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b599: mov dl, byte ptr [ebp + 0x44]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b59c: movsx edi, ax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b59f: mov eax, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 51b5a2: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b5a3: mov ecx, dword ptr [ebp + 0xa7]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 51b5a9: lea edi, [edi + edi*2]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51b5ac: shl edi, 1
        R.push((R.ebx >>> 0)); // 51b5ae: push ebx
        R.push((R.edx >>> 0)); // 51b5af: push edx
        R.edx = (R.m.u32(((R.ecx + R.edi) | 0) >>> 0)) | 0; // 51b5b0: mov edx, dword ptr [ecx + edi]
        R.push(0xffffffff); // 51b5b3: push -1
        R.push((R.edx >>> 0)); // 51b5b5: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b5b6: mov ecx, ebp
        R.callInd(R.m.u32(((R.eax + 0x40) | 0) >>> 0)); // 51b5b8: call dword ptr [eax + 0x40]
        pc = 0x51b5f7; continue; // 51b5bb: jmp 0x51b5f7
      case 0x51b5bd:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b5bd: movsx eax, word ptr [esp + 0x10]
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 51b5c2: lea edi, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b5c5: mov eax, dword ptr [ebp + 0xa7]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 51b5cb: shl edi, 1
        R.m.w8(((R.eax + R.edi + 0x5) | 0) >>> 0, 0xff); // 51b5cd: mov byte ptr [eax + edi + 5], 0xff
        R.ecx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b5d2: mov ecx, dword ptr [ebp + 0xa7]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b5d8: mov edx, dword ptr [ebp]
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 51b5db: lea eax, [ecx + edi]
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 51b5de: mov ecx, dword ptr [esp + 0x2bc]
        R.push((R.ecx >>> 0)); // 51b5e5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b5e6: mov cl, byte ptr [ebp + 0x44]
        R.push((R.ebx >>> 0)); // 51b5e9: push ebx
        R.push((R.ecx >>> 0)); // 51b5ea: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b5eb: mov cl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b5ee: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 51b5f0: push ecx
        R.push((R.eax >>> 0)); // 51b5f1: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b5f2: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x40) | 0) >>> 0)); // 51b5f4: call dword ptr [edx + 0x40]
        pc = 0x51b5f7; continue;
      case 0x51b5f7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b5f7: mov cx, word ptr [ebx + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 51b5fb: mov edx, dword ptr [esp + 0x84]
        R.push((R.ecx >>> 0)); // 51b602: push ecx
        R.push((R.edx >>> 0)); // 51b603: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b604: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b606: call 0x521b30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b60b: mov ax, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51b60f: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 51b613: push eax
        R.push((R.ecx >>> 0)); // 51b614: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b615: mov ecx, ebp
        R.call(0x521b30, { n: 2, thisEcx: true, calleeClean: true }); // 51b617: call 0x521b30
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b61c: mov eax, dword ptr [ebp + 0xa7]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b622: mov dx, word ptr [ebx + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51b626: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ebx >>> 0)); // 51b62a: push ebx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 51b62b: add edi, eax
        R.push((R.edx >>> 0)); // 51b62d: push edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51b62e: add ecx, eax
        R.push((R.edi >>> 0)); // 51b630: push edi
        R.push((R.ecx >>> 0)); // 51b631: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b632: mov ecx, ebp
        R.call(0x522240, { n: 4, thisEcx: true, calleeClean: true }); // 51b634: call 0x522240
        R.eax = (((R.m.u8(((R.ebp + 0xac) | 0) >>> 0)) << 24 >> 24)) | 0; // 51b639: movsx eax, byte ptr [ebp + 0xac]
        R.ecx = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b640: movsx ecx, word ptr [ebx + 0x34]
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 51b644: lea edx, [eax - 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 51b647: cmp ecx, edx
        if (!R.cL) { pc = 0x51bb88; continue; } // 51b649: jge 0x51bb88
        pc = 0x51b64f; continue;
      case 0x51b64f:
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b64f: mov ecx, dword ptr [esp + 0x8c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51b656: cmp ecx, eax
        if (!R.cL) { pc = 0x51bb88; continue; } // 51b658: jge 0x51bb88
        pc = 0x51b65e; continue;
      case 0x51b65e:
        R.edx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b65e: mov edx, dword ptr [ebp + 0xad]
        R.ebx = (((R.ecx * 4) | 0)) | 0; // 51b664: lea ebx, [ecx*4]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ebx >>> 0)); // 51b66b: mov dword ptr [esp + 0x94], ebx
        R.eax = (R.m.u32(((R.ebx + R.edx) | 0) >>> 0)) | 0; // 51b672: mov eax, dword ptr [ebx + edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b675: mov dl, byte ptr [eax + esi + 0x34]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 51b679: add eax, esi
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 51b67b: cmp dl, 3
        if (R.zf) { pc = 0x51b68a; continue; } // 51b67e: je 0x51b68a
        pc = 0x51b680; continue;
      case 0x51b680:
        R.eax = (0x1) | 0; // 51b680: mov eax, 1
        pc = 0x51bff6; continue; // 51b685: jmp 0x51bff6
      case 0x51b68a:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 51b68a: or edi, 0xffffffff
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 51b68d: cmp word ptr [eax], di
        if (R.zf) { pc = 0x51bb88; continue; } // 51b690: je 0x51bb88
        pc = 0x51b696; continue;
      case 0x51b696:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 51b696: cmp word ptr [eax + 2], di
        if (R.zf) { pc = 0x51bb88; continue; } // 51b69a: je 0x51bb88
        pc = 0x51b6a0; continue;
      case 0x51b6a0:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51b6a0: mov edx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 51b6a4: push edx
        R.push((R.ecx >>> 0)); // 51b6a5: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b6a6: mov ecx, ebp
        R.call(0x51e870, { n: 2, thisEcx: true, calleeClean: true }); // 51b6a8: call 0x51e870
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51b6ad: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51b6b0: test eax, eax
        if (R.zf) { pc = 0x51b6c0; continue; } // 51b6b2: je 0x51b6c0
        pc = 0x51b6b4; continue;
      case 0x51b6b4:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b6b4: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 51b6b6: mov dword ptr [esp + 0x48], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 51b6ba: mov dword ptr [esp + 0x34], ecx
        pc = 0x51b6cc; continue; // 51b6be: jmp 0x51b6cc
      case 0x51b6c0:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 51b6c0: mov dword ptr [esp + 0x34], edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x0); // 51b6c4: mov dword ptr [esp + 0x48], 0
        pc = 0x51b6cc; continue;
      case 0x51b6cc:
        R.edi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b6cc: mov edi, dword ptr [esp + 0x8c]
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51b6d3: mov eax, dword ptr [ebp + 0xa3]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 51b6d9: lea edx, [edi + edi*2]
        R.edi = (((R.edi + R.edx * 4) | 0)) | 0; // 51b6dc: lea edi, [edi + edx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 51b6df: shl edi, 3
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 51b6e2: add eax, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 51b6e4: mov dword ptr [esp + 0x2c], edi
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51b6e8: cmp byte ptr [eax + 0x21], 2
        if (!R.zf) { pc = 0x51b6fd; continue; } // 51b6ec: jne 0x51b6fd
        pc = 0x51b6ee; continue;
      case 0x51b6ee:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b6ee: mov cx, word ptr [eax + 7]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0x3, 16)) & 0xffff) << 0)) | 0; // 51b6f2: add cx, 3
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b6f6: mov word ptr [esp + 0x64], cx
        pc = 0x51b706; continue; // 51b6fb: jmp 0x51b706
      case 0x51b6fd:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b6fd: mov dx, word ptr [eax + 7]
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51b701: mov word ptr [esp + 0x64], dx
        pc = 0x51b706; continue;
      case 0x51b706:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b706: mov cx, word ptr [ebp + 0x3a]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b70a: mov dx, word ptr [ebp + 0x40]
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b70e: mov word ptr [esp + 0x66], cx
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51b713: mov word ptr [esp + 0x60], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b718: mov ax, word ptr [eax + 9]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 51b71c: mov edx, dword ptr [ebp]
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b71f: mov word ptr [esp + 0x68], ax
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 51b724: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 51b728: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 51b729: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x7c) | 0) >>> 0)); // 51b72b: call dword ptr [edx + 0x7c]
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51b72e: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b734: mov dx, word ptr [edi + ecx + 0xb]
        R.eax = (((R.edi + R.ecx) | 0)) | 0; // 51b739: lea eax, [edi + ecx]
        R.m.w16(((R.esp + 0x6a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51b73c: mov word ptr [esp + 0x6a], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b741: mov cx, word ptr [eax + 0xd]
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b745: mov word ptr [esp + 0x6c], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b74a: mov dl, byte ptr [eax + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b74d: mov cl, byte ptr [esp + 0x17]
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xf4ff, 16)); // 51b751: and word ptr [esp + 0x81], 0xf4ff
        R.m.w8(((R.esp + 0x6e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51b75b: mov byte ptr [esp + 0x6e], dl
        R.m.w8(((R.esp + 0x77) | 0) >>> 0, 0xff); // 51b75f: mov byte ptr [esp + 0x77], 0xff
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, 0xff); // 51b764: mov byte ptr [esp + 0x78], 0xff
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51b769: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51b76e: mov byte ptr [esp + 0x80], 0xff
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0xff); // 51b776: mov byte ptr [esp + 0x79], 0xff
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0xff); // 51b77b: mov byte ptr [esp + 0x7a], 0xff
        R.m.w8(((R.esp + 0x7b) | 0) >>> 0, 0xff); // 51b780: mov byte ptr [esp + 0x7b], 0xff
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0xff); // 51b785: mov byte ptr [esp + 0x7c], 0xff
        R.m.w8(((R.esp + 0x7d) | 0) >>> 0, 0xff); // 51b78a: mov byte ptr [esp + 0x7d], 0xff
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, 0xff); // 51b78f: mov byte ptr [esp + 0x7e], 0xff
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 51b794: mov dword ptr [esp + 0x3c], 0xffffffff
        R.m.w8(((R.esp + 0x76) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51b79c: mov byte ptr [esp + 0x76], cl
        R.m.w8(((R.esp + 0x6f) | 0) >>> 0, 0xff); // 51b7a0: mov byte ptr [esp + 0x6f], 0xff
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x1); // 51b7a5: mov byte ptr [esp + 0x74], 1
        R.m.w8(((R.esp + 0x75) | 0) >>> 0, 0x1); // 51b7aa: mov byte ptr [esp + 0x75], 1
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51b7af: cmp byte ptr [eax + 0x21], 2
        if (!R.cL) { pc = 0x51b80e; continue; } // 51b7b3: jge 0x51b80e
        pc = 0x51b7b5; continue;
      case 0x51b7b5:
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 51b7b5: mov edx, dword ptr [esp + 0x6c]
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 51b7b9: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51b7bf: test dx, dx
        if (R.zf) { pc = 0x51b80e; continue; } // 51b7c2: je 0x51b80e
        pc = 0x51b7c4; continue;
      case 0x51b7c4:
        R.ecx = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b7c4: mov ecx, dword ptr [ebp + 0xad]
        R.edi = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b7ca: mov edi, dword ptr [ebp + 0xa7]
        R.edx = (R.m.u32(((R.ebx + R.ecx) | 0) >>> 0)) | 0; // 51b7d0: mov edx, dword ptr [ebx + ecx]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51b7d3: xor ebx, ebx
        R.ecx = (((R.edx + R.esi) | 0)) | 0; // 51b7d5: lea ecx, [edx + esi]
        R.edx = (((R.m.u16(((R.edx + R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b7d8: movsx edx, word ptr [edx + esi + 2]
        R.ecx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b7dd: movsx ecx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51b7e0: lea edx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51b7e3: lea ecx, [ecx + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b7e6: mov cl, byte ptr [edi + ecx*2 + 4]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0), 8); // 51b7ea: cmp cl, byte ptr [edi + edx*2 + 4]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51b7ee: mov edi, dword ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51b7f2: setge bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 51b7f5: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffff800, 32)) | 0; // 51b7f6: and ebx, 0xfffff800
        R.ebx = (R.add((R.ebx >>> 0), 0x1000, 32)) | 0; // 51b7fc: add ebx, 0x1000
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 51b802: mov word ptr [esp + 0x6c], bx
        R.ebx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 51b807: mov ebx, dword ptr [esp + 0x94]
        pc = 0x51b80e; continue;
      case 0x51b80e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b80e: mov cl, byte ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51b811: test cl, cl
        if (R.cLE) { pc = 0x51b825; continue; } // 51b813: jle 0x51b825
        pc = 0x51b815; continue;
      case 0x51b815:
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51b815: cmp byte ptr [eax + 0x21], 2
        if (!R.cL) { pc = 0x51b825; continue; } // 51b819: jge 0x51b825
        pc = 0x51b81b; continue;
      case 0x51b81b:
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x82) | 0) >>> 0) | 0x4, 8)); // 51b81b: or byte ptr [esp + 0x82], 4
        pc = 0x51b82f; continue; // 51b823: jmp 0x51b82f
      case 0x51b825:
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xfbff, 16)); // 51b825: and word ptr [esp + 0x81], 0xfbff
        pc = 0x51b82f; continue;
      case 0x51b82f:
        R.edx = (((R.m.u16(((R.ebp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b82f: movsx edx, word ptr [ebp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 51b833: mov ecx, dword ptr [esp + 0x8c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 51b83a: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 51b83b: cmp ecx, edx
        if (!R.cL) { pc = 0x51b858; continue; } // 51b83d: jge 0x51b858
        pc = 0x51b83f; continue;
      case 0x51b83f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b83f: mov cx, word ptr [eax + 0x6b]
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b843: mov word ptr [esp + 0x5a], cx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51b848: movsx dx, byte ptr [eax + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51b84d: add dx, word ptr [ebp + 0x40]
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51b851: mov word ptr [esp + 0x58], dx
        pc = 0x51b864; continue; // 51b856: jmp 0x51b864
      case 0x51b858:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51b858: xor eax, eax
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b85a: mov word ptr [esp + 0x5a], ax
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51b85f: mov word ptr [esp + 0x58], ax
        pc = 0x51b864; continue;
      case 0x51b864:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b864: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 51b86a: mov ecx, dword ptr [ebx + eax]
        R.eax = (((R.m.u16(((R.ecx + R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b86d: movsx eax, word ptr [ecx + esi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51b871: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b874: mov eax, dword ptr [ebp + 0xa7]
        R.eax = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 51b87a: mov eax, dword ptr [eax + edx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51b87d: test eax, eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 51b87f: mov dword ptr [esp + 0x50], eax
        if (R.zf) { pc = 0x51b88d; continue; } // 51b883: je 0x51b88d
        pc = 0x51b885; continue;
      case 0x51b885:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b885: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 51b887: mov dword ptr [esp + 0x40], ecx
        pc = 0x51b8fe; continue; // 51b88b: jmp 0x51b8fe
      case 0x51b88d:
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51b88d: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51b894: lea eax, [esp + 0xa8]
        R.push((R.edx >>> 0)); // 51b89b: push edx
        R.push((R.eax >>> 0)); // 51b89c: push eax
        R.push(0x0); // 51b89d: push 0
        R.push(0x0); // 51b89f: push 0
        R.push(0x9b55ac); // 51b8a1: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51b8a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51b8ab: add esp, 0x14
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51b8ae: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51b8b5: lea edx, [esp + 0xa8]
        R.push(0x804); // 51b8bc: push 0x804
        R.push((R.ecx >>> 0)); // 51b8c1: push ecx
        R.push((R.edx >>> 0)); // 51b8c2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51b8c3: call 0x90d130
        R.push((R.eax >>> 0)); // 51b8c8: push eax
        R.push(0x9870e8); // 51b8c9: push 0x9870e8
        R.push(0xae24d0); // 51b8ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51b8d3: call 0x944c9f
        R.push(0x0); // 51b8d8: push 0
        R.push(0xae24d0); // 51b8da: push 0xae24d0
        R.push(0x9870e0); // 51b8df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51b8e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51b8e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51b8ec: mov dword ptr [0xb67a34], 0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0xffffffff); // 51b8f6: mov dword ptr [esp + 0x40], 0xffffffff
        pc = 0x51b8fe; continue;
      case 0x51b8fe:
        R.eax = (R.m.u32(((R.ebp + 0xad) | 0) >>> 0)) | 0; // 51b8fe: mov eax, dword ptr [ebp + 0xad]
        R.ecx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 51b904: mov ecx, dword ptr [ebx + eax]
        R.eax = (((R.m.u16(((R.ecx + R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51b907: movsx eax, word ptr [ecx + esi + 2]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51b90c: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 51b90f: mov eax, dword ptr [ebp + 0xa7]
        R.eax = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 51b915: mov eax, dword ptr [eax + edx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51b918: test eax, eax
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 51b91a: mov dword ptr [esp + 0x54], eax
        if (R.zf) { pc = 0x51b928; continue; } // 51b91e: je 0x51b928
        pc = 0x51b920; continue;
      case 0x51b920:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51b920: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 51b922: mov dword ptr [esp + 0x44], ecx
        pc = 0x51b999; continue; // 51b926: jmp 0x51b999
      case 0x51b928:
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51b928: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51b92f: lea eax, [esp + 0xa8]
        R.push((R.edx >>> 0)); // 51b936: push edx
        R.push((R.eax >>> 0)); // 51b937: push eax
        R.push(0x0); // 51b938: push 0
        R.push(0x0); // 51b93a: push 0
        R.push(0x9b55ac); // 51b93c: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51b941: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51b946: add esp, 0x14
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 51b949: lea ecx, [esp + 0x1a8]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51b950: lea edx, [esp + 0xa8]
        R.push(0x80f); // 51b957: push 0x80f
        R.push((R.ecx >>> 0)); // 51b95c: push ecx
        R.push((R.edx >>> 0)); // 51b95d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51b95e: call 0x90d130
        R.push((R.eax >>> 0)); // 51b963: push eax
        R.push(0x9870e8); // 51b964: push 0x9870e8
        R.push(0xae24d0); // 51b969: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51b96e: call 0x944c9f
        R.push(0x0); // 51b973: push 0
        R.push(0xae24d0); // 51b975: push 0xae24d0
        R.push(0x9870e0); // 51b97a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51b97f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51b984: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51b987: mov dword ptr [0xb67a34], 0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 51b991: mov dword ptr [esp + 0x44], 0xffffffff
        pc = 0x51b999; continue;
      case 0x51b999:
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 51b999: lea eax, [esp + 0xa0]
        R.push(0x2); // 51b9a0: push 2
        R.push((R.eax >>> 0)); // 51b9a2: push eax
        R.ecx = (0xae2c90) | 0; // 51b9a3: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51b9a8: call 0x54c5b0
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51b9ad: mov ecx, dword ptr [ebp + 0xa3]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b9b3: mov si, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x2b0) | 0) >>> 0, 0x4); // 51b9b7: mov dword ptr [esp + 0x2b0], 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51b9c2: mov bl, byte ptr [edi + ecx + 5]
        R.eax = (((R.edi + R.ecx) | 0)) | 0; // 51b9c6: lea eax, [edi + ecx]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51b9c9: movsx edx, bl
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51b9cc: movsx ecx, si
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51b9cf: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0xa2) | 0) >>> 0)) | 0; // 51b9d1: mov ecx, dword ptr [esp + 0xa2]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 51b9d8: and ecx, 0xffff
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51b9de: cmp edx, ecx
        if (R.cL) { pc = 0x51ba0f; continue; } // 51b9e0: jl 0x51ba0f
        pc = 0x51b9e2; continue;
      case 0x51b9e2:
        if (!R.zf) { pc = 0x51b9f2; continue; } // 51b9e2: jne 0x51b9f2
        pc = 0x51b9e4; continue;
      case 0x51b9e4:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b9e4: mov dx, word ptr [esp + 0xa0]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x3) | 0) >>> 0), 16); // 51b9ec: cmp dx, word ptr [eax + 3]
        if (!R.cL) { pc = 0x51ba0f; continue; } // 51b9f0: jge 0x51ba0f
        pc = 0x51b9f2; continue;
      case 0x51b9f2:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51b9f2: movsx cx, bl
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 51b9f6: add ecx, esi
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51b9f8: mov word ptr [esp + 0x5c], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51b9fd: mov dx, word ptr [eax + 3]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ba01: mov word ptr [esp + 0x5e], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ba06: mov cl, byte ptr [eax + 6]
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51ba09: mov byte ptr [esp + 0x73], cl
        pc = 0x51ba2e; continue; // 51ba0d: jmp 0x51ba2e
      case 0x51ba0f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ba0f: mov dx, word ptr [0xae2c92]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ba16: mov cx, word ptr [0xae2c90]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ba1d: mov word ptr [esp + 0x5c], dx
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ba22: mov word ptr [esp + 0x5e], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ba27: mov dl, byte ptr [eax + 6]
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51ba2a: mov byte ptr [esp + 0x73], dl
        pc = 0x51ba2e; continue;
      case 0x51ba2e:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 51ba2e: mov ecx, dword ptr [ebp + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x13) | 0) >>> 0)) | 0; // 51ba31: mov eax, dword ptr [eax + 0x13]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 51ba34: lea edx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 51ba38: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 51ba39: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.edx >>> 0)); // 51ba3f: push edx
        R.push((R.eax >>> 0)); // 51ba40: push eax
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 51ba41: call 0x85c260
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51ba46: mov ecx, dword ptr [ebp + 0xa3]
        R.eax = (((R.m.u8(((R.edi + R.ecx + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 51ba4c: movsx eax, byte ptr [edi + ecx + 5]
        R.edx = (((R.edi + R.ecx) | 0)) | 0; // 51ba51: lea edx, [edi + ecx]
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 51ba54: movsx ecx, word ptr [ebp + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51ba58: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0xa2) | 0) >>> 0)) | 0; // 51ba5a: mov eax, dword ptr [esp + 0xa2]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 51ba61: and eax, 0xffff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51ba66: cmp ecx, eax
        if (R.cL) { pc = 0x51ba7a; continue; } // 51ba68: jl 0x51ba7a
        pc = 0x51ba6a; continue;
      case 0x51ba6a:
        if (!R.zf) { pc = 0x51ba8a; continue; } // 51ba6a: jne 0x51ba8a
        pc = 0x51ba6c; continue;
      case 0x51ba6c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ba6c: mov ax, word ptr [esp + 0xa0]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x3) | 0) >>> 0), 16); // 51ba74: cmp ax, word ptr [edx + 3]
        if (R.cL) { pc = 0x51ba8a; continue; } // 51ba78: jl 0x51ba8a
        pc = 0x51ba7a; continue;
      case 0x51ba7a:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 51ba7a: lea ecx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 51ba7e: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51ba7f: mov ecx, dword ptr [0xae2a58]
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 51ba85: call 0x5ab510
        pc = 0x51ba8a; continue;
      case 0x51ba8a:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51ba8a: mov eax, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51ba8e: mov ecx, dword ptr [esp + 0x5e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ba92: mov bl, byte ptr [esp + 0x17]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51ba96: mov esi, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51ba9c: mov edx, dword ptr [0xae2c94]
        R.push((R.eax >>> 0)); // 51baa2: push eax
        R.push((R.ecx >>> 0)); // 51baa3: push ecx
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 51baa4: lea ecx, [esp + 0x9c]
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51baab: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51bab0: mov byte ptr [esp + 0x80], 0xff
        R.m.w8(((R.esp + 0x81) | 0) >>> 0, 0xff); // 51bab8: mov byte ptr [esp + 0x81], 0xff
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, 0xff); // 51bac0: mov byte ptr [esp + 0x82], 0xff
        R.m.w8(((R.esp + 0x83) | 0) >>> 0, 0xff); // 51bac8: mov byte ptr [esp + 0x83], 0xff
        R.m.w8(((R.esp + 0x84) | 0) >>> 0, 0xff); // 51bad0: mov byte ptr [esp + 0x84], 0xff
        R.m.w8(((R.esp + 0x85) | 0) >>> 0, 0xff); // 51bad8: mov byte ptr [esp + 0x85], 0xff
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, 0xff); // 51bae0: mov byte ptr [esp + 0x86], 0xff
        R.m.w8(((R.esp + 0x87) | 0) >>> 0, 0xff); // 51bae8: mov byte ptr [esp + 0x87], 0xff
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0xff); // 51baf0: mov byte ptr [esp + 0x88], 0xff
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51baf8: mov byte ptr [esp + 0x7e], bl
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0x0); // 51bafc: mov byte ptr [esp + 0x79], 0
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0x0); // 51bb01: mov byte ptr [esp + 0x7a], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 51bb06: mov dword ptr [esp + 0x34], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 51bb0a: mov dword ptr [esp + 0x38], edx
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51bb0e: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bb13: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bb17: mov dx, word ptr [esp + 0x2e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51bb1c: cmp dx, cx
        if (!R.cf) { pc = 0x51bb28; continue; } // 51bb1f: jae 0x51bb28
        pc = 0x51bb21; continue;
      case 0x51bb21:
        R.eax = (0x1) | 0; // 51bb21: mov eax, 1
        pc = 0x51bb38; continue; // 51bb26: jmp 0x51bb38
      case 0x51bb28:
        if (R.cBE) { pc = 0x51bb2e; continue; } // 51bb28: jbe 0x51bb2e
        pc = 0x51bb2a; continue;
      case 0x51bb2a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51bb2a: xor eax, eax
        pc = 0x51bb38; continue; // 51bb2c: jmp 0x51bb38
      case 0x51bb2e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51bb2e: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51bb30: cmp si, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51bb33: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 51bb36: mov eax, edx
        pc = 0x51bb38; continue;
      case 0x51bb38:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51bb38: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 51bb3a: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51bb3d: test al, al
        if (R.zf) { pc = 0x51bb66; continue; } // 51bb3f: je 0x51bb66
        pc = 0x51bb41; continue;
      case 0x51bb41:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 51bb41: lea eax, [esp + 0x2c]
        R.push(0x1); // 51bb45: push 1
        R.push((R.eax >>> 0)); // 51bb47: push eax
        R.ecx = (0xae2c90) | 0; // 51bb48: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51bb4d: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bb52: mov cx, word ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bb57: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51bb5c: mov word ptr [esp + 0x5e], cx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51bb61: mov word ptr [esp + 0x5c], dx
        pc = 0x51bb66; continue;
      case 0x51bb66:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51bb66: mov ecx, dword ptr [0xae2a58]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 51bb6c: lea eax, [esp + 0x34]
        R.push(0x1); // 51bb70: push 1
        R.push((R.eax >>> 0)); // 51bb72: push eax
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51bb73: call 0x5aa680
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51bb78: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51bb7e: mov edx, dword ptr [esp + 0x18]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 51bb82: cmp dword ptr [ecx + edx*4], 0
        if (!R.zf) { pc = 0x51bb92; continue; } // 51bb86: jne 0x51bb92
        pc = 0x51bb88; continue;
      case 0x51bb88:
        R.eax = (0x1) | 0; // 51bb88: mov eax, 1
        pc = 0x51bff6; continue; // 51bb8d: jmp 0x51bff6
      case 0x51bb92:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51bb92: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51bb96: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51bb9c: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51bb9d: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51bba2: test eax, eax
        if (!R.zf) { pc = 0x51bbbe; continue; } // 51bba4: jne 0x51bbbe
        pc = 0x51bba6; continue;
      case 0x51bba6:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51bba6: mov ecx, dword ptr [esp + 0x54]
        R.push((R.ecx >>> 0)); // 51bbaa: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51bbab: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51bbb1: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51bbb6: test eax, eax
        if (R.zf) { pc = 0x51bd08; continue; } // 51bbb8: je 0x51bd08
        pc = 0x51bbbe; continue;
      case 0x51bbbe:
        R.push(0x0); // 51bbbe: push 0
        R.push(0x14); // 51bbc0: push 0x14
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 51bbc2: lea ecx, [esp + 0xb0]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 51bbc9: call 0x77bbe0
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 51bbce: mov edx, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bbd1: lea ecx, [esp + 0xa8]
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x5); // 51bbd8: mov byte ptr [esp + 0x2b0], 5
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51bbe0: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 51bbe2: push eax
        R.push(0x0); // 51bbe3: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bbe5: call 0x785790
        R.ecx = (((R.m.u16(((R.ebp + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51bbea: movsx ecx, word ptr [ebp + 0x3a]
        R.push((R.ecx >>> 0)); // 51bbee: push ecx
        R.push(0x1); // 51bbef: push 1
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 51bbf1: lea ecx, [esp + 0xb0]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bbf8: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51bbfd: mov edx, dword ptr [ebp + 0xa3]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bc03: lea ecx, [esp + 0xa8]
        R.eax = (((R.m.u16(((R.edi + R.edx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 51bc0a: movsx eax, word ptr [edi + edx + 7]
        R.push((R.eax >>> 0)); // 51bc0f: push eax
        R.push(0x2); // 51bc10: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc12: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51bc17: mov ecx, dword ptr [ebp + 0xa3]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51bc1d: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51bc1f: mov al, byte ptr [edi + ecx + 0x21]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bc23: lea ecx, [esp + 0xa8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 51bc2a: cmp al, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 51bc2c: sete dl
        R.push((R.edx >>> 0)); // 51bc2f: push edx
        R.push(0x5); // 51bc30: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc32: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 51bc37: mov eax, dword ptr [esp + 0x38]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bc3b: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 51bc42: push eax
        R.push(0x6); // 51bc43: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc45: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51bc4a: mov ecx, dword ptr [esp + 0x5e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 51bc4e: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 51bc54: push ecx
        R.push(0x7); // 51bc55: push 7
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 51bc57: lea ecx, [esp + 0xb0]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc5e: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51bc63: mov edx, dword ptr [esp + 0x5c]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bc67: lea ecx, [esp + 0xa8]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 51bc6e: and edx, 0xffff
        R.push((R.edx >>> 0)); // 51bc74: push edx
        R.push(0x8); // 51bc75: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc77: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51bc7c: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51bc80: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 51bc86: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 51bc87: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51bc8c: test eax, eax
        if (R.zf) { pc = 0x51bcaa; continue; } // 51bc8e: je 0x51bcaa
        pc = 0x51bc90; continue;
      case 0x51bc90:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51bc90: mov ecx, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 51bc94: push ecx
        R.push(0x3); // 51bc95: push 3
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 51bc97: lea ecx, [esp + 0xb0]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bc9e: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51bca3: mov edx, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 51bca7: push edx
        pc = 0x51bcc2; continue; // 51bca8: jmp 0x51bcc2
      case 0x51bcaa:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51bcaa: mov eax, dword ptr [esp + 0x44]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bcae: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 51bcb5: push eax
        R.push(0x3); // 51bcb6: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bcb8: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51bcbd: mov ecx, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 51bcc1: push ecx
        pc = 0x51bcc2; continue;
      case 0x51bcc2:
        R.push(0x4); // 51bcc2: push 4
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 51bcc4: lea ecx, [esp + 0xb0]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51bccb: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51bcd0: mov edx, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51bcd4: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51bcda: lea eax, [esp + 0xa8]
        R.push((R.edx >>> 0)); // 51bce1: push edx
        R.push((R.eax >>> 0)); // 51bce2: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51bce3: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51bce8: mov ecx, dword ptr [esp + 0x54]
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 51bcec: lea edx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 51bcf3: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51bcf4: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 51bcfa: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 51bcfb: call 0x7861e0
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x4); // 51bd00: mov byte ptr [esp + 0x2b0], 4
        pc = 0x51bd08; continue;
      case 0x51bd08:
        R.eax = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51bd08: mov eax, dword ptr [ebp + 0xa3]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 51bd0e: add eax, edi
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 51bd10: cmp byte ptr [eax + 0x21], 2
        if (!R.zf) { pc = 0x51bb88; continue; } // 51bd14: jne 0x51bb88
        pc = 0x51bd1a; continue;
      case 0x51bd1a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51bd1a: mov cl, byte ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51bd1d: test cl, cl
        if (R.cLE) { pc = 0x51bd2b; continue; } // 51bd1f: jle 0x51bd2b
        pc = 0x51bd21; continue;
      case 0x51bd21:
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x82) | 0) >>> 0) | 0x4, 8)); // 51bd21: or byte ptr [esp + 0x82], 4
        pc = 0x51bd35; continue; // 51bd29: jmp 0x51bd35
      case 0x51bd2b:
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xfbff, 16)); // 51bd2b: and word ptr [esp + 0x81], 0xfbff
        pc = 0x51bd35; continue;
      case 0x51bd35:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bd35: mov cx, word ptr [eax + 7]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51bd39: mov edx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51bd3d: mov eax, dword ptr [esp + 0x5e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0x4, 16)) & 0xffff) << 0)) | 0; // 51bd41: add cx, 4
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51bd45: mov word ptr [esp + 0x64], cx
        R.push((R.edx >>> 0)); // 51bd4a: push edx
        R.push((R.eax >>> 0)); // 51bd4b: push eax
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51bd4c: lea ecx, [esp + 0x8c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51bd53: call 0x549ef0
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51bd58: mov ecx, dword ptr [ebp + 0xa3]
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x6); // 51bd5e: mov byte ptr [esp + 0x2b0], 6
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + R.ecx + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51bd66: movsx dx, byte ptr [edi + ecx + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51bd6c: add dx, word ptr [ebp + 0x40]
        R.eax = (((R.edi + R.ecx) | 0)) | 0; // 51bd70: lea eax, [edi + ecx]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51bd73: lea ecx, [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bd77: mov ax, word ptr [eax + 3]
        R.push((R.edx >>> 0)); // 51bd7b: push edx
        R.push((R.eax >>> 0)); // 51bd7c: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51bd7d: call 0x549ef0
        R.ecx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51bd82: mov ecx, dword ptr [ebp + 0xa3]
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x7); // 51bd88: mov byte ptr [esp + 0x2b0], 7
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.edi + R.ecx + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bd90: movzx dx, byte ptr [edi + ecx + 0x22]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 51bd96: lea ecx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 51bd9a: push edx
        R.push((R.ecx >>> 0)); // 51bd9b: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 51bd9c: mov ecx, eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51bd9e: call 0x54c5b0
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 51bda3: lea edx, [esp + 0x24]
        R.push(0x3); // 51bda7: push 3
        R.push((R.edx >>> 0)); // 51bda9: push edx
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 51bdaa: lea ecx, [esp + 0x8c]
        R.m.w8(((R.esp + 0x2b8) | 0) >>> 0, 0x9); // 51bdb1: mov byte ptr [esp + 0x2b8], 9
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51bdb9: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bdbe: mov ax, word ptr [esp + 0x2e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bdc3: mov cx, word ptr [esp + 0x26]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51bdc8: mov esi, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51bdcc: cmp ax, cx
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0xa); // 51bdcf: mov byte ptr [esp + 0x2b0], 0xa
        if (R.cf) { pc = 0x51bdec; continue; } // 51bdd7: jb 0x51bdec
        pc = 0x51bdd9; continue;
      case 0x51bdd9:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51bdd9: cmp ax, cx
        if (!R.cBE) { pc = 0x51be08; continue; } // 51bddc: ja 0x51be08
        pc = 0x51bdde; continue;
      case 0x51bdde:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51bdde: xor edx, edx
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 51bde0: cmp word ptr [esp + 0x2c], si
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51bde5: setl dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51bde8: test edx, edx
        if (R.zf) { pc = 0x51be08; continue; } // 51bdea: je 0x51be08
        pc = 0x51bdec; continue;
      case 0x51bdec:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 51bdec: lea eax, [esp + 0x34]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51bdf0: mov word ptr [esp + 0x5c], cx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51bdf5: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 51bdfb: push eax
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 51bdfc: mov word ptr [esp + 0x62], si
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 51be01: call 0x5ab510
        pc = 0x51be17; continue; // 51be06: jmp 0x51be17
      case 0x51be08:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51be08: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51be0d: mov word ptr [esp + 0x5c], ax
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51be12: mov word ptr [esp + 0x5e], cx
        pc = 0x51be17; continue;
      case 0x51be17:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51be17: mov edx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51be1b: mov eax, dword ptr [esp + 0x5e]
        R.push((R.edx >>> 0)); // 51be1f: push edx
        R.push((R.eax >>> 0)); // 51be20: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51be21: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51be25: call 0x549ef0
        R.ecx = ((R.eax >>> 0)) | 0; // 51be2a: mov ecx, eax
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0xb); // 51be2c: mov byte ptr [esp + 0x2b0], 0xb
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 51be34: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 51be39: cmp ax, 5
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0xa); // 51be3d: mov byte ptr [esp + 0x2b0], 0xa
        if (R.zf) { pc = 0x51be52; continue; } // 51be45: je 0x51be52
        pc = 0x51be47; continue;
      case 0x51be47:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 51be47: cmp ax, 6
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x2); // 51be4b: mov byte ptr [esp + 0x73], 2
        if (!R.zf) { pc = 0x51be57; continue; } // 51be50: jne 0x51be57
        pc = 0x51be52; continue;
      case 0x51be52:
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0x1); // 51be52: mov byte ptr [esp + 0x73], 1
        pc = 0x51be57; continue;
      case 0x51be57:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 51be57: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 51be5b: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 51be5f: mov edx, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 51be63: mov dword ptr [esp + 0x54], eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51be67: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 51be6b: mov dword ptr [esp + 0x40], edx
        R.edx = (R.m.u32(((R.ebp + 0xa3) | 0) >>> 0)) | 0; // 51be6f: mov edx, dword ptr [ebp + 0xa3]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 51be75: mov dword ptr [esp + 0x44], eax
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 51be79: mov eax, dword ptr [ebp + 0x24]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 51be7c: mov dword ptr [esp + 0x50], ecx
        R.push((R.eax >>> 0)); // 51be80: push eax
        R.eax = (R.m.u32(((R.edi + R.edx + 0x13) | 0) >>> 0)) | 0; // 51be81: mov eax, dword ptr [edi + edx + 0x13]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 51be85: lea ecx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 51be89: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 51be8a: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.eax >>> 0)); // 51be90: push eax
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 51be91: call 0x85c260
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 51be96: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 51be9c: mov edx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x5e) | 0) >>> 0)) | 0; // 51bea0: mov eax, dword ptr [esp + 0x5e]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 51bea4: mov esi, dword ptr [0xae2c90]
        R.m.w16(((R.esp + 0x81) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x81) | 0) >>> 0) & 0xf4ff, 16)); // 51beaa: and word ptr [esp + 0x81], 0xf4ff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51beb4: mov dword ptr [esp + 0x1c], ecx
        R.push((R.edx >>> 0)); // 51beb8: push edx
        R.push((R.eax >>> 0)); // 51beb9: push eax
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 51beba: lea ecx, [esp + 0x9c]
        R.m.w8(((R.esp + 0x7f) | 0) >>> 0, 0xff); // 51bec1: mov byte ptr [esp + 0x7f], 0xff
        R.m.w8(((R.esp + 0x80) | 0) >>> 0, 0xff); // 51bec6: mov byte ptr [esp + 0x80], 0xff
        R.m.w8(((R.esp + 0x81) | 0) >>> 0, 0xff); // 51bece: mov byte ptr [esp + 0x81], 0xff
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, 0xff); // 51bed6: mov byte ptr [esp + 0x82], 0xff
        R.m.w8(((R.esp + 0x83) | 0) >>> 0, 0xff); // 51bede: mov byte ptr [esp + 0x83], 0xff
        R.m.w8(((R.esp + 0x84) | 0) >>> 0, 0xff); // 51bee6: mov byte ptr [esp + 0x84], 0xff
        R.m.w8(((R.esp + 0x85) | 0) >>> 0, 0xff); // 51beee: mov byte ptr [esp + 0x85], 0xff
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, 0xff); // 51bef6: mov byte ptr [esp + 0x86], 0xff
        R.m.w8(((R.esp + 0x87) | 0) >>> 0, 0xff); // 51befe: mov byte ptr [esp + 0x87], 0xff
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0xff); // 51bf06: mov byte ptr [esp + 0x88], 0xff
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51bf0e: mov byte ptr [esp + 0x7e], bl
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0x0); // 51bf12: mov byte ptr [esp + 0x79], 0
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0x0); // 51bf17: mov byte ptr [esp + 0x7a], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 51bf1c: mov dword ptr [esp + 0x20], esi
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51bf20: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bf25: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bf29: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51bf2e: cmp dx, cx
        if (R.cf) { pc = 0x51bf71; continue; } // 51bf31: jb 0x51bf71
        pc = 0x51bf33; continue;
      case 0x51bf33:
        if (!R.cBE) { pc = 0x51bf43; continue; } // 51bf33: ja 0x51bf43
        pc = 0x51bf35; continue;
      case 0x51bf35:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51bf35: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 51bf37: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51bf3a: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 51bf3d: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51bf3f: test eax, eax
        if (!R.zf) { pc = 0x51bf71; continue; } // 51bf41: jne 0x51bf71
        pc = 0x51bf43; continue;
      case 0x51bf43:
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 51bf43: lea edx, [esp + 0x8c]
        R.push(0x1); // 51bf4a: push 1
        R.push((R.edx >>> 0)); // 51bf4c: push edx
        R.ecx = (0xae2c90) | 0; // 51bf4d: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51bf52: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bf57: mov ax, word ptr [esp + 0x8c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51bf5f: mov cx, word ptr [esp + 0x8e]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51bf67: mov word ptr [esp + 0x5e], ax
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51bf6c: mov word ptr [esp + 0x5c], cx
        pc = 0x51bf71; continue;
      case 0x51bf71:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 51bf71: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 51bf77: lea edx, [esp + 0x34]
        R.push(0x1); // 51bf7b: push 1
        R.push((R.edx >>> 0)); // 51bf7d: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 51bf7e: call 0x5aa680
        R.eax = (0x1) | 0; // 51bf83: mov eax, 1
        pc = 0x51bff6; continue; // 51bf88: jmp 0x51bff6
      case 0x51bf8a:
        R.eax = (((R.esp + 0x1a8) | 0)) | 0; // 51bf8a: lea eax, [esp + 0x1a8]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 51bf91: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 51bf98: push eax
        R.push((R.ecx >>> 0)); // 51bf99: push ecx
        R.push(0x0); // 51bf9a: push 0
        R.push(0x0); // 51bf9c: push 0
        R.push(0x9b55ac); // 51bf9e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51bfa3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51bfa8: add esp, 0x14
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 51bfab: lea edx, [esp + 0x1a8]
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 51bfb2: lea eax, [esp + 0xa8]
        R.push(0x78c); // 51bfb9: push 0x78c
        R.push((R.edx >>> 0)); // 51bfbe: push edx
        pc = 0x51bfbf; continue;
      case 0x51bfbf:
        R.push((R.eax >>> 0)); // 51bfbf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51bfc0: call 0x90d130
        R.push((R.eax >>> 0)); // 51bfc5: push eax
        R.push(0x9870e8); // 51bfc6: push 0x9870e8
        R.push(0xae24d0); // 51bfcb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51bfd0: call 0x944c9f
        R.push(0x0); // 51bfd5: push 0
        R.push(0xae24d0); // 51bfd7: push 0xae24d0
        R.push(0x9870e0); // 51bfdc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51bfe1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51bfe6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51bfe9: mov dword ptr [0xb67a34], 0
        pc = 0x51bff3; continue;
      case 0x51bff3:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 51bff3: or eax, 0xffffffff
        pc = 0x51bff6; continue;
      case 0x51bff6:
        R.ecx = (R.m.u32(((R.esp + 0x2a8) | 0) >>> 0)) | 0; // 51bff6: mov ecx, dword ptr [esp + 0x2a8]
        R.edi = (R.pop()) | 0; // 51bffd: pop edi
        R.esi = (R.pop()) | 0; // 51bffe: pop esi
        R.ebp = (R.pop()) | 0; // 51bfff: pop ebp
        R.ebx = (R.pop()) | 0; // 51c000: pop ebx
        /* fs */ // 51c001: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2a4, 32)) | 0; // 51c008: add esp, 0x2a4
        return R.ret(2); // 51c00e: ret 8
      default: throw new Error(`f_51a150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
