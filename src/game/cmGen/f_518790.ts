// 0x518790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_518790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x518790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x518790:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 518790: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 518796: push ebx
        R.push((R.ebp >>> 0)); // 518797: push ebp
        R.push((R.esi >>> 0)); // 518798: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 518799: mov esi, ecx
        R.push((R.edi >>> 0)); // 51879b: push edi
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51879c: movsx eax, word ptr [esi + 0x3c]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5187a0: shl eax, 2
        R.push((R.eax >>> 0)); // 5187a3: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5187a4: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5187a9: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5187ab: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5187ae: cmp eax, ebp
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.eax >>> 0)); // 5187b0: mov dword ptr [esi + 0xad], eax
        if (!R.zf) { pc = 0x518857; continue; } // 5187b6: jne 0x518857
        pc = 0x5187bc; continue;
      case 0x5187bc:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5187bc: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5187c0: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 5187c7: push ecx
        R.push((R.edx >>> 0)); // 5187c8: push edx
        R.push((R.ebp >>> 0)); // 5187c9: push ebp
        R.push((R.ebp >>> 0)); // 5187ca: push ebp
        R.push(0x9b55ac); // 5187cb: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5187d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5187d5: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5187d8: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5187dc: lea ecx, [esp + 0x128]
        R.push(0x9b5600); // 5187e3: push 0x9b5600
        R.push(0x8b); // 5187e8: push 0x8b
        R.push((R.eax >>> 0)); // 5187ed: push eax
        R.push((R.ecx >>> 0)); // 5187ee: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5187ef: call 0x90d130
        R.push((R.eax >>> 0)); // 5187f4: push eax
        R.push(0x9a8120); // 5187f5: push 0x9a8120
        R.push(0xae24d0); // 5187fa: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 5187ff: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 518804: add esp, 0x1c
        R.push(0x9a8108); // 518807: push 0x9a8108
        R.push(0xae28bc); // 51880c: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 518811: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 518816: add esp, 8
        R.push(0xae24d0); // 518819: push 0xae24d0
        R.push(0x9a7ff8); // 51881e: push 0x9a7ff8
        R.push(0xae26c4); // 518823: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 518828: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 51882d: push ebp
        R.push(0xae26c4); // 51882e: push 0xae26c4
        R.push(0xae28bc); // 518833: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 518838: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 51883d: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 518840: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 518846: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51884b: call 0x5a8f60
        R.push(0xffffffff); // 518850: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 518852: call 0x945934
        pc = 0x518857; continue;
      case 0x518857:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 518857: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 518859: cmp word ptr [esi + 0x3c], bp
        if (R.cLE) { pc = 0x5188b0; continue; } // 51885d: jle 0x5188b0
        pc = 0x51885f; continue;
      case 0x51885f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51885f: xor ebx, ebx
        pc = 0x518861; continue;
      case 0x518861:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518861: mov edx, dword ptr [esi + 0xa3]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 518867: mov ax, word ptr [edx + ebx + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 51886c: cmp ax, 1
        if (R.cL) { pc = 0x518bf5; continue; } // 518870: jl 0x518bf5
        pc = 0x518876; continue;
      case 0x518876:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518876: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 518879: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51887c: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51887f: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 518881: sub ecx, eax
        R.push((R.ecx >>> 0)); // 518883: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 518884: call 0x944e46
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518889: mov edx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51888f: add esp, 4
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 518892: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518895: mov eax, dword ptr [esi + 0xad]
        R.sub(R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0), (R.ebp >>> 0), 32); // 51889b: cmp dword ptr [eax + edi*4], ebp
        if (R.zf) { pc = 0x518c5f; continue; } // 51889e: je 0x518c5f
        pc = 0x5188a4; continue;
      case 0x5188a4:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5188a4: movsx ecx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5188a8: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x68, 32)) | 0; // 5188a9: add ebx, 0x68
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5188ac: cmp edi, ecx
        if (R.cL) { pc = 0x518861; continue; } // 5188ae: jl 0x518861
        pc = 0x5188b0; continue;
      case 0x5188b0:
        R.sub(R.m.u32(((R.esi + 0xa7) | 0) >>> 0), (R.ebp >>> 0), 32); // 5188b0: cmp dword ptr [esi + 0xa7], ebp
        if (R.zf) { pc = 0x5188d9; continue; } // 5188b6: je 0x5188d9
        pc = 0x5188b8; continue;
      case 0x5188b8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5188b8: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5188ba: cmp word ptr [esi + 0x3e], bp
        if (R.cLE) { pc = 0x5188d9; continue; } // 5188be: jle 0x5188d9
        pc = 0x5188c0; continue;
      case 0x5188c0:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5188c0: xor ecx, ecx
        pc = 0x5188c2; continue;
      case 0x5188c2:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5188c2: mov edx, dword ptr [esi + 0xa7]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5188c8: inc eax
        R.m.w8(((R.ecx + R.edx + 0x5) | 0) >>> 0, 0x0); // 5188c9: mov byte ptr [ecx + edx + 5], 0
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 5188ce: add ecx, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5188d1: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5188d5: cmp eax, edx
        if (R.cL) { pc = 0x5188c2; continue; } // 5188d7: jl 0x5188c2
        pc = 0x5188d9; continue;
      case 0x5188d9:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5188d9: mov eax, dword ptr [esi + 0x45]
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, 0x0); // 5188dc: mov byte ptr [esi + 0xab], 0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5188e3: cmp eax, ebp
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, 0x0); // 5188e5: mov byte ptr [esi + 0xac], 0
        if (R.zf) { pc = 0x519678; continue; } // 5188ec: je 0x519678
        pc = 0x5188f2; continue;
      case 0x5188f2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5188f2: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 5188f4: or edx, 0xffffffff
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5188f7: cmp word ptr [esi + 0x3c], bp
        if (R.cLE) { pc = 0x518b8c; continue; } // 5188fb: jle 0x518b8c
        pc = 0x518901; continue;
      case 0x518901:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 518901: xor edi, edi
        pc = 0x518903; continue;
      case 0x518903:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518903: mov eax, dword ptr [esi + 0xa3]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 518909: xor ebp, ebp
        R.sub(R.m.u16(((R.eax + R.edi + 0x1a) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 51890b: cmp word ptr [eax + edi + 0x1a], bp
        if (R.cLE) { pc = 0x518b7c; continue; } // 518910: jle 0x518b7c
        pc = 0x518916; continue;
      case 0x518916:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 518916: xor eax, eax
        pc = 0x518918; continue;
      case 0x518918:
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518918: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 51891e: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 518921: mov word ptr [ebx + eax], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518925: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 51892b: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51892e: mov word ptr [ebx + eax + 2], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518933: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518939: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51893c: mov word ptr [ebx + eax + 6], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518941: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518947: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0x8) | 0) >>> 0, 0x0); // 51894a: mov word ptr [ebx + eax + 8], 0
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518951: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518957: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51895a: mov word ptr [ebx + eax + 0xa], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51895f: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518965: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 518968: mov word ptr [ebx + eax + 0xc], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51896d: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518973: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x32) | 0) >>> 0, 0x0); // 518976: mov byte ptr [ebx + eax + 0x32], 0
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51897b: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518981: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 518984: mov word ptr [ebx + eax + 0xe], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518989: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 51898f: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 518992: mov word ptr [ebx + eax + 0x10], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518997: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 51899d: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w16(((R.ebx + R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5189a0: mov word ptr [ebx + eax + 0x12], dx
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189a5: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189ab: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x34) | 0) >>> 0, 0x0); // 5189ae: mov byte ptr [ebx + eax + 0x34], 0
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189b3: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189b9: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x14) | 0) >>> 0, 0xff); // 5189bc: mov byte ptr [ebx + eax + 0x14], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189c1: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189c7: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x15) | 0) >>> 0, 0xff); // 5189ca: mov byte ptr [ebx + eax + 0x15], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189cf: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189d5: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1c) | 0) >>> 0, 0xff); // 5189d8: mov byte ptr [ebx + eax + 0x1c], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189dd: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189e3: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1d) | 0) >>> 0, 0xff); // 5189e6: mov byte ptr [ebx + eax + 0x1d], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189eb: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189f1: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x16) | 0) >>> 0, 0xff); // 5189f4: mov byte ptr [ebx + eax + 0x16], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5189f9: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 5189ff: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x17) | 0) >>> 0, 0xff); // 518a02: mov byte ptr [ebx + eax + 0x17], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a07: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a0d: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x18) | 0) >>> 0, 0xff); // 518a10: mov byte ptr [ebx + eax + 0x18], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a15: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a1b: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x19) | 0) >>> 0, 0xff); // 518a1e: mov byte ptr [ebx + eax + 0x19], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a23: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a29: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1a) | 0) >>> 0, 0xff); // 518a2c: mov byte ptr [ebx + eax + 0x1a], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a31: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a37: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1b) | 0) >>> 0, 0xff); // 518a3a: mov byte ptr [ebx + eax + 0x1b], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a3f: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a45: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1e) | 0) >>> 0, 0xff); // 518a48: mov byte ptr [ebx + eax + 0x1e], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a4d: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a53: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x1f) | 0) >>> 0, 0xff); // 518a56: mov byte ptr [ebx + eax + 0x1f], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a5b: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a61: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x26) | 0) >>> 0, 0xff); // 518a64: mov byte ptr [ebx + eax + 0x26], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a69: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a6f: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x27) | 0) >>> 0, 0xff); // 518a72: mov byte ptr [ebx + eax + 0x27], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a77: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a7d: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x20) | 0) >>> 0, 0xff); // 518a80: mov byte ptr [ebx + eax + 0x20], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a85: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a8b: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + 0x21) | 0) >>> 0, 0xff); // 518a8e: mov byte ptr [ebx + eax + 0x21], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518a93: mov ebx, dword ptr [esi + 0xad]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 518a99: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 518a9a: add eax, 0x35
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518a9d: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x13) | 0) >>> 0, 0xff); // 518aa0: mov byte ptr [ebx + eax - 0x13], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518aa5: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518aab: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x12) | 0) >>> 0, 0xff); // 518aae: mov byte ptr [ebx + eax - 0x12], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518ab3: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518ab9: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x11) | 0) >>> 0, 0xff); // 518abc: mov byte ptr [ebx + eax - 0x11], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518ac1: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518ac7: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x10) | 0) >>> 0, 0xff); // 518aca: mov byte ptr [ebx + eax - 0x10], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518acf: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518ad5: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0xd) | 0) >>> 0, 0xff); // 518ad8: mov byte ptr [ebx + eax - 0xd], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518add: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518ae3: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0xc) | 0) >>> 0, 0xff); // 518ae6: mov byte ptr [ebx + eax - 0xc], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518aeb: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518af1: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x5) | 0) >>> 0, 0xff); // 518af4: mov byte ptr [ebx + eax - 5], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518af9: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518aff: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x4) | 0) >>> 0, 0xff); // 518b02: mov byte ptr [ebx + eax - 4], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b07: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b0d: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0xb) | 0) >>> 0, 0xff); // 518b10: mov byte ptr [ebx + eax - 0xb], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b15: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b1b: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0xa) | 0) >>> 0, 0xff); // 518b1e: mov byte ptr [ebx + eax - 0xa], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b23: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b29: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x9) | 0) >>> 0, 0xff); // 518b2c: mov byte ptr [ebx + eax - 9], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b31: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b37: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x8) | 0) >>> 0, 0xff); // 518b3a: mov byte ptr [ebx + eax - 8], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b3f: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b45: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x7) | 0) >>> 0, 0xff); // 518b48: mov byte ptr [ebx + eax - 7], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b4d: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b53: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x6) | 0) >>> 0, 0xff); // 518b56: mov byte ptr [ebx + eax - 6], 0xff
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518b5b: mov ebx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 518b61: mov ebx, dword ptr [ebx + ecx*4]
        R.m.w8(((R.ebx + R.eax + -0x2) | 0) >>> 0, 0x0); // 518b64: mov byte ptr [ebx + eax - 2], 0
        R.ebx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518b69: mov ebx, dword ptr [esi + 0xa3]
        R.ebx = (((R.m.u16(((R.ebx + R.edi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 518b6f: movsx ebx, word ptr [ebx + edi + 0x1a]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 518b74: cmp ebp, ebx
        if (R.cL) { pc = 0x518918; continue; } // 518b76: jl 0x518918
        pc = 0x518b7c; continue;
      case 0x518b7c:
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 518b7c: movsx eax, word ptr [esi + 0x3c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 518b80: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x68, 32)) | 0; // 518b81: add edi, 0x68
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 518b84: cmp ecx, eax
        if (R.cL) { pc = 0x518903; continue; } // 518b86: jl 0x518903
        pc = 0x518b8c; continue;
      case 0x518b8c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 518b8c: mov cx, word ptr [esi + 0x3c]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518b90: movsx eax, cx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 518b93: lea edi, [eax + eax*2]
        R.eax = (((R.eax + R.edi * 4) | 0)) | 0; // 518b96: lea eax, [eax + edi*4]
        R.edi = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518b99: mov edi, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.edi + R.eax * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 518b9f: cmp word ptr [edi + eax*8 - 0x61], 0x8c
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 518ba6: lea eax, [ecx - 1]
        if (R.zf) { pc = 0x518bad; continue; } // 518ba9: je 0x518bad
        pc = 0x518bab; continue;
      case 0x518bab:
        R.eax = ((R.ecx >>> 0)) | 0; // 518bab: mov eax, ecx
        pc = 0x518bad; continue;
      case 0x518bad:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518bad: movsx ecx, ax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 518bb0: xor edi, edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 518bb2: mov dword ptr [esp + 0x24], ecx
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 518bb6: lea eax, [ecx - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 518bb9: test eax, eax
        if (R.cLE) { pc = 0x51913d; continue; } // 518bbb: jle 0x51913d
        pc = 0x518bc1; continue;
      case 0x518bc1:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518bc1: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 518bc7: lea ecx, [edi + edi*2]
        R.ebp = (((R.edi + R.ecx * 4) | 0)) | 0; // 518bca: lea ebp, [edi + ecx*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x3, 32)) | 0; // 518bcd: shl ebp, 3
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 518bd0: mov dword ptr [esp + 0x10], ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 518bd4: mov ax, word ptr [edx + ebp + 0x1a]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 518bd9: test ax, ax
        if (R.zf) { pc = 0x518cfa; continue; } // 518bdc: je 0x518cfa
        pc = 0x518be2; continue;
      case 0x518be2:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518be2: movsx eax, ax
        R.push((R.eax >>> 0)); // 518be5: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 518be6: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 518beb: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 518bee: mov ebx, eax
        pc = 0x518cfc; continue; // 518bf0: jmp 0x518cfc
      case 0x518bf5:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 518bf5: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 518bfc: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 518c00: push edx
        R.push((R.eax >>> 0)); // 518c01: push eax
        R.push((R.ebp >>> 0)); // 518c02: push ebp
        R.push((R.ebp >>> 0)); // 518c03: push ebp
        R.push(0x9b55ac); // 518c04: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 518c09: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 518c0e: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 518c11: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 518c18: lea edx, [esp + 0x28]
        R.push(0x95); // 518c1c: push 0x95
        R.push((R.ecx >>> 0)); // 518c21: push ecx
        R.push((R.edx >>> 0)); // 518c22: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 518c23: call 0x90d130
        R.push((R.eax >>> 0)); // 518c28: push eax
        R.push(0x9870e8); // 518c29: push 0x9870e8
        R.push(0xae24d0); // 518c2e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 518c33: call 0x944c9f
        R.push((R.ebp >>> 0)); // 518c38: push ebp
        R.push(0xae24d0); // 518c39: push 0xae24d0
        R.push(0x9870e0); // 518c3e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 518c43: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 518c48: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 518c4b: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 518c51: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 518c54: pop edi
        R.esi = (R.pop()) | 0; // 518c55: pop esi
        R.ebp = (R.pop()) | 0; // 518c56: pop ebp
        R.ebx = (R.pop()) | 0; // 518c57: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 518c58: add esp, 0x218
        return R.ret(0); // 518c5e: ret 
      case 0x518c5f:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 518c5f: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 518c66: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 518c6a: push eax
        R.push((R.ecx >>> 0)); // 518c6b: push ecx
        R.push((R.ebp >>> 0)); // 518c6c: push ebp
        R.push((R.ebp >>> 0)); // 518c6d: push ebp
        R.push(0x9b55ac); // 518c6e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 518c73: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 518c78: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 518c7b: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 518c82: lea eax, [esp + 0x28]
        R.push(0x9b55d8); // 518c86: push 0x9b55d8
        R.push(0x9e); // 518c8b: push 0x9e
        R.push((R.edx >>> 0)); // 518c90: push edx
        R.push((R.eax >>> 0)); // 518c91: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 518c92: call 0x90d130
        R.push((R.eax >>> 0)); // 518c97: push eax
        R.push(0x9a8120); // 518c98: push 0x9a8120
        R.push(0xae24d0); // 518c9d: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 518ca2: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 518ca7: add esp, 0x1c
        R.push(0x9a8108); // 518caa: push 0x9a8108
        R.push(0xae28bc); // 518caf: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 518cb4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 518cb9: add esp, 8
        R.push(0xae24d0); // 518cbc: push 0xae24d0
        R.push(0x9a7ff8); // 518cc1: push 0x9a7ff8
        R.push(0xae26c4); // 518cc6: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 518ccb: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 518cd0: push ebp
        R.push(0xae26c4); // 518cd1: push 0xae26c4
        R.push(0xae28bc); // 518cd6: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 518cdb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 518ce0: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 518ce3: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 518ce9: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 518cee: call 0x5a8f60
        R.push(0xffffffff); // 518cf3: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 518cf5: call 0x945934
        pc = 0x518cfa; continue;
      case 0x518cfa:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 518cfa: xor ebx, ebx
        pc = 0x518cfc; continue;
      case 0x518cfc:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518cfc: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 518d02: xor eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 518d04: mov dword ptr [esp + 0x20], ebx
        R.sub(R.m.u16(((R.ecx + R.ebp + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 518d08: cmp word ptr [ecx + ebp + 0x1a], ax
        if (R.cLE) { pc = 0x518d22; continue; } // 518d0d: jle 0x518d22
        pc = 0x518d0f; continue;
      case 0x518d0f:
        R.m.w8(((R.ebx + R.eax) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 518d0f: mov byte ptr [ebx + eax], al
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518d12: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 518d18: inc eax
        R.ecx = (((R.m.u16(((R.edx + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 518d19: movsx ecx, word ptr [edx + ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 518d1e: cmp eax, ecx
        if (R.cL) { pc = 0x518d0f; continue; } // 518d20: jl 0x518d0f
        pc = 0x518d22; continue;
      case 0x518d22:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518d22: mov edx, dword ptr [esi + 0xa3]
        R.eax = (((R.m.u16(((R.edx + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 518d28: movsx eax, word ptr [edx + ebp + 0x1a]
        R.ecx = (((R.edx + R.ebp) | 0)) | 0; // 518d2d: lea ecx, [edx + ebp]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 518d30: mov dword ptr [esp + 0x14], eax
        R.edx = R.eax < 0 ? -1 : 0; // 518d34: cdq 
        R.ecx = (((R.m.u16(((R.ecx + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 518d35: movsx ecx, word ptr [ecx + 0x82]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 518d3c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 518d3e: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 518d40: cmp ecx, eax
        if (!R.cL) { pc = 0x518da3; continue; } // 518d42: jge 0x518da3
        pc = 0x518d44; continue;
      case 0x518d44:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 518d44: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 518d48: mov dword ptr [esp + 0x18], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 518d50: test eax, eax
        if (R.cLE) { pc = 0x518da3; continue; } // 518d52: jle 0x518da3
        pc = 0x518d54; continue;
      case 0x518d54:
        R.push((R.eax >>> 0)); // 518d54: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 518d55: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518d5a: mov edx, dword ptr [esi + 0xa3]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 518d60: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.m.u16(((R.edx + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 518d64: movsx eax, word ptr [edx + ebp + 0x1a]
        R.push((R.eax >>> 0)); // 518d69: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 518d6a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 518d6f: mov ecx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 518d73: add esp, 8
        R.edx = (((R.m.u8(((R.ecx + R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 518d76: movsx edx, byte ptr [ecx + ebx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 518d7a: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 518d7e: mov dl, byte ptr [eax + ebx]
        R.m.w8(((R.ecx + R.ebx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 518d81: mov byte ptr [ecx + ebx], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 518d84: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 518d88: mov byte ptr [eax + ebx], cl
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518d8b: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 518d91: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.m.u16(((R.edx + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 518d95: movsx eax, word ptr [edx + ebp + 0x1a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 518d9a: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 518d9b: cmp ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 518d9d: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x518d54; continue; } // 518da1: jl 0x518d54
        pc = 0x518da3; continue;
      case 0x518da3:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518da3: mov eax, dword ptr [esi + 0xa3]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 518da9: mov dword ptr [esp + 0x14], 0
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 518db1: add eax, ebp
        R.sub(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), 0x0, 16); // 518db3: cmp word ptr [eax + 0x1a], 0
        if (R.cLE) { pc = 0x51911b; continue; } // 518db8: jle 0x51911b
        pc = 0x518dbe; continue;
      case 0x518dbe:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 518dbe: mov dx, word ptr [eax + 0x75]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 518dc2: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 518dc6: and edx, 0x200
        R.ebp = (((R.m.u8(((R.ecx + R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 518dcc: movsx ebp, byte ptr [ecx + ebx]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 518dd0: test dx, dx
        if (R.zf) { pc = 0x518e29; continue; } // 518dd3: je 0x518e29
        pc = 0x518dd5; continue;
      case 0x518dd5:
        R.eax = ((R.ebp >>> 0)) | 0; // 518dd5: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 518dd7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 518dd8: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 518dda: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 518ddc: sar ebx, 1
        pc = 0x518dde; continue;
      case 0x518dde:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 518dde: mov dword ptr [esp + 0x1c], ebx
        pc = 0x518de2; continue;
      case 0x518de2:
        R.push(0x2); // 518de2: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 518de4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 518de9: add esp, 4
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518dec: mov edx, dword ptr [esi + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 518df2: test eax, eax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518df4: movsx eax, bx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 518df7: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 518dfa: lea ecx, [ecx + ecx*8]
        if (R.zf) { pc = 0x518ea8; continue; } // 518dfd: je 0x518ea8
        pc = 0x518e03; continue;
      case 0x518e03:
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518e03: mov edx, dword ptr [edx + edi*4 + 4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 518e07: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 518e09: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 518e0b: add ecx, edx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 518e0d: or edx, 0xffffffff
        R.sub(R.m.u16(((R.ecx + 0xa) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 518e10: cmp word ptr [ecx + 0xa], dx
        if (R.zf) { pc = 0x518f47; continue; } // 518e14: je 0x518f47
        pc = 0x518e1a; continue;
      case 0x518e1a:
        R.sub(R.m.u16(((R.ecx + 0xc) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 518e1a: cmp word ptr [ecx + 0xc], dx
        if (R.zf) { pc = 0x518ef1; continue; } // 518e1e: je 0x518ef1
        pc = 0x518e24; continue;
      case 0x518e24:
        pc = 0x518ec5; continue; // 518e24: jmp 0x518ec5
      case 0x518e29:
        R.eax = (((R.m.u16(((R.eax + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 518e29: movsx eax, word ptr [eax + 0x82]
        R.push((R.eax >>> 0)); // 518e30: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 518e31: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518e36: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 518e3c: mov edx, dword ptr [esp + 0x14]
        R.ebx = ((R.eax >>> 0)) | 0; // 518e40: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 518e42: add esp, 4
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 518e45: lea eax, [edx + ecx]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 518e48: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 518e4c: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 518e50: mov ax, word ptr [eax + 0x75]
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 518e54: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 518e59: test ax, ax
        if (R.zf) { pc = 0x518de2; continue; } // 518e5c: je 0x518de2
        pc = 0x518e5e; continue;
      case 0x518e5e:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518e5e: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518e64: mov edx, dword ptr [ecx + edi*4 + 4]
        pc = 0x518e68; continue;
      case 0x518e68:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518e68: movsx eax, bx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 518e6b: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 518e6e: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 518e71: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 518e73: sub ecx, eax
        R.sub(R.m.u16(((R.ecx + R.edx + 0xa) | 0) >>> 0), 0xffff, 16); // 518e75: cmp word ptr [ecx + edx + 0xa], -1
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 518e7b: lea eax, [ecx + edx]
        if (!R.zf) { pc = 0x518e8b; continue; } // 518e7e: jne 0x518e8b
        pc = 0x518e80; continue;
      case 0x518e80:
        R.sub(R.m.u16(((R.eax + 0xc) | 0) >>> 0), 0xffff, 16); // 518e80: cmp word ptr [eax + 0xc], -1
        if (R.zf) { pc = 0x518dde; continue; } // 518e85: je 0x518dde
        pc = 0x518e8b; continue;
      case 0x518e8b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 518e8b: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 518e8f: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x82) | 0) >>> 0), 16); // 518e90: cmp bx, word ptr [eax + 0x82]
        if (R.cL) { pc = 0x518e9b; continue; } // 518e97: jl 0x518e9b
        pc = 0x518e99; continue;
      case 0x518e99:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 518e99: xor ebx, ebx
        pc = 0x518e9b; continue;
      case 0x518e9b:
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 518e9b: cmp bx, word ptr [esp + 0x1c]
        if (R.zf) { pc = 0x518de2; continue; } // 518ea0: je 0x518de2
        pc = 0x518ea6; continue;
      case 0x518ea6:
        pc = 0x518e68; continue; // 518ea6: jmp 0x518e68
      case 0x518ea8:
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518ea8: mov edx, dword ptr [edx + edi*4 + 4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 518eac: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 518eae: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 518eb0: add ecx, edx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 518eb2: or edx, 0xffffffff
        R.sub(R.m.u16(((R.ecx + 0xc) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 518eb5: cmp word ptr [ecx + 0xc], dx
        if (R.zf) { pc = 0x518ef1; continue; } // 518eb9: je 0x518ef1
        pc = 0x518ebb; continue;
      case 0x518ebb:
        R.sub(R.m.u16(((R.ecx + 0xa) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 518ebb: cmp word ptr [ecx + 0xa], dx
        if (R.zf) { pc = 0x518f47; continue; } // 518ebf: je 0x518f47
        pc = 0x518ec5; continue;
      case 0x518ec5:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518ec5: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 518ecb: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.edx + R.ecx + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 518ecf: movsx ecx, word ptr [edx + ecx + 0x82]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 518ed7: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 518ed8: cmp eax, ecx
        if (!R.cL) { pc = 0x518edf; continue; } // 518eda: jge 0x518edf
        pc = 0x518edc; continue;
      case 0x518edc:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 518edc: inc ebx
        pc = 0x518ee1; continue; // 518edd: jmp 0x518ee1
      case 0x518edf:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 518edf: xor ebx, ebx
        pc = 0x518ee1; continue;
      case 0x518ee1:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 518ee1: cmp word ptr [esp + 0x1c], bx
        if (R.zf) { pc = 0x518fb1; continue; } // 518ee6: je 0x518fb1
        pc = 0x518eec; continue;
      case 0x518eec:
        pc = 0x518de2; continue; // 518eec: jmp 0x518de2
      case 0x518ef1:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518ef1: movsx ecx, bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518ef4: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 518efa: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 518efd: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 518f00: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 518f02: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518f04: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0xc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 518f08: mov word ptr [ecx + eax + 0xc], bp
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f0d: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518f13: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 518f17: mov word ptr [ecx + eax + 0x10], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f1c: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 518f22: lea eax, [ebp + ebp*2]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 518f26: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 518f29: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 518f2c: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 518f2e: sub eax, ebp
        R.m.w16(((R.ecx + R.eax + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 518f30: mov word ptr [ecx + eax + 6], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f35: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 518f3b: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x8) | 0) >>> 0, 0x0); // 518f3e: mov word ptr [ecx + eax + 8], 0
        pc = 0x518f9b; continue; // 518f45: jmp 0x518f9b
      case 0x518f47:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518f47: movsx ecx, bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f4a: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 518f50: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 518f53: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 518f56: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 518f58: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518f5a: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 518f5e: mov word ptr [ecx + eax + 0xa], bp
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f63: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0)) | 0; // 518f69: mov ecx, dword ptr [edx + edi*4 + 4]
        R.m.w16(((R.ecx + R.eax + 0xe) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 518f6d: mov word ptr [ecx + eax + 0xe], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f72: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 518f78: lea eax, [ebp + ebp*2]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 518f7c: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 518f7f: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 518f82: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 518f84: sub eax, ebp
        R.m.w16(((R.ecx + R.eax + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 518f86: mov word ptr [ecx + eax + 6], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f8b: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 518f91: mov ecx, dword ptr [edx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x8) | 0) >>> 0, 0x1); // 518f94: mov word ptr [ecx + eax + 8], 1
        pc = 0x518f9b; continue;
      case 0x518f9b:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518f9b: mov ecx, dword ptr [esi + 0xad]
        R.edx = (((R.edi + 0x1) | 0)) | 0; // 518fa1: lea edx, [edi + 1]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 518fa4: mov ecx, dword ptr [ecx + edi*4]
        R.m.w16(((R.ecx + R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 518fa7: mov word ptr [ecx + eax + 0x12], dx
        pc = 0x5190f6; continue; // 518fac: jmp 0x5190f6
      case 0x518fb1:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 518fb1: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.add((R.edx >>> 0), 0xfffffffe, 32)) | 0; // 518fb5: add edx, -2
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 518fb8: cmp edi, edx
        if (!R.cL) { pc = 0x519165; continue; } // 518fba: jge 0x519165
        pc = 0x518fc0; continue;
      case 0x518fc0:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 518fc0: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 518fc6: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.ecx + R.eax + 0xea) | 0) >>> 0)) << 16 >> 16)) | 0; // 518fca: movsx edx, word ptr [ecx + eax + 0xea]
        R.push((R.edx >>> 0)); // 518fd2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 518fd3: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 518fd8: movsx ecx, ax
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 518fdb: mov edx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 518fe1: add esp, 4
        R.ebx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 518fe4: lea ebx, [ecx + ecx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 518fe7: mov dword ptr [esp + 0x18], eax
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 518feb: mov edx, dword ptr [edx + edi*4 + 8]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 518fef: lea ebx, [ebx + ebx*8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 518ff2: mov dword ptr [esp + 0x1c], edx
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 518ff6: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 518ff8: sub ebx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 518ffa: add ebx, edx
        R.sub(R.m.u16(((R.ebx + 0xa) | 0) >>> 0), 0xffff, 16); // 518ffc: cmp word ptr [ebx + 0xa], -1
        if (R.zf) { pc = 0x51904f; continue; } // 519001: je 0x51904f
        pc = 0x519003; continue;
      case 0x519003:
        R.sub(R.m.u16(((R.ebx + 0xc) | 0) >>> 0), 0xffff, 16); // 519003: cmp word ptr [ebx + 0xc], -1
        if (R.zf) { pc = 0x51909b; continue; } // 519008: je 0x51909b
        pc = 0x51900e; continue;
      case 0x51900e:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51900e: mov edx, dword ptr [esi + 0xa3]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 519014: mov ebx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.ebx + R.edx + 0xea) | 0) >>> 0)) << 16 >> 16)) | 0; // 519018: movsx edx, word ptr [ebx + edx + 0xea]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 519020: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 519021: cmp ecx, edx
        if (!R.cL) { pc = 0x519028; continue; } // 519023: jge 0x519028
        pc = 0x519025; continue;
      case 0x519025:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 519025: inc eax
        pc = 0x51902a; continue; // 519026: jmp 0x51902a
      case 0x519028:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519028: xor eax, eax
        pc = 0x51902a; continue;
      case 0x51902a:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 51902a: cmp ax, word ptr [esp + 0x18]
        if (R.zf) { pc = 0x5191d9; continue; } // 51902f: je 0x5191d9
        pc = 0x519035; continue;
      case 0x519035:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519035: movsx ecx, ax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 519038: lea edx, [ecx + ecx*2]
        R.ebx = (((R.edx + R.edx * 8) | 0)) | 0; // 51903b: lea ebx, [edx + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51903e: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 519042: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 519044: sub ebx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 519046: add ebx, edx
        R.sub(R.m.u16(((R.ebx + 0xa) | 0) >>> 0), 0xffff, 16); // 519048: cmp word ptr [ebx + 0xa], -1
        if (!R.zf) { pc = 0x519003; continue; } // 51904d: jne 0x519003
        pc = 0x51904f; continue;
      case 0x51904f:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51904f: movsx ebx, ax
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 519052: lea ecx, [ebx + ebx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 519055: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 519058: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 51905a: sub ecx, ebx
        R.m.w16(((R.edx + R.ecx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51905c: mov word ptr [edx + ecx + 0xa], bp
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519061: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 519067: mov edx, dword ptr [edx + edi*4 + 8]
        R.m.w16(((R.edx + R.ecx + 0xe) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 51906b: mov word ptr [edx + ecx + 0xe], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519070: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 519076: lea ecx, [ebp + ebp*2]
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51907a: mov edx, dword ptr [edx + edi*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51907d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 519080: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 519082: sub ecx, ebp
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 519084: mov word ptr [edx + ecx + 6], ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519089: mov eax, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51908f: mov edx, dword ptr [eax + edi*4]
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x1); // 519092: mov word ptr [edx + ecx + 8], 1
        pc = 0x5190e5; continue; // 519099: jmp 0x5190e5
      case 0x51909b:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51909b: movsx ebx, ax
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 51909e: lea ecx, [ebx + ebx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5190a1: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5190a4: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5190a6: sub ecx, ebx
        R.m.w16(((R.edx + R.ecx + 0xc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5190a8: mov word ptr [edx + ecx + 0xc], bp
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5190ad: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.edi * 4 + 0x8) | 0) >>> 0)) | 0; // 5190b3: mov edx, dword ptr [edx + edi*4 + 8]
        R.m.w16(((R.edx + R.ecx + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5190b7: mov word ptr [edx + ecx + 0x10], di
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5190bc: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5190c2: lea ecx, [ebp + ebp*2]
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 5190c6: mov edx, dword ptr [edx + edi*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5190c9: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5190cc: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5190ce: sub ecx, ebp
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5190d0: mov word ptr [edx + ecx + 6], ax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5190d5: mov eax, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5190db: mov edx, dword ptr [eax + edi*4]
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x0); // 5190de: mov word ptr [edx + ecx + 8], 0
        pc = 0x5190e5; continue;
      case 0x5190e5:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5190e5: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.edi + 0x2) | 0)) | 0; // 5190eb: lea eax, [edi + 2]
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 5190ee: mov edx, dword ptr [edx + edi*4]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5190f1: mov word ptr [edx + ecx + 0x12], ax
        pc = 0x5190f6; continue;
      case 0x5190f6:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5190f6: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5190fc: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 519100: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 519104: add eax, edx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 519106: mov ebx, dword ptr [esp + 0x20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 51910a: inc ecx
        R.edx = (((R.m.u16(((R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51910b: movsx edx, word ptr [eax + 0x1a]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 51910f: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 519111: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x518dbe; continue; } // 519115: jl 0x518dbe
        pc = 0x51911b; continue;
      case 0x51911b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 51911b: test ebx, ebx
        if (R.zf) { pc = 0x519128; continue; } // 51911d: je 0x519128
        pc = 0x51911f; continue;
      case 0x51911f:
        R.push((R.ebx >>> 0)); // 51911f: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 519120: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 519125: add esp, 4
        pc = 0x519128; continue;
      case 0x519128:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 519128: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51912c: inc edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51912d: dec eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 51912e: cmp edi, eax
        if (R.cL) { pc = 0x518bc1; continue; } // 519130: jl 0x518bc1
        pc = 0x519136; continue;
      case 0x519136:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 519136: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 51913a: or edx, 0xffffffff
        pc = 0x51913d; continue;
      case 0x51913d:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51913d: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), 0x0, 16); // 519143: cmp word ptr [eax + 0x1a], 0
        if (!R.zf) { pc = 0x51924d; continue; } // 519148: jne 0x51924d
        pc = 0x51914e; continue;
      case 0x51914e:
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, 0x1); // 51914e: mov byte ptr [esi + 0xb1], 1
        R.edi = (R.pop()) | 0; // 519155: pop edi
        R.esi = (R.pop()) | 0; // 519156: pop esi
        R.ebp = (R.pop()) | 0; // 519157: pop ebp
        R.eax = (0x1) | 0; // 519158: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51915d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 51915e: add esp, 0x218
        return R.ret(0); // 519164: ret 
      case 0x519165:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 519165: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 51916c: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 519170: push ecx
        R.push((R.edx >>> 0)); // 519171: push edx
        R.push(0x0); // 519172: push 0
        R.push(0x0); // 519174: push 0
        R.push(0x9b55ac); // 519176: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51917b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 519180: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 519183: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 51918a: lea ecx, [esp + 0x28]
        R.push(0x175); // 51918e: push 0x175
        R.push((R.eax >>> 0)); // 519193: push eax
        R.push((R.ecx >>> 0)); // 519194: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 519195: call 0x90d130
        R.push((R.eax >>> 0)); // 51919a: push eax
        R.push(0x9870e8); // 51919b: push 0x9870e8
        R.push(0xae24d0); // 5191a0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5191a5: call 0x944c9f
        R.push(0x0); // 5191aa: push 0
        R.push(0xae24d0); // 5191ac: push 0xae24d0
        R.push(0x9870e0); // 5191b1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5191b6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5191bb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5191be: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5191c8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5191cd: call 0x5a8f60
        R.push(0xffffffff); // 5191d2: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5191d4: call 0x945934
        pc = 0x5191d9; continue;
      case 0x5191d9:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5191d9: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5191e0: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5191e4: push edx
        R.push((R.eax >>> 0)); // 5191e5: push eax
        R.push(0x0); // 5191e6: push 0
        R.push(0x0); // 5191e8: push 0
        R.push(0x9b55ac); // 5191ea: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5191ef: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5191f4: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5191f7: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5191fe: lea edx, [esp + 0x28]
        R.push(0x1a0); // 519202: push 0x1a0
        R.push((R.ecx >>> 0)); // 519207: push ecx
        R.push((R.edx >>> 0)); // 519208: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 519209: call 0x90d130
        R.push((R.eax >>> 0)); // 51920e: push eax
        R.push(0x9870e8); // 51920f: push 0x9870e8
        R.push(0xae24d0); // 519214: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 519219: call 0x944c9f
        R.push(0x0); // 51921e: push 0
        R.push(0xae24d0); // 519220: push 0xae24d0
        R.push(0x9870e0); // 519225: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51922a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51922f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 519232: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51923c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 519241: call 0x5a8f60
        R.push(0xffffffff); // 519246: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 519248: call 0x945934
        pc = 0x51924d; continue;
      case 0x51924d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51924d: xor ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 51924f: mov dword ptr [esp + 0x1c], edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 519253: test ecx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 519255: mov dword ptr [esp + 0x20], ebx
        if (R.cLE) { pc = 0x51952d; continue; } // 519259: jle 0x51952d
        pc = 0x51925f; continue;
      case 0x51925f:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 51925f: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 519261: mov dword ptr [esp + 0x14], ebp
        pc = 0x519265; continue;
      case 0x519265:
        R.sub(R.m.u16(((R.eax + R.ebp + 0x1c) | 0) >>> 0), 0x0, 16); // 519265: cmp word ptr [eax + ebp + 0x1c], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 51926b: mov dword ptr [esp + 0x18], 0
        if (R.cLE) { pc = 0x519515; continue; } // 519273: jle 0x519515
        pc = 0x519279; continue;
      case 0x519279:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519279: mov cx, word ptr [eax + ebp + 0xd]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x200, 32)) | 0; // 51927e: and ecx, 0x200
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 519284: test cx, cx
        if (R.zf) { pc = 0x519298; continue; } // 519287: je 0x519298
        pc = 0x519289; continue;
      case 0x519289:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 519289: xor edi, edi
        R.sub(R.m.u16(((R.eax + R.ebp + 0x1a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 51928b: cmp word ptr [eax + ebp + 0x1a], di
        if (R.cLE) { pc = 0x519596; continue; } // 519290: jle 0x519596
        pc = 0x519296; continue;
      case 0x519296:
        pc = 0x519302; continue; // 519296: jmp 0x519302
      case 0x519298:
        R.edx = (((R.m.u16(((R.eax + R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 519298: movsx edx, word ptr [eax + ebp + 0x1a]
        R.push((R.edx >>> 0)); // 51929d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51929e: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 5192a3: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5192a5: mov eax, dword ptr [esi + 0xa3]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5192ab: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5192ae: mov dword ptr [esp + 0x1c], edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5192b2: mov cx, word ptr [eax + ebp + 0xd]
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 5192b7: lea edx, [eax + ebp]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x400, 32)) | 0; // 5192ba: and ecx, 0x400
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5192c0: test cx, cx
        if (R.zf) { pc = 0x519302; continue; } // 5192c3: je 0x519302
        pc = 0x5192c5; continue;
      case 0x5192c5:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5192c5: mov eax, dword ptr [esi + 0xad]
        R.ebp = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 5192cb: mov ebp, dword ptr [eax + ebx*4]
        pc = 0x5192ce; continue;
      case 0x5192ce:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5192ce: movsx eax, di
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5192d1: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5192d4: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5192d7: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5192d9: sub ecx, eax
        R.sub(R.m.u16(((R.ecx + R.ebp) | 0) >>> 0), 0xffff, 16); // 5192db: cmp word ptr [ecx + ebp], -1
        R.eax = (((R.ecx + R.ebp) | 0)) | 0; // 5192e0: lea eax, [ecx + ebp]
        if (!R.zf) { pc = 0x5192ec; continue; } // 5192e3: jne 0x5192ec
        pc = 0x5192e5; continue;
      case 0x5192e5:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0xffff, 16); // 5192e5: cmp word ptr [eax + 2], -1
        if (R.zf) { pc = 0x5192fe; continue; } // 5192ea: je 0x5192fe
        pc = 0x5192ec; continue;
      case 0x5192ec:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5192ec: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.edx + 0x1a) | 0) >>> 0), 16); // 5192ed: cmp di, word ptr [edx + 0x1a]
        if (R.cL) { pc = 0x5192f5; continue; } // 5192f1: jl 0x5192f5
        pc = 0x5192f3; continue;
      case 0x5192f3:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5192f3: xor edi, edi
        pc = 0x5192f5; continue;
      case 0x5192f5:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 5192f5: cmp di, word ptr [esp + 0x1c]
        if (R.zf) { pc = 0x519302; continue; } // 5192fa: je 0x519302
        pc = 0x5192fc; continue;
      case 0x5192fc:
        pc = 0x5192ce; continue; // 5192fc: jmp 0x5192ce
      case 0x5192fe:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5192fe: mov dword ptr [esp + 0x1c], edi
        pc = 0x519302; continue;
      case 0x519302:
        R.push(0x2); // 519302: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 519304: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519309: movsx ecx, di
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51930c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51930f: test eax, eax
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 519311: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 519314: lea eax, [eax + eax*8]
        if (R.zf) { pc = 0x519353; continue; } // 519317: je 0x519353
        pc = 0x519319; continue;
      case 0x519319:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519319: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51931f: shl eax, 1
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 519321: mov edx, dword ptr [edx + ebx*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 519324: sub eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 519326: add edx, eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519328: mov bp, word ptr [edx]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 51932b: cmp bp, -1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 51932f: mov dword ptr [esp + 0x10], ebp
        if (!R.zf) { pc = 0x51933f; continue; } // 519333: jne 0x51933f
        pc = 0x519335; continue;
      case 0x519335:
        R.sub(R.m.u16(((R.edx + 0xa) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 519335: cmp word ptr [edx + 0xa], bp
        if (R.zf) { pc = 0x519412; continue; } // 519339: je 0x519412
        pc = 0x51933f; continue;
      case 0x51933f:
        R.sub(R.m.u16(((R.edx + 0x2) | 0) >>> 0), 0xffff, 16); // 51933f: cmp word ptr [edx + 2], -1
        if (!R.zf) { pc = 0x51938b; continue; } // 519344: jne 0x51938b
        pc = 0x519346; continue;
      case 0x519346:
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0xffff, 16); // 519346: cmp word ptr [edx + 0xc], -1
        if (R.zf) { pc = 0x51944b; continue; } // 51934b: je 0x51944b
        pc = 0x519351; continue;
      case 0x519351:
        pc = 0x51938b; continue; // 519351: jmp 0x51938b
      case 0x519353:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519353: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 519359: shl eax, 1
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 51935b: mov edx, dword ptr [edx + ebx*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51935e: sub eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 519360: add edx, eax
        R.sub(R.m.u16(((R.edx + 0x2) | 0) >>> 0), 0xffff, 16); // 519362: cmp word ptr [edx + 2], -1
        if (!R.zf) { pc = 0x519374; continue; } // 519367: jne 0x519374
        pc = 0x519369; continue;
      case 0x519369:
        R.sub(R.m.u16(((R.edx + 0xc) | 0) >>> 0), 0xffff, 16); // 519369: cmp word ptr [edx + 0xc], -1
        if (R.zf) { pc = 0x519486; continue; } // 51936e: je 0x519486
        pc = 0x519374; continue;
      case 0x519374:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519374: mov bp, word ptr [edx]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 519377: cmp bp, -1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 51937b: mov dword ptr [esp + 0x10], ebp
        if (!R.zf) { pc = 0x51938b; continue; } // 51937f: jne 0x51938b
        pc = 0x519381; continue;
      case 0x519381:
        R.sub(R.m.u16(((R.edx + 0xa) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 519381: cmp word ptr [edx + 0xa], bp
        if (R.zf) { pc = 0x5194c1; continue; } // 519385: je 0x5194c1
        pc = 0x51938b; continue;
      case 0x51938b:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), 0xffffffff, 32); // 51938b: cmp dword ptr [esi + 0x24], -1
        if (R.zf) { pc = 0x5193e9; continue; } // 51938f: je 0x5193e9
        pc = 0x519391; continue;
      case 0x519391:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xffff, 16); // 519391: cmp word ptr [esp + 0x10], -1
        if (R.zf) { pc = 0x5193e9; continue; } // 519397: je 0x5193e9
        pc = 0x519399; continue;
      case 0x519399:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519399: mov bp, word ptr [edx + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 51939d: cmp bp, -1
        if (R.zf) { pc = 0x5193e9; continue; } // 5193a1: je 0x5193e9
        pc = 0x5193a3; continue;
      case 0x5193a3:
        R.ebx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5193a3: movsx ebx, bp
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5193a6: mov ebp, dword ptr [esi + 0xa7]
        R.ebx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 5193ac: lea ebx, [ebx + ebx*2]
        R.ebx = (R.m.u32(((R.ebp + R.ebx * 2) | 0) >>> 0)) | 0; // 5193af: mov ebx, dword ptr [ebp + ebx*2]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5193b3: test ebx, ebx
        if (R.zf) { pc = 0x5193e5; continue; } // 5193b5: je 0x5193e5
        pc = 0x5193b7; continue;
      case 0x5193b7:
        R.ebx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 5193b7: mov ebx, dword ptr [ebx + 0x69]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5193ba: test ebx, ebx
        if (R.zf) { pc = 0x5193e5; continue; } // 5193bc: je 0x5193e5
        pc = 0x5193be; continue;
      case 0x5193be:
        R.ebp = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 5193be: mov ebp, dword ptr [esi + 0x24]
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.ebp >>> 0), 32); // 5193c1: cmp dword ptr [ebx], ebp
        if (!R.zf) { pc = 0x5193e5; continue; } // 5193c3: jne 0x5193e5
        pc = 0x5193c5; continue;
      case 0x5193c5:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5193c5: mov bx, word ptr [edx + 2]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5193c9: mov bp, word ptr [esp + 0x10]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5193ce: mov word ptr [edx], bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5193d1: mov edx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5193d7: mov ebx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 5193db: mov edx, dword ptr [edx + ebx*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5193de: mov word ptr [edx + eax + 2], bp
        pc = 0x5193e9; continue; // 5193e3: jmp 0x5193e9
      case 0x5193e5:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5193e5: mov ebx, dword ptr [esp + 0x20]
        pc = 0x5193e9; continue;
      case 0x5193e9:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5193e9: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5193ef: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.m.u16(((R.eax + R.edx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5193f3: movsx eax, word ptr [eax + edx + 0x1a]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5193f8: dec eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5193f9: cmp ecx, eax
        if (!R.cL) { pc = 0x519400; continue; } // 5193fb: jge 0x519400
        pc = 0x5193fd; continue;
      case 0x5193fd:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5193fd: inc edi
        pc = 0x519402; continue; // 5193fe: jmp 0x519402
      case 0x519400:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 519400: xor edi, edi
        pc = 0x519402; continue;
      case 0x519402:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 519402: cmp word ptr [esp + 0x1c], di
        if (R.zf) { pc = 0x5195c8; continue; } // 519407: je 0x5195c8
        pc = 0x51940d; continue;
      case 0x51940d:
        pc = 0x519302; continue; // 51940d: jmp 0x519302
      case 0x519412:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 519412: mov ecx, dword ptr [esi + 0xa3]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 519418: mov ebp, dword ptr [esp + 0x14]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51941c: movsx eax, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51941f: mov dx, word ptr [ecx + ebp + 0x1e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 519424: add dx, word ptr [esp + 0x18]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 519429: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51942c: lea ecx, [ecx + ecx*8]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51942f: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 519434: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51943a: shl ecx, 1
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 51943c: mov edx, dword ptr [edx + ebx*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51943f: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519441: mov ax, word ptr [esp + 0x10]
        pc = 0x5194f5; continue; // 519446: jmp 0x5194f5
      case 0x51944b:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51944b: mov ecx, dword ptr [esi + 0xa3]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 519451: mov ebp, dword ptr [esp + 0x14]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519455: movsx eax, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519458: mov dx, word ptr [ecx + ebp + 0x1e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51945d: add dx, word ptr [esp + 0x18]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 519462: lea ecx, [eax + eax*2]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 519465: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51946a: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 519470: lea ecx, [ecx + ecx*8]
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 519473: mov edx, dword ptr [edx + ebx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 519476: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 519478: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51947a: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.edx + R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51947f: mov word ptr [edx + ecx + 2], ax
        pc = 0x5194f9; continue; // 519484: jmp 0x5194f9
      case 0x519486:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 519486: mov ecx, dword ptr [esi + 0xa3]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51948c: mov ebp, dword ptr [esp + 0x14]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519490: movsx eax, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519493: mov dx, word ptr [ecx + ebp + 0x1e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 519498: add dx, word ptr [esp + 0x18]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51949d: lea ecx, [eax + eax*2]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5194a0: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5194a5: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5194ab: lea ecx, [ecx + ecx*8]
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 5194ae: mov edx, dword ptr [edx + ebx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5194b1: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5194b3: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5194b5: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.edx + R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5194ba: mov word ptr [edx + ecx + 2], ax
        pc = 0x5194f9; continue; // 5194bf: jmp 0x5194f9
      case 0x5194c1:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5194c1: mov ecx, dword ptr [esi + 0xa3]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5194c7: mov ebp, dword ptr [esp + 0x14]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5194cb: movsx eax, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5194ce: mov dx, word ptr [ecx + ebp + 0x1e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5194d3: add dx, word ptr [esp + 0x18]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5194d8: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5194db: lea ecx, [ecx + ecx*8]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5194de: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5194e3: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5194e9: shl ecx, 1
        R.edx = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 5194eb: mov edx, dword ptr [edx + ebx*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5194ee: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5194f0: mov ax, word ptr [esp + 0x10]
        pc = 0x5194f5; continue;
      case 0x5194f5:
        R.m.w16(((R.edx + R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5194f5: mov word ptr [edx + ecx], ax
        pc = 0x5194f9; continue;
      case 0x5194f9:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5194f9: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5194ff: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 519503: inc ecx
        R.edx = (((R.m.u16(((R.eax + R.ebp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 519504: movsx edx, word ptr [eax + ebp + 0x1c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 519509: cmp ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 51950b: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x519279; continue; } // 51950f: jl 0x519279
        pc = 0x519515; continue;
      case 0x519515:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 519515: mov ecx, dword ptr [esp + 0x24]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 519519: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x68, 32)) | 0; // 51951a: add ebp, 0x68
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 51951d: cmp ebx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 51951f: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 519523: mov dword ptr [esp + 0x14], ebp
        if (R.cL) { pc = 0x519265; continue; } // 519527: jl 0x519265
        pc = 0x51952d; continue;
      case 0x51952d:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51952d: mov di, word ptr [esi + 0x3c]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 519531: test di, di
        if (R.cLE) { pc = 0x519639; continue; } // 519534: jle 0x519639
        pc = 0x51953a; continue;
      case 0x51953a:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51953a: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519540: movsx eax, di
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 519543: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 519546: lea eax, [eax + edx*4]
        R.sub(R.m.u16(((R.ecx + R.eax * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 519549: cmp word ptr [ecx + eax*8 - 0x61], 0x8c
        if (!R.zf) { pc = 0x519639; continue; } // 519550: jne 0x519639
        pc = 0x519556; continue;
      case 0x519556:
        R.edi = (R.add((R.edi >>> 0), 0xfffffffd, 32)) | 0; // 519556: add edi, -3
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 519559: mov dl, 5
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51955b: movsx edi, di
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 51955e: test edi, edi
        if (R.cL) { pc = 0x519678; continue; } // 519560: jl 0x519678
        pc = 0x519566; continue;
      case 0x519566:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 519566: lea eax, [edi + edi*2]
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 519569: lea eax, [edi + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 51956c: shl eax, 3
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51956f: inc edi
        pc = 0x519570; continue;
      case 0x519570:
        R.m.w8(((R.ecx + R.eax + 0x5b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 519570: mov byte ptr [ecx + eax + 0x5b], dl
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 519574: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51957a: mov bl, byte ptr [ecx + eax + 0x1a]
        R.eax = (R.sub((R.eax >>> 0), 0x68, 32)) | 0; // 51957e: sub eax, 0x68
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 519581: add dl, bl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 519583: dec edi
        if (!R.zf) { pc = 0x519570; continue; } // 519584: jne 0x519570
        pc = 0x519586; continue;
      case 0x519586:
        R.edi = (R.pop()) | 0; // 519586: pop edi
        R.esi = (R.pop()) | 0; // 519587: pop esi
        R.ebp = (R.pop()) | 0; // 519588: pop ebp
        R.eax = (0x1) | 0; // 519589: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51958e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 51958f: add esp, 0x218
        return R.ret(0); // 519595: ret 
      case 0x519596:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 519596: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 51959d: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5195a1: push eax
        R.push((R.ecx >>> 0)); // 5195a2: push ecx
        R.push(0x0); // 5195a3: push 0
        R.push(0x0); // 5195a5: push 0
        R.push(0x9b55ac); // 5195a7: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5195ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5195b1: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5195b4: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5195bb: lea eax, [esp + 0x28]
        R.push(0x1c2); // 5195bf: push 0x1c2
        R.push((R.edx >>> 0)); // 5195c4: push edx
        R.push((R.eax >>> 0)); // 5195c5: push eax
        pc = 0x5195f8; continue; // 5195c6: jmp 0x5195f8
      case 0x5195c8:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5195c8: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5195cf: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5195d3: push ecx
        R.push((R.edx >>> 0)); // 5195d4: push edx
        R.push(0x0); // 5195d5: push 0
        R.push(0x0); // 5195d7: push 0
        R.push(0x9b55ac); // 5195d9: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5195de: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5195e3: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5195e6: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5195ed: lea ecx, [esp + 0x28]
        R.push(0x222); // 5195f1: push 0x222
        R.push((R.eax >>> 0)); // 5195f6: push eax
        R.push((R.ecx >>> 0)); // 5195f7: push ecx
        pc = 0x5195f8; continue;
      case 0x5195f8:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5195f8: call 0x90d130
        R.push((R.eax >>> 0)); // 5195fd: push eax
        R.push(0x9870e8); // 5195fe: push 0x9870e8
        R.push(0xae24d0); // 519603: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 519608: call 0x944c9f
        R.push(0x0); // 51960d: push 0
        R.push(0xae24d0); // 51960f: push 0xae24d0
        R.push(0x9870e0); // 519614: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 519619: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51961e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 519621: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 51962b: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 51962e: pop edi
        R.esi = (R.pop()) | 0; // 51962f: pop esi
        R.ebp = (R.pop()) | 0; // 519630: pop ebp
        R.ebx = (R.pop()) | 0; // 519631: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 519632: add esp, 0x218
        return R.ret(0); // 519638: ret 
      case 0x519639:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 519639: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51963f: movsx eax, di
        R.edi = (R.add((R.edi >>> 0), 0xfffffffe, 32)) | 0; // 519642: add edi, -2
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 519645: lea edx, [eax + eax*2]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519648: movsx edi, di
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 51964b: lea eax, [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + -0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51964e: mov al, byte ptr [ecx + eax*8 - 0x50]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 519652: inc al
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 519654: test edi, edi
        if (R.cL) { pc = 0x519678; continue; } // 519656: jl 0x519678
        pc = 0x519658; continue;
      case 0x519658:
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 519658: lea edx, [edi + edi*2]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 51965b: lea edx, [edi + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 51965e: shl edx, 3
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 519661: inc edi
        pc = 0x519662; continue;
      case 0x519662:
        R.m.w8(((R.ecx + R.edx + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 519662: mov byte ptr [ecx + edx + 0x5b], al
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 519666: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51966c: mov bl, byte ptr [ecx + edx + 0x1a]
        R.edx = (R.sub((R.edx >>> 0), 0x68, 32)) | 0; // 519670: sub edx, 0x68
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 519673: add al, bl
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 519675: dec edi
        if (!R.zf) { pc = 0x519662; continue; } // 519676: jne 0x519662
        pc = 0x519678; continue;
      case 0x519678:
        R.edi = (R.pop()) | 0; // 519678: pop edi
        R.esi = (R.pop()) | 0; // 519679: pop esi
        R.ebp = (R.pop()) | 0; // 51967a: pop ebp
        R.eax = (0x1) | 0; // 51967b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 519680: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 519681: add esp, 0x218
        return R.ret(0); // 519687: ret 
      default: throw new Error(`f_518790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
