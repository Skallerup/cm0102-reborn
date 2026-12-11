// 0x633d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51f890=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_633d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x633d40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x633d40:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 633d40: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 633d46: push ebx
        R.push((R.ebp >>> 0)); // 633d47: push ebp
        R.push((R.edi >>> 0)); // 633d48: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 633d49: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 633d4b: xor ebp, ebp
        R.sub(R.m.u32(((R.edi + 0xb2) | 0) >>> 0), (R.ebp >>> 0), 32); // 633d4d: cmp dword ptr [edi + 0xb2], ebp
        if (!R.zf) { pc = 0x633e80; continue; } // 633d53: jne 0x633e80
        pc = 0x633d59; continue;
      case 0x633d59:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 633d59: mov edx, dword ptr [edi]
        R.ebx = (0x1) | 0; // 633d5b: mov ebx, 1
        R.push((R.ebx >>> 0)); // 633d60: push ebx
        R.push((R.ebp >>> 0)); // 633d61: push ebp
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 633d62: call dword ptr [edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 633d65: test al, al
        if (R.zf) { pc = 0x633e80; continue; } // 633d67: je 0x633e80
        pc = 0x633d6d; continue;
      case 0x633d6d:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 633d6d: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 633d72: mov ecx, dword ptr [0x9cf6f0]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 633d78: mov ecx, dword ptr [eax + ecx*4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 633d7b: cmp ecx, ebp
        if (!R.zf) { pc = 0x633de6; continue; } // 633d7d: jne 0x633de6
        pc = 0x633d7f; continue;
      case 0x633d7f:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 633d7f: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 633d83: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 633d8a: push edx
        R.push((R.eax >>> 0)); // 633d8b: push eax
        R.push((R.ebp >>> 0)); // 633d8c: push ebp
        R.push((R.ebp >>> 0)); // 633d8d: push ebp
        R.push(0x9e9e14); // 633d8e: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633d93: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633d98: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 633d9b: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 633d9f: lea edx, [esp + 0x110]
        R.push(0x29e); // 633da6: push 0x29e
        R.push((R.ecx >>> 0)); // 633dab: push ecx
        R.push((R.edx >>> 0)); // 633dac: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 633dad: call 0x90d130
        R.push((R.eax >>> 0)); // 633db2: push eax
        R.push(0x9870e8); // 633db3: push 0x9870e8
        R.push(0xae24d0); // 633db8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 633dbd: call 0x944c9f
        R.push((R.ebp >>> 0)); // 633dc2: push ebp
        R.push(0xae24d0); // 633dc3: push 0xae24d0
        R.push(0x9870e0); // 633dc8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 633dcd: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 633dd2: mov dword ptr [0xb67a34], ebp
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 633dd8: add esp, 0x24
        R.m.w32(((R.edi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 633ddb: mov dword ptr [edi + 0xb2], ebx
        pc = 0x633e80; continue; // 633de1: jmp 0x633e80
      case 0x633de6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633de6: mov dx, word ptr [ecx + 0x3e]
        R.push((R.esi >>> 0)); // 633dea: push esi
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), 0x1b, 16)) & 0xffff) << 0)) | 0; // 633deb: sub dx, 0x1b
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 633def: cmp word ptr [edi + 0x3e], bp
        R.eax = (((R.edx + 0x3) | 0)) | 0; // 633df3: lea eax, [edx + 3]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 633df6: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x633e61; continue; } // 633dfa: jle 0x633e61
        pc = 0x633dfc; continue;
      case 0x633dfc:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 633dfc: cmp dx, word ptr [esp + 0x10]
        if (!R.cL) { pc = 0x633e61; continue; } // 633e01: jge 0x633e61
        pc = 0x633e03; continue;
      case 0x633e03:
        R.esi = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 633e03: mov esi, dword ptr [edi + 0xa7]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633e09: movsx eax, bp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 633e0c: lea eax, [eax + eax*2]
        R.esi = (((R.esi + R.eax * 2) | 0)) | 0; // 633e0f: lea esi, [esi + eax*2]
        R.sub(R.m.u8(((R.esi + 0x5) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 633e12: cmp byte ptr [esi + 5], bl
        if (!R.zf) { pc = 0x633e5a; continue; } // 633e15: jne 0x633e5a
        pc = 0x633e17; continue;
      case 0x633e17:
        R.ebx = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 633e17: mov ebx, dword ptr [ecx + 0xa7]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 633e1d: mov esi, dword ptr [esi]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633e1f: movsx eax, dx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 633e22: inc edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 633e23: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 2) | 0)) | 0; // 633e26: lea eax, [ebx + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 633e29: xor bl, bl
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 633e2b: mov dword ptr [eax], esi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633e2d: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633e30: mov byte ptr [eax + 5], bl
        R.ebx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 633e33: mov ebx, dword ptr [ecx + 0x14]
        R.esi = (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 633e36: movsx esi, word ptr [ecx + 0x36]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 633e3a: mov eax, dword ptr [eax]
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 633e3c: lea esi, [esi + esi*2]
        R.m.w32(((R.ebx + R.esi * 2) | 0) >>> 0, (R.eax >>> 0)); // 633e3f: mov dword ptr [ebx + esi*2], eax
        R.esi = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 633e42: mov esi, dword ptr [ecx + 0x14]
        R.eax = (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 633e45: movsx eax, word ptr [ecx + 0x36]
        R.ebx = (0x1) | 0; // 633e49: mov ebx, 1
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 633e4e: lea eax, [eax + eax*2]
        R.m.w8(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0, 0x4); // 633e51: mov byte ptr [esi + eax*2 + 4], 4
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x36) | 0) >>> 0), 1, 16)); // 633e56: inc word ptr [ecx + 0x36]
        pc = 0x633e5a; continue;
      case 0x633e5a:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 633e5a: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 633e5b: cmp bp, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x633dfc; continue; } // 633e5f: jl 0x633dfc
        pc = 0x633e61; continue;
      case 0x633e61:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 633e61: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 633e63: call dword ptr [edx + 0x5c]
        R.m.w32(((R.edi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 633e66: mov dword ptr [edi + 0xb2], ebx
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 633e6c: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 633e71: mov ecx, dword ptr [0x9cf6f0]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 633e77: mov ecx, dword ptr [eax + ecx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 633e7a: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 633e7c: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 633e7f: pop esi
        pc = 0x633e80; continue;
      case 0x633e80:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 633e80: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 633e87: mov ecx, dword ptr [esp + 0x214]
        R.push((R.eax >>> 0)); // 633e8e: push eax
        R.push((R.ecx >>> 0)); // 633e8f: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 633e90: mov ecx, edi
        R.call(0x51f890, { n: 2, thisEcx: true, calleeClean: true }); // 633e92: call 0x51f890
        R.edi = (R.pop()) | 0; // 633e97: pop edi
        R.ebp = (R.pop()) | 0; // 633e98: pop ebp
        R.ebx = (R.pop()) | 0; // 633e99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 633e9a: add esp, 0x204
        return R.ret(2); // 633ea0: ret 8
      default: throw new Error(`f_633d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
