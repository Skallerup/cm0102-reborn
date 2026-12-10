// 0x5ac3b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5a8f60=0, 5cc7d0=0, 5e8290=9, 68d0d0=2tc, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=10, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ac3b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ac3b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ac3b0:
        R.esp = (R.sub((R.esp >>> 0), 0x254, 32)) | 0; // 5ac3b0: sub esp, 0x254
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac3b6: xor eax, eax
        R.push((R.ebx >>> 0)); // 5ac3b8: push ebx
        R.push((R.ebp >>> 0)); // 5ac3b9: push ebp
        R.push((R.esi >>> 0)); // 5ac3ba: push esi
        R.push((R.edi >>> 0)); // 5ac3bb: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5ac3bc: mov edi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac3be: mov ax, word ptr [edi + 0x1130]
        R.esi = (((R.edi + 0x1133) | 0)) | 0; // 5ac3c5: lea esi, [edi + 0x1133]
        R.push((R.eax >>> 0)); // 5ac3cb: push eax
        R.push(0x9cc238); // 5ac3cc: push 0x9cc238
        R.push((R.esi >>> 0)); // 5ac3d1: push esi
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 5ac3d2: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ac3d7: add esp, 0xc
        R.sub(R.m.u16(((R.edi + 0x1130) | 0) >>> 0), 0x7bc, 16); // 5ac3da: cmp word ptr [edi + 0x1130], 0x7bc
        if (R.cf) { pc = 0x5ac56e; continue; } // 5ac3e3: jb 0x5ac56e
        pc = 0x5ac3e9; continue;
      case 0x5ac3e9:
        R.push(0x98f928); // 5ac3e9: push 0x98f928
        R.push((R.esi >>> 0)); // 5ac3ee: push esi
        R.push(0x987da0); // 5ac3ef: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5ac3f4: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac3f9: add esp, 8
        R.push((R.eax >>> 0)); // 5ac3fc: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5ac3fd: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5ac402: mov esi, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ac404: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac406: add esp, 8
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5ac409: cmp esi, ebx
        if (R.zf) { pc = 0x5ac56e; continue; } // 5ac40b: je 0x5ac56e
        pc = 0x5ac411; continue;
      case 0x5ac411:
        R.push((R.esi >>> 0)); // 5ac411: push esi
        R.push(0x1); // 5ac412: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ac414: lea ecx, [esp + 0x18]
        R.push(0x4); // 5ac418: push 4
        R.push((R.ecx >>> 0)); // 5ac41a: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5ac41b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac420: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5ac423: cmp eax, 1
        if (R.zf) { pc = 0x5ac45b; continue; } // 5ac426: je 0x5ac45b
        pc = 0x5ac428; continue;
      case 0x5ac428:
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5ac428: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 5ac42c: lea eax, [esp + 0x164]
        R.push((R.edx >>> 0)); // 5ac433: push edx
        R.push((R.eax >>> 0)); // 5ac434: push eax
        R.push((R.ebx >>> 0)); // 5ac435: push ebx
        R.push((R.ebx >>> 0)); // 5ac436: push ebx
        R.push(0x9cc208); // 5ac437: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac43c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac441: add esp, 0x14
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5ac444: lea ecx, [esp + 0x64]
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 5ac448: lea edx, [esp + 0x164]
        R.push(0x730); // 5ac44f: push 0x730
        R.push((R.ecx >>> 0)); // 5ac454: push ecx
        R.push((R.edx >>> 0)); // 5ac455: push edx
        pc = 0x5ac5a7; continue; // 5ac456: jmp 0x5ac5a7
      case 0x5ac45b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ac45b: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5ac45f: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ac461: cmp eax, ebx
        if (R.cLE) { pc = 0x5ac565; continue; } // 5ac463: jle 0x5ac565
        pc = 0x5ac469; continue;
      case 0x5ac469:
        R.push((R.esi >>> 0)); // 5ac469: push esi
        R.push(0x1); // 5ac46a: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5ac46c: lea eax, [esp + 0x1c]
        R.push(0x4f); // 5ac470: push 0x4f
        R.push((R.eax >>> 0)); // 5ac472: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5ac473: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ac478: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5ac47b: cmp eax, 1
        if (!R.zf) { pc = 0x5ac579; continue; } // 5ac47e: jne 0x5ac579
        pc = 0x5ac484; continue;
      case 0x5ac484:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ac484: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5ac488: cmp eax, -1
        if (R.zf) { pc = 0x5ac5e6; continue; } // 5ac48b: je 0x5ac5e6
        pc = 0x5ac491; continue;
      case 0x5ac491:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5ac491: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5ac497: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5ac49a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ac49d: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ac49f: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 5ac4a1: lea edx, [eax + edx*4]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ac4a4: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5ac4a8: cmp eax, -1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 5ac4ab: mov dword ptr [esp + 0x30], edx
        if (R.zf) { pc = 0x5ac653; continue; } // 5ac4af: je 0x5ac653
        pc = 0x5ac4b5; continue;
      case 0x5ac4b5:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5ac4b5: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ac4b8: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5ac4ba: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ac4bd: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5ac4bf: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ac4c2: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ac4c6: cmp ecx, -1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5ac4c9: mov dword ptr [esp + 0x34], eax
        if (R.zf) { pc = 0x5ac6c0; continue; } // 5ac4cd: je 0x5ac6c0
        pc = 0x5ac4d3; continue;
      case 0x5ac4d3:
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5ac4d3: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5ac4d6: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5ac4d9: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ac4dc: sub eax, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5ac4de: mov ecx, dword ptr [0xae23d0]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ac4e4: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ac4e6: mov ecx, dword ptr [esp + 0x18]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5ac4ea: cmp ecx, -1
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5ac4ed: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x5ac512; continue; } // 5ac4f1: je 0x5ac512
        pc = 0x5ac4f3; continue;
      case 0x5ac4f3:
        R.sub((R.ecx >>> 0), R.m.u32(((0xae2358) | 0) >>> 0), 32); // 5ac4f3: cmp ecx, dword ptr [0xae2358]
        if (!R.cL) { pc = 0x5ac512; continue; } // 5ac4f9: jge 0x5ac512
        pc = 0x5ac4fb; continue;
      case 0x5ac4fb:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5ac4fb: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 5ac4fe: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ac501: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 5ac503: mov ecx, dword ptr [0xae23b0]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 5ac509: lea edx, [ecx + edx*2]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 5ac50c: mov dword ptr [esp + 0x2c], edx
        pc = 0x5ac516; continue; // 5ac510: jmp 0x5ac516
      case 0x5ac512:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5ac512: mov dword ptr [esp + 0x2c], ebx
        pc = 0x5ac516; continue;
      case 0x5ac516:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ac516: lea ecx, [esp + 0x14]
        R.push(0x4f); // 5ac51a: push 0x4f
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5ac51c: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5ac520: push ecx
        R.push((R.edx >>> 0)); // 5ac521: push edx
        R.push((R.eax >>> 0)); // 5ac522: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ac523: call 0x48dd70
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ac528: movsx ecx, al
        R.eax = (R.m.u32(((R.esp + 0x4e) | 0) >>> 0)) | 0; // 5ac52b: mov eax, dword ptr [esp + 0x4e]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac52f: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5ac532: and eax, 0xffff
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ac537: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x5b) | 0) >>> 0)) | 0; // 5ac53a: mov eax, dword ptr [esp + 0x5b]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5ac53e: and eax, 0xff
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ac543: add edx, eax
        R.edx = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 5ac545: mov edx, dword ptr [edi + edx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5ac548: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ac54b: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac550: test eax, eax
        if (R.zf) { pc = 0x5ac72d; continue; } // 5ac552: je 0x5ac72d
        pc = 0x5ac558; continue;
      case 0x5ac558:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ac558: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5ac55c: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5ac55d: cmp ebp, eax
        if (R.cL) { pc = 0x5ac469; continue; } // 5ac55f: jl 0x5ac469
        pc = 0x5ac565; continue;
      case 0x5ac565:
        R.push((R.esi >>> 0)); // 5ac565: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5ac566: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ac56b: add esp, 4
        pc = 0x5ac56e; continue;
      case 0x5ac56e:
        R.edi = (R.pop()) | 0; // 5ac56e: pop edi
        R.esi = (R.pop()) | 0; // 5ac56f: pop esi
        R.ebp = (R.pop()) | 0; // 5ac570: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac571: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 5ac572: add esp, 0x254
        return R.ret(0); // 5ac578: ret 
      case 0x5ac579:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 5ac579: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5ac580: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 5ac584: push eax
        R.push((R.ecx >>> 0)); // 5ac585: push ecx
        R.push((R.ebx >>> 0)); // 5ac586: push ebx
        R.push((R.ebx >>> 0)); // 5ac587: push ebx
        R.push(0x9cc208); // 5ac588: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac58d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac592: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 5ac595: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 5ac59c: lea eax, [esp + 0x64]
        R.push(0x73e); // 5ac5a0: push 0x73e
        R.push((R.edx >>> 0)); // 5ac5a5: push edx
        R.push((R.eax >>> 0)); // 5ac5a6: push eax
        pc = 0x5ac5a7; continue;
      case 0x5ac5a7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac5a7: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac5ac: push eax
        R.push(0x9870e8); // 5ac5ad: push 0x9870e8
        R.push(0xae24d0); // 5ac5b2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac5b7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac5bc: push ebx
        R.push(0xae24d0); // 5ac5bd: push 0xae24d0
        R.push(0x9870e0); // 5ac5c2: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5ac5c7: call 0x5e8290
        R.push((R.esi >>> 0)); // 5ac5cc: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac5cd: mov dword ptr [0xb67a34], ebx
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5ac5d3: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5ac5d8: add esp, 0x28
        R.edi = (R.pop()) | 0; // 5ac5db: pop edi
        R.esi = (R.pop()) | 0; // 5ac5dc: pop esi
        R.ebp = (R.pop()) | 0; // 5ac5dd: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac5de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 5ac5df: add esp, 0x254
        return R.ret(0); // 5ac5e5: ret 
      case 0x5ac5e6:
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 5ac5e6: lea ecx, [esp + 0x164]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5ac5ed: lea edx, [esp + 0x64]
        R.push((R.ecx >>> 0)); // 5ac5f1: push ecx
        R.push((R.edx >>> 0)); // 5ac5f2: push edx
        R.push((R.ebx >>> 0)); // 5ac5f3: push ebx
        R.push((R.ebx >>> 0)); // 5ac5f4: push ebx
        R.push(0x9cc208); // 5ac5f5: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac5fa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac5ff: add esp, 0x14
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 5ac602: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5ac609: lea ecx, [esp + 0x64]
        R.push(0x74b); // 5ac60d: push 0x74b
        R.push((R.eax >>> 0)); // 5ac612: push eax
        R.push((R.ecx >>> 0)); // 5ac613: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac614: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac619: push eax
        R.push(0x9870e8); // 5ac61a: push 0x9870e8
        R.push(0xae24d0); // 5ac61f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac624: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac629: push ebx
        R.push(0xae24d0); // 5ac62a: push 0xae24d0
        R.push(0x9870e0); // 5ac62f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac634: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac639: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac63c: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ac642: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5ac647: call 0x5a8f60
        R.push(0xffffffff); // 5ac64c: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5ac64e: call 0x945934
        pc = 0x5ac653; continue;
      case 0x5ac653:
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 5ac653: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 5ac65a: lea eax, [esp + 0x64]
        R.push((R.edx >>> 0)); // 5ac65e: push edx
        R.push((R.eax >>> 0)); // 5ac65f: push eax
        R.push((R.ebx >>> 0)); // 5ac660: push ebx
        R.push((R.ebx >>> 0)); // 5ac661: push ebx
        R.push(0x9cc208); // 5ac662: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac667: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac66c: add esp, 0x14
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 5ac66f: lea ecx, [esp + 0x164]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5ac676: lea edx, [esp + 0x64]
        R.push(0x751); // 5ac67a: push 0x751
        R.push((R.ecx >>> 0)); // 5ac67f: push ecx
        R.push((R.edx >>> 0)); // 5ac680: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac681: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac686: push eax
        R.push(0x9870e8); // 5ac687: push 0x9870e8
        R.push(0xae24d0); // 5ac68c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac691: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac696: push ebx
        R.push(0xae24d0); // 5ac697: push 0xae24d0
        R.push(0x9870e0); // 5ac69c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac6a1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac6a6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac6a9: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ac6af: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5ac6b4: call 0x5a8f60
        R.push(0xffffffff); // 5ac6b9: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5ac6bb: call 0x945934
        pc = 0x5ac6c0; continue;
      case 0x5ac6c0:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 5ac6c0: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5ac6c7: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 5ac6cb: push eax
        R.push((R.ecx >>> 0)); // 5ac6cc: push ecx
        R.push((R.ebx >>> 0)); // 5ac6cd: push ebx
        R.push((R.ebx >>> 0)); // 5ac6ce: push ebx
        R.push(0x9cc208); // 5ac6cf: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac6d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac6d9: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 5ac6dc: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 5ac6e3: lea eax, [esp + 0x64]
        R.push(0x758); // 5ac6e7: push 0x758
        R.push((R.edx >>> 0)); // 5ac6ec: push edx
        R.push((R.eax >>> 0)); // 5ac6ed: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac6ee: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac6f3: push eax
        R.push(0x9870e8); // 5ac6f4: push 0x9870e8
        R.push(0xae24d0); // 5ac6f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac6fe: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac703: push ebx
        R.push(0xae24d0); // 5ac704: push 0xae24d0
        R.push(0x9870e0); // 5ac709: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac70e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac713: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac716: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ac71c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5ac721: call 0x5a8f60
        R.push(0xffffffff); // 5ac726: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5ac728: call 0x945934
        pc = 0x5ac72d; continue;
      case 0x5ac72d:
        R.ecx = (((R.esp + 0x164) | 0)) | 0; // 5ac72d: lea ecx, [esp + 0x164]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5ac734: lea edx, [esp + 0x64]
        R.push((R.ecx >>> 0)); // 5ac738: push ecx
        R.push((R.edx >>> 0)); // 5ac739: push edx
        R.push((R.ebx >>> 0)); // 5ac73a: push ebx
        R.push((R.ebx >>> 0)); // 5ac73b: push ebx
        R.push(0x9cc208); // 5ac73c: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac741: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac746: add esp, 0x14
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 5ac749: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5ac750: lea ecx, [esp + 0x64]
        R.push(0x785); // 5ac754: push 0x785
        R.push((R.eax >>> 0)); // 5ac759: push eax
        R.push((R.ecx >>> 0)); // 5ac75a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac75b: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac760: push eax
        R.push(0x9870e8); // 5ac761: push 0x9870e8
        R.push(0xae24d0); // 5ac766: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac76b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ac770: push ebx
        R.push(0xae24d0); // 5ac771: push 0xae24d0
        R.push(0x9870e0); // 5ac776: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac77b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac780: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ac783: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ac789: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5ac78e: call 0x5a8f60
        R.push(0xffffffff); // 5ac793: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5ac795: call 0x945934
      default: throw new Error(`f_5ac3b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
