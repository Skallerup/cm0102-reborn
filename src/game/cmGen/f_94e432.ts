// 0x94e432 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94e432(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94e432;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94e432:
        R.push((R.ebp >>> 0)); // 94e432: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94e433: mov ebp, esp
        R.push(0xffffffff); // 94e435: push -1
        R.push(0x971668); // 94e437: push 0x971668
        R.push(0x94bf5c); // 94e43c: push 0x94bf5c
        R.eax = (0) | 0; // 94e441: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 94e447: push eax
        /* fs */ // 94e448: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 94e44f: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 94e452: push ebx
        R.push((R.esi >>> 0)); // 94e453: push esi
        R.push((R.edi >>> 0)); // 94e454: push edi
        R.m.w32(((R.ebp + -0x18) | 0) >>> 0, (R.esp >>> 0)); // 94e455: mov dword ptr [ebp - 0x18], esp
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 94e458: and dword ptr [ebp - 4], 0
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94e45c: mov eax, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 94e45f: mov eax, dword ptr [eax]
        R.push(0x1); // 94e461: push 1
        R.eax = (R.pop()) | 0; // 94e463: pop eax
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, (R.eax >>> 0)); // 94e464: mov dword ptr [ebp - 0x1c], eax
        pc = 0x94e482; continue; // 94e467: jmp 0x94e482
      case 0x94e482:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0xffffffff, 32)); // 94e482: or dword ptr [ebp - 4], 0xffffffff
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 94e486: mov ecx, dword ptr [ebp - 0x10]
        /* fs */ // 94e489: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 94e490: pop edi
        R.esi = (R.pop()) | 0; // 94e491: pop esi
        R.ebx = (R.pop()) | 0; // 94e492: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 94e493: leave 
        return R.ret(1); // 94e494: ret 4
      default: throw new Error(`f_94e432: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
