// 0x6d4330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b73a0=3, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6d473c_1u = [0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x5, 0x90, 0x1c, 0x46, 0x6d, 0x0, 0x20, 0x46, 0x6d, 0x0, 0x24, 0x46, 0x6d, 0x0, 0x28, 0x46, 0x6d, 0x0, 0x2c, 0x46, 0x6d, 0x0, 0x30, 0x46, 0x6d, 0x0, 0x32, 0x46, 0x6d, 0x0, 0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x5, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0xc, 0x2, 0x0, 0x0, 0x56, 0x8b, 0xb4, 0x24, 0x14, 0x2, 0x0, 0x0, 0x85, 0xf6, 0x57, 0x75, 0x30, 0x8d, 0x44, 0x24, 0x14, 0x8d, 0x8c, 0x24, 0x14, 0x1, 0x0, 0x0, 0x50, 0x51, 0x56, 0x56, 0x68, 0x84, 0x58, 0xa1, 0x0, 0xe8, 0xf3, 0x4, 0x27, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x14, 0x8d, 0x84, 0x24, 0x14, 0x1, 0x0, 0x0, 0x68, 0x2c, 0x4a, 0x0, 0x0, 0x52, 0x50, 0xeb, 0x39, 0x8b, 0x84, 0x24, 0x1c, 0x2, 0x0, 0x0, 0x85, 0xc0, 0x75, 0x6c, 0x8d, 0x8c, 0x24, 0x14, 0x1, 0x0, 0x0, 0x8d, 0x54, 0x24, 0x14, 0x51, 0x52, 0x50];
const RO_6d4798_1u = [0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x5, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0xc, 0x2, 0x0, 0x0, 0x56, 0x8b, 0xb4, 0x24, 0x14, 0x2, 0x0, 0x0, 0x85, 0xf6, 0x57, 0x75, 0x30, 0x8d, 0x44, 0x24, 0x14, 0x8d, 0x8c, 0x24, 0x14, 0x1, 0x0, 0x0, 0x50, 0x51, 0x56, 0x56, 0x68, 0x84, 0x58, 0xa1, 0x0, 0xe8, 0xf3, 0x4, 0x27, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x14, 0x8d, 0x84, 0x24, 0x14, 0x1, 0x0, 0x0, 0x68, 0x2c, 0x4a, 0x0, 0x0, 0x52, 0x50, 0xeb, 0x39, 0x8b, 0x84, 0x24, 0x1c, 0x2, 0x0, 0x0, 0x85, 0xc0, 0x75, 0x6c, 0x8d, 0x8c, 0x24, 0x14, 0x1, 0x0, 0x0, 0x8d, 0x54, 0x24, 0x14, 0x51, 0x52, 0x50, 0x50, 0x68, 0x84, 0x58, 0xa1, 0x0, 0xe8, 0xb8, 0x4, 0x27, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x84, 0x24, 0x14, 0x1, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x14, 0x68, 0x32, 0x4a, 0x0, 0x0, 0x50, 0x51, 0xe8, 0xcf, 0x88, 0x23, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x2e, 0x4, 0x27, 0x0, 0x6a, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0xe, 0x3a, 0xf1, 0xff, 0x83, 0xc4, 0x24, 0xc7, 0x5, 0x34, 0x7a, 0xb6, 0x0, 0x0, 0x0, 0x0, 0x0, 0x32, 0xc0, 0x5f, 0x5e, 0x81, 0xc4, 0xc, 0x2, 0x0];

export function f_6d4330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d4330;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d4330:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6d4330: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 6d4333: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4334: mov bl, byte ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 6d4338: push ebp
        R.push((R.esi >>> 0)); // 6d4339: push esi
        R.push((R.edi >>> 0)); // 6d433a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6d433b: mov edi, ecx
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d433d: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d4342: movsx eax, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4345: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 6d4348: lea eax, [ecx + eax*4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d434b: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d4352: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6d4354: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d4357: sub edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4359: mov al, byte ptr [edi + edx*2 + 0x47af]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d4360: test al, al
        R.esi = (((R.edi + R.edx * 2 + 0x4796) | 0)) | 0; // 6d4362: lea esi, [edi + edx*2 + 0x4796]
        if (R.cL) { pc = 0x6d4712; continue; } // 6d4369: jl 0x6d4712
        pc = 0x6d436f; continue;
      case 0x6d436f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d436f: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4371: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6d4376: test al, 1
        if (!R.zf) { pc = 0x6d4712; continue; } // 6d4378: jne 0x6d4712
        pc = 0x6d437e; continue;
      case 0x6d437e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d437e: xor ecx, ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4380: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d4382: sete cl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6d4385: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d438c: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d438e: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d4391: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d4393: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4395: lea eax, [eax + eax*4]
        R.ebp = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d4398: lea ebp, [edi + eax*8 + 0x4796]
        R.edi = ((R.ebp >>> 0)) | 0; // 6d439f: mov edi, ebp
        pc = 0x6d43a1; continue;
      case 0x6d43a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d43a1: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d43a4: test al, al
        if (R.cL) { pc = 0x6d44ee; continue; } // 6d43a6: jl 0x6d44ee
        pc = 0x6d43ac; continue;
      case 0x6d43ac:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d43ac: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43ae: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6d43b3: test al, 2
        if (!R.zf) { pc = 0x6d43c2; continue; } // 6d43b5: jne 0x6d43c2
        pc = 0x6d43b7; continue;
      case 0x6d43b7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d43b7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43b9: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6d43be: test al, 4
        if (R.zf) { pc = 0x6d43d1; continue; } // 6d43c0: je 0x6d43d1
        pc = 0x6d43c2; continue;
      case 0x6d43c2:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d43c2: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43c4: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6d43c9: test al, 0x40
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d43cb: je 0x6d44ee
        pc = 0x6d43d1; continue;
      case 0x6d43d1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d43d1: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43d3: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6d43d8: test al, 8
        if (R.zf) { pc = 0x6d43eb; continue; } // 6d43da: je 0x6d43eb
        pc = 0x6d43dc; continue;
      case 0x6d43dc:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d43dc: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43de: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6d43e3: test al, 0x20
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d43e5: je 0x6d44ee
        pc = 0x6d43eb; continue;
      case 0x6d43eb:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d43eb: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43ed: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6d43f2: test al, 0x10
        if (R.zf) { pc = 0x6d4405; continue; } // 6d43f4: je 0x6d4405
        pc = 0x6d43f6; continue;
      case 0x6d43f6:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d43f6: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d43f8: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6d43fd: test al, 0x10
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d43ff: je 0x6d44ee
        pc = 0x6d4405; continue;
      case 0x6d4405:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d4405: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4407: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6d440c: test al, 0x20
        if (R.zf) { pc = 0x6d441f; continue; } // 6d440e: je 0x6d441f
        pc = 0x6d4410; continue;
      case 0x6d4410:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d4410: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4412: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6d4417: test al, 8
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d4419: je 0x6d44ee
        pc = 0x6d441f; continue;
      case 0x6d441f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d441f: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4421: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6d4426: test al, 0x40
        if (R.zf) { pc = 0x6d4444; continue; } // 6d4428: je 0x6d4444
        pc = 0x6d442a; continue;
      case 0x6d442a:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d442a: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d442c: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6d4431: test al, 4
        if (!R.zf) { pc = 0x6d4444; continue; } // 6d4433: jne 0x6d4444
        pc = 0x6d4435; continue;
      case 0x6d4435:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d4435: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4437: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6d443c: test al, 2
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d443e: je 0x6d44ee
        pc = 0x6d4444; continue;
      case 0x6d4444:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d4444: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4446: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6d444b: test al, 0x80
        if (R.zf) { pc = 0x6d4464; continue; } // 6d444d: je 0x6d4464
        pc = 0x6d444f; continue;
      case 0x6d444f:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d444f: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4451: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6d4456: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d445b: test ax, ax
        if (!R.zf) { pc = 0x6d453c; continue; } // 6d445e: jne 0x6d453c
        pc = 0x6d4464; continue;
      case 0x6d4464:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d4464: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4466: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6d446b: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d4470: test ax, ax
        if (R.zf) { pc = 0x6d448a; continue; } // 6d4473: je 0x6d448a
        pc = 0x6d4475; continue;
      case 0x6d4475:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d4475: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d4477: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6d447c: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d4481: test ax, ax
        if (!R.zf) { pc = 0x6d453c; continue; } // 6d4484: jne 0x6d453c
        pc = 0x6d448a; continue;
      case 0x6d448a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d448a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d448c: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6d4491: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d4496: test ax, ax
        if (R.zf) { pc = 0x6d44b0; continue; } // 6d4499: je 0x6d44b0
        pc = 0x6d449b; continue;
      case 0x6d449b:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d449b: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d449d: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6d44a2: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d44a7: test ax, ax
        if (!R.zf) { pc = 0x6d453c; continue; } // 6d44aa: jne 0x6d453c
        pc = 0x6d44b0; continue;
      case 0x6d44b0:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d44b0: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d44b2: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6d44b7: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d44bc: test ax, ax
        if (R.zf) { pc = 0x6d44d2; continue; } // 6d44bf: je 0x6d44d2
        pc = 0x6d44c1; continue;
      case 0x6d44c1:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d44c1: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d44c3: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6d44c8: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d44cd: test ax, ax
        if (!R.zf) { pc = 0x6d453c; continue; } // 6d44d0: jne 0x6d453c
        pc = 0x6d44d2; continue;
      case 0x6d44d2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d44d2: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d44d4: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6d44d9: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d44de: test ax, ax
        if (R.zf) { pc = 0x6d44ee; continue; } // 6d44e1: je 0x6d44ee
        pc = 0x6d44e3; continue;
      case 0x6d44e3:
        R.ecx = ((R.edi >>> 0)) | 0; // 6d44e3: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d44e5: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6d44ea: test al, 0x80
        if (!R.zf) { pc = 0x6d453c; continue; } // 6d44ec: jne 0x6d453c
        pc = 0x6d44ee; continue;
      case 0x6d44ee:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d44ee: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6d44f0: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6d44f6: cmp bl, 0x14
        if (R.cL) { pc = 0x6d43a1; continue; } // 6d44f9: jl 0x6d43a1
        pc = 0x6d44ff; continue;
      case 0x6d44ff:
        R.ecx = (((R.esp + 0x16) | 0)) | 0; // 6d44ff: lea ecx, [esp + 0x16]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6d4503: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6d4507: push ecx
        R.push((R.edx >>> 0)); // 6d4508: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d4509: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d450b: call 0x717410
        R.push((R.eax >>> 0)); // 6d4510: push eax
        R.call(0x5b73a0, { n: 3, thisEcx: false, calleeClean: false }); // 6d4511: call 0x5b73a0
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4516: movsx eax, word ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6d451b: add eax, -2
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d451e: add esp, 0xc
        R.sub((R.eax >>> 0), 0x3e, 32); // 6d4521: cmp eax, 0x3e
        if (!R.cBE) { pc = 0x6d4569; continue; } // 6d4524: ja 0x6d4569
        pc = 0x6d4526; continue;
      case 0x6d4526:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d4526: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6d473c_1u, 0x6d473c, 1, ((R.eax + 0x6d473c) | 0))) & 0xff) << 0)) | 0; // 6d4528: mov cl, byte ptr [eax + 0x6d473c]
        pc = [0x6d4535, 0x6d4548, 0x6d454f, 0x6d4556, 0x6d455d, 0x6d4564, 0x6d4569][R.ecx >>> 0]; continue; // 6d452e: jmp dword ptr [ecx*4 + 0x6d4720]
      case 0x6d4535:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6d4535: mov byte ptr [esp + 0x20], 0
        pc = 0x6d4569; continue; // 6d453a: jmp 0x6d4569
      case 0x6d453c:
        R.edi = (R.pop()) | 0; // 6d453c: pop edi
        R.esi = (R.pop()) | 0; // 6d453d: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d453e: mov al, bl
        R.ebp = (R.pop()) | 0; // 6d4540: pop ebp
        R.ebx = (R.pop()) | 0; // 6d4541: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d4542: add esp, 0xc
        return R.ret(2); // 6d4545: ret 8
      case 0x6d4548:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6d4548: mov byte ptr [esp + 0x20], 1
        pc = 0x6d4569; continue; // 6d454d: jmp 0x6d4569
      case 0x6d454f:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x2); // 6d454f: mov byte ptr [esp + 0x20], 2
        pc = 0x6d4569; continue; // 6d4554: jmp 0x6d4569
      case 0x6d4556:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x3); // 6d4556: mov byte ptr [esp + 0x20], 3
        pc = 0x6d4569; continue; // 6d455b: jmp 0x6d4569
      case 0x6d455d:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x4); // 6d455d: mov byte ptr [esp + 0x20], 4
        pc = 0x6d4569; continue; // 6d4562: jmp 0x6d4569
      case 0x6d4564:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x5); // 6d4564: mov byte ptr [esp + 0x20], 5
        pc = 0x6d4569; continue;
      case 0x6d4569:
        R.eax = (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4569: movsx eax, word ptr [esp + 0x16]
        R.sub((R.eax >>> 0), 0x200, 32); // 6d456e: cmp eax, 0x200
        if (!R.cLE) { pc = 0x6d459a; continue; } // 6d4573: jg 0x6d459a
        pc = 0x6d4575; continue;
      case 0x6d4575:
        if (R.zf) { pc = 0x6d4593; continue; } // 6d4575: je 0x6d4593
        pc = 0x6d4577; continue;
      case 0x6d4577:
        R.sub((R.eax >>> 0), 0x80, 32); // 6d4577: cmp eax, 0x80
        if (R.zf) { pc = 0x6d458c; continue; } // 6d457c: je 0x6d458c
        pc = 0x6d457e; continue;
      case 0x6d457e:
        R.sub((R.eax >>> 0), 0x100, 32); // 6d457e: cmp eax, 0x100
        if (!R.zf) { pc = 0x6d45b4; continue; } // 6d4583: jne 0x6d45b4
        pc = 0x6d4585; continue;
      case 0x6d4585:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x3); // 6d4585: mov byte ptr [esp + 0x11], 3
        pc = 0x6d45b4; continue; // 6d458a: jmp 0x6d45b4
      case 0x6d458c:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 6d458c: mov byte ptr [esp + 0x11], 1
        pc = 0x6d45b4; continue; // 6d4591: jmp 0x6d45b4
      case 0x6d4593:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x4); // 6d4593: mov byte ptr [esp + 0x11], 4
        pc = 0x6d45b4; continue; // 6d4598: jmp 0x6d45b4
      case 0x6d459a:
        R.sub((R.eax >>> 0), 0x400, 32); // 6d459a: cmp eax, 0x400
        if (R.zf) { pc = 0x6d45af; continue; } // 6d459f: je 0x6d45af
        pc = 0x6d45a1; continue;
      case 0x6d45a1:
        R.sub((R.eax >>> 0), 0x800, 32); // 6d45a1: cmp eax, 0x800
        if (!R.zf) { pc = 0x6d45b4; continue; } // 6d45a6: jne 0x6d45b4
        pc = 0x6d45a8; continue;
      case 0x6d45a8:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x7); // 6d45a8: mov byte ptr [esp + 0x11], 7
        pc = 0x6d45b4; continue; // 6d45ad: jmp 0x6d45b4
      case 0x6d45af:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x5); // 6d45af: mov byte ptr [esp + 0x11], 5
        pc = 0x6d45b4; continue;
      case 0x6d45b4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d45b4: mov bl, byte ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x447a0000); // 6d45b8: mov dword ptr [esp + 0x18], 0x447a0000
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 6d45c0: mov byte ptr [esp + 0x13], 0xff
        R.esi = ((R.ebp >>> 0)) | 0; // 6d45c5: mov esi, ebp
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6d45c7: mov byte ptr [esp + 0x12], 0
        pc = 0x6d45cc; continue;
      case 0x6d45cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d45cc: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d45cf: test al, al
        if (R.cL) { pc = 0x6d46ec; continue; } // 6d45d1: jl 0x6d46ec
        pc = 0x6d45d7; continue;
      case 0x6d45d7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d45d7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d45d9: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6d45de: test al, 1
        if (!R.zf) { pc = 0x6d46ec; continue; } // 6d45e0: jne 0x6d46ec
        pc = 0x6d45e6; continue;
      case 0x6d45e6:
        R.edx = (((R.esp + 0x16) | 0)) | 0; // 6d45e6: lea edx, [esp + 0x16]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6d45ea: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6d45ee: push edx
        R.push((R.eax >>> 0)); // 6d45ef: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6d45f0: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d45f2: call 0x717410
        R.push((R.eax >>> 0)); // 6d45f7: push eax
        R.call(0x5b73a0, { n: 3, thisEcx: false, calleeClean: false }); // 6d45f8: call 0x5b73a0
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d45fd: movsx eax, word ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6d4602: add eax, -2
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d4605: add esp, 0xc
        R.sub((R.eax >>> 0), 0x3e, 32); // 6d4608: cmp eax, 0x3e
        if (!R.cBE) { pc = 0x6d4632; continue; } // 6d460b: ja 0x6d4632
        pc = 0x6d460d; continue;
      case 0x6d460d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d460d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6d4798_1u, 0x6d4798, 1, ((R.eax + 0x6d4798) | 0))) & 0xff) << 0)) | 0; // 6d460f: mov cl, byte ptr [eax + 0x6d4798]
        pc = [0x6d461c, 0x6d4620, 0x6d4624, 0x6d4628, 0x6d462c, 0x6d4630, 0x6d4632][R.ecx >>> 0]; continue; // 6d4615: jmp dword ptr [ecx*4 + 0x6d477c]
      case 0x6d461c:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6d461c: mov bl, 6
        pc = 0x6d4632; continue; // 6d461e: jmp 0x6d4632
      case 0x6d4620:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6d4620: mov bl, 5
        pc = 0x6d4632; continue; // 6d4622: jmp 0x6d4632
      case 0x6d4624:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6d4624: mov bl, 4
        pc = 0x6d4632; continue; // 6d4626: jmp 0x6d4632
      case 0x6d4628:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6d4628: mov bl, 3
        pc = 0x6d4632; continue; // 6d462a: jmp 0x6d4632
      case 0x6d462c:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6d462c: mov bl, 2
        pc = 0x6d4632; continue; // 6d462e: jmp 0x6d4632
      case 0x6d4630:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d4630: mov bl, 1
        pc = 0x6d4632; continue;
      case 0x6d4632:
        R.eax = (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4632: movsx eax, word ptr [esp + 0x16]
        R.sub((R.eax >>> 0), 0x200, 32); // 6d4637: cmp eax, 0x200
        if (!R.cLE) { pc = 0x6d4663; continue; } // 6d463c: jg 0x6d4663
        pc = 0x6d463e; continue;
      case 0x6d463e:
        if (R.zf) { pc = 0x6d465c; continue; } // 6d463e: je 0x6d465c
        pc = 0x6d4640; continue;
      case 0x6d4640:
        R.sub((R.eax >>> 0), 0x80, 32); // 6d4640: cmp eax, 0x80
        if (R.zf) { pc = 0x6d4655; continue; } // 6d4645: je 0x6d4655
        pc = 0x6d4647; continue;
      case 0x6d4647:
        R.sub((R.eax >>> 0), 0x100, 32); // 6d4647: cmp eax, 0x100
        if (!R.zf) { pc = 0x6d467d; continue; } // 6d464c: jne 0x6d467d
        pc = 0x6d464e; continue;
      case 0x6d464e:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x5); // 6d464e: mov byte ptr [esp + 0x24], 5
        pc = 0x6d467d; continue; // 6d4653: jmp 0x6d467d
      case 0x6d4655:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x7); // 6d4655: mov byte ptr [esp + 0x24], 7
        pc = 0x6d467d; continue; // 6d465a: jmp 0x6d467d
      case 0x6d465c:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x4); // 6d465c: mov byte ptr [esp + 0x24], 4
        pc = 0x6d467d; continue; // 6d4661: jmp 0x6d467d
      case 0x6d4663:
        R.sub((R.eax >>> 0), 0x400, 32); // 6d4663: cmp eax, 0x400
        if (R.zf) { pc = 0x6d4678; continue; } // 6d4668: je 0x6d4678
        pc = 0x6d466a; continue;
      case 0x6d466a:
        R.sub((R.eax >>> 0), 0x800, 32); // 6d466a: cmp eax, 0x800
        if (!R.zf) { pc = 0x6d467d; continue; } // 6d466f: jne 0x6d467d
        pc = 0x6d4671; continue;
      case 0x6d4671:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x1); // 6d4671: mov byte ptr [esp + 0x24], 1
        pc = 0x6d467d; continue; // 6d4676: jmp 0x6d467d
      case 0x6d4678:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x3); // 6d4678: mov byte ptr [esp + 0x24], 3
        pc = 0x6d467d; continue;
      case 0x6d467d:
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d467d: movsx edx, byte ptr [esp + 0x24]
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4682: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d4687: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d4689: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6d468a: mov ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d468c: movsx eax, byte ptr [esp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d4691: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6d4693: sub ecx, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d4695: movsx edx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d4698: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6d469a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d469b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d469d: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d469f: test cl, cl
        if (R.cL) { pc = 0x6d46c4; continue; } // 6d46a1: jl 0x6d46c4
        pc = 0x6d46a3; continue;
      case 0x6d46a3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6d46a3: cmp cl, 8
        if (!R.cLE) { pc = 0x6d46c4; continue; } // 6d46a6: jg 0x6d46c4
        pc = 0x6d46a8; continue;
      case 0x6d46a8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d46a8: test al, al
        if (R.cL) { pc = 0x6d46c4; continue; } // 6d46aa: jl 0x6d46c4
        pc = 0x6d46ac; continue;
      case 0x6d46ac:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6d46ac: cmp al, 0xb
        if (!R.cLE) { pc = 0x6d46c4; continue; } // 6d46ae: jg 0x6d46c4
        pc = 0x6d46b0; continue;
      case 0x6d46b0:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d46b0: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d46b3: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6d46b6: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d46b9: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6d46bb: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6d46ca; continue; // 6d46c2: jmp 0x6d46ca
      case 0x6d46c4:
        R.fpush(1000.0); // 6d46c4: fld dword ptr [0x96d2dc]
        pc = 0x6d46ca; continue;
      case 0x6d46ca:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0xff, 8); // 6d46ca: cmp byte ptr [esp + 0x13], 0xff
        if (R.zf) { pc = 0x6d46dc; continue; } // 6d46cf: je 0x6d46dc
        pc = 0x6d46d1; continue;
      case 0x6d46d1:
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); // 6d46d1: fcom dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d46d5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d46d7: test ah, 1
        if (R.zf) { pc = 0x6d46ea; continue; } // 6d46da: je 0x6d46ea
        pc = 0x6d46dc; continue;
      case 0x6d46dc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d46dc: mov dl, byte ptr [esp + 0x12]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6d46e0: fstp dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d46e4: mov byte ptr [esp + 0x13], dl
        pc = 0x6d46ec; continue; // 6d46e8: jmp 0x6d46ec
      case 0x6d46ea:
        R.fpop(); // 6d46ea: fstp st(0)
        pc = 0x6d46ec; continue;
      case 0x6d46ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d46ec: mov al, byte ptr [esp + 0x12]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d46f0: add esi, 0x1be
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d46f6: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6d46f8: cmp al, 0x14
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d46fa: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x6d45cc; continue; } // 6d46fe: jl 0x6d45cc
        pc = 0x6d4704; continue;
      case 0x6d4704:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4704: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6d4708: pop edi
        R.esi = (R.pop()) | 0; // 6d4709: pop esi
        R.ebp = (R.pop()) | 0; // 6d470a: pop ebp
        R.ebx = (R.pop()) | 0; // 6d470b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d470c: add esp, 0xc
        return R.ret(2); // 6d470f: ret 8
      case 0x6d4712:
        R.edi = (R.pop()) | 0; // 6d4712: pop edi
        R.esi = (R.pop()) | 0; // 6d4713: pop esi
        R.ebp = (R.pop()) | 0; // 6d4714: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6d4715: or al, 0xff
        R.ebx = (R.pop()) | 0; // 6d4717: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d4718: add esp, 0xc
        return R.ret(2); // 6d471b: ret 8
      default: throw new Error(`f_6d4330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
