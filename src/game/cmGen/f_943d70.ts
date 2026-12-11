// 0x943d70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_943d70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x943d70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x943d70:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 943d70: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 943d74: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 943d78: mov ecx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 943d7c: push ebx
        R.push((R.ebp >>> 0)); // 943d7d: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 943d7e: xor ebp, ebp
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 943d80: mov dword ptr [edx], ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 943d82: mov dword ptr [eax], ebp
        R.m.w16(((R.eax + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 943d84: mov word ptr [eax + 0x14], bp
        R.m.w16(((R.eax + 0x16) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 943d88: mov word ptr [eax + 0x16], bp
        R.push((R.esi >>> 0)); // 943d8c: push esi
        R.m.w16(((R.edx + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 943d8d: mov word ptr [edx + 0x14], bp
        R.m.w16(((R.edx + 0x16) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 943d91: mov word ptr [edx + 0x16], bp
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943d95: mov si, word ptr [ecx + 0x34]
        R.m.w16(((R.eax + 0x14) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943d99: mov word ptr [eax + 0x14], si
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943d9d: mov si, word ptr [ecx + 0x36]
        R.m.w16(((R.eax + 0x16) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943da1: mov word ptr [eax + 0x16], si
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943da5: mov esi, dword ptr [ecx + 0x18]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 943da8: cmp esi, ebp
        R.push((R.edi >>> 0)); // 943daa: push edi
        if (R.zf) { pc = 0x943e2b; continue; } // 943dab: je 0x943e2b
        pc = 0x943dad; continue;
      case 0x943dad:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 943dad: mov dword ptr [eax], 1
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943db3: mov esi, dword ptr [ecx + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 943db6: xor ebx, ebx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943db8: mov si, word ptr [esi + 8]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943dbc: mov word ptr [eax + 4], si
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943dc0: mov esi, dword ptr [ecx + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943dc3: mov si, word ptr [esi + 0xa]
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943dc7: mov word ptr [eax + 6], si
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943dcb: mov esi, dword ptr [ecx + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943dce: mov si, word ptr [esi + 0xc]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943dd2: mov word ptr [eax + 8], si
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943dd6: mov esi, dword ptr [ecx + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943dd9: mov si, word ptr [esi + 0xe]
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 943ddd: mov word ptr [eax + 0xa], si
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943de1: mov esi, dword ptr [ecx + 0x18]
        R.esi = (((R.m.u16(((R.esi + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 943de4: movsx esi, word ptr [esi + 0x18]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 943de8: mov dword ptr [eax + 0xc], esi
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 943deb: mov esi, dword ptr [ecx + 0x18]
        R.esi = (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 943dee: movsx esi, word ptr [esi + 0x16]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 943df2: mov dword ptr [eax + 0x10], esi
        pc = 0x943df5; continue;
      case 0x943df5:
        R.edi = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 943df5: mov edi, dword ptr [eax + 0xc]
        R.sub((R.edi >>> 0), 0x10000, 32); // 943df8: cmp edi, 0x10000
        if (!R.cL) { pc = 0x943e2b; continue; } // 943dfe: jge 0x943e2b
        pc = 0x943e00; continue;
      case 0x943e00:
        R.sub((R.edi >>> 0), 0xffff0000, 32); // 943e00: cmp edi, 0xffff0000
        if (R.cLE) { pc = 0x943e2b; continue; } // 943e06: jle 0x943e2b
        pc = 0x943e08; continue;
      case 0x943e08:
        R.esi = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 943e08: mov esi, dword ptr [eax + 0x10]
        R.sub((R.esi >>> 0), 0x10000, 32); // 943e0b: cmp esi, 0x10000
        if (!R.cL) { pc = 0x943e2b; continue; } // 943e11: jge 0x943e2b
        pc = 0x943e13; continue;
      case 0x943e13:
        R.sub((R.esi >>> 0), 0xffff0000, 32); // 943e13: cmp esi, 0xffff0000
        if (R.cLE) { pc = 0x943e2b; continue; } // 943e19: jle 0x943e2b
        pc = 0x943e1b; continue;
      case 0x943e1b:
        R.edi = (R.add((R.edi >>> 0), (R.edi >>> 0), 32)) | 0; // 943e1b: add edi, edi
        R.esi = (R.add((R.esi >>> 0), (R.esi >>> 0), 32)) | 0; // 943e1d: add esi, esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 943e1f: inc ebx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 943e20: mov dword ptr [eax + 0xc], edi
        R.sub((R.ebx >>> 0), 0x10, 32); // 943e23: cmp ebx, 0x10
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 943e26: mov dword ptr [eax + 0x10], esi
        if (R.cL) { pc = 0x943df5; continue; } // 943e29: jl 0x943df5
        pc = 0x943e2b; continue;
      case 0x943e2b:
        R.sub(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0), (R.ebp >>> 0), 32); // 943e2b: cmp dword ptr [ecx + 0x1c], ebp
        if (R.zf) { pc = 0x943eac; continue; } // 943e2e: je 0x943eac
        pc = 0x943e30; continue;
      case 0x943e30:
        R.m.w32(((R.edx) | 0) >>> 0, 0x1); // 943e30: mov dword ptr [edx], 1
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e36: mov eax, dword ptr [ecx + 0x1c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 943e39: xor esi, esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943e3b: mov ax, word ptr [eax + 8]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 943e3f: mov word ptr [edx + 4], ax
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e43: mov eax, dword ptr [ecx + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943e46: mov ax, word ptr [eax + 0xa]
        R.m.w16(((R.edx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 943e4a: mov word ptr [edx + 6], ax
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e4e: mov eax, dword ptr [ecx + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943e51: mov ax, word ptr [eax + 0xc]
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 943e55: mov word ptr [edx + 8], ax
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e59: mov eax, dword ptr [ecx + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943e5c: mov ax, word ptr [eax + 0xe]
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 943e60: mov word ptr [edx + 0xa], ax
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e64: mov eax, dword ptr [ecx + 0x1c]
        R.eax = (((R.m.u16(((R.eax + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 943e67: movsx eax, word ptr [eax + 0x18]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 943e6b: mov dword ptr [edx + 0xc], eax
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 943e6e: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 943e71: movsx eax, word ptr [ecx + 0x16]
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 943e75: mov dword ptr [edx + 0x10], eax
        pc = 0x943e78; continue;
      case 0x943e78:
        R.ecx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 943e78: mov ecx, dword ptr [edx + 0xc]
        R.sub((R.ecx >>> 0), 0x10000, 32); // 943e7b: cmp ecx, 0x10000
        if (!R.cL) { pc = 0x943eac; continue; } // 943e81: jge 0x943eac
        pc = 0x943e83; continue;
      case 0x943e83:
        R.sub((R.ecx >>> 0), 0xffff0000, 32); // 943e83: cmp ecx, 0xffff0000
        if (R.cLE) { pc = 0x943eac; continue; } // 943e89: jle 0x943eac
        pc = 0x943e8b; continue;
      case 0x943e8b:
        R.eax = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 943e8b: mov eax, dword ptr [edx + 0x10]
        R.sub((R.eax >>> 0), 0x10000, 32); // 943e8e: cmp eax, 0x10000
        if (!R.cL) { pc = 0x943eac; continue; } // 943e93: jge 0x943eac
        pc = 0x943e95; continue;
      case 0x943e95:
        R.sub((R.eax >>> 0), 0xffff0000, 32); // 943e95: cmp eax, 0xffff0000
        if (R.cLE) { pc = 0x943eac; continue; } // 943e9a: jle 0x943eac
        pc = 0x943e9c; continue;
      case 0x943e9c:
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 943e9c: add ecx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 943e9e: add eax, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 943ea0: inc esi
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 943ea1: mov dword ptr [edx + 0xc], ecx
        R.sub((R.esi >>> 0), 0x10, 32); // 943ea4: cmp esi, 0x10
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 943ea7: mov dword ptr [edx + 0x10], eax
        if (R.cL) { pc = 0x943e78; continue; } // 943eaa: jl 0x943e78
        pc = 0x943eac; continue;
      case 0x943eac:
        R.edi = (R.pop()) | 0; // 943eac: pop edi
        R.esi = (R.pop()) | 0; // 943ead: pop esi
        R.ebp = (R.pop()) | 0; // 943eae: pop ebp
        R.ebx = (R.pop()) | 0; // 943eaf: pop ebx
        return R.ret(0); // 943eb0: ret 
      default: throw new Error(`f_943d70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
