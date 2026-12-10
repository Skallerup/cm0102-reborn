// 0x936510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 934b60=9
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_936510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x936510;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x936510:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936510: xor eax, eax
        R.push((R.ebx >>> 0)); // 936512: push ebx
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 936513: cmp word ptr [esp + 0x1c], ax
        R.push((R.esi >>> 0)); // 936518: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936519: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 93651d: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93651e: mov edi, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 936522: setne al
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 936525: cmp word ptr [esp + 0x18], 0
        R.m.w32(((R.edi + 0x448) | 0) >>> 0, (R.eax >>> 0)); // 93652b: mov dword ptr [edi + 0x448], eax
        if (!R.zf) { pc = 0x93658c; continue; } // 936531: jne 0x93658c
        pc = 0x936533; continue;
      case 0x936533:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 936533: movsx eax, word ptr [esp + 0x28]
        R.ecx = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 936538: movsx ecx, word ptr [esi + 2]
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93653c: mov edx, dword ptr [esi + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93653f: add eax, ecx
        R.ecx = (R.m.u32(((R.edi + 0x3c8) | 0) >>> 0)) | 0; // 936541: mov ecx, dword ptr [edi + 0x3c8]
        R.push((R.ebp >>> 0)); // 936547: push ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936548: test eax, eax
        if (R.cLE) { pc = 0x936561; continue; } // 93654a: jle 0x936561
        pc = 0x93654c; continue;
      case 0x93654c:
        R.edi = ((R.edx >>> 0)) | 0; // 93654c: mov edi, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 93654e: mov ebx, eax
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 936550: sub edi, ecx
        pc = 0x936552; continue;
      case 0x936552:
        R.ebp = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 936552: mov ebp, dword ptr [edi + ecx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 936555: mov dword ptr [ecx], ebp
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 936557: add ecx, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 93655a: dec ebx
        if (!R.zf) { pc = 0x936552; continue; } // 93655b: jne 0x936552
        pc = 0x93655d; continue;
      case 0x93655d:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93655d: mov edi, dword ptr [esp + 0x14]
        pc = 0x936561; continue;
      case 0x936561:
        R.ecx = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 936561: movsx ecx, word ptr [esi + 2]
        R.ebx = (R.m.u32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0)) | 0; // 936565: mov ebx, dword ptr [edx + ecx*4 + 4]
        R.ebp = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 936569: mov ebp, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93656c: mov edx, dword ptr [esi + 0x1c]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 93656f: sub ebx, ebp
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 936571: mov dword ptr [esi + 0x20], ebx
        R.ecx = (R.m.u32(((R.edi + 0x3cc) | 0) >>> 0)) | 0; // 936574: mov ecx, dword ptr [edi + 0x3cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93657a: test eax, eax
        R.ebp = (R.pop()) | 0; // 93657c: pop ebp
        if (R.cLE) { pc = 0x93658c; continue; } // 93657d: jle 0x93658c
        pc = 0x93657f; continue;
      case 0x93657f:
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 93657f: sub edx, ecx
        pc = 0x936581; continue;
      case 0x936581:
        R.ebx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 936581: mov ebx, dword ptr [ecx + edx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 936584: mov dword ptr [ecx], ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 936586: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 936589: dec eax
        if (!R.zf) { pc = 0x936581; continue; } // 93658a: jne 0x936581
        pc = 0x93658c; continue;
      case 0x93658c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93658c: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 936590: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 936594: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 936598: push 0
        R.push(0x0); // 93659a: push 0
        R.push(0x0); // 93659c: push 0
        R.push(0x0); // 93659e: push 0
        R.push((R.edx >>> 0)); // 9365a0: push edx
        R.push((R.eax >>> 0)); // 9365a1: push eax
        R.push((R.ecx >>> 0)); // 9365a2: push ecx
        R.push((R.esi >>> 0)); // 9365a3: push esi
        R.push((R.edi >>> 0)); // 9365a4: push edi
        R.call(0x934b60, { n: 9, thisEcx: false, calleeClean: false }); // 9365a5: call 0x934b60
        R.ecx = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9365aa: movsx ecx, word ptr [esi + 2]
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 9365ae: mov edx, dword ptr [esi + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9365b1: add esp, 0x24
        R.edi = (R.m.u32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0)) | 0; // 9365b4: mov edi, dword ptr [edx + ecx*4 + 4]
        R.ebx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 9365b8: mov ebx, dword ptr [edx + ecx*4]
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 9365bb: sub edi, ebx
        R.edi = (R.add((R.edi >>> 0), 0x20, 32)) | 0; // 9365bd: add edi, 0x20
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 9365c0: sar edi, 6
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 9365c3: mov dword ptr [esi + 0x24], edi
        R.edi = (R.pop()) | 0; // 9365c6: pop edi
        R.esi = (R.pop()) | 0; // 9365c7: pop esi
        R.ebx = (R.pop()) | 0; // 9365c8: pop ebx
        return R.ret(0); // 9365c9: ret 
      default: throw new Error(`f_936510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
