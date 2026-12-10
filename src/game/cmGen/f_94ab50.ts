// 0x94ab50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94ab50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94ab50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94ab50:
        R.push((R.ebp >>> 0)); // 94ab50: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94ab51: mov ebp, esp
        R.push((R.edi >>> 0)); // 94ab53: push edi
        R.push((R.esi >>> 0)); // 94ab54: push esi
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94ab55: mov esi, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94ab58: mov ecx, dword ptr [ebp + 0x10]
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ab5b: mov edi, dword ptr [ebp + 8]
        R.eax = ((R.ecx >>> 0)) | 0; // 94ab5e: mov eax, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 94ab60: mov edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94ab62: add eax, esi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 94ab64: cmp edi, esi
        if (R.cBE) { pc = 0x94ab70; continue; } // 94ab66: jbe 0x94ab70
        pc = 0x94ab68; continue;
      case 0x94ab68:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 94ab68: cmp edi, eax
        if (R.cf) { pc = 0x94ace8; continue; } // 94ab6a: jb 0x94ace8
        pc = 0x94ab70; continue;
      case 0x94ab70:
        R.logic((R.edi >>> 0) & 0x3, 32); // 94ab70: test edi, 3
        if (!R.zf) { pc = 0x94ab8c; continue; } // 94ab76: jne 0x94ab8c
        pc = 0x94ab78; continue;
      case 0x94ab78:
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94ab78: shr ecx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 94ab7b: and edx, 3
        R.sub((R.ecx >>> 0), 0x8, 32); // 94ab7e: cmp ecx, 8
        if (R.cf) { pc = 0x94abac; continue; } // 94ab81: jb 0x94abac
        pc = 0x94ab83; continue;
      case 0x94ab83:
        R.str('rep movsd'); // 94ab83: rep movsd dword ptr es:[edi], dword ptr [esi]
        pc = [0x94aca8, 0x94acb0, 0x94acbc, 0x94acd0][R.edx >>> 0]; continue; // 94ab85: jmp dword ptr [edx*4 + 0x94ac98]
      case 0x94ab8c:
        R.eax = ((R.edi >>> 0)) | 0; // 94ab8c: mov eax, edi
        R.edx = (0x3) | 0; // 94ab8e: mov edx, 3
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 94ab93: sub ecx, 4
        if (R.cf) { pc = 0x94aba4; continue; } // 94ab96: jb 0x94aba4
        pc = 0x94ab98; continue;
      case 0x94ab98:
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 94ab98: and eax, 3
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94ab9b: add ecx, eax
        pc = [][R.eax >>> 0]; continue; // 94ab9d: jmp dword ptr [eax*4 + 0x94abb0]
      case 0x94aba4:
        pc = [][R.ecx >>> 0]; continue; // 94aba4: jmp dword ptr [ecx*4 + 0x94aca8]
      case 0x94abac:
        pc = [0x94ac8f, 0x94ac7c, 0x94ac74, 0x94ac6c, 0x94ac64, 0x94ac5c, 0x94ac54, 0x94ac4c][R.ecx >>> 0]; continue; // 94abac: jmp dword ptr [ecx*4 + 0x94ac2c]
      case 0x94ac4c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x1c) | 0) >>> 0)) | 0; // 94ac4c: mov eax, dword ptr [esi + ecx*4 - 0x1c]
        R.m.w32(((R.edi + R.ecx * 4 + -0x1c) | 0) >>> 0, (R.eax >>> 0)); // 94ac50: mov dword ptr [edi + ecx*4 - 0x1c], eax
        pc = 0x94ac54; continue;
      case 0x94ac54:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x18) | 0) >>> 0)) | 0; // 94ac54: mov eax, dword ptr [esi + ecx*4 - 0x18]
        R.m.w32(((R.edi + R.ecx * 4 + -0x18) | 0) >>> 0, (R.eax >>> 0)); // 94ac58: mov dword ptr [edi + ecx*4 - 0x18], eax
        pc = 0x94ac5c; continue;
      case 0x94ac5c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x14) | 0) >>> 0)) | 0; // 94ac5c: mov eax, dword ptr [esi + ecx*4 - 0x14]
        R.m.w32(((R.edi + R.ecx * 4 + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 94ac60: mov dword ptr [edi + ecx*4 - 0x14], eax
        pc = 0x94ac64; continue;
      case 0x94ac64:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x10) | 0) >>> 0)) | 0; // 94ac64: mov eax, dword ptr [esi + ecx*4 - 0x10]
        R.m.w32(((R.edi + R.ecx * 4 + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 94ac68: mov dword ptr [edi + ecx*4 - 0x10], eax
        pc = 0x94ac6c; continue;
      case 0x94ac6c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0xc) | 0) >>> 0)) | 0; // 94ac6c: mov eax, dword ptr [esi + ecx*4 - 0xc]
        R.m.w32(((R.edi + R.ecx * 4 + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 94ac70: mov dword ptr [edi + ecx*4 - 0xc], eax
        pc = 0x94ac74; continue;
      case 0x94ac74:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x8) | 0) >>> 0)) | 0; // 94ac74: mov eax, dword ptr [esi + ecx*4 - 8]
        R.m.w32(((R.edi + R.ecx * 4 + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 94ac78: mov dword ptr [edi + ecx*4 - 8], eax
        pc = 0x94ac7c; continue;
      case 0x94ac7c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 94ac7c: mov eax, dword ptr [esi + ecx*4 - 4]
        R.m.w32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 94ac80: mov dword ptr [edi + ecx*4 - 4], eax
        R.eax = (((R.ecx * 4) | 0)) | 0; // 94ac84: lea eax, [ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 94ac8b: add esi, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94ac8d: add edi, eax
        pc = 0x94ac8f; continue;
      case 0x94ac8f:
        pc = [0x94aca8, 0x94acb0, 0x94acbc, 0x94acd0][R.edx >>> 0]; continue; // 94ac8f: jmp dword ptr [edx*4 + 0x94ac98]
      case 0x94aca8:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94aca8: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94acab: pop esi
        R.edi = (R.pop()) | 0; // 94acac: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94acad: leave 
        return R.ret(0); // 94acae: ret 
      case 0x94acb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acb0: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acb2: mov byte ptr [edi], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94acb4: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94acb7: pop esi
        R.edi = (R.pop()) | 0; // 94acb8: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94acb9: leave 
        return R.ret(0); // 94acba: ret 
      case 0x94acbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acbc: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acbe: mov byte ptr [edi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acc0: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acc3: mov byte ptr [edi + 1], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94acc6: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94acc9: pop esi
        R.edi = (R.pop()) | 0; // 94acca: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94accb: leave 
        return R.ret(0); // 94accc: ret 
      case 0x94acd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acd0: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acd2: mov byte ptr [edi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acd4: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acd7: mov byte ptr [edi + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94acda: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94acdd: mov byte ptr [edi + 2], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ace0: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94ace3: pop esi
        R.edi = (R.pop()) | 0; // 94ace4: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ace5: leave 
        return R.ret(0); // 94ace6: ret 
      case 0x94ace8:
        R.esi = (((R.ecx + R.esi + -0x4) | 0)) | 0; // 94ace8: lea esi, [ecx + esi - 4]
        R.edi = (((R.ecx + R.edi + -0x4) | 0)) | 0; // 94acec: lea edi, [ecx + edi - 4]
        R.logic((R.edi >>> 0) & 0x3, 32); // 94acf0: test edi, 3
        if (!R.zf) { pc = 0x94ad1c; continue; } // 94acf6: jne 0x94ad1c
        pc = 0x94acf8; continue;
      case 0x94acf8:
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94acf8: shr ecx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 94acfb: and edx, 3
        R.sub((R.ecx >>> 0), 0x8, 32); // 94acfe: cmp ecx, 8
        if (R.cf) { pc = 0x94ad10; continue; } // 94ad01: jb 0x94ad10
        pc = 0x94ad03; continue;
      case 0x94ad03:
        R.df = true; // 94ad03: std 
        R.str('rep movsd'); // 94ad04: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.df = false; // 94ad06: cld 
        pc = [0x94ae40, 0x94ae48, 0x94ae58, 0x94ae6c][R.edx >>> 0]; continue; // 94ad07: jmp dword ptr [edx*4 + 0x94ae30]
      case 0x94ad10:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 94ad10: neg ecx
        pc = [0x94ae27][R.ecx >>> 0]; continue; // 94ad12: jmp dword ptr [ecx*4 + 0x94ade0]
      case 0x94ad1c:
        R.eax = ((R.edi >>> 0)) | 0; // 94ad1c: mov eax, edi
        R.edx = (0x3) | 0; // 94ad1e: mov edx, 3
        R.sub((R.ecx >>> 0), 0x4, 32); // 94ad23: cmp ecx, 4
        if (R.cf) { pc = 0x94ad34; continue; } // 94ad26: jb 0x94ad34
        pc = 0x94ad28; continue;
      case 0x94ad28:
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 94ad28: and eax, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94ad2b: sub ecx, eax
        pc = [][R.eax >>> 0]; continue; // 94ad2d: jmp dword ptr [eax*4 + 0x94ad38]
      case 0x94ad34:
        pc = [0x94ae40, 0x94ae48, 0x94ae58, 0x94ae6c][R.ecx >>> 0]; continue; // 94ad34: jmp dword ptr [ecx*4 + 0x94ae30]
      case 0x94ae27:
        pc = [0x94ae40, 0x94ae48, 0x94ae58, 0x94ae6c][R.edx >>> 0]; continue; // 94ae27: jmp dword ptr [edx*4 + 0x94ae30]
      case 0x94ae40:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ae40: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94ae43: pop esi
        R.edi = (R.pop()) | 0; // 94ae44: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ae45: leave 
        return R.ret(0); // 94ae46: ret 
      case 0x94ae48:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae48: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae4b: mov byte ptr [edi + 3], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ae4e: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94ae51: pop esi
        R.edi = (R.pop()) | 0; // 94ae52: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ae53: leave 
        return R.ret(0); // 94ae54: ret 
      case 0x94ae58:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae58: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae5b: mov byte ptr [edi + 3], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae5e: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae61: mov byte ptr [edi + 2], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ae64: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94ae67: pop esi
        R.edi = (R.pop()) | 0; // 94ae68: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ae69: leave 
        return R.ret(0); // 94ae6a: ret 
      case 0x94ae6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae6c: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae6f: mov byte ptr [edi + 3], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae72: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae75: mov byte ptr [edi + 2], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ae78: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94ae7b: mov byte ptr [edi + 1], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94ae7e: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94ae81: pop esi
        R.edi = (R.pop()) | 0; // 94ae82: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ae83: leave 
        return R.ret(0); // 94ae84: ret 
      default: throw new Error(`f_94ab50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
