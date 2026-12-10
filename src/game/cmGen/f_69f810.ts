// 0x69f810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53b900=1, 54cdb0=2tc, 7ae350=1tc, 844780=5tcf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69f810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69f810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69f810:
        R.push((R.ebp >>> 0)); // 69f810: push ebp
        R.push((R.esi >>> 0)); // 69f811: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 69f812: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 69f816: push edi
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f817: mov edx, dword ptr [esi + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69f81a: test edx, edx
        if (R.zf) { pc = 0x69fc55; continue; } // 69f81c: je 0x69fc55
        pc = 0x69f822; continue;
      case 0x69f822:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69f822: mov ebp, dword ptr [esp + 0x14]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 69f826: test ebp, ebp
        if (R.zf) { pc = 0x69fc55; continue; } // 69f828: je 0x69fc55
        pc = 0x69f82e; continue;
      case 0x69f82e:
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0x109a, 16); // 69f82e: cmp word ptr [edx + 0xc], 0x109a
        if (R.cLE) { pc = 0x69f855; continue; } // 69f834: jle 0x69f855
        pc = 0x69f836; continue;
      case 0x69f836:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 69f836: mov ecx, dword ptr [esi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69f839: test ecx, ecx
        if (R.zf) { pc = 0x69f855; continue; } // 69f83b: je 0x69f855
        pc = 0x69f83d; continue;
      case 0x69f83d:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f83d: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f840: test eax, eax
        if (R.zf) { pc = 0x69f855; continue; } // 69f842: je 0x69f855
        pc = 0x69f844; continue;
      case 0x69f844:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69f844: cmp ecx, eax
        if (R.zf) { pc = 0x69f855; continue; } // 69f846: je 0x69f855
        pc = 0x69f848; continue;
      case 0x69f848:
        R.sub(R.m.u8(((R.eax + 0x85) | 0) >>> 0), 0xa, 8); // 69f848: cmp byte ptr [eax + 0x85], 0xa
        if (R.cL) { pc = 0x69fc55; continue; } // 69f84f: jl 0x69fc55
        pc = 0x69f855; continue;
      case 0x69f855:
        R.sub(R.m.u16(((R.edx + 0x8) | 0) >>> 0), 0x186a, 16); // 69f855: cmp word ptr [edx + 8], 0x186a
        if (R.cLE) { pc = 0x69f87c; continue; } // 69f85b: jle 0x69f87c
        pc = 0x69f85d; continue;
      case 0x69f85d:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 69f85d: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f860: mov ecx, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69f863: cmp eax, ecx
        if (R.zf) { pc = 0x69f87c; continue; } // 69f865: je 0x69f87c
        pc = 0x69f867; continue;
      case 0x69f867:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x5, 8); // 69f867: cmp byte ptr [esi + 0x3d], 5
        if (!R.zf) { pc = 0x69f87c; continue; } // 69f86b: jne 0x69f87c
        pc = 0x69f86d; continue;
      case 0x69f86d:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1676, 16); // 69f86d: cmp word ptr [ebp + 0x80], 0x1676
        if (R.cL) { pc = 0x69fc55; continue; } // 69f876: jl 0x69fc55
        pc = 0x69f87c; continue;
      case 0x69f87c:
        R.push((R.ebp >>> 0)); // 69f87c: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69f87d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69f882: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f885: test eax, eax
        if (R.zf) { pc = 0x69f8ab; continue; } // 69f887: je 0x69f8ab
        pc = 0x69f889; continue;
      case 0x69f889:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 69f889: mov eax, dword ptr [esi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f88c: test eax, eax
        if (R.zf) { pc = 0x69f8ab; continue; } // 69f88e: je 0x69f8ab
        pc = 0x69f890; continue;
      case 0x69f890:
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.ebp >>> 0), 32); // 69f890: cmp dword ptr [eax + 0x10], ebp
        if (R.zf) { pc = 0x69fc55; continue; } // 69f893: je 0x69fc55
        pc = 0x69f899; continue;
      case 0x69f899:
        R.sub(R.m.u32(((R.eax + 0x14) | 0) >>> 0), (R.ebp >>> 0), 32); // 69f899: cmp dword ptr [eax + 0x14], ebp
        if (R.zf) { pc = 0x69fc55; continue; } // 69f89c: je 0x69fc55
        pc = 0x69f8a2; continue;
      case 0x69f8a2:
        R.sub(R.m.u32(((R.eax + 0x18) | 0) >>> 0), (R.ebp >>> 0), 32); // 69f8a2: cmp dword ptr [eax + 0x18], ebp
        if (R.zf) { pc = 0x69fc55; continue; } // 69f8a5: je 0x69fc55
        pc = 0x69f8ab; continue;
      case 0x69f8ab:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 69f8ab: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x69f960; continue; } // 69f8af: jne 0x69f960
        pc = 0x69f8b5; continue;
      case 0x69f8b5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f8b5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f8b8: test eax, eax
        if (R.zf) { pc = 0x69f960; continue; } // 69f8ba: je 0x69f960
        pc = 0x69f8c0; continue;
      case 0x69f8c0:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x128e, 16); // 69f8c0: cmp word ptr [eax + 0xb], 0x128e
        if (R.cLE) { pc = 0x69f960; continue; } // 69f8c6: jle 0x69f960
        pc = 0x69f8cc; continue;
      case 0x69f8cc:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1a5e, 16); // 69f8cc: cmp word ptr [ebp + 0x80], 0x1a5e
        if (!R.cL) { pc = 0x69f960; continue; } // 69f8d5: jge 0x69f960
        pc = 0x69f8db; continue;
      case 0x69f8db:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69f8db: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69f8e1: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 69f8e2: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 69f8e7: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69f8e9: test edi, edi
        if (R.zf) { pc = 0x69f960; continue; } // 69f8eb: je 0x69f960
        pc = 0x69f8ed; continue;
      case 0x69f8ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f8ed: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 69f8f0: shr al, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69f8f3: test al, al
        if (R.cLE) { pc = 0x69f8ff; continue; } // 69f8f5: jle 0x69f8ff
        pc = 0x69f8f7; continue;
      case 0x69f8f7:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 69f8f7: cmp al, 3
        if (R.cLE) { pc = 0x69fc55; continue; } // 69f8f9: jle 0x69fc55
        pc = 0x69f8ff; continue;
      case 0x69f8ff:
        R.ecx = (R.m.u32(((R.edi + 0x29) | 0) >>> 0)) | 0; // 69f8ff: mov ecx, dword ptr [edi + 0x29]
        R.edx = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 69f902: mov edx, dword ptr [edi + 0x25]
        R.push((R.ecx >>> 0)); // 69f905: push ecx
        R.push((R.edx >>> 0)); // 69f906: push edx
        R.ecx = (0xae2c90) | 0; // 69f907: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69f90c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 69f911: cmp eax, 0xb4
        if (R.cL) { pc = 0x69fc55; continue; } // 69f916: jl 0x69fc55
        pc = 0x69f91c; continue;
      case 0x69f91c:
        R.sub(R.m.u8(((R.edi + 0x3f) | 0) >>> 0), 0x1, 8); // 69f91c: cmp byte ptr [edi + 0x3f], 1
        if (!R.cLE) { pc = 0x69fc55; continue; } // 69f920: jg 0x69fc55
        pc = 0x69f926; continue;
      case 0x69f926:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f926: mov al, byte ptr [edi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69f929: test al, al
        if (R.zf) { pc = 0x69fc55; continue; } // 69f92b: je 0x69fc55
        pc = 0x69f931; continue;
      case 0x69f931:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x23, 8); // 69f931: cmp byte ptr [esi + 0x18], 0x23
        if (!R.cL) { pc = 0x69f942; continue; } // 69f935: jge 0x69f942
        pc = 0x69f937; continue;
      case 0x69f937:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f937: mov al, byte ptr [edi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69f93a: test al, al
        if (!R.cLE) { pc = 0x69fc55; continue; } // 69f93c: jg 0x69fc55
        pc = 0x69f942; continue;
      case 0x69f942:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 69f942: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f945: mov ecx, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69f948: cmp eax, ecx
        if (R.zf) { pc = 0x69f960; continue; } // 69f94a: je 0x69f960
        pc = 0x69f94c; continue;
      case 0x69f94c:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1c52, 16); // 69f94c: cmp word ptr [ebp + 0x80], 0x1c52
        if (!R.cL) { pc = 0x69f960; continue; } // 69f955: jge 0x69f960
        pc = 0x69f957; continue;
      case 0x69f957:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 69f957: cmp dword ptr [esi + 0x39], ebp
        if (!R.zf) { pc = 0x69fc55; continue; } // 69f95a: jne 0x69fc55
        pc = 0x69f960; continue;
      case 0x69f960:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x5, 8); // 69f960: cmp byte ptr [esi + 0x3d], 5
        if (!R.zf) { pc = 0x69f9f9; continue; } // 69f964: jne 0x69f9f9
        pc = 0x69f96a; continue;
      case 0x69f96a:
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 69f96a: mov edx, dword ptr [ebp + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69f96d: test edx, edx
        if (R.zf) { pc = 0x69f9f9; continue; } // 69f96f: je 0x69f9f9
        pc = 0x69f975; continue;
      case 0x69f975:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69f975: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f978: test eax, eax
        if (R.zf) { pc = 0x69f9f9; continue; } // 69f97a: je 0x69f9f9
        pc = 0x69f97c; continue;
      case 0x69f97c:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 69f97c: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69f97f: test ecx, ecx
        if (R.zf) { pc = 0x69f9f9; continue; } // 69f981: je 0x69f9f9
        pc = 0x69f983; continue;
      case 0x69f983:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69f983: mov di, word ptr [edx + 0x69]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x69) | 0) >>> 0), 16); // 69f987: cmp di, word ptr [ecx + 0x69]
        if (R.cL) { pc = 0x69fc55; continue; } // 69f98b: jl 0x69fc55
        pc = 0x69f991; continue;
      case 0x69f991:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69f991: cmp edx, ecx
        if (!R.zf) { pc = 0x69f9b1; continue; } // 69f993: jne 0x69f9b1
        pc = 0x69f995; continue;
      case 0x69f995:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69f995: movsx ecx, word ptr [ebp + 0x80]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69f99c: movsx edx, word ptr [eax + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), 0x4e2, 32)) | 0; // 69f9a3: sub ecx, 0x4e2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 69f9a9: cmp ecx, edx
        if (R.cL) { pc = 0x69fc55; continue; } // 69f9ab: jl 0x69fc55
        pc = 0x69f9b1; continue;
      case 0x69f9b1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69f9b1: mov ax, word ptr [eax + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 16); // 69f9b8: cmp ax, word ptr [ebp + 0x80]
        if (!R.cLE) { pc = 0x69fc55; continue; } // 69f9bf: jg 0x69fc55
        pc = 0x69f9c5; continue;
      case 0x69f9c5:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 69f9c5: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 69f9c8: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 69f9cb: push ecx
        R.push((R.edx >>> 0)); // 69f9cc: push edx
        R.ecx = (0xae2c90) | 0; // 69f9cd: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69f9d2: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 69f9d7: movsx ecx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x15, 32)) | 0; // 69f9db: add ecx, 0x15
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69f9de: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 69f9e1: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69f9e3: cmp eax, ecx
        if (!R.cL) { pc = 0x69f9f9; continue; } // 69f9e5: jge 0x69f9f9
        pc = 0x69f9e7; continue;
      case 0x69f9e7:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69f9e7: mov edx, dword ptr [esi + 0x39]
        R.sub(R.m.u16(((R.edx + 0x80) | 0) >>> 0), 0x1482, 16); // 69f9ea: cmp word ptr [edx + 0x80], 0x1482
        if (!R.cLE) { pc = 0x69fc55; continue; } // 69f9f3: jg 0x69fc55
        pc = 0x69f9f9; continue;
      case 0x69f9f9:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 69f9f9: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f9fc: test eax, eax
        if (R.zf) { pc = 0x69fa0a; continue; } // 69f9fe: je 0x69fa0a
        pc = 0x69fa00; continue;
      case 0x69fa00:
        R.sub(R.m.u8(((R.esi + 0x28) | 0) >>> 0), 0x5, 8); // 69fa00: cmp byte ptr [esi + 0x28], 5
        if (R.zf) { pc = 0x69fc55; continue; } // 69fa04: je 0x69fc55
        pc = 0x69fa0a; continue;
      case 0x69fa0a:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69fa0a: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fa0d: test eax, eax
        if (R.zf) { pc = 0x69fa19; continue; } // 69fa0f: je 0x69fa19
        pc = 0x69fa11; continue;
      case 0x69fa11:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0x128e, 16); // 69fa11: cmp word ptr [eax + 0xa], 0x128e
        if (R.cLE) { pc = 0x69fa28; continue; } // 69fa17: jle 0x69fa28
        pc = 0x69fa19; continue;
      case 0x69fa19:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x8ca, 16); // 69fa19: cmp word ptr [ebp + 0x80], 0x8ca
        if (R.cL) { pc = 0x69fc55; continue; } // 69fa22: jl 0x69fc55
        pc = 0x69fa28; continue;
      case 0x69fa28:
        R.sub(R.m.u8(((R.esi + 0x22) | 0) >>> 0), 0x4b, 8); // 69fa28: cmp byte ptr [esi + 0x22], 0x4b
        if (R.cBE) { pc = 0x69fa3d; continue; } // 69fa2c: jbe 0x69fa3d
        pc = 0x69fa2e; continue;
      case 0x69fa2e:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0xcb2, 16); // 69fa2e: cmp word ptr [ebp + 0x80], 0xcb2
        if (R.cL) { pc = 0x69fc55; continue; } // 69fa37: jl 0x69fc55
        pc = 0x69fa3d; continue;
      case 0x69fa3d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69fa3d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fa40: test eax, eax
        if (!R.zf) { pc = 0x69fa58; continue; } // 69fa42: jne 0x69fa58
        pc = 0x69fa44; continue;
      case 0x69fa44:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 69fa44: mov ecx, dword ptr [0xb7434c]
        R.push((R.esi >>> 0)); // 69fa4a: push esi
        R.call(0x7ae350, { n: 1, thisEcx: true, calleeClean: true }); // 69fa4b: call 0x7ae350
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69fa50: test al, al
        if (!R.zf) { pc = 0x69fc55; continue; } // 69fa52: jne 0x69fc55
        pc = 0x69fa58; continue;
      case 0x69fa58:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x9c4, 16); // 69fa58: cmp word ptr [ebp + 0x80], 0x9c4
        if (!R.cL) { pc = 0x69fa8e; continue; } // 69fa61: jge 0x69fa8e
        pc = 0x69fa63; continue;
      case 0x69fa63:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 69fa63: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69fa66: mov ecx, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69fa69: cmp eax, ecx
        if (!R.zf) { pc = 0x69fa8e; continue; } // 69fa6b: jne 0x69fa8e
        pc = 0x69fa6d; continue;
      case 0x69fa6d:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69fa6d: mov ecx, dword ptr [esi + 0x69]
        R.sub(R.m.u16(((R.ecx + 0x8) | 0) >>> 0), 0x5dc, 16); // 69fa70: cmp word ptr [ecx + 8], 0x5dc
        if (!R.cL) { pc = 0x69fa8e; continue; } // 69fa76: jge 0x69fa8e
        pc = 0x69fa78; continue;
      case 0x69fa78:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fa78: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fa7b: test eax, eax
        if (!R.zf) { pc = 0x69fa8e; continue; } // 69fa7d: jne 0x69fa8e
        pc = 0x69fa7f; continue;
      case 0x69fa7f:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 69fa7f: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fa82: test eax, eax
        if (!R.zf) { pc = 0x69fa8e; continue; } // 69fa84: jne 0x69fa8e
        pc = 0x69fa86; continue;
      case 0x69fa86:
        R.edi = (R.pop()) | 0; // 69fa86: pop edi
        R.esi = (R.pop()) | 0; // 69fa87: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fa88: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fa8a: pop ebp
        return R.ret(4); // 69fa8b: ret 0x10
      case 0x69fa8e:
        R.push((R.ebp >>> 0)); // 69fa8e: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69fa8f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69fa94: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fa97: test eax, eax
        if (R.zf) { pc = 0x69fb14; continue; } // 69fa99: je 0x69fb14
        pc = 0x69fa9b; continue;
      case 0x69fa9b:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 69fa9b: mov edx, dword ptr [esi + 0x1a]
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69fa9e: mov eax, dword ptr [ebp + 0x53]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69faa1: cmp edx, eax
        if (!R.zf) { pc = 0x69fb14; continue; } // 69faa3: jne 0x69fb14
        pc = 0x69faa5; continue;
      case 0x69faa5:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69faa5: mov eax, dword ptr [esi + 0x69]
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0x1a5e, 16); // 69faa8: cmp word ptr [eax + 0xa], 0x1a5e
        if (!R.cL) { pc = 0x69fab8; continue; } // 69faae: jge 0x69fab8
        pc = 0x69fab0; continue;
      case 0x69fab0:
        R.edi = (R.pop()) | 0; // 69fab0: pop edi
        R.esi = (R.pop()) | 0; // 69fab1: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fab2: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fab4: pop ebp
        return R.ret(4); // 69fab5: ret 0x10
      case 0x69fab8:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fab8: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fabb: test eax, eax
        if (!R.zf) { pc = 0x69fac7; continue; } // 69fabd: jne 0x69fac7
        pc = 0x69fabf; continue;
      case 0x69fabf:
        R.edi = (R.pop()) | 0; // 69fabf: pop edi
        R.esi = (R.pop()) | 0; // 69fac0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fac1: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fac3: pop ebp
        return R.ret(4); // 69fac4: ret 0x10
      case 0x69fac7:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 69fac7: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 69faca: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 69facd: push ecx
        R.push((R.edx >>> 0)); // 69face: push edx
        R.ecx = (0xae2c90) | 0; // 69facf: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69fad4: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 69fad9: movsx ecx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x15, 32)) | 0; // 69fadd: add ecx, 0x15
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69fae0: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 69fae3: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69fae5: cmp eax, ecx
        if (R.cLE) { pc = 0x69fb14; continue; } // 69fae7: jle 0x69fb14
        pc = 0x69fae9; continue;
      case 0x69fae9:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fae9: mov edx, dword ptr [esi + 0x39]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69faec: mov ax, word ptr [edx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 69faf3: cmp ax, 0x1e46
        if (!R.cL) { pc = 0x69fb14; continue; } // 69faf7: jge 0x69fb14
        pc = 0x69faf9; continue;
      case 0x69faf9:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69faf9: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fb00: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 69fb03: add eax, 0x2ee
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69fb08: cmp eax, ecx
        if (!R.cL) { pc = 0x69fb14; continue; } // 69fb0a: jge 0x69fb14
        pc = 0x69fb0c; continue;
      case 0x69fb0c:
        R.edi = (R.pop()) | 0; // 69fb0c: pop edi
        R.esi = (R.pop()) | 0; // 69fb0d: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fb0e: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fb10: pop ebp
        return R.ret(4); // 69fb11: ret 0x10
      case 0x69fb14:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69fb14: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 69fb1b: cmp ax, 0x1e46
        if (R.cLE) { pc = 0x69fc2a; continue; } // 69fb1f: jle 0x69fc2a
        pc = 0x69fb25; continue;
      case 0x69fb25:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69fb25: mov ecx, dword ptr [ebp + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69fb28: test ecx, ecx
        if (R.zf) { pc = 0x69fb49; continue; } // 69fb2a: je 0x69fb49
        pc = 0x69fb2c; continue;
      case 0x69fb2c:
        R.edx = (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 69fb2c: movsx edx, byte ptr [ecx + 0x85]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fb33: movsx eax, ax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 69fb36: imul edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 69fb39: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fb3d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 69fb41: fmul qword ptr [0x967888]
        pc = 0x69fb5a; continue; // 69fb47: jmp 0x69fb5a
      case 0x69fb49:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fb49: movsx ecx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 69fb4c: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fb50: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.65; // 69fb54: fmul qword ptr [0x96a5d0]
        pc = 0x69fb5a; continue;
      case 0x69fb5a:
        R.ftol(); // 69fb5a: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 69fb5f: mov edi, eax
        R.sub(((R.edi >>> 0) & 0xffff), 0x203a, 16); // 69fb61: cmp di, 0x203a
        if (R.cLE) { pc = 0x69fb8b; continue; } // 69fb66: jle 0x69fb8b
        pc = 0x69fb68; continue;
      case 0x69fb68:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fb68: movsx edx, di
        R.edx = (R.sub((R.edx >>> 0), 0x203a, 32)) | 0; // 69fb6b: sub edx, 0x203a
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 69fb71: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fb75: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -1.1; // 69fb79: fmul qword ptr [0x96d278]
        R.ftol(); // 69fb7f: call 0x945640
        R.edi = (0x203a) | 0; // 69fb84: mov edi, 0x203a
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 69fb89: sub edi, eax
        pc = 0x69fb8b; continue;
      case 0x69fb8b:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69fb8b: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69fb8e: test eax, eax
        if (R.zf) { pc = 0x69fc2a; continue; } // 69fb90: je 0x69fc2a
        pc = 0x69fb96; continue;
      case 0x69fb96:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 69fb96: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69fb99: test ecx, ecx
        if (R.zf) { pc = 0x69fbbe; continue; } // 69fb9b: je 0x69fbbe
        pc = 0x69fb9d; continue;
      case 0x69fb9d:
        R.ecx = (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 69fb9d: movsx ecx, byte ptr [ecx + 0x85]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69fba4: movsx edx, word ptr [eax + 0x80]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 69fbab: imul ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 69fbae: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fbb2: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 69fbb6: fmul qword ptr [0x967888]
        pc = 0x69fbd3; continue; // 69fbbc: jmp 0x69fbd3
      case 0x69fbbe:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69fbbe: movsx eax, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69fbc5: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fbc9: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.65; // 69fbcd: fmul qword ptr [0x96a5d0]
        pc = 0x69fbd3; continue;
      case 0x69fbd3:
        R.ftol(); // 69fbd3: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0x203a, 16); // 69fbd8: cmp ax, 0x203a
        if (R.cLE) { pc = 0x69fc03; continue; } // 69fbdc: jle 0x69fc03
        pc = 0x69fbde; continue;
      case 0x69fbde:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fbde: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x203a, 32)) | 0; // 69fbe1: sub ecx, 0x203a
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 69fbe7: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 69fbeb: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -1.1; // 69fbef: fmul qword ptr [0x96d278]
        R.ftol(); // 69fbf5: call 0x945640
        R.edx = (0x203a) | 0; // 69fbfa: mov edx, 0x203a
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69fbff: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 69fc01: mov eax, edx
        pc = 0x69fc03; continue;
      case 0x69fc03:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 69fc03: movsx cx, byte ptr [esi + 0x59]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fc08: movsx eax, ax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69fc0b: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69fc0e: lea ecx, [ecx + ecx*4]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fc11: movsx edx, cx
        R.ecx = (((R.edx + R.eax + 0xfa) | 0)) | 0; // 69fc14: lea ecx, [edx + eax + 0xfa]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69fc1b: movsx edx, di
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69fc1e: cmp edx, ecx
        if (R.cLE) { pc = 0x69fc2a; continue; } // 69fc20: jle 0x69fc2a
        pc = 0x69fc22; continue;
      case 0x69fc22:
        R.edi = (R.pop()) | 0; // 69fc22: pop edi
        R.esi = (R.pop()) | 0; // 69fc23: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fc24: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fc26: pop ebp
        return R.ret(4); // 69fc27: ret 0x10
      case 0x69fc2a:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 69fc2a: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 69fc2f: push 0
        R.push(0x5); // 69fc31: push 5
        R.push(0x0); // 69fc33: push 0
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 69fc35: mov ecx, dword ptr [eax + 0x856]
        R.push((R.ebp >>> 0)); // 69fc3b: push ebp
        R.push((R.esi >>> 0)); // 69fc3c: push esi
        R.call(0x844780, { n: 5, thisEcx: true, calleeClean: true, float: true }); // 69fc3d: call 0x844780
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 69fc42: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69fc46: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69fc48: test ah, 1
        if (!R.zf) { pc = 0x69fc55; continue; } // 69fc4b: jne 0x69fc55
        pc = 0x69fc4d; continue;
      case 0x69fc4d:
        R.edi = (R.pop()) | 0; // 69fc4d: pop edi
        R.esi = (R.pop()) | 0; // 69fc4e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69fc4f: mov al, 1
        R.ebp = (R.pop()) | 0; // 69fc51: pop ebp
        return R.ret(4); // 69fc52: ret 0x10
      case 0x69fc55:
        R.edi = (R.pop()) | 0; // 69fc55: pop edi
        R.esi = (R.pop()) | 0; // 69fc56: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 69fc57: xor al, al
        R.ebp = (R.pop()) | 0; // 69fc59: pop ebp
        return R.ret(4); // 69fc5a: ret 0x10
      default: throw new Error(`f_69f810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
