// 0x412e40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_412e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x412e40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x412e40:
        R.eax = ((R.ecx >>> 0)) | 0; // 412e40: mov eax, ecx
        R.push((R.esi >>> 0)); // 412e42: push esi
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 412e43: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, 0x967864); // 412e47: mov dword ptr [eax], 0x967864
        R.esi = (R.m.u32(((0xae23e0) | 0) >>> 0)) | 0; // 412e4d: mov esi, dword ptr [0xae23e0]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 412e53: lea edx, [ecx + ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 412e56: add esi, ecx
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 412e58: lea edx, [edx + edx*4]
        R.ecx = (((R.esi + R.edx * 4) | 0)) | 0; // 412e5b: lea ecx, [esi + edx*4]
        R.esi = (R.pop()) | 0; // 412e5e: pop esi
        R.m.w32(((R.eax + 0x5) | 0) >>> 0, (R.ecx >>> 0)); // 412e5f: mov dword ptr [eax + 5], ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 412e62: mov ecx, dword ptr [esp + 0x18]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 412e66: cmp ecx, -1
        if (R.zf) { pc = 0x412e83; continue; } // 412e69: je 0x412e83
        pc = 0x412e6b; continue;
      case 0x412e6b:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 412e6b: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 412e6e: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 412e71: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 412e74: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 412e76: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 412e7c: add edx, ecx
        R.m.w32(((R.eax + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 412e7e: mov dword ptr [eax + 9], edx
        pc = 0x412e8a; continue; // 412e81: jmp 0x412e8a
      case 0x412e83:
        R.m.w32(((R.eax + 0x9) | 0) >>> 0, 0x0); // 412e83: mov dword ptr [eax + 9], 0
        pc = 0x412e8a; continue;
      case 0x412e8a:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 412e8a: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 412e8e: mov edx, dword ptr [esp + 8]
        R.m.w32(((R.eax + 0xd) | 0) >>> 0, (R.ecx >>> 0)); // 412e92: mov dword ptr [eax + 0xd], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 412e95: mov cx, word ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 412e9a: mov dword ptr [eax + 0x11], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 412e9d: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 412ea2: mov word ptr [eax + 0x15], cx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 412ea6: mov ecx, dword ptr [esp + 0x20]
        R.m.w16(((R.eax + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 412eaa: mov word ptr [eax + 0x17], dx
        R.m.w32(((R.eax + 0x19) | 0) >>> 0, (R.ecx >>> 0)); // 412eae: mov dword ptr [eax + 0x19], ecx
        return R.ret(8); // 412eb1: ret 0x20
      default: throw new Error(`f_412e40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
