// 0x69b790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 4d0b50=1tc, 53b900=1, 5a5960=1tc, 600a50=5, 690730=2c, 690890=2c, 6a1b00=5c, 7874b0=2tc, 8674e0=1tc, 8676d0=1tc, 8676f0=0t, 869aa0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69b790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69b790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69b790:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 69b790: sub esp, 8
        R.push((R.ebx >>> 0)); // 69b793: push ebx
        R.push((R.ebp >>> 0)); // 69b794: push ebp
        R.push((R.esi >>> 0)); // 69b795: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69b796: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 69b79a: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 69b79b: mov ebp, ecx
        R.edi = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 69b79d: mov edi, dword ptr [esi + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69b7a3: test edi, edi
        if (R.zf) { pc = 0x69ba38; continue; } // 69b7a5: je 0x69ba38
        pc = 0x69b7ab; continue;
      case 0x69b7ab:
        R.sub(R.m.u32(((R.edi + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 69b7ab: cmp dword ptr [edi + 0x39], esi
        if (!R.zf) { pc = 0x69b7b5; continue; } // 69b7ae: jne 0x69b7b5
        pc = 0x69b7b0; continue;
      case 0x69b7b0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b7b0: mov bl, byte ptr [edi + 0x3d]
        pc = 0x69b7c1; continue; // 69b7b3: jmp 0x69b7c1
      case 0x69b7b5:
        R.sub(R.m.u32(((R.edi + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 69b7b5: cmp dword ptr [edi + 0x24], esi
        if (!R.zf) { pc = 0x69ba38; continue; } // 69b7b8: jne 0x69ba38
        pc = 0x69b7be; continue;
      case 0x69b7be:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b7be: mov bl, byte ptr [edi + 0x28]
        pc = 0x69b7c1; continue;
      case 0x69b7c1:
        R.push(0x0); // 69b7c1: push 0
        R.push(0x0); // 69b7c3: push 0
        R.push(0x1); // 69b7c5: push 1
        R.push(0x1); // 69b7c7: push 1
        R.push((R.esi >>> 0)); // 69b7c9: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 69b7ca: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b7cf: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b7d2: test eax, eax
        if (R.zf) { pc = 0x69b7e3; continue; } // 69b7d4: je 0x69b7e3
        pc = 0x69b7d6; continue;
      case 0x69b7d6:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69b7d6: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 69b7dc: push esi
        R.push((R.edi >>> 0)); // 69b7dd: push edi
        R.call(0x7874b0, { n: 2, thisEcx: true, calleeClean: true }); // 69b7de: call 0x7874b0
        pc = 0x69b7e3; continue;
      case 0x69b7e3:
        R.push((R.esi >>> 0)); // 69b7e3: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b7e4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b7e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b7ec: test eax, eax
        R.push(0xae2c90); // 69b7ee: push 0xae2c90
        if (R.zf) { pc = 0x69b7ff; continue; } // 69b7f3: je 0x69b7ff
        pc = 0x69b7f5; continue;
      case 0x69b7f5:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 69b7f5: lea eax, [esp + 0x14]
        R.ecx = (((R.edi + 0x29) | 0)) | 0; // 69b7f9: lea ecx, [edi + 0x29]
        R.push((R.eax >>> 0)); // 69b7fc: push eax
        pc = 0x69b807; continue; // 69b7fd: jmp 0x69b807
      case 0x69b7ff:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69b7ff: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 69b803: push ecx
        R.ecx = (((R.edi + 0x3e) | 0)) | 0; // 69b804: lea ecx, [edi + 0x3e]
        pc = 0x69b807; continue;
      case 0x69b807:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 69b807: call 0x417c10
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 69b80c: cmp bl, 0xc
        if (R.cL) { pc = 0x69b87c; continue; } // 69b80f: jl 0x69b87c
        pc = 0x69b811; continue;
      case 0x69b811:
        R.sub(((R.ebx >>> 0) & 0xff), 0xd, 8); // 69b811: cmp bl, 0xd
        if (R.cLE) { pc = 0x69b81b; continue; } // 69b814: jle 0x69b81b
        pc = 0x69b816; continue;
      case 0x69b816:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 69b816: cmp bl, 0xf
        if (!R.zf) { pc = 0x69b87c; continue; } // 69b819: jne 0x69b87c
        pc = 0x69b81b; continue;
      case 0x69b81b:
        R.push((R.esi >>> 0)); // 69b81b: push esi
        R.push((R.edi >>> 0)); // 69b81c: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b81d: mov ecx, ebp
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69b81f: call 0x690730
        R.push((R.esi >>> 0)); // 69b824: push esi
        R.push((R.edi >>> 0)); // 69b825: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b826: mov ecx, ebp
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69b828: call 0x690890
        R.push((R.esi >>> 0)); // 69b82d: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b82e: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b833: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b836: test eax, eax
        if (!R.zf) { pc = 0x69b846; continue; } // 69b838: jne 0x69b846
        pc = 0x69b83a; continue;
      case 0x69b83a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69b83a: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 69b840: push edi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69b841: call 0x4d0b50
        pc = 0x69b846; continue;
      case 0x69b846:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69b846: mov ebx, dword ptr [esp + 0x20]
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 69b84a: cmp bl, 3
        if (R.zf) { pc = 0x69b860; continue; } // 69b84d: je 0x69b860
        pc = 0x69b84f; continue;
      case 0x69b84f:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 69b84f: mov edx, dword ptr [esp + 0x24]
        R.push(0x2); // 69b853: push 2
        R.push((R.esi >>> 0)); // 69b855: push esi
        R.push((R.edx >>> 0)); // 69b856: push edx
        R.push((R.ebx >>> 0)); // 69b857: push ebx
        R.push((R.edi >>> 0)); // 69b858: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b859: mov ecx, ebp
        R.call(0x6a1b00, { n: 5, thisEcx: false, calleeClean: true }); // 69b85b: call 0x6a1b00
        pc = 0x69b860; continue;
      case 0x69b860:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 69b860: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b864: test eax, eax
        if (!R.zf) { pc = 0x69b8d2; continue; } // 69b866: jne 0x69b8d2
        pc = 0x69b868; continue;
      case 0x69b868:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b868: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b86a: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69b86d: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69b870: mov eax, dword ptr [ebp]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, 0xdac); // 69b873: mov word ptr [edx + eax + 6], 0xdac
        pc = 0x69b8d2; continue; // 69b87a: jmp 0x69b8d2
      case 0x69b87c:
        R.push((R.esi >>> 0)); // 69b87c: push esi
        R.push((R.edi >>> 0)); // 69b87d: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b87e: mov ecx, ebp
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69b880: call 0x690890
        R.push((R.esi >>> 0)); // 69b885: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b886: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b88b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b88e: test eax, eax
        if (!R.zf) { pc = 0x69b89e; continue; } // 69b890: jne 0x69b89e
        pc = 0x69b892; continue;
      case 0x69b892:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69b892: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 69b898: push edi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69b899: call 0x4d0b50
        pc = 0x69b89e; continue;
      case 0x69b89e:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69b89e: mov ebx, dword ptr [esp + 0x20]
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 69b8a2: cmp bl, 3
        if (R.zf) { pc = 0x69b8b8; continue; } // 69b8a5: je 0x69b8b8
        pc = 0x69b8a7; continue;
      case 0x69b8a7:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 69b8a7: mov ecx, dword ptr [esp + 0x24]
        R.push(0x3); // 69b8ab: push 3
        R.push((R.esi >>> 0)); // 69b8ad: push esi
        R.push((R.ecx >>> 0)); // 69b8ae: push ecx
        R.push((R.ebx >>> 0)); // 69b8af: push ebx
        R.push((R.edi >>> 0)); // 69b8b0: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b8b1: mov ecx, ebp
        R.call(0x6a1b00, { n: 5, thisEcx: false, calleeClean: true }); // 69b8b3: call 0x6a1b00
        pc = 0x69b8b8; continue;
      case 0x69b8b8:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 69b8b8: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b8bc: test eax, eax
        if (!R.zf) { pc = 0x69b8d2; continue; } // 69b8be: jne 0x69b8d2
        pc = 0x69b8c0; continue;
      case 0x69b8c0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69b8c0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69b8c2: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b8c5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69b8c8: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, 0xdac); // 69b8cb: mov word ptr [eax + ecx + 6], 0xdac
        pc = 0x69b8d2; continue;
      case 0x69b8d2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 69b8d2: cmp bl, 2
        if (!R.zf) { pc = 0x69b8db; continue; } // 69b8d5: jne 0x69b8db
        pc = 0x69b8d7; continue;
      case 0x69b8d7:
        R.push(0x0); // 69b8d7: push 0
        pc = 0x69b8dd; continue; // 69b8d9: jmp 0x69b8dd
      case 0x69b8db:
        R.push(0x2); // 69b8db: push 2
        pc = 0x69b8dd; continue;
      case 0x69b8dd:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 69b8dd: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 69b8e3: push esi
        R.push((R.edi >>> 0)); // 69b8e4: push edi
        R.call(0x869aa0, { n: 3, thisEcx: true, calleeClean: true }); // 69b8e5: call 0x869aa0
        R.ecx = (R.m.u32(((0xae2a3c) | 0) >>> 0)) | 0; // 69b8ea: mov ecx, dword ptr [0xae2a3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b8f0: test ecx, ecx
        if (R.zf) { pc = 0x69b8fa; continue; } // 69b8f2: je 0x69b8fa
        pc = 0x69b8f4; continue;
      case 0x69b8f4:
        R.push((R.esi >>> 0)); // 69b8f4: push esi
        R.call(0x5a5960, { n: 1, thisEcx: true, calleeClean: true }); // 69b8f5: call 0x5a5960
        pc = 0x69b8fa; continue;
      case 0x69b8fa:
        R.push((R.esi >>> 0)); // 69b8fa: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b8fb: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b900: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b903: test eax, eax
        if (!R.zf) { pc = 0x69ba38; continue; } // 69b905: jne 0x69ba38
        pc = 0x69b90b; continue;
      case 0x69b90b:
        R.edi = (((R.esi + 0xd7) | 0)) | 0; // 69b90b: lea edi, [esi + 0xd7]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x32); // 69b911: mov dword ptr [esp + 0x20], 0x32
        R.ebx = (0x80000) | 0; // 69b919: mov ebx, 0x80000
        R.ebp = (0x800000) | 0; // 69b91e: mov ebp, 0x800000
        pc = 0x69b923; continue;
      case 0x69b923:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b923: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b925: test eax, eax
        if (R.zf) { pc = 0x69ba26; continue; } // 69b927: je 0x69ba26
        pc = 0x69b92d; continue;
      case 0x69b92d:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 69b92d: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b930: test ecx, ecx
        if (R.zf) { pc = 0x69ba26; continue; } // 69b932: je 0x69ba26
        pc = 0x69b938; continue;
      case 0x69b938:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69b938: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 69b93e: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 69b93f: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 69b944: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69b946: test esi, esi
        if (R.zf) { pc = 0x69ba26; continue; } // 69b948: je 0x69ba26
        pc = 0x69b94e; continue;
      case 0x69b94e:
        R.ecx = ((R.esi >>> 0)) | 0; // 69b94e: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 69b950: call 0x8676f0
        R.logic((R.eax >>> 0) & 0x10000000, 32); // 69b955: test eax, 0x10000000
        if (R.zf) { pc = 0x69b968; continue; } // 69b95a: je 0x69b968
        pc = 0x69b95c; continue;
      case 0x69b95c:
        R.push(0x10000000); // 69b95c: push 0x10000000
        R.ecx = ((R.esi >>> 0)) | 0; // 69b961: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b963: call 0x8674e0
        pc = 0x69b968; continue;
      case 0x69b968:
        R.ecx = ((R.esi >>> 0)) | 0; // 69b968: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 69b96a: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 69b96f: test al, 0x80
        if (R.zf) { pc = 0x69b97f; continue; } // 69b971: je 0x69b97f
        pc = 0x69b973; continue;
      case 0x69b973:
        R.push(0x80); // 69b973: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 69b978: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 69b97a: call 0x8676d0
        pc = 0x69b97f; continue;
      case 0x69b97f:
        R.ecx = ((R.esi >>> 0)) | 0; // 69b97f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 69b981: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69b986: test ah, 1
        if (R.zf) { pc = 0x69b997; continue; } // 69b989: je 0x69b997
        pc = 0x69b98b; continue;
      case 0x69b98b:
        R.push(0x100); // 69b98b: push 0x100
        R.ecx = ((R.esi >>> 0)) | 0; // 69b990: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 69b992: call 0x8676d0
        pc = 0x69b997; continue;
      case 0x69b997:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x8000000, 32); // 69b997: test dword ptr [esi + 0x45], 0x8000000
        if (R.zf) { pc = 0x69b9ac; continue; } // 69b99e: je 0x69b9ac
        pc = 0x69b9a0; continue;
      case 0x69b9a0:
        R.push(0x8000000); // 69b9a0: push 0x8000000
        R.ecx = ((R.esi >>> 0)) | 0; // 69b9a5: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b9a7: call 0x8674e0
        pc = 0x69b9ac; continue;
      case 0x69b9ac:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x8, 8); // 69b9ac: test byte ptr [esi + 0x45], 8
        if (R.zf) { pc = 0x69b9bb; continue; } // 69b9b0: je 0x69b9bb
        pc = 0x69b9b2; continue;
      case 0x69b9b2:
        R.push(0x8); // 69b9b2: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 69b9b4: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b9b6: call 0x8674e0
        pc = 0x69b9bb; continue;
      case 0x69b9bb:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69b9bb: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 69b9be: test ah, 2
        if (R.zf) { pc = 0x69b9cf; continue; } // 69b9c1: je 0x69b9cf
        pc = 0x69b9c3; continue;
      case 0x69b9c3:
        R.push(0x200); // 69b9c3: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 69b9c8: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b9ca: call 0x8674e0
        pc = 0x69b9cf; continue;
      case 0x69b9cf:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69b9cf: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 69b9d2: test ah, 4
        if (R.zf) { pc = 0x69b9e3; continue; } // 69b9d5: je 0x69b9e3
        pc = 0x69b9d7; continue;
      case 0x69b9d7:
        R.push(0x400); // 69b9d7: push 0x400
        R.ecx = ((R.esi >>> 0)) | 0; // 69b9dc: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b9de: call 0x8674e0
        pc = 0x69b9e3; continue;
      case 0x69b9e3:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69b9e3: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 69b9e6: test ah, 0x20
        if (R.zf) { pc = 0x69b9f7; continue; } // 69b9e9: je 0x69b9f7
        pc = 0x69b9eb; continue;
      case 0x69b9eb:
        R.push(0x2000); // 69b9eb: push 0x2000
        R.ecx = ((R.esi >>> 0)) | 0; // 69b9f0: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69b9f2: call 0x8674e0
        pc = 0x69b9f7; continue;
      case 0x69b9f7:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x10000, 32); // 69b9f7: test dword ptr [esi + 0x45], 0x10000
        if (R.zf) { pc = 0x69ba0c; continue; } // 69b9fe: je 0x69ba0c
        pc = 0x69ba00; continue;
      case 0x69ba00:
        R.push(0x10000); // 69ba00: push 0x10000
        R.ecx = ((R.esi >>> 0)) | 0; // 69ba05: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69ba07: call 0x8674e0
        pc = 0x69ba0c; continue;
      case 0x69ba0c:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & (R.ebx >>> 0), 32); // 69ba0c: test dword ptr [esi + 0x45], ebx
        if (R.zf) { pc = 0x69ba19; continue; } // 69ba0f: je 0x69ba19
        pc = 0x69ba11; continue;
      case 0x69ba11:
        R.push((R.ebx >>> 0)); // 69ba11: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 69ba12: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69ba14: call 0x8674e0
        pc = 0x69ba19; continue;
      case 0x69ba19:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & (R.ebp >>> 0), 32); // 69ba19: test dword ptr [esi + 0x45], ebp
        if (R.zf) { pc = 0x69ba26; continue; } // 69ba1c: je 0x69ba26
        pc = 0x69ba1e; continue;
      case 0x69ba1e:
        R.push((R.ebp >>> 0)); // 69ba1e: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 69ba1f: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69ba21: call 0x8674e0
        pc = 0x69ba26; continue;
      case 0x69ba26:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69ba26: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 69ba2a: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 69ba2d: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 69ba2e: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x69b923; continue; } // 69ba32: jne 0x69b923
        pc = 0x69ba38; continue;
      case 0x69ba38:
        R.edi = (R.pop()) | 0; // 69ba38: pop edi
        R.esi = (R.pop()) | 0; // 69ba39: pop esi
        R.ebp = (R.pop()) | 0; // 69ba3a: pop ebp
        R.ebx = (R.pop()) | 0; // 69ba3b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69ba3c: add esp, 8
        return R.ret(4); // 69ba3f: ret 0x10
      default: throw new Error(`f_69b790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
