// 0x661770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 6181d0=4t, 66f4e0=5, 8e8c40=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_661770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x661770;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x661770:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 661770: sub esp, 0x64
        R.push((R.ebp >>> 0)); // 661773: push ebp
        R.push((R.esi >>> 0)); // 661774: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 661775: mov esi, ecx
        R.push((R.edi >>> 0)); // 661777: push edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 661778: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 66177b: push eax
        R.push(0xae2c90); // 66177c: push 0xae2c90
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 661781: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 661786: test eax, eax
        if (!R.zf) { pc = 0x6617f0; continue; } // 661788: jne 0x6617f0
        pc = 0x66178a; continue;
      case 0x66178a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66178a: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 66178d: add ecx, 0xc
        R.push((R.ecx >>> 0)); // 661790: push ecx
        R.push(0xae2c90); // 661791: push 0xae2c90
        R.ecx = ((R.esi >>> 0)) | 0; // 661796: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 661798: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66179d: test eax, eax
        if (!R.zf) { pc = 0x6617f0; continue; } // 66179f: jne 0x6617f0
        pc = 0x6617a1; continue;
      case 0x6617a1:
        R.edi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 6617a1: mov edi, dword ptr [esp + 0x7c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6617a5: test edi, edi
        if (R.zf) { pc = 0x6617d5; continue; } // 6617a7: je 0x6617d5
        pc = 0x6617a9; continue;
      case 0x6617a9:
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 6617a9: mov eax, dword ptr [esi + 0xa]
        R.push(0x2); // 6617ac: push 2
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6617ae: lea edx, [esp + 0x10]
        R.push(0x64); // 6617b2: push 0x64
        R.push((R.edx >>> 0)); // 6617b4: push edx
        R.push((R.eax >>> 0)); // 6617b5: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 6617b6: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6617bb: add esp, 0x10
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6617be: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 6617c2: push ecx
        R.push(0x64); // 6617c3: push 0x64
        R.push(0x64); // 6617c5: push 0x64
        R.push(0x987d38); // 6617c7: push 0x987d38
        R.push((R.edi >>> 0)); // 6617cc: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6617cd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6617d2: add esp, 0x14
        pc = 0x6617d5; continue;
      case 0x6617d5:
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 6617d5: mov eax, dword ptr [esp + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6617dc: test eax, eax
        if (R.zf) { pc = 0x6617e5; continue; } // 6617de: je 0x6617e5
        pc = 0x6617e0; continue;
      case 0x6617e0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 6617e0: mov word ptr [eax], 9
        pc = 0x6617e5; continue;
      case 0x6617e5:
        R.edi = (R.pop()) | 0; // 6617e5: pop edi
        R.esi = (R.pop()) | 0; // 6617e6: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6617e7: xor eax, eax
        R.ebp = (R.pop()) | 0; // 6617e9: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6617ea: add esp, 0x64
        return R.ret(4); // 6617ed: ret 0x10
      case 0x6617f0:
        R.ebp = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6617f0: mov ebp, dword ptr [esp + 0x74]
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6617f4: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6617f7: test eax, eax
        if (R.zf) { pc = 0x6618e2; continue; } // 6617f9: je 0x6618e2
        pc = 0x6617ff; continue;
      case 0x6617ff:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6617ff: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf578) | 0) >>> 0)) | 0; // 661801: mov ecx, dword ptr [0x9cf578]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 661807: cmp eax, ecx
        if (R.zf) { pc = 0x66182f; continue; } // 661809: je 0x66182f
        pc = 0x66180b; continue;
      case 0x66180b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf57c) | 0) >>> 0), 32); // 66180b: cmp eax, dword ptr [0x9cf57c]
        if (R.zf) { pc = 0x66182f; continue; } // 661811: je 0x66182f
        pc = 0x661813; continue;
      case 0x661813:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf580) | 0) >>> 0), 32); // 661813: cmp eax, dword ptr [0x9cf580]
        if (R.zf) { pc = 0x66182f; continue; } // 661819: je 0x66182f
        pc = 0x66181b; continue;
      case 0x66181b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf584) | 0) >>> 0), 32); // 66181b: cmp eax, dword ptr [0x9cf584]
        if (R.zf) { pc = 0x66182f; continue; } // 661821: je 0x66182f
        pc = 0x661823; continue;
      case 0x661823:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf588) | 0) >>> 0), 32); // 661823: cmp eax, dword ptr [0x9cf588]
        if (!R.zf) { pc = 0x6618e2; continue; } // 661829: jne 0x6618e2
        pc = 0x66182f; continue;
      case 0x66182f:
        R.push((R.ebx >>> 0)); // 66182f: push ebx
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, 0x0); // 661830: mov byte ptr [esp + 0x78], 0
        R.edi = (((R.ebp + 0xd7) | 0)) | 0; // 661835: lea edi, [ebp + 0xd7]
        R.ebx = (0x32) | 0; // 66183b: mov ebx, 0x32
        pc = 0x661840; continue;
      case 0x661840:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 661840: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 661842: test esi, esi
        if (R.zf) { pc = 0x661898; continue; } // 661844: je 0x661898
        pc = 0x661846; continue;
      case 0x661846:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 661846: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 661848: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 66184d: cmp edx, eax
        if (!R.cL) { pc = 0x661898; continue; } // 66184f: jge 0x661898
        pc = 0x661851; continue;
      case 0x661851:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 661851: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 661857: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 661858: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66185d: test eax, eax
        if (R.zf) { pc = 0x661898; continue; } // 66185f: je 0x661898
        pc = 0x661861; continue;
      case 0x661861:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 661861: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 661867: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 661868: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66186d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 66186f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x66188e; continue; } // 661874: je 0x66188e
        pc = 0x661876; continue;
      case 0x661876:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 661876: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 661879: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 66187f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 661882: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 661885: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 661887: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 661889: lea eax, [edx + ecx*4]
        pc = 0x661890; continue; // 66188c: jmp 0x661890
      case 0x66188e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66188e: xor eax, eax
        pc = 0x661890; continue;
      case 0x661890:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 661890: cmp eax, ebp
        if (R.zf) { pc = 0x661898; continue; } // 661892: je 0x661898
        pc = 0x661894; continue;
      case 0x661894:
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x78) | 0) >>> 0), 1, 8)); // 661894: inc byte ptr [esp + 0x78]
        pc = 0x661898; continue;
      case 0x661898:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 661898: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 66189b: dec ebx
        if (!R.zf) { pc = 0x661840; continue; } // 66189c: jne 0x661840
        pc = 0x66189e; continue;
      case 0x66189e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66189e: mov al, byte ptr [esp + 0x78]
        R.ebx = (R.pop()) | 0; // 6618a2: pop ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6618a3: cmp al, 4
        if (R.cL) { pc = 0x6618e2; continue; } // 6618a5: jl 0x6618e2
        pc = 0x6618a7; continue;
      case 0x6618a7:
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 6618a7: mov ecx, dword ptr [esp + 0x7c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6618ab: test ecx, ecx
        if (R.zf) { pc = 0x6618c7; continue; } // 6618ad: je 0x6618c7
        pc = 0x6618af; continue;
      case 0x6618af:
        R.eax = (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6618af: movsx eax, byte ptr [ebp + 0x52]
        R.ebp = (R.add((R.ebp >>> 0), 0x38, 32)) | 0; // 6618b3: add ebp, 0x38
        R.push((R.ebp >>> 0)); // 6618b6: push ebp
        R.push((R.eax >>> 0)); // 6618b7: push eax
        R.push((R.eax >>> 0)); // 6618b8: push eax
        R.push(0x9ea9dc); // 6618b9: push 0x9ea9dc
        R.push((R.ecx >>> 0)); // 6618be: push ecx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6618bf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6618c4: add esp, 0x14
        pc = 0x6618c7; continue;
      case 0x6618c7:
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 6618c7: mov eax, dword ptr [esp + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6618ce: test eax, eax
        if (R.zf) { pc = 0x6618d7; continue; } // 6618d0: je 0x6618d7
        pc = 0x6618d2; continue;
      case 0x6618d2:
        R.m.w16(((R.eax) | 0) >>> 0, 0x25); // 6618d2: mov word ptr [eax], 0x25
        pc = 0x6618d7; continue;
      case 0x6618d7:
        R.edi = (R.pop()) | 0; // 6618d7: pop edi
        R.esi = (R.pop()) | 0; // 6618d8: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6618d9: xor eax, eax
        R.ebp = (R.pop()) | 0; // 6618db: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6618dc: add esp, 0x64
        return R.ret(4); // 6618df: ret 0x10
      case 0x6618e2:
        R.edi = (R.pop()) | 0; // 6618e2: pop edi
        R.esi = (R.pop()) | 0; // 6618e3: pop esi
        R.eax = (0x1) | 0; // 6618e4: mov eax, 1
        R.ebp = (R.pop()) | 0; // 6618e9: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6618ea: add esp, 0x64
        return R.ret(4); // 6618ed: ret 0x10
      default: throw new Error(`f_661770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
