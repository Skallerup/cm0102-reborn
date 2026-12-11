// 0x58e190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58e190:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 58e190: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 58e194: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58e195: mov si, word ptr [eax + 0x8e]
        R.sub(((R.esi >>> 0) & 0xffff), 0xbb8, 16); // 58e19c: cmp si, 0xbb8
        if (!R.cL) { pc = 0x58e1bd; continue; } // 58e1a1: jge 0x58e1bd
        pc = 0x58e1a3; continue;
      case 0x58e1a3:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58e1a3: mov edx, dword ptr [eax]
        R.push((R.edi >>> 0)); // 58e1a5: push edi
        R.edi = (((R.edx + R.edx * 4) | 0)) | 0; // 58e1a6: lea edi, [edx + edx*4]
        R.edx = (((R.edx + R.edi * 2) | 0)) | 0; // 58e1a9: lea edx, [edx + edi*2]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58e1ac: mov edi, dword ptr [ecx]
        R.sub(R.m.u16(((R.edi + R.edx * 4 + 0x10) | 0) >>> 0), 0x32, 16); // 58e1ae: cmp word ptr [edi + edx*4 + 0x10], 0x32
        R.edi = (R.pop()) | 0; // 58e1b4: pop edi
        if (!R.cL) { pc = 0x58e1bd; continue; } // 58e1b5: jge 0x58e1bd
        pc = 0x58e1b7; continue;
      case 0x58e1b7:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 58e1b7: mov al, 3
        R.esi = (R.pop()) | 0; // 58e1b9: pop esi
        return R.ret(1); // 58e1ba: ret 4
      case 0x58e1bd:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1770, 16); // 58e1bd: cmp si, 0x1770
        if (!R.cL) { pc = 0x58e1dc; continue; } // 58e1c2: jge 0x58e1dc
        pc = 0x58e1c4; continue;
      case 0x58e1c4:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58e1c4: mov edx, dword ptr [eax]
        R.esi = (((R.edx + R.edx * 4) | 0)) | 0; // 58e1c6: lea esi, [edx + edx*4]
        R.edx = (((R.edx + R.esi * 2) | 0)) | 0; // 58e1c9: lea edx, [edx + esi*2]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58e1cc: mov esi, dword ptr [ecx]
        R.sub(R.m.u16(((R.esi + R.edx * 4 + 0x10) | 0) >>> 0), 0xf, 16); // 58e1ce: cmp word ptr [esi + edx*4 + 0x10], 0xf
        if (!R.cL) { pc = 0x58e1dc; continue; } // 58e1d4: jge 0x58e1dc
        pc = 0x58e1d6; continue;
      case 0x58e1d6:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 58e1d6: mov al, 2
        R.esi = (R.pop()) | 0; // 58e1d8: pop esi
        return R.ret(1); // 58e1d9: ret 4
      case 0x58e1dc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58e1dc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58e1de: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 58e1e0: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 58e1e3: lea eax, [eax + edx*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 4 + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58e1e6: mov ax, word ptr [ecx + eax*4 + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0x15, 16); // 58e1eb: cmp ax, 0x15
        if (!R.cL) { pc = 0x58e1f7; continue; } // 58e1ef: jge 0x58e1f7
        pc = 0x58e1f1; continue;
      case 0x58e1f1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 58e1f1: mov al, 1
        R.esi = (R.pop()) | 0; // 58e1f3: pop esi
        return R.ret(1); // 58e1f4: ret 4
      case 0x58e1f7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3d, 16); // 58e1f7: cmp ax, 0x3d
        if (!R.cL) { pc = 0x58e203; continue; } // 58e1fb: jge 0x58e203
        pc = 0x58e1fd; continue;
      case 0x58e1fd:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 58e1fd: mov al, 2
        R.esi = (R.pop()) | 0; // 58e1ff: pop esi
        return R.ret(1); // 58e200: ret 4
      case 0x58e203:
        R.sub(((R.eax >>> 0) & 0xffff), 0x65, 16); // 58e203: cmp ax, 0x65
        R.esi = (R.pop()) | 0; // 58e207: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 58e208: setge al
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 58e20b: add eax, 3
        return R.ret(1); // 58e20e: ret 4
      default: throw new Error(`f_58e190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
