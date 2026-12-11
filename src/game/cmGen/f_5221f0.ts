// 0x5221f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5221f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5221f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5221f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5221f0: mov dl, byte ptr [ecx + 0x51]
        R.push((R.ebx >>> 0)); // 5221f3: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5221f4: mov bl, byte ptr [ecx + 0x3c]
        R.push((R.esi >>> 0)); // 5221f7: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5221f8: mov esi, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5221fc: mov al, byte ptr [esi + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5221ff: sub al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 522201: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 522203: cmp al, 1
        if (!R.cL) { pc = 0x522209; continue; } // 522205: jge 0x522209
        pc = 0x522207; continue;
      case 0x522207:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 522207: mov al, 1
        pc = 0x522209; continue;
      case 0x522209:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522209: mov cl, byte ptr [esi + 0x4b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 52220c: cmp cl, 0xff
        if (R.zf) { pc = 0x52223a; continue; } // 52220f: je 0x52223a
        pc = 0x522211; continue;
      case 0x522211:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522211: mov dl, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522215: mov bl, byte ptr [esi + 0x4c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 522218: test dl, dl
        if (!R.zf) { pc = 0x522228; continue; } // 52221a: jne 0x522228
        pc = 0x52221c; continue;
      case 0x52221c:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 52221c: mov edx, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 522220: sub bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 522222: inc bl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522224: mov byte ptr [edx], bl
        pc = 0x522232; continue; // 522226: jmp 0x522232
      case 0x522228:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 522228: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 52222c: sub cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 52222e: inc cl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 522230: mov byte ptr [edx], cl
        pc = 0x522232; continue;
      case 0x522232:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x1, 8); // 522232: cmp byte ptr [edx], 1
        if (!R.cL) { pc = 0x52223a; continue; } // 522235: jge 0x52223a
        pc = 0x522237; continue;
      case 0x522237:
        R.m.w8(((R.edx) | 0) >>> 0, 0xff); // 522237: mov byte ptr [edx], 0xff
        pc = 0x52223a; continue;
      case 0x52223a:
        R.esi = (R.pop()) | 0; // 52223a: pop esi
        R.ebx = (R.pop()) | 0; // 52223b: pop ebx
        return R.ret(3); // 52223c: ret 0xc
      default: throw new Error(`f_5221f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
