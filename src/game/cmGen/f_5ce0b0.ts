// 0x5ce0b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 544710=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ce0b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ce0b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ce0b0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 5ce0b0: sub esp, 0x1c
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5ce0b3: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5ce0b8: mov ecx, dword ptr [0xae23b4]
        R.push((R.esi >>> 0)); // 5ce0be: push esi
        R.push((R.edi >>> 0)); // 5ce0bf: push edi
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5ce0c0: lea edx, [eax + eax*8]
        R.esi = ((R.ecx >>> 0)) | 0; // 5ce0c3: mov esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5ce0c5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce0c8: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ce0ca: add eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5ce0cc: mov dword ptr [esp + 0xc], esi
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 5ce0d0: lea edi, [eax + edx*4]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ce0d3: cmp esi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5ce0d5: mov dword ptr [esp + 0x20], edi
        if (!R.cf) { pc = 0x5ce2ca; continue; } // 5ce0d9: jae 0x5ce2ca
        pc = 0x5ce0df; continue;
      case 0x5ce0df:
        R.push((R.ebx >>> 0)); // 5ce0df: push ebx
        R.ebx = (((R.esi + 0xd7) | 0)) | 0; // 5ce0e0: lea ebx, [esi + 0xd7]
        R.push((R.ebp >>> 0)); // 5ce0e6: push ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5ce0e7: mov dword ptr [esp + 0x20], ebx
        pc = 0x5ce0eb; continue;
      case 0x5ce0eb:
        R.push((R.esi >>> 0)); // 5ce0eb: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5ce0ec: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce0f1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce0f4: test eax, eax
        if (!R.zf) { pc = 0x5ce2a8; continue; } // 5ce0f6: jne 0x5ce2a8
        pc = 0x5ce0fc; continue;
      case 0x5ce0fc:
        R.push(0x7); // 5ce0fc: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce0fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce103: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce106: test eax, eax
        if (!R.zf) { pc = 0x5ce2a8; continue; } // 5ce108: jne 0x5ce2a8
        pc = 0x5ce10e; continue;
      case 0x5ce10e:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5ce10e: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ce110: xor edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5ce112: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 5ce116: mov dword ptr [esp + 0x1c], 0x32
        pc = 0x5ce11e; continue;
      case 0x5ce11e:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5ce11e: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce120: test esi, esi
        if (R.zf) { pc = 0x5ce16e; continue; } // 5ce122: je 0x5ce16e
        pc = 0x5ce124; continue;
      case 0x5ce124:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5ce124: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ce12a: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ce12c: cmp eax, ecx
        if (!R.cL) { pc = 0x5ce16e; continue; } // 5ce12e: jge 0x5ce16e
        pc = 0x5ce130; continue;
      case 0x5ce130:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ce130: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5ce134: mov ecx, dword ptr [esi + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ce137: cmp ecx, eax
        if (!R.zf) { pc = 0x5ce16e; continue; } // 5ce139: jne 0x5ce16e
        pc = 0x5ce13b; continue;
      case 0x5ce13b:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5ce13b: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ce13e: test ecx, ecx
        if (R.zf) { pc = 0x5ce16e; continue; } // 5ce140: je 0x5ce16e
        pc = 0x5ce142; continue;
      case 0x5ce142:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5ce142: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5ce148: push eax
        R.push((R.esi >>> 0)); // 5ce149: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5ce14a: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce14f: test eax, eax
        if (R.zf) { pc = 0x5ce16e; continue; } // 5ce151: je 0x5ce16e
        pc = 0x5ce153; continue;
      case 0x5ce153:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5ce153: mov edx, dword ptr [esi + 0x61]
        R.eax = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce156: movsx eax, byte ptr [eax + 0x44]
        R.ecx = (((R.m.u8(((R.edx + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce15a: movsx ecx, byte ptr [edx + 0x2f]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5ce15e: imul eax, ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ce161: add ebp, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ce163: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce167: add ecx, eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5ce169: inc edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5ce16a: mov dword ptr [esp + 0x18], ecx
        pc = 0x5ce16e; continue;
      case 0x5ce16e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce16e: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 5ce172: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5ce175: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5ce176: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x5ce11e; continue; } // 5ce17a: jne 0x5ce11e
        pc = 0x5ce17c; continue;
      case 0x5ce17c:
        R.sub((R.edi >>> 0), 0x10, 32); // 5ce17c: cmp edi, 0x10
        if (!R.cL) { pc = 0x5ce18f; continue; } // 5ce17f: jge 0x5ce18f
        pc = 0x5ce181; continue;
      case 0x5ce181:
        R.eax = (0x10) | 0; // 5ce181: mov eax, 0x10
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ce186: sub eax, edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5ce188: lea ecx, [eax + eax*4]
        R.ebp = (((R.ebp + R.ecx * 2) | 0)) | 0; // 5ce18b: lea ebp, [ebp + ecx*2]
        pc = 0x5ce18f; continue;
      case 0x5ce18f:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ce18f: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5ce193: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5ce19b: mov dword ptr [esp + 0x1c], edx
        pc = 0x5ce19f; continue;
      case 0x5ce19f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ce19f: test ebp, ebp
        if (R.zf) { pc = 0x5ce2a0; continue; } // 5ce1a1: je 0x5ce2a0
        pc = 0x5ce1a7; continue;
      case 0x5ce1a7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce1a7: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ce1ab: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce1ad: test esi, esi
        if (R.zf) { pc = 0x5ce283; continue; } // 5ce1af: je 0x5ce283
        pc = 0x5ce1b5; continue;
      case 0x5ce1b5:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5ce1b5: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ce1bb: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ce1bd: cmp eax, ecx
        if (!R.cL) { pc = 0x5ce283; continue; } // 5ce1bf: jge 0x5ce283
        pc = 0x5ce1c5; continue;
      case 0x5ce1c5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ce1c5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5ce1c9: mov ecx, dword ptr [esi + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ce1cc: cmp ecx, eax
        if (!R.zf) { pc = 0x5ce283; continue; } // 5ce1ce: jne 0x5ce283
        pc = 0x5ce1d4; continue;
      case 0x5ce1d4:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5ce1d4: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ce1d7: test ecx, ecx
        if (R.zf) { pc = 0x5ce283; continue; } // 5ce1d9: je 0x5ce283
        pc = 0x5ce1df; continue;
      case 0x5ce1df:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5ce1df: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5ce1e5: push eax
        R.push((R.esi >>> 0)); // 5ce1e6: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5ce1e7: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce1ec: test eax, eax
        if (!R.zf) { pc = 0x5ce1f6; continue; } // 5ce1ee: jne 0x5ce1f6
        pc = 0x5ce1f0; continue;
      case 0x5ce1f0:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ce1f0: mov byte ptr [esp + 0x13], al
        pc = 0x5ce1fd; continue; // 5ce1f4: jmp 0x5ce1fd
      case 0x5ce1f6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce1f6: mov dl, byte ptr [eax + 0x44]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ce1f9: mov byte ptr [esp + 0x13], dl
        pc = 0x5ce1fd; continue;
      case 0x5ce1fd:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5ce1fd: mov eax, dword ptr [esi + 0x61]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ce200: mov edx, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce204: movsx ecx, byte ptr [eax + 0x2f]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 5ce208: lea eax, [edx + edx]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5ce20b: add ecx, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 5ce20d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce20e: idiv ecx
        R.push((R.eax >>> 0)); // 5ce210: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce211: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce216: movsx ecx, byte ptr [esp + 0x17]
        R.ebx = ((R.eax >>> 0)) | 0; // 5ce21b: mov ebx, eax
        R.eax = (0x2aaaaaab) | 0; // 5ce21d: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5ce222: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5ce224: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 5ce226: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5ce228: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce22b: add edx, eax
        R.push((R.edx >>> 0)); // 5ce22d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce22e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ce233: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce236: add bl, al
        if (!R.sf) { pc = 0x5ce259; continue; } // 5ce238: jns 0x5ce259
        pc = 0x5ce23a; continue;
      case 0x5ce23a:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce23a: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 5ce23d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce23e: call 0x90cfc0
        R.push(0xfffffffb); // 5ce243: push -5
        R.edi = ((R.eax >>> 0)) | 0; // 5ce245: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce247: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ce24c: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5ce24f: cmp edi, eax
        if (!R.cL) { pc = 0x5ce259; continue; } // 5ce251: jge 0x5ce259
        pc = 0x5ce253; continue;
      case 0x5ce253:
        R.push(0x1); // 5ce253: push 1
        R.push(0xffffffff); // 5ce255: push -1
        pc = 0x5ce27a; continue; // 5ce257: jmp 0x5ce27a
      case 0x5ce259:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5ce259: test bl, bl
        if (R.cLE) { pc = 0x5ce283; continue; } // 5ce25b: jle 0x5ce283
        pc = 0x5ce25d; continue;
      case 0x5ce25d:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce25d: movsx edx, bl
        R.push((R.edx >>> 0)); // 5ce260: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce261: call 0x90cfc0
        R.push(0x5); // 5ce266: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 5ce268: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce26a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ce26f: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5ce272: cmp edi, eax
        if (R.cLE) { pc = 0x5ce283; continue; } // 5ce274: jle 0x5ce283
        pc = 0x5ce276; continue;
      case 0x5ce276:
        R.push(0x1); // 5ce276: push 1
        R.push(0x1); // 5ce278: push 1
        pc = 0x5ce27a; continue;
      case 0x5ce27a:
        R.push((R.esi >>> 0)); // 5ce27a: push esi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 5ce27b: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ce280: add esp, 0xc
        pc = 0x5ce283; continue;
      case 0x5ce283:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ce283: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce287: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ce28b: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 5ce28c: add edx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 5ce28f: cmp eax, 0x32
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5ce292: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5ce296: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x5ce19f; continue; } // 5ce29a: jl 0x5ce19f
        pc = 0x5ce2a0; continue;
      case 0x5ce2a0:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce2a0: mov edi, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ce2a4: mov esi, dword ptr [esp + 0x14]
        pc = 0x5ce2a8; continue;
      case 0x5ce2a8:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ce2a8: mov ebx, dword ptr [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 5ce2ac: add esi, 0x245
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 5ce2b2: add ebx, 0x245
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ce2b8: cmp esi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5ce2ba: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5ce2be: mov dword ptr [esp + 0x20], ebx
        if (R.cf) { pc = 0x5ce0eb; continue; } // 5ce2c2: jb 0x5ce0eb
        pc = 0x5ce2c8; continue;
      case 0x5ce2c8:
        R.ebp = (R.pop()) | 0; // 5ce2c8: pop ebp
        R.ebx = (R.pop()) | 0; // 5ce2c9: pop ebx
        pc = 0x5ce2ca; continue;
      case 0x5ce2ca:
        R.edi = (R.pop()) | 0; // 5ce2ca: pop edi
        R.esi = (R.pop()) | 0; // 5ce2cb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5ce2cc: add esp, 0x1c
        return R.ret(0); // 5ce2cf: ret 
      default: throw new Error(`f_5ce0b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
