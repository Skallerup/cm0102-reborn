// 0x929390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_929390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x929390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x929390:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 929390: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 929396: push ebx
        R.push((R.esi >>> 0)); // 929397: push esi
        R.push((R.edi >>> 0)); // 929398: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 929399: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92939b: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 9293a2: cmp cl, 2
        if (!R.cL) { pc = 0x929632; continue; } // 9293a5: jge 0x929632
        pc = 0x9293ab; continue;
      case 0x9293ab:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9293ab: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9293b2: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9293b4: cmp eax, ebx
        if (R.zf) { pc = 0x9293be; continue; } // 9293b6: je 0x9293be
        pc = 0x9293b8; continue;
      case 0x9293b8:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 9293b8: mov dword ptr [eax], 1
        pc = 0x9293be; continue;
      case 0x9293be:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9293be: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9293c5: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9293cc: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x3e9, 32)) | 0; // 9293d0: add ecx, 0x3e9
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 9293d6: mov word ptr [eax], 3
        R.push(0xc3); // 9293db: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9293e0: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9293e3: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 9293e8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9293ea: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 9293ed: cmp esi, ebx
        if (!R.zf) { pc = 0x929423; continue; } // 9293ef: jne 0x929423
        pc = 0x9293f1; continue;
      case 0x9293f1:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 9293f1: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 9293f5: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 9293fc: push eax
        R.push((R.ecx >>> 0)); // 9293fd: push ecx
        R.push((R.ebx >>> 0)); // 9293fe: push ebx
        R.push((R.ebx >>> 0)); // 9293ff: push ebx
        R.push(0xad5764); // 929400: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 929405: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92940a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 92940d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 929411: lea eax, [esp + 0x10c]
        R.push(0x99); // 929418: push 0x99
        R.push((R.edx >>> 0)); // 92941d: push edx
        pc = 0x92969d; continue; // 92941e: jmp 0x92969d
      case 0x929423:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929423: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 929427: push 1
        R.push((R.ecx >>> 0)); // 929429: push ecx
        R.push(0x1); // 92942a: push 1
        R.push(0x6); // 92942c: push 6
        R.push((R.ebx >>> 0)); // 92942e: push ebx
        R.push(0x6); // 92942f: push 6
        R.push(0x1d); // 929431: push 0x1d
        R.push((R.ebx >>> 0)); // 929433: push ebx
        R.push((R.esi >>> 0)); // 929434: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 929435: call 0x68a160
        R.push((R.ebx >>> 0)); // 92943a: push ebx
        R.push(0xffffffff); // 92943b: push -1
        R.push(0xffffffff); // 92943d: push -1
        R.push(0xffffffff); // 92943f: push -1
        R.push(0x2); // 929441: push 2
        R.push((R.ebx >>> 0)); // 929443: push ebx
        R.push((R.esi >>> 0)); // 929444: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 929445: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92944a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92944e: add esp, 0x40
        R.push(0x1); // 929451: push 1
        R.push((R.edx >>> 0)); // 929453: push edx
        R.push(0x1); // 929454: push 1
        R.push(0x3); // 929456: push 3
        R.push((R.ebx >>> 0)); // 929458: push ebx
        R.push(0x7); // 929459: push 7
        R.push(0x2); // 92945b: push 2
        R.push(0x1); // 92945d: push 1
        R.push((R.esi >>> 0)); // 92945f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 929460: call 0x68a160
        R.push((R.ebx >>> 0)); // 929465: push ebx
        R.push(0xffffffff); // 929466: push -1
        R.push(0xffffffff); // 929468: push -1
        R.push(0xffffffff); // 92946a: push -1
        R.push(0x2); // 92946c: push 2
        R.push(0x1); // 92946e: push 1
        R.push((R.esi >>> 0)); // 929470: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 929471: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929476: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92947a: add esp, 0x40
        R.push(0x1); // 92947d: push 1
        R.push((R.eax >>> 0)); // 92947f: push eax
        R.push(0x1); // 929480: push 1
        R.push(0x6); // 929482: push 6
        R.push((R.ebx >>> 0)); // 929484: push ebx
        R.push(0x7); // 929485: push 7
        R.push(0x5); // 929487: push 5
        R.push(0x2); // 929489: push 2
        R.push((R.esi >>> 0)); // 92948b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 92948c: call 0x68a160
        R.push((R.ebx >>> 0)); // 929491: push ebx
        R.push(0xffffffff); // 929492: push -1
        R.push(0xffffffff); // 929494: push -1
        R.push(0xffffffff); // 929496: push -1
        R.push(0x2); // 929498: push 2
        R.push(0x2); // 92949a: push 2
        R.push((R.esi >>> 0)); // 92949c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 92949d: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9294a2: mov al, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9294a9: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 9294ac: cmp al, 0xff
        if (R.zf) { pc = 0x9295b7; continue; } // 9294ae: je 0x9295b7
        pc = 0x9294b4; continue;
      case 0x9294b4:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 9294b4: cmp al, bl
        if (R.zf) { pc = 0x92953d; continue; } // 9294b6: je 0x92953d
        pc = 0x9294bc; continue;
      case 0x9294bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 9294bc: cmp al, 1
        if (!R.zf) { pc = 0x929624; continue; } // 9294be: jne 0x929624
        pc = 0x9294c4; continue;
      case 0x9294c4:
        R.push(0x40); // 9294c4: push 0x40
        R.push(0x3); // 9294c6: push 3
        R.push(0x1); // 9294c8: push 1
        R.push(0x1); // 9294ca: push 1
        R.push((R.ebx >>> 0)); // 9294cc: push ebx
        R.push((R.ebx >>> 0)); // 9294cd: push ebx
        R.push((R.esi >>> 0)); // 9294ce: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 9294cf: call 0x68a1c0
        R.push(0x4); // 9294d4: push 4
        R.push(0x3); // 9294d6: push 3
        R.push(0x2); // 9294d8: push 2
        R.push(0x1); // 9294da: push 1
        R.push(0x1); // 9294dc: push 1
        R.push((R.ebx >>> 0)); // 9294de: push ebx
        R.push((R.esi >>> 0)); // 9294df: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 9294e0: call 0x68a1c0
        R.push(0x40); // 9294e5: push 0x40
        R.push(0x3); // 9294e7: push 3
        R.push(0x1); // 9294e9: push 1
        R.push(0x4); // 9294eb: push 4
        R.push((R.ebx >>> 0)); // 9294ed: push ebx
        R.push(0x1); // 9294ee: push 1
        R.push((R.esi >>> 0)); // 9294f0: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 9294f1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 9294f6: add esp, 0x54
        R.push(0x4); // 9294f9: push 4
        R.push(0x3); // 9294fb: push 3
        R.push(0x2); // 9294fd: push 2
        R.push(0x4); // 9294ff: push 4
        R.push(0x1); // 929501: push 1
        R.push(0x1); // 929503: push 1
        R.push((R.esi >>> 0)); // 929505: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 929506: call 0x68a1c0
        R.push(0x4); // 92950b: push 4
        R.push(0x3); // 92950d: push 3
        R.push(0x1); // 92950f: push 1
        R.push((R.ebx >>> 0)); // 929511: push ebx
        R.push((R.ebx >>> 0)); // 929512: push ebx
        R.push(0x2); // 929513: push 2
        R.push((R.esi >>> 0)); // 929515: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 929516: call 0x68a1c0
        R.push(0x40); // 92951b: push 0x40
        R.push(0x3); // 92951d: push 3
        R.push(0x2); // 92951f: push 2
        R.push((R.ebx >>> 0)); // 929521: push ebx
        R.push(0x1); // 929522: push 1
        R.push(0x2); // 929524: push 2
        R.push((R.esi >>> 0)); // 929526: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 929527: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92952c: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 92952f: mov eax, esi
        R.edi = (R.pop()) | 0; // 929531: pop edi
        R.esi = (R.pop()) | 0; // 929532: pop esi
        R.ebx = (R.pop()) | 0; // 929533: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 929534: add esp, 0x200
        return R.ret(4); // 92953a: ret 0x10
      case 0x92953d:
        R.push(0x4); // 92953d: push 4
        R.push(0x3); // 92953f: push 3
        R.push(0x1); // 929541: push 1
        R.push(0x6); // 929543: push 6
        R.push((R.ebx >>> 0)); // 929545: push ebx
        R.push((R.ebx >>> 0)); // 929546: push ebx
        R.push((R.esi >>> 0)); // 929547: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 929548: call 0x68a1c0
        R.push(0x4); // 92954d: push 4
        R.push(0x3); // 92954f: push 3
        R.push(0x2); // 929551: push 2
        R.push((R.ebx >>> 0)); // 929553: push ebx
        R.push(0x1); // 929554: push 1
        R.push((R.ebx >>> 0)); // 929556: push ebx
        R.push((R.esi >>> 0)); // 929557: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 929558: call 0x68a1c0
        R.push(0x40); // 92955d: push 0x40
        R.push(0x3); // 92955f: push 3
        R.push(0x1); // 929561: push 1
        R.push(0x3); // 929563: push 3
        R.push((R.ebx >>> 0)); // 929565: push ebx
        R.push(0x1); // 929566: push 1
        R.push((R.esi >>> 0)); // 929568: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 929569: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 92956e: add esp, 0x54
        R.push(0x4); // 929571: push 4
        R.push(0x3); // 929573: push 3
        R.push(0x2); // 929575: push 2
        R.push(0x3); // 929577: push 3
        R.push(0x1); // 929579: push 1
        R.push(0x1); // 92957b: push 1
        R.push((R.esi >>> 0)); // 92957d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92957e: call 0x68a1c0
        R.push(0x4); // 929583: push 4
        R.push(0x3); // 929585: push 3
        R.push(0x1); // 929587: push 1
        R.push(0x6); // 929589: push 6
        R.push((R.ebx >>> 0)); // 92958b: push ebx
        R.push(0x2); // 92958c: push 2
        R.push((R.esi >>> 0)); // 92958e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92958f: call 0x68a1c0
        R.push(0x40); // 929594: push 0x40
        R.push(0x3); // 929596: push 3
        R.push(0x2); // 929598: push 2
        R.push(0x6); // 92959a: push 6
        R.push(0x1); // 92959c: push 1
        R.push(0x2); // 92959e: push 2
        R.push((R.esi >>> 0)); // 9295a0: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 9295a1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 9295a6: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 9295a9: mov eax, esi
        R.edi = (R.pop()) | 0; // 9295ab: pop edi
        R.esi = (R.pop()) | 0; // 9295ac: pop esi
        R.ebx = (R.pop()) | 0; // 9295ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9295ae: add esp, 0x200
        return R.ret(4); // 9295b4: ret 0x10
      case 0x9295b7:
        R.push(0x4); // 9295b7: push 4
        R.push(0x3); // 9295b9: push 3
        R.push(0x1); // 9295bb: push 1
        R.push(0x5); // 9295bd: push 5
        R.push((R.ebx >>> 0)); // 9295bf: push ebx
        R.push((R.ebx >>> 0)); // 9295c0: push ebx
        R.push((R.esi >>> 0)); // 9295c1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 9295c2: call 0x68a1c0
        R.push(0x40); // 9295c7: push 0x40
        R.push(0x3); // 9295c9: push 3
        R.push(0x2); // 9295cb: push 2
        R.push(0x6); // 9295cd: push 6
        R.push(0x1); // 9295cf: push 1
        R.push((R.ebx >>> 0)); // 9295d1: push ebx
        R.push((R.esi >>> 0)); // 9295d2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 9295d3: call 0x68a1c0
        R.push(0x4); // 9295d8: push 4
        R.push(0x3); // 9295da: push 3
        R.push(0x1); // 9295dc: push 1
        R.push(0x2); // 9295de: push 2
        R.push((R.ebx >>> 0)); // 9295e0: push ebx
        R.push(0x1); // 9295e1: push 1
        R.push((R.esi >>> 0)); // 9295e3: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 9295e4: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 9295e9: add esp, 0x54
        R.push(0x40); // 9295ec: push 0x40
        R.push(0x3); // 9295ee: push 3
        R.push(0x2); // 9295f0: push 2
        R.push(0x2); // 9295f2: push 2
        R.push(0x1); // 9295f4: push 1
        R.push(0x1); // 9295f6: push 1
        R.push((R.esi >>> 0)); // 9295f8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 9295f9: call 0x68a1c0
        R.push(0x4); // 9295fe: push 4
        R.push(0x3); // 929600: push 3
        R.push(0x1); // 929602: push 1
        R.push(0x5); // 929604: push 5
        R.push((R.ebx >>> 0)); // 929606: push ebx
        R.push(0x2); // 929607: push 2
        R.push((R.esi >>> 0)); // 929609: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 92960a: call 0x68a1c0
        R.push(0x40); // 92960f: push 0x40
        R.push(0x3); // 929611: push 3
        R.push(0x2); // 929613: push 2
        R.push(0x5); // 929615: push 5
        R.push(0x1); // 929617: push 1
        R.push(0x2); // 929619: push 2
        R.push((R.esi >>> 0)); // 92961b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 92961c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 929621: add esp, 0x54
        pc = 0x929624; continue;
      case 0x929624:
        R.eax = ((R.esi >>> 0)) | 0; // 929624: mov eax, esi
        R.edi = (R.pop()) | 0; // 929626: pop edi
        R.esi = (R.pop()) | 0; // 929627: pop esi
        R.ebx = (R.pop()) | 0; // 929628: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 929629: add esp, 0x200
        return R.ret(4); // 92962f: ret 0x10
      case 0x929632:
        if (!R.zf) { pc = 0x9296cc; continue; } // 929632: jne 0x9296cc
        pc = 0x929638; continue;
      case 0x929638:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 929638: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92963f: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 929641: cmp eax, ebx
        if (R.zf) { pc = 0x929647; continue; } // 929643: je 0x929647
        pc = 0x929645; continue;
      case 0x929645:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 929645: mov dword ptr [eax], ebx
        pc = 0x929647; continue;
      case 0x929647:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 929647: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 92964e: mov edx, dword ptr [esp + 0x218]
        R.push(0x138); // 929655: push 0x138
        R.m.w16(((R.ecx) | 0) >>> 0, 0x3); // 92965a: mov word ptr [ecx], 3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92965f: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 929662: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 929667: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 929669: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 92966c: cmp esi, ebx
        if (!R.zf) { pc = 0x9296da; continue; } // 92966e: jne 0x9296da
        pc = 0x929670; continue;
      case 0x929670:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 929670: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 929677: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 92967b: push eax
        R.push((R.ecx >>> 0)); // 92967c: push ecx
        R.push((R.ebx >>> 0)); // 92967d: push ebx
        R.push((R.ebx >>> 0)); // 92967e: push ebx
        R.push(0xad5764); // 92967f: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 929684: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 929689: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 92968c: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 929693: lea eax, [esp + 0xc]
        R.push(0xd3); // 929697: push 0xd3
        R.push((R.edx >>> 0)); // 92969c: push edx
        pc = 0x92969d; continue;
      case 0x92969d:
        R.push((R.eax >>> 0)); // 92969d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92969e: call 0x90d130
        R.push((R.eax >>> 0)); // 9296a3: push eax
        R.push(0x9870e8); // 9296a4: push 0x9870e8
        R.push(0xae24d0); // 9296a9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9296ae: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9296b3: push ebx
        R.push(0xae24d0); // 9296b4: push 0xae24d0
        R.push(0x9870e0); // 9296b9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9296be: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9296c3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9296c6: mov dword ptr [0xb67a34], ebx
        pc = 0x9296cc; continue;
      case 0x9296cc:
        R.edi = (R.pop()) | 0; // 9296cc: pop edi
        R.esi = (R.pop()) | 0; // 9296cd: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9296ce: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9296d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9296d1: add esp, 0x200
        return R.ret(4); // 9296d7: ret 0x10
      case 0x9296da:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9296da: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 9296de: push ebp
        R.push((R.ecx >>> 0)); // 9296df: push ecx
        R.push(0x1); // 9296e0: push 1
        R.push((R.ebx >>> 0)); // 9296e2: push ebx
        R.push(0x7); // 9296e3: push 7
        R.push(0x7); // 9296e5: push 7
        R.push((R.ebx >>> 0)); // 9296e7: push ebx
        R.push((R.esi >>> 0)); // 9296e8: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9296e9: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9296ee: movsx edx, word ptr [edi + 0x40]
        R.push(0x40); // 9296f2: push 0x40
        R.push((R.edx >>> 0)); // 9296f4: push edx
        R.push(0x1); // 9296f5: push 1
        R.push(0x3); // 9296f7: push 3
        R.push((R.ebx >>> 0)); // 9296f9: push ebx
        R.push(0x7); // 9296fa: push 7
        R.push(0x9); // 9296fc: push 9
        R.push((R.ebx >>> 0)); // 9296fe: push ebx
        R.push((R.esi >>> 0)); // 9296ff: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 929700: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 929705: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92970b: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92970f: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x83); // 929713: mov word ptr [esi + 0xd], 0x83
        R.eax = (0x4) | 0; // 929719: mov eax, 4
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x17); // 92971e: mov byte ptr [esi + 0x17], 0x17
        R.ebp = (0x2) | 0; // 929722: mov ebp, 2
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 929727: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 92972b: mov word ptr [esi + 0x1a], bp
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92972f: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 929733: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 929737: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92973b: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 92973e: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929742: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 929745: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 929748: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 92974b: mov dword ptr [esi + 0x64], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92974e: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 929752: add esp, 0x40
        R.push((R.ecx >>> 0)); // 929755: push ecx
        R.push((R.eax >>> 0)); // 929756: push eax
        R.push((R.ebx >>> 0)); // 929757: push ebx
        R.push(0x7); // 929758: push 7
        R.push(0xa); // 92975a: push 0xa
        R.push(0x1); // 92975c: push 1
        R.push((R.esi >>> 0)); // 92975e: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92975f: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 929764: movsx edx, word ptr [edi + 0x40]
        R.push(0x4); // 929768: push 4
        R.push((R.edx >>> 0)); // 92976a: push edx
        R.push((R.ebp >>> 0)); // 92976b: push ebp
        R.push(0x6); // 92976c: push 6
        R.push((R.ebx >>> 0)); // 92976e: push ebx
        R.push(0x7); // 92976f: push 7
        R.push(0xc); // 929771: push 0xc
        R.push(0x1); // 929773: push 1
        R.push((R.esi >>> 0)); // 929775: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 929776: call 0x521eb0
        R.eax = (0x1) | 0; // 92977b: mov eax, 1
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 929780: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 929786: mov word ptr [esi + 0x71], ax
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92978a: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x83); // 92978e: mov word ptr [esi + 0x75], 0x83
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x17); // 929794: mov byte ptr [esi + 0x7f], 0x17
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 929798: mov word ptr [esi + 0x80], bp
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92979f: mov word ptr [esi + 0x82], ax
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9297a6: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9297ad: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9297b1: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9297b8: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9297be: mov byte ptr [esi + 0x89], al
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9297c4: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 9297ca: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, 0x5b8d80); // 9297d0: mov dword ptr [esi + 0xc8], 0x5b8d80
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, 0x4c4b40); // 9297da: mov dword ptr [esi + 0xcc], 0x4c4b40
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9297e4: add esp, 0x40
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9297e7: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 9297eb: push eax
        R.push(0x4); // 9297ec: push 4
        R.push((R.ebx >>> 0)); // 9297ee: push ebx
        R.push(0x7); // 9297ef: push 7
        R.push(0xa); // 9297f1: push 0xa
        R.push((R.ebp >>> 0)); // 9297f3: push ebp
        R.push((R.esi >>> 0)); // 9297f4: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9297f5: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9297fa: movsx ecx, word ptr [edi + 0x40]
        R.push(0x40); // 9297fe: push 0x40
        R.push((R.ecx >>> 0)); // 929800: push ecx
        R.push(0x1); // 929801: push 1
        R.push(0x6); // 929803: push 6
        R.push((R.ebx >>> 0)); // 929805: push ebx
        R.push(0x7); // 929806: push 7
        R.push(0xc); // 929808: push 0xc
        R.push((R.ebp >>> 0)); // 92980a: push ebp
        R.push((R.esi >>> 0)); // 92980b: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 92980c: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 929811: add esp, 0x40
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 929814: mov word ptr [esi + 0xd9], bp
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 92981b: mov word ptr [esi + 0xe8], bp
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x8c); // 929822: mov word ptr [esi + 0xd7], 0x8c
        R.ebp = (R.pop()) | 0; // 92982b: pop ebp
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92982c: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x83); // 929833: mov word ptr [esi + 0xdd], 0x83
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x17); // 92983c: mov byte ptr [esi + 0xe7], 0x17
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 929843: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92984c: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 929853: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92985a: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929861: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 929867: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92986e: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 929874: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, 0x3d0900); // 92987a: mov dword ptr [esi + 0x130], 0x3d0900
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, 0x2dc6c0); // 929884: mov dword ptr [esi + 0x134], 0x2dc6c0
        R.eax = ((R.esi >>> 0)) | 0; // 92988e: mov eax, esi
        R.edi = (R.pop()) | 0; // 929890: pop edi
        R.esi = (R.pop()) | 0; // 929891: pop esi
        R.ebx = (R.pop()) | 0; // 929892: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 929893: add esp, 0x200
        return R.ret(4); // 929899: ret 0x10
      default: throw new Error(`f_929390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
