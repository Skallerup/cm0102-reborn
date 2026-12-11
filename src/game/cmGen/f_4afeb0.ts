// 0x4afeb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 785790=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4afeb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4afeb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4afeb0:
        R.push((R.ebx >>> 0)); // 4afeb0: push ebx
        R.push((R.ebp >>> 0)); // 4afeb1: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4afeb2: mov ebp, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 4afeb6: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4afeb7: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 4afebb: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4afebc: mov bl, byte ptr [ebp]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4afebf: mov edi, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4afec3: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4afec6: mov al, bl
        R.push((R.ecx >>> 0)); // 4afec8: push ecx
        R.push((R.eax >>> 0)); // 4afec9: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4afeca: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4afecc: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4afece: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4afed3: mov edx, dword ptr [esi + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4afed6: mov al, bl
        R.push((R.edx >>> 0)); // 4afed8: push edx
        R.push((R.eax >>> 0)); // 4afed9: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4afeda: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4afedc: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4afede: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4afee3: movsx ecx, byte ptr [esi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4afee7: mov al, bl
        R.push((R.ecx >>> 0)); // 4afee9: push ecx
        R.push((R.eax >>> 0)); // 4afeea: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4afeeb: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4afeed: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4afeef: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4afef4: movsx edx, byte ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4afef8: mov al, bl
        R.push((R.edx >>> 0)); // 4afefa: push edx
        R.push((R.eax >>> 0)); // 4afefb: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4afefc: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4afefe: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff00: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4aff05: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff08: mov al, bl
        R.push((R.ecx >>> 0)); // 4aff0a: push ecx
        R.push((R.eax >>> 0)); // 4aff0b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff0c: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff0e: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff10: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4aff15: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff17: mov al, bl
        R.push((R.edx >>> 0)); // 4aff19: push edx
        R.push((R.eax >>> 0)); // 4aff1a: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff1b: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff1d: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff1f: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff24: movsx ecx, byte ptr [esi + 0x42]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff28: mov al, bl
        R.push((R.ecx >>> 0)); // 4aff2a: push ecx
        R.push((R.eax >>> 0)); // 4aff2b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff2c: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff2e: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff30: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) << 16 >> 16)) | 0; // 4aff35: movsx edx, word ptr [esi + 0x32]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff39: mov al, bl
        R.push((R.edx >>> 0)); // 4aff3b: push edx
        R.push((R.eax >>> 0)); // 4aff3c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff3d: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff3f: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff41: call 0x785790
        R.ecx = (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 4aff46: movsx ecx, word ptr [esi + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff4a: mov al, bl
        R.push((R.ecx >>> 0)); // 4aff4c: push ecx
        R.push((R.eax >>> 0)); // 4aff4d: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff4e: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff50: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff52: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff57: movsx edx, byte ptr [esi + 0x43]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff5b: mov al, bl
        R.push((R.edx >>> 0)); // 4aff5d: push edx
        R.push((R.eax >>> 0)); // 4aff5e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff5f: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff61: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff63: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff68: movsx ecx, byte ptr [esi + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff6c: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff6e: inc bl
        R.push((R.ecx >>> 0)); // 4aff70: push ecx
        R.push((R.eax >>> 0)); // 4aff71: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff72: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff74: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff79: movsx edx, byte ptr [esi + 0x4b]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff7d: mov al, bl
        R.push((R.edx >>> 0)); // 4aff7f: push edx
        R.push((R.eax >>> 0)); // 4aff80: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff81: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff83: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff85: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff8a: movsx ecx, byte ptr [esi + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff8e: mov al, bl
        R.push((R.ecx >>> 0)); // 4aff90: push ecx
        R.push((R.eax >>> 0)); // 4aff91: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4aff92: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4aff94: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4aff96: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aff9b: movsx edx, byte ptr [esi + 0x47]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aff9f: mov al, bl
        R.push((R.edx >>> 0)); // 4affa1: push edx
        R.push((R.eax >>> 0)); // 4affa2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4affa3: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4affa5: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4affa7: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 4affac: movsx ecx, byte ptr [esi + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4affb0: mov al, bl
        R.push((R.ecx >>> 0)); // 4affb2: push ecx
        R.push((R.eax >>> 0)); // 4affb3: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4affb4: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4affb6: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4affb8: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4affbd: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4affbf: mov al, bl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4affc1: mov dx, word ptr [esi + 0x2a]
        R.ecx = ((R.edi >>> 0)) | 0; // 4affc5: mov ecx, edi
        R.push((R.edx >>> 0)); // 4affc7: push edx
        R.push((R.eax >>> 0)); // 4affc8: push eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4affc9: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4affcb: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4affd0: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4affd2: mov al, bl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4affd4: mov cx, word ptr [esi + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4affd8: inc bl
        R.push((R.ecx >>> 0)); // 4affda: push ecx
        R.push((R.eax >>> 0)); // 4affdb: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4affdc: mov ecx, edi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4affde: mov byte ptr [esp + 0x24], bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4affe2: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4affe7: mov edx, dword ptr [esi + 8]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4affea: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4affee: push edx
        R.push((R.eax >>> 0)); // 4affef: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4afff0: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4afff2: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4afff7: inc bl
        R.edi = (R.pop()) | 0; // 4afff9: pop edi
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4afffa: mov byte ptr [ebp], bl
        R.esi = (R.pop()) | 0; // 4afffd: pop esi
        R.ebp = (R.pop()) | 0; // 4afffe: pop ebp
        R.ebx = (R.pop()) | 0; // 4affff: pop ebx
        return R.ret(0); // 4b0000: ret 
      default: throw new Error(`f_4afeb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
