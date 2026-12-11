// 0x4ca6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cb0a0=3c, 4cb250=3tc, 4cbb60=2tc, 4cbd20=3tc, 4cf5f0=2tc, 53b900=1, 540980=2, 540a50=3, 55d270=4tc, 599960=1tc, 5a0590=1tc, 5c6710=1tc, 600a50=5, 62c400=1tc, 6d26b0=8, 7757d0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ca6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ca6d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ca6d0:
        R.push((R.ebp >>> 0)); // 4ca6d0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 4ca6d1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 4ca6d3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x1dc, 32)) | 0; // 4ca6d6: sub esp, 0x1dc
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ca6dc: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4ca6df: mov dword ptr [esp + 0x18], ecx
        R.push((R.ebx >>> 0)); // 4ca6e3: push ebx
        R.push((R.esi >>> 0)); // 4ca6e4: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca6e5: mov cl, byte ptr [eax + 0x40]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4ca6e8: xor esi, esi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca6ea: test cl, cl
        R.push((R.edi >>> 0)); // 4ca6ec: push edi
        if (R.zf) { pc = 0x4cb08d; continue; } // 4ca6ed: je 0x4cb08d
        pc = 0x4ca6f3; continue;
      case 0x4ca6f3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca6f3: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca6f6: test cl, cl
        if (R.zf) { pc = 0x4cb08d; continue; } // 4ca6f8: je 0x4cb08d
        pc = 0x4ca6fe; continue;
      case 0x4ca6fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca6fe: mov cl, byte ptr [eax + 0x47]
        R.edi = (0x1) | 0; // 4ca701: mov edi, 1
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 4ca706: cmp cl, 0xff
        if (R.zf) { pc = 0x4ca728; continue; } // 4ca709: je 0x4ca728
        pc = 0x4ca70b; continue;
      case 0x4ca70b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca70b: mov dl, byte ptr [eax + 0x48]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 4ca70e: cmp cl, dl
        if (R.cLE) { pc = 0x4ca71c; continue; } // 4ca710: jle 0x4ca71c
        pc = 0x4ca712; continue;
      case 0x4ca712:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 4ca712: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 4ca716: mov dword ptr [esp + 0x34], esi
        pc = 0x4ca750; continue; // 4ca71a: jmp 0x4ca750
      case 0x4ca71c:
        if (!R.cL) { pc = 0x4ca748; continue; } // 4ca71c: jge 0x4ca748
        pc = 0x4ca71e; continue;
      case 0x4ca71e:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 4ca71e: mov dword ptr [esp + 0x30], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 4ca722: mov dword ptr [esp + 0x34], edi
        pc = 0x4ca750; continue; // 4ca726: jmp 0x4ca750
      case 0x4ca728:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca728: mov cl, byte ptr [eax + 0x43]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca72b: mov dl, byte ptr [eax + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 4ca72e: cmp cl, dl
        if (R.cLE) { pc = 0x4ca73c; continue; } // 4ca730: jle 0x4ca73c
        pc = 0x4ca732; continue;
      case 0x4ca732:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 4ca732: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 4ca736: mov dword ptr [esp + 0x34], esi
        pc = 0x4ca750; continue; // 4ca73a: jmp 0x4ca750
      case 0x4ca73c:
        if (!R.cL) { pc = 0x4ca748; continue; } // 4ca73c: jge 0x4ca748
        pc = 0x4ca73e; continue;
      case 0x4ca73e:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 4ca73e: mov dword ptr [esp + 0x30], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 4ca742: mov dword ptr [esp + 0x34], edi
        pc = 0x4ca750; continue; // 4ca746: jmp 0x4ca750
      case 0x4ca748:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 4ca748: mov dword ptr [esp + 0x34], esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 4ca74c: mov dword ptr [esp + 0x30], esi
        pc = 0x4ca750; continue;
      case 0x4ca750:
        R.esi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 4ca750: mov esi, dword ptr [eax + 0x1c]
        R.ecx = (0x32) | 0; // 4ca753: mov ecx, 0x32
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 4ca758: add esi, 0xd7
        R.edi = (((R.esp + 0x58) | 0)) | 0; // 4ca75e: lea edi, [esp + 0x58]
        R.str('rep movsd'); // 4ca762: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.esi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 4ca764: mov esi, dword ptr [eax + 0x20]
        R.ecx = (0x32) | 0; // 4ca767: mov ecx, 0x32
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 4ca76c: add esi, 0xd7
        R.edi = (((R.esp + 0x120) | 0)) | 0; // 4ca772: lea edi, [esp + 0x120]
        R.str('rep movsd'); // 4ca779: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x0); // 4ca77b: mov byte ptr [esp + 0xd], 0
        pc = 0x4ca785; continue; // 4ca780: jmp 0x4ca785
      case 0x4ca782:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ca782: mov eax, dword ptr [ebp + 8]
        pc = 0x4ca785; continue;
      case 0x4ca785:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca785: mov cl, byte ptr [esp + 0xd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca789: test cl, cl
        if (!R.zf) { pc = 0x4ca792; continue; } // 4ca78b: jne 0x4ca792
        pc = 0x4ca78d; continue;
      case 0x4ca78d:
        R.ebx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 4ca78d: mov ebx, dword ptr [eax + 0x1c]
        pc = 0x4ca795; continue; // 4ca790: jmp 0x4ca795
      case 0x4ca792:
        R.ebx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 4ca792: mov ebx, dword ptr [eax + 0x20]
        pc = 0x4ca795; continue;
      case 0x4ca795:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 4ca795: lea eax, [esp + 0x44]
        R.push(0x1); // 4ca799: push 1
        R.push((R.eax >>> 0)); // 4ca79b: push eax
        R.push((R.ebx >>> 0)); // 4ca79c: push ebx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 4ca79d: mov dword ptr [esp + 0x44], ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4ca7a1: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ca7a6: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca7a9: test eax, eax
        if (R.zf) { pc = 0x4ca7b9; continue; } // 4ca7ab: je 0x4ca7b9
        pc = 0x4ca7ad; continue;
      case 0x4ca7ad:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 4ca7ad: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca7b1: test eax, eax
        if (R.zf) { pc = 0x4cad6a; continue; } // 4ca7b3: je 0x4cad6a
        pc = 0x4ca7b9; continue;
      case 0x4ca7b9:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ca7b9: mov edx, dword ptr [ebp + 8]
        R.sub(R.m.u8(((R.edx + 0x3a) | 0) >>> 0), 0x1, 8); // 4ca7bc: cmp byte ptr [edx + 0x3a], 1
        if (!R.zf) { pc = 0x4ca885; continue; } // 4ca7c0: jne 0x4ca885
        pc = 0x4ca7c6; continue;
      case 0x4ca7c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca7c6: mov cl, byte ptr [esp + 0xd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4ca7ca: test cl, cl
        if (!R.zf) { pc = 0x4ca828; continue; } // 4ca7cc: jne 0x4ca828
        pc = 0x4ca7ce; continue;
      case 0x4ca7ce:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ca7ce: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4ca7d5: mov dword ptr [esp + 0x10], eax
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 4ca7d9: add eax, 0x5dc
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4ca7de: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ca7e2: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] * 1.25; // 4ca7e6: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ca7ec: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 4ca7f0: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 4ca7f4: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ca7f8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ca7fa: test ah, 0x41
        if (R.zf) { pc = 0x4ca805; continue; } // 4ca7fd: je 0x4ca805
        pc = 0x4ca7ff; continue;
      case 0x4ca7ff:
        R.fpop(); // 4ca7ff: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 4ca801: fld qword ptr [esp + 0x18]
        pc = 0x4ca805; continue;
      case 0x4ca805:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 4ca805: mov edx, dword ptr [edx + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ca808: movsx eax, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ca80f: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ca813: fild dword ptr [esp + 0x14]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ca817: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ca819: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ca81b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ca81d: test ah, 0x41
        if (R.zf) { pc = 0x4cad6e; continue; } // 4ca820: je 0x4cad6e
        pc = 0x4ca826; continue;
      case 0x4ca826:
        pc = 0x4ca885; continue; // 4ca826: jmp 0x4ca885
      case 0x4ca828:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 4ca828: cmp cl, 1
        if (!R.zf) { pc = 0x4ca885; continue; } // 4ca82b: jne 0x4ca885
        pc = 0x4ca82d; continue;
      case 0x4ca82d:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ca82d: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4ca834: mov dword ptr [esp + 0x10], eax
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 4ca838: add eax, 0x5dc
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4ca83d: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ca841: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] * 1.25; // 4ca845: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ca84b: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 4ca84f: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 4ca853: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ca857: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ca859: test ah, 0x41
        if (R.zf) { pc = 0x4ca864; continue; } // 4ca85c: je 0x4ca864
        pc = 0x4ca85e; continue;
      case 0x4ca85e:
        R.fpop(); // 4ca85e: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 4ca860: fld qword ptr [esp + 0x18]
        pc = 0x4ca864; continue;
      case 0x4ca864:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 4ca864: mov edx, dword ptr [edx + 0x1c]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ca867: movsx eax, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ca86e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ca872: fild dword ptr [esp + 0x14]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ca876: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ca878: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ca87a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ca87c: test ah, 0x41
        if (R.zf) { pc = 0x4cad6e; continue; } // 4ca87f: je 0x4cad6e
        pc = 0x4ca885; continue;
      case 0x4ca885:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4ca885: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 4ca88b: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4ca88c: call 0x5a0590
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ca891: mov dword ptr [esp + 0x14], eax
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 4ca895: mov byte ptr [esp + 0xe], 0
        R.eax = (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) << 24 >> 24)) | 0; // 4ca89a: movsx eax, byte ptr [esp + 0xd]
        R.ecx = ((R.eax >>> 0)) | 0; // 4ca89f: mov ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4ca8a1: mov dword ptr [esp + 0x18], eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 4ca8a5: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ca8a8: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 4ca8aa: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4ca8ad: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4ca8b0: mov ecx, dword ptr [ebp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ca8b3: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4ca8b5: lea eax, [ecx + edx*4]
        R.edi = (((R.eax + 0x190) | 0)) | 0; // 4ca8b8: lea edi, [eax + 0x190]
        R.edx = (((R.eax + 0x1c2) | 0)) | 0; // 4ca8be: lea edx, [eax + 0x1c2]
        R.eax = (R.add((R.eax >>> 0), 0x154, 32)) | 0; // 4ca8c4: add eax, 0x154
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 4ca8c9: mov dword ptr [esp + 0x3c], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 4ca8cd: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4ca8d1: mov dword ptr [esp + 0x40], eax
        pc = 0x4ca8d5; continue;
      case 0x4ca8d5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4ca8d5: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4ca8d7: cmp eax, -1
        if (R.zf) { pc = 0x4cad3b; continue; } // 4ca8da: je 0x4cad3b
        pc = 0x4ca8e0; continue;
      case 0x4ca8e0:
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), 0xffffffff, 32); // 4ca8e0: cmp dword ptr [edi + 4], -1
        if (R.zf) { pc = 0x4cad3b; continue; } // 4ca8e4: je 0x4cad3b
        pc = 0x4ca8ea; continue;
      case 0x4ca8ea:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ca8ea: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4ca8ed: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ca8f0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4ca8f3: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4ca8f8: lea esi, [eax + edx*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ca8fb: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 4ca8fd: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x4ca912; continue; } // 4ca901: je 0x4ca912
        pc = 0x4ca903; continue;
      case 0x4ca903:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ca903: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4ca905: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4ca90a: cmp ecx, eax
        if (!R.cL) { pc = 0x4cad3b; continue; } // 4ca90c: jge 0x4cad3b
        pc = 0x4ca912; continue;
      case 0x4ca912:
        R.push((R.ebx >>> 0)); // 4ca912: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4ca913: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ca918: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca91b: test eax, eax
        if (R.zf) { pc = 0x4ca926; continue; } // 4ca91d: je 0x4ca926
        pc = 0x4ca91f; continue;
      case 0x4ca91f:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4ca91f: xor esi, esi
        pc = 0x4ca9df; continue; // 4ca921: jmp 0x4ca9df
      case 0x4ca926:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4ca926: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 4ca92a: push ebx
        R.push((R.esi >>> 0)); // 4ca92b: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 4ca92c: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 4ca931: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ca933: test esi, esi
        if (R.zf) { pc = 0x4cad3b; continue; } // 4ca935: je 0x4cad3b
        pc = 0x4ca93b; continue;
      case 0x4ca93b:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4ca93b: mov ebx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4ca93e: mov eax, dword ptr [ebx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca941: test eax, eax
        if (R.zf) { pc = 0x4ca964; continue; } // 4ca943: je 0x4ca964
        pc = 0x4ca945; continue;
      case 0x4ca945:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4ca945: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 4ca94b: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4ca94c: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca951: test eax, eax
        if (!R.zf) { pc = 0x4ca9df; continue; } // 4ca953: jne 0x4ca9df
        pc = 0x4ca959; continue;
      case 0x4ca959:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ca959: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 4ca95b: mov eax, dword ptr [0x9cf684]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4ca960: cmp edx, eax
        if (R.zf) { pc = 0x4ca9df; continue; } // 4ca962: je 0x4ca9df
        pc = 0x4ca964; continue;
      case 0x4ca964:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca964: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4ca967: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 4ca969: cmp al, 6
        if (R.zf) { pc = 0x4ca9df; continue; } // 4ca96b: je 0x4ca9df
        pc = 0x4ca96d; continue;
      case 0x4ca96d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4ca96d: cmp al, 5
        if (R.zf) { pc = 0x4ca9df; continue; } // 4ca96f: je 0x4ca9df
        pc = 0x4ca971; continue;
      case 0x4ca971:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca971: mov al, byte ptr [edi + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4ca974: test al, al
        if (R.zf) { pc = 0x4ca995; continue; } // 4ca976: je 0x4ca995
        pc = 0x4ca978; continue;
      case 0x4ca978:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4ca978: mov ecx, dword ptr [esi + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ca97b: test ecx, ecx
        if (R.cLE) { pc = 0x4ca995; continue; } // 4ca97d: jle 0x4ca995
        pc = 0x4ca97f; continue;
      case 0x4ca97f:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4ca97f: and eax, 0xff
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ca984: mov ebx, dword ptr [esp + 0x14]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4ca988: imul eax, ecx
        R.push((R.eax >>> 0)); // 4ca98b: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 4ca98c: mov ecx, ebx
        R.call(0x599960, { n: 1, thisEcx: true, calleeClean: true }); // 4ca98e: call 0x599960
        pc = 0x4ca999; continue; // 4ca993: jmp 0x4ca999
      case 0x4ca995:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ca995: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4ca999; continue;
      case 0x4ca999:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca999: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4ca99c: test al, al
        if (R.zf) { pc = 0x4ca9b7; continue; } // 4ca99e: je 0x4ca9b7
        pc = 0x4ca9a0; continue;
      case 0x4ca9a0:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4ca9a0: mov ecx, dword ptr [esi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ca9a3: test ecx, ecx
        if (R.cLE) { pc = 0x4ca9b7; continue; } // 4ca9a5: jle 0x4ca9b7
        pc = 0x4ca9a7; continue;
      case 0x4ca9a7:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4ca9a7: and eax, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4ca9ac: imul eax, ecx
        R.push((R.eax >>> 0)); // 4ca9af: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 4ca9b0: mov ecx, ebx
        R.call(0x599960, { n: 1, thisEcx: true, calleeClean: true }); // 4ca9b2: call 0x599960
        pc = 0x4ca9b7; continue;
      case 0x4ca9b7:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4ca9b7: mov eax, dword ptr [esp + 0x40]
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x1, 16); // 4ca9bb: cmp word ptr [eax], 1
        if (!R.zf) { pc = 0x4ca9df; continue; } // 4ca9bf: jne 0x4ca9df
        pc = 0x4ca9c1; continue;
      case 0x4ca9c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca9c1: mov al, byte ptr [edi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4ca9c4: test al, al
        if (R.zf) { pc = 0x4ca9df; continue; } // 4ca9c6: je 0x4ca9df
        pc = 0x4ca9c8; continue;
      case 0x4ca9c8:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 4ca9c8: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ca9cb: test eax, eax
        if (R.cLE) { pc = 0x4ca9df; continue; } // 4ca9cd: jle 0x4ca9df
        pc = 0x4ca9cf; continue;
      case 0x4ca9cf:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4ca9cf: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca9d1: mov cl, byte ptr [edi + 0x27]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 4ca9d4: imul ecx, eax
        R.push((R.ecx >>> 0)); // 4ca9d7: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4ca9d8: mov ecx, ebx
        R.call(0x599960, { n: 1, thisEcx: true, calleeClean: true }); // 4ca9da: call 0x599960
        pc = 0x4ca9df; continue;
      case 0x4ca9df:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0xb, 8); // 4ca9df: cmp byte ptr [esp + 0xe], 0xb
        if (!R.cL) { pc = 0x4ca9f2; continue; } // 4ca9e4: jge 0x4ca9f2
        pc = 0x4ca9e6; continue;
      case 0x4ca9e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca9e6: mov bl, byte ptr [edi + 0x30]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 4ca9e9: cmp bl, 0xff
        if (!R.cLE) { pc = 0x4caa0f; continue; } // 4ca9ec: jg 0x4caa0f
        pc = 0x4ca9ee; continue;
      case 0x4ca9ee:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 4ca9ee: mov bl, 0x5a
        pc = 0x4caa0f; continue; // 4ca9f0: jmp 0x4caa0f
      case 0x4ca9f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ca9f2: mov al, byte ptr [edi + 0x32]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4ca9f5: cmp al, 0xff
        if (R.cLE) { pc = 0x4caa0d; continue; } // 4ca9f7: jle 0x4caa0d
        pc = 0x4ca9f9; continue;
      case 0x4ca9f9:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4ca9f9: movsx edx, al
        R.eax = (0x5a) | 0; // 4ca9fc: mov eax, 0x5a
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4caa01: sub eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caa03: test eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4caa05: setle bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 4caa08: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & (R.eax >>> 0), 32)) | 0; // 4caa09: and ebx, eax
        pc = 0x4caa0f; continue; // 4caa0b: jmp 0x4caa0f
      case 0x4caa0d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4caa0d: xor bl, bl
        pc = 0x4caa0f; continue;
      case 0x4caa0f:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0xb, 8); // 4caa0f: cmp byte ptr [esp + 0xe], 0xb
        if (R.cL) { pc = 0x4caa23; continue; } // 4caa14: jl 0x4caa23
        pc = 0x4caa16; continue;
      case 0x4caa16:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4caa16: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xff, 8); // 4caa1a: cmp byte ptr [eax], 0xff
        if (R.zf) { pc = 0x4caadb; continue; } // 4caa1d: je 0x4caadb
        pc = 0x4caa23; continue;
      case 0x4caa23:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4caa23: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 4caa27: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4caa28: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4caa2d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caa30: test eax, eax
        if (R.zf) { pc = 0x4caa92; continue; } // 4caa32: je 0x4caa92
        pc = 0x4caa34; continue;
      case 0x4caa34:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4caa34: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4caa38: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4caa3a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4caa40: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4caa43: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4caa46: sub ecx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4caa48: movsx eax, bl
        R.edi = (((R.ecx + R.edx + 0x9) | 0)) | 0; // 4caa4b: lea edi, [ecx + edx + 9]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4caa4f: lea ecx, [eax + eax*4]
        R.eax = (0xb60b60b7) | 0; // 4caa52: mov eax, 0xb60b60b7
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4caa57: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4caa59: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4caa5b: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4caa5d: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 4caa61: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 4caa64: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4caa66: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4caa69: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4caa6b: mov al, byte ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4caa6d: add al, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4caa6f: mov byte ptr [edi], al
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4caa71: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4caa73: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4caa76: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4caa79: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4caa7b: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4caa80: mov cl, byte ptr [edx + eax + 9]
        R.eax = (((R.edx + R.eax + 0x9) | 0)) | 0; // 4caa84: lea eax, [edx + eax + 9]
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 4caa88: cmp cl, 0x64
        if (R.cLE) { pc = 0x4caadb; continue; } // 4caa8b: jle 0x4caadb
        pc = 0x4caa8d; continue;
      case 0x4caa8d:
        R.m.w8(((R.eax) | 0) >>> 0, 0x64); // 4caa8d: mov byte ptr [eax], 0x64
        pc = 0x4caadb; continue; // 4caa90: jmp 0x4caadb
      case 0x4caa92:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4caa92: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4caa95: lea ecx, [eax + eax*4]
        R.eax = (0xb60b60b7) | 0; // 4caa98: mov eax, 0xb60b60b7
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4caa9d: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4caa9f: imul ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4caaa1: mov al, byte ptr [esi + 0x3d]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4caaa4: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 4caaa6: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 4caaa9: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4caaab: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4caaae: add edx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 4caab0: cmp al, 0x32
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4caab2: movsx ecx, al
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4caab5: movsx edi, dl
        if (R.cLE) { pc = 0x4cabe0; continue; } // 4caab8: jle 0x4cabe0
        pc = 0x4caabe; continue;
      case 0x4caabe:
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4caabe: add ecx, edi
        R.sub((R.ecx >>> 0), 0x64, 32); // 4caac0: cmp ecx, 0x64
        if (R.cLE) { pc = 0x4caacb; continue; } // 4caac3: jle 0x4caacb
        pc = 0x4caac5; continue;
      case 0x4caac5:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x64); // 4caac5: mov byte ptr [esi + 0x3d], 0x64
        pc = 0x4caadb; continue; // 4caac9: jmp 0x4caadb
      case 0x4caacb:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 4caacb: cmp ecx, -0x64
        if (!R.cL) { pc = 0x4caad6; continue; } // 4caace: jge 0x4caad6
        pc = 0x4caad0; continue;
      case 0x4caad0:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x9c); // 4caad0: mov byte ptr [esi + 0x3d], 0x9c
        pc = 0x4caadb; continue; // 4caad4: jmp 0x4caadb
      case 0x4caad6:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4caad6: add al, dl
        pc = 0x4caad8; continue;
      case 0x4caad8:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4caad8: mov byte ptr [esi + 0x3d], al
        pc = 0x4caadb; continue;
      case 0x4caadb:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4caadb: mov edi, dword ptr [esp + 0x38]
        R.push((R.edi >>> 0)); // 4caadf: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4caae0: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4caae5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caae8: test eax, eax
        if (!R.zf) { pc = 0x4cac66; continue; } // 4caaea: jne 0x4cac66
        pc = 0x4caaf0; continue;
      case 0x4caaf0:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4caaf0: mov eax, dword ptr [ebp + 8]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 4caaf3: cmp dword ptr [eax], 0
        if (R.cL) { pc = 0x4cab0f; continue; } // 4caaf6: jl 0x4cab0f
        pc = 0x4caaf8; continue;
      case 0x4caaf8:
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 4caaf8: mov edx, dword ptr [eax + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4caafb: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4cab01: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4cab02: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cab07: test eax, eax
        if (!R.zf) { pc = 0x4cac66; continue; } // 4cab09: jne 0x4cac66
        pc = 0x4cab0f; continue;
      case 0x4cab0f:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0xb, 8); // 4cab0f: cmp byte ptr [esp + 0xe], 0xb
        if (!R.cL) { pc = 0x4cab2c; continue; } // 4cab14: jge 0x4cab2c
        pc = 0x4cab16; continue;
      case 0x4cab16:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 4cab16: cmp bl, 0x1e
        if (!R.cLE) { pc = 0x4cab95; continue; } // 4cab19: jg 0x4cab95
        pc = 0x4cab1b; continue;
      case 0x4cab1b:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 4cab1b: mov eax, dword ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cab1f: mov cl, byte ptr [eax + 0x1f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4cab22: test cl, cl
        if (!R.zf) { pc = 0x4cab95; continue; } // 4cab24: jne 0x4cab95
        pc = 0x4cab26; continue;
      case 0x4cab26:
        R.sub(R.m.u8(((R.eax + 0x20) | 0) >>> 0), 0x46, 8); // 4cab26: cmp byte ptr [eax + 0x20], 0x46
        if (R.cL) { pc = 0x4cab95; continue; } // 4cab2a: jl 0x4cab95
        pc = 0x4cab2c; continue;
      case 0x4cab2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cab2c: mov al, byte ptr [esi + 0x44]
        R.push(0x1e); // 4cab2f: push 0x1e
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cab31: movsx ecx, bl
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 4cab34: mov dword ptr [esp + 0x30], ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cab38: mov byte ptr [esp + 0x13], al
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 4cab3c: fild dword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 4cab40: fstp qword ptr [esp + 0x54]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cab44: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cab49: movsx edx, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 4cab4e: mov dword ptr [esp + 0x30], eax
        R.push(0x1e); // 4cab52: push 0x1e
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 4cab54: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 4cab58: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 4cab5c: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.30303030303030304; // 4cab60: fmul qword ptr [0x968d70]
        R.st[0] = 45.0 - R.st[0]; // 4cab66: fsubr qword ptr [0x968d68]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4cab6c: faddp st(1)
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 4cab6e: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cab72: call 0x90cfc0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4cab77: mov dword ptr [esp + 0x34], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cab7b: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 4cab7e: fild dword ptr [esp + 0x2c]
        R.st[0] = R.f64(((R.esp + 0x48) | 0)) - R.st[0]; // 4cab82: fsubr qword ptr [esp + 0x48]
        R.fcom(R.st[0], R.f64(((R.esp + 0x50) | 0))); R.fpop(); // 4cab86: fcomp qword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cab8a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cab8c: test ah, 0x41
        if (R.zf) { pc = 0x4cac20; continue; } // 4cab8f: je 0x4cac20
        pc = 0x4cab95; continue;
      case 0x4cab95:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x0); // 4cab95: mov byte ptr [esi + 0x3e], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cab99: mov al, byte ptr [esi + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 4cab9c: cmp al, 0x64
        if (R.zf) { pc = 0x4caba5; continue; } // 4cab9e: je 0x4caba5
        pc = 0x4caba0; continue;
      case 0x4caba0:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4caba0: inc al
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4caba2: mov byte ptr [esi + 0x3f], al
        pc = 0x4caba5; continue;
      case 0x4caba5:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x5, 8); // 4caba5: cmp byte ptr [esi + 0x3f], 5
        if (R.cL) { pc = 0x4cac0e; continue; } // 4caba9: jl 0x4cac0e
        pc = 0x4cabab; continue;
      case 0x4cabab:
        R.push(0x0); // 4cabab: push 0
        R.push(0x0); // 4cabad: push 0
        R.push(0x1); // 4cabaf: push 1
        R.push(0x0); // 4cabb1: push 0
        R.push((R.edi >>> 0)); // 4cabb3: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4cabb4: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cabb9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cabbc: test eax, eax
        if (!R.zf) { pc = 0x4cac0e; continue; } // 4cabbe: jne 0x4cac0e
        pc = 0x4cabc0; continue;
      case 0x4cabc0:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cabc0: mov ebx, dword ptr [esp + 0x10]
        R.push(0x1); // 4cabc4: push 1
        R.push((R.ebx >>> 0)); // 4cabc6: push ebx
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4cabc7: call 0x540980
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 4cabcc: mov ecx, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cabd0: add esp, 8
        R.push((R.esi >>> 0)); // 4cabd3: push esi
        R.push((R.edi >>> 0)); // 4cabd4: push edi
        R.push((R.ebx >>> 0)); // 4cabd5: push ebx
        R.call(0x4cb0a0, { n: 3, thisEcx: false, calleeClean: true }); // 4cabd6: call 0x4cb0a0
        pc = 0x4cac6a; continue; // 4cabdb: jmp 0x4cac6a
      case 0x4cabe0:
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4cabe0: add ecx, edi
        R.sub((R.ecx >>> 0), 0x32, 32); // 4cabe2: cmp ecx, 0x32
        if (R.cLE) { pc = 0x4cabee; continue; } // 4cabe5: jle 0x4cabee
        pc = 0x4cabe7; continue;
      case 0x4cabe7:
        R.eax = ((R.eax & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 4cabe7: mov al, 0x32
        pc = 0x4caad8; continue; // 4cabe9: jmp 0x4caad8
      case 0x4cabee:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cabee: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 4cabf0: cmp al, 0x64
        if (R.cLE) { pc = 0x4cabfd; continue; } // 4cabf2: jle 0x4cabfd
        pc = 0x4cabf4; continue;
      case 0x4cabf4:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x64); // 4cabf4: mov byte ptr [esi + 0x3d], 0x64
        pc = 0x4caadb; continue; // 4cabf8: jmp 0x4caadb
      case 0x4cabfd:
        R.sub(((R.eax >>> 0) & 0xff), 0x9c, 8); // 4cabfd: cmp al, 0x9c
        if (!R.cL) { pc = 0x4caad8; continue; } // 4cabff: jge 0x4caad8
        pc = 0x4cac05; continue;
      case 0x4cac05:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x9c); // 4cac05: mov byte ptr [esi + 0x3d], 0x9c
        pc = 0x4caadb; continue; // 4cac09: jmp 0x4caadb
      case 0x4cac0e:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cac0e: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cac12: mov ecx, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 4cac16: push esi
        R.push((R.edi >>> 0)); // 4cac17: push edi
        R.push((R.ebx >>> 0)); // 4cac18: push ebx
        R.call(0x4cb0a0, { n: 3, thisEcx: false, calleeClean: true }); // 4cac19: call 0x4cb0a0
        pc = 0x4cac6a; continue; // 4cac1e: jmp 0x4cac6a
      case 0x4cac20:
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, 0x0); // 4cac20: mov byte ptr [esi + 0x3f], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cac24: mov al, byte ptr [esi + 0x3e]
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 4cac27: cmp al, 0x64
        if (R.zf) { pc = 0x4cac30; continue; } // 4cac29: je 0x4cac30
        pc = 0x4cac2b; continue;
      case 0x4cac2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cac2b: inc al
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cac2d: mov byte ptr [esi + 0x3e], al
        pc = 0x4cac30; continue;
      case 0x4cac30:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cac30: mov al, byte ptr [esi + 0x3d]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cac33: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffc, 32)) | 0; // 4cac36: add ecx, -4
        R.sub((R.ecx >>> 0), 0x64, 32); // 4cac39: cmp ecx, 0x64
        if (R.cLE) { pc = 0x4cac44; continue; } // 4cac3c: jle 0x4cac44
        pc = 0x4cac3e; continue;
      case 0x4cac3e:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x64); // 4cac3e: mov byte ptr [esi + 0x3d], 0x64
        pc = 0x4cac54; continue; // 4cac42: jmp 0x4cac54
      case 0x4cac44:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 4cac44: cmp ecx, -0x64
        if (!R.cL) { pc = 0x4cac4f; continue; } // 4cac47: jge 0x4cac4f
        pc = 0x4cac49; continue;
      case 0x4cac49:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x9c); // 4cac49: mov byte ptr [esi + 0x3d], 0x9c
        pc = 0x4cac54; continue; // 4cac4d: jmp 0x4cac54
      case 0x4cac4f:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cac4f: sub al, 4
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cac51: mov byte ptr [esi + 0x3d], al
        pc = 0x4cac54; continue;
      case 0x4cac54:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cac54: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cac58: mov ecx, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 4cac5c: push esi
        R.push((R.edi >>> 0)); // 4cac5d: push edi
        R.push((R.ebx >>> 0)); // 4cac5e: push ebx
        R.call(0x4cb250, { n: 3, thisEcx: true, calleeClean: true }); // 4cac5f: call 0x4cb250
        pc = 0x4cac6a; continue; // 4cac64: jmp 0x4cac6a
      case 0x4cac66:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cac66: mov ebx, dword ptr [esp + 0x10]
        pc = 0x4cac6a; continue;
      case 0x4cac6a:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cac6a: mov edi, dword ptr [esp + 0x18]
        R.eax = (((R.edi * 4) | 0)) | 0; // 4cac6e: lea eax, [edi*4]
        R.ecx = (R.m.u32(((R.esp + R.eax + 0x30) | 0) >>> 0)) | 0; // 4cac75: mov ecx, dword ptr [esp + eax + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cac79: test ecx, ecx
        if (R.zf) { pc = 0x4cacbd; continue; } // 4cac7b: je 0x4cacbd
        pc = 0x4cac7d; continue;
      case 0x4cac7d:
        R.eax = (((R.m.u8(((R.ebx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cac7d: movsx eax, byte ptr [ebx + 0x57]
        R.ecx = (0x15) | 0; // 4cac81: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cac86: sub ecx, eax
        R.push((R.ecx >>> 0)); // 4cac88: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cac89: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cac8e: add esp, 4
        R.sub((R.eax >>> 0), 0x4, 32); // 4cac91: cmp eax, 4
        if (!R.cL) { pc = 0x4cad09; continue; } // 4cac94: jge 0x4cad09
        pc = 0x4cac96; continue;
      case 0x4cac96:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cac96: test esi, esi
        if (R.zf) { pc = 0x4cad09; continue; } // 4cac98: je 0x4cad09
        pc = 0x4cac9a; continue;
      case 0x4cac9a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cac9a: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cac9d: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 4caca0: add ecx, 3
        R.sub((R.ecx >>> 0), 0x64, 32); // 4caca3: cmp ecx, 0x64
        if (R.cLE) { pc = 0x4cacae; continue; } // 4caca6: jle 0x4cacae
        pc = 0x4caca8; continue;
      case 0x4caca8:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 4caca8: mov byte ptr [esi + 0x44], 0x64
        pc = 0x4cad09; continue; // 4cacac: jmp 0x4cad09
      case 0x4cacae:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 4cacae: cmp ecx, -0x64
        if (!R.cL) { pc = 0x4cacb9; continue; } // 4cacb1: jge 0x4cacb9
        pc = 0x4cacb3; continue;
      case 0x4cacb3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 4cacb3: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x4cad09; continue; // 4cacb7: jmp 0x4cad09
      case 0x4cacb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4cacb9: add al, 3
        pc = 0x4cad06; continue; // 4cacbb: jmp 0x4cad06
      case 0x4cacbd:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 4cacbd: lea edx, [esp + 0x34]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cacc1: sub edx, eax
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 4cacc3: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x4cad09; continue; } // 4cacc6: je 0x4cad09
        pc = 0x4cacc8; continue;
      case 0x4cacc8:
        R.eax = (((R.m.u8(((R.ebx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cacc8: movsx eax, byte ptr [ebx + 0x57]
        R.ecx = (0x15) | 0; // 4caccc: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cacd1: sub ecx, eax
        R.push((R.ecx >>> 0)); // 4cacd3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cacd4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cacd9: add esp, 4
        R.sub((R.eax >>> 0), 0x4, 32); // 4cacdc: cmp eax, 4
        if (!R.cL) { pc = 0x4cad09; continue; } // 4cacdf: jge 0x4cad09
        pc = 0x4cace1; continue;
      case 0x4cace1:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cace1: test esi, esi
        if (R.zf) { pc = 0x4cad09; continue; } // 4cace3: je 0x4cad09
        pc = 0x4cace5; continue;
      case 0x4cace5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cace5: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cace8: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffd, 32)) | 0; // 4caceb: add ecx, -3
        R.sub((R.ecx >>> 0), 0x64, 32); // 4cacee: cmp ecx, 0x64
        if (R.cLE) { pc = 0x4cacf9; continue; } // 4cacf1: jle 0x4cacf9
        pc = 0x4cacf3; continue;
      case 0x4cacf3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 4cacf3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x4cad09; continue; // 4cacf7: jmp 0x4cad09
      case 0x4cacf9:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 4cacf9: cmp ecx, -0x64
        if (!R.cL) { pc = 0x4cad04; continue; } // 4cacfc: jge 0x4cad04
        pc = 0x4cacfe; continue;
      case 0x4cacfe:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 4cacfe: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x4cad09; continue; // 4cad02: jmp 0x4cad09
      case 0x4cad04:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4cad04: sub al, 3
        pc = 0x4cad06; continue;
      case 0x4cad06:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cad06: mov byte ptr [esi + 0x44], al
        pc = 0x4cad09; continue;
      case 0x4cad09:
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 4cad09: lea edx, [edi + edi*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cad0c: xor al, al
        R.ecx = (((R.edi + R.edx * 8) | 0)) | 0; // 4cad0e: lea ecx, [edi + edx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4cad11: shl ecx, 1
        pc = 0x4cad13; continue;
      case 0x4cad13:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cad13: movsx edx, al
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cad16: add edx, ecx
        R.sub(R.m.u32(((R.esp + R.edx * 4 + 0x58) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cad18: cmp dword ptr [esp + edx*4 + 0x58], ebx
        if (R.zf) { pc = 0x4cad26; continue; } // 4cad1c: je 0x4cad26
        pc = 0x4cad1e; continue;
      case 0x4cad1e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cad1e: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 4cad20: cmp al, 0x32
        if (R.cL) { pc = 0x4cad13; continue; } // 4cad22: jl 0x4cad13
        pc = 0x4cad24; continue;
      case 0x4cad24:
        pc = 0x4cad33; continue; // 4cad24: jmp 0x4cad33
      case 0x4cad26:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cad26: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cad29: add eax, ecx
        R.m.w32(((R.esp + R.eax * 4 + 0x58) | 0) >>> 0, 0x0); // 4cad2b: mov dword ptr [esp + eax*4 + 0x58], 0
        pc = 0x4cad33; continue;
      case 0x4cad33:
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4cad33: mov ebx, dword ptr [esp + 0x38]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 4cad37: mov edi, dword ptr [esp + 0x3c]
        pc = 0x4cad3b; continue;
      case 0x4cad3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cad3b: mov al, byte ptr [esp + 0xe]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4cad3f: mov ecx, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4cad43: mov esi, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cad47: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 4cad49: add ecx, 2
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 4cad4c: add esi, 0x49
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 4cad4f: add edi, 0x49
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 4cad52: cmp al, 0x14
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cad54: mov byte ptr [esp + 0xe], al
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 4cad58: mov dword ptr [esp + 0x40], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 4cad5c: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 4cad60: mov dword ptr [esp + 0x3c], edi
        if (R.cL) { pc = 0x4ca8d5; continue; } // 4cad64: jl 0x4ca8d5
        pc = 0x4cad6a; continue;
      case 0x4cad6a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cad6a: mov cl, byte ptr [esp + 0xd]
        pc = 0x4cad6e; continue;
      case 0x4cad6e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cad6e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 4cad70: cmp cl, 2
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cad73: mov byte ptr [esp + 0xd], cl
        if (R.cL) { pc = 0x4ca782; continue; } // 4cad77: jl 0x4ca782
        pc = 0x4cad7d; continue;
      case 0x4cad7d:
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x0); // 4cad7d: mov byte ptr [esp + 0xd], 0
        pc = 0x4cad82; continue;
      case 0x4cad82:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cad82: mov al, byte ptr [esp + 0xd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cad86: test al, al
        if (!R.zf) { pc = 0x4cad92; continue; } // 4cad88: jne 0x4cad92
        pc = 0x4cad8a; continue;
      case 0x4cad8a:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cad8a: mov esi, dword ptr [ebp + 8]
        R.ebx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4cad8d: mov ebx, dword ptr [esi + 0x1c]
        pc = 0x4cad9a; continue; // 4cad90: jmp 0x4cad9a
      case 0x4cad92:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cad92: mov ecx, dword ptr [ebp + 8]
        R.esi = ((R.ecx >>> 0)) | 0; // 4cad95: mov esi, ecx
        R.ebx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 4cad97: mov ebx, dword ptr [ecx + 0x20]
        pc = 0x4cad9a; continue;
      case 0x4cad9a:
        R.push(0x1); // 4cad9a: push 1
        R.push(0x0); // 4cad9c: push 0
        R.push((R.ebx >>> 0)); // 4cad9e: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cad9f: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cada4: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 4cada7: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 4cada9: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8)) & 0xff) << 0)) | 0; // 4cadab: and al, 6
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 4cadad: add al, 8
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cadaf: mov byte ptr [esp + 0xf], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cadb3: mov al, byte ptr [esi + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cadb6: cmp al, 1
        if (!R.zf) { pc = 0x4cae7d; continue; } // 4cadb8: jne 0x4cae7d
        pc = 0x4cadbe; continue;
      case 0x4cadbe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cadbe: mov cl, byte ptr [esp + 0xd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4cadc2: test cl, cl
        if (!R.zf) { pc = 0x4cae20; continue; } // 4cadc4: jne 0x4cae20
        pc = 0x4cadc6; continue;
      case 0x4cadc6:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cadc6: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cadcd: mov dword ptr [esp + 0x10], eax
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 4cadd1: add eax, 0x5dc
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4cadd6: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4cadda: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] * 1.25; // 4cadde: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4cade4: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 4cade8: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 4cadec: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cadf0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cadf2: test ah, 0x41
        if (R.zf) { pc = 0x4cadfd; continue; } // 4cadf5: je 0x4cadfd
        pc = 0x4cadf7; continue;
      case 0x4cadf7:
        R.fpop(); // 4cadf7: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 4cadf9: fld qword ptr [esp + 0x18]
        pc = 0x4cadfd; continue;
      case 0x4cadfd:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 4cadfd: mov edx, dword ptr [esi + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cae00: movsx eax, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4cae07: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4cae0b: fild dword ptr [esp + 0x18]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4cae0f: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4cae11: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cae13: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cae15: test ah, 0x41
        if (R.zf) { pc = 0x4cb07e; continue; } // 4cae18: je 0x4cb07e
        pc = 0x4cae1e; continue;
      case 0x4cae1e:
        pc = 0x4cae7d; continue; // 4cae1e: jmp 0x4cae7d
      case 0x4cae20:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 4cae20: cmp cl, 1
        if (!R.zf) { pc = 0x4cae7d; continue; } // 4cae23: jne 0x4cae7d
        pc = 0x4cae25; continue;
      case 0x4cae25:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cae25: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cae2c: mov dword ptr [esp + 0x10], eax
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 4cae30: add eax, 0x5dc
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4cae35: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4cae39: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] * 1.25; // 4cae3d: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4cae43: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 4cae47: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 4cae4b: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cae4f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cae51: test ah, 0x41
        if (R.zf) { pc = 0x4cae5c; continue; } // 4cae54: je 0x4cae5c
        pc = 0x4cae56; continue;
      case 0x4cae56:
        R.fpop(); // 4cae56: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 4cae58: fld qword ptr [esp + 0x18]
        pc = 0x4cae5c; continue;
      case 0x4cae5c:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4cae5c: mov edx, dword ptr [esi + 0x1c]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cae5f: movsx eax, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4cae66: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4cae6a: fild dword ptr [esp + 0x18]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4cae6e: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4cae70: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cae72: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cae74: test ah, 0x41
        if (R.zf) { pc = 0x4cb07e; continue; } // 4cae77: je 0x4cb07e
        pc = 0x4cae7d; continue;
      case 0x4cae7d:
        R.eax = (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cae7d: movsx eax, byte ptr [esp + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 4cae82: mov dword ptr [esp + 0x14], 0x32
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4cae8a: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 4cae8d: lea edx, [eax + ecx*8]
        R.eax = (((R.esp + R.edx * 8 + 0x58) | 0)) | 0; // 4cae90: lea eax, [esp + edx*8 + 0x58]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 4cae94: mov dword ptr [esp + 0x28], eax
        pc = 0x4cae98; continue;
      case 0x4cae98:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4cae98: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cae9c: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cae9e: test esi, esi
        if (R.zf) { pc = 0x4cb060; continue; } // 4caea0: je 0x4cb060
        pc = 0x4caea6; continue;
      case 0x4caea6:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4caea6: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4caeac: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4caeae: cmp eax, edx
        if (!R.cL) { pc = 0x4cb060; continue; } // 4caeb0: jge 0x4cb060
        pc = 0x4caeb6; continue;
      case 0x4caeb6:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4caeb6: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caeb9: test eax, eax
        if (R.zf) { pc = 0x4cb060; continue; } // 4caebb: je 0x4cb060
        pc = 0x4caec1; continue;
      case 0x4caec1:
        R.push((R.ebx >>> 0)); // 4caec1: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4caec2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4caec7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caeca: test eax, eax
        if (!R.zf) { pc = 0x4cb060; continue; } // 4caecc: jne 0x4cb060
        pc = 0x4caed2; continue;
      case 0x4caed2:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4caed2: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 4caed6: push ebx
        R.push((R.esi >>> 0)); // 4caed7: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 4caed8: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 4caedd: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4caedf: test edi, edi
        if (R.zf) { pc = 0x4cb060; continue; } // 4caee1: je 0x4cb060
        pc = 0x4caee7; continue;
      case 0x4caee7:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4caee7: mov eax, dword ptr [ebp + 8]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 4caeea: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x4caf0d; continue; } // 4caeed: je 0x4caf0d
        pc = 0x4caeef; continue;
      case 0x4caeef:
        R.ecx = ((R.eax >>> 0)) | 0; // 4caeef: mov ecx, eax
        R.push(0x0); // 4caef1: push 0
        R.push(0x1); // 4caef3: push 1
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 4caef5: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 4caef8: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 4caefe: push edx
        R.push((R.esi >>> 0)); // 4caeff: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 4caf00: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caf05: test eax, eax
        if (!R.zf) { pc = 0x4cb060; continue; } // 4caf07: jne 0x4cb060
        pc = 0x4caf0d; continue;
      case 0x4caf0d:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 4caf0d: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 4caf13: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 4caf14: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4caf19: test al, al
        if (!R.zf) { pc = 0x4cb060; continue; } // 4caf1b: jne 0x4cb060
        pc = 0x4caf21; continue;
      case 0x4caf21:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 4caf21: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 4caf27: push 0
        R.push(0x0); // 4caf29: push 0
        R.push((R.ebx >>> 0)); // 4caf2b: push ebx
        R.push(0xae2c90); // 4caf2c: push 0xae2c90
        R.push((R.esi >>> 0)); // 4caf31: push esi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 4caf32: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caf37: test eax, eax
        if (!R.zf) { pc = 0x4cb060; continue; } // 4caf39: jne 0x4cb060
        pc = 0x4caf3f; continue;
      case 0x4caf3f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4caf3f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4caf41: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4caf47: cmp eax, ecx
        if (!R.cL) { pc = 0x4caf77; continue; } // 4caf49: jge 0x4caf77
        pc = 0x4caf4b; continue;
      case 0x4caf4b:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4caf4b: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4caf51: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4caf54: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4caf57: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4caf59: mov eax, dword ptr [ecx + edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caf5d: test eax, eax
        if (R.cL) { pc = 0x4caf77; continue; } // 4caf5f: jl 0x4caf77
        pc = 0x4caf61; continue;
      case 0x4caf61:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4caf61: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4caf65: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4caf68: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4caf6b: add eax, dword ptr [ecx]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4caf6d: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x4cb060; continue; } // 4caf71: jne 0x4cb060
        pc = 0x4caf77; continue;
      case 0x4caf77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4caf77: mov al, byte ptr [esp + 0xd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4caf7b: test al, al
        if (!R.zf) { pc = 0x4caf87; continue; } // 4caf7d: jne 0x4caf87
        pc = 0x4caf7f; continue;
      case 0x4caf7f:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4caf7f: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 4caf82: mov ecx, dword ptr [edx + 0x20]
        pc = 0x4caf8d; continue; // 4caf85: jmp 0x4caf8d
      case 0x4caf87:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4caf87: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 4caf8a: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x4caf8d; continue;
      case 0x4caf8d:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4caf8d: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 4caf93: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 4caf96: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4caf9c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4caf9e: test ah, 0x40
        if (!R.zf) { pc = 0x4cafab; continue; } // 4cafa1: jne 0x4cafab
        pc = 0x4cafa3; continue;
      case 0x4cafa3:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 4cafa3: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 4cafa6: fdiv qword ptr [edx + 0x18]
        pc = 0x4cafb1; continue; // 4cafa9: jmp 0x4cafb1
      case 0x4cafab:
        R.fpush(6.8); // 4cafab: fld qword ptr [0x968998]
        pc = 0x4cafb1; continue;
      case 0x4cafb1:
        R.st[0] = R.st[0] - 0.05; // 4cafb1: fsub qword ptr [0x967888]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cafb7: mov edx, dword ptr [ebp + 8]
        R.push(0x0); // 4cafba: push 0
        R.push(0x0); // 4cafbc: push 0
        R.push((R.ecx >>> 0)); // 4cafbe: push ecx
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 4cafbf: fstp dword ptr [esp]
        R.push((R.edx >>> 0)); // 4cafc2: push edx
        R.push((R.ecx >>> 0)); // 4cafc3: push ecx
        R.push((R.ebx >>> 0)); // 4cafc4: push ebx
        R.push((R.esi >>> 0)); // 4cafc5: push esi
        R.push(0x0); // 4cafc6: push 0
        R.call(0x6d26b0, { n: 8, thisEcx: false, calleeClean: false }); // 4cafc8: call 0x6d26b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cafcd: mov al, byte ptr [edi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4cafd0: add esp, 0x20
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 4cafd3: cmp al, 0x64
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, 0x0); // 4cafd5: mov byte ptr [edi + 0x3f], 0
        if (R.zf) { pc = 0x4cafe0; continue; } // 4cafd9: je 0x4cafe0
        pc = 0x4cafdb; continue;
      case 0x4cafdb:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cafdb: inc al
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cafdd: mov byte ptr [edi + 0x3e], al
        pc = 0x4cafe0; continue;
      case 0x4cafe0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cafe0: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cafe4: mov cl, byte ptr [edi + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4cafe7: cmp cl, al
        if (R.cL) { pc = 0x4cb030; continue; } // 4cafe9: jl 0x4cb030
        pc = 0x4cafeb; continue;
      case 0x4cafeb:
        R.push(0x0); // 4cafeb: push 0
        R.push(0x0); // 4cafed: push 0
        R.push(0x1); // 4cafef: push 1
        R.push(0x0); // 4caff1: push 0
        R.push((R.ebx >>> 0)); // 4caff3: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4caff4: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4caff9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4caffc: test eax, eax
        if (!R.zf) { pc = 0x4cb030; continue; } // 4caffe: jne 0x4cb030
        pc = 0x4cb000; continue;
      case 0x4cb000:
        R.push(0x1); // 4cb000: push 1
        R.push((R.eax >>> 0)); // 4cb002: push eax
        R.push((R.ebx >>> 0)); // 4cb003: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cb004: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cb009: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb00c: test eax, eax
        if (!R.zf) { pc = 0x4cb030; continue; } // 4cb00e: jne 0x4cb030
        pc = 0x4cb010; continue;
      case 0x4cb010:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cb010: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 4cb014: push ebx
        R.push((R.esi >>> 0)); // 4cb015: push esi
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cb016: call 0x4cbb60
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cb01b: cmp al, 2
        if (R.zf) { pc = 0x4cb023; continue; } // 4cb01d: je 0x4cb023
        pc = 0x4cb01f; continue;
      case 0x4cb01f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 4cb01f: cmp al, 4
        if (!R.zf) { pc = 0x4cb030; continue; } // 4cb021: jne 0x4cb030
        pc = 0x4cb023; continue;
      case 0x4cb023:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cb023: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 4cb027: push 0
        R.push((R.ebx >>> 0)); // 4cb029: push ebx
        R.push((R.esi >>> 0)); // 4cb02a: push esi
        R.call(0x4cbd20, { n: 3, thisEcx: true, calleeClean: true }); // 4cb02b: call 0x4cbd20
        pc = 0x4cb030; continue;
      case 0x4cb030:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb030: mov al, byte ptr [edi + 0x3d]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb033: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff8, 32)) | 0; // 4cb036: add ecx, -8
        R.sub((R.ecx >>> 0), 0x64, 32); // 4cb039: cmp ecx, 0x64
        if (R.cLE) { pc = 0x4cb044; continue; } // 4cb03c: jle 0x4cb044
        pc = 0x4cb03e; continue;
      case 0x4cb03e:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x64); // 4cb03e: mov byte ptr [edi + 0x3d], 0x64
        pc = 0x4cb054; continue; // 4cb042: jmp 0x4cb054
      case 0x4cb044:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 4cb044: cmp ecx, -0x64
        if (!R.cL) { pc = 0x4cb04f; continue; } // 4cb047: jge 0x4cb04f
        pc = 0x4cb049; continue;
      case 0x4cb049:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x9c); // 4cb049: mov byte ptr [edi + 0x3d], 0x9c
        pc = 0x4cb054; continue; // 4cb04d: jmp 0x4cb054
      case 0x4cb04f:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 4cb04f: sub al, 8
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cb051: mov byte ptr [edi + 0x3d], al
        pc = 0x4cb054; continue;
      case 0x4cb054:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cb054: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 4cb058: push edi
        R.push((R.ebx >>> 0)); // 4cb059: push ebx
        R.push((R.esi >>> 0)); // 4cb05a: push esi
        R.call(0x4cb250, { n: 3, thisEcx: true, calleeClean: true }); // 4cb05b: call 0x4cb250
        pc = 0x4cb060; continue;
      case 0x4cb060:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4cb060: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cb064: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4cb068: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cb06b: dec eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 4cb06c: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cb070: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x4cae98; continue; } // 4cb074: jne 0x4cae98
        pc = 0x4cb07a; continue;
      case 0x4cb07a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb07a: mov cl, byte ptr [esp + 0xd]
        pc = 0x4cb07e; continue;
      case 0x4cb07e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cb07e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 4cb080: cmp cl, 2
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cb083: mov byte ptr [esp + 0xd], cl
        if (R.cL) { pc = 0x4cad82; continue; } // 4cb087: jl 0x4cad82
        pc = 0x4cb08d; continue;
      case 0x4cb08d:
        R.edi = (R.pop()) | 0; // 4cb08d: pop edi
        R.esi = (R.pop()) | 0; // 4cb08e: pop esi
        R.ebx = (R.pop()) | 0; // 4cb08f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4cb090: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4cb092: pop ebp
        return R.ret(2); // 4cb093: ret 8
      default: throw new Error(`f_4ca6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
