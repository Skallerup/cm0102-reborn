// 0x6f56c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6f57e8_1u = [0x0, 0x2, 0x1, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x0, 0x2, 0x2, 0x1, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x8, 0x56, 0x8b, 0xf1, 0xc7, 0x44, 0x24, 0x4, 0x0, 0x0, 0x0, 0x0, 0xc7, 0x44, 0x24, 0x8, 0x0, 0x0, 0xf0, 0x3f, 0x8b, 0x46, 0x6d, 0x85, 0xc0, 0xf, 0x84, 0xdc, 0x2, 0x0, 0x0, 0x8b, 0x46, 0x69, 0x8b, 0x8, 0x51, 0x8b, 0xd, 0x28, 0x3d, 0xb6, 0x0, 0xe8, 0x8e, 0x6b, 0xf3, 0xff, 0x66, 0x3d, 0xe8, 0x3, 0x7e, 0x2c, 0x8b, 0x56, 0x69, 0x8b, 0xd, 0x28, 0x3d, 0xb6, 0x0, 0x8b, 0x2, 0x50, 0xe8, 0x77, 0x6b, 0xf3, 0xff, 0xf, 0xbf, 0xc8, 0x89, 0x4c, 0x24, 0x4, 0xdb, 0x44, 0x24, 0x4, 0xdc, 0xd, 0x8, 0xa6, 0x96, 0x0, 0xdc, 0x2d, 0xc0, 0x8d, 0x96, 0x0, 0xdd, 0x5c, 0x24, 0x4, 0x8a, 0x44, 0x24, 0x10, 0x84, 0xc0, 0xf, 0x85, 0xa6, 0x0, 0x0, 0x0, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x85, 0xc9, 0x74, 0x4a, 0x56, 0xe8, 0x30, 0xe0, 0xfc, 0xff, 0x66, 0x3d, 0x1, 0x0, 0x75, 0x3e, 0x8b, 0x56, 0x6d, 0xf, 0xbe, 0x42, 0x34, 0x83, 0xc0, 0xf, 0x8d, 0x4, 0x80, 0xd1, 0xe0, 0x89, 0x44, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0x4c, 0x24, 0x4, 0xd8, 0x46, 0x4d, 0xd9, 0x56, 0x4d, 0xdc, 0x1d, 0x10, 0x89, 0x96, 0x0, 0xdf, 0xe0, 0xf6, 0xc4, 0x41, 0xf, 0x85, 0x28, 0x2, 0x0, 0x0, 0xc7, 0x46, 0x4d, 0x0, 0x40, 0x1c, 0x46, 0xe9, 0x1c, 0x2, 0x0, 0x0, 0x8a, 0x46, 0x19, 0x84, 0xc0, 0xf, 0x8c, 0x11, 0x2, 0x0, 0x0, 0x8a, 0x46, 0x1f, 0x8b, 0x4e, 0x6d, 0x3c, 0xff, 0xf];

export function f_6f56c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f56c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f56c0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f56c0: mov ax, word ptr [esp + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6f56c5: cmp ax, 0xffff
        if (!R.zf) { pc = 0x6f573c; continue; } // 6f56c9: jne 0x6f573c
        pc = 0x6f56cb; continue;
      case 0x6f56cb:
        R.fpush(R.f32(((R.ecx + 0x4d) | 0))); // 6f56cb: fld dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 9500.0); R.fpop(); // 6f56ce: fcomp dword ptr [0x96d78c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f56d4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f56d6: test ah, 0x41
        if (!R.zf) { pc = 0x6f56e7; continue; } // 6f56d9: jne 0x6f56e7
        pc = 0x6f56db; continue;
      case 0x6f56db:
        R.fpush(R.f32(((R.esp + 0x4) | 0))); // 6f56db: fld dword ptr [esp + 4]
        R.st[0] = R.st[0] * 12.0; // 6f56df: fmul dword ptr [0x96d690]
        pc = 0x6f5725; continue; // 6f56e5: jmp 0x6f5725
      case 0x6f56e7:
        R.fpush(R.f32(((R.ecx + 0x4d) | 0))); // 6f56e7: fld dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 8750.0); R.fpop(); // 6f56ea: fcomp dword ptr [0x96d788]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f56f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f56f2: test ah, 0x41
        if (!R.zf) { pc = 0x6f5703; continue; } // 6f56f5: jne 0x6f5703
        pc = 0x6f56f7; continue;
      case 0x6f56f7:
        R.fpush(R.f32(((R.esp + 0x4) | 0))); // 6f56f7: fld dword ptr [esp + 4]
        R.st[0] = R.st[0] * 10.0; // 6f56fb: fmul dword ptr [0x968a78]
        pc = 0x6f5725; continue; // 6f5701: jmp 0x6f5725
      case 0x6f5703:
        R.fpush(R.f32(((R.ecx + 0x4d) | 0))); // 6f5703: fld dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 7750.0); R.fpop(); // 6f5706: fcomp dword ptr [0x96b040]
        R.fpush(R.f32(((R.esp + 0x4) | 0))); // 6f570c: fld dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5710: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f5712: test ah, 0x41
        if (!R.zf) { pc = 0x6f571f; continue; } // 6f5715: jne 0x6f571f
        pc = 0x6f5717; continue;
      case 0x6f5717:
        R.st[0] = R.st[0] * 8.0; // 6f5717: fmul dword ptr [0x96d784]
        pc = 0x6f5725; continue; // 6f571d: jmp 0x6f5725
      case 0x6f571f:
        R.st[0] = R.st[0] * 6.0; // 6f571f: fmul dword ptr [0x969084]
        pc = 0x6f5725; continue;
      case 0x6f5725:
        R.st[0] = R.st[0] * 0.09090909361839294; // 6f5725: fmul dword ptr [0x96d780]
        R.st[0] = R.f32(((R.ecx + 0x4d) | 0)) - R.st[0]; // 6f572b: fsubr dword ptr [ecx + 0x4d]
        R.m.wf32(((R.ecx + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f572e: fstp dword ptr [ecx + 0x4d]
        R.fpush(R.f32(((R.ecx + 0x4d) | 0))); // 6f5731: fld dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6f5734: fcomp dword ptr [0x968970]
        pc = 0x6f5794; continue; // 6f573a: jmp 0x6f5794
      case 0x6f573c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f573c: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0xffffffed, 32)) | 0; // 6f573f: add eax, -0x13
        R.sub((R.eax >>> 0), 0x1b, 32); // 6f5742: cmp eax, 0x1b
        if (!R.cBE) { pc = 0x6f57a5; continue; } // 6f5745: ja 0x6f57a5
        pc = 0x6f5747; continue;
      case 0x6f5747:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f5747: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f57e8_1u, 0x6f57e8, 1, ((R.eax + 0x6f57e8) | 0))) & 0xff) << 0)) | 0; // 6f5749: mov dl, byte ptr [eax + 0x6f57e8]
        pc = [0x6f5770, 0x6f5756, 0x6f57a5][R.edx >>> 0]; continue; // 6f574f: jmp dword ptr [edx*4 + 0x6f57dc]
      case 0x6f5756:
        R.fpush(R.f32(((R.ecx + 0xd5) | 0))); // 6f5756: fld dword ptr [ecx + 0xd5]
        R.st[0] = R.st[0] * 8.5; // 6f575c: fmul qword ptr [0x96a790]
        R.st[0] = 200.0 - R.st[0]; // 6f5762: fsubr qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.5454545454545454; // 6f5768: fmul qword ptr [0x96d778]
        pc = 0x6f5788; continue; // 6f576e: jmp 0x6f5788
      case 0x6f5770:
        R.fpush(R.f32(((R.ecx + 0xd5) | 0))); // 6f5770: fld dword ptr [ecx + 0xd5]
        R.st[0] = R.st[0] * 8.5; // 6f5776: fmul qword ptr [0x96a790]
        R.st[0] = 200.0 - R.st[0]; // 6f577c: fsubr qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.3818181818181818; // 6f5782: fmul qword ptr [0x96d770]
        pc = 0x6f5788; continue;
      case 0x6f5788:
        R.st[0] = R.f32(((R.ecx + 0x4d) | 0)) - R.st[0]; // 6f5788: fsubr dword ptr [ecx + 0x4d]
        R.m.wf32(((R.ecx + 0x4d) | 0) >>> 0, R.st[0]); // 6f578b: fst dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6f578e: fcomp dword ptr [0x968970]
        pc = 0x6f5794; continue;
      case 0x6f5794:
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5794: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f5796: test ah, 1
        if (R.zf) { pc = 0x6f57d7; continue; } // 6f5799: je 0x6f57d7
        pc = 0x6f579b; continue;
      case 0x6f579b:
        R.m.w32(((R.ecx + 0x4d) | 0) >>> 0, 0x0); // 6f579b: mov dword ptr [ecx + 0x4d], 0
        return R.ret(2); // 6f57a2: ret 8
      case 0x6f57a5:
        R.fpush(R.f32(((R.ecx + 0xd5) | 0))); // 6f57a5: fld dword ptr [ecx + 0xd5]
        R.st[0] = R.st[0] * 8.5; // 6f57ab: fmul qword ptr [0x96a790]
        R.st[0] = 200.0 - R.st[0]; // 6f57b1: fsubr qword ptr [0x96a648]
        R.st[0] = R.st[0] * 0.16363636363636364; // 6f57b7: fmul qword ptr [0x96d768]
        R.st[0] = R.f32(((R.ecx + 0x4d) | 0)) - R.st[0]; // 6f57bd: fsubr dword ptr [ecx + 0x4d]
        R.m.wf32(((R.ecx + 0x4d) | 0) >>> 0, R.st[0]); // 6f57c0: fst dword ptr [ecx + 0x4d]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6f57c3: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f57c9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f57cb: test ah, 1
        if (R.zf) { pc = 0x6f57d7; continue; } // 6f57ce: je 0x6f57d7
        pc = 0x6f57d0; continue;
      case 0x6f57d0:
        R.m.w32(((R.ecx + 0x4d) | 0) >>> 0, 0x0); // 6f57d0: mov dword ptr [ecx + 0x4d], 0
        pc = 0x6f57d7; continue;
      case 0x6f57d7:
        return R.ret(2); // 6f57d7: ret 8
      default: throw new Error(`f_6f56c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
