// 0x8b4f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4f60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b4f60:
        R.push((R.ecx >>> 0)); // 8b4f60: push ecx
        R.push((R.ebx >>> 0)); // 8b4f61: push ebx
        R.push((R.esi >>> 0)); // 8b4f62: push esi
        R.push((R.edi >>> 0)); // 8b4f63: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8b4f64: mov edi, ecx
        R.eax = (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4f66: movsx eax, byte ptr [edi + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8b4f6a: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8b4f6e: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * -1.3; // 8b4f72: fmul qword ptr [0x96f878]
        R.ftol(); // 8b4f78: call 0x945640
        R.ecx = (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4f7d: movsx ecx, byte ptr [edi + 8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8b4f81: mov dword ptr [esp + 0xc], ecx
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 8b4f85: mov bx, ax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8b4f88: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 8b4f8c: fmul qword ptr [0x968968]
        R.ftol(); // 8b4f92: call 0x945640
        R.edx = (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4f97: movsx edx, byte ptr [edi + 7]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8b4f9b: mov dword ptr [esp + 0xc], edx
        R.esi = ((R.esi & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 8b4f9f: mov si, ax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8b4fa2: fild dword ptr [esp + 0xc]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 8b4fa6: sub esi, ebx
        R.st[0] = R.st[0] * -0.5; // 8b4fa8: fmul qword ptr [0x969540]
        R.ftol(); // 8b4fae: call 0x945640
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b4fb3: sub esi, eax
        R.eax = (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4fb5: movsx eax, byte ptr [edi + 6]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8b4fb9: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8b4fbd: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * -0.5; // 8b4fc1: fmul qword ptr [0x969540]
        R.ftol(); // 8b4fc7: call 0x945640
        R.ecx = (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4fcc: movsx ecx, byte ptr [edi + 5]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8b4fd0: mov dword ptr [esp + 0xc], ecx
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b4fd4: sub esi, eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8b4fd6: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * -0.5; // 8b4fda: fmul qword ptr [0x969540]
        R.ftol(); // 8b4fe0: call 0x945640
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8b4fe5: sub esi, eax
        R.sub(((R.esi >>> 0) & 0xffff), 0x64, 16); // 8b4fe7: cmp si, 0x64
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b4feb: movsx eax, si
        if (R.cL) { pc = 0x8b4ff5; continue; } // 8b4fee: jl 0x8b4ff5
        pc = 0x8b4ff0; continue;
      case 0x8b4ff0:
        R.eax = (0x64) | 0; // 8b4ff0: mov eax, 0x64
        pc = 0x8b4ff5; continue;
      case 0x8b4ff5:
        R.edi = (R.pop()) | 0; // 8b4ff5: pop edi
        R.esi = (R.pop()) | 0; // 8b4ff6: pop esi
        R.ebx = (R.pop()) | 0; // 8b4ff7: pop ebx
        R.ecx = (R.pop()) | 0; // 8b4ff8: pop ecx
        return R.ret(0); // 8b4ff9: ret 
      default: throw new Error(`f_8b4f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
