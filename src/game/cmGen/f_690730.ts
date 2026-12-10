// 0x690730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 7c5fe0=6tc, 843e10=4tc, 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_690730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x690730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x690730:
        R.push((R.ebx >>> 0)); // 690730: push ebx
        R.push((R.esi >>> 0)); // 690731: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 690732: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 690736: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690737: mov edi, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 69073b: cmp dword ptr [esi + 0x39], edi
        if (!R.zf) { pc = 0x6907ec; continue; } // 69073e: jne 0x6907ec
        pc = 0x690744; continue;
      case 0x690744:
        R.eax = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 690744: movsx eax, byte ptr [esi + 0x3d]
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 690748: sub eax, 0xc
        if (R.zf) { pc = 0x690769; continue; } // 69074b: je 0x690769
        pc = 0x69074d; continue;
      case 0x69074d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 69074d: dec eax
        if (R.zf) { pc = 0x690763; continue; } // 69074e: je 0x690763
        pc = 0x690750; continue;
      case 0x690750:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 690750: sub eax, 2
        if (R.zf) { pc = 0x69075d; continue; } // 690753: je 0x69075d
        pc = 0x690755; continue;
      case 0x690755:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 690755: mov byte ptr [esi + 0x3d], 0xb
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 690759: xor bl, bl
        pc = 0x69076f; continue; // 69075b: jmp 0x69076f
      case 0x69075d:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x8); // 69075d: mov byte ptr [esi + 0x3d], 8
        pc = 0x69076d; continue; // 690761: jmp 0x69076d
      case 0x690763:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x6); // 690763: mov byte ptr [esi + 0x3d], 6
        pc = 0x69076d; continue; // 690767: jmp 0x69076d
      case 0x690769:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x5); // 690769: mov byte ptr [esi + 0x3d], 5
        pc = 0x69076d; continue;
      case 0x69076d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69076d: mov bl, 1
        pc = 0x69076f; continue;
      case 0x69076f:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 69076f: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 690775: push 0
        R.push(0xffffffff); // 690777: push -1
        R.push(0x0); // 690779: push 0
        R.push(0x0); // 69077b: push 0
        R.push(0xffffffff); // 69077d: push -1
        R.push((R.esi >>> 0)); // 69077f: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 690780: call 0x7c5fe0
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 690785: mov eax, dword ptr [0xde1f54]
        R.push(0x2); // 69078a: push 2
        R.push(0x4); // 69078c: push 4
        R.push((R.edi >>> 0)); // 69078e: push edi
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 69078f: mov ecx, dword ptr [eax + 0x856]
        R.push((R.esi >>> 0)); // 690795: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 690796: call 0x843e10
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 69079b: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 6907a1: push 1
        R.push(0x0); // 6907a3: push 0
        R.push((R.esi >>> 0)); // 6907a5: push esi
        R.push((R.edi >>> 0)); // 6907a6: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 6907a7: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6907ac: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 6907b2: push 1
        R.push(0x1); // 6907b4: push 1
        R.push((R.esi >>> 0)); // 6907b6: push esi
        R.push((R.edi >>> 0)); // 6907b7: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 6907b8: call 0x896c60
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6907bd: xor al, al
        pc = 0x6907bf; continue;
      case 0x6907bf:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6907bf: movsx ecx, al
        R.sub(R.m.u32(((R.edi + R.ecx * 4 + 0xd7) | 0) >>> 0), (R.esi >>> 0), 32); // 6907c2: cmp dword ptr [edi + ecx*4 + 0xd7], esi
        if (R.zf) { pc = 0x6907d3; continue; } // 6907c9: je 0x6907d3
        pc = 0x6907cb; continue;
      case 0x6907cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6907cb: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6907cd: cmp al, 0x32
        if (R.cL) { pc = 0x6907bf; continue; } // 6907cf: jl 0x6907bf
        pc = 0x6907d1; continue;
      case 0x6907d1:
        pc = 0x6907e1; continue; // 6907d1: jmp 0x6907e1
      case 0x6907d3:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6907d3: movsx edx, al
        R.m.w32(((R.edi + R.edx * 4 + 0xd7) | 0) >>> 0, 0x0); // 6907d6: mov dword ptr [edi + edx*4 + 0xd7], 0
        pc = 0x6907e1; continue;
      case 0x6907e1:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6907e1: test bl, bl
        if (!R.zf) { pc = 0x6907ec; continue; } // 6907e3: jne 0x6907ec
        pc = 0x6907e5; continue;
      case 0x6907e5:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, 0x0); // 6907e5: mov dword ptr [esi + 0x39], 0
        pc = 0x6907ec; continue;
      case 0x6907ec:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 6907ec: cmp dword ptr [esi + 0x24], edi
        if (!R.zf) { pc = 0x69086d; continue; } // 6907ef: jne 0x69086d
        pc = 0x6907f1; continue;
      case 0x6907f1:
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6907f1: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 6907f5: sub eax, 0xc
        if (R.zf) { pc = 0x690816; continue; } // 6907f8: je 0x690816
        pc = 0x6907fa; continue;
      case 0x6907fa:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6907fa: dec eax
        if (R.zf) { pc = 0x690810; continue; } // 6907fb: je 0x690810
        pc = 0x6907fd; continue;
      case 0x6907fd:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 6907fd: sub eax, 2
        if (R.zf) { pc = 0x69080a; continue; } // 690800: je 0x69080a
        pc = 0x690802; continue;
      case 0x690802:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 690802: mov byte ptr [esi + 0x28], 0xb
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 690806: xor bl, bl
        pc = 0x69081c; continue; // 690808: jmp 0x69081c
      case 0x69080a:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x8); // 69080a: mov byte ptr [esi + 0x28], 8
        pc = 0x69081a; continue; // 69080e: jmp 0x69081a
      case 0x690810:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x6); // 690810: mov byte ptr [esi + 0x28], 6
        pc = 0x69081a; continue; // 690814: jmp 0x69081a
      case 0x690816:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x5); // 690816: mov byte ptr [esi + 0x28], 5
        pc = 0x69081a; continue;
      case 0x69081a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69081a: mov bl, 1
        pc = 0x69081c; continue;
      case 0x69081c:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 69081c: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 690822: push 1
        R.push(0x0); // 690824: push 0
        R.push((R.esi >>> 0)); // 690826: push esi
        R.push((R.edi >>> 0)); // 690827: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 690828: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 69082d: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 690833: push 1
        R.push(0x1); // 690835: push 1
        R.push((R.esi >>> 0)); // 690837: push esi
        R.push((R.edi >>> 0)); // 690838: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 690839: call 0x896c60
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 69083e: xor al, al
        pc = 0x690840; continue;
      case 0x690840:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 690840: movsx ecx, al
        R.sub(R.m.u32(((R.edi + R.ecx * 4 + 0xd7) | 0) >>> 0), (R.esi >>> 0), 32); // 690843: cmp dword ptr [edi + ecx*4 + 0xd7], esi
        if (R.zf) { pc = 0x690854; continue; } // 69084a: je 0x690854
        pc = 0x69084c; continue;
      case 0x69084c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 69084c: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 69084e: cmp al, 0x32
        if (R.cL) { pc = 0x690840; continue; } // 690850: jl 0x690840
        pc = 0x690852; continue;
      case 0x690852:
        pc = 0x690862; continue; // 690852: jmp 0x690862
      case 0x690854:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 690854: movsx edx, al
        R.m.w32(((R.edi + R.edx * 4 + 0xd7) | 0) >>> 0, 0x0); // 690857: mov dword ptr [edi + edx*4 + 0xd7], 0
        pc = 0x690862; continue;
      case 0x690862:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 690862: test bl, bl
        if (!R.zf) { pc = 0x69086d; continue; } // 690864: jne 0x69086d
        pc = 0x690866; continue;
      case 0x690866:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, 0x0); // 690866: mov dword ptr [esi + 0x24], 0
        pc = 0x69086d; continue;
      case 0x69086d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69086d: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 690873: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 690874: call 0x4cf5a0
        R.edi = (R.pop()) | 0; // 690879: pop edi
        R.esi = (R.pop()) | 0; // 69087a: pop esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69087b: test eax, eax
        R.ebx = (R.pop()) | 0; // 69087d: pop ebx
        if (R.zf) { pc = 0x690884; continue; } // 69087e: je 0x690884
        pc = 0x690880; continue;
      case 0x690880:
        R.m.w8(((R.eax + 0x4e) | 0) >>> 0, 0x4); // 690880: mov byte ptr [eax + 0x4e], 4
        pc = 0x690884; continue;
      case 0x690884:
        return R.ret(2); // 690884: ret 8
      default: throw new Error(`f_690730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
