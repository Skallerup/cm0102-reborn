// 0x864550 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 547770=2, 549e50=1, 54cdb0=2tc, 5968d0=2tc, 5a0590=1tc, 944c9f=5, 945e40=4c, 945e80=4c, 945ff0=0f, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_864550(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x864550;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x864550:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 864550: mov ecx, dword ptr [0xae1050]
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 864556: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 864559: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86455a: mov ebx, dword ptr [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 86455e: push ebp
        R.push((R.esi >>> 0)); // 86455f: push esi
        R.push((R.edi >>> 0)); // 864560: push edi
        R.push((R.ebx >>> 0)); // 864561: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 864562: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864567: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 864569: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x864597; continue; } // 86456e: je 0x864597
        pc = 0x864570; continue;
      case 0x864570:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864570: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 864573: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 864576: cmp cl, 5
        if (R.zf) { pc = 0x864597; continue; } // 864579: je 0x864597
        pc = 0x86457b; continue;
      case 0x86457b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86457b: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86457e: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 864584: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 864587: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86458a: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86458c: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 86458e: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 864591: mov dword ptr [esp + 0x18], edx
        pc = 0x86459f; continue; // 864595: jmp 0x86459f
      case 0x864597:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 864597: mov dword ptr [esp + 0x18], 0
        pc = 0x86459f; continue;
      case 0x86459f:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86459f: mov edi, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8645a1: mov cl, byte ptr [ebx + 0x18]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8645a4: mov dword ptr [esp + 0x20], edi
        R.esi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8645a8: mov esi, dword ptr [ebx + 0x61]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8645ab: fild dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8645af: mov byte ptr [esp + 0x13], cl
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8645b3: mov ecx, dword ptr [esp + 0x3c]
        R.eax = ((R.esi >>> 0)) | 0; // 8645b7: mov eax, esi
        R.st[0] = R.st[0] / R.m.s32(((0xae2364) | 0) >>> 0); // 8645b9: fidiv dword ptr [0xae2364]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8645bf: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8645c1: mov dword ptr [esp + 0x1c], eax
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 8645c5: fstp dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x86461a; continue; } // 8645c9: je 0x86461a
        pc = 0x8645cb; continue;
      case 0x8645cb:
        R.edx = ((R.ecx >>> 0)) | 0; // 8645cb: mov edx, ecx
        R.eax = (0x10624dd3) | 0; // 8645cd: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8645d2: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8645d9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8645db: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8645de: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8645e0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8645e3: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8645e5: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8645e9: inc dl
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8645eb: movsx ebp, dl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8645ee: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8645f0: mov dword ptr [esp + 0x14], ebp
        if (R.zf) { pc = 0x86467a; continue; } // 8645f4: je 0x86467a
        pc = 0x8645fa; continue;
      case 0x8645fa:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8645fa: mov ecx, dword ptr [esp + 0x3c]
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x2, 8); // 8645fe: cmp byte ptr [ecx + 0x64], 2
        if (!R.zf) { pc = 0x864669; continue; } // 864602: jne 0x864669
        pc = 0x864604; continue;
      case 0x864604:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 864604: dec ebp
        R.sub((R.ebp >>> 0), 0x1, 32); // 864605: cmp ebp, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864608: mov dword ptr [esp + 0x14], ebp
        if (R.cL) { pc = 0x864660; continue; } // 86460c: jl 0x864660
        pc = 0x86460e; continue;
      case 0x86460e:
        R.sub((R.ebp >>> 0), 0x4, 32); // 86460e: cmp ebp, 4
        if (R.cLE) { pc = 0x864669; continue; } // 864611: jle 0x864669
        pc = 0x864613; continue;
      case 0x864613:
        R.ebp = (0x4) | 0; // 864613: mov ebp, 4
        pc = 0x864665; continue; // 864618: jmp 0x864665
      case 0x86461a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86461a: test eax, eax
        if (R.zf) { pc = 0x864635; continue; } // 86461c: je 0x864635
        pc = 0x86461e; continue;
      case 0x86461e:
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 86461e: movsx ecx, word ptr [eax + 0xd]
        R.eax = (0x10624dd3) | 0; // 864622: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864627: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864629: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 86462c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 86462e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 864631: add edx, eax
        pc = 0x864651; continue; // 864633: jmp 0x864651
      case 0x864635:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864635: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864638: test eax, eax
        if (R.zf) { pc = 0x864660; continue; } // 86463a: je 0x864660
        pc = 0x86463c; continue;
      case 0x86463c:
        R.ecx = (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 86463c: movsx ecx, word ptr [eax + 0xc]
        R.eax = (0x10624dd3) | 0; // 864640: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864645: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864647: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 86464a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 86464c: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86464f: add edx, ecx
        pc = 0x864651; continue;
      case 0x864651:
        R.sub((R.edx >>> 0), 0x1, 32); // 864651: cmp edx, 1
        if (!R.cL) { pc = 0x86465b; continue; } // 864654: jge 0x86465b
        pc = 0x864656; continue;
      case 0x864656:
        R.edx = (0x1) | 0; // 864656: mov edx, 1
        pc = 0x86465b; continue;
      case 0x86465b:
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86465b: movsx ebp, dl
        pc = 0x864665; continue; // 86465e: jmp 0x864665
      case 0x864660:
        R.ebp = (0x1) | 0; // 864660: mov ebp, 1
        pc = 0x864665; continue;
      case 0x864665:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864665: mov dword ptr [esp + 0x14], ebp
        pc = 0x864669; continue;
      case 0x864669:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864669: mov ecx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86466d: test ecx, ecx
        if (R.zf) { pc = 0x86467e; continue; } // 86466f: je 0x86467e
        pc = 0x864671; continue;
      case 0x864671:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864671: mov al, byte ptr [ebx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 864674: test al, al
        if (R.zf) { pc = 0x86467e; continue; } // 864676: je 0x86467e
        pc = 0x864678; continue;
      case 0x864678:
        pc = 0x8646a4; continue; // 864678: jmp 0x8646a4
      case 0x86467a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86467a: mov ecx, dword ptr [esp + 0x18]
        pc = 0x86467e; continue;
      case 0x86467e:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 86467e: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864681: test eax, eax
        if (R.zf) { pc = 0x86468c; continue; } // 864683: je 0x86468c
        pc = 0x864685; continue;
      case 0x864685:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864685: mov al, byte ptr [ebx + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 864688: test al, al
        if (!R.zf) { pc = 0x8646a4; continue; } // 86468a: jne 0x8646a4
        pc = 0x86468c; continue;
      case 0x86468c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86468c: mov al, byte ptr [ebx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86468f: test al, al
        if (!R.zf) { pc = 0x8646a4; continue; } // 864691: jne 0x8646a4
        pc = 0x864693; continue;
      case 0x864693:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 864693: test esi, esi
        if (R.zf) { pc = 0x86469b; continue; } // 864695: je 0x86469b
        pc = 0x864697; continue;
      case 0x864697:
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 864697: mov al, 0xb
        pc = 0x8646a4; continue; // 864699: jmp 0x8646a4
      case 0x86469b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86469b: mov al, byte ptr [ebx + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86469e: test al, al
        if (!R.zf) { pc = 0x8646a4; continue; } // 8646a0: jne 0x8646a4
        pc = 0x8646a2; continue;
      case 0x8646a2:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 8646a2: mov al, 9
        pc = 0x8646a4; continue;
      case 0x8646a4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8646a4: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 8646a7: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 8646aa: cmp eax, 0xa
        if (!R.cBE) { pc = 0x864ce3; continue; } // 8646ad: ja 0x864ce3
        pc = 0x8646b3; continue;
      case 0x8646b3:
        pc = [0x8646ba, 0x864789, 0x8648c8, 0x8649fd, 0x864b3b, 0x864c0a, 0x864d34, 0x864d34, 0x864d34, 0x864ce3, 0x864d34][R.eax >>> 0]; continue; // 8646b3: jmp dword ptr [eax*4 + 0x8665b8]
      case 0x8646ba:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8646ba: test ecx, ecx
        if (R.zf) { pc = 0x8646e0; continue; } // 8646bc: je 0x8646e0
        pc = 0x8646be; continue;
      case 0x8646be:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8646be: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 8646c2: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8646c7: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8646ce: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8646d0: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8646d3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8646d5: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 8646d8: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8646dc: cmp eax, ebp
        if (!R.cLE) { pc = 0x864712; continue; } // 8646de: jg 0x864712
        pc = 0x8646e0; continue;
      case 0x8646e0:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 8646e0: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8646e3: test eax, eax
        if (R.zf) { pc = 0x864718; continue; } // 8646e5: je 0x864718
        pc = 0x8646e7; continue;
      case 0x8646e7:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 8646e7: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8646ea: test eax, eax
        if (R.zf) { pc = 0x864718; continue; } // 8646ec: je 0x864718
        pc = 0x8646ee; continue;
      case 0x8646ee:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 8646ee: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x864718; continue; } // 8646f2: je 0x864718
        pc = 0x8646f4; continue;
      case 0x8646f4:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8646f4: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 8646fb: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864700: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864702: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 864705: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 864707: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 86470a: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86470e: cmp eax, ebp
        if (R.cLE) { pc = 0x864718; continue; } // 864710: jle 0x864718
        pc = 0x864712; continue;
      case 0x864712:
        R.ebp = ((R.eax >>> 0)) | 0; // 864712: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864714: mov dword ptr [esp + 0x14], ebp
        pc = 0x864718; continue;
      case 0x864718:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864718: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86471b: test eax, eax
        if (R.zf) { pc = 0x864739; continue; } // 86471d: je 0x864739
        pc = 0x86471f; continue;
      case 0x86471f:
        R.edx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 86471f: movsx edx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 864723: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 864727: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 86472b: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 86472d: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 86472f: fmulp st(1)
        R.st[0] = R.st[0] * 2.5e-08; // 864731: fmul qword ptr [0x96ff38]
        pc = 0x864755; continue; // 864737: jmp 0x864755
      case 0x864739:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864739: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 86473d: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864743: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 25000.0; // 864749: fmul dword ptr [0x96ff34]
        R.st[0] = R.st[0] * 0.0001; // 86474f: fmul qword ptr [0x96a5c0]
        pc = 0x864755; continue;
      case 0x864755:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864755: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864759: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 86475b: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 864761: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864765: fstp st(0)
        R.fpush(750.0); // 864767: fld dword ptr [0x96ff30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 86476d: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864771: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864773: test ah, 0x41
        if (!R.zf) { pc = 0x8649db; continue; } // 864776: jne 0x8649db
        pc = 0x86477c; continue;
      case 0x86477c:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x443b8000); // 86477c: mov dword ptr [esp + 0x4c], 0x443b8000
        pc = 0x864ceb; continue; // 864784: jmp 0x864ceb
      case 0x864789:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 864789: test ecx, ecx
        if (R.zf) { pc = 0x8647af; continue; } // 86478b: je 0x8647af
        pc = 0x86478d; continue;
      case 0x86478d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86478d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864791: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864798: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 86479d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 86479f: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 8647a2: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8647a4: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 8647a7: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8647ab: cmp eax, ebp
        if (!R.cLE) { pc = 0x8647e1; continue; } // 8647ad: jg 0x8647e1
        pc = 0x8647af; continue;
      case 0x8647af:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 8647af: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8647b2: test eax, eax
        if (R.zf) { pc = 0x8647e7; continue; } // 8647b4: je 0x8647e7
        pc = 0x8647b6; continue;
      case 0x8647b6:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 8647b6: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8647b9: test eax, eax
        if (R.zf) { pc = 0x8647e7; continue; } // 8647bb: je 0x8647e7
        pc = 0x8647bd; continue;
      case 0x8647bd:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8647bd: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 8647c4: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8647c9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8647cb: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8647ce: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8647d0: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 8647d3: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8647d7: cmp eax, ebp
        if (R.cLE) { pc = 0x8647e7; continue; } // 8647d9: jle 0x8647e7
        pc = 0x8647db; continue;
      case 0x8647db:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 8647db: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x8647e7; continue; } // 8647df: je 0x8647e7
        pc = 0x8647e1; continue;
      case 0x8647e1:
        R.ebp = ((R.eax >>> 0)) | 0; // 8647e1: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8647e3: mov dword ptr [esp + 0x14], ebp
        pc = 0x8647e7; continue;
      case 0x8647e7:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 8647e7: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8647ea: test eax, eax
        if (R.zf) { pc = 0x864808; continue; } // 8647ec: je 0x864808
        pc = 0x8647ee; continue;
      case 0x8647ee:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 8647ee: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 8647f2: mov dword ptr [esp + 0x4c], ecx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 8647f6: fild dword ptr [esp + 0x4c]
        R.fpush(R.st[0]); // 8647fa: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 8647fc: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8647fe: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 864800: fmul qword ptr [0x968eb8]
        pc = 0x864824; continue; // 864806: jmp 0x864824
      case 0x864808:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864808: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 86480c: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864812: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 10000.0; // 864818: fmul dword ptr [0x96d1b0]
        R.st[0] = R.st[0] * 0.0001; // 86481e: fmul qword ptr [0x96a5c0]
        pc = 0x864824; continue;
      case 0x864824:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864824: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864828: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 86482a: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 864830: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864834: fstp st(0)
        R.fpush(500.0); // 864836: fld dword ptr [0x96d1a8]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 86483c: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864840: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864842: test ah, 0x41
        if (!R.zf) { pc = 0x86484f; continue; } // 864845: jne 0x86484f
        pc = 0x864847; continue;
      case 0x864847:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x43fa0000); // 864847: mov dword ptr [esp + 0x4c], 0x43fa0000
        pc = 0x86484f; continue;
      case 0x86484f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86484f: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864853: test eax, eax
        if (R.zf) { pc = 0x8649c7; continue; } // 864855: je 0x8649c7
        pc = 0x86485b; continue;
      case 0x86485b:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 86485b: cmp eax, dword ptr [esp + 0x3c]
        if (R.zf) { pc = 0x8649c7; continue; } // 86485f: je 0x8649c7
        pc = 0x864865; continue;
      case 0x864865:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864865: mov al, byte ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 864869: cmp al, 0xb
        if (R.zf) { pc = 0x864871; continue; } // 86486b: je 0x864871
        pc = 0x86486d; continue;
      case 0x86486d:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 86486d: cmp al, 6
        if (!R.zf) { pc = 0x864893; continue; } // 86486f: jne 0x864893
        pc = 0x864871; continue;
      case 0x864871:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864871: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 864875: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86487a: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864881: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864883: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 864886: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 864888: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 86488b: lea ecx, [edx + eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 86488f: cmp ecx, ebp
        if (R.cLE) { pc = 0x8648a0; continue; } // 864891: jle 0x8648a0
        pc = 0x864893; continue;
      case 0x864893:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x48127c00); // 864893: mov dword ptr [esp + 0x4c], 0x48127c00
        pc = 0x864ceb; continue; // 86489b: jmp 0x864ceb
      case 0x8648a0:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8648a0: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 2500.0); R.fpop(); // 8648a4: fcomp dword ptr [0x968dac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8648aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8648ac: test ah, 1
        if (R.zf) { pc = 0x864ceb; continue; } // 8648af: je 0x864ceb
        pc = 0x8648b5; continue;
      case 0x8648b5:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8648b5: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 1.35; // 8648b9: fmul qword ptr [0x969588]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8648bf: fstp dword ptr [esp + 0x4c]
        pc = 0x864ceb; continue; // 8648c3: jmp 0x864ceb
      case 0x8648c8:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8648c8: test ecx, ecx
        if (R.zf) { pc = 0x8648ee; continue; } // 8648ca: je 0x8648ee
        pc = 0x8648cc; continue;
      case 0x8648cc:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8648cc: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 8648d0: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8648d5: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8648dc: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8648de: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8648e1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8648e3: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 8648e6: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8648ea: cmp eax, ebp
        if (!R.cLE) { pc = 0x864920; continue; } // 8648ec: jg 0x864920
        pc = 0x8648ee; continue;
      case 0x8648ee:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 8648ee: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8648f1: test eax, eax
        if (R.zf) { pc = 0x864926; continue; } // 8648f3: je 0x864926
        pc = 0x8648f5; continue;
      case 0x8648f5:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 8648f5: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8648f8: test eax, eax
        if (R.zf) { pc = 0x864926; continue; } // 8648fa: je 0x864926
        pc = 0x8648fc; continue;
      case 0x8648fc:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8648fc: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864903: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864908: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 86490a: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 86490d: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 86490f: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 864912: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864916: cmp eax, ebp
        if (R.cLE) { pc = 0x864926; continue; } // 864918: jle 0x864926
        pc = 0x86491a; continue;
      case 0x86491a:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 86491a: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x864926; continue; } // 86491e: je 0x864926
        pc = 0x864920; continue;
      case 0x864920:
        R.ebp = ((R.eax >>> 0)) | 0; // 864920: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864922: mov dword ptr [esp + 0x14], ebp
        pc = 0x864926; continue;
      case 0x864926:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864926: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864929: test eax, eax
        if (R.zf) { pc = 0x864947; continue; } // 86492b: je 0x864947
        pc = 0x86492d; continue;
      case 0x86492d:
        R.edx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 86492d: movsx edx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 864931: mov dword ptr [esp + 0x4c], edx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 864935: fild dword ptr [esp + 0x4c]
        R.fpush(R.st[0]); // 864939: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 86493b: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 86493d: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 86493f: fmul qword ptr [0x968eb8]
        pc = 0x864963; continue; // 864945: jmp 0x864963
      case 0x864947:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864947: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 86494b: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864951: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 10000.0; // 864957: fmul dword ptr [0x96d1b0]
        R.st[0] = R.st[0] * 0.0001; // 86495d: fmul qword ptr [0x96a5c0]
        pc = 0x864963; continue;
      case 0x864963:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864963: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864967: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 864969: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86496f: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864973: fstp st(0)
        R.fpush(500.0); // 864975: fld dword ptr [0x96d1a8]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 86497b: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86497f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864981: test ah, 0x41
        if (!R.zf) { pc = 0x86498e; continue; } // 864984: jne 0x86498e
        pc = 0x864986; continue;
      case 0x864986:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x43fa0000); // 864986: mov dword ptr [esp + 0x4c], 0x43fa0000
        pc = 0x86498e; continue;
      case 0x86498e:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86498e: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864992: test eax, eax
        if (R.zf) { pc = 0x8649c7; continue; } // 864994: je 0x8649c7
        pc = 0x864996; continue;
      case 0x864996:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 864996: cmp eax, dword ptr [esp + 0x3c]
        if (R.zf) { pc = 0x8649c7; continue; } // 86499a: je 0x8649c7
        pc = 0x86499c; continue;
      case 0x86499c:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86499c: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 8649a3: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8649a8: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8649aa: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 8649ad: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8649af: shr ecx, 0x1f
        R.edx = (((R.edx + R.ecx + 0x4) | 0)) | 0; // 8649b2: lea edx, [edx + ecx + 4]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 8649b6: cmp edx, ebp
        if (R.cLE) { pc = 0x8649c7; continue; } // 8649b8: jle 0x8649c7
        pc = 0x8649ba; continue;
      case 0x8649ba:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x48127c00); // 8649ba: mov dword ptr [esp + 0x4c], 0x48127c00
        pc = 0x864ceb; continue; // 8649c2: jmp 0x864ceb
      case 0x8649c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8649c7: mov al, byte ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8649cb: cmp al, 0xb
        if (R.zf) { pc = 0x864ceb; continue; } // 8649cd: je 0x864ceb
        pc = 0x8649d3; continue;
      case 0x8649d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8649d3: cmp al, 6
        if (R.zf) { pc = 0x864ceb; continue; } // 8649d5: je 0x864ceb
        pc = 0x8649db; continue;
      case 0x8649db:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8649db: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 25000.0); R.fpop(); // 8649df: fcomp dword ptr [0x96ff34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8649e5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8649e7: test ah, 0x41
        if (!R.zf) { pc = 0x864ceb; continue; } // 8649ea: jne 0x864ceb
        pc = 0x8649f0; continue;
      case 0x8649f0:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x48127c00); // 8649f0: mov dword ptr [esp + 0x4c], 0x48127c00
        pc = 0x864ceb; continue; // 8649f8: jmp 0x864ceb
      case 0x8649fd:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8649fd: test ecx, ecx
        if (R.zf) { pc = 0x864a23; continue; } // 8649ff: je 0x864a23
        pc = 0x864a01; continue;
      case 0x864a01:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864a01: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864a05: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864a0c: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864a11: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864a13: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 864a16: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 864a18: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 864a1b: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864a1f: cmp eax, ebp
        if (!R.cLE) { pc = 0x864a55; continue; } // 864a21: jg 0x864a55
        pc = 0x864a23; continue;
      case 0x864a23:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864a23: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864a26: test eax, eax
        if (R.zf) { pc = 0x864a5b; continue; } // 864a28: je 0x864a5b
        pc = 0x864a2a; continue;
      case 0x864a2a:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 864a2a: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864a2d: test eax, eax
        if (R.zf) { pc = 0x864a5b; continue; } // 864a2f: je 0x864a5b
        pc = 0x864a31; continue;
      case 0x864a31:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864a31: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864a38: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864a3d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864a3f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 864a42: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 864a44: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 864a47: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864a4b: cmp eax, ebp
        if (R.cLE) { pc = 0x864a5b; continue; } // 864a4d: jle 0x864a5b
        pc = 0x864a4f; continue;
      case 0x864a4f:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 864a4f: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x864a5b; continue; } // 864a53: je 0x864a5b
        pc = 0x864a55; continue;
      case 0x864a55:
        R.ebp = ((R.eax >>> 0)) | 0; // 864a55: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864a57: mov dword ptr [esp + 0x14], ebp
        pc = 0x864a5b; continue;
      case 0x864a5b:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864a5b: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864a5e: test eax, eax
        if (R.zf) { pc = 0x864a7c; continue; } // 864a60: je 0x864a7c
        pc = 0x864a62; continue;
      case 0x864a62:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 864a62: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 864a66: mov dword ptr [esp + 0x4c], ecx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 864a6a: fild dword ptr [esp + 0x4c]
        R.fpush(R.st[0]); // 864a6e: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 864a70: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 864a72: fmulp st(1)
        R.st[0] = R.st[0] * 5e-09; // 864a74: fmul qword ptr [0x96ff28]
        pc = 0x864a98; continue; // 864a7a: jmp 0x864a98
      case 0x864a7c:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864a7c: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 864a80: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864a86: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 5000.0; // 864a8c: fmul dword ptr [0x968db0]
        R.st[0] = R.st[0] * 0.0001; // 864a92: fmul qword ptr [0x96a5c0]
        pc = 0x864a98; continue;
      case 0x864a98:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864a98: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864a9c: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 864a9e: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 864aa4: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864aa8: fstp st(0)
        R.fpush(275.0); // 864aaa: fld dword ptr [0x96ff20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 864ab0: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864ab4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864ab6: test ah, 0x41
        if (!R.zf) { pc = 0x864ac5; continue; } // 864ab9: jne 0x864ac5
        pc = 0x864abb; continue;
      case 0x864abb:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x43898000); // 864abb: mov dword ptr [esp + 0x4c], 0x43898000
        pc = 0x864ade; continue; // 864ac3: jmp 0x864ade
      case 0x864ac5:
        R.fpush(5000.0); // 864ac5: fld dword ptr [0x968db0]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 864acb: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864acf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 864ad1: test ah, 1
        if (R.zf) { pc = 0x864ade; continue; } // 864ad4: je 0x864ade
        pc = 0x864ad6; continue;
      case 0x864ad6:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x459c4000); // 864ad6: mov dword ptr [esp + 0x4c], 0x459c4000
        pc = 0x864ade; continue;
      case 0x864ade:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864ade: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864ae2: test eax, eax
        if (R.zf) { pc = 0x864ceb; continue; } // 864ae4: je 0x864ceb
        pc = 0x864aea; continue;
      case 0x864aea:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 864aea: cmp eax, dword ptr [esp + 0x3c]
        if (R.zf) { pc = 0x864ceb; continue; } // 864aee: je 0x864ceb
        pc = 0x864af4; continue;
      case 0x864af4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864af4: mov al, byte ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 864af8: cmp al, 6
        if (R.zf) { pc = 0x864ceb; continue; } // 864afa: je 0x864ceb
        pc = 0x864b00; continue;
      case 0x864b00:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 864b00: cmp al, 0xb
        if (R.zf) { pc = 0x864ceb; continue; } // 864b02: je 0x864ceb
        pc = 0x864b08; continue;
      case 0x864b08:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864b08: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 864b0c: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864b11: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864b18: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864b1a: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 864b1d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 864b1f: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 864b22: lea ecx, [edx + eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 864b26: cmp ecx, ebp
        if (R.cLE) { pc = 0x864ceb; continue; } // 864b28: jle 0x864ceb
        pc = 0x864b2e; continue;
      case 0x864b2e:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x48127c00); // 864b2e: mov dword ptr [esp + 0x4c], 0x48127c00
        pc = 0x864ceb; continue; // 864b36: jmp 0x864ceb
      case 0x864b3b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 864b3b: test ecx, ecx
        if (R.zf) { pc = 0x864b61; continue; } // 864b3d: je 0x864b61
        pc = 0x864b3f; continue;
      case 0x864b3f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864b3f: mov edx, dword ptr [esp + 0x18]
        R.eax = (0x10624dd3) | 0; // 864b43: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864b48: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864b4f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864b51: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 864b54: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 864b56: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 864b59: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864b5d: cmp eax, ebp
        if (!R.cLE) { pc = 0x864b93; continue; } // 864b5f: jg 0x864b93
        pc = 0x864b61; continue;
      case 0x864b61:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864b61: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864b64: test eax, eax
        if (R.zf) { pc = 0x864b99; continue; } // 864b66: je 0x864b99
        pc = 0x864b68; continue;
      case 0x864b68:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 864b68: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864b6b: test eax, eax
        if (R.zf) { pc = 0x864b99; continue; } // 864b6d: je 0x864b99
        pc = 0x864b6f; continue;
      case 0x864b6f:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864b6f: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864b76: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864b7b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864b7d: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 864b80: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 864b82: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 864b85: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864b89: cmp eax, ebp
        if (R.cLE) { pc = 0x864b99; continue; } // 864b8b: jle 0x864b99
        pc = 0x864b8d; continue;
      case 0x864b8d:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 864b8d: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x864b99; continue; } // 864b91: je 0x864b99
        pc = 0x864b93; continue;
      case 0x864b93:
        R.ebp = ((R.eax >>> 0)) | 0; // 864b93: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864b95: mov dword ptr [esp + 0x14], ebp
        pc = 0x864b99; continue;
      case 0x864b99:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864b99: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864b9c: test eax, eax
        if (R.zf) { pc = 0x864bba; continue; } // 864b9e: je 0x864bba
        pc = 0x864ba0; continue;
      case 0x864ba0:
        R.edx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 864ba0: movsx edx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 864ba4: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 864ba8: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 864bac: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 864bae: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 864bb0: fmulp st(1)
        R.st[0] = R.st[0] * 1e-09; // 864bb2: fmul qword ptr [0x96ff18]
        pc = 0x864bd6; continue; // 864bb8: jmp 0x864bd6
      case 0x864bba:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864bba: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 864bbe: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864bc4: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 1000.0; // 864bca: fmul dword ptr [0x96d2dc]
        R.st[0] = R.st[0] * 0.0001; // 864bd0: fmul qword ptr [0x96a5c0]
        pc = 0x864bd6; continue;
      case 0x864bd6:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864bd6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864bda: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 864bdc: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 864be2: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864be6: fstp st(0)
        R.fpush(250.0); // 864be8: fld dword ptr [0x96d210]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 864bee: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864bf2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864bf4: test ah, 0x41
        if (!R.zf) { pc = 0x864cd2; continue; } // 864bf7: jne 0x864cd2
        pc = 0x864bfd; continue;
      case 0x864bfd:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x437a0000); // 864bfd: mov dword ptr [esp + 0x4c], 0x437a0000
        pc = 0x864ceb; continue; // 864c05: jmp 0x864ceb
      case 0x864c0a:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 864c0a: test ecx, ecx
        if (R.zf) { pc = 0x864c30; continue; } // 864c0c: je 0x864c30
        pc = 0x864c0e; continue;
      case 0x864c0e:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 864c0e: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864c12: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864c19: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864c1e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864c20: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 864c23: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 864c25: shr ecx, 0x1f
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 864c28: lea eax, [edx + ecx + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864c2c: cmp eax, ebp
        if (!R.cLE) { pc = 0x864c62; continue; } // 864c2e: jg 0x864c62
        pc = 0x864c30; continue;
      case 0x864c30:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864c30: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864c33: test eax, eax
        if (R.zf) { pc = 0x864c68; continue; } // 864c35: je 0x864c68
        pc = 0x864c37; continue;
      case 0x864c37:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 864c37: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864c3a: test eax, eax
        if (R.zf) { pc = 0x864c68; continue; } // 864c3c: je 0x864c68
        pc = 0x864c3e; continue;
      case 0x864c3e:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 864c3e: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 864c45: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 864c4a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 864c4c: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 864c4f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 864c51: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 864c54: lea eax, [edx + eax + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 864c58: cmp eax, ebp
        if (R.cLE) { pc = 0x864c68; continue; } // 864c5a: jle 0x864c68
        pc = 0x864c5c; continue;
      case 0x864c5c:
        R.sub(R.m.u8(((R.ebx + 0x28) | 0) >>> 0), 0xb, 8); // 864c5c: cmp byte ptr [ebx + 0x28], 0xb
        if (R.zf) { pc = 0x864c68; continue; } // 864c60: je 0x864c68
        pc = 0x864c62; continue;
      case 0x864c62:
        R.ebp = ((R.eax >>> 0)) | 0; // 864c62: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 864c64: mov dword ptr [esp + 0x14], ebp
        pc = 0x864c68; continue;
      case 0x864c68:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 864c68: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864c6b: test eax, eax
        if (R.zf) { pc = 0x864c89; continue; } // 864c6d: je 0x864c89
        pc = 0x864c6f; continue;
      case 0x864c6f:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 864c6f: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 864c73: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 864c77: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 864c7b: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 864c7d: fmul st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 864c7f: fmulp st(1)
        R.st[0] = R.st[0] * 1e-09; // 864c81: fmul qword ptr [0x96ff18]
        pc = 0x864ca5; continue; // 864c87: jmp 0x864ca5
      case 0x864c89:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 864c89: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 864c8d: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] + 1.0; // 864c93: fadd dword ptr [0x968e70]
        R.st[0] = R.st[0] * 1000.0; // 864c99: fmul dword ptr [0x96d2dc]
        R.st[0] = R.st[0] * 0.0001; // 864c9f: fmul qword ptr [0x96a5c0]
        pc = 0x864ca5; continue;
      case 0x864ca5:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 864ca5: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 864ca9: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 864cab: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 864cb1: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 864cb5: fstp st(0)
        R.fpush(200.0); // 864cb7: fld dword ptr [0x96d834]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 864cbd: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864cc1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864cc3: test ah, 0x41
        if (!R.zf) { pc = 0x864cd2; continue; } // 864cc6: jne 0x864cd2
        pc = 0x864cc8; continue;
      case 0x864cc8:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x43480000); // 864cc8: mov dword ptr [esp + 0x4c], 0x43480000
        pc = 0x864ceb; continue; // 864cd0: jmp 0x864ceb
      case 0x864cd2:
        R.fpush(1000.0); // 864cd2: fld dword ptr [0x96d2dc]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 864cd8: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864cdc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 864cde: test ah, 1
        if (R.zf) { pc = 0x864ceb; continue; } // 864ce1: je 0x864ceb
        pc = 0x864ce3; continue;
      case 0x864ce3:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x447a0000); // 864ce3: mov dword ptr [esp + 0x4c], 0x447a0000
        pc = 0x864ceb; continue;
      case 0x864ceb:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 864ceb: mov ebx, dword ptr [esp + 0x3c]
        pc = 0x864cef; continue;
      case 0x864cef:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 864cef: test ebx, ebx
        if (R.zf) { pc = 0x8665a9; continue; } // 864cf1: je 0x8665a9
        pc = 0x864cf7; continue;
      case 0x864cf7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864cf7: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864cfb: test eax, eax
        if (R.zf) { pc = 0x8659f0; continue; } // 864cfd: je 0x8659f0
        pc = 0x864d03; continue;
      case 0x864d03:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 864d03: cmp byte ptr [ebx + 0x64], 1
        if (R.zf) { pc = 0x8656f2; continue; } // 864d07: je 0x8656f2
        pc = 0x864d0d; continue;
      case 0x864d0d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 864d0d: mov ax, word ptr [ebx + 0x80]
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 864d14: movsx esi, ax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 864d17: mov dword ptr [esp + 0x48], esi
        R.sub(((R.eax >>> 0) & 0xffff), 0x8ca, 16); // 864d1b: cmp ax, 0x8ca
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 864d1f: fild dword ptr [esp + 0x48]
        if (R.cLE) { pc = 0x8656ea; continue; } // 864d23: jle 0x8656ea
        pc = 0x864d29; continue;
      case 0x864d29:
        R.st[0] = R.st[0] * 0.00012; // 864d29: fmul qword ptr [0x96ff10]
        pc = 0x865707; continue; // 864d2f: jmp 0x865707
      case 0x864d34:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864d34: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864d38: test eax, eax
        if (R.zf) { pc = 0x865699; continue; } // 864d3a: je 0x865699
        pc = 0x864d40; continue;
      case 0x864d40:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864d40: mov cl, byte ptr [esp + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 864d44: cmp cl, 0xff
        if (!R.zf) { pc = 0x864e04; continue; } // 864d47: jne 0x864e04
        pc = 0x864d4d; continue;
      case 0x864d4d:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 864d4d: mov edx, dword ptr [esp + 0x3c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 864d51: test edx, edx
        if (R.zf) { pc = 0x864e04; continue; } // 864d53: je 0x864e04
        pc = 0x864d59; continue;
      case 0x864d59:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 864d59: mov cx, word ptr [edx + 0x80]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864d60: mov dl, byte ptr [esp + 0x13]
        R.esi = ((R.eax >>> 0)) | 0; // 864d64: mov esi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 864d66: mov ax, word ptr [esi + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 864d6a: cmp ax, cx
        if (R.cLE) { pc = 0x864d80; continue; } // 864d6d: jle 0x864d80
        pc = 0x864d6f; continue;
      case 0x864d6f:
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 864d6f: cmp dl, 0x18
        if (R.cL) { pc = 0x864d80; continue; } // 864d72: jl 0x864d80
        pc = 0x864d74; continue;
      case 0x864d74:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 864d74: cmp dl, 0x22
        if (!R.cL) { pc = 0x864d80; continue; } // 864d77: jge 0x864d80
        pc = 0x864d79; continue;
      case 0x864d79:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 864d79: mov cl, 1
        pc = 0x864e00; continue; // 864d7b: jmp 0x864e00
      case 0x864d80:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 864d80: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 864d83: movsx ecx, cx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 864d86: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 864d8a: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 864d8e: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 864d92: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 864d96: fld st(0)
        R.st[0] = R.st[0] * 0.75; // 864d98: fmul qword ptr [0x969040]
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 864d9e: fstp qword ptr [esp + 0x2c]
        R.fpush(R.st[1]); // 864da2: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x2c) | 0))); R.fpop(); // 864da4: fcomp qword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864da8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864daa: test ah, 0x41
        if (!R.zf) { pc = 0x864dbc; continue; } // 864dad: jne 0x864dbc
        pc = 0x864daf; continue;
      case 0x864daf:
        R.sub(((R.edx >>> 0) & 0xff), 0x15, 8); // 864daf: cmp dl, 0x15
        if (R.cL) { pc = 0x864dbc; continue; } // 864db2: jl 0x864dbc
        pc = 0x864db4; continue;
      case 0x864db4:
        R.fpop(); // 864db4: fstp st(0)
        R.fpop(); // 864db6: fstp st(0)
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 864db8: mov cl, 2
        pc = 0x864e00; continue; // 864dba: jmp 0x864e00
      case 0x864dbc:
        R.st[0] = R.st[0] * 0.5; // 864dbc: fmul qword ptr [0x968968]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 864dc2: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 864dc4: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864dc6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864dc8: test ah, 0x41
        if (!R.zf) { pc = 0x864dd2; continue; } // 864dcb: jne 0x864dd2
        pc = 0x864dcd; continue;
      case 0x864dcd:
        R.sub(((R.edx >>> 0) & 0xff), 0x11, 8); // 864dcd: cmp dl, 0x11
        if (!R.cL) { pc = 0x864dfe; continue; } // 864dd0: jge 0x864dfe
        pc = 0x864dd2; continue;
      case 0x864dd2:
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 864dd2: cmp dl, 0x18
        if (!R.cLE) { pc = 0x864dfe; continue; } // 864dd5: jg 0x864dfe
        pc = 0x864dd7; continue;
      case 0x864dd7:
        R.eax = (((R.m.u16(((R.esi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 864dd7: movsx eax, word ptr [esi + 7]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 864ddb: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 864dde: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 864de1: shl eax, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 864de3: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 864de7: fild dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((R.esp + 0x2c) | 0))); R.fpop(); // 864deb: fcomp qword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 864def: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 864df1: test ah, 0x41
        if (!R.zf) { pc = 0x864dfa; continue; } // 864df4: jne 0x864dfa
        pc = 0x864df6; continue;
      case 0x864df6:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 864df6: mov cl, 5
        pc = 0x864e00; continue; // 864df8: jmp 0x864e00
      case 0x864dfa:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 864dfa: mov cl, 6
        pc = 0x864e00; continue; // 864dfc: jmp 0x864e00
      case 0x864dfe:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 864dfe: mov cl, 4
        pc = 0x864e00; continue;
      case 0x864e00:
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 864e00: mov byte ptr [esp + 0x44], cl
        pc = 0x864e04; continue;
      case 0x864e04:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864e04: mov bl, byte ptr [esp + 0x4c]
        R.edi = (0x1c52) | 0; // 864e08: mov edi, 0x1c52
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 864e0d: cmp bl, 3
        if (!R.zf) { pc = 0x864e25; continue; } // 864e10: jne 0x864e25
        pc = 0x864e12; continue;
      case 0x864e12:
        R.fpush(85000.0); // 864e12: fld dword ptr [0x96feb0]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864e18: mov ebp, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864e1c: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue; // 864e20: jmp 0x864fca
      case 0x864e25:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 864e25: cmp bl, 1
        if (!R.zf) { pc = 0x864e4d; continue; } // 864e28: jne 0x864e4d
        pc = 0x864e2a; continue;
      case 0x864e2a:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864e2a: mov eax, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.eax + 0x59) | 0) >>> 0), 0xf, 8); // 864e2e: cmp byte ptr [eax + 0x59], 0xf
        if (!R.cL) { pc = 0x864e5e; continue; } // 864e32: jge 0x864e5e
        pc = 0x864e34; continue;
      case 0x864e34:
        R.sub(R.m.u8(((R.eax + 0x5a) | 0) >>> 0), 0xf, 8); // 864e34: cmp byte ptr [eax + 0x5a], 0xf
        if (R.cLE) { pc = 0x864e5e; continue; } // 864e38: jle 0x864e5e
        pc = 0x864e3a; continue;
      case 0x864e3a:
        R.fpush(92500.0); // 864e3a: fld dword ptr [0x96ff6c]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864e40: mov ebp, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864e44: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue; // 864e48: jmp 0x864fca
      case 0x864e4d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 864e4d: cmp bl, 2
        if (!R.zf) { pc = 0x864e84; continue; } // 864e50: jne 0x864e84
        pc = 0x864e52; continue;
      case 0x864e52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864e52: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x16, 8); // 864e56: cmp al, 0x16
        if (R.cLE) { pc = 0x864e71; continue; } // 864e58: jle 0x864e71
        pc = 0x864e5a; continue;
      case 0x864e5a:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 864e5a: cmp al, 0x20
        if (!R.cL) { pc = 0x864e71; continue; } // 864e5c: jge 0x864e71
        pc = 0x864e5e; continue;
      case 0x864e5e:
        R.fpush(75000.0); // 864e5e: fld dword ptr [0x96fe94]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864e64: mov ebp, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864e68: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue; // 864e6c: jmp 0x864fca
      case 0x864e71:
        R.fpush(82500.0); // 864e71: fld dword ptr [0x96ff68]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864e77: mov ebp, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864e7b: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue; // 864e7f: jmp 0x864fca
      case 0x864e84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864e84: mov al, byte ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 864e88: cmp al, 0xd
        if (R.zf) { pc = 0x864e90; continue; } // 864e8a: je 0x864e90
        pc = 0x864e8c; continue;
      case 0x864e8c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 864e8c: cmp al, 0xf
        if (!R.zf) { pc = 0x864eab; continue; } // 864e8e: jne 0x864eab
        pc = 0x864e90; continue;
      case 0x864e90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864e90: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 864e94: cmp al, 0x23
        if (R.cLE) { pc = 0x864eaf; continue; } // 864e96: jle 0x864eaf
        pc = 0x864e98; continue;
      case 0x864e98:
        R.fpush(10000.0); // 864e98: fld dword ptr [0x96d1b0]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864e9e: mov ebp, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864ea2: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue; // 864ea6: jmp 0x864fca
      case 0x864eab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 864eab: mov al, byte ptr [esp + 0x13]
        pc = 0x864eaf; continue;
      case 0x864eaf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 864eaf: cmp cl, 6
        if (R.zf) { pc = 0x864eb9; continue; } // 864eb2: je 0x864eb9
        pc = 0x864eb4; continue;
      case 0x864eb4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 864eb4: cmp cl, 5
        if (!R.zf) { pc = 0x864ed0; continue; } // 864eb7: jne 0x864ed0
        pc = 0x864eb9; continue;
      case 0x864eb9:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864eb9: mov ebp, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.ebp + 0xb) | 0) >>> 0), 0x9c4, 16); // 864ebd: cmp word ptr [ebp + 0xb], 0x9c4
        if (!R.cL) { pc = 0x864ed4; continue; } // 864ec3: jge 0x864ed4
        pc = 0x864ec5; continue;
      case 0x864ec5:
        R.fpush(9350.0); // 864ec5: fld dword ptr [0x96ff64]
        pc = 0x864fc6; continue; // 864ecb: jmp 0x864fc6
      case 0x864ed0:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 864ed0: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x864ed4; continue;
      case 0x864ed4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 864ed4: cmp cl, 6
        if (R.zf) { pc = 0x864ede; continue; } // 864ed7: je 0x864ede
        pc = 0x864ed9; continue;
      case 0x864ed9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 864ed9: cmp cl, 5
        if (!R.zf) { pc = 0x864ef1; continue; } // 864edc: jne 0x864ef1
        pc = 0x864ede; continue;
      case 0x864ede:
        R.sub(R.m.u16(((R.ebp + 0xb) | 0) >>> 0), 0x186a, 16); // 864ede: cmp word ptr [ebp + 0xb], 0x186a
        if (!R.cL) { pc = 0x864ef1; continue; } // 864ee4: jge 0x864ef1
        pc = 0x864ee6; continue;
      case 0x864ee6:
        R.fpush(11000.0); // 864ee6: fld dword ptr [0x96feec]
        pc = 0x864fc6; continue; // 864eec: jmp 0x864fc6
      case 0x864ef1:
        R.sub(R.m.u8(((R.ebp + 0x15) | 0) >>> 0), 0xf, 8); // 864ef1: cmp byte ptr [ebp + 0x15], 0xf
        if (R.cL) { pc = 0x864f2e; continue; } // 864ef5: jl 0x864f2e
        pc = 0x864ef7; continue;
      case 0x864ef7:
        R.sub(R.m.u16(((R.ebp + 0xb) | 0) >>> 0), 0x1a5e, 16); // 864ef7: cmp word ptr [ebp + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x864f23; continue; } // 864efd: jle 0x864f23
        pc = 0x864eff; continue;
      case 0x864eff:
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 864eff: cmp al, 0x1f
        if (!R.cL) { pc = 0x864f23; continue; } // 864f01: jge 0x864f23
        pc = 0x864f03; continue;
      case 0x864f03:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864f03: mov ecx, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0xf, 8); // 864f07: cmp byte ptr [ecx + 0x59], 0xf
        if (!R.cL) { pc = 0x864f18; continue; } // 864f0b: jge 0x864f18
        pc = 0x864f0d; continue;
      case 0x864f0d:
        R.fpush(82500.0); // 864f0d: fld dword ptr [0x96ff68]
        pc = 0x864fc6; continue; // 864f13: jmp 0x864fc6
      case 0x864f18:
        R.fpush(70000.0); // 864f18: fld dword ptr [0x96ff60]
        pc = 0x864fc6; continue; // 864f1e: jmp 0x864fc6
      case 0x864f23:
        R.fpush(55000.0); // 864f23: fld dword ptr [0x96ff08]
        pc = 0x864fc6; continue; // 864f29: jmp 0x864fc6
      case 0x864f2e:
        R.sub(R.m.u8(((R.ebp + 0x12) | 0) >>> 0), 0xf, 8); // 864f2e: cmp byte ptr [ebp + 0x12], 0xf
        if (!R.cL) { pc = 0x864f9c; continue; } // 864f32: jge 0x864f9c
        pc = 0x864f34; continue;
      case 0x864f34:
        R.sub(R.m.u8(((R.ebp + 0x14) | 0) >>> 0), 0xf, 8); // 864f34: cmp byte ptr [ebp + 0x14], 0xf
        if (!R.cL) { pc = 0x864f9c; continue; } // 864f38: jge 0x864f9c
        pc = 0x864f3a; continue;
      case 0x864f3a:
        R.sub(R.m.u8(((R.ebp + 0x13) | 0) >>> 0), 0xf, 8); // 864f3a: cmp byte ptr [ebp + 0x13], 0xf
        if (!R.cL) { pc = 0x864f9c; continue; } // 864f3e: jge 0x864f9c
        pc = 0x864f40; continue;
      case 0x864f40:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x14, 8); // 864f40: cmp byte ptr [ebp + 0xf], 0x14
        if (!R.zf) { pc = 0x864f6a; continue; } // 864f44: jne 0x864f6a
        pc = 0x864f46; continue;
      case 0x864f46:
        R.sub(R.m.u16(((R.ebp + 0xd) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 864f46: cmp word ptr [ebp + 0xd], di
        if (R.cLE) { pc = 0x864f62; continue; } // 864f4a: jle 0x864f62
        pc = 0x864f4c; continue;
      case 0x864f4c:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864f4c: mov edx, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0x3, 8); // 864f50: cmp byte ptr [edx + 0x59], 3
        if (!R.cL) { pc = 0x864f62; continue; } // 864f54: jge 0x864f62
        pc = 0x864f56; continue;
      case 0x864f56:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 864f56: cmp al, 0x22
        if (!R.cL) { pc = 0x864f62; continue; } // 864f58: jge 0x864f62
        pc = 0x864f5a; continue;
      case 0x864f5a:
        R.fpush(37500.0); // 864f5a: fld dword ptr [0x96ff5c]
        pc = 0x864fc6; continue; // 864f60: jmp 0x864fc6
      case 0x864f62:
        R.fpush(22000.0); // 864f62: fld dword ptr [0x96ff58]
        pc = 0x864fc6; continue; // 864f68: jmp 0x864fc6
      case 0x864f6a:
        R.sub(R.m.u8(((R.ebp + 0x10) | 0) >>> 0), 0xf, 8); // 864f6a: cmp byte ptr [ebp + 0x10], 0xf
        if (!R.cL) { pc = 0x864f7e; continue; } // 864f6e: jge 0x864f7e
        pc = 0x864f70; continue;
      case 0x864f70:
        R.sub(R.m.u8(((R.ebp + 0x11) | 0) >>> 0), 0xf, 8); // 864f70: cmp byte ptr [ebp + 0x11], 0xf
        if (!R.cL) { pc = 0x864f7e; continue; } // 864f74: jge 0x864f7e
        pc = 0x864f76; continue;
      case 0x864f76:
        R.fpush(27500.0); // 864f76: fld dword ptr [0x96ff54]
        pc = 0x864fc6; continue; // 864f7c: jmp 0x864fc6
      case 0x864f7e:
        R.sub(R.m.u16(((R.ebp + 0xb) | 0) >>> 0), 0x1d4c, 16); // 864f7e: cmp word ptr [ebp + 0xb], 0x1d4c
        if (R.cLE) { pc = 0x864f76; continue; } // 864f84: jle 0x864f76
        pc = 0x864f86; continue;
      case 0x864f86:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864f86: mov ecx, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0x6, 8); // 864f8a: cmp byte ptr [ecx + 0x59], 6
        if (!R.cL) { pc = 0x864f76; continue; } // 864f8e: jge 0x864f76
        pc = 0x864f90; continue;
      case 0x864f90:
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 864f90: cmp al, 0x21
        if (!R.cL) { pc = 0x864f76; continue; } // 864f92: jge 0x864f76
        pc = 0x864f94; continue;
      case 0x864f94:
        R.fpush(50000.0); // 864f94: fld dword ptr [0x96ff04]
        pc = 0x864fc6; continue; // 864f9a: jmp 0x864fc6
      case 0x864f9c:
        R.sub(R.m.u16(((R.ebp + 0xb) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 864f9c: cmp word ptr [ebp + 0xb], di
        if (R.cLE) { pc = 0x864fc0; continue; } // 864fa0: jle 0x864fc0
        pc = 0x864fa2; continue;
      case 0x864fa2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 864fa2: cmp al, 0x1f
        if (!R.cL) { pc = 0x864fc0; continue; } // 864fa4: jge 0x864fc0
        pc = 0x864fa6; continue;
      case 0x864fa6:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864fa6: mov edx, dword ptr [esp + 0x38]
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0xe, 8); // 864faa: cmp byte ptr [edx + 0x59], 0xe
        if (!R.cL) { pc = 0x864fb8; continue; } // 864fae: jge 0x864fb8
        pc = 0x864fb0; continue;
      case 0x864fb0:
        R.fpush(67750.0); // 864fb0: fld dword ptr [0x96ff50]
        pc = 0x864fc6; continue; // 864fb6: jmp 0x864fc6
      case 0x864fb8:
        R.fpush(60000.0); // 864fb8: fld dword ptr [0x96ff4c]
        pc = 0x864fc6; continue; // 864fbe: jmp 0x864fc6
      case 0x864fc0:
        R.fpush(44000.0); // 864fc0: fld dword ptr [0x96ff48]
        pc = 0x864fc6; continue;
      case 0x864fc6:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 864fc6: fst dword ptr [esp + 0x4c]
        pc = 0x864fca; continue;
      case 0x864fca:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 864fca: mov esi, dword ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 864fce: mov dl, 1
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 864fd0: test esi, esi
        if (R.zf) { pc = 0x865005; continue; } // 864fd2: je 0x865005
        pc = 0x864fd4; continue;
      case 0x864fd4:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 864fd4: mov ecx, dword ptr [esi + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 864fd7: test ecx, ecx
        if (R.zf) { pc = 0x865005; continue; } // 864fd9: je 0x865005
        pc = 0x864fdb; continue;
      case 0x864fdb:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1676, 16); // 864fdb: cmp word ptr [esi + 0x80], 0x1676
        if (R.cL) { pc = 0x864fef; continue; } // 864fe4: jl 0x864fef
        pc = 0x864fe6; continue;
      case 0x864fe6:
        R.sub(R.m.u8(((R.ecx + 0x85) | 0) >>> 0), 0xc, 8); // 864fe6: cmp byte ptr [ecx + 0x85], 0xc
        if (!R.cL) { pc = 0x865005; continue; } // 864fed: jge 0x865005
        pc = 0x864fef; continue;
      case 0x864fef:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 864fef: mov eax, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 864ff3: mov eax, dword ptr [eax + 0x39]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 864ff6: cmp eax, esi
        if (R.zf) { pc = 0x865003; continue; } // 864ff8: je 0x865003
        pc = 0x864ffa; continue;
      case 0x864ffa:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 864ffa: test eax, eax
        if (R.zf) { pc = 0x865005; continue; } // 864ffc: je 0x865005
        pc = 0x864ffe; continue;
      case 0x864ffe:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 864ffe: cmp dword ptr [eax + 0x53], ecx
        if (!R.zf) { pc = 0x865005; continue; } // 865001: jne 0x865005
        pc = 0x865003; continue;
      case 0x865003:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 865003: xor dl, dl
        pc = 0x865005; continue;
      case 0x865005:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865005: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 865009: cmp al, 0x12
        if (R.cLE) { pc = 0x8650cd; continue; } // 86500b: jle 0x8650cd
        pc = 0x865011; continue;
      case 0x865011:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 865011: cmp al, 0x20
        if (!R.cL) { pc = 0x8650cd; continue; } // 865013: jge 0x8650cd
        pc = 0x865019; continue;
      case 0x865019:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 865019: test dl, dl
        if (R.zf) { pc = 0x8650cd; continue; } // 86501b: je 0x8650cd
        pc = 0x865021; continue;
      case 0x865021:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865021: mov edx, dword ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 865025: mov cx, word ptr [ebp + 0xd]
        R.eax = (((R.m.u8(((R.edx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 865029: movsx eax, byte ptr [edx + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xe6, 32)) | 0; // 86502d: add eax, 0xe6
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 865032: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 865035: lea eax, [eax + edx*8]
        R.edx = ((R.eax >>> 0)) | 0; // 865038: mov edx, eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 86503a: mov eax, dword ptr [esp + 0x38]
        R.eax = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 86503e: movsx eax, byte ptr [eax + 0x57]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 865042: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 865045: shl eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 865047: sub edx, eax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865049: movsx eax, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 86504c: cmp eax, edx
        if (R.cLE) { pc = 0x8650cd; continue; } // 86504e: jle 0x8650cd
        pc = 0x865050; continue;
      case 0x865050:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x14, 8); // 865050: cmp byte ptr [ebp + 0xf], 0x14
        if (!R.zf) { pc = 0x865065; continue; } // 865054: jne 0x865065
        pc = 0x865056; continue;
      case 0x865056:
        R.fcom(R.st[0], 75000.0); // 865056: fcom dword ptr [0x96fe94]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86505c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86505e: test ah, 1
        if (R.zf) { pc = 0x8650cd; continue; } // 865061: je 0x8650cd
        pc = 0x865063; continue;
      case 0x865063:
        pc = 0x8650c1; continue; // 865063: jmp 0x8650c1
      case 0x865065:
        R.fcom(R.st[0], 92500.0); // 865065: fcom dword ptr [0x96ff6c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86506b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 86506d: test ah, 0x40
        if (R.zf) { pc = 0x86507c; continue; } // 865070: je 0x86507c
        pc = 0x865072; continue;
      case 0x865072:
        R.fpop(); // 865072: fstp st(0)
        R.fpush(105000.0); // 865074: fld dword ptr [0x96feac]
        pc = 0x8650c9; continue; // 86507a: jmp 0x8650c9
      case 0x86507c:
        R.fcom(R.st[0], 75000.0); // 86507c: fcom dword ptr [0x96fe94]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865082: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 865084: test ah, 0x40
        if (R.zf) { pc = 0x865098; continue; } // 865087: je 0x865098
        pc = 0x865089; continue;
      case 0x865089:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 865089: cmp cx, di
        R.fpop(); // 86508c: fstp st(0)
        if (R.cLE) { pc = 0x8650ac; continue; } // 86508e: jle 0x8650ac
        pc = 0x865090; continue;
      case 0x865090:
        R.fpush(105000.0); // 865090: fld dword ptr [0x96feac]
        pc = 0x8650c9; continue; // 865096: jmp 0x8650c9
      case 0x865098:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 865098: cmp cx, di
        if (R.cLE) { pc = 0x8650b4; continue; } // 86509b: jle 0x8650b4
        pc = 0x86509d; continue;
      case 0x86509d:
        R.fcom(R.st[0], 92500.0); // 86509d: fcom dword ptr [0x96ff6c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8650a3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8650a5: test ah, 1
        if (R.zf) { pc = 0x8650cd; continue; } // 8650a8: je 0x8650cd
        pc = 0x8650aa; continue;
      case 0x8650aa:
        R.fpop(); // 8650aa: fstp st(0)
        pc = 0x8650ac; continue;
      case 0x8650ac:
        R.fpush(92500.0); // 8650ac: fld dword ptr [0x96ff6c]
        pc = 0x8650c9; continue; // 8650b2: jmp 0x8650c9
      case 0x8650b4:
        R.fcom(R.st[0], 75000.0); // 8650b4: fcom dword ptr [0x96fe94]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8650ba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8650bc: test ah, 1
        if (R.zf) { pc = 0x8650cd; continue; } // 8650bf: je 0x8650cd
        pc = 0x8650c1; continue;
      case 0x8650c1:
        R.fpop(); // 8650c1: fstp st(0)
        R.fpush(75000.0); // 8650c3: fld dword ptr [0x96fe94]
        pc = 0x8650c9; continue;
      case 0x8650c9:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 8650c9: fst dword ptr [esp + 0x4c]
        pc = 0x8650cd; continue;
      case 0x8650cd:
        R.sub(R.m.u8(((0xae233c) | 0) >>> 0), 0x1, 8); // 8650cd: cmp byte ptr [0xae233c], 1
        if (!R.zf) { pc = 0x865145; continue; } // 8650d4: jne 0x865145
        pc = 0x8650d6; continue;
      case 0x8650d6:
        R.fcom(R.st[0], 11000.0); // 8650d6: fcom dword ptr [0x96feec]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8650dc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8650de: test ah, 0x41
        if (!R.zf) { pc = 0x865145; continue; } // 8650e1: jne 0x865145
        pc = 0x8650e3; continue;
      case 0x8650e3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8650e3: test esi, esi
        if (R.zf) { pc = 0x865145; continue; } // 8650e5: je 0x865145
        pc = 0x8650e7; continue;
      case 0x8650e7:
        R.push((R.esi >>> 0)); // 8650e7: push esi
        R.fpop(); // 8650e8: fstp st(0)
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 8650ea: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8650ef: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8650f2: test al, al
        if (R.zf) { pc = 0x865141; continue; } // 8650f4: je 0x865141
        pc = 0x8650f6; continue;
      case 0x8650f6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8650f6: mov ax, word ptr [ebp + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a5e, 16); // 8650fa: cmp ax, 0x1a5e
        if (R.cLE) { pc = 0x86512f; continue; } // 8650fe: jle 0x86512f
        pc = 0x865100; continue;
      case 0x865100:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865100: mov ecx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865104: mov al, byte ptr [ecx + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 865107: cmp al, 1
        if (!R.zf) { pc = 0x865117; continue; } // 865109: jne 0x865117
        pc = 0x86510b; continue;
      case 0x86510b:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86510b: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 1.15; // 86510f: fmul qword ptr [0x968980]
        pc = 0x865145; continue; // 865115: jmp 0x865145
      case 0x865117:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865117: fld dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 86511b: cmp al, 6
        if (!R.cL) { pc = 0x865127; continue; } // 86511d: jge 0x865127
        pc = 0x86511f; continue;
      case 0x86511f:
        R.st[0] = R.st[0] * 1.125; // 86511f: fmul qword ptr [0x96a5a8]
        pc = 0x865145; continue; // 865125: jmp 0x865145
      case 0x865127:
        R.st[0] = R.st[0] * 1.1; // 865127: fmul qword ptr [0x9689c0]
        pc = 0x865145; continue; // 86512d: jmp 0x865145
      case 0x86512f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 86512f: cmp ax, 0x109a
        if (R.cLE) { pc = 0x865141; continue; } // 865133: jle 0x865141
        pc = 0x865135; continue;
      case 0x865135:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865135: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 1.025; // 865139: fmul qword ptr [0x968fa0]
        pc = 0x865145; continue; // 86513f: jmp 0x865145
      case 0x865141:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865141: fld dword ptr [esp + 0x4c]
        pc = 0x865145; continue;
      case 0x865145:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 865145: mov di, word ptr [ebp + 0xb]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 865149: mov si, word ptr [ebp + 9]
        R.ecx = ((R.edi >>> 0)) | 0; // 86514d: mov ecx, edi
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86514f: cmp si, cx
        if (R.cLE) { pc = 0x865156; continue; } // 865152: jle 0x865156
        pc = 0x865154; continue;
      case 0x865154:
        R.ecx = ((R.esi >>> 0)) | 0; // 865154: mov ecx, esi
        pc = 0x865156; continue;
      case 0x865156:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 865156: mov edx, dword ptr [esp + 0x1c]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86515a: mov bp, word ptr [edx + 0xd]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86515e: cmp bp, cx
        if (R.cLE) { pc = 0x865165; continue; } // 865161: jle 0x865165
        pc = 0x865163; continue;
      case 0x865163:
        R.ecx = ((R.ebp >>> 0)) | 0; // 865163: mov ecx, ebp
        pc = 0x865165; continue;
      case 0x865165:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x6d6, 16); // 865165: cmp bp, 0x6d6
        if (!R.cL) { pc = 0x865196; continue; } // 86516a: jge 0x865196
        pc = 0x86516c; continue;
      case 0x86516c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xcb2, 16); // 86516c: cmp cx, 0xcb2
        if (R.cLE) { pc = 0x865196; continue; } // 865171: jle 0x865196
        pc = 0x865173; continue;
      case 0x865173:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865173: movsx eax, cx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 865176: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 86517a: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] - 3250.0; // 86517e: fsub qword ptr [0x96fec0]
        R.st[0] = R.st[0] * -0.2; // 865184: fmul qword ptr [0x968f30]
        R.ftol(); // 86518a: call 0x945640
        R.ecx = (0xcb2) | 0; // 86518f: mov ecx, 0xcb2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 865194: sub ecx, eax
        pc = 0x865196; continue;
      case 0x865196:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 865196: cmp bl, 1
        if (!R.zf) { pc = 0x8651a9; continue; } // 865199: jne 0x8651a9
        pc = 0x86519b; continue;
      case 0x86519b:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 86519b: cmp cx, 0x1c52
        if (!R.cL) { pc = 0x8651d3; continue; } // 8651a0: jge 0x8651d3
        pc = 0x8651a2; continue;
      case 0x8651a2:
        R.ecx = (0x1c52) | 0; // 8651a2: mov ecx, 0x1c52
        pc = 0x8651d3; continue; // 8651a7: jmp 0x8651d3
      case 0x8651a9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 8651a9: cmp bl, 2
        if (!R.zf) { pc = 0x8651bc; continue; } // 8651ac: jne 0x8651bc
        pc = 0x8651ae; continue;
      case 0x8651ae:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1a5e, 16); // 8651ae: cmp cx, 0x1a5e
        if (!R.cL) { pc = 0x8651d3; continue; } // 8651b3: jge 0x8651d3
        pc = 0x8651b5; continue;
      case 0x8651b5:
        R.ecx = (0x1a5e) | 0; // 8651b5: mov ecx, 0x1a5e
        pc = 0x8651d3; continue; // 8651ba: jmp 0x8651d3
      case 0x8651bc:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8651bc: movsx edx, bl
        R.sub((R.edx >>> 0), 0x14244, 32); // 8651bf: cmp edx, 0x14244
        if (!R.zf) { pc = 0x8651d3; continue; } // 8651c5: jne 0x8651d3
        pc = 0x8651c7; continue;
      case 0x8651c7:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1964, 16); // 8651c7: cmp cx, 0x1964
        if (!R.cL) { pc = 0x8651d3; continue; } // 8651cc: jge 0x8651d3
        pc = 0x8651ce; continue;
      case 0x8651ce:
        R.ecx = (0x1964) | 0; // 8651ce: mov ecx, 0x1964
        pc = 0x8651d3; continue;
      case 0x8651d3:
        R.fcom(R.st[0], 75000.0); // 8651d3: fcom dword ptr [0x96fe94]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8651d9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 8651db: test ah, 0x40
        if (!R.zf) { pc = 0x8651fa; continue; } // 8651de: jne 0x8651fa
        pc = 0x8651e0; continue;
      case 0x8651e0:
        R.fcom(R.st[0], 92500.0); // 8651e0: fcom dword ptr [0x96ff6c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8651e6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 8651e8: test ah, 0x40
        if (!R.zf) { pc = 0x8651fa; continue; } // 8651eb: jne 0x8651fa
        pc = 0x8651ed; continue;
      case 0x8651ed:
        R.fcom(R.st[0], 105000.0); // 8651ed: fcom dword ptr [0x96feac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8651f3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 8651f5: test ah, 0x40
        if (R.zf) { pc = 0x865206; continue; } // 8651f8: je 0x865206
        pc = 0x8651fa; continue;
      case 0x8651fa:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 8651fa: cmp cx, 0x1c52
        if (!R.cL) { pc = 0x865206; continue; } // 8651ff: jge 0x865206
        pc = 0x865201; continue;
      case 0x865201:
        R.ecx = (0x1c52) | 0; // 865201: mov ecx, 0x1c52
        pc = 0x865206; continue;
      case 0x865206:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 865206: mov ebx, dword ptr [esp + 0x1c]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86520a: movsx ecx, cx
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 86520d: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 8.0; // 865211: fmul dword ptr [0x96d784]
        R.eax = (((R.m.u16(((R.ebx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 865217: movsx eax, word ptr [ebx + 7]
        R.ebx = (((R.m.u16(((R.ebx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 86521b: movsx ebx, word ptr [ebx + 5]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86521f: add eax, ebx
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865221: movsx edx, bp
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 865224: lea ebx, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865227: mov dword ptr [esp + 0x48], edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 86522b: shl ecx, 2
        R.eax = (((R.eax + R.ebx * 8) | 0)) | 0; // 86522e: lea eax, [eax + ebx*8]
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865231: movsx esi, si
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 865234: lea eax, [ecx + eax*2]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 865237: add esi, edx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865239: movsx ecx, di
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 86523c: add esi, eax
        R.eax = (0x38e38e39) | 0; // 86523e: mov eax, 0x38e38e39
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 865243: add ecx, esi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 865245: imul ecx
        R.esi = ((R.edx >>> 0)) | 0; // 865247: mov esi, edx
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 865249: sar esi, 1
        R.ecx = ((R.esi >>> 0)) | 0; // 86524b: mov ecx, esi
        R.st[0] = R.st[0] - 4.0; // 86524d: fsub dword ptr [0x96d228]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 865253: shr ecx, 0x1f
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 865256: add esi, ecx
        R.ftol(); // 865258: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 86525d: mov edx, dword ptr [esp + 0x38]
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 865261: mov ebx, dword ptr [esp + 0x3c]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 865265: add esi, eax
        R.eax = ((R.esi >>> 0)) | 0; // 865267: mov eax, esi
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 865269: mov esi, dword ptr [edx + 0x1a]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86526c: test esi, esi
        if (R.zf) { pc = 0x8652be; continue; } // 86526e: je 0x8652be
        pc = 0x865270; continue;
      case 0x865270:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 865270: mov ecx, dword ptr [ebx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 865273: test ecx, ecx
        if (R.zf) { pc = 0x8652be; continue; } // 865275: je 0x8652be
        pc = 0x865277; continue;
      case 0x865277:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865277: mov cl, byte ptr [ecx + 0x76]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86527a: mov dl, byte ptr [esi + 0x76]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 86527d: cmp dl, cl
        if (R.zf) { pc = 0x8652be; continue; } // 86527f: je 0x8652be
        pc = 0x865281; continue;
      case 0x865281:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 865281: mov edx, dword ptr [esp + 0x18]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 865285: test edx, edx
        if (R.zf) { pc = 0x865295; continue; } // 865287: je 0x865295
        pc = 0x865289; continue;
      case 0x865289:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 865289: mov edx, dword ptr [edx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86528c: test edx, edx
        if (R.zf) { pc = 0x8652be; continue; } // 86528e: je 0x8652be
        pc = 0x865290; continue;
      case 0x865290:
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 865290: cmp byte ptr [edx + 0x76], cl
        if (R.zf) { pc = 0x8652be; continue; } // 865293: je 0x8652be
        pc = 0x865295; continue;
      case 0x865295:
        R.sub((R.eax >>> 0), 0x5dc, 32); // 865295: cmp eax, 0x5dc
        if (!R.cf) { pc = 0x8652a3; continue; } // 86529a: jae 0x8652a3
        pc = 0x86529c; continue;
      case 0x86529c:
        R.eax = (0x5dc) | 0; // 86529c: mov eax, 0x5dc
        pc = 0x8652c8; continue; // 8652a1: jmp 0x8652c8
      case 0x8652a3:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8652a3: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 8652a7: mov dword ptr [esp + 0x30], 0
        R.fpush(R.i64(((R.esp + 0x2c) | 0))); // 8652af: fild qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 1.05; // 8652b3: fmul qword ptr [0x9689b8]
        R.ftol(); // 8652b9: call 0x945640
        pc = 0x8652be; continue;
      case 0x8652be:
        R.sub((R.eax >>> 0), 0x1, 32); // 8652be: cmp eax, 1
        if (!R.cBE) { pc = 0x8652c8; continue; } // 8652c1: ja 0x8652c8
        pc = 0x8652c3; continue;
      case 0x8652c3:
        R.eax = (0x1) | 0; // 8652c3: mov eax, 1
        pc = 0x8652c8; continue;
      case 0x8652c8:
        R.ecx = ((R.eax >>> 0)) | 0; // 8652c8: mov ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 8652ca: mov dword ptr [esp + 0x30], 0
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8652d2: imul ecx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 8652d5: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.i64(((R.esp + 0x2c) | 0))); // 8652d9: fild qword ptr [esp + 0x2c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8652dd: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8652df: fmulp st(1)
        R.st[0] = R.st[0] * 1e-08; // 8652e1: fmul qword ptr [0x968eb8]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 8652e7: fst dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 175.0); R.fpop(); // 8652eb: fcomp dword ptr [0x96fee8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8652f1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8652f3: test ah, 1
        if (R.zf) { pc = 0x865300; continue; } // 8652f6: je 0x865300
        pc = 0x8652f8; continue;
      case 0x8652f8:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x432f0000); // 8652f8: mov dword ptr [esp + 0x4c], 0x432f0000
        pc = 0x865300; continue;
      case 0x865300:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 865300: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865304: test eax, eax
        if (R.zf) { pc = 0x865314; continue; } // 865306: je 0x865314
        pc = 0x865308; continue;
      case 0x865308:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 865308: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86530b: test eax, eax
        if (R.zf) { pc = 0x865314; continue; } // 86530d: je 0x865314
        pc = 0x86530f; continue;
      case 0x86530f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86530f: mov al, byte ptr [eax + 0x7e]
        pc = 0x86532a; continue; // 865312: jmp 0x86532a
      case 0x865314:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x109a, 16); // 865314: cmp bp, 0x109a
        if (R.cLE) { pc = 0x86531f; continue; } // 865319: jle 0x86531f
        pc = 0x86531b; continue;
      case 0x86531b:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 86531b: mov al, 1
        pc = 0x86532a; continue; // 86531d: jmp 0x86532a
      case 0x86531f:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86531f: test esi, esi
        if (R.zf) { pc = 0x865328; continue; } // 865321: je 0x865328
        pc = 0x865323; continue;
      case 0x865323:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865323: mov al, byte ptr [esi + 0x7e]
        pc = 0x86532a; continue; // 865326: jmp 0x86532a
      case 0x865328:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 865328: mov al, 3
        pc = 0x86532a; continue;
      case 0x86532a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86532a: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 86532d: dec eax
        if (R.zf) { pc = 0x865349; continue; } // 86532e: je 0x865349
        pc = 0x865330; continue;
      case 0x865330:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865330: fld dword ptr [esp + 0x4c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 865334: dec eax
        if (R.zf) { pc = 0x86533f; continue; } // 865335: je 0x86533f
        pc = 0x865337; continue;
      case 0x865337:
        R.st[0] = R.st[0] * 0.5; // 865337: fmul dword ptr [0x968f18]
        pc = 0x865345; continue; // 86533d: jmp 0x865345
      case 0x86533f:
        R.st[0] = R.st[0] * 0.75; // 86533f: fmul dword ptr [0x96d248]
        pc = 0x865345; continue;
      case 0x865345:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865345: fstp dword ptr [esp + 0x4c]
        pc = 0x865349; continue;
      case 0x865349:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 865349: test ebx, ebx
        if (R.zf) { pc = 0x8653bd; continue; } // 86534b: je 0x8653bd
        pc = 0x86534d; continue;
      case 0x86534d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86534d: mov ax, word ptr [ebx + 0x80]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 865354: test ax, ax
        if (R.zf) { pc = 0x8653bd; continue; } // 865357: je 0x8653bd
        pc = 0x865359; continue;
      case 0x865359:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865359: fild dword ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xffff), 0x9c4, 16); // 86535d: cmp ax, 0x9c4
        if (!R.cL) { pc = 0x86536f; continue; } // 865361: jge 0x86536f
        pc = 0x865363; continue;
      case 0x865363:
        R.st[0] = R.st[0] * 0.00039999998989515007; // 865363: fmul dword ptr [0x96fee4]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 865369: mov ebp, dword ptr [esp + 0x14]
        pc = 0x865389; continue; // 86536d: jmp 0x865389
      case 0x86536f:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86536f: mov ebp, dword ptr [esp + 0x14]
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 865373: lea edx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 865377: lea eax, [ebp + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86537b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86537e: shl eax, 2
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 865381: mov dword ptr [esp + 0x48], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 865385: fidiv dword ptr [esp + 0x48]
        pc = 0x865389; continue;
      case 0x865389:
        R.fcom(R.st[0], 0.85); // 865389: fcom qword ptr [0x969520]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86538f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 865391: test ah, 1
        if (R.zf) { pc = 0x86539e; continue; } // 865394: je 0x86539e
        pc = 0x865396; continue;
      case 0x865396:
        R.fpop(); // 865396: fstp st(0)
        R.fpush(0.8500000238418579); // 865398: fld dword ptr [0x96d364]
        pc = 0x86539e; continue;
      case 0x86539e:
        R.fcom(R.st[0], 1.15); // 86539e: fcom qword ptr [0x968980]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8653a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8653a6: test ah, 0x41
        if (!R.zf) { pc = 0x8653b3; continue; } // 8653a9: jne 0x8653b3
        pc = 0x8653ab; continue;
      case 0x8653ab:
        R.fpop(); // 8653ab: fstp st(0)
        R.fpush(1.149999976158142); // 8653ad: fld dword ptr [0x96d390]
        pc = 0x8653b3; continue;
      case 0x8653b3:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x4c) | 0)); // 8653b3: fmul dword ptr [esp + 0x4c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8653b7: fstp dword ptr [esp + 0x4c]
        pc = 0x8653c1; continue; // 8653bb: jmp 0x8653c1
      case 0x8653bd:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8653bd: mov ebp, dword ptr [esp + 0x14]
        pc = 0x8653c1; continue;
      case 0x8653c1:
        R.sub((R.ebp >>> 0), 0xa, 32); // 8653c1: cmp ebp, 0xa
        if (!R.cL) { pc = 0x8653f9; continue; } // 8653c4: jge 0x8653f9
        pc = 0x8653c6; continue;
      case 0x8653c6:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 8653c6: lea ecx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.ecx * 8) | 0)) | 0; // 8653ca: lea eax, [ebp + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8653ce: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8653d1: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 8653d4: shl edx, 2
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8653d7: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8653db: fild dword ptr [esp + 0x48]
        pc = 0x8653df; continue;
      case 0x8653df:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8653df: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8653e3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8653e5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8653e7: test ah, 0x41
        if (!R.zf) { pc = 0x865513; continue; } // 8653ea: jne 0x865513
        pc = 0x8653f0; continue;
      case 0x8653f0:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8653f0: fstp dword ptr [esp + 0x4c]
        pc = 0x865515; continue; // 8653f4: jmp 0x865515
      case 0x8653f9:
        R.sub((R.ebp >>> 0), 0xf, 32); // 8653f9: cmp ebp, 0xf
        if (!R.cL) { pc = 0x86541b; continue; } // 8653fc: jge 0x86541b
        pc = 0x8653fe; continue;
      case 0x8653fe:
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8653fe: lea eax, [ebp + ebp*4]
        R.eax = (((R.ebp + R.eax * 2) | 0)) | 0; // 865402: lea eax, [ebp + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 865406: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 865409: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86540c: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 86540f: shl ecx, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 865411: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865415: fild dword ptr [esp + 0x48]
        pc = 0x8653df; continue; // 865419: jmp 0x8653df
      case 0x86541b:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 86541b: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86541e: test eax, eax
        if (R.zf) { pc = 0x8654db; continue; } // 865420: je 0x8654db
        pc = 0x865426; continue;
      case 0x865426:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 865426: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 865428: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86542e: cmp eax, ecx
        if (R.zf) { pc = 0x865446; continue; } // 865430: je 0x865446
        pc = 0x865432; continue;
      case 0x865432:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 865432: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x865446; continue; } // 865438: je 0x865446
        pc = 0x86543a; continue;
      case 0x86543a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 86543a: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x8654db; continue; } // 865440: jne 0x8654db
        pc = 0x865446; continue;
      case 0x865446:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865446: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86544c: test al, al
        if (R.zf) { pc = 0x86548d; continue; } // 86544e: je 0x86548d
        pc = 0x865450; continue;
      case 0x865450:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 865450: lea edx, [ebp + ebp*4]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 865454: lea eax, [ebp + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 865458: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 86545b: add eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 86545d: shl eax, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 86545f: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865463: fild dword ptr [esp + 0x48]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865467: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86546b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86546d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86546f: test ah, 0x41
        if (!R.zf) { pc = 0x865513; continue; } // 865472: jne 0x865513
        pc = 0x865478; continue;
      case 0x865478:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865478: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - R.st[1]; // 86547c: fsub st(1)
        R.st[0] = R.st[0] * 0.1; // 86547e: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 865484: fiadd dword ptr [esp + 0x48]
        pc = 0x86550f; continue; // 865488: jmp 0x86550f
      case 0x86548d:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 86548d: lea ecx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.ecx * 8) | 0)) | 0; // 865491: lea eax, [ebp + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 865495: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 865498: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86549b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 86549e: shl ecx, 2
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 8654a1: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8654a5: fild dword ptr [esp + 0x48]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); R.fpop(); // 8654a9: fcomp dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8654ad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8654af: test ah, 1
        if (R.zf) { pc = 0x865515; continue; } // 8654b2: je 0x865515
        pc = 0x8654b4; continue;
      case 0x8654b4:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 8654b4: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8654b8: fild dword ptr [esp + 0x48]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8654bc: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8654c0: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8654c2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8654c4: test ah, 0x41
        if (!R.zf) { pc = 0x865513; continue; } // 8654c7: jne 0x865513
        pc = 0x8654c9; continue;
      case 0x8654c9:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8654c9: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - R.st[1]; // 8654cd: fsub st(1)
        R.st[0] = R.st[0] * 0.1; // 8654cf: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 8654d5: fiadd dword ptr [esp + 0x48]
        pc = 0x86550f; continue; // 8654d9: jmp 0x86550f
      case 0x8654db:
        R.eax = ((R.ebp >>> 0)) | 0; // 8654db: mov eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 8654dd: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8654e0: add eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8654e2: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8654e5: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 8654e8: shl edx, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8654ea: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8654ee: fild dword ptr [esp + 0x48]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8654f2: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8654f6: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8654f8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8654fa: test ah, 0x41
        if (!R.zf) { pc = 0x865513; continue; } // 8654fd: jne 0x865513
        pc = 0x8654ff; continue;
      case 0x8654ff:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8654ff: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - R.st[1]; // 865503: fsub st(1)
        R.st[0] = R.st[0] * 0.1; // 865505: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 86550b: fiadd dword ptr [esp + 0x48]
        pc = 0x86550f; continue;
      case 0x86550f:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86550f: fstp dword ptr [esp + 0x4c]
        pc = 0x865513; continue;
      case 0x865513:
        R.fpop(); // 865513: fstp st(0)
        pc = 0x865515; continue;
      case 0x865515:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 865515: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 865519: cmp byte ptr [esi + 0x15], 0x14
        if (!R.zf) { pc = 0x865529; continue; } // 86551d: jne 0x865529
        pc = 0x86551f; continue;
      case 0x86551f:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x48127c00); // 86551f: mov dword ptr [esp + 0x48], 0x48127c00
        pc = 0x86555d; continue; // 865527: jmp 0x86555d
      case 0x865529:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 865529: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x865555; continue; } // 86552d: je 0x865555
        pc = 0x86552f; continue;
      case 0x86552f:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 86552f: cmp byte ptr [esi + 0x13], 0x14
        if (R.zf) { pc = 0x865555; continue; } // 865533: je 0x865555
        pc = 0x865535; continue;
      case 0x865535:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x14, 8); // 865535: cmp byte ptr [esi + 0x12], 0x14
        if (R.zf) { pc = 0x865555; continue; } // 865539: je 0x865555
        pc = 0x86553b; continue;
      case 0x86553b:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x14, 8); // 86553b: cmp byte ptr [esi + 0x11], 0x14
        if (!R.zf) { pc = 0x86554b; continue; } // 86553f: jne 0x86554b
        pc = 0x865541; continue;
      case 0x865541:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x47c35000); // 865541: mov dword ptr [esp + 0x48], 0x47c35000
        pc = 0x86555d; continue; // 865549: jmp 0x86555d
      case 0x86554b:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x479c4000); // 86554b: mov dword ptr [esp + 0x48], 0x479c4000
        pc = 0x86555d; continue; // 865553: jmp 0x86555d
      case 0x865555:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x47f42400); // 865555: mov dword ptr [esp + 0x48], 0x47f42400
        pc = 0x86555d; continue;
      case 0x86555d:
        R.sub(R.m.u8(((0xae233c) | 0) >>> 0), 0x1, 8); // 86555d: cmp byte ptr [0xae233c], 1
        if (!R.zf) { pc = 0x86558d; continue; } // 865564: jne 0x86558d
        pc = 0x865566; continue;
      case 0x865566:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 865566: test ebx, ebx
        if (R.zf) { pc = 0x86558d; continue; } // 865568: je 0x86558d
        pc = 0x86556a; continue;
      case 0x86556a:
        R.push((R.ebx >>> 0)); // 86556a: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 86556b: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 865570: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 865573: test al, al
        if (R.zf) { pc = 0x86558d; continue; } // 865575: je 0x86558d
        pc = 0x865577; continue;
      case 0x865577:
        R.sub(R.m.u16(((R.esi + 0xb) | 0) >>> 0), 0x1c52, 16); // 865577: cmp word ptr [esi + 0xb], 0x1c52
        if (R.cLE) { pc = 0x86558d; continue; } // 86557d: jle 0x86558d
        pc = 0x86557f; continue;
      case 0x86557f:
        R.fpush(R.f32(((R.esp + 0x48) | 0))); // 86557f: fld dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 1.1; // 865583: fmul qword ptr [0x9689c0]
        R.m.wf32(((R.esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 865589: fstp dword ptr [esp + 0x48]
        pc = 0x86558d; continue;
      case 0x86558d:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86558d: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x48) | 0))); R.fpop(); // 865591: fcomp dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865595: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865597: test ah, 0x41
        if (!R.zf) { pc = 0x8655b2; continue; } // 86559a: jne 0x8655b2
        pc = 0x86559c; continue;
      case 0x86559c:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86559c: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x48) | 0)); // 8655a0: fsub dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.2; // 8655a4: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x48) | 0)); // 8655aa: fadd dword ptr [esp + 0x48]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8655ae: fstp dword ptr [esp + 0x4c]
        pc = 0x8655b2; continue;
      case 0x8655b2:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8655b2: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 8655b6: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8655b9: test eax, eax
        if (!R.zf) { pc = 0x864cef; continue; } // 8655bb: jne 0x864cef
        pc = 0x8655c1; continue;
      case 0x8655c1:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x21, 8); // 8655c1: cmp byte ptr [esp + 0x13], 0x21
        if (R.cL) { pc = 0x8655fb; continue; } // 8655c6: jl 0x8655fb
        pc = 0x8655c8; continue;
      case 0x8655c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8655c8: mov al, byte ptr [ecx + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8655cb: test al, al
        if (R.zf) { pc = 0x8655fb; continue; } // 8655cd: je 0x8655fb
        pc = 0x8655cf; continue;
      case 0x8655cf:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 8655cf: movsx eax, byte ptr [esi + 0x44]
        R.edx = (((R.m.u8(((R.ecx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 8655d3: movsx edx, byte ptr [ecx + 0x58]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8655d7: add eax, edx
        R.sub((R.eax >>> 0), 0x1e, 32); // 8655d9: cmp eax, 0x1e
        if (!R.cLE) { pc = 0x8655fb; continue; } // 8655dc: jg 0x8655fb
        pc = 0x8655de; continue;
      case 0x8655de:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8655de: mov eax, dword ptr [ecx]
        R.esi = (0xf) | 0; // 8655e0: mov esi, 0xf
        R.edx = R.eax < 0 ? -1 : 0; // 8655e5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8655e6: idiv esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8655e8: test edx, edx
        if (R.zf) { pc = 0x8655fb; continue; } // 8655ea: je 0x8655fb
        pc = 0x8655ec; continue;
      case 0x8655ec:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1194, 16); // 8655ec: cmp word ptr [ebx + 0x80], 0x1194
        if (R.cLE) { pc = 0x864cef; continue; } // 8655f5: jle 0x864cef
        pc = 0x8655fb; continue;
      case 0x8655fb:
        R.eax = (R.m.u32(((R.ecx + 0x42) | 0) >>> 0)) | 0; // 8655fb: mov eax, dword ptr [ecx + 0x42]
        R.ecx = (R.m.u32(((R.ecx + 0x3e) | 0) >>> 0)) | 0; // 8655fe: mov ecx, dword ptr [ecx + 0x3e]
        R.push((R.eax >>> 0)); // 865601: push eax
        R.push((R.ecx >>> 0)); // 865602: push ecx
        R.ecx = (0xae2c90) | 0; // 865603: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 865608: call 0x54cdb0
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 86560d: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865611: fild dword ptr [esp + 0x48]
        R.m.wf32(((R.esp + 0x48) | 0) >>> 0, R.st[0]); // 865615: fst dword ptr [esp + 0x48]
        R.fcom(R.st[0], 250.0); R.fpop(); // 865619: fcomp dword ptr [0x96d210]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86561f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865621: test ah, 0x41
        if (!R.zf) { pc = 0x86562e; continue; } // 865624: jne 0x86562e
        pc = 0x865626; continue;
      case 0x865626:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x437a0000); // 865626: mov dword ptr [esp + 0x48], 0x437a0000
        pc = 0x86562e; continue;
      case 0x86562e:
        R.push(0xae2c90); // 86562e: push 0xae2c90
        R.push((R.ebx >>> 0)); // 865633: push ebx
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 865634: call 0x547770
        R.fpush(R.f32(((R.esp + 0x50) | 0))); // 865639: fld dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 86563d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865640: test eax, eax
        if (R.zf) { pc = 0x86564a; continue; } // 865642: je 0x86564a
        pc = 0x865644; continue;
      case 0x865644:
        R.st[0] = R.st[0] + 60.0; // 865644: fadd dword ptr [0x96d7b0]
        pc = 0x86564a; continue;
      case 0x86564a:
        R.fcom(R.st[0], 30.0); // 86564a: fcom dword ptr [0x96d880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865650: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865652: test ah, 0x41
        if (!R.zf) { pc = 0x865669; continue; } // 865655: jne 0x865669
        pc = 0x865657; continue;
      case 0x865657:
        R.st[0] = R.st[0] - 30.0; // 865657: fsub dword ptr [0x96d880]
        R.st[0] = R.st[0] * 0.2; // 86565d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 30.0; // 865663: fadd qword ptr [0x968dd8]
        pc = 0x865669; continue;
      case 0x865669:
        R.st[0] = R.st[0] * 0.012500000186264515; // 865669: fmul dword ptr [0x96fee0]
        R.st[0] = 1.375 - R.st[0]; // 86566f: fsubr dword ptr [0x96fedc]
        R.fpush(0.20000000298023224); // 865675: fld dword ptr [0x96b028]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86567b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86567d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86567f: test ah, 0x41
        if (!R.zf) { pc = 0x86568c; continue; } // 865682: jne 0x86568c
        pc = 0x865684; continue;
      case 0x865684:
        R.fpop(); // 865684: fstp st(0)
        R.fpush(0.20000000298023224); // 865686: fld dword ptr [0x96b028]
        pc = 0x86568c; continue;
      case 0x86568c:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x4c) | 0)); // 86568c: fmul dword ptr [esp + 0x4c]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865690: fstp dword ptr [esp + 0x4c]
        pc = 0x864cef; continue; // 865694: jmp 0x864cef
      case 0x865699:
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 865699: mov edx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86569c: mov eax, dword ptr [ebx + 4]
        R.push((R.edi >>> 0)); // 86569f: push edi
        R.push((R.edx >>> 0)); // 8656a0: push edx
        R.push((R.eax >>> 0)); // 8656a1: push eax
        R.push(0xa83968); // 8656a2: push 0xa83968
        R.push(0xde1f64); // 8656a7: push 0xde1f64
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 8656ac: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8656b1: add esp, 0x14
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 8656b4: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 8656b9: cdq 
        R.push(0x0); // 8656ba: push 0
        R.push(0x4); // 8656bc: push 4
        R.push((R.edx >>> 0)); // 8656be: push edx
        R.push((R.eax >>> 0)); // 8656bf: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 8656c0: call 0x945e40
        R.push(0x0); // 8656c5: push 0
        R.push(0x8000); // 8656c7: push 0x8000
        R.push((R.edx >>> 0)); // 8656cc: push edx
        R.push((R.eax >>> 0)); // 8656cd: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 8656ce: call 0x945e80
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8656d3: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8656d7: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 550.0; // 8656db: fmul dword ptr [0x96fed8]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8656e1: fstp dword ptr [esp + 0x4c]
        pc = 0x864ceb; continue; // 8656e5: jmp 0x864ceb
      case 0x8656ea:
        R.st[0] = R.st[0] * 0.0001; // 8656ea: fmul qword ptr [0x96a5c0]
        pc = 0x865707; continue; // 8656f0: jmp 0x865707
      case 0x8656f2:
        R.esi = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8656f2: movsx esi, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 8656f9: mov dword ptr [esp + 0x48], esi
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8656fd: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.00017; // 865701: fmul qword ptr [0x96fed0]
        pc = 0x865707; continue;
      case 0x865707:
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 865707: fstp qword ptr [esp + 0x24]
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 86570b: fld qword ptr [esp + 0x24]
        R.fpush(6.0); // 86570f: fld qword ptr [0x969000]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 865715: call 0x945ff0
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 86571a: fst qword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.0); R.fpop(); // 86571e: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865724: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865726: test ah, 0x41
        if (!R.zf) { pc = 0x86573b; continue; } // 865729: jne 0x86573b
        pc = 0x86572b; continue;
      case 0x86572b:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 86572b: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x3ff00000); // 865733: mov dword ptr [esp + 0x28], 0x3ff00000
        pc = 0x86573b; continue;
      case 0x86573b:
        R.eax = (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 86573b: movsx eax, byte ptr [esp + 0x44]
        R.edi = (((R.eax + -0x1) | 0)) | 0; // 865740: lea edi, [eax - 1]
        R.sub((R.edi >>> 0), 0x5, 32); // 865743: cmp edi, 5
        if (!R.cBE) { pc = 0x86598c; continue; } // 865746: ja 0x86598c
        pc = 0x86574c; continue;
      case 0x86574c:
        pc = [0x865753, 0x8657c8, 0x865837, 0x8658c8, 0x865934, 0x865958][R.edi >>> 0]; continue; // 86574c: jmp dword ptr [edi*4 + 0x8665e4]
      case 0x865753:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865753: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 865757: cmp al, 0x14
        if (!R.cL) { pc = 0x865775; continue; } // 865759: jge 0x865775
        pc = 0x86575b; continue;
      case 0x86575b:
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 86575b: lea ecx, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 86575e: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865762: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865766: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.6; // 86576a: fmul qword ptr [0x968e48]
        pc = 0x865949; continue; // 865770: jmp 0x865949
      case 0x865775:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 865775: cmp al, 0x18
        if (R.cL) { pc = 0x8657a7; continue; } // 865777: jl 0x8657a7
        pc = 0x865779; continue;
      case 0x865779:
        R.push((R.ebx >>> 0)); // 865779: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 86577a: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86577f: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 865782: test al, al
        if (R.zf) { pc = 0x8657a7; continue; } // 865784: je 0x8657a7
        pc = 0x865786; continue;
      case 0x865786:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 865786: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 86578d: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865790: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865794: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865798: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 86579c: fmul qword ptr [0x968940]
        pc = 0x865949; continue; // 8657a2: jmp 0x865949
      case 0x8657a7:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8657a7: movsx eax, word ptr [ebx + 0x80]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8657ae: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8657b1: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8657b5: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 8657b9: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.25; // 8657bd: fmul qword ptr [0x968928]
        pc = 0x865949; continue; // 8657c3: jmp 0x865949
      case 0x8657c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8657c8: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8657cc: cmp al, 0x14
        if (!R.cL) { pc = 0x8657ea; continue; } // 8657ce: jge 0x8657ea
        pc = 0x8657d0; continue;
      case 0x8657d0:
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 8657d0: lea ecx, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 8657d3: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8657d7: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 8657db: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.3; // 8657df: fmul qword ptr [0x968e80]
        pc = 0x865949; continue; // 8657e5: jmp 0x865949
      case 0x8657ea:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 8657ea: cmp al, 0x18
        if (R.cL) { pc = 0x865816; continue; } // 8657ec: jl 0x865816
        pc = 0x8657ee; continue;
      case 0x8657ee:
        R.push((R.ebx >>> 0)); // 8657ee: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 8657ef: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8657f4: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8657f7: test al, al
        if (R.zf) { pc = 0x865816; continue; } // 8657f9: je 0x865816
        pc = 0x8657fb; continue;
      case 0x8657fb:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8657fb: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 865802: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865805: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865809: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 86580d: fmul qword ptr [esp + 0x24]
        pc = 0x865949; continue; // 865811: jmp 0x865949
      case 0x865816:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 865816: movsx eax, word ptr [ebx + 0x80]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86581d: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 865820: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865824: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865828: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.6; // 86582c: fmul qword ptr [0x968e48]
        pc = 0x865949; continue; // 865832: jmp 0x865949
      case 0x865837:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865837: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 86583b: cmp cl, 0x14
        if (!R.cL) { pc = 0x865874; continue; } // 86583e: jge 0x865874
        pc = 0x865840; continue;
      case 0x865840:
        R.edx = (((R.esi + R.esi * 2) | 0)) | 0; // 865840: lea edx, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865843: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865847: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 86584b: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.25; // 86584f: fmul qword ptr [0x9689e0]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865855: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 865859: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86585b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86585d: test ah, 1
        if (R.zf) { pc = 0x865872; continue; } // 865860: je 0x865872
        pc = 0x865862; continue;
      case 0x865862:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865862: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] + R.st[1]; // 865866: fadd st(1)
        R.st[0] = R.st[0] * 0.5; // 865868: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86586e: fstp dword ptr [esp + 0x4c]
        pc = 0x865872; continue;
      case 0x865872:
        R.fpop(); // 865872: fstp st(0)
        pc = 0x865874; continue;
      case 0x865874:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 865874: cmp cl, 0x18
        if (R.cL) { pc = 0x8658a7; continue; } // 865877: jl 0x8658a7
        pc = 0x865879; continue;
      case 0x865879:
        R.push((R.ebx >>> 0)); // 865879: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 86587a: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86587f: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 865882: test al, al
        if (R.zf) { pc = 0x8658a7; continue; } // 865884: je 0x8658a7
        pc = 0x865886; continue;
      case 0x865886:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 865886: movsx eax, word ptr [ebx + 0x80]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86588d: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 865890: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865894: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865898: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.6; // 86589c: fmul qword ptr [0x968e48]
        pc = 0x865949; continue; // 8658a2: jmp 0x865949
      case 0x8658a7:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8658a7: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8658ae: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 8658b1: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8658b5: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 8658b9: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.3; // 8658bd: fmul qword ptr [0x968e80]
        pc = 0x865949; continue; // 8658c3: jmp 0x865949
      case 0x8658c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8658c8: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8658cc: cmp al, 0x14
        if (!R.cL) { pc = 0x8658e7; continue; } // 8658ce: jge 0x8658e7
        pc = 0x8658d0; continue;
      case 0x8658d0:
        R.edx = (((R.esi + R.esi * 2) | 0)) | 0; // 8658d0: lea edx, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8658d3: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8658d7: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 8658db: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.1; // 8658df: fmul qword ptr [0x967880]
        pc = 0x865949; continue; // 8658e5: jmp 0x865949
      case 0x8658e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 8658e7: cmp al, 0x18
        if (R.cL) { pc = 0x865916; continue; } // 8658e9: jl 0x865916
        pc = 0x8658eb; continue;
      case 0x8658eb:
        R.push((R.ebx >>> 0)); // 8658eb: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 8658ec: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8658f1: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8658f4: test al, al
        if (R.zf) { pc = 0x865916; continue; } // 8658f6: je 0x865916
        pc = 0x8658f8; continue;
      case 0x8658f8:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8658f8: movsx eax, word ptr [ebx + 0x80]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8658ff: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 865902: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865906: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 86590a: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.3; // 86590e: fmul qword ptr [0x968e80]
        pc = 0x865949; continue; // 865914: jmp 0x865949
      case 0x865916:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 865916: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 86591d: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 865920: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865924: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865928: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.15; // 86592c: fmul qword ptr [0x968f20]
        pc = 0x865949; continue; // 865932: jmp 0x865949
      case 0x865934:
        R.edx = (((R.esi + R.esi * 2) | 0)) | 0; // 865934: lea edx, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865937: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 86593b: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 86593f: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.05; // 865943: fmul qword ptr [0x967888]
        pc = 0x865949; continue;
      case 0x865949:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865949: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86594d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86594f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 865951: test ah, 1
        if (R.zf) { pc = 0x86598a; continue; } // 865954: je 0x86598a
        pc = 0x865956; continue;
      case 0x865956:
        pc = 0x86597a; continue; // 865956: jmp 0x86597a
      case 0x865958:
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 865958: lea eax, [esi + esi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 86595b: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 86595f: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 865963: fmul qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.02; // 865967: fmul qword ptr [0x968a98]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86596d: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 865971: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865973: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 865975: test ah, 1
        if (R.zf) { pc = 0x86598a; continue; } // 865978: je 0x86598a
        pc = 0x86597a; continue;
      case 0x86597a:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86597a: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] + R.st[1]; // 86597e: fadd st(1)
        R.st[0] = R.st[0] * 0.5; // 865980: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865986: fstp dword ptr [esp + 0x4c]
        pc = 0x86598a; continue;
      case 0x86598a:
        R.fpop(); // 86598a: fstp st(0)
        pc = 0x86598c; continue;
      case 0x86598c:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 86598c: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 865990: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 865991: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 865997: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86599c: test eax, eax
        if (R.zf) { pc = 0x8659f0; continue; } // 86599e: je 0x8659f0
        pc = 0x8659a0; continue;
      case 0x8659a0:
        R.logic(R.m.u8(((R.eax + 0x45) | 0) >>> 0) & 0x10, 8); // 8659a0: test byte ptr [eax + 0x45], 0x10
        if (R.zf) { pc = 0x8659f0; continue; } // 8659a4: je 0x8659f0
        pc = 0x8659a6; continue;
      case 0x8659a6:
        R.sub((R.edi >>> 0), 0x5, 32); // 8659a6: cmp edi, 5
        if (!R.cBE) { pc = 0x8659f0; continue; } // 8659a9: ja 0x8659f0
        pc = 0x8659ab; continue;
      case 0x8659ab:
        pc = [0x8659b2, 0x8659b2, 0x8659be, 0x8659ca, 0x8659d6, 0x8659e2][R.edi >>> 0]; continue; // 8659ab: jmp dword ptr [edi*4 + 0x8665fc]
      case 0x8659b2:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8659b2: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.67; // 8659b6: fmul qword ptr [0x968f80]
        pc = 0x8659ec; continue; // 8659bc: jmp 0x8659ec
      case 0x8659be:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8659be: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.85; // 8659c2: fmul qword ptr [0x969520]
        pc = 0x8659ec; continue; // 8659c8: jmp 0x8659ec
      case 0x8659ca:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8659ca: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 2.5; // 8659ce: fmul qword ptr [0x968e18]
        pc = 0x8659ec; continue; // 8659d4: jmp 0x8659ec
      case 0x8659d6:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8659d6: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 3.5; // 8659da: fmul qword ptr [0x968e38]
        pc = 0x8659ec; continue; // 8659e0: jmp 0x8659ec
      case 0x8659e2:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8659e2: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 7.5; // 8659e6: fmul qword ptr [0x968eb0]
        pc = 0x8659ec; continue;
      case 0x8659ec:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8659ec: fstp dword ptr [esp + 0x4c]
        pc = 0x8659f0; continue;
      case 0x8659f0:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8659f0: mov ecx, dword ptr [ebx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8659f3: test ecx, ecx
        if (R.zf) { pc = 0x86635f; continue; } // 8659f5: je 0x86635f
        pc = 0x8659fb; continue;
      case 0x8659fb:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8659fb: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 8659ff: mov eax, dword ptr [edx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865a02: test eax, eax
        if (R.zf) { pc = 0x865a3e; continue; } // 865a04: je 0x865a3e
        pc = 0x865a06; continue;
      case 0x865a06:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 865a06: cmp dword ptr [eax + 0x53], ecx
        if (!R.zf) { pc = 0x865a16; continue; } // 865a09: jne 0x865a16
        pc = 0x865a0b; continue;
      case 0x865a0b:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865a0b: mov edx, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 865a0f: mov esi, dword ptr [edx + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 865a12: cmp esi, ecx
        if (R.zf) { pc = 0x865a4d; continue; } // 865a14: je 0x865a4d
        pc = 0x865a16; continue;
      case 0x865a16:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865a16: test eax, eax
        if (R.zf) { pc = 0x865a3e; continue; } // 865a18: je 0x865a3e
        pc = 0x865a1a; continue;
      case 0x865a1a:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 865a1a: cmp dword ptr [eax + 0x53], ecx
        if (!R.zf) { pc = 0x865a36; continue; } // 865a1d: jne 0x865a36
        pc = 0x865a1f; continue;
      case 0x865a1f:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865a1f: mov edx, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 865a23: mov esi, dword ptr [edx + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 865a26: cmp esi, ecx
        if (R.zf) { pc = 0x865a36; continue; } // 865a28: je 0x865a36
        pc = 0x865a2a; continue;
      case 0x865a2a:
        R.sub(R.m.u8(((R.edx + 0x59) | 0) >>> 0), 0x3, 8); // 865a2a: cmp byte ptr [edx + 0x59], 3
        if (!R.cLE) { pc = 0x865a4d; continue; } // 865a2e: jg 0x865a4d
        pc = 0x865a30; continue;
      case 0x865a30:
        R.sub(R.m.u8(((R.edx + 0x57) | 0) >>> 0), 0xf, 8); // 865a30: cmp byte ptr [edx + 0x57], 0xf
        if (R.cL) { pc = 0x865a4d; continue; } // 865a34: jl 0x865a4d
        pc = 0x865a36; continue;
      case 0x865a36:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865a36: test eax, eax
        if (!R.zf) { pc = 0x86635f; continue; } // 865a38: jne 0x86635f
        pc = 0x865a3e; continue;
      case 0x865a3e:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865a3e: mov eax, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 865a42: mov esi, dword ptr [eax + 0x1a]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 865a45: cmp esi, ecx
        if (!R.zf) { pc = 0x86635f; continue; } // 865a47: jne 0x86635f
        pc = 0x865a4d; continue;
      case 0x865a4d:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 865a4d: movsx edx, word ptr [ebx + 0x80]
        R.eax = (0x51eb851f) | 0; // 865a54: mov eax, 0x51eb851f
        R.edi = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 865a59: mov edi, dword ptr [0x9cf36c]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 865a5f: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 865a61: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 865a64: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 865a66: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 865a69: add edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 865a6b: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 865a6d: cmp eax, edi
        if (!R.zf) { pc = 0x865ac8; continue; } // 865a6f: jne 0x865ac8
        pc = 0x865a71; continue;
      case 0x865a71:
        R.eax = ((R.ebp >>> 0)) | 0; // 865a71: mov eax, ebp
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 865a73: imul eax, ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 865a76: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 865a79: shl ecx, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 865a7b: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865a7f: fild dword ptr [esp + 0x48]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865a83: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 865a87: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865a89: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 865a8b: test ah, 1
        if (R.zf) { pc = 0x865a96; continue; } // 865a8e: je 0x865a96
        pc = 0x865a90; continue;
      case 0x865a90:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865a90: fstp dword ptr [esp + 0x4c]
        pc = 0x865a98; continue; // 865a94: jmp 0x865a98
      case 0x865a96:
        R.fpop(); // 865a96: fstp st(0)
        pc = 0x865a98; continue;
      case 0x865a98:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865a98: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 7500.0); R.fpop(); // 865a9c: fcomp qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865aa2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865aa4: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865aa7: jne 0x86635f
        pc = 0x865aad; continue;
      case 0x865aad:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865aad: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 7500.0; // 865ab1: fsub qword ptr [0x9690b8]
        R.st[0] = R.st[0] * 0.25; // 865ab7: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 7500.0; // 865abd: fadd qword ptr [0x9690b8]
        pc = 0x86635b; continue; // 865ac3: jmp 0x86635b
      case 0x865ac8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 865ac8: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x86635f; continue; } // 865ace: je 0x86635f
        pc = 0x865ad4; continue;
      case 0x865ad4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 865ad4: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x86635f; continue; } // 865ada: je 0x86635f
        pc = 0x865ae0; continue;
      case 0x865ae0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 865ae0: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x86635f; continue; } // 865ae6: je 0x86635f
        pc = 0x865aec; continue;
      case 0x865aec:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 865aec: cmp eax, dword ptr [0x9cf4f8]
        if (!R.zf) { pc = 0x865bce; continue; } // 865af2: jne 0x865bce
        pc = 0x865af8; continue;
      case 0x865af8:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865af8: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.75; // 865afc: fmul qword ptr [0x969040]
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 865b02: mov eax, dword ptr [ebx + 0x57]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865b05: fstp dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865b09: test eax, eax
        if (R.zf) { pc = 0x865b48; continue; } // 865b0b: je 0x865b48
        pc = 0x865b0d; continue;
      case 0x865b0d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 865b0d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf594) | 0) >>> 0)) | 0; // 865b0f: mov eax, dword ptr [0x9cf594]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 865b14: cmp edx, eax
        if (!R.zf) { pc = 0x865b48; continue; } // 865b16: jne 0x865b48
        pc = 0x865b18; continue;
      case 0x865b18:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865b18: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 250.0); R.fpop(); // 865b1c: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865b22: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865b24: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865b27: jne 0x86635f
        pc = 0x865b2d; continue;
      case 0x865b2d:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865b2d: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 250.0; // 865b31: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.15; // 865b37: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 250.0; // 865b3d: fadd qword ptr [0x968898]
        pc = 0x86635b; continue; // 865b43: jmp 0x86635b
      case 0x865b48:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 865b48: cmp esi, ecx
        if (!R.zf) { pc = 0x865da0; continue; } // 865b4a: jne 0x865da0
        pc = 0x865b50; continue;
      case 0x865b50:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865b50: mov ecx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865b54: mov al, byte ptr [ecx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 865b57: cmp al, 0x1f
        if (!R.cLE) { pc = 0x865b6e; continue; } // 865b59: jg 0x865b6e
        pc = 0x865b5b; continue;
      case 0x865b5b:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 865b5b: cmp al, 0x18
        if (!R.cL) { pc = 0x865b9e; continue; } // 865b5d: jge 0x865b9e
        pc = 0x865b5f; continue;
      case 0x865b5f:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 865b5f: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865b62: test eax, eax
        if (R.zf) { pc = 0x865b9e; continue; } // 865b64: je 0x865b9e
        pc = 0x865b66; continue;
      case 0x865b66:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 865b66: cmp word ptr [eax + 0xd], 0xea6
        if (!R.cL) { pc = 0x865b9e; continue; } // 865b6c: jge 0x865b9e
        pc = 0x865b6e; continue;
      case 0x865b6e:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865b6e: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 1250.0); R.fpop(); // 865b72: fcomp qword ptr [0x96a5e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865b78: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865b7a: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865b7d: jne 0x86635f
        pc = 0x865b83; continue;
      case 0x865b83:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865b83: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 1250.0; // 865b87: fsub qword ptr [0x96a5e8]
        R.st[0] = R.st[0] * 0.2; // 865b8d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1250.0; // 865b93: fadd qword ptr [0x96a5e8]
        pc = 0x86635b; continue; // 865b99: jmp 0x86635b
      case 0x865b9e:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865b9e: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 2750.0); R.fpop(); // 865ba2: fcomp qword ptr [0x96fec8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865ba8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865baa: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865bad: jne 0x86635f
        pc = 0x865bb3; continue;
      case 0x865bb3:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865bb3: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 2750.0; // 865bb7: fsub qword ptr [0x96fec8]
        R.st[0] = R.st[0] * 0.2; // 865bbd: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 2750.0; // 865bc3: fadd qword ptr [0x96fec8]
        pc = 0x86635b; continue; // 865bc9: jmp 0x86635b
      case 0x865bce:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf484) | 0) >>> 0), 32); // 865bce: cmp eax, dword ptr [0x9cf484]
        if (!R.zf) { pc = 0x865c9c; continue; } // 865bd4: jne 0x865c9c
        pc = 0x865bda; continue;
      case 0x865bda:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865bda: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 865be0: movsx eax, cl
        R.fpush(0.25); // 865be3: fld qword ptr [0x9689e0]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865be9: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 865bec: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865bef: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 865bf3: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 865bf5: cmp edx, esi
        if (R.cLE) { pc = 0x865c35; continue; } // 865bf7: jle 0x865c35
        pc = 0x865bf9; continue;
      case 0x865bf9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 865bf9: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 865bfc: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 865c04: fstp st(0)
        if (R.cL) { pc = 0x865c0c; continue; } // 865c06: jl 0x865c0c
        pc = 0x865c08; continue;
      case 0x865c08:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 865c08: mov dword ptr [esp + 0x3c], eax
        pc = 0x865c0c; continue;
      case 0x865c0c:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865c0c: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 865c10: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 865c14: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.25; // 865c1a: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 1.0); // 865c20: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865c26: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865c28: test ah, 0x41
        if (!R.zf) { pc = 0x865c35; continue; } // 865c2b: jne 0x865c35
        pc = 0x865c2d; continue;
      case 0x865c2d:
        R.fpop(); // 865c2d: fstp st(0)
        R.fpush(1.0); // 865c2f: fld qword ptr [0x967890]
        pc = 0x865c35; continue;
      case 0x865c35:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865c35: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.st[1]; // 865c39: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865c3b: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 865c3f: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865c41: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 500.0); R.fpop(); // 865c45: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865c4b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865c4d: test ah, 0x41
        if (!R.zf) { pc = 0x865c6c; continue; } // 865c50: jne 0x865c6c
        pc = 0x865c52; continue;
      case 0x865c52:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865c52: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 500.0; // 865c56: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.5; // 865c5c: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 500.0; // 865c62: fadd qword ptr [0x968878]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865c68: fstp dword ptr [esp + 0x4c]
        pc = 0x865c6c; continue;
      case 0x865c6c:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865c6c: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 1500.0); R.fpop(); // 865c70: fcomp qword ptr [0x96feb8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865c76: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865c78: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865c7b: jne 0x86635f
        pc = 0x865c81; continue;
      case 0x865c81:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865c81: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 1500.0; // 865c85: fsub qword ptr [0x96feb8]
        R.st[0] = R.st[0] * 0.5; // 865c8b: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 1500.0; // 865c91: fadd qword ptr [0x96feb8]
        pc = 0x86635b; continue; // 865c97: jmp 0x86635b
      case 0x865c9c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 865c9c: cmp eax, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 0x865e00; continue; } // 865ca2: jne 0x865e00
        pc = 0x865ca8; continue;
      case 0x865ca8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865ca8: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 865cae: movsx eax, cl
        R.fpush(0.25); // 865cb1: fld qword ptr [0x9689e0]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865cb7: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 865cba: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865cbd: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 865cc1: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 865cc3: cmp edx, esi
        if (R.cLE) { pc = 0x865d03; continue; } // 865cc5: jle 0x865d03
        pc = 0x865cc7; continue;
      case 0x865cc7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 865cc7: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 865cca: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 865cd2: fstp st(0)
        if (R.cL) { pc = 0x865cda; continue; } // 865cd4: jl 0x865cda
        pc = 0x865cd6; continue;
      case 0x865cd6:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 865cd6: mov dword ptr [esp + 0x3c], eax
        pc = 0x865cda; continue;
      case 0x865cda:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865cda: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 865cde: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 865ce2: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.25; // 865ce8: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 1.0); // 865cee: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865cf4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865cf6: test ah, 0x41
        if (!R.zf) { pc = 0x865d03; continue; } // 865cf9: jne 0x865d03
        pc = 0x865cfb; continue;
      case 0x865cfb:
        R.fpop(); // 865cfb: fstp st(0)
        R.fpush(1.0); // 865cfd: fld qword ptr [0x967890]
        pc = 0x865d03; continue;
      case 0x865d03:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865d03: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.st[1]; // 865d07: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865d09: fstp dword ptr [esp + 0x4c]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 865d0d: cmp edx, esi
        R.fpop(); // 865d0f: fstp st(0)
        if (R.cLE) { pc = 0x865d43; continue; } // 865d11: jle 0x865d43
        pc = 0x865d13; continue;
      case 0x865d13:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865d13: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 865d17: fcomp qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865d1d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865d1f: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865d22: jne 0x86635f
        pc = 0x865d28; continue;
      case 0x865d28:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865d28: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 10000.0; // 865d2c: fsub qword ptr [0x968910]
        R.st[0] = R.st[0] * 0.25; // 865d32: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 10000.0; // 865d38: fadd qword ptr [0x968910]
        pc = 0x86635b; continue; // 865d3e: jmp 0x86635b
      case 0x865d43:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 865d43: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 865d47: test eax, eax
        if (R.zf) { pc = 0x865dd0; continue; } // 865d49: je 0x865dd0
        pc = 0x865d4f; continue;
      case 0x865d4f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 865d4f: mov cx, word ptr [eax + 0xd]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4e2, 16); // 865d53: cmp cx, 0x4e2
        if (!R.cL) { pc = 0x865d8a; continue; } // 865d58: jge 0x865d8a
        pc = 0x865d5a; continue;
      case 0x865d5a:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865d5a: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 1250.0); R.fpop(); // 865d5e: fcomp qword ptr [0x96a5e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865d64: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865d66: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865d69: jne 0x86635f
        pc = 0x865d6f; continue;
      case 0x865d6f:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865d6f: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 1250.0; // 865d73: fsub qword ptr [0x96a5e8]
        R.st[0] = R.st[0] * 0.25; // 865d79: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 1250.0; // 865d7f: fadd qword ptr [0x96a5e8]
        pc = 0x86635b; continue; // 865d85: jmp 0x86635b
      case 0x865d8a:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 865d8a: mov eax, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865d8e: mov al, byte ptr [eax + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 865d91: cmp al, 0x14
        if (R.cL) { pc = 0x865d99; continue; } // 865d93: jl 0x865d99
        pc = 0x865d95; continue;
      case 0x865d95:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 865d95: cmp al, 0x20
        if (R.cLE) { pc = 0x865dd0; continue; } // 865d97: jle 0x865dd0
        pc = 0x865d99; continue;
      case 0x865d99:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xabe, 16); // 865d99: cmp cx, 0xabe
        if (!R.cL) { pc = 0x865dd0; continue; } // 865d9e: jge 0x865dd0
        pc = 0x865da0; continue;
      case 0x865da0:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865da0: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 3250.0); R.fpop(); // 865da4: fcomp qword ptr [0x96fec0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865daa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865dac: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865daf: jne 0x86635f
        pc = 0x865db5; continue;
      case 0x865db5:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865db5: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 3250.0; // 865db9: fsub qword ptr [0x96fec0]
        R.st[0] = R.st[0] * 0.25; // 865dbf: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 3250.0; // 865dc5: fadd qword ptr [0x96fec0]
        pc = 0x86635b; continue; // 865dcb: jmp 0x86635b
      case 0x865dd0:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865dd0: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 7250.0); R.fpop(); // 865dd4: fcomp qword ptr [0x96ff40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865dda: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865ddc: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865ddf: jne 0x86635f
        pc = 0x865de5; continue;
      case 0x865de5:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865de5: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 7250.0; // 865de9: fsub qword ptr [0x96ff40]
        R.st[0] = R.st[0] * 0.25; // 865def: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 7250.0; // 865df5: fadd qword ptr [0x96ff40]
        pc = 0x86635b; continue; // 865dfb: jmp 0x86635b
      case 0x865e00:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 865e00: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x8662cd; continue; } // 865e06: je 0x8662cd
        pc = 0x865e0c; continue;
      case 0x865e0c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 865e0c: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x8662cd; continue; } // 865e12: je 0x8662cd
        pc = 0x865e18; continue;
      case 0x865e18:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 865e18: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x8662cd; continue; } // 865e1e: je 0x8662cd
        pc = 0x865e24; continue;
      case 0x865e24:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 865e24: cmp eax, dword ptr [0x9cf4a8]
        if (!R.zf) { pc = 0x865efa; continue; } // 865e2a: jne 0x865efa
        pc = 0x865e30; continue;
      case 0x865e30:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865e30: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 865e36: movsx eax, cl
        R.fpush(0.25); // 865e39: fld qword ptr [0x9689e0]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865e3f: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 865e42: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865e45: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 865e49: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 865e4b: cmp edx, esi
        if (R.cLE) { pc = 0x865e8b; continue; } // 865e4d: jle 0x865e8b
        pc = 0x865e4f; continue;
      case 0x865e4f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 865e4f: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 865e52: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 865e5a: fstp st(0)
        if (R.cL) { pc = 0x865e62; continue; } // 865e5c: jl 0x865e62
        pc = 0x865e5e; continue;
      case 0x865e5e:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 865e5e: mov dword ptr [esp + 0x3c], eax
        pc = 0x865e62; continue;
      case 0x865e62:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865e62: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 865e66: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 865e6a: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.25; // 865e70: fmul qword ptr [0x9689e0]
        R.fcom(R.st[0], 1.0); // 865e76: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865e7c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865e7e: test ah, 0x41
        if (!R.zf) { pc = 0x865e8b; continue; } // 865e81: jne 0x865e8b
        pc = 0x865e83; continue;
      case 0x865e83:
        R.fpop(); // 865e83: fstp st(0)
        R.fpush(1.0); // 865e85: fld qword ptr [0x967890]
        pc = 0x865e8b; continue;
      case 0x865e8b:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865e8b: fld dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865e8f: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 865e92: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865e94: fstp dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 865e98: cmp al, 1
        R.fpop(); // 865e9a: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865e9c: fld dword ptr [esp + 0x4c]
        if (R.zf) { pc = 0x865ece; continue; } // 865ea0: je 0x865ece
        pc = 0x865ea2; continue;
      case 0x865ea2:
        R.fcom(R.st[0], 150.0); R.fpop(); // 865ea2: fcomp qword ptr [0x968f50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865ea8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865eaa: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865ead: jne 0x86635f
        pc = 0x865eb3; continue;
      case 0x865eb3:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865eb3: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 150.0; // 865eb7: fsub qword ptr [0x968f50]
        R.st[0] = R.st[0] * 0.2; // 865ebd: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 150.0; // 865ec3: fadd qword ptr [0x968f50]
        pc = 0x86635b; continue; // 865ec9: jmp 0x86635b
      case 0x865ece:
        R.fcom(R.st[0], 500.0); R.fpop(); // 865ece: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865ed4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865ed6: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 865ed9: jne 0x86635f
        pc = 0x865edf; continue;
      case 0x865edf:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865edf: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 500.0; // 865ee3: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.2; // 865ee9: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 500.0; // 865eef: fadd qword ptr [0x968878]
        pc = 0x86635b; continue; // 865ef5: jmp 0x86635b
      case 0x865efa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 865efa: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x86626a; continue; } // 865f00: je 0x86626a
        pc = 0x865f06; continue;
      case 0x865f06:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 865f06: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x86626a; continue; } // 865f0c: je 0x86626a
        pc = 0x865f12; continue;
      case 0x865f12:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 865f12: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x86626a; continue; } // 865f18: je 0x86626a
        pc = 0x865f1e; continue;
      case 0x865f1e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 865f1e: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x86626a; continue; } // 865f24: je 0x86626a
        pc = 0x865f2a; continue;
      case 0x865f2a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 865f2a: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x86626a; continue; } // 865f30: je 0x86626a
        pc = 0x865f36; continue;
      case 0x865f36:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 865f36: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x8661a0; continue; } // 865f3c: je 0x8661a0
        pc = 0x865f42; continue;
      case 0x865f42:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 865f42: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x8661a0; continue; } // 865f48: je 0x8661a0
        pc = 0x865f4e; continue;
      case 0x865f4e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 865f4e: cmp eax, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x865fd1; continue; } // 865f54: jne 0x865fd1
        pc = 0x865f56; continue;
      case 0x865f56:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865f56: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 865f5c: movsx eax, cl
        R.fpush(0.45); // 865f5f: fld qword ptr [0x96a6a8]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 865f65: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 865f68: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 865f6b: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 865f6f: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 865f71: cmp edx, esi
        if (R.cLE) { pc = 0x865fb1; continue; } // 865f73: jle 0x865fb1
        pc = 0x865f75; continue;
      case 0x865f75:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 865f75: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 865f78: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 865f80: fstp st(0)
        if (R.cL) { pc = 0x865f88; continue; } // 865f82: jl 0x865f88
        pc = 0x865f84; continue;
      case 0x865f84:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 865f84: mov dword ptr [esp + 0x3c], eax
        pc = 0x865f88; continue;
      case 0x865f88:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 865f88: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 865f8c: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 865f90: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.45; // 865f96: fmul qword ptr [0x96a6a8]
        R.fcom(R.st[0], 1.0); // 865f9c: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 865fa2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 865fa4: test ah, 0x41
        if (!R.zf) { pc = 0x865fb1; continue; } // 865fa7: jne 0x865fb1
        pc = 0x865fa9; continue;
      case 0x865fa9:
        R.fpop(); // 865fa9: fstp st(0)
        R.fpush(1.0); // 865fab: fld qword ptr [0x967890]
        pc = 0x865fb1; continue;
      case 0x865fb1:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865fb1: fld dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 865fb5: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 865fb8: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 865fba: fstp dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 865fbe: cmp al, 1
        R.fpop(); // 865fc0: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 865fc2: fld dword ptr [esp + 0x4c]
        if (R.zf) { pc = 0x866174; continue; } // 865fc6: je 0x866174
        pc = 0x865fcc; continue;
      case 0x865fcc:
        pc = 0x866148; continue; // 865fcc: jmp 0x866148
      case 0x865fd1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 865fd1: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x8660d6; continue; } // 865fd7: je 0x8660d6
        pc = 0x865fdd; continue;
      case 0x865fdd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2ac) | 0) >>> 0), 32); // 865fdd: cmp eax, dword ptr [0x9cf2ac]
        if (R.zf) { pc = 0x8660d6; continue; } // 865fe3: je 0x8660d6
        pc = 0x865fe9; continue;
      case 0x865fe9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf430) | 0) >>> 0), 32); // 865fe9: cmp eax, dword ptr [0x9cf430]
        if (R.zf) { pc = 0x8660d6; continue; } // 865fef: je 0x8660d6
        pc = 0x865ff5; continue;
      case 0x865ff5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 865ff5: cmp eax, dword ptr [0x9cf260]
        if (R.zf) { pc = 0x86603f; continue; } // 865ffb: je 0x86603f
        pc = 0x865ffd; continue;
      case 0x865ffd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 865ffd: cmp eax, dword ptr [0x9cf218]
        if (R.zf) { pc = 0x86603f; continue; } // 866003: je 0x86603f
        pc = 0x866005; continue;
      case 0x866005:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866005: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.3; // 866009: fmul qword ptr [0x968e80]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 86600f: fst dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 15000.0); R.fpop(); // 866013: fcomp qword ptr [0x96a728]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866019: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86601b: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 86601e: jne 0x86635f
        pc = 0x866024; continue;
      case 0x866024:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866024: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 15000.0; // 866028: fsub qword ptr [0x96a728]
        R.st[0] = R.st[0] * 0.25; // 86602e: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 15000.0; // 866034: fadd qword ptr [0x96a728]
        pc = 0x86635b; continue; // 86603a: jmp 0x86635b
      case 0x86603f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86603f: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 866045: movsx eax, cl
        R.fpush(0.45); // 866048: fld qword ptr [0x96a6a8]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86604e: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 866051: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 866054: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 866058: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 86605a: cmp edx, esi
        if (R.cLE) { pc = 0x86609a; continue; } // 86605c: jle 0x86609a
        pc = 0x86605e; continue;
      case 0x86605e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 86605e: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 866061: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 866069: fstp st(0)
        if (R.cL) { pc = 0x866071; continue; } // 86606b: jl 0x866071
        pc = 0x86606d; continue;
      case 0x86606d:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 86606d: mov dword ptr [esp + 0x3c], eax
        pc = 0x866071; continue;
      case 0x866071:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 866071: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 866075: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 866079: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.45; // 86607f: fmul qword ptr [0x96a6a8]
        R.fcom(R.st[0], 1.0); // 866085: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86608b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86608d: test ah, 0x41
        if (!R.zf) { pc = 0x86609a; continue; } // 866090: jne 0x86609a
        pc = 0x866092; continue;
      case 0x866092:
        R.fpop(); // 866092: fstp st(0)
        R.fpush(1.0); // 866094: fld qword ptr [0x967890]
        pc = 0x86609a; continue;
      case 0x86609a:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86609a: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.st[1]; // 86609e: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8660a0: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 8660a4: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8660a6: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 25000.0); R.fpop(); // 8660aa: fcomp qword ptr [0x9688d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8660b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8660b2: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 8660b5: jne 0x86635f
        pc = 0x8660bb; continue;
      case 0x8660bb:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8660bb: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 25000.0; // 8660bf: fsub qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.25; // 8660c5: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 25000.0; // 8660cb: fadd qword ptr [0x9688d0]
        pc = 0x86635b; continue; // 8660d1: jmp 0x86635b
      case 0x8660d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8660d6: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8660dc: movsx eax, cl
        R.fpush(0.5); // 8660df: fld qword ptr [0x968968]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8660e5: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 8660e8: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8660eb: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 8660ef: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8660f1: cmp edx, esi
        if (R.cLE) { pc = 0x866131; continue; } // 8660f3: jle 0x866131
        pc = 0x8660f5; continue;
      case 0x8660f5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8660f5: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8660f8: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 866100: fstp st(0)
        if (R.cL) { pc = 0x866108; continue; } // 866102: jl 0x866108
        pc = 0x866104; continue;
      case 0x866104:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 866104: mov dword ptr [esp + 0x3c], eax
        pc = 0x866108; continue;
      case 0x866108:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 866108: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 86610c: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 866110: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.5; // 866116: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 86611c: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866122: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866124: test ah, 0x41
        if (!R.zf) { pc = 0x866131; continue; } // 866127: jne 0x866131
        pc = 0x866129; continue;
      case 0x866129:
        R.fpop(); // 866129: fstp st(0)
        R.fpush(1.0); // 86612b: fld qword ptr [0x967890]
        pc = 0x866131; continue;
      case 0x866131:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866131: fld dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866135: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 866138: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86613a: fstp dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 86613e: cmp al, 1
        R.fpop(); // 866140: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866142: fld dword ptr [esp + 0x4c]
        if (R.zf) { pc = 0x866174; continue; } // 866146: je 0x866174
        pc = 0x866148; continue;
      case 0x866148:
        R.fcom(R.st[0], 250.0); R.fpop(); // 866148: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86614e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866150: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 866153: jne 0x86635f
        pc = 0x866159; continue;
      case 0x866159:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866159: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 250.0; // 86615d: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.2; // 866163: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 250.0; // 866169: fadd qword ptr [0x968898]
        pc = 0x86635b; continue; // 86616f: jmp 0x86635b
      case 0x866174:
        R.fcom(R.st[0], 500.0); R.fpop(); // 866174: fcomp qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86617a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86617c: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 86617f: jne 0x86635f
        pc = 0x866185; continue;
      case 0x866185:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866185: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 500.0; // 866189: fsub qword ptr [0x968878]
        R.st[0] = R.st[0] * 0.2; // 86618f: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 500.0; // 866195: fadd qword ptr [0x968878]
        pc = 0x86635b; continue; // 86619b: jmp 0x86635b
      case 0x8661a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8661a0: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8661a6: movsx eax, cl
        R.fpush(0.5); // 8661a9: fld qword ptr [0x968968]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8661af: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 8661b2: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8661b5: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 8661b9: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8661bb: cmp edx, esi
        if (R.cLE) { pc = 0x8661fb; continue; } // 8661bd: jle 0x8661fb
        pc = 0x8661bf; continue;
      case 0x8661bf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8661bf: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8661c2: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 8661ca: fstp st(0)
        if (R.cL) { pc = 0x8661d2; continue; } // 8661cc: jl 0x8661d2
        pc = 0x8661ce; continue;
      case 0x8661ce:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8661ce: mov dword ptr [esp + 0x3c], eax
        pc = 0x8661d2; continue;
      case 0x8661d2:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8661d2: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 8661d6: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 8661da: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.5; // 8661e0: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 8661e6: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8661ec: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8661ee: test ah, 0x41
        if (!R.zf) { pc = 0x8661fb; continue; } // 8661f1: jne 0x8661fb
        pc = 0x8661f3; continue;
      case 0x8661f3:
        R.fpop(); // 8661f3: fstp st(0)
        R.fpush(1.0); // 8661f5: fld qword ptr [0x967890]
        pc = 0x8661fb; continue;
      case 0x8661fb:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8661fb: fld dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8661ff: mov al, byte ptr [ebx + 0x64]
        R.st[0] = R.st[0] * R.st[1]; // 866202: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 866204: fstp dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 866208: cmp al, 1
        R.fpop(); // 86620a: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86620c: fld dword ptr [esp + 0x4c]
        if (R.zf) { pc = 0x86623e; continue; } // 866210: je 0x86623e
        pc = 0x866212; continue;
      case 0x866212:
        R.fcom(R.st[0], 250.0); R.fpop(); // 866212: fcomp qword ptr [0x968898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866218: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86621a: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 86621d: jne 0x86635f
        pc = 0x866223; continue;
      case 0x866223:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866223: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 250.0; // 866227: fsub qword ptr [0x968898]
        R.st[0] = R.st[0] * 0.1; // 86622d: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 250.0; // 866233: fadd qword ptr [0x968898]
        pc = 0x86635b; continue; // 866239: jmp 0x86635b
      case 0x86623e:
        R.fcom(R.st[0], 350.0); R.fpop(); // 86623e: fcomp qword ptr [0x96f870]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866244: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866246: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 866249: jne 0x86635f
        pc = 0x86624f; continue;
      case 0x86624f:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86624f: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 350.0; // 866253: fsub qword ptr [0x96f870]
        R.st[0] = R.st[0] * 0.1; // 866259: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 350.0; // 86625f: fadd qword ptr [0x96f870]
        pc = 0x86635b; continue; // 866265: jmp 0x86635b
      case 0x86626a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86626a: mov al, byte ptr [ebx + 0x64]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86626d: fld dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 866271: cmp al, 1
        if (R.zf) { pc = 0x8662a1; continue; } // 866273: je 0x8662a1
        pc = 0x866275; continue;
      case 0x866275:
        R.fcom(R.st[0], 100.0); R.fpop(); // 866275: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86627b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86627d: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 866280: jne 0x86635f
        pc = 0x866286; continue;
      case 0x866286:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866286: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 100.0; // 86628a: fsub qword ptr [0x9688a8]
        R.st[0] = R.st[0] * 0.15; // 866290: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 100.0; // 866296: fadd qword ptr [0x9688a8]
        pc = 0x86635b; continue; // 86629c: jmp 0x86635b
      case 0x8662a1:
        R.fcom(R.st[0], 200.0); R.fpop(); // 8662a1: fcomp qword ptr [0x96a648]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8662a7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8662a9: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 8662ac: jne 0x86635f
        pc = 0x8662b2; continue;
      case 0x8662b2:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8662b2: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 200.0; // 8662b6: fsub qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.15; // 8662bc: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 200.0; // 8662c2: fadd qword ptr [0x96a648]
        pc = 0x86635b; continue; // 8662c8: jmp 0x86635b
      case 0x8662cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8662cd: mov cl, byte ptr [ecx + 0x85]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8662d3: movsx eax, cl
        R.fpush(0.75); // 8662d6: fld qword ptr [0x969040]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8662dc: movsx edx, dx
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 8662df: lea esi, [eax + eax*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8662e2: mov dword ptr [esp + 0x48], edx
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 8662e6: shl esi, 1
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8662e8: cmp edx, esi
        if (R.cLE) { pc = 0x866328; continue; } // 8662ea: jle 0x866328
        pc = 0x8662ec; continue;
      case 0x8662ec:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8662ec: cmp cl, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8662ef: mov dword ptr [esp + 0x3c], 1
        R.fpop(); // 8662f7: fstp st(0)
        if (R.cL) { pc = 0x8662ff; continue; } // 8662f9: jl 0x8662ff
        pc = 0x8662fb; continue;
      case 0x8662fb:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8662fb: mov dword ptr [esp + 0x3c], eax
        pc = 0x8662ff; continue;
      case 0x8662ff:
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8662ff: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x3c) | 0) >>> 0); // 866303: fidiv dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 866307: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.75; // 86630d: fmul qword ptr [0x969040]
        R.fcom(R.st[0], 1.0); // 866313: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866319: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86631b: test ah, 0x41
        if (!R.zf) { pc = 0x866328; continue; } // 86631e: jne 0x866328
        pc = 0x866320; continue;
      case 0x866320:
        R.fpop(); // 866320: fstp st(0)
        R.fpush(1.0); // 866322: fld qword ptr [0x967890]
        pc = 0x866328; continue;
      case 0x866328:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866328: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.st[1]; // 86632c: fmul st(1)
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86632e: fstp dword ptr [esp + 0x4c]
        R.fpop(); // 866332: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866334: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 20000.0); R.fpop(); // 866338: fcomp qword ptr [0x968888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86633e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 866340: test ah, 0x41
        if (!R.zf) { pc = 0x86635f; continue; } // 866343: jne 0x86635f
        pc = 0x866345; continue;
      case 0x866345:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866345: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 20000.0; // 866349: fsub qword ptr [0x968888]
        R.st[0] = R.st[0] * 0.25; // 86634f: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 20000.0; // 866355: fadd qword ptr [0x968888]
        pc = 0x86635b; continue;
      case 0x86635b:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86635b: fstp dword ptr [esp + 0x4c]
        pc = 0x86635f; continue;
      case 0x86635f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86635f: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 866363: test eax, eax
        if (R.zf) { pc = 0x866503; continue; } // 866365: je 0x866503
        pc = 0x86636b; continue;
      case 0x86636b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86636b: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86636f: test eax, eax
        if (R.zf) { pc = 0x8663af; continue; } // 866371: je 0x8663af
        pc = 0x866373; continue;
      case 0x866373:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 866373: cmp ebx, eax
        if (R.zf) { pc = 0x8663af; continue; } // 866375: je 0x8663af
        pc = 0x866377; continue;
      case 0x866377:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 866377: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 86637b: push eax
        R.push((R.ecx >>> 0)); // 86637c: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86637d: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 866383: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 866388: test eax, eax
        if (R.zf) { pc = 0x8663af; continue; } // 86638a: je 0x8663af
        pc = 0x86638c; continue;
      case 0x86638c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86638c: mov dl, byte ptr [eax + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 86638f: and dl, 0xf0
        R.sub(((R.edx >>> 0) & 0xff), 0x70, 8); // 866392: cmp dl, 0x70
        if (!R.zf) { pc = 0x8663af; continue; } // 866395: jne 0x8663af
        pc = 0x866397; continue;
      case 0x866397:
        R.fpush(R.m.s32(((R.eax + 0xc) | 0) >>> 0)); // 866397: fild dword ptr [eax + 0xc]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86639a: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86639e: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8663a0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8663a2: test ah, 0x41
        if (!R.zf) { pc = 0x8663ad; continue; } // 8663a5: jne 0x8663ad
        pc = 0x8663a7; continue;
      case 0x8663a7:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8663a7: fstp dword ptr [esp + 0x4c]
        pc = 0x8663af; continue; // 8663ab: jmp 0x8663af
      case 0x8663ad:
        R.fpop(); // 8663ad: fstp st(0)
        pc = 0x8663af; continue;
      case 0x8663af:
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8663af: mov esi, dword ptr [esp + 0x40]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8663b3: mov edi, dword ptr [esp + 0x44]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8663b7: test esi, esi
        if (!R.zf) { pc = 0x8663d8; continue; } // 8663b9: jne 0x8663d8
        pc = 0x8663bb; continue;
      case 0x8663bb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8663bb: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8663bf: mov ebp, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8663c3: test eax, eax
        if (!R.zf) { pc = 0x866428; continue; } // 8663c5: jne 0x866428
        pc = 0x8663c7; continue;
      case 0x8663c7:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8663c7: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x8ca, 16); // 8663ca: cmp word ptr [eax + 0xb], 0x8ca
        if (!R.cL) { pc = 0x866503; continue; } // 8663d0: jge 0x866503
        pc = 0x8663d6; continue;
      case 0x8663d6:
        pc = 0x8663dc; continue; // 8663d6: jmp 0x8663dc
      case 0x8663d8:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8663d8: mov ebp, dword ptr [esp + 0x38]
        pc = 0x8663dc; continue;
      case 0x8663dc:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8663dc: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 8663e2: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8663e3: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8663e8: test eax, eax
        if (R.zf) { pc = 0x8665a9; continue; } // 8663ea: je 0x8665a9
        pc = 0x8663f0; continue;
      case 0x8663f0:
        R.push((R.edi >>> 0)); // 8663f0: push edi
        R.push((R.ebp >>> 0)); // 8663f1: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8663f2: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8663f4: call 0x5968d0
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8663f9: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 8663fd: fild dword ptr [esp + 0x48]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4c) | 0))); // 866401: fcom dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866405: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866407: test ah, 1
        if (R.zf) { pc = 0x866412; continue; } // 86640a: je 0x866412
        pc = 0x86640c; continue;
      case 0x86640c:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 86640c: fstp dword ptr [esp + 0x4c]
        pc = 0x866414; continue; // 866410: jmp 0x866414
      case 0x866412:
        R.fpop(); // 866412: fstp st(0)
        pc = 0x866414; continue;
      case 0x866414:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 866414: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 866418: test eax, eax
        if (R.zf) { pc = 0x866503; continue; } // 86641a: je 0x866503
        pc = 0x866420; continue;
      case 0x866420:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 866420: test esi, esi
        if (!R.zf) { pc = 0x866503; continue; } // 866422: jne 0x866503
        pc = 0x866428; continue;
      case 0x866428:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xa, 8); // 866428: cmp byte ptr [ebp + 0x57], 0xa
        if (R.cLE) { pc = 0x866503; continue; } // 86642c: jle 0x866503
        pc = 0x866432; continue;
      case 0x866432:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0x6, 8); // 866432: cmp byte ptr [ebp + 0x59], 6
        if (!R.cL) { pc = 0x866503; continue; } // 866436: jge 0x866503
        pc = 0x86643c; continue;
      case 0x86643c:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86643c: mov esi, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.esi + 0xb) | 0) >>> 0), 0x1a5e, 16); // 866440: cmp word ptr [esi + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x866503; continue; } // 866446: jle 0x866503
        pc = 0x86644c; continue;
      case 0x86644c:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 86644c: cmp byte ptr [esi + 0x15], 0x14
        if (R.zf) { pc = 0x866462; continue; } // 866450: je 0x866462
        pc = 0x866452; continue;
      case 0x866452:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 866452: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x866462; continue; } // 866456: je 0x866462
        pc = 0x866458; continue;
      case 0x866458:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 866458: cmp byte ptr [esi + 0x13], 0x14
        if (!R.zf) { pc = 0x866503; continue; } // 86645c: jne 0x866503
        pc = 0x866462; continue;
      case 0x866462:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x14, 8); // 866462: cmp byte ptr [ebp + 0x18], 0x14
        if (R.cLE) { pc = 0x866503; continue; } // 866466: jle 0x866503
        pc = 0x86646c; continue;
      case 0x86646c:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 86646c: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 866472: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 866473: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 866478: test eax, eax
        if (R.zf) { pc = 0x8665a9; continue; } // 86647a: je 0x8665a9
        pc = 0x866480; continue;
      case 0x866480:
        R.push((R.edi >>> 0)); // 866480: push edi
        R.push((R.ebp >>> 0)); // 866481: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 866482: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 866484: call 0x5968d0
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 866489: mov dword ptr [esp + 0x48], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86648d: mov al, byte ptr [esi + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 866490: fild dword ptr [esp + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 866494: cmp al, 0x14
        if (!R.zf) { pc = 0x8664ad; continue; } // 866496: jne 0x8664ad
        pc = 0x866498; continue;
      case 0x866498:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866498: mov al, byte ptr [ebp + 0x59]
        R.fpop(); // 86649b: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86649d: fld dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8664a1: cmp al, 1
        if (R.zf) { pc = 0x8664f9; continue; } // 8664a3: je 0x8664f9
        pc = 0x8664a5; continue;
      case 0x8664a5:
        R.st[0] = R.st[0] * 1.1; // 8664a5: fmul qword ptr [0x9689c0]
        pc = 0x8664ff; continue; // 8664ab: jmp 0x8664ff
      case 0x8664ad:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8664ad: fld dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 1.25; // 8664b1: fmul qword ptr [0x968928]
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 8664b7: cmp byte ptr [esi + 0x13], 0x14
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8664bb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8664bd: fnstsw ax
        if (!R.zf) { pc = 0x8664e1; continue; } // 8664bf: jne 0x8664e1
        pc = 0x8664c1; continue;
      case 0x8664c1:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8664c1: test ah, 1
        if (R.zf) { pc = 0x866503; continue; } // 8664c4: je 0x866503
        pc = 0x8664c6; continue;
      case 0x8664c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8664c6: mov al, byte ptr [ebp + 0x59]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8664c9: fld dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8664cd: cmp al, 1
        if (!R.zf) { pc = 0x8664d9; continue; } // 8664cf: jne 0x8664d9
        pc = 0x8664d1; continue;
      case 0x8664d1:
        R.st[0] = R.st[0] * 1.1; // 8664d1: fmul qword ptr [0x9689c0]
        pc = 0x8664ff; continue; // 8664d7: jmp 0x8664ff
      case 0x8664d9:
        R.st[0] = R.st[0] * 1.05; // 8664d9: fmul qword ptr [0x9689b8]
        pc = 0x8664ff; continue; // 8664df: jmp 0x8664ff
      case 0x8664e1:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8664e1: test ah, 1
        if (R.zf) { pc = 0x866503; continue; } // 8664e4: je 0x866503
        pc = 0x8664e6; continue;
      case 0x8664e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8664e6: mov al, byte ptr [ebp + 0x59]
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8664e9: fld dword ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8664ed: cmp al, 1
        if (!R.zf) { pc = 0x8664f9; continue; } // 8664ef: jne 0x8664f9
        pc = 0x8664f1; continue;
      case 0x8664f1:
        R.st[0] = R.st[0] * 1.2; // 8664f1: fmul qword ptr [0x968978]
        pc = 0x8664ff; continue; // 8664f7: jmp 0x8664ff
      case 0x8664f9:
        R.st[0] = R.st[0] * 1.15; // 8664f9: fmul qword ptr [0x968980]
        pc = 0x8664ff; continue;
      case 0x8664ff:
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 8664ff: fstp dword ptr [esp + 0x4c]
        pc = 0x866503; continue;
      case 0x866503:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 866503: cmp byte ptr [ebx + 0x64], 1
        if (R.zf) { pc = 0x866562; continue; } // 866507: je 0x866562
        pc = 0x866509; continue;
      case 0x866509:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x8ca, 16); // 866509: cmp word ptr [ebx + 0x80], 0x8ca
        if (R.cLE) { pc = 0x86653b; continue; } // 866512: jle 0x86653b
        pc = 0x866514; continue;
      case 0x866514:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866514: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 75.0); R.fpop(); // 866518: fcomp dword ptr [0x96d750]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86651e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866520: test ah, 1
        if (R.zf) { pc = 0x86653b; continue; } // 866523: je 0x86653b
        pc = 0x866525; continue;
      case 0x866525:
        R.edi = (R.pop()) | 0; // 866525: pop edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x42960000); // 866526: mov dword ptr [esp + 0x48], 0x42960000
        R.fpush(R.f32(((R.esp + 0x48) | 0))); // 86652e: fld dword ptr [esp + 0x48]
        R.esi = (R.pop()) | 0; // 866532: pop esi
        R.ebp = (R.pop()) | 0; // 866533: pop ebp
        R.ebx = (R.pop()) | 0; // 866534: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 866535: add esp, 0x24
        return R.ret(6, true); // 866538: ret 0x18
      case 0x86653b:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 86653b: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 50.0); R.fpop(); // 86653f: fcomp dword ptr [0x969560]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866545: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866547: test ah, 1
        if (R.zf) { pc = 0x8665a9; continue; } // 86654a: je 0x8665a9
        pc = 0x86654c; continue;
      case 0x86654c:
        R.edi = (R.pop()) | 0; // 86654c: pop edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x42480000); // 86654d: mov dword ptr [esp + 0x48], 0x42480000
        R.fpush(R.f32(((R.esp + 0x48) | 0))); // 866555: fld dword ptr [esp + 0x48]
        R.esi = (R.pop()) | 0; // 866559: pop esi
        R.ebp = (R.pop()) | 0; // 86655a: pop ebp
        R.ebx = (R.pop()) | 0; // 86655b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86655c: add esp, 0x24
        return R.ret(6, true); // 86655f: ret 0x18
      case 0x866562:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x14, 8); // 866562: cmp byte ptr [esp + 0x13], 0x14
        if (!R.cL) { pc = 0x866590; continue; } // 866567: jge 0x866590
        pc = 0x866569; continue;
      case 0x866569:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866569: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 75.0); R.fpop(); // 86656d: fcomp dword ptr [0x96d750]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866573: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 866575: test ah, 1
        if (R.zf) { pc = 0x866590; continue; } // 866578: je 0x866590
        pc = 0x86657a; continue;
      case 0x86657a:
        R.edi = (R.pop()) | 0; // 86657a: pop edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x42960000); // 86657b: mov dword ptr [esp + 0x48], 0x42960000
        R.fpush(R.f32(((R.esp + 0x48) | 0))); // 866583: fld dword ptr [esp + 0x48]
        R.esi = (R.pop()) | 0; // 866587: pop esi
        R.ebp = (R.pop()) | 0; // 866588: pop ebp
        R.ebx = (R.pop()) | 0; // 866589: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86658a: add esp, 0x24
        return R.ret(6, true); // 86658d: ret 0x18
      case 0x866590:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 866590: fld dword ptr [esp + 0x4c]
        R.fcom(R.st[0], 100.0); R.fpop(); // 866594: fcomp dword ptr [0x968960]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86659a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86659c: test ah, 1
        if (R.zf) { pc = 0x8665a9; continue; } // 86659f: je 0x8665a9
        pc = 0x8665a1; continue;
      case 0x8665a1:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x42c80000); // 8665a1: mov dword ptr [esp + 0x4c], 0x42c80000
        pc = 0x8665a9; continue;
      case 0x8665a9:
        R.fpush(R.f32(((R.esp + 0x4c) | 0))); // 8665a9: fld dword ptr [esp + 0x4c]
        R.edi = (R.pop()) | 0; // 8665ad: pop edi
        R.esi = (R.pop()) | 0; // 8665ae: pop esi
        R.ebp = (R.pop()) | 0; // 8665af: pop ebp
        R.ebx = (R.pop()) | 0; // 8665b0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8665b1: add esp, 0x24
        return R.ret(6, true); // 8665b4: ret 0x18
      default: throw new Error(`f_864550: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
