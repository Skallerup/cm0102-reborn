// 0x744240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 546ab0=2, 547a10=3, 54a110=0t, 54c5b0=2tc, 54cdb0=2tc, 5b7d20=1, 5fa7d0=3tc, 600a50=5, 72b810=2tc, 735870=3tc, 741020=4tc, 757a50=5tc, 757da0=5tc, 757fa0=1, 76e070=1c, 7751e0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 786640=2tc, 786780=1tc, 7dab90=3c, 7e4750=0, 7e4de0=6, 842c00=2tc, 8c5cf0=3tc, 8c61e0=1tc, 8cca10=2tc, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_744240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x744240;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x744240:
        R.push(0xffffffff); // 744240: push -1
        R.push(0x95d806); // 744242: push 0x95d806
        R.eax = (0) | 0; // 744247: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 74424d: push eax
        /* fs */ // 74424e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1a0, 32)) | 0; // 744255: sub esp, 0x1a0
        R.push((R.ebx >>> 0)); // 74425b: push ebx
        R.push((R.ebp >>> 0)); // 74425c: push ebp
        R.push((R.esi >>> 0)); // 74425d: push esi
        R.esi = (R.m.u32(((R.esp + 0x1bc) | 0) >>> 0)) | 0; // 74425e: mov esi, dword ptr [esp + 0x1bc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 744265: test esi, esi
        R.push((R.edi >>> 0)); // 744267: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 744268: mov dword ptr [esp + 0x20], ecx
        if (R.zf) { pc = 0x744f57; continue; } // 74426c: je 0x744f57
        pc = 0x744272; continue;
      case 0x744272:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744272: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744275: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 744277: je 0x744f57
        pc = 0x74427d; continue;
      case 0x74427d:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 74427d: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x744f57; continue; } // 744280: je 0x744f57
        pc = 0x744286; continue;
      case 0x744286:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xdac, 16); // 744286: cmp word ptr [eax + 0xb], 0xdac
        if (R.cL) { pc = 0x744f57; continue; } // 74428c: jl 0x744f57
        pc = 0x744292; continue;
      case 0x744292:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 744292: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744295: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 744297: je 0x744f57
        pc = 0x74429d; continue;
      case 0x74429d:
        R.ebp = (R.m.u32(((R.esp + 0x1c4) | 0) >>> 0)) | 0; // 74429d: mov ebp, dword ptr [esp + 0x1c4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7442a4: test ebp, ebp
        if (R.zf) { pc = 0x744f57; continue; } // 7442a6: je 0x744f57
        pc = 0x7442ac; continue;
      case 0x7442ac:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7442ac: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7442b2: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 7442b4: je 0x744f57
        pc = 0x7442ba; continue;
      case 0x7442ba:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 7442ba: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7442bd: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 7442bf: je 0x744f57
        pc = 0x7442c5; continue;
      case 0x7442c5:
        R.push((R.ebp >>> 0)); // 7442c5: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7442c6: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7442cb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7442ce: test eax, eax
        if (!R.zf) { pc = 0x74430d; continue; } // 7442d0: jne 0x74430d
        pc = 0x7442d2; continue;
      case 0x7442d2:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 7442d2: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7442d5: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 7442d7: je 0x744f57
        pc = 0x7442dd; continue;
      case 0x7442dd:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7442dd: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 7442df: mov ecx, dword ptr [0x9cf764]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7442e5: cmp eax, ecx
        if (R.zf) { pc = 0x744f57; continue; } // 7442e7: je 0x744f57
        pc = 0x7442ed; continue;
      case 0x7442ed:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7442ed: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 7442f3: push ebp
        R.push((R.esi >>> 0)); // 7442f4: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7442f5: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7442fa: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7442fc: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x744f57; continue; } // 744300: je 0x744f57
        pc = 0x744306; continue;
      case 0x744306:
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 744306: mov ecx, dword ptr [eax + 0x45]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 744309: mov dword ptr [esp + 0x2c], ecx
        pc = 0x74430d; continue;
      case 0x74430d:
        R.push(0x2); // 74430d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74430f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744314: add esp, 4
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744317: lea ecx, [esp + 0x38]
        R.edi = ((R.eax >>> 0)) | 0; // 74431b: mov edi, eax
        R.push(0x0); // 74431d: push 0
        R.push(0xbdd); // 74431f: push 0xbdd
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 744324: call 0x77bbe0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 744329: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74432b: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74432f: push edx
        R.push(0x0); // 744330: push 0
        R.m.w32(((R.esp + 0x1c0) | 0) >>> 0, 0x0); // 744332: mov dword ptr [esp + 0x1c0], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74433d: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 744342: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 744345: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 744348: push ecx
        R.push(0x1); // 744349: push 1
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74434b: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74434f: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 744354: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744357: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 74435b: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 74435e: push eax
        R.push(0x2); // 74435f: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744361: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 744366: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744369: test eax, eax
        if (R.zf) { pc = 0x744373; continue; } // 74436b: je 0x744373
        pc = 0x74436d; continue;
      case 0x74436d:
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74436d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 744370: push ecx
        pc = 0x744375; continue; // 744371: jmp 0x744375
      case 0x744373:
        R.push(0xffffffff); // 744373: push -1
        pc = 0x744375; continue;
      case 0x744375:
        R.push(0x3); // 744375: push 3
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744377: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74437b: call 0x785790
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 744380: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744383: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 744387: push edx
        R.push(0x4); // 744388: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74438a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74438f: mov al, byte ptr [esp + 0x1c8]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 744396: cmp al, 0x33
        if (R.zf) { pc = 0x744544; continue; } // 744398: je 0x744544
        pc = 0x74439e; continue;
      case 0x74439e:
        R.sub(((R.eax >>> 0) & 0xff), 0x34, 8); // 74439e: cmp al, 0x34
        if (R.zf) { pc = 0x744544; continue; } // 7443a0: je 0x744544
        pc = 0x7443a6; continue;
      case 0x7443a6:
        R.push(0x3); // 7443a6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7443a8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7443ad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7443b0: test eax, eax
        if (R.zf) { pc = 0x744412; continue; } // 7443b2: je 0x744412
        pc = 0x7443b4; continue;
      case 0x7443b4:
        R.ebx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7443b4: mov ebx, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7443ba: mov eax, dword ptr [0xae2c94]
        R.push(0x96); // 7443bf: push 0x96
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 7443c4: mov dword ptr [esp + 0x30], ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7443c8: mov dword ptr [esp + 0x34], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7443cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7443d1: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 7443d4: add eax, 0x1e
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7443d7: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7443db: push eax
        R.push((R.ecx >>> 0)); // 7443dc: push ecx
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 7443dd: lea ecx, [esi + 0x3e]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7443e0: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7443e5: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7443e9: mov dx, word ptr [esp + 0x2e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7443ee: cmp dx, cx
        if (R.cf) { pc = 0x744403; continue; } // 7443f1: jb 0x744403
        pc = 0x7443f3; continue;
      case 0x7443f3:
        if (!R.cBE) { pc = 0x744412; continue; } // 7443f3: ja 0x744412
        pc = 0x7443f5; continue;
      case 0x7443f5:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7443f5: xor edx, edx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7443f7: cmp bx, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7443fa: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 7443fd: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7443ff: test eax, eax
        if (R.zf) { pc = 0x744412; continue; } // 744401: je 0x744412
        pc = 0x744403; continue;
      case 0x744403:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x32); // 744403: mov byte ptr [esp + 0x1c8], 0x32
        R.push(0x3); // 74440b: push 3
        pc = 0x744546; continue; // 74440d: jmp 0x744546
      case 0x744412:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744412: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x16, 8); // 744415: cmp al, 0x16
        if (!R.cL) { pc = 0x74466d; continue; } // 744417: jge 0x74466d
        pc = 0x74441d; continue;
      case 0x74441d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74441d: mov cl, byte ptr [esi + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 744420: test cl, cl
        if (!R.zf) { pc = 0x74466d; continue; } // 744422: jne 0x74466d
        pc = 0x744428; continue;
      case 0x744428:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744428: mov eax, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 74442b: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 744432: movsx ecx, word ptr [eax + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 744436: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 74443a: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 74443e: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 744442: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.3; // 744446: fmul qword ptr [0x968de8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 74444c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74444e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 744450: test ah, 1
        if (R.zf) { pc = 0x744492; continue; } // 744453: je 0x744492
        pc = 0x744455; continue;
      case 0x744455:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 744455: movsx eax, byte ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 744459: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74445a: call 0x90cfc0
        R.push(0x14); // 74445f: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 744461: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744463: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 744468: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 74446b: cmp edi, eax
        if (R.cLE) { pc = 0x744492; continue; } // 74446d: jle 0x744492
        pc = 0x74446f; continue;
      case 0x74446f:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 74446f: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 744475: push 0
        R.push(0x0); // 744477: push 0
        R.push((R.esi >>> 0)); // 744479: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 74447a: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74447f: test eax, eax
        if (!R.zf) { pc = 0x744492; continue; } // 744481: jne 0x744492
        pc = 0x744483; continue;
      case 0x744483:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2e); // 744483: mov byte ptr [esp + 0x1c8], 0x2e
        R.push(0x6); // 74448b: push 6
        pc = 0x744546; continue; // 74448d: jmp 0x744546
      case 0x744492:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 744492: mov ecx, dword ptr [esp + 0x1c]
        R.logic(R.m.u8(((R.ecx + 0x45) | 0) >>> 0) & 0x1, 8); // 744496: test byte ptr [ecx + 0x45], 1
        if (R.zf) { pc = 0x7444e9; continue; } // 74449a: je 0x7444e9
        pc = 0x74449c; continue;
      case 0x74449c:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 74449c: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 7444a2: push 0
        R.push(0x0); // 7444a4: push 0
        R.push((R.esi >>> 0)); // 7444a6: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 7444a7: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7444ac: test eax, eax
        if (!R.zf) { pc = 0x7444e9; continue; } // 7444ae: jne 0x7444e9
        pc = 0x7444b0; continue;
      case 0x7444b0:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7444b0: movsx eax, byte ptr [esi + 0x57]
        R.edx = R.eax < 0 ? -1 : 0; // 7444b4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7444b5: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7444b7: sar eax, 1
        R.push((R.eax >>> 0)); // 7444b9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7444ba: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7444bf: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7444c1: add esp, 4
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7444c4: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7444c7: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7444ca: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7444cc: mov ecx, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7444d2: mov dl, byte ptr [edx + ecx + 0xb]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 7444d6: and edx, 0xf
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7444d9: cmp edx, eax
        if (R.cL) { pc = 0x7444e9; continue; } // 7444db: jl 0x7444e9
        pc = 0x7444dd; continue;
      case 0x7444dd:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2e); // 7444dd: mov byte ptr [esp + 0x1c8], 0x2e
        R.push(0x6); // 7444e5: push 6
        pc = 0x744546; continue; // 7444e7: jmp 0x744546
      case 0x7444e9:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 7444e9: mov ecx, dword ptr [0xb74318]
        R.push((R.esi >>> 0)); // 7444ef: push esi
        R.call(0x76e070, { n: 1, thisEcx: false, calleeClean: true }); // 7444f0: call 0x76e070
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7444f5: cmp al, 1
        if (R.zf) { pc = 0x74450d; continue; } // 7444f7: je 0x74450d
        pc = 0x7444f9; continue;
      case 0x7444f9:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 7444f9: mov ecx, dword ptr [0xb74318]
        R.push((R.esi >>> 0)); // 7444ff: push esi
        R.call(0x76e070, { n: 1, thisEcx: false, calleeClean: true }); // 744500: call 0x76e070
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 744505: cmp al, 2
        if (!R.zf) { pc = 0x744660; continue; } // 744507: jne 0x744660
        pc = 0x74450d; continue;
      case 0x74450d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 74450d: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 744510: mov cx, word ptr [eax + 9]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x109a, 16); // 744514: cmp cx, 0x109a
        if (R.cLE) { pc = 0x744660; continue; } // 744519: jle 0x744660
        pc = 0x74451f; continue;
      case 0x74451f:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 74451f: mov edx, dword ptr [esi + 0x1a]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 744522: movsx ecx, cx
        R.eax = (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 744525: movsx eax, word ptr [edx + 0x8e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 74452c: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 74452f: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 744532: shl eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 744534: cmp ecx, eax
        if (R.cLE) { pc = 0x744660; continue; } // 744536: jle 0x744660
        pc = 0x74453c; continue;
      case 0x74453c:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x29); // 74453c: mov byte ptr [esp + 0x1c8], 0x29
        pc = 0x744544; continue;
      case 0x744544:
        R.push(0x4); // 744544: push 4
        pc = 0x744546; continue;
      case 0x744546:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744546: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74454b: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 74454e: mov edi, eax
        pc = 0x744550; continue;
      case 0x744550:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744550: mov bl, byte ptr [esp + 0x1c8]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744557: lea ecx, [esp + 0x38]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74455b: movsx edx, bl
        R.push((R.edx >>> 0)); // 74455e: push edx
        R.push(0x5); // 74455f: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744561: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 744566: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 74456a: push 0
        R.ebx = ((R.ebx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 74456c: movsx bx, bl
        R.push((R.ebx >>> 0)); // 744570: push ebx
        R.push(0xbdd); // 744571: push 0xbdd
        R.push((R.ebp >>> 0)); // 744576: push ebp
        R.push((R.esi >>> 0)); // 744577: push esi
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 744578: mov word ptr [esp + 0x40], bx
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 74457d: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744582: test eax, eax
        if (!R.zf) { pc = 0x744f57; continue; } // 744584: jne 0x744f57
        pc = 0x74458a; continue;
      case 0x74458a:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 74458a: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 74458d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 744590: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 744593: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 744598: mov ecx, dword ptr [eax]
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0xfa0, 16); // 74459a: cmp word ptr [edx + ecx + 6], 0xfa0
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7445a1: lea ecx, [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7445a5: setl al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7445a8: movsx edx, al
        R.push((R.edx >>> 0)); // 7445ab: push edx
        R.push(0x6); // 7445ac: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7445ae: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7445b3: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7445b6: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 7445b8: push ecx
        R.push(0x7); // 7445b9: push 7
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7445bb: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7445bf: call 0x785790
        R.push((R.edi >>> 0)); // 7445c4: push edi
        R.push(0x8); // 7445c5: push 8
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7445c7: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7445cb: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7445d0: mov edx, dword ptr [ebp + 0xcf]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7445d6: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7445da: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 7445dc: push eax
        R.push(0x9); // 7445dd: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7445df: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7445e4: mov ecx, dword ptr [ebp + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7445ea: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7445ed: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7445f1: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7445f4: push eax
        R.push(0xa); // 7445f5: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7445f7: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 7445fc: mov ecx, dword ptr [ebp + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 744602: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744605: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 744609: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 74460c: push eax
        R.push(0xb); // 74460d: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74460f: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 744614: mov ecx, dword ptr [ebp + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 74461a: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74461d: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 744621: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 744624: push eax
        R.push(0xc); // 744625: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744627: call 0x785790
        R.push(0x0); // 74462c: push 0
        R.push(0x0); // 74462e: push 0
        R.push(0x1); // 744630: push 1
        R.push(0x0); // 744632: push 0
        R.push((R.ebp >>> 0)); // 744634: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 744635: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 74463a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74463d: test eax, eax
        if (!R.zf) { pc = 0x744877; continue; } // 74463f: jne 0x744877
        pc = 0x744645; continue;
      case 0x744645:
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 744645: mov ecx, dword ptr [ebp + 0xcf]
        R.push((R.ebx >>> 0)); // 74464b: push ebx
        R.push((R.esi >>> 0)); // 74464c: push esi
        R.push((R.ecx >>> 0)); // 74464d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 74464e: mov ecx, dword ptr [esp + 0x2c]
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 744652: call 0x735870
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 744657: mov dword ptr [esp + 0x14], eax
        pc = 0x74487f; continue; // 74465b: jmp 0x74487f
      case 0x744660:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2a); // 744660: mov byte ptr [esp + 0x1c8], 0x2a
        pc = 0x744544; continue; // 744668: jmp 0x744544
      case 0x74466d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 74466d: cmp al, 0x1e
        if (R.cLE) { pc = 0x7446bf; continue; } // 74466f: jle 0x7446bf
        pc = 0x744671; continue;
      case 0x744671:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744671: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0x2f) | 0) >>> 0), 0xf, 8); // 744674: cmp byte ptr [edx + 0x2f], 0xf
        if (R.cLE) { pc = 0x7446bf; continue; } // 744678: jle 0x7446bf
        pc = 0x74467a; continue;
      case 0x74467a:
        R.eax = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 74467a: mov eax, dword ptr [esi + 0x42]
        R.ecx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 74467d: mov ecx, dword ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 744680: push eax
        R.push((R.ecx >>> 0)); // 744681: push ecx
        R.ecx = (0xae2c90) | 0; // 744682: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 744687: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x190, 32); // 74468c: cmp eax, 0x190
        if (R.cLE) { pc = 0x7446bf; continue; } // 744691: jle 0x7446bf
        pc = 0x744693; continue;
      case 0x744693:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744693: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 744696: cmp word ptr [edx + 0xb], 0x1c52
        if (R.cLE) { pc = 0x7446bf; continue; } // 74469c: jle 0x7446bf
        pc = 0x74469e; continue;
      case 0x74469e:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0xf, 8); // 74469e: cmp byte ptr [esi + 0x5b], 0xf
        if (R.cLE) { pc = 0x7446bf; continue; } // 7446a2: jle 0x7446bf
        pc = 0x7446a4; continue;
      case 0x7446a4:
        R.push(0x3); // 7446a4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7446a6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7446ab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7446ae: test eax, eax
        if (!R.zf) { pc = 0x7446bf; continue; } // 7446b0: jne 0x7446bf
        pc = 0x7446b2; continue;
      case 0x7446b2:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2f); // 7446b2: mov byte ptr [esp + 0x1c8], 0x2f
        pc = 0x744550; continue; // 7446ba: jmp 0x744550
      case 0x7446bf:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7446bf: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7446c2: mov ecx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 7446c5: movsx edx, word ptr [eax + 0x8e]
        R.eax = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 7446cc: movsx eax, word ptr [ecx + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7446d0: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7446d4: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7446d8: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7446dc: fild dword ptr [esp + 0x14]
        R.fpush(R.st[1]); // 7446e0: fld st(1)
        R.st[0] = R.st[0] * 0.8; // 7446e2: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7446e8: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7446ea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7446ec: test ah, 1
        if (R.zf) { pc = 0x74475f; continue; } // 7446ef: je 0x74475f
        pc = 0x7446f1; continue;
      case 0x7446f1:
        R.ecx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7446f1: movsx ecx, word ptr [ecx + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7446f5: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7446f9: fild dword ptr [esp + 0x14]
        R.fpush(R.st[1]); // 7446fd: fld st(1)
        R.st[0] = R.st[0] * 0.4; // 7446ff: fmul qword ptr [0x968e00]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 744705: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 744707: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 744709: test ah, 1
        if (R.zf) { pc = 0x74475f; continue; } // 74470c: je 0x74475f
        pc = 0x74470e; continue;
      case 0x74470e:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x1c, 8); // 74470e: cmp byte ptr [esi + 0x18], 0x1c
        if (!R.cL) { pc = 0x74475f; continue; } // 744712: jge 0x74475f
        pc = 0x744714; continue;
      case 0x744714:
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 744714: movsx edx, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 74471b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 74471f: fild dword ptr [esp + 0x14]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 744723: fxch st(1)
        R.st[0] = R.st[0] * 0.65; // 744725: fmul qword ptr [0x96a5d0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 74472b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 74472d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 74472f: test ah, 1
        if (R.zf) { pc = 0x744761; continue; } // 744732: je 0x744761
        pc = 0x744734; continue;
      case 0x744734:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744734: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 744737: test al, al
        if (!R.zf) { pc = 0x744761; continue; } // 744739: jne 0x744761
        pc = 0x74473b; continue;
      case 0x74473b:
        R.push(0x4); // 74473b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74473d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744742: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744745: test eax, eax
        if (R.zf) { pc = 0x744761; continue; } // 744747: je 0x744761
        pc = 0x744749; continue;
      case 0x744749:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 744749: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74474c: test eax, eax
        if (!R.zf) { pc = 0x744761; continue; } // 74474e: jne 0x744761
        pc = 0x744750; continue;
      case 0x744750:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2c); // 744750: mov byte ptr [esp + 0x1c8], 0x2c
        R.push(0x3); // 744758: push 3
        pc = 0x744546; continue; // 74475a: jmp 0x744546
      case 0x74475f:
        R.fpop(); // 74475f: fstp st(0)
        pc = 0x744761; continue;
      case 0x744761:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 744761: cmp byte ptr [esi + 0x18], 0x18
        if (!R.cL) { pc = 0x744781; continue; } // 744765: jge 0x744781
        pc = 0x744767; continue;
      case 0x744767:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744767: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1770, 16); // 74476a: cmp word ptr [eax + 0xb], 0x1770
        if (!R.cL) { pc = 0x744781; continue; } // 744770: jge 0x744781
        pc = 0x744772; continue;
      case 0x744772:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2d); // 744772: mov byte ptr [esp + 0x1c8], 0x2d
        R.push(0x3); // 74477a: push 3
        pc = 0x744546; continue; // 74477c: jmp 0x744546
      case 0x744781:
        R.push(0x4); // 744781: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744783: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 744788: movsx edx, byte ptr [esi + 0x18]
        R.ecx = (0x1b) | 0; // 74478c: mov ecx, 0x1b
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744791: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 744794: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 744796: cmp edx, ecx
        if (!R.cL) { pc = 0x744809; continue; } // 744798: jge 0x744809
        pc = 0x74479a; continue;
      case 0x74479a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 74479a: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1f40, 16); // 74479d: cmp word ptr [eax + 0xb], 0x1f40
        if (R.cLE) { pc = 0x744809; continue; } // 7447a3: jle 0x744809
        pc = 0x7447a5; continue;
      case 0x7447a5:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1b58, 16); // 7447a5: cmp word ptr [eax + 0xd], 0x1b58
        if (!R.cL) { pc = 0x744809; continue; } // 7447ab: jge 0x744809
        pc = 0x7447ad; continue;
      case 0x7447ad:
        R.push(0x14); // 7447ad: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7447af: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7447b4: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x9b, 32)) | 0; // 7447b7: add eax, 0x9b
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7447bc: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 7447bf: movsx edx, word ptr [ecx + 5]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7447c3: cmp edx, eax
        if (R.cLE) { pc = 0x744809; continue; } // 7447c5: jle 0x744809
        pc = 0x7447c7; continue;
      case 0x7447c7:
        R.push(0x5); // 7447c7: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7447c9: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7447ce: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 7447d0: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7447d3: mov cl, byte ptr [esi + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7447d6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7447d9: cmp ecx, eax
        if (!R.cL) { pc = 0x744809; continue; } // 7447db: jge 0x744809
        pc = 0x7447dd; continue;
      case 0x7447dd:
        R.push(0x7d0); // 7447dd: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7447e2: call 0x90cfc0
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7447e7: movsx edx, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1964, 32)) | 0; // 7447ee: add eax, 0x1964
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7447f3: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7447f6: cmp edx, eax
        if (R.cLE) { pc = 0x744809; continue; } // 7447f8: jle 0x744809
        pc = 0x7447fa; continue;
      case 0x7447fa:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x30); // 7447fa: mov byte ptr [esp + 0x1c8], 0x30
        R.push(0x3); // 744802: push 3
        pc = 0x744546; continue; // 744804: jmp 0x744546
      case 0x744809:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x21, 8); // 744809: cmp byte ptr [esi + 0x18], 0x21
        if (!R.cL) { pc = 0x744868; continue; } // 74480d: jge 0x744868
        pc = 0x74480f; continue;
      case 0x74480f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 74480f: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x2328, 16); // 744812: cmp word ptr [eax + 0xb], 0x2328
        if (R.cLE) { pc = 0x744868; continue; } // 744818: jle 0x744868
        pc = 0x74481a; continue;
      case 0x74481a:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x2134, 16); // 74481a: cmp word ptr [eax + 0xd], 0x2134
        if (R.cLE) { pc = 0x744868; continue; } // 744820: jle 0x744868
        pc = 0x744822; continue;
      case 0x744822:
        R.push(0x14); // 744822: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744824: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744829: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0xaf, 32)) | 0; // 74482c: add eax, 0xaf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744831: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 744834: movsx edx, word ptr [ecx + 5]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 744838: cmp edx, eax
        if (R.cLE) { pc = 0x744868; continue; } // 74483a: jle 0x744868
        pc = 0x74483c; continue;
      case 0x74483c:
        R.push(0x7d0); // 74483c: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744841: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 744846: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1d4c, 32)) | 0; // 74484d: add eax, 0x1d4c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744852: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 744855: cmp ecx, eax
        if (R.cLE) { pc = 0x744868; continue; } // 744857: jle 0x744868
        pc = 0x744859; continue;
      case 0x744859:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x31); // 744859: mov byte ptr [esp + 0x1c8], 0x31
        R.push(0x3); // 744861: push 3
        pc = 0x744546; continue; // 744863: jmp 0x744546
      case 0x744868:
        R.m.w8(((R.esp + 0x1c8) | 0) >>> 0, 0x2b); // 744868: mov byte ptr [esp + 0x1c8], 0x2b
        R.push(0x8); // 744870: push 8
        pc = 0x744546; continue; // 744872: jmp 0x744546
      case 0x744877:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 744877: mov dword ptr [esp + 0x14], 0
        pc = 0x74487f; continue;
      case 0x74487f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74487f: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744883: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 744887: push edx
        R.push(0xd); // 744888: push 0xd
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74488a: call 0x785790
        R.push((R.ebp >>> 0)); // 74488f: push ebp
        R.push((R.esi >>> 0)); // 744890: push esi
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 744891: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 744896: add esp, 8
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744899: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 74489d: push eax
        R.push(0xe); // 74489e: push 0xe
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7448a0: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7448a5: mov eax, dword ptr [esi + 0x61]
        R.push((R.eax >>> 0)); // 7448a8: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 7448a9: call 0x5b7d20
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7448ae: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7448b1: add esp, 4
        R.push((R.ecx >>> 0)); // 7448b4: push ecx
        R.push(0xf); // 7448b5: push 0xf
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7448b7: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7448bb: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7448c0: mov al, byte ptr [esp + 0x1c8]
        R.ebx = (R.m.u32(((R.esp + 0x1cc) | 0) >>> 0)) | 0; // 7448c7: mov ebx, dword ptr [esp + 0x1cc]
        R.sub(((R.eax >>> 0) & 0xff), 0x34, 8); // 7448ce: cmp al, 0x34
        if (!R.zf) { pc = 0x7448da; continue; } // 7448d0: jne 0x7448da
        pc = 0x7448d2; continue;
      case 0x7448d2:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7448d2: test ebx, ebx
        if (R.zf) { pc = 0x7448eb; continue; } // 7448d4: je 0x7448eb
        pc = 0x7448d6; continue;
      case 0x7448d6:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7448d6: mov eax, dword ptr [ebx]
        pc = 0x744913; continue; // 7448d8: jmp 0x744913
      case 0x7448da:
        R.sub(R.m.u8(((R.esp + 0x1c8) | 0) >>> 0), 0x33, 8); // 7448da: cmp byte ptr [esp + 0x1c8], 0x33
        if (R.zf) { pc = 0x7448eb; continue; } // 7448e2: je 0x7448eb
        pc = 0x7448e4; continue;
      case 0x7448e4:
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 7448e4: mov edx, dword ptr [ebp + 0x57]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7448e7: mov eax, dword ptr [edx]
        pc = 0x744913; continue; // 7448e9: jmp 0x744913
      case 0x7448eb:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 7448eb: mov eax, dword ptr [ebp + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 7448ee: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 7448f4: push eax
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 7448f5: call 0x7751e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7448fa: test eax, eax
        if (R.zf) { pc = 0x744f57; continue; } // 7448fc: je 0x744f57
        pc = 0x744902; continue;
      case 0x744902:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 744902: mov ecx, dword ptr [ebp + 0x53]
        R.push((R.ecx >>> 0)); // 744905: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 744906: mov ecx, dword ptr [0xb74318]
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 74490c: call 0x7751e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 744911: mov eax, dword ptr [eax]
        pc = 0x744913; continue;
      case 0x744913:
        R.push((R.eax >>> 0)); // 744913: push eax
        R.push(0x10); // 744914: push 0x10
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744916: lea ecx, [esp + 0x40]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 74491a: mov dword ptr [esp + 0x24], eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74491e: call 0x785790
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 744923: test ebx, ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x11); // 744925: mov byte ptr [esp + 0x13], 0x11
        if (R.zf) { pc = 0x74498b; continue; } // 74492a: je 0x74498b
        pc = 0x74492c; continue;
      case 0x74492c:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 74492c: lea ecx, [esp + 0x118]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 744933: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744938: mov al, byte ptr [esp + 0x13]
        R.push(0x1); // 74493c: push 1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74493e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744940: inc al
        R.push((R.ecx >>> 0)); // 744942: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744943: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1c0) | 0) >>> 0, 0x1); // 744947: mov byte ptr [esp + 0x1c0], 1
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74494f: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744953: call 0x785790
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 744958: lea edx, [esp + 0x118]
        R.push((R.edx >>> 0)); // 74495f: push edx
        R.push((R.ebp >>> 0)); // 744960: push ebp
        R.push((R.ebx >>> 0)); // 744961: push ebx
        R.call(0x7e4750, { n: 0, thisEcx: false, calleeClean: false }); // 744962: call 0x7e4750
        R.eax = (((R.esp + 0x1f) | 0)) | 0; // 744967: lea eax, [esp + 0x1f]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 74496b: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 74496f: push eax
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 744970: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 744977: push ecx
        R.push((R.edx >>> 0)); // 744978: push edx
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 744979: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 74497e: add esp, 0x18
        R.m.w8(((R.esp + 0x1b8) | 0) >>> 0, 0x0); // 744981: mov byte ptr [esp + 0x1b8], 0
        pc = 0x74499d; continue; // 744989: jmp 0x74499d
      case 0x74498b:
        R.push(0x0); // 74498b: push 0
        R.push(0x11); // 74498d: push 0x11
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74498f: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x12); // 744993: mov byte ptr [esp + 0x1b], 0x12
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744998: call 0x785790
        pc = 0x74499d; continue;
      case 0x74499d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 74499d: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7449a3: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 7449a7: push eax
        R.push((R.esi >>> 0)); // 7449a8: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 7449a9: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7449ae: test eax, eax
        if (R.zf) { pc = 0x744a3b; continue; } // 7449b0: je 0x744a3b
        pc = 0x7449b6; continue;
      case 0x7449b6:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7449b6: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7449ba: mov edx, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7449bd: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 7449c3: push edx
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 7449c4: call 0x8c61e0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7449c9: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7449cd: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7449cf: inc cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7449d1: mov byte ptr [esp + 0x13], cl
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7449d5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7449d7: mov ecx, dword ptr [eax + 8]
        R.push((R.ecx >>> 0)); // 7449da: push ecx
        R.push((R.edx >>> 0)); // 7449db: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7449dc: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7449e0: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7449e5: mov al, byte ptr [esp + 0x13]
        R.push(0x1); // 7449e9: push 1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7449eb: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7449ed: inc al
        R.push((R.ecx >>> 0)); // 7449ef: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7449f0: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7449f4: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7449f8: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7449fd: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a01: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 744a05: mov ax, word ptr [edx]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a08: mov dl, cl
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 744a0a: movsx eax, ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a0d: inc cl
        R.push((R.eax >>> 0)); // 744a0f: push eax
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 744a10: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 744a14: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744a15: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744a19: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 744a1e: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 744a22: mov ax, word ptr [ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a26: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a2a: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a2c: inc cl
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 744a2e: and eax, 0xffff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 744a33: mov byte ptr [esp + 0x13], cl
        R.push((R.eax >>> 0)); // 744a37: push eax
        R.push((R.edx >>> 0)); // 744a38: push edx
        pc = 0x744aa4; continue; // 744a39: jmp 0x744aa4
      case 0x744a3b:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 744a3b: mov edx, dword ptr [esi + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a3e: mov al, byte ptr [esp + 0x13]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 744a42: test edx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a44: mov cl, al
        if (R.zf) { pc = 0x744a53; continue; } // 744a46: je 0x744a53
        pc = 0x744a48; continue;
      case 0x744a48:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a48: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744a4a: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 744a4e: mov edx, dword ptr [edx]
        R.push((R.edx >>> 0)); // 744a50: push edx
        pc = 0x744a5b; continue; // 744a51: jmp 0x744a5b
      case 0x744a53:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a53: inc al
        R.push(0xffffffff); // 744a55: push -1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744a57: mov byte ptr [esp + 0x17], al
        pc = 0x744a5b; continue;
      case 0x744a5b:
        R.push((R.ecx >>> 0)); // 744a5b: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744a5c: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744a60: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a65: mov al, byte ptr [esp + 0x13]
        R.push(0x0); // 744a69: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a6b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a6d: inc al
        R.push((R.ecx >>> 0)); // 744a6f: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744a70: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744a74: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744a78: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a7d: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744a81: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a83: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a85: inc al
        R.push((R.ecx >>> 0)); // 744a87: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744a88: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744a8c: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744a90: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744a95: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744a99: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744a9b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744a9d: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744a9f: mov byte ptr [esp + 0x17], al
        R.push((R.ecx >>> 0)); // 744aa3: push ecx
        pc = 0x744aa4; continue;
      case 0x744aa4:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744aa4: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744aa8: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 744aad: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 744ab3: push 0
        R.push((R.esi >>> 0)); // 744ab5: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 744ab6: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744abb: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744abd: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744ac1: mov cl, al
        if (!R.zf) { pc = 0x744ae4; continue; } // 744ac3: jne 0x744ae4
        pc = 0x744ac5; continue;
      case 0x744ac5:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744ac5: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744ac7: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 744acb: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 744acd: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 744ad0: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 744ad3: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 744ad5: mov eax, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744ada: mov dl, byte ptr [edx + eax + 0xb]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 744ade: and edx, 0xf
        R.push((R.edx >>> 0)); // 744ae1: push edx
        pc = 0x744aec; continue; // 744ae2: jmp 0x744aec
      case 0x744ae4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744ae4: inc al
        R.push(0x0); // 744ae6: push 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744ae8: mov byte ptr [esp + 0x17], al
        pc = 0x744aec; continue;
      case 0x744aec:
        R.push((R.ecx >>> 0)); // 744aec: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744aed: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744af1: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 744af6: mov ecx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 744afa: push esi
        R.push((R.ebp >>> 0)); // 744afb: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 744afc: call 0x72b810
        R.edi = ((R.eax >>> 0)) | 0; // 744b01: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b03: mov al, byte ptr [esp + 0x13]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 744b07: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b09: mov cl, al
        if (!R.zf) { pc = 0x744b5f; continue; } // 744b0b: jne 0x744b5f
        pc = 0x744b0d; continue;
      case 0x744b0d:
        R.push(0xffffffff); // 744b0d: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b0f: inc al
        R.push((R.ecx >>> 0)); // 744b11: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744b12: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b16: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744b1a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b1f: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744b23: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b25: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b27: inc al
        R.push((R.ecx >>> 0)); // 744b29: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744b2a: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b2e: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744b32: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b37: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744b3b: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b3d: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b3f: inc al
        R.push((R.ecx >>> 0)); // 744b41: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744b42: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b46: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744b4a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b4f: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744b53: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b55: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b57: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b59: mov byte ptr [esp + 0x17], al
        pc = 0x744bbf; continue; // 744b5d: jmp 0x744bbf
      case 0x744b5f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b5f: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b61: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 744b65: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 744b67: push eax
        R.push((R.ecx >>> 0)); // 744b68: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744b69: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744b6d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b72: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b76: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b78: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b7a: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 744b7e: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 744b81: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 744b84: push eax
        R.push((R.ecx >>> 0)); // 744b85: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744b86: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744b8a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744b8f: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744b93: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744b95: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744b97: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 744b9b: mov edx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 744b9e: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 744ba1: push eax
        R.push((R.ecx >>> 0)); // 744ba2: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744ba3: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744ba7: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744bac: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744bb0: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744bb2: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744bb4: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 744bb8: mov edx, dword ptr [edi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 744bbb: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 744bbe: push eax
        pc = 0x744bbf; continue;
      case 0x744bbf:
        R.push((R.ecx >>> 0)); // 744bbf: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744bc0: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744bc4: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 744bc9: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 744bcd: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 744bd1: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 744bd5: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 744bd6: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 744bdc: push edx
        R.push((R.eax >>> 0)); // 744bdd: push eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 744bde: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0xffffffff); // 744be6: mov dword ptr [esp + 0x40], 0xffffffff
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 744bee: call 0x5fa7d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744bf3: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 744bf7: mov edx, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744bfb: mov cl, al
        R.push((R.edx >>> 0)); // 744bfd: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744bfe: inc al
        R.push((R.ecx >>> 0)); // 744c00: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744c01: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c05: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744c09: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c0e: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744c12: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c14: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c16: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 744c1a: mov eax, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 744c1e: push eax
        R.push((R.ecx >>> 0)); // 744c1f: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744c20: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744c24: call 0x785790
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 744c29: test ebx, ebx
        if (R.zf) { pc = 0x744c75; continue; } // 744c2b: je 0x744c75
        pc = 0x744c2d; continue;
      case 0x744c2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c2d: mov al, byte ptr [ebx + 0x49]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 744c30: cmp al, 0xff
        if (R.zf) { pc = 0x744c75; continue; } // 744c32: je 0x744c75
        pc = 0x744c34; continue;
      case 0x744c34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c34: mov cl, byte ptr [ebx + 0x4a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 744c37: cmp al, cl
        if (R.cLE) { pc = 0x744c52; continue; } // 744c39: jle 0x744c52
        pc = 0x744c3b; continue;
      case 0x744c3b:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 744c3b: mov eax, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 744c3e: cmp eax, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c40: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744c44: mov cl, al
        if (!R.zf) { pc = 0x744c6b; continue; } // 744c46: jne 0x744c6b
        pc = 0x744c48; continue;
      case 0x744c48:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c48: inc al
        R.push(0x1); // 744c4a: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c4c: mov byte ptr [esp + 0x17], al
        pc = 0x744c83; continue; // 744c50: jmp 0x744c83
      case 0x744c52:
        if (!R.cL) { pc = 0x744c75; continue; } // 744c52: jge 0x744c75
        pc = 0x744c54; continue;
      case 0x744c54:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 744c54: mov eax, dword ptr [ebx + 0x20]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 744c57: cmp eax, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c59: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744c5d: mov cl, al
        if (!R.zf) { pc = 0x744c6b; continue; } // 744c5f: jne 0x744c6b
        pc = 0x744c61; continue;
      case 0x744c61:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c61: inc al
        R.push(0x1); // 744c63: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c65: mov byte ptr [esp + 0x17], al
        pc = 0x744c83; continue; // 744c69: jmp 0x744c83
      case 0x744c6b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c6b: inc al
        R.push(0x2); // 744c6d: push 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c6f: mov byte ptr [esp + 0x17], al
        pc = 0x744c83; continue; // 744c73: jmp 0x744c83
      case 0x744c75:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c75: mov al, byte ptr [esp + 0x13]
        R.push(0x0); // 744c79: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744c7b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c7d: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744c7f: mov byte ptr [esp + 0x17], al
        pc = 0x744c83; continue;
      case 0x744c83:
        R.push((R.ecx >>> 0)); // 744c83: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744c84: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744c88: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 744c8d: test edi, edi
        if (R.zf) { pc = 0x744cfd; continue; } // 744c8f: je 0x744cfd
        pc = 0x744c91; continue;
      case 0x744c91:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 744c91: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744c94: test eax, eax
        if (R.zf) { pc = 0x744cc7; continue; } // 744c96: je 0x744cc7
        pc = 0x744c98; continue;
      case 0x744c98:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744c98: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744c9c: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744c9e: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744ca0: mov byte ptr [esp + 0x13], al
        R.edx = (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 744ca4: movsx edx, byte ptr [edi + 0x3d]
        R.push((R.edx >>> 0)); // 744ca8: push edx
        R.push((R.ecx >>> 0)); // 744ca9: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744caa: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744cae: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744cb3: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744cb7: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744cb9: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744cbb: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 744cbf: mov eax, dword ptr [edi + 0x39]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 744cc2: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 744cc4: push edx
        pc = 0x744d23; continue; // 744cc5: jmp 0x744d23
      case 0x744cc7:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 744cc7: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744cca: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744ccc: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744cd0: mov cl, al
        if (R.zf) { pc = 0x744d03; continue; } // 744cd2: je 0x744d03
        pc = 0x744cd4; continue;
      case 0x744cd4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744cd4: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744cd6: mov byte ptr [esp + 0x13], al
        R.eax = (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 744cda: movsx eax, byte ptr [edi + 0x28]
        R.push((R.eax >>> 0)); // 744cde: push eax
        R.push((R.ecx >>> 0)); // 744cdf: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744ce0: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744ce4: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744ce9: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744ced: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744cef: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744cf1: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 744cf5: mov edx, dword ptr [edi + 0x24]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 744cf8: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 744cfa: push eax
        pc = 0x744d23; continue; // 744cfb: jmp 0x744d23
      case 0x744cfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744cfd: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744d01: mov cl, al
        pc = 0x744d03; continue;
      case 0x744d03:
        R.push(0xffffffff); // 744d03: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744d05: inc al
        R.push((R.ecx >>> 0)); // 744d07: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744d08: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744d0c: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744d10: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744d15: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 744d19: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744d1b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744d1d: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744d1f: mov byte ptr [esp + 0x17], al
        pc = 0x744d23; continue;
      case 0x744d23:
        R.push((R.ecx >>> 0)); // 744d23: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744d24: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744d28: call 0x785790
        R.push((R.esi >>> 0)); // 744d2d: push esi
        R.call(0x757fa0, { n: 1, thisEcx: false, calleeClean: false }); // 744d2e: call 0x757fa0
        R.edi = ((R.eax >>> 0)) | 0; // 744d33: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744d35: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744d39: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744d3c: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744d3e: inc al
        R.push((R.edi >>> 0)); // 744d40: push edi
        R.push((R.ecx >>> 0)); // 744d41: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744d42: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744d46: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744d4a: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 744d4f: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744d52: test eax, eax
        if (R.zf) { pc = 0x744d5b; continue; } // 744d54: je 0x744d5b
        pc = 0x744d56; continue;
      case 0x744d56:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 744d56: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 744d58: push ecx
        pc = 0x744d5d; continue; // 744d59: jmp 0x744d5d
      case 0x744d5b:
        R.push(0xffffffff); // 744d5b: push -1
        pc = 0x744d5d; continue;
      case 0x744d5d:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 744d5d: mov ecx, dword ptr [0xb74430]
        R.push((R.edi >>> 0)); // 744d63: push edi
        R.push((R.ebp >>> 0)); // 744d64: push ebp
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 744d65: call 0x7dab90
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744d6a: mov cl, byte ptr [esp + 0x13]
        R.push((R.eax >>> 0)); // 744d6e: push eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744d6f: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744d71: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 744d73: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 744d77: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744d78: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744d7c: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 744d81: movsx edx, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744d85: mov al, byte ptr [esp + 0x13]
        R.push((R.edx >>> 0)); // 744d89: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744d8a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744d8c: inc al
        R.push((R.ecx >>> 0)); // 744d8e: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744d8f: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744d93: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744d97: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744d9c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744d9f: test eax, eax
        if (R.zf) { pc = 0x744dad; continue; } // 744da1: je 0x744dad
        pc = 0x744da3; continue;
      case 0x744da3:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 744da3: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x744dad; continue; } // 744da7: jne 0x744dad
        pc = 0x744da9; continue;
      case 0x744da9:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 744da9: mov dl, 1
        pc = 0x744daf; continue; // 744dab: jmp 0x744daf
      case 0x744dad:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 744dad: xor dl, dl
        pc = 0x744daf; continue;
      case 0x744daf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744daf: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 744db3: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 744db5: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 744db7: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 744dbb: movsx eax, dl
        R.push((R.eax >>> 0)); // 744dbe: push eax
        R.push((R.ecx >>> 0)); // 744dbf: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 744dc0: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 744dc4: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 744dc9: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 744dcf: test ecx, ecx
        if (R.zf) { pc = 0x744dea; continue; } // 744dd1: je 0x744dea
        pc = 0x744dd3; continue;
      case 0x744dd3:
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 744dd3: lea edx, [esp + 0x138]
        R.push(0x1e); // 744dda: push 0x1e
        R.push((R.edx >>> 0)); // 744ddc: push edx
        R.push(0x25a); // 744ddd: push 0x25a
        R.push((R.esi >>> 0)); // 744de2: push esi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 744de3: call 0x8d1da0
        pc = 0x744dec; continue; // 744de8: jmp 0x744dec
      case 0x744dea:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 744dea: xor al, al
        pc = 0x744dec; continue;
      case 0x744dec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 744dec: mov cl, byte ptr [esp + 0x1c8]
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 744df3: cmp cl, 0x33
        if (!R.zf) { pc = 0x744e3b; continue; } // 744df6: jne 0x744e3b
        pc = 0x744df8; continue;
      case 0x744df8:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744df8: mov eax, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 744dfb: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 744e02: movsx ecx, word ptr [eax + 0xd]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 744e06: add ecx, edx
        R.sub((R.ecx >>> 0), 0x35b6, 32); // 744e08: cmp ecx, 0x35b6
        if (R.cLE) { pc = 0x744e22; continue; } // 744e0e: jle 0x744e22
        pc = 0x744e10; continue;
      case 0x744e10:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 744e10: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 744e16: lea eax, [esp + 0x38]
        R.push((R.eax >>> 0)); // 744e1a: push eax
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 744e1b: call 0x786780
        pc = 0x744e79; continue; // 744e20: jmp 0x744e79
      case 0x744e22:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 744e22: mov ecx, dword ptr [ebp + 0x53]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 744e25: lea eax, [esp + 0x38]
        R.edx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 744e29: mov edx, dword ptr [ecx + 0x71]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 744e2c: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 744e32: push edx
        R.push((R.eax >>> 0)); // 744e33: push eax
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 744e34: call 0x786640
        pc = 0x744e79; continue; // 744e39: jmp 0x744e79
      case 0x744e3b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x34, 8); // 744e3b: cmp cl, 0x34
        if (!R.zf) { pc = 0x744e52; continue; } // 744e3e: jne 0x744e52
        pc = 0x744e40; continue;
      case 0x744e40:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 744e40: lea ecx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 744e44: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 744e45: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 744e4b: call 0x786780
        pc = 0x744e79; continue; // 744e50: jmp 0x744e79
      case 0x744e52:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 744e52: test al, al
        if (R.cLE) { pc = 0x744e79; continue; } // 744e54: jle 0x744e79
        pc = 0x744e56; continue;
      case 0x744e56:
        R.edi = (((R.esp + 0x138) | 0)) | 0; // 744e56: lea edi, [esp + 0x138]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 744e5d: movsx ebx, al
        pc = 0x744e60; continue;
      case 0x744e60:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 744e60: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 744e62: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 744e68: lea eax, [esp + 0x38]
        R.push((R.edx >>> 0)); // 744e6c: push edx
        R.push((R.eax >>> 0)); // 744e6d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 744e6e: call 0x7861e0
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 744e73: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 744e76: dec ebx
        if (!R.zf) { pc = 0x744e60; continue; } // 744e77: jne 0x744e60
        pc = 0x744e79; continue;
      case 0x744e79:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 744e79: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x1c8) | 0) >>> 0)) | 0; // 744e7d: mov ecx, dword ptr [esp + 0x1c8]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 744e84: mov ebx, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 744e88: push edi
        R.push((R.ecx >>> 0)); // 744e89: push ecx
        R.push(0xbdd); // 744e8a: push 0xbdd
        R.push((R.ebp >>> 0)); // 744e8f: push ebp
        R.push((R.esi >>> 0)); // 744e90: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 744e91: mov ecx, ebx
        R.call(0x757a50, { n: 5, thisEcx: true, calleeClean: true }); // 744e93: call 0x757a50
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744e98: mov eax, dword ptr [esi + 0x61]
        R.edx = (0xc8) | 0; // 744e9b: mov edx, 0xc8
        R.ecx = (0x2710) | 0; // 744ea0: mov ecx, 0x2710
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 744ea5: add word ptr [eax + 0xb], dx
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744ea9: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 744eac: cmp word ptr [eax + 0xb], cx
        if (R.cLE) { pc = 0x744eb6; continue; } // 744eb0: jle 0x744eb6
        pc = 0x744eb2; continue;
      case 0x744eb2:
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 744eb2: mov word ptr [eax + 0xb], cx
        pc = 0x744eb6; continue;
      case 0x744eb6:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744eb6: mov eax, dword ptr [esi + 0x61]
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 744eb9: add word ptr [eax + 9], dx
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744ebd: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 744ec0: cmp word ptr [eax + 9], cx
        if (R.cLE) { pc = 0x744eca; continue; } // 744ec4: jle 0x744eca
        pc = 0x744ec6; continue;
      case 0x744ec6:
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 744ec6: mov word ptr [eax + 9], cx
        pc = 0x744eca; continue;
      case 0x744eca:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744eca: mov eax, dword ptr [esi + 0x61]
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x64, 16)); // 744ecd: add word ptr [eax + 0xd], 0x64
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 744ed2: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 744ed5: cmp word ptr [eax + 0xd], cx
        if (R.cLE) { pc = 0x744edf; continue; } // 744ed9: jle 0x744edf
        pc = 0x744edb; continue;
      case 0x744edb:
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 744edb: mov word ptr [eax + 0xd], cx
        pc = 0x744edf; continue;
      case 0x744edf:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 744edf: mov edx, dword ptr [0xde1f54]
        R.push(0x1); // 744ee5: push 1
        R.push((R.esi >>> 0)); // 744ee7: push esi
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 744ee8: mov ecx, dword ptr [edx + 0x856]
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 744eee: call 0x842c00
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 744ef3: mov eax, dword ptr [0xae235c]
        R.push((R.eax >>> 0)); // 744ef8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 744ef9: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 744efe: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 744f04: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 744f07: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 744f0a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 744f0c: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 744f0e: add esp, 4
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 744f11: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 744f14: mov ecx, dword ptr [edx + ecx*4 + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 744f18: test ecx, ecx
        if (R.zf) { pc = 0x744f33; continue; } // 744f1a: je 0x744f33
        pc = 0x744f1c; continue;
      case 0x744f1c:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x53) | 0) >>> 0), 32); // 744f1c: cmp ecx, dword ptr [ebp + 0x53]
        if (!R.zf) { pc = 0x744f33; continue; } // 744f1f: jne 0x744f33
        pc = 0x744f21; continue;
      case 0x744f21:
        R.eax = (R.m.u32(((R.eax + 0xbf) | 0) >>> 0)) | 0; // 744f21: mov eax, dword ptr [eax + 0xbf]
        R.push(0x1); // 744f27: push 1
        R.push((R.esi >>> 0)); // 744f29: push esi
        R.push((R.eax >>> 0)); // 744f2a: push eax
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 744f2b: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 744f30: add esp, 0xc
        pc = 0x744f33; continue;
      case 0x744f33:
        R.push(0x0); // 744f33: push 0
        R.push(0x0); // 744f35: push 0
        R.push(0x1); // 744f37: push 1
        R.push(0x0); // 744f39: push 0
        R.push((R.ebp >>> 0)); // 744f3b: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 744f3c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 744f41: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 744f44: test eax, eax
        if (!R.zf) { pc = 0x744f57; continue; } // 744f46: jne 0x744f57
        pc = 0x744f48; continue;
      case 0x744f48:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 744f48: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 744f4c: push edi
        R.push((R.ecx >>> 0)); // 744f4d: push ecx
        R.push((R.ebp >>> 0)); // 744f4e: push ebp
        R.push((R.esi >>> 0)); // 744f4f: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 744f50: mov ecx, ebx
        R.call(0x741020, { n: 4, thisEcx: true, calleeClean: true }); // 744f52: call 0x741020
        pc = 0x744f57; continue;
      case 0x744f57:
        R.ecx = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 744f57: mov ecx, dword ptr [esp + 0x1b0]
        R.edi = (R.pop()) | 0; // 744f5e: pop edi
        R.esi = (R.pop()) | 0; // 744f5f: pop esi
        R.ebp = (R.pop()) | 0; // 744f60: pop ebp
        R.ebx = (R.pop()) | 0; // 744f61: pop ebx
        /* fs */ // 744f62: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1ac, 32)) | 0; // 744f69: add esp, 0x1ac
        return R.ret(4); // 744f6f: ret 0x10
      default: throw new Error(`f_744240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
