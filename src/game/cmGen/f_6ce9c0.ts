// 0x6ce9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ce9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ce9c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ce9c0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6ce9c0: sub esp, 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce9c3: mov al, byte ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 6ce9c7: push ebx
        R.push((R.ebp >>> 0)); // 6ce9c8: push ebp
        R.push((R.esi >>> 0)); // 6ce9c9: push esi
        R.push((R.edi >>> 0)); // 6ce9ca: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6ce9cb: mov edi, ecx
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce9cd: mov byte ptr [esp + 0x24], al
        R.eax = (0x3) | 0; // 6ce9d1: mov eax, 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6ce9d6: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce9da: mov byte ptr [esp + 0x25], al
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, 0x4); // 6ce9de: mov byte ptr [esp + 0x26], 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6ce9e3: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ce9e7: mov dword ptr [esp + 0x14], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 6ce9eb: mov bl, 0x32
        pc = 0x6ce9ed; continue;
      case 0x6ce9ed:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6ce9ed: mov edx, dword ptr [esp + 0x10]
        R.esi = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce9f1: movsx esi, byte ptr [edx]
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8f52) | 0) >>> 0)) | 0; // 6ce9f4: mov eax, dword ptr [edi + esi*4 + 0x8f52]
        R.ecx = (R.m.u32(((R.edi + R.esi * 4 + 0x8f16) | 0) >>> 0)) | 0; // 6ce9fb: mov ecx, dword ptr [edi + esi*4 + 0x8f16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6cea02: mov dword ptr [esp + 0x18], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cea06: add eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cea08: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6cea0a: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x6cea37; continue; } // 6cea0e: jle 0x6cea37
        pc = 0x6cea10; continue;
      case 0x6cea10:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6cea10: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6cea14: fidiv dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 100.0; // 6cea18: fmul dword ptr [0x968960]
        R.ftol(); // 6cea1e: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 6cea23: mov dl, 0x64
        R.m.w8(((R.esi + R.edi + 0xf5dd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cea25: mov byte ptr [esi + edi + 0xf5dd], al
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cea2c: sub dl, al
        R.m.w8(((R.esi + R.edi + 0xf609) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cea2e: mov byte ptr [esi + edi + 0xf609], dl
        pc = 0x6cea45; continue; // 6cea35: jmp 0x6cea45
      case 0x6cea37:
        R.m.w8(((R.esi + R.edi + 0xf5dd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cea37: mov byte ptr [esi + edi + 0xf5dd], bl
        R.m.w8(((R.esi + R.edi + 0xf609) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cea3e: mov byte ptr [esi + edi + 0xf609], bl
        pc = 0x6cea45; continue;
      case 0x6cea45:
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8f2a) | 0) >>> 0)) | 0; // 6cea45: mov eax, dword ptr [edi + esi*4 + 0x8f2a]
        R.ecx = (R.m.u32(((R.edi + R.esi * 4 + 0x8f3e) | 0) >>> 0)) | 0; // 6cea4c: mov ecx, dword ptr [edi + esi*4 + 0x8f3e]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6cea53: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cea57: add eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cea59: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6cea5b: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x6cea88; continue; } // 6cea5f: jle 0x6cea88
        pc = 0x6cea61; continue;
      case 0x6cea61:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6cea61: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6cea65: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 100.0; // 6cea69: fmul dword ptr [0x968960]
        R.ftol(); // 6cea6f: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 6cea74: mov dl, 0x64
        R.m.w8(((R.esi + R.edi + 0xf5d8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cea76: mov byte ptr [esi + edi + 0xf5d8], al
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cea7d: sub dl, al
        R.m.w8(((R.esi + R.edi + 0xf60e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cea7f: mov byte ptr [esi + edi + 0xf60e], dl
        pc = 0x6cea96; continue; // 6cea86: jmp 0x6cea96
      case 0x6cea88:
        R.m.w8(((R.esi + R.edi + 0xf5d8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cea88: mov byte ptr [esi + edi + 0xf5d8], bl
        R.m.w8(((R.esi + R.edi + 0xf60e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cea8f: mov byte ptr [esi + edi + 0xf60e], bl
        pc = 0x6cea96; continue;
      case 0x6cea96:
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8f66) | 0) >>> 0)) | 0; // 6cea96: mov eax, dword ptr [edi + esi*4 + 0x8f66]
        R.ecx = (R.m.u32(((R.edi + R.esi * 4 + 0x8f02) | 0) >>> 0)) | 0; // 6cea9d: mov ecx, dword ptr [edi + esi*4 + 0x8f02]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6ceaa4: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ceaa8: add eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ceaaa: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6ceaac: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x6cead9; continue; } // 6ceab0: jle 0x6cead9
        pc = 0x6ceab2; continue;
      case 0x6ceab2:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ceab2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6ceab6: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 100.0; // 6ceaba: fmul dword ptr [0x968960]
        R.ftol(); // 6ceac0: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 6ceac5: mov dl, 0x64
        R.m.w8(((R.esi + R.edi + 0xf613) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ceac7: mov byte ptr [esi + edi + 0xf613], al
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ceace: sub dl, al
        R.m.w8(((R.esi + R.edi + 0xf5d3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cead0: mov byte ptr [esi + edi + 0xf5d3], dl
        pc = 0x6ceae7; continue; // 6cead7: jmp 0x6ceae7
      case 0x6cead9:
        R.m.w8(((R.esi + R.edi + 0xf613) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cead9: mov byte ptr [esi + edi + 0xf613], bl
        R.m.w8(((R.esi + R.edi + 0xf5d3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ceae0: mov byte ptr [esi + edi + 0xf5d3], bl
        pc = 0x6ceae7; continue;
      case 0x6ceae7:
        R.ecx = (R.m.u32(((R.edi + R.esi * 4 + 0x8f2a) | 0) >>> 0)) | 0; // 6ceae7: mov ecx, dword ptr [edi + esi*4 + 0x8f2a]
        R.edx = (R.m.u32(((R.edi + R.esi * 4 + 0x8f02) | 0) >>> 0)) | 0; // 6ceaee: mov edx, dword ptr [edi + esi*4 + 0x8f02]
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8f52) | 0) >>> 0)) | 0; // 6ceaf5: mov eax, dword ptr [edi + esi*4 + 0x8f52]
        R.ebp = (R.m.u32(((R.edi + R.esi * 4 + 0x8f66) | 0) >>> 0)) | 0; // 6ceafc: mov ebp, dword ptr [edi + esi*4 + 0x8f66]
        R.ebx = (((R.edx + R.ecx) | 0)) | 0; // 6ceb03: lea ebx, [edx + ecx]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ceb06: add ebx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6ceb08: add ebx, ebp
        R.ebp = (R.m.u32(((R.edi + R.esi * 4 + 0x8f3e) | 0) >>> 0)) | 0; // 6ceb0a: mov ebp, dword ptr [edi + esi*4 + 0x8f3e]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6ceb11: add ebx, ebp
        R.ebp = (R.m.u32(((R.edi + R.esi * 4 + 0x8f16) | 0) >>> 0)) | 0; // 6ceb13: mov ebp, dword ptr [edi + esi*4 + 0x8f16]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6ceb1a: add ebx, ebp
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6ceb1c: test ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6ceb1e: mov dword ptr [esp + 0x18], ebx
        if (R.cLE) { pc = 0x6ceb55; continue; } // 6ceb22: jle 0x6ceb55
        pc = 0x6ceb24; continue;
      case 0x6ceb24:
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ceb24: add edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ceb26: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ceb28: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ceb2c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6ceb30: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 100.0; // 6ceb34: fmul dword ptr [0x968960]
        R.ftol(); // 6ceb3a: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 6ceb3f: mov cl, 0x64
        R.m.w8(((R.esi + R.edi + 0xf5ce) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ceb41: mov byte ptr [esi + edi + 0xf5ce], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ceb48: sub cl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 6ceb4a: mov bl, 0x32
        R.m.w8(((R.esi + R.edi + 0xf604) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ceb4c: mov byte ptr [esi + edi + 0xf604], cl
        pc = 0x6ceb65; continue; // 6ceb53: jmp 0x6ceb65
      case 0x6ceb55:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 6ceb55: mov bl, 0x32
        R.m.w8(((R.esi + R.edi + 0xf5ce) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ceb57: mov byte ptr [esi + edi + 0xf5ce], bl
        R.m.w8(((R.esi + R.edi + 0xf604) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ceb5e: mov byte ptr [esi + edi + 0xf604], bl
        pc = 0x6ceb65; continue;
      case 0x6ceb65:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6ceb65: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ceb69: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6ceb6d: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ceb6e: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6ceb6f: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ceb73: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6ce9ed; continue; } // 6ceb77: jne 0x6ce9ed
        pc = 0x6ceb7d; continue;
      case 0x6ceb7d:
        R.edi = (R.pop()) | 0; // 6ceb7d: pop edi
        R.esi = (R.pop()) | 0; // 6ceb7e: pop esi
        R.ebp = (R.pop()) | 0; // 6ceb7f: pop ebp
        R.ebx = (R.pop()) | 0; // 6ceb80: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ceb81: add esp, 0x10
        return R.ret(1); // 6ceb84: ret 4
      default: throw new Error(`f_6ce9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
