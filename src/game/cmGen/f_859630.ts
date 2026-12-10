// 0x859630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 6181d0=4t, 66f4e0=5, 7c1e30=4tcf, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859630;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859630:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 859630: sub esp, 0x64
        R.push((R.esi >>> 0)); // 859633: push esi
        R.push((R.edi >>> 0)); // 859634: push edi
        R.push(0x0); // 859635: push 0
        R.edi = ((R.ecx >>> 0)) | 0; // 859637: mov edi, ecx
        R.push(0xae2c90); // 859639: push 0xae2c90
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 85963e: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859643: test eax, eax
        if (!R.zf) { pc = 0x859692; continue; } // 859645: jne 0x859692
        pc = 0x859647; continue;
      case 0x859647:
        R.esi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 859647: mov esi, dword ptr [esp + 0x78]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85964b: test esi, esi
        if (R.zf) { pc = 0x85967b; continue; } // 85964d: je 0x85967b
        pc = 0x85964f; continue;
      case 0x85964f:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 85964f: mov ecx, dword ptr [edi + 0xa]
        R.push(0x2); // 859652: push 2
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 859654: lea eax, [esp + 0xc]
        R.push(0x64); // 859658: push 0x64
        R.push((R.eax >>> 0)); // 85965a: push eax
        R.push((R.ecx >>> 0)); // 85965b: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 85965c: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 859661: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 859664: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 859668: push edx
        R.push(0x64); // 859669: push 0x64
        R.push(0x64); // 85966b: push 0x64
        R.push(0x987d38); // 85966d: push 0x987d38
        R.push((R.esi >>> 0)); // 859672: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 859673: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 859678: add esp, 0x14
        pc = 0x85967b; continue;
      case 0x85967b:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 85967b: mov eax, dword ptr [esp + 0x7c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85967f: test eax, eax
        if (R.zf) { pc = 0x859688; continue; } // 859681: je 0x859688
        pc = 0x859683; continue;
      case 0x859683:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 859683: mov word ptr [eax], 9
        pc = 0x859688; continue;
      case 0x859688:
        R.edi = (R.pop()) | 0; // 859688: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859689: xor eax, eax
        R.esi = (R.pop()) | 0; // 85968b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 85968c: add esp, 0x64
        return R.ret(4); // 85968f: ret 0x10
      case 0x859692:
        R.esi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 859692: mov esi, dword ptr [esp + 0x74]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 859696: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 85969c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85969d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8596a2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8596a4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x859769; continue; } // 8596a9: je 0x859769
        pc = 0x8596af; continue;
      case 0x8596af:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8596af: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8596b2: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8596b8: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8596ba: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8596bd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8596c0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8596c2: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8596c5: test eax, eax
        if (R.zf) { pc = 0x859769; continue; } // 8596c7: je 0x859769
        pc = 0x8596cd; continue;
      case 0x8596cd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8596cd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8596d3: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8596d4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8596d9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8596db: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8596fa; continue; } // 8596e0: je 0x8596fa
        pc = 0x8596e2; continue;
      case 0x8596e2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8596e2: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8596e5: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8596eb: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8596ee: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8596f1: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8596f3: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8596f5: lea eax, [edx + ecx*4]
        pc = 0x8596fc; continue; // 8596f8: jmp 0x8596fc
      case 0x8596fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8596fa: xor eax, eax
        pc = 0x8596fc; continue;
      case 0x8596fc:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 8596fc: mov ecx, dword ptr [esp + 0x70]
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 859700: mov edx, dword ptr [ecx + 0x57]
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 859703: mov ecx, dword ptr [eax + 0x57]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 859706: cmp edx, ecx
        if (!R.zf) { pc = 0x859769; continue; } // 859708: jne 0x859769
        pc = 0x85970a; continue;
      case 0x85970a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 85970a: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 85970d: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 859713: push 0x40d00000
        R.push(0x1); // 859718: push 1
        R.push(0x2); // 85971a: push 2
        R.push((R.eax >>> 0)); // 85971c: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 85971d: call 0x7c1e30
        R.fcom(R.st[0], 5.0); R.fpop(); // 859722: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 859728: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85972a: test ah, 0x41
        if (!R.zf) { pc = 0x859769; continue; } // 85972d: jne 0x859769
        pc = 0x85972f; continue;
      case 0x85972f:
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 85972f: mov edx, dword ptr [esp + 0x78]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 859733: test edx, edx
        if (R.zf) { pc = 0x859752; continue; } // 859735: je 0x859752
        pc = 0x859737; continue;
      case 0x859737:
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 859737: mov eax, dword ptr [edi + 0xa]
        R.ecx = (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 85973a: movsx ecx, byte ptr [eax + 0x37]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 85973e: add eax, 4
        R.push((R.eax >>> 0)); // 859741: push eax
        R.push((R.ecx >>> 0)); // 859742: push ecx
        R.push((R.ecx >>> 0)); // 859743: push ecx
        R.push(0xa82b00); // 859744: push 0xa82b00
        R.push((R.edx >>> 0)); // 859749: push edx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 85974a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85974f: add esp, 0x14
        pc = 0x859752; continue;
      case 0x859752:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 859752: mov eax, dword ptr [esp + 0x7c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859756: test eax, eax
        if (R.zf) { pc = 0x85975f; continue; } // 859758: je 0x85975f
        pc = 0x85975a; continue;
      case 0x85975a:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1f); // 85975a: mov word ptr [eax], 0x1f
        pc = 0x85975f; continue;
      case 0x85975f:
        R.edi = (R.pop()) | 0; // 85975f: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859760: xor eax, eax
        R.esi = (R.pop()) | 0; // 859762: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 859763: add esp, 0x64
        return R.ret(4); // 859766: ret 0x10
      case 0x859769:
        R.edi = (R.pop()) | 0; // 859769: pop edi
        R.eax = (0x1) | 0; // 85976a: mov eax, 1
        R.esi = (R.pop()) | 0; // 85976f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 859770: add esp, 0x64
        return R.ret(4); // 859773: ret 0x10
      default: throw new Error(`f_859630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
