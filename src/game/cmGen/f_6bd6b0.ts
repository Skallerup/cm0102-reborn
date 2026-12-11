// 0x6bd6b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bd6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bd6b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bd6b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd6b0: mov al, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6bd6b4: push ebx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd6b5: movsx edx, al
        R.push((R.ebp >>> 0)); // 6bd6b8: push ebp
        R.push((R.esi >>> 0)); // 6bd6b9: push esi
        R.edx = (((R.edx + R.ecx + 0x6) | 0)) | 0; // 6bd6ba: lea edx, [edx + ecx + 6]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6bd6be: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd6c0: test al, al
        R.push((R.edi >>> 0)); // 6bd6c2: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6bd6c3: mov dword ptr [esp + 0x14], edx
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 6bd6c7: mov byte ptr [edx], 0
        if (!R.zf) { pc = 0x6bd702; continue; } // 6bd6ca: jne 0x6bd702
        pc = 0x6bd6cc; continue;
      case 0x6bd6cc:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6bd6cc: mov bl, 5
        R.edi = (((R.ecx + 0x2379) | 0)) | 0; // 6bd6ce: lea edi, [ecx + 0x2379]
        pc = 0x6bd6d4; continue;
      case 0x6bd6d4:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bd6d4: movsx ax, bl
        R.ecx = (0x6) | 0; // 6bd6d8: mov ecx, 6
        R.edx = (0x9) | 0; // 6bd6dd: mov edx, 9
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bd6e2: sub ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6bd6e4: mov eax, edi
        pc = 0x6bd6e6; continue;
      case 0x6bd6e6:
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bd6e6: movsx bp, byte ptr [eax]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 6bd6ea: imul ebp, ecx
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bd6ed: add esi, ebp
        R.eax = (R.add((R.eax >>> 0), 0x438, 32)) | 0; // 6bd6ef: add eax, 0x438
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6bd6f4: dec edx
        if (!R.zf) { pc = 0x6bd6e6; continue; } // 6bd6f5: jne 0x6bd6e6
        pc = 0x6bd6f7; continue;
      case 0x6bd6f7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bd6f7: dec bl
        R.edi = (R.sub((R.edi >>> 0), 0x5a, 32)) | 0; // 6bd6f9: sub edi, 0x5a
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bd6fc: test bl, bl
        if (!R.cL) { pc = 0x6bd6d4; continue; } // 6bd6fe: jge 0x6bd6d4
        pc = 0x6bd700; continue;
      case 0x6bd700:
        pc = 0x6bd733; continue; // 6bd700: jmp 0x6bd733
      case 0x6bd702:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6bd702: mov bl, 6
        R.edi = (((R.ecx + 0x23d2) | 0)) | 0; // 6bd704: lea edi, [ecx + 0x23d2]
        pc = 0x6bd70a; continue;
      case 0x6bd70a:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bd70a: movsx cx, bl
        R.eax = ((R.edi >>> 0)) | 0; // 6bd70e: mov eax, edi
        R.edx = (((R.ecx + -0x5) | 0)) | 0; // 6bd710: lea edx, [ecx - 5]
        R.ecx = (0x9) | 0; // 6bd713: mov ecx, 9
        pc = 0x6bd718; continue;
      case 0x6bd718:
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bd718: movsx bp, byte ptr [eax]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 6bd71c: imul ebp, edx
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bd71f: add esi, ebp
        R.eax = (R.add((R.eax >>> 0), 0x438, 32)) | 0; // 6bd721: add eax, 0x438
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6bd726: dec ecx
        if (!R.zf) { pc = 0x6bd718; continue; } // 6bd727: jne 0x6bd718
        pc = 0x6bd729; continue;
      case 0x6bd729:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd729: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x5a, 32)) | 0; // 6bd72b: add edi, 0x5a
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6bd72e: cmp bl, 0xc
        if (R.cL) { pc = 0x6bd70a; continue; } // 6bd731: jl 0x6bd70a
        pc = 0x6bd733; continue;
      case 0x6bd733:
        R.push(0xf); // 6bd733: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bd735: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bd73a: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 6bd73d: add eax, 0x1e
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6bd740: movsx edx, si
        R.edi = (R.pop()) | 0; // 6bd743: pop edi
        R.esi = (R.pop()) | 0; // 6bd744: pop esi
        R.ebp = (R.pop()) | 0; // 6bd745: pop ebp
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bd746: cmp edx, eax
        R.ebx = (R.pop()) | 0; // 6bd748: pop ebx
        if (R.cLE) { pc = 0x6bd752; continue; } // 6bd749: jle 0x6bd752
        pc = 0x6bd74b; continue;
      case 0x6bd74b:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6bd74b: mov eax, dword ptr [esp + 4]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 6bd74f: mov byte ptr [eax], 1
        pc = 0x6bd752; continue;
      case 0x6bd752:
        return R.ret(1); // 6bd752: ret 4
      default: throw new Error(`f_6bd6b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
