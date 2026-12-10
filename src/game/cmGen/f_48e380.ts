// 0x48e380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48e380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48e380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48e380:
        R.sub(R.m.u8(((R.ecx + 0x44) | 0) >>> 0), 0xff, 8); // 48e380: cmp byte ptr [ecx + 0x44], 0xff
        if (R.zf) { pc = 0x48e3b5; continue; } // 48e384: je 0x48e3b5
        pc = 0x48e386; continue;
      case 0x48e386:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 48e386: mov eax, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 48e389: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 48e38f: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 48e391: mov ecx, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e394: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 48e398: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e399: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 48e39d: mov eax, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 48e39f: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e3a0: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 48e3a4: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e3a5: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 48e3a9: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e3aa: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 48e3ae: push edx
        R.callInd(R.m.u32(((R.eax + 0x68) | 0) >>> 0)); // 48e3af: call dword ptr [eax + 0x68]
        return R.ret(5); // 48e3b2: ret 0x14
      case 0x48e3b5:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48e3b5: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 48e3b9: mov ecx, dword ptr [ecx + 8]
        R.push((R.eax >>> 0)); // 48e3bc: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 48e3bd: call 0x4a4850
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e3c2: mov cl, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e3c6: mov dl, byte ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48e3ca: mov byte ptr [eax + 0x73], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e3cd: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 48e3d1: mov byte ptr [eax + 0x74], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48e3d4: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 48e3d7: ret 0x14
      default: throw new Error(`f_48e380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
