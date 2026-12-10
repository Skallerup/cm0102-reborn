// 0x62bd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62bd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62bd10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62bd10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 62bd10: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 62bd14: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bd15: test eax, eax
        R.push((R.edi >>> 0)); // 62bd17: push edi
        if (R.zf) { pc = 0x62bdf0; continue; } // 62bd18: je 0x62bdf0
        pc = 0x62bd1e; continue;
      case 0x62bd1e:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62bd1e: mov edx, dword ptr [eax]
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62bd20: mov esi, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 62bd26: cmp edx, esi
        if (!R.cL) { pc = 0x62bdf0; continue; } // 62bd28: jge 0x62bdf0
        pc = 0x62bd2e; continue;
      case 0x62bd2e:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62bd2e: mov di, word ptr [esp + 0x10]
        R.esi = ((R.edx >>> 0)) | 0; // 62bd33: mov esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 62bd35: shl esi, 5
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 62bd38: sub esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62bd3a: mov edx, dword ptr [ecx]
        R.m.w16(((R.esi + R.edx + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 62bd3c: mov word ptr [esi + edx + 0xa], di
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62bd41: mov edx, dword ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 62bd43: mov esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 62bd45: shl esi, 5
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 62bd48: sub esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62bd4a: mov edx, dword ptr [ecx]
        R.edi = (((R.esi + R.edx + 0xc) | 0)) | 0; // 62bd4c: lea edi, [esi + edx + 0xc]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62bd50: mov si, word ptr [esi + edx + 0xc]
        R.sub(((R.esi >>> 0) & 0xffff), 0xfc18, 16); // 62bd55: cmp si, 0xfc18
        if (!R.cL) { pc = 0x62bd91; continue; } // 62bd5a: jge 0x62bd91
        pc = 0x62bd5c; continue;
      case 0x62bd5c:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62bd5c: movsx eax, si
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 62bd5f: movsx ecx, word ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 62bd64: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 62bd68: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 62bd6c: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] * -0.0035; // 62bd70: fmul qword ptr [0x96bac0]
        R.st[0] = R.st[0] - 2.5; // 62bd76: fsub qword ptr [0x968e18]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 62bd7c: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 62bd80: fmulp st(1)
        R.ftol(); // 62bd82: call 0x945640
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 62bd87: add eax, esi
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62bd89: mov word ptr [edi], ax
        R.edi = (R.pop()) | 0; // 62bd8c: pop edi
        R.esi = (R.pop()) | 0; // 62bd8d: pop esi
        return R.ret(3); // 62bd8e: ret 0xc
      case 0x62bd91:
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 62bd91: mov edx, dword ptr [eax + 0x61]
        R.push((R.ebx >>> 0)); // 62bd94: push ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62bd95: movsx bx, byte ptr [edx + 0x44]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62bd9a: movsx dx, byte ptr [edx + 0x3c]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 62bd9f: add ebx, edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62bda1: movsx dx, byte ptr [eax + 0x5b]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 62bda6: add ebx, edx
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62bda8: movsx edx, bx
        R.ebx = (0x4b0) | 0; // 62bdab: mov ebx, 0x4b0
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 62bdb0: sub ebx, edx
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62bdb2: movsx edx, si
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 62bdb5: cmp edx, ebx
        R.ebx = (R.pop()) | 0; // 62bdb7: pop ebx
        if (!R.cL) { pc = 0x62bdc8; continue; } // 62bdb8: jge 0x62bdc8
        pc = 0x62bdba; continue;
      case 0x62bdba:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62bdba: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62bdbe: add esi, eax
        R.m.w16(((R.edi) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 62bdc0: mov word ptr [edi], si
        R.edi = (R.pop()) | 0; // 62bdc3: pop edi
        R.esi = (R.pop()) | 0; // 62bdc4: pop esi
        return R.ret(3); // 62bdc5: ret 0xc
      case 0x62bdc8:
        R.sub(((R.esi >>> 0) & 0xffff), 0x4e2, 16); // 62bdc8: cmp si, 0x4e2
        if (!R.cL) { pc = 0x62bdf0; continue; } // 62bdcd: jge 0x62bdf0
        pc = 0x62bdcf; continue;
      case 0x62bdcf:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62bdcf: mov eax, dword ptr [eax]
        R.edx = ((R.eax >>> 0)) | 0; // 62bdd1: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62bdd3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62bdd6: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62bdd8: mov eax, dword ptr [ecx]
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 62bdda: movsx ecx, word ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 62bddf: push ecx
        R.esi = (((R.edx + R.eax + 0xc) | 0)) | 0; // 62bde0: lea esi, [edx + eax + 0xc]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bde4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bde9: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62bdec: inc eax
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 62bded: add word ptr [esi], ax
        pc = 0x62bdf0; continue;
      case 0x62bdf0:
        R.edi = (R.pop()) | 0; // 62bdf0: pop edi
        R.esi = (R.pop()) | 0; // 62bdf1: pop esi
        return R.ret(3); // 62bdf2: ret 0xc
      default: throw new Error(`f_62bd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
