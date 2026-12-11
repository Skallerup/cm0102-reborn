// 0x7771c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5409b0=1, 549ef0=2tc, 54a110=0t, 54c8e0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7771c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7771c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7771c0:
        R.push(0xffffffff); // 7771c0: push -1
        R.push(0x95df6b); // 7771c2: push 0x95df6b
        R.eax = (0) | 0; // 7771c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7771cd: push eax
        /* fs */ // 7771ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 7771d5: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 7771db: push ebx
        R.push((R.ebp >>> 0)); // 7771dc: push ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 7771dd: mov dword ptr [esp + 0x20], ecx
        R.push((R.esi >>> 0)); // 7771e1: push esi
        R.push((R.edi >>> 0)); // 7771e2: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7771e3: lea ecx, [esp + 0x14]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7771e7: xor esi, esi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 7771e9: mov byte ptr [esp + 0x12], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7771ee: call 0x54a110
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7771f3: mov eax, dword ptr [0xae2350]
        R.ebp = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 7771f8: mov ebp, dword ptr [esp + 0x244]
        R.ebx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7771ff: mov ebx, dword ptr [0xae235c]
        R.push(0x778ef0); // 777205: push 0x778ef0
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 77720a: lea ecx, [eax + eax]
        R.push(0x4); // 77720d: push 4
        R.edx = (((R.ebp + 0xd7) | 0)) | 0; // 77720f: lea edx, [ebp + 0xd7]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 777215: sub ebx, ecx
        R.push(0x32); // 777217: push 0x32
        R.push((R.edx >>> 0)); // 777219: push edx
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, (R.esi >>> 0)); // 77721a: mov dword ptr [esp + 0x24c], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 777221: mov dword ptr [esp + 0x34], ebx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 777225: call 0x945333
        R.eax = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 77722a: mov eax, dword ptr [esp + 0x25c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 777231: add esp, 0x10
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 777234: cmp eax, esi
        if (R.zf) { pc = 0x77748b; continue; } // 777236: je 0x77748b
        pc = 0x77723c; continue;
      case 0x77723c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77723c: mov cx, word ptr [eax + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777240: mov dx, word ptr [eax + 0x2a]
        R.push((R.ecx >>> 0)); // 777244: push ecx
        R.push((R.edx >>> 0)); // 777245: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 777246: lea ecx, [esp + 0x24]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 77724a: call 0x549ef0
        R.push((R.eax >>> 0)); // 77724f: push eax
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 777250: lea eax, [esp + 0x30]
        R.push((R.eax >>> 0)); // 777254: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 777255: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 777259: call 0x417c10
        R.push((R.ebp >>> 0)); // 77725e: push ebp
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 77725f: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 777264: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777267: test eax, eax
        if (!R.zf) { pc = 0x777274; continue; } // 777269: jne 0x777274
        pc = 0x77726b; continue;
      case 0x77726b:
        R.sub(R.m.u32(((R.esp + 0x248) | 0) >>> 0), (R.esi >>> 0), 32); // 77726b: cmp dword ptr [esp + 0x248], esi
        if (R.zf) { pc = 0x777293; continue; } // 777272: je 0x777293
        pc = 0x777274; continue;
      case 0x777274:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 777274: lea ecx, [esp + 0x2c]
        R.push(0x1); // 777278: push 1
        R.push((R.ecx >>> 0)); // 77727a: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77727b: lea ecx, [esp + 0x1c]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 77727f: call 0x54c8e0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 777284: lea edx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 777288: push eax
        R.push((R.edx >>> 0)); // 777289: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77728a: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 77728e: call 0x417c10
        pc = 0x777293; continue;
      case 0x777293:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777293: xor al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 777295: mov byte ptr [esp + 0x13], al
        pc = 0x777299; continue;
      case 0x777299:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777299: movsx ecx, al
        R.edi = (R.m.u32(((R.ebp + R.ecx * 4 + 0xd7) | 0) >>> 0)) | 0; // 77729c: mov edi, dword ptr [ebp + ecx*4 + 0xd7]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7772a3: test edi, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7772a5: mov dword ptr [esp + 0x1c], edi
        if (R.zf) { pc = 0x777418; continue; } // 7772a9: je 0x777418
        pc = 0x7772af; continue;
      case 0x7772af:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7772af: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7772b1: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7772b7: cmp edx, ecx
        if (!R.cL) { pc = 0x777418; continue; } // 7772b9: jge 0x777418
        pc = 0x7772bf; continue;
      case 0x7772bf:
        R.ecx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 7772bf: mov ecx, dword ptr [esp + 0x248]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7772c6: test ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7772c8: mov cl, byte ptr [edi + 0x5e]
        if (!R.zf) { pc = 0x7772d8; continue; } // 7772cb: jne 0x7772d8
        pc = 0x7772cd; continue;
      case 0x7772cd:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 7772cd: test cl, 8
        if (!R.zf) { pc = 0x777418; continue; } // 7772d0: jne 0x777418
        pc = 0x7772d6; continue;
      case 0x7772d6:
        pc = 0x7772e1; continue; // 7772d6: jmp 0x7772e1
      case 0x7772d8:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 7772d8: test cl, 4
        if (!R.zf) { pc = 0x777418; continue; } // 7772db: jne 0x777418
        pc = 0x7772e1; continue;
      case 0x7772e1:
        R.sub(R.m.u32(((R.edi + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 7772e1: cmp dword ptr [edi + 0x39], esi
        if (!R.zf) { pc = 0x7772f7; continue; } // 7772e4: jne 0x7772f7
        pc = 0x7772e6; continue;
      case 0x7772e6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7772e6: test esi, esi
        if (R.zf) { pc = 0x777401; continue; } // 7772e8: je 0x777401
        pc = 0x7772ee; continue;
      case 0x7772ee:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 7772ee: inc byte ptr [esp + 0x12]
        pc = 0x777418; continue; // 7772f2: jmp 0x777418
      case 0x7772f7:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7772f7: test esi, esi
        if (R.zf) { pc = 0x777401; continue; } // 7772f9: je 0x777401
        pc = 0x7772ff; continue;
      case 0x7772ff:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7772ff: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 777301: cmp eax, ebx
        if (!R.cL) { pc = 0x777401; continue; } // 777303: jge 0x777401
        pc = 0x777309; continue;
      case 0x777309:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777309: test eax, eax
        if (R.cL) { pc = 0x777401; continue; } // 77730b: jl 0x777401
        pc = 0x777311; continue;
      case 0x777311:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 777311: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 777314: test ecx, ecx
        if (R.zf) { pc = 0x777401; continue; } // 777316: je 0x777401
        pc = 0x77731c; continue;
      case 0x77731c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77731c: mov dl, byte ptr [ecx + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 777322: test dl, dl
        if (R.zf) { pc = 0x777401; continue; } // 777324: je 0x777401
        pc = 0x77732a; continue;
      case 0x77732a:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 77732a: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 77732c: mov edx, dword ptr [0x9cf260]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 777332: cmp ecx, edx
        if (R.zf) { pc = 0x777401; continue; } // 777334: je 0x777401
        pc = 0x77733a; continue;
      case 0x77733a:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 77733a: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 77733d: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 777341: mov ecx, dword ptr [eax + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777344: mov bl, byte ptr [ecx + edx*2 + 5]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 777348: lea esi, [ecx + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77734b: xor cl, cl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 77734d: test bl, bl
        if (R.cLE) { pc = 0x777392; continue; } // 77734f: jle 0x777392
        pc = 0x777351; continue;
      case 0x777351:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 777351: mov edx, dword ptr [esi]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777353: mov di, word ptr [esp + 0x16]
        pc = 0x777358; continue;
      case 0x777358:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777358: movsx eax, cl
        R.ebp = (((R.edx + R.eax * 8) | 0)) | 0; // 77735b: lea ebp, [edx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 77735e: add eax, ebp
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 777360: cmp di, word ptr [eax + 2]
        if (!R.zf) { pc = 0x777370; continue; } // 777364: jne 0x777370
        pc = 0x777366; continue;
      case 0x777366:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777366: mov bp, word ptr [esp + 0x14]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 77736b: cmp bp, word ptr [eax]
        if (R.zf) { pc = 0x777378; continue; } // 77736e: je 0x777378
        pc = 0x777370; continue;
      case 0x777370:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777370: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 777372: cmp cl, bl
        if (!R.cL) { pc = 0x77738e; continue; } // 777374: jge 0x77738e
        pc = 0x777376; continue;
      case 0x777376:
        pc = 0x777358; continue; // 777376: jmp 0x777358
      case 0x777378:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777378: movsx eax, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77737b: mov cl, byte ptr [esp + 0x12]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 77737f: mov edi, dword ptr [esp + 0x1c]
        R.edx = (((R.edx + R.eax * 8) | 0)) | 0; // 777383: lea edx, [edx + eax*8]
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 777386: lea eax, [eax + edx + 8]
        R.m.w8(((R.eax) | 0) >>> 0, R.add(R.m.u8(((R.eax) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8)); // 77738a: add byte ptr [eax], cl
        pc = 0x777401; continue; // 77738c: jmp 0x777401
      case 0x77738e:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 77738e: mov edi, dword ptr [esp + 0x1c]
        pc = 0x777392; continue;
      case 0x777392:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777392: mov al, byte ptr [esi + 4]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 777395: cmp bl, al
        if (!R.zf) { pc = 0x7773b6; continue; } // 777397: jne 0x7773b6
        pc = 0x777399; continue;
      case 0x777399:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 777399: add al, 3
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 77739b: mov byte ptr [esi + 4], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77739e: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7773a1: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7773a4: mov eax, dword ptr [esi]
        R.push((R.edx >>> 0)); // 7773a6: push edx
        R.push((R.eax >>> 0)); // 7773a7: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7773a8: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7773ad: add esp, 8
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7773b0: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7773b2: test eax, eax
        if (R.zf) { pc = 0x777428; continue; } // 7773b4: je 0x777428
        pc = 0x7773b6; continue;
      case 0x7773b6:
        R.eax = (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 7773b6: movsx eax, byte ptr [esi + 5]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7773ba: mov ebx, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7773bc: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 7773c0: push ecx
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 7773c1: lea edx, [esp + 0x30]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7773c5: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 7773c8: push edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7773c9: add ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7773cb: call 0x417c10
        R.eax = (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 7773d0: movsx eax, byte ptr [esi + 5]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7773d4: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7773d6: mov dl, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 7773da: lea eax, [eax + eax*8]
        R.push(0x778e90); // 7773dd: push 0x778e90
        R.push(0x9); // 7773e2: push 9
        R.m.w8(((R.eax + R.ecx + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7773e4: mov byte ptr [eax + ecx + 8], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7773e8: mov dl, byte ptr [esi + 5]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7773eb: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7773ed: inc dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7773ef: mov al, dl
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7773f1: mov byte ptr [esi + 5], dl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7773f4: movsx eax, al
        R.push((R.eax >>> 0)); // 7773f7: push eax
        R.push((R.ecx >>> 0)); // 7773f8: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7773f9: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7773fe: add esp, 0x10
        pc = 0x777401; continue;
      case 0x777401:
        R.esi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 777401: mov esi, dword ptr [edi + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777404: mov al, byte ptr [esp + 0x13]
        R.ebp = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 777408: mov ebp, dword ptr [esp + 0x244]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 77740f: mov ebx, dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 777413: mov byte ptr [esp + 0x12], 1
        pc = 0x777418; continue;
      case 0x777418:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777418: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 77741a: cmp al, 0x32
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 77741c: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x777299; continue; } // 777420: jl 0x777299
        pc = 0x777426; continue;
      case 0x777426:
        pc = 0x77748b; continue; // 777426: jmp 0x77748b
      case 0x777428:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 777428: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 77742c: lea eax, [esp + 0x134]
        R.push((R.edx >>> 0)); // 777433: push edx
        R.push((R.eax >>> 0)); // 777434: push eax
        R.push(0x0); // 777435: push 0
        R.push(0x0); // 777437: push 0
        R.push(0xa5b2a4); // 777439: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 77743e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 777443: add esp, 0x14
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 777446: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 77744a: lea edx, [esp + 0x134]
        R.push(0x21c8); // 777451: push 0x21c8
        R.push((R.ecx >>> 0)); // 777456: push ecx
        R.push((R.edx >>> 0)); // 777457: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 777458: call 0x90d130
        R.push((R.eax >>> 0)); // 77745d: push eax
        R.push(0x9870e8); // 77745e: push 0x9870e8
        R.push(0xae24d0); // 777463: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 777468: call 0x944c9f
        R.push(0x0); // 77746d: push 0
        R.push(0xae24d0); // 77746f: push 0xae24d0
        R.push(0x9870e0); // 777474: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 777479: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 77747e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 777481: mov dword ptr [0xb67a34], 0
        pc = 0x77748b; continue;
      case 0x77748b:
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 77748b: mov ecx, dword ptr [esp + 0x234]
        R.edi = (R.pop()) | 0; // 777492: pop edi
        R.esi = (R.pop()) | 0; // 777493: pop esi
        R.ebp = (R.pop()) | 0; // 777494: pop ebp
        R.ebx = (R.pop()) | 0; // 777495: pop ebx
        /* fs */ // 777496: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 77749d: add esp, 0x230
        return R.ret(3); // 7774a3: ret 0xc
      default: throw new Error(`f_7771c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
