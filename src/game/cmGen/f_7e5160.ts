// 0x7e5160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785790=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e5160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e5160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e5160:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e5160: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7e5166: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7e5167: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 7e516e: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e516f: xor esi, esi
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7e5171: cmp ebx, esi
        R.push((R.edi >>> 0)); // 7e5173: push edi
        if (!R.zf) { pc = 0x7e51a6; continue; } // 7e5174: jne 0x7e51a6
        pc = 0x7e5176; continue;
      case 0x7e5176:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e5176: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e517a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7e5181: push eax
        R.push((R.ecx >>> 0)); // 7e5182: push ecx
        R.push((R.esi >>> 0)); // 7e5183: push esi
        R.push((R.esi >>> 0)); // 7e5184: push esi
        R.push(0xa7a088); // 7e5185: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e518a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e518f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e5192: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e5196: lea eax, [esp + 0x10c]
        R.push(0x1bb); // 7e519d: push 0x1bb
        R.push((R.edx >>> 0)); // 7e51a2: push edx
        R.push((R.eax >>> 0)); // 7e51a3: push eax
        pc = 0x7e51df; continue; // 7e51a4: jmp 0x7e51df
      case 0x7e51a6:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7e51a6: mov edi, dword ptr [esp + 0x214]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7e51ad: cmp edi, esi
        if (!R.zf) { pc = 0x7e5219; continue; } // 7e51af: jne 0x7e5219
        pc = 0x7e51b1; continue;
      case 0x7e51b1:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e51b1: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e51b8: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7e51bc: push ecx
        R.push((R.edx >>> 0)); // 7e51bd: push edx
        R.push((R.esi >>> 0)); // 7e51be: push esi
        R.push((R.esi >>> 0)); // 7e51bf: push esi
        R.push(0xa7a088); // 7e51c0: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e51c5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e51ca: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e51cd: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e51d4: lea ecx, [esp + 0xc]
        R.push(0x1c3); // 7e51d8: push 0x1c3
        R.push((R.eax >>> 0)); // 7e51dd: push eax
        R.push((R.ecx >>> 0)); // 7e51de: push ecx
        pc = 0x7e51df; continue;
      case 0x7e51df:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e51df: call 0x90d130
        R.push((R.eax >>> 0)); // 7e51e4: push eax
        R.push(0x9870e8); // 7e51e5: push 0x9870e8
        R.push(0xae24d0); // 7e51ea: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e51ef: call 0x944c9f
        R.push((R.esi >>> 0)); // 7e51f4: push esi
        R.push(0xae24d0); // 7e51f5: push 0xae24d0
        R.push(0x9870e0); // 7e51fa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e51ff: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e5204: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7e5207: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e520d: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e520f: pop edi
        R.esi = (R.pop()) | 0; // 7e5210: pop esi
        R.ebx = (R.pop()) | 0; // 7e5211: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5212: add esp, 0x200
        return R.ret(0); // 7e5218: ret 
      case 0x7e5219:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7e5219: mov esi, dword ptr [esp + 0x218]
        R.push((R.ebp >>> 0)); // 7e5220: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5221: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5223: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5225: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e5227: mov byte ptr [esi], dl
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e5229: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 7e522b: push ecx
        R.push((R.eax >>> 0)); // 7e522c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e522d: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e522f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5234: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5236: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5238: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e523a: mov byte ptr [esi], dl
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7e523c: mov ecx, dword ptr [ebx + 4]
        R.push((R.ecx >>> 0)); // 7e523f: push ecx
        R.push((R.eax >>> 0)); // 7e5240: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5241: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5243: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5248: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e524a: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e524c: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e524e: mov byte ptr [esi], dl
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 7e5250: mov ecx, dword ptr [ebx + 8]
        R.push((R.ecx >>> 0)); // 7e5253: push ecx
        R.push((R.eax >>> 0)); // 7e5254: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5255: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5257: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e525c: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e525e: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5260: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e5262: mov byte ptr [esi], dl
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 7e5264: mov ecx, dword ptr [ebx + 0xc]
        R.push((R.ecx >>> 0)); // 7e5267: push ecx
        R.push((R.eax >>> 0)); // 7e5268: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5269: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e526b: call 0x785790
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e5270: mov bp, word ptr [ebx + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5274: mov al, byte ptr [esi]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e5276: movsx ecx, bp
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5279: mov dl, al
        R.push((R.ecx >>> 0)); // 7e527b: push ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e527c: inc dl
        R.push((R.eax >>> 0)); // 7e527e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e527f: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e5281: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5283: call 0x785790
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e5288: mov bx, word ptr [ebx + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e528c: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e528e: mov dl, al
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 7e5290: and ebx, 0xffff
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5296: inc dl
        R.push((R.ebx >>> 0)); // 7e5298: push ebx
        R.push((R.eax >>> 0)); // 7e5299: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e529a: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e529c: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e529e: call 0x785790
        R.ebp = (R.pop()) | 0; // 7e52a3: pop ebp
        R.edi = (R.pop()) | 0; // 7e52a4: pop edi
        R.esi = (R.pop()) | 0; // 7e52a5: pop esi
        R.eax = (0x1) | 0; // 7e52a6: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e52ab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e52ac: add esp, 0x200
        return R.ret(0); // 7e52b2: ret 
      default: throw new Error(`f_7e5160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
