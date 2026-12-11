// 0x5c4380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 5c45a0=2c, 5c4b60=4tc, 68d020=0t, 68d0d0=2tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4380:
        R.push(0xffffffff); // 5c4380: push -1
        R.push(0x959fe4); // 5c4382: push 0x959fe4
        R.eax = (0) | 0; // 5c4387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c438d: push eax
        /* fs */ // 5c438e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5c4395: sub esp, 8
        R.push((R.ebx >>> 0)); // 5c4398: push ebx
        R.push((R.ebp >>> 0)); // 5c4399: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c439a: mov ebp, dword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 5c439e: push esi
        R.push((R.edi >>> 0)); // 5c439f: push edi
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c43a0: mov edi, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c43a4: mov ax, word ptr [ebp + 0xe]
        R.ebx = ((R.ecx >>> 0)) | 0; // 5c43a8: mov ebx, ecx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c43aa: mov si, word ptr [edi + 0xe]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c43ae: mov cx, word ptr [edi + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5c43b2: cmp ax, 0xffff
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 5c43b6: mov byte ptr [esp + 0x2c], 0
        if (R.zf) { pc = 0x5c43cf; continue; } // 5c43bb: je 0x5c43cf
        pc = 0x5c43bd; continue;
      case 0x5c43bd:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c43bd: cmp ax, si
        if (R.cLE) { pc = 0x5c43c4; continue; } // 5c43c0: jle 0x5c43c4
        pc = 0x5c43c2; continue;
      case 0x5c43c2:
        R.esi = ((R.eax >>> 0)) | 0; // 5c43c2: mov esi, eax
        pc = 0x5c43c4; continue;
      case 0x5c43c4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c43c4: mov ax, word ptr [ebp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c43c8: cmp ax, cx
        if (!R.cL) { pc = 0x5c43cf; continue; } // 5c43cb: jge 0x5c43cf
        pc = 0x5c43cd; continue;
      case 0x5c43cd:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c43cd: mov ecx, eax
        pc = 0x5c43cf; continue;
      case 0x5c43cf:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c43cf: cmp si, cx
        if (R.cL) { pc = 0x5c43db; continue; } // 5c43d2: jl 0x5c43db
        pc = 0x5c43d4; continue;
      case 0x5c43d4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c43d4: xor eax, eax
        pc = 0x5c4581; continue; // 5c43d6: jmp 0x5c4581
      case 0x5c43db:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c43db: movsx eax, cx
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c43de: movsx ecx, si
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c43e1: sub eax, ecx
        R.push((R.eax >>> 0)); // 5c43e3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c43e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c43e9: add esp, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c43ec: add esi, eax
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5c43ee: lea edx, [esp + 0x10]
        R.ecx = (((R.ebx + 0xa7) | 0)) | 0; // 5c43f2: lea ecx, [ebx + 0xa7]
        R.push((R.esi >>> 0)); // 5c43f8: push esi
        R.push((R.edx >>> 0)); // 5c43f9: push edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5c43fa: mov dword ptr [esp + 0x38], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4402: call 0x54c5b0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c4407: mov dword ptr [esp + 0x20], 0
        pc = 0x5c440f; continue;
      case 0x5c440f:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x5, 8); // 5c440f: cmp byte ptr [esp + 0x2c], 5
        if (R.zf) { pc = 0x5c448c; continue; } // 5c4414: je 0x5c448c
        pc = 0x5c4416; continue;
      case 0x5c4416:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c4416: lea eax, [esp + 0x10]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c441a: mov ecx, ebx
        R.push((R.eax >>> 0)); // 5c441c: push eax
        R.push((R.edi >>> 0)); // 5c441d: push edi
        R.call(0x5c45a0, { n: 2, thisEcx: false, calleeClean: true }); // 5c441e: call 0x5c45a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4423: test eax, eax
        if (!R.zf) { pc = 0x5c4440; continue; } // 5c4425: jne 0x5c4440
        pc = 0x5c4427; continue;
      case 0x5c4427:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c4427: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5c442b: push ecx
        R.push((R.ebp >>> 0)); // 5c442c: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c442d: mov ecx, ebx
        R.call(0x5c45a0, { n: 2, thisEcx: false, calleeClean: true }); // 5c442f: call 0x5c45a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4434: test eax, eax
        if (!R.zf) { pc = 0x5c4440; continue; } // 5c4436: jne 0x5c4440
        pc = 0x5c4438; continue;
      case 0x5c4438:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 5c4438: mov dword ptr [esp + 0x30], 1
        pc = 0x5c4440; continue;
      case 0x5c4440:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4440: mov cl, byte ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c4444: mov eax, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4448: inc cl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c444a: test eax, eax
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c444c: mov byte ptr [esp + 0x2c], cl
        if (R.zf) { pc = 0x5c440f; continue; } // 5c4450: je 0x5c440f
        pc = 0x5c4452; continue;
      case 0x5c4452:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c4452: mov eax, dword ptr [esp + 0x28]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5c4456: lea edx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5c445a: push edx
        R.push((R.ebp >>> 0)); // 5c445b: push ebp
        R.push((R.edi >>> 0)); // 5c445c: push edi
        R.push((R.eax >>> 0)); // 5c445d: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c445e: mov ecx, ebx
        R.call(0x5c4b60, { n: 4, thisEcx: true, calleeClean: true }); // 5c4460: call 0x5c4b60
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 5c4465: mov eax, dword ptr [edi + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4468: test eax, eax
        if (!R.zf) { pc = 0x5c44a5; continue; } // 5c446a: jne 0x5c44a5
        pc = 0x5c446c; continue;
      case 0x5c446c:
        R.push(0xe); // 5c446c: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c446e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4473: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c4476: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c447a: test eax, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 5c447c: mov byte ptr [esp + 0x20], 1
        if (R.zf) { pc = 0x5c449b; continue; } // 5c4481: je 0x5c449b
        pc = 0x5c4483; continue;
      case 0x5c4483:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c4483: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c4485: call 0x68d020
        pc = 0x5c449d; continue; // 5c448a: jmp 0x5c449d
      case 0x5c448c:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c448c: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4490: test eax, eax
        if (!R.zf) { pc = 0x5c4452; continue; } // 5c4492: jne 0x5c4452
        pc = 0x5c4494; continue;
      case 0x5c4494:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c4494: xor eax, eax
        pc = 0x5c4581; continue; // 5c4496: jmp 0x5c4581
      case 0x5c449b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c449b: xor eax, eax
        pc = 0x5c449d; continue;
      case 0x5c449d:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c449d: mov byte ptr [esp + 0x20], 0
        R.m.w32(((R.edi + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c44a2: mov dword ptr [edi + 0x12], eax
        pc = 0x5c44a5; continue;
      case 0x5c44a5:
        R.eax = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 5c44a5: mov eax, dword ptr [ebp + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c44a8: test eax, eax
        if (!R.zf) { pc = 0x5c44d6; continue; } // 5c44aa: jne 0x5c44d6
        pc = 0x5c44ac; continue;
      case 0x5c44ac:
        R.push(0xe); // 5c44ac: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c44ae: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c44b3: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c44b6: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c44ba: test eax, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x2); // 5c44bc: mov byte ptr [esp + 0x20], 2
        if (R.zf) { pc = 0x5c44cc; continue; } // 5c44c1: je 0x5c44cc
        pc = 0x5c44c3; continue;
      case 0x5c44c3:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c44c3: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c44c5: call 0x68d020
        pc = 0x5c44ce; continue; // 5c44ca: jmp 0x5c44ce
      case 0x5c44cc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c44cc: xor eax, eax
        pc = 0x5c44ce; continue;
      case 0x5c44ce:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c44ce: mov byte ptr [esp + 0x20], 0
        R.m.w32(((R.ebp + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c44d3: mov dword ptr [ebp + 0x12], eax
        pc = 0x5c44d6; continue;
      case 0x5c44d6:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c44d6: lea ecx, [esp + 0x10]
        R.push(0x8); // 5c44da: push 8
        R.push((R.ecx >>> 0)); // 5c44dc: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 5c44dd: mov ecx, dword ptr [edi + 0x12]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c44e0: call 0x68d0d0
        R.ecx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 5c44e5: mov ecx, dword ptr [ebp + 0x12]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5c44e8: lea edx, [esp + 0x10]
        R.push(0x8); // 5c44ec: push 8
        R.push((R.edx >>> 0)); // 5c44ee: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c44ef: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c44f4: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c44f7: test eax, eax
        if (!R.zf) { pc = 0x5c4525; continue; } // 5c44f9: jne 0x5c4525
        pc = 0x5c44fb; continue;
      case 0x5c44fb:
        R.push(0xe); // 5c44fb: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c44fd: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4502: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c4505: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4509: test eax, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x3); // 5c450b: mov byte ptr [esp + 0x20], 3
        if (R.zf) { pc = 0x5c451b; continue; } // 5c4510: je 0x5c451b
        pc = 0x5c4512; continue;
      case 0x5c4512:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c4512: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c4514: call 0x68d020
        pc = 0x5c451d; continue; // 5c4519: jmp 0x5c451d
      case 0x5c451b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c451b: xor eax, eax
        pc = 0x5c451d; continue;
      case 0x5c451d:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c451d: mov byte ptr [esp + 0x20], 0
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c4522: mov dword ptr [edi + 0xa], eax
        pc = 0x5c4525; continue;
      case 0x5c4525:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c4525: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c4528: push 4
        R.push((R.ebp >>> 0)); // 5c452a: push ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c452b: call 0x68d0d0
        R.eax = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5c4530: mov eax, dword ptr [ebp + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4533: test eax, eax
        if (!R.zf) { pc = 0x5c4561; continue; } // 5c4535: jne 0x5c4561
        pc = 0x5c4537; continue;
      case 0x5c4537:
        R.push(0xe); // 5c4537: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c4539: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c453e: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c4541: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4545: test eax, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x4); // 5c4547: mov byte ptr [esp + 0x20], 4
        if (R.zf) { pc = 0x5c4557; continue; } // 5c454c: je 0x5c4557
        pc = 0x5c454e; continue;
      case 0x5c454e:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c454e: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c4550: call 0x68d020
        pc = 0x5c4559; continue; // 5c4555: jmp 0x5c4559
      case 0x5c4557:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c4557: xor eax, eax
        pc = 0x5c4559; continue;
      case 0x5c4559:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c4559: mov byte ptr [esp + 0x20], 0
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c455e: mov dword ptr [ebp + 0xa], eax
        pc = 0x5c4561; continue;
      case 0x5c4561:
        R.ecx = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 5c4561: mov ecx, dword ptr [ebp + 0xa]
        R.push(0x4); // 5c4564: push 4
        R.push((R.edi >>> 0)); // 5c4566: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4567: call 0x68d0d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c456c: mov cl, byte ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c456f: inc cl
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c4571: mov byte ptr [edi + 4], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4574: mov al, byte ptr [ebp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4577: inc al
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c4579: mov byte ptr [ebp + 4], al
        R.eax = (0x1) | 0; // 5c457c: mov eax, 1
        pc = 0x5c4581; continue;
      case 0x5c4581:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c4581: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 5c4585: pop edi
        R.esi = (R.pop()) | 0; // 5c4586: pop esi
        R.ebp = (R.pop()) | 0; // 5c4587: pop ebp
        R.ebx = (R.pop()) | 0; // 5c4588: pop ebx
        /* fs */ // 5c4589: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c4590: add esp, 0x14
        return R.ret(3); // 5c4593: ret 0xc
      default: throw new Error(`f_5c4380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
