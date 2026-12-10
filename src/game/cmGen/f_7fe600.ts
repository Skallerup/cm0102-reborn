// 0x7fe600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7ff270=3tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fe600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fe600;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7fe600:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 7fe600: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 7fe606: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 7fe607: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 7fe609: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7fe60a: xor ebp, ebp
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe60c: movsx eax, word ptr [ebx + 0x382a]
        R.push((R.esi >>> 0)); // 7fe613: push esi
        R.push((R.edi >>> 0)); // 7fe614: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe615: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7fe618: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe61c: shl eax, 8
        R.ecx = (((R.eax + R.ebx) | 0)) | 0; // 7fe61f: lea ecx, [eax + ebx]
        R.eax = (R.m.u32(((R.eax + R.ebx + 0x7d6) | 0) >>> 0)) | 0; // 7fe622: mov eax, dword ptr [eax + ebx + 0x7d6]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe629: cmp eax, ebp
        if (!R.zf) { pc = 0x7fe686; continue; } // 7fe62b: jne 0x7fe686
        pc = 0x7fe62d; continue;
      case 0x7fe62d:
        R.sub(R.m.u32(((R.ecx + 0x7da) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fe62d: cmp dword ptr [ecx + 0x7da], ebp
        if (!R.zf) { pc = 0x7fe686; continue; } // 7fe633: jne 0x7fe686
        pc = 0x7fe635; continue;
      case 0x7fe635:
        R.eax = (R.m.u32(((R.ebx + 0x37d4) | 0) >>> 0)) | 0; // 7fe635: mov eax, dword ptr [ebx + 0x37d4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe63b: cmp eax, ebp
        if (R.zf) { pc = 0x7fe686; continue; } // 7fe63d: je 0x7fe686
        pc = 0x7fe63f; continue;
      case 0x7fe63f:
        R.edx = (R.m.u32(((R.ebx + 0x37d8) | 0) >>> 0)) | 0; // 7fe63f: mov edx, dword ptr [ebx + 0x37d8]
        R.esi = ((R.eax >>> 0)) | 0; // 7fe645: mov esi, eax
        R.eax = (R.m.u32(((R.ebx + 0x37dc) | 0) >>> 0)) | 0; // 7fe647: mov eax, dword ptr [ebx + 0x37dc]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.edx >>> 0)); // 7fe64d: mov dword ptr [esp + 0x220], edx
        R.edx = (R.m.u32(((R.ebx + 0x37e0) | 0) >>> 0)) | 0; // 7fe654: mov edx, dword ptr [ebx + 0x37e0]
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, (R.eax >>> 0)); // 7fe65a: mov dword ptr [esp + 0x224], eax
        R.eax = (R.m.u32(((R.ebx + 0x37e4) | 0) >>> 0)) | 0; // 7fe661: mov eax, dword ptr [ebx + 0x37e4]
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.esi >>> 0)); // 7fe667: mov dword ptr [esp + 0x21c], esi
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, (R.edx >>> 0)); // 7fe66e: mov dword ptr [esp + 0x228], edx
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, (R.eax >>> 0)); // 7fe675: mov dword ptr [esp + 0x22c], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 7fe67c: mov dword ptr [esp + 0x10], 1
        pc = 0x7fe68d; continue; // 7fe684: jmp 0x7fe68d
      case 0x7fe686:
        R.esi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7fe686: mov esi, dword ptr [esp + 0x21c]
        pc = 0x7fe68d; continue;
      case 0x7fe68d:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7fe68d: cmp esi, ebp
        if (R.zf) { pc = 0x7feab0; continue; } // 7fe68f: je 0x7feab0
        pc = 0x7fe695; continue;
      case 0x7fe695:
        R.sub(R.m.u32(((R.esp + 0x220) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fe695: cmp dword ptr [esp + 0x220], ebp
        if (R.zf) { pc = 0x7feab0; continue; } // 7fe69c: je 0x7feab0
        pc = 0x7fe6a2; continue;
      case 0x7fe6a2:
        R.edx = (R.m.u32(((R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7fe6a2: mov edx, dword ptr [ecx + 0x7e2]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 7fe6a8: cmp edx, ebp
        if (R.zf) { pc = 0x7fe6d6; continue; } // 7fe6aa: je 0x7fe6d6
        pc = 0x7fe6ac; continue;
      case 0x7fe6ac:
        R.sub(R.m.u32(((R.esp + 0x224) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fe6ac: cmp dword ptr [esp + 0x224], ebp
        if (R.zf) { pc = 0x7fe6d6; continue; } // 7fe6b3: je 0x7fe6d6
        pc = 0x7fe6b5; continue;
      case 0x7fe6b5:
        R.eax = (R.m.u32(((R.ecx + 0x7da) | 0) >>> 0)) | 0; // 7fe6b5: mov eax, dword ptr [ecx + 0x7da]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe6bb: cmp eax, ebp
        if (R.zf) { pc = 0x7fe6d6; continue; } // 7fe6bd: je 0x7fe6d6
        pc = 0x7fe6bf; continue;
      case 0x7fe6bf:
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fe6bf: cmp dword ptr [eax + 0x10], ebp
        if (R.zf) { pc = 0x7fe6cc; continue; } // 7fe6c2: je 0x7fe6cc
        pc = 0x7fe6c4; continue;
      case 0x7fe6c4:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 7fe6c4: cmp dword ptr [eax], esi
        if (R.zf) { pc = 0x7fea59; continue; } // 7fe6c6: je 0x7fea59
        pc = 0x7fe6cc; continue;
      case 0x7fe6cc:
        R.eax = (R.m.u32(((R.eax + 0x1f8) | 0) >>> 0)) | 0; // 7fe6cc: mov eax, dword ptr [eax + 0x1f8]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe6d2: cmp eax, ebp
        if (!R.zf) { pc = 0x7fe6bf; continue; } // 7fe6d4: jne 0x7fe6bf
        pc = 0x7fe6d6; continue;
      case 0x7fe6d6:
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x7de) | 0) >>> 0), 32); // 7fe6d6: cmp edx, dword ptr [ecx + 0x7de]
        if (R.zf) { pc = 0x7fe7af; continue; } // 7fe6dc: je 0x7fe7af
        pc = 0x7fe6e2; continue;
      case 0x7fe6e2:
        R.m.w32(((R.ecx + 0x7de) | 0) >>> 0, (R.edx >>> 0)); // 7fe6e2: mov dword ptr [ecx + 0x7de], edx
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe6e8: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe6ef: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe6f2: shl edx, 8
        R.ecx = (R.m.u32(((R.edx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7fe6f5: mov ecx, dword ptr [edx + ebx + 0x7e2]
        R.eax = (((R.edx + R.ebx) | 0)) | 0; // 7fe6fc: lea eax, [edx + ebx]
        R.esi = (R.m.u32(((R.ecx + 0x1f8) | 0) >>> 0)) | 0; // 7fe6ff: mov esi, dword ptr [ecx + 0x1f8]
        R.edx = (R.m.u32(((R.eax + 0x7de) | 0) >>> 0)) | 0; // 7fe705: mov edx, dword ptr [eax + 0x7de]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7fe70b: cmp esi, ebp
        R.m.w32(((R.edx + 0x1f8) | 0) >>> 0, (R.ebp >>> 0)); // 7fe70d: mov dword ptr [edx + 0x1f8], ebp
        if (R.zf) { pc = 0x7fe792; continue; } // 7fe713: je 0x7fe792
        pc = 0x7fe715; continue;
      case 0x7fe715:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe715: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (R.m.u32(((R.esi + 0x1f8) | 0) >>> 0)) | 0; // 7fe71c: mov ecx, dword ptr [esi + 0x1f8]
        R.edi = (((R.esi + 0x14) | 0)) | 0; // 7fe722: lea edi, [esi + 0x14]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe725: lea eax, [eax + eax*2]
        R.ebp = (0x3c) | 0; // 7fe728: mov ebp, 0x3c
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe72d: shl eax, 8
        R.m.w32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0, (R.ecx >>> 0)); // 7fe730: mov dword ptr [eax + ebx + 0x7e2], ecx
        pc = 0x7fe737; continue;
      case 0x7fe737:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7fe737: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fe739: test eax, eax
        if (R.zf) { pc = 0x7fe74d; continue; } // 7fe73b: je 0x7fe74d
        pc = 0x7fe73d; continue;
      case 0x7fe73d:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7fe73d: mov ecx, dword ptr [edi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fe740: test ecx, ecx
        if (R.zf) { pc = 0x7fe74d; continue; } // 7fe742: je 0x7fe74d
        pc = 0x7fe744; continue;
      case 0x7fe744:
        R.push((R.eax >>> 0)); // 7fe744: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fe745: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fe74a: add esp, 4
        pc = 0x7fe74d; continue;
      case 0x7fe74d:
        R.edi = (R.add((R.edi >>> 0), 0x8, 32)) | 0; // 7fe74d: add edi, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7fe750: dec ebp
        if (!R.zf) { pc = 0x7fe737; continue; } // 7fe751: jne 0x7fe737
        pc = 0x7fe753; continue;
      case 0x7fe753:
        R.push((R.esi >>> 0)); // 7fe753: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fe754: call 0x944c94
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe759: movsx eax, word ptr [ebx + 0x382a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fe760: add esp, 4
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe763: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe766: shl edx, 8
        R.m.w16(((R.edx + R.ebx + 0x7e8) | 0) >>> 0, R.incdec(R.m.u16(((R.edx + R.ebx + 0x7e8) | 0) >>> 0), -1, 16)); // 7fe769: dec word ptr [edx + ebx + 0x7e8]
        R.eax = (((R.edx + R.ebx + 0x7e8) | 0)) | 0; // 7fe771: lea eax, [edx + ebx + 0x7e8]
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe778: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe77f: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe782: shl eax, 8
        R.esi = (R.m.u32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7fe785: mov esi, dword ptr [eax + ebx + 0x7e2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7fe78c: test esi, esi
        if (!R.zf) { pc = 0x7fe715; continue; } // 7fe78e: jne 0x7fe715
        pc = 0x7fe790; continue;
      case 0x7fe790:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7fe790: xor ebp, ebp
        pc = 0x7fe792; continue;
      case 0x7fe792:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe792: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe799: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe79c: shl ecx, 8
        R.edx = (R.m.u32(((R.ecx + R.ebx + 0x7de) | 0) >>> 0)) | 0; // 7fe79f: mov edx, dword ptr [ecx + ebx + 0x7de]
        R.eax = (((R.ecx + R.ebx) | 0)) | 0; // 7fe7a6: lea eax, [ecx + ebx]
        R.m.w32(((R.eax + 0x7e2) | 0) >>> 0, (R.edx >>> 0)); // 7fe7a9: mov dword ptr [eax + 0x7e2], edx
        pc = 0x7fe7af; continue;
      case 0x7fe7af:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe7af: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe7b6: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe7b9: shl eax, 8
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7fe7bc: add eax, ebx
        R.sub(R.m.u16(((R.eax + 0x7e8) | 0) >>> 0), 0x64, 16); // 7fe7be: cmp word ptr [eax + 0x7e8], 0x64
        if (R.cLE) { pc = 0x7fe84c; continue; } // 7fe7c6: jle 0x7fe84c
        pc = 0x7fe7cc; continue;
      case 0x7fe7cc:
        R.edi = (R.m.u32(((R.eax + 0x7da) | 0) >>> 0)) | 0; // 7fe7cc: mov edi, dword ptr [eax + 0x7da]
        R.sub(R.m.u32(((R.edi + 0x10) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fe7d2: cmp dword ptr [edi + 0x10], ebp
        if (!R.zf) { pc = 0x7feb0c; continue; } // 7fe7d5: jne 0x7feb0c
        pc = 0x7fe7db; continue;
      case 0x7fe7db:
        R.ecx = (R.m.u32(((R.edi + 0x1f8) | 0) >>> 0)) | 0; // 7fe7db: mov ecx, dword ptr [edi + 0x1f8]
        R.esi = (((R.edi + 0x14) | 0)) | 0; // 7fe7e1: lea esi, [edi + 0x14]
        R.m.w32(((R.eax + 0x7da) | 0) >>> 0, (R.ecx >>> 0)); // 7fe7e4: mov dword ptr [eax + 0x7da], ecx
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe7ea: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe7f1: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe7f4: shl edx, 8
        R.eax = (R.m.u32(((R.edx + R.ebx + 0x7da) | 0) >>> 0)) | 0; // 7fe7f7: mov eax, dword ptr [edx + ebx + 0x7da]
        R.m.w32(((R.eax + 0x1f4) | 0) >>> 0, (R.ebp >>> 0)); // 7fe7fe: mov dword ptr [eax + 0x1f4], ebp
        R.ebp = (0x3c) | 0; // 7fe804: mov ebp, 0x3c
        pc = 0x7fe809; continue;
      case 0x7fe809:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7fe809: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fe80b: test eax, eax
        if (R.zf) { pc = 0x7fe81f; continue; } // 7fe80d: je 0x7fe81f
        pc = 0x7fe80f; continue;
      case 0x7fe80f:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7fe80f: mov ecx, dword ptr [esi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fe812: test ecx, ecx
        if (R.zf) { pc = 0x7fe81f; continue; } // 7fe814: je 0x7fe81f
        pc = 0x7fe816; continue;
      case 0x7fe816:
        R.push((R.eax >>> 0)); // 7fe816: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fe817: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fe81c: add esp, 4
        pc = 0x7fe81f; continue;
      case 0x7fe81f:
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 7fe81f: add esi, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7fe822: dec ebp
        if (!R.zf) { pc = 0x7fe809; continue; } // 7fe823: jne 0x7fe809
        pc = 0x7fe825; continue;
      case 0x7fe825:
        R.push((R.edi >>> 0)); // 7fe825: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7fe826: call 0x944c94
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe82b: movsx eax, word ptr [ebx + 0x382a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fe832: add esp, 4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe835: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe838: shl ecx, 8
        R.m.w16(((R.ecx + R.ebx + 0x7e8) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.ebx + 0x7e8) | 0) >>> 0), -1, 16)); // 7fe83b: dec word ptr [ecx + ebx + 0x7e8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7fe843: xor ebp, ebp
        R.eax = (((R.ecx + R.ebx + 0x7e8) | 0)) | 0; // 7fe845: lea eax, [ecx + ebx + 0x7e8]
        pc = 0x7fe84c; continue;
      case 0x7fe84c:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe84c: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe853: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe856: shl edx, 8
        R.eax = (R.m.u32(((R.edx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7fe859: mov eax, dword ptr [edx + ebx + 0x7e2]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe860: cmp eax, ebp
        if (R.zf) { pc = 0x7fe86d; continue; } // 7fe862: je 0x7fe86d
        pc = 0x7fe864; continue;
      case 0x7fe864:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7fe864: mov eax, dword ptr [eax + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fe867: cmp eax, ebp
        if (R.zf) { pc = 0x7fe86d; continue; } // 7fe869: je 0x7fe86d
        pc = 0x7fe86b; continue;
      case 0x7fe86b:
        R.callInd((R.eax >>> 0)); // 7fe86b: call eax
        pc = 0x7fe86d; continue;
      case 0x7fe86d:
        R.push(0x300); // 7fe86d: push 0x300
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7fe872: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 7fe877: mov edx, eax
        R.ecx = (0xc0) | 0; // 7fe879: mov ecx, 0xc0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7fe87e: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 7fe880: mov edi, edx
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7fe882: mov ebp, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7fe889: add esp, 4
        R.str('rep stosd'); // 7fe88c: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7fe88e: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7fe895: mov ecx, dword ptr [esp + 0x228]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 7fe89c: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7fe89e: mov eax, dword ptr [esp + 0x22c]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7fe8a5: mov dword ptr [edx + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7fe8a8: mov ecx, dword ptr [esp + 0x220]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7fe8af: mov dword ptr [edx + 0xc], eax
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7fe8b2: mov dword ptr [edx + 8], ecx
        R.edi = (0x9c3730) | 0; // 7fe8b5: mov edi, 0x9c3730
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7fe8ba: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7fe8bd: xor eax, eax
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7fe8bf: mov dword ptr [edx + 0x10], ebp
        R.str('repne scasb'); // 7fe8c2: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7fe8c4: not ecx
        R.esi = (((R.edx + 0x1fc) | 0)) | 0; // 7fe8c6: lea esi, [edx + 0x1fc]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7fe8cc: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7fe8ce: mov eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7fe8d0: mov dword ptr [esp + 0x14], esi
        R.esi = ((R.edi >>> 0)) | 0; // 7fe8d4: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7fe8d6: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7fe8da: shr ecx, 2
        R.str('rep movsd'); // 7fe8dd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7fe8df: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7fe8e1: and ecx, 3
        R.str('rep movsb'); // 7fe8e4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7fe8e6: xor edi, edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 7fe8e8: cmp ebp, edi
        if (R.zf) { pc = 0x7fe908; continue; } // 7fe8ea: je 0x7fe908
        pc = 0x7fe8ec; continue;
      case 0x7fe8ec:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe8ec: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe8f3: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe8f6: shl ecx, 8
        R.m.w16(((R.ecx + R.ebx + 0x7e6) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.ebx + 0x7e6) | 0) >>> 0), 1, 16)); // 7fe8f9: inc word ptr [ecx + ebx + 0x7e6]
        R.eax = (((R.ecx + R.ebx + 0x7e6) | 0)) | 0; // 7fe901: lea eax, [ecx + ebx + 0x7e6]
        pc = 0x7fe908; continue;
      case 0x7fe908:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe908: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe90f: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe912: shl eax, 8
        R.eax = (R.m.u32(((R.eax + R.ebx + 0x7de) | 0) >>> 0)) | 0; // 7fe915: mov eax, dword ptr [eax + ebx + 0x7de]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7fe91c: cmp eax, edi
        if (R.zf) { pc = 0x7fe940; continue; } // 7fe91e: je 0x7fe940
        pc = 0x7fe920; continue;
      case 0x7fe920:
        R.m.w32(((R.eax + 0x1f8) | 0) >>> 0, (R.edx >>> 0)); // 7fe920: mov dword ptr [eax + 0x1f8], edx
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe926: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe92d: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe930: shl ecx, 8
        R.eax = (R.m.u32(((R.ecx + R.ebx + 0x7de) | 0) >>> 0)) | 0; // 7fe933: mov eax, dword ptr [ecx + ebx + 0x7de]
        R.m.w32(((R.edx + 0x1f4) | 0) >>> 0, (R.eax >>> 0)); // 7fe93a: mov dword ptr [edx + 0x1f4], eax
        pc = 0x7fe940; continue;
      case 0x7fe940:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe940: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe947: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe94a: shl ecx, 8
        R.m.w32(((R.ecx + R.ebx + 0x7de) | 0) >>> 0, (R.edx >>> 0)); // 7fe94d: mov dword ptr [ecx + ebx + 0x7de], edx
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe954: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe95b: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe95e: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ebx + 0x7da) | 0) >>> 0)) | 0; // 7fe961: mov ecx, dword ptr [eax + ebx + 0x7da]
        R.eax = (((R.eax + R.ebx + 0x7da) | 0)) | 0; // 7fe968: lea eax, [eax + ebx + 0x7da]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7fe96f: cmp ecx, edi
        if (!R.zf) { pc = 0x7fe975; continue; } // 7fe971: jne 0x7fe975
        pc = 0x7fe973; continue;
      case 0x7fe973:
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 7fe973: mov dword ptr [eax], edx
        pc = 0x7fe975; continue;
      case 0x7fe975:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe975: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe97c: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe97f: shl ecx, 8
        R.m.w32(((R.ecx + R.ebx + 0x7e2) | 0) >>> 0, (R.edx >>> 0)); // 7fe982: mov dword ptr [ecx + ebx + 0x7e2], edx
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe989: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe990: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe993: shl edx, 8
        R.m.w16(((R.edx + R.ebx + 0x7e8) | 0) >>> 0, R.incdec(R.m.u16(((R.edx + R.ebx + 0x7e8) | 0) >>> 0), 1, 16)); // 7fe996: inc word ptr [edx + ebx + 0x7e8]
        R.eax = (((R.edx + R.ebx + 0x7e8) | 0)) | 0; // 7fe99e: lea eax, [edx + ebx + 0x7e8]
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe9a5: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe9ac: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe9af: shl eax, 8
        R.m.w32(((R.eax + R.ebx + 0x7ee) | 0) >>> 0, (R.edi >>> 0)); // 7fe9b2: mov dword ptr [eax + ebx + 0x7ee], edi
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe9b9: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe9c0: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fe9c3: shl ecx, 8
        R.m.w16(((R.ecx + R.ebx + 0x7f6) | 0) >>> 0, 0xffff); // 7fe9c6: mov word ptr [ecx + ebx + 0x7f6], 0xffff
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe9d0: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe9d7: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7fe9da: shl edx, 8
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 7fe9dd: cmp ebp, edi
        R.m.w32(((R.edx + R.ebx + 0x7f8) | 0) >>> 0, (R.edi >>> 0)); // 7fe9df: mov dword ptr [edx + ebx + 0x7f8], edi
        if (R.zf) { pc = 0x7fe9fc; continue; } // 7fe9e6: je 0x7fe9fc
        pc = 0x7fe9e8; continue;
      case 0x7fe9e8:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe9e8: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fe9ef: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fe9f2: shl eax, 8
        R.m.w32(((R.eax + R.ebx + 0x7f2) | 0) >>> 0, (R.edi >>> 0)); // 7fe9f5: mov dword ptr [eax + ebx + 0x7f2], edi
        pc = 0x7fe9fc; continue;
      case 0x7fe9fc:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fe9fc: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7fea03: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7fea06: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fea0a: shl ecx, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7fea0d: cmp eax, edi
        R.m.w32(((R.ecx + R.ebx + 0x7ea) | 0) >>> 0, 0x1); // 7fea0f: mov dword ptr [ecx + ebx + 0x7ea], 1
        if (R.zf) { pc = 0x7fea47; continue; } // 7fea1a: je 0x7fea47
        pc = 0x7fea1c; continue;
      case 0x7fea1c:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7fea1c: xor esi, esi
        R.sub(R.m.u16(((R.ebx + 0x37ec) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7fea1e: cmp word ptr [ebx + 0x37ec], di
        if (R.cLE) { pc = 0x7fea47; continue; } // 7fea25: jle 0x7fea47
        pc = 0x7fea27; continue;
      case 0x7fea27:
        R.edx = (R.m.u32(((R.ebx + 0x37e8) | 0) >>> 0)) | 0; // 7fea27: mov edx, dword ptr [ebx + 0x37e8]
        R.push((R.edi >>> 0)); // 7fea2d: push edi
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7fea2e: movsx eax, si
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 7fea31: mov ecx, dword ptr [edx + eax*4]
        R.push((R.ecx >>> 0)); // 7fea34: push ecx
        R.push((R.eax >>> 0)); // 7fea35: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 7fea36: mov ecx, ebx
        R.call(0x7ff270, { n: 3, thisEcx: true, calleeClean: true }); // 7fea38: call 0x7ff270
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7fea3d: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x37ec) | 0) >>> 0), 16); // 7fea3e: cmp si, word ptr [ebx + 0x37ec]
        if (R.cL) { pc = 0x7fea27; continue; } // 7fea45: jl 0x7fea27
        pc = 0x7fea47; continue;
      case 0x7fea47:
        R.edi = (R.pop()) | 0; // 7fea47: pop edi
        R.esi = (R.pop()) | 0; // 7fea48: pop esi
        R.ebp = (R.pop()) | 0; // 7fea49: pop ebp
        R.eax = (0x1) | 0; // 7fea4a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7fea4f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7fea50: add esp, 0x208
        return R.ret(5); // 7fea56: ret 0x14
      case 0x7fea59:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fea59: cmp eax, ebp
        if (R.zf) { pc = 0x7fea80; continue; } // 7fea5b: je 0x7fea80
        pc = 0x7fea5d; continue;
      case 0x7fea5d:
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.ebp >>> 0), 32); // 7fea5d: cmp dword ptr [eax + 0x10], ebp
        if (R.zf) { pc = 0x7fea76; continue; } // 7fea60: je 0x7fea76
        pc = 0x7fea62; continue;
      case 0x7fea62:
        R.ecx = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fea62: movsx ecx, word ptr [ebx + 0x382a]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7fea69: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7fea6c: shl ecx, 8
        R.m.w32(((R.ecx + R.ebx + 0x7e2) | 0) >>> 0, (R.eax >>> 0)); // 7fea6f: mov dword ptr [ecx + ebx + 0x7e2], eax
        pc = 0x7fea76; continue;
      case 0x7fea76:
        R.eax = (R.m.u32(((R.eax + 0x1f8) | 0) >>> 0)) | 0; // 7fea76: mov eax, dword ptr [eax + 0x1f8]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7fea7c: cmp eax, ebp
        if (!R.zf) { pc = 0x7fea5d; continue; } // 7fea7e: jne 0x7fea5d
        pc = 0x7fea80; continue;
      case 0x7fea80:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fea80: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fea87: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fea8a: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7fea8d: mov ecx, dword ptr [eax + ebx + 0x7e2]
        R.ebx = (((R.eax + R.ebx + 0x7e2) | 0)) | 0; // 7fea94: lea ebx, [eax + ebx + 0x7e2]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 7fea9b: cmp dword ptr [ecx], esi
        if (R.zf) { pc = 0x7feb0c; continue; } // 7fea9d: je 0x7feb0c
        pc = 0x7fea9f; continue;
      case 0x7fea9f:
        R.edi = (R.pop()) | 0; // 7fea9f: pop edi
        R.esi = (R.pop()) | 0; // 7feaa0: pop esi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 7feaa1: mov dword ptr [ebx], edx
        R.ebp = (R.pop()) | 0; // 7feaa3: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7feaa4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7feaa6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7feaa7: add esp, 0x208
        return R.ret(5); // 7feaad: ret 0x14
      case 0x7feab0:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7feab0: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 7feab4: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 7feabb: push edx
        R.push((R.eax >>> 0)); // 7feabc: push eax
        R.push((R.ebp >>> 0)); // 7feabd: push ebp
        R.push((R.ebp >>> 0)); // 7feabe: push ebp
        R.push(0xa7ddbc); // 7feabf: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7feac4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7feac9: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7feacc: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 7fead0: lea edx, [esp + 0x118]
        R.push(0x4ed); // 7fead7: push 0x4ed
        R.push((R.ecx >>> 0)); // 7feadc: push ecx
        R.push((R.edx >>> 0)); // 7feadd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7feade: call 0x90d130
        R.push((R.eax >>> 0)); // 7feae3: push eax
        R.push(0x9870e8); // 7feae4: push 0x9870e8
        R.push(0xae24d0); // 7feae9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7feaee: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7feaf3: push ebp
        R.push(0xae24d0); // 7feaf4: push 0xae24d0
        R.push(0x9870e0); // 7feaf9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7feafe: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7feb03: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7feb06: mov dword ptr [0xb67a34], ebp
        pc = 0x7feb0c; continue;
      case 0x7feb0c:
        R.edi = (R.pop()) | 0; // 7feb0c: pop edi
        R.esi = (R.pop()) | 0; // 7feb0d: pop esi
        R.ebp = (R.pop()) | 0; // 7feb0e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7feb0f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7feb11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7feb12: add esp, 0x208
        return R.ret(5); // 7feb18: ret 0x14
      default: throw new Error(`f_7fe600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
