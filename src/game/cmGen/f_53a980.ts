// 0x53a980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a980;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53a980:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53a980: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53a984: mov ecx, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a988: mov dl, byte ptr [eax]
        R.m.w8(((R.ecx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a98a: mov byte ptr [ecx + 0xe], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a98d: mov dl, byte ptr [eax + 3]
        R.m.w8(((R.ecx + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a990: mov byte ptr [ecx + 0xf], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a993: mov dl, byte ptr [eax + 6]
        R.m.w8(((R.ecx + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a996: mov byte ptr [ecx + 0x12], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a999: mov dl, byte ptr [eax + 9]
        R.m.w8(((R.ecx + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a99c: mov byte ptr [ecx + 0x13], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a99f: mov dl, byte ptr [eax + 0xc]
        R.m.w8(((R.ecx + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9a2: mov byte ptr [ecx + 0x14], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9a5: mov dl, byte ptr [eax + 0xf]
        R.m.w8(((R.ecx + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9a8: mov byte ptr [ecx + 0x15], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9ab: mov dl, byte ptr [eax + 0x12]
        R.m.w8(((R.ecx + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9ae: mov byte ptr [ecx + 0x16], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9b1: mov dl, byte ptr [eax + 0x15]
        R.m.w8(((R.ecx + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9b4: mov byte ptr [ecx + 0x1a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9b7: mov dl, byte ptr [eax + 0x18]
        R.m.w8(((R.ecx + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9ba: mov byte ptr [ecx + 0x1c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9bd: mov dl, byte ptr [eax + 0x1b]
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9c0: mov byte ptr [ecx + 0x1d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9c3: mov dl, byte ptr [eax + 0x1e]
        R.m.w8(((R.ecx + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9c6: mov byte ptr [ecx + 0x1f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9c9: mov dl, byte ptr [eax + 0x21]
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9cc: mov byte ptr [ecx + 0x20], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9cf: mov dl, byte ptr [eax + 0x24]
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9d2: mov byte ptr [ecx + 0x22], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9d5: mov dl, byte ptr [eax + 0x27]
        R.m.w8(((R.ecx + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9d8: mov byte ptr [ecx + 0x11], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9db: mov dl, byte ptr [eax + 0x2a]
        R.m.w8(((R.ecx + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9de: mov byte ptr [ecx + 0x10], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9e1: mov dl, byte ptr [eax + 0x2d]
        R.m.w8(((R.ecx + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9e4: mov byte ptr [ecx + 0x17], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9e7: mov dl, byte ptr [eax + 0x30]
        R.m.w8(((R.ecx + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9ea: mov byte ptr [ecx + 0x18], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9ed: mov dl, byte ptr [eax + 0x33]
        R.m.w8(((R.ecx + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9f0: mov byte ptr [ecx + 0x19], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9f3: mov dl, byte ptr [eax + 0x36]
        R.m.w8(((R.ecx + 0x1b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9f6: mov byte ptr [ecx + 0x1b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9f9: mov dl, byte ptr [eax + 0x39]
        R.m.w8(((R.ecx + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a9fc: mov byte ptr [ecx + 0x1e], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a9ff: mov al, byte ptr [eax + 0x3c]
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53aa02: mov byte ptr [ecx + 0x21], al
        return R.ret(0); // 53aa05: ret 
      default: throw new Error(`f_53a980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
