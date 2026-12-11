// 0x75c390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 54cdb0=2tc, 757f30=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7dab90=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_75c390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x75c390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x75c390:
        R.eax = (0) | 0; // 75c390: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 75c396: push -1
        R.push(0x95d9fb); // 75c398: push 0x95d9fb
        R.push((R.eax >>> 0)); // 75c39d: push eax
        /* fs */ // 75c39e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 75c3a5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 75c3ab: push ebx
        R.push((R.esi >>> 0)); // 75c3ac: push esi
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 75c3ad: mov esi, dword ptr [esp + 0xf8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75c3b4: test esi, esi
        if (R.zf) { pc = 0x75c579; continue; } // 75c3b6: je 0x75c579
        pc = 0x75c3bc; continue;
      case 0x75c3bc:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c3bc: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75c3c2: test eax, eax
        if (R.zf) { pc = 0x75c579; continue; } // 75c3c4: je 0x75c579
        pc = 0x75c3ca; continue;
      case 0x75c3ca:
        R.ebx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 75c3ca: mov ebx, dword ptr [esp + 0xfc]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 75c3d1: test ebx, ebx
        if (R.zf) { pc = 0x75c579; continue; } // 75c3d3: je 0x75c579
        pc = 0x75c3d9; continue;
      case 0x75c3d9:
        R.push((R.esi >>> 0)); // 75c3d9: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 75c3da: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75c3df: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75c3e2: test eax, eax
        if (!R.zf) { pc = 0x75c579; continue; } // 75c3e4: jne 0x75c579
        pc = 0x75c3ea; continue;
      case 0x75c3ea:
        R.push((R.edi >>> 0)); // 75c3ea: push edi
        R.push((R.eax >>> 0)); // 75c3eb: push eax
        R.push(0x2e); // 75c3ec: push 0x2e
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c3ee: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 75c3f2: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c3f7: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 75c3fd: mov dword ptr [esp + 0xf4], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75c408: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 75c40a: push ecx
        R.push(0x0); // 75c40b: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c40d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c411: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c416: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 75c41c: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75c41f: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75c422: push ecx
        R.push(0x1); // 75c423: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c425: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c429: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c42e: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 75c434: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75c437: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75c43a: push ecx
        R.push(0x2); // 75c43b: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c43d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c441: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c446: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 75c44c: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 75c44f: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 75c452: push ecx
        R.push(0x3); // 75c453: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c455: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c459: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75c45e: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75c460: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 75c464: push edx
        R.push(0x4); // 75c465: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c467: call 0x785790
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 75c46c: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75c46e: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 75c472: push eax
        R.push(0x5); // 75c473: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c475: call 0x785790
        R.push(0x2); // 75c47a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75c47c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75c481: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75c484: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 75c488: push eax
        R.push(0x6); // 75c489: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c48b: call 0x785790
        R.push((R.esi >>> 0)); // 75c490: push esi
        R.call(0x757f30, { n: 1, thisEcx: false, calleeClean: false }); // 75c491: call 0x757f30
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75c496: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 75c499: mov edi, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75c49b: lea ecx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 75c49f: push edi
        R.push(0x7); // 75c4a0: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c4a2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 75c4a7: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75c4aa: test eax, eax
        if (R.zf) { pc = 0x75c4b3; continue; } // 75c4ac: je 0x75c4b3
        pc = 0x75c4ae; continue;
      case 0x75c4ae:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75c4ae: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 75c4b0: push ecx
        pc = 0x75c4b5; continue; // 75c4b1: jmp 0x75c4b5
      case 0x75c4b3:
        R.push(0xffffffff); // 75c4b3: push -1
        pc = 0x75c4b5; continue;
      case 0x75c4b5:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 75c4b5: mov ecx, dword ptr [0xb74430]
        R.push((R.edi >>> 0)); // 75c4bb: push edi
        R.push((R.esi >>> 0)); // 75c4bc: push esi
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 75c4bd: call 0x7dab90
        R.push((R.eax >>> 0)); // 75c4c2: push eax
        R.push(0x8); // 75c4c3: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c4c5: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c4c9: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 75c4ce: movsx edx, byte ptr [esp + 0x104]
        R.push((R.edx >>> 0)); // 75c4d6: push edx
        R.push(0x9); // 75c4d7: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c4d9: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c4dd: call 0x785790
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 75c4e2: mov ecx, dword ptr [0xb67a44]
        R.eax = (0x1388) | 0; // 75c4e8: mov eax, 0x1388
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75c4ed: test ecx, ecx
        if (R.zf) { pc = 0x75c500; continue; } // 75c4ef: je 0x75c500
        pc = 0x75c4f1; continue;
      case 0x75c4f1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75c4f1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 75c4f3: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 75c4f5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 75c4f8: lea eax, [eax + edx*8]
        R.eax = (((R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 75c4fb: movsx eax, word ptr [eax + ecx + 6]
        pc = 0x75c500; continue;
      case 0x75c500:
        R.push((R.eax >>> 0)); // 75c500: push eax
        R.push(0xa); // 75c501: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c503: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c507: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 75c50c: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 75c50f: xor eax, eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 75c511: cmp ecx, ebx
        if (!R.zf) { pc = 0x75c51a; continue; } // 75c513: jne 0x75c51a
        pc = 0x75c515; continue;
      case 0x75c515:
        R.eax = (0x1) | 0; // 75c515: mov eax, 1
        pc = 0x75c51a; continue;
      case 0x75c51a:
        R.push((R.eax >>> 0)); // 75c51a: push eax
        R.push(0xb); // 75c51b: push 0xb
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75c51d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c521: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 75c526: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x42) | 0) >>> 0)) | 0; // 75c52c: mov eax, dword ptr [edx + 0x42]
        R.push((R.eax >>> 0)); // 75c52f: push eax
        R.ecx = (R.m.u32(((R.edx + 0x3e) | 0) >>> 0)) | 0; // 75c530: mov ecx, dword ptr [edx + 0x3e]
        R.push((R.ecx >>> 0)); // 75c533: push ecx
        R.ecx = (0xae2c90) | 0; // 75c534: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 75c539: call 0x54cdb0
        R.edi = ((R.eax >>> 0)) | 0; // 75c53e: mov edi, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 75c540: lea ecx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 75c544: push edi
        R.push(0xc); // 75c545: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c547: call 0x785790
        R.sub((R.edi >>> 0), 0xb4, 32); // 75c54c: cmp edi, 0xb4
        R.edi = (R.pop()) | 0; // 75c552: pop edi
        if (R.cL) { pc = 0x75c579; continue; } // 75c553: jl 0x75c579
        pc = 0x75c555; continue;
      case 0x75c555:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 75c555: movsx edx, word ptr [esi + 0x80]
        R.push((R.edx >>> 0)); // 75c55c: push edx
        R.push(0xd); // 75c55d: push 0xd
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 75c55f: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 75c563: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 75c568: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 75c56e: lea eax, [esp + 8]
        R.push((R.esi >>> 0)); // 75c572: push esi
        R.push((R.eax >>> 0)); // 75c573: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 75c574: call 0x7861e0
        pc = 0x75c579; continue;
      case 0x75c579:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 75c579: mov ecx, dword ptr [esp + 0xe8]
        R.esi = (R.pop()) | 0; // 75c580: pop esi
        R.ebx = (R.pop()) | 0; // 75c581: pop ebx
        /* fs */ // 75c582: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 75c589: add esp, 0xec
        return R.ret(3); // 75c58f: ret 0xc
      default: throw new Error(`f_75c390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
