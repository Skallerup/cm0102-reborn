// 0x5e5160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b0d80=8tc, 5e3680=5t, 5e3730=6, 5e5060=2t, 5e5d60=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5160;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5160:
        R.push(0xffffffff); // 5e5160: push -1
        R.eax = (0) | 0; // 5e5162: mov eax, dword ptr fs:[0]
        R.push(0x95a8fb); // 5e5168: push 0x95a8fb
        R.push((R.eax >>> 0)); // 5e516d: push eax
        R.eax = (0x215c) | 0; // 5e516e: mov eax, 0x215c
        /* fs */ // 5e5173: mov dword ptr fs:[0], esp
        R.esp = (R.esp - R.eax) | 0; // 5e517a: call 0x945610
        R.eax = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e517f: mov eax, dword ptr [esp + 0x217c]
        R.push((R.ebx >>> 0)); // 5e5186: push ebx
        R.push((R.ebp >>> 0)); // 5e5187: push ebp
        R.push((R.esi >>> 0)); // 5e5188: push esi
        R.push((R.edi >>> 0)); // 5e5189: push edi
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 5e518a: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e5191: push eax
        R.push((R.ecx >>> 0)); // 5e5192: push ecx
        R.call(0x5e5060, { n: 2, thisEcx: true, calleeClean: false }); // 5e5193: call 0x5e5060
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 5e5198: mov eax, dword ptr [0x9cc2c4]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5e519d: or ebx, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e51a0: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e51a3: cmp eax, ebx
        if (R.zf) { pc = 0x5e5518; continue; } // 5e51a5: je 0x5e5518
        pc = 0x5e51ab; continue;
      case 0x5e51ab:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e51ab: mov eax, dword ptr [0xaebe0c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e51b0: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e51b2: cmp eax, edi
        R.m.w32(((R.esp + 0x2174) | 0) >>> 0, (R.edi >>> 0)); // 5e51b4: mov dword ptr [esp + 0x2174], edi
        if (!R.zf) { pc = 0x5e5a23; continue; } // 5e51bb: jne 0x5e5a23
        pc = 0x5e51c1; continue;
      case 0x5e51c1:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e51c1: mov eax, dword ptr [0xaebde4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e51c6: cmp eax, edi
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e51c8: je 0x5e5a23
        pc = 0x5e51ce; continue;
      case 0x5e51ce:
        R.esi = (R.m.u32(((R.esp + 0x2184) | 0) >>> 0)) | 0; // 5e51ce: mov esi, dword ptr [esp + 0x2184]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5e51d5: cmp si, bx
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e51d8: je 0x5e5a23
        pc = 0x5e51de; continue;
      case 0x5e51de:
        R.edx = (((R.esp + 0x16c) | 0)) | 0; // 5e51de: lea edx, [esp + 0x16c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e51e5: test edx, edx
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e51e7: je 0x5e5a23
        pc = 0x5e51ed; continue;
      case 0x5e51ed:
        R.ecx = (R.m.u32(((0xaebdd0) | 0) >>> 0)) | 0; // 5e51ed: mov ecx, dword ptr [0xaebdd0]
        R.edx = (R.m.u32(((0xaebe08) | 0) >>> 0)) | 0; // 5e51f3: mov edx, dword ptr [0xaebe08]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e51f9: dec ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e51fa: dec edx
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.edx >>> 0)); // 5e51fb: mov dword ptr [esp + 0x7c], edx
        R.push((R.edi >>> 0)); // 5e51ff: push edi
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 5e5200: lea edx, [esp + 0x98]
        R.push(0x21); // 5e5207: push 0x21
        R.push((R.edx >>> 0)); // 5e5209: push edx
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 5e520a: lea edx, [esp + 0x80]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edi >>> 0)); // 5e5211: mov dword ptr [esp + 0x84], edi
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.edi >>> 0)); // 5e5218: mov dword ptr [esp + 0x80], edi
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 5e521f: mov dword ptr [esp + 0x8c], ecx
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, 0x6c); // 5e5226: mov dword ptr [esp + 0xa0], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e5231: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e5233: push edx
        R.push((R.eax >>> 0)); // 5e5234: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e5235: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5238: test eax, eax
        if (!R.zf) { pc = 0x5e5a23; continue; } // 5e523a: jne 0x5e5a23
        pc = 0x5e5240; continue;
      case 0x5e5240:
        R.eax = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 5e5240: mov eax, dword ptr [esp + 0xb8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebe08) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5247: mov dx, word ptr [0xaebe08]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e524e: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 5e5252: mov eax, dword ptr [esp + 0xa4]
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e5259: mov word ptr [esp + 0x2c], dx
        R.ebp = (R.m.u32(((R.esp + 0x2190) | 0) >>> 0)) | 0; // 5e525e: mov ebp, dword ptr [esp + 0x2190]
        R.edx = R.eax < 0 ? -1 : 0; // 5e5265: cdq 
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdd0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5266: mov cx, word ptr [0xaebdd0]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e526d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e526f: sar eax, 1
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5271: movsx eax, ax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5e5274: cmp ebp, ebx
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5e5276: mov word ptr [esp + 0x2e], cx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5e527b: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x5e529a; continue; } // 5e527f: jle 0x5e529a
        pc = 0x5e5281; continue;
      case 0x5e5281:
        R.eax = (0x5e5aa0) | 0; // 5e5281: mov eax, 0x5e5aa0
        R.m.w32(((0xaebde0) | 0) >>> 0, (R.ebp >>> 0)); // 5e5286: mov dword ptr [0xaebde0], ebp
        R.m.w32(((0xae3178) | 0) >>> 0, (R.edi >>> 0)); // 5e528c: mov dword ptr [0xae3178], edi
        R.m.w32(((0xae3188) | 0) >>> 0, (R.ebx >>> 0)); // 5e5292: mov dword ptr [0xae3188], ebx
        pc = 0x5e529c; continue; // 5e5298: jmp 0x5e529c
      case 0x5e529a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e529a: xor eax, eax
        pc = 0x5e529c; continue;
      case 0x5e529c:
        R.edi = (R.m.u32(((R.esp + 0x2188) | 0) >>> 0)) | 0; // 5e529c: mov edi, dword ptr [esp + 0x2188]
        R.ebx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e52a3: movsx ebx, si
        R.esi = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e52a6: mov esi, dword ptr [esp + 0x2180]
        R.sub((R.ebx >>> 0), 0x7, 32); // 5e52ad: cmp ebx, 7
        if (!R.cBE) { pc = 0x5e540f; continue; } // 5e52b0: ja 0x5e540f
        pc = 0x5e52b6; continue;
      case 0x5e52b6:
        pc = [0x5e52bd, 0x5e52e9, 0x5e5315, 0x5e5341, 0x5e536d, 0x5e5396, 0x5e53bf, 0x5e53e3][R.ebx >>> 0]; continue; // 5e52b6: jmp dword ptr [ebx*4 + 0x5e5a3c]
      case 0x5e52bd:
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 5e52bd: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e52c4: push eax
        R.eax = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e52c5: mov eax, dword ptr [esp + 0x2180]
        R.push((R.ecx >>> 0)); // 5e52cc: push ecx
        R.push((R.edi >>> 0)); // 5e52cd: push edi
        R.push(0x9); // 5e52ce: push 9
        R.edx = (((R.esi + 0x3) | 0)) | 0; // 5e52d0: lea edx, [esi + 3]
        R.push(0x200); // 5e52d3: push 0x200
        R.push((R.edx >>> 0)); // 5e52d8: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5e52d9: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5e52dd: push eax
        R.push((R.ecx >>> 0)); // 5e52de: push ecx
        R.ecx = (0xaebdf4) | 0; // 5e52df: mov ecx, 0xaebdf4
        pc = 0x5e540a; continue; // 5e52e4: jmp 0x5e540a
      case 0x5e52e9:
        R.ecx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e52e9: mov ecx, dword ptr [esp + 0x217c]
        R.edx = (((R.esp + 0x16c) | 0)) | 0; // 5e52f0: lea edx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e52f7: push eax
        R.push((R.edx >>> 0)); // 5e52f8: push edx
        R.push((R.edi >>> 0)); // 5e52f9: push edi
        R.push(0x9); // 5e52fa: push 9
        R.eax = (((R.esi + 0x3) | 0)) | 0; // 5e52fc: lea eax, [esi + 3]
        R.push(0x200); // 5e52ff: push 0x200
        R.push((R.eax >>> 0)); // 5e5304: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5e5305: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 5e5309: push ecx
        R.push((R.edx >>> 0)); // 5e530a: push edx
        R.ecx = (0xaebdf8) | 0; // 5e530b: mov ecx, 0xaebdf8
        pc = 0x5e540a; continue; // 5e5310: jmp 0x5e540a
      case 0x5e5315:
        R.edx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e5315: mov edx, dword ptr [esp + 0x217c]
        R.push((R.eax >>> 0)); // 5e531c: push eax
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 5e531d: lea eax, [esp + 0x170]
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 5e5324: lea ecx, [esi + 4]
        R.push((R.eax >>> 0)); // 5e5327: push eax
        R.push((R.edi >>> 0)); // 5e5328: push edi
        R.push(0xa); // 5e5329: push 0xa
        R.push(0x200); // 5e532b: push 0x200
        R.push((R.ecx >>> 0)); // 5e5330: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5e5331: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 5e5335: push edx
        R.push((R.eax >>> 0)); // 5e5336: push eax
        R.ecx = (0xaebdf8) | 0; // 5e5337: mov ecx, 0xaebdf8
        pc = 0x5e540a; continue; // 5e533c: jmp 0x5e540a
      case 0x5e5341:
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 5e5341: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e5348: push eax
        R.eax = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e5349: mov eax, dword ptr [esp + 0x2180]
        R.push((R.ecx >>> 0)); // 5e5350: push ecx
        R.push((R.edi >>> 0)); // 5e5351: push edi
        R.push(0xe); // 5e5352: push 0xe
        R.edx = (((R.esi + 0x4) | 0)) | 0; // 5e5354: lea edx, [esi + 4]
        R.push(0x200); // 5e5357: push 0x200
        R.push((R.edx >>> 0)); // 5e535c: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5e535d: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5e5361: push eax
        R.push((R.ecx >>> 0)); // 5e5362: push ecx
        R.ecx = (0xaebdfc) | 0; // 5e5363: mov ecx, 0xaebdfc
        pc = 0x5e540a; continue; // 5e5368: jmp 0x5e540a
      case 0x5e536d:
        R.ecx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e536d: mov ecx, dword ptr [esp + 0x217c]
        R.edx = (((R.esp + 0x16c) | 0)) | 0; // 5e5374: lea edx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e537b: push eax
        R.push((R.edx >>> 0)); // 5e537c: push edx
        R.push((R.edi >>> 0)); // 5e537d: push edi
        R.push(0x10); // 5e537e: push 0x10
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 5e5380: lea eax, [esi + 4]
        R.push(0x200); // 5e5383: push 0x200
        R.push((R.eax >>> 0)); // 5e5388: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5e5389: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 5e538d: push ecx
        R.push((R.edx >>> 0)); // 5e538e: push edx
        R.ecx = (0xaebdfc) | 0; // 5e538f: mov ecx, 0xaebdfc
        pc = 0x5e540a; continue; // 5e5394: jmp 0x5e540a
      case 0x5e5396:
        R.edx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e5396: mov edx, dword ptr [esp + 0x217c]
        R.push((R.eax >>> 0)); // 5e539d: push eax
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 5e539e: lea eax, [esp + 0x170]
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 5e53a5: lea ecx, [esi + 4]
        R.push((R.eax >>> 0)); // 5e53a8: push eax
        R.push((R.edi >>> 0)); // 5e53a9: push edi
        R.push(0x12); // 5e53aa: push 0x12
        R.push(0x200); // 5e53ac: push 0x200
        R.push((R.ecx >>> 0)); // 5e53b1: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5e53b2: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 5e53b6: push edx
        R.push((R.eax >>> 0)); // 5e53b7: push eax
        R.ecx = (0xaebdfc) | 0; // 5e53b8: mov ecx, 0xaebdfc
        pc = 0x5e540a; continue; // 5e53bd: jmp 0x5e540a
      case 0x5e53bf:
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 5e53bf: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e53c6: push eax
        R.eax = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e53c7: mov eax, dword ptr [esp + 0x2180]
        R.push((R.ecx >>> 0)); // 5e53ce: push ecx
        R.push((R.edi >>> 0)); // 5e53cf: push edi
        R.push(0x14); // 5e53d0: push 0x14
        R.edx = (((R.esi + 0x9) | 0)) | 0; // 5e53d2: lea edx, [esi + 9]
        R.push(0x280); // 5e53d5: push 0x280
        R.push((R.edx >>> 0)); // 5e53da: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5e53db: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5e53df: push eax
        R.push((R.ecx >>> 0)); // 5e53e0: push ecx
        pc = 0x5e5405; continue; // 5e53e1: jmp 0x5e5405
      case 0x5e53e3:
        R.ecx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e53e3: mov ecx, dword ptr [esp + 0x217c]
        R.edx = (((R.esp + 0x16c) | 0)) | 0; // 5e53ea: lea edx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 5e53f1: push eax
        R.push((R.edx >>> 0)); // 5e53f2: push edx
        R.push((R.edi >>> 0)); // 5e53f3: push edi
        R.push(0x16); // 5e53f4: push 0x16
        R.eax = (((R.esi + 0xb) | 0)) | 0; // 5e53f6: lea eax, [esi + 0xb]
        R.push(0x280); // 5e53f9: push 0x280
        R.push((R.eax >>> 0)); // 5e53fe: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 5e53ff: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 5e5403: push ecx
        R.push((R.edx >>> 0)); // 5e5404: push edx
        pc = 0x5e5405; continue;
      case 0x5e5405:
        R.ecx = (0xaebe00) | 0; // 5e5405: mov ecx, 0xaebe00
        pc = 0x5e540a; continue;
      case 0x5e540a:
        R.call(0x5b0d80, { n: 8, thisEcx: true, calleeClean: true }); // 5e540a: call 0x5b0d80
        pc = 0x5e540f; continue;
      case 0x5e540f:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e540f: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e5414: push 0
        R.push((R.eax >>> 0)); // 5e5416: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e5417: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e5419: call dword ptr [ecx + 0x80]
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5e541f: cmp ebp, -1
        if (R.cLE) { pc = 0x5e5a23; continue; } // 5e5422: jle 0x5e5a23
        pc = 0x5e5428; continue;
      case 0x5e5428:
        R.ecx = (R.m.u32(((0xae3188) | 0) >>> 0)) | 0; // 5e5428: mov ecx, dword ptr [0xae3188]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5e542e: cmp ecx, -1
        if (R.cLE) { pc = 0x5e5a23; continue; } // 5e5431: jle 0x5e5a23
        pc = 0x5e5437; continue;
      case 0x5e5437:
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), 0xffffffff, 32); // 5e5437: cmp dword ptr [0x9cc2c4], -1
        if (R.zf) { pc = 0x5e54f9; continue; } // 5e543e: je 0x5e54f9
        pc = 0x5e5444; continue;
      case 0x5e5444:
        R.sub((R.ebx >>> 0), 0x7, 32); // 5e5444: cmp ebx, 7
        if (!R.cBE) { pc = 0x5e54e7; continue; } // 5e5447: ja 0x5e54e7
        pc = 0x5e544d; continue;
      case 0x5e544d:
        pc = [0x5e5454, 0x5e5454, 0x5e5469, 0x5e547e, 0x5e5493, 0x5e54a8, 0x5e54bd, 0x5e54d2][R.ebx >>> 0]; continue; // 5e544d: jmp dword ptr [ebx*4 + 0x5e5a5c]
      case 0x5e5454:
        R.eax = (0xf) | 0; // 5e5454: mov eax, 0xf
        R.push((R.edi >>> 0)); // 5e5459: push edi
        R.push(0x2); // 5e545a: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e545c: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e5460: push eax
        R.push((R.ecx >>> 0)); // 5e5461: push ecx
        R.push((R.esi >>> 0)); // 5e5462: push esi
        R.push((R.ecx >>> 0)); // 5e5463: push ecx
        pc = 0x5e5a1b; continue; // 5e5464: jmp 0x5e5a1b
      case 0x5e5469:
        R.eax = (0x12) | 0; // 5e5469: mov eax, 0x12
        R.push((R.edi >>> 0)); // 5e546e: push edi
        R.push(0x2); // 5e546f: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e5471: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e5475: push eax
        R.push((R.ecx >>> 0)); // 5e5476: push ecx
        R.push((R.esi >>> 0)); // 5e5477: push esi
        R.push((R.ecx >>> 0)); // 5e5478: push ecx
        pc = 0x5e5a1b; continue; // 5e5479: jmp 0x5e5a1b
      case 0x5e547e:
        R.eax = (0x15) | 0; // 5e547e: mov eax, 0x15
        R.push((R.edi >>> 0)); // 5e5483: push edi
        R.push(0x2); // 5e5484: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e5486: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e548a: push eax
        R.push((R.ecx >>> 0)); // 5e548b: push ecx
        R.push((R.esi >>> 0)); // 5e548c: push esi
        R.push((R.ecx >>> 0)); // 5e548d: push ecx
        pc = 0x5e5a1b; continue; // 5e548e: jmp 0x5e5a1b
      case 0x5e5493:
        R.eax = (0x18) | 0; // 5e5493: mov eax, 0x18
        R.push((R.edi >>> 0)); // 5e5498: push edi
        R.push(0x2); // 5e5499: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e549b: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e549f: push eax
        R.push((R.ecx >>> 0)); // 5e54a0: push ecx
        R.push((R.esi >>> 0)); // 5e54a1: push esi
        R.push((R.ecx >>> 0)); // 5e54a2: push ecx
        pc = 0x5e5a1b; continue; // 5e54a3: jmp 0x5e5a1b
      case 0x5e54a8:
        R.eax = (0x1b) | 0; // 5e54a8: mov eax, 0x1b
        R.push((R.edi >>> 0)); // 5e54ad: push edi
        R.push(0x2); // 5e54ae: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e54b0: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e54b4: push eax
        R.push((R.ecx >>> 0)); // 5e54b5: push ecx
        R.push((R.esi >>> 0)); // 5e54b6: push esi
        R.push((R.ecx >>> 0)); // 5e54b7: push ecx
        pc = 0x5e5a1b; continue; // 5e54b8: jmp 0x5e5a1b
      case 0x5e54bd:
        R.eax = (0x27) | 0; // 5e54bd: mov eax, 0x27
        R.push((R.edi >>> 0)); // 5e54c2: push edi
        R.push(0x2); // 5e54c3: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e54c5: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e54c9: push eax
        R.push((R.ecx >>> 0)); // 5e54ca: push ecx
        R.push((R.esi >>> 0)); // 5e54cb: push esi
        R.push((R.ecx >>> 0)); // 5e54cc: push ecx
        pc = 0x5e5a1b; continue; // 5e54cd: jmp 0x5e5a1b
      case 0x5e54d2:
        R.eax = (0x2d) | 0; // 5e54d2: mov eax, 0x2d
        R.push((R.edi >>> 0)); // 5e54d7: push edi
        R.push(0x2); // 5e54d8: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e54da: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e54de: push eax
        R.push((R.ecx >>> 0)); // 5e54df: push ecx
        R.push((R.esi >>> 0)); // 5e54e0: push esi
        R.push((R.ecx >>> 0)); // 5e54e1: push ecx
        pc = 0x5e5a1b; continue; // 5e54e2: jmp 0x5e5a1b
      case 0x5e54e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e54e7: xor eax, eax
        R.push((R.edi >>> 0)); // 5e54e9: push edi
        R.push(0x2); // 5e54ea: push 2
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e54ec: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e54f0: push eax
        R.push((R.ecx >>> 0)); // 5e54f1: push ecx
        R.push((R.esi >>> 0)); // 5e54f2: push esi
        R.push((R.ecx >>> 0)); // 5e54f3: push ecx
        pc = 0x5e5a1b; continue; // 5e54f4: jmp 0x5e5a1b
      case 0x5e54f9:
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 5e54f9: lea edx, [ebx + ebx*4]
        R.push((R.edi >>> 0)); // 5e54fc: push edi
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5e54fd: shl edx, 8
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e5500: add edx, ebx
        R.push(0x2); // 5e5502: push 2
        R.eax = (R.m.u32(((R.edx * 4 + 0xae1dac) | 0) >>> 0)) | 0; // 5e5504: mov eax, dword ptr [edx*4 + 0xae1dac]
        R.eax = (((R.eax + R.esi + -0x1) | 0)) | 0; // 5e550b: lea eax, [eax + esi - 1]
        R.push((R.eax >>> 0)); // 5e550f: push eax
        R.push((R.ecx >>> 0)); // 5e5510: push ecx
        R.push((R.esi >>> 0)); // 5e5511: push esi
        R.push((R.ecx >>> 0)); // 5e5512: push ecx
        pc = 0x5e5a1b; continue; // 5e5513: jmp 0x5e5a1b
      case 0x5e5518:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e5518: mov eax, dword ptr [0xaebe0c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 5e551d: mov dword ptr [esp + 0x44], ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5521: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5e5523: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x5e5a23; continue; } // 5e5527: jne 0x5e5a23
        pc = 0x5e552d; continue;
      case 0x5e552d:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e552d: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5532: test eax, eax
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e5534: je 0x5e5a23
        pc = 0x5e553a; continue;
      case 0x5e553a:
        R.eax = (R.m.u32(((R.esp + 0x2184) | 0) >>> 0)) | 0; // 5e553a: mov eax, dword ptr [esp + 0x2184]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5e5541: cmp ax, bx
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e5544: je 0x5e5a23
        pc = 0x5e554a; continue;
      case 0x5e554a:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e554a: movsx esi, ax
        R.edx = (((R.esp + 0x16c) | 0)) | 0; // 5e554d: lea edx, [esp + 0x16c]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.esi >>> 0)); // 5e5554: mov dword ptr [esp + 0x58], esi
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 5e5558: lea ecx, [esi + esi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 5e555b: shl ecx, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e555e: add ecx, esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e5560: test edx, edx
        R.edi = (((R.ecx * 4 + 0xae1dac) | 0)) | 0; // 5e5562: lea edi, [ecx*4 + 0xae1dac]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 5e5569: mov dword ptr [esp + 0x38], edi
        if (R.zf) { pc = 0x5e5a23; continue; } // 5e556d: je 0x5e5a23
        pc = 0x5e5573; continue;
      case 0x5e5573:
        R.ecx = (R.m.u32(((R.esp + 0x2188) | 0) >>> 0)) | 0; // 5e5573: mov ecx, dword ptr [esp + 0x2188]
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e557a: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e5580: and ecx, 0xffff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 5e5586: mov dword ptr [esp + 0x18], 1
        R.eax = ((R.ecx >>> 0)) | 0; // 5e558e: mov eax, ecx
        R.ebp = (((R.edx + 0x1) | 0)) | 0; // 5e5590: lea ebp, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e5593: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5595: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5597: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebp >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e559a: div ebp
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e559c: mov edx, dword ptr [0xae316c]
        R.ebp = (((R.edx + 0x1) | 0)) | 0; // 5e55a2: lea ebp, [edx + 1]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e55a5: mov byte ptr [esp + 0x60], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e55a9: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e55ab: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e55ad: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e55af: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebp >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e55b2: div ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e55b4: xor edx, edx
        R.ebp = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e55b6: mov ebp, dword ptr [esp + 0x217c]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 5e55bd: mov dword ptr [esp + 0x40], ebp
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e55c1: mov byte ptr [esp + 0x68], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e55c5: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e55c7: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e55cd: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e55cf: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e55d2: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e55d3: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x16c) | 0) >>> 0)) | 0; // 5e55d5: mov ecx, dword ptr [esp + 0x16c]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5e55dc: test cx, cx
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e55df: mov byte ptr [esp + 0x70], al
        if (R.zf) { pc = 0x5e599b; continue; } // 5e55e3: je 0x5e599b
        pc = 0x5e55e9; continue;
      case 0x5e55e9:
        R.eax = (((R.esp + 0x16c) | 0)) | 0; // 5e55e9: lea eax, [esp + 0x16c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5e55f0: mov dword ptr [esp + 0x30], eax
        pc = 0x5e55f4; continue;
      case 0x5e55f4:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7c, 16); // 5e55f4: cmp cx, 0x7c
        if (!R.zf) { pc = 0x5e5601; continue; } // 5e55f8: jne 0x5e5601
        pc = 0x5e55fa; continue;
      case 0x5e55fa:
        R.ecx = (0x20) | 0; // 5e55fa: mov ecx, 0x20
        pc = 0x5e560b; continue; // 5e55ff: jmp 0x5e560b
      case 0x5e5601:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x20, 16); // 5e5601: cmp cx, 0x20
        if (R.cf) { pc = 0x5e597b; continue; } // 5e5605: jb 0x5e597b
        pc = 0x5e560b; continue;
      case 0x5e560b:
        R.eax = ((R.ecx >>> 0)) | 0; // 5e560b: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e560d: and eax, 0xffff
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e5612: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4 + 0x5) | 0)) | 0; // 5e5615: lea eax, [eax + eax*4 + 5]
        R.esi = (R.m.u32(((R.edi + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 5e5619: mov esi, dword ptr [edi + edx*4 + 4]
        R.ebx = (R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0)) | 0; // 5e561d: mov ebx, dword ptr [edi + eax*4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e5620: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 5e5622: mov dword ptr [esp + 0x34], esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e5626: test ebx, ebx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 5e5628: mov dword ptr [esp + 0x64], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5e562c: mov dword ptr [esp + 0x20], ebx
        if (R.zf) { pc = 0x5e592d; continue; } // 5e5630: je 0x5e592d
        pc = 0x5e5636; continue;
      case 0x5e5636:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x20, 16); // 5e5636: cmp cx, 0x20
        if (R.cBE) { pc = 0x5e592d; continue; } // 5e563a: jbe 0x5e592d
        pc = 0x5e5640; continue;
      case 0x5e5640:
        R.ecx = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e5640: mov ecx, dword ptr [esp + 0x2180]
        R.eax = (((R.esi + R.ebp + -0x1) | 0)) | 0; // 5e5647: lea eax, [esi + ebp - 1]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5e564b: mov dword ptr [esp + 0x3c], eax
        R.edi = (((R.edx + R.ecx + -0x1) | 0)) | 0; // 5e564f: lea edi, [edx + ecx - 1]
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 5e5653: lea edx, [esp + 0x84]
        R.push((R.edx >>> 0)); // 5e565a: push edx
        R.push((R.edi >>> 0)); // 5e565b: push edi
        R.push((R.eax >>> 0)); // 5e565c: push eax
        R.push((R.ecx >>> 0)); // 5e565d: push ecx
        R.push((R.ebp >>> 0)); // 5e565e: push ebp
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e565f: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e5664: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5667: test eax, eax
        if (R.zf) { pc = 0x5e5929; continue; } // 5e5669: je 0x5e5929
        pc = 0x5e566f; continue;
      case 0x5e566f:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e566f: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e5674: push 0
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5e5676: lea edx, [esp + 0x104]
        R.push(0x21); // 5e567d: push 0x21
        R.push((R.edx >>> 0)); // 5e567f: push edx
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 5e5680: lea edx, [esp + 0x90]
        R.m.w32(((R.esp + 0x10c) | 0) >>> 0, 0x6c); // 5e5687: mov dword ptr [esp + 0x10c], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e5692: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e5694: push edx
        R.push((R.eax >>> 0)); // 5e5695: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e5696: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5699: test eax, eax
        if (!R.zf) { pc = 0x5e5a23; continue; } // 5e569b: jne 0x5e5a23
        pc = 0x5e56a1; continue;
      case 0x5e56a1:
        R.eax = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e56a1: mov eax, dword ptr [esp + 0x2180]
        R.esi = (R.m.u32(((R.esp + 0x124) | 0) >>> 0)) | 0; // 5e56a8: mov esi, dword ptr [esp + 0x124]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e56af: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5e56b1: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 5e56b5: mov dword ptr [esp + 0x4c], eax
        if (!R.cLE) { pc = 0x5e5915; continue; } // 5e56b9: jg 0x5e5915
        pc = 0x5e56bf; continue;
      case 0x5e56bf:
        pc = 0x5e56c5; continue; // 5e56bf: jmp 0x5e56c5
      case 0x5e56c1:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e56c1: mov esi, dword ptr [esp + 0x14]
        pc = 0x5e56c5; continue;
      case 0x5e56c5:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e56c5: mov eax, dword ptr [esp + 0x3c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e56c9: mov ecx, ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5e56cb: cmp ebp, eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 5e56cd: mov dword ptr [esp + 0x50], ecx
        if (!R.cLE) { pc = 0x5e58c6; continue; } // 5e56d1: jg 0x5e58c6
        pc = 0x5e56d7; continue;
      case 0x5e56d7:
        R.eax = ((R.ecx >>> 0)) | 0; // 5e56d7: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e56d9: sub eax, ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 5e56db: and eax, 0x80000001
        if (!R.sf) { pc = 0x5e56e7; continue; } // 5e56e0: jns 0x5e56e7
        pc = 0x5e56e2; continue;
      case 0x5e56e2:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e56e2: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 5e56e3: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e56e6: inc eax
        pc = 0x5e56e7; continue;
      case 0x5e56e7:
        if (!R.zf) { pc = 0x5e56f4; continue; } // 5e56e7: jne 0x5e56f4
        pc = 0x5e56e9; continue;
      case 0x5e56e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e56e9: mov al, byte ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5e56eb: shr al, 4
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e56ee: mov byte ptr [esp + 0x48], al
        pc = 0x5e570d; continue; // 5e56f2: jmp 0x5e570d
      case 0x5e56f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e56f4: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e56f6: mov al, byte ptr [ebx]
        R.eax = (R.logic((R.eax >>> 0) & 0x8000000f, 32)) | 0; // 5e56f8: and eax, 0x8000000f
        if (!R.sf) { pc = 0x5e5704; continue; } // 5e56fd: jns 0x5e5704
        pc = 0x5e56ff; continue;
      case 0x5e56ff:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e56ff: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffff0, 32)) | 0; // 5e5700: or eax, 0xfffffff0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e5703: inc eax
        pc = 0x5e5704; continue;
      case 0x5e5704:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e5704: inc ebx
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5705: mov byte ptr [esp + 0x48], al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5e5709: mov dword ptr [esp + 0x20], ebx
        pc = 0x5e570d; continue;
      case 0x5e570d:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5e570d: cmp al, 0xf
        if (!R.zf) { pc = 0x5e5721; continue; } // 5e570f: jne 0x5e5721
        pc = 0x5e5711; continue;
      case 0x5e5711:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2188) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5711: mov dx, word ptr [esp + 0x2188]
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e5719: mov word ptr [esi], dx
        pc = 0x5e58ae; continue; // 5e571c: jmp 0x5e58ae
      case 0x5e5721:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5e5721: test al, al
        if (R.zf) { pc = 0x5e58ae; continue; } // 5e5723: je 0x5e58ae
        pc = 0x5e5729; continue;
      case 0x5e5729:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5729: mov cx, word ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e572c: mov edx, dword ptr [esp + 0x44]
        R.ebp = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e5730: mov ebp, dword ptr [0xaebe0c]
        R.eax = ((R.ecx >>> 0)) | 0; // 5e5736: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e5738: and eax, 0xffff
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e573d: cmp eax, edx
        if (R.zf) { pc = 0x5e5791; continue; } // 5e573f: je 0x5e5791
        pc = 0x5e5741; continue;
      case 0x5e5741:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e5741: test ebp, ebp
        if (!R.zf) { pc = 0x5e5791; continue; } // 5e5743: jne 0x5e5791
        pc = 0x5e5745; continue;
      case 0x5e5745:
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e5745: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e574b: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e5751: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e5753: and eax, edx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e5755: lea esi, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5758: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e575b: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e575d: div esi
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e575f: mov edx, dword ptr [0xae316c]
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e5765: lea esi, [edx + 1]
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5768: mov byte ptr [esp + 0x5c], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e576c: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e576e: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5770: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5772: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e5775: div esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5777: xor edx, edx
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5779: mov byte ptr [esp + 0x54], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e577d: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e577f: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e5785: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5787: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e578a: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e578b: div ecx
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e578d: mov byte ptr [esp + 0x6c], al
        pc = 0x5e5791; continue;
      case 0x5e5791:
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e5791: mov esi, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5e5795: mov ecx, dword ptr [esp + 0x60]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5e5799: mov edx, dword ptr [esp + 0x5c]
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 5e579d: and esi, 0xff
        R.edi = (0xf) | 0; // 5e57a3: mov edi, 0xf
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e57a8: and ecx, 0xff
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 5e57ae: sub edi, esi
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e57b0: and edx, 0xff
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e57b6: imul ecx, esi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e57b9: imul edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e57bc: add ecx, edx
        R.eax = (0x88888889) | 0; // 5e57be: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e57c3: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e57c5: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5e57c7: mov ecx, dword ptr [esp + 0x68]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5e57cb: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5e57ce: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 5e57d0: mov ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5e57d2: mov edx, dword ptr [esp + 0x54]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e57d6: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e57dc: and edx, 0xff
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e57e2: imul ecx, esi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e57e5: imul edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e57e8: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e57eb: add ebx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e57ed: add ecx, edx
        R.eax = (0x88888889) | 0; // 5e57ef: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e57f4: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e57f6: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5e57f8: mov ecx, dword ptr [esp + 0x70]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5e57fc: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5e57ff: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e5801: and ecx, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e5807: shr eax, 0x1f
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e580a: imul ecx, esi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e580d: add edx, eax
        R.eax = (0x88888889) | 0; // 5e580f: mov eax, 0x88888889
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e5814: mov byte ptr [esp + 0x13], dl
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5e5818: mov edx, dword ptr [esp + 0x6c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e581c: and edx, 0xff
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e5822: imul edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e5825: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e5827: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e5829: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 5e582b: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 5e582e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e5830: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e5833: add edx, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e5835: test ebp, ebp
        if (R.zf) { pc = 0x5e583d; continue; } // 5e5837: je 0x5e583d
        pc = 0x5e5839; continue;
      case 0x5e5839:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5839: xor eax, eax
        pc = 0x5e588e; continue; // 5e583b: jmp 0x5e588e
      case 0x5e583d:
        R.sub(R.m.u32(((0xae316c) | 0) >>> 0), 0x7e0, 32); // 5e583d: cmp dword ptr [0xae316c], 0x7e0
        if (!R.zf) { pc = 0x5e5867; continue; } // 5e5847: jne 0x5e5867
        pc = 0x5e5849; continue;
      case 0x5e5849:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5849: movzx cx, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e584f: and bl, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e5852: xor ax, ax
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e5855: mov al, bl
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e5857: and ecx, 0xfffc
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e585d: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e5860: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e5862: shl eax, 3
        pc = 0x5e5885; continue; // 5e5865: jmp 0x5e5885
      case 0x5e5867:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5867: movzx cx, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e586d: xor ax, ax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e5870: and ecx, 0xfff8
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e5876: mov al, bl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e5878: and eax, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e587d: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e5880: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e5882: shl eax, 2
        pc = 0x5e5885; continue;
      case 0x5e5885:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e5885: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e5888: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e588c: or eax, edx
        pc = 0x5e588e; continue;
      case 0x5e588e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e588e: mov ecx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e5892: mov ebx, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e5896: mov ebp, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e589a: mov esi, dword ptr [esp + 0x14]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e589e: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e58a1: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e58a5: and eax, 0xffff
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5e58aa: mov dword ptr [esp + 0x44], eax
        pc = 0x5e58ae; continue;
      case 0x5e58ae:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e58ae: mov eax, dword ptr [esp + 0x3c]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5e58b2: add esi, 2
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e58b5: inc ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5e58b6: mov dword ptr [esp + 0x14], esi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e58ba: cmp ecx, eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 5e58bc: mov dword ptr [esp + 0x50], ecx
        if (R.cLE) { pc = 0x5e56d7; continue; } // 5e58c0: jle 0x5e56d7
        pc = 0x5e58c6; continue;
      case 0x5e58c6:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e58c6: sub ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000001, 32)) | 0; // 5e58c8: and ecx, 0x80000001
        if (!R.sf) { pc = 0x5e58d5; continue; } // 5e58ce: jns 0x5e58d5
        pc = 0x5e58d0; continue;
      case 0x5e58d0:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e58d0: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffe, 32)) | 0; // 5e58d1: or ecx, 0xfffffffe
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e58d4: inc ecx
        pc = 0x5e58d5; continue;
      case 0x5e58d5:
        if (R.zf) { pc = 0x5e58dc; continue; } // 5e58d5: je 0x5e58dc
        pc = 0x5e58d7; continue;
      case 0x5e58d7:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e58d7: inc ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5e58d8: mov dword ptr [esp + 0x20], ebx
        pc = 0x5e58dc; continue;
      case 0x5e58dc:
        R.eax = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 5e58dc: mov eax, dword ptr [esp + 0x110]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e58e3: mov edi, dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 5e58e7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e58e8: sub eax, edx
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e58ea: mov ecx, dword ptr [esp + 0x64]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e58ee: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e58f0: sub eax, edi
        R.edx = (((R.esi + R.eax * 2) | 0)) | 0; // 5e58f2: lea edx, [esi + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e58f5: mov eax, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e58f9: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((R.esp + 0x2180) | 0) >>> 0)) | 0; // 5e58fd: mov edx, dword ptr [esp + 0x2180]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e5904: inc eax
        R.ecx = (((R.ecx + R.edx + -0x1) | 0)) | 0; // 5e5905: lea ecx, [ecx + edx - 1]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 5e5909: mov dword ptr [esp + 0x4c], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e590d: cmp eax, ecx
        if (R.cLE) { pc = 0x5e56c1; continue; } // 5e590f: jle 0x5e56c1
        pc = 0x5e5915; continue;
      case 0x5e5915:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e5915: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e591a: push 0
        R.push((R.eax >>> 0)); // 5e591c: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e591d: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x80) | 0) >>> 0)); // 5e591f: call dword ptr [edx + 0x80]
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e5925: mov esi, dword ptr [esp + 0x34]
        pc = 0x5e5929; continue;
      case 0x5e5929:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e5929: mov edi, dword ptr [esp + 0x38]
        pc = 0x5e592d; continue;
      case 0x5e592d:
        R.eax = (R.m.u32(((R.esp + 0x2190) | 0) >>> 0)) | 0; // 5e592d: mov eax, dword ptr [esp + 0x2190]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e5934: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e5938: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e5939: cmp ecx, eax
        if (!R.zf) { pc = 0x5e5953; continue; } // 5e593b: jne 0x5e5953
        pc = 0x5e593d; continue;
      case 0x5e593d:
        R.edx = (R.m.u32(((R.esp + 0x217c) | 0) >>> 0)) | 0; // 5e593d: mov edx, dword ptr [esp + 0x217c]
        R.eax = (((R.ebp + -0x1) | 0)) | 0; // 5e5944: lea eax, [ebp - 1]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5e5947: cmp edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5e5949: mov dword ptr [esp + 0x1c], edx
        if (!R.cLE) { pc = 0x5e5953; continue; } // 5e594d: jg 0x5e5953
        pc = 0x5e594f; continue;
      case 0x5e594f:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e594f: mov dword ptr [esp + 0x1c], eax
        pc = 0x5e5953; continue;
      case 0x5e5953:
        R.edx = (R.m.u32(((R.esp + 0x2184) | 0) >>> 0)) | 0; // 5e5953: mov edx, dword ptr [esp + 0x2184]
        R.push((R.ecx >>> 0)); // 5e595a: push ecx
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 5e595b: lea ecx, [esp + 0x170]
        R.push((R.ecx >>> 0)); // 5e5962: push ecx
        R.push((R.edx >>> 0)); // 5e5963: push edx
        R.call(0x5e5d60, { n: 3, thisEcx: false, calleeClean: false }); // 5e5964: call 0x5e5d60
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e5969: add eax, esi
        R.esi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5e596b: mov esi, dword ptr [esp + 0x64]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5e596f: add ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5e5971: add esp, 0xc
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 5e5974: mov dword ptr [esp + 0x40], ebp
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5e5978: or ebx, 0xffffffff
        pc = 0x5e597b; continue;
      case 0x5e597b:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e597b: mov eax, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e597f: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5e5983: add eax, 2
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e5986: inc edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5e5987: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5e598b: mov dword ptr [esp + 0x30], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e598f: mov cx, word ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5e5992: test cx, cx
        if (!R.zf) { pc = 0x5e55f4; continue; } // 5e5995: jne 0x5e55f4
        pc = 0x5e599b; continue;
      case 0x5e599b:
        R.eax = (R.m.u32(((R.esp + 0x2190) | 0) >>> 0)) | 0; // 5e599b: mov eax, dword ptr [esp + 0x2190]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e59a2: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e59a6: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e59a7: cmp ecx, eax
        if (!R.zf) { pc = 0x5e59af; continue; } // 5e59a9: jne 0x5e59af
        pc = 0x5e59ab; continue;
      case 0x5e59ab:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5e59ab: mov dword ptr [esp + 0x1c], ebp
        pc = 0x5e59af; continue;
      case 0x5e59af:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e59af: mov edx, dword ptr [esp + 0x1c]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5e59b3: cmp edx, ebx
        if (R.cLE) { pc = 0x5e5a23; continue; } // 5e59b5: jle 0x5e5a23
        pc = 0x5e59b7; continue;
      case 0x5e59b7:
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), (R.ebx >>> 0), 32); // 5e59b7: cmp dword ptr [0x9cc2c4], ebx
        if (R.zf) { pc = 0x5e5a00; continue; } // 5e59bd: je 0x5e5a00
        pc = 0x5e59bf; continue;
      case 0x5e59bf:
        R.sub((R.esi >>> 0), 0x7, 32); // 5e59bf: cmp esi, 7
        if (!R.cBE) { pc = 0x5e59fc; continue; } // 5e59c2: ja 0x5e59fc
        pc = 0x5e59c4; continue;
      case 0x5e59c4:
        pc = [0x5e59cb, 0x5e59cb, 0x5e59d2, 0x5e59d9, 0x5e59e0, 0x5e59e7, 0x5e59ee, 0x5e59f5][R.esi >>> 0]; continue; // 5e59c4: jmp dword ptr [esi*4 + 0x5e5a7c]
      case 0x5e59cb:
        R.eax = (0xf) | 0; // 5e59cb: mov eax, 0xf
        pc = 0x5e5a02; continue; // 5e59d0: jmp 0x5e5a02
      case 0x5e59d2:
        R.eax = (0x12) | 0; // 5e59d2: mov eax, 0x12
        pc = 0x5e5a02; continue; // 5e59d7: jmp 0x5e5a02
      case 0x5e59d9:
        R.eax = (0x15) | 0; // 5e59d9: mov eax, 0x15
        pc = 0x5e5a02; continue; // 5e59de: jmp 0x5e5a02
      case 0x5e59e0:
        R.eax = (0x18) | 0; // 5e59e0: mov eax, 0x18
        pc = 0x5e5a02; continue; // 5e59e5: jmp 0x5e5a02
      case 0x5e59e7:
        R.eax = (0x1b) | 0; // 5e59e7: mov eax, 0x1b
        pc = 0x5e5a02; continue; // 5e59ec: jmp 0x5e5a02
      case 0x5e59ee:
        R.eax = (0x27) | 0; // 5e59ee: mov eax, 0x27
        pc = 0x5e5a02; continue; // 5e59f3: jmp 0x5e5a02
      case 0x5e59f5:
        R.eax = (0x2d) | 0; // 5e59f5: mov eax, 0x2d
        pc = 0x5e5a02; continue; // 5e59fa: jmp 0x5e5a02
      case 0x5e59fc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e59fc: xor eax, eax
        pc = 0x5e5a02; continue; // 5e59fe: jmp 0x5e5a02
      case 0x5e5a00:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e5a00: mov eax, dword ptr [edi]
        pc = 0x5e5a02; continue;
      case 0x5e5a02:
        R.ecx = (R.m.u32(((R.esp + 0x2188) | 0) >>> 0)) | 0; // 5e5a02: mov ecx, dword ptr [esp + 0x2188]
        R.push((R.ecx >>> 0)); // 5e5a09: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2184) | 0) >>> 0)) | 0; // 5e5a0a: mov ecx, dword ptr [esp + 0x2184]
        R.push(0x2); // 5e5a11: push 2
        R.eax = (((R.eax + R.ecx + -0x1) | 0)) | 0; // 5e5a13: lea eax, [eax + ecx - 1]
        R.push((R.eax >>> 0)); // 5e5a17: push eax
        R.push((R.edx >>> 0)); // 5e5a18: push edx
        R.push((R.ecx >>> 0)); // 5e5a19: push ecx
        R.push((R.edx >>> 0)); // 5e5a1a: push edx
        pc = 0x5e5a1b; continue;
      case 0x5e5a1b:
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e5a1b: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e5a20: add esp, 0x18
        pc = 0x5e5a23; continue;
      case 0x5e5a23:
        R.ecx = (R.m.u32(((R.esp + 0x216c) | 0) >>> 0)) | 0; // 5e5a23: mov ecx, dword ptr [esp + 0x216c]
        R.edi = (R.pop()) | 0; // 5e5a2a: pop edi
        R.esi = (R.pop()) | 0; // 5e5a2b: pop esi
        R.ebp = (R.pop()) | 0; // 5e5a2c: pop ebp
        R.ebx = (R.pop()) | 0; // 5e5a2d: pop ebx
        /* fs */ // 5e5a2e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2168, 32)) | 0; // 5e5a35: add esp, 0x2168
        return R.ret(0); // 5e5a3b: ret 
      default: throw new Error(`f_5e5160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
