// 0x5e42e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e42e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e42e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e42e0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e42e0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x94, 32)) | 0; // 5e42e5: sub esp, 0x94
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e42eb: test eax, eax
        R.push((R.ebx >>> 0)); // 5e42ed: push ebx
        R.push((R.esi >>> 0)); // 5e42ee: push esi
        R.push((R.edi >>> 0)); // 5e42ef: push edi
        if (!R.zf) { pc = 0x5e454d; continue; } // 5e42f0: jne 0x5e454d
        pc = 0x5e42f6; continue;
      case 0x5e42f6:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e42f6: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e42fb: test eax, eax
        if (R.zf) { pc = 0x5e454d; continue; } // 5e42fd: je 0x5e454d
        pc = 0x5e4303; continue;
      case 0x5e4303:
        R.ecx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 5e4303: mov ecx, dword ptr [esp + 0xb0]
        R.edx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e430a: mov edx, dword ptr [esp + 0xac]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5e4311: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5e4315: push eax
        R.eax = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e4316: mov eax, dword ptr [esp + 0xac]
        R.push((R.ecx >>> 0)); // 5e431d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e431e: mov ecx, dword ptr [esp + 0xac]
        R.push((R.edx >>> 0)); // 5e4325: push edx
        R.push((R.eax >>> 0)); // 5e4326: push eax
        R.push((R.ecx >>> 0)); // 5e4327: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e4328: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e432d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e4330: test eax, eax
        if (R.zf) { pc = 0x5e454d; continue; } // 5e4332: je 0x5e454d
        pc = 0x5e4338; continue;
      case 0x5e4338:
        R.sub(R.m.u16(((0xb0be2e) | 0) >>> 0), 0x0, 16); // 5e4338: cmp word ptr [0xb0be2e], 0
        if (!R.zf) { pc = 0x5e44bf; continue; } // 5e4340: jne 0x5e44bf
        pc = 0x5e4346; continue;
      case 0x5e4346:
        R.edi = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e4346: mov edi, dword ptr [0xae3170]
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e434c: mov esi, dword ptr [0xae316c]
        R.ecx = (0xaebe30) | 0; // 5e4352: mov ecx, 0xaebe30
        R.push((R.ebp >>> 0)); // 5e4357: push ebp
        R.ebp = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e4358: mov ebp, dword ptr [0xae3168]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e435e: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e4366: mov dword ptr [esp + 0x14], ecx
        pc = 0x5e436a; continue;
      case 0x5e436a:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e436a: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e436f: test eax, eax
        if (R.zf) { pc = 0x5e437a; continue; } // 5e4371: je 0x5e437a
        pc = 0x5e4373; continue;
      case 0x5e4373:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e4373: xor eax, eax
        pc = 0x5e449f; continue; // 5e4375: jmp 0x5e449f
      case 0x5e437a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e437a: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (((R.ebp + 0x1) | 0)) | 0; // 5e437e: lea ebx, [ebp + 1]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e4381: and ecx, 0xffff
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4387: xor edx, edx
        R.eax = ((R.ecx >>> 0)) | 0; // 5e4389: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 5e438b: and eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e438d: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e4390: div ebx
        R.ebx = (((R.esi + 0x1) | 0)) | 0; // 5e4392: lea ebx, [esi + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4395: xor edx, edx
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e4397: mov byte ptr [esp + 0x30], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e439b: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e439d: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e439f: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e43a2: div ebx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e43a4: xor edx, edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e43a6: mov byte ptr [esp + 0x28], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e43aa: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 5e43ac: and eax, edi
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 5e43ae: lea ecx, [edi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e43b1: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e43b4: div ecx
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e43b6: mov byte ptr [esp + 0x34], al
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e43ba: mov eax, dword ptr [esp + 0x30]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e43be: and eax, 0xff
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5e43c3: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e43c6: lea ecx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 5e43c9: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e43ce: shl ecx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e43d1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e43d3: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e43d6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e43d8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e43db: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e43dd: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e43e1: and eax, 0xff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 5e43e6: mov dword ptr [esp + 0x2c], edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5e43ea: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e43ed: lea ecx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 5e43f0: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e43f5: shl ecx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e43f8: imul ecx
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e43fa: mov eax, dword ptr [esp + 0x34]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e43fe: sar edx, 5
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e4401: and eax, 0xff
        R.ecx = ((R.edx >>> 0)) | 0; // 5e4406: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e4408: shr ecx, 0x1f
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5e440b: lea eax, [eax + eax*2]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e440e: add edx, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 5e4410: mov ebx, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e4412: lea ecx, [eax + eax*4]
        R.eax = (0x51eb851f) | 0; // 5e4415: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e441a: shl ecx, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e441d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e441f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e4422: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e4424: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e4427: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e4429: cmp edx, 0xff
        if (R.cL) { pc = 0x5e4436; continue; } // 5e442f: jl 0x5e4436
        pc = 0x5e4431; continue;
      case 0x5e4431:
        R.edx = (0xff) | 0; // 5e4431: mov edx, 0xff
        pc = 0x5e4436; continue;
      case 0x5e4436:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e4436: cmp ebx, 0xff
        if (R.cL) { pc = 0x5e4443; continue; } // 5e443c: jl 0x5e4443
        pc = 0x5e443e; continue;
      case 0x5e443e:
        R.ebx = (0xff) | 0; // 5e443e: mov ebx, 0xff
        pc = 0x5e4443; continue;
      case 0x5e4443:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e4443: mov eax, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), 0xff, 32); // 5e4447: cmp eax, 0xff
        if (R.cL) { pc = 0x5e4453; continue; } // 5e444c: jl 0x5e4453
        pc = 0x5e444e; continue;
      case 0x5e444e:
        R.eax = (0xff) | 0; // 5e444e: mov eax, 0xff
        pc = 0x5e4453; continue;
      case 0x5e4453:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e4453: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e4476; continue; } // 5e4459: jne 0x5e4476
        pc = 0x5e445b; continue;
      case 0x5e445b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e445b: and al, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e445d: xor cx, cx
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e4460: movzx ax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e4464: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e4466: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e4469: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e446f: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e4471: shl eax, 3
        pc = 0x5e4492; continue; // 5e4474: jmp 0x5e4492
      case 0x5e4476:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e4476: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e447a: xor cx, cx
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e447d: and eax, 0xfff8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e4482: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e4484: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e4487: and ecx, 0xfff8
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e448d: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e448f: shl eax, 2
        pc = 0x5e4492; continue;
      case 0x5e4492:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e4492: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e4496: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e4499: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e449d: or eax, edx
        pc = 0x5e449f; continue;
      case 0x5e449f:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e449f: mov ebx, dword ptr [esp + 0x10]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e44a3: mov word ptr [ecx], ax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e44a6: add ecx, 2
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e44a9: inc ebx
        R.sub((R.ecx >>> 0), 0xb0be2e, 32); // 5e44aa: cmp ecx, 0xb0be2e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5e44b0: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e44b4: mov dword ptr [esp + 0x14], ecx
        if (R.cLE) { pc = 0x5e436a; continue; } // 5e44b8: jle 0x5e436a
        pc = 0x5e44be; continue;
      case 0x5e44be:
        R.ebp = (R.pop()) | 0; // 5e44be: pop ebp
        pc = 0x5e44bf; continue;
      case 0x5e44bf:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e44bf: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e44c4: push 0
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5e44c6: lea edx, [esp + 0x38]
        R.push(0x21); // 5e44ca: push 0x21
        R.push((R.edx >>> 0)); // 5e44cc: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5e44cd: lea edx, [esp + 0x20]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x6c); // 5e44d1: mov dword ptr [esp + 0x40], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e44d9: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e44db: push edx
        R.push((R.eax >>> 0)); // 5e44dc: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e44dd: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e44e0: test eax, eax
        if (!R.zf) { pc = 0x5e454d; continue; } // 5e44e2: jne 0x5e454d
        pc = 0x5e44e4; continue;
      case 0x5e44e4:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e44e4: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e44e8: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5e44ec: mov ecx, dword ptr [esp + 0x58]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5e44f0: cmp ebx, eax
        if (!R.cLE) { pc = 0x5e453d; continue; } // 5e44f2: jg 0x5e453d
        pc = 0x5e44f4; continue;
      case 0x5e44f4:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e44f4: mov esi, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e44f8: mov edi, dword ptr [esp + 0x14]
        pc = 0x5e44fc; continue;
      case 0x5e44fc:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5e44fc: cmp edi, esi
        R.eax = ((R.edi >>> 0)) | 0; // 5e44fe: mov eax, edi
        if (!R.cLE) { pc = 0x5e4523; continue; } // 5e4500: jg 0x5e4523
        pc = 0x5e4502; continue;
      case 0x5e4502:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e4502: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e4504: mov dx, word ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e4507: add ecx, 2
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e450a: inc eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0xaebe30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e450b: mov dx, word ptr [edx*2 + 0xaebe30]
        R.m.w16(((R.ecx + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e4513: mov word ptr [ecx - 2], dx
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e4517: mov esi, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e451b: cmp eax, esi
        if (R.cLE) { pc = 0x5e4502; continue; } // 5e451d: jle 0x5e4502
        pc = 0x5e451f; continue;
      case 0x5e451f:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e451f: mov edi, dword ptr [esp + 0x14]
        pc = 0x5e4523; continue;
      case 0x5e4523:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e4523: mov eax, dword ptr [esp + 0x44]
        R.edx = R.eax < 0 ? -1 : 0; // 5e4527: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e4528: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e452a: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e452c: sub eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e452e: add eax, edi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e4530: inc ebx
        R.ecx = (((R.ecx + R.eax * 2 + -0x2) | 0)) | 0; // 5e4531: lea ecx, [ecx + eax*2 - 2]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e4535: mov eax, dword ptr [esp + 0x20]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5e4539: cmp ebx, eax
        if (R.cLE) { pc = 0x5e44fc; continue; } // 5e453b: jle 0x5e44fc
        pc = 0x5e453d; continue;
      case 0x5e453d:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e453d: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e4542: push 0
        R.push((R.eax >>> 0)); // 5e4544: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e4545: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e4547: call dword ptr [ecx + 0x80]
        pc = 0x5e454d; continue;
      case 0x5e454d:
        R.edi = (R.pop()) | 0; // 5e454d: pop edi
        R.esi = (R.pop()) | 0; // 5e454e: pop esi
        R.ebx = (R.pop()) | 0; // 5e454f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x94, 32)) | 0; // 5e4550: add esp, 0x94
        return R.ret(0); // 5e4556: ret 
      default: throw new Error(`f_5e42e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
