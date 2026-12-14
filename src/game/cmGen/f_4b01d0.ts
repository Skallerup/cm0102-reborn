// 0x4b01d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b01d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b01d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b01d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b01d0: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), 0x3e8, 32); // 4b01d4: cmp eax, 0x3e8
        if (R.cL) { pc = 0x4b01e6; continue; } // 4b01d9: jl 0x4b01e6
        pc = 0x4b01db; continue;
      case 0x4b01db:
        R.sub((R.eax >>> 0), 0x3fb, 32); // 4b01db: cmp eax, 0x3fb
        if (R.cLE) { pc = 0x4b02cf; continue; } // 4b01e0: jle 0x4b02cf
        pc = 0x4b01e6; continue;
      case 0x4b01e6:
        R.sub((R.eax >>> 0), 0x473, 32); // 4b01e6: cmp eax, 0x473
        if (R.cL) { pc = 0x4b01fa; continue; } // 4b01eb: jl 0x4b01fa
        pc = 0x4b01ed; continue;
      case 0x4b01ed:
        R.sub((R.eax >>> 0), 0x474, 32); // 4b01ed: cmp eax, 0x474
        if (!R.cLE) { pc = 0x4b01fa; continue; } // 4b01f2: jg 0x4b01fa
        pc = 0x4b01f4; continue;
      case 0x4b01f4:
        R.eax = (0x410) | 0; // 4b01f4: mov eax, 0x410
        return R.ret(0); // 4b01f9: ret 
      case 0x4b01fa:
        R.sub((R.eax >>> 0), 0x475, 32); // 4b01fa: cmp eax, 0x475
        if (R.cL) { pc = 0x4b020e; continue; } // 4b01ff: jl 0x4b020e
        pc = 0x4b0201; continue;
      case 0x4b0201:
        R.sub((R.eax >>> 0), 0x479, 32); // 4b0201: cmp eax, 0x479
        if (!R.cLE) { pc = 0x4b020e; continue; } // 4b0206: jg 0x4b020e
        pc = 0x4b0208; continue;
      case 0x4b0208:
        R.eax = (0x47a) | 0; // 4b0208: mov eax, 0x47a
        return R.ret(0); // 4b020d: ret 
      case 0x4b020e:
        R.sub((R.eax >>> 0), 0x3fd, 32); // 4b020e: cmp eax, 0x3fd
        if (R.cL) { pc = 0x4b0222; continue; } // 4b0213: jl 0x4b0222
        pc = 0x4b0215; continue;
      case 0x4b0215:
        R.sub((R.eax >>> 0), 0x406, 32); // 4b0215: cmp eax, 0x406
        if (!R.cLE) { pc = 0x4b0222; continue; } // 4b021a: jg 0x4b0222
        pc = 0x4b021c; continue;
      case 0x4b021c:
        R.eax = (0xa) | 0; // 4b021c: mov eax, 0xa
        return R.ret(0); // 4b0221: ret 
      case 0x4b0222:
        R.sub((R.eax >>> 0), 0x407, 32); // 4b0222: cmp eax, 0x407
        if (R.cL) { pc = 0x4b0230; continue; } // 4b0227: jl 0x4b0230
        pc = 0x4b0229; continue;
      case 0x4b0229:
        R.sub((R.eax >>> 0), 0x40b, 32); // 4b0229: cmp eax, 0x40b
        if (R.cLE) { pc = 0x4b0237; continue; } // 4b022e: jle 0x4b0237
        pc = 0x4b0230; continue;
      case 0x4b0230:
        R.sub((R.eax >>> 0), 0x472, 32); // 4b0230: cmp eax, 0x472
        if (!R.zf) { pc = 0x4b023d; continue; } // 4b0235: jne 0x4b023d
        pc = 0x4b0237; continue;
      case 0x4b0237:
        R.eax = (0x14) | 0; // 4b0237: mov eax, 0x14
        return R.ret(0); // 4b023c: ret 
      case 0x4b023d:
        R.sub((R.eax >>> 0), 0x47e, 32); // 4b023d: cmp eax, 0x47e
        if (R.cL) { pc = 0x4b0251; continue; } // 4b0242: jl 0x4b0251
        pc = 0x4b0244; continue;
      case 0x4b0244:
        R.sub((R.eax >>> 0), 0x47f, 32); // 4b0244: cmp eax, 0x47f
        if (!R.cLE) { pc = 0x4b0251; continue; } // 4b0249: jg 0x4b0251
        pc = 0x4b024b; continue;
      case 0x4b024b:
        R.eax = (0x1e) | 0; // 4b024b: mov eax, 0x1e
        return R.ret(0); // 4b0250: ret 
      case 0x4b0251:
        R.sub((R.eax >>> 0), 0x41f, 32); // 4b0251: cmp eax, 0x41f
        if (R.cL) { pc = 0x4b025f; continue; } // 4b0256: jl 0x4b025f
        pc = 0x4b0258; continue;
      case 0x4b0258:
        R.sub((R.eax >>> 0), 0x42e, 32); // 4b0258: cmp eax, 0x42e
        if (R.cLE) { pc = 0x4b02cf; continue; } // 4b025d: jle 0x4b02cf
        pc = 0x4b025f; continue;
      case 0x4b025f:
        R.sub((R.eax >>> 0), 0x40c, 32); // 4b025f: cmp eax, 0x40c
        if (R.cL) { pc = 0x4b0273; continue; } // 4b0264: jl 0x4b0273
        pc = 0x4b0266; continue;
      case 0x4b0266:
        R.sub((R.eax >>> 0), 0x40e, 32); // 4b0266: cmp eax, 0x40e
        if (!R.cLE) { pc = 0x4b0273; continue; } // 4b026b: jg 0x4b0273
        pc = 0x4b026d; continue;
      case 0x4b026d:
        R.eax = (0x82) | 0; // 4b026d: mov eax, 0x82
        return R.ret(0); // 4b0272: ret 
      case 0x4b0273:
        R.sub((R.eax >>> 0), 0x413, 32); // 4b0273: cmp eax, 0x413
        if (R.zf) { pc = 0x4b02cf; continue; } // 4b0278: je 0x4b02cf
        pc = 0x4b027a; continue;
      case 0x4b027a:
        R.sub((R.eax >>> 0), 0x414, 32); // 4b027a: cmp eax, 0x414
        if (R.zf) { pc = 0x4b02cf; continue; } // 4b027f: je 0x4b02cf
        pc = 0x4b0281; continue;
      case 0x4b0281:
        R.sub((R.eax >>> 0), 0x47b, 32); // 4b0281: cmp eax, 0x47b
        if (R.zf) { pc = 0x4b02cf; continue; } // 4b0286: je 0x4b02cf
        pc = 0x4b0288; continue;
      case 0x4b0288:
        R.sub((R.eax >>> 0), 0x3fc, 32); // 4b0288: cmp eax, 0x3fc
        if (R.zf) { pc = 0x4b02cf; continue; } // 4b028d: je 0x4b02cf
        pc = 0x4b028f; continue;
      case 0x4b028f:
        R.sub((R.eax >>> 0), 0x43d, 32); // 4b028f: cmp eax, 0x43d
        if (R.cL) { pc = 0x4b02a3; continue; } // 4b0294: jl 0x4b02a3
        pc = 0x4b0296; continue;
      case 0x4b0296:
        R.sub((R.eax >>> 0), 0x444, 32); // 4b0296: cmp eax, 0x444
        if (!R.cLE) { pc = 0x4b02a3; continue; } // 4b029b: jg 0x4b02a3
        pc = 0x4b029d; continue;
      case 0x4b029d:
        R.eax = (0x449) | 0; // 4b029d: mov eax, 0x449
        return R.ret(0); // 4b02a2: ret 
      case 0x4b02a3:
        R.sub((R.eax >>> 0), 0x445, 32); // 4b02a3: cmp eax, 0x445
        if (R.cL) { pc = 0x4b02b7; continue; } // 4b02a8: jl 0x4b02b7
        pc = 0x4b02aa; continue;
      case 0x4b02aa:
        R.sub((R.eax >>> 0), 0x448, 32); // 4b02aa: cmp eax, 0x448
        if (!R.cLE) { pc = 0x4b02b7; continue; } // 4b02af: jg 0x4b02b7
        pc = 0x4b02b1; continue;
      case 0x4b02b1:
        R.eax = (0x44a) | 0; // 4b02b1: mov eax, 0x44a
        return R.ret(0); // 4b02b6: ret 
      case 0x4b02b7:
        R.sub((R.eax >>> 0), 0x44d, 32); // 4b02b7: cmp eax, 0x44d
        if (R.cL) { pc = 0x4b02cb; continue; } // 4b02bc: jl 0x4b02cb
        pc = 0x4b02be; continue;
      case 0x4b02be:
        R.sub((R.eax >>> 0), 0x450, 32); // 4b02be: cmp eax, 0x450
        if (!R.cLE) { pc = 0x4b02cb; continue; } // 4b02c3: jg 0x4b02cb
        pc = 0x4b02c5; continue;
      case 0x4b02c5:
        R.eax = (0x451) | 0; // 4b02c5: mov eax, 0x451
        return R.ret(0); // 4b02ca: ret 
      case 0x4b02cb:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4b02cb: or eax, 0xffffffff
        return R.ret(0); // 4b02ce: ret 
      case 0x4b02cf:
        R.eax = (0x41c) | 0; // 4b02cf: mov eax, 0x41c
        return R.ret(0); // 4b02d4: ret 
      default: throw new Error(`f_4b01d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
