// 0x915d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_915d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x915d40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x915d40:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 915d40: sub esp, 0x200
        R.eax = (0x18) | 0; // 915d46: mov eax, 0x18
        R.push((R.ebx >>> 0)); // 915d4b: push ebx
        R.push((R.esi >>> 0)); // 915d4c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 915d4d: mov esi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0xbb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 915d4f: movsx cx, byte ptr [esi + 0xbb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 915d57: sub eax, ecx
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 915d59: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 915d5d: movsx eax, ax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 915d60: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 915d63: shl edx, 1
        R.push((R.edx >>> 0)); // 915d65: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 915d66: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 915d6b: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 915d6d: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 915d70: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 915d72: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x915de2; continue; } // 915d78: jne 0x915de2
        pc = 0x915d7a; continue;
      case 0x915d7a:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 915d7a: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 915d7e: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 915d85: push eax
        R.push((R.ecx >>> 0)); // 915d86: push ecx
        R.push((R.ebx >>> 0)); // 915d87: push ebx
        R.push((R.ebx >>> 0)); // 915d88: push ebx
        R.push(0xad4850); // 915d89: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 915d8e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 915d93: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 915d96: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 915d9a: lea eax, [esp + 0x108]
        R.push(0x350); // 915da1: push 0x350
        R.push((R.edx >>> 0)); // 915da6: push edx
        R.push((R.eax >>> 0)); // 915da7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 915da8: call 0x90d130
        R.push((R.eax >>> 0)); // 915dad: push eax
        R.push(0x9870e8); // 915dae: push 0x9870e8
        R.push(0xae24d0); // 915db3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 915db8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 915dbd: push ebx
        R.push(0xae24d0); // 915dbe: push 0xae24d0
        R.push(0x9870e0); // 915dc3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 915dc8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 915dcd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 915dd0: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 915dd6: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 915dd9: pop esi
        R.ebx = (R.pop()) | 0; // 915dda: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915ddb: add esp, 0x200
        return R.ret(0); // 915de1: ret 
      case 0x915de2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 915de2: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 915de4: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x915e23; continue; } // 915de8: jle 0x915e23
        pc = 0x915dea; continue;
      case 0x915dea:
        R.push((R.ebp >>> 0)); // 915dea: push ebp
        R.push((R.edi >>> 0)); // 915deb: push edi
        pc = 0x915dec; continue;
      case 0x915dec:
        R.edi = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 915dec: mov edi, dword ptr [esi + 0xb2]
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 915df2: mov ebp, dword ptr [esi + 0xa7]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 915df8: movsx ecx, dx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 915dfb: lea eax, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 915dfe: mov ecx, dword ptr [edi + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 915e01: shl eax, 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 915e03: inc edx
        R.m.w32(((R.eax + R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 915e04: mov dword ptr [eax + ebp], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 915e07: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 915e0d: mov byte ptr [ecx + eax + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 915e11: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 915e17: mov byte ptr [ecx + eax + 5], bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 915e1b: cmp dx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x915dec; continue; } // 915e1f: jl 0x915dec
        pc = 0x915e21; continue;
      case 0x915e21:
        R.edi = (R.pop()) | 0; // 915e21: pop edi
        R.ebp = (R.pop()) | 0; // 915e22: pop ebp
        pc = 0x915e23; continue;
      case 0x915e23:
        R.esi = (R.pop()) | 0; // 915e23: pop esi
        R.eax = (0x1) | 0; // 915e24: mov eax, 1
        R.ebx = (R.pop()) | 0; // 915e29: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 915e2a: add esp, 0x200
        return R.ret(0); // 915e30: ret 
      default: throw new Error(`f_915d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
