// 0x548810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 54cdb0=2tc, 7c1e30=4tcf, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_548810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x548810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x548810:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 548810: sub esp, 8
        R.push((R.ebx >>> 0)); // 548813: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 548814: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 548818: push ebp
        R.push((R.esi >>> 0)); // 548819: push esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 54881a: test ebx, ebx
        R.push((R.edi >>> 0)); // 54881c: push edi
        if (R.zf) { pc = 0x548d94; continue; } // 54881d: je 0x548d94
        pc = 0x548823; continue;
      case 0x548823:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548823: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548827: test eax, eax
        if (R.zf) { pc = 0x548d94; continue; } // 548829: je 0x548d94
        pc = 0x54882f; continue;
      case 0x54882f:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 54882f: mov esi, dword ptr [esp + 0x24]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 548833: test esi, esi
        if (R.zf) { pc = 0x548d94; continue; } // 548835: je 0x548d94
        pc = 0x54883b; continue;
      case 0x54883b:
        R.eax = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54883b: mov eax, dword ptr [0xb74350]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548840: test eax, eax
        if (R.zf) { pc = 0x548d94; continue; } // 548842: je 0x548d94
        pc = 0x548848; continue;
      case 0x548848:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548848: mov eax, dword ptr [ebx]
        R.ecx = (0x6) | 0; // 54884a: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 54884f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548850: idiv ecx
        R.eax = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 548852: movsx eax, byte ptr [ebx + 0x59]
        R.ecx = (((R.edx + 0x6) | 0)) | 0; // 548856: lea ecx, [edx + 6]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 548859: cmp eax, ecx
        if (R.cL) { pc = 0x548d94; continue; } // 54885b: jl 0x548d94
        pc = 0x548861; continue;
      case 0x548861:
        R.eax = (((R.m.u8(((R.ebx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 548861: movsx eax, byte ptr [ebx + 0x57]
        R.ecx = (0xf) | 0; // 548865: mov ecx, 0xf
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54886a: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 54886c: cmp eax, ecx
        if (!R.cLE) { pc = 0x548d94; continue; } // 54886e: jg 0x548d94
        pc = 0x548874; continue;
      case 0x548874:
        R.edx = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 548874: mov edx, dword ptr [ebx + 0x42]
        R.eax = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 548877: mov eax, dword ptr [ebx + 0x3e]
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 54887a: mov edi, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 54887c: push edx
        R.push((R.eax >>> 0)); // 54887d: push eax
        R.ecx = (0xae2c90) | 0; // 54887e: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 548883: call 0x54cdb0
        R.ecx = ((R.eax >>> 0)) | 0; // 548888: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 54888a: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 54888c: cdq 
        R.ebp = (0x1c) | 0; // 54888d: mov ebp, 0x1c
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548892: idiv ebp
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 548894: add edx, 0xe
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 548897: cmp ecx, edx
        if (R.cL) { pc = 0x548d94; continue; } // 548899: jl 0x548d94
        pc = 0x54889f; continue;
      case 0x54889f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54889f: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5488a2: test eax, eax
        if (R.zf) { pc = 0x548d94; continue; } // 5488a4: je 0x548d94
        pc = 0x5488aa; continue;
      case 0x5488aa:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5488aa: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5488ac: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5488b2: cmp eax, ecx
        if (!R.cL) { pc = 0x548d94; continue; } // 5488b4: jge 0x548d94
        pc = 0x5488ba; continue;
      case 0x5488ba:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5488ba: cmp esi, ebx
        if (R.zf) { pc = 0x548d94; continue; } // 5488bc: je 0x548d94
        pc = 0x5488c2; continue;
      case 0x5488c2:
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5488c2: add eax, edi
        R.ecx = (0x3) | 0; // 5488c4: mov ecx, 3
        R.edx = R.eax < 0 ? -1 : 0; // 5488c9: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5488ca: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5488cc: test edx, edx
        if (R.zf) { pc = 0x548d94; continue; } // 5488ce: je 0x548d94
        pc = 0x5488d4; continue;
      case 0x5488d4:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 5488d4: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5488d7: test eax, eax
        if (R.zf) { pc = 0x5488f6; continue; } // 5488d9: je 0x5488f6
        pc = 0x5488db; continue;
      case 0x5488db:
        R.sub(R.m.u32(((R.eax + 0x28) | 0) >>> 0), (R.esi >>> 0), 32); // 5488db: cmp dword ptr [eax + 0x28], esi
        if (R.zf) { pc = 0x548d94; continue; } // 5488de: je 0x548d94
        pc = 0x5488e4; continue;
      case 0x5488e4:
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.esi >>> 0), 32); // 5488e4: cmp dword ptr [eax + 0x2c], esi
        if (R.zf) { pc = 0x548d94; continue; } // 5488e7: je 0x548d94
        pc = 0x5488ed; continue;
      case 0x5488ed:
        R.sub(R.m.u32(((R.eax + 0x30) | 0) >>> 0), (R.esi >>> 0), 32); // 5488ed: cmp dword ptr [eax + 0x30], esi
        if (R.zf) { pc = 0x548d94; continue; } // 5488f0: je 0x548d94
        pc = 0x5488f6; continue;
      case 0x5488f6:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5488f6: mov ebp, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5488fa: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 548900: push ebp
        R.push((R.esi >>> 0)); // 548901: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 548902: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 548907: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 548909: test edi, edi
        if (R.zf) { pc = 0x548d94; continue; } // 54890b: je 0x548d94
        pc = 0x548911; continue;
      case 0x548911:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548911: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 548914: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 548918: cmp ax, 0x109a
        if (R.cLE) { pc = 0x548d94; continue; } // 54891c: jle 0x548d94
        pc = 0x548922; continue;
      case 0x548922:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 548922: movsx ecx, word ptr [ebp + 0x80]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 548929: movsx edx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x2ee, 32)) | 0; // 54892c: sub ecx, 0x2ee
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 548932: cmp edx, ecx
        if (R.cLE) { pc = 0x548d94; continue; } // 548934: jle 0x548d94
        pc = 0x54893a; continue;
      case 0x54893a:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 54893a: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 548940: push 0
        R.push((R.esi >>> 0)); // 548942: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 548943: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548948: test eax, eax
        if (!R.zf) { pc = 0x548d94; continue; } // 54894a: jne 0x548d94
        pc = 0x548950; continue;
      case 0x548950:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548950: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 548953: cmp word ptr [eax + 5], 0x64
        if (R.cLE) { pc = 0x548d94; continue; } // 548958: jle 0x548d94
        pc = 0x54895e; continue;
      case 0x54895e:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54895e: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 548964: push 0x40d00000
        R.push(0x11); // 548969: push 0x11
        R.push(0x6); // 54896b: push 6
        R.push((R.eax >>> 0)); // 54896d: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54896e: call 0x7c1e30
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548973: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548976: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 54897c: fstp dword ptr [esp + 0x24]
        R.push(0x40d00000); // 548980: push 0x40d00000
        R.push(0x1); // 548985: push 1
        R.push(0x6); // 548987: push 6
        R.push((R.eax >>> 0)); // 548989: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54898a: call 0x7c1e30
        R.fcom(R.st[0], 5.0); R.fpop(); // 54898f: fcomp dword ptr [0x968990]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548995: mov ecx, dword ptr [esi + 0x61]
        R.ebp = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 548998: movsx ebp, word ptr [ecx + 0xb]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 54899c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 54899e: test ah, 0x41
        if (!R.zf) { pc = 0x548a1d; continue; } // 5489a1: jne 0x548a1d
        pc = 0x5489a3; continue;
      case 0x5489a3:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5489a3: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 5489a9: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5489ac: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5489b2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5489b4: test ah, 0x40
        if (!R.zf) { pc = 0x5489c1; continue; } // 5489b7: jne 0x5489c1
        pc = 0x5489b9; continue;
      case 0x5489b9:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 5489b9: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 5489bc: fdiv qword ptr [edx + 0x18]
        pc = 0x5489c7; continue; // 5489bf: jmp 0x5489c7
      case 0x5489c1:
        R.fpush(6.8); // 5489c1: fld qword ptr [0x968998]
        pc = 0x5489c7; continue;
      case 0x5489c7:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 5489c7: fld dword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5489cb: fxch st(1)
        R.st[0] = R.st[0] + 0.2; // 5489cd: fadd qword ptr [0x968918]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5489d3: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5489d5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5489d7: test ah, 1
        if (R.zf) { pc = 0x5489e4; continue; } // 5489da: je 0x5489e4
        pc = 0x5489dc; continue;
      case 0x5489dc:
        R.ebp = (R.add((R.ebp >>> 0), 0x1f4, 32)) | 0; // 5489dc: add ebp, 0x1f4
        pc = 0x548a1d; continue; // 5489e2: jmp 0x548a1d
      case 0x5489e4:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 5489e4: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5489e7: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5489ed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5489ef: test ah, 0x40
        if (!R.zf) { pc = 0x5489fc; continue; } // 5489f2: jne 0x5489fc
        pc = 0x5489f4; continue;
      case 0x5489f4:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 5489f4: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 5489f7: fdiv qword ptr [edx + 0x18]
        pc = 0x548a02; continue; // 5489fa: jmp 0x548a02
      case 0x5489fc:
        R.fpush(6.8); // 5489fc: fld qword ptr [0x968998]
        pc = 0x548a02; continue;
      case 0x548a02:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 548a02: fld dword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 548a06: fxch st(1)
        R.st[0] = R.st[0] + 0.1; // 548a08: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 548a0e: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548a10: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 548a12: test ah, 1
        if (R.zf) { pc = 0x548a1d; continue; } // 548a15: je 0x548a1d
        pc = 0x548a17; continue;
      case 0x548a17:
        R.ebp = (R.add((R.ebp >>> 0), 0xfa, 32)) | 0; // 548a17: add ebp, 0xfa
        pc = 0x548a1d; continue;
      case 0x548a1d:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 548a1d: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548a20: test eax, eax
        if (R.zf) { pc = 0x548a39; continue; } // 548a22: je 0x548a39
        pc = 0x548a24; continue;
      case 0x548a24:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 548a24: cmp dword ptr [eax + 0x1c], esi
        if (R.zf) { pc = 0x548a33; continue; } // 548a27: je 0x548a33
        pc = 0x548a29; continue;
      case 0x548a29:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 548a29: cmp dword ptr [eax + 0x20], esi
        if (R.zf) { pc = 0x548a33; continue; } // 548a2c: je 0x548a33
        pc = 0x548a2e; continue;
      case 0x548a2e:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 548a2e: cmp dword ptr [eax + 0x24], esi
        if (!R.zf) { pc = 0x548a39; continue; } // 548a31: jne 0x548a39
        pc = 0x548a33; continue;
      case 0x548a33:
        R.ebp = (R.add((R.ebp >>> 0), 0x4e2, 32)) | 0; // 548a33: add ebp, 0x4e2
        pc = 0x548a39; continue;
      case 0x548a39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548a39: mov cl, byte ptr [ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 548a3c: cmp cl, 0x14
        if (!R.zf) { pc = 0x548a46; continue; } // 548a3f: jne 0x548a46
        pc = 0x548a41; continue;
      case 0x548a41:
        R.ebp = (R.add((R.ebp >>> 0), 0x4b, 32)) | 0; // 548a41: add ebp, 0x4b
        pc = 0x548a4e; continue; // 548a44: jmp 0x548a4e
      case 0x548a46:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 548a46: cmp cl, 0xf
        if (R.cLE) { pc = 0x548a4e; continue; } // 548a49: jle 0x548a4e
        pc = 0x548a4b; continue;
      case 0x548a4b:
        R.ebp = (R.add((R.ebp >>> 0), 0x32, 32)) | 0; // 548a4b: add ebp, 0x32
        pc = 0x548a4e; continue;
      case 0x548a4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548a4e: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 548a51: cmp al, 0xf
        if (R.cLE) { pc = 0x548a5d; continue; } // 548a53: jle 0x548a5d
        pc = 0x548a55; continue;
      case 0x548a55:
        R.ebp = (R.add((R.ebp >>> 0), 0xfa, 32)) | 0; // 548a55: add ebp, 0xfa
        pc = 0x548a64; continue; // 548a5b: jmp 0x548a64
      case 0x548a5d:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 548a5d: cmp al, 6
        if (!R.cL) { pc = 0x548a64; continue; } // 548a5f: jge 0x548a64
        pc = 0x548a61; continue;
      case 0x548a61:
        R.ebp = (R.sub((R.ebp >>> 0), 0x64, 32)) | 0; // 548a61: sub ebp, 0x64
        pc = 0x548a64; continue;
      case 0x548a64:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548a64: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 548a66: mov edx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 548a68: add eax, edx
        R.ecx = (0x1f4) | 0; // 548a6a: mov ecx, 0x1f4
        R.edx = R.eax < 0 ? -1 : 0; // 548a6f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548a70: idiv ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 548a72: add ebp, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548a74: mov dl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 548a77: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 548a7a: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548a7d: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 548a7e: mov dword ptr [esp + 0x1c], ebp
        if (R.zf) { pc = 0x548a9a; continue; } // 548a82: je 0x548a9a
        pc = 0x548a84; continue;
      case 0x548a84:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548a84: dec eax
        if (R.zf) { pc = 0x548a92; continue; } // 548a85: je 0x548a92
        pc = 0x548a87; continue;
      case 0x548a87:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548a87: dec eax
        if (!R.zf) { pc = 0x548aa4; continue; } // 548a88: jne 0x548aa4
        pc = 0x548a8a; continue;
      case 0x548a8a:
        R.ebp = (R.add((R.ebp >>> 0), 0x96, 32)) | 0; // 548a8a: add ebp, 0x96
        pc = 0x548aa0; continue; // 548a90: jmp 0x548aa0
      case 0x548a92:
        R.ebp = (R.add((R.ebp >>> 0), 0x12c, 32)) | 0; // 548a92: add ebp, 0x12c
        pc = 0x548aa0; continue; // 548a98: jmp 0x548aa0
      case 0x548a9a:
        R.ebp = (R.add((R.ebp >>> 0), 0x2ee, 32)) | 0; // 548a9a: add ebp, 0x2ee
        pc = 0x548aa0; continue;
      case 0x548aa0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 548aa0: mov dword ptr [esp + 0x1c], ebp
        pc = 0x548aa4; continue;
      case 0x548aa4:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548aa4: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ebx + 0x1a) | 0) >>> 0)) | 0; // 548aa8: mov eax, dword ptr [ebx + 0x1a]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 548aab: cmp eax, dword ptr [ecx + 0x53]
        if (R.zf) { pc = 0x548af4; continue; } // 548aae: je 0x548af4
        pc = 0x548ab0; continue;
      case 0x548ab0:
        R.sub(R.m.u32(((R.esi + 0x1a) | 0) >>> 0), (R.eax >>> 0), 32); // 548ab0: cmp dword ptr [esi + 0x1a], eax
        if (!R.zf) { pc = 0x548af4; continue; } // 548ab3: jne 0x548af4
        pc = 0x548ab5; continue;
      case 0x548ab5:
        R.logic(R.m.u32(((R.edi + 0x45) | 0) >>> 0) & 0x20020, 32); // 548ab5: test dword ptr [edi + 0x45], 0x20020
        if (R.zf) { pc = 0x548ac6; continue; } // 548abc: je 0x548ac6
        pc = 0x548abe; continue;
      case 0x548abe:
        R.ebp = (R.add((R.ebp >>> 0), 0x6d6, 32)) | 0; // 548abe: add ebp, 0x6d6
        pc = 0x548af0; continue; // 548ac4: jmp 0x548af0
      case 0x548ac6:
        R.edx = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 548ac6: mov edx, dword ptr [ebx + 0x42]
        R.eax = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 548ac9: mov eax, dword ptr [ebx + 0x3e]
        R.push((R.edx >>> 0)); // 548acc: push edx
        R.push((R.eax >>> 0)); // 548acd: push eax
        R.ecx = (0xae2c90) | 0; // 548ace: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 548ad3: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x15e, 32); // 548ad8: cmp eax, 0x15e
        if (!R.cL) { pc = 0x548aed; continue; } // 548add: jge 0x548aed
        pc = 0x548adf; continue;
      case 0x548adf:
        R.sub(R.m.u8(((R.ebx + 0x18) | 0) >>> 0), 0x18, 8); // 548adf: cmp byte ptr [ebx + 0x18], 0x18
        if (!R.cL) { pc = 0x548aed; continue; } // 548ae3: jge 0x548aed
        pc = 0x548ae5; continue;
      case 0x548ae5:
        R.ebp = (R.add((R.ebp >>> 0), 0xfa, 32)) | 0; // 548ae5: add ebp, 0xfa
        pc = 0x548af0; continue; // 548aeb: jmp 0x548af0
      case 0x548aed:
        R.ebp = (R.add((R.ebp >>> 0), 0x7d, 32)) | 0; // 548aed: add ebp, 0x7d
        pc = 0x548af0; continue;
      case 0x548af0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 548af0: mov dword ptr [esp + 0x1c], ebp
        pc = 0x548af4; continue;
      case 0x548af4:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548af4: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 548af8: mov dword ptr [esp + 0x14], 0
        R.ecx = (R.add((R.ecx >>> 0), 0xd7, 32)) | 0; // 548b00: add ecx, 0xd7
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 548b06: mov dword ptr [esp + 0x10], ecx
        pc = 0x548b0a; continue;
      case 0x548b0a:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 548b0a: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 548b0e: mov esi, dword ptr [edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 548b10: test esi, esi
        if (R.zf) { pc = 0x548d6d; continue; } // 548b12: je 0x548d6d
        pc = 0x548b18; continue;
      case 0x548b18:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548b18: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548b1b: test eax, eax
        if (R.zf) { pc = 0x548d6d; continue; } // 548b1d: je 0x548d6d
        pc = 0x548b23; continue;
      case 0x548b23:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 548b23: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 548b25: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 548b2b: cmp eax, ecx
        if (!R.cL) { pc = 0x548d6d; continue; } // 548b2d: jge 0x548d6d
        pc = 0x548b33; continue;
      case 0x548b33:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 548b33: cmp esi, ebx
        if (R.zf) { pc = 0x548d6d; continue; } // 548b35: je 0x548d6d
        pc = 0x548b3b; continue;
      case 0x548b3b:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548b3b: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 548b3d: add eax, ecx
        R.ecx = (0x3) | 0; // 548b3f: mov ecx, 3
        R.edx = R.eax < 0 ? -1 : 0; // 548b44: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548b45: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 548b47: test edx, edx
        if (R.zf) { pc = 0x548d6d; continue; } // 548b49: je 0x548d6d
        pc = 0x548b4f; continue;
      case 0x548b4f:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 548b4f: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548b52: test eax, eax
        if (R.zf) { pc = 0x548b71; continue; } // 548b54: je 0x548b71
        pc = 0x548b56; continue;
      case 0x548b56:
        R.sub(R.m.u32(((R.eax + 0x28) | 0) >>> 0), (R.esi >>> 0), 32); // 548b56: cmp dword ptr [eax + 0x28], esi
        if (R.zf) { pc = 0x548d6d; continue; } // 548b59: je 0x548d6d
        pc = 0x548b5f; continue;
      case 0x548b5f:
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.esi >>> 0), 32); // 548b5f: cmp dword ptr [eax + 0x2c], esi
        if (R.zf) { pc = 0x548d6d; continue; } // 548b62: je 0x548d6d
        pc = 0x548b68; continue;
      case 0x548b68:
        R.sub(R.m.u32(((R.eax + 0x30) | 0) >>> 0), (R.esi >>> 0), 32); // 548b68: cmp dword ptr [eax + 0x30], esi
        if (R.zf) { pc = 0x548d6d; continue; } // 548b6b: je 0x548d6d
        pc = 0x548b71; continue;
      case 0x548b71:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548b71: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 548b75: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 548b7b: push edx
        R.push((R.esi >>> 0)); // 548b7c: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 548b7d: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 548b82: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 548b84: test ebp, ebp
        if (R.zf) { pc = 0x548d6d; continue; } // 548b86: je 0x548d6d
        pc = 0x548b8c; continue;
      case 0x548b8c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548b8c: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 548b8f: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 548b93: cmp ax, 0x109a
        if (R.cLE) { pc = 0x548d6d; continue; } // 548b97: jle 0x548d6d
        pc = 0x548b9d; continue;
      case 0x548b9d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548b9d: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 548ba1: movsx eax, ax
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 548ba4: movsx edx, word ptr [ecx + 0x80]
        R.edx = (R.sub((R.edx >>> 0), 0x2ee, 32)) | 0; // 548bab: sub edx, 0x2ee
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 548bb1: cmp eax, edx
        if (R.cLE) { pc = 0x548d6d; continue; } // 548bb3: jle 0x548d6d
        pc = 0x548bb9; continue;
      case 0x548bb9:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 548bb9: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 548bbf: push 0
        R.push((R.esi >>> 0)); // 548bc1: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 548bc2: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548bc7: test eax, eax
        if (!R.zf) { pc = 0x548d6d; continue; } // 548bc9: jne 0x548d6d
        pc = 0x548bcf; continue;
      case 0x548bcf:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548bcf: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 548bd2: cmp word ptr [eax + 5], 0x64
        if (R.cLE) { pc = 0x548d6d; continue; } // 548bd7: jle 0x548d6d
        pc = 0x548bdd; continue;
      case 0x548bdd:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548bdd: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 548be3: push 0x40d00000
        R.push(0x11); // 548be8: push 0x11
        R.push(0x6); // 548bea: push 6
        R.push((R.eax >>> 0)); // 548bec: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 548bed: call 0x7c1e30
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548bf2: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 548bf5: push 0x40d00000
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 548bfa: fstp dword ptr [esp + 0x28]
        R.push(0x1); // 548bfe: push 1
        R.push(0x6); // 548c00: push 6
        R.push((R.ecx >>> 0)); // 548c02: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548c03: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 548c09: call 0x7c1e30
        R.fcom(R.st[0], 5.0); R.fpop(); // 548c0e: fcomp dword ptr [0x968990]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 548c14: mov ecx, dword ptr [esi + 0x61]
        R.edi = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 548c17: movsx edi, word ptr [ecx + 0xb]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548c1b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 548c1d: test ah, 0x41
        if (!R.zf) { pc = 0x548c9c; continue; } // 548c20: jne 0x548c9c
        pc = 0x548c22; continue;
      case 0x548c22:
        R.edx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 548c22: mov edx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 548c28: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 548c2b: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548c31: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 548c33: test ah, 0x40
        if (!R.zf) { pc = 0x548c40; continue; } // 548c36: jne 0x548c40
        pc = 0x548c38; continue;
      case 0x548c38:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 548c38: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 548c3b: fdiv qword ptr [edx + 0x18]
        pc = 0x548c46; continue; // 548c3e: jmp 0x548c46
      case 0x548c40:
        R.fpush(6.8); // 548c40: fld qword ptr [0x968998]
        pc = 0x548c46; continue;
      case 0x548c46:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 548c46: fld dword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 548c4a: fxch st(1)
        R.st[0] = R.st[0] + 0.2; // 548c4c: fadd qword ptr [0x968918]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 548c52: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548c54: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 548c56: test ah, 1
        if (R.zf) { pc = 0x548c63; continue; } // 548c59: je 0x548c63
        pc = 0x548c5b; continue;
      case 0x548c5b:
        R.edi = (R.add((R.edi >>> 0), 0x1f4, 32)) | 0; // 548c5b: add edi, 0x1f4
        pc = 0x548c9c; continue; // 548c61: jmp 0x548c9c
      case 0x548c63:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 548c63: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 548c66: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548c6c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 548c6e: test ah, 0x40
        if (!R.zf) { pc = 0x548c7b; continue; } // 548c71: jne 0x548c7b
        pc = 0x548c73; continue;
      case 0x548c73:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 548c73: fld qword ptr [edx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edx + 0x18) | 0)); // 548c76: fdiv qword ptr [edx + 0x18]
        pc = 0x548c81; continue; // 548c79: jmp 0x548c81
      case 0x548c7b:
        R.fpush(6.8); // 548c7b: fld qword ptr [0x968998]
        pc = 0x548c81; continue;
      case 0x548c81:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 548c81: fld dword ptr [esp + 0x24]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 548c85: fxch st(1)
        R.st[0] = R.st[0] + 0.1; // 548c87: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 548c8d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 548c8f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 548c91: test ah, 1
        if (R.zf) { pc = 0x548c9c; continue; } // 548c94: je 0x548c9c
        pc = 0x548c96; continue;
      case 0x548c96:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 548c96: add edi, 0xfa
        pc = 0x548c9c; continue;
      case 0x548c9c:
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 548c9c: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548c9f: test eax, eax
        if (R.zf) { pc = 0x548cb8; continue; } // 548ca1: je 0x548cb8
        pc = 0x548ca3; continue;
      case 0x548ca3:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 548ca3: cmp dword ptr [eax + 0x1c], esi
        if (R.zf) { pc = 0x548cb2; continue; } // 548ca6: je 0x548cb2
        pc = 0x548ca8; continue;
      case 0x548ca8:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 548ca8: cmp dword ptr [eax + 0x20], esi
        if (R.zf) { pc = 0x548cb2; continue; } // 548cab: je 0x548cb2
        pc = 0x548cad; continue;
      case 0x548cad:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 548cad: cmp dword ptr [eax + 0x24], esi
        if (!R.zf) { pc = 0x548cb8; continue; } // 548cb0: jne 0x548cb8
        pc = 0x548cb2; continue;
      case 0x548cb2:
        R.edi = (R.add((R.edi >>> 0), 0x4e2, 32)) | 0; // 548cb2: add edi, 0x4e2
        pc = 0x548cb8; continue;
      case 0x548cb8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548cb8: mov cl, byte ptr [ecx + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 548cbb: cmp cl, 0x14
        if (!R.zf) { pc = 0x548cc5; continue; } // 548cbe: jne 0x548cc5
        pc = 0x548cc0; continue;
      case 0x548cc0:
        R.edi = (R.add((R.edi >>> 0), 0x4b, 32)) | 0; // 548cc0: add edi, 0x4b
        pc = 0x548ccd; continue; // 548cc3: jmp 0x548ccd
      case 0x548cc5:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 548cc5: cmp cl, 0xf
        if (R.cLE) { pc = 0x548ccd; continue; } // 548cc8: jle 0x548ccd
        pc = 0x548cca; continue;
      case 0x548cca:
        R.edi = (R.add((R.edi >>> 0), 0x32, 32)) | 0; // 548cca: add edi, 0x32
        pc = 0x548ccd; continue;
      case 0x548ccd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548ccd: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 548cd0: cmp al, 0xf
        if (R.cLE) { pc = 0x548cdc; continue; } // 548cd2: jle 0x548cdc
        pc = 0x548cd4; continue;
      case 0x548cd4:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 548cd4: add edi, 0xfa
        pc = 0x548ce3; continue; // 548cda: jmp 0x548ce3
      case 0x548cdc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 548cdc: cmp al, 6
        if (!R.cL) { pc = 0x548ce3; continue; } // 548cde: jge 0x548ce3
        pc = 0x548ce0; continue;
      case 0x548ce0:
        R.edi = (R.sub((R.edi >>> 0), 0x64, 32)) | 0; // 548ce0: sub edi, 0x64
        pc = 0x548ce3; continue;
      case 0x548ce3:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 548ce3: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 548ce5: mov edx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 548ce7: add eax, edx
        R.ecx = (0x1f4) | 0; // 548ce9: mov ecx, 0x1f4
        R.edx = R.eax < 0 ? -1 : 0; // 548cee: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 548cef: idiv ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 548cf1: add edi, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548cf3: mov dl, byte ptr [ebp + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 548cf6: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 548cf9: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548cfc: dec eax
        if (R.zf) { pc = 0x548d15; continue; } // 548cfd: je 0x548d15
        pc = 0x548cff; continue;
      case 0x548cff:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548cff: dec eax
        if (R.zf) { pc = 0x548d0d; continue; } // 548d00: je 0x548d0d
        pc = 0x548d02; continue;
      case 0x548d02:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 548d02: dec eax
        if (!R.zf) { pc = 0x548d1b; continue; } // 548d03: jne 0x548d1b
        pc = 0x548d05; continue;
      case 0x548d05:
        R.edi = (R.add((R.edi >>> 0), 0x96, 32)) | 0; // 548d05: add edi, 0x96
        pc = 0x548d1b; continue; // 548d0b: jmp 0x548d1b
      case 0x548d0d:
        R.edi = (R.add((R.edi >>> 0), 0x12c, 32)) | 0; // 548d0d: add edi, 0x12c
        pc = 0x548d1b; continue; // 548d13: jmp 0x548d1b
      case 0x548d15:
        R.edi = (R.add((R.edi >>> 0), 0x2ee, 32)) | 0; // 548d15: add edi, 0x2ee
        pc = 0x548d1b; continue;
      case 0x548d1b:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 548d1b: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ebx + 0x1a) | 0) >>> 0)) | 0; // 548d1f: mov eax, dword ptr [ebx + 0x1a]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 548d22: cmp eax, dword ptr [ecx + 0x53]
        if (R.zf) { pc = 0x548d67; continue; } // 548d25: je 0x548d67
        pc = 0x548d27; continue;
      case 0x548d27:
        R.sub(R.m.u32(((R.esi + 0x1a) | 0) >>> 0), (R.eax >>> 0), 32); // 548d27: cmp dword ptr [esi + 0x1a], eax
        if (!R.zf) { pc = 0x548d67; continue; } // 548d2a: jne 0x548d67
        pc = 0x548d2c; continue;
      case 0x548d2c:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x20020, 32); // 548d2c: test dword ptr [ebp + 0x45], 0x20020
        if (R.zf) { pc = 0x548d3d; continue; } // 548d33: je 0x548d3d
        pc = 0x548d35; continue;
      case 0x548d35:
        R.edi = (R.add((R.edi >>> 0), 0x6d6, 32)) | 0; // 548d35: add edi, 0x6d6
        pc = 0x548d67; continue; // 548d3b: jmp 0x548d67
      case 0x548d3d:
        R.edx = (R.m.u32(((R.ebx + 0x42) | 0) >>> 0)) | 0; // 548d3d: mov edx, dword ptr [ebx + 0x42]
        R.eax = (R.m.u32(((R.ebx + 0x3e) | 0) >>> 0)) | 0; // 548d40: mov eax, dword ptr [ebx + 0x3e]
        R.push((R.edx >>> 0)); // 548d43: push edx
        R.push((R.eax >>> 0)); // 548d44: push eax
        R.ecx = (0xae2c90) | 0; // 548d45: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 548d4a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x15e, 32); // 548d4f: cmp eax, 0x15e
        if (!R.cL) { pc = 0x548d64; continue; } // 548d54: jge 0x548d64
        pc = 0x548d56; continue;
      case 0x548d56:
        R.sub(R.m.u8(((R.ebx + 0x18) | 0) >>> 0), 0x18, 8); // 548d56: cmp byte ptr [ebx + 0x18], 0x18
        if (!R.cL) { pc = 0x548d64; continue; } // 548d5a: jge 0x548d64
        pc = 0x548d5c; continue;
      case 0x548d5c:
        R.edi = (R.add((R.edi >>> 0), 0xfa, 32)) | 0; // 548d5c: add edi, 0xfa
        pc = 0x548d67; continue; // 548d62: jmp 0x548d67
      case 0x548d64:
        R.edi = (R.add((R.edi >>> 0), 0x7d, 32)) | 0; // 548d64: add edi, 0x7d
        pc = 0x548d67; continue;
      case 0x548d67:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 548d67: cmp edi, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x548d94; continue; } // 548d6b: jg 0x548d94
        pc = 0x548d6d; continue;
      case 0x548d6d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 548d6d: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 548d71: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 548d75: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 548d76: add edx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 548d79: cmp eax, 0x32
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 548d7c: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 548d80: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x548b0a; continue; } // 548d84: jl 0x548b0a
        pc = 0x548d8a; continue;
      case 0x548d8a:
        R.edi = (R.pop()) | 0; // 548d8a: pop edi
        R.esi = (R.pop()) | 0; // 548d8b: pop esi
        R.ebp = (R.pop()) | 0; // 548d8c: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 548d8d: mov al, 1
        R.ebx = (R.pop()) | 0; // 548d8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 548d90: add esp, 8
        return R.ret(0); // 548d93: ret 
      case 0x548d94:
        R.edi = (R.pop()) | 0; // 548d94: pop edi
        R.esi = (R.pop()) | 0; // 548d95: pop esi
        R.ebp = (R.pop()) | 0; // 548d96: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 548d97: xor al, al
        R.ebx = (R.pop()) | 0; // 548d99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 548d9a: add esp, 8
        return R.ret(0); // 548d9d: ret 
      default: throw new Error(`f_548810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
