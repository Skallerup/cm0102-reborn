// 0x540020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540020;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x540020:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 540020: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 540024: mov ecx, dword ptr [esp + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 540028: xor edx, edx
        R.push((R.esi >>> 0)); // 54002a: push esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 54002b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 54002d: mov ecx, dword ptr [ecx]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 54002f: mov esi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 540035: cmp eax, -1
        if (R.cLE) { pc = 0x54004c; continue; } // 540038: jle 0x54004c
        pc = 0x54003a; continue;
      case 0x54003a:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 54003a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 54003d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 540040: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 540042: add eax, esi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 540044: mov dx, word ptr [eax + edx*4 + 0x80]
        pc = 0x54004c; continue;
      case 0x54004c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54004c: xor eax, eax
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 54004e: cmp ecx, -1
        if (R.cLE) { pc = 0x540065; continue; } // 540051: jle 0x540065
        pc = 0x540053; continue;
      case 0x540053:
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 540053: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 540056: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 540059: add eax, ecx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54005b: add esi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.eax * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54005d: mov ax, word ptr [esi + eax*4 + 0x80]
        pc = 0x540065; continue;
      case 0x540065:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 540065: cmp dx, ax
        R.esi = (R.pop()) | 0; // 540068: pop esi
        if (!R.cL) { pc = 0x540071; continue; } // 540069: jge 0x540071
        pc = 0x54006b; continue;
      case 0x54006b:
        R.eax = (0x1) | 0; // 54006b: mov eax, 1
        return R.ret(0); // 540070: ret 
      case 0x540071:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 540071: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 540073: cmp dx, ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 540076: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 540079: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 54007a: mov eax, ecx
        return R.ret(0); // 54007c: ret 
      default: throw new Error(`f_540020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
