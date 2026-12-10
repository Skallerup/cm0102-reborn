// 0x7e52c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 5e8290=9, 785830=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e52c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e52c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e52c0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7e52c0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 7e52c6: push ebx
        R.push((R.esi >>> 0)); // 7e52c7: push esi
        R.push((R.edi >>> 0)); // 7e52c8: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7e52c9: mov edi, dword ptr [esp + 0x220]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e52d0: xor esi, esi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7e52d2: cmp edi, esi
        if (!R.zf) { pc = 0x7e5306; continue; } // 7e52d4: jne 0x7e5306
        pc = 0x7e52d6; continue;
      case 0x7e52d6:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7e52d6: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7e52da: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 7e52e1: push eax
        R.push((R.ecx >>> 0)); // 7e52e2: push ecx
        R.push((R.esi >>> 0)); // 7e52e3: push esi
        R.push((R.esi >>> 0)); // 7e52e4: push esi
        R.push(0xa7a088); // 7e52e5: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e52ea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e52ef: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7e52f2: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7e52f6: lea eax, [esp + 0x11c]
        R.push(0x1e4); // 7e52fd: push 0x1e4
        R.push((R.edx >>> 0)); // 7e5302: push edx
        R.push((R.eax >>> 0)); // 7e5303: push eax
        pc = 0x7e533f; continue; // 7e5304: jmp 0x7e533f
      case 0x7e5306:
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7e5306: mov ebx, dword ptr [esp + 0x228]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7e530d: cmp ebx, esi
        if (!R.zf) { pc = 0x7e5379; continue; } // 7e530f: jne 0x7e5379
        pc = 0x7e5311; continue;
      case 0x7e5311:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7e5311: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7e5318: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7e531c: push ecx
        R.push((R.edx >>> 0)); // 7e531d: push edx
        R.push((R.esi >>> 0)); // 7e531e: push esi
        R.push((R.esi >>> 0)); // 7e531f: push esi
        R.push(0xa7a088); // 7e5320: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e5325: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e532a: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7e532d: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7e5334: lea ecx, [esp + 0x1c]
        R.push(0x1ec); // 7e5338: push 0x1ec
        R.push((R.eax >>> 0)); // 7e533d: push eax
        R.push((R.ecx >>> 0)); // 7e533e: push ecx
        pc = 0x7e533f; continue;
      case 0x7e533f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e533f: call 0x90d130
        R.push((R.eax >>> 0)); // 7e5344: push eax
        R.push(0x9870e8); // 7e5345: push 0x9870e8
        R.push(0xae24d0); // 7e534a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e534f: call 0x944c9f
        R.push((R.esi >>> 0)); // 7e5354: push esi
        R.push(0xae24d0); // 7e5355: push 0xae24d0
        R.push(0x9870e0); // 7e535a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e535f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e5364: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7e5367: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e536d: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e536f: pop edi
        R.esi = (R.pop()) | 0; // 7e5370: pop esi
        R.ebx = (R.pop()) | 0; // 7e5371: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7e5372: add esp, 0x210
        return R.ret(0); // 7e5378: ret 
      case 0x7e5379:
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7e5379: mov esi, dword ptr [esp + 0x224]
        R.push((R.ebp >>> 0)); // 7e5380: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5381: mov ecx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5383: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5385: mov dl, al
        R.push((R.eax >>> 0)); // 7e5387: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5388: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e538a: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e538c: call 0x785830
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 7e5391: mov dword ptr [ebx], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5393: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5395: mov cl, al
        R.push((R.eax >>> 0)); // 7e5397: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5398: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e539a: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e539c: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e539e: call 0x785830
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7e53a3: mov dword ptr [ebx + 4], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e53a6: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e53a8: mov dl, al
        R.push((R.eax >>> 0)); // 7e53aa: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e53ab: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e53ad: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e53af: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e53b1: call 0x785830
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7e53b6: mov dword ptr [ebx + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e53b9: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e53bb: mov cl, al
        R.push((R.eax >>> 0)); // 7e53bd: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e53be: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e53c0: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e53c2: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e53c4: call 0x785830
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7e53c9: mov dword ptr [ebx + 0xc], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e53cc: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e53ce: mov dl, al
        R.push((R.eax >>> 0)); // 7e53d0: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e53d1: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e53d3: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e53d5: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e53d7: call 0x785830
        R.ebp = ((R.eax >>> 0)) | 0; // 7e53dc: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e53de: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e53e0: mov cl, al
        R.push((R.eax >>> 0)); // 7e53e2: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e53e3: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e53e5: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e53e7: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e53e9: call 0x785830
        R.push((R.eax >>> 0)); // 7e53ee: push eax
        R.push((R.ebp >>> 0)); // 7e53ef: push ebp
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7e53f0: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e53f4: call 0x549ef0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7e53f9: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7e53fd: push eax
        R.push((R.edx >>> 0)); // 7e53fe: push edx
        R.ecx = (((R.ebx + 0x10) | 0)) | 0; // 7e53ff: lea ecx, [ebx + 0x10]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7e5402: call 0x417c10
        R.ebp = (R.pop()) | 0; // 7e5407: pop ebp
        R.edi = (R.pop()) | 0; // 7e5408: pop edi
        R.esi = (R.pop()) | 0; // 7e5409: pop esi
        R.eax = (0x1) | 0; // 7e540a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e540f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7e5410: add esp, 0x210
        return R.ret(0); // 7e5416: ret 
      default: throw new Error(`f_7e52c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
