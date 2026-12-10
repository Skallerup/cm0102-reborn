// 0x53a8b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a8b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a8b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53a8b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53a8b0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53a8b4: mov ecx, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8b8: movsx dx, byte ptr [eax + 0xe]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8bd: mov word ptr [ecx], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8c0: movsx dx, byte ptr [eax + 0xf]
        R.m.w16(((R.ecx + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8c5: mov word ptr [ecx + 3], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8c9: movsx dx, byte ptr [eax + 0x12]
        R.m.w16(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8ce: mov word ptr [ecx + 6], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8d2: movsx dx, byte ptr [eax + 0x13]
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8d7: mov word ptr [ecx + 9], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8db: movsx dx, byte ptr [eax + 0x14]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8e0: mov word ptr [ecx + 0xc], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8e4: movsx dx, byte ptr [eax + 0x15]
        R.m.w16(((R.ecx + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8e9: mov word ptr [ecx + 0xf], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x16) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8ed: movsx dx, byte ptr [eax + 0x16]
        R.m.w16(((R.ecx + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8f2: mov word ptr [ecx + 0x12], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8f6: movsx dx, byte ptr [eax + 0x1a]
        R.m.w16(((R.ecx + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a8fb: mov word ptr [ecx + 0x15], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a8ff: movsx dx, byte ptr [eax + 0x1c]
        R.m.w16(((R.ecx + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a904: mov word ptr [ecx + 0x18], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a908: movsx dx, byte ptr [eax + 0x1d]
        R.m.w16(((R.ecx + 0x1b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a90d: mov word ptr [ecx + 0x1b], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a911: movsx dx, byte ptr [eax + 0x1f]
        R.m.w16(((R.ecx + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a916: mov word ptr [ecx + 0x1e], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a91a: movsx dx, byte ptr [eax + 0x20]
        R.m.w16(((R.ecx + 0x21) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a91f: mov word ptr [ecx + 0x21], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a923: movsx dx, byte ptr [eax + 0x22]
        R.m.w16(((R.ecx + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a928: mov word ptr [ecx + 0x24], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53a92c: mov edx, dword ptr [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53a930: test edx, edx
        if (R.zf) { pc = 0x53a937; continue; } // 53a932: je 0x53a937
        pc = 0x53a934; continue;
      case 0x53a934:
        R.m.w8(((R.edx) | 0) >>> 0, 0xd); // 53a934: mov byte ptr [edx], 0xd
        pc = 0x53a937; continue;
      case 0x53a937:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a937: movsx dx, byte ptr [eax + 0x11]
        R.m.w16(((R.ecx + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a93c: mov word ptr [ecx + 0x27], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a940: movsx dx, byte ptr [eax + 0x10]
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a945: mov word ptr [ecx + 0x2a], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a949: movsx dx, byte ptr [eax + 0x17]
        R.m.w16(((R.ecx + 0x2d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a94e: mov word ptr [ecx + 0x2d], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a952: movsx dx, byte ptr [eax + 0x18]
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a957: mov word ptr [ecx + 0x30], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a95b: movsx dx, byte ptr [eax + 0x19]
        R.m.w16(((R.ecx + 0x33) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a960: mov word ptr [ecx + 0x33], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a964: movsx dx, byte ptr [eax + 0x1b]
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a969: mov word ptr [ecx + 0x36], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a96d: movsx dx, byte ptr [eax + 0x1e]
        R.m.w16(((R.ecx + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a972: mov word ptr [ecx + 0x39], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a976: movsx ax, byte ptr [eax + 0x21]
        R.m.w16(((R.ecx + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53a97b: mov word ptr [ecx + 0x3c], ax
        return R.ret(0); // 53a97f: ret 
      default: throw new Error(`f_53a8b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
