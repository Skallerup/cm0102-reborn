// 0x6cf750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cf750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cf750;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cf750:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cf750: mov ax, word ptr [ecx + 0x8ed4]
        R.push((R.ebx >>> 0)); // 6cf757: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf758: xor bl, bl
        R.sub(((R.eax >>> 0) & 0xffff), 0x1ef, 16); // 6cf75a: cmp ax, 0x1ef
        R.push((R.esi >>> 0)); // 6cf75e: push esi
        if (!R.zf) { pc = 0x6cf765; continue; } // 6cf75f: jne 0x6cf765
        pc = 0x6cf761; continue;
      case 0x6cf761:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf761: xor al, al
        pc = 0x6cf76d; continue; // 6cf763: jmp 0x6cf76d
      case 0x6cf765:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3de, 16); // 6cf765: cmp ax, 0x3de
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cf769: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cf76c: inc eax
        pc = 0x6cf76d; continue;
      case 0x6cf76d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf76d: mov dl, byte ptr [esp + 0x10]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf771: movsx eax, al
        R.m.w16(((R.ecx + R.eax * 2 + 0x214) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x214) | 0) >>> 0), 1, 16)); // 6cf774: inc word ptr [ecx + eax*2 + 0x214]
        R.m.w16(((R.ecx + 0x21a) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x21a) | 0) >>> 0), 1, 16)); // 6cf77c: inc word ptr [ecx + 0x21a]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cf783: cmp dl, bl
        if (R.zf) { pc = 0x6cfafb; continue; } // 6cf785: je 0x6cfafb
        pc = 0x6cf78b; continue;
      case 0x6cf78b:
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf78b: movsx edx, byte ptr [ecx + 0x8e9b]
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.edx + R.ecx + 0xa) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf792: movsx si, byte ptr [edx + ecx + 0xa]
        R.m.w16(((R.ecx + 0x1fe) | 0) >>> 0, R.sub(R.m.u16(((R.ecx + 0x1fe) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 6cf798: sub word ptr [ecx + 0x1fe], si
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cf79f: add edx, ecx
        R.push((R.edi >>> 0)); // 6cf7a1: push edi
        R.edi = (R.m.u32(((R.ecx + 0x8f12) | 0) >>> 0)) | 0; // 6cf7a2: mov edi, dword ptr [ecx + 0x8f12]
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.edx + 0x41) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf7a8: movsx si, byte ptr [edx + 0x41]
        R.m.w16(((R.ecx + 0x208) | 0) >>> 0, R.sub(R.m.u16(((R.ecx + 0x208) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 6cf7ad: sub word ptr [ecx + 0x208], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.edx + 0x78) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf7b4: movsx si, byte ptr [edx + 0x78]
        R.m.w16(((R.ecx + 0x212) | 0) >>> 0, R.sub(R.m.u16(((R.ecx + 0x212) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 6cf7b9: sub word ptr [ecx + 0x212], si
        R.esi = (((R.m.u8(((R.edx + 0x8d51) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf7c0: movsx esi, byte ptr [edx + 0x8d51]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf7c7: sub edi, esi
        R.m.w32(((R.ecx + 0x8f12) | 0) >>> 0, (R.edi >>> 0)); // 6cf7c9: mov dword ptr [ecx + 0x8f12], edi
        R.edi = (R.m.u32(((R.ecx + 0x8f26) | 0) >>> 0)) | 0; // 6cf7cf: mov edi, dword ptr [ecx + 0x8f26]
        R.esi = (((R.m.u8(((R.edx + 0x8d88) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf7d5: movsx esi, byte ptr [edx + 0x8d88]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf7dc: sub edi, esi
        R.m.w32(((R.ecx + 0x8f26) | 0) >>> 0, (R.edi >>> 0)); // 6cf7de: mov dword ptr [ecx + 0x8f26], edi
        R.edi = (R.m.u32(((R.ecx + 0x8f3a) | 0) >>> 0)) | 0; // 6cf7e4: mov edi, dword ptr [ecx + 0x8f3a]
        R.esi = (((R.m.u8(((R.edx + 0x8dbf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf7ea: movsx esi, byte ptr [edx + 0x8dbf]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf7f1: sub edi, esi
        R.m.w32(((R.ecx + 0x8f3a) | 0) >>> 0, (R.edi >>> 0)); // 6cf7f3: mov dword ptr [ecx + 0x8f3a], edi
        R.edi = (R.m.u32(((R.ecx + 0x8f4e) | 0) >>> 0)) | 0; // 6cf7f9: mov edi, dword ptr [ecx + 0x8f4e]
        R.esi = (((R.m.u8(((R.edx + 0x8df6) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf7ff: movsx esi, byte ptr [edx + 0x8df6]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf806: sub edi, esi
        R.m.w32(((R.ecx + 0x8f4e) | 0) >>> 0, (R.edi >>> 0)); // 6cf808: mov dword ptr [ecx + 0x8f4e], edi
        R.edi = (R.m.u32(((R.ecx + 0x8f62) | 0) >>> 0)) | 0; // 6cf80e: mov edi, dword ptr [ecx + 0x8f62]
        R.esi = (((R.m.u8(((R.edx + 0x8e2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf814: movsx esi, byte ptr [edx + 0x8e2d]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf81b: sub edi, esi
        R.m.w32(((R.ecx + 0x8f62) | 0) >>> 0, (R.edi >>> 0)); // 6cf81d: mov dword ptr [ecx + 0x8f62], edi
        R.edi = (R.m.u32(((R.ecx + 0x8f76) | 0) >>> 0)) | 0; // 6cf823: mov edi, dword ptr [ecx + 0x8f76]
        R.esi = (((R.m.u8(((R.edx + 0x8e64) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf829: movsx esi, byte ptr [edx + 0x8e64]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 6cf830: sub edi, esi
        R.m.w32(((R.ecx + 0x8f76) | 0) >>> 0, (R.edi >>> 0)); // 6cf832: mov dword ptr [ecx + 0x8f76], edi
        R.m.w8(((R.edx + 0x8d51) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf838: mov byte ptr [edx + 0x8d51], bl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf83e: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x8d88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf845: mov byte ptr [edx + ecx + 0x8d88], bl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf84c: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x8dbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf853: mov byte ptr [edx + ecx + 0x8dbf], bl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf85a: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x8df6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf861: mov byte ptr [edx + ecx + 0x8df6], bl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf868: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x8e2d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf86f: mov byte ptr [edx + ecx + 0x8e2d], bl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf876: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x8e64) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf87d: mov byte ptr [edx + ecx + 0x8e64], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf884: mov dl, byte ptr [ecx + 0x8ea8]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 6cf88a: cmp dl, 3
        if (!R.cLE) { pc = 0x6cf953; continue; } // 6cf88d: jg 0x6cf953
        pc = 0x6cf893; continue;
      case 0x6cf893:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6cf893: cmp byte ptr [esp + 0x10], bl
        if (!R.zf) { pc = 0x6cf8d4; continue; } // 6cf897: jne 0x6cf8d4
        pc = 0x6cf899; continue;
      case 0x6cf899:
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f52) | 0) >>> 0)) | 0; // 6cf899: mov edi, dword ptr [ecx + eax*4 + 0x8f52]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cf8a0: inc edi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f52) | 0) >>> 0, (R.edi >>> 0)); // 6cf8a1: mov dword ptr [ecx + eax*4 + 0x8f52], edi
        R.esi = (R.m.u32(((R.ecx + 0x8f5e) | 0) >>> 0)) | 0; // 6cf8a8: mov esi, dword ptr [ecx + 0x8f5e]
        R.edx = (R.m.u32(((R.ecx + 0x8f62) | 0) >>> 0)) | 0; // 6cf8ae: mov edx, dword ptr [ecx + 0x8f62]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cf8b4: inc esi
        R.m.w32(((R.ecx + 0x8f5e) | 0) >>> 0, (R.esi >>> 0)); // 6cf8b5: mov dword ptr [ecx + 0x8f5e], esi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cf8bb: inc edx
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf8bc: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w32(((R.ecx + 0x8f62) | 0) >>> 0, (R.edx >>> 0)); // 6cf8c3: mov dword ptr [ecx + 0x8f62], edx
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cf8c9: mov dl, 1
        R.m.w8(((R.esi + R.ecx + 0x8e2d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cf8cb: mov byte ptr [esi + ecx + 0x8e2d], dl
        pc = 0x6cf917; continue; // 6cf8d2: jmp 0x6cf917
      case 0x6cf8d4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf8d4: mov bl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cf8d8: mov dl, 1
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cf8da: cmp bl, dl
        if (!R.zf) { pc = 0x6cf915; continue; } // 6cf8dc: jne 0x6cf915
        pc = 0x6cf8de; continue;
      case 0x6cf8de:
        R.ebx = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f16) | 0) >>> 0)) | 0; // 6cf8de: mov ebx, dword ptr [ecx + eax*4 + 0x8f16]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6cf8e5: inc ebx
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f16) | 0) >>> 0, (R.ebx >>> 0)); // 6cf8e6: mov dword ptr [ecx + eax*4 + 0x8f16], ebx
        R.edi = (R.m.u32(((R.ecx + 0x8f22) | 0) >>> 0)) | 0; // 6cf8ed: mov edi, dword ptr [ecx + 0x8f22]
        R.esi = (R.m.u32(((R.ecx + 0x8f26) | 0) >>> 0)) | 0; // 6cf8f3: mov esi, dword ptr [ecx + 0x8f26]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cf8f9: inc edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cf8fa: inc esi
        R.m.w32(((R.ecx + 0x8f22) | 0) >>> 0, (R.edi >>> 0)); // 6cf8fb: mov dword ptr [ecx + 0x8f22], edi
        R.m.w32(((R.ecx + 0x8f26) | 0) >>> 0, (R.esi >>> 0)); // 6cf901: mov dword ptr [ecx + 0x8f26], esi
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf907: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.esi + R.ecx + 0x8d88) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cf90e: mov byte ptr [esi + ecx + 0x8d88], dl
        pc = 0x6cf915; continue;
      case 0x6cf915:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf915: xor bl, bl
        pc = 0x6cf917; continue;
      case 0x6cf917:
        R.m.w16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0), 1, 16)); // 6cf917: inc word ptr [ecx + eax*2 + 0x1f6]
        R.m.w16(((R.ecx + 0x1fc) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x1fc) | 0) >>> 0), 1, 16)); // 6cf91f: inc word ptr [ecx + 0x1fc]
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf926: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w16(((R.ecx + 0x1fe) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x1fe) | 0) >>> 0), 1, 16)); // 6cf92d: inc word ptr [ecx + 0x1fe]
        R.m.w8(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cf934: mov byte ptr [eax + ecx + 0xa], dl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf938: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf93f: mov byte ptr [edx + ecx + 0x41], bl
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf943: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.eax + R.ecx + 0x78) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf94a: mov byte ptr [eax + ecx + 0x78], bl
        pc = 0x6cfad7; continue; // 6cf94e: jmp 0x6cfad7
      case 0x6cf953:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6cf953: cmp dl, 8
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf956: mov dl, byte ptr [esp + 0x10]
        if (!R.cL) { pc = 0x6cfa1e; continue; } // 6cf95a: jge 0x6cfa1e
        pc = 0x6cf960; continue;
      case 0x6cf960:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cf960: cmp dl, bl
        if (!R.zf) { pc = 0x6cf99f; continue; } // 6cf962: jne 0x6cf99f
        pc = 0x6cf964; continue;
      case 0x6cf964:
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f2a) | 0) >>> 0)) | 0; // 6cf964: mov edi, dword ptr [ecx + eax*4 + 0x8f2a]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cf96b: inc edi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f2a) | 0) >>> 0, (R.edi >>> 0)); // 6cf96c: mov dword ptr [ecx + eax*4 + 0x8f2a], edi
        R.esi = (R.m.u32(((R.ecx + 0x8f36) | 0) >>> 0)) | 0; // 6cf973: mov esi, dword ptr [ecx + 0x8f36]
        R.edx = (R.m.u32(((R.ecx + 0x8f3a) | 0) >>> 0)) | 0; // 6cf979: mov edx, dword ptr [ecx + 0x8f3a]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cf97f: inc esi
        R.m.w32(((R.ecx + 0x8f36) | 0) >>> 0, (R.esi >>> 0)); // 6cf980: mov dword ptr [ecx + 0x8f36], esi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cf986: inc edx
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf987: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w32(((R.ecx + 0x8f3a) | 0) >>> 0, (R.edx >>> 0)); // 6cf98e: mov dword ptr [ecx + 0x8f3a], edx
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cf994: mov dl, 1
        R.m.w8(((R.esi + R.ecx + 0x8dbf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cf996: mov byte ptr [esi + ecx + 0x8dbf], dl
        pc = 0x6cf9e2; continue; // 6cf99d: jmp 0x6cf9e2
      case 0x6cf99f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf99f: mov bl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cf9a3: mov dl, 1
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cf9a5: cmp bl, dl
        if (!R.zf) { pc = 0x6cf9e0; continue; } // 6cf9a7: jne 0x6cf9e0
        pc = 0x6cf9a9; continue;
      case 0x6cf9a9:
        R.ebx = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f3e) | 0) >>> 0)) | 0; // 6cf9a9: mov ebx, dword ptr [ecx + eax*4 + 0x8f3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6cf9b0: inc ebx
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f3e) | 0) >>> 0, (R.ebx >>> 0)); // 6cf9b1: mov dword ptr [ecx + eax*4 + 0x8f3e], ebx
        R.edi = (R.m.u32(((R.ecx + 0x8f4a) | 0) >>> 0)) | 0; // 6cf9b8: mov edi, dword ptr [ecx + 0x8f4a]
        R.esi = (R.m.u32(((R.ecx + 0x8f4e) | 0) >>> 0)) | 0; // 6cf9be: mov esi, dword ptr [ecx + 0x8f4e]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cf9c4: inc edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cf9c5: inc esi
        R.m.w32(((R.ecx + 0x8f4a) | 0) >>> 0, (R.edi >>> 0)); // 6cf9c6: mov dword ptr [ecx + 0x8f4a], edi
        R.m.w32(((R.ecx + 0x8f4e) | 0) >>> 0, (R.esi >>> 0)); // 6cf9cc: mov dword ptr [ecx + 0x8f4e], esi
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf9d2: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.esi + R.ecx + 0x8df6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cf9d9: mov byte ptr [esi + ecx + 0x8df6], dl
        pc = 0x6cf9e0; continue;
      case 0x6cf9e0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf9e0: xor bl, bl
        pc = 0x6cf9e2; continue;
      case 0x6cf9e2:
        R.m.w16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0), 1, 16)); // 6cf9e2: inc word ptr [ecx + eax*2 + 0x200]
        R.m.w16(((R.ecx + 0x206) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x206) | 0) >>> 0), 1, 16)); // 6cf9ea: inc word ptr [ecx + 0x206]
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf9f1: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w16(((R.ecx + 0x208) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x208) | 0) >>> 0), 1, 16)); // 6cf9f8: inc word ptr [ecx + 0x208]
        R.m.w8(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf9ff: mov byte ptr [eax + ecx + 0xa], bl
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfa03: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.eax + R.ecx + 0x41) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cfa0a: mov byte ptr [eax + ecx + 0x41], dl
        R.edx = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfa0e: movsx edx, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.edx + R.ecx + 0x78) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfa15: mov byte ptr [edx + ecx + 0x78], bl
        pc = 0x6cfad7; continue; // 6cfa19: jmp 0x6cfad7
      case 0x6cfa1e:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cfa1e: cmp dl, bl
        if (!R.zf) { pc = 0x6cfa5d; continue; } // 6cfa20: jne 0x6cfa5d
        pc = 0x6cfa22; continue;
      case 0x6cfa22:
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f02) | 0) >>> 0)) | 0; // 6cfa22: mov edi, dword ptr [ecx + eax*4 + 0x8f02]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cfa29: inc edi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f02) | 0) >>> 0, (R.edi >>> 0)); // 6cfa2a: mov dword ptr [ecx + eax*4 + 0x8f02], edi
        R.esi = (R.m.u32(((R.ecx + 0x8f0e) | 0) >>> 0)) | 0; // 6cfa31: mov esi, dword ptr [ecx + 0x8f0e]
        R.edx = (R.m.u32(((R.ecx + 0x8f12) | 0) >>> 0)) | 0; // 6cfa37: mov edx, dword ptr [ecx + 0x8f12]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfa3d: inc esi
        R.m.w32(((R.ecx + 0x8f0e) | 0) >>> 0, (R.esi >>> 0)); // 6cfa3e: mov dword ptr [ecx + 0x8f0e], esi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfa44: inc edx
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfa45: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w32(((R.ecx + 0x8f12) | 0) >>> 0, (R.edx >>> 0)); // 6cfa4c: mov dword ptr [ecx + 0x8f12], edx
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cfa52: mov dl, 1
        R.m.w8(((R.esi + R.ecx + 0x8d51) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cfa54: mov byte ptr [esi + ecx + 0x8d51], dl
        pc = 0x6cfaa0; continue; // 6cfa5b: jmp 0x6cfaa0
      case 0x6cfa5d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfa5d: mov bl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cfa61: mov dl, 1
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cfa63: cmp bl, dl
        if (!R.zf) { pc = 0x6cfa9e; continue; } // 6cfa65: jne 0x6cfa9e
        pc = 0x6cfa67; continue;
      case 0x6cfa67:
        R.ebx = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f66) | 0) >>> 0)) | 0; // 6cfa67: mov ebx, dword ptr [ecx + eax*4 + 0x8f66]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6cfa6e: inc ebx
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f66) | 0) >>> 0, (R.ebx >>> 0)); // 6cfa6f: mov dword ptr [ecx + eax*4 + 0x8f66], ebx
        R.edi = (R.m.u32(((R.ecx + 0x8f72) | 0) >>> 0)) | 0; // 6cfa76: mov edi, dword ptr [ecx + 0x8f72]
        R.esi = (R.m.u32(((R.ecx + 0x8f76) | 0) >>> 0)) | 0; // 6cfa7c: mov esi, dword ptr [ecx + 0x8f76]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6cfa82: inc edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfa83: inc esi
        R.m.w32(((R.ecx + 0x8f72) | 0) >>> 0, (R.edi >>> 0)); // 6cfa84: mov dword ptr [ecx + 0x8f72], edi
        R.m.w32(((R.ecx + 0x8f76) | 0) >>> 0, (R.esi >>> 0)); // 6cfa8a: mov dword ptr [ecx + 0x8f76], esi
        R.esi = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfa90: movsx esi, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.esi + R.ecx + 0x8e64) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cfa97: mov byte ptr [esi + ecx + 0x8e64], dl
        pc = 0x6cfa9e; continue;
      case 0x6cfa9e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cfa9e: xor bl, bl
        pc = 0x6cfaa0; continue;
      case 0x6cfaa0:
        R.m.w16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0), 1, 16)); // 6cfaa0: inc word ptr [ecx + eax*2 + 0x20a]
        R.m.w16(((R.ecx + 0x210) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x210) | 0) >>> 0), 1, 16)); // 6cfaa8: inc word ptr [ecx + 0x210]
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfaaf: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w16(((R.ecx + 0x212) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x212) | 0) >>> 0), 1, 16)); // 6cfab6: inc word ptr [ecx + 0x212]
        R.m.w8(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfabd: mov byte ptr [eax + ecx + 0xa], bl
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfac1: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.eax + R.ecx + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfac8: mov byte ptr [eax + ecx + 0x41], bl
        R.eax = (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cfacc: movsx eax, byte ptr [ecx + 0x8e9b]
        R.m.w8(((R.eax + R.ecx + 0x78) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cfad3: mov byte ptr [eax + ecx + 0x78], dl
        pc = 0x6cfad7; continue;
      case 0x6cfad7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8e9b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfad7: mov dl, byte ptr [ecx + 0x8e9b]
        R.edi = (R.pop()) | 0; // 6cfadd: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cfade: inc dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cfae0: mov al, dl
        R.m.w8(((R.ecx + 0x8e9b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cfae2: mov byte ptr [ecx + 0x8e9b], dl
        R.sub(((R.eax >>> 0) & 0xff), 0x37, 8); // 6cfae8: cmp al, 0x37
        if (R.cL) { pc = 0x6cfc54; continue; } // 6cfaea: jl 0x6cfc54
        pc = 0x6cfaf0; continue;
      case 0x6cfaf0:
        R.m.w8(((R.ecx + 0x8e9b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cfaf0: mov byte ptr [ecx + 0x8e9b], bl
        R.esi = (R.pop()) | 0; // 6cfaf6: pop esi
        R.ebx = (R.pop()) | 0; // 6cfaf7: pop ebx
        return R.ret(2); // 6cfaf8: ret 8
      case 0x6cfafb:
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), 0xff, 8); // 6cfafb: cmp byte ptr [esp + 0xc], 0xff
        if (R.zf) { pc = 0x6cfc54; continue; } // 6cfb00: je 0x6cfc54
        pc = 0x6cfb06; continue;
      case 0x6cfb06:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfb06: mov dl, byte ptr [ecx + 0x8ea8]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 6cfb0c: cmp dl, 3
        if (!R.cLE) { pc = 0x6cfb7e; continue; } // 6cfb0f: jg 0x6cfb7e
        pc = 0x6cfb11; continue;
      case 0x6cfb11:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfb11: mov dl, byte ptr [esp + 0xc]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cfb15: cmp dl, bl
        if (!R.zf) { pc = 0x6cfb49; continue; } // 6cfb17: jne 0x6cfb49
        pc = 0x6cfb19; continue;
      case 0x6cfb19:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f52) | 0) >>> 0)) | 0; // 6cfb19: mov esi, dword ptr [ecx + eax*4 + 0x8f52]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfb20: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f52) | 0) >>> 0, (R.esi >>> 0)); // 6cfb21: mov dword ptr [ecx + eax*4 + 0x8f52], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f5e) | 0) >>> 0)) | 0; // 6cfb28: mov edx, dword ptr [ecx + 0x8f5e]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfb2e: inc edx
        R.esi = (R.pop()) | 0; // 6cfb2f: pop esi
        R.m.w32(((R.ecx + 0x8f5e) | 0) >>> 0, (R.edx >>> 0)); // 6cfb30: mov dword ptr [ecx + 0x8f5e], edx
        R.m.w16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0), 1, 16)); // 6cfb36: inc word ptr [ecx + eax*2 + 0x1f6]
        R.m.w16(((R.ecx + 0x1fc) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x1fc) | 0) >>> 0), 1, 16)); // 6cfb3e: inc word ptr [ecx + 0x1fc]
        R.ebx = (R.pop()) | 0; // 6cfb45: pop ebx
        return R.ret(2); // 6cfb46: ret 8
      case 0x6cfb49:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6cfb49: cmp dl, 1
        if (!R.zf) { pc = 0x6cfb6a; continue; } // 6cfb4c: jne 0x6cfb6a
        pc = 0x6cfb4e; continue;
      case 0x6cfb4e:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f16) | 0) >>> 0)) | 0; // 6cfb4e: mov esi, dword ptr [ecx + eax*4 + 0x8f16]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfb55: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f16) | 0) >>> 0, (R.esi >>> 0)); // 6cfb56: mov dword ptr [ecx + eax*4 + 0x8f16], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f22) | 0) >>> 0)) | 0; // 6cfb5d: mov edx, dword ptr [ecx + 0x8f22]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfb63: inc edx
        R.m.w32(((R.ecx + 0x8f22) | 0) >>> 0, (R.edx >>> 0)); // 6cfb64: mov dword ptr [ecx + 0x8f22], edx
        pc = 0x6cfb6a; continue;
      case 0x6cfb6a:
        R.m.w16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x1f6) | 0) >>> 0), 1, 16)); // 6cfb6a: inc word ptr [ecx + eax*2 + 0x1f6]
        R.m.w16(((R.ecx + 0x1fc) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x1fc) | 0) >>> 0), 1, 16)); // 6cfb72: inc word ptr [ecx + 0x1fc]
        R.esi = (R.pop()) | 0; // 6cfb79: pop esi
        R.ebx = (R.pop()) | 0; // 6cfb7a: pop ebx
        return R.ret(2); // 6cfb7b: ret 8
      case 0x6cfb7e:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6cfb7e: cmp dl, 8
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cfb81: mov dl, byte ptr [esp + 0xc]
        if (!R.cL) { pc = 0x6cfbf0; continue; } // 6cfb85: jge 0x6cfbf0
        pc = 0x6cfb87; continue;
      case 0x6cfb87:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cfb87: cmp dl, bl
        if (!R.zf) { pc = 0x6cfbbb; continue; } // 6cfb89: jne 0x6cfbbb
        pc = 0x6cfb8b; continue;
      case 0x6cfb8b:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f2a) | 0) >>> 0)) | 0; // 6cfb8b: mov esi, dword ptr [ecx + eax*4 + 0x8f2a]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfb92: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f2a) | 0) >>> 0, (R.esi >>> 0)); // 6cfb93: mov dword ptr [ecx + eax*4 + 0x8f2a], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f36) | 0) >>> 0)) | 0; // 6cfb9a: mov edx, dword ptr [ecx + 0x8f36]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfba0: inc edx
        R.esi = (R.pop()) | 0; // 6cfba1: pop esi
        R.m.w32(((R.ecx + 0x8f36) | 0) >>> 0, (R.edx >>> 0)); // 6cfba2: mov dword ptr [ecx + 0x8f36], edx
        R.m.w16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0), 1, 16)); // 6cfba8: inc word ptr [ecx + eax*2 + 0x200]
        R.m.w16(((R.ecx + 0x206) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x206) | 0) >>> 0), 1, 16)); // 6cfbb0: inc word ptr [ecx + 0x206]
        R.ebx = (R.pop()) | 0; // 6cfbb7: pop ebx
        return R.ret(2); // 6cfbb8: ret 8
      case 0x6cfbbb:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6cfbbb: cmp dl, 1
        if (!R.zf) { pc = 0x6cfbdc; continue; } // 6cfbbe: jne 0x6cfbdc
        pc = 0x6cfbc0; continue;
      case 0x6cfbc0:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f3e) | 0) >>> 0)) | 0; // 6cfbc0: mov esi, dword ptr [ecx + eax*4 + 0x8f3e]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfbc7: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f3e) | 0) >>> 0, (R.esi >>> 0)); // 6cfbc8: mov dword ptr [ecx + eax*4 + 0x8f3e], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f4a) | 0) >>> 0)) | 0; // 6cfbcf: mov edx, dword ptr [ecx + 0x8f4a]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfbd5: inc edx
        R.m.w32(((R.ecx + 0x8f4a) | 0) >>> 0, (R.edx >>> 0)); // 6cfbd6: mov dword ptr [ecx + 0x8f4a], edx
        pc = 0x6cfbdc; continue;
      case 0x6cfbdc:
        R.m.w16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x200) | 0) >>> 0), 1, 16)); // 6cfbdc: inc word ptr [ecx + eax*2 + 0x200]
        R.m.w16(((R.ecx + 0x206) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x206) | 0) >>> 0), 1, 16)); // 6cfbe4: inc word ptr [ecx + 0x206]
        R.esi = (R.pop()) | 0; // 6cfbeb: pop esi
        R.ebx = (R.pop()) | 0; // 6cfbec: pop ebx
        return R.ret(2); // 6cfbed: ret 8
      case 0x6cfbf0:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cfbf0: cmp dl, bl
        if (!R.zf) { pc = 0x6cfc24; continue; } // 6cfbf2: jne 0x6cfc24
        pc = 0x6cfbf4; continue;
      case 0x6cfbf4:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f02) | 0) >>> 0)) | 0; // 6cfbf4: mov esi, dword ptr [ecx + eax*4 + 0x8f02]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfbfb: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f02) | 0) >>> 0, (R.esi >>> 0)); // 6cfbfc: mov dword ptr [ecx + eax*4 + 0x8f02], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f0e) | 0) >>> 0)) | 0; // 6cfc03: mov edx, dword ptr [ecx + 0x8f0e]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfc09: inc edx
        R.esi = (R.pop()) | 0; // 6cfc0a: pop esi
        R.m.w32(((R.ecx + 0x8f0e) | 0) >>> 0, (R.edx >>> 0)); // 6cfc0b: mov dword ptr [ecx + 0x8f0e], edx
        R.m.w16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0), 1, 16)); // 6cfc11: inc word ptr [ecx + eax*2 + 0x20a]
        R.m.w16(((R.ecx + 0x210) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x210) | 0) >>> 0), 1, 16)); // 6cfc19: inc word ptr [ecx + 0x210]
        R.ebx = (R.pop()) | 0; // 6cfc20: pop ebx
        return R.ret(2); // 6cfc21: ret 8
      case 0x6cfc24:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6cfc24: cmp dl, 1
        if (!R.zf) { pc = 0x6cfc45; continue; } // 6cfc27: jne 0x6cfc45
        pc = 0x6cfc29; continue;
      case 0x6cfc29:
        R.esi = (R.m.u32(((R.ecx + R.eax * 4 + 0x8f66) | 0) >>> 0)) | 0; // 6cfc29: mov esi, dword ptr [ecx + eax*4 + 0x8f66]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6cfc30: inc esi
        R.m.w32(((R.ecx + R.eax * 4 + 0x8f66) | 0) >>> 0, (R.esi >>> 0)); // 6cfc31: mov dword ptr [ecx + eax*4 + 0x8f66], esi
        R.edx = (R.m.u32(((R.ecx + 0x8f72) | 0) >>> 0)) | 0; // 6cfc38: mov edx, dword ptr [ecx + 0x8f72]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cfc3e: inc edx
        R.m.w32(((R.ecx + 0x8f72) | 0) >>> 0, (R.edx >>> 0)); // 6cfc3f: mov dword ptr [ecx + 0x8f72], edx
        pc = 0x6cfc45; continue;
      case 0x6cfc45:
        R.m.w16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2 + 0x20a) | 0) >>> 0), 1, 16)); // 6cfc45: inc word ptr [ecx + eax*2 + 0x20a]
        R.m.w16(((R.ecx + 0x210) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x210) | 0) >>> 0), 1, 16)); // 6cfc4d: inc word ptr [ecx + 0x210]
        pc = 0x6cfc54; continue;
      case 0x6cfc54:
        R.esi = (R.pop()) | 0; // 6cfc54: pop esi
        R.ebx = (R.pop()) | 0; // 6cfc55: pop ebx
        return R.ret(2); // 6cfc56: ret 8
      default: throw new Error(`f_6cf750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
