// 0x7165b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7165b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7165b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7165b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7165b0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7165b4: test eax, eax
        if (R.zf) { pc = 0x7165f4; continue; } // 7165b6: je 0x7165f4
        pc = 0x7165b8; continue;
      case 0x7165b8:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x1a6) | 0) >>> 0), 32); // 7165b8: cmp eax, dword ptr [ecx + 0x1a6]
        if (!R.zf) { pc = 0x7165f4; continue; } // 7165be: jne 0x7165f4
        pc = 0x7165c0; continue;
      case 0x7165c0:
        R.fpush(R.f32(((R.ecx + 0x1a2) | 0))); // 7165c0: fld dword ptr [ecx + 0x1a2]
        R.eax = (((R.m.u8(((R.ecx + 0xff) | 0) >>> 0)) << 24 >> 24)) | 0; // 7165c6: movsx eax, byte ptr [ecx + 0xff]
        R.st[0] = R.st[0] * 0.01; // 7165cd: fmul qword ptr [0x967898]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 7165d3: add eax, 5
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7165d6: mov dword ptr [esp + 4], eax
        R.st[0] = R.st[0] + 0.75; // 7165da: fadd qword ptr [0x969040]
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7165e0: fild dword ptr [esp + 4]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7165e4: fmulp st(1)
        R.st[0] = R.st[0] * 2.5; // 7165e6: fmul qword ptr [0x968e18]
        R.ftol(); // 7165ec: call 0x945640
        return R.ret(1); // 7165f1: ret 4
      case 0x7165f4:
        R.fpush(R.f32(((R.ecx + 0x1a2) | 0))); // 7165f4: fld dword ptr [ecx + 0x1a2]
        R.ecx = (((R.m.u8(((R.ecx + 0xff) | 0) >>> 0)) << 24 >> 24)) | 0; // 7165fa: movsx ecx, byte ptr [ecx + 0xff]
        R.st[0] = R.st[0] * 0.01; // 716601: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 716607: mov dword ptr [esp + 4], ecx
        R.st[0] = R.st[0] + 0.75; // 71660b: fadd qword ptr [0x969040]
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 716611: fild dword ptr [esp + 4]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 716615: fmulp st(1)
        R.st[0] = R.st[0] + 5.0; // 716617: fadd qword ptr [0x9688a0]
        R.st[0] = R.st[0] * 0.5; // 71661d: fmul qword ptr [0x968968]
        R.ftol(); // 716623: call 0x945640
        return R.ret(1); // 716628: ret 4
      default: throw new Error(`f_7165b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
