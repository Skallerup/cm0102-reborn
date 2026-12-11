// 0x690c30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 54cdb0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_690c30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x690c30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x690c30:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 690c30: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 690c34: push ebx
        R.push((R.esi >>> 0)); // 690c35: push esi
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 690c36: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690c39: test eax, eax
        if (R.zf) { pc = 0x690d5f; continue; } // 690c3b: je 0x690d5f
        pc = 0x690c41; continue;
      case 0x690c41:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 690c41: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 690c43: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 690c49: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 690c4c: test eax, eax
        if (R.zf) { pc = 0x690d5f; continue; } // 690c4e: je 0x690d5f
        pc = 0x690c54; continue;
      case 0x690c54:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 690c54: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 690c57: test ecx, ecx
        if (R.zf) { pc = 0x690d5f; continue; } // 690c59: je 0x690d5f
        pc = 0x690c5f; continue;
      case 0x690c5f:
        R.push((R.edx >>> 0)); // 690c5f: push edx
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 690c60: call 0x4a4850
        R.esi = ((R.eax >>> 0)) | 0; // 690c65: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 690c67: test esi, esi
        if (R.zf) { pc = 0x690d4c; continue; } // 690c69: je 0x690d4c
        pc = 0x690c6f; continue;
      case 0x690c6f:
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 690c6f: mov eax, dword ptr [esi + 0x19]
        R.ebx = (0x1) | 0; // 690c72: mov ebx, 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 690c77: cmp eax, ebx
        if (R.cLE) { pc = 0x690ca6; continue; } // 690c79: jle 0x690ca6
        pc = 0x690c7b; continue;
      case 0x690c7b:
        R.edx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 690c7b: mov edx, dword ptr [esi + 0x29]
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 690c7e: mov eax, dword ptr [esi + 0x25]
        R.push((R.edx >>> 0)); // 690c81: push edx
        R.push((R.eax >>> 0)); // 690c82: push eax
        R.ecx = (0xae2c90) | 0; // 690c83: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 690c88: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xa, 32); // 690c8d: cmp eax, 0xa
        if (!R.cL) { pc = 0x690ca6; continue; } // 690c90: jge 0x690ca6
        pc = 0x690c92; continue;
      case 0x690c92:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690c92: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690c96: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 690c9a: mov byte ptr [ecx], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 690c9c: mov dl, byte ptr [esi + 0x19]
        R.esi = (R.pop()) | 0; // 690c9f: pop esi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 690ca0: mov byte ptr [eax], dl
        R.ebx = (R.pop()) | 0; // 690ca2: pop ebx
        return R.ret(3); // 690ca3: ret 0xc
      case 0x690ca6:
        R.sub(R.m.u32(((R.esi + 0x2d) | 0) >>> 0), (R.ebx >>> 0), 32); // 690ca6: cmp dword ptr [esi + 0x2d], ebx
        if (R.cLE) { pc = 0x690cd7; continue; } // 690ca9: jle 0x690cd7
        pc = 0x690cab; continue;
      case 0x690cab:
        R.ecx = (R.m.u32(((R.esi + 0x3d) | 0) >>> 0)) | 0; // 690cab: mov ecx, dword ptr [esi + 0x3d]
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 690cae: mov edx, dword ptr [esi + 0x39]
        R.push((R.ecx >>> 0)); // 690cb1: push ecx
        R.push((R.edx >>> 0)); // 690cb2: push edx
        R.ecx = (0xae2c90) | 0; // 690cb3: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 690cb8: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xa, 32); // 690cbd: cmp eax, 0xa
        if (!R.cL) { pc = 0x690cd7; continue; } // 690cc0: jge 0x690cd7
        pc = 0x690cc2; continue;
      case 0x690cc2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690cc2: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690cc6: mov edx, dword ptr [esp + 0x14]
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 690cca: mov byte ptr [eax], 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 690ccd: mov cl, byte ptr [esi + 0x2d]
        R.esi = (R.pop()) | 0; // 690cd0: pop esi
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 690cd1: mov byte ptr [edx], cl
        R.ebx = (R.pop()) | 0; // 690cd3: pop ebx
        return R.ret(3); // 690cd4: ret 0xc
      case 0x690cd7:
        R.sub(R.m.u32(((R.esi + 0x55) | 0) >>> 0), (R.ebx >>> 0), 32); // 690cd7: cmp dword ptr [esi + 0x55], ebx
        if (R.cLE) { pc = 0x690d08; continue; } // 690cda: jle 0x690d08
        pc = 0x690cdc; continue;
      case 0x690cdc:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 690cdc: mov eax, dword ptr [esi + 0x65]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 690cdf: mov ecx, dword ptr [esi + 0x61]
        R.push((R.eax >>> 0)); // 690ce2: push eax
        R.push((R.ecx >>> 0)); // 690ce3: push ecx
        R.ecx = (0xae2c90) | 0; // 690ce4: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 690ce9: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xa, 32); // 690cee: cmp eax, 0xa
        if (!R.cL) { pc = 0x690d08; continue; } // 690cf1: jge 0x690d08
        pc = 0x690cf3; continue;
      case 0x690cf3:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690cf3: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690cf7: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.edx) | 0) >>> 0, 0x4); // 690cfb: mov byte ptr [edx], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x55) | 0) >>> 0)) & 0xff) << 0)) | 0; // 690cfe: mov al, byte ptr [esi + 0x55]
        R.esi = (R.pop()) | 0; // 690d01: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 690d02: mov byte ptr [ecx], al
        R.ebx = (R.pop()) | 0; // 690d04: pop ebx
        return R.ret(3); // 690d05: ret 0xc
      case 0x690d08:
        R.sub(R.m.u32(((R.esi + 0x41) | 0) >>> 0), (R.ebx >>> 0), 32); // 690d08: cmp dword ptr [esi + 0x41], ebx
        if (R.cLE) { pc = 0x690d39; continue; } // 690d0b: jle 0x690d39
        pc = 0x690d0d; continue;
      case 0x690d0d:
        R.edx = (R.m.u32(((R.esi + 0x51) | 0) >>> 0)) | 0; // 690d0d: mov edx, dword ptr [esi + 0x51]
        R.eax = (R.m.u32(((R.esi + 0x4d) | 0) >>> 0)) | 0; // 690d10: mov eax, dword ptr [esi + 0x4d]
        R.push((R.edx >>> 0)); // 690d13: push edx
        R.push((R.eax >>> 0)); // 690d14: push eax
        R.ecx = (0xae2c90) | 0; // 690d15: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 690d1a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xa, 32); // 690d1f: cmp eax, 0xa
        if (!R.cL) { pc = 0x690d39; continue; } // 690d22: jge 0x690d39
        pc = 0x690d24; continue;
      case 0x690d24:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690d24: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690d28: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2); // 690d2c: mov byte ptr [ecx], 2
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 690d2f: mov dl, byte ptr [esi + 0x41]
        R.esi = (R.pop()) | 0; // 690d32: pop esi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 690d33: mov byte ptr [eax], dl
        R.ebx = (R.pop()) | 0; // 690d35: pop ebx
        return R.ret(3); // 690d36: ret 0xc
      case 0x690d39:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690d39: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690d3d: mov edx, dword ptr [esp + 0x14]
        R.esi = (R.pop()) | 0; // 690d41: pop esi
        R.ebx = (R.pop()) | 0; // 690d42: pop ebx
        R.m.w8(((R.ecx) | 0) >>> 0, 0x5); // 690d43: mov byte ptr [ecx], 5
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 690d46: mov byte ptr [edx], 0
        return R.ret(3); // 690d49: ret 0xc
      case 0x690d4c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690d4c: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690d50: mov ecx, dword ptr [esp + 0x14]
        R.esi = (R.pop()) | 0; // 690d54: pop esi
        R.ebx = (R.pop()) | 0; // 690d55: pop ebx
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 690d56: mov byte ptr [eax], 5
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 690d59: mov byte ptr [ecx], 0
        return R.ret(3); // 690d5c: ret 0xc
      case 0x690d5f:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 690d5f: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 690d63: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.pop()) | 0; // 690d67: pop esi
        R.ebx = (R.pop()) | 0; // 690d68: pop ebx
        R.m.w8(((R.edx) | 0) >>> 0, 0x5); // 690d69: mov byte ptr [edx], 5
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 690d6c: mov byte ptr [eax], 0
        return R.ret(3); // 690d6f: ret 0xc
      default: throw new Error(`f_690c30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
