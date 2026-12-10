// 0x51c800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 51c410=1tc, 51cb90=3tc, 51ebe0=2tc, 549ef0=2tc, 54c5b0=2tc, 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51c800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51c800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51c800:
        R.push(0xffffffff); // 51c800: push -1
        R.push(0x9576d9); // 51c802: push 0x9576d9
        R.eax = (0) | 0; // 51c807: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51c80d: push eax
        /* fs */ // 51c80e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 51c815: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 51c81b: push ebx
        R.push((R.ebp >>> 0)); // 51c81c: push ebp
        R.push((R.esi >>> 0)); // 51c81d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51c81e: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51c820: xor ebx, ebx
        R.push((R.edi >>> 0)); // 51c822: push edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51c823: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51c826: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 51c828: mov eax, dword ptr [esi + 0x45]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 51c82b: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 51c82d: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x51c83d; continue; } // 51c831: jne 0x51c83d
        pc = 0x51c833; continue;
      case 0x51c833:
        R.eax = (0x1) | 0; // 51c833: mov eax, 1
        pc = 0x51cb75; continue; // 51c838: jmp 0x51cb75
      case 0x51c83d:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c83d: movsx edx, word ptr [esi + 0x3c]
        R.ebp = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 51c841: mov ebp, dword ptr [esp + 0x23c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 51c848: dec edx
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 51c849: cmp ebp, edx
        if (!R.cLE) { pc = 0x51cb16; continue; } // 51c84b: jg 0x51cb16
        pc = 0x51c851; continue;
      case 0x51c851:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 51c851: cmp ebp, ebx
        if (R.cL) { pc = 0x51cb16; continue; } // 51c853: jl 0x51cb16
        pc = 0x51c859; continue;
      case 0x51c859:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c859: mov eax, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 51c85f: mov ecx, dword ptr [eax + ebp*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c862: mov al, byte ptr [ecx + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51c865: test al, al
        if (!R.zf) { pc = 0x51c871; continue; } // 51c867: jne 0x51c871
        pc = 0x51c869; continue;
      case 0x51c869:
        R.push((R.ebp >>> 0)); // 51c869: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 51c86a: mov ecx, esi
        R.call(0x51c410, { n: 1, thisEcx: true, calleeClean: true }); // 51c86c: call 0x51c410
        pc = 0x51c871; continue;
      case 0x51c871:
        R.edi = (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c871: movsx edi, byte ptr [esi + 0xab]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 51c878: mov dword ptr [esp + 0x24], ebx
        R.ebx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c87c: mov ebx, dword ptr [esi + 0xa3]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 51c882: lea edx, [edi + edi*2]
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 51c885: lea eax, [edi + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 51c888: shl eax, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 51c88b: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.m.u16(((R.ebx + R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c88f: movsx eax, word ptr [ebx + eax + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c894: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51c896: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x51c8f8; continue; } // 51c89a: jle 0x51c8f8
        pc = 0x51c89c; continue;
      case 0x51c89c:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c89c: mov eax, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51c8a2: mov ecx, dword ptr [eax + edi*4]
        pc = 0x51c8a5; continue;
      case 0x51c8a5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c8a5: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51c8a8: cmp ax, 0xffff
        if (R.zf) { pc = 0x51c8c4; continue; } // 51c8ac: je 0x51c8c4
        pc = 0x51c8ae; continue;
      case 0x51c8ae:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c8ae: movsx eax, ax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51c8b1: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c8b4: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0), 0x0, 32); // 51c8ba: cmp dword ptr [eax + edx*2], 0
        if (R.zf) { pc = 0x51c9ab; continue; } // 51c8be: je 0x51c9ab
        pc = 0x51c8c4; continue;
      case 0x51c8c4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c8c4: mov ax, word ptr [ecx + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51c8c8: cmp ax, 0xffff
        if (R.zf) { pc = 0x51c8e4; continue; } // 51c8cc: je 0x51c8e4
        pc = 0x51c8ce; continue;
      case 0x51c8ce:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c8ce: movsx eax, ax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51c8d1: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51c8d4: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0), 0x0, 32); // 51c8da: cmp dword ptr [eax + edx*2], 0
        if (R.zf) { pc = 0x51c9ab; continue; } // 51c8de: je 0x51c9ab
        pc = 0x51c8e4; continue;
      case 0x51c8e4:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51c8e4: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51c8e8: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 51c8ec: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 51c8ed: add ecx, 0x35
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 51c8f0: cmp edx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 51c8f2: mov dword ptr [esp + 0x24], edx
        if (R.cL) { pc = 0x51c8a5; continue; } // 51c8f6: jl 0x51c8a5
        pc = 0x51c8f8; continue;
      case 0x51c8f8:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 51c8f8: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c8fa: test eax, eax
        if (R.cLE) { pc = 0x51c961; continue; } // 51c8fc: jle 0x51c961
        pc = 0x51c8fe; continue;
      case 0x51c8fe:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51c8fe: xor ebx, ebx
        pc = 0x51c900; continue;
      case 0x51c900:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c900: mov eax, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 51c906: mov ecx, dword ptr [eax + edi*4]
        R.sub(R.m.u8(((R.ecx + R.ebx + 0x34) | 0) >>> 0), 0x1, 8); // 51c909: cmp byte ptr [ecx + ebx + 0x34], 1
        if (!R.zf) { pc = 0x51c91b; continue; } // 51c90e: jne 0x51c91b
        pc = 0x51c910; continue;
      case 0x51c910:
        R.push(0x1); // 51c910: push 1
        R.push((R.ebp >>> 0)); // 51c912: push ebp
        R.push((R.edi >>> 0)); // 51c913: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 51c914: mov ecx, esi
        R.call(0x51cb90, { n: 3, thisEcx: true, calleeClean: true }); // 51c916: call 0x51cb90
        pc = 0x51c91b; continue;
      case 0x51c91b:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51c91b: mov edx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51c921: mov eax, dword ptr [edx + edi*4]
        R.sub(R.m.u8(((R.eax + R.ebx + 0x34) | 0) >>> 0), 0x2, 8); // 51c924: cmp byte ptr [eax + ebx + 0x34], 2
        if (!R.zf) { pc = 0x51c94a; continue; } // 51c929: jne 0x51c94a
        pc = 0x51c92b; continue;
      case 0x51c92b:
        R.push(0x0); // 51c92b: push 0
        R.push((R.ebp >>> 0)); // 51c92d: push ebp
        R.push((R.edi >>> 0)); // 51c92e: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 51c92f: mov ecx, esi
        R.call(0x51cb90, { n: 3, thisEcx: true, calleeClean: true }); // 51c931: call 0x51cb90
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51c936: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51c93c: mov edx, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 51c940: cmp dword ptr [ecx + edx*4], 0
        if (R.zf) { pc = 0x51cb0f; continue; } // 51c944: je 0x51cb0f
        pc = 0x51c94a; continue;
      case 0x51c94a:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c94a: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51c950: mov ecx, dword ptr [esp + 0x18]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 51c954: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x35, 32)) | 0; // 51c955: add ebx, 0x35
        R.edx = (((R.m.u16(((R.ecx + R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51c958: movsx edx, word ptr [ecx + eax + 0x1a]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 51c95d: cmp ebp, edx
        if (R.cL) { pc = 0x51c900; continue; } // 51c95f: jl 0x51c900
        pc = 0x51c961; continue;
      case 0x51c961:
        R.push(0x8); // 51c961: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 51c963: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51c968: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51c96b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51c96f: test eax, eax
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, 0x1); // 51c971: mov dword ptr [esp + 0x234], 1
        if (R.zf) { pc = 0x51caa4; continue; } // 51c97c: je 0x51caa4
        pc = 0x51c982; continue;
      case 0x51c982:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c982: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51c988: mov edx, dword ptr [esp + 0x18]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51c98c: add edx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51c98e: movsx cx, byte ptr [edx + 5]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51c993: add cx, word ptr [esi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c997: mov dx, word ptr [edx + 3]
        R.push((R.ecx >>> 0)); // 51c99b: push ecx
        R.push((R.edx >>> 0)); // 51c99c: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 51c99d: mov ecx, eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51c99f: call 0x549ef0
        R.ebx = ((R.eax >>> 0)) | 0; // 51c9a4: mov ebx, eax
        pc = 0x51caa6; continue; // 51c9a6: jmp 0x51caa6
      case 0x51c9ab:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51c9ab: lea ecx, [ebp + ebp*2]
        R.edi = (((R.ebp + R.ecx * 4) | 0)) | 0; // 51c9af: lea edi, [ebp + ecx*4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 51c9b3: lea ecx, [esp + 0x10]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 51c9b7: shl edi, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + R.ebx + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51c9ba: movsx dx, byte ptr [edi + ebx + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51c9c0: add dx, word ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c9c4: mov ax, word ptr [edi + ebx]
        R.push((R.edx >>> 0)); // 51c9c8: push edx
        R.push((R.eax >>> 0)); // 51c9c9: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51c9ca: call 0x549ef0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 51c9cf: lea ecx, [esp + 0x1c]
        R.push(0x1); // 51c9d3: push 1
        R.push((R.ecx >>> 0)); // 51c9d5: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51c9d6: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, 0x0); // 51c9da: mov dword ptr [esp + 0x23c], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 51c9e5: call 0x54c5b0
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 51c9ea: lea edx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 51c9ee: push eax
        R.push((R.edx >>> 0)); // 51c9ef: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51c9f0: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 51c9f4: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51c9f9: mov eax, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c9ff: mov cx, word ptr [esp + 0x10]
        R.m.w16(((R.edi + R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51ca04: mov word ptr [edi + eax], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ca08: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ca0c: mov cl, byte ptr [esi + 0x40]
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51ca0f: mov eax, dword ptr [esi + 0xa3]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51ca15: sub dl, cl
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 51ca17: inc ebp
        R.m.w8(((R.edi + R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51ca18: mov byte ptr [edi + eax + 2], dl
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51ca1c: cmp bp, word ptr [esi + 0x3c]
        if (!R.cL) { pc = 0x51ca9a; continue; } // 51ca20: jge 0x51ca9a
        pc = 0x51ca22; continue;
      case 0x51ca22:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ca22: movsx eax, bp
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51ca25: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51ca2b: lea ecx, [eax + eax*2]
        R.edi = (((R.eax + R.ecx * 4) | 0)) | 0; // 51ca2e: lea edi, [eax + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 51ca31: shl edi, 3
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + R.edx + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51ca34: movsx cx, byte ptr [edi + edx + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51ca3a: add cx, word ptr [esi + 0x40]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 51ca3e: lea eax, [edi + edx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ca41: mov dx, word ptr [edi + edx]
        R.push((R.ecx >>> 0)); // 51ca45: push ecx
        R.push((R.edx >>> 0)); // 51ca46: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 51ca47: lea ecx, [esp + 0x24]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51ca4b: call 0x549ef0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ca50: mov ax, word ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ca55: mov cx, word ptr [esp + 0x1e]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51ca5a: mov edx, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51ca5e: cmp ax, cx
        if (!R.cBE) { pc = 0x51ca76; continue; } // 51ca61: ja 0x51ca76
        pc = 0x51ca63; continue;
      case 0x51ca63:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 51ca63: cmp ax, cx
        if (R.cf) { pc = 0x51ca93; continue; } // 51ca66: jb 0x51ca93
        pc = 0x51ca68; continue;
      case 0x51ca68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51ca68: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 51ca6a: cmp dx, word ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 51ca6f: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51ca72: test eax, eax
        if (R.zf) { pc = 0x51ca93; continue; } // 51ca74: je 0x51ca93
        pc = 0x51ca76; continue;
      case 0x51ca76:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51ca76: mov eax, dword ptr [esi + 0xa3]
        R.m.w16(((R.edi + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51ca7c: mov word ptr [edi + eax], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ca80: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51ca84: mov al, byte ptr [esi + 0x40]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51ca87: mov edx, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51ca8d: sub cl, al
        R.m.w8(((R.edi + R.edx + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51ca8f: mov byte ptr [edi + edx + 2], cl
        pc = 0x51ca93; continue;
      case 0x51ca93:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 51ca93: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51ca94: cmp bp, word ptr [esi + 0x3c]
        if (R.cL) { pc = 0x51ca22; continue; } // 51ca98: jl 0x51ca22
        pc = 0x51ca9a; continue;
      case 0x51ca9a:
        R.eax = (0x1) | 0; // 51ca9a: mov eax, 1
        pc = 0x51cb75; continue; // 51ca9f: jmp 0x51cb75
      case 0x51caa4:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51caa4: xor ebx, ebx
        pc = 0x51caa6; continue;
      case 0x51caa6:
        R.push((R.edi >>> 0)); // 51caa6: push edi
        R.push((R.ebx >>> 0)); // 51caa7: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 51caa8: mov ecx, esi
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, 0xffffffff); // 51caaa: mov dword ptr [esp + 0x23c], 0xffffffff
        R.call(0x51ebe0, { n: 2, thisEcx: true, calleeClean: true }); // 51cab5: call 0x51ebe0
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 51caba: test ebx, ebx
        if (R.zf) { pc = 0x51cac7; continue; } // 51cabc: je 0x51cac7
        pc = 0x51cabe; continue;
      case 0x51cabe:
        R.push((R.ebx >>> 0)); // 51cabe: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 51cabf: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51cac4: add esp, 4
        pc = 0x51cac7; continue;
      case 0x51cac7:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 51cac7: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51cacc: mov ecx, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 51cad0: cmp dword ptr [eax + ecx*4], 0
        if (!R.zf) { pc = 0x51cae0; continue; } // 51cad4: jne 0x51cae0
        pc = 0x51cad6; continue;
      case 0x51cad6:
        R.eax = (0x1) | 0; // 51cad6: mov eax, 1
        pc = 0x51cb75; continue; // 51cadb: jmp 0x51cb75
      case 0x51cae0:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51cae0: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51cae6: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u16(((R.eax + R.edx + 0x7) | 0) >>> 0), 0x8c, 16); // 51caea: cmp word ptr [eax + edx + 7], 0x8c
        if (R.zf) { pc = 0x51caf9; continue; } // 51caf1: je 0x51caf9
        pc = 0x51caf3; continue;
      case 0x51caf3:
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xab) | 0) >>> 0), 1, 8)); // 51caf3: inc byte ptr [esi + 0xab]
        pc = 0x51caf9; continue;
      case 0x51caf9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51caf9: mov al, byte ptr [esi + 0xab]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51caff: mov cl, byte ptr [esi + 0xac]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51cb05: cmp cl, al
        if (!R.cL) { pc = 0x51cb0f; continue; } // 51cb07: jge 0x51cb0f
        pc = 0x51cb09; continue;
      case 0x51cb09:
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51cb09: mov byte ptr [esi + 0xac], al
        pc = 0x51cb0f; continue;
      case 0x51cb0f:
        R.eax = (0x1) | 0; // 51cb0f: mov eax, 1
        pc = 0x51cb75; continue; // 51cb14: jmp 0x51cb75
      case 0x51cb16:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 51cb16: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 51cb1a: lea edx, [esp + 0x12c]
        R.push((R.ecx >>> 0)); // 51cb21: push ecx
        R.push((R.edx >>> 0)); // 51cb22: push edx
        R.push((R.ebx >>> 0)); // 51cb23: push ebx
        R.push((R.ebx >>> 0)); // 51cb24: push ebx
        R.push(0x9b55ac); // 51cb25: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51cb2a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51cb2f: add esp, 0x14
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 51cb32: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 51cb36: lea ecx, [esp + 0x12c]
        R.push(0xa64); // 51cb3d: push 0xa64
        R.push((R.eax >>> 0)); // 51cb42: push eax
        R.push((R.ecx >>> 0)); // 51cb43: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51cb44: call 0x90d130
        R.push((R.eax >>> 0)); // 51cb49: push eax
        R.push(0x9870e8); // 51cb4a: push 0x9870e8
        R.push(0xae24d0); // 51cb4f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51cb54: call 0x944c9f
        R.push((R.ebx >>> 0)); // 51cb59: push ebx
        R.push(0xae24d0); // 51cb5a: push 0xae24d0
        R.push(0x9870e0); // 51cb5f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51cb64: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51cb69: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 51cb6c: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 51cb72: or eax, 0xffffffff
        pc = 0x51cb75; continue;
      case 0x51cb75:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 51cb75: mov ecx, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 51cb7c: pop edi
        R.esi = (R.pop()) | 0; // 51cb7d: pop esi
        R.ebp = (R.pop()) | 0; // 51cb7e: pop ebp
        R.ebx = (R.pop()) | 0; // 51cb7f: pop ebx
        /* fs */ // 51cb80: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 51cb87: add esp, 0x228
        return R.ret(1); // 51cb8d: ret 4
      default: throw new Error(`f_51c800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
