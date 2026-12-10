// 0x5e30e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e2eb0=4, 5e3680=5t, 5e3dd0=5, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e30e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e30e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e30e0:
        R.eax = (0x400c0) | 0; // 5e30e0: mov eax, 0x400c0
        R.esp = (R.esp - R.eax) | 0; // 5e30e5: call 0x945610
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e30ea: mov eax, dword ptr [0xaebe0c]
        R.push((R.ebx >>> 0)); // 5e30ef: push ebx
        R.push((R.ebp >>> 0)); // 5e30f0: push ebp
        R.push((R.esi >>> 0)); // 5e30f1: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e30f2: xor esi, esi
        R.push((R.edi >>> 0)); // 5e30f4: push edi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e30f5: cmp eax, esi
        if (!R.zf) { pc = 0x5e3667; continue; } // 5e30f7: jne 0x5e3667
        pc = 0x5e30fd; continue;
      case 0x5e30fd:
        R.ecx = (0xffff) | 0; // 5e30fd: mov ecx, 0xffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3102: xor eax, eax
        R.edi = (((R.esp + 0xd4) | 0)) | 0; // 5e3104: lea edi, [esp + 0xd4]
        R.m.w32(((R.esp + 0xd0) | 0) >>> 0, (R.esi >>> 0)); // 5e310b: mov dword ptr [esp + 0xd0], esi
        R.str('rep stosd'); // 5e3112: rep stosd dword ptr es:[edi], eax
        R.sub(R.m.u32(((0xaebde4) | 0) >>> 0), (R.esi >>> 0), 32); // 5e3114: cmp dword ptr [0xaebde4], esi
        if (R.zf) { pc = 0x5e3667; continue; } // 5e311a: je 0x5e3667
        pc = 0x5e3120; continue;
      case 0x5e3120:
        R.ebp = (R.m.u32(((R.esp + 0x400e4) | 0) >>> 0)) | 0; // 5e3120: mov ebp, dword ptr [esp + 0x400e4]
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5e3127: cmp ebp, esi
        if (R.zf) { pc = 0x5e3667; continue; } // 5e3129: je 0x5e3667
        pc = 0x5e312f; continue;
      case 0x5e312f:
        R.ecx = (R.m.u32(((R.esp + 0x400e0) | 0) >>> 0)) | 0; // 5e312f: mov ecx, dword ptr [esp + 0x400e0]
        R.edx = (R.m.u32(((R.esp + 0x400dc) | 0) >>> 0)) | 0; // 5e3136: mov edx, dword ptr [esp + 0x400dc]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5e313d: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5e3141: push eax
        R.eax = (R.m.u32(((R.esp + 0x400dc) | 0) >>> 0)) | 0; // 5e3142: mov eax, dword ptr [esp + 0x400dc]
        R.push((R.ecx >>> 0)); // 5e3149: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x400dc) | 0) >>> 0)) | 0; // 5e314a: mov ecx, dword ptr [esp + 0x400dc]
        R.push((R.edx >>> 0)); // 5e3151: push edx
        R.push((R.eax >>> 0)); // 5e3152: push eax
        R.push((R.ecx >>> 0)); // 5e3153: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e3154: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e3159: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e315c: test eax, eax
        if (R.zf) { pc = 0x5e3667; continue; } // 5e315e: je 0x5e3667
        pc = 0x5e3164; continue;
      case 0x5e3164:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e3164: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e3168: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e316c: mov ecx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 5e3170: push esi
        R.push((R.edx >>> 0)); // 5e3171: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e3172: mov edx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 5e3176: push eax
        R.push((R.ecx >>> 0)); // 5e3177: push ecx
        R.push((R.edx >>> 0)); // 5e3178: push edx
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 5e3179: call 0x5e3dd0
        R.ebx = ((R.eax >>> 0)) | 0; // 5e317e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e3180: add esp, 0x14
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5e3183: cmp ebx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 5e3185: mov dword ptr [esp + 0x18], ebx
        if (R.zf) { pc = 0x5e3667; continue; } // 5e3189: je 0x5e3667
        pc = 0x5e318f; continue;
      case 0x5e318f:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5e318f: mov ecx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e3192: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e3195: dec ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5e3196: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 5e319a: mov dword ptr [esp + 0x38], esi
        if (R.sf) { pc = 0x5e352a; continue; } // 5e319e: js 0x5e352a
        pc = 0x5e31a4; continue;
      case 0x5e31a4:
        pc = 0x5e31a8; continue; // 5e31a4: jmp 0x5e31a8
      case 0x5e31a6:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e31a6: xor esi, esi
        pc = 0x5e31a8; continue;
      case 0x5e31a8:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e31a8: mov edx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 5e31aa: mov dword ptr [esp + 0x34], esi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e31ae: dec edx
        if (R.sf) { pc = 0x5e3513; continue; } // 5e31af: js 0x5e3513
        pc = 0x5e31b5; continue;
      case 0x5e31b5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e31b5: mov eax, dword ptr [esp + 0x2c]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e31b9: mov si, word ptr [eax]
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 5e31bc: and esi, 0xffff
        R.eax = (R.m.u32(((R.esp + R.esi * 4 + 0xd0) | 0) >>> 0)) | 0; // 5e31c2: mov eax, dword ptr [esp + esi*4 + 0xd0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e31c9: test eax, eax
        if (!R.zf) { pc = 0x5e34f4; continue; } // 5e31cb: jne 0x5e34f4
        pc = 0x5e31d1; continue;
      case 0x5e31d1:
        R.eax = ((R.ebp >>> 0)) | 0; // 5e31d1: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 5e31d3: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 5e31d4: mov edi, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e31d6: xor edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5e31d8: sub edi, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5e31da: mov dword ptr [esp + 0x14], edi
        R.ecx = (((R.edi + R.edi + 0x2) | 0)) | 0; // 5e31de: lea ecx, [edi + edi + 2]
        R.push((R.ecx >>> 0)); // 5e31e2: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e31e3: call 0x944e46
        R.ecx = ((R.eax >>> 0)) | 0; // 5e31e8: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e31ea: add esp, 4
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e31ed: test ecx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 5e31ef: mov dword ptr [esp + 0x3c], ecx
        R.m.w32(((R.esp + R.esi * 4 + 0xd0) | 0) >>> 0, (R.ecx >>> 0)); // 5e31f3: mov dword ptr [esp + esi*4 + 0xd0], ecx
        if (R.zf) { pc = 0x5e3667; continue; } // 5e31fa: je 0x5e3667
        pc = 0x5e3200; continue;
      case 0x5e3200:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e3200: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e3202: mov dword ptr [esp + 0x10], 0
        if (R.cL) { pc = 0x5e34f4; continue; } // 5e320a: jl 0x5e34f4
        pc = 0x5e3210; continue;
      case 0x5e3210:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3210: xor eax, eax
        R.edx = (((R.edi + R.edi) | 0)) | 0; // 5e3212: lea edx, [edi + edi]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5e3215: mov dword ptr [esp + 0x40], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 5e3219: mov dword ptr [esp + 0x30], edx
        pc = 0x5e3226; continue; // 5e321d: jmp 0x5e3226
      case 0x5e321f:
        R.ebp = (R.m.u32(((R.esp + 0x400e4) | 0) >>> 0)) | 0; // 5e321f: mov ebp, dword ptr [esp + 0x400e4]
        pc = 0x5e3226; continue;
      case 0x5e3226:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e3226: test ebp, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 5e3228: cdq 
        if (R.cLE) { pc = 0x5e337f; continue; } // 5e3229: jle 0x5e337f
        pc = 0x5e322f; continue;
      case 0x5e322f:
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e322f: idiv edi
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e3231: mov byte ptr [esp + 0x44], al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3235: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e323a: test eax, eax
        if (R.zf) { pc = 0x5e324d; continue; } // 5e323c: je 0x5e324d
        pc = 0x5e323e; continue;
      case 0x5e323e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e323e: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3242: xor eax, eax
        R.m.w16(((R.ecx + R.edx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e3244: mov word ptr [ecx + edx*2], ax
        pc = 0x5e34c2; continue; // 5e3248: jmp 0x5e34c2
      case 0x5e324d:
        R.ecx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e324d: mov ecx, dword ptr [0xae3168]
        R.eax = ((R.esi >>> 0)) | 0; // 5e3253: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e3255: and eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3257: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e3259: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e325c: inc ecx
        R.edi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e325d: mov edi, dword ptr [0xae316c]
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e3263: div ecx
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 5e3265: lea ecx, [edi + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3268: xor edx, edx
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e326a: mov byte ptr [esp + 0x58], al
        R.eax = ((R.esi >>> 0)) | 0; // 5e326e: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 5e3270: and eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e3272: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e3275: div ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e3277: mov ecx, dword ptr [0xae3170]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e327d: xor edx, edx
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e327f: mov byte ptr [esp + 0x4c], al
        R.eax = ((R.esi >>> 0)) | 0; // 5e3283: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e3285: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e3287: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e328a: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e328b: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e328d: mov ecx, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5e3291: mov edx, dword ptr [esp + 0x58]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e3295: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e329b: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e32a1: imul edx, ecx
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e32a4: mov byte ptr [esp + 0x5c], al
        R.eax = (0x51eb851f) | 0; // 5e32a8: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e32ad: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e32af: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e32b2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e32b4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e32b7: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e32b9: mov eax, 0x51eb851f
        R.ebp = ((R.edx >>> 0)) | 0; // 5e32be: mov ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e32c0: mov edx, dword ptr [esp + 0x4c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e32c4: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e32ca: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e32cd: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e32cf: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e32d2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e32d4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e32d7: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e32d9: mov eax, 0x51eb851f
        R.ebx = ((R.edx >>> 0)) | 0; // 5e32de: mov ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5e32e0: mov edx, dword ptr [esp + 0x5c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e32e4: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e32ea: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e32ed: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e32ef: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e32f2: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e32f4: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e32f7: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e32f9: cmp edx, 0xff
        if (R.cL) { pc = 0x5e3306; continue; } // 5e32ff: jl 0x5e3306
        pc = 0x5e3301; continue;
      case 0x5e3301:
        R.edx = (0xff) | 0; // 5e3301: mov edx, 0xff
        pc = 0x5e3306; continue;
      case 0x5e3306:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e3306: cmp ebx, 0xff
        if (R.cL) { pc = 0x5e3313; continue; } // 5e330c: jl 0x5e3313
        pc = 0x5e330e; continue;
      case 0x5e330e:
        R.ebx = (0xff) | 0; // 5e330e: mov ebx, 0xff
        pc = 0x5e3313; continue;
      case 0x5e3313:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e3313: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e3319: mov eax, ebp
        if (R.cL) { pc = 0x5e3322; continue; } // 5e331b: jl 0x5e3322
        pc = 0x5e331d; continue;
      case 0x5e331d:
        R.eax = (0xff) | 0; // 5e331d: mov eax, 0xff
        pc = 0x5e3322; continue;
      case 0x5e3322:
        R.sub((R.edi >>> 0), 0x7e0, 32); // 5e3322: cmp edi, 0x7e0
        if (!R.zf) { pc = 0x5e3345; continue; } // 5e3328: jne 0x5e3345
        pc = 0x5e332a; continue;
      case 0x5e332a:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e332a: and al, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e332c: xor cx, cx
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e332f: movzx ax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e3333: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e3335: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e3338: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e333e: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e3340: shl eax, 3
        pc = 0x5e3361; continue; // 5e3343: jmp 0x5e3361
      case 0x5e3345:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e3345: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e3349: xor cx, cx
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e334c: and eax, 0xfff8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e3351: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e3353: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e3356: and ecx, 0xfff8
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e335c: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e335e: shl eax, 2
        pc = 0x5e3361; continue;
      case 0x5e3361:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e3361: mov ecx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3365: mov edi, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e3369: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e336c: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e3370: or eax, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3372: mov edx, dword ptr [esp + 0x10]
        R.m.w16(((R.ecx + R.edx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e3376: mov word ptr [ecx + edx*2], ax
        pc = 0x5e34c2; continue; // 5e337a: jmp 0x5e34c2
      case 0x5e337f:
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e337f: idiv edi
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e3381: mov byte ptr [esp + 0x54], al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3385: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e338a: test eax, eax
        if (R.zf) { pc = 0x5e3395; continue; } // 5e338c: je 0x5e3395
        pc = 0x5e338e; continue;
      case 0x5e338e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e338e: xor eax, eax
        pc = 0x5e34ba; continue; // 5e3390: jmp 0x5e34ba
      case 0x5e3395:
        R.ecx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e3395: mov ecx, dword ptr [0xae3168]
        R.eax = ((R.esi >>> 0)) | 0; // 5e339b: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e339d: and eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e339f: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e33a1: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e33a4: inc ecx
        R.edi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e33a5: mov edi, dword ptr [0xae316c]
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e33ab: div ecx
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 5e33ad: lea ecx, [edi + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e33b0: xor edx, edx
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e33b2: mov byte ptr [esp + 0x60], al
        R.eax = ((R.esi >>> 0)) | 0; // 5e33b6: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 5e33b8: and eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e33ba: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e33bd: div ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e33bf: mov ecx, dword ptr [0xae3170]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e33c5: xor edx, edx
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e33c7: mov byte ptr [esp + 0x48], al
        R.eax = ((R.esi >>> 0)) | 0; // 5e33cb: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e33cd: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e33cf: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e33d2: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e33d3: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5e33d5: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5e33d9: mov edx, dword ptr [esp + 0x60]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e33dd: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e33e3: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e33e9: imul edx, ecx
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e33ec: mov byte ptr [esp + 0x50], al
        R.eax = (0x51eb851f) | 0; // 5e33f0: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e33f5: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e33f7: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e33fa: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e33fc: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e33ff: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e3401: mov eax, 0x51eb851f
        R.ebp = ((R.edx >>> 0)) | 0; // 5e3406: mov ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e3408: mov edx, dword ptr [esp + 0x48]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e340c: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3412: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e3415: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e3417: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e341a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e341c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e341f: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e3421: mov eax, 0x51eb851f
        R.ebx = ((R.edx >>> 0)) | 0; // 5e3426: mov ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e3428: mov edx, dword ptr [esp + 0x50]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e342c: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3432: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e3435: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e3437: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e343a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e343c: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e343f: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e3441: cmp edx, 0xff
        if (R.cL) { pc = 0x5e344e; continue; } // 5e3447: jl 0x5e344e
        pc = 0x5e3449; continue;
      case 0x5e3449:
        R.edx = (0xff) | 0; // 5e3449: mov edx, 0xff
        pc = 0x5e344e; continue;
      case 0x5e344e:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e344e: cmp ebx, 0xff
        if (R.cL) { pc = 0x5e345b; continue; } // 5e3454: jl 0x5e345b
        pc = 0x5e3456; continue;
      case 0x5e3456:
        R.ebx = (0xff) | 0; // 5e3456: mov ebx, 0xff
        pc = 0x5e345b; continue;
      case 0x5e345b:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e345b: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e3461: mov eax, ebp
        if (R.cL) { pc = 0x5e346a; continue; } // 5e3463: jl 0x5e346a
        pc = 0x5e3465; continue;
      case 0x5e3465:
        R.eax = (0xff) | 0; // 5e3465: mov eax, 0xff
        pc = 0x5e346a; continue;
      case 0x5e346a:
        R.sub((R.edi >>> 0), 0x7e0, 32); // 5e346a: cmp edi, 0x7e0
        if (!R.zf) { pc = 0x5e348d; continue; } // 5e3470: jne 0x5e348d
        pc = 0x5e3472; continue;
      case 0x5e3472:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e3472: and al, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e3474: xor cx, cx
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e3477: movzx ax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e347b: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e347d: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e3480: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e3486: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e3488: shl eax, 3
        pc = 0x5e34a9; continue; // 5e348b: jmp 0x5e34a9
      case 0x5e348d:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e348d: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e3491: xor cx, cx
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e3494: and eax, 0xfff8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e3499: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e349b: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e349e: and ecx, 0xfff8
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e34a4: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e34a6: shl eax, 2
        pc = 0x5e34a9; continue;
      case 0x5e34a9:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e34a9: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e34ad: mov ecx, dword ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e34b1: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e34b4: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e34b8: or eax, edx
        pc = 0x5e34ba; continue;
      case 0x5e34ba:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e34ba: mov edx, dword ptr [esp + 0x30]
        R.m.w16(((R.edx + R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e34be: mov word ptr [edx + ecx], ax
        pc = 0x5e34c2; continue;
      case 0x5e34c2:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e34c2: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e34c6: mov eax, dword ptr [esp + 0x40]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e34ca: mov ebp, dword ptr [esp + 0x30]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e34ce: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 5e34cf: add eax, 0x64
        R.ebp = (R.sub((R.ebp >>> 0), 0x2, 32)) | 0; // 5e34d2: sub ebp, 2
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 5e34d5: cmp edx, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5e34d7: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5e34db: mov dword ptr [esp + 0x40], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 5e34df: mov dword ptr [esp + 0x30], ebp
        if (R.cLE) { pc = 0x5e321f; continue; } // 5e34e3: jle 0x5e321f
        pc = 0x5e34e9; continue;
      case 0x5e34e9:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e34e9: mov ebx, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x400e4) | 0) >>> 0)) | 0; // 5e34ed: mov ebp, dword ptr [esp + 0x400e4]
        pc = 0x5e34f4; continue;
      case 0x5e34f4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e34f4: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e34f8: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5e34fa: add eax, 2
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5e34fd: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e3501: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e3505: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e3506: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e3507: cmp eax, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5e3509: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x5e31b5; continue; } // 5e350d: jle 0x5e31b5
        pc = 0x5e3513; continue;
      case 0x5e3513:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e3513: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5e3517: mov edx, dword ptr [ebx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e351a: inc eax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e351b: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e351c: cmp eax, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5e351e: mov dword ptr [esp + 0x38], eax
        if (R.cLE) { pc = 0x5e31a6; continue; } // 5e3522: jle 0x5e31a6
        pc = 0x5e3528; continue;
      case 0x5e3528:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e3528: xor esi, esi
        pc = 0x5e352a; continue;
      case 0x5e352a:
        R.eax = ((R.ebp >>> 0)) | 0; // 5e352a: mov eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5e352c: mov dword ptr [esp + 0x10], esi
        R.edx = R.eax < 0 ? -1 : 0; // 5e3530: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 5e3531: mov edi, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3533: xor edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3535: sub edi, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5e3537: mov dword ptr [esp + 0x14], edi
        if (R.sf) { pc = 0x5e3626; continue; } // 5e353b: js 0x5e3626
        pc = 0x5e3541; continue;
      case 0x5e3541:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3541: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3546: push 0
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 5e3548: lea edx, [esp + 0x68]
        R.push(0x21); // 5e354c: push 0x21
        R.push((R.edx >>> 0)); // 5e354e: push edx
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5e354f: lea edx, [esp + 0x28]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, 0x6c); // 5e3553: mov dword ptr [esp + 0x70], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e355b: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e355d: push edx
        R.push((R.eax >>> 0)); // 5e355e: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e355f: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3562: test eax, eax
        if (!R.zf) { pc = 0x5e3667; continue; } // 5e3564: jne 0x5e3667
        pc = 0x5e356a; continue;
      case 0x5e356a:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e356a: mov ebp, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e356e: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e3572: mov ecx, dword ptr [esp + 0x88]
        R.esi = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e3579: mov esi, dword ptr [ebx + 0xc]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5e357c: cmp ebp, eax
        if (!R.cLE) { pc = 0x5e35e5; continue; } // 5e357e: jg 0x5e35e5
        pc = 0x5e3580; continue;
      case 0x5e3580:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3580: mov ebx, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e3584: mov edi, dword ptr [esp + 0x24]
        pc = 0x5e3588; continue;
      case 0x5e3588:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5e3588: cmp ebx, edi
        R.eax = ((R.ebx >>> 0)) | 0; // 5e358a: mov eax, ebx
        if (!R.cLE) { pc = 0x5e35b9; continue; } // 5e358c: jg 0x5e35b9
        pc = 0x5e358e; continue;
      case 0x5e358e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e358e: mov edi, dword ptr [esp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e3592: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3594: mov dx, word ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e3597: add ecx, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5e359a: add esi, 2
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e359d: inc eax
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0xd0) | 0) >>> 0)) | 0; // 5e359e: mov edx, dword ptr [esp + edx*4 + 0xd0]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e35a5: mov dx, word ptr [edx + edi*2]
        R.m.w16(((R.ecx + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e35a9: mov word ptr [ecx - 2], dx
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e35ad: mov edi, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e35b1: cmp eax, edi
        if (R.cLE) { pc = 0x5e358e; continue; } // 5e35b3: jle 0x5e358e
        pc = 0x5e35b5; continue;
      case 0x5e35b5:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e35b5: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x5e35b9; continue;
      case 0x5e35b9:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5e35b9: mov eax, dword ptr [esp + 0x74]
        R.edx = R.eax < 0 ? -1 : 0; // 5e35bd: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e35be: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e35c0: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e35c2: sub eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e35c4: add eax, ebx
        R.ecx = (((R.ecx + R.eax * 2 + -0x2) | 0)) | 0; // 5e35c6: lea ecx, [ecx + eax*2 - 2]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e35ca: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e35ce: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e35d0: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e35d4: sub edx, edi
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e35d6: add edx, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e35d8: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5e35d9: cmp ebp, eax
        R.esi = (((R.esi + R.edx * 2 + -0x2) | 0)) | 0; // 5e35db: lea esi, [esi + edx*2 - 2]
        if (R.cLE) { pc = 0x5e3588; continue; } // 5e35df: jle 0x5e3588
        pc = 0x5e35e1; continue;
      case 0x5e35e1:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e35e1: mov edi, dword ptr [esp + 0x14]
        pc = 0x5e35e5; continue;
      case 0x5e35e5:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e35e5: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e35ea: push 0
        R.push((R.eax >>> 0)); // 5e35ec: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e35ed: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e35ef: call dword ptr [ecx + 0x80]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e35f5: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e35f9: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e35fd: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5e3601: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e3602: mov edx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 5e3606: push eax
        R.push((R.ecx >>> 0)); // 5e3607: push ecx
        R.push((R.edx >>> 0)); // 5e3608: push edx
        R.call(0x5e2eb0, { n: 4, thisEcx: false, calleeClean: false }); // 5e3609: call 0x5e2eb0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e360e: mov eax, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e3612: mov ebx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e3616: add esp, 0x10
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e3619: inc eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e361a: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e361c: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x5e3541; continue; } // 5e3620: jle 0x5e3541
        pc = 0x5e3626; continue;
      case 0x5e3626:
        R.esi = (((R.esp + 0xd0) | 0)) | 0; // 5e3626: lea esi, [esp + 0xd0]
        R.edi = (0x10000) | 0; // 5e362d: mov edi, 0x10000
        pc = 0x5e3632; continue;
      case 0x5e3632:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e3632: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3634: test eax, eax
        if (R.zf) { pc = 0x5e3641; continue; } // 5e3636: je 0x5e3641
        pc = 0x5e3638; continue;
      case 0x5e3638:
        R.push((R.eax >>> 0)); // 5e3638: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e3639: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e363e: add esp, 4
        pc = 0x5e3641; continue;
      case 0x5e3641:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5e3641: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5e3644: dec edi
        if (!R.zf) { pc = 0x5e3632; continue; } // 5e3645: jne 0x5e3632
        pc = 0x5e3647; continue;
      case 0x5e3647:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e3647: mov eax, dword ptr [ebx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e364a: test eax, eax
        if (R.zf) { pc = 0x5e365e; continue; } // 5e364c: je 0x5e365e
        pc = 0x5e364e; continue;
      case 0x5e364e:
        R.push((R.eax >>> 0)); // 5e364e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e364f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e3654: add esp, 4
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, 0x0); // 5e3657: mov dword ptr [ebx + 0xc], 0
        pc = 0x5e365e; continue;
      case 0x5e365e:
        R.push((R.ebx >>> 0)); // 5e365e: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e365f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e3664: add esp, 4
        pc = 0x5e3667; continue;
      case 0x5e3667:
        R.edi = (R.pop()) | 0; // 5e3667: pop edi
        R.esi = (R.pop()) | 0; // 5e3668: pop esi
        R.ebp = (R.pop()) | 0; // 5e3669: pop ebp
        R.ebx = (R.pop()) | 0; // 5e366a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x400c0, 32)) | 0; // 5e366b: add esp, 0x400c0
        return R.ret(0); // 5e3671: ret 
      default: throw new Error(`f_5e30e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
