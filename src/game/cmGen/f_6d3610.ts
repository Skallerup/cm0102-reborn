// 0x6d3610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d3610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d3610;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d3610:
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 6d3610: sub esp, 0x3c
        R.eax = (0x2) | 0; // 6d3613: mov eax, 2
        R.push((R.esi >>> 0)); // 6d3618: push esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d3619: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d361d: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6d3621: mov eax, dword ptr [esp + 0x44]
        R.push((R.edi >>> 0)); // 6d3625: push edi
        R.edi = (R.m.u32(((R.eax + 0x1b) | 0) >>> 0)) | 0; // 6d3626: mov edi, dword ptr [eax + 0x1b]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d3629: test edi, edi
        if (R.zf) { pc = 0x6d3dd3; continue; } // 6d362b: je 0x6d3dd3
        pc = 0x6d3631; continue;
      case 0x6d3631:
        R.esi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d3631: mov esi, dword ptr [edi + 0x69]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d3634: test esi, esi
        if (R.zf) { pc = 0x6d3dd3; continue; } // 6d3636: je 0x6d3dd3
        pc = 0x6d363c; continue;
      case 0x6d363c:
        R.push((R.ebx >>> 0)); // 6d363c: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d363d: mov ebx, dword ptr [esp + 0x58]
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0xfffffffe, 32); // 6d3641: cmp dword ptr [ebx], -2
        if (!R.zf) { pc = 0x6d364a; continue; } // 6d3644: jne 0x6d364a
        pc = 0x6d3646; continue;
      case 0x6d3646:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6d3646: mov bl, 5
        pc = 0x6d368e; continue; // 6d3648: jmp 0x6d368e
      case 0x6d364a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d364a: mov al, byte ptr [ebx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d364d: test al, al
        if (R.zf) { pc = 0x6d3681; continue; } // 6d364f: je 0x6d3681
        pc = 0x6d3651; continue;
      case 0x6d3651:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d3651: mov ecx, dword ptr [esp + 0x54]
        R.eax = (0x10624dd3) | 0; // 6d3655: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d365a: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3661: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6d3663: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 6d3666: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 6d3668: mov eax, edx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 6d366a: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d366d: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3670: add eax, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3672: movsx ecx, word ptr [edx + 0x69]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3676: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3678: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3679: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6d367b: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 6d367d: sar ebx, 1
        pc = 0x6d3687; continue; // 6d367f: jmp 0x6d3687
      case 0x6d3681:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 6d3681: mov edx, dword ptr [ebx + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3684: mov bl, byte ptr [edx + 0x69]
        pc = 0x6d3687; continue;
      case 0x6d3687:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6d3687: cmp bl, 0x14
        if (R.cLE) { pc = 0x6d368e; continue; } // 6d368a: jle 0x6d368e
        pc = 0x6d368c; continue;
      case 0x6d368c:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6d368c: mov bl, 0x14
        pc = 0x6d368e; continue;
      case 0x6d368e:
        R.ecx = (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d368e: movsx ecx, word ptr [esi + 0xa]
        R.eax = (0x10624dd3) | 0; // 6d3692: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3697: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d3699: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d369c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d369e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d36a1: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d36a3: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d36a6: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d36ad; continue; } // 6d36a9: jge 0x6d36ad
        pc = 0x6d36ab; continue;
      case 0x6d36ab:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d36ab: mov dl, 0x16
        pc = 0x6d36ad; continue;
      case 0x6d36ad:
        R.esi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6d36ad: mov esi, dword ptr [esp + 0x50]
        R.push((R.ebp >>> 0)); // 6d36b1: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d36b2: movsx bp, bl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d36b6: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d36ba: sub eax, ebp
        R.push((R.esi >>> 0)); // 6d36bc: push esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d36bd: mov dword ptr [esp + 0x2c], eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d36c1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d36c6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d36c9: test eax, eax
        if (!R.zf) { pc = 0x6d3757; continue; } // 6d36cb: jne 0x6d3757
        pc = 0x6d36d1; continue;
      case 0x6d36d1:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6d36d1: mov ecx, dword ptr [esp + 0x5c]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xfffffffe, 32); // 6d36d5: cmp dword ptr [ecx], -2
        if (!R.zf) { pc = 0x6d36e6; continue; } // 6d36d8: jne 0x6d36e6
        pc = 0x6d36da; continue;
      case 0x6d36da:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6d36da: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d36dd: test eax, eax
        if (R.zf) { pc = 0x6d36e6; continue; } // 6d36df: je 0x6d36e6
        pc = 0x6d36e1; continue;
      case 0x6d36e1:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x1a) | 0) >>> 0), 32); // 6d36e1: cmp eax, dword ptr [edi + 0x1a]
        if (R.zf) { pc = 0x6d3757; continue; } // 6d36e4: je 0x6d3757
        pc = 0x6d36e6; continue;
      case 0x6d36e6:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6d36e6: mov eax, dword ptr [ecx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d36e9: test eax, eax
        if (R.zf) { pc = 0x6d36f7; continue; } // 6d36eb: je 0x6d36f7
        pc = 0x6d36ed; continue;
      case 0x6d36ed:
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 6d36ed: mov ecx, dword ptr [eax + 0x5d]
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 6d36f0: mov eax, dword ptr [edi + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d36f3: cmp ecx, eax
        if (R.zf) { pc = 0x6d3757; continue; } // 6d36f5: je 0x6d3757
        pc = 0x6d36f7; continue;
      case 0x6d36f7:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6d36f7: mov edx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 6d36fa: mov eax, dword ptr [edi + 0x1a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d36fd: cmp edx, eax
        if (R.zf) { pc = 0x6d3757; continue; } // 6d36ff: je 0x6d3757
        pc = 0x6d3701; continue;
      case 0x6d3701:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d3701: mov eax, dword ptr [edi + 0x69]
        R.ecx = (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3704: movsx ecx, word ptr [eax + 8]
        R.eax = (0x10624dd3) | 0; // 6d3708: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d370d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d370f: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 6d3712: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d3714: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d3717: add edx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d3719: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d371c: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d3723; continue; } // 6d371f: jge 0x6d3723
        pc = 0x6d3721; continue;
      case 0x6d3721:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d3721: mov dl, 0x16
        pc = 0x6d3723; continue;
      case 0x6d3723:
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d3723: lea eax, [ebp + ebp*4]
        R.ecx = (0xca) | 0; // 6d3727: mov ecx, 0xca
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d372c: movsx dx, dl
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d3730: shl eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d3732: sub ecx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d3734: sub edx, ebp
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3736: movsx eax, cx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3739: movsx ecx, dx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d373c: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d373e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d373f: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6d3741: sar eax, 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 6d3743: cmp ax, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d3747: mov dword ptr [esp + 0x10], eax
        if (!R.cL) { pc = 0x6d378b; continue; } // 6d374b: jge 0x6d378b
        pc = 0x6d374d; continue;
      case 0x6d374d:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x4); // 6d374d: mov dword ptr [esp + 0x10], 4
        pc = 0x6d378b; continue; // 6d3755: jmp 0x6d378b
      case 0x6d3757:
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d3757: mov edx, dword ptr [edi + 0x69]
        R.eax = (0x10624dd3) | 0; // 6d375a: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d375f: movsx ecx, word ptr [edx + 8]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d3763: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d3765: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d3768: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d376a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d376d: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d376f: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 6d3772: cmp dl, 0x16
        if (!R.cL) { pc = 0x6d3779; continue; } // 6d3775: jge 0x6d3779
        pc = 0x6d3777; continue;
      case 0x6d3777:
        R.edx = ((R.edx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 6d3777: mov dl, 0x16
        pc = 0x6d3779; continue;
      case 0x6d3779:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d3779: movsx ax, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d377d: sub eax, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x1); // 6d377f: mov dword ptr [esp + 0x24], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d3787: mov dword ptr [esp + 0x10], eax
        pc = 0x6d378b; continue;
      case 0x6d378b:
        R.push((R.esi >>> 0)); // 6d378b: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d378c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d3791: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d3794: test eax, eax
        if (R.zf) { pc = 0x6d37cd; continue; } // 6d3796: je 0x6d37cd
        pc = 0x6d3798; continue;
      case 0x6d3798:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d3798: mov ecx, dword ptr [edi + 0x69]
        R.eax = (0x10624dd3) | 0; // 6d379b: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d37a0: movsx ecx, word ptr [ecx + 0xc]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d37a4: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d37a6: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d37a9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d37ab: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d37ae: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d37b0: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d37b3: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d37ba; continue; } // 6d37b6: jge 0x6d37ba
        pc = 0x6d37b8; continue;
      case 0x6d37b8:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d37b8: mov dl, 0x15
        pc = 0x6d37ba; continue;
      case 0x6d37ba:
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d37ba: movsx si, dl
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d37be: sub esi, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6d37c0: mov dword ptr [esp + 0x20], 1
        pc = 0x6d3911; continue; // 6d37c8: jmp 0x6d3911
      case 0x6d37cd:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6d37cd: mov ecx, dword ptr [esp + 0x5c]
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0x8, 8); // 6d37d1: cmp byte ptr [ecx + 0x3a], 8
        if (!R.zf) { pc = 0x6d3904; continue; } // 6d37d5: jne 0x6d3904
        pc = 0x6d37db; continue;
      case 0x6d37db:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d37db: mov ax, word ptr [ecx + 0x32]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6d37df: mov dword ptr [esp + 0x20], 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 6d37e7: cmp ax, 0x41f
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d37eb: je 0x6d38d9
        pc = 0x6d37f1; continue;
      case 0x6d37f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x420, 16); // 6d37f1: cmp ax, 0x420
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d37f5: je 0x6d38d9
        pc = 0x6d37fb; continue;
      case 0x6d37fb:
        R.sub(((R.eax >>> 0) & 0xffff), 0x421, 16); // 6d37fb: cmp ax, 0x421
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d37ff: je 0x6d38d9
        pc = 0x6d3805; continue;
      case 0x6d3805:
        R.sub(((R.eax >>> 0) & 0xffff), 0x422, 16); // 6d3805: cmp ax, 0x422
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d3809: je 0x6d38d9
        pc = 0x6d380f; continue;
      case 0x6d380f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x423, 16); // 6d380f: cmp ax, 0x423
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d3813: je 0x6d38d9
        pc = 0x6d3819; continue;
      case 0x6d3819:
        R.sub(((R.eax >>> 0) & 0xffff), 0x424, 16); // 6d3819: cmp ax, 0x424
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d381d: je 0x6d38d9
        pc = 0x6d3823; continue;
      case 0x6d3823:
        R.sub(((R.eax >>> 0) & 0xffff), 0x425, 16); // 6d3823: cmp ax, 0x425
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d3827: je 0x6d38d9
        pc = 0x6d382d; continue;
      case 0x6d382d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x426, 16); // 6d382d: cmp ax, 0x426
        if (R.zf) { pc = 0x6d38d9; continue; } // 6d3831: je 0x6d38d9
        pc = 0x6d3837; continue;
      case 0x6d3837:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d3837: mov ax, word ptr [ecx + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6d383b: cmp ax, 0x78
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d383f: je 0x6d38a1
        pc = 0x6d3841; continue;
      case 0x6d3841:
        R.sub(((R.eax >>> 0) & 0xffff), 0x79, 16); // 6d3841: cmp ax, 0x79
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3845: je 0x6d38a1
        pc = 0x6d3847; continue;
      case 0x6d3847:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7a, 16); // 6d3847: cmp ax, 0x7a
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d384b: je 0x6d38a1
        pc = 0x6d384d; continue;
      case 0x6d384d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7b, 16); // 6d384d: cmp ax, 0x7b
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3851: je 0x6d38a1
        pc = 0x6d3853; continue;
      case 0x6d3853:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 6d3853: cmp ax, 0x7c
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3857: je 0x6d38a1
        pc = 0x6d3859; continue;
      case 0x6d3859:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6d3859: cmp ax, 0x82
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d385d: je 0x6d38a1
        pc = 0x6d385f; continue;
      case 0x6d385f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x83, 16); // 6d385f: cmp ax, 0x83
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3863: je 0x6d38a1
        pc = 0x6d3865; continue;
      case 0x6d3865:
        R.sub(((R.eax >>> 0) & 0xffff), 0x84, 16); // 6d3865: cmp ax, 0x84
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3869: je 0x6d38a1
        pc = 0x6d386b; continue;
      case 0x6d386b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x85, 16); // 6d386b: cmp ax, 0x85
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d386f: je 0x6d38a1
        pc = 0x6d3871; continue;
      case 0x6d3871:
        R.sub(((R.eax >>> 0) & 0xffff), 0x86, 16); // 6d3871: cmp ax, 0x86
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3875: je 0x6d38a1
        pc = 0x6d3877; continue;
      case 0x6d3877:
        R.sub(((R.eax >>> 0) & 0xffff), 0x87, 16); // 6d3877: cmp ax, 0x87
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d387b: je 0x6d38a1
        pc = 0x6d387d; continue;
      case 0x6d387d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6d387d: cmp ax, 0x96
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3881: je 0x6d38a1
        pc = 0x6d3883; continue;
      case 0x6d3883:
        R.sub(((R.eax >>> 0) & 0xffff), 0x97, 16); // 6d3883: cmp ax, 0x97
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3887: je 0x6d38a1
        pc = 0x6d3889; continue;
      case 0x6d3889:
        R.sub(((R.eax >>> 0) & 0xffff), 0x98, 16); // 6d3889: cmp ax, 0x98
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d388d: je 0x6d38a1
        pc = 0x6d388f; continue;
      case 0x6d388f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x99, 16); // 6d388f: cmp ax, 0x99
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3893: je 0x6d38a1
        pc = 0x6d3895; continue;
      case 0x6d3895:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9a, 16); // 6d3895: cmp ax, 0x9a
        if (R.zf) { pc = 0x6d38a1; continue; } // 6d3899: je 0x6d38a1
        pc = 0x6d389b; continue;
      case 0x6d389b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9b, 16); // 6d389b: cmp ax, 0x9b
        if (!R.zf) { pc = 0x6d3904; continue; } // 6d389f: jne 0x6d3904
        pc = 0x6d38a1; continue;
      case 0x6d38a1:
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d38a1: mov edx, dword ptr [edi + 0x69]
        R.eax = (0x10624dd3) | 0; // 6d38a4: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d38a9: movsx ecx, word ptr [edx + 0xc]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d38ad: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d38af: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d38b2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d38b4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d38b7: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d38b9: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d38bc: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d38c3; continue; } // 6d38bf: jge 0x6d38c3
        pc = 0x6d38c1; continue;
      case 0x6d38c1:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d38c1: mov dl, 0x15
        pc = 0x6d38c3; continue;
      case 0x6d38c3:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6d38c3: mov ecx, dword ptr [esp + 0x5c]
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d38c7: movsx si, dl
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6d38cb: mov eax, dword ptr [ecx + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d38ce: mov bl, byte ptr [eax + 0x69]
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d38d1: movsx bp, bl
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d38d5: sub esi, ebp
        pc = 0x6d3911; continue; // 6d38d7: jmp 0x6d3911
      case 0x6d38d9:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d38d9: mov ecx, dword ptr [edi + 0x69]
        R.eax = (0x10624dd3) | 0; // 6d38dc: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d38e1: movsx ecx, word ptr [ecx + 0xc]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d38e5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d38e7: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d38ea: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d38ec: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d38ef: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 6d38f1: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 6d38f4: cmp dl, 0x15
        if (!R.cL) { pc = 0x6d38fb; continue; } // 6d38f7: jge 0x6d38fb
        pc = 0x6d38f9; continue;
      case 0x6d38f9:
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6d38f9: mov dl, 0x15
        pc = 0x6d38fb; continue;
      case 0x6d38fb:
        R.esi = ((R.esi & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d38fb: movsx si, dl
        R.esi = (R.sub((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d38ff: sub esi, ebp
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d3901: inc esi
        pc = 0x6d3911; continue; // 6d3902: jmp 0x6d3911
      case 0x6d3904:
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d3904: lea ecx, [ebp + ebp*4]
        R.esi = (0xca) | 0; // 6d3908: mov esi, 0xca
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6d390d: shl ecx, 1
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d390f: sub esi, ecx
        pc = 0x6d3911; continue;
      case 0x6d3911:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3911: mov al, byte ptr [esp + 0x64]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d3915: mov ecx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d391b: test al, al
        if (R.zf) { pc = 0x6d3937; continue; } // 6d391d: je 0x6d3937
        pc = 0x6d391f; continue;
      case 0x6d391f:
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d391f: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3922: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3928: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d392a: test ah, 0x40
        if (!R.zf) { pc = 0x6d394f; continue; } // 6d392d: jne 0x6d394f
        pc = 0x6d392f; continue;
      case 0x6d392f:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d392f: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d3932: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d3955; continue; // 6d3935: jmp 0x6d3955
      case 0x6d3937:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6d3937: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d393a: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3940: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3942: test ah, 0x40
        if (!R.zf) { pc = 0x6d394f; continue; } // 6d3945: jne 0x6d394f
        pc = 0x6d3947; continue;
      case 0x6d3947:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6d3947: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6d394a: fdiv qword ptr [ecx + 0x18]
        pc = 0x6d3955; continue; // 6d394d: jmp 0x6d3955
      case 0x6d394f:
        R.fpush(6.8); // 6d394f: fld qword ptr [0x968998]
        pc = 0x6d3955; continue;
      case 0x6d3955:
        R.st[0] = R.f32(((R.esp + 0x60) | 0)) - R.st[0]; // 6d3955: fsubr dword ptr [esp + 0x60]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d3959: movsx edx, bl
        R.st[0] = R.st[0] * 1.2999999523162842; // 6d395c: fmul dword ptr [0x96d490]
        R.edi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d3962: mov edi, dword ptr [edi + 0x69]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 6d3965: mov dword ptr [esp + 0x58], edx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6d3969: fild dword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d396d: mov ax, word ptr [edi + 8]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d3971: mov dword ptr [esp + 0x2c], eax
        R.st[0] = R.st[0] * 0.5; // 6d3975: fmul qword ptr [0x968968]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d397b: movsx eax, ax
        R.st[0] = R.st[0] + 5.0; // 6d397e: fadd qword ptr [0x9688a0]
        R.fpush(R.st[1]); // 6d3984: fld st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6d3986: fmulp st(1)
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d3988: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] * 50.0; // 6d398c: fmul qword ptr [0x968ff8]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6d3992: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 6d3996: fst qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] + R.st[1]; // 6d399a: fadd st(1)
        R.ftol(); // 6d399c: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6d39a1: mov ebx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d39a3: mov ax, word ptr [edi + 0xa]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d39a7: movsx ecx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6d39aa: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6d39ae: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6d39b2: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); // 6d39b6: fst qword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[1]; // 6d39ba: fadd st(1)
        R.ftol(); // 6d39bc: call 0x945640
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d39c1: mov di, word ptr [edi + 0xc]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d39c5: mov dword ptr [esp + 0x5c], eax
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d39c9: movsx edx, di
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6d39cc: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6d39d0: mov dword ptr [esp + 0x30], edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d39d4: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); // 6d39d8: fst qword ptr [esp + 0x44]
        R.st[0] = R.st[0] + R.st[1]; // 6d39dc: fadd st(1)
        R.ftol(); // 6d39de: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6d39e3: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d39e5: mov al, byte ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d39e9: test al, al
        R.fpop(); // 6d39eb: fstp st(0)
        if (R.zf) { pc = 0x6d3ae3; continue; } // 6d39ed: je 0x6d3ae3
        pc = 0x6d39f3; continue;
      case 0x6d39f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d39f3: mov al, byte ptr [esp + 0x64]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d39f7: mov ecx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d39fd: test al, al
        if (R.zf) { pc = 0x6d3a19; continue; } // 6d39ff: je 0x6d3a19
        pc = 0x6d3a01; continue;
      case 0x6d3a01:
        R.fpush(R.f64(((R.ecx + 0x28) | 0))); // 6d3a01: fld qword ptr [ecx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3a04: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3a0a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3a0c: test ah, 0x40
        if (!R.zf) { pc = 0x6d3a31; continue; } // 6d3a0f: jne 0x6d3a31
        pc = 0x6d3a11; continue;
      case 0x6d3a11:
        R.fpush(R.f64(((R.ecx + 0x20) | 0))); // 6d3a11: fld qword ptr [ecx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x28) | 0)); // 6d3a14: fdiv qword ptr [ecx + 0x28]
        pc = 0x6d3a37; continue; // 6d3a17: jmp 0x6d3a37
      case 0x6d3a19:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6d3a19: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3a1c: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3a22: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3a24: test ah, 0x40
        if (!R.zf) { pc = 0x6d3a31; continue; } // 6d3a27: jne 0x6d3a31
        pc = 0x6d3a29; continue;
      case 0x6d3a29:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6d3a29: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6d3a2c: fdiv qword ptr [ecx + 0x18]
        pc = 0x6d3a37; continue; // 6d3a2f: jmp 0x6d3a37
      case 0x6d3a31:
        R.fpush(6.8); // 6d3a31: fld qword ptr [0x968998]
        pc = 0x6d3a37; continue;
      case 0x6d3a37:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d3a37: mov eax, dword ptr [esp + 0x58]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3a3b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3a3e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3a41: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d3a44: shl eax, 1
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 6d3a46: mov dword ptr [esp + 0x68], eax
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 6d3a4a: fild dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d3a4e: fmul dword ptr [esp + 0x60]
        R.st[0] = R.st[0] / R.st[1]; // 6d3a52: fdiv st(1)
        R.ftol(); // 6d3a54: call 0x945640
        R.fpop(); // 6d3a59: fstp st(0)
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3a5b: fcomp dword ptr [0x968970]
        R.ecx = ((R.eax >>> 0)) | 0; // 6d3a61: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3a63: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d3a65: test ah, 1
        if (R.zf) { pc = 0x6d3ac8; continue; } // 6d3a68: je 0x6d3ac8
        pc = 0x6d3a6a; continue;
      case 0x6d3a6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d3a6a: mov al, byte ptr [esp + 0x64]
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6d3a6e: mov edx, dword ptr [0xb74350]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d3a74: test al, al
        if (R.zf) { pc = 0x6d3a90; continue; } // 6d3a76: je 0x6d3a90
        pc = 0x6d3a78; continue;
      case 0x6d3a78:
        R.fpush(R.f64(((R.edx + 0x28) | 0))); // 6d3a78: fld qword ptr [edx + 0x28]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3a7b: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3a81: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3a83: test ah, 0x40
        if (!R.zf) { pc = 0x6d3aa8; continue; } // 6d3a86: jne 0x6d3aa8
        pc = 0x6d3a88; continue;
      case 0x6d3a88:
        R.fpush(R.f64(((R.edx + 0x20) | 0))); // 6d3a88: fld qword ptr [edx + 0x20]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x28) | 0)); // 6d3a8b: fdiv qword ptr [edx + 0x28]
        pc = 0x6d3aae; continue; // 6d3a8e: jmp 0x6d3aae
      case 0x6d3a90:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6d3a90: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6d3a93: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3a99: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6d3a9b: test ah, 0x40
        if (!R.zf) { pc = 0x6d3aa8; continue; } // 6d3a9e: jne 0x6d3aa8
        pc = 0x6d3aa0; continue;
      case 0x6d3aa0:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 6d3aa0: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 6d3aa3: fdiv qword ptr [edx + 0x18]
        pc = 0x6d3aae; continue; // 6d3aa6: jmp 0x6d3aae
      case 0x6d3aa8:
        R.fpush(6.8); // 6d3aa8: fld qword ptr [0x968998]
        pc = 0x6d3aae; continue;
      case 0x6d3aae:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3aae: movsx ecx, cx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6d3ab1: mov dword ptr [esp + 0x64], ecx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6d3ab5: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x60) | 0)); // 6d3ab9: fmul dword ptr [esp + 0x60]
        R.st[0] = R.st[0] / R.st[1]; // 6d3abd: fdiv st(1)
        R.ftol(); // 6d3abf: call 0x945640
        R.fpop(); // 6d3ac4: fstp st(0)
        R.ecx = ((R.eax >>> 0)) | 0; // 6d3ac6: mov ecx, eax
        pc = 0x6d3ac8; continue;
      case 0x6d3ac8:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x5c) | 0) >>> 0), 16); // 6d3ac8: cmp cx, word ptr [esp + 0x5c]
        if (R.cLE) { pc = 0x6d3ad3; continue; } // 6d3acd: jle 0x6d3ad3
        pc = 0x6d3acf; continue;
      case 0x6d3acf:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 6d3acf: mov dword ptr [esp + 0x5c], ecx
        pc = 0x6d3ad3; continue;
      case 0x6d3ad3:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d3ad3: cmp cx, bx
        if (R.cLE) { pc = 0x6d3ada; continue; } // 6d3ad6: jle 0x6d3ada
        pc = 0x6d3ad8; continue;
      case 0x6d3ad8:
        R.ebx = ((R.ecx >>> 0)) | 0; // 6d3ad8: mov ebx, ecx
        pc = 0x6d3ada; continue;
      case 0x6d3ada:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6d3ada: cmp cx, di
        if (R.cLE) { pc = 0x6d3ae5; continue; } // 6d3add: jle 0x6d3ae5
        pc = 0x6d3adf; continue;
      case 0x6d3adf:
        R.edi = ((R.ecx >>> 0)) | 0; // 6d3adf: mov edi, ecx
        pc = 0x6d3ae5; continue; // 6d3ae1: jmp 0x6d3ae5
      case 0x6d3ae3:
        R.fpop(); // 6d3ae3: fstp st(0)
        pc = 0x6d3ae5; continue;
      case 0x6d3ae5:
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3ae5: movsx ecx, word ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 6d3aea: fld qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.0001; // 6d3aee: fmul qword ptr [0x96a5c0]
        R.edx = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3af4: movsx edx, word ptr [esp + 0x5c]
        R.st[0] = 2.0 - R.st[0]; // 6d3af9: fsubr qword ptr [0x968950]
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d3aff: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d3b02: imul eax, dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x68) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3b07: fstp dword ptr [esp + 0x68]
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6d3b0b: fld qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.0001; // 6d3b0f: fmul qword ptr [0x96a5c0]
        R.st[0] = 2.0 - R.st[0]; // 6d3b15: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3b1b: fstp dword ptr [esp + 0x60]
        R.fpush(R.f64(((R.esp + 0x44) | 0))); // 6d3b1f: fld qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.0001; // 6d3b23: fmul qword ptr [0x96a5c0]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3b29: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3b2b: cdq 
        R.st[0] = 2.0 - R.st[0]; // 6d3b2c: fsubr qword ptr [0x968950]
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3b32: idiv ecx
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3b34: movsx ecx, word ptr [esp + 0x10]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3b39: fstp dword ptr [esp + 0x10]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3b3d: movsx edx, bx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d3b40: mov dword ptr [esp + 0x5c], eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d3b44: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d3b47: imul eax, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3b4c: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3b4e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3b4f: idiv ecx
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3b51: movsx ecx, si
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3b54: movsx edx, di
        R.ebx = ((R.eax >>> 0)) | 0; // 6d3b57: mov ebx, eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 6d3b59: lea eax, [ecx - 1]
        { const p = BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d3b5c: imul eax, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d3b61: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3b63: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3b64: idiv ecx
        R.edi = ((R.eax >>> 0)) | 0; // 6d3b66: mov edi, eax
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6d3b68: lea eax, [ebp + ebp*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3b6c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3b6f: lea eax, [eax + eax*4]
        R.esi = (((R.eax * 4 + 0xfa0) | 0)) | 0; // 6d3b72: lea esi, [eax*4 + 0xfa0]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x54) | 0) >>> 0), 16); // 6d3b79: cmp si, word ptr [esp + 0x54]
        R.ecx = ((R.esi >>> 0)) | 0; // 6d3b7e: mov ecx, esi
        if (!R.cLE) { pc = 0x6d3b86; continue; } // 6d3b80: jg 0x6d3b86
        pc = 0x6d3b82; continue;
      case 0x6d3b82:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d3b82: mov ecx, dword ptr [esp + 0x54]
        pc = 0x6d3b86; continue;
      case 0x6d3b86:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6d3b86: mov eax, dword ptr [esp + 0x5c]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d3b8a: cmp ax, cx
        if (R.cL) { pc = 0x6d3b9a; continue; } // 6d3b8d: jl 0x6d3b9a
        pc = 0x6d3b8f; continue;
      case 0x6d3b8f:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d3b8f: mov eax, dword ptr [esp + 0x54]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3b93: cmp si, ax
        if (R.cLE) { pc = 0x6d3b9a; continue; } // 6d3b96: jle 0x6d3b9a
        pc = 0x6d3b98; continue;
      case 0x6d3b98:
        R.eax = ((R.esi >>> 0)) | 0; // 6d3b98: mov eax, esi
        pc = 0x6d3b9a; continue;
      case 0x6d3b9a:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6d3b9a: fild dword ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3b9e: movsx eax, ax
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3ba1: fstp dword ptr [esp + 0x5c]
        R.fpush(R.f32(((R.esp + 0x68) | 0))); // 6d3ba5: fld dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * 250.0; // 6d3ba9: fmul dword ptr [0x96d210]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d3baf: mov dword ptr [esp + 0x64], eax
        R.st[0] = R.f32(((R.esp + 0x5c) | 0)) - R.st[0]; // 6d3bb3: fsubr dword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6d3bb7: fild dword ptr [esp + 0x64]
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3bbb: fstp dword ptr [esp + 0x64]
        R.fcom(R.st[0], R.f32(((R.esp + 0x64) | 0))); // 6d3bbf: fcom dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3bc3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d3bc5: test ah, 0x41
        if (R.zf) { pc = 0x6d3beb; continue; } // 6d3bc8: je 0x6d3beb
        pc = 0x6d3bca; continue;
      case 0x6d3bca:
        R.fpop(); // 6d3bca: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x68) | 0))); // 6d3bcc: fld dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * 300.0; // 6d3bd0: fmul dword ptr [0x96d20c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x5c) | 0)); // 6d3bd6: fadd dword ptr [esp + 0x5c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x64) | 0))); // 6d3bda: fcom dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3bde: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d3be0: test ah, 1
        if (!R.zf) { pc = 0x6d3beb; continue; } // 6d3be3: jne 0x6d3beb
        pc = 0x6d3be5; continue;
      case 0x6d3be5:
        R.fpop(); // 6d3be5: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x64) | 0))); // 6d3be7: fld dword ptr [esp + 0x64]
        pc = 0x6d3beb; continue;
      case 0x6d3beb:
        R.ftol(); // 6d3beb: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6d3bf0: mov ebp, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d3bf4: mov dword ptr [esp + 0x5c], eax
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d3bf8: cmp si, bp
        R.eax = ((R.esi >>> 0)) | 0; // 6d3bfb: mov eax, esi
        if (!R.cLE) { pc = 0x6d3c01; continue; } // 6d3bfd: jg 0x6d3c01
        pc = 0x6d3bff; continue;
      case 0x6d3bff:
        R.eax = ((R.ebp >>> 0)) | 0; // 6d3bff: mov eax, ebp
        pc = 0x6d3c01; continue;
      case 0x6d3c01:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3c01: cmp bx, ax
        if (R.cL) { pc = 0x6d3c0f; continue; } // 6d3c04: jl 0x6d3c0f
        pc = 0x6d3c06; continue;
      case 0x6d3c06:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d3c06: cmp si, bp
        R.ebx = ((R.esi >>> 0)) | 0; // 6d3c09: mov ebx, esi
        if (!R.cLE) { pc = 0x6d3c0f; continue; } // 6d3c0b: jg 0x6d3c0f
        pc = 0x6d3c0d; continue;
      case 0x6d3c0d:
        R.ebx = ((R.ebp >>> 0)) | 0; // 6d3c0d: mov ebx, ebp
        pc = 0x6d3c0f; continue;
      case 0x6d3c0f:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6d3c0f: fild dword ptr [esp + 0x18]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3c13: movsx ecx, bx
        R.m.wf32(((R.esp + 0x68) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3c16: fstp dword ptr [esp + 0x68]
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d3c1a: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 250.0; // 6d3c1e: fmul dword ptr [0x96d210]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6d3c24: mov dword ptr [esp + 0x64], ecx
        R.st[0] = R.f32(((R.esp + 0x68) | 0)) - R.st[0]; // 6d3c28: fsubr dword ptr [esp + 0x68]
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6d3c2c: fild dword ptr [esp + 0x64]
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3c30: fstp dword ptr [esp + 0x64]
        R.fcom(R.st[0], R.f32(((R.esp + 0x64) | 0))); // 6d3c34: fcom dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3c38: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d3c3a: test ah, 0x41
        if (R.zf) { pc = 0x6d3c60; continue; } // 6d3c3d: je 0x6d3c60
        pc = 0x6d3c3f; continue;
      case 0x6d3c3f:
        R.fpop(); // 6d3c3f: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6d3c41: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 375.0; // 6d3c45: fmul dword ptr [0x96d208]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x68) | 0)); // 6d3c4b: fadd dword ptr [esp + 0x68]
        R.fcom(R.st[0], R.f32(((R.esp + 0x64) | 0))); // 6d3c4f: fcom dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3c53: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d3c55: test ah, 1
        if (!R.zf) { pc = 0x6d3c60; continue; } // 6d3c58: jne 0x6d3c60
        pc = 0x6d3c5a; continue;
      case 0x6d3c5a:
        R.fpop(); // 6d3c5a: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x64) | 0))); // 6d3c5c: fld dword ptr [esp + 0x64]
        pc = 0x6d3c60; continue;
      case 0x6d3c60:
        R.ftol(); // 6d3c60: call 0x945640
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6d3c65: mov ebx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d3c69: mov dword ptr [esp + 0x64], eax
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d3c6d: cmp si, bx
        R.eax = ((R.esi >>> 0)) | 0; // 6d3c70: mov eax, esi
        if (!R.cLE) { pc = 0x6d3c76; continue; } // 6d3c72: jg 0x6d3c76
        pc = 0x6d3c74; continue;
      case 0x6d3c74:
        R.eax = ((R.ebx >>> 0)) | 0; // 6d3c74: mov eax, ebx
        pc = 0x6d3c76; continue;
      case 0x6d3c76:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3c76: cmp di, ax
        if (R.cL) { pc = 0x6d3c84; continue; } // 6d3c79: jl 0x6d3c84
        pc = 0x6d3c7b; continue;
      case 0x6d3c7b:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d3c7b: cmp si, bx
        R.edi = ((R.esi >>> 0)) | 0; // 6d3c7e: mov edi, esi
        if (!R.cLE) { pc = 0x6d3c84; continue; } // 6d3c80: jg 0x6d3c84
        pc = 0x6d3c82; continue;
      case 0x6d3c82:
        R.edi = ((R.ebx >>> 0)) | 0; // 6d3c82: mov edi, ebx
        pc = 0x6d3c84; continue;
      case 0x6d3c84:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d3c84: fild dword ptr [esp + 0x1c]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d3c88: movsx edx, di
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3c8b: fstp dword ptr [esp + 0x60]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6d3c8f: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 500.0; // 6d3c93: fmul dword ptr [0x96d1a8]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edx >>> 0)); // 6d3c99: mov dword ptr [esp + 0x68], edx
        R.st[0] = R.f32(((R.esp + 0x60) | 0)) - R.st[0]; // 6d3c9d: fsubr dword ptr [esp + 0x60]
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 6d3ca1: fild dword ptr [esp + 0x68]
        R.m.wf32(((R.esp + 0x68) | 0) >>> 0, R.st[0]); R.fpop(); // 6d3ca5: fstp dword ptr [esp + 0x68]
        R.fcom(R.st[0], R.f32(((R.esp + 0x68) | 0))); // 6d3ca9: fcom dword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3cad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6d3caf: test ah, 0x41
        if (!R.zf) { pc = 0x6d3cba; continue; } // 6d3cb2: jne 0x6d3cba
        pc = 0x6d3cb4; continue;
      case 0x6d3cb4:
        R.esi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d3cb4: mov esi, dword ptr [esp + 0x58]
        pc = 0x6d3cea; continue; // 6d3cb8: jmp 0x6d3cea
      case 0x6d3cba:
        R.esi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d3cba: mov esi, dword ptr [esp + 0x58]
        R.fpop(); // 6d3cbe: fstp st(0)
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6d3cc0: lea eax, [esi + esi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3cc3: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6d3cc6: shl eax, 2
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 6d3cc9: mov dword ptr [esp + 0x58], eax
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6d3ccd: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 6d3cd1: fmul dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x60) | 0)); // 6d3cd5: fadd dword ptr [esp + 0x60]
        R.fcom(R.st[0], R.f32(((R.esp + 0x68) | 0))); // 6d3cd9: fcom dword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d3cdd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d3cdf: test ah, 1
        if (!R.zf) { pc = 0x6d3cea; continue; } // 6d3ce2: jne 0x6d3cea
        pc = 0x6d3ce4; continue;
      case 0x6d3ce4:
        R.fpop(); // 6d3ce4: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x68) | 0))); // 6d3ce6: fld dword ptr [esp + 0x68]
        pc = 0x6d3cea; continue;
      case 0x6d3cea:
        R.ftol(); // 6d3cea: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6d3cef: mov edi, eax
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6d3cf1: lea eax, [esi + esi*4]
        R.esi = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3cf4: movsx esi, word ptr [esp + 0x24]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d3cf9: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6d3cfc: shl ecx, 4
        R.eax = ((R.ecx >>> 0)) | 0; // 6d3cff: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3d01: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3d02: idiv esi
        R.sub((R.eax >>> 0), 0x1388, 32); // 6d3d04: cmp eax, 0x1388
        if (!R.cL) { pc = 0x6d3d12; continue; } // 6d3d09: jge 0x6d3d12
        pc = 0x6d3d0b; continue;
      case 0x6d3d0b:
        R.eax = (0x1388) | 0; // 6d3d0b: mov eax, 0x1388
        pc = 0x6d3d1e; continue; // 6d3d10: jmp 0x6d3d1e
      case 0x6d3d12:
        R.sub((R.eax >>> 0), 0x2710, 32); // 6d3d12: cmp eax, 0x2710
        if (R.cLE) { pc = 0x6d3d1e; continue; } // 6d3d17: jle 0x6d3d1e
        pc = 0x6d3d19; continue;
      case 0x6d3d19:
        R.eax = (0x2710) | 0; // 6d3d19: mov eax, 0x2710
        pc = 0x6d3d1e; continue;
      case 0x6d3d1e:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d3d1e: cmp ax, bp
        if (!R.cLE) { pc = 0x6d3d25; continue; } // 6d3d21: jg 0x6d3d25
        pc = 0x6d3d23; continue;
      case 0x6d3d23:
        R.eax = ((R.ebp >>> 0)) | 0; // 6d3d23: mov eax, ebp
        pc = 0x6d3d25; continue;
      case 0x6d3d25:
        R.sub(R.m.u16(((R.esp + 0x64) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6d3d25: cmp word ptr [esp + 0x64], ax
        if (R.cLE) { pc = 0x6d3d30; continue; } // 6d3d2a: jle 0x6d3d30
        pc = 0x6d3d2c; continue;
      case 0x6d3d2c:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6d3d2c: mov dword ptr [esp + 0x64], eax
        pc = 0x6d3d30; continue;
      case 0x6d3d30:
        R.esi = (0x1) | 0; // 6d3d30: mov esi, 1
        R.sub(R.m.u16(((R.esp + 0x64) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 6d3d35: cmp word ptr [esp + 0x64], si
        if (!R.cL) { pc = 0x6d3d40; continue; } // 6d3d3a: jge 0x6d3d40
        pc = 0x6d3d3c; continue;
      case 0x6d3d3c:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.esi >>> 0)); // 6d3d3c: mov dword ptr [esp + 0x64], esi
        pc = 0x6d3d40; continue;
      case 0x6d3d40:
        R.sub((R.ecx >>> 0), 0x1388, 32); // 6d3d40: cmp ecx, 0x1388
        if (!R.cL) { pc = 0x6d3d4f; continue; } // 6d3d46: jge 0x6d3d4f
        pc = 0x6d3d48; continue;
      case 0x6d3d48:
        R.eax = (0x1388) | 0; // 6d3d48: mov eax, 0x1388
        pc = 0x6d3d5e; continue; // 6d3d4d: jmp 0x6d3d5e
      case 0x6d3d4f:
        R.sub((R.ecx >>> 0), 0x2710, 32); // 6d3d4f: cmp ecx, 0x2710
        R.eax = (0x2710) | 0; // 6d3d55: mov eax, 0x2710
        if (!R.cLE) { pc = 0x6d3d5e; continue; } // 6d3d5a: jg 0x6d3d5e
        pc = 0x6d3d5c; continue;
      case 0x6d3d5c:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d3d5c: mov eax, ecx
        pc = 0x6d3d5e; continue;
      case 0x6d3d5e:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6d3d5e: mov edx, dword ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6d3d62: cmp ax, dx
        if (!R.cLE) { pc = 0x6d3d69; continue; } // 6d3d65: jg 0x6d3d69
        pc = 0x6d3d67; continue;
      case 0x6d3d67:
        R.eax = ((R.edx >>> 0)) | 0; // 6d3d67: mov eax, edx
        pc = 0x6d3d69; continue;
      case 0x6d3d69:
        R.sub(R.m.u16(((R.esp + 0x5c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6d3d69: cmp word ptr [esp + 0x5c], ax
        if (R.cLE) { pc = 0x6d3d74; continue; } // 6d3d6e: jle 0x6d3d74
        pc = 0x6d3d70; continue;
      case 0x6d3d70:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6d3d70: mov dword ptr [esp + 0x5c], eax
        pc = 0x6d3d74; continue;
      case 0x6d3d74:
        R.sub(R.m.u16(((R.esp + 0x5c) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 6d3d74: cmp word ptr [esp + 0x5c], si
        if (!R.cL) { pc = 0x6d3d7f; continue; } // 6d3d79: jge 0x6d3d7f
        pc = 0x6d3d7b; continue;
      case 0x6d3d7b:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.esi >>> 0)); // 6d3d7b: mov dword ptr [esp + 0x5c], esi
        pc = 0x6d3d7f; continue;
      case 0x6d3d7f:
        R.ebp = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d3d7f: movsx ebp, word ptr [esp + 0x20]
        R.eax = ((R.ecx >>> 0)) | 0; // 6d3d84: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6d3d86: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d3d87: idiv ebp
        R.ebp = (R.pop()) | 0; // 6d3d89: pop ebp
        R.sub((R.eax >>> 0), 0xbb8, 32); // 6d3d8a: cmp eax, 0xbb8
        if (!R.cL) { pc = 0x6d3d98; continue; } // 6d3d8f: jge 0x6d3d98
        pc = 0x6d3d91; continue;
      case 0x6d3d91:
        R.eax = (0xbb8) | 0; // 6d3d91: mov eax, 0xbb8
        pc = 0x6d3da4; continue; // 6d3d96: jmp 0x6d3da4
      case 0x6d3d98:
        R.sub((R.eax >>> 0), 0x2710, 32); // 6d3d98: cmp eax, 0x2710
        if (R.cLE) { pc = 0x6d3da4; continue; } // 6d3d9d: jle 0x6d3da4
        pc = 0x6d3d9f; continue;
      case 0x6d3d9f:
        R.eax = (0x2710) | 0; // 6d3d9f: mov eax, 0x2710
        pc = 0x6d3da4; continue;
      case 0x6d3da4:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 6d3da4: cmp ax, bx
        if (!R.cLE) { pc = 0x6d3dab; continue; } // 6d3da7: jg 0x6d3dab
        pc = 0x6d3da9; continue;
      case 0x6d3da9:
        R.eax = ((R.ebx >>> 0)) | 0; // 6d3da9: mov eax, ebx
        pc = 0x6d3dab; continue;
      case 0x6d3dab:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6d3dab: cmp di, ax
        R.ebx = (R.pop()) | 0; // 6d3dae: pop ebx
        if (R.cLE) { pc = 0x6d3db3; continue; } // 6d3daf: jle 0x6d3db3
        pc = 0x6d3db1; continue;
      case 0x6d3db1:
        R.edi = ((R.eax >>> 0)) | 0; // 6d3db1: mov edi, eax
        pc = 0x6d3db3; continue;
      case 0x6d3db3:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 6d3db3: cmp di, si
        if (!R.cL) { pc = 0x6d3dba; continue; } // 6d3db6: jge 0x6d3dba
        pc = 0x6d3db8; continue;
      case 0x6d3db8:
        R.edi = ((R.esi >>> 0)) | 0; // 6d3db8: mov edi, esi
        pc = 0x6d3dba; continue;
      case 0x6d3dba:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6d3dba: mov eax, dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x54) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d3dbe: mov cx, word ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d3dc3: mov dx, word ptr [esp + 0x5c]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d3dc8: mov word ptr [eax], cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d3dcb: mov word ptr [eax + 2], dx
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6d3dcf: mov word ptr [eax + 4], di
        pc = 0x6d3dd3; continue;
      case 0x6d3dd3:
        R.edi = (R.pop()) | 0; // 6d3dd3: pop edi
        R.esi = (R.pop()) | 0; // 6d3dd4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6d3dd5: add esp, 0x3c
        return R.ret(0); // 6d3dd8: ret 
      default: throw new Error(`f_6d3610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
