// 0x4a1fb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a1fb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a1fb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a1fb0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 4a1fb0: sub esp, 8
        R.eax = (((R.esp) | 0)) | 0; // 4a1fb3: lea eax, [esp]
        R.push((R.ebx >>> 0)); // 4a1fb7: push ebx
        R.push((R.esi >>> 0)); // 4a1fb8: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a1fb9: mov esi, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 4a1fbd: push edi
        R.push((R.esi >>> 0)); // 4a1fbe: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 4a1fbf: mov ebx, ecx
        R.push((R.eax >>> 0)); // 4a1fc1: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1fc2: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a1fc7: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a1fca: mov dword ptr [ebx + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a1fcd: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4a1fd0: mov dword ptr [ebx + 0xc], edx
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4a1fd3: mov eax, dword ptr [esi + 0x10]
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4a1fd6: mov dword ptr [ebx + 0x10], eax
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a1fd9: mov ecx, dword ptr [esi + 0x14]
        R.edx = (((R.esi + 0x18) | 0)) | 0; // 4a1fdc: lea edx, [esi + 0x18]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4a1fdf: lea eax, [esp + 0xc]
        R.m.w32(((R.ebx + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4a1fe3: mov dword ptr [ebx + 0x14], ecx
        R.push((R.edx >>> 0)); // 4a1fe6: push edx
        R.push((R.eax >>> 0)); // 4a1fe7: push eax
        R.ecx = (((R.ebx + 0x18) | 0)) | 0; // 4a1fe8: lea ecx, [ebx + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1feb: call 0x417c10
        R.esi = (R.add((R.esi >>> 0), 0x20, 32)) | 0; // 4a1ff0: add esi, 0x20
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4a1ff3: lea ecx, [esp + 0xc]
        R.edi = (((R.ebx + 0x20) | 0)) | 0; // 4a1ff7: lea edi, [ebx + 0x20]
        R.push((R.esi >>> 0)); // 4a1ffa: push esi
        R.push((R.ecx >>> 0)); // 4a1ffb: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 4a1ffc: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1ffe: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2003: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4a2006: mov dword ptr [edi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2009: mov ax, word ptr [esi + 0xc]
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a200d: mov word ptr [edi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2011: mov cx, word ptr [esi + 0xe]
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a2015: mov word ptr [edi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2019: mov dl, byte ptr [esi + 0x10]
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a201c: mov byte ptr [edi + 0x10], dl
        R.eax = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 4a201f: mov eax, dword ptr [esi + 0x11]
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 4a2022: mov dword ptr [edi + 0x11], eax
        R.ecx = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 4a2025: mov ecx, dword ptr [esi + 0x15]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 4a2028: mov dword ptr [edi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a202b: mov dl, byte ptr [esi + 0x19]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a202e: mov byte ptr [edi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2031: mov al, byte ptr [esi + 0x1a]
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a2034: mov byte ptr [edi + 0x1a], al
        R.ecx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 4a2037: mov ecx, dword ptr [esi + 0x1b]
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 4a203a: mov dword ptr [edi + 0x1b], ecx
        R.edi = (R.pop()) | 0; // 4a203d: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 4a203e: mov eax, ebx
        R.esi = (R.pop()) | 0; // 4a2040: pop esi
        R.ebx = (R.pop()) | 0; // 4a2041: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a2042: add esp, 8
        return R.ret(1); // 4a2045: ret 4
      default: throw new Error(`f_4a1fb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
