// 0x912ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 912db0=1tc, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_912ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x912ad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x912ad0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 912ad0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 912ad6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 912ad7: mov esi, ecx
        R.push(0xffffffff); // 912ad9: push -1
        R.call(0x912db0, { n: 1, thisEcx: true, calleeClean: true }); // 912adb: call 0x912db0
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 912ae0: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 912ae4: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 912ae7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 912aee: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 912af0: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 912af3: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 912af6: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 912af7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 912afc: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 912aff: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 912b05: test eax, eax
        if (!R.zf) { pc = 0x912b74; continue; } // 912b07: jne 0x912b74
        pc = 0x912b09; continue;
      case 0x912b09:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 912b09: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 912b0d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 912b14: push ecx
        R.push((R.edx >>> 0)); // 912b15: push edx
        R.push((R.eax >>> 0)); // 912b16: push eax
        R.push((R.eax >>> 0)); // 912b17: push eax
        R.push(0xad4680); // 912b18: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 912b1d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 912b22: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 912b25: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 912b29: lea ecx, [esp + 0x108]
        R.push(0x30d); // 912b30: push 0x30d
        R.push((R.eax >>> 0)); // 912b35: push eax
        R.push((R.ecx >>> 0)); // 912b36: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 912b37: call 0x90d130
        R.push((R.eax >>> 0)); // 912b3c: push eax
        R.push(0x9870e8); // 912b3d: push 0x9870e8
        R.push(0xae24d0); // 912b42: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 912b47: call 0x944c9f
        R.push(0x0); // 912b4c: push 0
        R.push(0xae24d0); // 912b4e: push 0xae24d0
        R.push(0x9870e0); // 912b53: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 912b58: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 912b5d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 912b60: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 912b6a: xor eax, eax
        R.esi = (R.pop()) | 0; // 912b6c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 912b6d: add esp, 0x204
        return R.ret(0); // 912b73: ret 
      case 0x912b74:
        R.push((R.ebx >>> 0)); // 912b74: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 912b75: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 912b77: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912b7c: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x912baf; continue; } // 912b80: jle 0x912baf
        pc = 0x912b82; continue;
      case 0x912b82:
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 912b82: mov eax, dword ptr [esi + 0xf7]
        R.push(0x0); // 912b88: push 0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912b8a: movsx edx, bl
        R.push(0x0); // 912b8d: push 0
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 912b8f: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 912b92: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 912b96: push ecx
        R.push((R.edx >>> 0)); // 912b97: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 912b98: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 912b9a: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 912b9f: inc bl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 912ba1: movsx ax, bl
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 912ba5: cmp ax, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912ba9: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x912b82; continue; } // 912bad: jl 0x912b82
        pc = 0x912baf; continue;
      case 0x912baf:
        R.ecx = ((R.esi >>> 0)) | 0; // 912baf: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 912bb1: call 0x684230
        R.ebx = (R.pop()) | 0; // 912bb6: pop ebx
        R.eax = (0x1) | 0; // 912bb7: mov eax, 1
        R.esi = (R.pop()) | 0; // 912bbc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 912bbd: add esp, 0x204
        return R.ret(0); // 912bc3: ret 
      default: throw new Error(`f_912ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
