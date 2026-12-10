// 0x6978f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 547c10=2, 5a0590=1tc, 696570=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6978f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6978f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6978f0:
        R.push((R.ecx >>> 0)); // 6978f0: push ecx
        R.push((R.ebx >>> 0)); // 6978f1: push ebx
        R.push((R.esi >>> 0)); // 6978f2: push esi
        R.push((R.edi >>> 0)); // 6978f3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6978f4: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 6978f8: mov esi, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 6978fa: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6978fd: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 697900: lea eax, [eax + ecx*2]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 697903: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 697907: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 697908: mov ecx, esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69790a: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69790d: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 697912: lea ebx, [eax + edx*2]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 697915: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 697919: push edx
        R.push((R.edi >>> 0)); // 69791a: push edi
        R.call(0x696570, { n: 3, thisEcx: true, calleeClean: true }); // 69791b: call 0x696570
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 697920: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 697924: mov eax, dword ptr [edi + 8]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 697927: test cl, 1
        if (R.zf) { pc = 0x69794d; continue; } // 69792a: je 0x69794d
        pc = 0x69792c; continue;
      case 0x69792c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69792c: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69792e: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697931: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x6) | 0) >>> 0), 0xff83, 16)); // 697934: add word ptr [ecx + edx + 6], -0x7d
        R.edx = (((R.ecx + R.edx + 0x6) | 0)) | 0; // 69793a: lea edx, [ecx + edx + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69793e: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0xfe0c, 16)); // 697940: add word ptr [ecx + edx + 0x14], 0xfe0c
        R.ecx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 697947: lea ecx, [ecx + edx + 0x14]
        pc = 0x6979c0; continue; // 69794b: jmp 0x6979c0
      case 0x69794d:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 69794d: test cl, 2
        if (R.zf) { pc = 0x697973; continue; } // 697950: je 0x697973
        pc = 0x697952; continue;
      case 0x697952:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697952: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697954: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697957: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x6) | 0) >>> 0), 0xffe7, 16)); // 69795a: add word ptr [ecx + edx + 6], -0x19
        R.edx = (((R.ecx + R.edx + 0x6) | 0)) | 0; // 697960: lea edx, [ecx + edx + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697964: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0xff06, 16)); // 697966: add word ptr [ecx + edx + 0x14], 0xff06
        R.ecx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 69796d: lea ecx, [ecx + edx + 0x14]
        pc = 0x6979c0; continue; // 697971: jmp 0x6979c0
      case 0x697973:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 697973: test cl, 4
        if (!R.zf) { pc = 0x6979c4; continue; } // 697976: jne 0x6979c4
        pc = 0x697978; continue;
      case 0x697978:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 697978: test cl, 8
        if (R.zf) { pc = 0x69799d; continue; } // 69797b: je 0x69799d
        pc = 0x69797d; continue;
      case 0x69797d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69797d: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69797f: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697982: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x6) | 0) >>> 0), 0x19, 16)); // 697985: add word ptr [ecx + edx + 6], 0x19
        R.edx = (((R.ecx + R.edx + 0x6) | 0)) | 0; // 69798b: lea edx, [ecx + edx + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69798f: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0x19, 16)); // 697991: add word ptr [ecx + edx + 0x14], 0x19
        R.ecx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 697997: lea ecx, [ecx + edx + 0x14]
        pc = 0x6979c0; continue; // 69799b: jmp 0x6979c0
      case 0x69799d:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 69799d: test cl, 0x10
        if (R.zf) { pc = 0x6979c4; continue; } // 6979a0: je 0x6979c4
        pc = 0x6979a2; continue;
      case 0x6979a2:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6979a2: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6979a4: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6979a7: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x6) | 0) >>> 0), 0x4b, 16)); // 6979aa: add word ptr [ecx + edx + 6], 0x4b
        R.edx = (((R.ecx + R.edx + 0x6) | 0)) | 0; // 6979b0: lea edx, [ecx + edx + 6]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6979b4: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0x4b, 16)); // 6979b6: add word ptr [ecx + edx + 0x14], 0x4b
        R.ecx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 6979bc: lea ecx, [ecx + edx + 0x14]
        pc = 0x6979c0; continue;
      case 0x6979c0:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6979c0: mov ecx, dword ptr [esp + 0x14]
        pc = 0x6979c4; continue;
      case 0x6979c4:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 6979c4: test cl, 0x20
        if (R.zf) { pc = 0x6979e9; continue; } // 6979c7: je 0x6979e9
        pc = 0x6979c9; continue;
      case 0x6979c9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6979c9: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6979cb: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6979ce: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0xff9c, 16)); // 6979d1: add word ptr [ecx + edx + 0x14], -0x64
        R.edx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 6979d7: lea edx, [ecx + edx + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6979db: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x16) | 0) >>> 0), 0xff9c, 16)); // 6979dd: add word ptr [ecx + edx + 0x16], -0x64
        R.ecx = (((R.ecx + R.edx + 0x16) | 0)) | 0; // 6979e3: lea ecx, [ecx + edx + 0x16]
        pc = 0x697a44; continue; // 6979e7: jmp 0x697a44
      case 0x6979e9:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 6979e9: test cl, 0x40
        if (R.zf) { pc = 0x697a02; continue; } // 6979ec: je 0x697a02
        pc = 0x6979ee; continue;
      case 0x6979ee:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6979ee: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6979f1: lea edx, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6979f4: mov ecx, dword ptr [esi]
        R.m.w16(((R.edx + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.ecx + 0x16) | 0) >>> 0), 0x32, 16)); // 6979f6: add word ptr [edx + ecx + 0x16], 0x32
        R.ecx = (((R.edx + R.ecx + 0x16) | 0)) | 0; // 6979fc: lea ecx, [edx + ecx + 0x16]
        pc = 0x697a44; continue; // 697a00: jmp 0x697a44
      case 0x697a02:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 697a02: test cl, 0x80
        if (R.zf) { pc = 0x697a1b; continue; } // 697a05: je 0x697a1b
        pc = 0x697a07; continue;
      case 0x697a07:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697a07: lea edx, [eax + eax*8]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 697a0a: lea ecx, [eax + edx*8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a0d: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x16) | 0) >>> 0), 0xa, 16)); // 697a0f: add word ptr [ecx + edx + 0x16], 0xa
        R.ecx = (((R.ecx + R.edx + 0x16) | 0)) | 0; // 697a15: lea ecx, [ecx + edx + 0x16]
        pc = 0x697a44; continue; // 697a19: jmp 0x697a44
      case 0x697a1b:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x100, 32)) | 0; // 697a1b: and ecx, 0x100
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 697a21: test cx, cx
        if (R.zf) { pc = 0x697a44; continue; } // 697a24: je 0x697a44
        pc = 0x697a26; continue;
      case 0x697a26:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a26: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697a28: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 697a2b: lea ecx, [eax + ecx*8]
        R.m.w16(((R.ecx + R.edx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x16) | 0) >>> 0), 0xff9c, 16)); // 697a2e: add word ptr [ecx + edx + 0x16], -0x64
        R.edx = (((R.ecx + R.edx + 0x16) | 0)) | 0; // 697a34: lea edx, [ecx + edx + 0x16]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a38: mov edx, dword ptr [esi]
        R.m.w16(((R.ecx + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x14) | 0) >>> 0), 0xffce, 16)); // 697a3a: add word ptr [ecx + edx + 0x14], -0x32
        R.ecx = (((R.ecx + R.edx + 0x14) | 0)) | 0; // 697a40: lea ecx, [ecx + edx + 0x14]
        pc = 0x697a44; continue;
      case 0x697a44:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a44: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697a46: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 697a49: lea eax, [eax + ecx*8]
        R.sub(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0x1, 16); // 697a4c: cmp word ptr [eax + edx + 6], 1
        R.ecx = (((R.eax + R.edx + 0x6) | 0)) | 0; // 697a52: lea ecx, [eax + edx + 6]
        if (!R.cL) { pc = 0x697a5d; continue; } // 697a56: jge 0x697a5d
        pc = 0x697a58; continue;
      case 0x697a58:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1); // 697a58: mov word ptr [ecx], 1
        pc = 0x697a5d; continue;
      case 0x697a5d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a5d: mov ecx, dword ptr [esi]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x2710, 16); // 697a5f: cmp word ptr [eax + ecx + 6], 0x2710
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697a66: lea ecx, [eax + ecx + 6]
        if (R.cLE) { pc = 0x697a71; continue; } // 697a6a: jle 0x697a71
        pc = 0x697a6c; continue;
      case 0x697a6c:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 697a6c: mov word ptr [ecx], 0x2710
        pc = 0x697a71; continue;
      case 0x697a71:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697a71: mov edx, dword ptr [esi]
        R.sub(R.m.u16(((R.eax + R.edx + 0x16) | 0) >>> 0), 0xd8f0, 16); // 697a73: cmp word ptr [eax + edx + 0x16], 0xd8f0
        R.eax = (((R.eax + R.edx + 0x16) | 0)) | 0; // 697a7a: lea eax, [eax + edx + 0x16]
        if (!R.cLE) { pc = 0x697a85; continue; } // 697a7e: jg 0x697a85
        pc = 0x697a80; continue;
      case 0x697a80:
        R.m.w16(((R.eax) | 0) >>> 0, 0xd8f0); // 697a80: mov word ptr [eax], 0xd8f0
        pc = 0x697a85; continue;
      case 0x697a85:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 697a85: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697a88: test eax, eax
        if (R.zf) { pc = 0x697c2f; continue; } // 697a8a: je 0x697c2f
        pc = 0x697a90; continue;
      case 0x697a90:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 697a90: mov edi, dword ptr [eax]
        R.push((R.eax >>> 0)); // 697a92: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 697a93: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697a98: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697a9b: test eax, eax
        if (!R.zf) { pc = 0x697c2f; continue; } // 697a9d: jne 0x697c2f
        pc = 0x697aa3; continue;
      case 0x697aa3:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 697aa3: mov eax, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 697aa6: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 697aac: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 697aad: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697ab2: test eax, eax
        if (R.zf) { pc = 0x697ac3; continue; } // 697ab4: je 0x697ac3
        pc = 0x697ab6; continue;
      case 0x697ab6:
        R.sub(R.m.u8(((R.eax + 0x165) | 0) >>> 0), 0x1, 8); // 697ab6: cmp byte ptr [eax + 0x165], 1
        if (R.zf) { pc = 0x697c2f; continue; } // 697abd: je 0x697c2f
        pc = 0x697ac3; continue;
      case 0x697ac3:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 697ac3: mov eax, dword ptr [esp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 697ac7: test al, 1
        if (R.zf) { pc = 0x697aec; continue; } // 697ac9: je 0x697aec
        pc = 0x697acb; continue;
      case 0x697acb:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697acb: mov edx, dword ptr [esi]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 697acd: lea ecx, [edi + edi*8]
        R.eax = (((R.edi + R.ecx * 8) | 0)) | 0; // 697ad0: lea eax, [edi + ecx*8]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0xff83, 16)); // 697ad3: add word ptr [eax + edx + 6], -0x7d
        R.ecx = (((R.eax + R.edx + 0x6) | 0)) | 0; // 697ad9: lea ecx, [eax + edx + 6]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697add: mov ecx, dword ptr [esi]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xfe0c, 16)); // 697adf: add word ptr [eax + ecx + 0x14], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697ae6: lea eax, [eax + ecx + 0x14]
        pc = 0x697b5b; continue; // 697aea: jmp 0x697b5b
      case 0x697aec:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 697aec: test al, 2
        if (R.zf) { pc = 0x697b11; continue; } // 697aee: je 0x697b11
        pc = 0x697af0; continue;
      case 0x697af0:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697af0: mov ecx, dword ptr [esi]
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 697af2: lea edx, [edi + edi*8]
        R.eax = (((R.edi + R.edx * 8) | 0)) | 0; // 697af5: lea eax, [edi + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffe7, 16)); // 697af8: add word ptr [eax + ecx + 6], -0x19
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697afe: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697b00: lea ecx, [eax + ecx + 6]
        R.m.w16(((R.eax + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x14) | 0) >>> 0), 0xff06, 16)); // 697b04: add word ptr [eax + edx + 0x14], 0xff06
        R.eax = (((R.eax + R.edx + 0x14) | 0)) | 0; // 697b0b: lea eax, [eax + edx + 0x14]
        pc = 0x697b5b; continue; // 697b0f: jmp 0x697b5b
      case 0x697b11:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 697b11: test al, 4
        if (!R.zf) { pc = 0x697b5f; continue; } // 697b13: jne 0x697b5f
        pc = 0x697b15; continue;
      case 0x697b15:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 697b15: test al, 8
        if (R.zf) { pc = 0x697b39; continue; } // 697b17: je 0x697b39
        pc = 0x697b19; continue;
      case 0x697b19:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b19: mov ecx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697b1b: lea eax, [edi + edi*8]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 697b1e: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x19, 16)); // 697b21: add word ptr [eax + ecx + 6], 0x19
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b27: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697b29: lea ecx, [eax + ecx + 6]
        R.m.w16(((R.eax + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x14) | 0) >>> 0), 0x19, 16)); // 697b2d: add word ptr [eax + edx + 0x14], 0x19
        R.eax = (((R.eax + R.edx + 0x14) | 0)) | 0; // 697b33: lea eax, [eax + edx + 0x14]
        pc = 0x697b5b; continue; // 697b37: jmp 0x697b5b
      case 0x697b39:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 697b39: test al, 0x10
        if (R.zf) { pc = 0x697b5f; continue; } // 697b3b: je 0x697b5f
        pc = 0x697b3d; continue;
      case 0x697b3d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b3d: mov ecx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697b3f: lea eax, [edi + edi*8]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 697b42: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x4b, 16)); // 697b45: add word ptr [eax + ecx + 6], 0x4b
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b4b: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697b4d: lea ecx, [eax + ecx + 6]
        R.m.w16(((R.eax + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x14) | 0) >>> 0), 0x4b, 16)); // 697b51: add word ptr [eax + edx + 0x14], 0x4b
        R.eax = (((R.eax + R.edx + 0x14) | 0)) | 0; // 697b57: lea eax, [eax + edx + 0x14]
        pc = 0x697b5b; continue;
      case 0x697b5b:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 697b5b: mov eax, dword ptr [esp + 0xc]
        pc = 0x697b5f; continue;
      case 0x697b5f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 697b5f: test al, 0x20
        if (R.zf) { pc = 0x697b83; continue; } // 697b61: je 0x697b83
        pc = 0x697b63; continue;
      case 0x697b63:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b63: mov ecx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697b65: lea eax, [edi + edi*8]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 697b68: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xff9c, 16)); // 697b6b: add word ptr [eax + ecx + 0x16], -0x64
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b71: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697b73: lea ecx, [eax + ecx + 0x16]
        R.m.w16(((R.eax + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x14) | 0) >>> 0), 0xffe7, 16)); // 697b77: add word ptr [eax + edx + 0x14], -0x19
        R.eax = (((R.eax + R.edx + 0x14) | 0)) | 0; // 697b7d: lea eax, [eax + edx + 0x14]
        pc = 0x697bdb; continue; // 697b81: jmp 0x697bdb
      case 0x697b83:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 697b83: test al, 0x40
        if (R.zf) { pc = 0x697ba7; continue; } // 697b85: je 0x697ba7
        pc = 0x697b87; continue;
      case 0x697b87:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b87: mov ecx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697b89: lea eax, [edi + edi*8]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 697b8c: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0x32, 16)); // 697b8f: add word ptr [eax + ecx + 0x16], 0x32
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697b95: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697b97: lea ecx, [eax + ecx + 0x16]
        R.m.w16(((R.eax + R.edx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x14) | 0) >>> 0), 0x19, 16)); // 697b9b: add word ptr [eax + edx + 0x14], 0x19
        R.eax = (((R.eax + R.edx + 0x14) | 0)) | 0; // 697ba1: lea eax, [eax + edx + 0x14]
        pc = 0x697bdb; continue; // 697ba5: jmp 0x697bdb
      case 0x697ba7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 697ba7: test al, 0x80
        if (R.zf) { pc = 0x697bbf; continue; } // 697ba9: je 0x697bbf
        pc = 0x697bab; continue;
      case 0x697bab:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697bab: mov edx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697bad: lea eax, [edi + edi*8]
        R.ecx = (((R.edi + R.eax * 8) | 0)) | 0; // 697bb0: lea ecx, [edi + eax*8]
        R.m.w16(((R.ecx + R.edx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x16) | 0) >>> 0), 0xa, 16)); // 697bb3: add word ptr [ecx + edx + 0x16], 0xa
        R.eax = (((R.ecx + R.edx + 0x16) | 0)) | 0; // 697bb9: lea eax, [ecx + edx + 0x16]
        pc = 0x697bdb; continue; // 697bbd: jmp 0x697bdb
      case 0x697bbf:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 697bbf: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 697bc4: test ax, ax
        if (R.zf) { pc = 0x697bdb; continue; } // 697bc7: je 0x697bdb
        pc = 0x697bc9; continue;
      case 0x697bc9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697bc9: mov edx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697bcb: lea eax, [edi + edi*8]
        R.ecx = (((R.edi + R.eax * 8) | 0)) | 0; // 697bce: lea ecx, [edi + eax*8]
        R.m.w16(((R.ecx + R.edx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.edx + 0x16) | 0) >>> 0), 0xff9c, 16)); // 697bd1: add word ptr [ecx + edx + 0x16], -0x64
        R.eax = (((R.ecx + R.edx + 0x16) | 0)) | 0; // 697bd7: lea eax, [ecx + edx + 0x16]
        pc = 0x697bdb; continue;
      case 0x697bdb:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697bdb: mov ecx, dword ptr [esi]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 697bdd: lea eax, [edi + edi*8]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 697be0: lea eax, [edi + eax*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1, 16); // 697be3: cmp word ptr [eax + ecx + 6], 1
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697be9: lea ecx, [eax + ecx + 6]
        if (!R.cL) { pc = 0x697bf4; continue; } // 697bed: jge 0x697bf4
        pc = 0x697bef; continue;
      case 0x697bef:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1); // 697bef: mov word ptr [ecx], 1
        pc = 0x697bf4; continue;
      case 0x697bf4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697bf4: mov edx, dword ptr [esi]
        R.sub(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0x2710, 16); // 697bf6: cmp word ptr [eax + edx + 6], 0x2710
        R.ecx = (((R.eax + R.edx + 0x6) | 0)) | 0; // 697bfd: lea ecx, [eax + edx + 6]
        if (R.cLE) { pc = 0x697c08; continue; } // 697c01: jle 0x697c08
        pc = 0x697c03; continue;
      case 0x697c03:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 697c03: mov word ptr [ecx], 0x2710
        pc = 0x697c08; continue;
      case 0x697c08:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697c08: mov ecx, dword ptr [esi]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xd8f0, 16); // 697c0a: cmp word ptr [eax + ecx + 0x16], 0xd8f0
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697c11: lea eax, [eax + ecx + 0x16]
        if (!R.cLE) { pc = 0x697c1c; continue; } // 697c15: jg 0x697c1c
        pc = 0x697c17; continue;
      case 0x697c17:
        R.m.w16(((R.eax) | 0) >>> 0, 0xd8f0); // 697c17: mov word ptr [eax], 0xd8f0
        pc = 0x697c1c; continue;
      case 0x697c1c:
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 697c1c: mov edx, dword ptr [ebx + 0x39]
        R.push((R.ebx >>> 0)); // 697c1f: push ebx
        R.eax = (R.m.u32(((R.edx + 0xbf) | 0) >>> 0)) | 0; // 697c20: mov eax, dword ptr [edx + 0xbf]
        R.push((R.eax >>> 0)); // 697c26: push eax
        R.call(0x547c10, { n: 2, thisEcx: false, calleeClean: false }); // 697c27: call 0x547c10
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 697c2c: add esp, 8
        pc = 0x697c2f; continue;
      case 0x697c2f:
        R.edi = (R.pop()) | 0; // 697c2f: pop edi
        R.esi = (R.pop()) | 0; // 697c30: pop esi
        R.ebx = (R.pop()) | 0; // 697c31: pop ebx
        R.ecx = (R.pop()) | 0; // 697c32: pop ecx
        return R.ret(1); // 697c33: ret 4
      default: throw new Error(`f_6978f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
