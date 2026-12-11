// 0x6c2880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2880;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2880:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6c2880: sub esp, 0xc
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2883: movsx edx, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6c2888: push ebx
        R.push((R.esi >>> 0)); // 6c2889: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c288a: lea eax, [edx*8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 6c2891: mov dword ptr [esp + 0xc], 0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2899: sub eax, edx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 6c289b: mov byte ptr [esp + 0xb], 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c28a0: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c28a3: sub eax, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c28a5: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c28a7: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c28aa: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c28b1; continue;
      case 0x6c28b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c28b1: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c28b4: test al, al
        if (R.cL) { pc = 0x6c2a1a; continue; } // 6c28b6: jl 0x6c2a1a
        pc = 0x6c28bc; continue;
      case 0x6c28bc:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c28bc: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c28be: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c28c3: test al, 1
        if (!R.zf) { pc = 0x6c2a1a; continue; } // 6c28c5: jne 0x6c2a1a
        pc = 0x6c28cb; continue;
      case 0x6c28cb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c28cb: test al, 2
        if (R.zf) { pc = 0x6c28d9; continue; } // 6c28cd: je 0x6c28d9
        pc = 0x6c28cf; continue;
      case 0x6c28cf:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f99999a); // 6c28cf: mov dword ptr [esp + 0x18], 0x3f99999a
        pc = 0x6c2956; continue; // 6c28d7: jmp 0x6c2956
      case 0x6c28d9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c28d9: test al, 4
        if (R.zf) { pc = 0x6c28e7; continue; } // 6c28db: je 0x6c28e7
        pc = 0x6c28dd; continue;
      case 0x6c28dd:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f99999a); // 6c28dd: mov dword ptr [esp + 0x18], 0x3f99999a
        pc = 0x6c2956; continue; // 6c28e5: jmp 0x6c2956
      case 0x6c28e7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c28e7: test al, 8
        if (R.zf) { pc = 0x6c28f5; continue; } // 6c28e9: je 0x6c28f5
        pc = 0x6c28eb; continue;
      case 0x6c28eb:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f266666); // 6c28eb: mov dword ptr [esp + 0x18], 0x3f266666
        pc = 0x6c2956; continue; // 6c28f3: jmp 0x6c2956
      case 0x6c28f5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c28f5: test al, 0x10
        if (R.zf) { pc = 0x6c2903; continue; } // 6c28f7: je 0x6c2903
        pc = 0x6c28f9; continue;
      case 0x6c28f9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f000000); // 6c28f9: mov dword ptr [esp + 0x18], 0x3f000000
        pc = 0x6c2956; continue; // 6c2901: jmp 0x6c2956
      case 0x6c2903:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c2903: test al, 0x20
        if (R.zf) { pc = 0x6c2911; continue; } // 6c2905: je 0x6c2911
        pc = 0x6c2907; continue;
      case 0x6c2907:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3eb33333); // 6c2907: mov dword ptr [esp + 0x18], 0x3eb33333
        pc = 0x6c2956; continue; // 6c290f: jmp 0x6c2956
      case 0x6c2911:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c2911: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x40, 32)) | 0; // 6c2913: and ecx, 0x40
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2916: test cx, cx
        if (R.zf) { pc = 0x6c2956; continue; } // 6c2919: je 0x6c2956
        pc = 0x6c291b; continue;
      case 0x6c291b:
        R.edx = ((R.eax >>> 0)) | 0; // 6c291b: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6c291d: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c2923: test dx, dx
        if (!R.zf) { pc = 0x6c293f; continue; } // 6c2926: jne 0x6c293f
        pc = 0x6c2928; continue;
      case 0x6c2928:
        R.edx = ((R.eax >>> 0)) | 0; // 6c2928: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 6c292a: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c2930: test dx, dx
        if (!R.zf) { pc = 0x6c293f; continue; } // 6c2933: jne 0x6c293f
        pc = 0x6c2935; continue;
      case 0x6c2935:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6c2935: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c293a: test ax, ax
        if (R.zf) { pc = 0x6c2949; continue; } // 6c293d: je 0x6c2949
        pc = 0x6c293f; continue;
      case 0x6c293f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3e800000); // 6c293f: mov dword ptr [esp + 0x18], 0x3e800000
        pc = 0x6c2956; continue; // 6c2947: jmp 0x6c2956
      case 0x6c2949:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c2949: test cx, cx
        if (R.zf) { pc = 0x6c2956; continue; } // 6c294c: je 0x6c2956
        pc = 0x6c294e; continue;
      case 0x6c294e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3e19999a); // 6c294e: mov dword ptr [esp + 0x18], 0x3e19999a
        pc = 0x6c2956; continue;
      case 0x6c2956:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c2956: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c2959: test eax, eax
        if (R.zf) { pc = 0x6c29e5; continue; } // 6c295b: je 0x6c29e5
        pc = 0x6c2961; continue;
      case 0x6c2961:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2961: mov cl, byte ptr [eax + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c2964: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c2975; continue; } // 6c2967: jle 0x6c2975
        pc = 0x6c2969; continue;
      case 0x6c2969:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c2969: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c296d: fmul dword ptr [0x96a33c]
        pc = 0x6c2995; continue; // 6c2973: jmp 0x6c2995
      case 0x6c2975:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6c2975: cmp cl, 0xa
        if (R.cLE) { pc = 0x6c2986; continue; } // 6c2978: jle 0x6c2986
        pc = 0x6c297a; continue;
      case 0x6c297a:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c297a: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6c297e: fmul dword ptr [0x96d3b8]
        pc = 0x6c2995; continue; // 6c2984: jmp 0x6c2995
      case 0x6c2986:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6c2986: cmp cl, 5
        if (!R.cL) { pc = 0x6c2999; continue; } // 6c2989: jge 0x6c2999
        pc = 0x6c298b; continue;
      case 0x6c298b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c298b: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c298f: fmul dword ptr [0x96b014]
        pc = 0x6c2995; continue;
      case 0x6c2995:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2995: fstp dword ptr [esp + 0x18]
        pc = 0x6c2999; continue;
      case 0x6c2999:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2999: mov cl, byte ptr [eax + 0x39]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6c299c: cmp cl, 0xf
        if (R.cLE) { pc = 0x6c29ad; continue; } // 6c299f: jle 0x6c29ad
        pc = 0x6c29a1; continue;
      case 0x6c29a1:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c29a1: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c29a5: fmul dword ptr [0x96a33c]
        pc = 0x6c29bc; continue; // 6c29ab: jmp 0x6c29bc
      case 0x6c29ad:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6c29ad: cmp cl, 5
        if (!R.cL) { pc = 0x6c29c0; continue; } // 6c29b0: jge 0x6c29c0
        pc = 0x6c29b2; continue;
      case 0x6c29b2:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c29b2: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c29b6: fmul dword ptr [0x96b014]
        pc = 0x6c29bc; continue;
      case 0x6c29bc:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6c29bc: fstp dword ptr [esp + 0x18]
        pc = 0x6c29c0; continue;
      case 0x6c29c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c29c0: mov al, byte ptr [eax + 0x3e]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6c29c3: cmp al, 0xf
        if (R.cLE) { pc = 0x6c29d3; continue; } // 6c29c5: jle 0x6c29d3
        pc = 0x6c29c7; continue;
      case 0x6c29c7:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c29c7: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6c29cb: fmul dword ptr [0x96a33c]
        pc = 0x6c29e1; continue; // 6c29d1: jmp 0x6c29e1
      case 0x6c29d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c29d3: cmp al, 5
        if (!R.cL) { pc = 0x6c29e5; continue; } // 6c29d5: jge 0x6c29e5
        pc = 0x6c29d7; continue;
      case 0x6c29d7:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6c29d7: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.949999988079071; // 6c29db: fmul dword ptr [0x96b014]
        pc = 0x6c29e1; continue;
      case 0x6c29e1:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6c29e1: fstp dword ptr [esp + 0x18]
        pc = 0x6c29e5; continue;
      case 0x6c29e5:
        R.push(0x19); // 6c29e5: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c29e7: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c29ec: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c29f0: mov al, byte ptr [esp + 0xf]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6c29f4: fild dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c29f8: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6c29fb: cmp al, 0xff
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6c29fd: fmul dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x6c2a0e; continue; } // 6c2a01: je 0x6c2a0e
        pc = 0x6c2a03; continue;
      case 0x6c2a03:
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); // 6c2a03: fcom dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c2a07: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c2a09: test ah, 0x41
        if (!R.zf) { pc = 0x6c2a18; continue; } // 6c2a0c: jne 0x6c2a18
        pc = 0x6c2a0e; continue;
      case 0x6c2a0e:
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2a0e: fstp dword ptr [esp + 0xc]
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c2a12: mov byte ptr [esp + 0xb], bl
        pc = 0x6c2a1a; continue; // 6c2a16: jmp 0x6c2a1a
      case 0x6c2a18:
        R.fpop(); // 6c2a18: fstp st(0)
        pc = 0x6c2a1a; continue;
      case 0x6c2a1a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c2a1a: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c2a1c: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c2a22: cmp bl, 0x14
        if (R.cL) { pc = 0x6c28b1; continue; } // 6c2a25: jl 0x6c28b1
        pc = 0x6c2a2b; continue;
      case 0x6c2a2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2a2b: mov al, byte ptr [esp + 0xb]
        R.esi = (R.pop()) | 0; // 6c2a2f: pop esi
        R.ebx = (R.pop()) | 0; // 6c2a30: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c2a31: add esp, 0xc
        return R.ret(1); // 6c2a34: ret 4
      default: throw new Error(`f_6c2880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
