// 0x6fa140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6fa140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6fa140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6fa140:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa140: mov al, byte ptr [esp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa144: mov dl, byte ptr [ecx + 0x102]
        R.push((R.ebx >>> 0)); // 6fa14a: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa14b: mov bl, byte ptr [ecx + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa151: sub al, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa153: mov dl, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa157: sub dl, bl
        R.push((R.esi >>> 0)); // 6fa159: push esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa15a: test al, al
        R.push((R.edi >>> 0)); // 6fa15c: push edi
        if (!R.zf) { pc = 0x6fa169; continue; } // 6fa15d: jne 0x6fa169
        pc = 0x6fa15f; continue;
      case 0x6fa15f:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fa15f: test dl, dl
        if (!R.zf) { pc = 0x6fa169; continue; } // 6fa161: jne 0x6fa169
        pc = 0x6fa163; continue;
      case 0x6fa163:
        R.edi = (R.pop()) | 0; // 6fa163: pop edi
        R.esi = (R.pop()) | 0; // 6fa164: pop esi
        R.ebx = (R.pop()) | 0; // 6fa165: pop ebx
        return R.ret(2); // 6fa166: ret 8
      case 0x6fa169:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa169: movsx eax, al
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa16c: movsx edx, dl
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x19a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fa16f: mov di, word ptr [ecx + 0x19a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6fa176: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 6fa179: lea eax, [edx + eax*8]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fa17c: mov si, word ptr [eax*2 + 0xb67c30]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 6fa184: cmp di, si
        if (!R.zf) { pc = 0x6fa191; continue; } // 6fa187: jne 0x6fa191
        pc = 0x6fa189; continue;
      case 0x6fa189:
        R.edi = (R.pop()) | 0; // 6fa189: pop edi
        R.esi = (R.pop()) | 0; // 6fa18a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6fa18b: mov al, 1
        R.ebx = (R.pop()) | 0; // 6fa18d: pop ebx
        return R.ret(2); // 6fa18e: ret 8
      case 0x6fa191:
        R.ecx = (((R.m.u8(((R.ecx + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa191: movsx ecx, byte ptr [ecx + 0x10c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6fa198: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6fa19c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 2.25; // 6fa1a0: fmul qword ptr [0x968ec8]
        R.st[0] = R.st[0] + 45.0; // 6fa1a6: fadd qword ptr [0x968d68]
        R.ftol(); // 6fa1ac: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6fa1b1: mov ecx, eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fa1b3: movsx eax, di
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fa1b6: movsx edx, si
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa1b9: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fa1bb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa1bc: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa1be: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 6fa1c0: cmp ax, 0xb4
        if (R.cLE) { pc = 0x6fa1cf; continue; } // 6fa1c4: jle 0x6fa1cf
        pc = 0x6fa1c6; continue;
      case 0x6fa1c6:
        R.edx = (0x168) | 0; // 6fa1c6: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fa1cb: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 6fa1cd: mov eax, edx
        pc = 0x6fa1cf; continue;
      case 0x6fa1cf:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6fa1cf: cmp ax, cx
        R.edi = (R.pop()) | 0; // 6fa1d2: pop edi
        R.esi = (R.pop()) | 0; // 6fa1d3: pop esi
        R.ebx = (R.pop()) | 0; // 6fa1d4: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6fa1d5: setl al
        return R.ret(2); // 6fa1d8: ret 8
      default: throw new Error(`f_6fa140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
