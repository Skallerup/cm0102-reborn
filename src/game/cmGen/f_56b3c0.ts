// 0x56b3c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56b3c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56b3c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56b3c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56b3c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56b3c6: push ebx
        R.push((R.esi >>> 0)); // 56b3c7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56b3c8: mov esi, ecx
        R.push(0xa8); // 56b3ca: push 0xa8
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x1c); // 56b3cf: mov word ptr [esi + 0x3e], 0x1c
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56b3d5: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56b3da: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b3dc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b3df: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56b3e1: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56b451; continue; } // 56b3e7: jne 0x56b451
        pc = 0x56b3e9; continue;
      case 0x56b3e9:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56b3e9: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56b3ed: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 56b3f4: push eax
        R.push((R.ecx >>> 0)); // 56b3f5: push ecx
        R.push((R.ebx >>> 0)); // 56b3f6: push ebx
        R.push((R.ebx >>> 0)); // 56b3f7: push ebx
        R.push(0x9c4180); // 56b3f8: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b3fd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b402: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56b405: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56b409: lea eax, [esp + 0x108]
        R.push(0x19f); // 56b410: push 0x19f
        R.push((R.edx >>> 0)); // 56b415: push edx
        R.push((R.eax >>> 0)); // 56b416: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56b417: call 0x90d130
        R.push((R.eax >>> 0)); // 56b41c: push eax
        R.push(0x9870e8); // 56b41d: push 0x9870e8
        R.push(0xae24d0); // 56b422: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56b427: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56b42c: push ebx
        R.push(0xae24d0); // 56b42d: push 0xae24d0
        R.push(0x9870e0); // 56b432: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56b437: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56b43c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56b43f: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 56b445: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 56b448: pop esi
        R.ebx = (R.pop()) | 0; // 56b449: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56b44a: add esp, 0x200
        return R.ret(0); // 56b450: ret 
      case 0x56b451:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56b451: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56b453: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x56b493; continue; } // 56b457: jle 0x56b493
        pc = 0x56b459; continue;
      case 0x56b459:
        R.push((R.ebp >>> 0)); // 56b459: push ebp
        R.push((R.edi >>> 0)); // 56b45a: push edi
        pc = 0x56b45b; continue;
      case 0x56b45b:
        R.edi = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 56b45b: mov edi, dword ptr [esi + 0xb2]
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56b461: mov ebp, dword ptr [esi + 0xa7]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b467: movsx ecx, dx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 56b46a: lea eax, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4 + 0x70) | 0) >>> 0)) | 0; // 56b46d: mov ecx, dword ptr [edi + ecx*4 + 0x70]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56b471: shl eax, 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56b473: inc edx
        R.m.w32(((R.eax + R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 56b474: mov dword ptr [eax + ebp], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56b477: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b47d: mov byte ptr [ecx + eax + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56b481: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b487: mov byte ptr [ecx + eax + 5], bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 56b48b: cmp dx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x56b45b; continue; } // 56b48f: jl 0x56b45b
        pc = 0x56b491; continue;
      case 0x56b491:
        R.edi = (R.pop()) | 0; // 56b491: pop edi
        R.ebp = (R.pop()) | 0; // 56b492: pop ebp
        pc = 0x56b493; continue;
      case 0x56b493:
        R.esi = (R.pop()) | 0; // 56b493: pop esi
        R.eax = (0x1) | 0; // 56b494: mov eax, 1
        R.ebx = (R.pop()) | 0; // 56b499: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56b49a: add esp, 0x200
        return R.ret(0); // 56b4a0: ret 
      default: throw new Error(`f_56b3c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
