// 0x716450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_716450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716450;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716450:
        R.fpush(R.f32(((R.esp + 0x4) | 0))); // 716450: fld dword ptr [esp + 4]
        R.st[0] = R.st[0] * R.f32(((R.ecx + 0x1a2) | 0)); // 716454: fmul dword ptr [ecx + 0x1a2]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 71645a: mov eax, dword ptr [ecx + 0x69]
        R.m.wf32(((R.ecx + 0x1a2) | 0) >>> 0, R.st[0]); // 71645d: fst dword ptr [ecx + 0x1a2]
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 716463: movsx edx, byte ptr [eax + 0x5d]
        R.eax = (0x19) | 0; // 716467: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71646c: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 71646e: shl eax, 1
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 716470: mov dword ptr [esp + 4], eax
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 716474: fild dword ptr [esp + 4]
        R.m.wf32(((R.esp + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 716478: fstp dword ptr [esp + 4]
        R.fcom(R.st[0], R.f32(((R.esp + 0x4) | 0))); // 71647c: fcom dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716480: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 716482: test ah, 0x41
        if (R.zf) { pc = 0x71648d; continue; } // 716485: je 0x71648d
        pc = 0x716487; continue;
      case 0x716487:
        R.fpop(); // 716487: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x4) | 0))); // 716489: fld dword ptr [esp + 4]
        pc = 0x71648d; continue;
      case 0x71648d:
        R.m.wf32(((R.ecx + 0x1a2) | 0) >>> 0, R.st[0]); // 71648d: fst dword ptr [ecx + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 716493: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716499: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71649b: test ah, 0x41
        if (!R.zf) { pc = 0x7164aa; continue; } // 71649e: jne 0x7164aa
        pc = 0x7164a0; continue;
      case 0x7164a0:
        R.m.w32(((R.ecx + 0x1a2) | 0) >>> 0, 0x42c80000); // 7164a0: mov dword ptr [ecx + 0x1a2], 0x42c80000
        pc = 0x7164aa; continue;
      case 0x7164aa:
        return R.ret(1); // 7164aa: ret 4
      default: throw new Error(`f_716450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
