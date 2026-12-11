// 0x6df460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 54cdb0=2tc, 6cbbb0=1tc, 6ce310=7tc, 6e86d0=5t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6df460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6df460;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6df460:
        R.push((R.ebp >>> 0)); // 6df460: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6df461: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6df463: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x38, 32)) | 0; // 6df466: sub esp, 0x38
        R.push((R.ebx >>> 0)); // 6df469: push ebx
        R.push((R.ebp >>> 0)); // 6df46a: push ebp
        R.push((R.esi >>> 0)); // 6df46b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6df46c: mov esi, ecx
        R.push((R.edi >>> 0)); // 6df46e: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6df46f: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6df471: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6df474: mov ecx, dword ptr [esi + 0x33]
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df477: mov edx, dword ptr [esi + 0x12]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6df47a: xor ebp, ebp
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6df47c: mov di, word ptr [eax + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6df483: mov ax, word ptr [ecx + 0x80]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df48a: mov cl, byte ptr [edx + 0x8ea5]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6df490: mov byte ptr [esp + 0x13], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6df495: test cl, cl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6df497: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6df49b: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x6df4a8; continue; } // 6df49f: jne 0x6df4a8
        pc = 0x6df4a1; continue;
      case 0x6df4a1:
        R.ebx = ((R.eax >>> 0)) | 0; // 6df4a1: mov ebx, eax
        pc = 0x6df59d; continue; // 6df4a3: jmp 0x6df59d
      case 0x6df4a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6df4a8: xor dl, dl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6df4aa: mov byte ptr [esp + 0x15], dl
        pc = 0x6df4ae; continue;
      case 0x6df4ae:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df4ae: movsx ecx, dl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x14); // 6df4b1: mov dword ptr [esp + 0x24], 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6df4b9: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df4c0: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6df4c2: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df4c5: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df4c7: mov ecx, dword ptr [esi + 0x12]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6df4ca: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6df4cd: lea edi, [ecx + eax*8 + 0x4796]
        R.edi = (R.add((R.edi >>> 0), 0x69, 32)) | 0; // 6df4d4: add edi, 0x69
        pc = 0x6df4d7; continue;
      case 0x6df4d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df4d7: mov al, byte ptr [edi - 0x50]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df4da: test al, al
        if (R.cL) { pc = 0x6df518; continue; } // 6df4dc: jl 0x6df518
        pc = 0x6df4de; continue;
      case 0x6df4de:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6df4de: test dl, dl
        R.push(0xffffffff); // 6df4e0: push -1
        R.push(0x2); // 6df4e2: push 2
        if (!R.zf) { pc = 0x6df500; continue; } // 6df4e4: jne 0x6df500
        pc = 0x6df4e6; continue;
      case 0x6df4e6:
        R.edx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6df4e6: mov edx, dword ptr [esi + 0x2f]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6df4e9: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 6df4eb: mov ecx, dword ptr [esi + 0x1b]
        R.push((R.edx >>> 0)); // 6df4ee: push edx
        R.push((R.eax >>> 0)); // 6df4ef: push eax
        R.push((R.ecx >>> 0)); // 6df4f0: push ecx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 6df4f1: call 0x6e86d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6df4f6: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6df4f9: add esp, 0x14
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6df4fc: add ebx, edx
        pc = 0x6df518; continue; // 6df4fe: jmp 0x6df518
      case 0x6df500:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6df500: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6df503: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 6df505: mov edx, dword ptr [esi + 0x1b]
        R.push((R.eax >>> 0)); // 6df508: push eax
        R.push((R.ecx >>> 0)); // 6df509: push ecx
        R.push((R.edx >>> 0)); // 6df50a: push edx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 6df50b: call 0x6e86d0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6df510: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6df513: add esp, 0x14
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6df516: add ebp, eax
        pc = 0x6df518; continue;
      case 0x6df518:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6df518: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df51c: mov dl, byte ptr [esp + 0x15]
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6df520: add edi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6df526: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df527: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x6df4d7; continue; } // 6df52b: jne 0x6df4d7
        pc = 0x6df52d; continue;
      case 0x6df52d:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6df52d: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 6df52f: cmp dl, 2
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6df532: mov byte ptr [esp + 0x15], dl
        if (R.cL) { pc = 0x6df4ae; continue; } // 6df536: jl 0x6df4ae
        pc = 0x6df53c; continue;
      case 0x6df53c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df53c: mov al, byte ptr [esi + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df53f: test al, al
        if (!R.zf) { pc = 0x6df567; continue; } // 6df541: jne 0x6df567
        pc = 0x6df543; continue;
      case 0x6df543:
        R.ecx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 6df543: lea ecx, [ebx + ebx*4]
        R.eax = (0x2e8ba2e9) | 0; // 6df546: mov eax, 0x2e8ba2e9
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df54b: lea ebp, [ebp + ebp*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6df54f: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6df552: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df554: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6df556: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6df558: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6df55a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df55d: add edx, ecx
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df55f: lea ecx, [ebp + ebp*4]
        R.edi = ((R.edx >>> 0)) | 0; // 6df563: mov edi, edx
        pc = 0x6df589; continue; // 6df565: jmp 0x6df589
      case 0x6df567:
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df567: lea ebp, [ebp + ebp*4]
        R.eax = (0x2e8ba2e9) | 0; // 6df56b: mov eax, 0x2e8ba2e9
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df570: lea ecx, [ebp + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6df574: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df576: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6df578: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6df57a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6df57c: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df57f: add edx, ecx
        R.ecx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 6df581: lea ecx, [ebx + ebx*4]
        R.edi = ((R.edx >>> 0)) | 0; // 6df584: mov edi, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6df586: lea ecx, [ecx + ecx*4]
        pc = 0x6df589; continue;
      case 0x6df589:
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6df589: shl ecx, 1
        R.eax = (0x2e8ba2e9) | 0; // 6df58b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df590: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6df592: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6df594: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6df596: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df599: add edx, eax
        R.ebx = ((R.edx >>> 0)) | 0; // 6df59b: mov ebx, edx
        pc = 0x6df59d; continue;
      case 0x6df59d:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6df59d: lea ecx, [esp + 0x14]
        R.push(0x0); // 6df5a1: push 0
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 6df5a3: lea edx, [esp + 0x1b]
        R.push((R.ecx >>> 0)); // 6df5a7: push ecx
        R.eax = (((R.esp + 0x1e) | 0)) | 0; // 6df5a8: lea eax, [esp + 0x1e]
        R.push((R.edx >>> 0)); // 6df5ac: push edx
        R.ecx = (((R.esp + 0x1e) | 0)) | 0; // 6df5ad: lea ecx, [esp + 0x1e]
        R.push((R.eax >>> 0)); // 6df5b1: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df5b2: mov al, byte ptr [esi + 0x18]
        R.edx = (((R.esp + 0x21) | 0)) | 0; // 6df5b5: lea edx, [esp + 0x21]
        R.push((R.ecx >>> 0)); // 6df5b9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df5ba: mov ecx, dword ptr [esi + 0x12]
        R.push((R.edx >>> 0)); // 6df5bd: push edx
        R.push((R.eax >>> 0)); // 6df5be: push eax
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6df5bf: call 0x6ce310
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6df5c4: movsx eax, di
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6df5c7: movsx ecx, bx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6df5ca: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6df5ce: sub eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df5d0: mov dword ptr [esp + 0x24], eax
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df5d4: mov ecx, dword ptr [esi + 0x12]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df5d7: fild dword ptr [esp + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6df5db: fild dword ptr [esp + 0x1c]
        R.ebp = (((R.m.u16(((R.ecx + 0x1fc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df5df: movsx ebp, word ptr [ecx + 0x1fc]
        R.st[0] = R.st[0] * 0.0001; // 6df5e6: fmul qword ptr [0x96a5c0]
        R.edx = (((R.m.u16(((R.ecx + 0x206) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df5ec: movsx edx, word ptr [ecx + 0x206]
        R.st[0] = 1.5 - R.st[0]; // 6df5f3: fsubr qword ptr [0x968940]
        R.eax = (((R.m.u16(((R.ecx + 0x210) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df5f9: movsx eax, word ptr [ecx + 0x210]
        R.st[0] = R.st[0] * 6000.0; // 6df600: fmul qword ptr [0x96d300]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6df606: add edx, ebp
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6df608: fdivp st(1)
        R.edi = (((R.edx + R.eax) | 0)) | 0; // 6df60a: lea edi, [edx + eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6df60d: test edi, edi
        R.st[0] = R.st[0] + 1.0; // 6df60f: fadd qword ptr [0x967890]
        if (R.zf) { pc = 0x6df629; continue; } // 6df615: je 0x6df629
        pc = 0x6df617; continue;
      case 0x6df617:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6df617: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6df61a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6df61d: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6df620: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6df621: idiv edi
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6df623: mov byte ptr [esp + 0x15], al
        pc = 0x6df62e; continue; // 6df627: jmp 0x6df62e
      case 0x6df629:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 6df629: mov byte ptr [esp + 0x15], 0
        pc = 0x6df62e; continue;
      case 0x6df62e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6df62e: test edi, edi
        if (R.zf) { pc = 0x6df642; continue; } // 6df630: je 0x6df642
        pc = 0x6df632; continue;
      case 0x6df632:
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df632: lea ebp, [ebp + ebp*4]
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6df636: lea eax, [ebp + ebp*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6df63a: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6df63d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6df63e: idiv edi
        pc = 0x6df644; continue; // 6df640: jmp 0x6df644
      case 0x6df642:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6df642: xor al, al
        pc = 0x6df644; continue;
      case 0x6df644:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df644: mov bl, byte ptr [esi + 0x18]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6df647: test bl, bl
        if (!R.zf) { pc = 0x6df68e; continue; } // 6df649: jne 0x6df68e
        pc = 0x6df64b; continue;
      case 0x6df64b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df64b: test al, al
        if (R.zf) { pc = 0x6df68e; continue; } // 6df64d: je 0x6df68e
        pc = 0x6df64f; continue;
      case 0x6df64f:
        R.edx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df64f: movsx edx, byte ptr [esp + 0x15]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df654: movsx eax, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6df657: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df65b: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df65f: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df663: fild dword ptr [esp + 0x24]
        pc = 0x6df667; continue;
      case 0x6df667:
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6df667: fdivp st(1)
        R.fcom(R.st[0], 1.0); // 6df669: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df66f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df671: test ah, 0x41
        if (!R.zf) { pc = 0x6df680; continue; } // 6df674: jne 0x6df680
        pc = 0x6df676; continue;
      case 0x6df676:
        R.st[0] = R.st[0] + R.st[0]; // 6df676: fadd st(0), st(0)
        R.st[0] = R.st[0] - 1.0; // 6df678: fsub qword ptr [0x967890]
        pc = 0x6df6b7; continue; // 6df67e: jmp 0x6df6b7
      case 0x6df680:
        R.st[0] = R.st[0] * 1.29; // 6df680: fmul qword ptr [0x96d548]
        R.st[0] = R.st[0] - 0.29; // 6df686: fsub qword ptr [0x96d540]
        pc = 0x6df6b7; continue; // 6df68c: jmp 0x6df6b7
      case 0x6df68e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6df68e: cmp bl, 1
        if (!R.zf) { pc = 0x6df6b5; continue; } // 6df691: jne 0x6df6b5
        pc = 0x6df693; continue;
      case 0x6df693:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df693: mov dl, byte ptr [esp + 0x15]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6df697: test dl, dl
        if (R.zf) { pc = 0x6df6b5; continue; } // 6df699: je 0x6df6b5
        pc = 0x6df69b; continue;
      case 0x6df69b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df69b: movsx edx, al
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df69e: movsx eax, byte ptr [esp + 0x15]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6df6a3: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df6a7: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df6ab: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df6af: fild dword ptr [esp + 0x24]
        pc = 0x6df667; continue; // 6df6b3: jmp 0x6df667
      case 0x6df6b5:
        R.fpush(R.st[0]); // 6df6b5: fld st(0)
        pc = 0x6df6b7; continue;
      case 0x6df6b7:
        R.fpush(0.05); // 6df6b7: fld qword ptr [0x967888]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6df6bd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df6bf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df6c1: test ah, 0x41
        if (!R.zf) { pc = 0x6df6d0; continue; } // 6df6c4: jne 0x6df6d0
        pc = 0x6df6c6; continue;
      case 0x6df6c6:
        R.fpop(); // 6df6c6: fstp st(0)
        R.fpush(0.05); // 6df6c8: fld qword ptr [0x967888]
        pc = 0x6df6e7; continue; // 6df6ce: jmp 0x6df6e7
      case 0x6df6d0:
        R.fpush(6.0); // 6df6d0: fld qword ptr [0x969000]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6df6d6: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df6d8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6df6da: test ah, 1
        if (R.zf) { pc = 0x6df6e7; continue; } // 6df6dd: je 0x6df6e7
        pc = 0x6df6df; continue;
      case 0x6df6df:
        R.fpop(); // 6df6df: fstp st(0)
        R.fpush(6.0); // 6df6e1: fld qword ptr [0x969000]
        pc = 0x6df6e7; continue;
      case 0x6df6e7:
        R.edi = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df6e7: movsx edi, word ptr [ecx + 0x8ed0]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 6df6ee: shl edi, 2
        R.eax = (0xa57eb503) | 0; // 6df6f1: mov eax, 0xa57eb503
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df6f6: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6df6f8: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6df6fa: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6df6fd: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6df6ff: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df702: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6df704: cmp dl, 0x14
        if (R.cLE) { pc = 0x6df70b; continue; } // 6df707: jle 0x6df70b
        pc = 0x6df709; continue;
      case 0x6df709:
        R.edx = ((R.edx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6df709: mov dl, 0x14
        pc = 0x6df70b; continue;
      case 0x6df70b:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df70b: movsx edx, dl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6df70e: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df712: fild dword ptr [esp + 0x24]
        R.fpush(25.0); // 6df716: fld qword ptr [0x968890]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df71c: movsx eax, bl
        R.st[0] = R.st[0] - R.st[1]; // 6df71f: fsub st(1)
        R.st[3] = R.st[3] * R.st[0]; R.fpop(); // 6df721: fmulp st(3)
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0x1ad) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df723: movsx edx, byte ptr [eax + ecx + 0x1ad]
        R.st[0] = R.st[0] * R.st[1]; // 6df72b: fmul st(1)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6df72d: mov dword ptr [esp + 0x24], edx
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 6df731: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6df733: fxch st(1)
        R.st[0] = R.st[0] * 0.04; // 6df735: fmul qword ptr [0x968a90]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df73b: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.07; // 6df73f: fmul qword ptr [0x968f68]
        R.st[0] = 1.0 - R.st[0]; // 6df745: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6df74b: fmulp st(1)
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6df74d: fst qword ptr [esp + 0x40]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6df751: fxch st(1)
        R.fpop(); // 6df753: fstp st(0)
        R.fcom(R.st[0], 0.0); // 6df755: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df75b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df75d: test ah, 0x41
        if (R.zf) { pc = 0x6df76e; continue; } // 6df760: je 0x6df76e
        pc = 0x6df762; continue;
      case 0x6df762:
        R.fpop(); // 6df762: fstp st(0)
        R.fpush(0.01); // 6df764: fld qword ptr [0x967898]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6df76a: fst qword ptr [esp + 0x40]
        pc = 0x6df76e; continue;
      case 0x6df76e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df76e: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df772: test al, al
        if (R.zf) { pc = 0x6df7a5; continue; } // 6df774: je 0x6df7a5
        pc = 0x6df776; continue;
      case 0x6df776:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6df776: cmp bl, 1
        if (!R.zf) { pc = 0x6df787; continue; } // 6df779: jne 0x6df787
        pc = 0x6df77b; continue;
      case 0x6df77b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df77b: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df77f: test al, al
        if (R.zf) { pc = 0x6df787; continue; } // 6df781: je 0x6df787
        pc = 0x6df783; continue;
      case 0x6df783:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6df783: add al, 2
        pc = 0x6df7a1; continue; // 6df785: jmp 0x6df7a1
      case 0x6df787:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6df787: test bl, bl
        if (!R.zf) { pc = 0x6df7a5; continue; } // 6df789: jne 0x6df7a5
        pc = 0x6df78b; continue;
      case 0x6df78b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df78b: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df78f: test al, al
        if (R.zf) { pc = 0x6df79b; continue; } // 6df791: je 0x6df79b
        pc = 0x6df793; continue;
      case 0x6df793:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6df793: add al, 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6df795: mov byte ptr [esp + 0x12], al
        pc = 0x6df7a5; continue; // 6df799: jmp 0x6df7a5
      case 0x6df79b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df79b: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6df79f: inc al
        pc = 0x6df7a1; continue;
      case 0x6df7a1:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6df7a1: mov byte ptr [esp + 0x11], al
        pc = 0x6df7a5; continue;
      case 0x6df7a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df7a5: mov al, byte ptr [ecx + 0x8ea5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df7ab: test al, al
        if (R.zf) { pc = 0x6df7e4; continue; } // 6df7ad: je 0x6df7e4
        pc = 0x6df7af; continue;
      case 0x6df7af:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6df7af: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6df7b1: sete al
        R.push((R.eax >>> 0)); // 6df7b4: push eax
        R.fpop(); // 6df7b5: fstp st(0)
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 6df7b7: call 0x6cbbb0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df7bc: mov cl, byte ptr [esi + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6df7bf: mov bl, al
        R.push((R.ecx >>> 0)); // 6df7c1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df7c2: mov ecx, dword ptr [esi + 0x12]
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 6df7c5: call 0x6cbbb0
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6df7ca: sub al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6df7cc: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x6df7e0; continue; } // 6df7d0: je 0x6df7e0
        pc = 0x6df7d2; continue;
      case 0x6df7d2:
        R.edx = ((R.edx & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 6df7d2: mov dl, 0xfe
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df7d4: mov cl, byte ptr [esp + 0x11]
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 6df7d8: imul dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6df7da: add cl, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6df7dc: mov byte ptr [esp + 0x11], cl
        pc = 0x6df7e0; continue;
      case 0x6df7e0:
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 6df7e0: fld qword ptr [esp + 0x40]
        pc = 0x6df7e4; continue;
      case 0x6df7e4:
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df7e4: mov ecx, dword ptr [esi + 0x12]
        R.eax = (0x2e8ba2e9) | 0; // 6df7e7: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6df7ec: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6df7f3: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6df7f5: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6df7f7: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6df7f9: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df7fc: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df7fe: mov al, byte ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6df802: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df806: fild dword ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df80a: test al, al
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6df80c: fstp qword ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6df863; continue; } // 6df810: jne 0x6df863
        pc = 0x6df812; continue;
      case 0x6df812:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df812: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df816: test al, al
        if (!R.zf) { pc = 0x6df863; continue; } // 6df818: jne 0x6df863
        pc = 0x6df81a; continue;
      case 0x6df81a:
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df81a: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df81f: movsx eax, byte ptr [esp + 0x12]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6df824: add edx, eax
        if (!R.zf) { pc = 0x6df863; continue; } // 6df826: jne 0x6df863
        pc = 0x6df828; continue;
      case 0x6df828:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df828: mov al, byte ptr [esi + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6df82b: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df82d: test al, al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6df82f: movsx eax, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6df832: sete dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df835: mov dl, byte ptr [edx + ecx + 0x1ad]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df83c: mov cl, byte ptr [eax + ecx + 0x1ad]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6df843: cmp dl, cl
        if (R.cLE) { pc = 0x6df85b; continue; } // 6df845: jle 0x6df85b
        pc = 0x6df847; continue;
      case 0x6df847:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6df847: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.014925373134328358; // 6df84b: fmul qword ptr [0x96d538]
        R.st[0] = R.st[0] + 1.25; // 6df851: fadd qword ptr [0x968928]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6df857: fmulp st(1)
        pc = 0x6df863; continue; // 6df859: jmp 0x6df863
      case 0x6df85b:
        if (!R.cL) { pc = 0x6df863; continue; } // 6df85b: jge 0x6df863
        pc = 0x6df85d; continue;
      case 0x6df85d:
        R.st[0] = R.st[0] * 0.75; // 6df85d: fmul qword ptr [0x969040]
        pc = 0x6df863; continue;
      case 0x6df863:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df863: movsx ecx, byte ptr [esp + 0x11]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df868: movsx edx, byte ptr [esp + 0x12]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6df86d: sub ecx, edx
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6df86f: mov eax, dword ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6df872: mov dword ptr [esp + 0x24], ecx
        R.ecx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6df876: mov ecx, dword ptr [esi + 0x33]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df879: fild dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6df87d: mov edx, dword ptr [eax + 0x53]
        R.edi = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6df880: mov edi, dword ptr [ecx + 0x53]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6df883: cmp edx, edi
        R.st[0] = R.st[0] * 0.1; // 6df885: fmul qword ptr [0x967880]
        R.st[0] = 1.0 - R.st[0]; // 6df88b: fsubr qword ptr [0x967890]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6df891: fmulp st(1)
        if (R.zf) { pc = 0x6df8a0; continue; } // 6df893: je 0x6df8a0
        pc = 0x6df895; continue;
      case 0x6df895:
        R.st[0] = R.st[0] * 0.9; // 6df895: fmul qword ptr [0x9689d8]
        pc = 0x6dfb74; continue; // 6df89b: jmp 0x6dfb74
      case 0x6df8a0:
        R.ecx = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6df8a0: mov ecx, dword ptr [esi + 0x37]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6df8a3: mov edx, dword ptr [ecx + 0x14]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6df8a6: test edx, edx
        if (R.zf) { pc = 0x6dfb74; continue; } // 6df8a8: je 0x6dfb74
        pc = 0x6df8ae; continue;
      case 0x6df8ae:
        R.edi = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 6df8ae: mov edi, dword ptr [eax + 0x57]
        R.st[0] = R.st[0] + R.st[0]; // 6df8b1: fadd st(0), st(0)
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6df8b3: cmp edx, edi
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6df8b5: fst qword ptr [esp + 0x40]
        if (!R.zf) { pc = 0x6dfb74; continue; } // 6df8b9: jne 0x6dfb74
        pc = 0x6df8bf; continue;
      case 0x6df8bf:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6df8bf: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6df8c1: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6df8c7: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6df8ca: test ecx, ecx
        if (R.zf) { pc = 0x6dfb74; continue; } // 6df8cc: je 0x6dfb74
        pc = 0x6df8d2; continue;
      case 0x6df8d2:
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6df8d2: mov ecx, dword ptr [ecx + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6df8d5: test ecx, ecx
        if (R.zf) { pc = 0x6dfb74; continue; } // 6df8d7: je 0x6dfb74
        pc = 0x6df8dd; continue;
      case 0x6df8dd:
        R.push((R.eax >>> 0)); // 6df8dd: push eax
        R.fpop(); // 6df8de: fstp st(0)
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6df8e0: call 0x4a4850
        R.edi = ((R.eax >>> 0)) | 0; // 6df8e5: mov edi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6df8e7: mov dword ptr [esp + 0x18], 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6df8ef: test edi, edi
        if (R.zf) { pc = 0x6dfb2e; continue; } // 6df8f1: je 0x6dfb2e
        pc = 0x6df8f7; continue;
      case 0x6df8f7:
        R.eax = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 6df8f7: mov eax, dword ptr [edi + 0x55]
        R.ebp = (0x1) | 0; // 6df8fa: mov ebp, 1
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6df8ff: cmp eax, ebp
        if (R.cLE) { pc = 0x6df938; continue; } // 6df901: jle 0x6df938
        pc = 0x6df903; continue;
      case 0x6df903:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 6df903: mov eax, dword ptr [edi + 0x65]
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 6df906: mov ecx, dword ptr [edi + 0x61]
        R.push((R.eax >>> 0)); // 6df909: push eax
        R.push((R.ecx >>> 0)); // 6df90a: push ecx
        R.ecx = (0xae2c90) | 0; // 6df90b: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6df910: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 6df915: cmp eax, 0x1e
        if (!R.cL) { pc = 0x6df938; continue; } // 6df918: jge 0x6df938
        pc = 0x6df91a; continue;
      case 0x6df91a:
        R.eax = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 6df91a: mov eax, dword ptr [edi + 0x2d]
        R.ecx = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 6df91d: mov ecx, dword ptr [edi + 0x55]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6df920: neg eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6df922: neg ecx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6df924: shl eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6df926: cmp ecx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6df928: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x6df932; continue; } // 6df92c: jl 0x6df932
        pc = 0x6df92e; continue;
      case 0x6df92e:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df92e: mov dword ptr [esp + 0x24], eax
        pc = 0x6df932; continue;
      case 0x6df932:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df932: fild dword ptr [esp + 0x24]
        pc = 0x6df96c; continue; // 6df936: jmp 0x6df96c
      case 0x6df938:
        R.sub(R.m.u32(((R.edi + 0x41) | 0) >>> 0), (R.ebp >>> 0), 32); // 6df938: cmp dword ptr [edi + 0x41], ebp
        if (R.cLE) { pc = 0x6df970; continue; } // 6df93b: jle 0x6df970
        pc = 0x6df93d; continue;
      case 0x6df93d:
        R.edx = (R.m.u32(((R.edi + 0x51) | 0) >>> 0)) | 0; // 6df93d: mov edx, dword ptr [edi + 0x51]
        R.eax = (R.m.u32(((R.edi + 0x4d) | 0) >>> 0)) | 0; // 6df940: mov eax, dword ptr [edi + 0x4d]
        R.push((R.edx >>> 0)); // 6df943: push edx
        R.push((R.eax >>> 0)); // 6df944: push eax
        R.ecx = (0xae2c90) | 0; // 6df945: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6df94a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xa, 32); // 6df94f: cmp eax, 0xa
        if (!R.cL) { pc = 0x6df970; continue; } // 6df952: jge 0x6df970
        pc = 0x6df954; continue;
      case 0x6df954:
        R.eax = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 6df954: mov eax, dword ptr [edi + 0x19]
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 6df957: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6df95a: shl eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6df95c: cmp ecx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6df95e: mov dword ptr [esp + 0x24], ecx
        if (!R.cLE) { pc = 0x6df968; continue; } // 6df962: jg 0x6df968
        pc = 0x6df964; continue;
      case 0x6df964:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6df964: mov dword ptr [esp + 0x24], eax
        pc = 0x6df968; continue;
      case 0x6df968:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6df968: fild dword ptr [esp + 0x24]
        pc = 0x6df96c; continue;
      case 0x6df96c:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6df96c: fstp dword ptr [esp + 0x18]
        pc = 0x6df970; continue;
      case 0x6df970:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6df970: fld dword ptr [esp + 0x18]
        R.ecx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df974: movsx ecx, byte ptr [esi + 0x18]
        R.st[0] = Math.abs(R.st[0]); // 6df978: fabs 
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6df97a: fmul dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6df97e: mov edx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df981: mov al, byte ptr [ecx + edx + 0x1ad]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6df988: fstp dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6df98c: test al, al
        if (!R.zf) { pc = 0x6df9a9; continue; } // 6df98e: jne 0x6df9a9
        pc = 0x6df990; continue;
      case 0x6df990:
        R.fpush(0.0); // 6df990: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 6df996: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6df99a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6df99c: test ah, 0x41
        if (!R.zf) { pc = 0x6df9a9; continue; } // 6df99f: jne 0x6df9a9
        pc = 0x6df9a1; continue;
      case 0x6df9a1:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6df9a1: mov dword ptr [esp + 0x18], 0
        pc = 0x6df9a9; continue;
      case 0x6df9a9:
        R.sub(R.m.u8(((R.edi + 0x72) | 0) >>> 0), 0x5, 8); // 6df9a9: cmp byte ptr [edi + 0x72], 5
        if (!R.cf) { pc = 0x6dfb2e; continue; } // 6df9ad: jae 0x6dfb2e
        pc = 0x6df9b3; continue;
      case 0x6df9b3:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df9b3: movsx eax, byte ptr [esp + 0x11]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6df9b8: movsx ecx, byte ptr [esp + 0x12]
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6df9bd: sub eax, 3
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6df9c0: cmp eax, ecx
        if (!R.cL) { pc = 0x6dfb2e; continue; } // 6df9c2: jge 0x6dfb2e
        pc = 0x6df9c8; continue;
      case 0x6df9c8:
        R.edx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6df9c8: mov edx, dword ptr [esi + 0x33]
        R.eax = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6df9cb: mov eax, dword ptr [esi + 0x37]
        R.push((R.edx >>> 0)); // 6df9ce: push edx
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6df9cf: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6df9d5: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6df9d7: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6df9da: mov ecx, dword ptr [eax + 8]
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6df9dd: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6df9e2: test eax, eax
        if (R.zf) { pc = 0x6dfb2e; continue; } // 6df9e4: je 0x6dfb2e
        pc = 0x6df9ea; continue;
      case 0x6df9ea:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df9ea: mov bl, byte ptr [eax + 0x72]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6df9ed: mov al, byte ptr [edi + 0x72]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6df9f0: cmp bl, al
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6df9f2: mov byte ptr [esp + 0x1c], al
        if (R.cBE) { pc = 0x6dfb2e; continue; } // 6df9f6: jbe 0x6dfb2e
        pc = 0x6df9fc; continue;
      case 0x6df9fc:
        R.eax = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6df9fc: mov eax, dword ptr [esi + 0x37]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6df9ff: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dfa05: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6dfa07: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dfa0a: mov cx, word ptr [ecx + 0x3e]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6dfa0e: test cx, cx
        if (R.cLE) { pc = 0x6dfa2a; continue; } // 6dfa11: jle 0x6dfa2a
        pc = 0x6dfa13; continue;
      case 0x6dfa13:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6dfa13: movsx edx, cx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6dfa16: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dfa1a: fild dword ptr [esp + 0x24]
        R.st[0] = 22.0 / R.st[0]; // 6dfa1e: fdivr qword ptr [0x96af40]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfa24: fstp qword ptr [esp + 0x30]
        pc = 0x6dfa3a; continue; // 6dfa28: jmp 0x6dfa3a
      case 0x6dfa2a:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 6dfa2a: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x3ff00000); // 6dfa32: mov dword ptr [esp + 0x34], 0x3ff00000
        pc = 0x6dfa3a; continue;
      case 0x6dfa3a:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6dfa3a: mov eax, dword ptr [eax + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dfa3d: mov ax, word ptr [eax + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6dfa41: cmp ax, 0xa
        if (R.cL) { pc = 0x6dfa94; continue; } // 6dfa45: jl 0x6dfa94
        pc = 0x6dfa47; continue;
      case 0x6dfa47:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6dfa47: movsx eax, ax
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dfa4a: mov ecx, dword ptr [esi + 0x2f]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6dfa4d: lea eax, [eax + eax*4]
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dfa50: movsx ecx, word ptr [ecx + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6dfa57: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6dfa5a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6dfa5d: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6dfa60: cmp ecx, eax
        if (R.cLE) { pc = 0x6dfa94; continue; } // 6dfa62: jle 0x6dfa94
        pc = 0x6dfa64; continue;
      case 0x6dfa64:
        R.edx = ((R.ecx >>> 0)) | 0; // 6dfa64: mov edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dfa66: sub edx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0xffffec78, 32)) | 0; // 6dfa68: add ecx, 0xffffec78
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6dfa6e: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dfa72: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6dfa76: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dfa7a: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6dfa7e: faddp st(1)
        R.st[0] = R.st[0] * 0.0002; // 6dfa80: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] + 1.0; // 6dfa86: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 6dfa8c: fmul qword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfa90: fstp qword ptr [esp + 0x30]
        pc = 0x6dfa94; continue;
      case 0x6dfa94:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6dfa94: fld qword ptr [esp + 0x30]
        R.fpush(1.5); // 6dfa98: fld qword ptr [0x968940]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6dfa9e: call 0x945ff0
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6dfaa3: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6dfaa7: mov ecx, dword ptr [esi + 0x12]
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 6dfaaa: and ebx, 0xff
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6dfab0: and eax, 0xff
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6dfab5: sub ebx, eax
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dfab7: movsx eax, byte ptr [esi + 0x18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6dfabb: mov dword ptr [esp + 0x24], ebx
        R.eax = (((R.m.u8(((R.eax + R.ecx + 0x1ad) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dfabf: movsx eax, byte ptr [eax + ecx + 0x1ad]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dfac7: fild dword ptr [esp + 0x24]
        R.edx = ((R.eax >>> 0)) | 0; // 6dfacb: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6dfacd: imul edx, eax
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfad0: fmulp st(1)
        R.fpush(R.st[0]); // 6dfad2: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6dfad4: fmul st(1)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6dfad6: mov dword ptr [esp + 0x24], edx
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfada: fmulp st(1)
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6dfadc: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 50.0; // 6dfae0: fmul qword ptr [0x968ff8]
        R.st[0] = R.st[0] + 250.0; // 6dfae6: fadd qword ptr [0x968898]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6dfaec: fdivp st(1)
        R.st[0] = R.st[0] + 1.0; // 6dfaee: fadd qword ptr [0x967890]
        R.fpush(1.0); // 6dfaf4: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6dfafa: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfafc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfafe: test ah, 0x41
        if (!R.zf) { pc = 0x6dfb11; continue; } // 6dfb01: jne 0x6dfb11
        pc = 0x6dfb03; continue;
      case 0x6dfb03:
        R.fpop(); // 6dfb03: fstp st(0)
        R.fpush(1.0); // 6dfb05: fld qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x40) | 0)); // 6dfb0b: fmul qword ptr [esp + 0x40]
        pc = 0x6dfb32; continue; // 6dfb0f: jmp 0x6dfb32
      case 0x6dfb11:
        R.fpush(10.0); // 6dfb11: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6dfb17: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfb19: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfb1b: test ah, 1
        if (R.zf) { pc = 0x6dfb28; continue; } // 6dfb1e: je 0x6dfb28
        pc = 0x6dfb20; continue;
      case 0x6dfb20:
        R.fpop(); // 6dfb20: fstp st(0)
        R.fpush(10.0); // 6dfb22: fld qword ptr [0x9688b0]
        pc = 0x6dfb28; continue;
      case 0x6dfb28:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x40) | 0)); // 6dfb28: fmul qword ptr [esp + 0x40]
        pc = 0x6dfb32; continue; // 6dfb2c: jmp 0x6dfb32
      case 0x6dfb2e:
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 6dfb2e: fld qword ptr [esp + 0x40]
        pc = 0x6dfb32; continue;
      case 0x6dfb32:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6dfb32: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.013333333333333334; // 6dfb36: fmul qword ptr [0x968ef8]
        R.st[0] = R.st[0] + 1.0; // 6dfb3c: fadd qword ptr [0x967890]
        R.fpush(0.25); // 6dfb42: fld qword ptr [0x9689e0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6dfb48: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfb4a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfb4c: test ah, 0x41
        if (!R.zf) { pc = 0x6dfb5b; continue; } // 6dfb4f: jne 0x6dfb5b
        pc = 0x6dfb51; continue;
      case 0x6dfb51:
        R.fpop(); // 6dfb51: fstp st(0)
        R.fpush(0.25); // 6dfb53: fld qword ptr [0x9689e0]
        pc = 0x6dfb72; continue; // 6dfb59: jmp 0x6dfb72
      case 0x6dfb5b:
        R.fpush(5.0); // 6dfb5b: fld qword ptr [0x9688a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6dfb61: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfb63: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfb65: test ah, 1
        if (R.zf) { pc = 0x6dfb72; continue; } // 6dfb68: je 0x6dfb72
        pc = 0x6dfb6a; continue;
      case 0x6dfb6a:
        R.fpop(); // 6dfb6a: fstp st(0)
        R.fpush(5.0); // 6dfb6c: fld qword ptr [0x9688a0]
        pc = 0x6dfb72; continue;
      case 0x6dfb72:
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfb72: fmulp st(1)
        pc = 0x6dfb74; continue;
      case 0x6dfb74:
        R.edi = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dfb74: movsx edi, byte ptr [esp + 0x11]
        R.ebp = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dfb79: movsx ebp, byte ptr [esp + 0x12]
        R.eax = (((R.edi + R.ebp) | 0)) | 0; // 6dfb7e: lea eax, [edi + ebp]
        R.sub((R.eax >>> 0), 0x6, 32); // 6dfb81: cmp eax, 6
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6dfb84: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x6dfb92; continue; } // 6dfb88: jle 0x6dfb92
        pc = 0x6dfb8a; continue;
      case 0x6dfb8a:
        R.st[0] = R.st[0] * 0.825; // 6dfb8a: fmul qword ptr [0x96afb8]
        pc = 0x6dfb9d; continue; // 6dfb90: jmp 0x6dfb9d
      case 0x6dfb92:
        R.sub((R.eax >>> 0), 0x4, 32); // 6dfb92: cmp eax, 4
        if (R.cLE) { pc = 0x6dfb9d; continue; } // 6dfb95: jle 0x6dfb9d
        pc = 0x6dfb97; continue;
      case 0x6dfb97:
        R.st[0] = R.st[0] * 0.875; // 6dfb97: fmul qword ptr [0x96a678]
        pc = 0x6dfb9d; continue;
      case 0x6dfb9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfb9d: mov al, byte ptr [esi + 0x18]
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6dfba0: mov edx, dword ptr [esi + 0x12]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dfba3: movsx ecx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6dfba6: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6dfbaa: mov dword ptr [esp + 0x24], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfbae: mov cl, byte ptr [ecx + edx + 0x1ad]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dfbb5: test cl, cl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6dfbb7: mov byte ptr [esp + 0x15], cl
        if (!R.zf) { pc = 0x6dfbc5; continue; } // 6dfbbb: jne 0x6dfbc5
        pc = 0x6dfbbd; continue;
      case 0x6dfbbd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfbbd: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dfbc1: test cl, cl
        if (!R.cL) { pc = 0x6dfc35; continue; } // 6dfbc3: jge 0x6dfc35
        pc = 0x6dfbc5; continue;
      case 0x6dfbc5:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6dfbc5: mov ebx, dword ptr [esp + 0x28]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1d4c, 16); // 6dfbc9: cmp bx, 0x1d4c
        if (R.cLE) { pc = 0x6dfbe2; continue; } // 6dfbce: jle 0x6dfbe2
        pc = 0x6dfbd0; continue;
      case 0x6dfbd0:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dfbd0: movsx edx, word ptr [esp + 0x20]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6dfbd5: movsx ecx, bx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6dfbd8: sub ecx, edx
        R.sub((R.ecx >>> 0), 0x7d0, 32); // 6dfbda: cmp ecx, 0x7d0
        if (!R.cLE) { pc = 0x6dfc09; continue; } // 6dfbe0: jg 0x6dfc09
        pc = 0x6dfbe2; continue;
      case 0x6dfbe2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2134, 16); // 6dfbe2: cmp bx, 0x2134
        if (R.cLE) { pc = 0x6dfbfb; continue; } // 6dfbe7: jle 0x6dfbfb
        pc = 0x6dfbe9; continue;
      case 0x6dfbe9:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dfbe9: movsx edx, word ptr [esp + 0x20]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6dfbee: movsx ecx, bx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6dfbf1: sub ecx, edx
        R.sub((R.ecx >>> 0), 0x2ee, 32); // 6dfbf3: cmp ecx, 0x2ee
        if (!R.cLE) { pc = 0x6dfc09; continue; } // 6dfbf9: jg 0x6dfc09
        pc = 0x6dfbfb; continue;
      case 0x6dfbfb:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f40, 16); // 6dfbfb: cmp bx, 0x1f40
        if (R.cLE) { pc = 0x6dfc39; continue; } // 6dfc00: jle 0x6dfc39
        pc = 0x6dfc02; continue;
      case 0x6dfc02:
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 6dfc02: lea ecx, [edi - 1]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6dfc05: cmp ecx, ebp
        if (R.cLE) { pc = 0x6dfc39; continue; } // 6dfc07: jle 0x6dfc39
        pc = 0x6dfc09; continue;
      case 0x6dfc09:
        R.edx = ((R.ebp >>> 0)) | 0; // 6dfc09: mov edx, ebp
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6dfc0b: sub edx, edi
        R.sub((R.edx >>> 0), 0x2, 32); // 6dfc0d: cmp edx, 2
        if (!R.cL) { pc = 0x6dfc21; continue; } // 6dfc10: jge 0x6dfc21
        pc = 0x6dfc12; continue;
      case 0x6dfc12:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6dfc12: mov ecx, dword ptr [esp + 0x24]
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), 0x1ef, 16); // 6dfc16: cmp word ptr [ecx + 0x8ed4], 0x1ef
        if (R.zf) { pc = 0x6dfc2d; continue; } // 6dfc1f: je 0x6dfc2d
        pc = 0x6dfc21; continue;
      case 0x6dfc21:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc21: mov dl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc25: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6dfc29: cmp cl, dl
        if (!R.cLE) { pc = 0x6dfc39; continue; } // 6dfc2b: jg 0x6dfc39
        pc = 0x6dfc2d; continue;
      case 0x6dfc2d:
        R.st[0] = R.st[0] * 0.3; // 6dfc2d: fmul qword ptr [0x968e80]
        pc = 0x6dfc39; continue; // 6dfc33: jmp 0x6dfc39
      case 0x6dfc35:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6dfc35: mov ebx, dword ptr [esp + 0x28]
        pc = 0x6dfc39; continue;
      case 0x6dfc39:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc39: mov dl, byte ptr [esp + 0x15]
        R.ecx = ((R.edi >>> 0)) | 0; // 6dfc3d: mov ecx, edi
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dfc3f: test dl, dl
        if (!R.zf) { pc = 0x6dfc5b; continue; } // 6dfc41: jne 0x6dfc5b
        pc = 0x6dfc43; continue;
      case 0x6dfc43:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6dfc43: sub ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6dfc45: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6dfc49: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 6dfc4d: fmul qword ptr [0x967880]
        R.st[0] = 1.0 - R.st[0]; // 6dfc53: fsubr qword ptr [0x967890]
        pc = 0x6dfc7b; continue; // 6dfc59: jmp 0x6dfc7b
      case 0x6dfc5b:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dfc5b: movsx edx, dl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6dfc5e: sub ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6dfc60: mov dword ptr [esp + 0x20], ecx
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 6dfc64: lea ecx, [edx + ecx*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6dfc67: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6dfc6b: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.067; // 6dfc6f: fmul qword ptr [0x96d530]
        R.st[0] = 0.967 - R.st[0]; // 6dfc75: fsubr qword ptr [0x96d528]
        pc = 0x6dfc7b; continue;
      case 0x6dfc7b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc7b: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc7f: mov cl, byte ptr [esp + 0x11]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfc83: fmulp st(1)
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6dfc85: cmp cl, dl
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6dfc87: fst qword ptr [esp + 0x40]
        if (!R.cLE) { pc = 0x6dfce4; continue; } // 6dfc8b: jg 0x6dfce4
        pc = 0x6dfc8d; continue;
      case 0x6dfc8d:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dfc8d: mov cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc8f: mov dl, byte ptr [esp + 0x11]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6dfc93: cmp dl, cl
        if (!R.zf) { pc = 0x6dfca3; continue; } // 6dfc95: jne 0x6dfca3
        pc = 0x6dfc97; continue;
      case 0x6dfc97:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfc97: mov cl, byte ptr [esp + 0x16]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dfc9b: test cl, cl
        if (!R.zf) { pc = 0x6dfce4; continue; } // 6dfc9d: jne 0x6dfce4
        pc = 0x6dfc9f; continue;
      case 0x6dfc9f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6dfc9f: cmp al, 1
        if (R.zf) { pc = 0x6dfce4; continue; } // 6dfca1: je 0x6dfce4
        pc = 0x6dfca3; continue;
      case 0x6dfca3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfca3: mov cl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfca7: mov al, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6dfcab: cmp cl, al
        if (R.cL) { pc = 0x6dfcc1; continue; } // 6dfcad: jl 0x6dfcc1
        pc = 0x6dfcaf; continue;
      case 0x6dfcaf:
        if (!R.zf) { pc = 0x6dfd43; continue; } // 6dfcaf: jne 0x6dfd43
        pc = 0x6dfcb5; continue;
      case 0x6dfcb5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfcb5: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dfcb9: test al, al
        if (!R.zf) { pc = 0x6dfd43; continue; } // 6dfcbb: jne 0x6dfd43
        pc = 0x6dfcc1; continue;
      case 0x6dfcc1:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dfcc1: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.03333333333333333; // 6dfcc5: fmul qword ptr [0x969020]
        R.fpush(1.0); // 6dfccb: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6dfcd1: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfcd3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfcd5: test ah, 0x41
        if (!R.zf) { pc = 0x6dfd3d; continue; } // 6dfcd8: jne 0x6dfd3d
        pc = 0x6dfcda; continue;
      case 0x6dfcda:
        R.fpop(); // 6dfcda: fstp st(0)
        R.fpush(1.0); // 6dfcdc: fld qword ptr [0x967890]
        pc = 0x6dfd3d; continue; // 6dfce2: jmp 0x6dfd3d
      case 0x6dfce4:
        R.fpush(1.0); // 6dfce4: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.f64(((R.esp + 0x38) | 0))); R.fpop(); // 6dfcea: fcomp qword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfcee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfcf0: test ah, 0x41
        if (!R.zf) { pc = 0x6dfcfd; continue; } // 6dfcf3: jne 0x6dfcfd
        pc = 0x6dfcf5; continue;
      case 0x6dfcf5:
        R.fpush(1.0); // 6dfcf5: fld qword ptr [0x967890]
        pc = 0x6dfd01; continue; // 6dfcfb: jmp 0x6dfd01
      case 0x6dfcfd:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dfcfd: fld qword ptr [esp + 0x38]
        pc = 0x6dfd01; continue;
      case 0x6dfd01:
        R.fpush(30.0); // 6dfd01: fld qword ptr [0x968dd8]
        R.st[0] = R.st[0] / R.st[1]; // 6dfd07: fdiv st(1)
        R.fpush(1.0); // 6dfd09: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dfd0f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfd11: fnstsw ax
        R.fpop(); // 6dfd13: fstp st(0)
        R.fpush(1.0); // 6dfd15: fld qword ptr [0x967890]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfd1b: test ah, 1
        if (!R.zf) { pc = 0x6dfd3d; continue; } // 6dfd1e: jne 0x6dfd3d
        pc = 0x6dfd20; continue;
      case 0x6dfd20:
        R.fcom(R.st[0], R.f64(((R.esp + 0x38) | 0))); R.fpop(); // 6dfd20: fcomp qword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfd24: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfd26: test ah, 0x41
        if (!R.zf) { pc = 0x6dfd33; continue; } // 6dfd29: jne 0x6dfd33
        pc = 0x6dfd2b; continue;
      case 0x6dfd2b:
        R.fpush(1.0); // 6dfd2b: fld qword ptr [0x967890]
        pc = 0x6dfd37; continue; // 6dfd31: jmp 0x6dfd37
      case 0x6dfd33:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dfd33: fld qword ptr [esp + 0x38]
        pc = 0x6dfd37; continue;
      case 0x6dfd37:
        R.st[0] = 30.0 / R.st[0]; // 6dfd37: fdivr qword ptr [0x968dd8]
        pc = 0x6dfd3d; continue;
      case 0x6dfd3d:
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfd3d: fmulp st(1)
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6dfd3f: fst qword ptr [esp + 0x40]
        pc = 0x6dfd43; continue;
      case 0x6dfd43:
        R.eax = ((R.ebp >>> 0)) | 0; // 6dfd43: mov eax, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6dfd45: sub eax, edi
        R.sub((R.eax >>> 0), 0x2, 32); // 6dfd47: cmp eax, 2
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6dfd4a: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x6dfd6b; continue; } // 6dfd4e: jle 0x6dfd6b
        pc = 0x6dfd50; continue;
      case 0x6dfd50:
        R.sub((R.eax >>> 0), 0x6, 32); // 6dfd50: cmp eax, 6
        if (!R.cL) { pc = 0x6dfd6b; continue; } // 6dfd53: jge 0x6dfd6b
        pc = 0x6dfd55; continue;
      case 0x6dfd55:
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6dfd55: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.2; // 6dfd59: fmul qword ptr [0x968918]
        R.st[0] = 1.01 - R.st[0]; // 6dfd5f: fsubr qword ptr [0x96afa8]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6dfd65: fmulp st(1)
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6dfd67: fst qword ptr [esp + 0x40]
        pc = 0x6dfd6b; continue;
      case 0x6dfd6b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6dfd6b: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfd6f: mov dl, byte ptr [esp + 0x13]
        R.sub((R.eax >>> 0), 0x5, 32); // 6dfd73: cmp eax, 5
        if (!R.cL) { pc = 0x6dfda7; continue; } // 6dfd76: jge 0x6dfda7
        pc = 0x6dfd78; continue;
      case 0x6dfd78:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6dfd78: cmp dl, 0xff
        if (R.cLE) { pc = 0x6dfda7; continue; } // 6dfd7b: jle 0x6dfda7
        pc = 0x6dfd7d; continue;
      case 0x6dfd7d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfd7d: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfd81: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6dfd85: cmp cl, al
        if (!R.zf) { pc = 0x6dfda7; continue; } // 6dfd87: jne 0x6dfda7
        pc = 0x6dfd89; continue;
      case 0x6dfd89:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfd89: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dfd8d: test al, al
        if (!R.zf) { pc = 0x6dfda7; continue; } // 6dfd8f: jne 0x6dfda7
        pc = 0x6dfd91; continue;
      case 0x6dfd91:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dfd91: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6dfd94: mov ecx, dword ptr [esi + 0x33]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dfd97: mov ax, word ptr [eax + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 16); // 6dfd9e: cmp ax, word ptr [ecx + 0x80]
        if (!R.cLE) { pc = 0x6dfdab; continue; } // 6dfda5: jg 0x6dfdab
        pc = 0x6dfda7; continue;
      case 0x6dfda7:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dfda7: test dl, dl
        if (R.cLE) { pc = 0x6dfdc4; continue; } // 6dfda9: jle 0x6dfdc4
        pc = 0x6dfdab; continue;
      case 0x6dfdab:
        R.fcom(R.st[0], 1.0); // 6dfdab: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfdb1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfdb3: test ah, 0x41
        if (R.zf) { pc = 0x6dfdc4; continue; } // 6dfdb6: je 0x6dfdc4
        pc = 0x6dfdb8; continue;
      case 0x6dfdb8:
        R.fpop(); // 6dfdb8: fstp st(0)
        R.fpush(1.0); // 6dfdba: fld qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6dfdc0: fst qword ptr [esp + 0x40]
        pc = 0x6dfdc4; continue;
      case 0x6dfdc4:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x4, 32); // 6dfdc4: cmp dword ptr [esp + 0x18], 4
        if (!R.cL) { pc = 0x6dfe06; continue; } // 6dfdc9: jge 0x6dfe06
        pc = 0x6dfdcb; continue;
      case 0x6dfdcb:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6dfdcb: cmp dl, 0xff
        if (R.cLE) { pc = 0x6dfe06; continue; } // 6dfdce: jle 0x6dfe06
        pc = 0x6dfdd0; continue;
      case 0x6dfdd0:
        R.ecx = (((R.edi + -0x2) | 0)) | 0; // 6dfdd0: lea ecx, [edi - 2]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6dfdd3: cmp ecx, ebp
        if (R.cL) { pc = 0x6dfe06; continue; } // 6dfdd5: jl 0x6dfe06
        pc = 0x6dfdd7; continue;
      case 0x6dfdd7:
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dfdd7: mov ecx, dword ptr [esi + 0x2f]
        R.eax = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6dfdda: mov eax, dword ptr [esi + 0x33]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6dfddd: mov cx, word ptr [ecx + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x80) | 0) >>> 0), 16); // 6dfde4: cmp cx, word ptr [eax + 0x80]
        if (R.cLE) { pc = 0x6dfe06; continue; } // 6dfdeb: jle 0x6dfe06
        pc = 0x6dfded; continue;
      case 0x6dfded:
        R.fcom(R.st[0], 1.15); // 6dfded: fcom qword ptr [0x968980]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfdf3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dfdf5: test ah, 0x41
        if (R.zf) { pc = 0x6dfe06; continue; } // 6dfdf8: je 0x6dfe06
        pc = 0x6dfdfa; continue;
      case 0x6dfdfa:
        R.fpop(); // 6dfdfa: fstp st(0)
        R.fpush(1.15); // 6dfdfc: fld qword ptr [0x968980]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); // 6dfe02: fst qword ptr [esp + 0x40]
        pc = 0x6dfe06; continue;
      case 0x6dfe06:
        R.eax = (R.m.u32(((R.esi + 0x1f) | 0) >>> 0)) | 0; // 6dfe06: mov eax, dword ptr [esi + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dfe09: test eax, eax
        if (R.zf) { pc = 0x6dfea4; continue; } // 6dfe0b: je 0x6dfea4
        pc = 0x6dfe11; continue;
      case 0x6dfe11:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6dfe11: cmp dl, 0xff
        if (R.cLE) { pc = 0x6dfea4; continue; } // 6dfe14: jle 0x6dfea4
        pc = 0x6dfe1a; continue;
      case 0x6dfe1a:
        R.eax = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dfe1a: movsx eax, byte ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6dfe1e: mov dword ptr [esp + 0x30], eax
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6dfe22: add eax, -0xa
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6dfe25: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6dfe29: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.06666666666666667; // 6dfe2d: fmul qword ptr [0x96d438]
        R.st[0] = R.st[0] + 1.0; // 6dfe33: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.st[1]; // 6dfe39: fmul st(1)
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfe3b: fstp qword ptr [esp + 0x28]
        R.fpop(); // 6dfe3f: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6dfe41: fild dword ptr [esp + 0x30]
        R.fpush(2.0); // 6dfe45: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6dfe4b: call 0x945ff0
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfe50: fstp qword ptr [esp + 0x30]
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 6dfe54: fld qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6dfe58: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.005; // 6dfe5c: fmul qword ptr [0x968ef0]
        R.fpush(R.st[1]); // 6dfe62: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dfe64: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfe66: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfe68: test ah, 1
        if (R.zf) { pc = 0x6dfe81; continue; } // 6dfe6b: je 0x6dfe81
        pc = 0x6dfe6d; continue;
      case 0x6dfe6d:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6dfe6d: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.0025; // 6dfe71: fmul qword ptr [0x969028]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6dfe77: fxch st(1)
        R.st[0] = R.st[0] * 0.5; // 6dfe79: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6dfe7f: faddp st(1)
        pc = 0x6dfe81; continue;
      case 0x6dfe81:
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 6dfe81: fld qword ptr [esp + 0x40]
        R.st[0] = R.st[0] - 1.0; // 6dfe85: fsub qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfe8b: fstp qword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); // 6dfe8f: fcom qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfe93: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfe95: test ah, 1
        if (R.zf) { pc = 0x6dfea0; continue; } // 6dfe98: je 0x6dfea0
        pc = 0x6dfe9a; continue;
      case 0x6dfe9a:
        R.fpop(); // 6dfe9a: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 6dfe9c: fld qword ptr [esp + 0x40]
        pc = 0x6dfea0; continue;
      case 0x6dfea0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfea0: mov dl, byte ptr [esp + 0x13]
        pc = 0x6dfea4; continue;
      case 0x6dfea4:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1d4c, 16); // 6dfea4: cmp bx, 0x1d4c
        if (!R.cLE) { pc = 0x6dfeaf; continue; } // 6dfea9: jg 0x6dfeaf
        pc = 0x6dfeab; continue;
      case 0x6dfeab:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dfeab: test dl, dl
        if (!R.cL) { pc = 0x6dff0e; continue; } // 6dfead: jge 0x6dff0e
        pc = 0x6dfeaf; continue;
      case 0x6dfeaf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfeaf: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dfeb3: test al, al
        if (R.zf) { pc = 0x6dff0e; continue; } // 6dfeb5: je 0x6dff0e
        pc = 0x6dfeb7; continue;
      case 0x6dfeb7:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6dfeb7: mov eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 6dfebb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6dfebc: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dfebe: sub eax, edx
        R.sub((R.eax >>> 0), 0x2, 32); // 6dfec0: cmp eax, 2
        if (!R.cL) { pc = 0x6dff0e; continue; } // 6dfec3: jge 0x6dff0e
        pc = 0x6dfec5; continue;
      case 0x6dfec5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfec5: mov dl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dfec9: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6dfecd: cmp al, dl
        if (!R.cL) { pc = 0x6dfee9; continue; } // 6dfecf: jge 0x6dfee9
        pc = 0x6dfed1; continue;
      case 0x6dfed1:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dfed1: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], 75.0); R.fpop(); // 6dfed5: fcomp qword ptr [0x96d520]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dfedb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfedd: test ah, 1
        if (!R.zf) { pc = 0x6dfee9; continue; } // 6dfee0: jne 0x6dfee9
        pc = 0x6dfee2; continue;
      case 0x6dfee2:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x3, 32); // 6dfee2: cmp dword ptr [esp + 0x18], 3
        if (R.cLE) { pc = 0x6dff0e; continue; } // 6dfee7: jle 0x6dff0e
        pc = 0x6dfee9; continue;
      case 0x6dfee9:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dfee9: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.02857142857142857; // 6dfeed: fmul qword ptr [0x96d518]
        R.st[0] = R.st[0] + 0.2; // 6dfef3: fadd qword ptr [0x968918]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6dfef9: fstp qword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); // 6dfefd: fcom qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dff01: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dff03: test ah, 1
        if (!R.zf) { pc = 0x6dff0e; continue; } // 6dff06: jne 0x6dff0e
        pc = 0x6dff08; continue;
      case 0x6dff08:
        R.fpop(); // 6dff08: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 6dff0a: fld qword ptr [esp + 0x40]
        pc = 0x6dff0e; continue;
      case 0x6dff0e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff0e: mov cl, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff12: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dff16: test cl, cl
        if (R.zf) { pc = 0x6dffa8; continue; } // 6dff18: je 0x6dffa8
        pc = 0x6dff1e; continue;
      case 0x6dff1e:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dff1e: test dl, dl
        if (!R.zf) { pc = 0x6dffa8; continue; } // 6dff20: jne 0x6dffa8
        pc = 0x6dff26; continue;
      case 0x6dff26:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff26: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dff2a: test al, al
        if (!R.zf) { pc = 0x6dffa8; continue; } // 6dff2c: jne 0x6dffa8
        pc = 0x6dff2e; continue;
      case 0x6dff2e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff2e: mov al, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff32: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6dff36: cmp al, bl
        if (R.zf) { pc = 0x6dff41; continue; } // 6dff38: je 0x6dff41
        pc = 0x6dff3a; continue;
      case 0x6dff3a:
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 6dff3a: lea eax, [edi + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6dff3d: cmp eax, ebp
        if (!R.zf) { pc = 0x6dffa8; continue; } // 6dff3f: jne 0x6dffa8
        pc = 0x6dff41; continue;
      case 0x6dff41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dff41: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dff45: test al, al
        if (!R.zf) { pc = 0x6dffa8; continue; } // 6dff47: jne 0x6dffa8
        pc = 0x6dff49; continue;
      case 0x6dff49:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dff49: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], 45.0); R.fpop(); // 6dff4d: fcomp qword ptr [0x968d68]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dff53: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dff55: test ah, 1
        if (R.zf) { pc = 0x6dff60; continue; } // 6dff58: je 0x6dff60
        pc = 0x6dff5a; continue;
      case 0x6dff5a:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dff5a: fld qword ptr [esp + 0x38]
        pc = 0x6dff66; continue; // 6dff5e: jmp 0x6dff66
      case 0x6dff60:
        R.fpush(45.0); // 6dff60: fld qword ptr [0x968d68]
        pc = 0x6dff66; continue;
      case 0x6dff66:
        R.st[0] = R.st[0] * 0.02857142857142857; // 6dff66: fmul qword ptr [0x96d518]
        R.st[0] = R.st[0] + 0.2; // 6dff6c: fadd qword ptr [0x968918]
        R.fpush(R.st[1]); // 6dff72: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6dff74: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dff76: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6dff78: test ah, 0x41
        if (R.zf) { pc = 0x6dffa8; continue; } // 6dff7b: je 0x6dffa8
        pc = 0x6dff7d; continue;
      case 0x6dff7d:
        R.fpop(); // 6dff7d: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dff7f: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], 45.0); R.fpop(); // 6dff83: fcomp qword ptr [0x968d68]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dff89: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dff8b: test ah, 1
        if (R.zf) { pc = 0x6dff96; continue; } // 6dff8e: je 0x6dff96
        pc = 0x6dff90; continue;
      case 0x6dff90:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dff90: fld qword ptr [esp + 0x38]
        pc = 0x6dff9c; continue; // 6dff94: jmp 0x6dff9c
      case 0x6dff96:
        R.fpush(45.0); // 6dff96: fld qword ptr [0x968d68]
        pc = 0x6dff9c; continue;
      case 0x6dff9c:
        R.st[0] = R.st[0] * 0.02857142857142857; // 6dff9c: fmul qword ptr [0x96d518]
        R.st[0] = R.st[0] + 0.2; // 6dffa2: fadd qword ptr [0x968918]
        pc = 0x6dffa8; continue;
      case 0x6dffa8:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x1, 8); // 6dffa8: cmp byte ptr [esp + 0x12], 1
        if (R.cLE) { pc = 0x6dfffc; continue; } // 6dffad: jle 0x6dfffc
        pc = 0x6dffaf; continue;
      case 0x6dffaf:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x1, 8); // 6dffaf: cmp byte ptr [esp + 0x11], 1
        if (R.cLE) { pc = 0x6dfffc; continue; } // 6dffb4: jle 0x6dfffc
        pc = 0x6dffb6; continue;
      case 0x6dffb6:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dffb6: test dl, dl
        if (!R.zf) { pc = 0x6dffd9; continue; } // 6dffb8: jne 0x6dffd9
        pc = 0x6dffba; continue;
      case 0x6dffba:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dffba: test cl, cl
        if (R.zf) { pc = 0x6dffe1; continue; } // 6dffbc: je 0x6dffe1
        pc = 0x6dffbe; continue;
      case 0x6dffbe:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6dffbe: fld qword ptr [esp + 0x38]
        R.st[0] = R.st[0] + 90.0; // 6dffc2: fadd qword ptr [0x96d2b0]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6dffc8: fidiv dword ptr [esp + 0x18]
        R.fcom(R.st[0], 18.0); R.fpop(); // 6dffcc: fcomp qword ptr [0x969550]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dffd2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dffd4: test ah, 1
        if (!R.zf) { pc = 0x6dfff6; continue; } // 6dffd7: jne 0x6dfff6
        pc = 0x6dffd9; continue;
      case 0x6dffd9:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dffd9: test cl, cl
        if (R.zf) { pc = 0x6dffe1; continue; } // 6dffdb: je 0x6dffe1
        pc = 0x6dffdd; continue;
      case 0x6dffdd:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dffdd: test dl, dl
        if (R.zf) { pc = 0x6dfffc; continue; } // 6dffdf: je 0x6dfffc
        pc = 0x6dffe1; continue;
      case 0x6dffe1:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6dffe1: fild dword ptr [esp + 0x18]
        R.st[0] = R.f64(((R.esp + 0x38) | 0)) / R.st[0]; // 6dffe5: fdivr qword ptr [esp + 0x38]
        R.fcom(R.st[0], 18.0); R.fpop(); // 6dffe9: fcomp qword ptr [0x969550]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6dffef: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6dfff1: test ah, 1
        if (R.zf) { pc = 0x6dfffc; continue; } // 6dfff4: je 0x6dfffc
        pc = 0x6dfff6; continue;
      case 0x6dfff6:
        R.st[0] = R.st[0] * 0.3; // 6dfff6: fmul qword ptr [0x968e80]
        pc = 0x6dfffc; continue;
      case 0x6dfffc:
        R.fpush(R.st[0]); // 6dfffc: fld st(0)
        R.st[0] = R.st[0] * 10.0; // 6dfffe: fmul qword ptr [0x9688b0]
        R.fpush(85.0); // 6e0004: fld qword ptr [0x96d510]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e000a: mov edx, dword ptr [esp + 0x24]
        R.ecx = (0x3de) | 0; // 6e000e: mov ecx, 0x3de
        R.st[0] = R.st[0] - R.st[1]; // 6e0013: fsub st(1)
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6e0015: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6e0019: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e001b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e001d: test ah, 0x41
        if (!R.zf) { pc = 0x6e0071; continue; } // 6e0020: jne 0x6e0071
        pc = 0x6e0022; continue;
      case 0x6e0022:
        R.sub(R.m.u16(((R.edx + 0x8ed4) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6e0022: cmp word ptr [edx + 0x8ed4], cx
        if (!R.zf) { pc = 0x6e0071; continue; } // 6e0029: jne 0x6e0071
        pc = 0x6e002b; continue;
      case 0x6e002b:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6e002b: inc edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6e002c: cmp edi, ebp
        if (R.zf) { pc = 0x6e0054; continue; } // 6e002e: je 0x6e0054
        pc = 0x6e0030; continue;
      case 0x6e0030:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0030: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e0034: test al, al
        if (R.zf) { pc = 0x6e0071; continue; } // 6e0036: je 0x6e0071
        pc = 0x6e0038; continue;
      case 0x6e0038:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0038: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e003c: test al, al
        if (!R.zf) { pc = 0x6e0071; continue; } // 6e003e: jne 0x6e0071
        pc = 0x6e0040; continue;
      case 0x6e0040:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0040: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e0044: test al, al
        if (!R.zf) { pc = 0x6e0071; continue; } // 6e0046: jne 0x6e0071
        pc = 0x6e0048; continue;
      case 0x6e0048:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0048: mov al, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e004c: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6e0050: cmp al, bl
        if (!R.zf) { pc = 0x6e0071; continue; } // 6e0052: jne 0x6e0071
        pc = 0x6e0054; continue;
      case 0x6e0054:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e0054: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e0058: mov al, 1
        R.fpop(); // 6e005a: fstp st(0)
        R.fpop(); // 6e005c: fstp st(0)
        R.m.w32(((R.edx + R.ecx * 4 + 0x476a) | 0) >>> 0, 0x41200000); // 6e005e: mov dword ptr [edx + ecx*4 + 0x476a], 0x41200000
        R.edi = (R.pop()) | 0; // 6e0069: pop edi
        R.esi = (R.pop()) | 0; // 6e006a: pop esi
        R.ebp = (R.pop()) | 0; // 6e006b: pop ebp
        R.ebx = (R.pop()) | 0; // 6e006c: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e006d: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e006f: pop ebp
        return R.ret(0); // 6e0070: ret 
      case 0x6e0071:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x5, 32); // 6e0071: cmp dword ptr [esp + 0x18], 5
        if (!R.cL) { pc = 0x6e00e6; continue; } // 6e0076: jge 0x6e00e6
        pc = 0x6e0078; continue;
      case 0x6e0078:
        R.fpush(82.0); // 6e0078: fld qword ptr [0x96d508]
        R.st[0] = R.st[0] - R.st[1]; // 6e007e: fsub st(1)
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6e0080: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6e0084: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0086: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0088: test ah, 0x41
        R.fpop(); // 6e008b: fstp st(0)
        if (!R.zf) { pc = 0x6e00e8; continue; } // 6e008d: jne 0x6e00e8
        pc = 0x6e008f; continue;
      case 0x6e008f:
        R.sub(R.m.u16(((R.edx + 0x8ed4) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6e008f: cmp word ptr [edx + 0x8ed4], cx
        if (!R.zf) { pc = 0x6e00e8; continue; } // 6e0096: jne 0x6e00e8
        pc = 0x6e0098; continue;
      case 0x6e0098:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0098: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e009c: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e00a0: cmp al, cl
        if (!R.zf) { pc = 0x6e00e8; continue; } // 6e00a2: jne 0x6e00e8
        pc = 0x6e00a4; continue;
      case 0x6e00a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e00a4: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e00a8: test al, al
        if (!R.zf) { pc = 0x6e00e8; continue; } // 6e00aa: jne 0x6e00e8
        pc = 0x6e00ac; continue;
      case 0x6e00ac:
        R.fcom(R.st[0], 1.0); // 6e00ac: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e00b2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e00b4: test ah, 0x41
        if (R.zf) { pc = 0x6e00de; continue; } // 6e00b7: je 0x6e00de
        pc = 0x6e00b9; continue;
      case 0x6e00b9:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e00b9: mov ecx, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.ecx + R.edx + 0x1ab) | 0) >>> 0), 0x1, 8); // 6e00bd: cmp byte ptr [ecx + edx + 0x1ab], 1
        if (!R.zf) { pc = 0x6e00ec; continue; } // 6e00c5: jne 0x6e00ec
        pc = 0x6e00c7; continue;
      case 0x6e00c7:
        R.fpop(); // 6e00c7: fstp st(0)
        pc = 0x6e00c9; continue;
      case 0x6e00c9:
        R.m.w32(((R.edx + R.ecx * 4 + 0x476a) | 0) >>> 0, 0x41200000); // 6e00c9: mov dword ptr [edx + ecx*4 + 0x476a], 0x41200000
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e00d4: mov al, 1
        R.edi = (R.pop()) | 0; // 6e00d6: pop edi
        R.esi = (R.pop()) | 0; // 6e00d7: pop esi
        R.ebp = (R.pop()) | 0; // 6e00d8: pop ebp
        R.ebx = (R.pop()) | 0; // 6e00d9: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e00da: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e00dc: pop ebp
        return R.ret(0); // 6e00dd: ret 
      case 0x6e00de:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e00de: mov ecx, dword ptr [esp + 0x1c]
        R.fpop(); // 6e00e2: fstp st(0)
        pc = 0x6e00c9; continue; // 6e00e4: jmp 0x6e00c9
      case 0x6e00e6:
        R.fpop(); // 6e00e6: fstp st(0)
        pc = 0x6e00e8; continue;
      case 0x6e00e8:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e00e8: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x6e00ec; continue;
      case 0x6e00ec:
        R.fcom(R.st[0], 1.4); // 6e00ec: fcom qword ptr [0x968dc0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e00f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e00f4: test ah, 1
        if (R.zf) { pc = 0x6e0114; continue; } // 6e00f7: je 0x6e0114
        pc = 0x6e00f9; continue;
      case 0x6e00f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e00f9: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e00fd: test al, al
        if (R.zf) { pc = 0x6e0114; continue; } // 6e00ff: je 0x6e0114
        pc = 0x6e0101; continue;
      case 0x6e0101:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e0101: mov edi, dword ptr [esp + 0x20]
        R.sub((R.edi >>> 0), 0x1, 32); // 6e0105: cmp edi, 1
        if (R.cLE) { pc = 0x6e0118; continue; } // 6e0108: jle 0x6e0118
        pc = 0x6e010a; continue;
      case 0x6e010a:
        R.fpop(); // 6e010a: fstp st(0)
        R.fpush(0.2); // 6e010c: fld qword ptr [0x968918]
        pc = 0x6e0118; continue; // 6e0112: jmp 0x6e0118
      case 0x6e0114:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e0114: mov edi, dword ptr [esp + 0x20]
        pc = 0x6e0118; continue;
      case 0x6e0118:
        R.sub((R.edi >>> 0), 0x3, 32); // 6e0118: cmp edi, 3
        if (R.cLE) { pc = 0x6e012a; continue; } // 6e011b: jle 0x6e012a
        pc = 0x6e011d; continue;
      case 0x6e011d:
        R.fcom(R.st[0], 1.0); // 6e011d: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0123: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0125: test ah, 0x41
        if (R.zf) { pc = 0x6e0186; continue; } // 6e0128: je 0x6e0186
        pc = 0x6e012a; continue;
      case 0x6e012a:
        R.fpush(R.f64(((R.esp + 0x38) | 0))); // 6e012a: fld qword ptr [esp + 0x38]
        R.fcom(R.st[0], 30.0); R.fpop(); // 6e012e: fcomp qword ptr [0x968dd8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0134: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0136: test ah, 0x41
        if (!R.zf) { pc = 0x6e019d; continue; } // 6e0139: jne 0x6e019d
        pc = 0x6e013b; continue;
      case 0x6e013b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e013b: mov al, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e013f: mov bl, byte ptr [esp + 0x11]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e0143: cmp bl, al
        if (R.cL) { pc = 0x6e019d; continue; } // 6e0145: jl 0x6e019d
        pc = 0x6e0147; continue;
      case 0x6e0147:
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 6e0147: lea eax, [edi + 1]
        R.edi = ((R.eax >>> 0)) | 0; // 6e014a: mov edi, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6e014c: imul edi, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6e014f: mov dword ptr [esp + 0x30], edi
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6e0153: fild dword ptr [esp + 0x30]
        R.fpush(10.0); // 6e0157: fld qword ptr [0x9688b0]
        R.st[0] = R.st[0] / R.st[2]; // 6e015d: fdiv st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6e015f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0161: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e0163: test ah, 1
        if (R.zf) { pc = 0x6e019d; continue; } // 6e0166: je 0x6e019d
        pc = 0x6e0168; continue;
      case 0x6e0168:
        R.eax = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6e0168: mov eax, dword ptr [esi + 0x33]
        R.esi = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e016b: mov esi, dword ptr [esi + 0x2f]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xb3) | 0) >>> 0), 32); // 6e016e: cmp esi, dword ptr [eax + 0xb3]
        if (R.zf) { pc = 0x6e019d; continue; } // 6e0174: je 0x6e019d
        pc = 0x6e0176; continue;
      case 0x6e0176:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xb7) | 0) >>> 0), 32); // 6e0176: cmp esi, dword ptr [eax + 0xb7]
        if (R.zf) { pc = 0x6e019d; continue; } // 6e017c: je 0x6e019d
        pc = 0x6e017e; continue;
      case 0x6e017e:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xbb) | 0) >>> 0), 32); // 6e017e: cmp esi, dword ptr [eax + 0xbb]
        if (R.zf) { pc = 0x6e019d; continue; } // 6e0184: je 0x6e019d
        pc = 0x6e0186; continue;
      case 0x6e0186:
        R.fpop(); // 6e0186: fstp st(0)
        R.m.w32(((R.edx + R.ecx * 4 + 0x476a) | 0) >>> 0, 0xbf800000); // 6e0188: mov dword ptr [edx + ecx*4 + 0x476a], 0xbf800000
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6e0193: mov al, 5
        R.edi = (R.pop()) | 0; // 6e0195: pop edi
        R.esi = (R.pop()) | 0; // 6e0196: pop esi
        R.ebp = (R.pop()) | 0; // 6e0197: pop ebp
        R.ebx = (R.pop()) | 0; // 6e0198: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e0199: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e019b: pop ebp
        return R.ret(0); // 6e019c: ret 
      case 0x6e019d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e019d: mov al, byte ptr [edx + 0x8ea5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e01a3: test al, al
        if (R.zf) { pc = 0x6e01d0; continue; } // 6e01a5: je 0x6e01d0
        pc = 0x6e01a7; continue;
      case 0x6e01a7:
        R.fpush(R.f32(((R.edx + R.ecx * 4 + 0x476a) | 0))); // 6e01a7: fld dword ptr [edx + ecx*4 + 0x476a]
        R.st[0] = R.st[1] - R.st[0]; // 6e01ae: fsubr st(1)
        R.st[0] = Math.abs(R.st[0]); // 6e01b0: fabs 
        R.fcom(R.st[0], 0.5); R.fpop(); // 6e01b2: fcomp qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e01b8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e01ba: test ah, 1
        if (R.zf) { pc = 0x6e01d0; continue; } // 6e01bd: je 0x6e01d0
        pc = 0x6e01bf; continue;
      case 0x6e01bf:
        R.fpop(); // 6e01bf: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x1ab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e01c1: mov al, byte ptr [ecx + edx + 0x1ab]
        R.edi = (R.pop()) | 0; // 6e01c8: pop edi
        R.esi = (R.pop()) | 0; // 6e01c9: pop esi
        R.ebp = (R.pop()) | 0; // 6e01ca: pop ebp
        R.ebx = (R.pop()) | 0; // 6e01cb: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e01cc: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e01ce: pop ebp
        return R.ret(0); // 6e01cf: ret 
      case 0x6e01d0:
        R.fcom(R.st[0], 0.3); // 6e01d0: fcom qword ptr [0x968e80]
        R.m.wf32(((R.edx + R.ecx * 4 + 0x476a) | 0) >>> 0, R.st[0]); // 6e01d6: fst dword ptr [edx + ecx*4 + 0x476a]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e01dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e01df: test ah, 0x41
        if (R.zf) { pc = 0x6e01f0; continue; } // 6e01e2: je 0x6e01f0
        pc = 0x6e01e4; continue;
      case 0x6e01e4:
        R.fpop(); // 6e01e4: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6e01e6: mov al, 4
        R.edi = (R.pop()) | 0; // 6e01e8: pop edi
        R.esi = (R.pop()) | 0; // 6e01e9: pop esi
        R.ebp = (R.pop()) | 0; // 6e01ea: pop ebp
        R.ebx = (R.pop()) | 0; // 6e01eb: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e01ec: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e01ee: pop ebp
        return R.ret(0); // 6e01ef: ret 
      case 0x6e01f0:
        R.fcom(R.st[0], 0.7); // 6e01f0: fcom qword ptr [0x968e40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e01f6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e01f8: test ah, 1
        if (R.zf) { pc = 0x6e0209; continue; } // 6e01fb: je 0x6e0209
        pc = 0x6e01fd; continue;
      case 0x6e01fd:
        R.fpop(); // 6e01fd: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6e01ff: mov al, 3
        R.edi = (R.pop()) | 0; // 6e0201: pop edi
        R.esi = (R.pop()) | 0; // 6e0202: pop esi
        R.ebp = (R.pop()) | 0; // 6e0203: pop ebp
        R.ebx = (R.pop()) | 0; // 6e0204: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e0205: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e0207: pop ebp
        return R.ret(0); // 6e0208: ret 
      case 0x6e0209:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6e0209: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e020f: fnstsw ax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e0211: mov al, 1
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0213: test ah, 0x41
        if (R.zf) { pc = 0x6e021a; continue; } // 6e0216: je 0x6e021a
        pc = 0x6e0218; continue;
      case 0x6e0218:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6e0218: mov al, 2
        pc = 0x6e021a; continue;
      case 0x6e021a:
        R.edi = (R.pop()) | 0; // 6e021a: pop edi
        R.esi = (R.pop()) | 0; // 6e021b: pop esi
        R.ebp = (R.pop()) | 0; // 6e021c: pop ebp
        R.ebx = (R.pop()) | 0; // 6e021d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e021e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e0220: pop ebp
        return R.ret(0); // 6e0221: ret 
      default: throw new Error(`f_6df460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
