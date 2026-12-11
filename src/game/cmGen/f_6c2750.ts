// 0x6c2750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2750;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2750:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6c2750: sub esp, 0xc
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2753: movsx edx, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6c2758: push ebx
        R.push((R.esi >>> 0)); // 6c2759: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c275a: lea eax, [edx*8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 6c2761: mov dword ptr [esp + 0xc], 0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2769: sub eax, edx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 6c276b: mov byte ptr [esp + 0xb], 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c2770: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2773: sub eax, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c2775: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2777: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c277a: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c2781; continue;
      case 0x6c2781:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2781: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2784: test al, al
        if (R.cL) { pc = 0x6c285b; continue; } // 6c2786: jl 0x6c285b
        pc = 0x6c278c; continue;
      case 0x6c278c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c278c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c278e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c2793: test al, 1
        if (!R.zf) { pc = 0x6c285b; continue; } // 6c2795: jne 0x6c285b
        pc = 0x6c279b; continue;
      case 0x6c279b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c279b: test al, 2
        if (R.zf) { pc = 0x6c27a9; continue; } // 6c279d: je 0x6c27a9
        pc = 0x6c279f; continue;
      case 0x6c279f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3dcccccd); // 6c279f: mov dword ptr [esp + 0x18], 0x3dcccccd
        pc = 0x6c2826; continue; // 6c27a7: jmp 0x6c2826
      case 0x6c27a9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c27a9: test al, 4
        if (R.zf) { pc = 0x6c27b7; continue; } // 6c27ab: je 0x6c27b7
        pc = 0x6c27ad; continue;
      case 0x6c27ad:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3dcccccd); // 6c27ad: mov dword ptr [esp + 0x18], 0x3dcccccd
        pc = 0x6c2826; continue; // 6c27b5: jmp 0x6c2826
      case 0x6c27b7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c27b7: test al, 8
        if (R.zf) { pc = 0x6c27c5; continue; } // 6c27b9: je 0x6c27c5
        pc = 0x6c27bb; continue;
      case 0x6c27bb:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3e4ccccd); // 6c27bb: mov dword ptr [esp + 0x18], 0x3e4ccccd
        pc = 0x6c2826; continue; // 6c27c3: jmp 0x6c2826
      case 0x6c27c5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c27c5: test al, 0x10
        if (R.zf) { pc = 0x6c27d3; continue; } // 6c27c7: je 0x6c27d3
        pc = 0x6c27c9; continue;
      case 0x6c27c9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f000000); // 6c27c9: mov dword ptr [esp + 0x18], 0x3f000000
        pc = 0x6c2826; continue; // 6c27d1: jmp 0x6c2826
      case 0x6c27d3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c27d3: test al, 0x20
        if (R.zf) { pc = 0x6c27e1; continue; } // 6c27d5: je 0x6c27e1
        pc = 0x6c27d7; continue;
      case 0x6c27d7:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f400000); // 6c27d7: mov dword ptr [esp + 0x18], 0x3f400000
        pc = 0x6c2826; continue; // 6c27df: jmp 0x6c2826
      case 0x6c27e1:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c27e1: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x40, 32)) | 0; // 6c27e3: and ecx, 0x40
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c27e6: test cx, cx
        if (R.zf) { pc = 0x6c2826; continue; } // 6c27e9: je 0x6c2826
        pc = 0x6c27eb; continue;
      case 0x6c27eb:
        R.edx = ((R.eax >>> 0)) | 0; // 6c27eb: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6c27ed: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c27f3: test dx, dx
        if (!R.zf) { pc = 0x6c280f; continue; } // 6c27f6: jne 0x6c280f
        pc = 0x6c27f8; continue;
      case 0x6c27f8:
        R.edx = ((R.eax >>> 0)) | 0; // 6c27f8: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 6c27fa: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c2800: test dx, dx
        if (!R.zf) { pc = 0x6c280f; continue; } // 6c2803: jne 0x6c280f
        pc = 0x6c2805; continue;
      case 0x6c2805:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6c2805: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c280a: test ax, ax
        if (R.zf) { pc = 0x6c2819; continue; } // 6c280d: je 0x6c2819
        pc = 0x6c280f; continue;
      case 0x6c280f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f866666); // 6c280f: mov dword ptr [esp + 0x18], 0x3f866666
        pc = 0x6c2826; continue; // 6c2817: jmp 0x6c2826
      case 0x6c2819:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2819: test cx, cx
        if (R.zf) { pc = 0x6c2826; continue; } // 6c281c: je 0x6c2826
        pc = 0x6c281e; continue;
      case 0x6c281e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f800000); // 6c281e: mov dword ptr [esp + 0x18], 0x3f800000
        pc = 0x6c2826; continue;
      case 0x6c2826:
        R.push(0x19); // 6c2826: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2828: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c282d: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2831: mov al, byte ptr [esp + 0xf]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c2835: fild dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2839: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6c283c: cmp al, 0xff
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6c283e: fmul dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x6c284f; continue; } // 6c2842: je 0x6c284f
        pc = 0x6c2844; continue;
      case 0x6c2844:
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); // 6c2844: fcom dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c2848: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c284a: test ah, 0x41
        if (!R.zf) { pc = 0x6c2859; continue; } // 6c284d: jne 0x6c2859
        pc = 0x6c284f; continue;
      case 0x6c284f:
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6c284f: fstp dword ptr [esp + 0xc]
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c2853: mov byte ptr [esp + 0xb], bl
        pc = 0x6c285b; continue; // 6c2857: jmp 0x6c285b
      case 0x6c2859:
        R.fpop(); // 6c2859: fstp st(0)
        pc = 0x6c285b; continue;
      case 0x6c285b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c285b: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c285d: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c2863: cmp bl, 0x14
        if (R.cL) { pc = 0x6c2781; continue; } // 6c2866: jl 0x6c2781
        pc = 0x6c286c; continue;
      case 0x6c286c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c286c: mov al, byte ptr [esp + 0xb]
        R.esi = (R.pop()) | 0; // 6c2870: pop esi
        R.ebx = (R.pop()) | 0; // 6c2871: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c2872: add esp, 0xc
        return R.ret(1); // 6c2875: ret 4
      default: throw new Error(`f_6c2750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
