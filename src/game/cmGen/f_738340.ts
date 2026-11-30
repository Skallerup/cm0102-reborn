// 0x738340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547790=2, 5477d0=2, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x738340, 0x738368, 0x73836c, 0x738380, 0x7383d1, 0x7383d6, 0x7383e9, 0x7383f6, 0x73840a, 0x73840f, 0x738422, 0x73842d, 0x73842f, 0x738436, 0x73843d, 0x73845b, 0x738462, 0x73847f, 0x738486, 0x738490, 0x7384ba, 0x7384c1, 0x7384c7, 0x7384ce, 0x7384d1, 0x7384d4, 0x7384db, 0x7384e6, 0x738561, 0x738565, 0x73856a, 0x73856e, 0x738575, 0x738579, 0x73857b, 0x7385ee, 0x738640, 0x738648, 0x738658, 0x73865e, 0x738664, 0x73866a, 0x73868b, 0x73868f, 0x7386a4, 0x7386d6]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6]);
function f_738340_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 738340
        R.eax = (0) | 0; // 738340: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 738346: push -1
        R.push(0x95d71b); // 738348: push 0x95d71b
        R.push((R.eax >>> 0)); // 73834d: push eax
        /* fs */ // 73834e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 738355: sub esp, 0xe4
        R.push((R.esi >>> 0)); // 73835b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 73835c: mov esi, dword ptr [esp + 0xf8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 738363: test esi, esi
        R.push((R.edi >>> 0)); // 738365: push edi
        if (!R.zf) { pc = 2; continue; } // 738366: jne 0x73836c
        pc = 1; continue;
      case 1: // 738368
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 738368: xor eax, eax
        pc = 3; continue; // 73836a: jmp 0x738380
      case 2: // 73836c
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73836c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 73836e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 738371: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738374: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 738379: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73837b: mov ax, word ptr [edx + ecx + 8]
        pc = 3; continue;
      case 3: // 738380
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738380: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x1388, 32)) | 0; // 738383: sub edx, 0x1388
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 738389: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 73838d: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * -0.05; // 738391: fmul qword ptr [0x96d280]
        R.ftol(); // 738397: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 73839c: mov ecx, dword ptr [esp + 0x108]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7383a3: sub ecx, eax
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7383a5: movsx edx, cx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7383a8: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 7383ac: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.75; // 7383b0: fmul qword ptr [0x969040]
        R.ftol(); // 7383b6: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7383bb: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7383bd: mov eax, dword ptr [esi + 0xcf]
        R.push((R.esi >>> 0)); // 7383c3: push esi
        R.push((R.eax >>> 0)); // 7383c4: push eax
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 7383c5: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7383ca: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7383cd: test eax, eax
        if (R.zf) { pc = 7; continue; } // 7383cf: je 0x7383f6
        pc = 4; continue;
      case 4: // 7383d1
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 7383d1: test di, di
        if (!R.cL) { pc = 6; continue; } // 7383d4: jge 0x7383e9
        pc = 5; continue;
      case 5: // 7383d6
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7383d6: movsx ecx, di
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7383d9: mov dword ptr [esp + 8], ecx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 7383dd: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.5; // 7383e1: fmul qword ptr [0x968968]
        pc = 12; continue; // 7383e7: jmp 0x73842f
      default: return pc;
    }
  }
}
function f_738340_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 6: // 7383e9
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7383e9: movsx edx, di
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7383ec: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 7383f0: fild dword ptr [esp + 8]
        pc = 11; continue; // 7383f4: jmp 0x73842d
      case 7: // 7383f6
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7383f6: mov eax, dword ptr [esi + 0xcf]
        R.push((R.esi >>> 0)); // 7383fc: push esi
        R.push((R.eax >>> 0)); // 7383fd: push eax
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 7383fe: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738403: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738406: test eax, eax
        if (R.zf) { pc = 13; continue; } // 738408: je 0x738436
        pc = 8; continue;
      case 8: // 73840a
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 73840a: test di, di
        if (R.cLE) { pc = 10; continue; } // 73840d: jle 0x738422
        pc = 9; continue;
      case 9: // 73840f
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73840f: movsx ecx, di
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 738412: mov dword ptr [esp + 8], ecx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 738416: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.5; // 73841a: fmul qword ptr [0x968968]
        pc = 12; continue; // 738420: jmp 0x73842f
      case 10: // 738422
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738422: movsx edx, di
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 738425: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 738429: fild dword ptr [esp + 8]
        pc = 11; continue;
      case 11: // 73842d
        R.st[0] = R.st[0] + R.st[0]; // 73842d: fadd st(0), st(0)
        pc = 12; continue;
      case 12: // 73842f
        R.ftol(); // 73842f: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 738434: mov edi, eax
        pc = 13; continue;
      case 13: // 738436
        R.sub(((R.edi >>> 0) & 0xffff), 0xfc18, 16); // 738436: cmp di, 0xfc18
        if (!R.cL) { pc = 15; continue; } // 73843b: jge 0x73845b
        pc = 14; continue;
      case 14: // 73843d
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 73843d: movsx eax, di
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 738440: add eax, 0x3e8
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 738445: mov dword ptr [esp + 8], eax
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 738449: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.2; // 73844d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] - 1000.0; // 738453: fsub qword ptr [0x968908]
        pc = 17; continue; // 738459: jmp 0x73847f
      case 15: // 73845b
        R.sub(((R.edi >>> 0) & 0xffff), 0x3e8, 16); // 73845b: cmp di, 0x3e8
        if (R.cLE) { pc = 18; continue; } // 738460: jle 0x738486
        pc = 16; continue;
      case 16: // 738462
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 738462: movsx ecx, di
        R.ecx = (R.sub((R.ecx >>> 0), 0x3e8, 32)) | 0; // 738465: sub ecx, 0x3e8
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 73846b: mov dword ptr [esp + 8], ecx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 73846f: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.2; // 738473: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1000.0; // 738479: fadd qword ptr [0x968908]
        pc = 17; continue;
      default: return pc;
    }
  }
}
function f_738340_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 17: // 73847f
        R.ftol(); // 73847f: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 738484: mov edi, eax
        pc = 18; continue;
      case 18: // 738486
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738486: mov ecx, dword ptr [0xb67a44]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 73848c: test esi, esi
        if (R.zf) { pc = 25; continue; } // 73848e: je 0x7384d4
        pc = 19; continue;
      case 19: // 738490
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 738490: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738492: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 738495: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 738498: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 73849a: add word ptr [eax + edx + 8], di
        R.eax = (((R.eax + R.edx + 0x8) | 0)) | 0; // 73849f: lea eax, [eax + edx + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7384a3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7384a5: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7384a7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7384aa: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 7384ad: lea ecx, [eax + ecx + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7384b1: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7384b4: cmp ax, 1
        if (!R.cL) { pc = 21; continue; } // 7384b8: jge 0x7384c1
        pc = 20; continue;
      case 20: // 7384ba
        R.eax = (0x1) | 0; // 7384ba: mov eax, 1
        pc = 24; continue; // 7384bf: jmp 0x7384d1
      case 21: // 7384c1
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 7384c1: cmp ax, 0x2710
        if (R.cLE) { pc = 23; continue; } // 7384c5: jle 0x7384ce
        pc = 22; continue;
      case 22: // 7384c7
        R.eax = (0x2710) | 0; // 7384c7: mov eax, 0x2710
        pc = 24; continue; // 7384cc: jmp 0x7384d1
      case 23: // 7384ce
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7384ce: movsx eax, ax
        pc = 24; continue;
      case 24: // 7384d1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7384d1: mov word ptr [ecx], ax
        pc = 25; continue;
      case 25: // 7384d4
        R.sub(((R.edi >>> 0) & 0xffff), 0xfe0c, 16); // 7384d4: cmp di, 0xfe0c
        if (R.cL) { pc = 27; continue; } // 7384d9: jl 0x7384e6
        pc = 26; continue;
      case 26: // 7384db
        R.sub(((R.edi >>> 0) & 0xffff), 0x1f4, 16); // 7384db: cmp di, 0x1f4
        if (R.cLE) { pc = 45; continue; } // 7384e0: jle 0x7386d6
        pc = 27; continue;
      default: return pc;
    }
  }
}
function f_738340_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 27: // 7384e6
        R.push(0x0); // 7384e6: push 0
        R.push(0xbe0); // 7384e8: push 0xbe0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7384ed: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7384f1: call 0x77bbe0
        R.push(0x0); // 7384f6: push 0
        R.push(0x0); // 7384f8: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7384fa: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 7384fe: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738509: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x104) | 0) >>> 0)) << 16 >> 16)) | 0; // 73850e: movsx edx, word ptr [esp + 0x104]
        R.push((R.edx >>> 0)); // 738516: push edx
        R.push(0x1); // 738517: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 738519: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73851d: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 738522: movsx eax, byte ptr [esp + 0x10c]
        R.push((R.eax >>> 0)); // 73852a: push eax
        R.push(0x2); // 73852b: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 73852d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738531: call 0x785790
        R.push(0x4); // 738536: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 738538: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73853d: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 738540: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 738544: push eax
        R.push(0x3); // 738545: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738547: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73854c: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 73854e: push ecx
        R.push(0x4); // 73854f: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 738551: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738555: call 0x785790
        R.sub(((R.edi >>> 0) & 0xffff), 0xfd12, 16); // 73855a: cmp di, 0xfd12
        if (!R.cL) { pc = 29; continue; } // 73855f: jge 0x738565
        pc = 28; continue;
      case 28: // 738561
        R.push(0x5); // 738561: push 5
        pc = 34; continue; // 738563: jmp 0x73857b
      case 29: // 738565
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 738565: test di, di
        if (!R.cL) { pc = 31; continue; } // 738568: jge 0x73856e
        pc = 30; continue;
      case 30: // 73856a
        R.push(0x4); // 73856a: push 4
        pc = 34; continue; // 73856c: jmp 0x73857b
      case 31: // 73856e
        R.sub(((R.edi >>> 0) & 0xffff), 0x2ee, 16); // 73856e: cmp di, 0x2ee
        if (R.cLE) { pc = 33; continue; } // 738573: jle 0x738579
        pc = 32; continue;
      case 32: // 738575
        R.push(0x2); // 738575: push 2
        pc = 34; continue; // 738577: jmp 0x73857b
      case 33: // 738579
        R.push(0x3); // 738579: push 3
        pc = 34; continue;
      default: return pc;
    }
  }
}
function f_738340_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 34: // 73857b
        R.push(0x5); // 73857b: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 73857d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738581: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 738586: mov edx, dword ptr [esi + 0xcf]
        R.push((R.ebx >>> 0)); // 73858c: push ebx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 73858d: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 738591: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 738593: push eax
        R.push(0x6); // 738594: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738596: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 73859b: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7385a1: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7385a4: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7385a8: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7385ab: push eax
        R.push(0x7); // 7385ac: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7385ae: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7385b3: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7385b9: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7385bc: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7385c0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7385c3: push eax
        R.push(0x8); // 7385c4: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7385c6: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 7385cb: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 7385d1: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7385d4: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7385d8: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7385db: push eax
        R.push(0x9); // 7385dc: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7385de: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 7385e3: mov edi, dword ptr [esp + 0x104]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7385ea: test edi, edi
        if (R.zf) { pc = 40; continue; } // 7385ec: je 0x738664
        pc = 35; continue;
      default: return pc;
    }
  }
}
function f_738340_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 35: // 7385ee
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7385ee: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 7385f0: push ecx
        R.push(0xa); // 7385f1: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7385f3: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7385f7: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7385fc: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7385ff: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 738603: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 738606: push eax
        R.push(0xb); // 738607: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738609: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 73860e: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 738611: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 738614: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 738618: push edx
        R.push(0xc); // 738619: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73861b: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 738620: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 738623: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 738626: push ecx
        R.push(0xd); // 738627: push 0xd
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 738629: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73862d: call 0x785790
        R.push((R.esi >>> 0)); // 738632: push esi
        R.push((R.edi >>> 0)); // 738633: push edi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 738634: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 738639: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73863c: test eax, eax
        if (R.zf) { pc = 37; continue; } // 73863e: je 0x738648
        pc = 36; continue;
      case 36: // 738640
        R.push(0x6); // 738640: push 6
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 738642: mov bl, 0xf
        R.push(0xe); // 738644: push 0xe
        pc = 41; continue; // 738646: jmp 0x73866a
      case 37: // 738648
        R.push((R.esi >>> 0)); // 738648: push esi
        R.push((R.edi >>> 0)); // 738649: push edi
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 73864a: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73864f: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 738652: mov bl, 0xf
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 738654: test eax, eax
        if (R.zf) { pc = 39; continue; } // 738656: je 0x73865e
        pc = 38; continue;
      case 38: // 738658
        R.push(0x7); // 738658: push 7
        R.push(0xe); // 73865a: push 0xe
        pc = 41; continue; // 73865c: jmp 0x73866a
      case 39: // 73865e
        R.push(0x8); // 73865e: push 8
        R.push(0xe); // 738660: push 0xe
        pc = 41; continue; // 738662: jmp 0x73866a
      case 40: // 738664
        R.push(0xffffffff); // 738664: push -1
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 738666: mov bl, 0xb
        R.push(0xa); // 738668: push 0xa
        pc = 41; continue;
      default: return pc;
    }
  }
}
function f_738340_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 41: // 73866a
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 73866a: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 73866e: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 738673: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 738675: inc bl
        R.push(0xffffffff); // 738677: push -1
        R.push((R.eax >>> 0)); // 738679: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 73867a: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 73867e: mov byte ptr [esp + 0x14], bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 738682: call 0x785790
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 738687: test esi, esi
        if (!R.zf) { pc = 43; continue; } // 738689: jne 0x73868f
        pc = 42; continue;
      case 42: // 73868b
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 73868b: xor eax, eax
        pc = 44; continue; // 73868d: jmp 0x7386a4
      case 43: // 73868f
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 73868f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 738691: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 738697: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 73869a: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 73869d: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 73869f: mov ax, word ptr [eax + edx + 8]
        pc = 44; continue;
      case 44: // 7386a4
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7386a4: mov ecx, dword ptr [esp + 0xc]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7386a8: movsx eax, ax
        R.push((R.eax >>> 0)); // 7386ab: push eax
        R.push((R.ecx >>> 0)); // 7386ac: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7386ad: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7386b1: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7386b6: inc bl
        R.push(0x0); // 7386b8: push 0
        R.push((R.ebx >>> 0)); // 7386ba: push ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7386bb: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7386bf: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7386c4: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7386ca: lea edx, [esp + 0x10]
        R.push((R.esi >>> 0)); // 7386ce: push esi
        R.push((R.edx >>> 0)); // 7386cf: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 7386d0: call 0x7861e0
        R.ebx = (R.pop()) | 0; // 7386d5: pop ebx
        pc = 45; continue;
      case 45: // 7386d6
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 7386d6: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 7386dd: pop edi
        R.esi = (R.pop()) | 0; // 7386de: pop esi
        /* fs */ // 7386df: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 7386e6: add esp, 0xf0
        R.rv = R.ret(5); return -1; // 7386ec: ret 0x14
      default: return pc;
    }
  }
}
export function f_738340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 46) throw new Error(`f_738340: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_738340_0(R, pc); break;
      case 1: np = f_738340_1(R, pc); break;
      case 2: np = f_738340_2(R, pc); break;
      case 3: np = f_738340_3(R, pc); break;
      case 4: np = f_738340_4(R, pc); break;
      case 5: np = f_738340_5(R, pc); break;
      case 6: np = f_738340_6(R, pc); break;
      default: throw new Error(`f_738340: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_738340: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_738340.shared = true;
