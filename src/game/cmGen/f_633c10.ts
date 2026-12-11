// 0x633c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4bf850=4, 86bdd0=5tc, 86c000=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_633c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x633c10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x633c10:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 633c10: mov al, byte ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 633c14: push ebx
        R.push((R.esi >>> 0)); // 633c15: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 633c16: cmp al, 1
        R.push((R.edi >>> 0)); // 633c18: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 633c19: mov esi, ecx
        if (!R.zf) { pc = 0x633c79; continue; } // 633c1b: jne 0x633c79
        pc = 0x633c1d; continue;
      case 0x633c1d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 633c1d: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633c21: mov ax, word ptr [esi + 0x3c]
        R.push((R.eax >>> 0)); // 633c25: push eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633c26: mov dx, word ptr [ecx + 0x34]
        R.push((R.edx >>> 0)); // 633c2a: push edx
        R.push(0x64); // 633c2b: push 0x64
        R.push(0x3c); // 633c2d: push 0x3c
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 633c2f: call 0x4bf850
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 633c34: add esp, 0x10
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 633c37: mov esi, dword ptr [0xae23d0]
        R.push((R.eax >>> 0)); // 633c3d: push eax
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 633c3e: mov eax, dword ptr [0x9cf6f0]
        R.push(0xa); // 633c43: push 0xa
        R.push(0x0); // 633c45: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 633c47: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 633c4a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 633c4d: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 633c50: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 633c52: add ecx, esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 633c54: mov esi, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 633c58: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 633c59: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 633c5f: push esi
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 633c60: call 0x86bdd0
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 633c65: mov edx, dword ptr [0x9cf6f0]
        R.edi = (R.pop()) | 0; // 633c6b: pop edi
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 633c6c: mov dword ptr [esi + 0x1db], edx
        R.esi = (R.pop()) | 0; // 633c72: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633c73: xor eax, eax
        R.ebx = (R.pop()) | 0; // 633c75: pop ebx
        return R.ret(6); // 633c76: ret 0x18
      case 0x633c79:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 633c79: test al, al
        if (!R.zf) { pc = 0x633ce2; continue; } // 633c7b: jne 0x633ce2
        pc = 0x633c7d; continue;
      case 0x633c7d:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 633c7d: mov ebx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633c81: mov dx, word ptr [esi + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633c85: mov ax, word ptr [ebx + 0x34]
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 633c89: lea edi, [eax + 1]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 633c8c: cmp di, dx
        if (!R.cL) { pc = 0x633d2a; continue; } // 633c8f: jge 0x633d2a
        pc = 0x633c95; continue;
      case 0x633c95:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633c95: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 633c98: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 633c9a: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 633c9d: add eax, ecx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633c9f: movsx ecx, dx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 633ca2: lea eax, [eax + eax*2]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 633ca5: dec ecx
        R.edx = R.eax < 0 ? -1 : 0; // 633ca6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 633ca7: idiv ecx
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 633ca9: mov ecx, dword ptr [esi + 0xa3]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 633caf: inc al
        R.push((R.eax >>> 0)); // 633cb1: push eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633cb2: movsx eax, di
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 633cb5: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 633cb8: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 8 + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633cbb: mov dx, word ptr [ecx + eax*8 + 7]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633cc0: mov ax, word ptr [ebx + 0x32]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 633cc4: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 633cc7: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 633cc8: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 633ccc: push eax
        R.push((R.ecx >>> 0)); // 633ccd: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 633cce: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 633cd4: push edx
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 633cd5: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 633cda: pop edi
        R.esi = (R.pop()) | 0; // 633cdb: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633cdc: xor eax, eax
        R.ebx = (R.pop()) | 0; // 633cde: pop ebx
        return R.ret(6); // 633cdf: ret 0x18
      case 0x633ce2:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 633ce2: cmp al, 0xff
        if (R.zf) { pc = 0x633cea; continue; } // 633ce4: je 0x633cea
        pc = 0x633ce6; continue;
      case 0x633ce6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 633ce6: cmp al, 2
        if (!R.zf) { pc = 0x633d2a; continue; } // 633ce8: jne 0x633d2a
        pc = 0x633cea; continue;
      case 0x633cea:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 633cea: mov edi, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633cee: mov ax, word ptr [esi + 0x3c]
        R.push((R.eax >>> 0)); // 633cf2: push eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633cf3: mov cx, word ptr [edi + 0x34]
        R.push((R.ecx >>> 0)); // 633cf7: push ecx
        R.push(0x50); // 633cf8: push 0x50
        R.push(0x14); // 633cfa: push 0x14
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 633cfc: call 0x4bf850
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 633d01: mov dx, word ptr [edi + 0x30]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 633d05: mov ecx, dword ptr [0xdd7f00]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 633d0b: add esp, 0x10
        R.push((R.eax >>> 0)); // 633d0e: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 633d0f: mov eax, dword ptr [esi + 4]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 633d12: mov esi, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 633d16: push edx
        R.push(0x0); // 633d17: push 0
        R.push((R.eax >>> 0)); // 633d19: push eax
        R.push((R.esi >>> 0)); // 633d1a: push esi
        R.call(0x86c000, { n: 5, thisEcx: true, calleeClean: true }); // 633d1b: call 0x86c000
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, 0xffffffff); // 633d20: mov dword ptr [esi + 0x1db], 0xffffffff
        pc = 0x633d2a; continue;
      case 0x633d2a:
        R.edi = (R.pop()) | 0; // 633d2a: pop edi
        R.esi = (R.pop()) | 0; // 633d2b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633d2c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 633d2e: pop ebx
        return R.ret(6); // 633d2f: ret 0x18
      default: throw new Error(`f_633c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
