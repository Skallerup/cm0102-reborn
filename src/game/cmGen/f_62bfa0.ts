// 0x62bfa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 62e700=2tc, 631f90=1c, 68d1b0=0t, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62bfa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62bfa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62bfa0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 62bfa0: sub esp, 8
        R.push((R.ebx >>> 0)); // 62bfa3: push ebx
        R.push((R.ebp >>> 0)); // 62bfa4: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 62bfa5: mov ebp, ecx
        R.push((R.esi >>> 0)); // 62bfa7: push esi
        R.push((R.edi >>> 0)); // 62bfa8: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62bfa9: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62bfad: mov eax, dword ptr [ebp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bfb0: test eax, eax
        if (R.zf) { pc = 0x62bfdf; continue; } // 62bfb2: je 0x62bfdf
        pc = 0x62bfb4; continue;
      case 0x62bfb4:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 62bfb4: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 62bfb7: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62bfba: mov ecx, dword ptr [ebp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62bfbd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bfc2: test eax, eax
        if (R.zf) { pc = 0x62bfdf; continue; } // 62bfc4: je 0x62bfdf
        pc = 0x62bfc6; continue;
      case 0x62bfc6:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 62bfc6: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x62bfd3; continue; } // 62bfc8: jne 0x62bfd3
        pc = 0x62bfca; continue;
      case 0x62bfca:
        R.ecx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62bfca: mov ecx, dword ptr [ebp + 0x28]
        R.push((R.eax >>> 0)); // 62bfcd: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 62bfce: call 0x68d1f0
        pc = 0x62bfd3; continue;
      case 0x62bfd3:
        R.ecx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62bfd3: mov ecx, dword ptr [ebp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62bfd6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bfdb: test eax, eax
        if (!R.zf) { pc = 0x62bfc6; continue; } // 62bfdd: jne 0x62bfc6
        pc = 0x62bfdf; continue;
      case 0x62bfdf:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62bfdf: mov ecx, dword ptr [ebp]
        R.esi = ((R.edi >>> 0)) | 0; // 62bfe2: mov esi, edi
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 62bfe4: shl esi, 5
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 62bfe7: sub esi, edi
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 62bfe9: or ebx, 0xffffffff
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 62bfec: add esi, ecx
        R.sub(R.m.u32(((R.esi + 0xe) | 0) >>> 0), (R.ebx >>> 0), 32); // 62bfee: cmp dword ptr [esi + 0xe], ebx
        if (R.zf) { pc = 0x62c00f; continue; } // 62bff1: je 0x62c00f
        pc = 0x62bff3; continue;
      case 0x62bff3:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62bff3: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 62bff9: lea edx, [edi + edi*4]
        R.push(0x0); // 62bffc: push 0
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 62bffe: lea eax, [edi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62c001: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 62c004: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c007: mov ecx, ebp
        R.push((R.edx >>> 0)); // 62c009: push edx
        R.call(0x62e700, { n: 2, thisEcx: true, calleeClean: true }); // 62c00a: call 0x62e700
        pc = 0x62c00f; continue;
      case 0x62c00f:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62c00f: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 62c015: lea eax, [edi + edi*4]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 62c018: lea eax, [edi + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62c01b: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 62c01e: lea eax, [edx + ecx*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c021: mov ecx, ebp
        R.push((R.eax >>> 0)); // 62c023: push eax
        R.call(0x631f90, { n: 1, thisEcx: false, calleeClean: true }); // 62c024: call 0x631f90
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 62c029: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 62c02d: push 0xae2c90
        R.push((R.ecx >>> 0)); // 62c032: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 62c033: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62c035: call 0x417c10
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 62c03a: lea edx, [edi + edi*4]
        R.eax = (0x2710) | 0; // 62c03d: mov eax, 0x2710
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62c042: shl edx, 4
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62c045: mov word ptr [esi + 8], ax
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62c049: mov word ptr [esi + 0xa], ax
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, 0x0); // 62c04d: mov word ptr [esi + 0xc], 0
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.ebx >>> 0)); // 62c053: mov dword ptr [esi + 0xe], ebx
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62c056: mov byte ptr [esi + 0x12], bl
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 62c059: mov dword ptr [esi + 0x14], ebx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 62c05c: mov dword ptr [esi + 0x18], ebx
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62c05f: mov byte ptr [esi + 0x1d], bl
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 62c062: mov eax, dword ptr [0xae2d0c]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 62c067: sub edx, edi
        R.edi = (R.pop()) | 0; // 62c069: pop edi
        R.esi = (R.pop()) | 0; // 62c06a: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c06b: mov cl, byte ptr [edx + eax + 0xc]
        R.eax = (((R.edx + R.eax + 0xc) | 0)) | 0; // 62c06f: lea eax, [edx + eax + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 62c073: and cl, 0xfe
        R.ebp = (R.pop()) | 0; // 62c076: pop ebp
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62c077: mov byte ptr [eax], cl
        R.ebx = (R.pop()) | 0; // 62c079: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62c07a: add esp, 8
        return R.ret(1); // 62c07d: ret 4
      default: throw new Error(`f_62bfa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
