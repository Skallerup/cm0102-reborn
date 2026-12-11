// 0x59a5d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59a5d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59a5d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59a5d0:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 59a5d0: sub esp, 0x21c
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 59a5d6: mov eax, dword ptr [esp + 0x224]
        R.push((R.ebx >>> 0)); // 59a5dd: push ebx
        R.push((R.ebp >>> 0)); // 59a5de: push ebp
        R.push((R.esi >>> 0)); // 59a5df: push esi
        R.push((R.edi >>> 0)); // 59a5e0: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 59a5e1: xor ebx, ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 59a5e3: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59a5e5: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a5e7: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 59a5e9: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 59a5ed: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x59a623; continue; } // 59a5f1: jne 0x59a623
        pc = 0x59a5f3; continue;
      case 0x59a5f3:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 59a5f3: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59a5f7: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 59a5fe: push eax
        R.push((R.ecx >>> 0)); // 59a5ff: push ecx
        R.push((R.ebx >>> 0)); // 59a600: push ebx
        R.push((R.ebx >>> 0)); // 59a601: push ebx
        R.push(0x9c8784); // 59a602: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59a607: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a60c: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59a60f: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 59a613: lea eax, [esp + 0x12c]
        R.push(0xf5f); // 59a61a: push 0xf5f
        R.push((R.edx >>> 0)); // 59a61f: push edx
        R.push((R.eax >>> 0)); // 59a620: push eax
        pc = 0x59a65c; continue; // 59a621: jmp 0x59a65c
      case 0x59a623:
        R.ebp = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59a623: mov ebp, dword ptr [esp + 0x230]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 59a62a: cmp ebp, ebx
        if (!R.zf) { pc = 0x59a697; continue; } // 59a62c: jne 0x59a697
        pc = 0x59a62e; continue;
      case 0x59a62e:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59a62e: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59a635: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 59a639: push ecx
        R.push((R.edx >>> 0)); // 59a63a: push edx
        R.push((R.ebx >>> 0)); // 59a63b: push ebx
        R.push((R.ebx >>> 0)); // 59a63c: push ebx
        R.push(0x9c8784); // 59a63d: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59a642: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a647: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 59a64a: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 59a651: lea ecx, [esp + 0x2c]
        R.push(0xf64); // 59a655: push 0xf64
        R.push((R.eax >>> 0)); // 59a65a: push eax
        R.push((R.ecx >>> 0)); // 59a65b: push ecx
        pc = 0x59a65c; continue;
      case 0x59a65c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59a65c: call 0x90d130
        R.push((R.eax >>> 0)); // 59a661: push eax
        R.push(0x9870e8); // 59a662: push 0x9870e8
        R.push(0xae24d0); // 59a667: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59a66c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59a671: push ebx
        R.push(0xae24d0); // 59a672: push 0xae24d0
        R.push(0x9870e0); // 59a677: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59a67c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59a681: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 59a684: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 59a68a: pop edi
        R.esi = (R.pop()) | 0; // 59a68b: pop esi
        R.ebp = (R.pop()) | 0; // 59a68c: pop ebp
        R.ebx = (R.pop()) | 0; // 59a68d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 59a68e: add esp, 0x21c
        return R.ret(2); // 59a694: ret 8
      case 0x59a697:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 59a697: mov eax, dword ptr [ebp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a69a: cmp eax, ebx
        if (R.zf) { pc = 0x59a74b; continue; } // 59a69c: je 0x59a74b
        pc = 0x59a6a2; continue;
      case 0x59a6a2:
        R.push((R.eax >>> 0)); // 59a6a2: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59a6a3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a6a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a6ab: test eax, eax
        if (!R.zf) { pc = 0x59af14; continue; } // 59a6ad: jne 0x59af14
        pc = 0x59a6b3; continue;
      case 0x59a6b3:
        R.esi = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 59a6b3: mov esi, dword ptr [ebp + 0x1c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 59a6b6: cmp esi, ebx
        if (!R.zf) { pc = 0x59a71a; continue; } // 59a6b8: jne 0x59a71a
        pc = 0x59a6ba; continue;
      case 0x59a6ba:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 59a6ba: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 59a6c1: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 59a6c5: push edx
        R.push((R.eax >>> 0)); // 59a6c6: push eax
        R.push((R.ebx >>> 0)); // 59a6c7: push ebx
        R.push((R.ebx >>> 0)); // 59a6c8: push ebx
        R.push(0x9c8784); // 59a6c9: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59a6ce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a6d3: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59a6d6: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59a6dd: lea edx, [esp + 0x2c]
        R.push(0x20b5); // 59a6e1: push 0x20b5
        R.push((R.ecx >>> 0)); // 59a6e6: push ecx
        R.push((R.edx >>> 0)); // 59a6e7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59a6e8: call 0x90d130
        R.push((R.eax >>> 0)); // 59a6ed: push eax
        R.push(0x9870e8); // 59a6ee: push 0x9870e8
        R.push(0xae24d0); // 59a6f3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59a6f8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59a6fd: push ebx
        R.push(0xae24d0); // 59a6fe: push 0xae24d0
        R.push(0x9870e0); // 59a703: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59a708: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59a70d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 59a710: mov dword ptr [0xb67a34], ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 59a716: xor esi, esi
        pc = 0x59a74b; continue; // 59a718: jmp 0x59a74b
      case 0x59a71a:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 59a71a: lea eax, [esp + 0x28]
        R.push(0x1); // 59a71e: push 1
        R.push((R.eax >>> 0)); // 59a720: push eax
        R.push((R.esi >>> 0)); // 59a721: push esi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59a722: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59a727: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a72a: cmp eax, ebx
        if (R.zf) { pc = 0x59a736; continue; } // 59a72c: je 0x59a736
        pc = 0x59a72e; continue;
      case 0x59a72e:
        R.sub(R.m.u32(((R.esp + 0x28) | 0) >>> 0), (R.ebx >>> 0), 32); // 59a72e: cmp dword ptr [esp + 0x28], ebx
        if (!R.zf) { pc = 0x59a736; continue; } // 59a732: jne 0x59a736
        pc = 0x59a734; continue;
      case 0x59a734:
        R.esi = ((R.eax >>> 0)) | 0; // 59a734: mov esi, eax
        pc = 0x59a736; continue;
      case 0x59a736:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59a736: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59a738: mov ecx, dword ptr [esp + 0x14]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 59a73c: lea esi, [eax + eax*4]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 59a73f: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 59a742: shl esi, 3
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a745: sub esi, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59a747: mov eax, dword ptr [ecx]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a749: add esi, eax
        pc = 0x59a74b; continue;
      case 0x59a74b:
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 59a74b: mov eax, dword ptr [ebp + 0x20]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a74e: cmp eax, ebx
        if (R.zf) { pc = 0x59a7ff; continue; } // 59a750: je 0x59a7ff
        pc = 0x59a756; continue;
      case 0x59a756:
        R.push((R.eax >>> 0)); // 59a756: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59a757: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a75c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a75f: test eax, eax
        if (!R.zf) { pc = 0x59af14; continue; } // 59a761: jne 0x59af14
        pc = 0x59a767; continue;
      case 0x59a767:
        R.edi = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 59a767: mov edi, dword ptr [ebp + 0x20]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 59a76a: cmp edi, ebx
        if (!R.zf) { pc = 0x59a7ce; continue; } // 59a76c: jne 0x59a7ce
        pc = 0x59a76e; continue;
      case 0x59a76e:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 59a76e: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 59a775: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 59a779: push edx
        R.push((R.eax >>> 0)); // 59a77a: push eax
        R.push((R.ebx >>> 0)); // 59a77b: push ebx
        R.push((R.ebx >>> 0)); // 59a77c: push ebx
        R.push(0x9c8784); // 59a77d: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59a782: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a787: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59a78a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59a791: lea edx, [esp + 0x2c]
        R.push(0x20b5); // 59a795: push 0x20b5
        R.push((R.ecx >>> 0)); // 59a79a: push ecx
        R.push((R.edx >>> 0)); // 59a79b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59a79c: call 0x90d130
        R.push((R.eax >>> 0)); // 59a7a1: push eax
        R.push(0x9870e8); // 59a7a2: push 0x9870e8
        R.push(0xae24d0); // 59a7a7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59a7ac: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59a7b1: push ebx
        R.push(0xae24d0); // 59a7b2: push 0xae24d0
        R.push(0x9870e0); // 59a7b7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59a7bc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59a7c1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 59a7c4: mov dword ptr [0xb67a34], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59a7ca: xor edi, edi
        pc = 0x59a7ff; continue; // 59a7cc: jmp 0x59a7ff
      case 0x59a7ce:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 59a7ce: lea eax, [esp + 0x20]
        R.push(0x1); // 59a7d2: push 1
        R.push((R.eax >>> 0)); // 59a7d4: push eax
        R.push((R.edi >>> 0)); // 59a7d5: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59a7d6: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59a7db: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a7de: cmp eax, ebx
        if (R.zf) { pc = 0x59a7ea; continue; } // 59a7e0: je 0x59a7ea
        pc = 0x59a7e2; continue;
      case 0x59a7e2:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.ebx >>> 0), 32); // 59a7e2: cmp dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x59a7ea; continue; } // 59a7e6: jne 0x59a7ea
        pc = 0x59a7e8; continue;
      case 0x59a7e8:
        R.edi = ((R.eax >>> 0)) | 0; // 59a7e8: mov edi, eax
        pc = 0x59a7ea; continue;
      case 0x59a7ea:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59a7ea: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59a7ec: mov ecx, dword ptr [esp + 0x14]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 59a7f0: lea edi, [eax + eax*4]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 59a7f3: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 59a7f6: shl edi, 3
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a7f9: sub edi, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59a7fb: mov eax, dword ptr [ecx]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a7fd: add edi, eax
        pc = 0x59a7ff; continue;
      case 0x59a7ff:
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 59a7ff: mov ecx, dword ptr [esp + 0x234]
        R.eax = (R.m.u32(((R.ecx + 0x34) | 0) >>> 0)) | 0; // 59a806: mov eax, dword ptr [ecx + 0x34]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59a809: cmp eax, ebx
        if (R.zf) { pc = 0x59a84c; continue; } // 59a80b: je 0x59a84c
        pc = 0x59a80d; continue;
      case 0x59a80d:
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 59a80d: mov edx, dword ptr [ecx + 0x38]
        R.ebp = ((R.eax >>> 0)) | 0; // 59a810: mov ebp, eax
        R.push(0xa); // 59a812: push 0xa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 59a814: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 59a818: mov dword ptr [esp + 0x28], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59a81c: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 59a821: mov ecx, eax
        R.eax = (0x1) | 0; // 59a823: mov eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 59a828: cdq 
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 59a829: add ecx, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a82c: add esp, 4
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 59a82f: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59a831: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59a835: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + 1.75; // 59a839: fadd qword ptr [0x968f98]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 59a83f: fimul dword ptr [esp + 0x10]
        R.ftol(); // 59a843: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 59a848: mov ebx, eax
        pc = 0x59a856; continue; // 59a84a: jmp 0x59a856
      case 0x59a84c:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59a84c: xor ebp, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 59a84e: mov dword ptr [esp + 0x24], ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 59a852: mov dword ptr [esp + 0x10], ebp
        pc = 0x59a856; continue;
      case 0x59a856:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59a856: mov ecx, dword ptr [esp + 0x230]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 59a85d: mov eax, dword ptr [ecx + 0x1c]
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), 0x1, 8); // 59a860: cmp byte ptr [eax + 0x64], 1
        if (R.zf) { pc = 0x59a889; continue; } // 59a864: je 0x59a889
        pc = 0x59a866; continue;
      case 0x59a866:
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 59a866: mov edx, dword ptr [ecx + 0x20]
        R.sub(R.m.u8(((R.edx + 0x64) | 0) >>> 0), 0x1, 8); // 59a869: cmp byte ptr [edx + 0x64], 1
        if (R.zf) { pc = 0x59a889; continue; } // 59a86d: je 0x59a889
        pc = 0x59a86f; continue;
      case 0x59a86f:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a86f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.25; // 59a873: fmul qword ptr [0x9689e0]
        R.ftol(); // 59a879: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59a87e: mov ecx, dword ptr [esp + 0x230]
        R.ebp = ((R.eax >>> 0)) | 0; // 59a885: mov ebp, eax
        pc = 0x59a8e5; continue; // 59a887: jmp 0x59a8e5
      case 0x59a889:
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 59a889: mov eax, dword ptr [ecx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a88c: test eax, eax
        if (R.zf) { pc = 0x59a9aa; continue; } // 59a88e: je 0x59a9aa
        pc = 0x59a894; continue;
      case 0x59a894:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59a894: mov eax, dword ptr [eax + 0x3c]
        R.sub((R.eax >>> 0), 0x445c, 32); // 59a897: cmp eax, 0x445c
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59a89c: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x59a8ae; continue; } // 59a8a0: jle 0x59a8ae
        pc = 0x59a8a2; continue;
      case 0x59a8a2:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59a8a2: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.625; // 59a8a6: fmul qword ptr [0x968fe0]
        pc = 0x59a8c3; continue; // 59a8ac: jmp 0x59a8c3
      case 0x59a8ae:
        R.sub((R.eax >>> 0), 0x30d4, 32); // 59a8ae: cmp eax, 0x30d4
        if (R.cLE) { pc = 0x59a972; continue; } // 59a8b3: jle 0x59a972
        pc = 0x59a8b9; continue;
      case 0x59a8b9:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59a8b9: fild dword ptr [esp + 0x14]
        pc = 0x59a8bd; continue;
      case 0x59a8bd:
        R.st[0] = R.st[0] * 0.5; // 59a8bd: fmul qword ptr [0x968968]
        pc = 0x59a8c3; continue;
      case 0x59a8c3:
        R.ftol(); // 59a8c3: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59a8c8: mov ecx, dword ptr [esp + 0x230]
        R.ebp = ((R.eax >>> 0)) | 0; // 59a8cf: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59a8d1: mov al, byte ptr [ecx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59a8d4: test al, al
        if (R.zf) { pc = 0x59a8e5; continue; } // 59a8d6: je 0x59a8e5
        pc = 0x59a8d8; continue;
      case 0x59a8d8:
        R.sub((R.ebp >>> 0), 0x1f4, 32); // 59a8d8: cmp ebp, 0x1f4
        if (!R.cL) { pc = 0x59a8e5; continue; } // 59a8de: jge 0x59a8e5
        pc = 0x59a8e0; continue;
      case 0x59a8e0:
        R.ebp = (0x1f4) | 0; // 59a8e0: mov ebp, 0x1f4
        pc = 0x59a8e5; continue;
      case 0x59a8e5:
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 59a8e5: mov eax, dword ptr [ecx + 0x1c]
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), 0x1, 8); // 59a8e8: cmp byte ptr [eax + 0x64], 1
        if (!R.zf) { pc = 0x59aa24; continue; } // 59a8ec: jne 0x59aa24
        pc = 0x59a8f2; continue;
      case 0x59a8f2:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x0, 16); // 59a8f2: cmp word ptr [eax + 0x80], 0
        if (R.zf) { pc = 0x59a9f3; continue; } // 59a8fa: je 0x59a9f3
        pc = 0x59a900; continue;
      case 0x59a900:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59a900: mov cx, word ptr [eax + 0x80]
        R.push(0xc8); // 59a907: push 0xc8
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 59a90c: mov word ptr [esp + 0x18], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59a911: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59a916: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a91a: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59a91d: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a921: fild dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 59a925: movsx edx, word ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 59a92a: fmul qword ptr [0x968928]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59a930: mov dword ptr [esp + 0x18], edx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 59a934: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59a936: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 59a93a: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 59a940: faddp st(1)
        R.st[0] = R.st[0] + 300.0; // 59a942: fadd qword ptr [0x96a6b0]
        R.ftol(); // 59a948: call 0x945640
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x128e, 16); // 59a94d: cmp word ptr [esp + 0x14], 0x128e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59a954: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x59aab1; continue; } // 59a958: jle 0x59aab1
        pc = 0x59a95e; continue;
      case 0x59a95e:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a95e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.25; // 59a962: fmul qword ptr [0x968928]
        R.ftol(); // 59a968: call 0x945640
        pc = 0x59aaad; continue; // 59a96d: jmp 0x59aaad
      case 0x59a972:
        R.sub((R.eax >>> 0), 0x1388, 32); // 59a972: cmp eax, 0x1388
        if (R.cLE) { pc = 0x59a99b; continue; } // 59a977: jle 0x59a99b
        pc = 0x59a979; continue;
      case 0x59a979:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59a979: fild dword ptr [esp + 0x14]
        R.sub((R.ebp >>> 0), 0x1388, 32); // 59a97d: cmp ebp, 0x1388
        if (!R.cL) { pc = 0x59a990; continue; } // 59a983: jge 0x59a990
        pc = 0x59a985; continue;
      case 0x59a985:
        R.st[0] = R.st[0] * 0.4; // 59a985: fmul qword ptr [0x968e00]
        pc = 0x59a8c3; continue; // 59a98b: jmp 0x59a8c3
      case 0x59a990:
        R.st[0] = R.st[0] * 0.45; // 59a990: fmul qword ptr [0x96a6a8]
        pc = 0x59a8c3; continue; // 59a996: jmp 0x59a8c3
      case 0x59a99b:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59a99b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.35; // 59a99f: fmul qword ptr [0x969510]
        pc = 0x59a8c3; continue; // 59a9a5: jmp 0x59a8c3
      case 0x59a9aa:
        R.sub((R.ebp >>> 0), 0x4e20, 32); // 59a9aa: cmp ebp, 0x4e20
        if (R.cLE) { pc = 0x59a9c1; continue; } // 59a9b0: jle 0x59a9c1
        pc = 0x59a9b2; continue;
      case 0x59a9b2:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a9b2: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.725; // 59a9b6: fmul qword ptr [0x96a6a0]
        pc = 0x59a8c3; continue; // 59a9bc: jmp 0x59a8c3
      case 0x59a9c1:
        R.sub((R.ebp >>> 0), 0x2710, 32); // 59a9c1: cmp ebp, 0x2710
        if (R.cLE) { pc = 0x59a9d8; continue; } // 59a9c7: jle 0x59a9d8
        pc = 0x59a9c9; continue;
      case 0x59a9c9:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a9c9: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.675; // 59a9cd: fmul qword ptr [0x96a698]
        pc = 0x59a8c3; continue; // 59a9d3: jmp 0x59a8c3
      case 0x59a9d8:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59a9d8: fild dword ptr [esp + 0x10]
        R.sub((R.ebp >>> 0), 0x1388, 32); // 59a9dc: cmp ebp, 0x1388
        if (R.cLE) { pc = 0x59a8bd; continue; } // 59a9e2: jle 0x59a8bd
        pc = 0x59a9e8; continue;
      case 0x59a9e8:
        R.st[0] = R.st[0] * 0.6; // 59a9e8: fmul qword ptr [0x968e48]
        pc = 0x59a8c3; continue; // 59a9ee: jmp 0x59a8c3
      case 0x59a9f3:
        R.push(0x190); // 59a9f3: push 0x190
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59a9f8: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59a9fd: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59aa01: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59aa04: fild dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59aa08: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.25; // 59aa0c: fmul qword ptr [0x968928]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 59aa12: faddp st(1)
        R.st[0] = R.st[0] + 600.0; // 59aa14: fadd qword ptr [0x96a690]
        R.ftol(); // 59aa1a: call 0x945640
        pc = 0x59aaad; continue; // 59aa1f: jmp 0x59aaad
      case 0x59aa24:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59aa24: mov ax, word ptr [eax + 0x80]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 59aa2b: test ax, ax
        if (R.zf) { pc = 0x59aa73; continue; } // 59aa2e: je 0x59aa73
        pc = 0x59aa30; continue;
      case 0x59aa30:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59aa30: movsx eax, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 59aa33: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59aa37: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 59aa3b: fmul qword ptr [0x9689e0]
        R.ftol(); // 59aa41: call 0x945640
        R.push((R.eax >>> 0)); // 59aa46: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59aa47: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59aa4c: mov dword ptr [esp + 0x1c], eax
        R.push(0xfa); // 59aa50: push 0xfa
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 59aa55: fild dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 59aa59: fstp dword ptr [esp + 0x1c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59aa5d: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 59aa62: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59aa66: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59aa69: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x14) | 0)); // 59aa6d: fadd dword ptr [esp + 0x14]
        pc = 0x59aaa2; continue; // 59aa71: jmp 0x59aaa2
      case 0x59aa73:
        R.push(0xfa); // 59aa73: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59aa78: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59aa7d: mov dword ptr [esp + 0x1c], eax
        R.push(0xfa); // 59aa81: push 0xfa
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 59aa86: fild dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 59aa8a: fstp dword ptr [esp + 0x1c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59aa8e: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 59aa93: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59aa97: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59aa9a: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x14) | 0)); // 59aa9e: fadd dword ptr [esp + 0x14]
        pc = 0x59aaa2; continue;
      case 0x59aaa2:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59aaa2: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 59aaa6: faddp st(1)
        R.ftol(); // 59aaa8: call 0x945640
        pc = 0x59aaad; continue;
      case 0x59aaad:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59aaad: mov dword ptr [esp + 0x10], eax
        pc = 0x59aab1; continue;
      case 0x59aab1:
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59aab1: mov edx, dword ptr [esp + 0x230]
        R.eax = (((R.m.u8(((R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 59aab8: movsx eax, byte ptr [edx + 0x3b]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59aabc: inc eax
        R.sub((R.eax >>> 0), 0x3, 32); // 59aabd: cmp eax, 3
        if (!R.cBE) { pc = 0x59aaeb; continue; } // 59aac0: ja 0x59aaeb
        pc = 0x59aac2; continue;
      case 0x59aac2:
        pc = [0x59aae3, 0x59aac9, 0x59aad6, 0x59abb7][R.eax >>> 0]; continue; // 59aac2: jmp dword ptr [eax*4 + 0x59af24]
      case 0x59aac9:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x61a8); // 59aac9: mov dword ptr [esp + 0x1c], 0x61a8
        pc = 0x59abdc; continue; // 59aad1: jmp 0x59abdc
      case 0x59aad6:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x124f8); // 59aad6: mov dword ptr [esp + 0x1c], 0x124f8
        pc = 0x59abdc; continue; // 59aade: jmp 0x59abdc
      case 0x59aae3:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 59aae3: mov dword ptr [esp + 0x1c], 0
        pc = 0x59aaeb; continue;
      case 0x59aaeb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59aaeb: mov al, byte ptr [edx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 59aaee: cmp al, 8
        if (R.zf) { pc = 0x59ab9a; continue; } // 59aaf0: je 0x59ab9a
        pc = 0x59aaf6; continue;
      case 0x59aaf6:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 59aaf6: cmp al, 7
        if (R.zf) { pc = 0x59ab9a; continue; } // 59aaf8: je 0x59ab9a
        pc = 0x59aafe; continue;
      case 0x59aafe:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 59aafe: cmp al, 6
        if (!R.zf) { pc = 0x59ab4d; continue; } // 59ab00: jne 0x59ab4d
        pc = 0x59ab02; continue;
      case 0x59ab02:
        R.ecx = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 59ab02: mov ecx, dword ptr [edx + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59ab05: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 59ab09: cmp ax, 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59ab0d: movsx eax, ax
        if (!R.cLE) { pc = 0x59ab17; continue; } // 59ab10: jg 0x59ab17
        pc = 0x59ab12; continue;
      case 0x59ab12:
        R.eax = (0x5) | 0; // 59ab12: mov eax, 5
        pc = 0x59ab17; continue;
      case 0x59ab17:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab17: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab1a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab1d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab20: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab23: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab26: lea ecx, [eax + eax*4]
        R.eax = (0x66666667) | 0; // 59ab29: mov eax, 0x66666667
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 59ab2e: shl ecx, 3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ab31: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 59ab33: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 59ab36: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ab38: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ab3b: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 59ab3d: mov dword ptr [esp + 0x1c], edx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59ab41: mov edx, dword ptr [esp + 0x230]
        pc = 0x59abdc; continue; // 59ab48: jmp 0x59abdc
      case 0x59ab4d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 59ab4d: cmp al, 4
        if (!R.zf) { pc = 0x59abdc; continue; } // 59ab4f: jne 0x59abdc
        pc = 0x59ab55; continue;
      case 0x59ab55:
        R.ecx = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 59ab55: mov ecx, dword ptr [edx + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59ab58: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 59ab5c: cmp ax, 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59ab60: movsx eax, ax
        if (!R.cLE) { pc = 0x59ab6a; continue; } // 59ab63: jg 0x59ab6a
        pc = 0x59ab65; continue;
      case 0x59ab65:
        R.eax = (0x5) | 0; // 59ab65: mov eax, 5
        pc = 0x59ab6a; continue;
      case 0x59ab6a:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab6a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab6d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab70: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59ab73: lea ecx, [eax + eax*4]
        R.eax = (0x66666667) | 0; // 59ab76: mov eax, 0x66666667
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 59ab7b: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 59ab7e: shl ecx, 3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ab81: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 59ab83: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 59ab86: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ab88: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ab8b: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 59ab8d: mov dword ptr [esp + 0x1c], edx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59ab91: mov edx, dword ptr [esp + 0x230]
        pc = 0x59abdc; continue; // 59ab98: jmp 0x59abdc
      case 0x59ab9a:
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 59ab9a: mov ecx, dword ptr [edx + 0x1c]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59ab9d: movsx eax, word ptr [ecx + 0x80]
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 59aba4: mov ecx, dword ptr [edx + 0x20]
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59aba7: movsx ecx, word ptr [ecx + 0x80]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59abae: add eax, ecx
        R.sub((R.eax >>> 0), 0x2710, 32); // 59abb0: cmp eax, 0x2710
        if (R.cLE) { pc = 0x59abc1; continue; } // 59abb5: jle 0x59abc1
        pc = 0x59abb7; continue;
      case 0x59abb7:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1e848); // 59abb7: mov dword ptr [esp + 0x1c], 0x1e848
        pc = 0x59abdc; continue; // 59abbf: jmp 0x59abdc
      case 0x59abc1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 59abc1: xor ecx, ecx
        R.sub((R.eax >>> 0), 0x1d4c, 32); // 59abc3: cmp eax, 0x1d4c
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 59abc8: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 59abcb: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xc350, 32)) | 0; // 59abcc: and ecx, 0xc350
        R.ecx = (R.add((R.ecx >>> 0), 0x61a8, 32)) | 0; // 59abd2: add ecx, 0x61a8
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 59abd8: mov dword ptr [esp + 0x1c], ecx
        pc = 0x59abdc; continue;
      case 0x59abdc:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 59abdc: mov eax, dword ptr [edx + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 59abdf: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59abe2: test ecx, ecx
        if (R.zf) { pc = 0x59abeb; continue; } // 59abe4: je 0x59abeb
        pc = 0x59abe6; continue;
      case 0x59abe6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59abe6: mov al, byte ptr [ecx + 0x7e]
        pc = 0x59abed; continue; // 59abe9: jmp 0x59abed
      case 0x59abeb:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 59abeb: mov al, 3
        pc = 0x59abed; continue;
      case 0x59abed:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59abed: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59abf0: dec eax
        if (R.zf) { pc = 0x59ac8d; continue; } // 59abf1: je 0x59ac8d
        pc = 0x59abf7; continue;
      case 0x59abf7:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59abf7: dec eax
        R.eax = (0x66666667) | 0; // 59abf8: mov eax, 0x66666667
        if (R.zf) { pc = 0x59ac52; continue; } // 59abfd: je 0x59ac52
        pc = 0x59abff; continue;
      case 0x59abff:
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59abff: imul dword ptr [esp + 0x1c]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 59ac03: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 59ac06: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ac08: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ac0b: add edx, eax
        R.eax = (0x66666667) | 0; // 59ac0d: mov eax, 0x66666667
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 59ac12: mov dword ptr [esp + 0x1c], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ac16: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 59ac18: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 59ac1b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ac1d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ac20: add edx, eax
        R.eax = (0x88888889) | 0; // 59ac22: mov eax, 0x88888889
        R.ebx = ((R.edx >>> 0)) | 0; // 59ac27: mov ebx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ac29: imul ebp
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59ac2b: add edx, ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 59ac2d: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 59ac30: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ac32: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ac35: add edx, eax
        R.eax = (0x66666667) | 0; // 59ac37: mov eax, 0x66666667
        R.ebp = ((R.edx >>> 0)) | 0; // 59ac3c: mov ebp, edx
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ac3e: imul dword ptr [esp + 0x10]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 59ac42: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 59ac45: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ac47: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ac4a: add edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 59ac4c: mov dword ptr [esp + 0x10], edx
        pc = 0x59ac86; continue; // 59ac50: jmp 0x59ac86
      case 0x59ac52:
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59ac52: imul dword ptr [esp + 0x1c]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 59ac56: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 59ac58: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59ac5a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ac5d: add edx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 59ac5f: mov eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 59ac61: mov dword ptr [esp + 0x1c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59ac65: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59ac66: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 59ac68: sar eax, 1
        R.ebx = ((R.eax >>> 0)) | 0; // 59ac6a: mov ebx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 59ac6c: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59ac6e: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 59ac6f: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59ac72: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 59ac74: sar eax, 2
        R.ebp = ((R.eax >>> 0)) | 0; // 59ac77: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59ac79: mov eax, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 59ac7d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59ac7e: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 59ac80: sar eax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59ac82: mov dword ptr [esp + 0x10], eax
        pc = 0x59ac86; continue;
      case 0x59ac86:
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59ac86: mov edx, dword ptr [esp + 0x230]
        pc = 0x59ac8d; continue;
      case 0x59ac8d:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 59ac8d: mov eax, dword ptr [edx + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ac90: test eax, eax
        if (R.zf) { pc = 0x59acf4; continue; } // 59ac92: je 0x59acf4
        pc = 0x59ac94; continue;
      case 0x59ac94:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59ac94: test ecx, ecx
        if (R.zf) { pc = 0x59acf4; continue; } // 59ac96: je 0x59acf4
        pc = 0x59ac98; continue;
      case 0x59ac98:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59ac98: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 59ac9a: mov ecx, dword ptr [0x9cf510]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59aca0: cmp eax, ecx
        if (R.zf) { pc = 0x59acb4; continue; } // 59aca2: je 0x59acb4
        pc = 0x59aca4; continue;
      case 0x59aca4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 59aca4: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x59acb4; continue; } // 59acaa: je 0x59acb4
        pc = 0x59acac; continue;
      case 0x59acac:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 59acac: cmp eax, dword ptr [0x9cf3e4]
        if (!R.zf) { pc = 0x59acf4; continue; } // 59acb2: jne 0x59acf4
        pc = 0x59acb4; continue;
      case 0x59acb4:
        R.eax = (0x66666667) | 0; // 59acb4: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59acb9: imul dword ptr [esp + 0x1c]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 59acbd: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 59acbf: mov ecx, edx
        R.eax = ((R.ebx >>> 0)) | 0; // 59acc1: mov eax, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59acc3: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59acc6: add edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 59acc8: mov dword ptr [esp + 0x1c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59accc: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59accd: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 59accf: sar eax, 1
        R.ebx = ((R.eax >>> 0)) | 0; // 59acd1: mov ebx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 59acd3: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59acd5: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 59acd6: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59acd9: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 59acdb: sar eax, 2
        R.ebp = ((R.eax >>> 0)) | 0; // 59acde: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59ace0: mov eax, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 59ace4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59ace5: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59ace7: mov edx, dword ptr [esp + 0x230]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 59acee: sar eax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59acf0: mov dword ptr [esp + 0x10], eax
        pc = 0x59acf4; continue;
      case 0x59acf4:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59acf4: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59acf8: mov al, byte ptr [edx + 0x3c]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59acfb: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 59acfd: mov ecx, dword ptr [esp + 0x24]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59ad01: sub ebx, ebp
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59ad03: add ebx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59ad05: test al, al
        R.ebp = ((R.ebx >>> 0)) | 0; // 59ad07: mov ebp, ebx
        if (!R.zf) { pc = 0x59ae46; continue; } // 59ad09: jne 0x59ae46
        pc = 0x59ad0f; continue;
      case 0x59ad0f:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 59ad0f: mov eax, dword ptr [edx + 0x1c]
        R.ecx = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 59ad12: mov ecx, dword ptr [edx + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 59ad15: mov eax, dword ptr [eax + 0x57]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59ad18: cmp eax, ecx
        if (!R.zf) { pc = 0x59ae46; continue; } // 59ad1a: jne 0x59ae46
        pc = 0x59ad20; continue;
      case 0x59ad20:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 59ad20: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 59ad24: fld st(0)
        R.st[0] = R.st[0] * 0.75; // 59ad26: fmul qword ptr [0x969040]
        R.ftol(); // 59ad2c: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 59ad31: mov edx, dword ptr [esi + 0x158]
        R.ebx = (R.m.u32(((R.esi + 0xb8) | 0) >>> 0)) | 0; // 59ad37: mov ebx, dword ptr [esi + 0xb8]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59ad3d: mov ecx, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad3f: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad41: add ebx, eax
        R.m.w32(((R.esi + 0x158) | 0) >>> 0, (R.edx >>> 0)); // 59ad43: mov dword ptr [esi + 0x158], edx
        R.st[0] = R.st[0] * 0.25; // 59ad49: fmul qword ptr [0x9689e0]
        R.edx = R.eax < 0 ? -1 : 0; // 59ad4f: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad50: add ecx, eax
        R.m.w32(((R.esi + 0xb8) | 0) >>> 0, (R.ebx >>> 0)); // 59ad52: mov dword ptr [esi + 0xb8], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59ad58: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59ad5a: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59ad5d: adc eax, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59ad5f: mov dword ptr [esi + 4], eax
        R.ftol(); // 59ad62: call 0x945640
        R.edx = (R.m.u32(((R.edi + 0x158) | 0) >>> 0)) | 0; // 59ad67: mov edx, dword ptr [edi + 0x158]
        R.ebx = (R.m.u32(((R.edi + 0xb8) | 0) >>> 0)) | 0; // 59ad6d: mov ebx, dword ptr [edi + 0xb8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59ad73: mov ecx, dword ptr [edi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad75: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad77: add ebx, eax
        R.m.w32(((R.edi + 0x158) | 0) >>> 0, (R.edx >>> 0)); // 59ad79: mov dword ptr [edi + 0x158], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59ad7f: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ad80: add ecx, eax
        R.m.w32(((R.edi + 0xb8) | 0) >>> 0, (R.ebx >>> 0)); // 59ad82: mov dword ptr [edi + 0xb8], ebx
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 59ad88: mov dword ptr [edi], ecx
        R.ebx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 59ad8a: mov ebx, dword ptr [edi + 4]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59ad8d: adc ebx, edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 59ad8f: mov dword ptr [edi + 4], ebx
        R.eax = (R.m.u32(((R.esi + 0x140) | 0) >>> 0)) | 0; // 59ad92: mov eax, dword ptr [esi + 0x140]
        R.ecx = (R.m.u32(((R.esi + 0xa0) | 0) >>> 0)) | 0; // 59ad98: mov ecx, dword ptr [esi + 0xa0]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59ad9e: mov ebx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59ada0: add eax, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59ada2: add ecx, ebp
        R.m.w32(((R.esi + 0x140) | 0) >>> 0, (R.eax >>> 0)); // 59ada4: mov dword ptr [esi + 0x140], eax
        R.eax = ((R.ebp >>> 0)) | 0; // 59adaa: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59adac: cdq 
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59adad: add ebx, eax
        R.m.w32(((R.esi + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 59adaf: mov dword ptr [esi + 0xa0], ecx
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59adb5: mov ecx, dword ptr [esp + 0x230]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59adbc: mov dword ptr [esi], ebx
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59adbe: mov edi, dword ptr [esi + 4]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59adc1: adc edi, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 59adc3: mov dword ptr [esi + 4], edi
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 59adc6: mov eax, dword ptr [ecx + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59adc9: mov cl, byte ptr [eax + 0x6d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59adcc: test cl, cl
        if (R.zf) { pc = 0x59af14; continue; } // 59adce: je 0x59af14
        pc = 0x59add4; continue;
      case 0x59add4:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59add4: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59add7: test eax, eax
        if (R.zf) { pc = 0x59af14; continue; } // 59add9: je 0x59af14
        pc = 0x59addf; continue;
      case 0x59addf:
        R.edx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59addf: mov edx, dword ptr [eax + 0x3c]
        R.push(0xf); // 59ade2: push 0xf
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 59ade4: mov dword ptr [esp + 0x24], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59ade8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59aded: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59adf0: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 59adf1: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59adf5: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.01; // 59adf9: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.85; // 59adff: fadd qword ptr [0x969520]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 59ae05: fimul dword ptr [esp + 0x20]
        R.ftol(); // 59ae09: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59ae0e: mov edx, dword ptr [esi + 0x12c]
        R.edi = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59ae14: mov edi, dword ptr [esi + 0x8c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59ae1a: mov ecx, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ae1c: add edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59ae1e: add edi, eax
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59ae20: mov dword ptr [esi + 0x12c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59ae26: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ae27: sub ecx, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edi >>> 0)); // 59ae29: mov dword ptr [esi + 0x8c], edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59ae2f: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59ae31: mov eax, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59ae34: sbb eax, edx
        R.edi = (R.pop()) | 0; // 59ae36: pop edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59ae37: mov dword ptr [esi + 4], eax
        R.esi = (R.pop()) | 0; // 59ae3a: pop esi
        R.ebp = (R.pop()) | 0; // 59ae3b: pop ebp
        R.ebx = (R.pop()) | 0; // 59ae3c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 59ae3d: add esp, 0x21c
        return R.ret(2); // 59ae43: ret 8
      case 0x59ae46:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 59ae46: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 59ae4a: fmul qword ptr [0x968968]
        R.ftol(); // 59ae50: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0xb8) | 0) >>> 0)) | 0; // 59ae55: mov edx, dword ptr [esi + 0xb8]
        R.ecx = ((R.eax >>> 0)) | 0; // 59ae5b: mov ecx, eax
        R.eax = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 59ae5d: mov eax, dword ptr [esi + 0x158]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59ae63: mov ebx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59ae65: add eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59ae67: add edx, ecx
        R.m.w32(((R.esi + 0x158) | 0) >>> 0, (R.eax >>> 0)); // 59ae69: mov dword ptr [esi + 0x158], eax
        R.eax = ((R.ecx >>> 0)) | 0; // 59ae6f: mov eax, ecx
        R.m.w32(((R.esi + 0xb8) | 0) >>> 0, (R.edx >>> 0)); // 59ae71: mov dword ptr [esi + 0xb8], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59ae77: cdq 
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ae78: add ebx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59ae7a: mov dword ptr [esi], ebx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59ae7c: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59ae7f: adc eax, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59ae81: mov dword ptr [esi + 4], eax
        R.edx = (R.m.u32(((R.edi + 0x158) | 0) >>> 0)) | 0; // 59ae84: mov edx, dword ptr [edi + 0x158]
        R.ebx = (R.m.u32(((R.edi + 0xb8) | 0) >>> 0)) | 0; // 59ae8a: mov ebx, dword ptr [edi + 0xb8]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59ae90: add edx, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 59ae92: mov eax, ecx
        R.m.w32(((R.edi + 0x158) | 0) >>> 0, (R.edx >>> 0)); // 59ae94: mov dword ptr [edi + 0x158], edx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59ae9a: add ebx, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59ae9c: mov ecx, dword ptr [edi]
        R.edx = R.eax < 0 ? -1 : 0; // 59ae9e: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ae9f: add ecx, eax
        R.m.w32(((R.edi + 0xb8) | 0) >>> 0, (R.ebx >>> 0)); // 59aea1: mov dword ptr [edi + 0xb8], ebx
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 59aea7: mov dword ptr [edi], ecx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 59aea9: mov eax, dword ptr [edi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59aeac: adc eax, edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59aeae: mov dword ptr [edi + 4], eax
        R.eax = ((R.ebp >>> 0)) | 0; // 59aeb1: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59aeb3: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59aeb4: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0xa0) | 0) >>> 0)) | 0; // 59aeb6: mov edx, dword ptr [esi + 0xa0]
        R.ecx = ((R.eax >>> 0)) | 0; // 59aebc: mov ecx, eax
        R.eax = (R.m.u32(((R.esi + 0x140) | 0) >>> 0)) | 0; // 59aebe: mov eax, dword ptr [esi + 0x140]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 59aec4: sar ecx, 1
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59aec6: mov ebp, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59aec8: add eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59aeca: add edx, ecx
        R.m.w32(((R.esi + 0x140) | 0) >>> 0, (R.eax >>> 0)); // 59aecc: mov dword ptr [esi + 0x140], eax
        R.eax = ((R.ecx >>> 0)) | 0; // 59aed2: mov eax, ecx
        R.m.w32(((R.esi + 0xa0) | 0) >>> 0, (R.edx >>> 0)); // 59aed4: mov dword ptr [esi + 0xa0], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59aeda: cdq 
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59aedb: add ebp, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 59aedd: mov eax, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 59aedf: mov dword ptr [esi], ebp
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59aee1: mov ebx, dword ptr [esi + 4]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59aee4: adc ebx, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 59aee6: mov dword ptr [esi + 4], ebx
        R.edx = (R.m.u32(((R.edi + 0x140) | 0) >>> 0)) | 0; // 59aee9: mov edx, dword ptr [edi + 0x140]
        R.esi = (R.m.u32(((R.edi + 0xa0) | 0) >>> 0)) | 0; // 59aeef: mov esi, dword ptr [edi + 0xa0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59aef5: add edx, ecx
        R.m.w32(((R.edi + 0x140) | 0) >>> 0, (R.edx >>> 0)); // 59aef7: mov dword ptr [edi + 0x140], edx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 59aefd: add esi, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59aeff: mov ecx, dword ptr [edi]
        R.m.w32(((R.edi + 0xa0) | 0) >>> 0, (R.esi >>> 0)); // 59af01: mov dword ptr [edi + 0xa0], esi
        R.edx = R.eax < 0 ? -1 : 0; // 59af07: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59af08: add ecx, eax
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 59af0a: mov dword ptr [edi], ecx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 59af0c: mov eax, dword ptr [edi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59af0f: adc eax, edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59af11: mov dword ptr [edi + 4], eax
        pc = 0x59af14; continue;
      case 0x59af14:
        R.edi = (R.pop()) | 0; // 59af14: pop edi
        R.esi = (R.pop()) | 0; // 59af15: pop esi
        R.ebp = (R.pop()) | 0; // 59af16: pop ebp
        R.ebx = (R.pop()) | 0; // 59af17: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 59af18: add esp, 0x21c
        return R.ret(2); // 59af1e: ret 8
      default: throw new Error(`f_59a5d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
