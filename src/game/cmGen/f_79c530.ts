// 0x79c530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79c530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79c530;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79c530:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 79c530: sub esp, 8
        R.push((R.esi >>> 0)); // 79c533: push esi
        R.push((R.edi >>> 0)); // 79c534: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79c535: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 79c539: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79c53b: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 79c53d: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 79c53f: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 79c542: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 79c545: mov edx, dword ptr [edi + 8]
        R.eax = (((R.edi + 0xc) | 0)) | 0; // 79c548: lea eax, [edi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 79c54b: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 79c54f: push eax
        R.push((R.ecx >>> 0)); // 79c550: push ecx
        R.ecx = (((R.esi + 0xc) | 0)) | 0; // 79c551: lea ecx, [esi + 0xc]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 79c554: mov dword ptr [esi + 8], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 79c557: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c55c: mov dx, word ptr [edi + 0x14]
        R.m.w16(((R.esi + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 79c560: mov word ptr [esi + 0x14], dx
        R.eax = (R.m.u32(((R.edi + 0x16) | 0) >>> 0)) | 0; // 79c564: mov eax, dword ptr [edi + 0x16]
        R.m.w32(((R.esi + 0x16) | 0) >>> 0, (R.eax >>> 0)); // 79c567: mov dword ptr [esi + 0x16], eax
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 79c56a: mov ecx, dword ptr [edi + 0x1a]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 79c56d: mov dword ptr [esi + 0x1a], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c570: mov dx, word ptr [edi + 0x1e]
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 79c574: mov word ptr [esi + 0x1e], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c578: mov ax, word ptr [edi + 0x20]
        R.m.w16(((R.esi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79c57c: mov word ptr [esi + 0x20], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c580: mov cx, word ptr [edi + 0x22]
        R.m.w16(((R.esi + 0x22) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 79c584: mov word ptr [esi + 0x22], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c588: mov dl, byte ptr [edi + 0x24]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 79c58b: mov byte ptr [esi + 0x24], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c58e: mov al, byte ptr [edi + 0x25]
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c591: mov byte ptr [esi + 0x25], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c594: mov cl, byte ptr [edi + 0x26]
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 79c597: mov byte ptr [esi + 0x26], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c59a: mov dl, byte ptr [edi + 0x27]
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 79c59d: mov byte ptr [esi + 0x27], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c5a0: mov al, byte ptr [edi + 0x28]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c5a3: mov byte ptr [esi + 0x28], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c5a6: mov cl, byte ptr [edi + 0x29]
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 79c5a9: mov byte ptr [esi + 0x29], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c5ac: mov dl, byte ptr [edi + 0x2a]
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 79c5af: mov byte ptr [esi + 0x2a], dl
        R.eax = ((R.esi >>> 0)) | 0; // 79c5b2: mov eax, esi
        R.edi = (R.pop()) | 0; // 79c5b4: pop edi
        R.esi = (R.pop()) | 0; // 79c5b5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c5b6: add esp, 8
        return R.ret(1); // 79c5b9: ret 4
      default: throw new Error(`f_79c530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
