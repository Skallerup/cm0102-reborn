// 0x6d5bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6d9e50=0, 8025e0=4tc, 90bde0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5bf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5bf0:
        R.push((R.ebx >>> 0)); // 6d5bf0: push ebx
        R.push((R.esi >>> 0)); // 6d5bf1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d5bf2: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6d5bf4: or eax, 0xffffffff
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d5bf7: xor ebx, ebx
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d5bf9: mov word ptr [esi + 0xa], ax
        R.m.w32(((R.esi + 0x2d68) | 0) >>> 0, (R.eax >>> 0)); // 6d5bfd: mov dword ptr [esi + 0x2d68], eax
        R.eax = (0xad9c64) | 0; // 6d5c03: mov eax, 0xad9c64
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d5c08: mov word ptr [esi + 6], bx
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d5c0c: mov word ptr [esi + 8], bx
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d5c10: mov word ptr [esi + 0xc], bx
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6d5c14: mov word ptr [esi + 0xe], bx
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d5c18: mov byte ptr [esi + 5], bl
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d5c1b: mov byte ptr [esi + 2], bl
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 6d5c1e: mov byte ptr [esi], 1
        R.m.w8(((R.esi + 0x2db0) | 0) >>> 0, 0x7d); // 6d5c21: mov byte ptr [esi + 0x2db0], 0x7d
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0xff); // 6d5c28: mov byte ptr [esi + 1], 0xff
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d5c2c: mov byte ptr [esi + 3], bl
        R.m.w32(((R.esi + 0x2dac) | 0) >>> 0, (R.ebx >>> 0)); // 6d5c2f: mov dword ptr [esi + 0x2dac], ebx
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d5c35: mov byte ptr [esi + 4], bl
        R.m.w16(((0xb68670) | 0) >>> 0, 0x1); // 6d5c38: mov word ptr [0xb68670], 1
        R.m.w16(((0xb68672) | 0) >>> 0, 0x2bc); // 6d5c41: mov word ptr [0xb68672], 0x2bc
        R.m.w8(((0xb68674) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d5c4a: mov byte ptr [0xb68674], bl
        R.m.w32(((0xb68778) | 0) >>> 0, (R.eax >>> 0)); // 6d5c50: mov dword ptr [0xb68778], eax
        R.m.w32(((0xb6877c) | 0) >>> 0, (R.eax >>> 0)); // 6d5c55: mov dword ptr [0xb6877c], eax
        R.call(0x6d9e50, { n: 0, thisEcx: false, calleeClean: false }); // 6d5c5a: call 0x6d9e50
        R.eax = (((R.esi + 0x20) | 0)) | 0; // 6d5c5f: lea eax, [esi + 0x20]
        R.ecx = (((R.esi + 0x2d6c) | 0)) | 0; // 6d5c62: lea ecx, [esi + 0x2d6c]
        R.edx = (0x10) | 0; // 6d5c68: mov edx, 0x10
        pc = 0x6d5c6d; continue;
      case 0x6d5c6d:
        R.m.w8(((R.eax + -0x10) | 0) >>> 0, 0xff); // 6d5c6d: mov byte ptr [eax - 0x10], 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 6d5c71: mov byte ptr [eax], 0xff
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 6d5c74: mov dword ptr [ecx], ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6d5c76: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d5c79: inc eax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d5c7a: dec edx
        if (!R.zf) { pc = 0x6d5c6d; continue; } // 6d5c7b: jne 0x6d5c6d
        pc = 0x6d5c7d; continue;
      case 0x6d5c7d:
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6d5c7d: cmp byte ptr [esp + 0xc], bl
        if (R.zf) { pc = 0x6d5cbc; continue; } // 6d5c81: je 0x6d5cbc
        pc = 0x6d5c83; continue;
      case 0x6d5c83:
        R.push((R.edi >>> 0)); // 6d5c83: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5c84: mov di, word ptr [0xb77c7a]
        R.push(0x1); // 6d5c8b: push 1
        R.push(0xa159a0); // 6d5c8d: push 0xa159a0
        R.push(0x9c382c); // 6d5c92: push 0x9c382c
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d5c97: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d5c9c: add esp, 8
        R.push((R.eax >>> 0)); // 6d5c9f: push eax
        R.push(0x2); // 6d5ca0: push 2
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d5ca2: movsx eax, di
        R.ecx = (((R.eax + R.esi + 0x20) | 0)) | 0; // 6d5ca5: lea ecx, [eax + esi + 0x20]
        R.push((R.ecx >>> 0)); // 6d5ca9: push ecx
        R.ecx = (0xb74450) | 0; // 6d5caa: mov ecx, 0xb74450
        R.call(0x8025e0, { n: 4, thisEcx: true, calleeClean: true }); // 6d5caf: call 0x8025e0
        R.eax = ((R.esi >>> 0)) | 0; // 6d5cb4: mov eax, esi
        R.edi = (R.pop()) | 0; // 6d5cb6: pop edi
        R.esi = (R.pop()) | 0; // 6d5cb7: pop esi
        R.ebx = (R.pop()) | 0; // 6d5cb8: pop ebx
        return R.ret(1); // 6d5cb9: ret 4
      case 0x6d5cbc:
        R.eax = ((R.esi >>> 0)) | 0; // 6d5cbc: mov eax, esi
        R.esi = (R.pop()) | 0; // 6d5cbe: pop esi
        R.ebx = (R.pop()) | 0; // 6d5cbf: pop ebx
        return R.ret(1); // 6d5cc0: ret 4
      default: throw new Error(`f_6d5bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
