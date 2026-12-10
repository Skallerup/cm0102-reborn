// 0x53aa10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53aa10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53aa10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53aa10:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53aa10: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53aa14: mov ecx, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa18: mov dl, byte ptr [eax]
        R.m.w8(((R.ecx + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa1a: mov byte ptr [ecx + 0xf], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa1d: mov dl, byte ptr [eax + 3]
        R.m.w8(((R.ecx + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa20: mov byte ptr [ecx + 0x10], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa23: mov dl, byte ptr [eax + 6]
        R.m.w8(((R.ecx + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa26: mov byte ptr [ecx + 0x11], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa29: mov dl, byte ptr [eax + 9]
        R.m.w8(((R.ecx + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa2c: mov byte ptr [ecx + 0x12], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa2f: mov dl, byte ptr [eax + 0xc]
        R.m.w8(((R.ecx + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa32: mov byte ptr [ecx + 0x13], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa35: mov dl, byte ptr [eax + 0xf]
        R.m.w8(((R.ecx + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa38: mov byte ptr [ecx + 0x14], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa3b: mov dl, byte ptr [eax + 0x12]
        R.m.w8(((R.ecx + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa3e: mov byte ptr [ecx + 0x15], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa41: mov dl, byte ptr [eax + 0x15]
        R.m.w8(((R.ecx + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa44: mov byte ptr [ecx + 0x16], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa47: mov dl, byte ptr [eax + 0x18]
        R.m.w8(((R.ecx + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa4a: mov byte ptr [ecx + 0x1a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa4d: mov dl, byte ptr [eax + 0x1b]
        R.m.w8(((R.ecx + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa50: mov byte ptr [ecx + 0x17], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa53: mov dl, byte ptr [eax + 0x1e]
        R.m.w8(((R.ecx + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa56: mov byte ptr [ecx + 0x18], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa59: mov dl, byte ptr [eax + 0x21]
        R.m.w8(((R.ecx + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa5c: mov byte ptr [ecx + 0x19], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa5f: mov dl, byte ptr [eax + 0x24]
        R.m.w8(((R.ecx + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa62: mov byte ptr [ecx + 0x30], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa65: mov dl, byte ptr [eax + 0x27]
        R.m.w8(((R.ecx + 0x3b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa68: mov byte ptr [ecx + 0x3b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa6b: mov dl, byte ptr [eax + 0x2a]
        R.m.w8(((R.ecx + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa6e: mov byte ptr [ecx + 0x1e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa71: mov dl, byte ptr [eax + 0x2d]
        R.m.w8(((R.ecx + 0x23) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa74: mov byte ptr [ecx + 0x23], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa77: mov dl, byte ptr [eax + 0x30]
        R.m.w8(((R.ecx + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa7a: mov byte ptr [ecx + 0x24], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa7d: mov dl, byte ptr [eax + 0x33]
        R.m.w8(((R.ecx + 0x26) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa80: mov byte ptr [ecx + 0x26], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa83: mov dl, byte ptr [eax + 0x36]
        R.m.w8(((R.ecx + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa86: mov byte ptr [ecx + 0x27], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa89: mov dl, byte ptr [eax + 0x39]
        R.m.w8(((R.ecx + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa8c: mov byte ptr [ecx + 0x2a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa8f: mov dl, byte ptr [eax + 0x3c]
        R.m.w8(((R.ecx + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa92: mov byte ptr [ecx + 0x2b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa95: mov dl, byte ptr [eax + 0x3f]
        R.m.w8(((R.ecx + 0x31) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa98: mov byte ptr [ecx + 0x31], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aa9b: mov dl, byte ptr [eax + 0x42]
        R.m.w8(((R.ecx + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aa9e: mov byte ptr [ecx + 0x32], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aaa1: mov dl, byte ptr [eax + 0x45]
        R.m.w8(((R.ecx + 0x33) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aaa4: mov byte ptr [ecx + 0x33], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aaa7: mov dl, byte ptr [eax + 0x48]
        R.m.w8(((R.ecx + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aaaa: mov byte ptr [ecx + 0x35], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aaad: mov dl, byte ptr [eax + 0x4b]
        R.m.w8(((R.ecx + 0x37) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aab0: mov byte ptr [ecx + 0x37], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aab3: mov dl, byte ptr [eax + 0x4e]
        R.m.w8(((R.ecx + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aab6: mov byte ptr [ecx + 0x38], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aab9: mov dl, byte ptr [eax + 0x51]
        R.m.w8(((R.ecx + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aabc: mov byte ptr [ecx + 0x39], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aabf: mov dl, byte ptr [eax + 0x54]
        R.m.w8(((R.ecx + 0x3a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aac2: mov byte ptr [ecx + 0x3a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aac5: mov dl, byte ptr [eax + 0x57]
        R.m.w8(((R.ecx + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aac8: mov byte ptr [ecx + 0x3e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aacb: mov dl, byte ptr [eax + 0x5a]
        R.m.w8(((R.ecx + 0x41) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aace: mov byte ptr [ecx + 0x41], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aad1: mov dl, byte ptr [eax + 0x5d]
        R.m.w8(((R.ecx + 0x43) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aad4: mov byte ptr [ecx + 0x43], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aad7: mov dl, byte ptr [eax + 0x60]
        R.m.w8(((R.ecx + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aada: mov byte ptr [ecx + 0x28], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x63) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aadd: mov dl, byte ptr [eax + 0x63]
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aae0: mov byte ptr [ecx + 0x22], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x66) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aae3: mov dl, byte ptr [eax + 0x66]
        R.m.w8(((R.ecx + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aae6: mov byte ptr [ecx + 0x29], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aae9: mov dl, byte ptr [eax + 0x69]
        R.m.w8(((R.ecx + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aaec: mov byte ptr [ecx + 0x40], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aaef: mov dl, byte ptr [eax + 0x6c]
        R.m.w8(((R.ecx + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aaf2: mov byte ptr [ecx + 0x3d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aaf5: mov dl, byte ptr [eax + 0x6f]
        R.m.w8(((R.ecx + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aaf8: mov byte ptr [ecx + 0x3c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53aafb: mov dl, byte ptr [eax + 0x72]
        R.m.w8(((R.ecx + 0x36) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53aafe: mov byte ptr [ecx + 0x36], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab01: mov dl, byte ptr [eax + 0x75]
        R.m.w8(((R.ecx + 0x2e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab04: mov byte ptr [ecx + 0x2e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab07: mov dl, byte ptr [eax + 0x78]
        R.m.w8(((R.ecx + 0x2f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab0a: mov byte ptr [ecx + 0x2f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab0d: mov dl, byte ptr [eax + 0x7b]
        R.m.w8(((R.ecx + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab10: mov byte ptr [ecx + 0x25], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab13: mov dl, byte ptr [eax + 0x7e]
        R.m.w8(((R.ecx + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab16: mov byte ptr [ecx + 0x1f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x81) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab19: mov dl, byte ptr [eax + 0x81]
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab1f: mov byte ptr [ecx + 0x20], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x84) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab22: mov dl, byte ptr [eax + 0x84]
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab28: mov byte ptr [ecx + 0x21], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x87) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab2b: mov dl, byte ptr [eax + 0x87]
        R.m.w8(((R.ecx + 0x1b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab31: mov byte ptr [ecx + 0x1b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab34: mov dl, byte ptr [eax + 0x8a]
        R.m.w8(((R.ecx + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab3a: mov byte ptr [ecx + 0x1c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab3d: mov dl, byte ptr [eax + 0x8d]
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab43: mov byte ptr [ecx + 0x1d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x90) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab46: mov dl, byte ptr [eax + 0x90]
        R.m.w8(((R.ecx + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab4c: mov byte ptr [ecx + 0x2c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x93) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab4f: mov dl, byte ptr [eax + 0x93]
        R.m.w8(((R.ecx + 0x2d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab55: mov byte ptr [ecx + 0x2d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x96) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab58: mov dl, byte ptr [eax + 0x96]
        R.m.w8(((R.ecx + 0x42) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab5e: mov byte ptr [ecx + 0x42], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x99) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab61: mov dl, byte ptr [eax + 0x99]
        R.m.w8(((R.ecx + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab67: mov byte ptr [ecx + 0x3f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab6a: mov dl, byte ptr [eax + 0x9c]
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab70: mov byte ptr [ecx + 0x44], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab73: mov dl, byte ptr [eax + 0x9f]
        R.m.w8(((R.ecx + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53ab79: mov byte ptr [ecx + 0x34], dl
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 53ab7c: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xa2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ab80: mov al, byte ptr [eax + 0xa2]
        R.m.w8(((R.ecx + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53ab86: mov byte ptr [ecx + 0x58], al
        return R.ret(0); // 53ab89: ret 
      default: throw new Error(`f_53aa10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
