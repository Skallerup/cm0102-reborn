// 0x5241e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5241e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5241e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5241e0:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 5241e0: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 5241e6: push ebx
        R.push((R.ebp >>> 0)); // 5241e7: push ebp
        R.push((R.esi >>> 0)); // 5241e8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5241e9: mov esi, ecx
        R.push((R.edi >>> 0)); // 5241eb: push edi
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5241ec: movsx eax, word ptr [esi + 0x3c]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5241f0: shl eax, 2
        R.push((R.eax >>> 0)); // 5241f3: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5241f4: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5241f9: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5241fb: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5241fe: cmp eax, ebp
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.eax >>> 0)); // 524200: mov dword ptr [esi + 0xad], eax
        if (!R.zf) { pc = 0x52423b; continue; } // 524206: jne 0x52423b
        pc = 0x524208; continue;
      case 0x524208:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 524208: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 52420c: lea edx, [esp + 0x12c]
        R.push((R.ecx >>> 0)); // 524213: push ecx
        R.push((R.edx >>> 0)); // 524214: push edx
        R.push((R.ebp >>> 0)); // 524215: push ebp
        R.push((R.ebp >>> 0)); // 524216: push ebp
        R.push(0x9b5944); // 524217: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52421c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524221: add esp, 0x14
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 524224: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 524228: lea ecx, [esp + 0x12c]
        R.push(0x201); // 52422f: push 0x201
        R.push((R.eax >>> 0)); // 524234: push eax
        R.push((R.ecx >>> 0)); // 524235: push ecx
        pc = 0x52460c; continue; // 524236: jmp 0x52460c
      case 0x52423b:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 52423b: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 52423d: cmp word ptr [esi + 0x3c], bp
        if (R.cLE) { pc = 0x524287; continue; } // 524241: jle 0x524287
        pc = 0x524243; continue;
      case 0x524243:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 524243: xor ebx, ebx
        pc = 0x524245; continue;
      case 0x524245:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524245: mov edx, dword ptr [esi + 0xa3]
        R.eax = (((R.m.u16(((R.ebx + R.edx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 52424b: movsx eax, word ptr [ebx + edx + 0x1a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 524250: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 524253: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 524256: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 524258: sub ecx, eax
        R.push((R.ecx >>> 0)); // 52425a: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 52425b: call 0x944e46
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524260: mov edx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 524266: add esp, 4
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 524269: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52426c: mov eax, dword ptr [esi + 0xad]
        R.sub(R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0), (R.ebp >>> 0), 32); // 524272: cmp dword ptr [eax + edi*4], ebp
        if (R.zf) { pc = 0x5245de; continue; } // 524275: je 0x5245de
        pc = 0x52427b; continue;
      case 0x52427b:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 52427b: movsx ecx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 52427f: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x68, 32)) | 0; // 524280: add ebx, 0x68
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 524283: cmp edi, ecx
        if (R.cL) { pc = 0x524245; continue; } // 524285: jl 0x524245
        pc = 0x524287; continue;
      case 0x524287:
        R.sub(R.m.u32(((R.esi + 0xa7) | 0) >>> 0), (R.ebp >>> 0), 32); // 524287: cmp dword ptr [esi + 0xa7], ebp
        if (R.zf) { pc = 0x5242b0; continue; } // 52428d: je 0x5242b0
        pc = 0x52428f; continue;
      case 0x52428f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 52428f: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 524291: cmp word ptr [esi + 0x3e], bp
        if (R.cLE) { pc = 0x5242b0; continue; } // 524295: jle 0x5242b0
        pc = 0x524297; continue;
      case 0x524297:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 524297: xor ecx, ecx
        pc = 0x524299; continue;
      case 0x524299:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 524299: mov edx, dword ptr [esi + 0xa7]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52429f: inc eax
        R.m.w8(((R.edx + R.ecx + 0x5) | 0) >>> 0, 0x0); // 5242a0: mov byte ptr [edx + ecx + 5], 0
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 5242a5: add ecx, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5242a8: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5242ac: cmp eax, edx
        if (R.cL) { pc = 0x524299; continue; } // 5242ae: jl 0x524299
        pc = 0x5242b0; continue;
      case 0x5242b0:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebp >>> 0), 32); // 5242b0: cmp dword ptr [esi + 0x45], ebp
        if (R.zf) { pc = 0x524cb4; continue; } // 5242b3: je 0x524cb4
        pc = 0x5242b9; continue;
      case 0x5242b9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5242b9: xor ecx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5242bb: or ebx, 0xffffffff
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5242be: cmp word ptr [esi + 0x3c], bp
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, 0x0); // 5242c2: mov byte ptr [esi + 0xab], 0
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, 0x0); // 5242c9: mov byte ptr [esi + 0xac], 0
        if (R.cLE) { pc = 0x52456d; continue; } // 5242d0: jle 0x52456d
        pc = 0x5242d6; continue;
      case 0x5242d6:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5242d6: xor edi, edi
        pc = 0x5242d8; continue;
      case 0x5242d8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5242d8: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5242de: xor edx, edx
        R.sub(R.m.u16(((R.edi + R.eax + 0x1a) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 5242e0: cmp word ptr [edi + eax + 0x1a], dx
        if (R.cLE) { pc = 0x52455d; continue; } // 5242e5: jle 0x52455d
        pc = 0x5242eb; continue;
      case 0x5242eb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5242eb: xor eax, eax
        pc = 0x5242ed; continue;
      case 0x5242ed:
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5242ed: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5242f3: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5242f7: mov word ptr [eax + ebp], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5242fb: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524301: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524305: mov word ptr [eax + ebp + 2], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52430a: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524310: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524314: mov word ptr [eax + ebp + 6], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524319: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52431f: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0x8) | 0) >>> 0, 0x0); // 524323: mov word ptr [eax + ebp + 8], 0
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52432a: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524330: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524334: mov word ptr [eax + ebp + 0xa], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524339: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52433f: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524343: mov word ptr [eax + ebp + 0xc], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524348: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52434e: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x32) | 0) >>> 0, 0x0); // 524352: mov byte ptr [eax + ebp + 0x32], 0
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524357: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52435d: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524361: mov word ptr [eax + ebp + 0xe], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524366: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52436c: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524370: mov word ptr [eax + ebp + 0x10], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524375: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52437b: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w16(((R.eax + R.ebp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52437f: mov word ptr [eax + ebp + 0x12], bx
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524384: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52438a: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x34) | 0) >>> 0, 0x0); // 52438e: mov byte ptr [eax + ebp + 0x34], 0
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524393: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524399: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52439d: mov byte ptr [eax + ebp + 0x14], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243a1: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243a7: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x15) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243ab: mov byte ptr [eax + ebp + 0x15], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243af: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243b5: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243b9: mov byte ptr [eax + ebp + 0x1c], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243bd: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243c3: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243c7: mov byte ptr [eax + ebp + 0x1d], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243cb: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243d1: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243d5: mov byte ptr [eax + ebp + 0x16], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243d9: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243df: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243e3: mov byte ptr [eax + ebp + 0x17], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243e7: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243ed: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243f1: mov byte ptr [eax + ebp + 0x18], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5243f5: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5243fb: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x19) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5243ff: mov byte ptr [eax + ebp + 0x19], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524403: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524409: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52440d: mov byte ptr [eax + ebp + 0x1a], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524411: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524417: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52441b: mov byte ptr [eax + ebp + 0x1b], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52441f: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524425: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524429: mov byte ptr [eax + ebp + 0x1e], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52442d: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524433: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524437: mov byte ptr [eax + ebp + 0x1f], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52443b: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524441: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x26) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524445: mov byte ptr [eax + ebp + 0x26], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524449: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52444f: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x27) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524453: mov byte ptr [eax + ebp + 0x27], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524457: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52445d: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524461: mov byte ptr [eax + ebp + 0x20], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524465: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52446b: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + 0x21) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52446f: mov byte ptr [eax + ebp + 0x21], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524473: mov ebp, dword ptr [esi + 0xad]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 524479: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 52447a: add eax, 0x35
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52447d: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524481: mov byte ptr [eax + ebp - 0x13], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524485: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 52448b: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52448f: mov byte ptr [eax + ebp - 0x12], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524493: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524499: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52449d: mov byte ptr [eax + ebp - 0x11], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244a1: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244a7: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244ab: mov byte ptr [eax + ebp - 0x10], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244af: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244b5: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244b9: mov byte ptr [eax + ebp - 0xd], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244bd: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244c3: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244c7: mov byte ptr [eax + ebp - 0xc], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244cb: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244d1: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244d5: mov byte ptr [eax + ebp - 5], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244d9: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244df: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244e3: mov byte ptr [eax + ebp - 4], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244e7: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244ed: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244f1: mov byte ptr [eax + ebp - 0xb], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5244f5: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 5244fb: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5244ff: mov byte ptr [eax + ebp - 0xa], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524503: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524509: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52450d: mov byte ptr [eax + ebp - 9], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524511: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524517: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 52451b: mov byte ptr [eax + ebp - 8], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52451f: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524525: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524529: mov byte ptr [eax + ebp - 7], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52452d: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524533: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524537: mov byte ptr [eax + ebp - 6], bl
        R.ebp = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52453b: mov ebp, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 524541: mov ebp, dword ptr [ebp + ecx*4]
        R.m.w8(((R.eax + R.ebp + -0x2) | 0) >>> 0, 0x0); // 524545: mov byte ptr [eax + ebp - 2], 0
        R.ebp = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 52454a: mov ebp, dword ptr [esi + 0xa3]
        R.ebp = (((R.m.u16(((R.edi + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 524550: movsx ebp, word ptr [edi + ebp + 0x1a]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 524555: cmp edx, ebp
        if (R.cL) { pc = 0x5242ed; continue; } // 524557: jl 0x5242ed
        pc = 0x52455d; continue;
      case 0x52455d:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 52455d: movsx edx, word ptr [esi + 0x3c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 524561: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x68, 32)) | 0; // 524562: add edi, 0x68
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 524565: cmp ecx, edx
        if (R.cL) { pc = 0x5242d8; continue; } // 524567: jl 0x5242d8
        pc = 0x52456d; continue;
      case 0x52456d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52456d: mov dx, word ptr [esi + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524571: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524577: movsx ecx, dx
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 52457a: lea edi, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 52457d: lea ecx, [ecx + edi*4]
        R.sub(R.m.u16(((R.eax + R.ecx * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 524580: cmp word ptr [eax + ecx*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x52458a; continue; } // 524587: jne 0x52458a
        pc = 0x524589; continue;
      case 0x524589:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 524589: dec edx
        pc = 0x52458a; continue;
      case 0x52458a:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52458a: movsx ecx, dx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 52458d: xor edi, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 52458f: mov dword ptr [esp + 0x28], ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 524593: dec ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 524594: test ecx, ecx
        if (R.cLE) { pc = 0x5248e3; continue; } // 524596: jle 0x5248e3
        pc = 0x52459c; continue;
      case 0x52459c:
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 52459c: lea edx, [edi + edi*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 52459f: mov dword ptr [esp + 0x14], 0
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 5245a7: lea ecx, [edi + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 5245aa: shl ecx, 3
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5245ad: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.ecx + R.eax + 0x1a) | 0) >>> 0), 0x0, 16); // 5245b1: cmp word ptr [ecx + eax + 0x1a], 0
        if (R.cLE) { pc = 0x5248d5; continue; } // 5245b7: jle 0x5248d5
        pc = 0x5245bd; continue;
      case 0x5245bd:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5245bd: xor ebp, ebp
        pc = 0x5245bf; continue;
      case 0x5245bf:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5245bf: mov ecx, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax + 0x75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5245c3: mov dx, word ptr [ecx + eax + 0x75]
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 5245c8: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5245ce: test dx, dx
        if (R.zf) { pc = 0x524648; continue; } // 5245d1: je 0x524648
        pc = 0x5245d3; continue;
      case 0x5245d3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5245d3: mov eax, dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 5245d7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5245d8: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5245da: sar eax, 1
        pc = 0x52465d; continue; // 5245dc: jmp 0x52465d
      case 0x5245de:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 5245de: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5245e5: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 5245e9: push edx
        R.push((R.eax >>> 0)); // 5245ea: push eax
        R.push((R.ebp >>> 0)); // 5245eb: push ebp
        R.push((R.ebp >>> 0)); // 5245ec: push ebp
        R.push(0x9b5944); // 5245ed: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5245f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5245f7: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 5245fa: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 524601: lea edx, [esp + 0x2c]
        R.push(0x20b); // 524605: push 0x20b
        R.push((R.ecx >>> 0)); // 52460a: push ecx
        R.push((R.edx >>> 0)); // 52460b: push edx
        pc = 0x52460c; continue;
      case 0x52460c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52460c: call 0x90d130
        R.push((R.eax >>> 0)); // 524611: push eax
        R.push(0x9870e8); // 524612: push 0x9870e8
        R.push(0xae24d0); // 524617: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52461c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 524621: push ebp
        R.push(0xae24d0); // 524622: push 0xae24d0
        R.push(0x9870e0); // 524627: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52462c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524631: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 524634: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 52463a: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 52463d: pop edi
        R.esi = (R.pop()) | 0; // 52463e: pop esi
        R.ebp = (R.pop()) | 0; // 52463f: pop ebp
        R.ebx = (R.pop()) | 0; // 524640: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 524641: add esp, 0x21c
        return R.ret(0); // 524647: ret 
      case 0x524648:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524648: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.ecx + R.eax + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 52464c: movsx edx, word ptr [ecx + eax + 0x82]
        R.push((R.edx >>> 0)); // 524654: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 524655: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52465a: add esp, 4
        pc = 0x52465d; continue;
      case 0x52465d:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52465d: mov ecx, dword ptr [esi + 0xad]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 524663: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 524667: mov dword ptr [esp + 0x24], eax
        R.edx = (R.m.u32(((R.ecx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 52466b: mov edx, dword ptr [ecx + edi*4 + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 52466f: mov dword ptr [esp + 0x20], edx
        pc = 0x524673; continue;
      case 0x524673:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524673: movsx ecx, ax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 524676: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 524679: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 52467c: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 52467e: sub edx, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 524680: mov ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 524682: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 524686: add ecx, edx
        R.sub(R.m.u16(((R.ecx + 0xa) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 524688: cmp word ptr [ecx + 0xa], bx
        if (R.zf) { pc = 0x5246c0; continue; } // 52468c: je 0x5246c0
        pc = 0x52468e; continue;
      case 0x52468e:
        R.sub(R.m.u16(((R.ecx + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 52468e: cmp word ptr [ecx + 0xc], bx
        if (R.zf) { pc = 0x52470f; continue; } // 524692: je 0x52470f
        pc = 0x524694; continue;
      case 0x524694:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524694: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52469a: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.edx + R.ecx + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 52469e: movsx edx, word ptr [edx + ecx + 0x82]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5246a6: movsx ecx, ax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5246a9: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5246aa: cmp ecx, edx
        if (!R.cL) { pc = 0x5246b1; continue; } // 5246ac: jge 0x5246b1
        pc = 0x5246ae; continue;
      case 0x5246ae:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5246ae: inc eax
        pc = 0x5246b3; continue; // 5246af: jmp 0x5246b3
      case 0x5246b1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5246b1: xor eax, eax
        pc = 0x5246b3; continue;
      case 0x5246b3:
        R.sub(R.m.u16(((R.esp + 0x24) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5246b3: cmp word ptr [esp + 0x24], ax
        if (R.zf) { pc = 0x524772; continue; } // 5246b8: je 0x524772
        pc = 0x5246be; continue;
      case 0x5246be:
        pc = 0x524673; continue; // 5246be: jmp 0x524673
      case 0x5246c0:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5246c0: movsx ecx, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5246c3: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5246c7: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5246ca: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5246cd: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5246cf: sub eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5246d1: mov cx, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5246d6: mov word ptr [edx + eax + 0xa], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5246db: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 5246e1: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0xe) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5246e5: mov word ptr [ecx + eax + 0xe], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5246ea: mov edx, dword ptr [esi + 0xad]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5246f0: mov cx, word ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 5246f5: mov eax, dword ptr [edx + edi*4]
        R.m.w16(((R.eax + R.ebp + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5246f8: mov word ptr [eax + ebp + 6], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5246fd: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 524703: mov eax, dword ptr [edx + edi*4]
        R.m.w16(((R.eax + R.ebp + 0x8) | 0) >>> 0, 0x1); // 524706: mov word ptr [eax + ebp + 8], 1
        pc = 0x52475c; continue; // 52470d: jmp 0x52475c
      case 0x52470f:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52470f: movsx ecx, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 524712: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 524716: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 524719: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 52471c: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 52471e: sub eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524720: mov cx, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 524725: mov word ptr [edx + eax + 0xc], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52472a: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 524730: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 524734: mov word ptr [ecx + eax + 0x10], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524739: mov edx, dword ptr [esi + 0xad]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52473f: mov cx, word ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 524744: mov eax, dword ptr [edx + edi*4]
        R.m.w16(((R.eax + R.ebp + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 524747: mov word ptr [eax + ebp + 6], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52474c: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 524752: mov eax, dword ptr [edx + edi*4]
        R.m.w16(((R.eax + R.ebp + 0x8) | 0) >>> 0, 0x0); // 524755: mov word ptr [eax + ebp + 8], 0
        pc = 0x52475c; continue;
      case 0x52475c:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52475c: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 524762: lea ecx, [edi + 1]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 524765: mov eax, dword ptr [edx + edi*4]
        R.m.w16(((R.eax + R.ebp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 524768: mov word ptr [eax + ebp + 0x12], cx
        pc = 0x5248b2; continue; // 52476d: jmp 0x5248b2
      case 0x524772:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 524772: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 524776: mov dword ptr [esp + 0x18], eax
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 52477a: add ecx, -2
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 52477d: cmp edi, ecx
        if (!R.cL) { pc = 0x52490b; continue; } // 52477f: jge 0x52490b
        pc = 0x524785; continue;
      case 0x524785:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524785: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52478b: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0xea) | 0) >>> 0)) << 16 >> 16)) | 0; // 52478f: movsx ecx, word ptr [edx + eax + 0xea]
        R.push((R.ecx >>> 0)); // 524797: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 524798: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52479d: movsx ecx, ax
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5247a0: mov edx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5247a6: add esp, 4
        R.ebx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5247a9: lea ebx, [ecx + ecx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5247ac: mov dword ptr [esp + 0x20], eax
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 5247b0: mov edx, dword ptr [edx + edi*4 + 8]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 5247b4: lea ebx, [ebx + ebx*8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5247b7: mov dword ptr [esp + 0x1c], edx
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 5247bb: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5247bd: sub ebx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5247bf: add ebx, edx
        R.sub(R.m.u16(((R.ebx + 0xa) | 0) >>> 0), 0xffff, 16); // 5247c1: cmp word ptr [ebx + 0xa], -1
        if (R.zf) { pc = 0x524814; continue; } // 5247c6: je 0x524814
        pc = 0x5247c8; continue;
      case 0x5247c8:
        R.sub(R.m.u16(((R.ebx + 0xc) | 0) >>> 0), 0xffff, 16); // 5247c8: cmp word ptr [ebx + 0xc], -1
        if (R.zf) { pc = 0x52485a; continue; } // 5247cd: je 0x52485a
        pc = 0x5247d3; continue;
      case 0x5247d3:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5247d3: mov edx, dword ptr [esi + 0xa3]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5247d9: mov ebx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.edx + R.ebx + 0xea) | 0) >>> 0)) << 16 >> 16)) | 0; // 5247dd: movsx edx, word ptr [edx + ebx + 0xea]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5247e5: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5247e6: cmp ecx, edx
        if (!R.cL) { pc = 0x5247ed; continue; } // 5247e8: jge 0x5247ed
        pc = 0x5247ea; continue;
      case 0x5247ea:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5247ea: inc eax
        pc = 0x5247ef; continue; // 5247eb: jmp 0x5247ef
      case 0x5247ed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5247ed: xor eax, eax
        pc = 0x5247ef; continue;
      case 0x5247ef:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 5247ef: cmp ax, word ptr [esp + 0x20]
        if (R.zf) { pc = 0x52497e; continue; } // 5247f4: je 0x52497e
        pc = 0x5247fa; continue;
      case 0x5247fa:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5247fa: movsx ecx, ax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5247fd: lea edx, [ecx + ecx*2]
        R.ebx = (((R.edx + R.edx * 8) | 0)) | 0; // 524800: lea ebx, [edx + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 524803: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 524807: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 524809: sub ebx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 52480b: add ebx, edx
        R.sub(R.m.u16(((R.ebx + 0xa) | 0) >>> 0), 0xffff, 16); // 52480d: cmp word ptr [ebx + 0xa], -1
        if (!R.zf) { pc = 0x5247c8; continue; } // 524812: jne 0x5247c8
        pc = 0x524814; continue;
      case 0x524814:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524814: movsx ebx, ax
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 524817: lea ecx, [ebx + ebx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 52481a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 52481d: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 52481f: sub ecx, ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524821: mov bx, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 524826: mov word ptr [edx + ecx + 0xa], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52482b: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 524831: mov edx, dword ptr [edx + edi*4 + 8]
        R.m.w16(((R.edx + R.ecx + 0xe) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 524835: mov word ptr [edx + ecx + 0xe], di
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52483a: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 524840: mov edx, dword ptr [ecx + edi*4]
        R.m.w16(((R.edx + R.ebp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 524843: mov word ptr [edx + ebp + 6], ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524848: mov eax, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 52484e: mov ecx, dword ptr [eax + edi*4]
        R.m.w16(((R.ecx + R.ebp + 0x8) | 0) >>> 0, 0x1); // 524851: mov word ptr [ecx + ebp + 8], 1
        pc = 0x52489e; continue; // 524858: jmp 0x52489e
      case 0x52485a:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52485a: movsx ebx, ax
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 52485d: lea ecx, [ebx + ebx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 524860: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 524863: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 524865: sub ecx, ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524867: mov bx, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52486c: mov word ptr [edx + ecx + 0xc], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524871: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 524877: mov edx, dword ptr [edx + edi*4 + 8]
        R.m.w16(((R.edx + R.ecx + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 52487b: mov word ptr [edx + ecx + 0x10], di
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524880: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 524886: mov edx, dword ptr [ecx + edi*4]
        R.m.w16(((R.edx + R.ebp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 524889: mov word ptr [edx + ebp + 6], ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52488e: mov eax, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 524894: mov ecx, dword ptr [eax + edi*4]
        R.m.w16(((R.ecx + R.ebp + 0x8) | 0) >>> 0, 0x0); // 524897: mov word ptr [ecx + ebp + 8], 0
        pc = 0x52489e; continue;
      case 0x52489e:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52489e: mov eax, dword ptr [esi + 0xad]
        R.edx = (((R.edi + 0x2) | 0)) | 0; // 5248a4: lea edx, [edi + 2]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5248a7: or ebx, 0xffffffff
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5248aa: mov ecx, dword ptr [eax + edi*4]
        R.m.w16(((R.ecx + R.ebp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5248ad: mov word ptr [ecx + ebp + 0x12], dx
        pc = 0x5248b2; continue;
      case 0x5248b2:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5248b2: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5248b8: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5248bc: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x35, 32)) | 0; // 5248c0: add ebp, 0x35
        R.edx = (((R.m.u16(((R.edx + R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5248c3: movsx edx, word ptr [edx + eax + 0x1a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5248c8: inc ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5248c9: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5248cb: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x5245bf; continue; } // 5248cf: jl 0x5245bf
        pc = 0x5248d5; continue;
      case 0x5248d5:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5248d5: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5248d9: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5248da: dec ecx
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5248db: cmp edi, ecx
        if (R.cL) { pc = 0x52459c; continue; } // 5248dd: jl 0x52459c
        pc = 0x5248e3; continue;
      case 0x5248e3:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5248e3: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), 0x0, 16); // 5248e9: cmp word ptr [eax + 0x1a], 0
        if (!R.zf) { pc = 0x5249f2; continue; } // 5248ee: jne 0x5249f2
        pc = 0x5248f4; continue;
      case 0x5248f4:
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, 0x1); // 5248f4: mov byte ptr [esi + 0xb1], 1
        R.edi = (R.pop()) | 0; // 5248fb: pop edi
        R.esi = (R.pop()) | 0; // 5248fc: pop esi
        R.ebp = (R.pop()) | 0; // 5248fd: pop ebp
        R.eax = (0x1) | 0; // 5248fe: mov eax, 1
        R.ebx = (R.pop()) | 0; // 524903: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 524904: add esp, 0x21c
        return R.ret(0); // 52490a: ret 
      case 0x52490b:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 52490b: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 524912: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 524916: push edx
        R.push((R.eax >>> 0)); // 524917: push eax
        R.push(0x0); // 524918: push 0
        R.push(0x0); // 52491a: push 0
        R.push(0x9b5944); // 52491c: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524921: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524926: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 524929: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 524930: lea edx, [esp + 0x2c]
        R.push(0x294); // 524934: push 0x294
        R.push((R.ecx >>> 0)); // 524939: push ecx
        R.push((R.edx >>> 0)); // 52493a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52493b: call 0x90d130
        R.push((R.eax >>> 0)); // 524940: push eax
        R.push(0x9870e8); // 524941: push 0x9870e8
        R.push(0xae24d0); // 524946: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52494b: call 0x944c9f
        R.push(0x0); // 524950: push 0
        R.push(0xae24d0); // 524952: push 0xae24d0
        R.push(0x9870e0); // 524957: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52495c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524961: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 524964: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52496e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 524973: call 0x5a8f60
        R.push((R.ebx >>> 0)); // 524978: push ebx
        throw new Error('C++-undtagelse (0x945934)'); // 524979: call 0x945934
        pc = 0x52497e; continue;
      case 0x52497e:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 52497e: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 524985: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 524989: push eax
        R.push((R.ecx >>> 0)); // 52498a: push ecx
        R.push(0x0); // 52498b: push 0
        R.push(0x0); // 52498d: push 0
        R.push(0x9b5944); // 52498f: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524994: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524999: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 52499c: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5249a3: lea eax, [esp + 0x2c]
        R.push(0x2bf); // 5249a7: push 0x2bf
        R.push((R.edx >>> 0)); // 5249ac: push edx
        R.push((R.eax >>> 0)); // 5249ad: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5249ae: call 0x90d130
        R.push((R.eax >>> 0)); // 5249b3: push eax
        R.push(0x9870e8); // 5249b4: push 0x9870e8
        R.push(0xae24d0); // 5249b9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5249be: call 0x944c9f
        R.push(0x0); // 5249c3: push 0
        R.push(0xae24d0); // 5249c5: push 0xae24d0
        R.push(0x9870e0); // 5249ca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5249cf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5249d4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5249d7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5249e1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5249e6: call 0x5a8f60
        R.push(0xffffffff); // 5249eb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5249ed: call 0x945934
        pc = 0x5249f2; continue;
      case 0x5249f2:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5249f2: mov ecx, dword ptr [esp + 0x28]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5249f6: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5249f8: cmp ecx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5249fa: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x524b9c; continue; } // 5249fe: jle 0x524b9c
        pc = 0x524a04; continue;
      case 0x524a04:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 524a04: mov dword ptr [esp + 0x10], ebp
        pc = 0x524a08; continue;
      case 0x524a08:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524a08: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 524a0c: mov dword ptr [esp + 0x14], 0
        R.sub(R.m.u16(((R.ecx + R.eax + 0x1c) | 0) >>> 0), 0x0, 16); // 524a14: cmp word ptr [ecx + eax + 0x1c], 0
        if (R.cLE) { pc = 0x524b80; continue; } // 524a1a: jle 0x524b80
        pc = 0x524a20; continue;
      case 0x524a20:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 524a20: mov eax, dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 524a24: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 524a25: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 524a27: sar eax, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 524a29: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 524a2d: mov dword ptr [esp + 0x24], eax
        pc = 0x524a31; continue;
      case 0x524a31:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524a31: movsx edx, ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524a34: mov eax, dword ptr [esi + 0xad]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 524a3a: lea ecx, [edx + edx*2]
        R.eax = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 524a3d: mov eax, dword ptr [eax + ebp*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 524a40: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 524a43: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 524a45: sub ecx, edx
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 524a47: lea edi, [eax + ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524a4a: mov ax, word ptr [eax + ecx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 524a4e: cmp ax, bx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 524a51: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x524a61; continue; } // 524a55: jne 0x524a61
        pc = 0x524a57; continue;
      case 0x524a57:
        R.sub(R.m.u16(((R.edi + 0xa) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 524a57: cmp word ptr [edi + 0xa], bx
        if (R.zf) { pc = 0x524afd; continue; } // 524a5b: je 0x524afd
        pc = 0x524a61; continue;
      case 0x524a61:
        R.sub(R.m.u16(((R.edi + 0x2) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 524a61: cmp word ptr [edi + 2], bx
        if (!R.zf) { pc = 0x524a71; continue; } // 524a65: jne 0x524a71
        pc = 0x524a67; continue;
      case 0x524a67:
        R.sub(R.m.u16(((R.edi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 524a67: cmp word ptr [edi + 0xc], bx
        if (R.zf) { pc = 0x524b2f; continue; } // 524a6b: je 0x524b2f
        pc = 0x524a71; continue;
      case 0x524a71:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 524a71: cmp dword ptr [esi + 0x24], ebx
        if (R.zf) { pc = 0x524acc; continue; } // 524a74: je 0x524acc
        pc = 0x524a76; continue;
      case 0x524a76:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 524a76: cmp word ptr [esp + 0x20], bx
        if (R.zf) { pc = 0x524acc; continue; } // 524a7b: je 0x524acc
        pc = 0x524a7d; continue;
      case 0x524a7d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524a7d: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 524a81: cmp ax, bx
        if (R.zf) { pc = 0x524acc; continue; } // 524a84: je 0x524acc
        pc = 0x524a86; continue;
      case 0x524a86:
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 524a86: mov ebp, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524a8c: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 524a8f: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + R.eax * 2) | 0) >>> 0)) | 0; // 524a92: mov eax, dword ptr [ebp + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 524a96: test eax, eax
        if (R.zf) { pc = 0x524ac8; continue; } // 524a98: je 0x524ac8
        pc = 0x524a9a; continue;
      case 0x524a9a:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 524a9a: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 524a9d: test eax, eax
        if (R.zf) { pc = 0x524ac8; continue; } // 524a9f: je 0x524ac8
        pc = 0x524aa1; continue;
      case 0x524aa1:
        R.ebp = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 524aa1: mov ebp, dword ptr [esi + 0x24]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 524aa4: cmp dword ptr [eax], ebp
        if (!R.zf) { pc = 0x524ac8; continue; } // 524aa6: jne 0x524ac8
        pc = 0x524aa8; continue;
      case 0x524aa8:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524aa8: mov ax, word ptr [edi + 2]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 524aac: mov ebp, dword ptr [esp + 0x1c]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 524ab0: mov word ptr [edi], ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524ab3: mov eax, dword ptr [esi + 0xad]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524ab9: mov di, word ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 524abe: mov eax, dword ptr [eax + ebp*4]
        R.m.w16(((R.eax + R.ecx + 0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 524ac1: mov word ptr [eax + ecx + 2], di
        pc = 0x524acc; continue; // 524ac6: jmp 0x524acc
      case 0x524ac8:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 524ac8: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x524acc; continue;
      case 0x524acc:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524acc: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524ad2: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.eax + R.ecx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 524ad6: movsx ecx, word ptr [eax + ecx + 0x1a]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 524adb: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 524adc: cmp edx, ecx
        if (!R.cL) { pc = 0x524ae7; continue; } // 524ade: jge 0x524ae7
        pc = 0x524ae0; continue;
      case 0x524ae0:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 524ae0: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 524ae4: inc eax
        pc = 0x524ae9; continue; // 524ae5: jmp 0x524ae9
      case 0x524ae7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 524ae7: xor eax, eax
        pc = 0x524ae9; continue;
      case 0x524ae9:
        R.sub(R.m.u16(((R.esp + 0x24) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 524ae9: cmp word ptr [esp + 0x24], ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 524aee: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x524c05; continue; } // 524af2: je 0x524c05
        pc = 0x524af8; continue;
      case 0x524af8:
        pc = 0x524a31; continue; // 524af8: jmp 0x524a31
      case 0x524afd:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524afd: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524b03: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524b07: mov edi, dword ptr [esi + 0xad]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524b0d: mov dx, word ptr [eax + edx + 0x1e]
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 524b12: movsx eax, word ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 524b17: add dx, word ptr [esp + 0x14]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 524b1c: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 524b1f: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 524b22: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 524b24: sub ecx, eax
        R.eax = (R.m.u32(((R.edi + R.ebp * 4) | 0) >>> 0)) | 0; // 524b26: mov eax, dword ptr [edi + ebp*4]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 524b29: mov word ptr [eax + ecx], dx
        pc = 0x524b60; continue; // 524b2d: jmp 0x524b60
      case 0x524b2f:
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 524b2f: movsx eax, word ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524b34: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524b3a: mov edx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 524b3e: mov edi, dword ptr [esi + 0xad]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524b44: mov dx, word ptr [edx + ecx + 0x1e]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 524b49: lea ecx, [eax + eax*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 524b4c: add dx, word ptr [esp + 0x14]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 524b51: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 524b54: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 524b56: sub ecx, eax
        R.eax = (R.m.u32(((R.edi + R.ebp * 4) | 0) >>> 0)) | 0; // 524b58: mov eax, dword ptr [edi + ebp*4]
        R.m.w16(((R.eax + R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 524b5b: mov word ptr [eax + ecx + 2], dx
        pc = 0x524b60; continue;
      case 0x524b60:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524b60: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524b66: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 524b6a: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.m.u16(((R.edx + R.eax + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 524b6e: movsx edx, word ptr [edx + eax + 0x1c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 524b73: inc ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 524b74: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 524b76: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x524a20; continue; } // 524b7a: jl 0x524a20
        pc = 0x524b80; continue;
      case 0x524b80:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 524b80: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 524b84: mov ecx, dword ptr [esp + 0x28]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 524b88: inc ebp
        R.edx = (R.add((R.edx >>> 0), 0x68, 32)) | 0; // 524b89: add edx, 0x68
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 524b8c: cmp ebp, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 524b8e: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 524b92: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x524a08; continue; } // 524b96: jl 0x524a08
        pc = 0x524b9c; continue;
      case 0x524b9c:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 524b9c: mov di, word ptr [esi + 0x3c]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 524ba0: test di, di
        if (R.cLE) { pc = 0x524c75; continue; } // 524ba3: jle 0x524c75
        pc = 0x524ba9; continue;
      case 0x524ba9:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524ba9: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524baf: movsx eax, di
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 524bb2: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 524bb5: lea eax, [eax + edx*4]
        R.sub(R.m.u16(((R.ecx + R.eax * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 524bb8: cmp word ptr [ecx + eax*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x524c75; continue; } // 524bbf: jne 0x524c75
        pc = 0x524bc5; continue;
      case 0x524bc5:
        R.edi = (R.add((R.edi >>> 0), 0xfffffffd, 32)) | 0; // 524bc5: add edi, -3
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 524bc8: mov dl, 5
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524bca: movsx edi, di
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 524bcd: test edi, edi
        if (R.cL) { pc = 0x524cb4; continue; } // 524bcf: jl 0x524cb4
        pc = 0x524bd5; continue;
      case 0x524bd5:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 524bd5: lea eax, [edi + edi*2]
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 524bd8: lea eax, [edi + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 524bdb: shl eax, 3
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 524bde: inc edi
        pc = 0x524bdf; continue;
      case 0x524bdf:
        R.m.w8(((R.eax + R.ecx + 0x5b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 524bdf: mov byte ptr [eax + ecx + 0x5b], dl
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524be3: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 524be9: mov bl, byte ptr [eax + ecx + 0x1a]
        R.eax = (R.sub((R.eax >>> 0), 0x68, 32)) | 0; // 524bed: sub eax, 0x68
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 524bf0: add dl, bl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 524bf2: dec edi
        if (!R.zf) { pc = 0x524bdf; continue; } // 524bf3: jne 0x524bdf
        pc = 0x524bf5; continue;
      case 0x524bf5:
        R.edi = (R.pop()) | 0; // 524bf5: pop edi
        R.esi = (R.pop()) | 0; // 524bf6: pop esi
        R.ebp = (R.pop()) | 0; // 524bf7: pop ebp
        R.eax = (0x1) | 0; // 524bf8: mov eax, 1
        R.ebx = (R.pop()) | 0; // 524bfd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 524bfe: add esp, 0x21c
        return R.ret(0); // 524c04: ret 
      case 0x524c05:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 524c05: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 524c0c: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 524c10: push eax
        R.push((R.ecx >>> 0)); // 524c11: push ecx
        R.push(0x0); // 524c12: push 0
        R.push(0x0); // 524c14: push 0
        R.push(0x9b5944); // 524c16: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524c1b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524c20: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 524c23: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 524c2a: lea eax, [esp + 0x2c]
        R.push(0x310); // 524c2e: push 0x310
        R.push((R.edx >>> 0)); // 524c33: push edx
        R.push((R.eax >>> 0)); // 524c34: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 524c35: call 0x90d130
        R.push((R.eax >>> 0)); // 524c3a: push eax
        R.push(0x9870e8); // 524c3b: push 0x9870e8
        R.push(0xae24d0); // 524c40: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 524c45: call 0x944c9f
        R.push(0x0); // 524c4a: push 0
        R.push(0xae24d0); // 524c4c: push 0xae24d0
        R.push(0x9870e0); // 524c51: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 524c56: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524c5b: add esp, 0x24
        R.eax = ((R.ebx >>> 0)) | 0; // 524c5e: mov eax, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 524c60: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 524c6a: pop edi
        R.esi = (R.pop()) | 0; // 524c6b: pop esi
        R.ebp = (R.pop()) | 0; // 524c6c: pop ebp
        R.ebx = (R.pop()) | 0; // 524c6d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 524c6e: add esp, 0x21c
        return R.ret(0); // 524c74: ret 
      case 0x524c75:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524c75: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524c7b: movsx eax, di
        R.edi = (R.add((R.edi >>> 0), 0xfffffffe, 32)) | 0; // 524c7e: add edi, -2
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 524c81: lea edx, [eax + eax*2]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 524c84: movsx edi, di
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 524c87: lea eax, [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + -0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 524c8a: mov al, byte ptr [ecx + eax*8 - 0x50]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 524c8e: inc al
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 524c90: test edi, edi
        if (R.cL) { pc = 0x524cb4; continue; } // 524c92: jl 0x524cb4
        pc = 0x524c94; continue;
      case 0x524c94:
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 524c94: lea edx, [edi + edi*2]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 524c97: lea edx, [edi + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 524c9a: shl edx, 3
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 524c9d: inc edi
        pc = 0x524c9e; continue;
      case 0x524c9e:
        R.m.w8(((R.edx + R.ecx + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 524c9e: mov byte ptr [edx + ecx + 0x5b], al
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 524ca2: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 524ca8: mov bl, byte ptr [edx + ecx + 0x1a]
        R.edx = (R.sub((R.edx >>> 0), 0x68, 32)) | 0; // 524cac: sub edx, 0x68
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 524caf: add al, bl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 524cb1: dec edi
        if (!R.zf) { pc = 0x524c9e; continue; } // 524cb2: jne 0x524c9e
        pc = 0x524cb4; continue;
      case 0x524cb4:
        R.edi = (R.pop()) | 0; // 524cb4: pop edi
        R.esi = (R.pop()) | 0; // 524cb5: pop esi
        R.ebp = (R.pop()) | 0; // 524cb6: pop ebp
        R.eax = (0x1) | 0; // 524cb7: mov eax, 1
        R.ebx = (R.pop()) | 0; // 524cbc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 524cbd: add esp, 0x21c
        return R.ret(0); // 524cc3: ret 
      default: throw new Error(`f_5241e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
