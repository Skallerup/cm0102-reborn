// 0x766e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 412e40=8tc, 766f50=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_766e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x766e10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x766e10:
        R.push(0xffffffff); // 766e10: push -1
        R.push(0x95db88); // 766e12: push 0x95db88
        R.eax = (0) | 0; // 766e17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 766e1d: push eax
        /* fs */ // 766e1e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 766e25: push ecx
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 766e26: mov eax, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 766e2a: mov edx, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 766e2e: push ebx
        R.push((R.ebp >>> 0)); // 766e2f: push ebp
        R.push((R.esi >>> 0)); // 766e30: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 766e31: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 766e33: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 766e37: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 766e38: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 766e3c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 766e3d: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 766e41: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 766e42: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 766e46: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 766e47: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 766e4b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 766e4c: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 766e50: push edx
        R.push((R.eax >>> 0)); // 766e51: push eax
        R.push((R.ecx >>> 0)); // 766e52: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 766e53: mov ecx, esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 766e55: mov dword ptr [esp + 0x2c], esi
        R.call(0x412e40, { n: 8, thisEcx: true, calleeClean: true }); // 766e59: call 0x412e40
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 766e5e: mov bp, word ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 766e63: mov cl, byte ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 766e67: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 766e6b: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 766e6d: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x96da00); // 766e71: mov dword ptr [esi], 0x96da00
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x2); // 766e77: mov byte ptr [esi + 4], 2
        R.m.w8(((R.esi + 0xa1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 766e7b: mov byte ptr [esi + 0xa1], al
        pc = 0x766e81; continue;
      case 0x766e81:
        R.eax = (((R.m.u8(((R.esi + 0xa1) | 0) >>> 0)) << 24 >> 24)) | 0; // 766e81: movsx eax, byte ptr [esi + 0xa1]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 766e88: lea ebx, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 766e8b: add eax, esi
        R.m.w8(((R.eax + R.ebx * 2 + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 766e8d: mov byte ptr [eax + ebx*2 + 0x25], cl
        R.eax = (((R.m.u8(((R.esi + 0xa1) | 0) >>> 0)) << 24 >> 24)) | 0; // 766e91: movsx eax, byte ptr [esi + 0xa1]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 766e98: lea ebx, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 766e9b: add eax, esi
        R.m.w16(((R.eax + R.ebx * 2 + 0x26) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 766e9d: mov word ptr [eax + ebx*2 + 0x26], dx
        R.eax = (((R.m.u8(((R.esi + 0xa1) | 0) >>> 0)) << 24 >> 24)) | 0; // 766ea2: movsx eax, byte ptr [esi + 0xa1]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 766ea9: lea ebx, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 766eac: add eax, esi
        R.m.w32(((R.eax + R.ebx * 2 + 0x1d) | 0) >>> 0, 0xffffffff); // 766eae: mov dword ptr [eax + ebx*2 + 0x1d], 0xffffffff
        R.eax = (((R.m.u8(((R.esi + 0xa1) | 0) >>> 0)) << 24 >> 24)) | 0; // 766eb6: movsx eax, byte ptr [esi + 0xa1]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 766ebd: add eax, 3
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 766ec0: lea ebx, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 766ec3: add eax, esi
        R.m.w32(((R.eax + R.ebx * 2) | 0) >>> 0, 0xffffffff); // 766ec5: mov dword ptr [eax + ebx*2], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xa1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 766ecc: mov al, byte ptr [esi + 0xa1]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 766ed2: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 766ed4: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 766ed6: cmp cl, 0xb
        R.m.w8(((R.esi + 0xa1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 766ed9: mov byte ptr [esi + 0xa1], al
        if (R.cLE) { pc = 0x766ee4; continue; } // 766edf: jle 0x766ee4
        pc = 0x766ee1; continue;
      case 0x766ee1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 766ee1: xor cl, cl
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 766ee3: inc edx
        pc = 0x766ee4; continue;
      case 0x766ee4:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 766ee4: cmp dx, bp
        if (!R.zf) { pc = 0x766ef2; continue; } // 766ee7: jne 0x766ef2
        pc = 0x766ee9; continue;
      case 0x766ee9:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x40) | 0) >>> 0), 8); // 766ee9: cmp cl, byte ptr [esp + 0x40]
        if (!R.cLE) { pc = 0x766ef8; continue; } // 766eed: jg 0x766ef8
        pc = 0x766eef; continue;
      case 0x766eef:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 766eef: cmp dx, bp
        pc = 0x766ef2; continue;
      case 0x766ef2:
        if (!R.cBE) { pc = 0x766ef8; continue; } // 766ef2: ja 0x766ef8
        pc = 0x766ef4; continue;
      case 0x766ef4:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 766ef4: cmp al, 0xc
        if (R.cL) { pc = 0x766e81; continue; } // 766ef6: jl 0x766e81
        pc = 0x766ef8; continue;
      case 0x766ef8:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 766ef8: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 766efc: test eax, eax
        if (R.zf) { pc = 0x766f08; continue; } // 766efe: je 0x766f08
        pc = 0x766f00; continue;
      case 0x766f00:
        R.push((R.eax >>> 0)); // 766f00: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 766f01: mov ecx, esi
        R.call(0x766f50, { n: 1, thisEcx: true, calleeClean: true }); // 766f03: call 0x766f50
        pc = 0x766f08; continue;
      case 0x766f08:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 766f08: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.esi >>> 0)) | 0; // 766f0c: mov eax, esi
        R.esi = (R.pop()) | 0; // 766f0e: pop esi
        R.ebp = (R.pop()) | 0; // 766f0f: pop ebp
        R.ebx = (R.pop()) | 0; // 766f10: pop ebx
        /* fs */ // 766f11: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 766f18: add esp, 0x10
        return R.ret(12); // 766f1b: ret 0x30
      default: throw new Error(`f_766e10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
