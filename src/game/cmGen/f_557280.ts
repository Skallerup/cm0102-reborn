// 0x557280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 54a110=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 786780=1tc, 7875e0=1c, 7e4750=3, 7e4920=2, 7e4de0=3, 7e5160=3, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_557280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x557280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x557280:
        R.push(0xffffffff); // 557280: push -1
        R.push(0x957d01); // 557282: push 0x957d01
        R.eax = (0) | 0; // 557287: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 55728d: push eax
        /* fs */ // 55728e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x19c, 32)) | 0; // 557295: sub esp, 0x19c
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 55729b: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5572a1: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 5572a2: mov ebp, dword ptr [esp + 0x1b0]
        R.push((R.esi >>> 0)); // 5572a9: push esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5572aa: test ecx, ecx
        R.push((R.edi >>> 0)); // 5572ac: push edi
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 5572ad: mov byte ptr [esp + 0xe], 0
        if (R.zf) { pc = 0x5572cf; continue; } // 5572b2: je 0x5572cf
        pc = 0x5572b4; continue;
      case 0x5572b4:
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 5572b4: lea eax, [esp + 0x130]
        R.push(0x1e); // 5572bb: push 0x1e
        R.push((R.eax >>> 0)); // 5572bd: push eax
        R.push(0xda); // 5572be: push 0xda
        R.push((R.ebp >>> 0)); // 5572c3: push ebp
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 5572c4: call 0x8d1da0
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5572c9: mov byte ptr [esp + 0xf], al
        pc = 0x5572d4; continue; // 5572cd: jmp 0x5572d4
      case 0x5572cf:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 5572cf: mov byte ptr [esp + 0xf], 0
        pc = 0x5572d4; continue;
      case 0x5572d4:
        R.push(0x0); // 5572d4: push 0
        R.push(0x7d2); // 5572d6: push 0x7d2
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5572db: lea ecx, [esp + 0x58]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5572df: call 0x77bbe0
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5572e4: lea ecx, [esp + 0x48]
        R.m.w32(((R.esp + 0x1b0) | 0) >>> 0, 0x0); // 5572e8: mov dword ptr [esp + 0x1b0], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5572f3: call 0x54a110
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5572f8: lea ecx, [esp + 0x38]
        R.m.w8(((R.esp + 0x1b0) | 0) >>> 0, 0x1); // 5572fc: mov byte ptr [esp + 0x1b0], 1
        R.push((R.ecx >>> 0)); // 557304: push ecx
        R.push((R.ebp >>> 0)); // 557305: push ebp
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 557306: call 0x7e4920
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55730b: mov al, byte ptr [esp + 0x16]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55730f: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557312: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557314: inc al
        R.push(0x0); // 557316: push 0
        R.push((R.ecx >>> 0)); // 557318: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557319: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55731d: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557321: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x1c0) | 0) >>> 0)) | 0; // 557326: mov edi, dword ptr [esp + 0x1c0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55732d: mov al, byte ptr [esp + 0xe]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 557331: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557333: mov cl, al
        if (R.zf) { pc = 0x557344; continue; } // 557335: je 0x557344
        pc = 0x557337; continue;
      case 0x557337:
        R.edx = (((R.m.u16(((R.edi + 0x2e) | 0) >>> 0)) << 16 >> 16)) | 0; // 557337: movsx edx, word ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55733b: inc al
        R.push((R.edx >>> 0)); // 55733d: push edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55733e: mov byte ptr [esp + 0x12], al
        pc = 0x55734c; continue; // 557342: jmp 0x55734c
      case 0x557344:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557344: inc al
        R.push(0xffffffff); // 557346: push -1
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557348: mov byte ptr [esp + 0x12], al
        pc = 0x55734c; continue;
      case 0x55734c:
        R.push((R.ecx >>> 0)); // 55734c: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55734d: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557351: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557356: mov al, byte ptr [esp + 0xe]
        R.esi = (R.m.u32(((R.esp + 0x1bc) | 0) >>> 0)) | 0; // 55735a: mov esi, dword ptr [esp + 0x1bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557361: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557363: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557365: mov byte ptr [esp + 0xe], al
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 557369: movsx eax, byte ptr [esi]
        R.push((R.eax >>> 0)); // 55736c: push eax
        R.push((R.ecx >>> 0)); // 55736d: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55736e: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557372: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 557377: movsx edx, word ptr [esi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55737b: mov al, byte ptr [esp + 0xe]
        R.push((R.edx >>> 0)); // 55737f: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557380: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557382: inc al
        R.push((R.ecx >>> 0)); // 557384: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557385: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557389: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 55738d: call 0x785790
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 557392: mov ecx, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 557398: mov eax, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 55739d: mov dword ptr [esp + 0x10], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5573a1: mov dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5573a6: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5573aa: mov ax, word ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5573ae: cmp dx, ax
        if (R.cf) { pc = 0x5573c2; continue; } // 5573b1: jb 0x5573c2
        pc = 0x5573b3; continue;
      case 0x5573b3:
        if (!R.cBE) { pc = 0x5573f9; continue; } // 5573b3: ja 0x5573f9
        pc = 0x5573b5; continue;
      case 0x5573b5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5573b5: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x4) | 0) >>> 0), 16); // 5573b7: cmp cx, word ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5573bb: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5573be: test eax, eax
        if (R.zf) { pc = 0x5573f9; continue; } // 5573c0: je 0x5573f9
        pc = 0x5573c2; continue;
      case 0x5573c2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5573c2: mov cl, byte ptr [esp + 0xe]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5573c6: mov ax, word ptr [esi + 4]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5573ca: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5573cc: inc cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5573ce: mov byte ptr [esp + 0xe], cl
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5573d2: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 5573d5: push ecx
        R.push((R.edx >>> 0)); // 5573d6: push edx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5573d7: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5573db: call 0x785790
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5573e0: mov cl, byte ptr [esp + 0xe]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5573e4: mov ax, word ptr [esi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5573e8: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5573ea: inc cl
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5573ec: and eax, 0xffff
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5573f1: mov byte ptr [esp + 0xe], cl
        R.push((R.eax >>> 0)); // 5573f5: push eax
        R.push((R.edx >>> 0)); // 5573f6: push edx
        pc = 0x557420; continue; // 5573f7: jmp 0x557420
      case 0x5573f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5573f9: mov al, byte ptr [esp + 0xe]
        R.push(0x0); // 5573fd: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5573ff: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557401: inc al
        R.push((R.ecx >>> 0)); // 557403: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557404: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557408: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 55740c: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557411: mov al, byte ptr [esp + 0xe]
        R.push(0x0); // 557415: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557417: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557419: inc al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55741b: mov byte ptr [esp + 0x12], al
        R.push((R.ecx >>> 0)); // 55741f: push ecx
        pc = 0x557420; continue;
      case 0x557420:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557420: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557424: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 557429: movsx edx, byte ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55742d: mov al, byte ptr [esp + 0xe]
        R.push((R.edx >>> 0)); // 557431: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557432: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557434: inc al
        R.push((R.ecx >>> 0)); // 557436: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557437: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55743b: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 55743f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557444: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557448: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55744a: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55744c: mov byte ptr [esp + 0xe], al
        R.eax = (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) << 24 >> 24)) | 0; // 557450: movsx eax, byte ptr [esi + 0xd]
        R.push((R.eax >>> 0)); // 557454: push eax
        R.push((R.ecx >>> 0)); // 557455: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557456: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 55745a: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 55745f: movsx edx, byte ptr [esi + 0xe]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557463: mov al, byte ptr [esp + 0xe]
        R.push((R.edx >>> 0)); // 557467: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557468: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55746a: inc al
        R.push((R.ecx >>> 0)); // 55746c: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55746d: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557471: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557475: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55747a: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 55747e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557480: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557482: mov byte ptr [esp + 0xe], al
        R.eax = (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 557486: movsx eax, byte ptr [esi + 0xf]
        R.push((R.eax >>> 0)); // 55748a: push eax
        R.push((R.ecx >>> 0)); // 55748b: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55748c: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557490: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 557495: movsx edx, byte ptr [esi + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557499: mov al, byte ptr [esp + 0xe]
        R.push((R.edx >>> 0)); // 55749d: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 55749e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5574a0: inc al
        R.push((R.ecx >>> 0)); // 5574a2: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5574a3: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5574a7: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5574ab: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5574b0: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5574b4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5574b6: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5574b8: mov byte ptr [esp + 0xe], al
        R.eax = (((R.m.u16(((R.esi + 0x11) | 0) >>> 0)) << 16 >> 16)) | 0; // 5574bc: movsx eax, word ptr [esi + 0x11]
        R.push((R.eax >>> 0)); // 5574c0: push eax
        R.push((R.ecx >>> 0)); // 5574c1: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5574c2: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5574c6: call 0x785790
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5574cb: mov dl, byte ptr [esi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5574ce: mov al, byte ptr [esp + 0xe]
        R.edx = (R.shr((R.edx >>> 0), 0x1, 32)) | 0; // 5574d2: shr edx, 1
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 5574d4: and edx, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5574d7: mov cl, al
        R.push((R.edx >>> 0)); // 5574d9: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5574da: inc al
        R.push((R.ecx >>> 0)); // 5574dc: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5574dd: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5574e1: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5574e5: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5574ea: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5574ee: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5574f0: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5574f2: mov byte ptr [esp + 0xe], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5574f6: mov al, byte ptr [esi + 0x13]
        R.eax = (R.shr((R.eax >>> 0), 0x2, 32)) | 0; // 5574f9: shr eax, 2
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 5574fc: and eax, 1
        R.push((R.eax >>> 0)); // 5574ff: push eax
        R.push((R.ecx >>> 0)); // 557500: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557501: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557505: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55750a: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 55750e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557510: inc al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557512: mov dl, byte ptr [esi + 0x13]
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557515: mov byte ptr [esp + 0xe], al
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 557519: and edx, 1
        R.push((R.edx >>> 0)); // 55751c: push edx
        R.push((R.ecx >>> 0)); // 55751d: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55751e: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557522: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557527: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 55752b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55752d: inc al
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55752f: mov byte ptr [esp + 0xe], al
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 557533: movsx eax, word ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 55753a: push eax
        R.push((R.ecx >>> 0)); // 55753b: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55753c: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557540: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557545: mov al, byte ptr [esp + 0xe]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 557549: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55754b: mov dx, word ptr [0xae2c92]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557552: mov cl, al
        R.push((R.edx >>> 0)); // 557554: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557555: inc al
        R.push((R.ecx >>> 0)); // 557557: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 557558: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55755c: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557560: call 0x785790
        R.eax = (((R.esp + 0xe) | 0)) | 0; // 557565: lea eax, [esp + 0xe]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 557569: lea ecx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 55756d: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 55756e: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 557572: push ecx
        R.push((R.edx >>> 0)); // 557573: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 557574: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557579: mov al, byte ptr [esp + 0x1a]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 55757d: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 557580: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 557582: mov cl, al
        if (R.zf) { pc = 0x55761a; continue; } // 557584: je 0x55761a
        pc = 0x55758a; continue;
      case 0x55758a:
        R.push(0x1); // 55758a: push 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55758c: inc al
        R.push((R.ecx >>> 0)); // 55758e: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55758f: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557593: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557597: call 0x785790
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 55759c: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5575a0: call 0x54a110
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 5575a5: mov eax, dword ptr [edi + 0x1c]
        R.m.w8(((R.esp + 0x1b0) | 0) >>> 0, 0x2); // 5575a8: mov byte ptr [esp + 0x1b0], 2
        R.push((R.eax >>> 0)); // 5575b0: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5575b1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5575b6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5575b9: test eax, eax
        if (R.zf) { pc = 0x5575d7; continue; } // 5575bb: je 0x5575d7
        pc = 0x5575bd; continue;
      case 0x5575bd:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5575bd: mov eax, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 5575c0: mov ecx, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5575c3: cmp eax, ecx
        if (R.zf) { pc = 0x5575d0; continue; } // 5575c5: je 0x5575d0
        pc = 0x5575c7; continue;
      case 0x5575c7:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x20) | 0) >>> 0), 32); // 5575c7: cmp eax, dword ptr [edi + 0x20]
        if (!R.zf) { pc = 0x5576bc; continue; } // 5575ca: jne 0x5576bc
        pc = 0x5575d0; continue;
      case 0x5575d0:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5575d0: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5575d4: push ecx
        pc = 0x5575ef; continue; // 5575d5: jmp 0x5575ef
      case 0x5575d7:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5575d7: mov eax, dword ptr [ebp + 0x39]
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 5575da: mov ecx, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5575dd: cmp eax, ecx
        if (R.zf) { pc = 0x5575ea; continue; } // 5575df: je 0x5575ea
        pc = 0x5575e1; continue;
      case 0x5575e1:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x20) | 0) >>> 0), 32); // 5575e1: cmp eax, dword ptr [edi + 0x20]
        if (!R.zf) { pc = 0x5576bc; continue; } // 5575e4: jne 0x5576bc
        pc = 0x5575ea; continue;
      case 0x5575ea:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5575ea: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 5575ee: push edx
        pc = 0x5575ef; continue;
      case 0x5575ef:
        R.push((R.eax >>> 0)); // 5575ef: push eax
        R.push((R.edi >>> 0)); // 5575f0: push edi
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 5575f1: call 0x7e4750
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5575f6: add esp, 0xc
        R.eax = (((R.esp + 0xe) | 0)) | 0; // 5575f9: lea eax, [esp + 0xe]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5575fd: lea ecx, [esp + 0x50]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 557601: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 557605: push eax
        R.push((R.ecx >>> 0)); // 557606: push ecx
        R.push((R.edx >>> 0)); // 557607: push edx
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 557608: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 55760d: add esp, 0xc
        R.m.w8(((R.esp + 0x1b0) | 0) >>> 0, 0x1); // 557610: mov byte ptr [esp + 0x1b0], 1
        pc = 0x55762c; continue; // 557618: jmp 0x55762c
      case 0x55761a:
        R.push(0x0); // 55761a: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55761c: inc al
        R.push((R.ecx >>> 0)); // 55761e: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 55761f: lea ecx, [esp + 0x58]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557623: mov byte ptr [esp + 0x16], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 557627: call 0x785790
        pc = 0x55762c; continue;
      case 0x55762c:
        R.sub(R.m.u16(((R.esi + 0x2) | 0) >>> 0), 0x32, 16); // 55762c: cmp word ptr [esi + 2], 0x32
        if (R.cLE) { pc = 0x557691; continue; } // 557631: jle 0x557691
        pc = 0x557633; continue;
      case 0x557633:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 557633: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 557636: test eax, eax
        if (R.zf) { pc = 0x557654; continue; } // 557638: je 0x557654
        pc = 0x55763a; continue;
      case 0x55763a:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1f40, 16); // 55763a: cmp word ptr [eax + 0xd], 0x1f40
        if (R.cLE) { pc = 0x557654; continue; } // 557640: jle 0x557654
        pc = 0x557642; continue;
      case 0x557642:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 557642: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 557648: lea eax, [esp + 0x50]
        R.push((R.eax >>> 0)); // 55764c: push eax
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 55764d: call 0x786780
        pc = 0x5576bc; continue; // 557652: jmp 0x5576bc
      case 0x557654:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557654: mov cl, byte ptr [esp + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 557658: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55765a: test cl, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 55765c: mov byte ptr [esp + 0xe], al
        if (R.cLE) { pc = 0x5576bc; continue; } // 557660: jle 0x5576bc
        pc = 0x557662; continue;
      case 0x557662:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 557662: movsx ecx, al
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 557665: lea eax, [esp + 0x50]
        R.edx = (R.m.u32(((R.esp + R.ecx * 4 + 0x130) | 0) >>> 0)) | 0; // 557669: mov edx, dword ptr [esp + ecx*4 + 0x130]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 557670: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 557676: push edx
        R.push((R.eax >>> 0)); // 557677: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 557678: call 0x7861e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55767d: mov al, byte ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557681: mov cl, byte ptr [esp + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 557685: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 557687: cmp al, cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 557689: mov byte ptr [esp + 0xe], al
        if (R.cL) { pc = 0x557662; continue; } // 55768d: jl 0x557662
        pc = 0x55768f; continue;
      case 0x55768f:
        pc = 0x5576bc; continue; // 55768f: jmp 0x5576bc
      case 0x557691:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 557691: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 557694: test eax, eax
        if (R.zf) { pc = 0x5576bc; continue; } // 557696: je 0x5576bc
        pc = 0x557698; continue;
      case 0x557698:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 557698: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 55769e: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 55769f: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5576a4: test eax, eax
        if (R.zf) { pc = 0x5576bc; continue; } // 5576a6: je 0x5576bc
        pc = 0x5576a8; continue;
      case 0x5576a8:
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5576a8: mov ecx, dword ptr [ebp + 0x39]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5576ab: lea edx, [esp + 0x50]
        R.push((R.ecx >>> 0)); // 5576af: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5576b0: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 5576b6: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5576b7: call 0x7861e0
        pc = 0x5576bc; continue;
      case 0x5576bc:
        R.ecx = (R.m.u32(((R.esp + 0x1a8) | 0) >>> 0)) | 0; // 5576bc: mov ecx, dword ptr [esp + 0x1a8]
        R.edi = (R.pop()) | 0; // 5576c3: pop edi
        R.esi = (R.pop()) | 0; // 5576c4: pop esi
        R.ebp = (R.pop()) | 0; // 5576c5: pop ebp
        /* fs */ // 5576c6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1a8, 32)) | 0; // 5576cd: add esp, 0x1a8
        return R.ret(3); // 5576d3: ret 0xc
      default: throw new Error(`f_557280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
