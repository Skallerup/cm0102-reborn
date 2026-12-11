// 0x6c4130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4130;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4130:
        R.push((R.ebx >>> 0)); // 6c4130: push ebx
        R.push((R.esi >>> 0)); // 6c4131: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6c4132: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6c4134: mov ecx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c4138: mov eax, dword ptr [esi + 0xf582]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c413e: mov bl, byte ptr [ecx + 0x103]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c4144: cmp ecx, eax
        if (!R.zf) { pc = 0x6c414f; continue; } // 6c4146: jne 0x6c414f
        pc = 0x6c4148; continue;
      case 0x6c4148:
        R.esi = (R.pop()) | 0; // 6c4148: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4149: xor al, al
        R.ebx = (R.pop()) | 0; // 6c414b: pop ebx
        return R.ret(1); // 6c414c: ret 4
      case 0x6c414f:
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c414f: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c4154: cmp al, 1
        if (!R.zf) { pc = 0x6c4165; continue; } // 6c4156: jne 0x6c4165
        pc = 0x6c4158; continue;
      case 0x6c4158:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4158: mov al, byte ptr [esi + 0x8eb0]
        R.esi = (R.pop()) | 0; // 6c415e: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c415f: sub eax, ebx
        R.ebx = (R.pop()) | 0; // 6c4161: pop ebx
        return R.ret(1); // 6c4162: ret 4
      case 0x6c4165:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4165: mov cl, byte ptr [esi + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c416b: mov al, bl
        R.esi = (R.pop()) | 0; // 6c416d: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c416e: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 6c4170: pop ebx
        return R.ret(1); // 6c4171: ret 4
      default: throw new Error(`f_6c4130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
