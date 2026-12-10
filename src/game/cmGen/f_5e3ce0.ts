// 0x5e3ce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3ce0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3ce0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3ce0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x7c, 32)) | 0; // 5e3ce5: sub esp, 0x7c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3ce8: test eax, eax
        R.push((R.ebx >>> 0)); // 5e3cea: push ebx
        R.push((R.esi >>> 0)); // 5e3ceb: push esi
        R.push((R.edi >>> 0)); // 5e3cec: push edi
        if (!R.zf) { pc = 0x5e3dc2; continue; } // 5e3ced: jne 0x5e3dc2
        pc = 0x5e3cf3; continue;
      case 0x5e3cf3:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3cf3: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3cf8: test eax, eax
        if (R.zf) { pc = 0x5e3dc2; continue; } // 5e3cfa: je 0x5e3dc2
        pc = 0x5e3d00; continue;
      case 0x5e3d00:
        R.esi = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 5e3d00: mov esi, dword ptr [esp + 0x98]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e3d07: test esi, esi
        if (R.zf) { pc = 0x5e3dc2; continue; } // 5e3d09: je 0x5e3dc2
        pc = 0x5e3d0f; continue;
      case 0x5e3d0f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3d0f: xor eax, eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5e3d11: lea ecx, [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e3d15: mov al, byte ptr [esi + 1]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e3d18: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e3d1a: mov bl, byte ptr [esi]
        R.edi = ((R.eax >>> 0)) | 0; // 5e3d1c: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3d1e: mov eax, dword ptr [esp + 0x90]
        R.push((R.ecx >>> 0)); // 5e3d25: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3d26: mov ecx, dword ptr [esp + 0x90]
        R.edx = (((R.edi + R.eax + -0x1) | 0)) | 0; // 5e3d2d: lea edx, [edi + eax - 1]
        R.push((R.edx >>> 0)); // 5e3d31: push edx
        R.edx = (((R.ebx + R.ecx + -0x1) | 0)) | 0; // 5e3d32: lea edx, [ebx + ecx - 1]
        R.push((R.edx >>> 0)); // 5e3d36: push edx
        R.push((R.eax >>> 0)); // 5e3d37: push eax
        R.push((R.ecx >>> 0)); // 5e3d38: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e3d39: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e3d3e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3d41: test eax, eax
        if (R.zf) { pc = 0x5e3dc2; continue; } // 5e3d43: je 0x5e3dc2
        pc = 0x5e3d45; continue;
      case 0x5e3d45:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3d45: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3d4a: push 0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5e3d4c: lea edx, [esp + 0x20]
        R.push(0x21); // 5e3d50: push 0x21
        R.push((R.edx >>> 0)); // 5e3d52: push edx
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5e3d53: lea edx, [esp + 0x18]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x6c); // 5e3d57: mov dword ptr [esp + 0x28], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3d5f: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e3d61: push edx
        R.push((R.eax >>> 0)); // 5e3d62: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e3d63: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3d66: test eax, eax
        if (!R.zf) { pc = 0x5e3dc2; continue; } // 5e3d68: jne 0x5e3dc2
        pc = 0x5e3d6a; continue;
      case 0x5e3d6a:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e3d6a: mov ecx, dword ptr [esp + 0x40]
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 5e3d6e: lea eax, [edi - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3d71: test eax, eax
        if (R.cL) { pc = 0x5e3db2; continue; } // 5e3d73: jl 0x5e3db2
        pc = 0x5e3d75; continue;
      case 0x5e3d75:
        R.push((R.ebp >>> 0)); // 5e3d75: push ebp
        R.edi = (((R.ebx + -0x1) | 0)) | 0; // 5e3d76: lea edi, [ebx - 1]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5e3d79: add esi, 2
        R.ebp = (((R.eax + 0x1) | 0)) | 0; // 5e3d7c: lea ebp, [eax + 1]
        pc = 0x5e3d7f; continue;
      case 0x5e3d7f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3d7f: xor eax, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e3d81: test edi, edi
        if (R.cL) { pc = 0x5e3d9e; continue; } // 5e3d83: jl 0x5e3d9e
        pc = 0x5e3d85; continue;
      case 0x5e3d85:
        R.sub(R.m.u8(((R.esi + R.eax) | 0) >>> 0), 0x0, 8); // 5e3d85: cmp byte ptr [esi + eax], 0
        if (R.zf) { pc = 0x5e3d96; continue; } // 5e3d89: je 0x5e3d96
        pc = 0x5e3d8b; continue;
      case 0x5e3d8b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x98) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e3d8b: mov dx, word ptr [esp + 0x98]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e3d93: mov word ptr [ecx], dx
        pc = 0x5e3d96; continue;
      case 0x5e3d96:
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e3d96: add ecx, 2
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e3d99: inc eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e3d9a: cmp eax, edi
        if (R.cLE) { pc = 0x5e3d85; continue; } // 5e3d9c: jle 0x5e3d85
        pc = 0x5e3d9e; continue;
      case 0x5e3d9e:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e3d9e: mov eax, dword ptr [esp + 0x30]
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e3da2: add esi, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 5e3da4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3da5: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e3da7: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e3da9: sub eax, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 5e3dab: dec ebp
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5e3dac: lea ecx, [ecx + eax*2]
        if (!R.zf) { pc = 0x5e3d7f; continue; } // 5e3daf: jne 0x5e3d7f
        pc = 0x5e3db1; continue;
      case 0x5e3db1:
        R.ebp = (R.pop()) | 0; // 5e3db1: pop ebp
        pc = 0x5e3db2; continue;
      case 0x5e3db2:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3db2: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3db7: push 0
        R.push((R.eax >>> 0)); // 5e3db9: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3dba: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e3dbc: call dword ptr [ecx + 0x80]
        pc = 0x5e3dc2; continue;
      case 0x5e3dc2:
        R.edi = (R.pop()) | 0; // 5e3dc2: pop edi
        R.esi = (R.pop()) | 0; // 5e3dc3: pop esi
        R.ebx = (R.pop()) | 0; // 5e3dc4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7c, 32)) | 0; // 5e3dc5: add esp, 0x7c
        return R.ret(0); // 5e3dc8: ret 
      default: throw new Error(`f_5e3ce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
