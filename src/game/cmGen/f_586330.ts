// 0x586330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 6826d0=1tc, 7e9180=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 9452ca=2t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_586330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x586330;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x586330:
        R.eax = (0) | 0; // 586330: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 586336: push -1
        R.push(0x958b1e); // 586338: push 0x958b1e
        R.push((R.eax >>> 0)); // 58633d: push eax
        /* fs */ // 58633e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 586345: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 58634b: push ebx
        R.push((R.ebp >>> 0)); // 58634c: push ebp
        R.push((R.esi >>> 0)); // 58634d: push esi
        R.push((R.edi >>> 0)); // 58634e: push edi
        R.push(0x4); // 58634f: push 4
        R.esi = ((R.ecx >>> 0)) | 0; // 586351: mov esi, ecx
        R.push(0x8); // 586353: push 8
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 586355: call 0x945501
        R.edi = ((R.eax >>> 0)) | 0; // 58635a: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58635c: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 58635f: test edi, edi
        if (!R.zf) { pc = 0x586396; continue; } // 586361: jne 0x586396
        pc = 0x586363; continue;
      case 0x586363:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 586363: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 586367: lea ecx, [esp + 0x220]
        R.push((R.eax >>> 0)); // 58636e: push eax
        R.push((R.ecx >>> 0)); // 58636f: push ecx
        R.push((R.edi >>> 0)); // 586370: push edi
        R.push((R.edi >>> 0)); // 586371: push edi
        R.push(0x9c4900); // 586372: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 586377: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58637c: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 58637f: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 586383: lea eax, [esp + 0x220]
        R.push(0x762); // 58638a: push 0x762
        R.push((R.edx >>> 0)); // 58638f: push edx
        R.push((R.eax >>> 0)); // 586390: push eax
        pc = 0x5865be; continue; // 586391: jmp 0x5865be
      case 0x586396:
        R.push(0x4); // 586396: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 586398: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58639d: add esp, 4
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5863a0: mov byte ptr [esp + 0x11], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5863a4: mov byte ptr [esp + 0x13], al
        pc = 0x5863a8; continue;
      case 0x5863a8:
        R.push(0x4); // 5863a8: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5863aa: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5863af: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5863b1: mov al, byte ptr [esp + 0x15]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5863b5: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5863b8: cmp bl, al
        if (R.zf) { pc = 0x5863a8; continue; } // 5863ba: je 0x5863a8
        pc = 0x5863bc; continue;
      case 0x5863bc:
        R.push(0x4); // 5863bc: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5863be: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5863c3: add esp, 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5863c6: mov byte ptr [esp + 0x12], al
        pc = 0x5863ca; continue;
      case 0x5863ca:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5863ca: mov dl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5863ce: mov al, byte ptr [esp + 0x13]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5863d2: cmp dl, al
        if (R.zf) { pc = 0x5863da; continue; } // 5863d4: je 0x5863da
        pc = 0x5863d6; continue;
      case 0x5863d6:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5863d6: cmp dl, bl
        if (!R.zf) { pc = 0x5863ea; continue; } // 5863d8: jne 0x5863ea
        pc = 0x5863da; continue;
      case 0x5863da:
        R.push(0x4); // 5863da: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5863dc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5863e1: add esp, 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5863e4: mov byte ptr [esp + 0x12], al
        pc = 0x5863ca; continue; // 5863e8: jmp 0x5863ca
      case 0x5863ea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5863ea: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5863ee: cmp cl, al
        if (R.zf) { pc = 0x5863fa; continue; } // 5863f0: je 0x5863fa
        pc = 0x5863f2; continue;
      case 0x5863f2:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5863f2: cmp cl, bl
        if (R.zf) { pc = 0x5863fa; continue; } // 5863f4: je 0x5863fa
        pc = 0x5863f6; continue;
      case 0x5863f6:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5863f6: cmp cl, dl
        if (!R.zf) { pc = 0x586412; continue; } // 5863f8: jne 0x586412
        pc = 0x5863fa; continue;
      case 0x5863fa:
        R.push(0x4); // 5863fa: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5863fc: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586401: mov dl, byte ptr [esp + 0x16]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586405: mov byte ptr [esp + 0x15], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586409: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58640d: add esp, 4
        pc = 0x5863ea; continue; // 586410: jmp 0x5863ea
      case 0x586412:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 586412: mov edx, dword ptr [esi + 0xc]
        R.push(0x0); // 586415: push 0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 586417: movsx ecx, al
        R.ebp = (((R.ecx * 4 + 0x20) | 0)) | 0; // 58641a: lea ebp, [ecx*4 + 0x20]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x20) | 0) >>> 0)) | 0; // 586421: mov ecx, dword ptr [edx + ecx*4 + 0x20]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586425: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58642a: mov eax, dword ptr [eax]
        R.push(0x1); // 58642c: push 1
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58642e: movsx ecx, bl
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 586431: mov dword ptr [edi], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 586433: mov edx, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 4 + 0x20) | 0)) | 0; // 586436: lea ebx, [ecx*4 + 0x20]
        R.ecx = (R.m.u32(((R.ebx + R.edx) | 0) >>> 0)) | 0; // 58643d: mov ecx, dword ptr [ebx + edx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586440: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 586445: mov eax, dword ptr [eax]
        R.push(0x1); // 586447: push 1
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 586449: mov dword ptr [edi + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58644c: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 58644f: mov ecx, dword ptr [ecx + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586452: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 586457: mov edx, dword ptr [eax]
        R.push(0x0); // 586459: push 0
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 58645b: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58645e: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 586461: mov ecx, dword ptr [ebx + eax]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586464: call 0x6826d0
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 586469: movsx edx, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58646e: mov ecx, dword ptr [eax]
        R.push(0x0); // 586470: push 0
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 586472: mov dword ptr [edi + 0xc], ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 586475: mov eax, dword ptr [esi + 0xc]
        R.ebx = (((R.edx * 4 + 0x20) | 0)) | 0; // 586478: lea ebx, [edx*4 + 0x20]
        R.ecx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 58647f: mov ecx, dword ptr [ebx + eax]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586482: call 0x6826d0
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 586487: movsx edx, byte ptr [esp + 0x11]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58648c: mov ecx, dword ptr [eax]
        R.push(0x1); // 58648e: push 1
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 586490: mov dword ptr [edi + 0x10], ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 586493: mov eax, dword ptr [esi + 0xc]
        R.ebp = (((R.edx * 4 + 0x20) | 0)) | 0; // 586496: lea ebp, [edx*4 + 0x20]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 58649d: mov ecx, dword ptr [eax + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5864a0: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5864a5: mov ecx, dword ptr [eax]
        R.push(0x1); // 5864a7: push 1
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5864a9: mov dword ptr [edi + 0x14], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5864ac: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebx + R.edx) | 0) >>> 0)) | 0; // 5864af: mov ecx, dword ptr [ebx + edx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5864b2: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5864b7: mov eax, dword ptr [eax]
        R.push(0x0); // 5864b9: push 0
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5864bb: mov dword ptr [edi + 0x18], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5864be: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 5864c1: mov ecx, dword ptr [ecx + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5864c4: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5864c9: mov edx, dword ptr [eax]
        R.ebp = ((R.edi >>> 0)) | 0; // 5864cb: mov ebp, edi
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5864cd: mov dword ptr [edi + 0x1c], edx
        R.ebx = (0x8) | 0; // 5864d0: mov ebx, 8
        pc = 0x5864d5; continue;
      case 0x5864d5:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5864d5: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 5864d8: mov edx, dword ptr [0xae28f0]
        R.ecx = (((R.m.u8(((R.esi + 0x50) | 0) >>> 0)) << 24 >> 24)) | 0; // 5864de: movsx ecx, byte ptr [esi + 0x50]
        R.push((R.eax >>> 0)); // 5864e2: push eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5864e3: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5864e5: mov ecx, dword ptr [eax + ecx*4]
        R.call(0x7e9180, { n: 1, thisEcx: true, calleeClean: true }); // 5864e8: call 0x7e9180
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5864ed: add ebp, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5864f0: dec ebx
        if (!R.zf) { pc = 0x5864d5; continue; } // 5864f1: jne 0x5864d5
        pc = 0x5864f3; continue;
      case 0x5864f3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5864f3: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5864f5: lea eax, [esp + 0x18]
        R.push(0x0); // 5864f9: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5864fb: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5864ff: push eax
        R.push((R.ecx >>> 0)); // 586500: push ecx
        R.push(0xc); // 586501: push 0xc
        R.ecx = ((R.esi >>> 0)) | 0; // 586503: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 586505: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 586508: push 0xb2
        R.ebx = ((R.eax >>> 0)) | 0; // 58650d: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58650f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 586514: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 586517: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58651b: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x0); // 58651d: mov dword ptr [esp + 0x428], 0
        if (R.zf) { pc = 0x58655d; continue; } // 586528: je 0x58655d
        pc = 0x58652a; continue;
      case 0x58652a:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58652a: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58652e: mov cx, word ptr [esi + 0x40]
        R.push(0x0); // 586532: push 0
        R.push(0x0); // 586534: push 0
        R.push(0x0); // 586536: push 0
        R.push(0x1); // 586538: push 1
        R.push(0x14); // 58653a: push 0x14
        R.push((R.edx >>> 0)); // 58653c: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58653d: mov edx, dword ptr [esi + 4]
        R.push(0x2); // 586540: push 2
        R.push(0xc); // 586542: push 0xc
        R.push((R.ecx >>> 0)); // 586544: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 586545: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ebx >>> 0)); // 586549: push ebx
        R.push((R.edx >>> 0)); // 58654a: push edx
        R.push((R.ecx >>> 0)); // 58654b: push ecx
        R.ecx = (0x8) | 0; // 58654c: mov ecx, 8
        R.push((R.edi >>> 0)); // 586551: push edi
        R.push((R.ecx >>> 0)); // 586552: push ecx
        R.push((R.esi >>> 0)); // 586553: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 586554: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 586556: call 0x522e00
        pc = 0x58655f; continue; // 58655b: jmp 0x58655f
      case 0x58655d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58655d: xor eax, eax
        pc = 0x58655f; continue;
      case 0x58655f:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58655f: mov edx, dword ptr [esi + 0xc]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 586562: or ebp, 0xffffffff
        R.push((R.edi >>> 0)); // 586565: push edi
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.ebp >>> 0)); // 586566: mov dword ptr [esp + 0x42c], ebp
        R.m.w32(((R.edx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 58656d: mov dword ptr [edx + 0x30], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 586570: call 0x9452ca
        R.push((R.ebx >>> 0)); // 586575: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 586576: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58657b: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58657e: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 586581: mov ecx, dword ptr [eax + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 586584: test ecx, ecx
        if (!R.zf) { pc = 0x5865f3; continue; } // 586586: jne 0x5865f3
        pc = 0x586588; continue;
      case 0x586588:
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 586588: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x320) | 0)) | 0; // 58658f: lea edx, [esp + 0x320]
        R.push((R.ecx >>> 0)); // 586596: push ecx
        R.push((R.edx >>> 0)); // 586597: push edx
        R.push(0x0); // 586598: push 0
        R.push(0x0); // 58659a: push 0
        R.push(0x9c4900); // 58659c: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5865a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5865a6: add esp, 0x14
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5865a9: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 5865b0: lea ecx, [esp + 0x320]
        R.push(0x78a); // 5865b7: push 0x78a
        R.push((R.eax >>> 0)); // 5865bc: push eax
        R.push((R.ecx >>> 0)); // 5865bd: push ecx
        pc = 0x5865be; continue;
      case 0x5865be:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5865be: call 0x90d130
        R.push((R.eax >>> 0)); // 5865c3: push eax
        R.push(0x9870e8); // 5865c4: push 0x9870e8
        R.push(0xae24d0); // 5865c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5865ce: call 0x944c9f
        R.push(0x0); // 5865d3: push 0
        R.push(0xae24d0); // 5865d5: push 0xae24d0
        R.push(0x9870e0); // 5865da: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5865df: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5865e4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5865e7: mov dword ptr [0xb67a34], 0
        pc = 0x586641; continue; // 5865f1: jmp 0x586641
      case 0x5865f3:
        R.edi = (0x20) | 0; // 5865f3: mov edi, 0x20
        R.ebx = (0x4) | 0; // 5865f8: mov ebx, 4
        pc = 0x5865fd; continue;
      case 0x5865fd:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5865fd: mov edx, dword ptr [esi + 0xc]
        R.push(0x2); // 586600: push 2
        R.ecx = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 586602: mov ecx, dword ptr [edi + edx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 586605: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58660a: mov eax, dword ptr [eax]
        R.push(0x3); // 58660c: push 3
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ebp >>> 0)); // 58660e: mov dword ptr [eax + 0x1db], ebp
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 586614: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 586617: mov ecx, dword ptr [edi + ecx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 58661a: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58661f: mov edx, dword ptr [eax]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 586621: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 586624: dec ebx
        R.m.w32(((R.edx + 0x1db) | 0) >>> 0, (R.ebp >>> 0)); // 586625: mov dword ptr [edx + 0x1db], ebp
        if (!R.zf) { pc = 0x5865fd; continue; } // 58662b: jne 0x5865fd
        pc = 0x58662d; continue;
      case 0x58662d:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58662d: mov eax, dword ptr [esi + 0xc]
        R.push(0x0); // 586630: push 0
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 586632: mov ecx, dword ptr [eax + 0x30]
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 586635: call 0x51c800
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xc); // 58663a: mov dword ptr [esi + 0x30], 0xc
        pc = 0x586641; continue;
      case 0x586641:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 586641: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 586648: pop edi
        R.esi = (R.pop()) | 0; // 586649: pop esi
        R.ebp = (R.pop()) | 0; // 58664a: pop ebp
        R.ebx = (R.pop()) | 0; // 58664b: pop ebx
        /* fs */ // 58664c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 586653: add esp, 0x41c
        return R.ret(0); // 586659: ret 
      default: throw new Error(`f_586330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
