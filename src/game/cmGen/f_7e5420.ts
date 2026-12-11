// 0x7e5420 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785790=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e5420(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e5420;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e5420:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e5420: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7e5426: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7e5427: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 7e542e: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e542f: xor esi, esi
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7e5431: cmp ebx, esi
        R.push((R.edi >>> 0)); // 7e5433: push edi
        if (!R.zf) { pc = 0x7e5466; continue; } // 7e5434: jne 0x7e5466
        pc = 0x7e5436; continue;
      case 0x7e5436:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e5436: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e543a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7e5441: push eax
        R.push((R.ecx >>> 0)); // 7e5442: push ecx
        R.push((R.esi >>> 0)); // 7e5443: push esi
        R.push((R.esi >>> 0)); // 7e5444: push esi
        R.push(0xa7a088); // 7e5445: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e544a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e544f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e5452: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e5456: lea eax, [esp + 0x10c]
        R.push(0x20c); // 7e545d: push 0x20c
        R.push((R.edx >>> 0)); // 7e5462: push edx
        R.push((R.eax >>> 0)); // 7e5463: push eax
        pc = 0x7e549f; continue; // 7e5464: jmp 0x7e549f
      case 0x7e5466:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7e5466: mov edi, dword ptr [esp + 0x214]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7e546d: cmp edi, esi
        if (!R.zf) { pc = 0x7e54d9; continue; } // 7e546f: jne 0x7e54d9
        pc = 0x7e5471; continue;
      case 0x7e5471:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e5471: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e5478: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7e547c: push ecx
        R.push((R.edx >>> 0)); // 7e547d: push edx
        R.push((R.esi >>> 0)); // 7e547e: push esi
        R.push((R.esi >>> 0)); // 7e547f: push esi
        R.push(0xa7a088); // 7e5480: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e5485: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e548a: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e548d: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e5494: lea ecx, [esp + 0xc]
        R.push(0x214); // 7e5498: push 0x214
        R.push((R.eax >>> 0)); // 7e549d: push eax
        R.push((R.ecx >>> 0)); // 7e549e: push ecx
        pc = 0x7e549f; continue;
      case 0x7e549f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e549f: call 0x90d130
        R.push((R.eax >>> 0)); // 7e54a4: push eax
        R.push(0x9870e8); // 7e54a5: push 0x9870e8
        R.push(0xae24d0); // 7e54aa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e54af: call 0x944c9f
        R.push((R.esi >>> 0)); // 7e54b4: push esi
        R.push(0xae24d0); // 7e54b5: push 0xae24d0
        R.push(0x9870e0); // 7e54ba: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e54bf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e54c4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7e54c7: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e54cd: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e54cf: pop edi
        R.esi = (R.pop()) | 0; // 7e54d0: pop esi
        R.ebx = (R.pop()) | 0; // 7e54d1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e54d2: add esp, 0x200
        return R.ret(0); // 7e54d8: ret 
      case 0x7e54d9:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7e54d9: mov esi, dword ptr [esp + 0x218]
        R.push((R.ebp >>> 0)); // 7e54e0: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e54e1: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e54e3: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e54e5: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e54e7: mov byte ptr [esi], dl
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e54e9: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 7e54eb: push ecx
        R.push((R.eax >>> 0)); // 7e54ec: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e54ed: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e54ef: call 0x785790
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e54f4: mov bp, word ptr [ebx + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e54f8: mov al, byte ptr [esi]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e54fa: movsx ecx, bp
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e54fd: mov dl, al
        R.push((R.ecx >>> 0)); // 7e54ff: push ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5500: inc dl
        R.push((R.eax >>> 0)); // 7e5502: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5503: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e5505: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5507: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e550c: mov ax, word ptr [ebx + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5510: mov cl, byte ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 7e5512: and eax, 0xffff
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5517: mov dl, cl
        R.push((R.eax >>> 0)); // 7e5519: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e551a: inc dl
        R.push((R.ecx >>> 0)); // 7e551c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7e551d: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e551f: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5521: call 0x785790
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e5526: mov bp, word ptr [ebx + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e552a: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e552c: mov cl, al
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e552e: movsx edx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5531: inc cl
        R.push((R.edx >>> 0)); // 7e5533: push edx
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e5534: mov byte ptr [esi], cl
        R.push((R.eax >>> 0)); // 7e5536: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5537: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5539: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e553e: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ebx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e5540: mov bx, word ptr [ebx + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5544: mov cl, al
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 7e5546: and ebx, 0xffff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e554c: inc cl
        R.push((R.ebx >>> 0)); // 7e554e: push ebx
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e554f: mov byte ptr [esi], cl
        R.push((R.eax >>> 0)); // 7e5551: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5552: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e5554: call 0x785790
        R.ebp = (R.pop()) | 0; // 7e5559: pop ebp
        R.edi = (R.pop()) | 0; // 7e555a: pop edi
        R.esi = (R.pop()) | 0; // 7e555b: pop esi
        R.eax = (0x1) | 0; // 7e555c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e5561: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e5562: add esp, 0x200
        return R.ret(0); // 7e5568: ret 
      default: throw new Error(`f_7e5420: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
