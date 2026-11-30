// 0x867700 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d8610=1tc, 547af0=3, 549cf0=3, 600a50=5, 866f60=0t, 8c1870=1tc, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_867700(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x867700;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x867700:
        R.push((R.ebx >>> 0)); // 867700: push ebx
        R.push((R.esi >>> 0)); // 867701: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 867702: mov esi, ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 867704: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 86770a: push edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 86770b: mov eax, dword ptr [esi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86770e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 867710: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 867713: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 867716: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867718: mov eax, dword ptr [esi]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 86771a: lea edi, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86771d: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 867720: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 867723: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 867726: mov ecx, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86772c: mov cl, byte ptr [ecx + edx*2 + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 867730: cmp cl, 0xb
        if (R.zf) { pc = 0x867743; continue; } // 867733: je 0x867743
        pc = 0x867735; continue;
      case 0x867735:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 867735: cmp cl, 0xf
        if (R.zf) { pc = 0x867743; continue; } // 867738: je 0x867743
        pc = 0x86773a; continue;
      case 0x86773a:
        R.sub(((R.ecx >>> 0) & 0xff), 0xd, 8); // 86773a: cmp cl, 0xd
        if (!R.zf) { pc = 0x867997; continue; } // 86773d: jne 0x867997
        pc = 0x867743; continue;
      case 0x867743:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 867743: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 867747: push ebp
        R.ebp = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 867748: mov ebp, dword ptr [esi + 0x45]
        R.ebp = (R.logic((R.ebp >>> 0) | (R.ebx >>> 0), 32)) | 0; // 86774b: or ebp, ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebp >>> 0)); // 86774d: mov dword ptr [esi + 0x45], ebp
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 867750: mov ecx, dword ptr [edi + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 867756: test ecx, ecx
        if (R.zf) { pc = 0x867762; continue; } // 867758: je 0x867762
        pc = 0x86775a; continue;
      case 0x86775a:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 86775a: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x867820; continue; } // 86775c: je 0x867820
        pc = 0x867762; continue;
      case 0x867762:
        R.ecx = (R.m.u32(((R.edi + 0xd3) | 0) >>> 0)) | 0; // 867762: mov ecx, dword ptr [edi + 0xd3]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 867768: test ecx, ecx
        if (R.zf) { pc = 0x867774; continue; } // 86776a: je 0x867774
        pc = 0x86776c; continue;
      case 0x86776c:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 86776c: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x867820; continue; } // 86776e: je 0x867820
        pc = 0x867774; continue;
      case 0x867774:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 867774: movsx edx, byte ptr [esi + 0x44]
        R.logic((R.edx >>> 0) & 0x10000, 32); // 867778: test edx, 0x10000
        if (!R.zf) { pc = 0x867820; continue; } // 86777e: jne 0x867820
        pc = 0x867784; continue;
      case 0x867784:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 867784: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 867787: test al, al
        if (!R.zf) { pc = 0x867820; continue; } // 867789: jne 0x867820
        pc = 0x86778f; continue;
      case 0x86778f:
        R.ecx = ((R.esi >>> 0)) | 0; // 86778f: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 867791: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 867796: test eax, eax
        if (R.zf) { pc = 0x867820; continue; } // 867798: je 0x867820
        pc = 0x86779e; continue;
      case 0x86779e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86779e: mov eax, dword ptr [esi]
        R.push(0x0); // 8677a0: push 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8677a2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8677a5: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8677a8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8677ab: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8677b0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8677b3: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8677b4: mov ecx, dword ptr [0xde1f54]
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 8677ba: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8677bf: test eax, eax
        if (!R.zf) { pc = 0x867820; continue; } // 8677c1: jne 0x867820
        pc = 0x8677c3; continue;
      case 0x8677c3:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x9, 8); // 8677c3: test byte ptr [esi + 0x4e], 9
        if (!R.zf) { pc = 0x867820; continue; } // 8677c7: jne 0x867820
        pc = 0x8677c9; continue;
      case 0x8677c9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8677c9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8677cb: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8677d1: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8677d4: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8677d7: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8677da: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8677dd: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 8677e3: push edx
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 8677e4: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8677e9: test eax, eax
        if (!R.zf) { pc = 0x867820; continue; } // 8677eb: jne 0x867820
        pc = 0x8677ed; continue;
      case 0x8677ed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8677ed: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8677ef: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8677f2: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8677f5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8677f8: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8677fd: mov cl, byte ptr [eax + edx*2 + 0x18]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 867801: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 867804: cmp cl, 0x14
        if (!R.cLE) { pc = 0x867814; continue; } // 867807: jg 0x867814
        pc = 0x867809; continue;
      case 0x867809:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 867809: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x109a, 16); // 86780c: cmp word ptr [ecx + 0xb], 0x109a
        if (R.cLE) { pc = 0x867820; continue; } // 867812: jle 0x867820
        pc = 0x867814; continue;
      case 0x867814:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 867814: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86781a: push esi
        R.call(0x4d8610, { n: 1, thisEcx: true, calleeClean: true }); // 86781b: call 0x4d8610
        pc = 0x867820; continue;
      case 0x867820:
        R.push(0x0); // 867820: push 0
        R.push(0x0); // 867822: push 0
        R.push(0x1); // 867824: push 1
        R.push(0x0); // 867826: push 0
        R.push((R.edi >>> 0)); // 867828: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 867829: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86782e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 867831: test eax, eax
        if (R.zf) { pc = 0x867871; continue; } // 867833: je 0x867871
        pc = 0x867835; continue;
      case 0x867835:
        R.logic((R.ebx >>> 0) & 0x16288, 32); // 867835: test ebx, 0x16288
        if (R.zf) { pc = 0x867918; continue; } // 86783b: je 0x867918
        pc = 0x867841; continue;
      case 0x867841:
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 867841: mov edx, dword ptr [edi + 0xcf]
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0x1, 8); // 867847: cmp byte ptr [edx + 0x59], 1
        if (R.cLE) { pc = 0x867918; continue; } // 86784b: jle 0x867918
        pc = 0x867851; continue;
      case 0x867851:
        R.push(0x5); // 867851: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 867853: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 867858: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86785b: test eax, eax
        if (!R.zf) { pc = 0x867918; continue; } // 86785d: jne 0x867918
        pc = 0x867863; continue;
      case 0x867863:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 867863: mov eax, dword ptr [edi + 0xcf]
        R.m.w8(((R.eax + 0x59) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x59) | 0) >>> 0), -1, 8)); // 867869: dec byte ptr [eax + 0x59]
        pc = 0x867918; continue; // 86786c: jmp 0x867918
      case 0x867871:
        R.push(0x0); // 867871: push 0
        R.push(0x0); // 867873: push 0
        R.push(0x1); // 867875: push 1
        R.push(0x1); // 867877: push 1
        R.push((R.edi >>> 0)); // 867879: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 86787a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86787f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 867882: test eax, eax
        if (!R.zf) { pc = 0x867918; continue; } // 867884: jne 0x867918
        pc = 0x86788a; continue;
      case 0x86788a:
        R.logic((R.ebx >>> 0) & 0x16288, 32); // 86788a: test ebx, 0x16288
        if (R.zf) { pc = 0x867918; continue; } // 867890: je 0x867918
        pc = 0x867896; continue;
      case 0x867896:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 867896: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86789c: test eax, eax
        if (R.zf) { pc = 0x867918; continue; } // 86789e: je 0x867918
        pc = 0x8678a0; continue;
      case 0x8678a0:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8678a0: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8678a3: test ecx, ecx
        if (R.zf) { pc = 0x867918; continue; } // 8678a5: je 0x867918
        pc = 0x8678a7; continue;
      case 0x8678a7:
        R.eax = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8678a7: movsx eax, byte ptr [eax + 0x5d]
        R.push((R.eax >>> 0)); // 8678ab: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8678ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8678b1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8678b4: test eax, eax
        if (R.zf) { pc = 0x8678f3; continue; } // 8678b6: je 0x8678f3
        pc = 0x8678b8; continue;
      case 0x8678b8:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 8678b8: movsx ecx, byte ptr [esi + 0x44]
        R.eax = (0x88888889) | 0; // 8678bc: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8678c1: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8678c3: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 8678c5: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 8678c8: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8678ca: shr ecx, 0x1f
        R.edx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 8678cd: lea edx, [edx + ecx + 0xa]
        R.push((R.edx >>> 0)); // 8678d1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8678d2: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 8678d7: mov ebp, eax
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8678d9: mov eax, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8678df: mov ecx, dword ptr [eax + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 8678e2: movsx edx, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 8678e6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8678e7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8678ec: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8678ef: cmp eax, ebp
        if (R.cLE) { pc = 0x867918; continue; } // 8678f1: jle 0x867918
        pc = 0x8678f3; continue;
      case 0x8678f3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8678f3: mov eax, dword ptr [esi]
        R.push(0x1); // 8678f5: push 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8678f7: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8678fa: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8678fd: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 867900: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 867905: lea ecx, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 867908: mov edx, dword ptr [edi + 0xcf]
        R.push((R.ecx >>> 0)); // 86790e: push ecx
        R.push((R.edx >>> 0)); // 86790f: push edx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 867910: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 867915: add esp, 0xc
        pc = 0x867918; continue;
      case 0x867918:
        R.logic((R.ebx >>> 0) & 0x20001, 32); // 867918: test ebx, 0x20001
        R.ebp = (R.pop()) | 0; // 86791e: pop ebp
        if (R.zf) { pc = 0x867968; continue; } // 86791f: je 0x867968
        pc = 0x867921; continue;
      case 0x867921:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 867921: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 867927: test eax, eax
        if (R.zf) { pc = 0x867968; continue; } // 867929: je 0x867968
        pc = 0x86792b; continue;
      case 0x86792b:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 86792b: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86792e: test ecx, ecx
        if (R.zf) { pc = 0x867968; continue; } // 867930: je 0x867968
        pc = 0x867932; continue;
      case 0x867932:
        R.push(0x1e); // 867932: push 0x1e
        R.edi = ((R.eax >>> 0)) | 0; // 867934: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 867936: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 86793b: mov ecx, dword ptr [edi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86793e: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 867941: movsx edx, byte ptr [ecx + 0x16]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 867945: cmp edx, eax
        if (R.cLE) { pc = 0x867968; continue; } // 867947: jle 0x867968
        pc = 0x867949; continue;
      case 0x867949:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867949: mov eax, dword ptr [esi]
        R.push(0x1); // 86794b: push 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86794d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 867950: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 867953: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 867956: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 86795b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 86795e: push ecx
        R.push((R.edi >>> 0)); // 86795f: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 867960: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 867965: add esp, 0xc
        pc = 0x867968; continue;
      case 0x867968:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 867968: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86796c: test eax, eax
        if (R.zf) { pc = 0x867997; continue; } // 86796e: je 0x867997
        pc = 0x867970; continue;
      case 0x867970:
        R.logic((R.ebx >>> 0) & 0xe0000000, 32); // 867970: test ebx, 0xe0000000
        if (R.zf) { pc = 0x867997; continue; } // 867976: je 0x867997
        pc = 0x867978; continue;
      case 0x867978:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867978: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86797a: mov ecx, dword ptr [0xae23bc]
        R.push((R.ebx >>> 0)); // 867980: push ebx
        R.push((R.eax >>> 0)); // 867981: push eax
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 867982: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 867985: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 867988: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 86798b: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 86798e: push edx
        R.call(0x549cf0, { n: 3, thisEcx: false, calleeClean: false }); // 86798f: call 0x549cf0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 867994: add esp, 0xc
        pc = 0x867997; continue;
      case 0x867997:
        R.edi = (R.pop()) | 0; // 867997: pop edi
        R.esi = (R.pop()) | 0; // 867998: pop esi
        R.ebx = (R.pop()) | 0; // 867999: pop ebx
        return R.ret(2); // 86799a: ret 8
      default: throw new Error(`f_867700: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
