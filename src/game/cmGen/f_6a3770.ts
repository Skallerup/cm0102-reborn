// 0x6a3770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 53b900=1, 5409b0=1, 54cdb0=2tc, 5986b0=0t, 598800=5tc, 5a0590=1tc, 5a5930=1tc, 68d0d0=2tc, 6a44a0=3c, 6a4a20=2c, 7751e0=1tc, 905c60=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a3770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a3770;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a3770:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6a3770: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 6a3773: push ebx
        R.push((R.ebp >>> 0)); // 6a3774: push ebp
        R.push((R.esi >>> 0)); // 6a3775: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6a3776: mov esi, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 6a377a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6a377b: mov edi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a377d: mov eax, dword ptr [esi]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6a377f: xor ebp, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6a3781: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6a3783: mov dword ptr [esp + 0x14], ebp
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3787: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a378a: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a378d: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6a378f: mov word ptr [edx + eax + 0xe], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3794: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3796: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3799: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a379c: mov eax, dword ptr [edi]
        R.m.w32(((R.edx + R.eax + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 6a379e: mov dword ptr [edx + eax + 0x2c], ebp
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a37a2: movsx eax, word ptr [esi + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 6a37a9: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6a37ab: imul ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a37ae: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6a37b0: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6a37b4: fild dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a37b8: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a37ba: lea edx, [eax + eax*8]
        R.st[0] = R.st[0] * 0.25; // 6a37bd: fmul qword ptr [0x9689e0]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a37c3: lea eax, [eax + edx*8]
        R.m.wf64(((R.eax + R.ecx + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6a37c6: fstp qword ptr [eax + ecx + 0x30]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a37ca: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a37cc: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a37ce: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a37d1: lea eax, [eax + edx*8]
        R.fpush(R.f64(((R.eax + R.ecx + 0x38) | 0))); // 6a37d4: fld qword ptr [eax + ecx + 0x38]
        R.st[0] = R.st[0] * 0.25; // 6a37d8: fmul qword ptr [0x9689e0]
        R.eax = (((R.eax + R.ecx + 0x38) | 0)) | 0; // 6a37de: lea eax, [eax + ecx + 0x38]
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); R.fpop(); // 6a37e2: fstp qword ptr [eax]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a37e4: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a37e6: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a37e8: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a37eb: lea eax, [eax + edx*8]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6a37ee: mov byte ptr [eax + ecx], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a37f1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a37f3: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a37f5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a37f8: lea eax, [eax + edx*8]
        R.logic(R.m.u8(((R.eax + R.ecx + 0x2) | 0) >>> 0) & 0x1, 8); // 6a37fb: test byte ptr [eax + ecx + 2], 1
        if (!R.zf) { pc = 0x6a3941; continue; } // 6a3800: jne 0x6a3941
        pc = 0x6a3806; continue;
      case 0x6a3806:
        R.sub(R.m.u32(((R.esi + 0xcf) | 0) >>> 0), (R.ebp >>> 0), 32); // 6a3806: cmp dword ptr [esi + 0xcf], ebp
        if (R.zf) { pc = 0x6a3941; continue; } // 6a380c: je 0x6a3941
        pc = 0x6a3812; continue;
      case 0x6a3812:
        R.push((R.esi >>> 0)); // 6a3812: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a3813: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3818: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a381b: test eax, eax
        if (!R.zf) { pc = 0x6a3941; continue; } // 6a381d: jne 0x6a3941
        pc = 0x6a3823; continue;
      case 0x6a3823:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a3823: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x42) | 0) >>> 0)) | 0; // 6a3829: mov eax, dword ptr [edx + 0x42]
        R.push((R.eax >>> 0)); // 6a382c: push eax
        R.ecx = (R.m.u32(((R.edx + 0x3e) | 0) >>> 0)) | 0; // 6a382d: mov ecx, dword ptr [edx + 0x3e]
        R.push((R.ecx >>> 0)); // 6a3830: push ecx
        R.ecx = (0xae2c90) | 0; // 6a3831: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6a3836: call 0x54cdb0
        R.ebx = ((R.eax >>> 0)) | 0; // 6a383b: mov ebx, eax
        R.sub((R.ebx >>> 0), 0xe42, 32); // 6a383d: cmp ebx, 0xe42
        if (R.cLE) { pc = 0x6a38b1; continue; } // 6a3843: jle 0x6a38b1
        pc = 0x6a3845; continue;
      case 0x6a3845:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3845: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3847: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3849: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a384c: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xdac, 16); // 6a384f: cmp word ptr [eax + ecx + 6], 0xdac
        if (!R.cL) { pc = 0x6a38b1; continue; } // 6a3856: jge 0x6a38b1
        pc = 0x6a3858; continue;
      case 0x6a3858:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a3858: mov eax, dword ptr [esi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6a385e: cmp eax, ebp
        if (R.zf) { pc = 0x6a38a2; continue; } // 6a3860: je 0x6a38a2
        pc = 0x6a3862; continue;
      case 0x6a3862:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebp >>> 0), 32); // 6a3862: cmp dword ptr [eax + 0x69], ebp
        if (R.zf) { pc = 0x6a38a2; continue; } // 6a3865: je 0x6a38a2
        pc = 0x6a3867; continue;
      case 0x6a3867:
        R.push(0x1e); // 6a3867: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a3869: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a386e: mov edx, dword ptr [esi + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3874: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6a3877: mov ecx, dword ptr [edx + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a387a: movsx edx, byte ptr [ecx + 0x1d]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a387e: cmp eax, edx
        if (R.cLE) { pc = 0x6a3941; continue; } // 6a3880: jle 0x6a3941
        pc = 0x6a3886; continue;
      case 0x6a3886:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3886: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a3888: lea ecx, [esp + 0x18]
        R.push(0x6); // 6a388c: push 6
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 6a388e: mov dword ptr [esp + 0x1e], eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 6a3892: mov byte ptr [esp + 0x1c], 1
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x6); // 6a3897: mov byte ptr [esp + 0x1d], 6
        R.push((R.ecx >>> 0)); // 6a389c: push ecx
        pc = 0x6a3939; continue; // 6a389d: jmp 0x6a3939
      case 0x6a38a2:
        R.push(0x1e); // 6a38a2: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a38a4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a38a9: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6a38ac: cmp eax, 0xa
        pc = 0x6a38f8; continue; // 6a38af: jmp 0x6a38f8
      case 0x6a38b1:
        R.sub((R.ebx >>> 0), 0x721, 32); // 6a38b1: cmp ebx, 0x721
        if (R.cLE) { pc = 0x6a3941; continue; } // 6a38b7: jle 0x6a3941
        pc = 0x6a38bd; continue;
      case 0x6a38bd:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a38bd: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a38bf: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a38c2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a38c5: mov eax, dword ptr [edi]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xbb8, 16); // 6a38c7: cmp word ptr [edx + eax + 6], 0xbb8
        if (!R.cL) { pc = 0x6a3941; continue; } // 6a38ce: jge 0x6a3941
        pc = 0x6a38d0; continue;
      case 0x6a38d0:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a38d0: mov eax, dword ptr [esi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6a38d6: cmp eax, ebp
        if (R.zf) { pc = 0x6a3913; continue; } // 6a38d8: je 0x6a3913
        pc = 0x6a38da; continue;
      case 0x6a38da:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebp >>> 0), 32); // 6a38da: cmp dword ptr [eax + 0x69], ebp
        if (R.zf) { pc = 0x6a3913; continue; } // 6a38dd: je 0x6a3913
        pc = 0x6a38df; continue;
      case 0x6a38df:
        R.push(0x14); // 6a38df: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a38e1: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a38e6: mov ecx, dword ptr [esi + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a38ec: add esp, 4
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6a38ef: mov edx, dword ptr [ecx + 0x69]
        R.ecx = (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a38f2: movsx ecx, byte ptr [edx + 0x1d]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6a38f6: cmp eax, ecx
        pc = 0x6a38f8; continue;
      case 0x6a38f8:
        if (R.cLE) { pc = 0x6a3941; continue; } // 6a38f8: jle 0x6a3941
        pc = 0x6a38fa; continue;
      case 0x6a38fa:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a38fa: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6a38fc: lea eax, [esp + 0x18]
        R.push(0x6); // 6a3900: push 6
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 6a3902: mov dword ptr [esp + 0x1e], edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 6a3906: mov byte ptr [esp + 0x1c], 1
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x6); // 6a390b: mov byte ptr [esp + 0x1d], 6
        R.push((R.eax >>> 0)); // 6a3910: push eax
        pc = 0x6a3939; continue; // 6a3911: jmp 0x6a3939
      case 0x6a3913:
        R.push(0x14); // 6a3913: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a3915: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a391a: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6a391d: cmp eax, 0xa
        if (R.cLE) { pc = 0x6a3941; continue; } // 6a3920: jle 0x6a3941
        pc = 0x6a3922; continue;
      case 0x6a3922:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3922: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6a3924: lea edx, [esp + 0x18]
        R.push(0x6); // 6a3928: push 6
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 6a392a: mov dword ptr [esp + 0x1e], ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 6a392e: mov byte ptr [esp + 0x1c], 1
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x6); // 6a3933: mov byte ptr [esp + 0x1d], 6
        R.push((R.edx >>> 0)); // 6a3938: push edx
        pc = 0x6a3939; continue;
      case 0x6a3939:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6a3939: mov ecx, dword ptr [edi + 4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6a393c: call 0x68d0d0
        pc = 0x6a3941; continue;
      case 0x6a3941:
        R.push((R.esi >>> 0)); // 6a3941: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a3942: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3947: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a394a: test eax, eax
        if (R.zf) { pc = 0x6a3a1e; continue; } // 6a394c: je 0x6a3a1e
        pc = 0x6a3952; continue;
      case 0x6a3952:
        R.push((R.esi >>> 0)); // 6a3952: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 6a3953: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3958: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a395b: test eax, eax
        if (R.zf) { pc = 0x6a397c; continue; } // 6a395d: je 0x6a397c
        pc = 0x6a395f; continue;
      case 0x6a395f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a395f: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a3963: test al, al
        if (R.zf) { pc = 0x6a415f; continue; } // 6a3965: je 0x6a415f
        pc = 0x6a396b; continue;
      case 0x6a396b:
        R.push(0xffffffff); // 6a396b: push -1
        R.push(0x0); // 6a396d: push 0
        R.push((R.esi >>> 0)); // 6a396f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6a3970: mov ecx, edi
        R.call(0x6a44a0, { n: 3, thisEcx: false, calleeClean: true }); // 6a3972: call 0x6a44a0
        pc = 0x6a415f; continue; // 6a3977: jmp 0x6a415f
      case 0x6a397c:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6a397c: mov eax, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6a397f: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 6a3985: push eax
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 6a3986: call 0x7751e0
        R.ebp = ((R.eax >>> 0)) | 0; // 6a398b: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6a398d: test ebp, ebp
        if (R.zf) { pc = 0x6a39f6; continue; } // 6a398f: je 0x6a39f6
        pc = 0x6a3991; continue;
      case 0x6a3991:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a3991: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3994: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a399a: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a399d: test ecx, ecx
        if (R.zf) { pc = 0x6a39f6; continue; } // 6a399f: je 0x6a39f6
        pc = 0x6a39a1; continue;
      case 0x6a39a1:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a39a1: mov eax, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 6a39a3: push esi
        R.callInd(R.m.u32(((R.eax + 0x70) | 0) >>> 0)); // 6a39a4: call dword ptr [eax + 0x70]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a39a7: mov ecx, dword ptr [esi]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6a39a9: lea edx, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 6a39ac: lea ecx, [ecx + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a39af: mov edx, dword ptr [edi]
        R.m.w16(((R.ecx + R.edx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6a39b1: mov word ptr [ecx + edx + 0xe], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a39b6: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a39b8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a39bb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a39be: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a39c0: mov ecx, dword ptr [ebp]
        R.m.w32(((R.edx + R.eax + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6a39c3: mov dword ptr [edx + eax + 0x2c], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a39c7: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a39cb: test al, al
        if (R.zf) { pc = 0x6a415f; continue; } // 6a39cd: je 0x6a415f
        pc = 0x6a39d3; continue;
      case 0x6a39d3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a39d3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a39d5: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a39d7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a39da: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.eax + R.ecx + 0x2c) | 0) >>> 0)) | 0; // 6a39dd: mov edx, dword ptr [eax + ecx + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6a39e1: add eax, ecx
        R.push((R.edx >>> 0)); // 6a39e3: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6a39e4: mov ecx, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a39e6: mov ax, word ptr [eax + 0xe]
        R.push((R.eax >>> 0)); // 6a39ea: push eax
        R.push((R.esi >>> 0)); // 6a39eb: push esi
        R.call(0x6a44a0, { n: 3, thisEcx: false, calleeClean: true }); // 6a39ec: call 0x6a44a0
        pc = 0x6a415f; continue; // 6a39f1: jmp 0x6a415f
      case 0x6a39f6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a39f6: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a39f8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a39fb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a39fe: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, 0x0); // 6a3a00: mov word ptr [edx + eax + 0xe], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3a07: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3a09: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3a0c: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3a0f: mov eax, dword ptr [edi]
        R.m.w32(((R.edx + R.eax + 0x2c) | 0) >>> 0, 0xffffffff); // 6a3a11: mov dword ptr [edx + eax + 0x2c], 0xffffffff
        pc = 0x6a395f; continue; // 6a3a19: jmp 0x6a395f
      case 0x6a3a1e:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6a3a1e: mov eax, dword ptr [esi + 0x53]
        R.ecx = (((R.esp + 0x13) | 0)) | 0; // 6a3a21: lea ecx, [esp + 0x13]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 6a3a25: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6a3a29: push ecx
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 6a3a2a: mov ecx, dword ptr [0xde1f58]
        R.push((R.edx >>> 0)); // 6a3a30: push edx
        R.push((R.eax >>> 0)); // 6a3a31: push eax
        R.call(0x905c60, { n: 3, thisEcx: true, calleeClean: true }); // 6a3a32: call 0x905c60
        R.sub(R.m.u32(((R.esi + 0xcf) | 0) >>> 0), (R.ebp >>> 0), 32); // 6a3a37: cmp dword ptr [esi + 0xcf], ebp
        if (R.zf) { pc = 0x6a415f; continue; } // 6a3a3d: je 0x6a415f
        pc = 0x6a3a43; continue;
      case 0x6a3a43:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3a43: mov ecx, dword ptr [esi + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a3a46: test ecx, ecx
        if (R.zf) { pc = 0x6a412e; continue; } // 6a3a48: je 0x6a412e
        pc = 0x6a3a4e; continue;
      case 0x6a3a4e:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6a3a4e: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3a51: test eax, eax
        if (R.zf) { pc = 0x6a412e; continue; } // 6a3a53: je 0x6a412e
        pc = 0x6a3a59; continue;
      case 0x6a3a59:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3a59: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6a3a5f: test dl, dl
        if (R.zf) { pc = 0x6a412e; continue; } // 6a3a61: je 0x6a412e
        pc = 0x6a3a67; continue;
      case 0x6a3a67:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3a67: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3a69: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a3a6f: mov eax, dword ptr [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3a72: test eax, eax
        if (R.zf) { pc = 0x6a412e; continue; } // 6a3a74: je 0x6a412e
        pc = 0x6a3a7a; continue;
      case 0x6a3a7a:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6a3a7a: mov ecx, dword ptr [eax + 8]
        R.push((R.esi >>> 0)); // 6a3a7d: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6a3a7e: call 0x4a4850
        R.ebp = ((R.eax >>> 0)) | 0; // 6a3a83: mov ebp, eax
        R.eax = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 6a3a85: mov eax, dword ptr [esi + 0x1db]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6a3a8b: cmp eax, -1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 6a3a8e: mov dword ptr [esp + 0x18], ebp
        if (R.cLE) { pc = 0x6a3ac6; continue; } // 6a3a92: jle 0x6a3ac6
        pc = 0x6a3a94; continue;
      case 0x6a3a94:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 6a3a94: cmp eax, dword ptr [0x9cf6f8]
        if (R.zf) { pc = 0x6a3ac6; continue; } // 6a3a9a: je 0x6a3ac6
        pc = 0x6a3a9c; continue;
      case 0x6a3a9c:
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6a3a9c: mov edx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6a3aa2: lea ecx, [eax + eax*2]
        R.push((R.esi >>> 0)); // 6a3aa5: push esi
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6a3aa6: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6a3aa9: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6a3aac: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 6a3aae: mov eax, dword ptr [ecx + edx]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3ab1: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6a3ab7: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 6a3aba: mov ecx, dword ptr [edx + 8]
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6a3abd: call 0x4a4850
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6a3ac2: mov dword ptr [esp + 0x14], eax
        pc = 0x6a3ac6; continue;
      case 0x6a3ac6:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6a3ac6: test ebp, ebp
        if (R.zf) { pc = 0x6a40e7; continue; } // 6a3ac8: je 0x6a40e7
        pc = 0x6a3ace; continue;
      case 0x6a3ace:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3ace: mov cl, byte ptr [ebp + 0x72]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6a3ad1: cmp cl, 1
        if (R.cf) { pc = 0x6a40e7; continue; } // 6a3ad4: jb 0x6a40e7
        pc = 0x6a3ada; continue;
      case 0x6a3ada:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3ada: mov eax, dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 6a3adc: and ecx, 0xff
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3ae2: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a3ae5: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3ae8: mov edx, dword ptr [edi]
        R.m.w32(((R.eax + R.edx + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6a3aea: mov dword ptr [eax + edx + 0x2c], ecx
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3aee: mov eax, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3af1: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3af7: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a3af9: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a3afc: movsx ecx, word ptr [eax + 0x3e]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3b00: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3b02: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a3b05: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3b08: mov edx, dword ptr [edi]
        R.eax = (((R.eax + R.edx + 0x2c) | 0)) | 0; // 6a3b0a: lea eax, [eax + edx + 0x2c]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 6a3b0e: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x6a3b15; continue; } // 6a3b10: jne 0x6a3b15
        pc = 0x6a3b12; continue;
      case 0x6a3b12:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6a3b12: dec ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6a3b13: mov dword ptr [eax], ecx
        pc = 0x6a3b15; continue;
      case 0x6a3b15:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 6a3b15: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 6a3b1b: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 6a3b1c: call 0x5a0590
        R.ebp = ((R.eax >>> 0)) | 0; // 6a3b21: mov ebp, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6a3b23: mov ecx, ebp
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 6a3b25: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a3b2a: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6a3b2d: add eax, 2
        R.sub((R.eax >>> 0), 0x4, 32); // 6a3b30: cmp eax, 4
        if (!R.cBE) { pc = 0x6a3bf5; continue; } // 6a3b33: ja 0x6a3bf5
        pc = 0x6a3b39; continue;
      case 0x6a3b39:
        pc = [0x6a3be0, 0x6a3bc7, 0x6a3b7b, 0x6a3b5f, 0x6a3b40][R.eax >>> 0]; continue; // 6a3b39: jmp dword ptr [eax*4 + 0x6a4484]
      case 0x6a3b40:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3b40: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3b42: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3b45: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3b48: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3b4a: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3b4e: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3b52: cmp ecx, 5
        if (R.cLE) { pc = 0x6a3b76; continue; } // 6a3b55: jle 0x6a3b76
        pc = 0x6a3b57; continue;
      case 0x6a3b57:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffd, 32)) | 0; // 6a3b57: add ecx, -3
        pc = 0x6a3bf3; continue; // 6a3b5a: jmp 0x6a3bf3
      case 0x6a3b5f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3b5f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3b61: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3b64: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3b67: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3b69: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3b6d: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3b71: cmp ecx, 5
        if (R.cLE) { pc = 0x6a3bc4; continue; } // 6a3b74: jle 0x6a3bc4
        pc = 0x6a3b76; continue;
      case 0x6a3b76:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 6a3b76: add ecx, -2
        pc = 0x6a3bf3; continue; // 6a3b79: jmp 0x6a3bf3
      case 0x6a3b7b:
        R.push(0x0); // 6a3b7b: push 0
        R.push(0x1); // 6a3b7d: push 1
        R.push(0x0); // 6a3b7f: push 0
        R.push(0x0); // 6a3b81: push 0
        R.push(0x0); // 6a3b83: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6a3b85: mov ecx, ebp
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 6a3b87: call 0x598800
        R.ebp = ((R.eax >>> 0)) | 0; // 6a3b8c: mov ebp, eax
        R.ecx = ((R.edx >>> 0)) | 0; // 6a3b8e: mov ecx, edx
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a3b90: movsx eax, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6a3b97: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6a3b9a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6a3b9d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6a3ba0: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 6a3ba2: cdq 
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6a3ba3: cmp ecx, edx
        if (R.cL) { pc = 0x6a3bf5; continue; } // 6a3ba5: jl 0x6a3bf5
        pc = 0x6a3ba7; continue;
      case 0x6a3ba7:
        if (!R.cLE) { pc = 0x6a3bad; continue; } // 6a3ba7: jg 0x6a3bad
        pc = 0x6a3ba9; continue;
      case 0x6a3ba9:
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6a3ba9: cmp ebp, eax
        if (R.cBE) { pc = 0x6a3bf5; continue; } // 6a3bab: jbe 0x6a3bf5
        pc = 0x6a3bad; continue;
      case 0x6a3bad:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3bad: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3baf: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3bb2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3bb5: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3bb7: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3bbb: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3bbf: cmp ecx, 5
        if (R.cLE) { pc = 0x6a3bf5; continue; } // 6a3bc2: jle 0x6a3bf5
        pc = 0x6a3bc4; continue;
      case 0x6a3bc4:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6a3bc4: dec ecx
        pc = 0x6a3bf3; continue; // 6a3bc5: jmp 0x6a3bf3
      case 0x6a3bc7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3bc7: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3bc9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3bcc: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3bcf: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3bd1: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3bd5: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3bd9: cmp ecx, 5
        if (!R.cL) { pc = 0x6a3bf5; continue; } // 6a3bdc: jge 0x6a3bf5
        pc = 0x6a3bde; continue;
      case 0x6a3bde:
        pc = 0x6a3bf2; continue; // 6a3bde: jmp 0x6a3bf2
      case 0x6a3be0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3be0: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3be2: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3be5: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3be8: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3bea: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3bee: lea eax, [edx + eax + 0x2c]
        pc = 0x6a3bf2; continue;
      case 0x6a3bf2:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6a3bf2: inc ecx
        pc = 0x6a3bf3; continue;
      case 0x6a3bf3:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6a3bf3: mov dword ptr [eax], ecx
        pc = 0x6a3bf5; continue;
      case 0x6a3bf5:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3bf5: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3bf8: test eax, eax
        if (R.zf) { pc = 0x6a3c94; continue; } // 6a3bfa: je 0x6a3c94
        pc = 0x6a3c00; continue;
      case 0x6a3c00:
        R.ecx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6a3c00: mov ecx, dword ptr [esi + 0x5b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a3c03: test ecx, ecx
        if (R.zf) { pc = 0x6a3c94; continue; } // 6a3c05: je 0x6a3c94
        pc = 0x6a3c0b; continue;
      case 0x6a3c0b:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6a3c0b: cmp eax, ecx
        if (R.zf) { pc = 0x6a3c94; continue; } // 6a3c0d: je 0x6a3c94
        pc = 0x6a3c13; continue;
      case 0x6a3c13:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a3c13: mov dx, word ptr [eax + 0x69]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3c17: mov eax, dword ptr [esi]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x69) | 0) >>> 0), 16); // 6a3c19: cmp dx, word ptr [ecx + 0x69]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3c1d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3c20: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3c23: mov eax, dword ptr [edi]
        if (R.cLE) { pc = 0x6a3c5e; continue; } // 6a3c25: jle 0x6a3c5e
        pc = 0x6a3c27; continue;
      case 0x6a3c27:
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3c27: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3c2b: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0xa, 32); // 6a3c2f: cmp ecx, 0xa
        if (R.cLE) { pc = 0x6a3c37; continue; } // 6a3c32: jle 0x6a3c37
        pc = 0x6a3c34; continue;
      case 0x6a3c34:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6a3c34: inc ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6a3c35: mov dword ptr [eax], ecx
        pc = 0x6a3c37; continue;
      case 0x6a3c37:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3c37: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3c39: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3c3c: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3c3f: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3c41: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3c45: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3c49: cmp ecx, 5
        if (R.cLE) { pc = 0x6a3c56; continue; } // 6a3c4c: jle 0x6a3c56
        pc = 0x6a3c4e; continue;
      case 0x6a3c4e:
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 6a3c4e: add ecx, 2
        pc = 0x6a3d0e; continue; // 6a3c51: jmp 0x6a3d0e
      case 0x6a3c56:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a3c56: add ecx, 4
        pc = 0x6a3d0e; continue; // 6a3c59: jmp 0x6a3d0e
      case 0x6a3c5e:
        R.ecx = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3c5e: lea ecx, [edx + eax + 0x2c]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3c62: mov eax, dword ptr [edx + eax + 0x2c]
        R.sub((R.eax >>> 0), 0xa, 32); // 6a3c66: cmp eax, 0xa
        if (R.cLE) { pc = 0x6a3c75; continue; } // 6a3c69: jle 0x6a3c75
        pc = 0x6a3c6b; continue;
      case 0x6a3c6b:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff9, 32)) | 0; // 6a3c6b: add eax, -7
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 6a3c6e: mov dword ptr [ecx], eax
        pc = 0x6a3d10; continue; // 6a3c70: jmp 0x6a3d10
      case 0x6a3c75:
        R.sub((R.eax >>> 0), 0x5, 32); // 6a3c75: cmp eax, 5
        if (R.cLE) { pc = 0x6a3c84; continue; } // 6a3c78: jle 0x6a3c84
        pc = 0x6a3c7a; continue;
      case 0x6a3c7a:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffd, 32)) | 0; // 6a3c7a: add eax, -3
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 6a3c7d: mov dword ptr [ecx], eax
        pc = 0x6a3d10; continue; // 6a3c7f: jmp 0x6a3d10
      case 0x6a3c84:
        R.sub((R.eax >>> 0), 0x2, 32); // 6a3c84: cmp eax, 2
        if (R.cLE) { pc = 0x6a3d10; continue; } // 6a3c87: jle 0x6a3d10
        pc = 0x6a3c8d; continue;
      case 0x6a3c8d:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6a3c8d: add eax, -2
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 6a3c90: mov dword ptr [ecx], eax
        pc = 0x6a3d10; continue; // 6a3c92: jmp 0x6a3d10
      case 0x6a3c94:
        R.sub((R.ebx >>> 0), 0x16d, 32); // 6a3c94: cmp ebx, 0x16d
        if (!R.cL) { pc = 0x6a3cb1; continue; } // 6a3c9a: jge 0x6a3cb1
        pc = 0x6a3c9c; continue;
      case 0x6a3c9c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3c9c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3c9e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3ca1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3ca4: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3ca6: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3caa: lea eax, [edx + eax + 0x2c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6a3cae: inc ecx
        pc = 0x6a3d0e; continue; // 6a3caf: jmp 0x6a3d0e
      case 0x6a3cb1:
        R.sub((R.ebx >>> 0), 0x447, 32); // 6a3cb1: cmp ebx, 0x447
        if (R.cLE) { pc = 0x6a3cd2; continue; } // 6a3cb7: jle 0x6a3cd2
        pc = 0x6a3cb9; continue;
      case 0x6a3cb9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3cb9: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3cbb: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3cbe: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3cc1: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3cc3: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3cc7: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0xa, 32); // 6a3ccb: cmp ecx, 0xa
        if (R.cLE) { pc = 0x6a3d10; continue; } // 6a3cce: jle 0x6a3d10
        pc = 0x6a3cd0; continue;
      case 0x6a3cd0:
        pc = 0x6a3d0d; continue; // 6a3cd0: jmp 0x6a3d0d
      case 0x6a3cd2:
        R.sub((R.ebx >>> 0), 0x721, 32); // 6a3cd2: cmp ebx, 0x721
        if (R.cLE) { pc = 0x6a3d10; continue; } // 6a3cd8: jle 0x6a3d10
        pc = 0x6a3cda; continue;
      case 0x6a3cda:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3cda: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3cdc: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3cdf: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3ce2: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3ce4: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3ce8: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0xa, 32); // 6a3cec: cmp ecx, 0xa
        if (R.cLE) { pc = 0x6a3cf6; continue; } // 6a3cef: jle 0x6a3cf6
        pc = 0x6a3cf1; continue;
      case 0x6a3cf1:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 6a3cf1: add ecx, -2
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6a3cf4: mov dword ptr [eax], ecx
        pc = 0x6a3cf6; continue;
      case 0x6a3cf6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3cf6: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3cf8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3cfb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3cfe: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3d00: mov ecx, dword ptr [edx + eax + 0x2c]
        R.eax = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3d04: lea eax, [edx + eax + 0x2c]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6a3d08: cmp ecx, 5
        if (R.cLE) { pc = 0x6a3d10; continue; } // 6a3d0b: jle 0x6a3d10
        pc = 0x6a3d0d; continue;
      case 0x6a3d0d:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6a3d0d: dec ecx
        pc = 0x6a3d0e; continue;
      case 0x6a3d0e:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6a3d0e: mov dword ptr [eax], ecx
        pc = 0x6a3d10; continue;
      case 0x6a3d10:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3d10: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3d12: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3d15: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3d18: mov eax, dword ptr [edi]
        R.ecx = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3d1a: lea ecx, [edx + eax + 0x2c]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3d1e: mov eax, dword ptr [edx + eax + 0x2c]
        R.sub((R.eax >>> 0), 0x1, 32); // 6a3d22: cmp eax, 1
        if (!R.cL) { pc = 0x6a3d2e; continue; } // 6a3d25: jge 0x6a3d2e
        pc = 0x6a3d27; continue;
      case 0x6a3d27:
        R.eax = (0x1) | 0; // 6a3d27: mov eax, 1
        pc = 0x6a3d47; continue; // 6a3d2c: jmp 0x6a3d47
      case 0x6a3d2e:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3d2e: mov edx, dword ptr [esi + 0x57]
        R.ebx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3d31: mov ebx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6a3d37: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 6a3d39: mov edx, dword ptr [ebx + edx*4]
        R.edx = (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a3d3c: movsx edx, word ptr [edx + 0x3e]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6a3d40: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6a3d41: cmp edx, eax
        if (!R.cL) { pc = 0x6a3d47; continue; } // 6a3d43: jge 0x6a3d47
        pc = 0x6a3d45; continue;
      case 0x6a3d45:
        R.eax = ((R.edx >>> 0)) | 0; // 6a3d45: mov eax, edx
        pc = 0x6a3d47; continue;
      case 0x6a3d47:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a3d47: movsx eax, al
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 6a3d4a: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3d4c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3d4e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3d51: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3d54: mov eax, dword ptr [edi]
        R.ebp = (((R.edx + R.eax) | 0)) | 0; // 6a3d56: lea ebp, [edx + eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3d59: mov al, byte ptr [edx + eax + 2]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6a3d5d: test al, 1
        if (R.zf) { pc = 0x6a3dbd; continue; } // 6a3d5f: je 0x6a3dbd
        pc = 0x6a3d61; continue;
      case 0x6a3d61:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6a3d61: mov ebx, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.ebx + 0x74) | 0) >>> 0), 0x1, 8); // 6a3d65: cmp byte ptr [ebx + 0x74], 1
        if (R.cf) { pc = 0x6a3dbd; continue; } // 6a3d69: jb 0x6a3dbd
        pc = 0x6a3d6b; continue;
      case 0x6a3d6b:
        R.sub(R.m.u8(((R.ebx + 0x75) | 0) >>> 0), 0x1, 8); // 6a3d6b: cmp byte ptr [ebx + 0x75], 1
        if (R.cf) { pc = 0x6a3dbd; continue; } // 6a3d6f: jb 0x6a3dbd
        pc = 0x6a3d71; continue;
      case 0x6a3d71:
        R.eax = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 6a3d71: mov eax, dword ptr [ebp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a3d74: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3d76: mov cl, byte ptr [ebx + 0x73]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6a3d79: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6a3d7b: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6a3d7f: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6a3d83: fmul qword ptr [0x968968]
        R.ftol(); // 6a3d89: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a3d8e: movsx edx, al
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6a3d91: mov dword ptr [ebp + 0x2c], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3d94: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3d96: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3d99: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3d9c: mov eax, dword ptr [edi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a3d9e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3da0: mov cl, byte ptr [ebx + 0x74]
        R.edx = (((R.edx + R.eax + 0x2c) | 0)) | 0; // 6a3da3: lea edx, [edx + eax + 0x2c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6a3da7: mov eax, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6a3da9: cmp ecx, eax
        if (!R.cLE) { pc = 0x6a3db6; continue; } // 6a3dab: jg 0x6a3db6
        pc = 0x6a3dad; continue;
      case 0x6a3dad:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a3dad: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3daf: mov cl, byte ptr [ebx + 0x75]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6a3db2: cmp ecx, eax
        if (!R.cL) { pc = 0x6a3db8; continue; } // 6a3db4: jge 0x6a3db8
        pc = 0x6a3db6; continue;
      case 0x6a3db6:
        R.eax = ((R.ecx >>> 0)) | 0; // 6a3db6: mov eax, ecx
        pc = 0x6a3db8; continue;
      case 0x6a3db8:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a3db8: movsx ecx, al
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 6a3dbb: mov dword ptr [edx], ecx
        pc = 0x6a3dbd; continue;
      case 0x6a3dbd:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3dbd: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3dc0: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6a3dc6: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6a3dc8: mov ecx, dword ptr [ecx + eax*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3dcb: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 6a3dcd: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3dd3: test eax, eax
        if (!R.zf) { pc = 0x6a3df6; continue; } // 6a3dd5: jne 0x6a3df6
        pc = 0x6a3dd7; continue;
      case 0x6a3dd7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3dd7: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3dd9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3ddc: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3ddf: mov eax, dword ptr [edi]
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3de1: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a3de6: add eax, edx
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.ecx >>> 0), 32); // 6a3de8: cmp dword ptr [eax + 0x2c], ecx
        if (!R.cLE) { pc = 0x6a3df6; continue; } // 6a3deb: jg 0x6a3df6
        pc = 0x6a3ded; continue;
      case 0x6a3ded:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) | 0x2, 8)); // 6a3ded: or byte ptr [eax + 0xe], 2
        pc = 0x6a3f57; continue; // 6a3df1: jmp 0x6a3f57
      case 0x6a3df6:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6a3df6: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3df9: test eax, eax
        if (R.zf) { pc = 0x6a3e4a; continue; } // 6a3dfb: je 0x6a3e4a
        pc = 0x6a3dfd; continue;
      case 0x6a3dfd:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3dfd: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 6a3dff: mov eax, dword ptr [0x9cf224]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6a3e04: cmp edx, eax
        if (R.zf) { pc = 0x6a3e4a; continue; } // 6a3e06: je 0x6a3e4a
        pc = 0x6a3e08; continue;
      case 0x6a3e08:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3e08: mov eax, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3e0b: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3e11: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a3e13: mov ecx, dword ptr [edx + ecx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3e16: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 6a3e18: call dword ptr [eax + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3e1e: test eax, eax
        if (!R.zf) { pc = 0x6a3e4a; continue; } // 6a3e20: jne 0x6a3e4a
        pc = 0x6a3e22; continue;
      case 0x6a3e22:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3e22: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3e24: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3e27: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3e2a: mov eax, dword ptr [edi]
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3e2c: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a3e31: add eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3e33: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6a3e38: add ecx, edx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3e3a: mov edx, dword ptr [eax + 0x2c]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6a3e3d: cmp edx, ecx
        if (!R.cLE) { pc = 0x6a3e4a; continue; } // 6a3e3f: jg 0x6a3e4a
        pc = 0x6a3e41; continue;
      case 0x6a3e41:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) | 0x1, 8)); // 6a3e41: or byte ptr [eax + 0xe], 1
        pc = 0x6a3f57; continue; // 6a3e45: jmp 0x6a3f57
      case 0x6a3e4a:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3e4a: mov eax, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3e4d: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3e53: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a3e55: mov ecx, dword ptr [edx + ecx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3e58: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 6a3e5a: call dword ptr [eax + 0x98]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3e60: mov ecx, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3e66: test eax, eax
        if (R.zf) { pc = 0x6a3e95; continue; } // 6a3e68: je 0x6a3e95
        pc = 0x6a3e6a; continue;
      case 0x6a3e6a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3e6a: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3e6c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a3e6f: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3e72: mov edx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a3e74: add eax, edx
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3e76: mov edx, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6a3e79: mov edx, dword ptr [edx]
        R.ebx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3e7b: mov ebx, dword ptr [eax + 0x2c]
        R.edx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 6a3e7e: mov edx, dword ptr [ecx + edx*4]
        R.edx = (((R.m.u8(((R.edx + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3e81: movsx edx, byte ptr [edx + 0xbe]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 6a3e88: cmp ebx, edx
        if (!R.cLE) { pc = 0x6a3e95; continue; } // 6a3e8a: jg 0x6a3e95
        pc = 0x6a3e8c; continue;
      case 0x6a3e8c:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) | 0x4, 8)); // 6a3e8c: or byte ptr [eax + 0xe], 4
        pc = 0x6a3f57; continue; // 6a3e90: jmp 0x6a3f57
      case 0x6a3e95:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3e95: mov eax, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3e98: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 6a3e9a: mov ecx, dword ptr [ecx + edx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a3e9d: mov dl, byte ptr [ecx + 0xbf]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6a3ea3: test dl, dl
        if (R.zf) { pc = 0x6a3ec4; continue; } // 6a3ea5: je 0x6a3ec4
        pc = 0x6a3ea7; continue;
      case 0x6a3ea7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3ea7: mov eax, dword ptr [esi]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a3ea9: movsx edx, dl
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3eac: lea ebx, [eax + eax*8]
        R.eax = (((R.eax + R.ebx * 8) | 0)) | 0; // 6a3eaf: lea eax, [eax + ebx*8]
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3eb2: mov ebx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6a3eb4: add eax, ebx
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.edx >>> 0), 32); // 6a3eb6: cmp dword ptr [eax + 0x2c], edx
        if (!R.cLE) { pc = 0x6a3ec4; continue; } // 6a3eb9: jg 0x6a3ec4
        pc = 0x6a3ebb; continue;
      case 0x6a3ebb:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) | 0x8, 8)); // 6a3ebb: or byte ptr [eax + 0xe], 8
        pc = 0x6a3f57; continue; // 6a3ebf: jmp 0x6a3f57
      case 0x6a3ec4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3ec4: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3ec6: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a3ec9: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3ecc: mov edx, dword ptr [edi]
        R.ebp = (((R.eax + R.edx) | 0)) | 0; // 6a3ece: lea ebp, [eax + edx]
        R.eax = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a3ed1: movsx eax, word ptr [ecx + 0x3e]
        R.edx = R.eax < 0 ? -1 : 0; // 6a3ed5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a3ed6: sub eax, edx
        R.edx = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 6a3ed8: mov edx, dword ptr [ebp + 0x2c]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6a3edb: sar eax, 1
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6a3edd: cmp edx, eax
        if (!R.cLE) { pc = 0x6a3ee9; continue; } // 6a3edf: jg 0x6a3ee9
        pc = 0x6a3ee1; continue;
      case 0x6a3ee1:
        R.m.w16(((R.ebp + 0xe) | 0) >>> 0, 0x40); // 6a3ee1: mov word ptr [ebp + 0xe], 0x40
        pc = 0x6a3f57; continue; // 6a3ee7: jmp 0x6a3f57
      case 0x6a3ee9:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3ee9: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x9c) | 0) >>> 0)); // 6a3eeb: call dword ptr [eax + 0x9c]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3ef1: mov edx, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3ef7: test eax, eax
        if (R.zf) { pc = 0x6a3f29; continue; } // 6a3ef9: je 0x6a3f29
        pc = 0x6a3efb; continue;
      case 0x6a3efb:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3efb: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3efe: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 6a3f00: mov ecx, dword ptr [edx + eax*4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3f03: mov eax, dword ptr [esi]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3f05: lea ebx, [eax + eax*8]
        R.eax = (((R.eax + R.ebx * 8) | 0)) | 0; // 6a3f08: lea eax, [eax + ebx*8]
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3f0b: mov ebx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6a3f0d: add eax, ebx
        R.ebx = (((R.m.u8(((R.ecx + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3f0f: movsx ebx, byte ptr [ecx + 0xc1]
        R.ecx = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a3f16: movsx ecx, word ptr [ecx + 0x3e]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6a3f1a: sub ecx, ebx
        R.ebx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 6a3f1c: mov ebx, dword ptr [eax + 0x2c]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 6a3f1f: cmp ebx, ecx
        if (R.cL) { pc = 0x6a3f29; continue; } // 6a3f21: jl 0x6a3f29
        pc = 0x6a3f23; continue;
      case 0x6a3f23:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) | 0x20, 8)); // 6a3f23: or byte ptr [eax + 0xe], 0x20
        pc = 0x6a3f57; continue; // 6a3f27: jmp 0x6a3f57
      case 0x6a3f29:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3f29: mov eax, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a3f2c: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6a3f2e: mov ecx, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3f31: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 6a3f33: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3f39: test eax, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3f3b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3f3d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3f40: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3f43: mov eax, dword ptr [edi]
        if (R.zf) { pc = 0x6a3f50; continue; } // 6a3f45: je 0x6a3f50
        pc = 0x6a3f47; continue;
      case 0x6a3f47:
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, 0x10); // 6a3f47: mov word ptr [edx + eax + 0xe], 0x10
        pc = 0x6a3f57; continue; // 6a3f4e: jmp 0x6a3f57
      case 0x6a3f50:
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, 0x0); // 6a3f50: mov word ptr [edx + eax + 0xe], 0
        pc = 0x6a3f57; continue;
      case 0x6a3f57:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3f57: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3f59: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3f5c: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3f5f: mov eax, dword ptr [edi]
        R.logic(R.m.u8(((R.edx + R.eax + 0x2) | 0) >>> 0) & 0x1, 8); // 6a3f61: test byte ptr [edx + eax + 2], 1
        if (!R.zf) { pc = 0x6a413f; continue; } // 6a3f66: jne 0x6a413f
        pc = 0x6a3f6c; continue;
      case 0x6a3f6c:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6a3f6c: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a3f6f: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3f74: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6a3f76: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a3f79: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 6a3f7b: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3f81: test eax, eax
        if (!R.zf) { pc = 0x6a413f; continue; } // 6a3f83: jne 0x6a413f
        pc = 0x6a3f89; continue;
      case 0x6a3f89:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a3f89: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a3f8f: test eax, eax
        if (R.zf) { pc = 0x6a413f; continue; } // 6a3f91: je 0x6a413f
        pc = 0x6a3f97; continue;
      case 0x6a3f97:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6a3f97: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a3f9a: test ecx, ecx
        if (R.zf) { pc = 0x6a413f; continue; } // 6a3f9c: je 0x6a413f
        pc = 0x6a3fa2; continue;
      case 0x6a3fa2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3fa2: mov eax, dword ptr [esi]
        R.push(0x32); // 6a3fa4: push 0x32
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3fa6: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a3fa9: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3fac: mov eax, dword ptr [edi]
        R.ebp = (((R.edx + R.eax) | 0)) | 0; // 6a3fae: lea ebp, [edx + eax]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a3fb1: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a3fb6: mov ecx, dword ptr [esi + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3fbc: add esp, 4
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6a3fbf: mov edx, dword ptr [ecx + 0x69]
        R.ecx = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 6a3fc2: mov ecx, dword ptr [ebp + 0x2c]
        R.edx = (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3fc5: movsx edx, byte ptr [edx + 0x1d]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6a3fc9: lea ecx, [ecx + ecx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6a3fcc: add edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a3fce: cmp eax, edx
        if (R.cLE) { pc = 0x6a3fd8; continue; } // 6a3fd0: jle 0x6a3fd8
        pc = 0x6a3fd2; continue;
      case 0x6a3fd2:
        R.m.w8(((R.ebp + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0xe) | 0) >>> 0) | 0x80, 8)); // 6a3fd2: or byte ptr [ebp + 0xe], 0x80
        pc = 0x6a4042; continue; // 6a3fd6: jmp 0x6a4042
      case 0x6a3fd8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a3fd8: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a3fda: mov ecx, dword ptr [edi]
        R.push(0x4b); // 6a3fdc: push 0x4b
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a3fde: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a3fe1: lea eax, [eax + edx*8]
        R.ebp = (((R.eax + R.ecx) | 0)) | 0; // 6a3fe4: lea ebp, [eax + ecx]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a3fe7: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a3fec: mov edx, dword ptr [esi + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a3ff2: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6a3ff5: mov ecx, dword ptr [edx + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a3ff8: movsx edx, byte ptr [ecx + 0x1d]
        R.ecx = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 6a3ffc: mov ecx, dword ptr [ebp + 0x2c]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6a3fff: lea ecx, [ecx + ecx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6a4002: add edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a4004: cmp eax, edx
        if (R.cLE) { pc = 0x6a400e; continue; } // 6a4006: jle 0x6a400e
        pc = 0x6a4008; continue;
      case 0x6a4008:
        R.m.w8(((R.ebp + 0xf) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0xf) | 0) >>> 0) | 0x1, 8)); // 6a4008: or byte ptr [ebp + 0xf], 1
        pc = 0x6a4042; continue; // 6a400c: jmp 0x6a4042
      case 0x6a400e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a400e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4010: mov ecx, dword ptr [edi]
        R.push(0x64); // 6a4012: push 0x64
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4014: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a4017: lea eax, [eax + edx*8]
        R.ebp = (((R.eax + R.ecx) | 0)) | 0; // 6a401a: lea ebp, [eax + ecx]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a401d: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a4022: mov edx, dword ptr [esi + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a4028: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6a402b: mov ecx, dword ptr [edx + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a402e: movsx edx, byte ptr [ecx + 0x1d]
        R.ecx = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 6a4032: mov ecx, dword ptr [ebp + 0x2c]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6a4035: lea ecx, [ecx + ecx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6a4038: add edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a403a: cmp eax, edx
        if (R.cLE) { pc = 0x6a4042; continue; } // 6a403c: jle 0x6a4042
        pc = 0x6a403e; continue;
      case 0x6a403e:
        R.m.w8(((R.ebp + 0xf) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0xf) | 0) >>> 0) | 0x2, 8)); // 6a403e: or byte ptr [ebp + 0xf], 2
        pc = 0x6a4042; continue;
      case 0x6a4042:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6a4042: mov ebx, dword ptr [esp + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6a4046: test ebx, ebx
        if (R.zf) { pc = 0x6a413f; continue; } // 6a4048: je 0x6a413f
        pc = 0x6a404e; continue;
      case 0x6a404e:
        R.sub(R.m.u8(((R.ebx + 0x74) | 0) >>> 0), 0x1, 8); // 6a404e: cmp byte ptr [ebx + 0x74], 1
        if (!R.cBE) { pc = 0x6a413f; continue; } // 6a4052: ja 0x6a413f
        pc = 0x6a4058; continue;
      case 0x6a4058:
        R.edx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6a4058: mov edx, dword ptr [esi + 0xbf]
        R.ecx = (0x1d) | 0; // 6a405e: mov ecx, 0x1d
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6a4063: mov eax, dword ptr [edx + 0x69]
        R.edx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a4066: movsx edx, byte ptr [eax + 0x1d]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6a406a: sub ecx, edx
        R.eax = (0x66666667) | 0; // 6a406c: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6a4071: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6a4073: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6a4075: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6a4077: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6a407a: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a407c: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a407e: mov al, byte ptr [ebx + 0x72]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a4081: cmp eax, edx
        if (!R.cLE) { pc = 0x6a409d; continue; } // 6a4083: jg 0x6a409d
        pc = 0x6a4085; continue;
      case 0x6a4085:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4085: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4087: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a408a: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a408d: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0xf) | 0) >>> 0, R.logic(R.m.u8(((R.edx + R.eax + 0xf) | 0) >>> 0) | 0x4, 8)); // 6a408f: or byte ptr [edx + eax + 0xf], 4
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 6a4094: lea eax, [edx + eax + 0xe]
        pc = 0x6a413f; continue; // 6a4098: jmp 0x6a413f
      case 0x6a409d:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a409d: add edx, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a40a0: cmp eax, edx
        if (!R.cLE) { pc = 0x6a413f; continue; } // 6a40a2: jg 0x6a413f
        pc = 0x6a40a8; continue;
      case 0x6a40a8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a40a8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a40aa: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a40ad: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a40b0: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0) ^ 0x80, 16)); // 6a40b2: xor word ptr [edx + eax + 0xe], 0x80
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 6a40b9: lea eax, [edx + eax + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a40bd: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a40bf: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a40c2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a40c5: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0) ^ 0x200, 16)); // 6a40c7: xor word ptr [edx + eax + 0xe], 0x200
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 6a40ce: lea eax, [edx + eax + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a40d2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a40d4: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a40d7: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a40da: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0xf) | 0) >>> 0, R.logic(R.m.u8(((R.edx + R.eax + 0xf) | 0) >>> 0) | 0x1, 8)); // 6a40dc: or byte ptr [edx + eax + 0xf], 1
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 6a40e1: lea eax, [edx + eax + 0xe]
        pc = 0x6a413f; continue; // 6a40e5: jmp 0x6a413f
      case 0x6a40e7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a40e7: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a40e9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a40ec: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a40ef: mov eax, dword ptr [edi]
        R.m.w32(((R.edx + R.eax + 0x2c) | 0) >>> 0, 0x8); // 6a40f1: mov dword ptr [edx + eax + 0x2c], 8
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a40f9: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a40fb: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a40fe: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4101: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0xe) | 0) >>> 0, R.logic(R.m.u8(((R.edx + R.eax + 0xe) | 0) >>> 0) | 0x40, 8)); // 6a4103: or byte ptr [edx + eax + 0xe], 0x40
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 6a4108: lea eax, [edx + eax + 0xe]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a410c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a410e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a4111: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4114: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4116: mov cx, word ptr [edx + eax + 0xe]
        R.push((R.ecx >>> 0)); // 6a411b: push ecx
        R.push((R.esi >>> 0)); // 6a411c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6a411d: mov ecx, edi
        R.call(0x6a4a20, { n: 2, thisEcx: false, calleeClean: true }); // 6a411f: call 0x6a4a20
        R.edi = (R.pop()) | 0; // 6a4124: pop edi
        R.esi = (R.pop()) | 0; // 6a4125: pop esi
        R.ebp = (R.pop()) | 0; // 6a4126: pop ebp
        R.ebx = (R.pop()) | 0; // 6a4127: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6a4128: add esp, 0x10
        return R.ret(2); // 6a412b: ret 8
      case 0x6a412e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a412e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4130: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4132: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a4135: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0xe) | 0) >>> 0, 0x10); // 6a4138: mov word ptr [eax + ecx + 0xe], 0x10
        pc = 0x6a413f; continue;
      case 0x6a413f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a413f: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a4143: test al, al
        if (R.zf) { pc = 0x6a415f; continue; } // 6a4145: je 0x6a415f
        pc = 0x6a4147; continue;
      case 0x6a4147:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4147: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4149: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a414b: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a414e: lea eax, [eax + edx*8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4151: mov dx, word ptr [eax + ecx + 0xe]
        R.ecx = ((R.edi >>> 0)) | 0; // 6a4156: mov ecx, edi
        R.push((R.edx >>> 0)); // 6a4158: push edx
        R.push((R.esi >>> 0)); // 6a4159: push esi
        R.call(0x6a4a20, { n: 2, thisEcx: false, calleeClean: true }); // 6a415a: call 0x6a4a20
        pc = 0x6a415f; continue;
      case 0x6a415f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a415f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4161: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a4164: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4167: mov eax, dword ptr [edi]
        R.ebp = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6a4169: lea ebp, [edx + eax + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a416d: mov ax, word ptr [edx + eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 6a4172: cmp ax, 0x1964
        if (!R.cL) { pc = 0x6a4244; continue; } // 6a4176: jge 0x6a4244
        pc = 0x6a417c; continue;
      case 0x6a417c:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a417c: movsx ecx, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6a417f: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a4183: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 5.0; // 6a4187: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] + 27500.0; // 6a418d: fadd qword ptr [0x96d288]
        R.st[0] = R.st[0] * 0.1; // 6a4193: fmul qword ptr [0x967880]
        R.ftol(); // 6a4199: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6a419e: mov word ptr [ebp], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a41a2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a41a4: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a41a6: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a41a9: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a41ac: movsx edx, word ptr [eax + ecx + 8]
        R.ebp = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 6a41b1: lea ebp, [eax + ecx + 8]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6a41b5: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a41b9: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 5.0; // 6a41bd: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] + 25000.0; // 6a41c3: fadd qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.1; // 6a41c9: fmul qword ptr [0x967880]
        R.ftol(); // 6a41cf: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6a41d4: mov word ptr [ebp], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a41d8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a41da: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a41dd: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a41e0: mov eax, dword ptr [edi]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a41e2: movsx ecx, word ptr [edx + eax + 0xa]
        R.ebp = (((R.edx + R.eax + 0xa) | 0)) | 0; // 6a41e7: lea ebp, [edx + eax + 0xa]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6a41eb: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a41ef: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 5.0; // 6a41f3: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] + 25000.0; // 6a41f9: fadd qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.1; // 6a41ff: fmul qword ptr [0x967880]
        R.ftol(); // 6a4205: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6a420a: mov word ptr [ebp], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a420e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4210: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4212: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a4215: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((R.eax + R.ecx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a4218: movsx edx, word ptr [eax + ecx + 0xc]
        R.ebp = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 6a421d: lea ebp, [eax + ecx + 0xc]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6a4221: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a4225: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 5.0; // 6a4229: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] + 25000.0; // 6a422f: fadd qword ptr [0x9688d0]
        R.st[0] = R.st[0] * 0.1; // 6a4235: fmul qword ptr [0x967880]
        R.ftol(); // 6a423b: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6a4240: mov word ptr [ebp], ax
        pc = 0x6a4244; continue;
      case 0x6a4244:
        R.push((R.esi >>> 0)); // 6a4244: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a4245: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a424a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a424d: test eax, eax
        if (!R.zf) { pc = 0x6a4278; continue; } // 6a424f: jne 0x6a4278
        pc = 0x6a4251; continue;
      case 0x6a4251:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 6a4251: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 6a4257: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 6a4258: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a425d: test eax, eax
        if (R.zf) { pc = 0x6a4278; continue; } // 6a425f: je 0x6a4278
        pc = 0x6a4261; continue;
      case 0x6a4261:
        R.ecx = ((R.eax >>> 0)) | 0; // 6a4261: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 6a4263: call 0x5986b0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4268: mov ecx, dword ptr [esi]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6a426a: lea edx, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 6a426d: lea ecx, [ecx + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4270: mov edx, dword ptr [edi]
        R.m.w8(((R.ecx + R.edx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6a4272: mov byte ptr [ecx + edx + 1], al
        pc = 0x6a4287; continue; // 6a4276: jmp 0x6a4287
      case 0x6a4278:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4278: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a427a: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a427d: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4280: mov eax, dword ptr [edi]
        R.m.w8(((R.edx + R.eax + 0x1) | 0) >>> 0, 0x0); // 6a4282: mov byte ptr [edx + eax + 1], 0
        pc = 0x6a4287; continue;
      case 0x6a4287:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a4287: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a428d: test eax, eax
        if (R.zf) { pc = 0x6a4337; continue; } // 6a428f: je 0x6a4337
        pc = 0x6a4295; continue;
      case 0x6a4295:
        R.ebx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6a4295: mov ebx, dword ptr [eax + 0x69]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6a4298: test ebx, ebx
        if (R.zf) { pc = 0x6a4337; continue; } // 6a429a: je 0x6a4337
        pc = 0x6a42a0; continue;
      case 0x6a42a0:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a42a0: mov bp, word ptr [ebx + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a42a4: mov ax, word ptr [esi + 0x80]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6a42ab: cmp bp, ax
        if (!R.cL) { pc = 0x6a4337; continue; } // 6a42ae: jge 0x6a4337
        pc = 0x6a42b4; continue;
      case 0x6a42b4:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a42b4: movsx ecx, ax
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a42b7: movsx edx, bp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6a42ba: sub ecx, edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6a42bc: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a42c0: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.1; // 6a42c4: fmul qword ptr [0x969518]
        R.ftol(); // 6a42ca: call 0x945640
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6a42cf: sub ebp, eax
        R.ecx = (0x2710) | 0; // 6a42d1: mov ecx, 0x2710
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6a42d6: mov word ptr [ebx + 0xa], bp
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a42da: mov eax, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6a42e0: mov eax, dword ptr [eax + 0x69]
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6a42e3: cmp word ptr [eax + 0xa], cx
        if (R.cLE) { pc = 0x6a42ed; continue; } // 6a42e7: jle 0x6a42ed
        pc = 0x6a42e9; continue;
      case 0x6a42e9:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6a42e9: mov word ptr [eax + 0xa], cx
        pc = 0x6a42ed; continue;
      case 0x6a42ed:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a42ed: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a42f3: movsx edx, word ptr [esi + 0x80]
        R.ebx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6a42fa: mov ebx, dword ptr [ecx + 0x69]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a42fd: mov bp, word ptr [ebx + 0xc]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a4301: movsx eax, bp
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6a4304: sub edx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6a4306: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a430a: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.05; // 6a430e: fmul qword ptr [0x96d280]
        R.ftol(); // 6a4314: call 0x945640
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6a4319: sub ebp, eax
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6a431b: mov word ptr [ebx + 0xc], bp
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a431f: mov ecx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6a4325: mov eax, dword ptr [ecx + 0x69]
        R.ecx = (0x2710) | 0; // 6a4328: mov ecx, 0x2710
        R.sub(R.m.u16(((R.eax + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6a432d: cmp word ptr [eax + 0xc], cx
        if (R.cLE) { pc = 0x6a4337; continue; } // 6a4331: jle 0x6a4337
        pc = 0x6a4333; continue;
      case 0x6a4333:
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6a4333: mov word ptr [eax + 0xc], cx
        pc = 0x6a4337; continue;
      case 0x6a4337:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a4337: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a433d: test eax, eax
        if (R.zf) { pc = 0x6a4379; continue; } // 6a433f: je 0x6a4379
        pc = 0x6a4341; continue;
      case 0x6a4341:
        R.ebx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6a4341: mov ebx, dword ptr [eax + 0x69]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6a4344: test ebx, ebx
        if (R.zf) { pc = 0x6a4379; continue; } // 6a4346: je 0x6a4379
        pc = 0x6a4348; continue;
      case 0x6a4348:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a4348: mov ax, word ptr [esi + 0x80]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a434f: mov bp, word ptr [ebx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6a4353: cmp ax, bp
        if (R.cLE) { pc = 0x6a4379; continue; } // 6a4356: jle 0x6a4379
        pc = 0x6a4358; continue;
      case 0x6a4358:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a4358: movsx edx, ax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6a435b: movsx eax, bp
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6a435e: sub edx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6a4360: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6a4364: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.1; // 6a4368: fmul qword ptr [0x969518]
        R.ftol(); // 6a436e: call 0x945640
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6a4373: sub ebp, eax
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6a4375: mov word ptr [ebx + 0xa], bp
        pc = 0x6a4379; continue;
      case 0x6a4379:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a4379: mov eax, dword ptr [esi + 0xcf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a437f: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6a4381: cmp eax, edx
        if (R.zf) { pc = 0x6a43a1; continue; } // 6a4383: je 0x6a43a1
        pc = 0x6a4385; continue;
      case 0x6a4385:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6a4385: mov ecx, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a438b: mov ebx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 6a438d: add ecx, -0x10
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 6a4390: cmp ebx, ecx
        if (R.cL) { pc = 0x6a43a1; continue; } // 6a4392: jl 0x6a43a1
        pc = 0x6a4394; continue;
      case 0x6a4394:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a4394: mov cl, byte ptr [eax + 0x59]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6a4397: cmp cl, 0x14
        if (!R.cL) { pc = 0x6a43a1; continue; } // 6a439a: jge 0x6a43a1
        pc = 0x6a439c; continue;
      case 0x6a439c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6a439c: inc cl
        R.m.w8(((R.eax + 0x59) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6a439e: mov byte ptr [eax + 0x59], cl
        pc = 0x6a43a1; continue;
      case 0x6a43a1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43a1: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a43a3: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a43a6: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a43a9: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 6a43ab: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a43af: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6a43b1: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6a43b4: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43b6: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a43b8: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a43bb: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a43be: mov ecx, dword ptr [edi]
        R.m.w8(((R.eax + R.ecx + 0x4) | 0) >>> 0, 0x0); // 6a43c0: mov byte ptr [eax + ecx + 4], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43c5: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a43c7: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a43ca: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a43cd: mov ecx, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a43cf: mov bl, byte ptr [eax + ecx + 3]
        R.eax = (((R.eax + R.ecx + 0x3) | 0)) | 0; // 6a43d3: lea eax, [eax + ecx + 3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 6a43d7: and bl, 0xe1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6a43da: mov byte ptr [eax], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43dc: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a43de: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a43e1: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a43e4: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 6a43e6: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a43ea: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 6a43ec: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6a43ef: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43f1: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a43f3: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a43f6: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a43f9: mov ecx, dword ptr [edi]
        R.m.w32(((R.eax + R.ecx + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6a43fb: mov dword ptr [eax + ecx + 0x28], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a43ff: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4401: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a4404: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4407: mov ecx, dword ptr [edi]
        R.m.w8(((R.eax + R.ecx + 0x5) | 0) >>> 0, 0x0); // 6a4409: mov byte ptr [eax + ecx + 5], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a440e: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4410: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a4413: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4416: mov ecx, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a4418: mov bl, byte ptr [eax + ecx + 3]
        R.eax = (((R.eax + R.ecx + 0x3) | 0)) | 0; // 6a441c: lea eax, [eax + ecx + 3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6a4420: and bl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6a4423: mov byte ptr [eax], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4425: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a4427: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a442a: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a442d: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.ecx + 0x40) | 0)) | 0; // 6a442f: lea eax, [eax + ecx + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a4433: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 6a4435: and cl, 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6a4438: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a443a: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a443c: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a443f: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4442: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6a4444: mov word ptr [eax + ecx + 0x12], dx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4449: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a444b: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a444e: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4451: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6a4453: mov word ptr [eax + ecx + 0x14], dx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4458: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a445a: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a445d: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a4460: mov ecx, dword ptr [edi]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6a4462: mov word ptr [eax + ecx + 0x16], dx
        R.ecx = (R.m.u32(((0xae2a3c) | 0) >>> 0)) | 0; // 6a4467: mov ecx, dword ptr [0xae2a3c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6a446d: cmp ecx, edx
        if (R.zf) { pc = 0x6a4477; continue; } // 6a446f: je 0x6a4477
        pc = 0x6a4471; continue;
      case 0x6a4471:
        R.push((R.esi >>> 0)); // 6a4471: push esi
        R.call(0x5a5930, { n: 1, thisEcx: true, calleeClean: true }); // 6a4472: call 0x5a5930
        pc = 0x6a4477; continue;
      case 0x6a4477:
        R.edi = (R.pop()) | 0; // 6a4477: pop edi
        R.esi = (R.pop()) | 0; // 6a4478: pop esi
        R.ebp = (R.pop()) | 0; // 6a4479: pop ebp
        R.ebx = (R.pop()) | 0; // 6a447a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6a447b: add esp, 0x10
        return R.ret(2); // 6a447e: ret 8
      default: throw new Error(`f_6a3770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
