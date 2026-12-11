// 0x862720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 547770=2, 549e50=1, 54cdb0=2tc, 5968d0=2tc, 5a0590=1tc, 944c9f=5, 945e40=4c, 945e80=4c, 945ff0=0f, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_862720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x862720;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x862720:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 862720: mov ecx, dword ptr [0xae1050]
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 862726: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 862729: push ebx
        R.push((R.ebp >>> 0)); // 86272a: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86272b: mov ebp, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 86272f: push esi
        R.push((R.edi >>> 0)); // 862730: push edi
        R.push((R.ebp >>> 0)); // 862731: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 862732: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862737: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 862739: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x862767; continue; } // 86273e: je 0x862767
        pc = 0x862740; continue;
      case 0x862740:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862740: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 862743: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 862746: cmp cl, 5
        if (R.zf) { pc = 0x862767; continue; } // 862749: je 0x862767
        pc = 0x86274b; continue;
      case 0x86274b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86274b: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86274e: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 862754: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 862757: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86275a: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86275c: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 86275e: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 862761: mov dword ptr [esp + 0x18], edx
        pc = 0x86276f; continue; // 862765: jmp 0x86276f
      case 0x862767:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 862767: mov dword ptr [esp + 0x18], 0
        pc = 0x86276f; continue;
      case 0x86276f:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86276f: mov edi, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862772: mov cl, byte ptr [ebp + 0x18]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 862775: mov dword ptr [esp + 0x20], edi
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 862779: mov esi, dword ptr [ebp + 0x61]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 86277c: fild dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 862780: mov byte ptr [esp + 0x13], cl
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 862784: mov ecx, dword ptr [esp + 0x38]
        R.eax = ((R.esi >>> 0)) | 0; // 862788: mov eax, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 86278a: mov bl, 0xb
        R.st[0] = R.st[0] / R.m.s32(((0xae2364) | 0) >>> 0); // 86278c: fidiv dword ptr [0xae2364]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862792: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 862794: mov dword ptr [esp + 0x1c], eax
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 862798: fstp dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x8627ed; continue; } // 86279c: je 0x8627ed
        pc = 0x86279e; continue;
      case 0x86279e:
        R.edx = ((R.ecx >>> 0)) | 0; // 86279e: mov edx, ecx
        R.eax = (0x10624dd3) | 0; // 8627a0: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8627a5: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8627ac: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8627ae: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8627b1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8627b3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8627b6: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8627b8: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8627bc: inc dl
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8627be: movsx ebp, dl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8627c1: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8627c3: mov dword ptr [esp + 0x14], ebp
        if (R.zf) { pc = 0x862851; continue; } // 8627c7: je 0x862851
        pc = 0x8627cd; continue;
      case 0x8627cd:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8627cd: mov ecx, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x2, 8); // 8627d1: cmp byte ptr [ecx + 0x64], 2
        if (!R.zf) { pc = 0x86283c; continue; } // 8627d5: jne 0x86283c
        pc = 0x8627d7; continue;
      case 0x8627d7:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 8627d7: dec ebp
        R.sub((R.ebp >>> 0), 0x1, 32); // 8627d8: cmp ebp, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8627db: mov dword ptr [esp + 0x14], ebp
        if (R.cL) { pc = 0x862833; continue; } // 8627df: jl 0x862833
        pc = 0x8627e1; continue;
      case 0x8627e1:
        R.sub((R.ebp >>> 0), 0x4, 32); // 8627e1: cmp ebp, 4
        if (R.cLE) { pc = 0x86283c; continue; } // 8627e4: jle 0x86283c
        pc = 0x8627e6; continue;
      case 0x8627e6:
        R.ebp = (0x4) | 0; // 8627e6: mov ebp, 4
        pc = 0x862838; continue; // 8627eb: jmp 0x862838
      case 0x8627ed:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8627ed: test eax, eax
        if (R.zf) { pc = 0x862808; continue; } // 8627ef: je 0x862808
        pc = 0x8627f1; continue;
      case 0x8627f1:
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 8627f1: movsx ecx, word ptr [eax + 0xd]
        R.eax = (0x10624dd3) | 0; // 8627f5: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8627fa: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8627fc: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8627ff: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862801: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 862804: add edx, eax
        pc = 0x862824; continue; // 862806: jmp 0x862824
      case 0x862808:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 862808: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86280b: test eax, eax
        if (R.zf) { pc = 0x862833; continue; } // 86280d: je 0x862833
        pc = 0x86280f; continue;
      case 0x86280f:
        R.ecx = (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 86280f: movsx ecx, word ptr [eax + 0xc]
        R.eax = (0x10624dd3) | 0; // 862813: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862818: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 86281a: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 86281d: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 86281f: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 862822: add edx, ecx
        pc = 0x862824; continue;
      case 0x862824:
        R.sub((R.edx >>> 0), 0x1, 32); // 862824: cmp edx, 1
        if (!R.cL) { pc = 0x86282e; continue; } // 862827: jge 0x86282e
        pc = 0x862829; continue;
      case 0x862829:
        R.edx = (0x1) | 0; // 862829: mov edx, 1
        pc = 0x86282e; continue;
      case 0x86282e:
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86282e: movsx ebp, dl
        pc = 0x862838; continue; // 862831: jmp 0x862838
      case 0x862833:
        R.ebp = (0x1) | 0; // 862833: mov ebp, 1
        pc = 0x862838; continue;
      case 0x862838:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 862838: mov dword ptr [esp + 0x14], ebp
        pc = 0x86283c; continue;
      case 0x86283c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86283c: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862840: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862844: test edx, edx
        if (R.zf) { pc = 0x862859; continue; } // 862846: je 0x862859
        pc = 0x862848; continue;
      case 0x862848:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862848: mov al, byte ptr [ecx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86284b: test al, al
        if (R.zf) { pc = 0x862859; continue; } // 86284d: je 0x862859
        pc = 0x86284f; continue;
      case 0x86284f:
        pc = 0x86287f; continue; // 86284f: jmp 0x86287f
      case 0x862851:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862851: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862855: mov edx, dword ptr [esp + 0x18]
        pc = 0x862859; continue;
      case 0x862859:
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 862859: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86285c: test eax, eax
        if (R.zf) { pc = 0x862867; continue; } // 86285e: je 0x862867
        pc = 0x862860; continue;
      case 0x862860:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862860: mov al, byte ptr [ecx + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 862863: test al, al
        if (!R.zf) { pc = 0x86287f; continue; } // 862865: jne 0x86287f
        pc = 0x862867; continue;
      case 0x862867:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862867: mov al, byte ptr [ecx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86286a: test al, al
        if (!R.zf) { pc = 0x86287f; continue; } // 86286c: jne 0x86287f
        pc = 0x86286e; continue;
      case 0x86286e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86286e: test esi, esi
        if (R.zf) { pc = 0x862876; continue; } // 862870: je 0x862876
        pc = 0x862872; continue;
      case 0x862872:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 862872: mov al, bl
        pc = 0x86287f; continue; // 862874: jmp 0x86287f
      case 0x862876:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862876: mov al, byte ptr [ecx + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 862879: test al, al
        if (!R.zf) { pc = 0x86287f; continue; } // 86287b: jne 0x86287f
        pc = 0x86287d; continue;
      case 0x86287d:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 86287d: mov al, 9
        pc = 0x86287f; continue;
      case 0x86287f:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86287f: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 862882: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 862885: cmp eax, 0xa
        if (!R.cBE) { pc = 0x862efe; continue; } // 862888: ja 0x862efe
        pc = 0x86288e; continue;
      case 0x86288e:
        pc = [0x862895, 0x86296b, 0x862ab5, 0x862bf7, 0x862d40, 0x862e1a, 0x862f4f, 0x862f4f, 0x862f4f, 0x862efe, 0x862f4f][R.eax >>> 0]; continue; // 86288e: jmp dword ptr [eax*4 + 0x8644ec]
      case 0x862895:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862895: test edx, edx
        if (R.zf) { pc = 0x8628bb; continue; } // 862897: je 0x8628bb
        pc = 0x862899; continue;
      case 0x862899:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862899: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 86289d: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8628a2: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8628a9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8628ab: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8628ae: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8628b0: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 8628b3: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8628b7: cmp eax, ebp
        if (!R.cLE) { pc = 0x8628f0; continue; } // 8628b9: jg 0x8628f0
        pc = 0x8628bb; continue;
      case 0x8628bb:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8628bb: mov ecx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 8628bf: mov eax, dword ptr [ecx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8628c2: test eax, eax
        if (R.zf) { pc = 0x8628f6; continue; } // 8628c4: je 0x8628f6
        pc = 0x8628c6; continue;
      case 0x8628c6:
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 8628c6: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8628c9: test eax, eax
        if (R.zf) { pc = 0x8628f6; continue; } // 8628cb: je 0x8628f6
        pc = 0x8628cd; continue;
      case 0x8628cd:
        R.sub(R.m.u8(((R.ecx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8628cd: cmp byte ptr [ecx + 0x28], bl
        if (R.zf) { pc = 0x8628f6; continue; } // 8628d0: je 0x8628f6
        pc = 0x8628d2; continue;
      case 0x8628d2:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8628d2: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 8628d9: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8628de: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8628e0: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 8628e3: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8628e5: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 8628e8: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8628ec: cmp eax, ebp
        if (R.cLE) { pc = 0x8628f6; continue; } // 8628ee: jle 0x8628f6
        pc = 0x8628f0; continue;
      case 0x8628f0:
        R.ebp = ((R.eax >>> 0)) | 0; // 8628f0: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8628f2: mov dword ptr [esp + 0x14], ebp
        pc = 0x8628f6; continue;
      case 0x8628f6:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8628f6: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 8628fa: mov eax, dword ptr [edx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8628fd: test eax, eax
        if (R.zf) { pc = 0x86291b; continue; } // 8628ff: je 0x86291b
        pc = 0x862901; continue;
      case 0x862901:
        R.eax = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 862901: movsx eax, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 862905: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 862909: fild dword ptr [esp + 0x44]
        R.fpush(R.st[0]); // 86290d: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 86290f: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 862911: fmulp st(1)
        R.st[0] = R.st[0] * 2.5e-08; // 862913: fmul qword ptr [0x96ff38]
        pc = 0x862937; continue; // 862919: jmp 0x862937
      case 0x86291b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 86291b: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 86291f: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 862925: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 25000.0; // 86292b: fmul dword ptr [0x96ff34]
        R.st[0] = R.st[0] * 0.0001; // 862931: fmul qword ptr [0x96a5c0]
        pc = 0x862937; continue;
      case 0x862937:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862937: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 86293b: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 86293d: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862943: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862947: fstp st(0)
        R.fpush(750.0); // 862949: fld dword ptr [0x96ff30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 86294f: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862953: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862955: test ah, 0x41
        if (!R.zf) { pc = 0x862bd5; continue; } // 862958: jne 0x862bd5
        pc = 0x86295e; continue;
      case 0x86295e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x443b8000); // 86295e: mov dword ptr [esp + 0x14], 0x443b8000
        pc = 0x862f06; continue; // 862966: jmp 0x862f06
      case 0x86296b:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86296b: test edx, edx
        if (R.zf) { pc = 0x862991; continue; } // 86296d: je 0x862991
        pc = 0x86296f; continue;
      case 0x86296f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86296f: mov ecx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862973: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862978: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 86297f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862981: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862984: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862986: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 862989: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86298d: cmp eax, ebp
        if (!R.cLE) { pc = 0x8629ca; continue; } // 86298f: jg 0x8629ca
        pc = 0x862991; continue;
      case 0x862991:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862991: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862995: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862998: test ecx, ecx
        if (R.zf) { pc = 0x8629d0; continue; } // 86299a: je 0x8629d0
        pc = 0x86299c; continue;
      case 0x86299c:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 86299c: mov eax, dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86299f: test eax, eax
        if (R.zf) { pc = 0x8629d0; continue; } // 8629a1: je 0x8629d0
        pc = 0x8629a3; continue;
      case 0x8629a3:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8629a3: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 8629aa: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8629af: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8629b1: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 8629b4: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8629b6: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 8629b9: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8629bd: cmp eax, ebp
        if (R.cLE) { pc = 0x8629d0; continue; } // 8629bf: jle 0x8629d0
        pc = 0x8629c1; continue;
      case 0x8629c1:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8629c1: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8629c5: cmp byte ptr [edx + 0x28], bl
        if (R.zf) { pc = 0x8629d0; continue; } // 8629c8: je 0x8629d0
        pc = 0x8629ca; continue;
      case 0x8629ca:
        R.ebp = ((R.eax >>> 0)) | 0; // 8629ca: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8629cc: mov dword ptr [esp + 0x14], ebp
        pc = 0x8629d0; continue;
      case 0x8629d0:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8629d0: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8629d4: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8629d7: test eax, eax
        if (R.zf) { pc = 0x8629f5; continue; } // 8629d9: je 0x8629f5
        pc = 0x8629db; continue;
      case 0x8629db:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 8629db: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 8629df: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8629e3: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 8629e7: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 8629e9: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8629eb: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 8629ed: fmul qword ptr [0x968eb8]
        pc = 0x862a11; continue; // 8629f3: jmp 0x862a11
      case 0x8629f5:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 8629f5: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 8629f9: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 8629ff: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 10000.0; // 862a05: fmul dword ptr [0x96d1b0]
        R.st[0] = R.st[0] * 0.0001; // 862a0b: fmul qword ptr [0x96a5c0]
        pc = 0x862a11; continue;
      case 0x862a11:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862a11: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 862a15: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 862a17: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862a1d: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862a21: fstp st(0)
        R.fpush(500.0); // 862a23: fld dword ptr [0x96d1a8]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862a29: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862a2d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862a2f: test ah, 0x41
        if (!R.zf) { pc = 0x862a3c; continue; } // 862a32: jne 0x862a3c
        pc = 0x862a34; continue;
      case 0x862a34:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x43fa0000); // 862a34: mov dword ptr [esp + 0x14], 0x43fa0000
        pc = 0x862a3c; continue;
      case 0x862a3c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862a3c: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862a40: test eax, eax
        if (R.zf) { pc = 0x862bc1; continue; } // 862a42: je 0x862bc1
        pc = 0x862a48; continue;
      case 0x862a48:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 862a48: cmp eax, dword ptr [esp + 0x38]
        if (R.zf) { pc = 0x862bc1; continue; } // 862a4c: je 0x862bc1
        pc = 0x862a52; continue;
      case 0x862a52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862a52: mov al, byte ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 862a56: cmp al, bl
        if (R.zf) { pc = 0x862a5e; continue; } // 862a58: je 0x862a5e
        pc = 0x862a5a; continue;
      case 0x862a5a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 862a5a: cmp al, 6
        if (!R.zf) { pc = 0x862a80; continue; } // 862a5c: jne 0x862a80
        pc = 0x862a5e; continue;
      case 0x862a5e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862a5e: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862a62: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862a67: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862a6e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862a70: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862a73: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862a75: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 862a78: lea ecx, [edx + eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 862a7c: cmp ecx, ebp
        if (R.cLE) { pc = 0x862a8d; continue; } // 862a7e: jle 0x862a8d
        pc = 0x862a80; continue;
      case 0x862a80:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x48127c00); // 862a80: mov dword ptr [esp + 0x14], 0x48127c00
        pc = 0x862f06; continue; // 862a88: jmp 0x862f06
      case 0x862a8d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 862a8d: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 2500.0); R.fpop(); // 862a91: fcomp dword ptr [0x968dac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862a97: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862a99: test ah, 1
        if (R.zf) { pc = 0x862f06; continue; } // 862a9c: je 0x862f06
        pc = 0x862aa2; continue;
      case 0x862aa2:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 862aa2: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.35; // 862aa6: fmul qword ptr [0x969588]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862aac: fstp dword ptr [esp + 0x14]
        pc = 0x862f06; continue; // 862ab0: jmp 0x862f06
      case 0x862ab5:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862ab5: test edx, edx
        if (R.zf) { pc = 0x862adb; continue; } // 862ab7: je 0x862adb
        pc = 0x862ab9; continue;
      case 0x862ab9:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862ab9: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862abd: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862ac2: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862ac9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862acb: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862ace: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862ad0: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 862ad3: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862ad7: cmp eax, ebp
        if (!R.cLE) { pc = 0x862b14; continue; } // 862ad9: jg 0x862b14
        pc = 0x862adb; continue;
      case 0x862adb:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862adb: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862adf: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862ae2: test ecx, ecx
        if (R.zf) { pc = 0x862b1a; continue; } // 862ae4: je 0x862b1a
        pc = 0x862ae6; continue;
      case 0x862ae6:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 862ae6: mov eax, dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862ae9: test eax, eax
        if (R.zf) { pc = 0x862b1a; continue; } // 862aeb: je 0x862b1a
        pc = 0x862aed; continue;
      case 0x862aed:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862aed: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 862af4: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862af9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862afb: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 862afe: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862b00: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 862b03: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862b07: cmp eax, ebp
        if (R.cLE) { pc = 0x862b1a; continue; } // 862b09: jle 0x862b1a
        pc = 0x862b0b; continue;
      case 0x862b0b:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862b0b: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 862b0f: cmp byte ptr [edx + 0x28], bl
        if (R.zf) { pc = 0x862b1a; continue; } // 862b12: je 0x862b1a
        pc = 0x862b14; continue;
      case 0x862b14:
        R.ebp = ((R.eax >>> 0)) | 0; // 862b14: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 862b16: mov dword ptr [esp + 0x14], ebp
        pc = 0x862b1a; continue;
      case 0x862b1a:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862b1a: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862b1e: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862b21: test eax, eax
        if (R.zf) { pc = 0x862b3f; continue; } // 862b23: je 0x862b3f
        pc = 0x862b25; continue;
      case 0x862b25:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 862b25: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 862b29: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 862b2d: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 862b31: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 862b33: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 862b35: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 862b37: fmul qword ptr [0x968eb8]
        pc = 0x862b5b; continue; // 862b3d: jmp 0x862b5b
      case 0x862b3f:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 862b3f: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 862b43: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 862b49: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 10000.0; // 862b4f: fmul dword ptr [0x96d1b0]
        R.st[0] = R.st[0] * 0.0001; // 862b55: fmul qword ptr [0x96a5c0]
        pc = 0x862b5b; continue;
      case 0x862b5b:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862b5b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 862b5f: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 862b61: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862b67: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862b6b: fstp st(0)
        R.fpush(500.0); // 862b6d: fld dword ptr [0x96d1a8]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862b73: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862b77: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862b79: test ah, 0x41
        if (!R.zf) { pc = 0x862b86; continue; } // 862b7c: jne 0x862b86
        pc = 0x862b7e; continue;
      case 0x862b7e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x43fa0000); // 862b7e: mov dword ptr [esp + 0x14], 0x43fa0000
        pc = 0x862b86; continue;
      case 0x862b86:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862b86: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862b8a: test eax, eax
        if (R.zf) { pc = 0x862bc1; continue; } // 862b8c: je 0x862bc1
        pc = 0x862b8e; continue;
      case 0x862b8e:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 862b8e: cmp eax, dword ptr [esp + 0x38]
        if (R.zf) { pc = 0x862bc1; continue; } // 862b92: je 0x862bc1
        pc = 0x862b94; continue;
      case 0x862b94:
        R.edx = ((R.eax >>> 0)) | 0; // 862b94: mov edx, eax
        R.eax = (0x10624dd3) | 0; // 862b96: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862b9b: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862ba2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862ba4: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862ba7: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862ba9: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 862bac: lea ecx, [edx + eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 862bb0: cmp ecx, ebp
        if (R.cLE) { pc = 0x862bc1; continue; } // 862bb2: jle 0x862bc1
        pc = 0x862bb4; continue;
      case 0x862bb4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x48127c00); // 862bb4: mov dword ptr [esp + 0x14], 0x48127c00
        pc = 0x862f06; continue; // 862bbc: jmp 0x862f06
      case 0x862bc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862bc1: mov al, byte ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 862bc5: cmp al, bl
        if (R.zf) { pc = 0x862f06; continue; } // 862bc7: je 0x862f06
        pc = 0x862bcd; continue;
      case 0x862bcd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 862bcd: cmp al, 6
        if (R.zf) { pc = 0x862f06; continue; } // 862bcf: je 0x862f06
        pc = 0x862bd5; continue;
      case 0x862bd5:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 862bd5: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 25000.0); R.fpop(); // 862bd9: fcomp dword ptr [0x96ff34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862bdf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862be1: test ah, 0x41
        if (!R.zf) { pc = 0x862f06; continue; } // 862be4: jne 0x862f06
        pc = 0x862bea; continue;
      case 0x862bea:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x48127c00); // 862bea: mov dword ptr [esp + 0x14], 0x48127c00
        pc = 0x862f06; continue; // 862bf2: jmp 0x862f06
      case 0x862bf7:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862bf7: test edx, edx
        if (R.zf) { pc = 0x862c1d; continue; } // 862bf9: je 0x862c1d
        pc = 0x862bfb; continue;
      case 0x862bfb:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862bfb: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862bff: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862c04: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862c0b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862c0d: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862c10: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862c12: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 862c15: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862c19: cmp eax, ebp
        if (!R.cLE) { pc = 0x862c56; continue; } // 862c1b: jg 0x862c56
        pc = 0x862c1d; continue;
      case 0x862c1d:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862c1d: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862c21: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862c24: test ecx, ecx
        if (R.zf) { pc = 0x862c5c; continue; } // 862c26: je 0x862c5c
        pc = 0x862c28; continue;
      case 0x862c28:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 862c28: mov eax, dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862c2b: test eax, eax
        if (R.zf) { pc = 0x862c5c; continue; } // 862c2d: je 0x862c5c
        pc = 0x862c2f; continue;
      case 0x862c2f:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862c2f: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 862c36: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862c3b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862c3d: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 862c40: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862c42: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 862c45: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862c49: cmp eax, ebp
        if (R.cLE) { pc = 0x862c5c; continue; } // 862c4b: jle 0x862c5c
        pc = 0x862c4d; continue;
      case 0x862c4d:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862c4d: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 862c51: cmp byte ptr [edx + 0x28], bl
        if (R.zf) { pc = 0x862c5c; continue; } // 862c54: je 0x862c5c
        pc = 0x862c56; continue;
      case 0x862c56:
        R.ebp = ((R.eax >>> 0)) | 0; // 862c56: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 862c58: mov dword ptr [esp + 0x14], ebp
        pc = 0x862c5c; continue;
      case 0x862c5c:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862c5c: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862c60: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862c63: test eax, eax
        if (R.zf) { pc = 0x862c81; continue; } // 862c65: je 0x862c81
        pc = 0x862c67; continue;
      case 0x862c67:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 862c67: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 862c6b: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 862c6f: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 862c73: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 862c75: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 862c77: fmulp st(1)
        R.st[0] = R.st[0] * 5e-09; // 862c79: fmul qword ptr [0x96ff28]
        pc = 0x862c9d; continue; // 862c7f: jmp 0x862c9d
      case 0x862c81:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 862c81: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 862c85: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 862c8b: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 5000.0; // 862c91: fmul dword ptr [0x968db0]
        R.st[0] = R.st[0] * 0.0001; // 862c97: fmul qword ptr [0x96a5c0]
        pc = 0x862c9d; continue;
      case 0x862c9d:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862c9d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 862ca1: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 862ca3: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862ca9: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862cad: fstp st(0)
        R.fpush(275.0); // 862caf: fld dword ptr [0x96ff20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862cb5: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862cb9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862cbb: test ah, 0x41
        if (!R.zf) { pc = 0x862cca; continue; } // 862cbe: jne 0x862cca
        pc = 0x862cc0; continue;
      case 0x862cc0:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x43898000); // 862cc0: mov dword ptr [esp + 0x14], 0x43898000
        pc = 0x862ce3; continue; // 862cc8: jmp 0x862ce3
      case 0x862cca:
        R.fpush(5000.0); // 862cca: fld dword ptr [0x968db0]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862cd0: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862cd4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862cd6: test ah, 1
        if (R.zf) { pc = 0x862ce3; continue; } // 862cd9: je 0x862ce3
        pc = 0x862cdb; continue;
      case 0x862cdb:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x459c4000); // 862cdb: mov dword ptr [esp + 0x14], 0x459c4000
        pc = 0x862ce3; continue;
      case 0x862ce3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862ce3: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862ce7: test eax, eax
        if (R.zf) { pc = 0x862f06; continue; } // 862ce9: je 0x862f06
        pc = 0x862cef; continue;
      case 0x862cef:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 862cef: cmp eax, dword ptr [esp + 0x38]
        if (R.zf) { pc = 0x862f06; continue; } // 862cf3: je 0x862f06
        pc = 0x862cf9; continue;
      case 0x862cf9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862cf9: mov al, byte ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 862cfd: cmp al, 6
        if (R.zf) { pc = 0x862f06; continue; } // 862cff: je 0x862f06
        pc = 0x862d05; continue;
      case 0x862d05:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 862d05: cmp al, bl
        if (R.zf) { pc = 0x862f06; continue; } // 862d07: je 0x862f06
        pc = 0x862d0d; continue;
      case 0x862d0d:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862d0d: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862d11: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862d16: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862d1d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862d1f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862d22: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862d24: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 862d27: lea ecx, [edx + eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 862d2b: cmp ecx, ebp
        if (R.cLE) { pc = 0x862f06; continue; } // 862d2d: jle 0x862f06
        pc = 0x862d33; continue;
      case 0x862d33:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x48127c00); // 862d33: mov dword ptr [esp + 0x14], 0x48127c00
        pc = 0x862f06; continue; // 862d3b: jmp 0x862f06
      case 0x862d40:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862d40: test edx, edx
        if (R.zf) { pc = 0x862d66; continue; } // 862d42: je 0x862d66
        pc = 0x862d44; continue;
      case 0x862d44:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862d44: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862d48: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862d4d: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862d54: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862d56: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862d59: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862d5b: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 862d5e: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862d62: cmp eax, ebp
        if (!R.cLE) { pc = 0x862d9f; continue; } // 862d64: jg 0x862d9f
        pc = 0x862d66; continue;
      case 0x862d66:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862d66: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862d6a: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862d6d: test ecx, ecx
        if (R.zf) { pc = 0x862da5; continue; } // 862d6f: je 0x862da5
        pc = 0x862d71; continue;
      case 0x862d71:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 862d71: mov eax, dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862d74: test eax, eax
        if (R.zf) { pc = 0x862da5; continue; } // 862d76: je 0x862da5
        pc = 0x862d78; continue;
      case 0x862d78:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862d78: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 862d7f: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862d84: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862d86: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 862d89: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862d8b: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 862d8e: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862d92: cmp eax, ebp
        if (R.cLE) { pc = 0x862da5; continue; } // 862d94: jle 0x862da5
        pc = 0x862d96; continue;
      case 0x862d96:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862d96: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 862d9a: cmp byte ptr [edx + 0x28], bl
        if (R.zf) { pc = 0x862da5; continue; } // 862d9d: je 0x862da5
        pc = 0x862d9f; continue;
      case 0x862d9f:
        R.ebp = ((R.eax >>> 0)) | 0; // 862d9f: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 862da1: mov dword ptr [esp + 0x14], ebp
        pc = 0x862da5; continue;
      case 0x862da5:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862da5: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862da9: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862dac: test eax, eax
        if (R.zf) { pc = 0x862dca; continue; } // 862dae: je 0x862dca
        pc = 0x862db0; continue;
      case 0x862db0:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 862db0: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 862db4: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 862db8: fild dword ptr [esp + 0x44]
        R.fpush(R.st[0]); // 862dbc: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 862dbe: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 862dc0: fmulp st(1)
        R.st[0] = R.st[0] * 1e-09; // 862dc2: fmul qword ptr [0x96ff18]
        pc = 0x862de6; continue; // 862dc8: jmp 0x862de6
      case 0x862dca:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 862dca: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 862dce: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 862dd4: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 1000.0; // 862dda: fmul dword ptr [0x96d2dc]
        R.st[0] = R.st[0] * 0.0001; // 862de0: fmul qword ptr [0x96a5c0]
        pc = 0x862de6; continue;
      case 0x862de6:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862de6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 862dea: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 862dec: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862df2: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862df6: fstp st(0)
        R.fpush(250.0); // 862df8: fld dword ptr [0x96d210]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862dfe: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862e02: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862e04: test ah, 0x41
        if (!R.zf) { pc = 0x862eed; continue; } // 862e07: jne 0x862eed
        pc = 0x862e0d; continue;
      case 0x862e0d:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x437a0000); // 862e0d: mov dword ptr [esp + 0x14], 0x437a0000
        pc = 0x862f06; continue; // 862e15: jmp 0x862f06
      case 0x862e1a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 862e1a: test edx, edx
        if (R.zf) { pc = 0x862e40; continue; } // 862e1c: je 0x862e40
        pc = 0x862e1e; continue;
      case 0x862e1e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 862e1e: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 862e22: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862e27: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862e2e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862e30: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 862e33: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862e35: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 862e38: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862e3c: cmp eax, ebp
        if (!R.cLE) { pc = 0x862e79; continue; } // 862e3e: jg 0x862e79
        pc = 0x862e40; continue;
      case 0x862e40:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862e40: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862e44: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 862e47: test ecx, ecx
        if (R.zf) { pc = 0x862e7f; continue; } // 862e49: je 0x862e7f
        pc = 0x862e4b; continue;
      case 0x862e4b:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 862e4b: mov eax, dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862e4e: test eax, eax
        if (R.zf) { pc = 0x862e7f; continue; } // 862e50: je 0x862e7f
        pc = 0x862e52; continue;
      case 0x862e52:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 862e52: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 862e59: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862e5e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 862e60: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 862e63: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862e65: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 862e68: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 862e6c: cmp eax, ebp
        if (R.cLE) { pc = 0x862e7f; continue; } // 862e6e: jle 0x862e7f
        pc = 0x862e70; continue;
      case 0x862e70:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862e70: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x28) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 862e74: cmp byte ptr [edx + 0x28], bl
        if (R.zf) { pc = 0x862e7f; continue; } // 862e77: je 0x862e7f
        pc = 0x862e79; continue;
      case 0x862e79:
        R.ebp = ((R.eax >>> 0)) | 0; // 862e79: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 862e7b: mov dword ptr [esp + 0x14], ebp
        pc = 0x862e7f; continue;
      case 0x862e7f:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 862e7f: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 862e83: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862e86: test eax, eax
        if (R.zf) { pc = 0x862ea4; continue; } // 862e88: je 0x862ea4
        pc = 0x862e8a; continue;
      case 0x862e8a:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 862e8a: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 862e8e: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 862e92: fild dword ptr [esp + 0x44]
        R.fpush(R.st[0]); // 862e96: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 862e98: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 862e9a: fmulp st(1)
        R.st[0] = R.st[0] * 1e-09; // 862e9c: fmul qword ptr [0x96ff18]
        pc = 0x862ec0; continue; // 862ea2: jmp 0x862ec0
      case 0x862ea4:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 862ea4: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 862ea8: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 862eae: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 1000.0; // 862eb4: fmul dword ptr [0x96d2dc]
        R.st[0] = R.st[0] * 0.0001; // 862eba: fmul qword ptr [0x96a5c0]
        pc = 0x862ec0; continue;
      case 0x862ec0:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862ec0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 862ec4: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 862ec6: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 862ecc: fstp dword ptr [esp + 0x14]
        R.fpop(); // 862ed0: fstp st(0)
        R.fpush(200.0); // 862ed2: fld dword ptr [0x96d834]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862ed8: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862edc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862ede: test ah, 0x41
        if (!R.zf) { pc = 0x862eed; continue; } // 862ee1: jne 0x862eed
        pc = 0x862ee3; continue;
      case 0x862ee3:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x43480000); // 862ee3: mov dword ptr [esp + 0x14], 0x43480000
        pc = 0x862f06; continue; // 862eeb: jmp 0x862f06
      case 0x862eed:
        R.fpush(1000.0); // 862eed: fld dword ptr [0x96d2dc]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 862ef3: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862ef7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862ef9: test ah, 1
        if (R.zf) { pc = 0x862f06; continue; } // 862efc: je 0x862f06
        pc = 0x862efe; continue;
      case 0x862efe:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x447a0000); // 862efe: mov dword ptr [esp + 0x14], 0x447a0000
        pc = 0x862f06; continue;
      case 0x862f06:
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 862f06: mov ebx, dword ptr [esp + 0x38]
        pc = 0x862f0a; continue;
      case 0x862f0a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 862f0a: test ebx, ebx
        if (R.zf) { pc = 0x8644dc; continue; } // 862f0c: je 0x8644dc
        pc = 0x862f12; continue;
      case 0x862f12:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 862f12: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862f16: test eax, eax
        if (R.zf) { pc = 0x8639bb; continue; } // 862f18: je 0x8639bb
        pc = 0x862f1e; continue;
      case 0x862f1e:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 862f1e: cmp byte ptr [ebx + 0x64], 1
        if (R.zf) { pc = 0x8636bd; continue; } // 862f22: je 0x8636bd
        pc = 0x862f28; continue;
      case 0x862f28:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 862f28: mov ax, word ptr [ebx + 0x80]
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 862f2f: movsx esi, ax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 862f32: mov dword ptr [esp + 0x44], esi
        R.sub(((R.eax >>> 0) & 0xffff), 0x8ca, 16); // 862f36: cmp ax, 0x8ca
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 862f3a: fild dword ptr [esp + 0x44]
        if (R.cLE) { pc = 0x8636b5; continue; } // 862f3e: jle 0x8636b5
        pc = 0x862f44; continue;
      case 0x862f44:
        R.st[0] = R.st[0] * 0.00012; // 862f44: fmul qword ptr [0x96ff10]
        pc = 0x8636d2; continue; // 862f4a: jmp 0x8636d2
      case 0x862f4f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 862f4f: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862f53: test eax, eax
        if (R.zf) { pc = 0x863660; continue; } // 862f55: je 0x863660
        pc = 0x862f5b; continue;
      case 0x862f5b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862f5b: mov cl, byte ptr [esp + 0x40]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 862f5f: cmp cl, 0xff
        if (!R.zf) { pc = 0x863031; continue; } // 862f62: jne 0x863031
        pc = 0x862f68; continue;
      case 0x862f68:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 862f68: mov esi, dword ptr [esp + 0x38]
        R.ebx = ((R.eax >>> 0)) | 0; // 862f6c: mov ebx, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 862f6e: test esi, esi
        if (R.zf) { pc = 0x863039; continue; } // 862f70: je 0x863039
        pc = 0x862f76; continue;
      case 0x862f76:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 862f76: mov ax, word ptr [ebx + 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 862f7a: mov cx, word ptr [esi + 0x80]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862f81: mov dl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 862f85: cmp ax, cx
        if (R.cLE) { pc = 0x862f9f; continue; } // 862f88: jle 0x862f9f
        pc = 0x862f8a; continue;
      case 0x862f8a:
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 862f8a: cmp dl, 0x18
        if (R.cL) { pc = 0x862f9f; continue; } // 862f8d: jl 0x862f9f
        pc = 0x862f8f; continue;
      case 0x862f8f:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 862f8f: cmp dl, 0x22
        if (!R.cL) { pc = 0x862f9f; continue; } // 862f92: jge 0x862f9f
        pc = 0x862f94; continue;
      case 0x862f94:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 862f94: mov cl, 1
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 862f96: mov byte ptr [esp + 0x40], cl
        pc = 0x86303d; continue; // 862f9a: jmp 0x86303d
      case 0x862f9f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 862f9f: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 862fa2: movsx ecx, cx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 862fa5: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862fa9: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 862fad: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 862fb1: fild dword ptr [esp + 0x14]
        R.fpush(R.st[0]); // 862fb5: fld st(0)
        R.st[0] = R.st[0] * 0.75; // 862fb7: fmul qword ptr [0x969040]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 862fbd: fstp qword ptr [esp + 0x28]
        R.fpush(R.st[1]); // 862fc1: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 862fc3: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862fc7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862fc9: test ah, 0x41
        if (!R.zf) { pc = 0x862fdf; continue; } // 862fcc: jne 0x862fdf
        pc = 0x862fce; continue;
      case 0x862fce:
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 862fce: cmp dl, 0x15
        if (R.cL) { pc = 0x862fdf; continue; } // 862fd1: jl 0x862fdf
        pc = 0x862fd3; continue;
      case 0x862fd3:
        R.fpop(); // 862fd3: fstp st(0)
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 862fd5: mov cl, 2
        R.fpop(); // 862fd7: fstp st(0)
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 862fd9: mov byte ptr [esp + 0x40], cl
        pc = 0x86303d; continue; // 862fdd: jmp 0x86303d
      case 0x862fdf:
        R.st[0] = R.st[0] * 0.5; // 862fdf: fmul qword ptr [0x968968]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 862fe5: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 862fe7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862fe9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862feb: test ah, 0x41
        if (!R.zf) { pc = 0x862ffd; continue; } // 862fee: jne 0x862ffd
        pc = 0x862ff0; continue;
      case 0x862ff0:
        R.sub(((R.edx >>> 0) & 0xff), 0x11, 8); // 862ff0: cmp dl, 0x11
        if (R.cL) { pc = 0x862ffd; continue; } // 862ff3: jl 0x862ffd
        pc = 0x862ff5; continue;
      case 0x862ff5:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 862ff5: mov cl, 4
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 862ff7: mov byte ptr [esp + 0x40], cl
        pc = 0x86303d; continue; // 862ffb: jmp 0x86303d
      case 0x862ffd:
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 862ffd: cmp dl, 0x18
        if (!R.cLE) { pc = 0x862ff5; continue; } // 863000: jg 0x862ff5
        pc = 0x863002; continue;
      case 0x863002:
        R.eax = (((R.m.u16(((R.ebx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 863002: movsx eax, word ptr [ebx + 7]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 863006: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 863009: lea eax, [eax + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 86300c: shl eax, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 86300e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 863012: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 863016: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86301a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86301c: test ah, 0x41
        if (!R.zf) { pc = 0x863029; continue; } // 86301f: jne 0x863029
        pc = 0x863021; continue;
      case 0x863021:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 863021: mov cl, 5
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 863023: mov byte ptr [esp + 0x40], cl
        pc = 0x86303d; continue; // 863027: jmp 0x86303d
      case 0x863029:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 863029: mov cl, 6
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86302b: mov byte ptr [esp + 0x40], cl
        pc = 0x86303d; continue; // 86302f: jmp 0x86303d
      case 0x863031:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 863031: mov ebx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 863035: mov esi, dword ptr [esp + 0x38]
        pc = 0x863039; continue;
      case 0x863039:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863039: mov dl, byte ptr [esp + 0x13]
        pc = 0x86303d; continue;
      case 0x86303d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86303d: mov al, byte ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 863041: cmp al, 0xd
        if (R.zf) { pc = 0x863049; continue; } // 863043: je 0x863049
        pc = 0x863045; continue;
      case 0x863045:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 863045: cmp al, 0xf
        if (!R.zf) { pc = 0x863059; continue; } // 863047: jne 0x863059
        pc = 0x863049; continue;
      case 0x863049:
        R.sub(((R.edx >>> 0) & 0xff), 0x23, 8); // 863049: cmp dl, 0x23
        if (R.cLE) { pc = 0x863059; continue; } // 86304c: jle 0x863059
        pc = 0x86304e; continue;
      case 0x86304e:
        R.fpush(10000.0); // 86304e: fld dword ptr [0x96d1b0]
        pc = 0x86315d; continue; // 863054: jmp 0x86315d
      case 0x863059:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 863059: cmp cl, 6
        if (R.zf) { pc = 0x863063; continue; } // 86305c: je 0x863063
        pc = 0x86305e; continue;
      case 0x86305e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86305e: cmp cl, 5
        if (!R.zf) { pc = 0x863076; continue; } // 863061: jne 0x863076
        pc = 0x863063; continue;
      case 0x863063:
        R.sub(R.m.u16(((R.ebx + 0xb) | 0) >>> 0), 0x9c4, 16); // 863063: cmp word ptr [ebx + 0xb], 0x9c4
        if (!R.cL) { pc = 0x863076; continue; } // 863069: jge 0x863076
        pc = 0x86306b; continue;
      case 0x86306b:
        R.fpush(8500.0); // 86306b: fld dword ptr [0x96d4e0]
        pc = 0x86315d; continue; // 863071: jmp 0x86315d
      case 0x863076:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 863076: cmp cl, 6
        if (R.zf) { pc = 0x863080; continue; } // 863079: je 0x863080
        pc = 0x86307b; continue;
      case 0x86307b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86307b: cmp cl, 5
        if (!R.zf) { pc = 0x863093; continue; } // 86307e: jne 0x863093
        pc = 0x863080; continue;
      case 0x863080:
        R.sub(R.m.u16(((R.ebx + 0xb) | 0) >>> 0), 0x186a, 16); // 863080: cmp word ptr [ebx + 0xb], 0x186a
        if (!R.cL) { pc = 0x863093; continue; } // 863086: jge 0x863093
        pc = 0x863088; continue;
      case 0x863088:
        R.fpush(10000.0); // 863088: fld dword ptr [0x96d1b0]
        pc = 0x86315d; continue; // 86308e: jmp 0x86315d
      case 0x863093:
        R.sub(R.m.u8(((R.ebx + 0x15) | 0) >>> 0), 0xf, 8); // 863093: cmp byte ptr [ebx + 0x15], 0xf
        if (R.cL) { pc = 0x8630cc; continue; } // 863097: jl 0x8630cc
        pc = 0x863099; continue;
      case 0x863099:
        R.sub(R.m.u16(((R.ebx + 0xb) | 0) >>> 0), 0x1a5e, 16); // 863099: cmp word ptr [ebx + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x8630c1; continue; } // 86309f: jle 0x8630c1
        pc = 0x8630a1; continue;
      case 0x8630a1:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8630a1: mov ecx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0xf, 8); // 8630a5: cmp byte ptr [ecx + 0x59], 0xf
        if (!R.cL) { pc = 0x8630b6; continue; } // 8630a9: jge 0x8630b6
        pc = 0x8630ab; continue;
      case 0x8630ab:
        R.fpush(65000.0); // 8630ab: fld dword ptr [0x96ff0c]
        pc = 0x86315d; continue; // 8630b1: jmp 0x86315d
      case 0x8630b6:
        R.fpush(55000.0); // 8630b6: fld dword ptr [0x96ff08]
        pc = 0x86315d; continue; // 8630bc: jmp 0x86315d
      case 0x8630c1:
        R.fpush(50000.0); // 8630c1: fld dword ptr [0x96ff04]
        pc = 0x86315d; continue; // 8630c7: jmp 0x86315d
      case 0x8630cc:
        R.sub(R.m.u8(((R.ebx + 0x12) | 0) >>> 0), 0xf, 8); // 8630cc: cmp byte ptr [ebx + 0x12], 0xf
        if (!R.cL) { pc = 0x863135; continue; } // 8630d0: jge 0x863135
        pc = 0x8630d2; continue;
      case 0x8630d2:
        R.sub(R.m.u8(((R.ebx + 0x14) | 0) >>> 0), 0xf, 8); // 8630d2: cmp byte ptr [ebx + 0x14], 0xf
        if (!R.cL) { pc = 0x863135; continue; } // 8630d6: jge 0x863135
        pc = 0x8630d8; continue;
      case 0x8630d8:
        R.sub(R.m.u8(((R.ebx + 0x13) | 0) >>> 0), 0xf, 8); // 8630d8: cmp byte ptr [ebx + 0x13], 0xf
        if (!R.cL) { pc = 0x863135; continue; } // 8630dc: jge 0x863135
        pc = 0x8630de; continue;
      case 0x8630de:
        R.sub(R.m.u8(((R.ebx + 0xf) | 0) >>> 0), 0x14, 8); // 8630de: cmp byte ptr [ebx + 0xf], 0x14
        if (!R.zf) { pc = 0x863106; continue; } // 8630e2: jne 0x863106
        pc = 0x8630e4; continue;
      case 0x8630e4:
        R.sub(R.m.u16(((R.ebx + 0xd) | 0) >>> 0), 0x1e46, 16); // 8630e4: cmp word ptr [ebx + 0xd], 0x1e46
        if (R.cLE) { pc = 0x8630fe; continue; } // 8630ea: jle 0x8630fe
        pc = 0x8630ec; continue;
      case 0x8630ec:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8630ec: mov edx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0x3, 8); // 8630f0: cmp byte ptr [edx + 0x59], 3
        if (!R.cL) { pc = 0x8630fe; continue; } // 8630f4: jge 0x8630fe
        pc = 0x8630f6; continue;
      case 0x8630f6:
        R.fpush(25000.0); // 8630f6: fld dword ptr [0x96ff34]
        pc = 0x86315d; continue; // 8630fc: jmp 0x86315d
      case 0x8630fe:
        R.fpush(20000.0); // 8630fe: fld dword ptr [0x96ff00]
        pc = 0x86315d; continue; // 863104: jmp 0x86315d
      case 0x863106:
        R.sub(R.m.u8(((R.ebx + 0x10) | 0) >>> 0), 0xf, 8); // 863106: cmp byte ptr [ebx + 0x10], 0xf
        if (!R.cL) { pc = 0x86311b; continue; } // 86310a: jge 0x86311b
        pc = 0x86310c; continue;
      case 0x86310c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86310c: mov al, byte ptr [ebx + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86310f: test al, al
        if (!R.zf) { pc = 0x86311b; continue; } // 863111: jne 0x86311b
        pc = 0x863113; continue;
      case 0x863113:
        R.fpush(25000.0); // 863113: fld dword ptr [0x96ff34]
        pc = 0x86315d; continue; // 863119: jmp 0x86315d
      case 0x86311b:
        R.sub(R.m.u16(((R.ebx + 0xd) | 0) >>> 0), 0x1d4c, 16); // 86311b: cmp word ptr [ebx + 0xd], 0x1d4c
        if (R.cLE) { pc = 0x863113; continue; } // 863121: jle 0x863113
        pc = 0x863123; continue;
      case 0x863123:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863123: mov eax, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.eax + 0x59) | 0) >>> 0), 0x6, 8); // 863127: cmp byte ptr [eax + 0x59], 6
        if (!R.cL) { pc = 0x863113; continue; } // 86312b: jge 0x863113
        pc = 0x86312d; continue;
      case 0x86312d:
        R.fpush(30000.0); // 86312d: fld dword ptr [0x96fefc]
        pc = 0x86315d; continue; // 863133: jmp 0x86315d
      case 0x863135:
        R.sub(R.m.u16(((R.ebx + 0xb) | 0) >>> 0), 0x1c52, 16); // 863135: cmp word ptr [ebx + 0xb], 0x1c52
        if (R.cLE) { pc = 0x863157; continue; } // 86313b: jle 0x863157
        pc = 0x86313d; continue;
      case 0x86313d:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 86313d: mov ecx, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0xe, 8); // 863141: cmp byte ptr [ecx + 0x59], 0xe
        if (!R.cL) { pc = 0x86314f; continue; } // 863145: jge 0x86314f
        pc = 0x863147; continue;
      case 0x863147:
        R.fpush(52500.0); // 863147: fld dword ptr [0x96fef8]
        pc = 0x86315d; continue; // 86314d: jmp 0x86315d
      case 0x86314f:
        R.fpush(45000.0); // 86314f: fld dword ptr [0x96fef4]
        pc = 0x86315d; continue; // 863155: jmp 0x86315d
      case 0x863157:
        R.fpush(40000.0); // 863157: fld dword ptr [0x96fef0]
        pc = 0x86315d; continue;
      case 0x86315d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae233c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86315d: mov al, byte ptr [0xae233c]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 863162: fst dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 863166: cmp al, 1
        if (!R.zf) { pc = 0x8631d9; continue; } // 863168: jne 0x8631d9
        pc = 0x86316a; continue;
      case 0x86316a:
        R.fcom(R.st[0], 11000.0); // 86316a: fcom dword ptr [0x96feec]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863170: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863172: test ah, 0x41
        if (!R.zf) { pc = 0x8631d9; continue; } // 863175: jne 0x8631d9
        pc = 0x863177; continue;
      case 0x863177:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 863177: test esi, esi
        if (R.zf) { pc = 0x8631d9; continue; } // 863179: je 0x8631d9
        pc = 0x86317b; continue;
      case 0x86317b:
        R.push((R.esi >>> 0)); // 86317b: push esi
        R.fpop(); // 86317c: fstp st(0)
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 86317e: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 863183: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 863186: test al, al
        if (R.zf) { pc = 0x8631d5; continue; } // 863188: je 0x8631d5
        pc = 0x86318a; continue;
      case 0x86318a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86318a: mov ax, word ptr [ebx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a5e, 16); // 86318e: cmp ax, 0x1a5e
        if (R.cLE) { pc = 0x8631c3; continue; } // 863192: jle 0x8631c3
        pc = 0x863194; continue;
      case 0x863194:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863194: mov edx, dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863198: mov al, byte ptr [edx + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 86319b: cmp al, 1
        if (!R.zf) { pc = 0x8631ab; continue; } // 86319d: jne 0x8631ab
        pc = 0x86319f; continue;
      case 0x86319f:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86319f: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.15; // 8631a3: fmul qword ptr [0x968980]
        pc = 0x8631d9; continue; // 8631a9: jmp 0x8631d9
      case 0x8631ab:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8631ab: fld dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8631af: cmp al, 6
        if (!R.cL) { pc = 0x8631bb; continue; } // 8631b1: jge 0x8631bb
        pc = 0x8631b3; continue;
      case 0x8631b3:
        R.st[0] = R.st[0] * 1.125; // 8631b3: fmul qword ptr [0x96a5a8]
        pc = 0x8631d9; continue; // 8631b9: jmp 0x8631d9
      case 0x8631bb:
        R.st[0] = R.st[0] * 1.1; // 8631bb: fmul qword ptr [0x9689c0]
        pc = 0x8631d9; continue; // 8631c1: jmp 0x8631d9
      case 0x8631c3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 8631c3: cmp ax, 0x109a
        if (R.cLE) { pc = 0x8631d5; continue; } // 8631c7: jle 0x8631d5
        pc = 0x8631c9; continue;
      case 0x8631c9:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8631c9: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.025; // 8631cd: fmul qword ptr [0x968fa0]
        pc = 0x8631d9; continue; // 8631d3: jmp 0x8631d9
      case 0x8631d5:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8631d5: fld dword ptr [esp + 0x14]
        pc = 0x8631d9; continue;
      case 0x8631d9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8631d9: mov ax, word ptr [ebx + 0xb]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8631dd: mov di, word ptr [ebx + 9]
        R.ecx = ((R.eax >>> 0)) | 0; // 8631e1: mov ecx, eax
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8631e3: cmp di, cx
        if (R.cLE) { pc = 0x8631ea; continue; } // 8631e6: jle 0x8631ea
        pc = 0x8631e8; continue;
      case 0x8631e8:
        R.ecx = ((R.edi >>> 0)) | 0; // 8631e8: mov ecx, edi
        pc = 0x8631ea; continue;
      case 0x8631ea:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8631ea: mov si, word ptr [ebx + 0xd]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8631ee: cmp si, cx
        if (R.cLE) { pc = 0x8631f5; continue; } // 8631f1: jle 0x8631f5
        pc = 0x8631f3; continue;
      case 0x8631f3:
        R.ecx = ((R.esi >>> 0)) | 0; // 8631f3: mov ecx, esi
        pc = 0x8631f5; continue;
      case 0x8631f5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8631f5: mov dl, byte ptr [esp + 0x48]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 8631f9: cmp dl, 1
        if (!R.zf) { pc = 0x86320c; continue; } // 8631fc: jne 0x86320c
        pc = 0x8631fe; continue;
      case 0x8631fe:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 8631fe: cmp cx, 0x1c52
        if (!R.cL) { pc = 0x86321d; continue; } // 863203: jge 0x86321d
        pc = 0x863205; continue;
      case 0x863205:
        R.ecx = (0x1c52) | 0; // 863205: mov ecx, 0x1c52
        pc = 0x86321d; continue; // 86320a: jmp 0x86321d
      case 0x86320c:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 86320c: cmp dl, 2
        if (!R.zf) { pc = 0x86321d; continue; } // 86320f: jne 0x86321d
        pc = 0x863211; continue;
      case 0x863211:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1a5e, 16); // 863211: cmp cx, 0x1a5e
        if (!R.cL) { pc = 0x86321d; continue; } // 863216: jge 0x86321d
        pc = 0x863218; continue;
      case 0x863218:
        R.ecx = (0x1a5e) | 0; // 863218: mov ecx, 0x1a5e
        pc = 0x86321d; continue;
      case 0x86321d:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86321d: movsx edx, ax
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 863220: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 8.0; // 863224: fmul dword ptr [0x96d784]
        R.eax = (((R.m.u16(((R.ebx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 86322a: movsx eax, word ptr [ebx + 7]
        R.ebx = (((R.m.u16(((R.ebx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 86322e: movsx ebx, word ptr [ebx + 5]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 863232: add eax, ebx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863234: mov dword ptr [esp + 0x44], edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863238: movsx ecx, cx
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 86323b: lea ebx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 86323e: shl ecx, 2
        R.eax = (((R.eax + R.ebx * 8) | 0)) | 0; // 863241: lea eax, [eax + ebx*8]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863244: movsx edi, di
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 863247: lea eax, [ecx + eax*2]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 86324a: add edi, edx
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86324c: movsx ecx, si
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 86324f: add edi, eax
        R.eax = (0x38e38e39) | 0; // 863251: mov eax, 0x38e38e39
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 863256: add ecx, edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 863258: imul ecx
        R.esi = ((R.edx >>> 0)) | 0; // 86325a: mov esi, edx
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 86325c: sar esi, 1
        R.ecx = ((R.esi >>> 0)) | 0; // 86325e: mov ecx, esi
        R.st[0] = R.st[0] - 4.0; // 863260: fsub dword ptr [0x96d228]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 863266: shr ecx, 0x1f
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 863269: add esi, ecx
        R.ftol(); // 86326b: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863270: mov edx, dword ptr [esp + 0x34]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 863274: mov ebx, dword ptr [esp + 0x38]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 863278: add esi, eax
        R.eax = ((R.esi >>> 0)) | 0; // 86327a: mov eax, esi
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 86327c: mov esi, dword ptr [edx + 0x1a]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86327f: test esi, esi
        if (R.zf) { pc = 0x8632d1; continue; } // 863281: je 0x8632d1
        pc = 0x863283; continue;
      case 0x863283:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 863283: mov ecx, dword ptr [ebx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 863286: test ecx, ecx
        if (R.zf) { pc = 0x8632d1; continue; } // 863288: je 0x8632d1
        pc = 0x86328a; continue;
      case 0x86328a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86328a: mov cl, byte ptr [ecx + 0x76]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86328d: mov dl, byte ptr [esi + 0x76]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 863290: cmp dl, cl
        if (R.zf) { pc = 0x8632d1; continue; } // 863292: je 0x8632d1
        pc = 0x863294; continue;
      case 0x863294:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 863294: mov edx, dword ptr [esp + 0x18]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 863298: test edx, edx
        if (R.zf) { pc = 0x8632a8; continue; } // 86329a: je 0x8632a8
        pc = 0x86329c; continue;
      case 0x86329c:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 86329c: mov edx, dword ptr [edx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86329f: test edx, edx
        if (R.zf) { pc = 0x8632d1; continue; } // 8632a1: je 0x8632d1
        pc = 0x8632a3; continue;
      case 0x8632a3:
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 8632a3: cmp byte ptr [edx + 0x76], cl
        if (R.zf) { pc = 0x8632d1; continue; } // 8632a6: je 0x8632d1
        pc = 0x8632a8; continue;
      case 0x8632a8:
        R.sub((R.eax >>> 0), 0x5dc, 32); // 8632a8: cmp eax, 0x5dc
        if (!R.cf) { pc = 0x8632b6; continue; } // 8632ad: jae 0x8632b6
        pc = 0x8632af; continue;
      case 0x8632af:
        R.eax = (0x5dc) | 0; // 8632af: mov eax, 0x5dc
        pc = 0x8632db; continue; // 8632b4: jmp 0x8632db
      case 0x8632b6:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8632b6: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 8632ba: mov dword ptr [esp + 0x2c], 0
        R.fpush(R.i64(((R.esp + 0x28) | 0))); // 8632c2: fild qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1.05; // 8632c6: fmul qword ptr [0x9689b8]
        R.ftol(); // 8632cc: call 0x945640
        pc = 0x8632d1; continue;
      case 0x8632d1:
        R.sub((R.eax >>> 0), 0x1, 32); // 8632d1: cmp eax, 1
        if (!R.cBE) { pc = 0x8632db; continue; } // 8632d4: ja 0x8632db
        pc = 0x8632d6; continue;
      case 0x8632d6:
        R.eax = (0x1) | 0; // 8632d6: mov eax, 1
        pc = 0x8632db; continue;
      case 0x8632db:
        R.ecx = ((R.eax >>> 0)) | 0; // 8632db: mov ecx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 8632dd: mov dword ptr [esp + 0x2c], 0
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8632e5: imul ecx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 8632e8: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.i64(((R.esp + 0x28) | 0))); // 8632ec: fild qword ptr [esp + 0x28]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8632f0: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8632f2: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 8632f4: fmul qword ptr [0x968eb8]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 8632fa: fst dword ptr [esp + 0x14]
        R.fcom(R.st[0], 175.0); R.fpop(); // 8632fe: fcomp dword ptr [0x96fee8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863304: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 863306: test ah, 1
        if (R.zf) { pc = 0x863313; continue; } // 863309: je 0x863313
        pc = 0x86330b; continue;
      case 0x86330b:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x432f0000); // 86330b: mov dword ptr [esp + 0x14], 0x432f0000
        pc = 0x863313; continue;
      case 0x863313:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 863313: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863317: test eax, eax
        if (R.zf) { pc = 0x863327; continue; } // 863319: je 0x863327
        pc = 0x86331b; continue;
      case 0x86331b:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 86331b: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86331e: test eax, eax
        if (R.zf) { pc = 0x863327; continue; } // 863320: je 0x863327
        pc = 0x863322; continue;
      case 0x863322:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863322: mov al, byte ptr [eax + 0x7e]
        pc = 0x863332; continue; // 863325: jmp 0x863332
      case 0x863327:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 863327: test esi, esi
        if (R.zf) { pc = 0x863330; continue; } // 863329: je 0x863330
        pc = 0x86332b; continue;
      case 0x86332b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86332b: mov al, byte ptr [esi + 0x7e]
        pc = 0x863332; continue; // 86332e: jmp 0x863332
      case 0x863330:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 863330: mov al, 3
        pc = 0x863332; continue;
      case 0x863332:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863332: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 863335: dec eax
        if (R.zf) { pc = 0x863351; continue; } // 863336: je 0x863351
        pc = 0x863338; continue;
      case 0x863338:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863338: fld dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 86333c: dec eax
        if (R.zf) { pc = 0x863347; continue; } // 86333d: je 0x863347
        pc = 0x86333f; continue;
      case 0x86333f:
        R.st[0] = R.st[0] * 0.5; // 86333f: fmul dword ptr [0x968f18]
        pc = 0x86334d; continue; // 863345: jmp 0x86334d
      case 0x863347:
        R.st[0] = R.st[0] * 0.75; // 863347: fmul dword ptr [0x96d248]
        pc = 0x86334d; continue;
      case 0x86334d:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 86334d: fstp dword ptr [esp + 0x14]
        pc = 0x863351; continue;
      case 0x863351:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 863351: test ebx, ebx
        if (R.zf) { pc = 0x8633bb; continue; } // 863353: je 0x8633bb
        pc = 0x863355; continue;
      case 0x863355:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 863355: mov ax, word ptr [ebx + 0x80]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 86335c: test ax, ax
        if (R.zf) { pc = 0x8633bb; continue; } // 86335f: je 0x8633bb
        pc = 0x863361; continue;
      case 0x863361:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863361: fild dword ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xffff), 0x9c4, 16); // 863365: cmp ax, 0x9c4
        if (!R.cL) { pc = 0x863373; continue; } // 863369: jge 0x863373
        pc = 0x86336b; continue;
      case 0x86336b:
        R.st[0] = R.st[0] * 0.00039999998989515007; // 86336b: fmul dword ptr [0x96fee4]
        pc = 0x863389; continue; // 863371: jmp 0x863389
      case 0x863373:
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 863373: lea edx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 863377: lea eax, [ebp + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86337b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86337e: shl eax, 2
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 863381: mov dword ptr [esp + 0x44], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x44) | 0) >>> 0); // 863385: fidiv dword ptr [esp + 0x44]
        pc = 0x863389; continue;
      case 0x863389:
        R.fcom(R.st[0], 0.85); // 863389: fcom qword ptr [0x969520]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86338f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 863391: test ah, 1
        if (R.zf) { pc = 0x86339e; continue; } // 863394: je 0x86339e
        pc = 0x863396; continue;
      case 0x863396:
        R.fpop(); // 863396: fstp st(0)
        R.fpush(0.8500000238418579); // 863398: fld dword ptr [0x96d364]
        pc = 0x86339e; continue;
      case 0x86339e:
        R.fcom(R.st[0], 1.15); // 86339e: fcom qword ptr [0x968980]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8633a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8633a6: test ah, 0x41
        if (!R.zf) { pc = 0x8633b3; continue; } // 8633a9: jne 0x8633b3
        pc = 0x8633ab; continue;
      case 0x8633ab:
        R.fpop(); // 8633ab: fstp st(0)
        R.fpush(1.149999976158142); // 8633ad: fld dword ptr [0x96d390]
        pc = 0x8633b3; continue;
      case 0x8633b3:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 8633b3: fmul dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8633b7: fstp dword ptr [esp + 0x14]
        pc = 0x8633bb; continue;
      case 0x8633bb:
        R.sub((R.ebp >>> 0), 0xa, 32); // 8633bb: cmp ebp, 0xa
        if (!R.cL) { pc = 0x8633de; continue; } // 8633be: jge 0x8633de
        pc = 0x8633c0; continue;
      case 0x8633c0:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 8633c0: lea ecx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.ecx * 8) | 0)) | 0; // 8633c4: lea eax, [ebp + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8633c8: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8633cb: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 8633ce: shl edx, 2
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8633d1: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8633d5: fild dword ptr [esp + 0x44]
        pc = 0x8634ef; continue; // 8633d9: jmp 0x8634ef
      case 0x8633de:
        R.sub((R.ebp >>> 0), 0xf, 32); // 8633de: cmp ebp, 0xf
        if (!R.cL) { pc = 0x863403; continue; } // 8633e1: jge 0x863403
        pc = 0x8633e3; continue;
      case 0x8633e3:
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8633e3: lea eax, [ebp + ebp*4]
        R.eax = (((R.ebp + R.eax * 2) | 0)) | 0; // 8633e7: lea eax, [ebp + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8633eb: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8633ee: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8633f1: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8633f4: shl ecx, 1
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 8633f6: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8633fa: fild dword ptr [esp + 0x44]
        pc = 0x8634ef; continue; // 8633fe: jmp 0x8634ef
      case 0x863403:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 863403: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863406: test eax, eax
        if (R.zf) { pc = 0x8634d8; continue; } // 863408: je 0x8634d8
        pc = 0x86340e; continue;
      case 0x86340e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86340e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 863410: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 863416: cmp eax, ecx
        if (R.zf) { pc = 0x86342e; continue; } // 863418: je 0x86342e
        pc = 0x86341a; continue;
      case 0x86341a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 86341a: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x86342e; continue; } // 863420: je 0x86342e
        pc = 0x863422; continue;
      case 0x863422:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 863422: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x8634d8; continue; } // 863428: jne 0x8634d8
        pc = 0x86342e; continue;
      case 0x86342e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86342e: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 863434: test al, al
        if (R.zf) { pc = 0x86348d; continue; } // 863436: je 0x86348d
        pc = 0x863438; continue;
      case 0x863438:
        R.eax = ((R.ebp >>> 0)) | 0; // 863438: mov eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 86343a: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 86343d: add eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86343f: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 863442: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 863445: shl edx, 1
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863447: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86344b: fild dword ptr [esp + 0x44]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86344f: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 863453: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863455: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863457: test ah, 0x41
        if (!R.zf) { pc = 0x863470; continue; } // 86345a: jne 0x863470
        pc = 0x86345c; continue;
      case 0x86345c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86345c: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - R.st[1]; // 863460: fsub st(1)
        R.st[0] = R.st[0] * 0.1; // 863462: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x44) | 0) >>> 0); // 863468: fiadd dword ptr [esp + 0x44]
        pc = 0x86346c; continue;
      case 0x86346c:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 86346c: fstp dword ptr [esp + 0x14]
        pc = 0x863470; continue;
      case 0x863470:
        R.fpop(); // 863470: fstp st(0)
        pc = 0x863472; continue;
      case 0x863472:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 863472: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 863476: cmp byte ptr [esi + 0x15], 0x14
        if (!R.zf) { pc = 0x863509; continue; } // 86347a: jne 0x863509
        pc = 0x863480; continue;
      case 0x863480:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x47a60400); // 863480: mov dword ptr [esp + 0x44], 0x47a60400
        pc = 0x863547; continue; // 863488: jmp 0x863547
      case 0x86348d:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 86348d: lea eax, [ebp + ebp*2]
        R.eax = (((R.ebp + R.eax * 8) | 0)) | 0; // 863491: lea eax, [ebp + eax*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 863495: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 863498: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 86349b: shl ecx, 3
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 86349e: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8634a2: fild dword ptr [esp + 0x44]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); R.fpop(); // 8634a6: fcomp dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8634aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8634ac: test ah, 1
        if (R.zf) { pc = 0x863472; continue; } // 8634af: je 0x863472
        pc = 0x8634b1; continue;
      case 0x8634b1:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 8634b1: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8634b5: fild dword ptr [esp + 0x44]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8634b9: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8634bd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8634bf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8634c1: test ah, 0x41
        if (!R.zf) { pc = 0x863470; continue; } // 8634c4: jne 0x863470
        pc = 0x8634c6; continue;
      case 0x8634c6:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8634c6: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - R.st[1]; // 8634ca: fsub st(1)
        R.st[0] = R.st[0] * 0.1; // 8634cc: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x44) | 0) >>> 0); // 8634d2: fiadd dword ptr [esp + 0x44]
        pc = 0x86346c; continue; // 8634d6: jmp 0x86346c
      case 0x8634d8:
        R.eax = ((R.ebp >>> 0)) | 0; // 8634d8: mov eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 8634da: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8634dd: add eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8634df: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8634e2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8634e5: shl ecx, 1
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 8634e7: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8634eb: fild dword ptr [esp + 0x44]
        pc = 0x8634ef; continue;
      case 0x8634ef:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8634ef: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8634f3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8634f5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8634f7: test ah, 0x41
        if (!R.zf) { pc = 0x863470; continue; } // 8634fa: jne 0x863470
        pc = 0x863500; continue;
      case 0x863500:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863500: fstp dword ptr [esp + 0x14]
        pc = 0x863472; continue; // 863504: jmp 0x863472
      case 0x863509:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 863509: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x86353f; continue; } // 86350d: je 0x86353f
        pc = 0x86350f; continue;
      case 0x86350f:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 86350f: cmp byte ptr [esi + 0x13], 0x14
        if (R.zf) { pc = 0x86353f; continue; } // 863513: je 0x86353f
        pc = 0x863515; continue;
      case 0x863515:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x14, 8); // 863515: cmp byte ptr [esi + 0x12], 0x14
        if (!R.zf) { pc = 0x863525; continue; } // 863519: jne 0x863525
        pc = 0x86351b; continue;
      case 0x86351b:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x477de800); // 86351b: mov dword ptr [esp + 0x44], 0x477de800
        pc = 0x863547; continue; // 863523: jmp 0x863547
      case 0x863525:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x14, 8); // 863525: cmp byte ptr [esi + 0x11], 0x14
        if (!R.zf) { pc = 0x863535; continue; } // 863529: jne 0x863535
        pc = 0x86352b; continue;
      case 0x86352b:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x47435000); // 86352b: mov dword ptr [esp + 0x44], 0x47435000
        pc = 0x863547; continue; // 863533: jmp 0x863547
      case 0x863535:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x471c4000); // 863535: mov dword ptr [esp + 0x44], 0x471c4000
        pc = 0x863547; continue; // 86353d: jmp 0x863547
      case 0x86353f:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x47927c00); // 86353f: mov dword ptr [esp + 0x44], 0x47927c00
        pc = 0x863547; continue;
      case 0x863547:
        R.sub(R.m.u8(((0xae233c) | 0) >>> 0), 0x1, 8); // 863547: cmp byte ptr [0xae233c], 1
        if (!R.zf) { pc = 0x863588; continue; } // 86354e: jne 0x863588
        pc = 0x863550; continue;
      case 0x863550:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863550: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 11000.0); R.fpop(); // 863554: fcomp dword ptr [0x96feec]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86355a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86355c: test ah, 0x41
        if (!R.zf) { pc = 0x863588; continue; } // 86355f: jne 0x863588
        pc = 0x863561; continue;
      case 0x863561:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 863561: test ebx, ebx
        if (R.zf) { pc = 0x863588; continue; } // 863563: je 0x863588
        pc = 0x863565; continue;
      case 0x863565:
        R.push((R.ebx >>> 0)); // 863565: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 863566: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86356b: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86356e: test al, al
        if (R.zf) { pc = 0x863588; continue; } // 863570: je 0x863588
        pc = 0x863572; continue;
      case 0x863572:
        R.sub(R.m.u16(((R.esi + 0xb) | 0) >>> 0), 0x1c52, 16); // 863572: cmp word ptr [esi + 0xb], 0x1c52
        if (R.cLE) { pc = 0x863588; continue; } // 863578: jle 0x863588
        pc = 0x86357a; continue;
      case 0x86357a:
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 86357a: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 1.1; // 86357e: fmul qword ptr [0x9689c0]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 863584: fstp dword ptr [esp + 0x44]
        pc = 0x863588; continue;
      case 0x863588:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863588: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x44) | 0))); R.fpop(); // 86358c: fcomp dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863590: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863592: test ah, 0x41
        if (!R.zf) { pc = 0x8635ad; continue; } // 863595: jne 0x8635ad
        pc = 0x863597; continue;
      case 0x863597:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863597: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x44) | 0)); // 86359b: fsub dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.2; // 86359f: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x44) | 0)); // 8635a5: fadd dword ptr [esp + 0x44]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8635a9: fstp dword ptr [esp + 0x14]
        pc = 0x8635ad; continue;
      case 0x8635ad:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8635ad: mov ecx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 8635b1: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8635b4: test eax, eax
        if (!R.zf) { pc = 0x862f0a; continue; } // 8635b6: jne 0x862f0a
        pc = 0x8635bc; continue;
      case 0x8635bc:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x21, 8); // 8635bc: cmp byte ptr [esp + 0x13], 0x21
        if (R.cL) { pc = 0x8635f6; continue; } // 8635c1: jl 0x8635f6
        pc = 0x8635c3; continue;
      case 0x8635c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8635c3: mov al, byte ptr [ecx + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8635c6: test al, al
        if (R.zf) { pc = 0x8635f6; continue; } // 8635c8: je 0x8635f6
        pc = 0x8635ca; continue;
      case 0x8635ca:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 8635ca: movsx edx, byte ptr [esi + 0x44]
        R.eax = (((R.m.u8(((R.ecx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 8635ce: movsx eax, byte ptr [ecx + 0x58]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8635d2: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 8635d4: cmp edx, 0x1e
        if (!R.cLE) { pc = 0x8635f6; continue; } // 8635d7: jg 0x8635f6
        pc = 0x8635d9; continue;
      case 0x8635d9:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8635d9: mov eax, dword ptr [ecx]
        R.esi = (0xf) | 0; // 8635db: mov esi, 0xf
        R.edx = R.eax < 0 ? -1 : 0; // 8635e0: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8635e1: idiv esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8635e3: test edx, edx
        if (R.zf) { pc = 0x8635f6; continue; } // 8635e5: je 0x8635f6
        pc = 0x8635e7; continue;
      case 0x8635e7:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1194, 16); // 8635e7: cmp word ptr [ebx + 0x80], 0x1194
        if (R.cLE) { pc = 0x862f0a; continue; } // 8635f0: jle 0x862f0a
        pc = 0x8635f6; continue;
      case 0x8635f6:
        R.edx = (R.m.u32(((R.ecx + 0x42) | 0) >>> 0)) | 0; // 8635f6: mov edx, dword ptr [ecx + 0x42]
        R.eax = (R.m.u32(((R.ecx + 0x3e) | 0) >>> 0)) | 0; // 8635f9: mov eax, dword ptr [ecx + 0x3e]
        R.push((R.edx >>> 0)); // 8635fc: push edx
        R.push((R.eax >>> 0)); // 8635fd: push eax
        R.ecx = (0xae2c90) | 0; // 8635fe: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 863603: call 0x54cdb0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 863608: mov dword ptr [esp + 0x44], eax
        R.push(0xae2c90); // 86360c: push 0xae2c90
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 863611: fild dword ptr [esp + 0x48]
        R.push((R.ebx >>> 0)); // 863615: push ebx
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 863616: fstp dword ptr [esp + 0x4c]
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 86361a: call 0x547770
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86361f: fld dword ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 863623: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863626: test eax, eax
        if (R.zf) { pc = 0x863630; continue; } // 863628: je 0x863630
        pc = 0x86362a; continue;
      case 0x86362a:
        R.st[0] = R.st[0] + 60.0; // 86362a: fadd dword ptr [0x96d7b0]
        pc = 0x863630; continue;
      case 0x863630:
        R.st[0] = R.st[0] * 0.012500000186264515; // 863630: fmul dword ptr [0x96fee0]
        R.st[0] = 1.375 - R.st[0]; // 863636: fsubr dword ptr [0x96fedc]
        R.fpush(0.20000000298023224); // 86363c: fld dword ptr [0x96b028]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 863642: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863644: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863646: test ah, 0x41
        if (!R.zf) { pc = 0x863653; continue; } // 863649: jne 0x863653
        pc = 0x86364b; continue;
      case 0x86364b:
        R.fpop(); // 86364b: fstp st(0)
        R.fpush(0.20000000298023224); // 86364d: fld dword ptr [0x96b028]
        pc = 0x863653; continue;
      case 0x863653:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 863653: fmul dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863657: fstp dword ptr [esp + 0x14]
        pc = 0x862f0a; continue; // 86365b: jmp 0x862f0a
      case 0x863660:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863660: mov eax, dword ptr [esp + 0x34]
        R.push((R.edi >>> 0)); // 863664: push edi
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 863665: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 863668: mov edx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 86366b: push ecx
        R.push((R.edx >>> 0)); // 86366c: push edx
        R.push(0xa83968); // 86366d: push 0xa83968
        R.push(0xde1f64); // 863672: push 0xde1f64
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 863677: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86367c: add esp, 0x14
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 86367f: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 863684: cdq 
        R.push(0x0); // 863685: push 0
        R.push(0x4); // 863687: push 4
        R.push((R.edx >>> 0)); // 863689: push edx
        R.push((R.eax >>> 0)); // 86368a: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 86368b: call 0x945e40
        R.push(0x0); // 863690: push 0
        R.push(0x8000); // 863692: push 0x8000
        R.push((R.edx >>> 0)); // 863697: push edx
        R.push((R.eax >>> 0)); // 863698: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 863699: call 0x945e80
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 86369e: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8636a2: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 550.0; // 8636a6: fmul dword ptr [0x96fed8]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8636ac: fstp dword ptr [esp + 0x14]
        pc = 0x862f06; continue; // 8636b0: jmp 0x862f06
      case 0x8636b5:
        R.st[0] = R.st[0] * 0.0001; // 8636b5: fmul qword ptr [0x96a5c0]
        pc = 0x8636d2; continue; // 8636bb: jmp 0x8636d2
      case 0x8636bd:
        R.esi = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8636bd: movsx esi, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 8636c4: mov dword ptr [esp + 0x44], esi
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8636c8: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.00017; // 8636cc: fmul qword ptr [0x96fed0]
        pc = 0x8636d2; continue;
      case 0x8636d2:
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 8636d2: fstp qword ptr [esp + 0x20]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 8636d6: fld qword ptr [esp + 0x20]
        R.fpush(6.0); // 8636da: fld qword ptr [0x969000]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 8636e0: call 0x945ff0
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 8636e5: fst qword ptr [esp + 0x20]
        R.fcom(R.st[0], 1.0); R.fpop(); // 8636e9: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8636ef: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8636f1: test ah, 0x41
        if (!R.zf) { pc = 0x863706; continue; } // 8636f4: jne 0x863706
        pc = 0x8636f6; continue;
      case 0x8636f6:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8636f6: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 8636fe: mov dword ptr [esp + 0x24], 0x3ff00000
        pc = 0x863706; continue;
      case 0x863706:
        R.eax = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 863706: movsx eax, byte ptr [esp + 0x40]
        R.edi = (((R.eax + -0x1) | 0)) | 0; // 86370b: lea edi, [eax - 1]
        R.sub((R.edi >>> 0), 0x5, 32); // 86370e: cmp edi, 5
        if (!R.cBE) { pc = 0x863957; continue; } // 863711: ja 0x863957
        pc = 0x863717; continue;
      case 0x863717:
        pc = [0x86371e, 0x863793, 0x863802, 0x863893, 0x8638ff, 0x863923][R.edi >>> 0]; continue; // 863717: jmp dword ptr [edi*4 + 0x864518]
      case 0x86371e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86371e: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 863722: cmp al, 0x14
        if (!R.cL) { pc = 0x863740; continue; } // 863724: jge 0x863740
        pc = 0x863726; continue;
      case 0x863726:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 863726: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 863729: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86372d: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863731: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.6; // 863735: fmul qword ptr [0x968e48]
        pc = 0x863914; continue; // 86373b: jmp 0x863914
      case 0x863740:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 863740: cmp al, 0x18
        if (R.cL) { pc = 0x863772; continue; } // 863742: jl 0x863772
        pc = 0x863744; continue;
      case 0x863744:
        R.push((R.ebx >>> 0)); // 863744: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 863745: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86374a: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86374d: test al, al
        if (R.zf) { pc = 0x863772; continue; } // 86374f: je 0x863772
        pc = 0x863751; continue;
      case 0x863751:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 863751: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 863758: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 86375b: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86375f: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863763: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.5; // 863767: fmul qword ptr [0x968940]
        pc = 0x863914; continue; // 86376d: jmp 0x863914
      case 0x863772:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 863772: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 863779: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 86377c: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863780: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863784: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.25; // 863788: fmul qword ptr [0x968928]
        pc = 0x863914; continue; // 86378e: jmp 0x863914
      case 0x863793:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863793: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 863797: cmp al, 0x14
        if (!R.cL) { pc = 0x8637b5; continue; } // 863799: jge 0x8637b5
        pc = 0x86379b; continue;
      case 0x86379b:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 86379b: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 86379e: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8637a2: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8637a6: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.3; // 8637aa: fmul qword ptr [0x968e80]
        pc = 0x863914; continue; // 8637b0: jmp 0x863914
      case 0x8637b5:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 8637b5: cmp al, 0x18
        if (R.cL) { pc = 0x8637e1; continue; } // 8637b7: jl 0x8637e1
        pc = 0x8637b9; continue;
      case 0x8637b9:
        R.push((R.ebx >>> 0)); // 8637b9: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 8637ba: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8637bf: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8637c2: test al, al
        if (R.zf) { pc = 0x8637e1; continue; } // 8637c4: je 0x8637e1
        pc = 0x8637c6; continue;
      case 0x8637c6:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8637c6: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8637cd: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 8637d0: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8637d4: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8637d8: fmul qword ptr [esp + 0x20]
        pc = 0x863914; continue; // 8637dc: jmp 0x863914
      case 0x8637e1:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8637e1: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8637e8: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8637eb: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8637ef: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8637f3: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.6; // 8637f7: fmul qword ptr [0x968e48]
        pc = 0x863914; continue; // 8637fd: jmp 0x863914
      case 0x863802:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863802: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 863806: cmp cl, 0x14
        if (!R.cL) { pc = 0x86383f; continue; } // 863809: jge 0x86383f
        pc = 0x86380b; continue;
      case 0x86380b:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 86380b: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 86380e: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863812: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863816: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.25; // 86381a: fmul qword ptr [0x9689e0]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863820: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 863824: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863826: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 863828: test ah, 1
        if (R.zf) { pc = 0x86383d; continue; } // 86382b: je 0x86383d
        pc = 0x86382d; continue;
      case 0x86382d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86382d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[1]; // 863831: fadd st(1)
        R.st[0] = R.st[0] * 0.5; // 863833: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863839: fstp dword ptr [esp + 0x14]
        pc = 0x86383d; continue;
      case 0x86383d:
        R.fpop(); // 86383d: fstp st(0)
        pc = 0x86383f; continue;
      case 0x86383f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 86383f: cmp cl, 0x18
        if (R.cL) { pc = 0x863872; continue; } // 863842: jl 0x863872
        pc = 0x863844; continue;
      case 0x863844:
        R.push((R.ebx >>> 0)); // 863844: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 863845: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86384a: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86384d: test al, al
        if (R.zf) { pc = 0x863872; continue; } // 86384f: je 0x863872
        pc = 0x863851; continue;
      case 0x863851:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 863851: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 863858: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 86385b: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86385f: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863863: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.6; // 863867: fmul qword ptr [0x968e48]
        pc = 0x863914; continue; // 86386d: jmp 0x863914
      case 0x863872:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 863872: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 863879: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 86387c: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863880: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 863884: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.3; // 863888: fmul qword ptr [0x968e80]
        pc = 0x863914; continue; // 86388e: jmp 0x863914
      case 0x863893:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863893: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 863897: cmp al, 0x14
        if (!R.cL) { pc = 0x8638b2; continue; } // 863899: jge 0x8638b2
        pc = 0x86389b; continue;
      case 0x86389b:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 86389b: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 86389e: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8638a2: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8638a6: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 8638aa: fmul qword ptr [0x967880]
        pc = 0x863914; continue; // 8638b0: jmp 0x863914
      case 0x8638b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 8638b2: cmp al, 0x18
        if (R.cL) { pc = 0x8638e1; continue; } // 8638b4: jl 0x8638e1
        pc = 0x8638b6; continue;
      case 0x8638b6:
        R.push((R.ebx >>> 0)); // 8638b6: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 8638b7: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8638bc: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8638bf: test al, al
        if (R.zf) { pc = 0x8638e1; continue; } // 8638c1: je 0x8638e1
        pc = 0x8638c3; continue;
      case 0x8638c3:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8638c3: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8638ca: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 8638cd: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8638d1: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8638d5: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.3; // 8638d9: fmul qword ptr [0x968e80]
        pc = 0x863914; continue; // 8638df: jmp 0x863914
      case 0x8638e1:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8638e1: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8638e8: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8638eb: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8638ef: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 8638f3: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.15; // 8638f7: fmul qword ptr [0x968f20]
        pc = 0x863914; continue; // 8638fd: jmp 0x863914
      case 0x8638ff:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 8638ff: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 863902: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863906: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 86390a: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.05; // 86390e: fmul qword ptr [0x967888]
        pc = 0x863914; continue;
      case 0x863914:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863914: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 863918: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86391a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86391c: test ah, 1
        if (R.zf) { pc = 0x863955; continue; } // 86391f: je 0x863955
        pc = 0x863921; continue;
      case 0x863921:
        pc = 0x863945; continue; // 863921: jmp 0x863945
      case 0x863923:
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 863923: lea ecx, [esi + esi*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 863926: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86392a: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 86392e: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.02; // 863932: fmul qword ptr [0x968a98]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863938: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86393c: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86393e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 863940: test ah, 1
        if (R.zf) { pc = 0x863955; continue; } // 863943: je 0x863955
        pc = 0x863945; continue;
      case 0x863945:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863945: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[1]; // 863949: fadd st(1)
        R.st[0] = R.st[0] * 0.5; // 86394b: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863951: fstp dword ptr [esp + 0x14]
        pc = 0x863955; continue;
      case 0x863955:
        R.fpop(); // 863955: fstp st(0)
        pc = 0x863957; continue;
      case 0x863957:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863957: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86395b: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 863961: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 863962: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863967: test eax, eax
        if (R.zf) { pc = 0x8639bb; continue; } // 863969: je 0x8639bb
        pc = 0x86396b; continue;
      case 0x86396b:
        R.logic(R.m.u8(((R.eax + 0x45) | 0) >>> 0) & 0x10, 8); // 86396b: test byte ptr [eax + 0x45], 0x10
        if (R.zf) { pc = 0x8639bb; continue; } // 86396f: je 0x8639bb
        pc = 0x863971; continue;
      case 0x863971:
        R.sub((R.edi >>> 0), 0x5, 32); // 863971: cmp edi, 5
        if (!R.cBE) { pc = 0x8639bb; continue; } // 863974: ja 0x8639bb
        pc = 0x863976; continue;
      case 0x863976:
        pc = [0x86397d, 0x86397d, 0x863989, 0x863995, 0x8639a1, 0x8639ad][R.edi >>> 0]; continue; // 863976: jmp dword ptr [edi*4 + 0x864530]
      case 0x86397d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86397d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.67; // 863981: fmul qword ptr [0x968f80]
        pc = 0x8639b7; continue; // 863987: jmp 0x8639b7
      case 0x863989:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863989: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 86398d: fmul qword ptr [0x969520]
        pc = 0x8639b7; continue; // 863993: jmp 0x8639b7
      case 0x863995:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863995: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 2.5; // 863999: fmul qword ptr [0x968e18]
        pc = 0x8639b7; continue; // 86399f: jmp 0x8639b7
      case 0x8639a1:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8639a1: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 3.5; // 8639a5: fmul qword ptr [0x968e38]
        pc = 0x8639b7; continue; // 8639ab: jmp 0x8639b7
      case 0x8639ad:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8639ad: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 7.5; // 8639b1: fmul qword ptr [0x968eb0]
        pc = 0x8639b7; continue;
      case 0x8639b7:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8639b7: fstp dword ptr [esp + 0x14]
        pc = 0x8639bb; continue;
      case 0x8639bb:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8639bb: mov ecx, dword ptr [ebx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8639be: test ecx, ecx
        if (R.zf) { pc = 0x864295; continue; } // 8639c0: je 0x864295
        pc = 0x8639c6; continue;
      case 0x8639c6:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8639c6: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 8639ca: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8639cd: test eax, eax
        if (R.zf) { pc = 0x863a09; continue; } // 8639cf: je 0x863a09
        pc = 0x8639d1; continue;
      case 0x8639d1:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 8639d1: cmp dword ptr [eax + 0x53], ecx
        if (!R.zf) { pc = 0x8639e1; continue; } // 8639d4: jne 0x8639e1
        pc = 0x8639d6; continue;
      case 0x8639d6:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8639d6: mov edx, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 8639da: mov esi, dword ptr [edx + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8639dd: cmp esi, ecx
        if (R.zf) { pc = 0x863a18; continue; } // 8639df: je 0x863a18
        pc = 0x8639e1; continue;
      case 0x8639e1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8639e1: test eax, eax
        if (R.zf) { pc = 0x863a09; continue; } // 8639e3: je 0x863a09
        pc = 0x8639e5; continue;
      case 0x8639e5:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 8639e5: cmp dword ptr [eax + 0x53], ecx
        if (!R.zf) { pc = 0x863a01; continue; } // 8639e8: jne 0x863a01
        pc = 0x8639ea; continue;
      case 0x8639ea:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8639ea: mov edx, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 8639ee: mov esi, dword ptr [edx + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8639f1: cmp esi, ecx
        if (R.zf) { pc = 0x863a01; continue; } // 8639f3: je 0x863a01
        pc = 0x8639f5; continue;
      case 0x8639f5:
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0x3, 8); // 8639f5: cmp byte ptr [edx + 0x59], 3
        if (!R.cLE) { pc = 0x863a18; continue; } // 8639f9: jg 0x863a18
        pc = 0x8639fb; continue;
      case 0x8639fb:
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), 0xf, 8); // 8639fb: cmp byte ptr [edx + 0x57], 0xf
        if (R.cL) { pc = 0x863a18; continue; } // 8639ff: jl 0x863a18
        pc = 0x863a01; continue;
      case 0x863a01:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863a01: test eax, eax
        if (!R.zf) { pc = 0x864295; continue; } // 863a03: jne 0x864295
        pc = 0x863a09; continue;
      case 0x863a09:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863a09: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 863a0d: mov esi, dword ptr [eax + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 863a10: cmp esi, ecx
        if (!R.zf) { pc = 0x864295; continue; } // 863a12: jne 0x864295
        pc = 0x863a18; continue;
      case 0x863a18:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 863a18: movsx edx, word ptr [ebx + 0x80]
        R.eax = (0x51eb851f) | 0; // 863a1f: mov eax, 0x51eb851f
        R.edi = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 863a24: mov edi, dword ptr [0x9cf36c]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 863a2a: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 863a2c: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 863a2f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 863a31: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 863a34: add edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 863a36: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 863a38: cmp eax, edi
        if (!R.zf) { pc = 0x863a93; continue; } // 863a3a: jne 0x863a93
        pc = 0x863a3c; continue;
      case 0x863a3c:
        R.eax = ((R.ebp >>> 0)) | 0; // 863a3c: mov eax, ebp
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 863a3e: imul eax, ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 863a41: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 863a44: shl ecx, 1
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 863a46: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863a4a: fild dword ptr [esp + 0x44]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863a4e: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 863a52: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863a54: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 863a56: test ah, 1
        if (R.zf) { pc = 0x863a61; continue; } // 863a59: je 0x863a61
        pc = 0x863a5b; continue;
      case 0x863a5b:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863a5b: fstp dword ptr [esp + 0x14]
        pc = 0x863a63; continue; // 863a5f: jmp 0x863a63
      case 0x863a61:
        R.fpop(); // 863a61: fstp st(0)
        pc = 0x863a63; continue;
      case 0x863a63:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863a63: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 7500.0); R.fpop(); // 863a67: fcomp qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863a6d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863a6f: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863a72: jne 0x864295
        pc = 0x863a78; continue;
      case 0x863a78:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863a78: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 7500.0; // 863a7c: fsub qword ptr [0x9690b8]
        R.st[0] = R.st[0] * 0.25; // 863a82: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 7500.0; // 863a88: fadd qword ptr [0x9690b8]
        pc = 0x864291; continue; // 863a8e: jmp 0x864291
      case 0x863a93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 863a93: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x864295; continue; } // 863a99: je 0x864295
        pc = 0x863a9f; continue;
      case 0x863a9f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 863a9f: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x864295; continue; } // 863aa5: je 0x864295
        pc = 0x863aab; continue;
      case 0x863aab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 863aab: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x864295; continue; } // 863ab1: je 0x864295
        pc = 0x863ab7; continue;
      case 0x863ab7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 863ab7: cmp eax, dword ptr [0x9cf4f8]
        if (!R.zf) { pc = 0x863bc5; continue; } // 863abd: jne 0x863bc5
        pc = 0x863ac3; continue;
      case 0x863ac3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863ac3: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 863ac7: fmul qword ptr [0x969040]
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 863acd: mov eax, dword ptr [ebx + 0x57]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863ad0: fstp dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863ad4: test eax, eax
        if (R.zf) { pc = 0x863b13; continue; } // 863ad6: je 0x863b13
        pc = 0x863ad8; continue;
      case 0x863ad8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 863ad8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf594) | 0) >>> 0)) | 0; // 863ada: mov eax, dword ptr [0x9cf594]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 863adf: cmp edx, eax
        if (!R.zf) { pc = 0x863b13; continue; } // 863ae1: jne 0x863b13
        pc = 0x863ae3; continue;
      case 0x863ae3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863ae3: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 250.0); R.fpop(); // 863ae7: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863aed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863aef: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863af2: jne 0x864295
        pc = 0x863af8; continue;
      case 0x863af8:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863af8: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 250.0; // 863afc: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.15; // 863b02: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 250.0; // 863b08: fadd qword ptr [0x968898]
        pc = 0x864291; continue; // 863b0e: jmp 0x864291
      case 0x863b13:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 863b13: cmp esi, ecx
        if (!R.zf) { pc = 0x863b95; continue; } // 863b15: jne 0x863b95
        pc = 0x863b17; continue;
      case 0x863b17:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 863b17: mov ecx, dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863b1b: mov al, byte ptr [ecx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 863b1e: cmp al, 0x1f
        if (!R.cLE) { pc = 0x863b35; continue; } // 863b20: jg 0x863b35
        pc = 0x863b22; continue;
      case 0x863b22:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 863b22: cmp al, 0x18
        if (!R.cL) { pc = 0x863b65; continue; } // 863b24: jge 0x863b65
        pc = 0x863b26; continue;
      case 0x863b26:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 863b26: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 863b29: test eax, eax
        if (R.zf) { pc = 0x863b65; continue; } // 863b2b: je 0x863b65
        pc = 0x863b2d; continue;
      case 0x863b2d:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 863b2d: cmp word ptr [eax + 0xd], 0xea6
        if (!R.cL) { pc = 0x863b65; continue; } // 863b33: jge 0x863b65
        pc = 0x863b35; continue;
      case 0x863b35:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863b35: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 1250.0); R.fpop(); // 863b39: fcomp qword ptr [0x96a5e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863b3f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863b41: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863b44: jne 0x864295
        pc = 0x863b4a; continue;
      case 0x863b4a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863b4a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 1250.0; // 863b4e: fsub qword ptr [0x96a5e8]
        R.st[0] = R.st[0] * 0.2; // 863b54: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1250.0; // 863b5a: fadd qword ptr [0x96a5e8]
        pc = 0x864291; continue; // 863b60: jmp 0x864291
      case 0x863b65:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863b65: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 2750.0); R.fpop(); // 863b69: fcomp qword ptr [0x96fec8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863b6f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863b71: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863b74: jne 0x864295
        pc = 0x863b7a; continue;
      case 0x863b7a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863b7a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 2750.0; // 863b7e: fsub qword ptr [0x96fec8]
        R.st[0] = R.st[0] * 0.2; // 863b84: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 2750.0; // 863b8a: fadd qword ptr [0x96fec8]
        pc = 0x864291; continue; // 863b90: jmp 0x864291
      case 0x863b95:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863b95: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 3250.0); R.fpop(); // 863b99: fcomp qword ptr [0x96fec0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863b9f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863ba1: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863ba4: jne 0x864295
        pc = 0x863baa; continue;
      case 0x863baa:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863baa: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 3250.0; // 863bae: fsub qword ptr [0x96fec0]
        R.st[0] = R.st[0] * 0.25; // 863bb4: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 3250.0; // 863bba: fadd qword ptr [0x96fec0]
        pc = 0x864291; continue; // 863bc0: jmp 0x864291
      case 0x863bc5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf484) | 0) >>> 0), 32); // 863bc5: cmp eax, dword ptr [0x9cf484]
        if (!R.zf) { pc = 0x863c93; continue; } // 863bcb: jne 0x863c93
        pc = 0x863bd1; continue;
      case 0x863bd1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863bd1: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863bd7: movsx eax, cl
        R.fpush(0.25); // 863bda: fld qword ptr [0x9689e0]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863be0: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 863be3: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863be6: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 863bea: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 863bec: cmp edx, esi
        if (R.cLE) { pc = 0x863c2c; continue; } // 863bee: jle 0x863c2c
        pc = 0x863bf0; continue;
      case 0x863bf0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 863bf0: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 863bf3: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 863bfb: fstp st(0)
        if (R.cL) { pc = 0x863c03; continue; } // 863bfd: jl 0x863c03
        pc = 0x863bff; continue;
      case 0x863bff:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 863bff: mov dword ptr [esp + 0x48], eax
        pc = 0x863c03; continue;
      case 0x863c03:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863c03: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 863c07: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 863c0b: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.25; // 863c11: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 1.0); // 863c17: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863c1d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863c1f: test ah, 0x41
        if (!R.zf) { pc = 0x863c2c; continue; } // 863c22: jne 0x863c2c
        pc = 0x863c24; continue;
      case 0x863c24:
        R.fpop(); // 863c24: fstp st(0)
        R.fpush(1.0); // 863c26: fld qword ptr [0x967890]
        pc = 0x863c2c; continue;
      case 0x863c2c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863c2c: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 863c30: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863c32: fstp dword ptr [esp + 0x14]
        R.fpop(); // 863c36: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863c38: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 500.0); R.fpop(); // 863c3c: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863c42: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863c44: test ah, 0x41
        if (!R.zf) { pc = 0x863c63; continue; } // 863c47: jne 0x863c63
        pc = 0x863c49; continue;
      case 0x863c49:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863c49: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 500.0; // 863c4d: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.5; // 863c53: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 500.0; // 863c59: fadd qword ptr [0x968878]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863c5f: fstp dword ptr [esp + 0x14]
        pc = 0x863c63; continue;
      case 0x863c63:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863c63: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 1500.0); R.fpop(); // 863c67: fcomp qword ptr [0x96feb8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863c6d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863c6f: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863c72: jne 0x864295
        pc = 0x863c78; continue;
      case 0x863c78:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863c78: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 1500.0; // 863c7c: fsub qword ptr [0x96feb8]
        R.st[0] = R.st[0] * 0.5; // 863c82: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1500.0; // 863c88: fadd qword ptr [0x96feb8]
        pc = 0x864291; continue; // 863c8e: jmp 0x864291
      case 0x863c93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 863c93: cmp eax, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 0x863d36; continue; } // 863c99: jne 0x863d36
        pc = 0x863c9f; continue;
      case 0x863c9f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863c9f: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863ca5: movsx eax, cl
        R.fpush(0.35); // 863ca8: fld qword ptr [0x969510]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863cae: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 863cb1: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863cb4: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 863cb8: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 863cba: cmp edx, esi
        if (R.cLE) { pc = 0x863cfa; continue; } // 863cbc: jle 0x863cfa
        pc = 0x863cbe; continue;
      case 0x863cbe:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 863cbe: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 863cc1: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 863cc9: fstp st(0)
        if (R.cL) { pc = 0x863cd1; continue; } // 863ccb: jl 0x863cd1
        pc = 0x863ccd; continue;
      case 0x863ccd:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 863ccd: mov dword ptr [esp + 0x48], eax
        pc = 0x863cd1; continue;
      case 0x863cd1:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863cd1: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 863cd5: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 863cd9: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.35; // 863cdf: fmul qword ptr [0x969510]
        R.fcom(R.st[0], 1.0); // 863ce5: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863ceb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863ced: test ah, 0x41
        if (!R.zf) { pc = 0x863cfa; continue; } // 863cf0: jne 0x863cfa
        pc = 0x863cf2; continue;
      case 0x863cf2:
        R.fpop(); // 863cf2: fstp st(0)
        R.fpush(1.0); // 863cf4: fld qword ptr [0x967890]
        pc = 0x863cfa; continue;
      case 0x863cfa:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863cfa: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 863cfe: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863d00: fstp dword ptr [esp + 0x14]
        R.fpop(); // 863d04: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863d06: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 863d0a: fcomp qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863d10: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863d12: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863d15: jne 0x864295
        pc = 0x863d1b; continue;
      case 0x863d1b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863d1b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 10000.0; // 863d1f: fsub qword ptr [0x968910]
        R.st[0] = R.st[0] * 0.25; // 863d25: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 10000.0; // 863d2b: fadd qword ptr [0x968910]
        pc = 0x864291; continue; // 863d31: jmp 0x864291
      case 0x863d36:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 863d36: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x864203; continue; } // 863d3c: je 0x864203
        pc = 0x863d42; continue;
      case 0x863d42:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 863d42: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x864203; continue; } // 863d48: je 0x864203
        pc = 0x863d4e; continue;
      case 0x863d4e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 863d4e: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x864203; continue; } // 863d54: je 0x864203
        pc = 0x863d5a; continue;
      case 0x863d5a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 863d5a: cmp eax, dword ptr [0x9cf4a8]
        if (!R.zf) { pc = 0x863e30; continue; } // 863d60: jne 0x863e30
        pc = 0x863d66; continue;
      case 0x863d66:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863d66: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863d6c: movsx eax, cl
        R.fpush(0.25); // 863d6f: fld qword ptr [0x9689e0]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863d75: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 863d78: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863d7b: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 863d7f: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 863d81: cmp edx, esi
        if (R.cLE) { pc = 0x863dc1; continue; } // 863d83: jle 0x863dc1
        pc = 0x863d85; continue;
      case 0x863d85:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 863d85: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 863d88: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 863d90: fstp st(0)
        if (R.cL) { pc = 0x863d98; continue; } // 863d92: jl 0x863d98
        pc = 0x863d94; continue;
      case 0x863d94:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 863d94: mov dword ptr [esp + 0x48], eax
        pc = 0x863d98; continue;
      case 0x863d98:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863d98: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 863d9c: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 863da0: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.25; // 863da6: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 1.0); // 863dac: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863db2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863db4: test ah, 0x41
        if (!R.zf) { pc = 0x863dc1; continue; } // 863db7: jne 0x863dc1
        pc = 0x863db9; continue;
      case 0x863db9:
        R.fpop(); // 863db9: fstp st(0)
        R.fpush(1.0); // 863dbb: fld qword ptr [0x967890]
        pc = 0x863dc1; continue;
      case 0x863dc1:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863dc1: fld dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863dc5: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 863dc8: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863dca: fstp dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 863dce: cmp al, 1
        R.fpop(); // 863dd0: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863dd2: fld dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x863e04; continue; } // 863dd6: je 0x863e04
        pc = 0x863dd8; continue;
      case 0x863dd8:
        R.fcom(R.st[0], 150.0); R.fpop(); // 863dd8: fcomp qword ptr [0x968f50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863dde: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863de0: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863de3: jne 0x864295
        pc = 0x863de9; continue;
      case 0x863de9:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863de9: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 150.0; // 863ded: fsub qword ptr [0x968f50]
        R.st[0] = R.st[0] * 0.2; // 863df3: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 150.0; // 863df9: fadd qword ptr [0x968f50]
        pc = 0x864291; continue; // 863dff: jmp 0x864291
      case 0x863e04:
        R.fcom(R.st[0], 500.0); R.fpop(); // 863e04: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863e0a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863e0c: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863e0f: jne 0x864295
        pc = 0x863e15; continue;
      case 0x863e15:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863e15: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 500.0; // 863e19: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.2; // 863e1f: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 500.0; // 863e25: fadd qword ptr [0x968878]
        pc = 0x864291; continue; // 863e2b: jmp 0x864291
      case 0x863e30:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 863e30: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x8641a0; continue; } // 863e36: je 0x8641a0
        pc = 0x863e3c; continue;
      case 0x863e3c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 863e3c: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x8641a0; continue; } // 863e42: je 0x8641a0
        pc = 0x863e48; continue;
      case 0x863e48:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 863e48: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x8641a0; continue; } // 863e4e: je 0x8641a0
        pc = 0x863e54; continue;
      case 0x863e54:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 863e54: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x8641a0; continue; } // 863e5a: je 0x8641a0
        pc = 0x863e60; continue;
      case 0x863e60:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 863e60: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x8641a0; continue; } // 863e66: je 0x8641a0
        pc = 0x863e6c; continue;
      case 0x863e6c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 863e6c: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x8640d6; continue; } // 863e72: je 0x8640d6
        pc = 0x863e78; continue;
      case 0x863e78:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 863e78: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x8640d6; continue; } // 863e7e: je 0x8640d6
        pc = 0x863e84; continue;
      case 0x863e84:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf430) | 0) >>> 0), 32); // 863e84: cmp eax, dword ptr [0x9cf430]
        if (R.zf) { pc = 0x8640d6; continue; } // 863e8a: je 0x8640d6
        pc = 0x863e90; continue;
      case 0x863e90:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 863e90: cmp eax, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x863f13; continue; } // 863e96: jne 0x863f13
        pc = 0x863e98; continue;
      case 0x863e98:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863e98: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863e9e: movsx eax, cl
        R.fpush(0.45); // 863ea1: fld qword ptr [0x96a6a8]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863ea7: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 863eaa: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863ead: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 863eb1: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 863eb3: cmp edx, esi
        if (R.cLE) { pc = 0x863ef3; continue; } // 863eb5: jle 0x863ef3
        pc = 0x863eb7; continue;
      case 0x863eb7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 863eb7: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 863eba: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 863ec2: fstp st(0)
        if (R.cL) { pc = 0x863eca; continue; } // 863ec4: jl 0x863eca
        pc = 0x863ec6; continue;
      case 0x863ec6:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 863ec6: mov dword ptr [esp + 0x48], eax
        pc = 0x863eca; continue;
      case 0x863eca:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863eca: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 863ece: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 863ed2: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.45; // 863ed8: fmul qword ptr [0x96a6a8]
        R.fcom(R.st[0], 1.0); // 863ede: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863ee4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863ee6: test ah, 0x41
        if (!R.zf) { pc = 0x863ef3; continue; } // 863ee9: jne 0x863ef3
        pc = 0x863eeb; continue;
      case 0x863eeb:
        R.fpop(); // 863eeb: fstp st(0)
        R.fpush(1.0); // 863eed: fld qword ptr [0x967890]
        pc = 0x863ef3; continue;
      case 0x863ef3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863ef3: fld dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863ef7: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 863efa: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863efc: fstp dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 863f00: cmp al, 1
        R.fpop(); // 863f02: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863f04: fld dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x8640aa; continue; } // 863f08: je 0x8640aa
        pc = 0x863f0e; continue;
      case 0x863f0e:
        pc = 0x86407e; continue; // 863f0e: jmp 0x86407e
      case 0x863f13:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 863f13: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x86400c; continue; } // 863f19: je 0x86400c
        pc = 0x863f1f; continue;
      case 0x863f1f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2ac) | 0) >>> 0), 32); // 863f1f: cmp eax, dword ptr [0x9cf2ac]
        if (R.zf) { pc = 0x86400c; continue; } // 863f25: je 0x86400c
        pc = 0x863f2b; continue;
      case 0x863f2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 863f2b: cmp eax, dword ptr [0x9cf260]
        if (R.zf) { pc = 0x863f75; continue; } // 863f31: je 0x863f75
        pc = 0x863f33; continue;
      case 0x863f33:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 863f33: cmp eax, dword ptr [0x9cf218]
        if (R.zf) { pc = 0x863f75; continue; } // 863f39: je 0x863f75
        pc = 0x863f3b; continue;
      case 0x863f3b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863f3b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.3; // 863f3f: fmul qword ptr [0x968e80]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 863f45: fst dword ptr [esp + 0x14]
        R.fcom(R.st[0], 15000.0); R.fpop(); // 863f49: fcomp qword ptr [0x96a728]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863f4f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863f51: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863f54: jne 0x864295
        pc = 0x863f5a; continue;
      case 0x863f5a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863f5a: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 15000.0; // 863f5e: fsub qword ptr [0x96a728]
        R.st[0] = R.st[0] * 0.25; // 863f64: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 15000.0; // 863f6a: fadd qword ptr [0x96a728]
        pc = 0x864291; continue; // 863f70: jmp 0x864291
      case 0x863f75:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 863f75: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 863f7b: movsx eax, cl
        R.fpush(0.45); // 863f7e: fld qword ptr [0x96a6a8]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 863f84: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 863f87: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 863f8a: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 863f8e: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 863f90: cmp edx, esi
        if (R.cLE) { pc = 0x863fd0; continue; } // 863f92: jle 0x863fd0
        pc = 0x863f94; continue;
      case 0x863f94:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 863f94: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 863f97: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 863f9f: fstp st(0)
        if (R.cL) { pc = 0x863fa7; continue; } // 863fa1: jl 0x863fa7
        pc = 0x863fa3; continue;
      case 0x863fa3:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 863fa3: mov dword ptr [esp + 0x48], eax
        pc = 0x863fa7; continue;
      case 0x863fa7:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 863fa7: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 863fab: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 863faf: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.45; // 863fb5: fmul qword ptr [0x96a6a8]
        R.fcom(R.st[0], 1.0); // 863fbb: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863fc1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863fc3: test ah, 0x41
        if (!R.zf) { pc = 0x863fd0; continue; } // 863fc6: jne 0x863fd0
        pc = 0x863fc8; continue;
      case 0x863fc8:
        R.fpop(); // 863fc8: fstp st(0)
        R.fpush(1.0); // 863fca: fld qword ptr [0x967890]
        pc = 0x863fd0; continue;
      case 0x863fd0:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863fd0: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 863fd4: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 863fd6: fstp dword ptr [esp + 0x14]
        R.fpop(); // 863fda: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863fdc: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 25000.0); R.fpop(); // 863fe0: fcomp qword ptr [0x9688d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 863fe6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 863fe8: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 863feb: jne 0x864295
        pc = 0x863ff1; continue;
      case 0x863ff1:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 863ff1: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 25000.0; // 863ff5: fsub qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.25; // 863ffb: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 25000.0; // 864001: fadd qword ptr [0x9688d0]
        pc = 0x864291; continue; // 864007: jmp 0x864291
      case 0x86400c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86400c: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 864012: movsx eax, cl
        R.fpush(0.5); // 864015: fld qword ptr [0x968968]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86401b: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 86401e: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 864021: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 864025: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 864027: cmp edx, esi
        if (R.cLE) { pc = 0x864067; continue; } // 864029: jle 0x864067
        pc = 0x86402b; continue;
      case 0x86402b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 86402b: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 86402e: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 864036: fstp st(0)
        if (R.cL) { pc = 0x86403e; continue; } // 864038: jl 0x86403e
        pc = 0x86403a; continue;
      case 0x86403a:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 86403a: mov dword ptr [esp + 0x48], eax
        pc = 0x86403e; continue;
      case 0x86403e:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 86403e: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 864042: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 864046: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.5; // 86404c: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 864052: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864058: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86405a: test ah, 0x41
        if (!R.zf) { pc = 0x864067; continue; } // 86405d: jne 0x864067
        pc = 0x86405f; continue;
      case 0x86405f:
        R.fpop(); // 86405f: fstp st(0)
        R.fpush(1.0); // 864061: fld qword ptr [0x967890]
        pc = 0x864067; continue;
      case 0x864067:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864067: fld dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86406b: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 86406e: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 864070: fstp dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 864074: cmp al, 1
        R.fpop(); // 864076: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864078: fld dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x8640aa; continue; } // 86407c: je 0x8640aa
        pc = 0x86407e; continue;
      case 0x86407e:
        R.fcom(R.st[0], 250.0); R.fpop(); // 86407e: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864084: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864086: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 864089: jne 0x864295
        pc = 0x86408f; continue;
      case 0x86408f:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86408f: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 250.0; // 864093: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.2; // 864099: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 250.0; // 86409f: fadd qword ptr [0x968898]
        pc = 0x864291; continue; // 8640a5: jmp 0x864291
      case 0x8640aa:
        R.fcom(R.st[0], 500.0); R.fpop(); // 8640aa: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8640b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8640b2: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 8640b5: jne 0x864295
        pc = 0x8640bb; continue;
      case 0x8640bb:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8640bb: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 500.0; // 8640bf: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.2; // 8640c5: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 500.0; // 8640cb: fadd qword ptr [0x968878]
        pc = 0x864291; continue; // 8640d1: jmp 0x864291
      case 0x8640d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8640d6: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8640dc: movsx eax, cl
        R.fpush(0.5); // 8640df: fld qword ptr [0x968968]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8640e5: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 8640e8: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8640eb: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 8640ef: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8640f1: cmp edx, esi
        if (R.cLE) { pc = 0x864131; continue; } // 8640f3: jle 0x864131
        pc = 0x8640f5; continue;
      case 0x8640f5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8640f5: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 8640f8: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 864100: fstp st(0)
        if (R.cL) { pc = 0x864108; continue; } // 864102: jl 0x864108
        pc = 0x864104; continue;
      case 0x864104:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 864104: mov dword ptr [esp + 0x48], eax
        pc = 0x864108; continue;
      case 0x864108:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 864108: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 86410c: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 864110: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.5; // 864116: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 86411c: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864122: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864124: test ah, 0x41
        if (!R.zf) { pc = 0x864131; continue; } // 864127: jne 0x864131
        pc = 0x864129; continue;
      case 0x864129:
        R.fpop(); // 864129: fstp st(0)
        R.fpush(1.0); // 86412b: fld qword ptr [0x967890]
        pc = 0x864131; continue;
      case 0x864131:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864131: fld dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864135: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 864138: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 86413a: fstp dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 86413e: cmp al, 1
        R.fpop(); // 864140: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864142: fld dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x864174; continue; } // 864146: je 0x864174
        pc = 0x864148; continue;
      case 0x864148:
        R.fcom(R.st[0], 250.0); R.fpop(); // 864148: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86414e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864150: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 864153: jne 0x864295
        pc = 0x864159; continue;
      case 0x864159:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864159: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 250.0; // 86415d: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.1; // 864163: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 250.0; // 864169: fadd qword ptr [0x968898]
        pc = 0x864291; continue; // 86416f: jmp 0x864291
      case 0x864174:
        R.fcom(R.st[0], 350.0); R.fpop(); // 864174: fcomp qword ptr [0x96f870]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86417a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86417c: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 86417f: jne 0x864295
        pc = 0x864185; continue;
      case 0x864185:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864185: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 350.0; // 864189: fsub qword ptr [0x96f870]
        R.st[0] = R.st[0] * 0.1; // 86418f: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 350.0; // 864195: fadd qword ptr [0x96f870]
        pc = 0x864291; continue; // 86419b: jmp 0x864291
      case 0x8641a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8641a0: mov al, byte ptr [ebx + 0x64]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8641a3: fld dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8641a7: cmp al, 1
        if (R.zf) { pc = 0x8641d7; continue; } // 8641a9: je 0x8641d7
        pc = 0x8641ab; continue;
      case 0x8641ab:
        R.fcom(R.st[0], 100.0); R.fpop(); // 8641ab: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8641b1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8641b3: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 8641b6: jne 0x864295
        pc = 0x8641bc; continue;
      case 0x8641bc:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8641bc: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 100.0; // 8641c0: fsub qword ptr [0x9688a8]
        R.st[0] = R.st[0] * 0.15; // 8641c6: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 100.0; // 8641cc: fadd qword ptr [0x9688a8]
        pc = 0x864291; continue; // 8641d2: jmp 0x864291
      case 0x8641d7:
        R.fcom(R.st[0], 200.0); R.fpop(); // 8641d7: fcomp qword ptr [0x96a648]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8641dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8641df: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 8641e2: jne 0x864295
        pc = 0x8641e8; continue;
      case 0x8641e8:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8641e8: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 200.0; // 8641ec: fsub qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.15; // 8641f2: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 200.0; // 8641f8: fadd qword ptr [0x96a648]
        pc = 0x864291; continue; // 8641fe: jmp 0x864291
      case 0x864203:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864203: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 864209: movsx eax, cl
        R.fpush(0.75); // 86420c: fld qword ptr [0x969040]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 864212: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 864215: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 864218: mov dword ptr [esp + 0x44], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 86421c: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 86421e: cmp edx, esi
        if (R.cLE) { pc = 0x86425e; continue; } // 864220: jle 0x86425e
        pc = 0x864222; continue;
      case 0x864222:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 864222: cmp cl, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 864225: mov dword ptr [esp + 0x48], 1
        R.fpop(); // 86422d: fstp st(0)
        if (R.cL) { pc = 0x864235; continue; } // 86422f: jl 0x864235
        pc = 0x864231; continue;
      case 0x864231:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 864231: mov dword ptr [esp + 0x48], eax
        pc = 0x864235; continue;
      case 0x864235:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 864235: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 864239: fidiv dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.1; // 86423d: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.75; // 864243: fmul qword ptr [0x969040]
        R.fcom(R.st[0], 1.0); // 864249: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86424f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864251: test ah, 0x41
        if (!R.zf) { pc = 0x86425e; continue; } // 864254: jne 0x86425e
        pc = 0x864256; continue;
      case 0x864256:
        R.fpop(); // 864256: fstp st(0)
        R.fpush(1.0); // 864258: fld qword ptr [0x967890]
        pc = 0x86425e; continue;
      case 0x86425e:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86425e: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864262: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 864264: fstp dword ptr [esp + 0x14]
        R.fpop(); // 864268: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86426a: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 20000.0); R.fpop(); // 86426e: fcomp qword ptr [0x968888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864274: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864276: test ah, 0x41
        if (!R.zf) { pc = 0x864295; continue; } // 864279: jne 0x864295
        pc = 0x86427b; continue;
      case 0x86427b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86427b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 20000.0; // 86427f: fsub qword ptr [0x968888]
        R.st[0] = R.st[0] * 0.25; // 864285: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 20000.0; // 86428b: fadd qword ptr [0x968888]
        pc = 0x864291; continue;
      case 0x864291:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 864291: fstp dword ptr [esp + 0x14]
        pc = 0x864295; continue;
      case 0x864295:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864295: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864299: test eax, eax
        if (R.zf) { pc = 0x864436; continue; } // 86429b: je 0x864436
        pc = 0x8642a1; continue;
      case 0x8642a1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8642a1: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8642a5: test eax, eax
        if (R.zf) { pc = 0x8642e5; continue; } // 8642a7: je 0x8642e5
        pc = 0x8642a9; continue;
      case 0x8642a9:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8642a9: cmp ebx, eax
        if (R.zf) { pc = 0x8642e5; continue; } // 8642ab: je 0x8642e5
        pc = 0x8642ad; continue;
      case 0x8642ad:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8642ad: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8642b3: push eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8642b4: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 8642b8: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8642b9: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8642be: test eax, eax
        if (R.zf) { pc = 0x8642e5; continue; } // 8642c0: je 0x8642e5
        pc = 0x8642c2; continue;
      case 0x8642c2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8642c2: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 8642c5: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x70, 8); // 8642c8: cmp cl, 0x70
        if (!R.zf) { pc = 0x8642e5; continue; } // 8642cb: jne 0x8642e5
        pc = 0x8642cd; continue;
      case 0x8642cd:
        R.fpush(R.m.s32(((R.eax + 0xc) | 0) >>> 0)); // 8642cd: fild dword ptr [eax + 0xc]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8642d0: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8642d4: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8642d6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8642d8: test ah, 0x41
        if (!R.zf) { pc = 0x8642e3; continue; } // 8642db: jne 0x8642e3
        pc = 0x8642dd; continue;
      case 0x8642dd:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8642dd: fstp dword ptr [esp + 0x14]
        pc = 0x8642e5; continue; // 8642e1: jmp 0x8642e5
      case 0x8642e3:
        R.fpop(); // 8642e3: fstp st(0)
        pc = 0x8642e5; continue;
      case 0x8642e5:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8642e5: mov esi, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8642e9: mov edi, dword ptr [esp + 0x40]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8642ed: test esi, esi
        if (!R.zf) { pc = 0x86430e; continue; } // 8642ef: jne 0x86430e
        pc = 0x8642f1; continue;
      case 0x8642f1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8642f1: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8642f5: mov ebp, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8642f9: test eax, eax
        if (!R.zf) { pc = 0x86435e; continue; } // 8642fb: jne 0x86435e
        pc = 0x8642fd; continue;
      case 0x8642fd:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8642fd: mov edx, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x8ca, 16); // 864300: cmp word ptr [edx + 0xb], 0x8ca
        if (!R.cL) { pc = 0x864436; continue; } // 864306: jge 0x864436
        pc = 0x86430c; continue;
      case 0x86430c:
        pc = 0x864312; continue; // 86430c: jmp 0x864312
      case 0x86430e:
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 86430e: mov ebp, dword ptr [esp + 0x34]
        pc = 0x864312; continue;
      case 0x864312:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 864312: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 864318: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 864319: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86431e: test eax, eax
        if (R.zf) { pc = 0x8644dc; continue; } // 864320: je 0x8644dc
        pc = 0x864326; continue;
      case 0x864326:
        R.push((R.edi >>> 0)); // 864326: push edi
        R.push((R.ebp >>> 0)); // 864327: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 864328: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 86432a: call 0x5968d0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 86432f: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 864333: fild dword ptr [esp + 0x44]
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 864337: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86433b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86433d: test ah, 1
        if (R.zf) { pc = 0x864348; continue; } // 864340: je 0x864348
        pc = 0x864342; continue;
      case 0x864342:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 864342: fstp dword ptr [esp + 0x14]
        pc = 0x86434a; continue; // 864346: jmp 0x86434a
      case 0x864348:
        R.fpop(); // 864348: fstp st(0)
        pc = 0x86434a; continue;
      case 0x86434a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86434a: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86434e: test eax, eax
        if (R.zf) { pc = 0x864436; continue; } // 864350: je 0x864436
        pc = 0x864356; continue;
      case 0x864356:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 864356: test esi, esi
        if (!R.zf) { pc = 0x864436; continue; } // 864358: jne 0x864436
        pc = 0x86435e; continue;
      case 0x86435e:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xa, 8); // 86435e: cmp byte ptr [ebp + 0x57], 0xa
        if (R.cLE) { pc = 0x864436; continue; } // 864362: jle 0x864436
        pc = 0x864368; continue;
      case 0x864368:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0x6, 8); // 864368: cmp byte ptr [ebp + 0x59], 6
        if (!R.cL) { pc = 0x864436; continue; } // 86436c: jge 0x864436
        pc = 0x864372; continue;
      case 0x864372:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864372: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.esi + 0xb) | 0) >>> 0), 0x1a5e, 16); // 864376: cmp word ptr [esi + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x864436; continue; } // 86437c: jle 0x864436
        pc = 0x864382; continue;
      case 0x864382:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 864382: cmp byte ptr [esi + 0x15], 0x14
        if (R.zf) { pc = 0x864398; continue; } // 864386: je 0x864398
        pc = 0x864388; continue;
      case 0x864388:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 864388: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x864398; continue; } // 86438c: je 0x864398
        pc = 0x86438e; continue;
      case 0x86438e:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 86438e: cmp byte ptr [esi + 0x13], 0x14
        if (!R.zf) { pc = 0x864436; continue; } // 864392: jne 0x864436
        pc = 0x864398; continue;
      case 0x864398:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x14, 8); // 864398: cmp byte ptr [ebp + 0x18], 0x14
        if (R.cLE) { pc = 0x864436; continue; } // 86439c: jle 0x864436
        pc = 0x8643a2; continue;
      case 0x8643a2:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8643a2: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8643a6: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8643ac: push eax
        R.push((R.ebp >>> 0)); // 8643ad: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8643ae: call 0x4cf5f0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8643b3: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 8643b9: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8643ba: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8643bf: test eax, eax
        if (R.zf) { pc = 0x8644dc; continue; } // 8643c1: je 0x8644dc
        pc = 0x8643c7; continue;
      case 0x8643c7:
        R.push((R.edi >>> 0)); // 8643c7: push edi
        R.push((R.ebp >>> 0)); // 8643c8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8643c9: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8643cb: call 0x5968d0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 8643d0: mov dword ptr [esp + 0x44], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8643d4: mov al, byte ptr [esi + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 8643d7: fild dword ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8643db: cmp al, 0x14
        if (!R.zf) { pc = 0x8643fe; continue; } // 8643dd: jne 0x8643fe
        pc = 0x8643df; continue;
      case 0x8643df:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8643df: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 8643e3: fmul qword ptr [0x968928]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8643e9: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8643eb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8643ed: test ah, 1
        if (R.zf) { pc = 0x864436; continue; } // 8643f0: je 0x864436
        pc = 0x8643f2; continue;
      case 0x8643f2:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8643f2: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 8643f6: fmul qword ptr [0x9689c0]
        pc = 0x864432; continue; // 8643fc: jmp 0x864432
      case 0x8643fe:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8643fe: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 864402: fmul qword ptr [0x968928]
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 864408: cmp byte ptr [esi + 0x13], 0x14
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 86440c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86440e: fnstsw ax
        if (!R.zf) { pc = 0x864423; continue; } // 864410: jne 0x864423
        pc = 0x864412; continue;
      case 0x864412:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 864412: test ah, 1
        if (R.zf) { pc = 0x864436; continue; } // 864415: je 0x864436
        pc = 0x864417; continue;
      case 0x864417:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864417: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 86441b: fmul qword ptr [0x9689b8]
        pc = 0x864432; continue; // 864421: jmp 0x864432
      case 0x864423:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 864423: test ah, 1
        if (R.zf) { pc = 0x864436; continue; } // 864426: je 0x864436
        pc = 0x864428; continue;
      case 0x864428:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864428: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.15; // 86442c: fmul qword ptr [0x968980]
        pc = 0x864432; continue;
      case 0x864432:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 864432: fstp dword ptr [esp + 0x14]
        pc = 0x864436; continue;
      case 0x864436:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 864436: cmp byte ptr [ebx + 0x64], 1
        if (R.zf) { pc = 0x864495; continue; } // 86443a: je 0x864495
        pc = 0x86443c; continue;
      case 0x86443c:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x8ca, 16); // 86443c: cmp word ptr [ebx + 0x80], 0x8ca
        if (R.cLE) { pc = 0x86446e; continue; } // 864445: jle 0x86446e
        pc = 0x864447; continue;
      case 0x864447:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 864447: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 75.0); R.fpop(); // 86444b: fcomp dword ptr [0x96d750]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864451: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 864453: test ah, 1
        if (R.zf) { pc = 0x86446e; continue; } // 864456: je 0x86446e
        pc = 0x864458; continue;
      case 0x864458:
        R.edi = (R.pop()) | 0; // 864458: pop edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x42960000); // 864459: mov dword ptr [esp + 0x10], 0x42960000
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 864461: fld dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 864465: pop esi
        R.ebp = (R.pop()) | 0; // 864466: pop ebp
        R.ebx = (R.pop()) | 0; // 864467: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 864468: add esp, 0x20
        return R.ret(6, true); // 86446b: ret 0x18
      case 0x86446e:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86446e: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 50.0); R.fpop(); // 864472: fcomp dword ptr [0x969560]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864478: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86447a: test ah, 1
        if (R.zf) { pc = 0x8644dc; continue; } // 86447d: je 0x8644dc
        pc = 0x86447f; continue;
      case 0x86447f:
        R.edi = (R.pop()) | 0; // 86447f: pop edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x42480000); // 864480: mov dword ptr [esp + 0x10], 0x42480000
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 864488: fld dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 86448c: pop esi
        R.ebp = (R.pop()) | 0; // 86448d: pop ebp
        R.ebx = (R.pop()) | 0; // 86448e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 86448f: add esp, 0x20
        return R.ret(6, true); // 864492: ret 0x18
      case 0x864495:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x14, 8); // 864495: cmp byte ptr [esp + 0x13], 0x14
        if (!R.cL) { pc = 0x8644c3; continue; } // 86449a: jge 0x8644c3
        pc = 0x86449c; continue;
      case 0x86449c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 86449c: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 75.0); R.fpop(); // 8644a0: fcomp dword ptr [0x96d750]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8644a6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8644a8: test ah, 1
        if (R.zf) { pc = 0x8644c3; continue; } // 8644ab: je 0x8644c3
        pc = 0x8644ad; continue;
      case 0x8644ad:
        R.edi = (R.pop()) | 0; // 8644ad: pop edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x42960000); // 8644ae: mov dword ptr [esp + 0x10], 0x42960000
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8644b6: fld dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 8644ba: pop esi
        R.ebp = (R.pop()) | 0; // 8644bb: pop ebp
        R.ebx = (R.pop()) | 0; // 8644bc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 8644bd: add esp, 0x20
        return R.ret(6, true); // 8644c0: ret 0x18
      case 0x8644c3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8644c3: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 100.0); R.fpop(); // 8644c7: fcomp dword ptr [0x968960]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8644cd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8644cf: test ah, 1
        if (R.zf) { pc = 0x8644dc; continue; } // 8644d2: je 0x8644dc
        pc = 0x8644d4; continue;
      case 0x8644d4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x42c80000); // 8644d4: mov dword ptr [esp + 0x14], 0x42c80000
        pc = 0x8644dc; continue;
      case 0x8644dc:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8644dc: fld dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 8644e0: pop edi
        R.esi = (R.pop()) | 0; // 8644e1: pop esi
        R.ebp = (R.pop()) | 0; // 8644e2: pop ebp
        R.ebx = (R.pop()) | 0; // 8644e3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 8644e4: add esp, 0x20
        return R.ret(6, true); // 8644e7: ret 0x18
      default: throw new Error(`f_862720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
