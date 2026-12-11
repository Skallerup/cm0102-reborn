// 0x6bac40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cda20=2tc, 6d6f70=7tc, 6e9630=6tc, 6ea4e0=8tc, 716450=1tc, 716e10=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6bb7d8_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0x3, 0xb3, 0x6b, 0x0, 0x78, 0xb3, 0x6b, 0x0, 0x88, 0xb2, 0x6b, 0x0, 0x2c, 0xb3, 0x6b, 0x0, 0xb1, 0xb2, 0x6b, 0x0, 0xda, 0xb2, 0x6b, 0x0, 0xd, 0xb2, 0x6b, 0x0, 0x36, 0xb2, 0x6b, 0x0, 0x5f, 0xb2, 0x6b, 0x0, 0xe4, 0xb1, 0x6b, 0x0, 0x52, 0xb3, 0x6b, 0x0, 0x9e, 0xb3, 0x6b, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xf1, 0xb3, 0x6b, 0x0, 0xea, 0xb3, 0x6b, 0x0, 0xf8, 0xb3, 0x6b, 0x0, 0xe3, 0xb3, 0x6b, 0x0, 0x72, 0xb7, 0x6b, 0x0, 0xd4, 0xb5, 0x6b, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x53, 0x8b, 0x5c, 0x24, 0x8, 0x55, 0x8b, 0x6c];
const RO_6bb848_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xf1, 0xb3, 0x6b, 0x0, 0xea, 0xb3, 0x6b, 0x0, 0xf8, 0xb3, 0x6b, 0x0, 0xe3, 0xb3, 0x6b, 0x0, 0x72, 0xb7, 0x6b, 0x0, 0xd4, 0xb5, 0x6b, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x53, 0x8b, 0x5c, 0x24, 0x8, 0x55, 0x8b, 0x6c, 0x24, 0x10, 0xf, 0xbe, 0x53, 0x27, 0x56, 0x57, 0x8d, 0x4, 0xd5, 0x0, 0x0, 0x0, 0x0, 0xbf, 0x14, 0x0, 0x0, 0x0, 0x2b, 0xc2, 0xc1, 0xe0, 0x5, 0x2b, 0xc2, 0x8d, 0x4, 0x80, 0x8d, 0xb4, 0xc1, 0x96, 0x47, 0x0, 0x0, 0x8b, 0x46, 0x69, 0x85, 0xc0, 0x74, 0x3b, 0x3b, 0xf3, 0x74, 0x2f, 0x8a, 0x46, 0x19, 0xd9, 0x44, 0x24, 0x18, 0x84, 0xc0, 0x7d, 0x12, 0xdc, 0xd, 0xa8, 0xa7, 0x96, 0x0, 0x51, 0xdc, 0x5, 0xe8, 0xd0, 0x96, 0x0, 0xd9, 0x1c, 0x24, 0xeb, 0x13, 0xdc, 0x5, 0x90, 0x78, 0x96, 0x0, 0x51, 0xdc, 0xd, 0x68, 0x89, 0x96, 0x0, 0xd9, 0x1c, 0x24, 0xeb, 0x1, 0x55, 0x8b, 0xce, 0xe8, 0x11, 0xab, 0x5, 0x0, 0x81, 0xc6, 0xbe, 0x1, 0x0, 0x0, 0x4f, 0x75, 0xb5];
const RO_6bb890_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x53, 0x8b, 0x5c, 0x24, 0x8, 0x55, 0x8b, 0x6c, 0x24, 0x10, 0xf, 0xbe, 0x53, 0x27, 0x56, 0x57, 0x8d, 0x4, 0xd5, 0x0, 0x0, 0x0, 0x0, 0xbf, 0x14, 0x0, 0x0, 0x0, 0x2b, 0xc2, 0xc1, 0xe0, 0x5, 0x2b, 0xc2, 0x8d, 0x4, 0x80, 0x8d, 0xb4, 0xc1, 0x96, 0x47, 0x0, 0x0, 0x8b, 0x46, 0x69, 0x85, 0xc0, 0x74, 0x3b, 0x3b, 0xf3, 0x74, 0x2f, 0x8a, 0x46, 0x19, 0xd9, 0x44, 0x24, 0x18, 0x84, 0xc0, 0x7d, 0x12, 0xdc, 0xd, 0xa8, 0xa7, 0x96, 0x0, 0x51, 0xdc, 0x5, 0xe8, 0xd0, 0x96, 0x0, 0xd9, 0x1c, 0x24, 0xeb, 0x13, 0xdc, 0x5, 0x90, 0x78, 0x96, 0x0, 0x51, 0xdc, 0xd, 0x68, 0x89, 0x96, 0x0, 0xd9, 0x1c, 0x24, 0xeb, 0x1, 0x55, 0x8b, 0xce, 0xe8, 0x11, 0xab, 0x5, 0x0, 0x81, 0xc6, 0xbe, 0x1, 0x0, 0x0, 0x4f, 0x75, 0xb5, 0x5f, 0x5e, 0x5d, 0x5b, 0xc2, 0x8, 0x0, 0x90, 0xf, 0xbe, 0x54, 0x24, 0x4, 0x53, 0x8b, 0x5c, 0x24, 0xc, 0x8d, 0x4, 0xd5, 0x0, 0x0, 0x0, 0x0, 0x56, 0x2b, 0xc2, 0x57, 0xc1, 0xe0, 0x5, 0x2b, 0xc2, 0xbf, 0x14, 0x0, 0x0, 0x0, 0x8d, 0x4, 0x80, 0x8d, 0xb4, 0xc1, 0x96, 0x47, 0x0, 0x0, 0x8b, 0x46, 0x69, 0x85, 0xc0, 0x74, 0x8, 0x53, 0x8b, 0xce, 0xe8, 0xc8, 0xaa, 0x5, 0x0, 0x81, 0xc6, 0xbe, 0x1, 0x0, 0x0, 0x4f, 0x75];

export function f_6bac40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bac40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bac40:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6bac40: sub esp, 8
        R.push((R.ebp >>> 0)); // 6bac43: push ebp
        R.push((R.esi >>> 0)); // 6bac44: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bac45: mov esi, ecx
        R.push((R.edi >>> 0)); // 6bac47: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6bac48: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bac4a: mov al, byte ptr [esi + 0x475a]
        R.ebp = (((R.esi + 0x475a) | 0)) | 0; // 6bac50: lea ebp, [esi + 0x475a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bac56: test al, al
        if (!R.zf) { pc = 0x6bac63; continue; } // 6bac58: jne 0x6bac63
        pc = 0x6bac5a; continue;
      case 0x6bac5a:
        R.edi = (R.pop()) | 0; // 6bac5a: pop edi
        R.esi = (R.pop()) | 0; // 6bac5b: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bac5c: xor al, al
        R.ebp = (R.pop()) | 0; // 6bac5e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bac5f: add esp, 8
        return R.ret(0); // 6bac62: ret 
      case 0x6bac63:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bac63: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bac69: test al, al
        if (R.zf) { pc = 0x6bad06; continue; } // 6bac6b: je 0x6bad06
        pc = 0x6bac71; continue;
      case 0x6bac71:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bac71: mov eax, dword ptr [esi + 0x4761]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bac77: xor ecx, ecx
        R.edx = (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bac79: movsx edx, byte ptr [esi + 0x8eae]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bac80: mov al, byte ptr [eax + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bac83: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bac85: sete cl
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bac88: cmp edx, ecx
        if (!R.zf) { pc = 0x6baced; continue; } // 6bac8a: jne 0x6baced
        pc = 0x6bac8c; continue;
      case 0x6bac8c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bac8c: mov cl, byte ptr [esi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bac92: mov dl, byte ptr [esi + 0x475c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6bac98: cmp cl, dl
        if (R.cLE) { pc = 0x6baca2; continue; } // 6bac9a: jle 0x6baca2
        pc = 0x6bac9c; continue;
      case 0x6bac9c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bac9c: cmp al, 1
        if (R.zf) { pc = 0x6baca8; continue; } // 6bac9e: je 0x6baca8
        pc = 0x6baca0; continue;
      case 0x6baca0:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6baca0: cmp cl, dl
        pc = 0x6baca2; continue;
      case 0x6baca2:
        if (!R.cL) { pc = 0x6baced; continue; } // 6baca2: jge 0x6baced
        pc = 0x6baca4; continue;
      case 0x6baca4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6baca4: test al, al
        if (!R.zf) { pc = 0x6baced; continue; } // 6baca6: jne 0x6baced
        pc = 0x6baca8; continue;
      case 0x6baca8:
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.edi >>> 0)); // 6baca8: mov dword ptr [esi + 0x4761], edi
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.edi >>> 0)); // 6bacae: mov dword ptr [esi + 0x4765], edi
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, 0xffff); // 6bacb4: mov word ptr [esi + 0x475f], 0xffff
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6bacbd: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, 0xff); // 6bacc4: mov byte ptr [esi + 0x475b], 0xff
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, 0xff); // 6baccb: mov byte ptr [esi + 0x475c], 0xff
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, 0xff); // 6bacd2: mov byte ptr [esi + 0x475d], 0xff
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, 0xff); // 6bacd9: mov byte ptr [esi + 0x475e], 0xff
        R.edi = (R.pop()) | 0; // 6bace0: pop edi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 6bace1: mov byte ptr [ebp], 0
        R.esi = (R.pop()) | 0; // 6bace5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bace6: xor al, al
        R.ebp = (R.pop()) | 0; // 6bace8: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bace9: add esp, 8
        return R.ret(0); // 6bacec: ret 
      case 0x6baced:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baced: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edi >>> 0)); // 6bacf3: push edi
        R.push(0xffffffff); // 6bacf4: push -1
        R.push(0xffffffff); // 6bacf6: push -1
        R.push((R.eax >>> 0)); // 6bacf8: push eax
        R.push(0xffffffff); // 6bacf9: push -1
        R.push((R.esi >>> 0)); // 6bacfb: push esi
        R.push(0x20f0); // 6bacfc: push 0x20f0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bad01: call 0x6d6f70
        pc = 0x6bad06; continue;
      case 0x6bad06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad06: mov al, byte ptr [ebp]
        R.push((R.ebx >>> 0)); // 6bad09: push ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6bad0a: cmp al, 8
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bad0c: mov eax, dword ptr [esi + 0x4761]
        if (!R.zf) { pc = 0x6bada4; continue; } // 6bad12: jne 0x6bada4
        pc = 0x6bad18; continue;
      case 0x6bad18:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad18: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad1b: mov dl, byte ptr [eax + 0x2e]
        R.push((R.edi >>> 0)); // 6bad1e: push edi
        R.push(0xffffffff); // 6bad1f: push -1
        R.push(0xffffffff); // 6bad21: push -1
        R.push((R.ecx >>> 0)); // 6bad23: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bad24: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bad2a: push edx
        R.push((R.esi >>> 0)); // 6bad2b: push esi
        R.push(0x20ee); // 6bad2c: push 0x20ee
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bad31: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bad36: mov eax, dword ptr [esi + 0x4761]
        R.eax = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bad3c: movsx eax, byte ptr [eax + 0x27]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bad40: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bad43: lea ecx, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0xf5ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad46: mov dl, byte ptr [esi + ecx*2 + 0xf5ca]
        R.eax = (((R.esi + R.ecx * 2 + 0xf5ca) | 0)) | 0; // 6bad4d: lea eax, [esi + ecx*2 + 0xf5ca]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bad54: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bad56: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bad58: mov eax, dword ptr [esi + 0x4761]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad5e: mov cl, byte ptr [eax + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bad61: inc cl
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bad63: mov byte ptr [eax + 0x13], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad66: mov dl, byte ptr [esi + 0x475b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad6c: mov al, byte ptr [esi + 0x475c]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bad72: mov ecx, dword ptr [esi + 0x4761]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bad78: mov byte ptr [esi + 0x8ea7], dl
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bad7e: mov byte ptr [esi + 0x8ea8], al
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6bad84: mov byte ptr [esi + 0x8eb2], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bad8b: mov al, byte ptr [ecx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bad8e: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bad90: sete dl
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bad93: mov byte ptr [esi + 0x8eae], dl
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, (R.edi >>> 0)); // 6bad99: mov dword ptr [esi + 0xf582], edi
        pc = 0x6bb772; continue; // 6bad9f: jmp 0x6bb772
      case 0x6bada4:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6bada4: cmp eax, edi
        if (R.zf) { pc = 0x6bb772; continue; } // 6bada6: je 0x6bb772
        pc = 0x6badac; continue;
      case 0x6badac:
        R.ecx = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6badac: mov ecx, dword ptr [esi + 0x4765]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6badb2: test ecx, ecx
        if (!R.zf) { pc = 0x6bb19a; continue; } // 6badb4: jne 0x6bb19a
        pc = 0x6badba; continue;
      case 0x6badba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4769) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6badba: mov dl, byte ptr [esi + 0x4769]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6badc0: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6badc4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6badc5: mov cl, byte ptr [esi + 0x475e]
        R.push((R.edx >>> 0)); // 6badcb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6badcc: mov dl, byte ptr [esi + 0x475d]
        R.push((R.ecx >>> 0)); // 6badd2: push ecx
        R.push((R.edx >>> 0)); // 6badd3: push edx
        R.push((R.ebp >>> 0)); // 6badd4: push ebp
        R.push((R.eax >>> 0)); // 6badd5: push eax
        R.ecx = (((R.esi + 0xf5b2) | 0)) | 0; // 6badd6: lea ecx, [esi + 0xf5b2]
        R.call(0x6e9630, { n: 6, thisEcx: true, calleeClean: true }); // 6baddc: call 0x6e9630
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bade1: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bade7: push 0
        R.push(0xffffffff); // 6bade9: push -1
        R.push(0xffffffff); // 6badeb: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baded: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6badf0: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6badf3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6badf4: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6badfa: push edx
        R.push((R.esi >>> 0)); // 6badfb: push esi
        R.push(0x20fb); // 6badfc: push 0x20fb
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bae01: call 0x6d6f70
        R.eax = (((R.m.u8(((R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bae06: movsx eax, byte ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6bae0a: add eax, -2
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6bae0d: or edi, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6bae10: cmp eax, 4
        if (!R.cBE) { pc = 0x6bae38; continue; } // 6bae13: ja 0x6bae38
        pc = 0x6bae15; continue;
      case 0x6bae15:
        pc = [0x6bae2a, 0x6bae23, 0x6bae31, 0x6bae38, 0x6bae1c][R.eax >>> 0]; continue; // 6bae15: jmp dword ptr [eax*4 + 0x6bb7bc]
      case 0x6bae1c:
        R.edi = (0x1ff5) | 0; // 6bae1c: mov edi, 0x1ff5
        pc = 0x6bae55; continue; // 6bae21: jmp 0x6bae55
      case 0x6bae23:
        R.edi = (0x1ff7) | 0; // 6bae23: mov edi, 0x1ff7
        pc = 0x6bae55; continue; // 6bae28: jmp 0x6bae55
      case 0x6bae2a:
        R.edi = (0x1ff9) | 0; // 6bae2a: mov edi, 0x1ff9
        pc = 0x6bae55; continue; // 6bae2f: jmp 0x6bae55
      case 0x6bae31:
        R.edi = (0x1ff8) | 0; // 6bae31: mov edi, 0x1ff8
        pc = 0x6bae55; continue; // 6bae36: jmp 0x6bae55
      case 0x6bae38:
        R.push(0x7); // 6bae38: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bae3a: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bae3f: movsx ecx, byte ptr [esi + 0x475e]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6bae46: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bae49: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bae4c: cmp ecx, eax
        if (R.cLE) { pc = 0x6bae55; continue; } // 6bae4e: jle 0x6bae55
        pc = 0x6bae50; continue;
      case 0x6bae50:
        R.edi = (0x210a) | 0; // 6bae50: mov edi, 0x210a
        pc = 0x6bae55; continue;
      case 0x6bae55:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x7, 8); // 6bae55: cmp byte ptr [ebp], 7
        if (!R.zf) { pc = 0x6bae69; continue; } // 6bae59: jne 0x6bae69
        pc = 0x6bae5b; continue;
      case 0x6bae5b:
        R.ebx = (0x1f79) | 0; // 6bae5b: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6bae60: mov byte ptr [esi + 0x8eb2], 7
        pc = 0x6baea9; continue; // 6bae67: jmp 0x6baea9
      case 0x6bae69:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bae69: mov eax, dword ptr [esi + 0x4761]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bae6f: mov dl, byte ptr [esi + 0x475c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bae75: mov cl, byte ptr [esi + 0x475b]
        R.sub(R.m.u8(((R.eax + 0x27) | 0) >>> 0), 0x1, 8); // 6bae7b: cmp byte ptr [eax + 0x27], 1
        if (!R.zf) { pc = 0x6bb126; continue; } // 6bae7f: jne 0x6bb126
        pc = 0x6bae85; continue;
      case 0x6bae85:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6bae85: cmp cl, 2
        if (R.cL) { pc = 0x6bae9d; continue; } // 6bae88: jl 0x6bae9d
        pc = 0x6bae8a; continue;
      case 0x6bae8a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6bae8a: cmp cl, 6
        if (!R.cLE) { pc = 0x6bae9d; continue; } // 6bae8d: jg 0x6bae9d
        pc = 0x6bae8f; continue;
      case 0x6bae8f:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6bae8f: cmp dl, 0xa
        if (R.cL) { pc = 0x6bae9d; continue; } // 6bae92: jl 0x6bae9d
        pc = 0x6bae94; continue;
      case 0x6bae94:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6bae94: cmp dl, 0xb
        if (R.cLE) { pc = 0x6bb149; continue; } // 6bae97: jle 0x6bb149
        pc = 0x6bae9d; continue;
      case 0x6bae9d:
        R.ebx = (0x1f79) | 0; // 6bae9d: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x6); // 6baea2: mov byte ptr [esi + 0x8eb2], 6
        pc = 0x6baea9; continue;
      case 0x6baea9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baea9: mov al, byte ptr [esi + 0x475c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baeaf: mov dl, byte ptr [esi + 0x475b]
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6baeb5: mov byte ptr [esi + 0x8ea8], al
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6baebb: mov eax, dword ptr [esi + 0x4761]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6baec1: mov byte ptr [esi + 0x8ea7], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baec7: mov dl, byte ptr [eax + 0x27]
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, 0x0); // 6baeca: mov dword ptr [esi + 0xf582], 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6baed4: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6baed6: sete cl
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6baed9: cmp bx, 0x1f7a
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6baede: mov byte ptr [esi + 0x8eae], cl
        if (!R.zf) { pc = 0x6baf08; continue; } // 6baee4: jne 0x6baf08
        pc = 0x6baee6; continue;
      case 0x6baee6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baee6: mov cl, byte ptr [eax + 0x27]
        R.push(0x0); // 6baee9: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6baeeb: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baeed: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6baef3: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6baef5: sete dl
        R.push(0xffffffff); // 6baef8: push -1
        R.push((R.edx >>> 0)); // 6baefa: push edx
        R.push(0xffffffff); // 6baefb: push -1
        R.push((R.esi >>> 0)); // 6baefd: push esi
        R.push(0x1f7a); // 6baefe: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baf03: call 0x6d6f70
        pc = 0x6baf08; continue;
      case 0x6baf08:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6baf08: cmp di, -1
        if (R.cLE) { pc = 0x6bafca; continue; } // 6baf0c: jle 0x6bafca
        pc = 0x6baf12; continue;
      case 0x6baf12:
        R.push(0x4); // 6baf12: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6baf14: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6baf19: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baf1c: test eax, eax
        if (!R.zf) { pc = 0x6baf7d; continue; } // 6baf1e: jne 0x6baf7d
        pc = 0x6baf20; continue;
      case 0x6baf20:
        R.eax = (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6baf20: movsx eax, byte ptr [esi + 0x475e]
        R.push((R.eax >>> 0)); // 6baf27: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6baf28: call 0x90cfc0
        R.push(0x14); // 6baf2d: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 6baf2f: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6baf31: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6baf36: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6baf39: cmp ebp, eax
        if (R.cLE) { pc = 0x6baf58; continue; } // 6baf3b: jle 0x6baf58
        pc = 0x6baf3d; continue;
      case 0x6baf3d:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baf3d: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6baf43: push 0
        R.push(0xffffffff); // 6baf45: push -1
        R.push(0xffffffff); // 6baf47: push -1
        R.push(0x0); // 6baf49: push 0
        R.push(0x0); // 6baf4b: push 0
        R.push((R.esi >>> 0)); // 6baf4d: push esi
        R.push(0x20f5); // 6baf4e: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baf53: call 0x6d6f70
        pc = 0x6baf58; continue;
      case 0x6baf58:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6baf58: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6baf5e: push 0
        R.push(0xffffffff); // 6baf60: push -1
        R.push(0xffffffff); // 6baf62: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baf64: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baf67: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6baf6a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baf6b: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6baf71: push edx
        R.push((R.esi >>> 0)); // 6baf72: push esi
        R.push(0x2109); // 6baf73: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baf78: call 0x6d6f70
        pc = 0x6baf7d; continue;
      case 0x6baf7d:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6baf7d: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6baf83: push 0
        R.push(0xffffffff); // 6baf85: push -1
        R.push(0xffffffff); // 6baf87: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baf89: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baf8c: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6baf8f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baf90: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6baf96: push edx
        R.push((R.esi >>> 0)); // 6baf97: push esi
        R.push((R.edi >>> 0)); // 6baf98: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baf99: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baf9e: mov al, byte ptr [esi + 0x475a]
        R.ebp = (((R.esi + 0x475a) | 0)) | 0; // 6bafa4: lea ebp, [esi + 0x475a]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bafaa: cmp al, 6
        if (R.zf) { pc = 0x6bafba; continue; } // 6bafac: je 0x6bafba
        pc = 0x6bafae; continue;
      case 0x6bafae:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bafae: cmp al, 3
        if (R.zf) { pc = 0x6bafba; continue; } // 6bafb0: je 0x6bafba
        pc = 0x6bafb2; continue;
      case 0x6bafb2:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bafb2: cmp al, 4
        if (R.zf) { pc = 0x6bafba; continue; } // 6bafb4: je 0x6bafba
        pc = 0x6bafb6; continue;
      case 0x6bafb6:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6bafb6: cmp al, 5
        if (!R.zf) { pc = 0x6bafca; continue; } // 6bafb8: jne 0x6bafca
        pc = 0x6bafba; continue;
      case 0x6bafba:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bafba: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bafc0: push 0
        R.push((R.eax >>> 0)); // 6bafc2: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bafc3: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6bafc5: call 0x6cda20
        pc = 0x6bafca; continue;
      case 0x6bafca:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6bafca: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x6baff5; continue; } // 6bafcf: je 0x6baff5
        pc = 0x6bafd1; continue;
      case 0x6bafd1:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bafd1: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bafd7: push 0
        R.push(0xffffffff); // 6bafd9: push -1
        R.push(0xffffffff); // 6bafdb: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bafdd: mov al, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bafe0: mov ecx, dword ptr [esi + 0x8f7a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bafe6: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bafe8: sete dl
        R.push((R.edx >>> 0)); // 6bafeb: push edx
        R.push(0xffffffff); // 6bafec: push -1
        R.push((R.esi >>> 0)); // 6bafee: push esi
        R.push((R.ebx >>> 0)); // 6bafef: push ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baff0: call 0x6d6f70
        pc = 0x6baff5; continue;
      case 0x6baff5:
        R.eax = (((R.m.u8(((R.esi + 0x475f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6baff5: movsx eax, byte ptr [esi + 0x475f]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6baffc: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6bafff: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6bb013; continue; } // 6bb002: ja 0x6bb013
        pc = 0x6bb004; continue;
      case 0x6bb004:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bb004: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6bb7d8_1u, 0x6bb7d8, 1, ((R.eax + 0x6bb7d8) | 0))) & 0xff) << 0)) | 0; // 6bb006: mov cl, byte ptr [eax + 0x6bb7d8]
        pc = [0x6bb772, 0x6bb013][R.ecx >>> 0]; continue; // 6bb00c: jmp dword ptr [ecx*4 + 0x6bb7d0]
      case 0x6bb013:
        R.push(0x9); // 6bb013: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb015: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb01a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb01d: test eax, eax
        if (!R.zf) { pc = 0x6bb0cb; continue; } // 6bb01f: jne 0x6bb0cb
        pc = 0x6bb025; continue;
      case 0x6bb025:
        R.edx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb025: mov edx, dword ptr [esi + 0x4761]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb02b: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6bb031: push eax
        R.push(0xffffffff); // 6bb032: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb034: mov al, byte ptr [edx + 0x27]
        R.push(0xffffffff); // 6bb037: push -1
        R.push((R.eax >>> 0)); // 6bb039: push eax
        R.push(0xffffffff); // 6bb03a: push -1
        R.push((R.esi >>> 0)); // 6bb03c: push esi
        R.push(0x20df); // 6bb03d: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb042: call 0x6d6f70
        R.push(0x3); // 6bb047: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb049: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb04e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb051: test eax, eax
        if (!R.zf) { pc = 0x6bb077; continue; } // 6bb053: jne 0x6bb077
        pc = 0x6bb055; continue;
      case 0x6bb055:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb055: mov ecx, dword ptr [esi + 0x4761]
        R.push((R.eax >>> 0)); // 6bb05b: push eax
        R.push(0xffffffff); // 6bb05c: push -1
        R.push(0xffffffff); // 6bb05e: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb060: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb063: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb069: push edx
        R.push(0xffffffff); // 6bb06a: push -1
        R.push((R.esi >>> 0)); // 6bb06c: push esi
        R.push(0x20e0); // 6bb06d: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb072: call 0x6d6f70
        pc = 0x6bb077; continue;
      case 0x6bb077:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb077: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bb07a: cmp al, 6
        if (R.zf) { pc = 0x6bb091; continue; } // 6bb07c: je 0x6bb091
        pc = 0x6bb07e; continue;
      case 0x6bb07e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bb07e: cmp al, 3
        if (R.zf) { pc = 0x6bb091; continue; } // 6bb080: je 0x6bb091
        pc = 0x6bb082; continue;
      case 0x6bb082:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bb082: cmp al, 4
        if (R.zf) { pc = 0x6bb091; continue; } // 6bb084: je 0x6bb091
        pc = 0x6bb086; continue;
      case 0x6bb086:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6bb086: cmp al, 5
        if (R.zf) { pc = 0x6bb091; continue; } // 6bb088: je 0x6bb091
        pc = 0x6bb08a; continue;
      case 0x6bb08a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6bb08a: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6bb0cb; continue; } // 6bb08f: jne 0x6bb0cb
        pc = 0x6bb091; continue;
      case 0x6bb091:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb091: mov eax, dword ptr [esi + 0x4761]
        R.push(0x7); // 6bb097: push 7
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, 0x1); // 6bb099: mov byte ptr [eax + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb09d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb0a2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb0a5: test eax, eax
        if (!R.zf) { pc = 0x6bb0cb; continue; } // 6bb0a7: jne 0x6bb0cb
        pc = 0x6bb0a9; continue;
      case 0x6bb0a9:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb0a9: mov ecx, dword ptr [esi + 0x4761]
        R.push((R.eax >>> 0)); // 6bb0af: push eax
        R.push(0xffffffff); // 6bb0b0: push -1
        R.push(0xffffffff); // 6bb0b2: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb0b4: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb0b7: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb0bd: push edx
        R.push(0xffffffff); // 6bb0be: push -1
        R.push((R.esi >>> 0)); // 6bb0c0: push esi
        R.push(0x20d9); // 6bb0c1: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb0c6: call 0x6d6f70
        pc = 0x6bb0cb; continue;
      case 0x6bb0cb:
        R.ebp = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb0cb: mov ebp, dword ptr [esi + 0x4761]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6bb0d1: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6bb0d5: mov dword ptr [esp + 0x10], eax
        R.ebx = (0x14) | 0; // 6bb0d9: mov ebx, 0x14
        R.ecx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb0de: movsx ecx, byte ptr [ebp + 0x27]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6bb0e2: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bb0e9: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bb0eb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bb0ee: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bb0f0: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6bb0f3: lea edi, [esi + ecx*8 + 0x4796]
        pc = 0x6bb0fa; continue;
      case 0x6bb0fa:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6bb0fa: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb0fd: test eax, eax
        if (R.zf) { pc = 0x6bb188; continue; } // 6bb0ff: je 0x6bb188
        pc = 0x6bb105; continue;
      case 0x6bb105:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6bb105: cmp edi, ebp
        if (R.zf) { pc = 0x6bb17c; continue; } // 6bb107: je 0x6bb17c
        pc = 0x6bb109; continue;
      case 0x6bb109:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb109: mov al, byte ptr [edi + 0x19]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6bb10c: fld dword ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bb110: test al, al
        if (!R.cL) { pc = 0x6bb16a; continue; } // 6bb112: jge 0x6bb16a
        pc = 0x6bb114; continue;
      case 0x6bb114:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6bb114: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6bb11a: push ecx
        R.st[0] = R.st[0] + 0.83; // 6bb11b: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb121: fstp dword ptr [esp]
        pc = 0x6bb181; continue; // 6bb124: jmp 0x6bb181
      case 0x6bb126:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6bb126: cmp cl, 2
        if (R.cL) { pc = 0x6bae9d; continue; } // 6bb129: jl 0x6bae9d
        pc = 0x6bb12f; continue;
      case 0x6bb12f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6bb12f: cmp cl, 6
        if (!R.cLE) { pc = 0x6bae9d; continue; } // 6bb132: jg 0x6bae9d
        pc = 0x6bb138; continue;
      case 0x6bb138:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bb138: test dl, dl
        if (R.cL) { pc = 0x6bae9d; continue; } // 6bb13a: jl 0x6bae9d
        pc = 0x6bb140; continue;
      case 0x6bb140:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6bb140: cmp dl, 1
        if (!R.cLE) { pc = 0x6bae9d; continue; } // 6bb143: jg 0x6bae9d
        pc = 0x6bb149; continue;
      case 0x6bb149:
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x5); // 6bb149: mov byte ptr [esi + 0x8eb2], 5
        R.m.w32(((R.esi + 0x478a) | 0) >>> 0, 0x0); // 6bb150: mov dword ptr [esi + 0x478a], 0
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6bb15a: add word ptr [eax + 0x35], 0xfe0c
        R.ebx = (0x1f7a) | 0; // 6bb160: mov ebx, 0x1f7a
        pc = 0x6baea9; continue; // 6bb165: jmp 0x6baea9
      case 0x6bb16a:
        R.st[0] = R.st[0] + 1.0; // 6bb16a: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6bb170: push ecx
        R.st[0] = R.st[0] * 0.5; // 6bb171: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb177: fstp dword ptr [esp]
        pc = 0x6bb181; continue; // 6bb17a: jmp 0x6bb181
      case 0x6bb17c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bb17c: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 6bb180: push edx
        pc = 0x6bb181; continue;
      case 0x6bb181:
        R.ecx = ((R.edi >>> 0)) | 0; // 6bb181: mov ecx, edi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6bb183: call 0x716450
        pc = 0x6bb188; continue;
      case 0x6bb188:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bb188: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bb18e: dec ebx
        if (!R.zf) { pc = 0x6bb0fa; continue; } // 6bb18f: jne 0x6bb0fa
        pc = 0x6bb195; continue;
      case 0x6bb195:
        pc = 0x6bb765; continue; // 6bb195: jmp 0x6bb765
      case 0x6bb19a:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6bb19a: lea edx, [esp + 0x14]
        R.push(0x0); // 6bb19e: push 0
        R.push((R.edx >>> 0)); // 6bb1a0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4769) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1a1: mov dl, byte ptr [esi + 0x4769]
        R.push((R.edx >>> 0)); // 6bb1a7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1a8: mov dl, byte ptr [esi + 0x475e]
        R.push((R.edx >>> 0)); // 6bb1ae: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1af: mov dl, byte ptr [esi + 0x475d]
        R.push((R.edx >>> 0)); // 6bb1b5: push edx
        R.push((R.ebp >>> 0)); // 6bb1b6: push ebp
        R.push((R.ecx >>> 0)); // 6bb1b7: push ecx
        R.push((R.eax >>> 0)); // 6bb1b8: push eax
        R.ecx = (((R.esi + 0xf5b2) | 0)) | 0; // 6bb1b9: lea ecx, [esi + 0xf5b2]
        R.call(0x6ea4e0, { n: 8, thisEcx: true, calleeClean: true }); // 6bb1bf: call 0x6ea4e0
        R.eax = (((R.m.u16(((R.esi + 0x475f) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bb1c4: movsx eax, word ptr [esi + 0x475f]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bb1cb: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6bb1cc: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6bb39e; continue; } // 6bb1cf: ja 0x6bb39e
        pc = 0x6bb1d5; continue;
      case 0x6bb1d5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bb1d5: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6bb848_1u, 0x6bb848, 1, ((R.eax + 0x6bb848) | 0))) & 0xff) << 0)) | 0; // 6bb1d7: mov cl, byte ptr [eax + 0x6bb848]
        pc = [0x6bb303, 0x6bb378, 0x6bb288, 0x6bb32c, 0x6bb2b1, 0x6bb2da, 0x6bb20d, 0x6bb236, 0x6bb25f, 0x6bb1e4, 0x6bb352, 0x6bb39e][R.ecx >>> 0]; continue; // 6bb1dd: jmp dword ptr [ecx*4 + 0x6bb818]
      case 0x6bb1e4:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb1e4: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb1ea: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb1f0: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1f2: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1f5: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb1f8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1f9: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb1fc: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb1fd: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb200: push edx
        R.push((R.eax >>> 0)); // 6bb201: push eax
        R.push((R.esi >>> 0)); // 6bb202: push esi
        R.push(0x20fd); // 6bb203: push 0x20fd
        pc = 0x6bb3c2; continue; // 6bb208: jmp 0x6bb3c2
      case 0x6bb20d:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb20d: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb213: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb219: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb21b: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb21e: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb221: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb222: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb225: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb226: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb229: push edx
        R.push((R.eax >>> 0)); // 6bb22a: push eax
        R.push((R.esi >>> 0)); // 6bb22b: push esi
        R.push(0x20fe); // 6bb22c: push 0x20fe
        pc = 0x6bb3c2; continue; // 6bb231: jmp 0x6bb3c2
      case 0x6bb236:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb236: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb23c: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb242: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb244: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb247: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb24a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb24b: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb24e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb24f: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb252: push edx
        R.push((R.eax >>> 0)); // 6bb253: push eax
        R.push((R.esi >>> 0)); // 6bb254: push esi
        R.push(0x20ff); // 6bb255: push 0x20ff
        pc = 0x6bb3c2; continue; // 6bb25a: jmp 0x6bb3c2
      case 0x6bb25f:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb25f: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb265: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb26b: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb26d: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb270: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb273: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb274: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb277: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb278: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb27b: push edx
        R.push((R.eax >>> 0)); // 6bb27c: push eax
        R.push((R.esi >>> 0)); // 6bb27d: push esi
        R.push(0x2100); // 6bb27e: push 0x2100
        pc = 0x6bb3c2; continue; // 6bb283: jmp 0x6bb3c2
      case 0x6bb288:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb288: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb28e: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb294: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb296: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb299: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb29c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb29d: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb2a0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2a1: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb2a4: push edx
        R.push((R.eax >>> 0)); // 6bb2a5: push eax
        R.push((R.esi >>> 0)); // 6bb2a6: push esi
        R.push(0x2101); // 6bb2a7: push 0x2101
        pc = 0x6bb3c2; continue; // 6bb2ac: jmp 0x6bb3c2
      case 0x6bb2b1:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb2b1: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb2b7: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb2bd: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2bf: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2c2: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb2c5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2c6: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb2c9: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2ca: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb2cd: push edx
        R.push((R.eax >>> 0)); // 6bb2ce: push eax
        R.push((R.esi >>> 0)); // 6bb2cf: push esi
        R.push(0x2105); // 6bb2d0: push 0x2105
        pc = 0x6bb3c2; continue; // 6bb2d5: jmp 0x6bb3c2
      case 0x6bb2da:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb2da: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb2e0: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb2e6: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2e8: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2eb: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb2ee: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2ef: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb2f2: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb2f3: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb2f6: push edx
        R.push((R.eax >>> 0)); // 6bb2f7: push eax
        R.push((R.esi >>> 0)); // 6bb2f8: push esi
        R.push(0x2102); // 6bb2f9: push 0x2102
        pc = 0x6bb3c2; continue; // 6bb2fe: jmp 0x6bb3c2
      case 0x6bb303:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb303: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb309: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb30f: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb311: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb314: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb317: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb318: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb31b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb31c: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb31f: push edx
        R.push((R.eax >>> 0)); // 6bb320: push eax
        R.push((R.esi >>> 0)); // 6bb321: push esi
        R.push(0x2104); // 6bb322: push 0x2104
        pc = 0x6bb3c2; continue; // 6bb327: jmp 0x6bb3c2
      case 0x6bb32c:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb32c: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb332: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb338: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb33a: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb33d: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb340: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb341: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb344: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb345: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb348: push edx
        R.push((R.eax >>> 0)); // 6bb349: push eax
        R.push((R.esi >>> 0)); // 6bb34a: push esi
        R.push(0x2103); // 6bb34b: push 0x2103
        pc = 0x6bb3c2; continue; // 6bb350: jmp 0x6bb3c2
      case 0x6bb352:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb352: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb358: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb35e: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb360: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb363: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb366: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb367: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb36a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb36b: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb36e: push edx
        R.push((R.eax >>> 0)); // 6bb36f: push eax
        R.push((R.esi >>> 0)); // 6bb370: push esi
        R.push(0x2106); // 6bb371: push 0x2106
        pc = 0x6bb3c2; continue; // 6bb376: jmp 0x6bb3c2
      case 0x6bb378:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb378: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb37e: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb384: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb386: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb389: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb38c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb38d: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb390: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb391: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb394: push edx
        R.push((R.eax >>> 0)); // 6bb395: push eax
        R.push((R.esi >>> 0)); // 6bb396: push esi
        R.push(0x2107); // 6bb397: push 0x2107
        pc = 0x6bb3c2; continue; // 6bb39c: jmp 0x6bb3c2
      case 0x6bb39e:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb39e: mov eax, dword ptr [esi + 0x4765]
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb3a4: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb3aa: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb3ac: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb3af: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 6bb3b2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb3b3: mov dl, byte ptr [ecx + 0x27]
        R.push((R.eax >>> 0)); // 6bb3b6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb3b7: mov al, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 6bb3ba: push edx
        R.push((R.eax >>> 0)); // 6bb3bb: push eax
        R.push((R.esi >>> 0)); // 6bb3bc: push esi
        R.push(0x20fc); // 6bb3bd: push 0x20fc
        pc = 0x6bb3c2; continue;
      case 0x6bb3c2:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb3c2: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb3c8: call 0x6d6f70
        R.eax = (((R.m.u8(((R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb3cd: movsx eax, byte ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6bb3d1: add eax, -2
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6bb3d4: or edi, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 6bb3d7: cmp eax, 3
        if (!R.cBE) { pc = 0x6bb3ff; continue; } // 6bb3da: ja 0x6bb3ff
        pc = 0x6bb3dc; continue;
      case 0x6bb3dc:
        pc = [0x6bb3f1, 0x6bb3ea, 0x6bb3f8, 0x6bb3e3][R.eax >>> 0]; continue; // 6bb3dc: jmp dword ptr [eax*4 + 0x6bb878]
      case 0x6bb3e3:
        R.edi = (0x1ff6) | 0; // 6bb3e3: mov edi, 0x1ff6
        pc = 0x6bb41c; continue; // 6bb3e8: jmp 0x6bb41c
      case 0x6bb3ea:
        R.edi = (0x1ff7) | 0; // 6bb3ea: mov edi, 0x1ff7
        pc = 0x6bb41c; continue; // 6bb3ef: jmp 0x6bb41c
      case 0x6bb3f1:
        R.edi = (0x1ff9) | 0; // 6bb3f1: mov edi, 0x1ff9
        pc = 0x6bb41c; continue; // 6bb3f6: jmp 0x6bb41c
      case 0x6bb3f8:
        R.edi = (0x1ff8) | 0; // 6bb3f8: mov edi, 0x1ff8
        pc = 0x6bb41c; continue; // 6bb3fd: jmp 0x6bb41c
      case 0x6bb3ff:
        R.push(0x7); // 6bb3ff: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb401: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb406: movsx ecx, byte ptr [esi + 0x475e]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6bb40d: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb410: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bb413: cmp ecx, eax
        if (R.cLE) { pc = 0x6bb41c; continue; } // 6bb415: jle 0x6bb41c
        pc = 0x6bb417; continue;
      case 0x6bb417:
        R.edi = (0x210a) | 0; // 6bb417: mov edi, 0x210a
        pc = 0x6bb41c; continue;
      case 0x6bb41c:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x7, 8); // 6bb41c: cmp byte ptr [ebp], 7
        if (!R.zf) { pc = 0x6bb430; continue; } // 6bb420: jne 0x6bb430
        pc = 0x6bb422; continue;
      case 0x6bb422:
        R.ebx = (0x1f79) | 0; // 6bb422: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6bb427: mov byte ptr [esi + 0x8eb2], 7
        pc = 0x6bb46e; continue; // 6bb42e: jmp 0x6bb46e
      case 0x6bb430:
        R.edx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb430: mov edx, dword ptr [esi + 0x4761]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb436: mov cl, byte ptr [esi + 0x475c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb43c: mov al, byte ptr [esi + 0x475b]
        R.sub(R.m.u8(((R.edx + 0x27) | 0) >>> 0), 0x1, 8); // 6bb442: cmp byte ptr [edx + 0x27], 1
        if (!R.zf) { pc = 0x6bb6f6; continue; } // 6bb446: jne 0x6bb6f6
        pc = 0x6bb44c; continue;
      case 0x6bb44c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bb44c: cmp al, 2
        if (R.cL) { pc = 0x6bb462; continue; } // 6bb44e: jl 0x6bb462
        pc = 0x6bb450; continue;
      case 0x6bb450:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bb450: cmp al, 6
        if (!R.cLE) { pc = 0x6bb462; continue; } // 6bb452: jg 0x6bb462
        pc = 0x6bb454; continue;
      case 0x6bb454:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6bb454: cmp cl, 0xa
        if (R.cL) { pc = 0x6bb462; continue; } // 6bb457: jl 0x6bb462
        pc = 0x6bb459; continue;
      case 0x6bb459:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6bb459: cmp cl, 0xb
        if (R.cLE) { pc = 0x6bb717; continue; } // 6bb45c: jle 0x6bb717
        pc = 0x6bb462; continue;
      case 0x6bb462:
        R.ebx = (0x1f79) | 0; // 6bb462: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x6); // 6bb467: mov byte ptr [esi + 0x8eb2], 6
        pc = 0x6bb46e; continue;
      case 0x6bb46e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb46e: mov al, byte ptr [esi + 0x475b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb474: mov cl, byte ptr [esi + 0x475c]
        R.edx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb47a: mov edx, dword ptr [esi + 0x4761]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb480: mov byte ptr [esi + 0x8ea7], al
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bb486: mov byte ptr [esi + 0x8ea8], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb48c: mov cl, byte ptr [edx + 0x27]
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, 0x0); // 6bb48f: mov dword ptr [esi + 0xf582], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bb499: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bb49b: sete al
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6bb49e: cmp bx, 0x1f7a
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb4a3: mov byte ptr [esi + 0x8eae], al
        if (!R.zf) { pc = 0x6bb4ce; continue; } // 6bb4a9: jne 0x6bb4ce
        pc = 0x6bb4ab; continue;
      case 0x6bb4ab:
        R.ecx = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb4ab: mov ecx, dword ptr [esi + 0x4765]
        R.push(0x0); // 6bb4b1: push 0
        R.push(0xffffffff); // 6bb4b3: push -1
        R.push(0xffffffff); // 6bb4b5: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb4b7: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb4ba: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb4c0: push edx
        R.push(0xffffffff); // 6bb4c1: push -1
        R.push((R.esi >>> 0)); // 6bb4c3: push esi
        R.push(0x1f7a); // 6bb4c4: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb4c9: call 0x6d6f70
        pc = 0x6bb4ce; continue;
      case 0x6bb4ce:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6bb4ce: cmp di, -1
        if (R.cLE) { pc = 0x6bb590; continue; } // 6bb4d2: jle 0x6bb590
        pc = 0x6bb4d8; continue;
      case 0x6bb4d8:
        R.push(0x4); // 6bb4d8: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb4da: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb4df: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb4e2: test eax, eax
        if (!R.zf) { pc = 0x6bb543; continue; } // 6bb4e4: jne 0x6bb543
        pc = 0x6bb4e6; continue;
      case 0x6bb4e6:
        R.eax = (((R.m.u8(((R.esi + 0x475e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb4e6: movsx eax, byte ptr [esi + 0x475e]
        R.push((R.eax >>> 0)); // 6bb4ed: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb4ee: call 0x90cfc0
        R.push(0x14); // 6bb4f3: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 6bb4f5: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb4f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bb4fc: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6bb4ff: cmp ebp, eax
        if (R.cLE) { pc = 0x6bb51e; continue; } // 6bb501: jle 0x6bb51e
        pc = 0x6bb503; continue;
      case 0x6bb503:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb503: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6bb509: push 0
        R.push(0xffffffff); // 6bb50b: push -1
        R.push(0xffffffff); // 6bb50d: push -1
        R.push(0x0); // 6bb50f: push 0
        R.push(0x0); // 6bb511: push 0
        R.push((R.esi >>> 0)); // 6bb513: push esi
        R.push(0x20f5); // 6bb514: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb519: call 0x6d6f70
        pc = 0x6bb51e; continue;
      case 0x6bb51e:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb51e: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb524: push 0
        R.push(0xffffffff); // 6bb526: push -1
        R.push(0xffffffff); // 6bb528: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb52a: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb52d: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6bb530: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb531: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb537: push edx
        R.push((R.esi >>> 0)); // 6bb538: push esi
        R.push(0x2109); // 6bb539: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb53e: call 0x6d6f70
        pc = 0x6bb543; continue;
      case 0x6bb543:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb543: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb549: push 0
        R.push(0xffffffff); // 6bb54b: push -1
        R.push(0xffffffff); // 6bb54d: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb54f: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb552: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6bb555: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb556: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb55c: push edx
        R.push((R.esi >>> 0)); // 6bb55d: push esi
        R.push((R.edi >>> 0)); // 6bb55e: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb55f: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb564: mov al, byte ptr [esi + 0x475a]
        R.ebp = (((R.esi + 0x475a) | 0)) | 0; // 6bb56a: lea ebp, [esi + 0x475a]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bb570: cmp al, 6
        if (R.zf) { pc = 0x6bb580; continue; } // 6bb572: je 0x6bb580
        pc = 0x6bb574; continue;
      case 0x6bb574:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bb574: cmp al, 3
        if (R.zf) { pc = 0x6bb580; continue; } // 6bb576: je 0x6bb580
        pc = 0x6bb578; continue;
      case 0x6bb578:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bb578: cmp al, 4
        if (R.zf) { pc = 0x6bb580; continue; } // 6bb57a: je 0x6bb580
        pc = 0x6bb57c; continue;
      case 0x6bb57c:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6bb57c: cmp al, 5
        if (!R.zf) { pc = 0x6bb590; continue; } // 6bb57e: jne 0x6bb590
        pc = 0x6bb580; continue;
      case 0x6bb580:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb580: mov eax, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb586: push 0
        R.push((R.eax >>> 0)); // 6bb588: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bb589: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6bb58b: call 0x6cda20
        pc = 0x6bb590; continue;
      case 0x6bb590:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6bb590: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x6bb5b6; continue; } // 6bb595: je 0x6bb5b6
        pc = 0x6bb597; continue;
      case 0x6bb597:
        R.ecx = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb597: mov ecx, dword ptr [esi + 0x4765]
        R.push(0x0); // 6bb59d: push 0
        R.push(0xffffffff); // 6bb59f: push -1
        R.push(0xffffffff); // 6bb5a1: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb5a3: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb5a6: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bb5ac: push edx
        R.push(0xffffffff); // 6bb5ad: push -1
        R.push((R.esi >>> 0)); // 6bb5af: push esi
        R.push((R.ebx >>> 0)); // 6bb5b0: push ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb5b1: call 0x6d6f70
        pc = 0x6bb5b6; continue;
      case 0x6bb5b6:
        R.eax = (((R.m.u8(((R.esi + 0x475f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb5b6: movsx eax, byte ptr [esi + 0x475f]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6bb5bd: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6bb5c0: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6bb5d4; continue; } // 6bb5c3: ja 0x6bb5d4
        pc = 0x6bb5c5; continue;
      case 0x6bb5c5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bb5c5: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6bb890_1u, 0x6bb890, 1, ((R.eax + 0x6bb890) | 0))) & 0xff) << 0)) | 0; // 6bb5c7: mov cl, byte ptr [eax + 0x6bb890]
        pc = [0x6bb772, 0x6bb5d4][R.ecx >>> 0]; continue; // 6bb5cd: jmp dword ptr [ecx*4 + 0x6bb888]
      case 0x6bb5d4:
        R.push(0x9); // 6bb5d4: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb5d6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb5db: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb5de: test eax, eax
        if (!R.zf) { pc = 0x6bb69b; continue; } // 6bb5e0: jne 0x6bb69b
        pc = 0x6bb5e6; continue;
      case 0x6bb5e6:
        R.edx = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb5e6: mov edx, dword ptr [esi + 0x4765]
        R.push((R.eax >>> 0)); // 6bb5ec: push eax
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb5ed: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6bb5f3: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb5f5: mov al, byte ptr [edx + 0x27]
        R.push(0xffffffff); // 6bb5f8: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bb5fa: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bb5fc: sete al
        R.push((R.eax >>> 0)); // 6bb5ff: push eax
        R.push(0xffffffff); // 6bb600: push -1
        R.push((R.esi >>> 0)); // 6bb602: push esi
        R.push(0x20df); // 6bb603: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb608: call 0x6d6f70
        R.push(0x3); // 6bb60d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb60f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb614: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb617: test eax, eax
        if (!R.zf) { pc = 0x6bb642; continue; } // 6bb619: jne 0x6bb642
        pc = 0x6bb61b; continue;
      case 0x6bb61b:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb61b: mov ecx, dword ptr [esi + 0x4761]
        R.push((R.eax >>> 0)); // 6bb621: push eax
        R.push(0xffffffff); // 6bb622: push -1
        R.push(0xffffffff); // 6bb624: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb626: mov al, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb629: mov ecx, dword ptr [esi + 0x8f7a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bb62f: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bb631: sete dl
        R.push((R.edx >>> 0)); // 6bb634: push edx
        R.push(0xffffffff); // 6bb635: push -1
        R.push((R.esi >>> 0)); // 6bb637: push esi
        R.push(0x20e0); // 6bb638: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb63d: call 0x6d6f70
        pc = 0x6bb642; continue;
      case 0x6bb642:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb642: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bb645: cmp al, 6
        if (R.zf) { pc = 0x6bb65c; continue; } // 6bb647: je 0x6bb65c
        pc = 0x6bb649; continue;
      case 0x6bb649:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bb649: cmp al, 3
        if (R.zf) { pc = 0x6bb65c; continue; } // 6bb64b: je 0x6bb65c
        pc = 0x6bb64d; continue;
      case 0x6bb64d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bb64d: cmp al, 4
        if (R.zf) { pc = 0x6bb65c; continue; } // 6bb64f: je 0x6bb65c
        pc = 0x6bb651; continue;
      case 0x6bb651:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6bb651: cmp al, 5
        if (R.zf) { pc = 0x6bb65c; continue; } // 6bb653: je 0x6bb65c
        pc = 0x6bb655; continue;
      case 0x6bb655:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6bb655: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6bb69b; continue; } // 6bb65a: jne 0x6bb69b
        pc = 0x6bb65c; continue;
      case 0x6bb65c:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb65c: mov eax, dword ptr [esi + 0x4761]
        R.push(0x7); // 6bb662: push 7
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, 0x1); // 6bb664: mov byte ptr [eax + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bb668: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bb66d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb670: test eax, eax
        if (!R.zf) { pc = 0x6bb69b; continue; } // 6bb672: jne 0x6bb69b
        pc = 0x6bb674; continue;
      case 0x6bb674:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb674: mov ecx, dword ptr [esi + 0x4761]
        R.push((R.eax >>> 0)); // 6bb67a: push eax
        R.push(0xffffffff); // 6bb67b: push -1
        R.push(0xffffffff); // 6bb67d: push -1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb67f: mov bl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bb682: mov ecx, dword ptr [esi + 0x8f7a]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bb688: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bb68a: sete dl
        R.push((R.edx >>> 0)); // 6bb68d: push edx
        R.push(0xffffffff); // 6bb68e: push -1
        R.push((R.esi >>> 0)); // 6bb690: push esi
        R.push(0x20d9); // 6bb691: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bb696: call 0x6d6f70
        pc = 0x6bb69b; continue;
      case 0x6bb69b:
        R.ebp = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb69b: mov ebp, dword ptr [esi + 0x4761]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6bb6a1: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6bb6a5: mov dword ptr [esp + 0x10], eax
        R.ebx = (0x14) | 0; // 6bb6a9: mov ebx, 0x14
        R.ecx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb6ae: movsx ecx, byte ptr [ebp + 0x27]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6bb6b2: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bb6b9: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bb6bb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bb6be: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bb6c0: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6bb6c3: lea edi, [esi + ecx*8 + 0x4796]
        pc = 0x6bb6ca; continue;
      case 0x6bb6ca:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6bb6ca: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb6cd: test eax, eax
        if (R.zf) { pc = 0x6bb758; continue; } // 6bb6cf: je 0x6bb758
        pc = 0x6bb6d5; continue;
      case 0x6bb6d5:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6bb6d5: cmp edi, ebp
        if (R.zf) { pc = 0x6bb74c; continue; } // 6bb6d7: je 0x6bb74c
        pc = 0x6bb6d9; continue;
      case 0x6bb6d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb6d9: mov al, byte ptr [edi + 0x19]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6bb6dc: fld dword ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bb6e0: test al, al
        if (!R.cL) { pc = 0x6bb73a; continue; } // 6bb6e2: jge 0x6bb73a
        pc = 0x6bb6e4; continue;
      case 0x6bb6e4:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6bb6e4: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6bb6ea: push ecx
        R.st[0] = R.st[0] + 0.83; // 6bb6eb: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb6f1: fstp dword ptr [esp]
        pc = 0x6bb751; continue; // 6bb6f4: jmp 0x6bb751
      case 0x6bb6f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bb6f6: cmp al, 2
        if (R.cL) { pc = 0x6bb462; continue; } // 6bb6f8: jl 0x6bb462
        pc = 0x6bb6fe; continue;
      case 0x6bb6fe:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bb6fe: cmp al, 6
        if (!R.cLE) { pc = 0x6bb462; continue; } // 6bb700: jg 0x6bb462
        pc = 0x6bb706; continue;
      case 0x6bb706:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bb706: test cl, cl
        if (R.cL) { pc = 0x6bb462; continue; } // 6bb708: jl 0x6bb462
        pc = 0x6bb70e; continue;
      case 0x6bb70e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6bb70e: cmp cl, 1
        if (!R.cLE) { pc = 0x6bb462; continue; } // 6bb711: jg 0x6bb462
        pc = 0x6bb717; continue;
      case 0x6bb717:
        R.eax = (R.m.u32(((R.esi + 0x4765) | 0) >>> 0)) | 0; // 6bb717: mov eax, dword ptr [esi + 0x4765]
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x5); // 6bb71d: mov byte ptr [esi + 0x8eb2], 5
        R.m.w32(((R.esi + 0x478a) | 0) >>> 0, (R.eax >>> 0)); // 6bb724: mov dword ptr [esi + 0x478a], eax
        R.ebx = (0x1f7a) | 0; // 6bb72a: mov ebx, 0x1f7a
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6bb72f: add word ptr [eax + 0x35], 0xfe0c
        pc = 0x6bb46e; continue; // 6bb735: jmp 0x6bb46e
      case 0x6bb73a:
        R.st[0] = R.st[0] + 1.0; // 6bb73a: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6bb740: push ecx
        R.st[0] = R.st[0] * 0.5; // 6bb741: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb747: fstp dword ptr [esp]
        pc = 0x6bb751; continue; // 6bb74a: jmp 0x6bb751
      case 0x6bb74c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bb74c: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 6bb750: push edx
        pc = 0x6bb751; continue;
      case 0x6bb751:
        R.ecx = ((R.edi >>> 0)) | 0; // 6bb751: mov ecx, edi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6bb753: call 0x716450
        pc = 0x6bb758; continue;
      case 0x6bb758:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bb758: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bb75e: dec ebx
        if (!R.zf) { pc = 0x6bb6ca; continue; } // 6bb75f: jne 0x6bb6ca
        pc = 0x6bb765; continue;
      case 0x6bb765:
        R.ecx = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6bb765: mov ecx, dword ptr [esi + 0x4761]
        R.push(0x0); // 6bb76b: push 0
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6bb76d: call 0x716e10
        pc = 0x6bb772; continue;
      case 0x6bb772:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bb772: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6bb774: pop ebx
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, 0xffff); // 6bb775: mov word ptr [esi + 0x475f], 0xffff
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.eax >>> 0)); // 6bb77e: mov dword ptr [esi + 0x4761], eax
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.eax >>> 0)); // 6bb784: mov dword ptr [esi + 0x4765], eax
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb78a: mov byte ptr [esi + 0x4769], al
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb790: mov byte ptr [esi + 0x475a], al
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, 0xff); // 6bb796: mov byte ptr [esi + 0x475b], 0xff
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, 0xff); // 6bb79d: mov byte ptr [esi + 0x475c], 0xff
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, 0xff); // 6bb7a4: mov byte ptr [esi + 0x475d], 0xff
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, 0xff); // 6bb7ab: mov byte ptr [esi + 0x475e], 0xff
        R.edi = (R.pop()) | 0; // 6bb7b2: pop edi
        R.esi = (R.pop()) | 0; // 6bb7b3: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bb7b4: mov al, 1
        R.ebp = (R.pop()) | 0; // 6bb7b6: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bb7b7: add esp, 8
        return R.ret(0); // 6bb7ba: ret 
      default: throw new Error(`f_6bac40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
