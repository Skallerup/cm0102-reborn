// 0x5e3730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3730:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3730: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x9c, 32)) | 0; // 5e3735: sub esp, 0x9c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e373b: test eax, eax
        R.push((R.ebx >>> 0)); // 5e373d: push ebx
        R.push((R.ebp >>> 0)); // 5e373e: push ebp
        R.push((R.esi >>> 0)); // 5e373f: push esi
        R.push((R.edi >>> 0)); // 5e3740: push edi
        if (!R.zf) { pc = 0x5e3b3e; continue; } // 5e3741: jne 0x5e3b3e
        pc = 0x5e3747; continue;
      case 0x5e3747:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3747: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e374c: test eax, eax
        if (R.zf) { pc = 0x5e3b3e; continue; } // 5e374e: je 0x5e3b3e
        pc = 0x5e3754; continue;
      case 0x5e3754:
        R.ebp = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 5e3754: mov ebp, dword ptr [esp + 0xbc]
        R.ebx = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 5e375b: mov ebx, dword ptr [esp + 0xb8]
        R.edi = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 5e3762: mov edi, dword ptr [esp + 0xb4]
        R.esi = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 5e3769: mov esi, dword ptr [esp + 0xb0]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5e3770: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5e3774: push eax
        R.push((R.ebp >>> 0)); // 5e3775: push ebp
        R.push((R.ebx >>> 0)); // 5e3776: push ebx
        R.push((R.edi >>> 0)); // 5e3777: push edi
        R.push((R.esi >>> 0)); // 5e3778: push esi
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e3779: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e377e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3781: test eax, eax
        if (R.zf) { pc = 0x5e3b3e; continue; } // 5e3783: je 0x5e3b3e
        pc = 0x5e3789; continue;
      case 0x5e3789:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3789: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e378d: mov eax, dword ptr [esp + 0x20]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e3791: cmp ecx, eax
        if (!R.zf) { pc = 0x5e3821; continue; } // 5e3793: jne 0x5e3821
        pc = 0x5e3799; continue;
      case 0x5e3799:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3799: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e379e: push 0
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5e37a0: lea ecx, [esp + 0x44]
        R.push(0x21); // 5e37a4: push 0x21
        R.push((R.ecx >>> 0)); // 5e37a6: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5e37a7: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x6c); // 5e37ab: mov dword ptr [esp + 0x4c], 0x6c
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e37b3: mov edx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5e37b5: push ecx
        R.push((R.eax >>> 0)); // 5e37b6: push eax
        R.callInd(R.m.u32(((R.edx + 0x64) | 0) >>> 0)); // 5e37b7: call dword ptr [edx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e37ba: test eax, eax
        if (!R.zf) { pc = 0x5e3b3e; continue; } // 5e37bc: jne 0x5e3b3e
        pc = 0x5e37c2; continue;
      case 0x5e37c2:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e37c2: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e37c6: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e37ca: mov esi, dword ptr [esp + 0x64]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5e37ce: cmp edi, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5e37d0: mov ecx, edi
        if (!R.cLE) { pc = 0x5e3b2e; continue; } // 5e37d2: jg 0x5e3b2e
        pc = 0x5e37d8; continue;
      case 0x5e37d8:
        R.eax = (R.m.u32(((R.esp + 0xc0) | 0) >>> 0)) | 0; // 5e37d8: mov eax, dword ptr [esp + 0xc0]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e37df: mov bx, word ptr [esp + 0xc4]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 5e37e7: and eax, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e37ea: mov dword ptr [esp + 0x10], eax
        pc = 0x5e37f4; continue; // 5e37ee: jmp 0x5e37f4
      case 0x5e37f0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e37f0: mov eax, dword ptr [esp + 0x10]
        pc = 0x5e37f4; continue;
      case 0x5e37f4:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e37f4: test eax, eax
        if (!R.zf) { pc = 0x5e3809; continue; } // 5e37f6: jne 0x5e3809
        pc = 0x5e37f8; continue;
      case 0x5e37f8:
        R.eax = ((R.ecx >>> 0)) | 0; // 5e37f8: mov eax, ecx
        R.ebp = (0x6) | 0; // 5e37fa: mov ebp, 6
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e37ff: sub eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3801: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e3802: idiv ebp
        R.sub((R.edx >>> 0), 0x4, 32); // 5e3804: cmp edx, 4
        if (!R.cL) { pc = 0x5e3810; continue; } // 5e3807: jge 0x5e3810
        pc = 0x5e3809; continue;
      case 0x5e3809:
        R.m.w16(((R.esi) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e3809: mov word ptr [esi], bx
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e380c: mov edi, dword ptr [esp + 0x14]
        pc = 0x5e3810; continue;
      case 0x5e3810:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3810: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5e3814: add esi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e3817: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e3818: cmp ecx, eax
        if (R.cLE) { pc = 0x5e37f0; continue; } // 5e381a: jle 0x5e37f0
        pc = 0x5e381c; continue;
      case 0x5e381c:
        pc = 0x5e3b2e; continue; // 5e381c: jmp 0x5e3b2e
      case 0x5e3821:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3821: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3825: mov ecx, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e3829: cmp eax, ecx
        if (!R.zf) { pc = 0x5e38d4; continue; } // 5e382b: jne 0x5e38d4
        pc = 0x5e3831; continue;
      case 0x5e3831:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3831: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3836: push 0
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5e3838: lea edx, [esp + 0x44]
        R.push(0x21); // 5e383c: push 0x21
        R.push((R.edx >>> 0)); // 5e383e: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5e383f: lea edx, [esp + 0x20]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x6c); // 5e3843: mov dword ptr [esp + 0x4c], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e384b: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e384d: push edx
        R.push((R.eax >>> 0)); // 5e384e: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e384f: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3852: test eax, eax
        if (!R.zf) { pc = 0x5e3b3e; continue; } // 5e3854: jne 0x5e3b3e
        pc = 0x5e385a; continue;
      case 0x5e385a:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e385a: mov edi, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e385e: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e3862: mov ecx, dword ptr [esp + 0x64]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5e3866: cmp edi, eax
        R.esi = ((R.edi >>> 0)) | 0; // 5e3868: mov esi, edi
        if (!R.cLE) { pc = 0x5e38b9; continue; } // 5e386a: jg 0x5e38b9
        pc = 0x5e386c; continue;
      case 0x5e386c:
        R.eax = (R.m.u32(((R.esp + 0xc0) | 0) >>> 0)) | 0; // 5e386c: mov eax, dword ptr [esp + 0xc0]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3873: mov bx, word ptr [esp + 0xc4]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 5e387b: and eax, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e387e: mov dword ptr [esp + 0x10], eax
        pc = 0x5e3888; continue; // 5e3882: jmp 0x5e3888
      case 0x5e3884:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3884: mov eax, dword ptr [esp + 0x10]
        pc = 0x5e3888; continue;
      case 0x5e3888:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3888: test eax, eax
        if (!R.zf) { pc = 0x5e389d; continue; } // 5e388a: jne 0x5e389d
        pc = 0x5e388c; continue;
      case 0x5e388c:
        R.eax = ((R.esi >>> 0)) | 0; // 5e388c: mov eax, esi
        R.ebp = (0x6) | 0; // 5e388e: mov ebp, 6
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3893: sub eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3895: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e3896: idiv ebp
        R.sub((R.edx >>> 0), 0x4, 32); // 5e3898: cmp edx, 4
        if (!R.cL) { pc = 0x5e38a4; continue; } // 5e389b: jge 0x5e38a4
        pc = 0x5e389d; continue;
      case 0x5e389d:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e389d: mov word ptr [ecx], bx
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e38a0: mov edi, dword ptr [esp + 0x18]
        pc = 0x5e38a4; continue;
      case 0x5e38a4:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e38a4: mov eax, dword ptr [esp + 0x50]
        R.edx = R.eax < 0 ? -1 : 0; // 5e38a8: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e38a9: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e38ab: sar eax, 1
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e38ad: inc esi
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5e38ae: lea ecx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e38b1: mov eax, dword ptr [esp + 0x20]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e38b5: cmp esi, eax
        if (R.cLE) { pc = 0x5e3884; continue; } // 5e38b7: jle 0x5e3884
        pc = 0x5e38b9; continue;
      case 0x5e38b9:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e38b9: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e38be: push 0
        R.push((R.eax >>> 0)); // 5e38c0: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e38c1: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e38c3: call dword ptr [ecx + 0x80]
        R.edi = (R.pop()) | 0; // 5e38c9: pop edi
        R.esi = (R.pop()) | 0; // 5e38ca: pop esi
        R.ebp = (R.pop()) | 0; // 5e38cb: pop ebp
        R.ebx = (R.pop()) | 0; // 5e38cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x9c, 32)) | 0; // 5e38cd: add esp, 0x9c
        return R.ret(0); // 5e38d3: ret 
      case 0x5e38d4:
        R.edx = (R.m.u32(((0xaebe08) | 0) >>> 0)) | 0; // 5e38d4: mov edx, dword ptr [0xaebe08]
        R.eax = (R.m.u32(((0xaebdd0) | 0) >>> 0)) | 0; // 5e38da: mov eax, dword ptr [0xaebdd0]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5e38df: xor ecx, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e38e1: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5e38e2: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5e38e6: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5e38ea: mov dword ptr [esp + 0x34], ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e38ee: dec eax
        R.push((R.ecx >>> 0)); // 5e38ef: push ecx
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5e38f0: lea ecx, [esp + 0x44]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5e38f4: mov dword ptr [esp + 0x40], eax
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e38f8: mov eax, dword ptr [0xaebde4]
        R.push(0x21); // 5e38fd: push 0x21
        R.push((R.ecx >>> 0)); // 5e38ff: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5e3900: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 5e3904: mov dword ptr [esp + 0x44], edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x6c); // 5e3908: mov dword ptr [esp + 0x4c], 0x6c
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3910: mov edx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5e3912: push ecx
        R.push((R.eax >>> 0)); // 5e3913: push eax
        R.callInd(R.m.u32(((R.edx + 0x64) | 0) >>> 0)); // 5e3914: call dword ptr [edx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3917: test eax, eax
        if (!R.zf) { pc = 0x5e3b3e; continue; } // 5e3919: jne 0x5e3b3e
        pc = 0x5e391f; continue;
      case 0x5e391f:
        R.eax = ((R.ebx >>> 0)) | 0; // 5e391f: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3921: sub eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3923: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 5e3924: mov ecx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 5e3926: mov eax, ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3928: xor ecx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e392a: sub eax, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e392c: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5e392e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e392f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3931: sub eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e3933: cmp ecx, eax
        if (!R.cL) { pc = 0x5e3a39; continue; } // 5e3935: jge 0x5e3a39
        pc = 0x5e393b; continue;
      case 0x5e393b:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5e393b: cmp edi, ebp
        if (R.cLE) { pc = 0x5e394b; continue; } // 5e393d: jle 0x5e394b
        pc = 0x5e393f; continue;
      case 0x5e393f:
        R.eax = ((R.esi >>> 0)) | 0; // 5e393f: mov eax, esi
        R.esi = ((R.ebx >>> 0)) | 0; // 5e3941: mov esi, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 5e3943: mov ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 5e3945: mov eax, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5e3947: mov edi, ebp
        R.ebp = ((R.eax >>> 0)) | 0; // 5e3949: mov ebp, eax
        pc = 0x5e394b; continue;
      case 0x5e394b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e394b: xor edx, edx
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5e394d: cmp ebx, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e394f: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e3952: dec edx
        R.eax = ((R.ebx >>> 0)) | 0; // 5e3953: mov eax, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x2, 32)) | 0; // 5e3955: and edx, 2
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3958: sub eax, esi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e395a: dec edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e395b: mov ecx, ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5e395d: mov dword ptr [esp + 0x28], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3961: sub ecx, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3963: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3964: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3966: sub eax, edx
        R.ebx = (((R.eax + R.eax) | 0)) | 0; // 5e3968: lea ebx, [eax + eax]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e396b: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5e396d: shl eax, 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5e396f: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3973: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 5e3977: mov dword ptr [esp + 0x24], ebx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e397b: sub ebx, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e397d: cmp esi, eax
        if (R.cL) { pc = 0x5e39b9; continue; } // 5e397f: jl 0x5e39b9
        pc = 0x5e3981; continue;
      case 0x5e3981:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e3981: cmp esi, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e39b9; continue; } // 5e3985: jg 0x5e39b9
        pc = 0x5e3987; continue;
      case 0x5e3987:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e3987: cmp edi, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x5e39b9; continue; } // 5e398b: jl 0x5e39b9
        pc = 0x5e398d; continue;
      case 0x5e398d:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 5e398d: cmp edi, dword ptr [esp + 0x20]
        if (!R.cLE) { pc = 0x5e39b9; continue; } // 5e3991: jg 0x5e39b9
        pc = 0x5e3993; continue;
      case 0x5e3993:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e3993: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e3997: mov ecx, dword ptr [esp + 0x64]
        R.edx = R.eax < 0 ? -1 : 0; // 5e399b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e399c: sub eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e399e: mov dx, word ptr [esp + 0xc4]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e39a6: sar eax, 1
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5e39a8: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e39ab: add eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5e39ad: mov dword ptr [esp + 0x10], 1
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e39b5: mov word ptr [ecx + eax*2], dx
        pc = 0x5e39b9; continue;
      case 0x5e39b9:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e39b9: inc edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5e39ba: cmp edi, ebp
        if (!R.cLE) { pc = 0x5e3b2e; continue; } // 5e39bc: jg 0x5e3b2e
        pc = 0x5e39c2; continue;
      case 0x5e39c2:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e39c2: test ebx, ebx
        if (R.cL) { pc = 0x5e39d2; continue; } // 5e39c4: jl 0x5e39d2
        pc = 0x5e39c6; continue;
      case 0x5e39c6:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e39c6: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e39ca: mov eax, dword ptr [esp + 0x2c]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e39ce: add esi, ecx
        pc = 0x5e39d6; continue; // 5e39d0: jmp 0x5e39d6
      case 0x5e39d2:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e39d2: mov eax, dword ptr [esp + 0x24]
        pc = 0x5e39d6; continue;
      case 0x5e39d6:
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e39d6: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e39d8: mov eax, dword ptr [esp + 0x14]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e39dc: cmp esi, eax
        if (R.cL) { pc = 0x5e3a2f; continue; } // 5e39de: jl 0x5e3a2f
        pc = 0x5e39e0; continue;
      case 0x5e39e0:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e39e0: cmp esi, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e3a2f; continue; } // 5e39e4: jg 0x5e3a2f
        pc = 0x5e39e6; continue;
      case 0x5e39e6:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e39e6: cmp edi, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x5e3a2f; continue; } // 5e39ea: jl 0x5e3a2f
        pc = 0x5e39ec; continue;
      case 0x5e39ec:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 5e39ec: cmp edi, dword ptr [esp + 0x20]
        if (!R.cLE) { pc = 0x5e3a2f; continue; } // 5e39f0: jg 0x5e3a2f
        pc = 0x5e39f2; continue;
      case 0x5e39f2:
        R.logic(R.m.u8(((R.esp + 0xc0) | 0) >>> 0) & 0x2, 8); // 5e39f2: test byte ptr [esp + 0xc0], 2
        if (!R.zf) { pc = 0x5e3a0d; continue; } // 5e39fa: jne 0x5e3a0d
        pc = 0x5e39fc; continue;
      case 0x5e39fc:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e39fc: mov eax, dword ptr [esp + 0x10]
        R.ecx = (0x6) | 0; // 5e3a00: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 5e3a05: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e3a06: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 5e3a08: cmp edx, 4
        if (!R.cL) { pc = 0x5e3a2b; continue; } // 5e3a0b: jge 0x5e3a2b
        pc = 0x5e3a0d; continue;
      case 0x5e3a0d:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e3a0d: mov eax, dword ptr [esp + 0x50]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3a11: mov cx, word ptr [esp + 0xc4]
        R.edx = R.eax < 0 ? -1 : 0; // 5e3a19: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3a1a: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e3a1c: mov edx, dword ptr [esp + 0x64]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e3a20: sar eax, 1
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3a22: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3a25: add eax, esi
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5e3a27: mov word ptr [edx + eax*2], cx
        pc = 0x5e3a2b; continue;
      case 0x5e3a2b:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 5e3a2b: inc dword ptr [esp + 0x10]
        pc = 0x5e3a2f; continue;
      case 0x5e3a2f:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e3a2f: inc edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5e3a30: cmp edi, ebp
        if (R.cLE) { pc = 0x5e39c2; continue; } // 5e3a32: jle 0x5e39c2
        pc = 0x5e3a34; continue;
      case 0x5e3a34:
        pc = 0x5e3b2e; continue; // 5e3a34: jmp 0x5e3b2e
      case 0x5e3a39:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e3a39: cmp esi, ebx
        if (R.cLE) { pc = 0x5e3a49; continue; } // 5e3a3b: jle 0x5e3a49
        pc = 0x5e3a3d; continue;
      case 0x5e3a3d:
        R.eax = ((R.esi >>> 0)) | 0; // 5e3a3d: mov eax, esi
        R.esi = ((R.ebx >>> 0)) | 0; // 5e3a3f: mov esi, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 5e3a41: mov ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 5e3a43: mov eax, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5e3a45: mov edi, ebp
        R.ebp = ((R.eax >>> 0)) | 0; // 5e3a47: mov ebp, eax
        pc = 0x5e3a49; continue;
      case 0x5e3a49:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3a49: xor edx, edx
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 5e3a4b: cmp ebp, edi
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e3a4d: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e3a50: dec edx
        R.eax = ((R.ebp >>> 0)) | 0; // 5e3a51: mov eax, ebp
        R.edx = (R.logic((R.edx >>> 0) & 0x2, 32)) | 0; // 5e3a53: and edx, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3a56: sub eax, edi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e3a58: dec edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5e3a59: mov ecx, ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5e3a5b: mov dword ptr [esp + 0x24], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3a5f: sub ecx, esi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3a61: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3a62: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3a64: sub eax, edx
        R.ebp = (((R.eax + R.eax) | 0)) | 0; // 5e3a66: lea ebp, [eax + eax]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e3a69: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5e3a6b: shl eax, 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5e3a6d: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3a71: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 5e3a75: mov dword ptr [esp + 0x28], ebp
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e3a79: sub ebp, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e3a7b: cmp esi, eax
        if (R.cL) { pc = 0x5e3ab7; continue; } // 5e3a7d: jl 0x5e3ab7
        pc = 0x5e3a7f; continue;
      case 0x5e3a7f:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e3a7f: cmp esi, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e3ab7; continue; } // 5e3a83: jg 0x5e3ab7
        pc = 0x5e3a85; continue;
      case 0x5e3a85:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e3a85: cmp edi, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x5e3ab7; continue; } // 5e3a89: jl 0x5e3ab7
        pc = 0x5e3a8b; continue;
      case 0x5e3a8b:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 5e3a8b: cmp edi, dword ptr [esp + 0x20]
        if (!R.cLE) { pc = 0x5e3ab7; continue; } // 5e3a8f: jg 0x5e3ab7
        pc = 0x5e3a91; continue;
      case 0x5e3a91:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e3a91: mov eax, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e3a95: mov ecx, dword ptr [esp + 0x64]
        R.edx = R.eax < 0 ? -1 : 0; // 5e3a99: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3a9a: sub eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3a9c: mov dx, word ptr [esp + 0xc4]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e3aa4: sar eax, 1
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3aa6: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3aa9: add eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5e3aab: mov dword ptr [esp + 0x10], 1
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e3ab3: mov word ptr [ecx + eax*2], dx
        pc = 0x5e3ab7; continue;
      case 0x5e3ab7:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e3ab7: inc esi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e3ab8: cmp esi, ebx
        if (!R.cLE) { pc = 0x5e3b2e; continue; } // 5e3aba: jg 0x5e3b2e
        pc = 0x5e3abc; continue;
      case 0x5e3abc:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e3abc: test ebp, ebp
        if (R.cL) { pc = 0x5e3acc; continue; } // 5e3abe: jl 0x5e3acc
        pc = 0x5e3ac0; continue;
      case 0x5e3ac0:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e3ac0: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e3ac4: mov eax, dword ptr [esp + 0x2c]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e3ac8: add edi, ecx
        pc = 0x5e3ad0; continue; // 5e3aca: jmp 0x5e3ad0
      case 0x5e3acc:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e3acc: mov eax, dword ptr [esp + 0x28]
        pc = 0x5e3ad0; continue;
      case 0x5e3ad0:
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5e3ad0: add ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3ad2: mov eax, dword ptr [esp + 0x14]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e3ad6: cmp esi, eax
        if (R.cL) { pc = 0x5e3b29; continue; } // 5e3ad8: jl 0x5e3b29
        pc = 0x5e3ada; continue;
      case 0x5e3ada:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e3ada: cmp esi, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e3b29; continue; } // 5e3ade: jg 0x5e3b29
        pc = 0x5e3ae0; continue;
      case 0x5e3ae0:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e3ae0: cmp edi, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x5e3b29; continue; } // 5e3ae4: jl 0x5e3b29
        pc = 0x5e3ae6; continue;
      case 0x5e3ae6:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 5e3ae6: cmp edi, dword ptr [esp + 0x20]
        if (!R.cLE) { pc = 0x5e3b29; continue; } // 5e3aea: jg 0x5e3b29
        pc = 0x5e3aec; continue;
      case 0x5e3aec:
        R.logic(R.m.u8(((R.esp + 0xc0) | 0) >>> 0) & 0x2, 8); // 5e3aec: test byte ptr [esp + 0xc0], 2
        if (!R.zf) { pc = 0x5e3b07; continue; } // 5e3af4: jne 0x5e3b07
        pc = 0x5e3af6; continue;
      case 0x5e3af6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3af6: mov eax, dword ptr [esp + 0x10]
        R.ecx = (0x6) | 0; // 5e3afa: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 5e3aff: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e3b00: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 5e3b02: cmp edx, 4
        if (!R.cL) { pc = 0x5e3b25; continue; } // 5e3b05: jge 0x5e3b25
        pc = 0x5e3b07; continue;
      case 0x5e3b07:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e3b07: mov eax, dword ptr [esp + 0x50]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3b0b: mov cx, word ptr [esp + 0xc4]
        R.edx = R.eax < 0 ? -1 : 0; // 5e3b13: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3b14: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e3b16: mov edx, dword ptr [esp + 0x64]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e3b1a: sar eax, 1
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3b1c: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3b1f: add eax, esi
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5e3b21: mov word ptr [edx + eax*2], cx
        pc = 0x5e3b25; continue;
      case 0x5e3b25:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 5e3b25: inc dword ptr [esp + 0x10]
        pc = 0x5e3b29; continue;
      case 0x5e3b29:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e3b29: inc esi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e3b2a: cmp esi, ebx
        if (R.cLE) { pc = 0x5e3abc; continue; } // 5e3b2c: jle 0x5e3abc
        pc = 0x5e3b2e; continue;
      case 0x5e3b2e:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3b2e: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3b33: push 0
        R.push((R.eax >>> 0)); // 5e3b35: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3b36: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x80) | 0) >>> 0)); // 5e3b38: call dword ptr [edx + 0x80]
        pc = 0x5e3b3e; continue;
      case 0x5e3b3e:
        R.edi = (R.pop()) | 0; // 5e3b3e: pop edi
        R.esi = (R.pop()) | 0; // 5e3b3f: pop esi
        R.ebp = (R.pop()) | 0; // 5e3b40: pop ebp
        R.ebx = (R.pop()) | 0; // 5e3b41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x9c, 32)) | 0; // 5e3b42: add esp, 0x9c
        return R.ret(0); // 5e3b48: ret 
      default: throw new Error(`f_5e3730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
