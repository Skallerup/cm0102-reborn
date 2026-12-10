// 0x521e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_521e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x521e60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x521e60:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 521e60: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 521e64: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 521e68: sub esp, 8
        R.push((R.ebx >>> 0)); // 521e6b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 521e6c: mov ebx, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 521e70: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 521e71: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.ebx + R.ecx) | 0)) | 0; // 521e75: lea edx, [ebx + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 521e78: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 521e7c: push edx
        R.push((R.eax >>> 0)); // 521e7d: push eax
        R.push((R.ecx >>> 0)); // 521e7e: push ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 521e7f: lea ecx, [esp + 0x14]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 521e83: call 0x549f70
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 521e88: movsx eax, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 521e8d: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 521e91: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 521e94: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521e97: mov dx, word ptr [esp + 4]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 521e9c: lea eax, [ecx + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521e9f: mov cl, byte ptr [esp + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 521ea3: sub cl, bl
        R.ebx = (R.pop()) | 0; // 521ea5: pop ebx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 521ea6: mov word ptr [eax], dx
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 521ea9: mov byte ptr [eax + 2], cl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 521eac: add esp, 8
        return R.ret(0); // 521eaf: ret 
      default: throw new Error(`f_521e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
