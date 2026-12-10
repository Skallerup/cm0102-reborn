// 0x539490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53a8b0=4, 53a980=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_539490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x539490;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x539490:
        R.esp = (R.sub((R.esp >>> 0), 0x26c, 32)) | 0; // 539490: sub esp, 0x26c
        R.push((R.esi >>> 0)); // 539496: push esi
        R.esi = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 539497: mov esi, dword ptr [esp + 0x274]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53949e: test esi, esi
        if (R.zf) { pc = 0x539745; continue; } // 5394a0: je 0x539745
        pc = 0x5394a6; continue;
      case 0x5394a6:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5394a6: mov edx, dword ptr [esi + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5394a9: test edx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5394ab: mov dword ptr [esp + 0x18], edx
        if (R.zf) { pc = 0x539745; continue; } // 5394af: je 0x539745
        pc = 0x5394b5; continue;
      case 0x5394b5:
        R.eax = (((R.esp + 0x22) | 0)) | 0; // 5394b5: lea eax, [esp + 0x22]
        R.ecx = (0x3f) | 0; // 5394b9: mov ecx, 0x3f
        pc = 0x5394be; continue;
      case 0x5394be:
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, 0xff81); // 5394be: mov word ptr [eax - 2], 0xff81
        R.m.w8(((R.eax) | 0) >>> 0, 0x81); // 5394c4: mov byte ptr [eax], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5394c7: add eax, 3
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5394ca: dec ecx
        if (!R.zf) { pc = 0x5394be; continue; } // 5394cb: jne 0x5394be
        pc = 0x5394cd; continue;
      case 0x5394cd:
        R.push((R.ebx >>> 0)); // 5394cd: push ebx
        R.push((R.ebp >>> 0)); // 5394ce: push ebp
        R.eax = (((R.esp + 0xe) | 0)) | 0; // 5394cf: lea eax, [esp + 0xe]
        R.push((R.edi >>> 0)); // 5394d3: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5394d4: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 5394d8: push eax
        R.push((R.ecx >>> 0)); // 5394d9: push ecx
        R.push((R.esi >>> 0)); // 5394da: push esi
        R.push((R.edx >>> 0)); // 5394db: push edx
        R.call(0x53a8b0, { n: 4, thisEcx: false, calleeClean: false }); // 5394dc: call 0x53a8b0
        R.eax = (((R.m.u8(((R.esp + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 5394e1: movsx eax, byte ptr [esp + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5394e6: add esp, 0x10
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5394e9: mov byte ptr [esp + 0x13], 0
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 5394ee: lea edx, [esp + eax + 0x2c]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 5394f2: lea eax, [edx + eax*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5394f5: mov dword ptr [esp + 0x20], eax
        pc = 0x5394f9; continue;
      case 0x5394f9:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5394f9: mov ecx, dword ptr [esp + 0x20]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5394fd: xor esi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5394ff: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 539503: mov dword ptr [esp + 0x18], esi
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 539507: mov bp, word ptr [ecx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x28); // 53950a: mov dword ptr [esp + 0x14], 0x28
        pc = 0x539512; continue;
      case 0x539512:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539512: mov cl, byte ptr [esp + 0x12]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 539516: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539518: xor bl, bl
        R.sub(((R.ebp >>> 0) & 0xffff), 0xff81, 16); // 53951a: cmp bp, -0x7f
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xff); // 53951e: mov byte ptr [esp + 0x11], 0xff
        if (R.zf) { pc = 0x53959e; continue; } // 539523: je 0x53959e
        pc = 0x539525; continue;
      case 0x539525:
        R.eax = ((R.ebp >>> 0)) | 0; // 539525: mov eax, ebp
        pc = 0x539527; continue;
      case 0x539527:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 539527: movsx esi, ax
        R.eax = ((R.esi >>> 0)) | 0; // 53952a: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 53952c: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 53952d: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 53952f: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 539531: mov edx, eax
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 539533: movsx eax, word ptr [esp + 0x14]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 539538: cmp edx, eax
        if (!R.cLE) { pc = 0x539550; continue; } // 53953a: jg 0x539550
        pc = 0x53953c; continue;
      case 0x53953c:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53953c: movsx eax, cl
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 53953f: add edi, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539541: inc bl
        R.m.w32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0, 0x1); // 539543: mov dword ptr [esp + eax*4 + 0xec], 1
        pc = 0x539582; continue; // 53954e: jmp 0x539582
      case 0x539550:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539550: movsx edx, cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 539553: cmp cl, 0x13
        R.m.w32(((R.esp + R.edx * 4 + 0xec) | 0) >>> 0, 0x0); // 539556: mov dword ptr [esp + edx*4 + 0xec], 0
        if (!R.zf) { pc = 0x539582; continue; } // 539561: jne 0x539582
        pc = 0x539563; continue;
      case 0x539563:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539563: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 539567: cmp al, 0xff
        if (R.zf) { pc = 0x53957d; continue; } // 539569: je 0x53957d
        pc = 0x53956b; continue;
      case 0x53956b:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x65) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53956b: mov si, word ptr [esp + 0x65]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539570: movsx eax, al
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 539573: lea edx, [esp + eax + 0x2c]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 16); // 539577: cmp si, word ptr [edx + eax*2]
        if (R.cLE) { pc = 0x539582; continue; } // 53957b: jle 0x539582
        pc = 0x53957d; continue;
      case 0x53957d:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x13); // 53957d: mov byte ptr [esp + 0x11], 0x13
        pc = 0x539582; continue;
      case 0x539582:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539582: inc cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539584: movsx eax, cl
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 539587: lea edx, [esp + eax + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53958b: mov ax, word ptr [edx + eax*2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xff81, 16); // 53958f: cmp ax, 0xff81
        if (!R.zf) { pc = 0x539527; continue; } // 539593: jne 0x539527
        pc = 0x539595; continue;
      case 0x539595:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 539595: mov esi, dword ptr [esp + 0x1c]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 539599: cmp bl, 6
        if (!R.cL) { pc = 0x5395b2; continue; } // 53959c: jge 0x5395b2
        pc = 0x53959e; continue;
      case 0x53959e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53959e: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 5395a2: add ecx, 0xa
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 5395a5: cmp bl, 6
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5395a8: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x539512; continue; } // 5395ac: jl 0x539512
        pc = 0x5395b2; continue;
      case 0x5395b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5395b2: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5395b6: cmp al, 0xff
        if (R.cLE) { pc = 0x5395c8; continue; } // 5395b8: jle 0x5395c8
        pc = 0x5395ba; continue;
      case 0x5395ba:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5395ba: movsx eax, al
        R.m.w32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0, 0x1); // 5395bd: mov dword ptr [esp + eax*4 + 0xec], 1
        pc = 0x5395c8; continue;
      case 0x5395c8:
        R.eax = ((R.edi >>> 0)) | 0; // 5395c8: mov eax, edi
        R.edi = (0xfffffffb) | 0; // 5395ca: mov edi, 0xfffffffb
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5395cf: movsx ecx, bl
        R.edx = R.eax < 0 ? -1 : 0; // 5395d2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5395d3: idiv ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5395d5: mov bl, byte ptr [esp + 0x12]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5395d9: sub edi, eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0xff81, 16); // 5395db: cmp bp, -0x7f
        if (R.zf) { pc = 0x5396c3; continue; } // 5395df: je 0x5396c3
        pc = 0x5395e5; continue;
      case 0x5395e5:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x11) | 0) >>> 0), 8); // 5395e5: cmp bl, byte ptr [esp + 0x11]
        if (R.zf) { pc = 0x5396af; continue; } // 5395e9: je 0x5396af
        pc = 0x5395ef; continue;
      case 0x5395ef:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5395ef: movsx eax, bl
        R.sub(R.m.u32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0), 0x1, 32); // 5395f2: cmp dword ptr [esp + eax*4 + 0xec], 1
        if (!R.zf) { pc = 0x539633; continue; } // 5395fa: jne 0x539633
        pc = 0x5395fc; continue;
      case 0x5395fc:
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 5395fc: lea edx, [esp + eax + 0x2c]
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 539600: add word ptr [edx + eax*2], di
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 539604: lea ecx, [edx + eax*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 539607: mov dx, word ptr [edx + eax*2]
        R.sub(((R.edx >>> 0) & 0xffff), 0xff83, 16); // 53960b: cmp dx, -0x7d
        if (!R.cL) { pc = 0x53961b; continue; } // 53960f: jge 0x53961b
        pc = 0x539611; continue;
      case 0x539611:
        R.edx = (0xffffff83) | 0; // 539611: mov edx, 0xffffff83
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 539616: mov word ptr [ecx], dx
        pc = 0x539664; continue; // 539619: jmp 0x539664
      case 0x53961b:
        R.sub(((R.edx >>> 0) & 0xffff), 0x7d, 16); // 53961b: cmp dx, 0x7d
        if (R.cLE) { pc = 0x53962b; continue; } // 53961f: jle 0x53962b
        pc = 0x539621; continue;
      case 0x539621:
        R.edx = (0x7d) | 0; // 539621: mov edx, 0x7d
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 539626: mov word ptr [ecx], dx
        pc = 0x539664; continue; // 539629: jmp 0x539664
      case 0x53962b:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53962b: movsx edx, dx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53962e: mov word ptr [ecx], dx
        pc = 0x539664; continue; // 539631: jmp 0x539664
      case 0x539633:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539633: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 539637: test cl, cl
        if (!R.zf) { pc = 0x539659; continue; } // 539639: jne 0x539659
        pc = 0x53963b; continue;
      case 0x53963b:
        R.ecx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 53963b: lea ecx, [esp + eax + 0x2c]
        R.sub(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 0x0, 16); // 53963f: cmp word ptr [ecx + eax*2], 0
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 539644: lea ecx, [ecx + eax*2]
        if (R.cLE) { pc = 0x539659; continue; } // 539647: jle 0x539659
        pc = 0x539649; continue;
      case 0x539649:
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 539649: movsx edx, word ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 53964c: mov ecx, dword ptr [esp + 0x18]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 539650: inc esi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 539651: add ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 539653: mov dword ptr [esp + 0x18], ecx
        pc = 0x539664; continue; // 539657: jmp 0x539664
      case 0x539659:
        R.m.w32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0, 0x1); // 539659: mov dword ptr [esp + eax*4 + 0xec], 1
        pc = 0x539664; continue;
      case 0x539664:
        R.ecx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 539664: mov ecx, dword ptr [esp + 0x280]
        R.sub(R.m.u8(((R.ecx + 0x3d) | 0) >>> 0), 0xa, 8); // 53966b: cmp byte ptr [ecx + 0x3d], 0xa
        if (R.zf) { pc = 0x539677; continue; } // 53966f: je 0x539677
        pc = 0x539671; continue;
      case 0x539671:
        R.sub(R.m.u8(((R.ecx + 0x28) | 0) >>> 0), 0xa, 8); // 539671: cmp byte ptr [ecx + 0x28], 0xa
        if (!R.zf) { pc = 0x5396af; continue; } // 539675: jne 0x5396af
        pc = 0x539677; continue;
      case 0x539677:
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 539677: cmp bl, 0x13
        if (R.zf) { pc = 0x539699; continue; } // 53967a: je 0x539699
        pc = 0x53967c; continue;
      case 0x53967c:
        R.ecx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 53967c: lea ecx, [esp + eax + 0x2c]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 539680: lea ecx, [ecx + eax*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 539683: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffb0, 16); // 539686: cmp ax, 0xffb0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53968a: movsx eax, ax
        if (R.cL) { pc = 0x539694; continue; } // 53968d: jl 0x539694
        pc = 0x53968f; continue;
      case 0x53968f:
        R.eax = (0xffffffb0) | 0; // 53968f: mov eax, 0xffffffb0
        pc = 0x539694; continue;
      case 0x539694:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 539694: mov word ptr [ecx], ax
        pc = 0x5396af; continue; // 539697: jmp 0x5396af
      case 0x539699:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x65) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 539699: mov ax, word ptr [esp + 0x65]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 53969e: test ax, ax
        if (R.cLE) { pc = 0x5396a8; continue; } // 5396a1: jle 0x5396a8
        pc = 0x5396a3; continue;
      case 0x5396a3:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5396a3: movsx eax, ax
        pc = 0x5396aa; continue; // 5396a6: jmp 0x5396aa
      case 0x5396a8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5396a8: xor eax, eax
        pc = 0x5396aa; continue;
      case 0x5396aa:
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5396aa: mov word ptr [esp + 0x65], ax
        pc = 0x5396af; continue;
      case 0x5396af:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5396af: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5396b1: movsx eax, bl
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 5396b4: lea edx, [esp + eax + 0x2c]
        R.sub(R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 0xff81, 16); // 5396b8: cmp word ptr [edx + eax*2], -0x7f
        if (!R.zf) { pc = 0x5395e5; continue; } // 5396bd: jne 0x5395e5
        pc = 0x5396c3; continue;
      case 0x5396c3:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5396c3: mov eax, dword ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5396c7: mov bl, byte ptr [esp + 0x12]
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0xff81, 16); // 5396cb: cmp word ptr [eax], -0x7f
        if (R.zf) { pc = 0x539716; continue; } // 5396cf: je 0x539716
        pc = 0x5396d1; continue;
      case 0x5396d1:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5396d1: test esi, esi
        if (R.zf) { pc = 0x539716; continue; } // 5396d3: je 0x539716
        pc = 0x5396d5; continue;
      case 0x5396d5:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5396d5: mov edx, dword ptr [esp + 0x18]
        R.sub((R.edx >>> 0), 0x1c, 32); // 5396d9: cmp edx, 0x1c
        if (R.cLE) { pc = 0x539716; continue; } // 5396dc: jle 0x539716
        pc = 0x5396de; continue;
      case 0x5396de:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5396de: movsx eax, bl
        R.sub(R.m.u32(((R.esp + R.eax * 4 + 0xec) | 0) >>> 0), 0x1, 32); // 5396e1: cmp dword ptr [esp + eax*4 + 0xec], 1
        if (R.zf) { pc = 0x539706; continue; } // 5396e9: je 0x539706
        pc = 0x5396eb; continue;
      case 0x5396eb:
        R.ecx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 5396eb: lea ecx, [esp + eax + 0x2c]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5396ef: lea ecx, [ecx + eax*2]
        R.eax = (((R.edx + -0x1c) | 0)) | 0; // 5396f2: lea eax, [edx - 0x1c]
        R.edx = R.eax < 0 ? -1 : 0; // 5396f5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5396f6: idiv esi
        R.m.w16(((R.ecx) | 0) >>> 0, R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5396f8: sub word ptr [ecx], ax
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 5396fb: cmp word ptr [ecx], 0
        if (!R.cL) { pc = 0x539706; continue; } // 5396ff: jge 0x539706
        pc = 0x539701; continue;
      case 0x539701:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 539701: mov word ptr [ecx], 0
        pc = 0x539706; continue;
      case 0x539706:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539706: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539708: movsx eax, bl
        R.edx = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 53970b: lea edx, [esp + eax + 0x2c]
        R.sub(R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 0xff81, 16); // 53970f: cmp word ptr [edx + eax*2], -0x7f
        if (!R.zf) { pc = 0x5396d1; continue; } // 539714: jne 0x5396d1
        pc = 0x539716; continue;
      case 0x539716:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539716: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53971a: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 53971c: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53971e: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x5394f9; continue; } // 539722: jl 0x5394f9
        pc = 0x539728; continue;
      case 0x539728:
        R.ecx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 539728: mov ecx, dword ptr [esp + 0x280]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 53972f: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 539733: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 539737: push eax
        R.push((R.ecx >>> 0)); // 539738: push ecx
        R.push((R.edx >>> 0)); // 539739: push edx
        R.call(0x53a980, { n: 3, thisEcx: false, calleeClean: false }); // 53973a: call 0x53a980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53973f: add esp, 0xc
        R.edi = (R.pop()) | 0; // 539742: pop edi
        R.ebp = (R.pop()) | 0; // 539743: pop ebp
        R.ebx = (R.pop()) | 0; // 539744: pop ebx
        pc = 0x539745; continue;
      case 0x539745:
        R.esi = (R.pop()) | 0; // 539745: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 539746: add esp, 0x26c
        return R.ret(0); // 53974c: ret 
      default: throw new Error(`f_539490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
