// 0x8afdc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8afdc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8afdc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8afdc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8afdc0: mov al, byte ptr [ecx + 0x25c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8afdc6: test al, al
        if (!R.zf) { pc = 0x8afe14; continue; } // 8afdc8: jne 0x8afe14
        pc = 0x8afdca; continue;
      case 0x8afdca:
        R.eax = (0x204) | 0; // 8afdca: mov eax, 0x204
        R.edx = (0x240) | 0; // 8afdcf: mov edx, 0x240
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afdd4: mov word ptr [ecx + 0x2c], ax
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afdd8: mov word ptr [ecx + 0x2e], ax
        R.eax = (0x210) | 0; // 8afddc: mov eax, 0x210
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x1); // 8afde1: mov word ptr [ecx + 0x26], 1
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, 0x804); // 8afde7: mov word ptr [ecx + 0x28], 0x804
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, 0x84); // 8afded: mov word ptr [ecx + 0x2a], 0x84
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afdf3: mov word ptr [ecx + 0x30], ax
        R.m.w16(((R.ecx + 0x32) | 0) >>> 0, 0x810); // 8afdf7: mov word ptr [ecx + 0x32], 0x810
        R.m.w16(((R.ecx + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afdfd: mov word ptr [ecx + 0x34], ax
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe01: mov word ptr [ecx + 0x36], dx
        R.m.w16(((R.ecx + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe05: mov word ptr [ecx + 0x38], dx
        R.m.w16(((R.ecx + 0x3a) | 0) >>> 0, 0x90); // 8afe09: mov word ptr [ecx + 0x3a], 0x90
        pc = 0x8afecb; continue; // 8afe0f: jmp 0x8afecb
      case 0x8afe14:
        R.edx = (0x2) | 0; // 8afe14: mov edx, 2
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8afe19: cmp al, dl
        if (!R.zf) { pc = 0x8afe60; continue; } // 8afe1b: jne 0x8afe60
        pc = 0x8afe1d; continue;
      case 0x8afe1d:
        R.eax = (0x204) | 0; // 8afe1d: mov eax, 0x204
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe22: mov word ptr [ecx + 0x30], dx
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe26: mov word ptr [ecx + 0x2c], ax
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe2a: mov word ptr [ecx + 0x2e], ax
        R.eax = (0x210) | 0; // 8afe2e: mov eax, 0x210
        R.edx = (0x240) | 0; // 8afe33: mov edx, 0x240
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x1); // 8afe38: mov word ptr [ecx + 0x26], 1
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, 0x808); // 8afe3e: mov word ptr [ecx + 0x28], 0x808
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, 0x88); // 8afe44: mov word ptr [ecx + 0x2a], 0x88
        R.m.w16(((R.ecx + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe4a: mov word ptr [ecx + 0x32], ax
        R.m.w16(((R.ecx + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe4e: mov word ptr [ecx + 0x34], ax
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe52: mov word ptr [ecx + 0x36], dx
        R.m.w16(((R.ecx + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe56: mov word ptr [ecx + 0x38], dx
        R.m.w16(((R.ecx + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe5a: mov word ptr [ecx + 0x3a], ax
        pc = 0x8afecb; continue; // 8afe5e: jmp 0x8afecb
      case 0x8afe60:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8afe60: cmp al, 1
        R.m.w16(((R.ecx + 0x26) | 0) >>> 0, 0x1); // 8afe62: mov word ptr [ecx + 0x26], 1
        R.m.w16(((R.ecx + 0x28) | 0) >>> 0, 0x804); // 8afe68: mov word ptr [ecx + 0x28], 0x804
        R.m.w16(((R.ecx + 0x2a) | 0) >>> 0, 0x84); // 8afe6e: mov word ptr [ecx + 0x2a], 0x84
        if (!R.zf) { pc = 0x8afe9d; continue; } // 8afe74: jne 0x8afe9d
        pc = 0x8afe76; continue;
      case 0x8afe76:
        R.eax = (0x204) | 0; // 8afe76: mov eax, 0x204
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, 0x90); // 8afe7b: mov word ptr [ecx + 0x30], 0x90
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe81: mov word ptr [ecx + 0x2c], ax
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afe85: mov word ptr [ecx + 0x2e], ax
        R.m.w16(((R.ecx + 0x32) | 0) >>> 0, 0x210); // 8afe89: mov word ptr [ecx + 0x32], 0x210
        R.m.w16(((R.ecx + 0x34) | 0) >>> 0, 0x810); // 8afe8f: mov word ptr [ecx + 0x34], 0x810
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, 0xc0); // 8afe95: mov word ptr [ecx + 0x36], 0xc0
        pc = 0x8afebf; continue; // 8afe9b: jmp 0x8afebf
      case 0x8afe9d:
        R.m.w16(((R.ecx + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afe9d: mov word ptr [ecx + 0x2c], dx
        R.m.w16(((R.ecx + 0x2e) | 0) >>> 0, 0x204); // 8afea1: mov word ptr [ecx + 0x2e], 0x204
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, 0x208); // 8afea7: mov word ptr [ecx + 0x30], 0x208
        R.m.w16(((R.ecx + 0x32) | 0) >>> 0, 0x90); // 8afead: mov word ptr [ecx + 0x32], 0x90
        R.m.w16(((R.ecx + 0x34) | 0) >>> 0, 0x810); // 8afeb3: mov word ptr [ecx + 0x34], 0x810
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, 0x220); // 8afeb9: mov word ptr [ecx + 0x36], 0x220
        pc = 0x8afebf; continue;
      case 0x8afebf:
        R.m.w16(((R.ecx + 0x38) | 0) >>> 0, 0x240); // 8afebf: mov word ptr [ecx + 0x38], 0x240
        R.m.w16(((R.ecx + 0x3a) | 0) >>> 0, 0x840); // 8afec5: mov word ptr [ecx + 0x3a], 0x840
        pc = 0x8afecb; continue;
      case 0x8afecb:
        R.edx = (0x40) | 0; // 8afecb: mov edx, 0x40
        R.eax = (0x4) | 0; // 8afed0: mov eax, 4
        R.m.w16(((R.ecx + 0x3c) | 0) >>> 0, 0x1); // 8afed5: mov word ptr [ecx + 0x3c], 1
        R.m.w16(((R.ecx + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afedb: mov word ptr [ecx + 0x3e], dx
        R.m.w16(((R.ecx + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afedf: mov word ptr [ecx + 0x40], ax
        R.m.w16(((R.ecx + 0x42) | 0) >>> 0, 0x10); // 8afee3: mov word ptr [ecx + 0x42], 0x10
        R.m.w16(((R.ecx + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afee9: mov word ptr [ecx + 0x44], dx
        R.m.w16(((R.ecx + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afeed: mov word ptr [ecx + 0x46], ax
        R.m.w16(((R.ecx + 0x48) | 0) >>> 0, 0x10); // 8afef1: mov word ptr [ecx + 0x48], 0x10
        R.m.w16(((R.ecx + 0x4a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8afef7: mov word ptr [ecx + 0x4a], dx
        R.m.w16(((R.ecx + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8afefb: mov word ptr [ecx + 0x4c], ax
        return R.ret(0); // 8afeff: ret 
      default: throw new Error(`f_8afdc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
