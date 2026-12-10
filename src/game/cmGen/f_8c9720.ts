// 0x8c9720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4196a0=1tc, 4ca1c0=3tc, 4cc9e0=2tc, 4cf5a0=1tc, 4cf5f0=2tc, 4cf6d0=1tc, 4cf720=2tc, 4d07e0=1tc, 4d0bd0=1tc, 4d0c60=5c, 53b620=1, 53bd10=6, 53c190=5, 540980=2, 540a50=3, 542740=1, 5444a0=2, 547a10=4, 54a110=0t, 556270=3tc, 5567d0=1tc, 5998e0=1tc, 5a0590=1tc, 600a50=5, 69b790=4tc, 6e6340=6, 758200=4tc, 795660=2tc, 7c1e30=4tcf, 7c5fe0=6tc, 7c6830=4tc, 7f7270=1tc, 7f7490=2tc, 7f7a20=2tc, 7f8ee0=2tc, 842080=2tc, 842b00=2tc, 842c00=2tc, 843e10=4tc, 85a760=2c, 85a850=3c, 85add0=2c, 85e410=0t, 85fc50=7tc, 896c60=4tc, 8b2880=2tc, 8c7e20=2tc, 8cb6d0=2c, 8cb810=1tc, 8e7a70=4tc, 90d860=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c9720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c9720;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c9720:
        R.push(0xffffffff); // 8c9720: push -1
        R.push(0x963e5b); // 8c9722: push 0x963e5b
        R.eax = (0) | 0; // 8c9727: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c972d: push eax
        /* fs */ // 8c972e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc4, 32)) | 0; // 8c9735: sub esp, 0xc4
        R.push((R.ebx >>> 0)); // 8c973b: push ebx
        R.push((R.ebp >>> 0)); // 8c973c: push ebp
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8c973d: mov dword ptr [esp + 0xc], ecx
        R.push((R.esi >>> 0)); // 8c9741: push esi
        R.push((R.edi >>> 0)); // 8c9742: push edi
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 8c9743: lea ecx, [esp + 0x64]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8c9747: call 0x85e410
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c974c: xor ebx, ebx
        R.ecx = (((R.esp + 0xb5) | 0)) | 0; // 8c974e: lea ecx, [esp + 0xb5]
        R.m.w32(((R.esp + 0xdc) | 0) >>> 0, (R.ebx >>> 0)); // 8c9755: mov dword ptr [esp + 0xdc], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c975c: call 0x54a110
        R.ecx = (R.m.u32(((0xb7433c) | 0) >>> 0)) | 0; // 8c9761: mov ecx, dword ptr [0xb7433c]
        R.ebp = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8c9767: mov ebp, dword ptr [esp + 0xe8]
        R.esi = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 8c976e: mov esi, dword ptr [esp + 0xe4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8c9775: cmp ecx, ebx
        R.m.w32(((R.esp + 0xdc) | 0) >>> 0, 0x1); // 8c9777: mov dword ptr [esp + 0xdc], 1
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c9782: mov byte ptr [esp + 0x2c], bl
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 8c9786: mov dword ptr [esp + 0x30], ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 8c978a: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c978e: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x8c97a9; continue; } // 8c9792: je 0x8c97a9
        pc = 0x8c9794; continue;
      case 0x8c9794:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 8c9794: cmp ebp, ebx
        if (R.zf) { pc = 0x8c97a9; continue; } // 8c9796: je 0x8c97a9
        pc = 0x8c9798; continue;
      case 0x8c9798:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 8c9798: mov eax, dword ptr [ebp + 0xcf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c979e: cmp eax, ebx
        if (R.zf) { pc = 0x8c97a9; continue; } // 8c97a0: je 0x8c97a9
        pc = 0x8c97a2; continue;
      case 0x8c97a2:
        R.push((R.esi >>> 0)); // 8c97a2: push esi
        R.push((R.eax >>> 0)); // 8c97a3: push eax
        R.call(0x795660, { n: 2, thisEcx: true, calleeClean: true }); // 8c97a4: call 0x795660
        pc = 0x8c97a9; continue;
      case 0x8c97a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c97a9: mov al, byte ptr [esi + 0x3d]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c97ac: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c97b2: push esi
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c97b3: mov byte ptr [esp + 0x38], al
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c97b7: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c97bc: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c97be: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c97dd; continue; } // 8c97c3: je 0x8c97dd
        pc = 0x8c97c5; continue;
      case 0x8c97c5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c97c5: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c97c8: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c97ce: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c97d1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c97d4: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c97d6: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c97d8: lea eax, [edx + ecx*4]
        pc = 0x8c97df; continue; // 8c97db: jmp 0x8c97df
      case 0x8c97dd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c97dd: xor eax, eax
        pc = 0x8c97df; continue;
      case 0x8c97df:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c97df: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c97e5: push eax
        R.push((R.esi >>> 0)); // 8c97e6: push esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8c97e7: mov dword ptr [esp + 0x2c], eax
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 8c97eb: mov byte ptr [esp + 0x40], 0
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c97f0: call 0x4cf5f0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c97f5: cmp eax, ebx
        if (R.zf) { pc = 0x8c980b; continue; } // 8c97f7: je 0x8c980b
        pc = 0x8c97f9; continue;
      case 0x8c97f9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c97f9: mov cl, byte ptr [eax + 0x3d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c97fc: test cl, cl
        if (R.cLE) { pc = 0x8c980b; continue; } // 8c97fe: jle 0x8c980b
        pc = 0x8c9800; continue;
      case 0x8c9800:
        R.sub(R.m.u8(((R.eax + 0x3e) | 0) >>> 0), 0x5, 8); // 8c9800: cmp byte ptr [eax + 0x3e], 5
        if (!R.cL) { pc = 0x8c980b; continue; } // 8c9804: jge 0x8c980b
        pc = 0x8c9806; continue;
      case 0x8c9806:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 8c9806: mov byte ptr [esp + 0x38], 1
        pc = 0x8c980b; continue;
      case 0x8c980b:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c980b: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c980e: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8c9810: push eax
        R.push((R.ecx >>> 0)); // 8c9811: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9812: mov ecx, dword ptr [0xae1050]
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c9818: call 0x4cc9e0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c981d: cmp eax, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c981f: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x8c9856; continue; } // 8c9823: jne 0x8c9856
        pc = 0x8c9825; continue;
      case 0x8c9825:
        R.push((R.ebx >>> 0)); // 8c9825: push ebx
        R.push((R.ebx >>> 0)); // 8c9826: push ebx
        R.push(0xb); // 8c9827: push 0xb
        R.push(0xffffffff); // 8c9829: push -1
        R.push(0xffffffff); // 8c982b: push -1
        R.push((R.ebp >>> 0)); // 8c982d: push ebp
        R.push((R.esi >>> 0)); // 8c982e: push esi
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 8c982f: lea ecx, [esp + 0x80]
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 8c9836: call 0x85fc50
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 8c983b: lea edx, [esp + 0x64]
        R.m.w8(((R.esp + 0xc5) | 0) >>> 0, 0xb); // 8c983f: mov byte ptr [esp + 0xc5], 0xb
        R.m.w32(((R.esp + 0xc7) | 0) >>> 0, 0xffffffff); // 8c9847: mov dword ptr [esp + 0xc7], 0xffffffff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8c9852: mov dword ptr [esp + 0x28], edx
        pc = 0x8c9856; continue;
      case 0x8c9856:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9856: mov al, byte ptr [esi + 0x28]
        R.edi = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 8c9859: mov edi, dword ptr [esp + 0xec]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c9860: cmp al, 5
        if (!R.zf) { pc = 0x8c9881; continue; } // 8c9862: jne 0x8c9881
        pc = 0x8c9864; continue;
      case 0x8c9864:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8c9864: mov eax, dword ptr [esi + 0x24]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c9867: cmp eax, ebx
        if (R.zf) { pc = 0x8c9881; continue; } // 8c9869: je 0x8c9881
        pc = 0x8c986b; continue;
      case 0x8c986b:
        R.sub(R.m.u8(((R.edi + 0x11) | 0) >>> 0), 0x9, 8); // 8c986b: cmp byte ptr [edi + 0x11], 9
        if (R.zf) { pc = 0x8c9881; continue; } // 8c986f: je 0x8c9881
        pc = 0x8c9871; continue;
      case 0x8c9871:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c9871: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebx >>> 0)); // 8c9877: push ebx
        R.push((R.ebx >>> 0)); // 8c9878: push ebx
        R.push(0x4); // 8c9879: push 4
        R.push((R.eax >>> 0)); // 8c987b: push eax
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 8c987c: call 0x69b790
        pc = 0x8c9881; continue;
      case 0x8c9881:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9881: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c9884: cmp al, 5
        if (R.zf) { pc = 0x8c988c; continue; } // 8c9886: je 0x8c988c
        pc = 0x8c9888; continue;
      case 0x8c9888:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 8c9888: cmp al, 0xc
        if (!R.zf) { pc = 0x8c98a3; continue; } // 8c988a: jne 0x8c98a3
        pc = 0x8c988c; continue;
      case 0x8c988c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c988c: mov eax, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c988f: cmp eax, ebx
        if (R.zf) { pc = 0x8c98a3; continue; } // 8c9891: je 0x8c98a3
        pc = 0x8c9893; continue;
      case 0x8c9893:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c9893: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebx >>> 0)); // 8c9899: push ebx
        R.push((R.ebx >>> 0)); // 8c989a: push ebx
        R.push(0x4); // 8c989b: push 4
        R.push((R.eax >>> 0)); // 8c989d: push eax
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 8c989e: call 0x69b790
        pc = 0x8c98a3; continue;
      case 0x8c98a3:
        R.ecx = (((R.esp + 0x59) | 0)) | 0; // 8c98a3: lea ecx, [esp + 0x59]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c98a7: call 0x54a110
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c98ac: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c98af: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c98b5: push esi
        R.m.w8(((R.esp + 0xe0) | 0) >>> 0, 0x2); // 8c98b6: mov byte ptr [esp + 0xe0], 2
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 8c98be: mov dword ptr [esp + 0x50], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c98c2: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c98c7: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c98c9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c993e; continue; } // 8c98ce: je 0x8c993e
        pc = 0x8c98d0; continue;
      case 0x8c98d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c98d0: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c98d3: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c98d6: cmp cl, 5
        if (R.zf) { pc = 0x8c993e; continue; } // 8c98d9: je 0x8c993e
        pc = 0x8c98db; continue;
      case 0x8c98db:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c98db: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c98de: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c98e4: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c98e6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c98e9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c98ec: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c98ee: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c98f1: cmp eax, ebx
        if (R.zf) { pc = 0x8c993e; continue; } // 8c98f3: je 0x8c993e
        pc = 0x8c98f5; continue;
      case 0x8c98f5:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c98f5: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c98fb: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c98fc: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c9901: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9903: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9934; continue; } // 8c9908: je 0x8c9934
        pc = 0x8c990a; continue;
      case 0x8c990a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c990a: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c990d: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c9910: cmp dl, 5
        if (R.zf) { pc = 0x8c9934; continue; } // 8c9913: je 0x8c9934
        pc = 0x8c9915; continue;
      case 0x8c9915:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9915: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9918: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c991e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9921: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9924: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9926: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9928: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8c992b: mov eax, dword ptr [edx + ecx*4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 8c992e: mov dword ptr [esp + 0x50], eax
        pc = 0x8c9946; continue; // 8c9932: jmp 0x8c9946
      case 0x8c9934:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9934: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c9936: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 8c9938: mov dword ptr [esp + 0x50], eax
        pc = 0x8c9946; continue; // 8c993c: jmp 0x8c9946
      case 0x8c993e:
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0xffffffff); // 8c993e: mov dword ptr [esp + 0x50], 0xffffffff
        pc = 0x8c9946; continue;
      case 0x8c9946:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c9946: lea ecx, [esp + 0x18]
        R.push(0xae2c90); // 8c994a: push 0xae2c90
        R.push((R.ecx >>> 0)); // 8c994f: push ecx
        R.ecx = (((R.esp + 0x61) | 0)) | 0; // 8c9950: lea ecx, [esp + 0x61]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c9954: call 0x417c10
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9959: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c995b: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 8c995e: mov dword ptr [esp + 0x3c], edx
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c9962: mov edx, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8c9965: mov ecx, dword ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 8c9968: mov dword ptr [esp + 0x40], ecx
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8c996c: mov eax, dword ptr [edx + 0x33]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c996f: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 8c9972: mov dword ptr [esp + 0x44], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9976: mov al, byte ptr [edi + 0x2f]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8c9979: mov edx, dword ptr [ecx + 0x33]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c997c: test al, al
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8c997e: mov dword ptr [esp + 0x48], edx
        if (R.zf) { pc = 0x8c99a5; continue; } // 8c9982: je 0x8c99a5
        pc = 0x8c9984; continue;
      case 0x8c9984:
        R.sub(R.m.u32(((R.edi + 0x1b) | 0) >>> 0), (R.ebx >>> 0), 32); // 8c9984: cmp dword ptr [edi + 0x1b], ebx
        if (!R.zf) { pc = 0x8c99a5; continue; } // 8c9987: jne 0x8c99a5
        pc = 0x8c9989; continue;
      case 0x8c9989:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9989: mov al, byte ptr [edi + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c998c: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c998e: cmp al, 3
        if (R.zf) { pc = 0x8c9996; continue; } // 8c9990: je 0x8c9996
        pc = 0x8c9992; continue;
      case 0x8c9992:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c9992: cmp al, 4
        if (!R.zf) { pc = 0x8c99a5; continue; } // 8c9994: jne 0x8c99a5
        pc = 0x8c9996; continue;
      case 0x8c9996:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x4); // 8c9996: mov byte ptr [esp + 0x58], 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 8c999b: mov dword ptr [esp + 0x30], 1
        pc = 0x8c99af; continue; // 8c99a3: jmp 0x8c99af
      case 0x8c99a5:
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 8c99a5: cmp dword ptr [edi + 4], ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c99a8: setne al
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c99ab: mov byte ptr [esp + 0x58], al
        pc = 0x8c99af; continue;
      case 0x8c99af:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c99af: mov cl, byte ptr [edi + 0x11]
        R.push((R.ecx >>> 0)); // 8c99b2: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8c99b3: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c99b8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c99bb: test eax, eax
        if (!R.zf) { pc = 0x8c99c4; continue; } // 8c99bd: jne 0x8c99c4
        pc = 0x8c99bf; continue;
      case 0x8c99bf:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x5); // 8c99bf: mov byte ptr [esp + 0x58], 5
        pc = 0x8c99c4; continue;
      case 0x8c99c4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c99c4: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c99c6: mov eax, dword ptr [edi + 0xc]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c99c9: cmp edx, eax
        if (!R.zf) { pc = 0x8c99d6; continue; } // 8c99cb: jne 0x8c99d6
        pc = 0x8c99cd; continue;
      case 0x8c99cd:
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8c99cd: mov eax, dword ptr [edi + 0x1b]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 8c99d0: mov dword ptr [esp + 0x54], eax
        pc = 0x8c99da; continue; // 8c99d4: jmp 0x8c99da
      case 0x8c99d6:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 8c99d6: mov dword ptr [esp + 0x54], ebx
        pc = 0x8c99da; continue;
      case 0x8c99da:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 8c99da: mov eax, dword ptr [ebp + 0xbf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c99e0: cmp eax, ebx
        if (R.zf) { pc = 0x8c9a46; continue; } // 8c99e2: je 0x8c9a46
        pc = 0x8c99e4; continue;
      case 0x8c99e4:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8c99e4: mov edx, dword ptr [eax + 0x69]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 8c99e7: cmp edx, ebx
        if (R.zf) { pc = 0x8c9a46; continue; } // 8c99e9: je 0x8c9a46
        pc = 0x8c99eb; continue;
      case 0x8c99eb:
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8c99eb: mov ecx, dword ptr [edi + 0x1b]
        R.sub((R.ecx >>> 0), 0x2625a0, 32); // 8c99ee: cmp ecx, 0x2625a0
        if (R.cLE) { pc = 0x8c9a46; continue; } // 8c99f4: jle 0x8c9a46
        pc = 0x8c99f6; continue;
      case 0x8c99f6:
        R.edx = (((R.m.u8(((R.edx + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c99f6: movsx edx, byte ptr [edx + 0x20]
        R.eax = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c99fa: movsx eax, byte ptr [eax + 0x57]
        R.edx = (((R.edx + R.eax + 0x2ee) | 0)) | 0; // 8c99fe: lea edx, [edx + eax + 0x2ee]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9a05: movsx eax, word ptr [ebp + 0x80]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 8c9a0c: imul edx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8c9a0f: cmp edx, ecx
        if (!R.cL) { pc = 0x8c9a46; continue; } // 8c9a11: jge 0x8c9a46
        pc = 0x8c9a13; continue;
      case 0x8c9a13:
        R.push(0x1e); // 8c9a13: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c9a15: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 8c9a1a: mov ecx, dword ptr [ebp + 0xbf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c9a20: add esp, 4
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 8c9a23: mov edx, dword ptr [ecx + 0x69]
        R.ecx = (((R.m.u8(((R.edx + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c9a26: movsx ecx, byte ptr [edx + 0x16]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c9a2a: cmp ecx, eax
        if (R.cLE) { pc = 0x8c9a46; continue; } // 8c9a2c: jle 0x8c9a46
        pc = 0x8c9a2e; continue;
      case 0x8c9a2e:
        R.push(0x2); // 8c9a2e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c9a30: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 8c9a35: mov edx, dword ptr [ebp + 0xbf]
        R.push((R.eax >>> 0)); // 8c9a3b: push eax
        R.push((R.esi >>> 0)); // 8c9a3c: push esi
        R.push((R.edx >>> 0)); // 8c9a3d: push edx
        R.call(0x547a10, { n: 4, thisEcx: false, calleeClean: false }); // 8c9a3e: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c9a43: add esp, 0x10
        pc = 0x8c9a46; continue;
      case 0x8c9a46:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c9a46: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 8c9a4a: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 8c9a4e: push eax
        R.call(0x8cb810, { n: 1, thisEcx: true, calleeClean: true }); // 8c9a4f: call 0x8cb810
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c9a54: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c9a58: mov eax, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 8c9a5b: push ebx
        R.push((R.ebx >>> 0)); // 8c9a5c: push ebx
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 8c9a5d: mov edx, dword ptr [ecx + 0x856]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9a63: lea edi, [eax + eax*8]
        R.push(0x1); // 8c9a66: push 1
        R.push((R.ebx >>> 0)); // 8c9a68: push ebx
        R.eax = (R.m.u32(((R.edx + 0xdc) | 0) >>> 0)) | 0; // 8c9a69: mov eax, dword ptr [edx + 0xdc]
        R.push((R.ebp >>> 0)); // 8c9a6f: push ebp
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9a70: add edi, eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c9a72: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c9a77: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9a7a: test eax, eax
        if (!R.zf) { pc = 0x8c9aa8; continue; } // 8c9a7c: jne 0x8c9aa8
        pc = 0x8c9a7e; continue;
      case 0x8c9a7e:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c9a7e: cmp edi, ebx
        if (R.zf) { pc = 0x8c9aa8; continue; } // 8c9a80: je 0x8c9aa8
        pc = 0x8c9a82; continue;
      case 0x8c9a82:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c9a82: mov edx, dword ptr [edi]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9a84: mov ebx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c9a86: xor cl, cl
        pc = 0x8c9a88; continue;
      case 0x8c9a88:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c9a88: movsx eax, cl
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9a8b: lea edi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c9a8e: add eax, edx
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 8c9a90: lea edi, [eax + edi*4]
        R.sub(R.m.u32(((R.edi + 0xf) | 0) >>> 0), (R.ebx >>> 0), 32); // 8c9a93: cmp dword ptr [edi + 0xf], ebx
        if (!R.zf) { pc = 0x8c9aa1; continue; } // 8c9a96: jne 0x8c9aa1
        pc = 0x8c9a98; continue;
      case 0x8c9a98:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xb, 8); // 8c9a98: cmp byte ptr [edi], 0xb
        if (R.zf) { pc = 0x8c9b3a; continue; } // 8c9a9b: je 0x8c9b3a
        pc = 0x8c9aa1; continue;
      case 0x8c9aa1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c9aa1: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 8c9aa3: cmp cl, 0x19
        if (R.cL) { pc = 0x8c9a88; continue; } // 8c9aa6: jl 0x8c9a88
        pc = 0x8c9aa8; continue;
      case 0x8c9aa8:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c9aa8: mov ebx, dword ptr [esp + 0x14]
        pc = 0x8c9aac; continue;
      case 0x8c9aac:
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c9aac: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.ebp >>> 0)); // 8c9ab2: push ebp
        R.push((R.esi >>> 0)); // 8c9ab3: push esi
        R.call(0x842080, { n: 2, thisEcx: true, calleeClean: true }); // 8c9ab4: call 0x842080
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c9ab9: test al, al
        if (R.zf) { pc = 0x8c9adb; continue; } // 8c9abb: je 0x8c9adb
        pc = 0x8c9abd; continue;
      case 0x8c9abd:
        R.eax = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 8c9abd: mov eax, dword ptr [esp + 0xec]
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0xb, 8); // 8c9ac4: cmp byte ptr [eax + 0x11], 0xb
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c9ac8: setne cl
        R.push((R.ecx >>> 0)); // 8c9acb: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c9acc: mov ecx, dword ptr [ebx + 0x856]
        R.push(0x2); // 8c9ad2: push 2
        R.push((R.ebp >>> 0)); // 8c9ad4: push ebp
        R.push((R.esi >>> 0)); // 8c9ad5: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c9ad6: call 0x843e10
        pc = 0x8c9adb; continue;
      case 0x8c9adb:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9adb: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9ade: test eax, eax
        if (R.zf) { pc = 0x8c9af7; continue; } // 8c9ae0: je 0x8c9af7
        pc = 0x8c9ae2; continue;
      case 0x8c9ae2:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c9ae2: cmp eax, ebp
        if (R.zf) { pc = 0x8c9af7; continue; } // 8c9ae4: je 0x8c9af7
        pc = 0x8c9ae6; continue;
      case 0x8c9ae6:
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c9ae6: mov ecx, dword ptr [ebx + 0x856]
        R.push(0x2); // 8c9aec: push 2
        R.push(0x4); // 8c9aee: push 4
        R.push((R.eax >>> 0)); // 8c9af0: push eax
        R.push((R.esi >>> 0)); // 8c9af1: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c9af2: call 0x843e10
        pc = 0x8c9af7; continue;
      case 0x8c9af7:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9af7: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9afd: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9afe: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9b03: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9b05: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9c33; continue; } // 8c9b0a: je 0x8c9c33
        pc = 0x8c9b10; continue;
      case 0x8c9b10:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9b10: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c9b13: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c9b16: cmp dl, 5
        if (R.zf) { pc = 0x8c9c33; continue; } // 8c9b19: je 0x8c9c33
        pc = 0x8c9b1f; continue;
      case 0x8c9b1f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9b1f: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9b22: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9b28: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9b2b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9b2e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9b30: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9b32: lea eax, [edx + ecx*4]
        pc = 0x8c9c35; continue; // 8c9b35: jmp 0x8c9c35
      case 0x8c9b3a:
        R.push(0x0); // 8c9b3a: push 0
        R.push(0xffffffff); // 8c9b3c: push -1
        R.push((R.ebp >>> 0)); // 8c9b3e: push ebp
        R.push(0x5e82); // 8c9b3f: push 0x5e82
        R.push(0xffffffff); // 8c9b44: push -1
        R.push((R.esi >>> 0)); // 8c9b46: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 8c9b47: call 0x6e6340
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8c9b4c: mov dword ptr [esp + 0x30], eax
        R.eax = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 8c9b50: mov eax, dword ptr [edi + 0x13]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8c9b53: add esp, 0x18
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8c9b56: cmp eax, -1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 8c9b59: mov dword ptr [esp + 0x20], 1
        if (R.cLE) { pc = 0x8c9aa8; continue; } // 8c9b61: jle 0x8c9aa8
        pc = 0x8c9b67; continue;
      case 0x8c9b67:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9b67: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c9b6a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9b6d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9b70: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9b75: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c9b78: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9b79: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9b7f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9b84: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9b86: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9bb0; continue; } // 8c9b8b: je 0x8c9bb0
        pc = 0x8c9b8d; continue;
      case 0x8c9b8d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9b8d: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c9b90: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c9b93: cmp dl, 5
        if (R.zf) { pc = 0x8c9bb0; continue; } // 8c9b96: je 0x8c9bb0
        pc = 0x8c9b98; continue;
      case 0x8c9b98:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9b98: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9b9b: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9ba1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9ba4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9ba7: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9ba9: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9bab: lea eax, [edx + ecx*4]
        pc = 0x8c9bb2; continue; // 8c9bae: jmp 0x8c9bb2
      case 0x8c9bb0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9bb0: xor eax, eax
        pc = 0x8c9bb2; continue;
      case 0x8c9bb2:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c9bb2: cmp eax, ebp
        if (!R.zf) { pc = 0x8c9aa8; continue; } // 8c9bb4: jne 0x8c9aa8
        pc = 0x8c9bba; continue;
      case 0x8c9bba:
        R.eax = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 8c9bba: mov eax, dword ptr [edi + 0x13]
        R.push((R.ebp >>> 0)); // 8c9bbd: push ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9bbe: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c9bc1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9bc4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9bc7: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9bcc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c9bcf: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9bd0: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c9bd6: call 0x4cf5f0
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8c9bdb: movsx cx, byte ptr [eax + 0x3d]
        R.ecx = (R.sub((R.ecx >>> 0), 0x32, 32)) | 0; // 8c9be0: sub ecx, 0x32
        R.sub(((R.ecx >>> 0) & 0xffff), 0xff9c, 16); // 8c9be3: cmp cx, -0x64
        if (!R.cL) { pc = 0x8c9c1d; continue; } // 8c9be7: jge 0x8c9c1d
        pc = 0x8c9be9; continue;
      case 0x8c9be9:
        R.ecx = (0xffffff9c) | 0; // 8c9be9: mov ecx, 0xffffff9c
        pc = 0x8c9bee; continue;
      case 0x8c9bee:
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c9bee: mov byte ptr [eax + 0x3d], cl
        pc = 0x8c9bf1; continue;
      case 0x8c9bf1:
        R.edi = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 8c9bf1: mov edi, dword ptr [edi + 0x13]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9bf4: mov ecx, dword ptr [0xae23bc]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c9bfa: mov ebx, dword ptr [esp + 0x14]
        R.push(0x0); // 8c9bfe: push 0
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 8c9c00: lea edx, [edi + edi*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 8c9c03: lea eax, [edi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9c06: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c9c09: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c9c0c: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c9c12: push edx
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 8c9c13: call 0x842c00
        pc = 0x8c9aac; continue; // 8c9c18: jmp 0x8c9aac
      case 0x8c9c1d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 8c9c1d: cmp cl, 0x64
        if (R.cLE) { pc = 0x8c9c28; continue; } // 8c9c20: jle 0x8c9c28
        pc = 0x8c9c22; continue;
      case 0x8c9c22:
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, 0x64); // 8c9c22: mov byte ptr [eax + 0x3d], 0x64
        pc = 0x8c9bf1; continue; // 8c9c26: jmp 0x8c9bf1
      case 0x8c9c28:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9c, 8); // 8c9c28: cmp cl, 0x9c
        if (!R.cL) { pc = 0x8c9bee; continue; } // 8c9c2b: jge 0x8c9bee
        pc = 0x8c9c2d; continue;
      case 0x8c9c2d:
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, 0x9c); // 8c9c2d: mov byte ptr [eax + 0x3d], 0x9c
        pc = 0x8c9bf1; continue; // 8c9c31: jmp 0x8c9bf1
      case 0x8c9c33:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9c33: xor eax, eax
        pc = 0x8c9c35; continue;
      case 0x8c9c35:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.eax >>> 0), 32); // 8c9c35: cmp dword ptr [esi + 0x39], eax
        if (R.zf) { pc = 0x8c9cd7; continue; } // 8c9c38: je 0x8c9cd7
        pc = 0x8c9c3e; continue;
      case 0x8c9c3e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9c3e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9c44: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9c45: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9c4a: test eax, eax
        if (R.zf) { pc = 0x8c9cd7; continue; } // 8c9c4c: je 0x8c9cd7
        pc = 0x8c9c52; continue;
      case 0x8c9c52:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9c52: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9c58: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9c59: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9c5e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9c60: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9cd7; continue; } // 8c9c65: je 0x8c9cd7
        pc = 0x8c9c67; continue;
      case 0x8c9c67:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9c67: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c9c6a: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c9c6d: cmp cl, 5
        if (R.zf) { pc = 0x8c9cd7; continue; } // 8c9c70: je 0x8c9cd7
        pc = 0x8c9c72; continue;
      case 0x8c9c72:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9c72: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9c75: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9c7b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9c7d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c9c80: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9c83: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c9c85: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9c88: test eax, eax
        if (R.zf) { pc = 0x8c9cd7; continue; } // 8c9c8a: je 0x8c9cd7
        pc = 0x8c9c8c; continue;
      case 0x8c9c8c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9c8c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9c92: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9c93: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9c98: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9c9a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9cc4; continue; } // 8c9c9f: je 0x8c9cc4
        pc = 0x8c9ca1; continue;
      case 0x8c9ca1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9ca1: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c9ca4: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c9ca7: cmp dl, 5
        if (R.zf) { pc = 0x8c9cc4; continue; } // 8c9caa: je 0x8c9cc4
        pc = 0x8c9cac; continue;
      case 0x8c9cac:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9cac: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9caf: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9cb5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9cb8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9cbb: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9cbd: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9cbf: lea eax, [edx + ecx*4]
        pc = 0x8c9cc6; continue; // 8c9cc2: jmp 0x8c9cc6
      case 0x8c9cc4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9cc4: xor eax, eax
        pc = 0x8c9cc6; continue;
      case 0x8c9cc6:
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c9cc6: mov ecx, dword ptr [ebx + 0x856]
        R.push(0x2); // 8c9ccc: push 2
        R.push(0x4); // 8c9cce: push 4
        R.push((R.eax >>> 0)); // 8c9cd0: push eax
        R.push((R.esi >>> 0)); // 8c9cd1: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c9cd2: call 0x843e10
        pc = 0x8c9cd7; continue;
      case 0x8c9cd7:
        R.push(0x0); // 8c9cd7: push 0
        R.push(0x0); // 8c9cd9: push 0
        R.push(0x1); // 8c9cdb: push 1
        R.push(0x1); // 8c9cdd: push 1
        R.push((R.ebp >>> 0)); // 8c9cdf: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c9ce0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c9ce5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9ce8: test eax, eax
        if (R.zf) { pc = 0x8c9d16; continue; } // 8c9cea: je 0x8c9d16
        pc = 0x8c9cec; continue;
      case 0x8c9cec:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 8c9cec: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8c9cf2: mov ecx, dword ptr [0xb74448]
        R.push((R.eax >>> 0)); // 8c9cf8: push eax
        R.push((R.esi >>> 0)); // 8c9cf9: push esi
        R.call(0x7f7490, { n: 2, thisEcx: true, calleeClean: true }); // 8c9cfa: call 0x7f7490
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9cff: test eax, eax
        if (R.zf) { pc = 0x8c9d16; continue; } // 8c9d01: je 0x8c9d16
        pc = 0x8c9d03; continue;
      case 0x8c9d03:
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 8c9d03: mov ecx, dword ptr [ebp + 0xcf]
        R.push((R.ecx >>> 0)); // 8c9d09: push ecx
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8c9d0a: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 8c9d10: push esi
        R.call(0x7f7a20, { n: 2, thisEcx: true, calleeClean: true }); // 8c9d11: call 0x7f7a20
        pc = 0x8c9d16; continue;
      case 0x8c9d16:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9d16: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c9d18: mov eax, dword ptr [ebx + 0x86e]
        R.push((R.esi >>> 0)); // 8c9d1e: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9d1f: mov cl, byte ptr [eax + edx*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8c9d22: lea eax, [eax + edx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8c9d25: and cl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c9d28: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9d2a: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9d30: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9d35: test eax, eax
        if (R.zf) { pc = 0x8c9eda; continue; } // 8c9d37: je 0x8c9eda
        pc = 0x8c9d3d; continue;
      case 0x8c9d3d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 8c9d3d: cmp ebp, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x8c9d96; continue; } // 8c9d40: je 0x8c9d96
        pc = 0x8c9d42; continue;
      case 0x8c9d42:
        R.push(0x1); // 8c9d42: push 1
        R.push(0x0); // 8c9d44: push 0
        R.push((R.ebp >>> 0)); // 8c9d46: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8c9d47: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9d4c: mov ecx, dword ptr [esi + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c9d4f: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c9d52: cmp eax, ecx
        if (R.zf) { pc = 0x8c9d96; continue; } // 8c9d54: je 0x8c9d96
        pc = 0x8c9d56; continue;
      case 0x8c9d56:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9d56: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9d5c: push esi
        R.call(0x4d07e0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9d5d: call 0x4d07e0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9d62: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9d68: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9d69: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9d6e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9d70: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9f5e; continue; } // 8c9d75: je 0x8c9f5e
        pc = 0x8c9d7b; continue;
      case 0x8c9d7b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9d7b: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9d7e: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9d84: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9d87: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9d8a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9d8c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9d8e: lea eax, [edx + ecx*4]
        pc = 0x8c9f60; continue; // 8c9d91: jmp 0x8c9f60
      case 0x8c9d96:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9d96: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9d9c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9d9d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9da2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9da4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9dc3; continue; } // 8c9da9: je 0x8c9dc3
        pc = 0x8c9dab; continue;
      case 0x8c9dab:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9dab: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9dae: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9db4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9db7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9dba: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9dbc: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9dbe: lea eax, [edx + ecx*4]
        pc = 0x8c9dc5; continue; // 8c9dc1: jmp 0x8c9dc5
      case 0x8c9dc3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9dc3: xor eax, eax
        pc = 0x8c9dc5; continue;
      case 0x8c9dc5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c9dc5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8c9dc7: mov ecx, dword ptr [esp + 0x54]
        R.push(0x0); // 8c9dcb: push 0
        R.push((R.eax >>> 0)); // 8c9dcd: push eax
        R.push(0x0); // 8c9dce: push 0
        R.push(0x0); // 8c9dd0: push 0
        R.push((R.ecx >>> 0)); // 8c9dd2: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8c9dd3: mov ecx, dword ptr [0xb74350]
        R.push((R.esi >>> 0)); // 8c9dd9: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 8c9dda: call 0x7c5fe0
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9ddf: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c9de2: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.edx >>> 0)); // 8c9de8: push edx
        R.push((R.esi >>> 0)); // 8c9de9: push esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 8c9dea: mov dword ptr [esp + 0x18], 1
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 8c9df2: call 0x85a760
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 8c9df7: mov ecx, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 8c9dfd: push esi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c9dfe: mov byte ptr [esp + 0x30], al
        R.call(0x5567d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9e02: call 0x5567d0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9e07: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9e0d: push esi
        R.call(0x4d0bd0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9e0e: call 0x4d0bd0
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9e13: mov eax, dword ptr [esi + 0x39]
        R.push(0x0); // 8c9e16: push 0
        R.push(0x1); // 8c9e18: push 1
        R.push(0x0); // 8c9e1a: push 0
        R.push((R.esi >>> 0)); // 8c9e1c: push esi
        R.push((R.eax >>> 0)); // 8c9e1d: push eax
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 8c9e1e: call 0x53c190
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9e23: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c9e29: add esp, 0x14
        R.push((R.esi >>> 0)); // 8c9e2c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9e2d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9e32: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9e34: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9e53; continue; } // 8c9e39: je 0x8c9e53
        pc = 0x8c9e3b; continue;
      case 0x8c9e3b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9e3b: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9e3e: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9e44: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9e47: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9e4a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9e4c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9e4e: lea eax, [edx + ecx*4]
        pc = 0x8c9e55; continue; // 8c9e51: jmp 0x8c9e55
      case 0x8c9e53:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9e53: xor eax, eax
        pc = 0x8c9e55; continue;
      case 0x8c9e55:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 8c9e55: mov dword ptr [esi + 0x39], eax
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9e58: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9e5e: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9e5f: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 8c9e64: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9e66: mov eax, dword ptr [esi + 0x39]
        R.push((R.eax >>> 0)); // 8c9e69: push eax
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 8c9e6a: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c9e6f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9e72: test eax, eax
        if (R.zf) { pc = 0x8c9e9c; continue; } // 8c9e74: je 0x8c9e9c
        pc = 0x8c9e76; continue;
      case 0x8c9e76:
        R.logic(R.m.u8(((R.edi + 0x35) | 0) >>> 0) & 0x40, 8); // 8c9e76: test byte ptr [edi + 0x35], 0x40
        if (!R.zf) { pc = 0x8c9e8c; continue; } // 8c9e7a: jne 0x8c9e8c
        pc = 0x8c9e7c; continue;
      case 0x8c9e7c:
        R.push(0x1); // 8c9e7c: push 1
        R.push((R.esi >>> 0)); // 8c9e7e: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 8c9e7f: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c9e84: add esp, 8
        pc = 0x8c9f6e; continue; // 8c9e87: jmp 0x8c9f6e
      case 0x8c9e8c:
        R.push(0x2); // 8c9e8c: push 2
        R.push((R.esi >>> 0)); // 8c9e8e: push esi
        pc = 0x8c9e8f; continue;
      case 0x8c9e8f:
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 8c9e8f: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c9e94: add esp, 8
        pc = 0x8c9f6e; continue; // 8c9e97: jmp 0x8c9f6e
      case 0x8c9e9c:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9e9c: mov ecx, dword ptr [esi + 0x39]
        R.push(0x1); // 8c9e9f: push 1
        R.push(0x0); // 8c9ea1: push 0
        R.push((R.ecx >>> 0)); // 8c9ea3: push ecx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8c9ea4: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c9ea9: add esp, 0xc
        R.edi = ((R.eax >>> 0)) | 0; // 8c9eac: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c9eae: test edi, edi
        R.push(0x1); // 8c9eb0: push 1
        R.push((R.esi >>> 0)); // 8c9eb2: push esi
        if (R.zf) { pc = 0x8c9e8f; continue; } // 8c9eb3: je 0x8c9e8f
        pc = 0x8c9eb5; continue;
      case 0x8c9eb5:
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 8c9eb5: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c9eba: add esp, 8
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 8c9ebd: lea eax, [edi + 0xd7]
        R.ecx = (0x32) | 0; // 8c9ec3: mov ecx, 0x32
        pc = 0x8c9ec8; continue;
      case 0x8c9ec8:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 8c9ec8: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x8c9ecf; continue; } // 8c9eca: jne 0x8c9ecf
        pc = 0x8c9ecc; continue;
      case 0x8c9ecc:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 8c9ecc: mov dword ptr [esi + 0x39], edi
        pc = 0x8c9ecf; continue;
      case 0x8c9ecf:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8c9ecf: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8c9ed2: dec ecx
        if (!R.zf) { pc = 0x8c9ec8; continue; } // 8c9ed3: jne 0x8c9ec8
        pc = 0x8c9ed5; continue;
      case 0x8c9ed5:
        pc = 0x8c9f6e; continue; // 8c9ed5: jmp 0x8c9f6e
      case 0x8c9eda:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9eda: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9ee0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9ee1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9ee6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9ee8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9f31; continue; } // 8c9eed: je 0x8c9f31
        pc = 0x8c9eef; continue;
      case 0x8c9eef:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9eef: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9ef2: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c9ef4: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c9ef7: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c9efa: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9efd: test eax, eax
        if (R.zf) { pc = 0x8c9f31; continue; } // 8c9eff: je 0x8c9f31
        pc = 0x8c9f01; continue;
      case 0x8c9f01:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9f01: mov eax, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c9f04: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 8c9f0a: push eax
        R.push((R.esi >>> 0)); // 8c9f0b: push esi
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 8c9f0c: call 0x85a760
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c9f11: mov ecx, dword ptr [esi + 0x39]
        R.push(0x0); // 8c9f14: push 0
        R.push(0x1); // 8c9f16: push 1
        R.push(0x0); // 8c9f18: push 0
        R.push((R.esi >>> 0)); // 8c9f1a: push esi
        R.push((R.ecx >>> 0)); // 8c9f1b: push ecx
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c9f1c: mov byte ptr [esp + 0x40], al
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 8c9f20: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c9f25: add esp, 0x14
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, 0x0); // 8c9f28: mov dword ptr [esi + 0x39], 0
        pc = 0x8c9f6e; continue; // 8c9f2f: jmp 0x8c9f6e
      case 0x8c9f31:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9f31: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9f37: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9f38: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9f3d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9f3f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9f5e; continue; } // 8c9f44: je 0x8c9f5e
        pc = 0x8c9f46; continue;
      case 0x8c9f46:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9f46: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9f49: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9f4f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c9f52: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9f55: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9f57: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c9f59: lea eax, [ecx + edx*4]
        pc = 0x8c9f60; continue; // 8c9f5c: jmp 0x8c9f60
      case 0x8c9f5e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9f5e: xor eax, eax
        pc = 0x8c9f60; continue;
      case 0x8c9f60:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 8c9f60: mov ecx, dword ptr [0xae28f0]
        R.push((R.ebp >>> 0)); // 8c9f66: push ebp
        R.push((R.eax >>> 0)); // 8c9f67: push eax
        R.push((R.esi >>> 0)); // 8c9f68: push esi
        R.call(0x556270, { n: 3, thisEcx: true, calleeClean: true }); // 8c9f69: call 0x556270
        pc = 0x8c9f6e; continue;
      case 0x8c9f6e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c9f6e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9f71: test eax, eax
        if (R.zf) { pc = 0x8c9fd6; continue; } // 8c9f73: je 0x8c9fd6
        pc = 0x8c9f75; continue;
      case 0x8c9f75:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9f75: mov cl, byte ptr [esi + 0x6d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c9f78: test cl, cl
        if (R.zf) { pc = 0x8c9fa4; continue; } // 8c9f7a: je 0x8c9fa4
        pc = 0x8c9f7c; continue;
      case 0x8c9f7c:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8c9f7c: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8c9f82: push 0x40d00000
        R.push(0x1); // 8c9f87: push 1
        R.push(0x4); // 8c9f89: push 4
        R.push((R.eax >>> 0)); // 8c9f8b: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8c9f8c: call 0x7c1e30
        R.fcom(R.st[0], 0.0); R.fpop(); // 8c9f91: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c9f97: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8c9f99: test ah, 0x41
        if (!R.zf) { pc = 0x8c9fa4; continue; } // 8c9f9c: jne 0x8c9fa4
        pc = 0x8c9f9e; continue;
      case 0x8c9f9e:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x8); // 8c9f9e: mov byte ptr [esi + 0x6d], 8
        pc = 0x8c9fa8; continue; // 8c9fa2: jmp 0x8c9fa8
      case 0x8c9fa4:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x0); // 8c9fa4: mov byte ptr [esi + 0x6d], 0
        pc = 0x8c9fa8; continue;
      case 0x8c9fa8:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c9fa8: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9fac: test eax, eax
        if (!R.zf) { pc = 0x8c9fd6; continue; } // 8c9fae: jne 0x8c9fd6
        pc = 0x8c9fb0; continue;
      case 0x8c9fb0:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8c9fb0: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c9fb4: mov eax, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 8c9fb7: push edx
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 8c9fb8: mov edx, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 8c9fbc: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9fbd: mov al, byte ptr [esp + 0x60]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c9fc1: cmp al, 1
        R.push(0x0); // 8c9fc3: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c9fc5: sete cl
        R.push((R.ecx >>> 0)); // 8c9fc8: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8c9fc9: mov ecx, dword ptr [0xb74350]
        R.push((R.edx >>> 0)); // 8c9fcf: push edx
        R.push((R.esi >>> 0)); // 8c9fd0: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 8c9fd1: call 0x7c5fe0
        pc = 0x8c9fd6; continue;
      case 0x8c9fd6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9fd6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c9fdc: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9fdd: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9fe2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9fe4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8ca0a4; continue; } // 8c9fe9: je 0x8ca0a4
        pc = 0x8c9fef; continue;
      case 0x8c9fef:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9fef: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9ff2: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9ff8: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9ffa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9ffd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca000: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca002: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca005: test eax, eax
        if (R.zf) { pc = 0x8ca0a4; continue; } // 8ca007: je 0x8ca0a4
        pc = 0x8ca00d; continue;
      case 0x8ca00d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8ca00d: xor ecx, ecx
        R.edx = (0x4) | 0; // 8ca00f: mov edx, 4
        pc = 0x8ca014; continue;
      case 0x8ca014:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca014: mov eax, dword ptr [esi]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca016: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 8ca019: shl edi, 4
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca01c: sub edi, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8ca01e: mov eax, dword ptr [0xae2d0c]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8ca023: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 8ca025: add ecx, 5
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8ca028: add eax, edi
        R.edi = (((R.eax + 0x13) | 0)) | 0; // 8ca02a: lea edi, [eax + 0x13]
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 8ca02d: add eax, 0xe
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8ca030: dec edx
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ca031: mov ebx, dword ptr [edi]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 8ca033: mov dword ptr [eax], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca035: mov bl, byte ptr [edi + 4]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8ca038: mov byte ptr [eax + 4], bl
        if (!R.zf) { pc = 0x8ca014; continue; } // 8ca03b: jne 0x8ca014
        pc = 0x8ca03d; continue;
      case 0x8ca03d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca03d: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8ca043: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8ca044: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca049: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8ca04b: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8ca06a; continue; } // 8ca050: je 0x8ca06a
        pc = 0x8ca052; continue;
      case 0x8ca052:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8ca052: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca055: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca05b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca05e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca061: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca063: add edx, eax
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca065: lea ecx, [edx + ecx*4]
        pc = 0x8ca06c; continue; // 8ca068: jmp 0x8ca06c
      case 0x8ca06a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8ca06a: xor ecx, ecx
        pc = 0x8ca06c; continue;
      case 0x8ca06c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca06c: mov eax, dword ptr [esi]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8ca06e: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca072: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ca075: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca078: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8ca07a: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8ca07c: mov ecx, dword ptr [0xae2d0c]
        R.m.w32(((R.edx + R.ecx + 0x22) | 0) >>> 0, (R.eax >>> 0)); // 8ca082: mov dword ptr [edx + ecx + 0x22], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca086: mov dl, byte ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c92) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca089: mov cl, byte ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca08f: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8ca091: sub cl, dl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca093: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ca096: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca099: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8ca09b: mov eax, dword ptr [0xae2d0c]
        R.m.w8(((R.edx + R.eax + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8ca0a0: mov byte ptr [edx + eax + 0x26], cl
        pc = 0x8ca0a4; continue;
      case 0x8ca0a4:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca0a4: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca0a7: test eax, eax
        if (R.zf) { pc = 0x8ca10e; continue; } // 8ca0a9: je 0x8ca10e
        pc = 0x8ca0ab; continue;
      case 0x8ca0ab:
        R.push(0x0); // 8ca0ab: push 0
        R.push((R.esi >>> 0)); // 8ca0ad: push esi
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 8ca0ae: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8ca0b3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca0b6: test eax, eax
        if (!R.zf) { pc = 0x8ca0d3; continue; } // 8ca0b8: jne 0x8ca0d3
        pc = 0x8ca0ba; continue;
      case 0x8ca0ba:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca0ba: mov ecx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8ca0bd: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca0bf: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8ca0c2: mov eax, dword ptr [ebx + 0x856]
        R.ecx = (R.m.u32(((R.eax + 0xdc) | 0) >>> 0)) | 0; // 8ca0c8: mov ecx, dword ptr [eax + 0xdc]
        R.m.w8(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x64); // 8ca0ce: mov byte ptr [edx + ecx + 8], 0x64
        pc = 0x8ca0d3; continue;
      case 0x8ca0d3:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca0d3: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 8ca0d6: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 8ca0dc: push 1
        R.push(0x1); // 8ca0de: push 1
        R.push((R.esi >>> 0)); // 8ca0e0: push esi
        R.push((R.edx >>> 0)); // 8ca0e1: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 8ca0e2: call 0x896c60
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca0e7: mov eax, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 8ca0ea: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 8ca0f0: push 1
        R.push(0x0); // 8ca0f2: push 0
        R.push((R.esi >>> 0)); // 8ca0f4: push esi
        R.push((R.eax >>> 0)); // 8ca0f5: push eax
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 8ca0f6: call 0x896c60
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca0fb: mov ecx, dword ptr [esi + 0x39]
        R.push(0x0); // 8ca0fe: push 0
        R.push(0x1); // 8ca100: push 1
        R.push(0x0); // 8ca102: push 0
        R.push((R.esi >>> 0)); // 8ca104: push esi
        R.push((R.ecx >>> 0)); // 8ca105: push ecx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 8ca106: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca10b: add esp, 0x14
        pc = 0x8ca10e; continue;
      case 0x8ca10e:
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 8ca10e: mov ecx, dword ptr [0xde2f70]
        R.push(0x0); // 8ca114: push 0
        R.push((R.ebp >>> 0)); // 8ca116: push ebp
        R.call(0x90d860, { n: 2, thisEcx: true, calleeClean: true }); // 8ca117: call 0x90d860
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8ca11c: mov edi, dword ptr [esp + 0x28]
        R.push(0x0); // 8ca120: push 0
        R.push(0x1); // 8ca122: push 1
        R.push(0xae2c90); // 8ca124: push 0xae2c90
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca129: mov dl, byte ptr [edi + 0x61]
        R.push((R.edx >>> 0)); // 8ca12c: push edx
        R.push((R.esi >>> 0)); // 8ca12d: push esi
        R.push((R.ebp >>> 0)); // 8ca12e: push ebp
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 8ca12f: call 0x53bd10
        R.eax = (R.m.u32(((R.edi + 0x63) | 0) >>> 0)) | 0; // 8ca134: mov eax, dword ptr [edi + 0x63]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8ca137: add esp, 0x18
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ca13a: cmp eax, -1
        if (R.zf) { pc = 0x8ca160; continue; } // 8ca13d: je 0x8ca160
        pc = 0x8ca13f; continue;
      case 0x8ca13f:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 8ca13f: mov ecx, dword ptr [esi + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8ca142: test ecx, ecx
        if (!R.zf) { pc = 0x8ca159; continue; } // 8ca144: jne 0x8ca159
        pc = 0x8ca146; continue;
      case 0x8ca146:
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 8ca146: mov edx, dword ptr [0xae23c0]
        R.ecx = ((R.eax >>> 0)) | 0; // 8ca14c: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca14e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca151: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca153: lea eax, [edx + ecx*4]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.eax >>> 0)); // 8ca156: mov dword ptr [esi + 0x69], eax
        pc = 0x8ca159; continue;
      case 0x8ca159:
        R.m.w32(((R.edi + 0x63) | 0) >>> 0, 0xffffffff); // 8ca159: mov dword ptr [edi + 0x63], 0xffffffff
        pc = 0x8ca160; continue;
      case 0x8ca160:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca160: mov al, byte ptr [esp + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8ca164: cmp al, 9
        if (!R.zf) { pc = 0x8ca19d; continue; } // 8ca166: jne 0x8ca19d
        pc = 0x8ca168; continue;
      case 0x8ca168:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8ca168: mov ebx, dword ptr [esp + 0x24]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8ca16c: test ebx, ebx
        if (R.zf) { pc = 0x8ca1dd; continue; } // 8ca16e: je 0x8ca1dd
        pc = 0x8ca170; continue;
      case 0x8ca170:
        R.push(0x0); // 8ca170: push 0
        R.push(0x0); // 8ca172: push 0
        R.push(0x1); // 8ca174: push 1
        R.push(0x1); // 8ca176: push 1
        R.push((R.ebx >>> 0)); // 8ca178: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca179: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca17e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca181: test eax, eax
        if (R.zf) { pc = 0x8ca199; continue; } // 8ca183: je 0x8ca199
        pc = 0x8ca185; continue;
      case 0x8ca185:
        R.ecx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8ca185: mov ecx, dword ptr [ebx + 0xcf]
        R.push((R.ecx >>> 0)); // 8ca18b: push ecx
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8ca18c: mov ecx, dword ptr [0xb74448]
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 8ca192: call 0x7f7270
        pc = 0x8ca1dd; continue; // 8ca197: jmp 0x8ca1dd
      case 0x8ca199:
        R.push(0x9); // 8ca199: push 9
        pc = 0x8ca1d3; continue; // 8ca19b: jmp 0x8ca1d3
      case 0x8ca19d:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8ca19d: mov ebx, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8ca1a1: cmp al, 0xb
        if (R.zf) { pc = 0x8ca1dd; continue; } // 8ca1a3: je 0x8ca1dd
        pc = 0x8ca1a5; continue;
      case 0x8ca1a5:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8ca1a5: test ebx, ebx
        if (R.zf) { pc = 0x8ca1dd; continue; } // 8ca1a7: je 0x8ca1dd
        pc = 0x8ca1a9; continue;
      case 0x8ca1a9:
        R.push(0x0); // 8ca1a9: push 0
        R.push(0x0); // 8ca1ab: push 0
        R.push(0x1); // 8ca1ad: push 1
        R.push(0x1); // 8ca1af: push 1
        R.push((R.ebx >>> 0)); // 8ca1b1: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca1b2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca1b7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca1ba: test eax, eax
        if (R.zf) { pc = 0x8ca1ce; continue; } // 8ca1bc: je 0x8ca1ce
        pc = 0x8ca1be; continue;
      case 0x8ca1be:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 8ca1be: mov ecx, dword ptr [0xde1f44]
        R.push(0x0); // 8ca1c4: push 0
        R.push((R.ebx >>> 0)); // 8ca1c6: push ebx
        R.call(0x8b2880, { n: 2, thisEcx: true, calleeClean: true }); // 8ca1c7: call 0x8b2880
        pc = 0x8ca1dd; continue; // 8ca1cc: jmp 0x8ca1dd
      case 0x8ca1ce:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8ca1ce: mov edx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 8ca1d2: push edx
        pc = 0x8ca1d3; continue;
      case 0x8ca1d3:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8ca1d3: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 8ca1d7: push ebx
        R.call(0x8cb6d0, { n: 2, thisEcx: false, calleeClean: true }); // 8ca1d8: call 0x8cb6d0
        pc = 0x8ca1dd; continue;
      case 0x8ca1dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca1dd: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8ca1e0: cmp al, 9
        if (!R.zf) { pc = 0x8ca20d; continue; } // 8ca1e2: jne 0x8ca20d
        pc = 0x8ca1e4; continue;
      case 0x8ca1e4:
        R.push(0x0); // 8ca1e4: push 0
        R.push(0x0); // 8ca1e6: push 0
        R.push(0x1); // 8ca1e8: push 1
        R.push(0x1); // 8ca1ea: push 1
        R.push((R.ebp >>> 0)); // 8ca1ec: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca1ed: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca1f2: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca1f5: test eax, eax
        if (R.zf) { pc = 0x8ca23e; continue; } // 8ca1f7: je 0x8ca23e
        pc = 0x8ca1f9; continue;
      case 0x8ca1f9:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 8ca1f9: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8ca1ff: mov ecx, dword ptr [0xb74448]
        R.push((R.eax >>> 0)); // 8ca205: push eax
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 8ca206: call 0x7f7270
        pc = 0x8ca23e; continue; // 8ca20b: jmp 0x8ca23e
      case 0x8ca20d:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8ca20d: cmp al, 0xb
        if (R.zf) { pc = 0x8ca23e; continue; } // 8ca20f: je 0x8ca23e
        pc = 0x8ca211; continue;
      case 0x8ca211:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca211: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca214: test eax, eax
        if (R.zf) { pc = 0x8ca23e; continue; } // 8ca216: je 0x8ca23e
        pc = 0x8ca218; continue;
      case 0x8ca218:
        R.push(0x0); // 8ca218: push 0
        R.push(0x0); // 8ca21a: push 0
        R.push(0x1); // 8ca21c: push 1
        R.push(0x1); // 8ca21e: push 1
        R.push((R.eax >>> 0)); // 8ca220: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca221: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca226: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca229: test eax, eax
        if (R.zf) { pc = 0x8ca23e; continue; } // 8ca22b: je 0x8ca23e
        pc = 0x8ca22d; continue;
      case 0x8ca22d:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8ca22d: mov ecx, dword ptr [esi + 0x39]
        R.push(0x0); // 8ca230: push 0
        R.push((R.ecx >>> 0)); // 8ca232: push ecx
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 8ca233: mov ecx, dword ptr [0xde1f44]
        R.call(0x8b2880, { n: 2, thisEcx: true, calleeClean: true }); // 8ca239: call 0x8b2880
        pc = 0x8ca23e; continue;
      case 0x8ca23e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca23e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca241: test eax, eax
        if (R.zf) { pc = 0x8ca715; continue; } // 8ca243: je 0x8ca715
        pc = 0x8ca249; continue;
      case 0x8ca249:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca249: mov dl, byte ptr [esi + 0x3d]
        R.push((R.edx >>> 0)); // 8ca24c: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8ca24d: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8ca252: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca255: test eax, eax
        if (R.zf) { pc = 0x8ca715; continue; } // 8ca257: je 0x8ca715
        pc = 0x8ca25d; continue;
      case 0x8ca25d:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 8ca25d: mov ecx, dword ptr [esp + 0xec]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca264: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0xc) | 0) >>> 0), 32); // 8ca266: cmp eax, dword ptr [ecx + 0xc]
        if (!R.zf) { pc = 0x8ca27a; continue; } // 8ca269: jne 0x8ca27a
        pc = 0x8ca26b; continue;
      case 0x8ca26b:
        R.push(0x1); // 8ca26b: push 1
        R.push(0x0); // 8ca26d: push 0
        R.push(0x0); // 8ca26f: push 0
        R.push(0x0); // 8ca271: push 0
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8ca273: call 0x8e7a70
        pc = 0x8ca28d; continue; // 8ca278: jmp 0x8ca28d
      case 0x8ca27a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca27a: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8ca280: push 0
        R.push(0xffffffff); // 8ca282: push -1
        R.push(0x0); // 8ca284: push 0
        R.push((R.ebp >>> 0)); // 8ca286: push ebp
        R.push((R.esi >>> 0)); // 8ca287: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8ca288: call 0x4d0c60
        pc = 0x8ca28d; continue;
      case 0x8ca28d:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca28d: mov ecx, dword ptr [0xae23b4]
        R.ebx = ((R.eax >>> 0)) | 0; // 8ca293: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8ca295: mov eax, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8ca299: mov dword ptr [esp + 0x10], ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca29d: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca29f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ca2a2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca2a5: add edx, eax
        R.eax = (0x51eb851f) | 0; // 8ca2a7: mov eax, 0x51eb851f
        R.ecx = (((R.ecx + R.edx * 4 + 0x80) | 0)) | 0; // 8ca2ac: lea ecx, [ecx + edx*4 + 0x80]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca2b3: mov edx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca2b6: movsx edx, word ptr [edx + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca2ba: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8ca2bc: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8ca2bf: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8ca2c1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca2c4: add edx, eax
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 8ca2c6: add word ptr [ecx], dx
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8ca2c9: mov edi, dword ptr [esp + 0x4c]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca2cd: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8ca2d3: lea ecx, [edi + edi*8]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 8ca2d6: add edx, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca2d8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8ca2db: add ecx, edi
        R.sub(R.m.u16(((R.edx + R.ecx * 4 + 0x80) | 0) >>> 0), 0x2710, 16); // 8ca2dd: cmp word ptr [edx + ecx*4 + 0x80], 0x2710
        R.eax = (((R.edx + R.ecx * 4 + 0x80) | 0)) | 0; // 8ca2e7: lea eax, [edx + ecx*4 + 0x80]
        if (R.cLE) { pc = 0x8ca2f9; continue; } // 8ca2ee: jle 0x8ca2f9
        pc = 0x8ca2f0; continue;
      case 0x8ca2f0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 8ca2f0: mov word ptr [eax], 0x2710
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8ca2f5: mov edi, dword ptr [esp + 0x4c]
        pc = 0x8ca2f9; continue;
      case 0x8ca2f9:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8ca2f9: mov eax, dword ptr [esp + 0x50]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ca2fd: cmp eax, -1
        if (R.cLE) { pc = 0x8ca338; continue; } // 8ca300: jle 0x8ca338
        pc = 0x8ca302; continue;
      case 0x8ca302:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca302: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca308: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca30b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca30e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca310: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca312: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.edx + R.ecx * 4 + 0x80) | 0)) | 0; // 8ca315: lea ecx, [edx + ecx*4 + 0x80]
        R.edx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca31c: movsx edx, word ptr [eax + 0xd]
        R.eax = (0xae147ae1) | 0; // 8ca320: mov eax, 0xae147ae1
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca325: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8ca327: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8ca32a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8ca32c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca32f: add edx, eax
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 8ca331: add word ptr [ecx], dx
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8ca334: mov edi, dword ptr [esp + 0x4c]
        pc = 0x8ca338; continue;
      case 0x8ca338:
        R.sub((R.ebx >>> 0), 0x4c4b40, 32); // 8ca338: cmp ebx, 0x4c4b40
        if (R.cLE) { pc = 0x8ca352; continue; } // 8ca33e: jle 0x8ca352
        pc = 0x8ca340; continue;
      case 0x8ca340:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 8ca340: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.0005; // 8ca344: fmul qword ptr [0x96a658]
        R.st[0] = R.st[0] + 2500.0; // 8ca34a: fadd qword ptr [0x9690b0]
        pc = 0x8ca372; continue; // 8ca350: jmp 0x8ca372
      case 0x8ca352:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 8ca352: fild dword ptr [esp + 0x10]
        R.sub((R.ebx >>> 0), 0x2625a0, 32); // 8ca356: cmp ebx, 0x2625a0
        if (R.cLE) { pc = 0x8ca366; continue; } // 8ca35c: jle 0x8ca366
        pc = 0x8ca35e; continue;
      case 0x8ca35e:
        R.st[0] = R.st[0] * 0.001; // 8ca35e: fmul qword ptr [0x96a350]
        pc = 0x8ca372; continue; // 8ca364: jmp 0x8ca372
      case 0x8ca366:
        R.st[0] = R.st[0] * 0.003; // 8ca366: fmul qword ptr [0x970410]
        R.st[0] = R.st[0] - 5000.0; // 8ca36c: fsub qword ptr [0x9688e8]
        pc = 0x8ca372; continue;
      case 0x8ca372:
        R.ftol(); // 8ca372: call 0x945640
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca377: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8ca37d: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca380: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8ca383: add ecx, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 8ca385: add edx, edi
        R.push(0x0); // 8ca387: push 0
        R.ebx = ((R.eax >>> 0)) | 0; // 8ca389: mov ebx, eax
        R.push(0x0); // 8ca38b: push 0
        R.push(0x1); // 8ca38d: push 1
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca38f: lea eax, [edx + ecx*4]
        R.push(0x0); // 8ca392: push 0
        R.push((R.eax >>> 0)); // 8ca394: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca395: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca39a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca39d: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8ca39f: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca3a3: lea ecx, [eax + eax*8]
        if (R.zf) { pc = 0x8ca436; continue; } // 8ca3a6: je 0x8ca436
        pc = 0x8ca3ac; continue;
      case 0x8ca3ac:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca3ac: mov ebp, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca3b2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca3b5: add ecx, eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 8ca3b7: lea edx, [eax + ebp]
        R.eax = (0x55555556) | 0; // 8ca3ba: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca3bf: movsx ecx, word ptr [edx + ecx*4 + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca3c7: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 8ca3c9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8ca3cb: shr eax, 0x1f
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ca3ce: movsx ecx, bx
        R.eax = (((R.edx + R.eax + -0x2ee) | 0)) | 0; // 8ca3d1: lea eax, [edx + eax - 0x2ee]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8ca3d8: cmp eax, ecx
        if (R.cLE) { pc = 0x8ca432; continue; } // 8ca3da: jle 0x8ca432
        pc = 0x8ca3dc; continue;
      case 0x8ca3dc:
        R.edi = ((R.eax >>> 0)) | 0; // 8ca3dc: mov edi, eax
        pc = 0x8ca3de; continue;
      case 0x8ca3de:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8ca3de: mov dword ptr [esp + 0x10], edi
        pc = 0x8ca3e2; continue;
      case 0x8ca3e2:
        R.ebx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8ca3e2: mov ebx, dword ptr [esp + 0xe8]
        pc = 0x8ca3e9; continue;
      case 0x8ca3e9:
        R.sub(((R.edi >>> 0) & 0xffff), 0x251c, 16); // 8ca3e9: cmp di, 0x251c
        if (R.cLE) { pc = 0x8ca3f8; continue; } // 8ca3ee: jle 0x8ca3f8
        pc = 0x8ca3f0; continue;
      case 0x8ca3f0:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x251c); // 8ca3f0: mov dword ptr [esp + 0x10], 0x251c
        pc = 0x8ca3f8; continue;
      case 0x8ca3f8:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8ca3f8: mov eax, dword ptr [esp + 0x50]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ca3fc: cmp eax, -1
        if (R.zf) { pc = 0x8ca52c; continue; } // 8ca3ff: je 0x8ca52c
        pc = 0x8ca405; continue;
      case 0x8ca405:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca405: lea ecx, [eax + eax*8]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca408: add ebp, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca40a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca40d: add ecx, eax
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca40f: movsx eax, word ptr [ebx + 0x80]
        R.edx = (((R.m.u16(((R.ebp + R.ecx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca416: movsx edx, word ptr [ebp + ecx*4 + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8ca41e: sub eax, edx
        R.ecx = (0x0) | 0; // 8ca420: mov ecx, 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 8ca425: sets cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8ca428: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 8ca429: and ecx, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 8ca42b: mov edi, ecx
        pc = 0x8ca549; continue; // 8ca42d: jmp 0x8ca549
      case 0x8ca432:
        R.edi = ((R.ecx >>> 0)) | 0; // 8ca432: mov edi, ecx
        pc = 0x8ca3de; continue; // 8ca434: jmp 0x8ca3de
      case 0x8ca436:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca436: mov ebp, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca43c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca43f: add ecx, eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 8ca441: lea edx, [eax + ebp]
        R.eax = (((R.m.u16(((R.edx + R.ecx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca444: movsx eax, word ptr [edx + ecx*4 + 0x80]
        R.edx = R.eax < 0 ? -1 : 0; // 8ca44c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8ca44d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8ca44f: sar eax, 1
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ca451: movsx ecx, bx
        R.eax = (R.add((R.eax >>> 0), 0xfffffc18, 32)) | 0; // 8ca454: add eax, 0xfffffc18
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8ca459: cmp eax, ecx
        R.edi = ((R.eax >>> 0)) | 0; // 8ca45b: mov edi, eax
        if (!R.cLE) { pc = 0x8ca461; continue; } // 8ca45d: jg 0x8ca461
        pc = 0x8ca45f; continue;
      case 0x8ca45f:
        R.edi = ((R.ecx >>> 0)) | 0; // 8ca45f: mov edi, ecx
        pc = 0x8ca461; continue;
      case 0x8ca461:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8ca461: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8ca465: mov dword ptr [esp + 0x10], edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca469: test eax, eax
        if (R.zf) { pc = 0x8ca3e2; continue; } // 8ca46b: je 0x8ca3e2
        pc = 0x8ca471; continue;
      case 0x8ca471:
        R.ebx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8ca471: mov ebx, dword ptr [esp + 0xe8]
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8ca478: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca47e: test eax, eax
        if (R.zf) { pc = 0x8ca4bc; continue; } // 8ca480: je 0x8ca4bc
        pc = 0x8ca482; continue;
      case 0x8ca482:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8ca482: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca485: test eax, eax
        if (R.zf) { pc = 0x8ca4bc; continue; } // 8ca487: je 0x8ca4bc
        pc = 0x8ca489; continue;
      case 0x8ca489:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca489: movsx ecx, word ptr [eax + 0xa]
        R.eax = (0x51eb851f) | 0; // 8ca48d: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca492: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 8ca494: mov ecx, edx
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca496: movsx edx, word ptr [ebx + 0x80]
        R.ecx = (R.sar((R.ecx >>> 0), 0x6, 32)) | 0; // 8ca49d: sar ecx, 6
        R.eax = ((R.ecx >>> 0)) | 0; // 8ca4a0: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8ca4a2: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca4a5: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 8ca4a7: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca4ac: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 8ca4ae: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 8ca4b1: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8ca4b3: add edx, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8ca4b5: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8ca4b8: add eax, edx
        pc = 0x8ca4d6; continue; // 8ca4ba: jmp 0x8ca4d6
      case 0x8ca4bc:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca4bc: movsx ecx, word ptr [ebx + 0x80]
        R.eax = (0x1b4e81b5) | 0; // 8ca4c3: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8ca4c8: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 8ca4ca: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 8ca4cd: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8ca4cf: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8ca4d2: add edx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 8ca4d4: mov eax, edx
        pc = 0x8ca4d6; continue;
      case 0x8ca4d6:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca4d6: mov edx, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca4d9: movsx ecx, word ptr [edx + 0xb]
        R.edx = (0x96) | 0; // 8ca4dd: mov edx, 0x96
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca4e2: sub edx, eax
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 8ca4e4: imul eax, dword ptr [esp + 0x18]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8ca4e9: imul ecx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8ca4ec: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8ca4f0: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8ca4f4: fild dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca4f8: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2222222222222222; // 8ca4fc: fmul qword ptr [0x970408]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8ca502: faddp st(1)
        R.st[0] = R.st[0] * 0.006666666666666667; // 8ca504: fmul qword ptr [0x96d1d0]
        R.ftol(); // 8ca50a: call 0x945640
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ca50f: movsx ecx, di
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8ca512: cmp ecx, eax
        if (R.cLE) { pc = 0x8ca521; continue; } // 8ca514: jle 0x8ca521
        pc = 0x8ca516; continue;
      case 0x8ca516:
        R.edi = ((R.ecx >>> 0)) | 0; // 8ca516: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8ca518: mov dword ptr [esp + 0x10], edi
        pc = 0x8ca3e9; continue; // 8ca51c: jmp 0x8ca3e9
      case 0x8ca521:
        R.edi = ((R.eax >>> 0)) | 0; // 8ca521: mov edi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8ca523: mov dword ptr [esp + 0x10], edi
        pc = 0x8ca3e9; continue; // 8ca527: jmp 0x8ca3e9
      case 0x8ca52c:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca52c: mov edx, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca52f: movsx eax, word ptr [ebx + 0x80]
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca536: movsx ecx, word ptr [edx + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8ca53a: sub eax, ecx
        R.edx = (0x0) | 0; // 8ca53c: mov edx, 0
        R.edx = ((R.edx & 0xffffff00) | (((R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 8ca541: sets dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8ca544: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 8ca545: and edx, eax
        R.edi = ((R.edx >>> 0)) | 0; // 8ca547: mov edi, edx
        pc = 0x8ca549; continue;
      case 0x8ca549:
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8ca549: movsx eax, byte ptr [esi + 0x5a]
        R.ebp = (0x1) | 0; // 8ca54d: mov ebp, 1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca552: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8ca555: shl eax, 2
        R.sub((R.eax >>> 0), 0x1, 32); // 8ca558: cmp eax, 1
        if (R.cL) { pc = 0x8ca55f; continue; } // 8ca55b: jl 0x8ca55f
        pc = 0x8ca55d; continue;
      case 0x8ca55d:
        R.ebp = ((R.eax >>> 0)) | 0; // 8ca55d: mov ebp, eax
        pc = 0x8ca55f; continue;
      case 0x8ca55f:
        R.eax = (((R.m.u8(((R.esi + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 8ca55f: movsx eax, byte ptr [esi + 0x56]
        R.ecx = (0x14) | 0; // 8ca563: mov ecx, 0x14
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca568: sub ecx, eax
        R.push((R.ecx >>> 0)); // 8ca56a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8ca56b: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca570: mov edx, dword ptr [esi + 0x61]
        R.ebx = ((R.eax >>> 0)) | 0; // 8ca573: mov ebx, eax
        R.ecx = (0x14) | 0; // 8ca575: mov ecx, 0x14
        R.eax = (((R.m.u8(((R.edx + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8ca57a: movsx eax, byte ptr [edx + 0x2f]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca57e: sub ecx, eax
        R.push((R.ecx >>> 0)); // 8ca580: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8ca581: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8ca586: add bl, al
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ca588: movsx eax, di
        R.edx = R.eax < 0 ? -1 : 0; // 8ca58b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8ca58c: idiv ebp
        R.push((R.eax >>> 0)); // 8ca58e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8ca58f: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 8ca594: mov edx, dword ptr [esp + 0xf4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8ca59b: add bl, al
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8ca59d: add esp, 0xc
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8ca5a0: mov byte ptr [esp + 0x20], bl
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8ca5a4: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca5a7: test eax, eax
        if (R.zf) { pc = 0x8ca5b1; continue; } // 8ca5a9: je 0x8ca5b1
        pc = 0x8ca5ab; continue;
      case 0x8ca5ab:
        R.eax = (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) << 24 >> 24)) | 0; // 8ca5ab: movsx eax, byte ptr [eax + 0x77]
        pc = 0x8ca5b3; continue; // 8ca5af: jmp 0x8ca5b3
      case 0x8ca5b1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8ca5b1: xor eax, eax
        pc = 0x8ca5b3; continue;
      case 0x8ca5b3:
        R.ebx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8ca5b3: mov ebx, dword ptr [esp + 0xe8]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8ca5ba: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 8ca5c0: push 0
        R.push((R.eax >>> 0)); // 8ca5c2: push eax
        R.push((R.ebx >>> 0)); // 8ca5c3: push ebx
        R.push((R.esi >>> 0)); // 8ca5c4: push esi
        R.call(0x7c6830, { n: 4, thisEcx: true, calleeClean: true }); // 8ca5c5: call 0x7c6830
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8ca5ca: movsx eax, al
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8ca5cd: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8ca5d1: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca5d5: fild dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 8ca5d9: and ecx, 0xff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8ca5df: mov dword ptr [esp + 0x18], ecx
        R.st[0] = R.st[0] * 0.1; // 8ca5e3: fmul qword ptr [0x967880]
        R.st[0] = 1.5 - R.st[0]; // 8ca5e9: fsubr qword ptr [0x968940]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca5ef: fild dword ptr [esp + 0x18]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8ca5f3: fmulp st(1)
        R.ftol(); // 8ca5f5: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 8ca5fa: cmp al, 0x64
        if (R.cBE) { pc = 0x8ca600; continue; } // 8ca5fc: jbe 0x8ca600
        pc = 0x8ca5fe; continue;
      case 0x8ca5fe:
        R.eax = ((R.eax & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 8ca5fe: mov al, 0x64
        pc = 0x8ca600; continue;
      case 0x8ca600:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca600: mov ecx, dword ptr [esi]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8ca602: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ca605: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8ca608: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8ca60a: mov ecx, dword ptr [0xae2d0c]
        R.ecx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 8ca610: lea ecx, [edx + ecx + 0xa]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca614: mov dl, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8ca616: add dl, al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8ca618: mov byte ptr [ecx], dl
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8ca61a: mov edx, dword ptr [ebx + 0x53]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 8ca61d: mov eax, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca620: mov ecx, dword ptr [esi + 0x61]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8ca623: cmp edx, eax
        if (!R.zf) { pc = 0x8ca62d; continue; } // 8ca625: jne 0x8ca62d
        pc = 0x8ca627; continue;
      case 0x8ca627:
        R.eax = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca627: movsx eax, word ptr [ecx + 9]
        pc = 0x8ca631; continue; // 8ca62b: jmp 0x8ca631
      case 0x8ca62d:
        R.eax = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca62d: movsx eax, word ptr [ecx + 0xd]
        pc = 0x8ca631; continue;
      case 0x8ca631:
        R.edx = R.eax < 0 ? -1 : 0; // 8ca631: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8ca632: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 8ca634: mov edi, eax
        R.eax = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca636: movsx eax, word ptr [ecx + 0xb]
        R.edx = R.eax < 0 ? -1 : 0; // 8ca63a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8ca63b: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8ca63d: mov edx, dword ptr [esp + 0x10]
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 8ca641: sar edi, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8ca643: sar eax, 1
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca645: add edi, eax
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 8ca647: mov word ptr [ecx + 0xb], di
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca64b: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8ca64e: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8ca652: cmp cx, dx
        if (!R.cLE) { pc = 0x8ca659; continue; } // 8ca655: jg 0x8ca659
        pc = 0x8ca657; continue;
      case 0x8ca657:
        R.ecx = ((R.edx >>> 0)) | 0; // 8ca657: mov ecx, edx
        pc = 0x8ca659; continue;
      case 0x8ca659:
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8ca659: movsx edi, dx
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8ca65c: mov word ptr [eax + 0xb], cx
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca660: movsx ecx, word ptr [ebx + 0x80]
        R.eax = (((R.edi + -0x7d0) | 0)) | 0; // 8ca667: lea eax, [edi - 0x7d0]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8ca66d: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca671: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8ca675: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca679: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.15; // 8ca67d: fmul qword ptr [0x968f20]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8ca683: faddp st(1)
        R.fpush(0.0); // 8ca685: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8ca68b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8ca68d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8ca68f: test ah, 0x41
        if (!R.zf) { pc = 0x8ca69c; continue; } // 8ca692: jne 0x8ca69c
        pc = 0x8ca694; continue;
      case 0x8ca694:
        R.fpop(); // 8ca694: fstp st(0)
        R.fpush(0.0); // 8ca696: fld qword ptr [0x9689a0]
        pc = 0x8ca69c; continue;
      case 0x8ca69c:
        R.ftol(); // 8ca69c: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca6a1: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8ca6a4: mov dx, word ptr [ecx + 9]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8ca6a8: cmp dx, ax
        if (R.cLE) { pc = 0x8ca6af; continue; } // 8ca6ab: jle 0x8ca6af
        pc = 0x8ca6ad; continue;
      case 0x8ca6ad:
        R.eax = ((R.edx >>> 0)) | 0; // 8ca6ad: mov eax, edx
        pc = 0x8ca6af; continue;
      case 0x8ca6af:
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8ca6af: mov word ptr [ecx + 9], ax
        R.edi = (R.add((R.edi >>> 0), 0xffffe0c0, 32)) | 0; // 8ca6b3: add edi, 0xffffe0c0
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ca6b9: movsx edx, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8ca6c0: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca6c4: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 8ca6c8: mov dword ptr [esp + 0x18], edi
        R.st[0] = R.st[0] * 0.6; // 8ca6cc: fmul qword ptr [0x968e48]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca6d2: fild dword ptr [esp + 0x18]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8ca6d6: faddp st(1)
        R.fpush(0.0); // 8ca6d8: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8ca6de: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8ca6e0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8ca6e2: test ah, 0x41
        if (!R.zf) { pc = 0x8ca6ef; continue; } // 8ca6e5: jne 0x8ca6ef
        pc = 0x8ca6e7; continue;
      case 0x8ca6e7:
        R.fpop(); // 8ca6e7: fstp st(0)
        R.fpush(0.0); // 8ca6e9: fld qword ptr [0x9689a0]
        pc = 0x8ca6ef; continue;
      case 0x8ca6ef:
        R.ftol(); // 8ca6ef: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca6f4: mov edx, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8ca6f7: mov cx, word ptr [edx + 0xd]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8ca6fb: cmp cx, ax
        if (R.cLE) { pc = 0x8ca702; continue; } // 8ca6fe: jle 0x8ca702
        pc = 0x8ca700; continue;
      case 0x8ca700:
        R.eax = ((R.ecx >>> 0)) | 0; // 8ca700: mov eax, ecx
        pc = 0x8ca702; continue;
      case 0x8ca702:
        R.ebp = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8ca702: mov ebp, dword ptr [esp + 0xe8]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8ca709: mov edi, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8ca70d: mov ebx, dword ptr [esp + 0x24]
        R.m.w16(((R.edx + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8ca711: mov word ptr [edx + 0xd], ax
        pc = 0x8ca715; continue;
      case 0x8ca715:
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, 0x4); // 8ca715: mov byte ptr [edi + 0x4e], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca719: mov al, byte ptr [esi + 0x3d]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca71c: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8ca722: push eax
        R.push((R.edi >>> 0)); // 8ca723: push edi
        R.call(0x4cf720, { n: 2, thisEcx: true, calleeClean: true }); // 8ca724: call 0x4cf720
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8ca729: mov ecx, dword ptr [0xb74448]
        R.push((R.ebp >>> 0)); // 8ca72f: push ebp
        R.push((R.esi >>> 0)); // 8ca730: push esi
        R.call(0x7f8ee0, { n: 2, thisEcx: true, calleeClean: true }); // 8ca731: call 0x7f8ee0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca736: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8ca73c: push 0
        R.push(0x0); // 8ca73e: push 0
        R.push((R.esi >>> 0)); // 8ca740: push esi
        R.call(0x4ca1c0, { n: 3, thisEcx: true, calleeClean: true }); // 8ca741: call 0x4ca1c0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8ca746: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebp >>> 0)); // 8ca74c: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8ca74d: call 0x5a0590
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8ca752: mov ecx, dword ptr [edi + 8]
        R.push((R.ecx >>> 0)); // 8ca755: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 8ca756: mov ecx, eax
        R.call(0x5998e0, { n: 1, thisEcx: true, calleeClean: true }); // 8ca758: call 0x5998e0
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8ca75d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca760: test eax, eax
        if (R.zf) { pc = 0x8ca7a5; continue; } // 8ca762: je 0x8ca7a5
        pc = 0x8ca764; continue;
      case 0x8ca764:
        R.push(0x0); // 8ca764: push 0
        R.push(0x0); // 8ca766: push 0
        R.push(0x1); // 8ca768: push 1
        R.push(0x0); // 8ca76a: push 0
        R.push((R.ebp >>> 0)); // 8ca76c: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca76d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca772: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca775: test eax, eax
        if (R.zf) { pc = 0x8ca77d; continue; } // 8ca777: je 0x8ca77d
        pc = 0x8ca779; continue;
      case 0x8ca779:
        R.push(0x1); // 8ca779: push 1
        pc = 0x8ca77f; continue; // 8ca77b: jmp 0x8ca77f
      case 0x8ca77d:
        R.push(0x0); // 8ca77d: push 0
        pc = 0x8ca77f; continue;
      case 0x8ca77f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca77f: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 8ca785: push -1
        R.push(0x0); // 8ca787: push 0
        R.push((R.ebp >>> 0)); // 8ca789: push ebp
        R.push((R.esi >>> 0)); // 8ca78a: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8ca78b: call 0x4d0c60
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8ca790: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 8ca794: mov dword ptr [esi + 0x52], eax
        R.push(0x1); // 8ca797: push 1
        R.push((R.esi >>> 0)); // 8ca799: push esi
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 8ca79a: mov ecx, dword ptr [edx + 0x856]
        R.call(0x842b00, { n: 2, thisEcx: true, calleeClean: true }); // 8ca7a0: call 0x842b00
        pc = 0x8ca7a5; continue;
      case 0x8ca7a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca7a5: mov al, byte ptr [esi + 0x3d]
        R.push((R.eax >>> 0)); // 8ca7a8: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8ca7a9: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8ca7ae: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca7b1: test eax, eax
        if (R.zf) { pc = 0x8ca7d9; continue; } // 8ca7b3: je 0x8ca7d9
        pc = 0x8ca7b5; continue;
      case 0x8ca7b5:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8ca7b5: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 8ca7bb: push 0
        R.push((R.ebp >>> 0)); // 8ca7bd: push ebp
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 8ca7be: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca7c3: test eax, eax
        if (R.zf) { pc = 0x8ca7d9; continue; } // 8ca7c5: je 0x8ca7d9
        pc = 0x8ca7c7; continue;
      case 0x8ca7c7:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8ca7c7: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 8ca7cb: push ecx
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8ca7cc: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebp >>> 0)); // 8ca7d2: push ebp
        R.push((R.esi >>> 0)); // 8ca7d3: push esi
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 8ca7d4: call 0x85a850
        pc = 0x8ca7d9; continue;
      case 0x8ca7d9:
        R.push(0x0); // 8ca7d9: push 0
        R.push(0x0); // 8ca7db: push 0
        R.push(0x1); // 8ca7dd: push 1
        R.push(0x1); // 8ca7df: push 1
        R.push((R.ebp >>> 0)); // 8ca7e1: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8ca7e2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8ca7e7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca7ea: test eax, eax
        if (R.zf) { pc = 0x8ca81c; continue; } // 8ca7ec: je 0x8ca81c
        pc = 0x8ca7ee; continue;
      case 0x8ca7ee:
        R.push(0x1); // 8ca7ee: push 1
        R.push(0x0); // 8ca7f0: push 0
        R.push((R.ebp >>> 0)); // 8ca7f2: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8ca7f3: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8ca7f8: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca7fb: test eax, eax
        if (!R.zf) { pc = 0x8ca81c; continue; } // 8ca7fd: jne 0x8ca81c
        pc = 0x8ca7ff; continue;
      case 0x8ca7ff:
        R.push((R.ebp >>> 0)); // 8ca7ff: push ebp
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 8ca800: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8ca805: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca808: test eax, eax
        if (R.zf) { pc = 0x8ca81c; continue; } // 8ca80a: je 0x8ca81c
        pc = 0x8ca80c; continue;
      case 0x8ca80c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca80c: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8ca80f: shr al, 4
        if (R.zf) { pc = 0x8ca818; continue; } // 8ca812: je 0x8ca818
        pc = 0x8ca814; continue;
      case 0x8ca814:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8ca814: cmp al, 4
        if (R.cBE) { pc = 0x8ca81c; continue; } // 8ca816: jbe 0x8ca81c
        pc = 0x8ca818; continue;
      case 0x8ca818:
        R.push(0x2); // 8ca818: push 2
        pc = 0x8ca81e; continue; // 8ca81a: jmp 0x8ca81e
      case 0x8ca81c:
        R.push(0x1); // 8ca81c: push 1
        pc = 0x8ca81e; continue;
      case 0x8ca81e:
        R.push((R.esi >>> 0)); // 8ca81e: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 8ca81f: call 0x540980
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ca824: mov edi, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8ca828: add esp, 8
        R.ecx = ((R.edi >>> 0)) | 0; // 8ca82b: mov ecx, edi
        R.push((R.ebp >>> 0)); // 8ca82d: push ebp
        R.push((R.esi >>> 0)); // 8ca82e: push esi
        R.call(0x8c7e20, { n: 2, thisEcx: true, calleeClean: true }); // 8ca82f: call 0x8c7e20
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca834: mov eax, dword ptr [esi]
        R.push((R.esi >>> 0)); // 8ca836: push esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca837: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ca83a: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca83d: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8ca83f: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca844: mov cl, byte ptr [edx + eax + 0xb]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 8ca848: lea eax, [edx + eax + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xcf, 8)) & 0xff) << 0)) | 0; // 8ca84c: and cl, 0xcf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8ca84f: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ca851: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8ca853: mov edx, dword ptr [edi + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca859: mov al, byte ptr [esi + 0x22]
        R.m.w8(((R.edx + R.ecx * 8 + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8ca85c: mov byte ptr [edx + ecx*8 + 7], al
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8ca860: mov ecx, dword ptr [0xad9c6c]
        R.call(0x4196a0, { n: 1, thisEcx: true, calleeClean: true }); // 8ca866: call 0x4196a0
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8ca86b: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 8ca86f: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 8ca870: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebx >>> 0)); // 8ca876: push ebx
        R.push((R.ebp >>> 0)); // 8ca877: push ebp
        R.push((R.esi >>> 0)); // 8ca878: push esi
        R.call(0x758200, { n: 4, thisEcx: true, calleeClean: true }); // 8ca879: call 0x758200
        R.ecx = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 8ca87e: mov ecx, dword ptr [esp + 0xd4]
        R.edi = (R.pop()) | 0; // 8ca885: pop edi
        R.esi = (R.pop()) | 0; // 8ca886: pop esi
        R.ebp = (R.pop()) | 0; // 8ca887: pop ebp
        R.ebx = (R.pop()) | 0; // 8ca888: pop ebx
        /* fs */ // 8ca889: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xd0, 32)) | 0; // 8ca890: add esp, 0xd0
        return R.ret(3); // 8ca896: ret 0xc
      default: throw new Error(`f_8c9720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
