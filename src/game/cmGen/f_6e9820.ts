// 0x6e9820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 6bab90=0t, 6cb650=1c, 6f5b20=1tc, 714d30=0t, 716450=1tc, 7164b0=2tc, 717410=0t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6ea470_1u = [0x0, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x1, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x2, 0x13, 0x3, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x2, 0x2, 0x4, 0x5, 0x13, 0x13, 0x13, 0x13, 0x6, 0x7, 0x8, 0x9, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x13, 0x13, 0x13, 0x13, 0x13, 0x3, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x13, 0x10, 0x11, 0x12, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x53, 0x55, 0x56, 0x8b, 0x74, 0x24, 0x10, 0x57, 0x8b, 0x7c, 0x24, 0x2c, 0x8b, 0xe9, 0xc7, 0x7, 0x0, 0x0, 0xc0, 0x3f, 0x8a, 0x46, 0x19, 0x84, 0xc0, 0x7d, 0xd, 0xc7, 0x7, 0x0, 0x0, 0x20, 0x41, 0x5f, 0x5e, 0x5d, 0x5b, 0xc2, 0x20, 0x0, 0x8b, 0x5c, 0x24, 0x1c, 0x8a, 0x3, 0x3c, 0x7, 0x75, 0x2a, 0xc7, 0x7, 0x0, 0x0, 0xa0, 0x3f, 0x8b, 0x4d, 0x0, 0xf, 0xbe, 0x46, 0x27, 0x8d, 0x4, 0x40, 0x8d, 0x4, 0xc0, 0x8a, 0x9c, 0x41, 0xc9, 0xf5, 0x0, 0x0, 0x8d, 0x84, 0x41, 0xc9, 0xf5, 0x0, 0x0, 0xfe, 0xc3, 0x88, 0x18, 0xe9, 0x2, 0x2, 0x0, 0x0, 0x3c, 0x1, 0xf, 0x85, 0xe, 0x2, 0x0, 0x0, 0x8b, 0x4d, 0x0, 0x8a, 0x81, 0xb3, 0x8e, 0x0, 0x0, 0x84, 0xc0, 0xf, 0x85, 0xfd, 0x1, 0x0, 0x0, 0xf, 0xbe, 0x46, 0x27, 0x8d, 0x4, 0x40, 0x8d, 0x14, 0xc0, 0x8d, 0x84, 0x51, 0xc9, 0xf5, 0x0, 0x0, 0x8a, 0x8c, 0x51, 0xc9, 0xf5, 0x0, 0x0, 0xfe, 0xc1, 0x88];

export function f_6e9820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e9820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e9820:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 6e9820: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 6e9823: push ebx
        R.push((R.ebp >>> 0)); // 6e9824: push ebp
        R.push((R.esi >>> 0)); // 6e9825: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e9826: mov esi, dword ptr [esp + 0x38]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6e982a: mov ebp, ecx
        R.push((R.edi >>> 0)); // 6e982c: push edi
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 6e982d: mov byte ptr [esi], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6e9830: mov dword ptr [esp + 0x14], ebp
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e9834: mov ecx, dword ptr [ebp]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 6e9837: mov byte ptr [esp + 0x3c], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e983c: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6e983e: mov dword ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3ff00000); // 6e9846: mov dword ptr [esp + 0x20], 0x3ff00000
        if (!R.zf) { pc = 0x6e985c; continue; } // 6e984e: jne 0x6e985c
        pc = 0x6e9850; continue;
      case 0x6e9850:
        R.edi = (R.pop()) | 0; // 6e9850: pop edi
        R.esi = (R.pop()) | 0; // 6e9851: pop esi
        R.ebp = (R.pop()) | 0; // 6e9852: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9853: xor al, al
        R.ebx = (R.pop()) | 0; // 6e9855: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e9856: add esp, 0x14
        return R.ret(7); // 6e9859: ret 0x1c
      case 0x6e985c:
        R.call(0x6bab90, { n: 0, thisEcx: true, calleeClean: false }); // 6e985c: call 0x6bab90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9861: test al, al
        if (R.zf) { pc = 0x6e9871; continue; } // 6e9863: je 0x6e9871
        pc = 0x6e9865; continue;
      case 0x6e9865:
        R.edi = (R.pop()) | 0; // 6e9865: pop edi
        R.esi = (R.pop()) | 0; // 6e9866: pop esi
        R.ebp = (R.pop()) | 0; // 6e9867: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9868: xor al, al
        R.ebx = (R.pop()) | 0; // 6e986a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e986b: add esp, 0x14
        return R.ret(7); // 6e986e: ret 0x1c
      case 0x6e9871:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6e9871: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9874: test eax, eax
        if (R.zf) { pc = 0x6e989e; continue; } // 6e9876: je 0x6e989e
        pc = 0x6e9878; continue;
      case 0x6e9878:
        R.eax = (((R.m.u8(((R.eax + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9878: movsx eax, byte ptr [eax + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 6e987c: add eax, 0xf
        R.push((R.eax >>> 0)); // 6e987f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9880: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9885: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9888: test eax, eax
        if (!R.zf) { pc = 0x6e989e; continue; } // 6e988a: jne 0x6e989e
        pc = 0x6e988c; continue;
      case 0x6e988c:
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x8) | 0) >>> 0), 0xff06, 16)); // 6e988c: add word ptr [ebp + 8], 0xff06
        R.edi = (R.pop()) | 0; // 6e9892: pop edi
        R.esi = (R.pop()) | 0; // 6e9893: pop esi
        R.ebp = (R.pop()) | 0; // 6e9894: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9895: xor al, al
        R.ebx = (R.pop()) | 0; // 6e9897: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e9898: add esp, 0x14
        return R.ret(7); // 6e989b: ret 0x1c
      case 0x6e989e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e989e: mov ecx, dword ptr [ebp]
        R.eax = (0x2e8ba2e9) | 0; // 6e98a1: mov eax, 0x2e8ba2e9
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e98a6: mov edi, dword ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e98aa: mov bl, byte ptr [esp + 0x30]
        R.ecx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e98ae: movsx ecx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e98b5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e98b7: sar edx, 1
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x8) | 0) >>> 0), 0xaf, 16)); // 6e98b9: add word ptr [ebp + 8], 0xaf
        R.eax = ((R.edx >>> 0)) | 0; // 6e98bf: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e98c1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e98c4: add edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6e98c6: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e98c9: test eax, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e98cb: mov byte ptr [esp + 0x13], dl
        if (R.zf) { pc = 0x6e9926; continue; } // 6e98cf: je 0x6e9926
        pc = 0x6e98d1; continue;
      case 0x6e98d1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2a, 8); // 6e98d1: cmp bl, 0x2a
        if (R.zf) { pc = 0x6e98e0; continue; } // 6e98d4: je 0x6e98e0
        pc = 0x6e98d6; continue;
      case 0x6e98d6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6e98d6: cmp bl, 0xc
        if (R.zf) { pc = 0x6e98e0; continue; } // 6e98d9: je 0x6e98e0
        pc = 0x6e98db; continue;
      case 0x6e98db:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 6e98db: cmp bl, 0x15
        if (!R.zf) { pc = 0x6e9926; continue; } // 6e98de: jne 0x6e9926
        pc = 0x6e98e0; continue;
      case 0x6e98e0:
        R.push(0x0); // 6e98e0: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6e98e2: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e98e4: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e98e9: test al, al
        if (!R.zf) { pc = 0x6e9926; continue; } // 6e98eb: jne 0x6e9926
        pc = 0x6e98ed; continue;
      case 0x6e98ed:
        R.push(0x1); // 6e98ed: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6e98ef: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e98f1: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e98f6: test al, al
        if (!R.zf) { pc = 0x6e9926; continue; } // 6e98f8: jne 0x6e9926
        pc = 0x6e98fa; continue;
      case 0x6e98fa:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6e98fa: mov ecx, dword ptr [ebp + 4]
        R.eax = (0x32) | 0; // 6e98fd: mov eax, 0x32
        R.edx = (((R.m.u8(((R.ecx + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9902: movsx edx, byte ptr [ecx + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e9906: sub eax, edx
        R.push((R.eax >>> 0)); // 6e9908: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9909: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e990e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9911: test eax, eax
        if (!R.zf) { pc = 0x6e9926; continue; } // 6e9913: jne 0x6e9926
        pc = 0x6e9915; continue;
      case 0x6e9915:
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x8) | 0) >>> 0), 0x19, 16)); // 6e9915: add word ptr [ebp + 8], 0x19
        R.edi = (R.pop()) | 0; // 6e991a: pop edi
        R.esi = (R.pop()) | 0; // 6e991b: pop esi
        R.ebp = (R.pop()) | 0; // 6e991c: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e991d: xor al, al
        R.ebx = (R.pop()) | 0; // 6e991f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e9920: add esp, 0x14
        return R.ret(7); // 6e9923: ret 0x1c
      case 0x6e9926:
        R.push(0x0); // 6e9926: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9928: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e992a: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e992f: test al, al
        if (!R.zf) { pc = 0x6e9940; continue; } // 6e9931: jne 0x6e9940
        pc = 0x6e9933; continue;
      case 0x6e9933:
        R.push(0x1); // 6e9933: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9935: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e9937: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e993c: test al, al
        if (R.zf) { pc = 0x6e996e; continue; } // 6e993e: je 0x6e996e
        pc = 0x6e9940; continue;
      case 0x6e9940:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2a, 8); // 6e9940: cmp bl, 0x2a
        if (R.zf) { pc = 0x6e9954; continue; } // 6e9943: je 0x6e9954
        pc = 0x6e9945; continue;
      case 0x6e9945:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6e9945: cmp bl, 0xc
        if (R.zf) { pc = 0x6e9954; continue; } // 6e9948: je 0x6e9954
        pc = 0x6e994a; continue;
      case 0x6e994a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2e, 8); // 6e994a: cmp bl, 0x2e
        if (R.zf) { pc = 0x6e9954; continue; } // 6e994d: je 0x6e9954
        pc = 0x6e994f; continue;
      case 0x6e994f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 6e994f: cmp bl, 0x15
        if (!R.zf) { pc = 0x6e996e; continue; } // 6e9952: jne 0x6e996e
        pc = 0x6e9954; continue;
      case 0x6e9954:
        R.push(0x3); // 6e9954: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9956: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e995b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e995e: test eax, eax
        if (R.zf) { pc = 0x6e996e; continue; } // 6e9960: je 0x6e996e
        pc = 0x6e9962; continue;
      case 0x6e9962:
        R.edi = (R.pop()) | 0; // 6e9962: pop edi
        R.esi = (R.pop()) | 0; // 6e9963: pop esi
        R.ebp = (R.pop()) | 0; // 6e9964: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9965: xor al, al
        R.ebx = (R.pop()) | 0; // 6e9967: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e9968: add esp, 0x14
        return R.ret(7); // 6e996b: ret 0x1c
      case 0x6e996e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e996e: mov cl, byte ptr [edi + 0x27]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e9971: mov ebp, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6e9975: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9976: mov ecx, edi
        R.ebx = (R.m.u32(((R.ebp + 0x1a6) | 0) >>> 0)) | 0; // 6e9978: mov ebx, dword ptr [ebp + 0x1a6]
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e997e: call 0x6f5b20
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6e9983: mov edx, dword ptr [ebp + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9986: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6e9988: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf1, 8)) & 0xff) << 0)) | 0; // 6e998a: and al, 0xf1
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 6e998c: add eax, 0x14
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6e998f: mov dword ptr [esp + 0x28], eax
        R.eax = (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9993: movsx eax, byte ptr [edx + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9997: fild dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6e999b: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e999f: fild dword ptr [esp + 0x28]
        R.fpush(1.5); // 6e99a3: fld qword ptr [0x968940]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6e99a9: call 0x945ff0
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e99ae: sub ebx, edi
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 6e99b0: neg ebx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6e99b2: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffffffe, 32)) | 0; // 6e99b4: and ebx, 0xfffffffe
        R.ebx = (R.add((R.ebx >>> 0), 0x3, 32)) | 0; // 6e99b7: add ebx, 3
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e99ba: fmulp st(1)
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6e99bc: mov dword ptr [esp + 0x28], ebx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e99c0: fild dword ptr [esp + 0x28]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6e99c4: fdivp st(1)
        R.ftol(); // 6e99c6: call 0x945640
        R.push((R.eax >>> 0)); // 6e99cb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e99cc: call 0x90cfc0
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6e99d1: mov ebp, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e99d5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e99d8: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6e99da: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e99dd: test al, al
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e99df: mov byte ptr [ebp], al
        if (R.zf) { pc = 0x6e99ed; continue; } // 6e99e2: je 0x6e99ed
        pc = 0x6e99e4; continue;
      case 0x6e99e4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e99e4: mov eax, dword ptr [esp + 0x2c]
        R.m.w16(((R.eax + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x31) | 0) >>> 0), 0xfffc, 16)); // 6e99e8: add word ptr [eax + 0x31], -4
        pc = 0x6e99ed; continue;
      case 0x6e99ed:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e99ed: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6e99f1: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e99f4: test eax, eax
        if (R.zf) { pc = 0x6e9b1c; continue; } // 6e99f6: je 0x6e9b1c
        pc = 0x6e99fc; continue;
      case 0x6e99fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e99fc: mov al, byte ptr [eax + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e99ff: cmp al, 0xa
        if (R.cLE) { pc = 0x6e9a16; continue; } // 6e9a01: jle 0x6e9a16
        pc = 0x6e9a03; continue;
      case 0x6e9a03:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9a03: movsx edx, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6e9a06: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9a0a: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 6e9a0e: fmul qword ptr [0x967880]
        pc = 0x6e9a30; continue; // 6e9a14: jmp 0x6e9a30
      case 0x6e9a16:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9a16: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e9a19: sub eax, 0xa
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6e9a1c: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9a20: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.05; // 6e9a24: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 6e9a2a: fadd qword ptr [0x967890]
        pc = 0x6e9a30; continue;
      case 0x6e9a30:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9a30: mov ecx, dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e9a34: fstp qword ptr [esp + 0x1c]
        R.ebx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6e9a38: mov ebx, dword ptr [ecx + 4]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9a3b: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e9a3d: call 0x714d30
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9a42: movsx edx, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9a45: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e9a49: mov ecx, dword ptr [eax]
        R.eax = (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9a4b: movsx eax, byte ptr [ebx + 0x27]
        R.edx = (((R.m.u8(((R.edx + R.ecx + 0x1ad) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9a4f: movsx edx, byte ptr [edx + ecx + 0x1ad]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6e9a57: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9a5b: fild dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6e9a5f: mov dword ptr [esp + 0x28], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9a63: mov al, byte ptr [edi + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9a66: fild dword ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9a6a: test al, al
        R.st[0] = R.st[0] * 0.5; // 6e9a6c: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 3.0; // 6e9a72: fadd qword ptr [0x968930]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6e9a78: fdivp st(1)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x1c) | 0)); // 6e9a7a: fadd qword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e9a7e: fstp qword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x6e9ab0; continue; } // 6e9a82: je 0x6e9ab0
        pc = 0x6e9a84; continue;
      case 0x6e9a84:
        R.ecx = (((R.m.u8(((R.ebx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9a84: movsx ecx, byte ptr [ebx + 0x25]
        R.edx = (0x15) | 0; // 6e9a88: mov edx, 0x15
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e9a8d: sub edx, ecx
        R.push((R.edx >>> 0)); // 6e9a8f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9a90: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 6e9a95: mov ecx, eax
        R.eax = (0x99999999) | 0; // 6e9a97: mov eax, 0x99999999
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e9a9c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e9a9e: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6e9aa0: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9aa2: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e9aa5: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e9aa8: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9aaa: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9aac: add al, dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e9aae: mov byte ptr [esi], al
        pc = 0x6e9ab0; continue;
      case 0x6e9ab0:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 6e9ab0: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x6e9ae6; continue; } // 6e9ab4: je 0x6e9ae6
        pc = 0x6e9ab6; continue;
      case 0x6e9ab6:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9ab6: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6e9aba: mov edx, dword ptr [ecx + 4]
        R.eax = (((R.m.u8(((R.edx + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9abd: movsx eax, byte ptr [edx + 0x28]
        R.push((R.eax >>> 0)); // 6e9ac1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9ac2: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6e9ac7: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9acb: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6e9ace: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.05; // 6e9ad2: fmul qword ptr [0x967888]
        R.st[0] = 1.5 - R.st[0]; // 6e9ad8: fsubr qword ptr [0x968940]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x1c) | 0)); // 6e9ade: fmul qword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e9ae2: fstp qword ptr [esp + 0x1c]
        pc = 0x6e9ae6; continue;
      case 0x6e9ae6:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9ae6: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6e9aea: mov eax, dword ptr [ecx + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9aed: mov cl, byte ptr [eax + 0x25]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6e9af0: cmp cl, 0x14
        if (!R.zf) { pc = 0x6e9af9; continue; } // 6e9af3: jne 0x6e9af9
        pc = 0x6e9af5; continue;
      case 0x6e9af5:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6e9af5: mov bl, 2
        pc = 0x6e9b1e; continue; // 6e9af7: jmp 0x6e9b1e
      case 0x6e9af9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x11, 8); // 6e9af9: cmp cl, 0x11
        if (R.cLE) { pc = 0x6e9b02; continue; } // 6e9afc: jle 0x6e9b02
        pc = 0x6e9afe; continue;
      case 0x6e9afe:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e9afe: mov bl, 1
        pc = 0x6e9b1e; continue; // 6e9b00: jmp 0x6e9b1e
      case 0x6e9b02:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6e9b02: cmp cl, 9
        if (!R.cLE) { pc = 0x6e9b1c; continue; } // 6e9b05: jg 0x6e9b1c
        pc = 0x6e9b07; continue;
      case 0x6e9b07:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6e9b07: cmp cl, 4
        if (R.cLE) { pc = 0x6e9b11; continue; } // 6e9b0a: jle 0x6e9b11
        pc = 0x6e9b0c; continue;
      case 0x6e9b0c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6e9b0c: or bl, 0xff
        pc = 0x6e9b1e; continue; // 6e9b0f: jmp 0x6e9b1e
      case 0x6e9b11:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6e9b11: cmp cl, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6e9b14: setg bl
        R.ebx = (R.add((R.ebx >>> 0), 0xfffffffd, 32)) | 0; // 6e9b17: add ebx, -3
        pc = 0x6e9b1e; continue; // 6e9b1a: jmp 0x6e9b1e
      case 0x6e9b1c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9b1c: xor bl, bl
        pc = 0x6e9b1e; continue;
      case 0x6e9b1e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9b1e: test eax, eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e9b20: mov byte ptr [esp + 0x28], bl
        if (R.zf) { pc = 0x6e9b8a; continue; } // 6e9b24: je 0x6e9b8a
        pc = 0x6e9b26; continue;
      case 0x6e9b26:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9b26: movsx ecx, byte ptr [edi + 0x27]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6e9b2a: lea ecx, [ecx + ecx*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6e9b2d: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9b30: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e9b34: mov ebp, dword ptr [ecx]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9b36: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + R.edx * 2 + 0xf5c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9b38: mov cl, byte ptr [ebp + edx*2 + 0xf5c9]
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9b3f: movsx edx, byte ptr [eax + 0x27]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 6e9b43: add edx, 5
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6e9b46: cmp ecx, edx
        if (R.cLE) { pc = 0x6e9b86; continue; } // 6e9b48: jle 0x6e9b86
        pc = 0x6e9b4a; continue;
      case 0x6e9b4a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9b4a: mov eax, dword ptr [esp + 0x14]
        R.push(0x4); // 6e9b4e: push 4
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x8) | 0) >>> 0), 0xff6a, 16)); // 6e9b50: add word ptr [eax + 8], 0xff6a
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9b56: inc bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e9b58: mov byte ptr [esp + 0x2c], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9b5c: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6e9b61: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9b65: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6e9b68: fild dword ptr [esp + 0x18]
        R.st[0] = 6.0 - R.st[0]; // 6e9b6c: fsubr qword ptr [0x969000]
        R.st[0] = R.st[0] * 0.1; // 6e9b72: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 1.0; // 6e9b78: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x1c) | 0)); // 6e9b7e: fmul qword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e9b82: fstp qword ptr [esp + 0x1c]
        pc = 0x6e9b86; continue;
      case 0x6e9b86:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e9b86: mov ebp, dword ptr [esp + 0x40]
        pc = 0x6e9b8a; continue;
      case 0x6e9b8a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e9b8a: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e9b8e: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9b90: test eax, eax
        if (R.zf) { pc = 0x6e9bbf; continue; } // 6e9b92: je 0x6e9bbf
        pc = 0x6e9b94; continue;
      case 0x6e9b94:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6e9b94: mov eax, dword ptr [eax + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9b9a: test eax, eax
        if (R.zf) { pc = 0x6e9bbf; continue; } // 6e9b9c: je 0x6e9bbf
        pc = 0x6e9b9e; continue;
      case 0x6e9b9e:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6e9b9e: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9ba1: test eax, eax
        if (R.zf) { pc = 0x6e9bbf; continue; } // 6e9ba3: je 0x6e9bbf
        pc = 0x6e9ba5; continue;
      case 0x6e9ba5:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6e9ba5: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e9bab: test ecx, ecx
        if (R.zf) { pc = 0x6e9bbf; continue; } // 6e9bad: je 0x6e9bbf
        pc = 0x6e9baf; continue;
      case 0x6e9baf:
        R.push((R.eax >>> 0)); // 6e9baf: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6e9bb0: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9bb5: test eax, eax
        if (R.zf) { pc = 0x6e9bbf; continue; } // 6e9bb7: je 0x6e9bbf
        pc = 0x6e9bb9; continue;
      case 0x6e9bb9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e9bb9: dec bl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e9bbb: mov byte ptr [esp + 0x28], bl
        pc = 0x6e9bbf; continue;
      case 0x6e9bbf:
        R.fpush(0.1); // 6e9bbf: fld qword ptr [0x967880]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); R.fpop(); // 6e9bc5: fcomp qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e9bc9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e9bcb: test ah, 0x41
        if (!R.zf) { pc = 0x6e9be2; continue; } // 6e9bce: jne 0x6e9be2
        pc = 0x6e9bd0; continue;
      case 0x6e9bd0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x9999999a); // 6e9bd0: mov dword ptr [esp + 0x1c], 0x9999999a
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3fb99999); // 6e9bd8: mov dword ptr [esp + 0x20], 0x3fb99999
        pc = 0x6e9c03; continue; // 6e9be0: jmp 0x6e9c03
      case 0x6e9be2:
        R.fpush(10.0); // 6e9be2: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); R.fpop(); // 6e9be8: fcomp qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e9bec: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e9bee: test ah, 1
        if (R.zf) { pc = 0x6e9c03; continue; } // 6e9bf1: je 0x6e9c03
        pc = 0x6e9bf3; continue;
      case 0x6e9bf3:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6e9bf3: mov dword ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x40240000); // 6e9bfb: mov dword ptr [esp + 0x20], 0x40240000
        pc = 0x6e9c03; continue;
      case 0x6e9c03:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9c03: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e9c08: dec eax
        R.sub((R.eax >>> 0), 0x60, 32); // 6e9c09: cmp eax, 0x60
        if (!R.cBE) { pc = 0x6ea3a6; continue; } // 6e9c0c: ja 0x6ea3a6
        pc = 0x6e9c12; continue;
      case 0x6e9c12:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9c12: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6ea470_1u, 0x6ea470, 1, ((R.eax + 0x6ea470) | 0))) & 0xff) << 0)) | 0; // 6e9c14: mov cl, byte ptr [eax + 0x6ea470]
        pc = [0x6ea352, 0x6ea1bd, 0x6ea098, 0x6ea288, 0x6ea178, 0x6ea204, 0x6ea306, 0x6e9c21, 0x6e9c73, 0x6e9cb2, 0x6e9d4b, 0x6e9dc5, 0x6e9e4d, 0x6e9faa, 0x6e9ff8, 0x6ea04a, 0x6e9ed8, 0x6e9f29, 0x6e9f60, 0x6ea3a6][R.ecx >>> 0]; continue; // 6e9c1a: jmp dword ptr [ecx*4 + 0x6ea420]
      case 0x6e9c21:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9c21: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 6.0; // 6e9c25: fmul qword ptr [0x969000]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfffc, 16)); // 6e9c2b: add word ptr [edi + 0x31], -4
        R.ftol(); // 6e9c30: call 0x945640
        R.push((R.eax >>> 0)); // 6e9c35: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9c36: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9c3b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9c3e: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9c40: je 0x6ea3a6
        pc = 0x6e9c46; continue;
      case 0x6e9c46:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e9c46: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9c48: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9c4d: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6e9c50: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9c51: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9c56: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6e9c58: add al, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9c5a: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e9c5c: mov eax, dword ptr [esp + 0x3c]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9c60: mov byte ptr [esi], cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9c62: add esp, 4
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 6e9c65: mov byte ptr [eax], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9c68: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e9c6c: cmp al, 0xa
        pc = 0x6ea2fb; continue; // 6e9c6e: jmp 0x6ea2fb
      case 0x6e9c73:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9c73: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 14.0; // 6e9c77: fmul qword ptr [0x969558]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfffd, 16)); // 6e9c7d: add word ptr [edi + 0x31], -3
        R.ftol(); // 6e9c82: call 0x945640
        R.push((R.eax >>> 0)); // 6e9c87: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9c88: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9c8d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9c90: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9c92: je 0x6ea3a6
        pc = 0x6e9c98; continue;
      case 0x6e9c98:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e9c98: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x7); // 6e9c9a: mov byte ptr [esp + 0x3c], 7
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9c9f: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6e9ca2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9ca3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9ca8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6e9cab: add al, 3
        pc = 0x6ea2e8; continue; // 6e9cad: jmp 0x6ea2e8
      case 0x6e9cb2:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9cb2: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 10.0; // 6e9cb6: fmul qword ptr [0x9688b0]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfff4, 16)); // 6e9cbc: add word ptr [edi + 0x31], -0xc
        R.fcom(R.st[0], 50.0); // 6e9cc1: fcom qword ptr [0x968ff8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e9cc7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e9cc9: test ah, 0x41
        if (R.zf) { pc = 0x6e9cd6; continue; } // 6e9ccc: je 0x6e9cd6
        pc = 0x6e9cce; continue;
      case 0x6e9cce:
        R.fpop(); // 6e9cce: fstp st(0)
        R.fpush(50.0); // 6e9cd0: fld qword ptr [0x968ff8]
        pc = 0x6e9cd6; continue;
      case 0x6e9cd6:
        R.ftol(); // 6e9cd6: call 0x945640
        R.push((R.eax >>> 0)); // 6e9cdb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9cdc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9ce1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9ce4: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9ce6: je 0x6ea3a6
        pc = 0x6e9cec; continue;
      case 0x6e9cec:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e9cec: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9cee: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9cf3: mov dl, byte ptr [edi + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x14, 32)) | 0; // 6e9cf6: add edx, 0x14
        R.push((R.edx >>> 0)); // 6e9cf9: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9cfa: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9cff: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9d01: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x9, 8)) & 0xff) << 0)) | 0; // 6e9d03: add al, 9
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9d05: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9d08: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e9d0a: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9d0e: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0xa); // 6e9d10: mov byte ptr [eax], 0xa
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d13: mov al, byte ptr [ebp]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9d16: test al, al
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9d18: je 0x6ea3a6
        pc = 0x6e9d1e; continue;
      case 0x6e9d1e:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e9d1e: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9d22: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9d24: je 0x6ea3a6
        pc = 0x6e9d2a; continue;
      case 0x6e9d2a:
        R.ecx = ((R.eax >>> 0)) | 0; // 6e9d2a: mov ecx, eax
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6e9d2c: mov edx, dword ptr [ecx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d2f: mov al, byte ptr [edx + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6e9d32: cmp al, 1
        if (R.zf) { pc = 0x6ea16f; continue; } // 6e9d34: je 0x6ea16f
        pc = 0x6e9d3a; continue;
      case 0x6e9d3a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6e9d3a: cmp al, 6
        if (!R.cL) { pc = 0x6ea277; continue; } // 6e9d3c: jge 0x6ea277
        pc = 0x6e9d42; continue;
      case 0x6e9d42:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d42: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6e9d44: add al, 2
        pc = 0x6ea3a4; continue; // 6e9d46: jmp 0x6ea3a4
      case 0x6e9d4b:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9d4b: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 20.0; // 6e9d4f: fmul qword ptr [0x968ea8]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfffc, 16)); // 6e9d55: add word ptr [edi + 0x31], -4
        R.ftol(); // 6e9d5a: call 0x945640
        R.push((R.eax >>> 0)); // 6e9d5f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9d60: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9d65: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9d68: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9d6a: je 0x6ea3a6
        pc = 0x6e9d70; continue;
      case 0x6e9d70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d70: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9d73: mov ecx, edi
        R.push((R.eax >>> 0)); // 6e9d75: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e9d76: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9d7b: test al, al
        if (R.zf) { pc = 0x6e9d8d; continue; } // 6e9d7d: je 0x6e9d8d
        pc = 0x6e9d7f; continue;
      case 0x6e9d7f:
        R.push(0x12); // 6e9d7f: push 0x12
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9d81: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9d86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9d89: test eax, eax
        if (!R.zf) { pc = 0x6e9db1; continue; } // 6e9d8b: jne 0x6e9db1
        pc = 0x6e9d8d; continue;
      case 0x6e9d8d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9d8d: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9d8f: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d94: mov cl, byte ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 6e9d97: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9d98: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9d9d: mov cl, byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e9d9f: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9da3: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9da5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6e9da8: add al, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9daa: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9dac: mov byte ptr [esi], cl
        R.m.w8(((R.edx) | 0) >>> 0, 0x7); // 6e9dae: mov byte ptr [edx], 7
        pc = 0x6e9db1; continue;
      case 0x6e9db1:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x6, 8); // 6e9db1: cmp byte ptr [esp + 0x13], 6
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6e9db6: jge 0x6ea3a6
        pc = 0x6e9dbc; continue;
      case 0x6e9dbc:
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9dbc: movsx eax, byte ptr [esi]
        R.push((R.eax >>> 0)); // 6e9dbf: push eax
        pc = 0x6ea39c; continue; // 6e9dc0: jmp 0x6ea39c
      case 0x6e9dc5:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9dc5: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 6.0; // 6e9dc9: fmul qword ptr [0x969000]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x31) | 0) >>> 0), -1, 16)); // 6e9dcf: dec word ptr [edi + 0x31]
        R.ftol(); // 6e9dd3: call 0x945640
        R.push((R.eax >>> 0)); // 6e9dd8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9dd9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9dde: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9de1: test eax, eax
        if (!R.zf) { pc = 0x6e9e14; continue; } // 6e9de3: jne 0x6e9e14
        pc = 0x6e9de5; continue;
      case 0x6e9de5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e9de5: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9de9: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9deb: je 0x6ea3a6
        pc = 0x6e9df1; continue;
      case 0x6e9df1:
        R.ecx = ((R.eax >>> 0)) | 0; // 6e9df1: mov ecx, eax
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e9df3: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e9df8: cmp ax, 1
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6e9dfc: jne 0x6ea3a6
        pc = 0x6e9e02; continue;
      case 0x6e9e02:
        R.push(0x64); // 6e9e02: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9e04: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9e09: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9e0c: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9e0e: je 0x6ea3a6
        pc = 0x6e9e14; continue;
      case 0x6e9e14:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9e14: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9e16: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9e1b: mov cl, byte ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 6e9e1e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9e1f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9e24: mov cl, byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e9e26: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9e2a: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9e2c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9e2f: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9e31: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9e33: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9e37: mov byte ptr [esi], cl
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e9e39: cmp al, 0xa
        R.m.w8(((R.edx) | 0) >>> 0, 0x4); // 6e9e3b: mov byte ptr [edx], 4
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6e9e3e: jge 0x6ea3a6
        pc = 0x6e9e44; continue;
      case 0x6e9e44:
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9e44: movsx eax, byte ptr [esi]
        R.push((R.eax >>> 0)); // 6e9e47: push eax
        pc = 0x6ea39c; continue; // 6e9e48: jmp 0x6ea39c
      case 0x6e9e4d:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9e4d: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 10.0; // 6e9e51: fmul qword ptr [0x9688b0]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfff7, 16)); // 6e9e57: add word ptr [edi + 0x31], -9
        R.fcom(R.st[0], 100.0); // 6e9e5c: fcom qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e9e62: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e9e64: test ah, 0x41
        if (R.zf) { pc = 0x6e9e71; continue; } // 6e9e67: je 0x6e9e71
        pc = 0x6e9e69; continue;
      case 0x6e9e69:
        R.fpop(); // 6e9e69: fstp st(0)
        R.fpush(100.0); // 6e9e6b: fld qword ptr [0x9688a8]
        pc = 0x6e9e71; continue;
      case 0x6e9e71:
        R.ftol(); // 6e9e71: call 0x945640
        R.push((R.eax >>> 0)); // 6e9e76: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9e77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9e7c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9e7f: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9e81: je 0x6ea3a6
        pc = 0x6e9e87; continue;
      case 0x6e9e87:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9e87: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9e89: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9e8e: mov cl, byte ptr [edi + 0x14]
        pc = 0x6e9e91; continue;
      case 0x6e9e91:
        R.push((R.ecx >>> 0)); // 6e9e91: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9e92: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9e97: mov cl, byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e9e99: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9e9d: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9e9f: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x9, 8)) & 0xff) << 0)) | 0; // 6e9ea2: add al, 9
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9ea4: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9ea6: mov byte ptr [esi], cl
        R.m.w8(((R.edx) | 0) >>> 0, 0x5); // 6e9ea8: mov byte ptr [edx], 5
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 6e9eab: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9eaf: je 0x6ea3a6
        pc = 0x6e9eb5; continue;
      case 0x6e9eb5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e9eb5: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9eb9: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9ebb: je 0x6ea3a6
        pc = 0x6e9ec1; continue;
      case 0x6e9ec1:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6e9ec1: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9ec4: mov al, byte ptr [ecx + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6e9ec7: cmp al, 1
        if (!R.zf) { pc = 0x6ea167; continue; } // 6e9ec9: jne 0x6ea167
        pc = 0x6e9ecf; continue;
      case 0x6e9ecf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9ecf: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6e9ed1: add al, 5
        pc = 0x6ea3a4; continue; // 6e9ed3: jmp 0x6ea3a4
      case 0x6e9ed8:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9ed8: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 10.0; // 6e9edc: fmul qword ptr [0x9688b0]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xfff4, 16)); // 6e9ee2: add word ptr [edi + 0x31], -0xc
        R.ftol(); // 6e9ee7: call 0x945640
        R.push((R.eax >>> 0)); // 6e9eec: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9eed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9ef2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9ef5: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9ef7: je 0x6ea3a6
        pc = 0x6e9efd; continue;
      case 0x6e9efd:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e9efd: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9eff: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9f04: mov dl, byte ptr [edi + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x7, 32)) | 0; // 6e9f07: add edx, 7
        R.push((R.edx >>> 0)); // 6e9f0a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9f0b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9f10: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9f12: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6e9f14: add al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9f16: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9f19: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e9f1b: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9f1f: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 6e9f21: mov byte ptr [eax], 5
        pc = 0x6ea3a6; continue; // 6e9f24: jmp 0x6ea3a6
      case 0x6e9f29:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9f29: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 20.0; // 6e9f2d: fmul qword ptr [0x968ea8]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xffe7, 16)); // 6e9f33: add word ptr [edi + 0x31], -0x19
        R.ftol(); // 6e9f38: call 0x945640
        R.push((R.eax >>> 0)); // 6e9f3d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9f3e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9f43: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9f46: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9f48: je 0x6ea3a6
        pc = 0x6e9f4e; continue;
      case 0x6e9f4e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9f4e: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9f50: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9f55: mov cl, byte ptr [edi + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 6e9f58: add ecx, 0x14
        pc = 0x6e9e91; continue; // 6e9f5b: jmp 0x6e9e91
      case 0x6e9f60:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9f60: fld qword ptr [esp + 0x1c]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xffe7, 16)); // 6e9f64: add word ptr [edi + 0x31], -0x19
        R.st[0] = R.st[0] + R.st[0]; // 6e9f69: fadd st(0), st(0)
        R.ftol(); // 6e9f6b: call 0x945640
        R.push((R.eax >>> 0)); // 6e9f70: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9f71: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9f76: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9f79: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9f7b: je 0x6ea3a6
        pc = 0x6e9f81; continue;
      case 0x6e9f81:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e9f81: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9f83: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9f88: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6e9f8b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9f8c: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9f91: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9f93: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 6e9f95: add al, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9f97: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9f9a: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e9f9c: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9fa0: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 6e9fa2: mov byte ptr [eax], 5
        pc = 0x6ea3a6; continue; // 6e9fa5: jmp 0x6ea3a6
      case 0x6e9faa:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9faa: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 500.0; // 6e9fae: fmul qword ptr [0x968878]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xff9c, 16)); // 6e9fb4: add word ptr [edi + 0x31], -0x64
        R.ftol(); // 6e9fb9: call 0x945640
        R.push((R.eax >>> 0)); // 6e9fbe: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9fbf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9fc4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9fc7: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6e9fc9: je 0x6ea3a6
        pc = 0x6e9fcf; continue;
      case 0x6e9fcf:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9fcf: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6e9fd1: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9fd6: mov cl, byte ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 6e9fd9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9fda: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9fdf: mov cl, byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e9fe1: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9fe5: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9fe7: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 6e9fea: add al, 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9fec: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9fee: mov byte ptr [esi], cl
        R.m.w8(((R.edx) | 0) >>> 0, 0xb); // 6e9ff0: mov byte ptr [edx], 0xb
        pc = 0x6ea3a6; continue; // 6e9ff3: jmp 0x6ea3a6
      case 0x6e9ff8:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6e9ff8: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1000.0; // 6e9ffc: fmul qword ptr [0x968908]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xff38, 16)); // 6ea002: add word ptr [edi + 0x31], 0xff38
        R.ftol(); // 6ea008: call 0x945640
        R.push((R.eax >>> 0)); // 6ea00d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea00e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea013: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea016: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea018: je 0x6ea3a6
        pc = 0x6ea01e; continue;
      case 0x6ea01e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ea01e: xor eax, eax
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea020: mov byte ptr [esp + 0x3c], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea025: mov al, byte ptr [edi + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6ea028: add eax, 0xa
        R.push((R.eax >>> 0)); // 6ea02b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea02c: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea031: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea033: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 6ea035: add al, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea037: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea03a: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea03c: mov byte ptr [esi], cl
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea03e: mov ecx, dword ptr [esp + 0x38]
        R.m.w8(((R.ecx) | 0) >>> 0, 0xb); // 6ea042: mov byte ptr [ecx], 0xb
        pc = 0x6ea3a6; continue; // 6ea045: jmp 0x6ea3a6
      case 0x6ea04a:
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 6ea04a: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1000.0; // 6ea04e: fmul qword ptr [0x968908]
        R.m.w16(((R.edi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x31) | 0) >>> 0), 0xffc4, 16)); // 6ea054: add word ptr [edi + 0x31], -0x3c
        R.ftol(); // 6ea059: call 0x945640
        R.push((R.eax >>> 0)); // 6ea05e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea05f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea064: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea067: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea069: je 0x6ea3a6
        pc = 0x6ea06f; continue;
      case 0x6ea06f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ea06f: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea071: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea076: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6ea079: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea07a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea07f: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea081: add al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x12, 8)) & 0xff) << 0)) | 0; // 6ea083: add al, 0x12
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea085: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea088: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea08a: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea08e: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0xb); // 6ea090: mov byte ptr [eax], 0xb
        pc = 0x6ea3a6; continue; // 6ea093: jmp 0x6ea3a6
      case 0x6ea098:
        R.fpush(75.0); // 6ea098: fld qword ptr [0x96d520]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea09e: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea0a2: call 0x945640
        R.push((R.eax >>> 0)); // 6ea0a7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea0a8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea0ad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea0b0: test eax, eax
        if (R.zf) { pc = 0x6ea0dd; continue; } // 6ea0b2: je 0x6ea0dd
        pc = 0x6ea0b4; continue;
      case 0x6ea0b4:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x6c, 8); // 6ea0b4: cmp byte ptr [esp + 0x34], 0x6c
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea0b9: jne 0x6ea3a6
        pc = 0x6ea0bf; continue;
      case 0x6ea0bf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea0bf: mov cl, byte ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea0c2: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6ea0c4: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffc, 32)) | 0; // 6ea0c6: and ecx, 0xfffffffc
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 6ea0c9: add ecx, 6
        R.push((R.ecx >>> 0)); // 6ea0cc: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea0cd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea0d2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea0d5: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea0d7: jne 0x6ea3a6
        pc = 0x6ea0dd; continue;
      case 0x6ea0dd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea0dd: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.edi >>> 0)) | 0; // 6ea0e0: mov ecx, edi
        R.push((R.edx >>> 0)); // 6ea0e2: push edx
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ea0e3: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea0e8: test al, al
        if (R.zf) { pc = 0x6ea10c; continue; } // 6ea0ea: je 0x6ea10c
        pc = 0x6ea0ec; continue;
      case 0x6ea0ec:
        R.fpush(18.0); // 6ea0ec: fld qword ptr [0x969550]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea0f2: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea0f6: call 0x945640
        R.push((R.eax >>> 0)); // 6ea0fb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea0fc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea101: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea104: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea106: jne 0x6ea3a6
        pc = 0x6ea10c; continue;
      case 0x6ea10c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ea10c: xor eax, eax
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea10e: mov byte ptr [esp + 0x3c], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea113: mov al, byte ptr [edi + 0x14]
        R.push((R.eax >>> 0)); // 6ea116: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea117: call 0x90cfc0
        R.push(0x5); // 6ea11c: push 5
        R.ebx = ((R.eax >>> 0)) | 0; // 6ea11e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea120: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea125: mov dl, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea129: mov cl, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea12b: add bl, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ea12d: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea130: add bl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea132: add cl, bl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea134: mov byte ptr [esi], cl
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea136: mov ecx, dword ptr [esp + 0x38]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x7); // 6ea13a: mov byte ptr [ecx], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea13d: mov al, byte ptr [ebp]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea140: test al, al
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea142: je 0x6ea3a6
        pc = 0x6ea148; continue;
      case 0x6ea148:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ea148: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea14c: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea14e: je 0x6ea3a6
        pc = 0x6ea154; continue;
      case 0x6ea154:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6ea154: mov edx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea157: mov al, byte ptr [edx + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ea15a: cmp al, 1
        if (!R.zf) { pc = 0x6ea167; continue; } // 6ea15c: jne 0x6ea167
        pc = 0x6ea15e; continue;
      case 0x6ea15e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea15e: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6ea160: add al, 5
        pc = 0x6ea3a4; continue; // 6ea162: jmp 0x6ea3a4
      case 0x6ea167:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ea167: cmp al, 6
        if (!R.cL) { pc = 0x6ea277; continue; } // 6ea169: jge 0x6ea277
        pc = 0x6ea16f; continue;
      case 0x6ea16f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea16f: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ea171: add al, 3
        pc = 0x6ea3a4; continue; // 6ea173: jmp 0x6ea3a4
      case 0x6ea178:
        R.fpush(150.0); // 6ea178: fld qword ptr [0x968f50]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea17e: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea182: call 0x945640
        R.push((R.eax >>> 0)); // 6ea187: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea188: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea18d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea190: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea192: jne 0x6ea3a6
        pc = 0x6ea198; continue;
      case 0x6ea198:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea198: mov al, byte ptr [edi + 0x14]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea19b: mov byte ptr [esp + 0x3c], 1
        R.push((R.eax >>> 0)); // 6ea1a0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea1a1: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea1a6: mov cl, byte ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea1a8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea1ab: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea1ad: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea1af: mov byte ptr [esi], cl
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea1b1: mov ecx, dword ptr [esp + 0x38]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x4); // 6ea1b5: mov byte ptr [ecx], 4
        pc = 0x6ea3a6; continue; // 6ea1b8: jmp 0x6ea3a6
      case 0x6ea1bd:
        R.fpush(150.0); // 6ea1bd: fld qword ptr [0x968f50]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea1c3: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea1c7: call 0x945640
        R.push((R.eax >>> 0)); // 6ea1cc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea1cd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea1d2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea1d5: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea1d7: jne 0x6ea3a6
        pc = 0x6ea1dd; continue;
      case 0x6ea1dd:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ea1dd: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x7); // 6ea1df: mov byte ptr [esp + 0x3c], 7
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea1e4: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6ea1e7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea1e8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea1ed: mov cl, byte ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea1ef: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea1f2: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea1f4: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea1f6: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea1fa: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 6ea1fc: mov byte ptr [eax], 4
        pc = 0x6ea3a6; continue; // 6ea1ff: jmp 0x6ea3a6
      case 0x6ea204:
        R.fpush(150.0); // 6ea204: fld qword ptr [0x968f50]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea20a: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea20e: call 0x945640
        R.push((R.eax >>> 0)); // 6ea213: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea214: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea219: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea21c: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea21e: jne 0x6ea3a6
        pc = 0x6ea224; continue;
      case 0x6ea224:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ea224: xor ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea226: mov byte ptr [esp + 0x3c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea22b: mov cl, byte ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 6ea22e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea22f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea234: mov cl, byte ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6ea236: mov edx, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea23a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea23d: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea23f: add cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea241: mov byte ptr [esi], cl
        R.m.w8(((R.edx) | 0) >>> 0, 0x4); // 6ea243: mov byte ptr [edx], 4
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 6ea246: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea24a: je 0x6ea3a6
        pc = 0x6ea250; continue;
      case 0x6ea250:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ea250: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea254: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea256: je 0x6ea3a6
        pc = 0x6ea25c; continue;
      case 0x6ea25c:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6ea25c: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea25f: mov al, byte ptr [ecx + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ea262: cmp al, 1
        if (R.zf) { pc = 0x6ea16f; continue; } // 6ea264: je 0x6ea16f
        pc = 0x6ea26a; continue;
      case 0x6ea26a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ea26a: cmp al, 6
        if (!R.cL) { pc = 0x6ea277; continue; } // 6ea26c: jge 0x6ea277
        pc = 0x6ea26e; continue;
      case 0x6ea26e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea26e: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6ea270: add al, 2
        pc = 0x6ea3a4; continue; // 6ea272: jmp 0x6ea3a4
      case 0x6ea277:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6ea277: cmp al, 0xa
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6ea279: jge 0x6ea3a6
        pc = 0x6ea27f; continue;
      case 0x6ea27f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea27f: mov al, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea281: inc al
        pc = 0x6ea3a4; continue; // 6ea283: jmp 0x6ea3a4
      case 0x6ea288:
        R.fpush(150.0); // 6ea288: fld qword ptr [0x968f50]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea28e: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea292: call 0x945640
        R.push((R.eax >>> 0)); // 6ea297: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea298: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea29d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea2a0: test eax, eax
        if (R.zf) { pc = 0x6ea2d3; continue; } // 6ea2a2: je 0x6ea2d3
        pc = 0x6ea2a4; continue;
      case 0x6ea2a4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ea2a4: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea2a8: test eax, eax
        if (R.zf) { pc = 0x6ea3a6; continue; } // 6ea2aa: je 0x6ea3a6
        pc = 0x6ea2b0; continue;
      case 0x6ea2b0:
        R.ecx = ((R.eax >>> 0)) | 0; // 6ea2b0: mov ecx, eax
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ea2b2: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ea2b7: cmp ax, 1
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea2bb: jne 0x6ea3a6
        pc = 0x6ea2c1; continue;
      case 0x6ea2c1:
        R.push(0x5); // 6ea2c1: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea2c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea2c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea2cb: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea2cd: jne 0x6ea3a6
        pc = 0x6ea2d3; continue;
      case 0x6ea2d3:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ea2d3: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea2d5: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea2da: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6ea2dd: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea2de: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea2e3: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea2e6: inc al
        pc = 0x6ea2e8; continue;
      case 0x6ea2e8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea2e8: mov cl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea2ea: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea2ec: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea2f0: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 6ea2f2: mov byte ptr [eax], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea2f5: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6ea2f9: cmp al, 0xf
        pc = 0x6ea2fb; continue;
      case 0x6ea2fb:
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6ea2fb: jge 0x6ea3a6
        pc = 0x6ea301; continue;
      case 0x6ea301:
        pc = 0x6ea398; continue; // 6ea301: jmp 0x6ea398
      case 0x6ea306:
        R.fpush(100.0); // 6ea306: fld qword ptr [0x9688a8]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea30c: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea310: call 0x945640
        R.push((R.eax >>> 0)); // 6ea315: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea316: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea31b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea31e: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea320: jne 0x6ea3a6
        pc = 0x6ea326; continue;
      case 0x6ea326:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ea326: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea328: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea32d: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6ea330: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea331: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea336: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6ea338: add al, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea33a: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6ea33c: mov eax, dword ptr [esp + 0x3c]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea340: mov byte ptr [esi], cl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea342: add esp, 4
        R.m.w8(((R.eax) | 0) >>> 0, 0x7); // 6ea345: mov byte ptr [eax], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea348: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6ea34c: cmp al, 0xa
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6ea34e: jge 0x6ea3a6
        pc = 0x6ea350; continue;
      case 0x6ea350:
        pc = 0x6ea398; continue; // 6ea350: jmp 0x6ea398
      case 0x6ea352:
        R.fpush(10000.0); // 6ea352: fld qword ptr [0x968910]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x1c) | 0)); // 6ea358: fdiv qword ptr [esp + 0x1c]
        R.ftol(); // 6ea35c: call 0x945640
        R.push((R.eax >>> 0)); // 6ea361: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea362: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea367: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ea36a: test eax, eax
        if (!R.zf) { pc = 0x6ea3a6; continue; } // 6ea36c: jne 0x6ea3a6
        pc = 0x6ea36e; continue;
      case 0x6ea36e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ea36e: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 6ea370: mov byte ptr [esp + 0x3c], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea375: mov dl, byte ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 6ea378: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea379: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea37e: mov cl, byte ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea380: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea383: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ea385: add cl, al
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6ea387: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea38b: mov byte ptr [esi], cl
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 6ea38d: mov byte ptr [eax], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea390: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6ea394: cmp al, 0xa
        if (!R.cL) { pc = 0x6ea3a6; continue; } // 6ea396: jge 0x6ea3a6
        pc = 0x6ea398; continue;
      case 0x6ea398:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea398: movsx ecx, byte ptr [esi]
        R.push((R.ecx >>> 0)); // 6ea39b: push ecx
        pc = 0x6ea39c; continue;
      case 0x6ea39c:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea39c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea3a1: add esp, 4
        pc = 0x6ea3a4; continue;
      case 0x6ea3a4:
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea3a4: mov byte ptr [esi], al
        pc = 0x6ea3a6; continue;
      case 0x6ea3a6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ea3a6: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6ea3aa: mov edx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 6ea3ae: push edx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ea3af: mov ecx, dword ptr [eax]
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6ea3b1: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea3b6: test al, al
        if (R.zf) { pc = 0x6ea412; continue; } // 6ea3b8: je 0x6ea412
        pc = 0x6ea3ba; continue;
      case 0x6ea3ba:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea3ba: movsx ecx, byte ptr [esi]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ea3bd: mov dword ptr [esp + 0x34], ecx
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ea3c1: mov esi, dword ptr [esp + 0x2c]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ea3c5: fild dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 6ea3c9: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea3ca: mov ecx, esi
        R.st[0] = R.st[0] * 0.2; // 6ea3cc: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1.0; // 6ea3d2: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6ea3d8: fstp dword ptr [esp]
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6ea3db: call 0x716450
        R.push(0x0); // 6ea3e0: push 0
        R.push(0x1); // 6ea3e2: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea3e4: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 6ea3e6: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea3eb: test al, al
        if (R.zf) { pc = 0x6ea412; continue; } // 6ea3ed: je 0x6ea412
        pc = 0x6ea3ef; continue;
      case 0x6ea3ef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xff) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea3ef: mov al, byte ptr [esi + 0xff]
        R.push(0x0); // 6ea3f5: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea3f7: inc al
        R.push(0x1); // 6ea3f9: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea3fb: mov ecx, esi
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea3fd: mov byte ptr [esi + 0xff], al
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 6ea403: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea408: test al, al
        if (R.zf) { pc = 0x6ea412; continue; } // 6ea40a: je 0x6ea412
        pc = 0x6ea40c; continue;
      case 0x6ea40c:
        R.m.w32(((R.esi + 0x1a6) | 0) >>> 0, (R.edi >>> 0)); // 6ea40c: mov dword ptr [esi + 0x1a6], edi
        pc = 0x6ea412; continue;
      case 0x6ea412:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea412: mov al, byte ptr [esp + 0x3c]
        R.edi = (R.pop()) | 0; // 6ea416: pop edi
        R.esi = (R.pop()) | 0; // 6ea417: pop esi
        R.ebp = (R.pop()) | 0; // 6ea418: pop ebp
        R.ebx = (R.pop()) | 0; // 6ea419: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ea41a: add esp, 0x14
        return R.ret(7); // 6ea41d: ret 0x1c
      default: throw new Error(`f_6e9820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
