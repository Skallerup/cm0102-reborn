// 0x9483a8 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 947b52=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9483a8(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9483a8;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9483a8:
        R.push((R.ebp >>> 0)); // 9483a8: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9483a9: mov ebp, esp
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 9483ab: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), -1, 32)); // 9483ae: dec dword ptr [ecx + 4]
        if (R.sf) { pc = 0x9483c1; continue; } // 9483b1: js 0x9483c1
        pc = 0x9483b3; continue;
      case 0x9483b3:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9483b3: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9483b5: mov al, byte ptr [ebp + 8]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9483b8: mov byte ptr [edx], al
        R.m.w32(((R.ecx) | 0) >>> 0, R.incdec(R.m.u32(((R.ecx) | 0) >>> 0), 1, 32)); // 9483ba: inc dword ptr [ecx]
        R.eax = (((R.eax >>> 0) & 0xff)) | 0; // 9483bc: movzx eax, al
        pc = 0x9483cc; continue; // 9483bf: jmp 0x9483cc
      case 0x9483c1:
        R.push((R.ecx >>> 0)); // 9483c1: push ecx
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9483c2: push dword ptr [ebp + 8]
        R.call(0x947b52, { n: 0, thisEcx: false, calleeClean: false }); // 9483c5: call 0x947b52
        R.ecx = (R.pop()) | 0; // 9483ca: pop ecx
        R.ecx = (R.pop()) | 0; // 9483cb: pop ecx
        pc = 0x9483cc; continue;
      case 0x9483cc:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9483cc: cmp eax, -1
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 9483cf: mov eax, dword ptr [ebp + 0x10]
        if (!R.zf) { pc = 0x9483d9; continue; } // 9483d2: jne 0x9483d9
        pc = 0x9483d4; continue;
      case 0x9483d4:
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | 0xffffffff, 32)); // 9483d4: or dword ptr [eax], 0xffffffff
        R.ebp = (R.pop()) | 0; // 9483d7: pop ebp
        return R.ret(0); // 9483d8: ret 
      case 0x9483d9:
        R.m.w32(((R.eax) | 0) >>> 0, R.incdec(R.m.u32(((R.eax) | 0) >>> 0), 1, 32)); // 9483d9: inc dword ptr [eax]
        R.ebp = (R.pop()) | 0; // 9483db: pop ebp
        return R.ret(0); // 9483dc: ret 
      default: throw new Error(`f_9483a8: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
