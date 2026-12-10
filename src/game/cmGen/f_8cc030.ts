// 0x8cc030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549f70=4tc, 54a110=0t, 54cfb0=0t, 5e8290=6, 66f4e0=0, 90bde0=2, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945667=2t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cc030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cc030;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cc030:
        R.push(0xffffffff); // 8cc030: push -1
        R.push(0x963e7b); // 8cc032: push 0x963e7b
        R.eax = (0) | 0; // 8cc037: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8cc03d: push eax
        /* fs */ // 8cc03e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x240, 32)) | 0; // 8cc045: sub esp, 0x240
        R.push((R.ebx >>> 0)); // 8cc04b: push ebx
        R.push((R.ebp >>> 0)); // 8cc04c: push ebp
        R.push((R.esi >>> 0)); // 8cc04d: push esi
        R.push((R.edi >>> 0)); // 8cc04e: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8cc04f: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8cc051: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8cc053: xor edi, edi
        R.ecx = (((R.esp + 0x45) | 0)) | 0; // 8cc055: lea ecx, [esp + 0x45]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8cc059: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 8cc05d: mov dword ptr [esp + 0x14], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8cc061: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x270) | 0) >>> 0)) | 0; // 8cc066: mov esi, dword ptr [esp + 0x270]
        R.m.w32(((R.esp + 0x258) | 0) >>> 0, (R.ebx >>> 0)); // 8cc06d: mov dword ptr [esp + 0x258], ebx
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 8cc074: cmp dword ptr [esi], 0
        if (!R.zf) { pc = 0x8cc08c; continue; } // 8cc077: jne 0x8cc08c
        pc = 0x8cc079; continue;
      case 0x8cc079:
        R.eax = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc079: mov eax, dword ptr [esp + 0x274]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 8cc080: mov dword ptr [eax], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc082: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc084: test eax, eax
        if (R.zf) { pc = 0x8cc152; continue; } // 8cc086: je 0x8cc152
        pc = 0x8cc08c; continue;
      case 0x8cc08c:
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc08c: mov ecx, dword ptr [esp + 0x274]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 8cc093: cmp dword ptr [ecx], 0
        if (R.cLE) { pc = 0x8cc152; continue; } // 8cc096: jle 0x8cc152
        pc = 0x8cc09c; continue;
      case 0x8cc09c:
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8cc09c: mov edx, dword ptr [esp + 0x264]
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 8cc0a3: mov eax, dword ptr [esp + 0x260]
        R.push(0xffffffff); // 8cc0aa: push -1
        R.push((R.edx >>> 0)); // 8cc0ac: push edx
        R.push((R.eax >>> 0)); // 8cc0ad: push eax
        R.push(0x1); // 8cc0ae: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8cc0b0: lea ecx, [esp + 0x30]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8cc0b4: call 0x549f70
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cc0b9: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cc0bb: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc0be: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8cc0c0: mov dword ptr [esp + 0x18], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc0c4: mov di, word ptr [esp + 0x1a]
        R.eax = (R.add((R.eax >>> 0), 0x1d, 32)) | 0; // 8cc0c9: add eax, 0x1d
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8cc0cc: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc0d0: mov cx, word ptr [eax + 2]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cc0d4: cmp di, cx
        if (!R.cBE) { pc = 0x8cc0e9; continue; } // 8cc0d7: ja 0x8cc0e9
        pc = 0x8cc0d9; continue;
      case 0x8cc0d9:
        if (R.cf) { pc = 0x8cc14e; continue; } // 8cc0d9: jb 0x8cc14e
        pc = 0x8cc0db; continue;
      case 0x8cc0db:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cc0db: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 8cc0dd: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8cc0e0: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 8cc0e3: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc0e5: test eax, eax
        if (R.zf) { pc = 0x8cc14e; continue; } // 8cc0e7: je 0x8cc14e
        pc = 0x8cc0e9; continue;
      case 0x8cc0e9:
        R.edx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 8cc0e9: mov edx, dword ptr [esp + 0x26c]
        R.eax = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 8cc0f0: mov eax, dword ptr [esp + 0x268]
        R.push(0xffffffff); // 8cc0f7: push -1
        R.push((R.edx >>> 0)); // 8cc0f9: push edx
        R.push((R.eax >>> 0)); // 8cc0fa: push eax
        R.push(0x1c); // 8cc0fb: push 0x1c
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8cc0fd: lea ecx, [esp + 0x30]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8cc101: call 0x549f70
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cc106: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cc108: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc10b: mov eax, dword ptr [esp + 0x274]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8cc112: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8cc116: mov dword ptr [esp + 0x18], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc11a: mov di, word ptr [esp + 0x1a]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cc11f: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cc121: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cc124: lea eax, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc127: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.ecx + -0x8) | 0)) | 0; // 8cc129: lea eax, [eax + ecx - 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc12d: mov cx, word ptr [eax + 2]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cc131: cmp di, cx
        if (R.cf) { pc = 0x8cc592; continue; } // 8cc134: jb 0x8cc592
        pc = 0x8cc13a; continue;
      case 0x8cc13a:
        if (!R.cBE) { pc = 0x8cc14e; continue; } // 8cc13a: ja 0x8cc14e
        pc = 0x8cc13c; continue;
      case 0x8cc13c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cc13c: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 8cc13e: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8cc141: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 8cc144: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc146: test eax, eax
        if (!R.zf) { pc = 0x8cc592; continue; } // 8cc148: jne 0x8cc592
        pc = 0x8cc14e; continue;
      case 0x8cc14e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc14e: mov edi, dword ptr [esp + 0x10]
        pc = 0x8cc152; continue;
      case 0x8cc152:
        R.eax = (R.m.u32(((R.ebp + 0x86a) | 0) >>> 0)) | 0; // 8cc152: mov eax, dword ptr [ebp + 0x86a]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8cc158: mov dword ptr [esp + 0x18], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc160: test eax, eax
        if (R.cLE) { pc = 0x8cc324; continue; } // 8cc162: jle 0x8cc324
        pc = 0x8cc168; continue;
      case 0x8cc168:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8cc168: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8cc16a: xor edi, edi
        pc = 0x8cc16c; continue;
      case 0x8cc16c:
        R.edx = (R.m.u32(((R.ebp + 0x862) | 0) >>> 0)) | 0; // 8cc16c: mov edx, dword ptr [ebp + 0x862]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc172: mov ax, word ptr [edi + edx + 0x1f]
        R.ecx = (((R.edi + R.edx) | 0)) | 0; // 8cc177: lea ecx, [edi + edx]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x26c) | 0) >>> 0), 16); // 8cc17a: cmp ax, word ptr [esp + 0x26c]
        if (!R.cBE) { pc = 0x8cc31c; continue; } // 8cc182: ja 0x8cc31c
        pc = 0x8cc188; continue;
      case 0x8cc188:
        if (!R.zf) { pc = 0x8cc19f; continue; } // 8cc188: jne 0x8cc19f
        pc = 0x8cc18a; continue;
      case 0x8cc18a:
        R.ecx = (R.add((R.ecx >>> 0), 0x1d, 32)) | 0; // 8cc18a: add ecx, 0x1d
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8cc18d: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x268) | 0) >>> 0), 8); // 8cc192: cmp al, byte ptr [esp + 0x268]
        if (!R.cLE) { pc = 0x8cc31c; continue; } // 8cc199: jg 0x8cc31c
        pc = 0x8cc19f; continue;
      case 0x8cc19f:
        R.eax = (R.m.u32(((R.ebp + 0x862) | 0) >>> 0)) | 0; // 8cc19f: mov eax, dword ptr [ebp + 0x862]
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8cc1a5: mov edx, dword ptr [esp + 0x264]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 8cc1ac: lea ecx, [edi + eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.eax + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc1af: mov ax, word ptr [edi + eax + 0x1f]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8cc1b4: cmp ax, dx
        if (!R.cBE) { pc = 0x8cc1d4; continue; } // 8cc1b7: ja 0x8cc1d4
        pc = 0x8cc1b9; continue;
      case 0x8cc1b9:
        if (!R.zf) { pc = 0x8cc302; continue; } // 8cc1b9: jne 0x8cc302
        pc = 0x8cc1bf; continue;
      case 0x8cc1bf:
        R.ecx = (R.add((R.ecx >>> 0), 0x1d, 32)) | 0; // 8cc1bf: add ecx, 0x1d
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8cc1c2: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x260) | 0) >>> 0), 8); // 8cc1c7: cmp al, byte ptr [esp + 0x260]
        if (R.cL) { pc = 0x8cc302; continue; } // 8cc1ce: jl 0x8cc302
        pc = 0x8cc1d4; continue;
      case 0x8cc1d4:
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc1d4: mov ecx, dword ptr [esp + 0x274]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc1db: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cc1df: mov eax, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8cc1e1: cmp edx, eax
        if (!R.zf) { pc = 0x8cc2a6; continue; } // 8cc1e3: jne 0x8cc2a6
        pc = 0x8cc1e9; continue;
      case 0x8cc1e9:
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 8cc1e9: add eax, 0x64
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8cc1ec: mov dword ptr [ecx], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc1ee: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cc1f0: test ecx, ecx
        if (R.zf) { pc = 0x8cc206; continue; } // 8cc1f2: je 0x8cc206
        pc = 0x8cc1f4; continue;
      case 0x8cc1f4:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cc1f4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cc1f7: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cc1fa: push eax
        R.push((R.ecx >>> 0)); // 8cc1fb: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cc1fc: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc201: add esp, 8
        pc = 0x8cc215; continue; // 8cc204: jmp 0x8cc215
      case 0x8cc206:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cc206: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cc209: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cc20c: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cc20d: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cc212: add esp, 4
        pc = 0x8cc215; continue;
      case 0x8cc215:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc215: test eax, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 8cc217: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x8cc2a6; continue; } // 8cc219: jne 0x8cc2a6
        pc = 0x8cc21f; continue;
      case 0x8cc21f:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 8cc21f: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 8cc223: lea ecx, [esp + 0x150]
        R.push((R.eax >>> 0)); // 8cc22a: push eax
        R.push((R.ecx >>> 0)); // 8cc22b: push ecx
        R.push(0x0); // 8cc22c: push 0
        R.push(0x0); // 8cc22e: push 0
        R.push(0xa8d514); // 8cc230: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cc235: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cc23a: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 8cc23d: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 8cc241: lea eax, [esp + 0x150]
        R.push(0xa8ecb8); // 8cc248: push 0xa8ecb8
        R.push(0x291f); // 8cc24d: push 0x291f
        R.push((R.edx >>> 0)); // 8cc252: push edx
        R.push((R.eax >>> 0)); // 8cc253: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cc254: call 0x90d130
        R.push((R.eax >>> 0)); // 8cc259: push eax
        R.push(0x9a8120); // 8cc25a: push 0x9a8120
        R.push(0xae24d0); // 8cc25f: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cc264: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cc269: add esp, 0x1c
        R.push(0x9a8108); // 8cc26c: push 0x9a8108
        R.push(0xae28bc); // 8cc271: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cc276: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc27b: add esp, 8
        R.push(0xae24d0); // 8cc27e: push 0xae24d0
        R.push(0x9a7ff8); // 8cc283: push 0x9a7ff8
        R.push(0xae26c4); // 8cc288: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cc28d: call 0x66f4e0
        R.push(0x0); // 8cc292: push 0
        R.push(0xae26c4); // 8cc294: push 0xae26c4
        R.push(0xae28bc); // 8cc299: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cc29e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cc2a3: add esp, 0x18
        pc = 0x8cc2a6; continue;
      case 0x8cc2a6:
        R.ecx = (R.m.u32(((R.ebp + 0x862) | 0) >>> 0)) | 0; // 8cc2a6: mov ecx, dword ptr [ebp + 0x862]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc2ac: mov edx, dword ptr [esi]
        R.eax = ((R.edi >>> 0)) | 0; // 8cc2ae: mov eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8cc2b0: add eax, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cc2b2: mov ecx, ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8cc2b4: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc2b6: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8cc2ba: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x1d, 32)) | 0; // 8cc2bb: add eax, 0x1d
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8cc2be: mov dword ptr [esp + 0x10], edx
        R.edx = (R.m.u32(((R.eax + -0x1d) | 0) >>> 0)) | 0; // 8cc2c2: mov edx, dword ptr [eax - 0x1d]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 8cc2c5: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((R.eax + -0x19) | 0) >>> 0)) | 0; // 8cc2c7: mov edx, dword ptr [eax - 0x19]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8cc2ca: mov dword ptr [ecx + 4], edx
        R.edx = (R.m.u32(((R.eax + -0x15) | 0) >>> 0)) | 0; // 8cc2cd: mov edx, dword ptr [eax - 0x15]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8cc2d0: mov dword ptr [ecx + 8], edx
        R.edx = (R.m.u32(((R.eax + -0x11) | 0) >>> 0)) | 0; // 8cc2d3: mov edx, dword ptr [eax - 0x11]
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8cc2d6: mov dword ptr [ecx + 0xc], edx
        R.edx = (R.m.u32(((R.eax + -0xd) | 0) >>> 0)) | 0; // 8cc2d9: mov edx, dword ptr [eax - 0xd]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8cc2dc: mov dword ptr [ecx + 0x10], edx
        R.edx = (R.m.u32(((R.eax + -0x9) | 0) >>> 0)) | 0; // 8cc2df: mov edx, dword ptr [eax - 9]
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8cc2e2: mov dword ptr [ecx + 0x14], edx
        R.edx = (R.m.u32(((R.eax + -0x5) | 0) >>> 0)) | 0; // 8cc2e5: mov edx, dword ptr [eax - 5]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8cc2e8: mov dword ptr [ecx + 0x18], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cc2eb: mov dl, byte ptr [eax - 1]
        R.push((R.eax >>> 0)); // 8cc2ee: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 8cc2ef: lea eax, [esp + 0x24]
        R.m.w8(((R.ecx + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cc2f3: mov byte ptr [ecx + 0x1c], dl
        R.push((R.eax >>> 0)); // 8cc2f6: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x1d, 32)) | 0; // 8cc2f7: add ecx, 0x1d
        R.ebx = (R.add((R.ebx >>> 0), 0x25, 32)) | 0; // 8cc2fa: add ebx, 0x25
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cc2fd: call 0x417c10
        pc = 0x8cc302; continue;
      case 0x8cc302:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cc302: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x86a) | 0) >>> 0)) | 0; // 8cc306: mov ecx, dword ptr [ebp + 0x86a]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cc30c: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x25, 32)) | 0; // 8cc30d: add edi, 0x25
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cc310: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8cc312: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x8cc16c; continue; } // 8cc316: jl 0x8cc16c
        pc = 0x8cc31c; continue;
      case 0x8cc31c:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cc31c: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc320: mov edi, dword ptr [esp + 0x10]
        pc = 0x8cc324; continue;
      case 0x8cc324:
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8cc324: mov eax, dword ptr [esp + 0x264]
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 8cc32b: mov ecx, dword ptr [esp + 0x26c]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cc332: cmp ax, cx
        if (!R.cBE) { pc = 0x8cc589; continue; } // 8cc335: ja 0x8cc589
        pc = 0x8cc33b; continue;
      case 0x8cc33b:
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 8cc33b: and eax, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 8cc340: and ecx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cc346: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8cc348: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cc34c: inc ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8cc34d: mov dword ptr [esp + 0x18], ecx
        pc = 0x8cc357; continue; // 8cc351: jmp 0x8cc357
      case 0x8cc353:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cc353: mov ebx, dword ptr [esp + 0x14]
        pc = 0x8cc357; continue;
      case 0x8cc357:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cc357: test ebx, ebx
        if (R.zf) { pc = 0x8cc364; continue; } // 8cc359: je 0x8cc364
        pc = 0x8cc35b; continue;
      case 0x8cc35b:
        R.push((R.ebx >>> 0)); // 8cc35b: push ebx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 8cc35c: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cc361: add esp, 4
        pc = 0x8cc364; continue;
      case 0x8cc364:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc364: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 8cc368: push ecx
        R.push(0xa8ea38); // 8cc369: push 0xa8ea38
        R.push(0xde1f64); // 8cc36e: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 8cc373: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cc378: add esp, 0xc
        R.push(0x98f928); // 8cc37b: push 0x98f928
        R.push(0xde1f64); // 8cc380: push 0xde1f64
        R.push(0x987da0); // 8cc385: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8cc38a: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc38f: add esp, 8
        R.push((R.eax >>> 0)); // 8cc392: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 8cc393: call 0x945b00
        R.ebx = ((R.eax >>> 0)) | 0; // 8cc398: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc39a: add esp, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cc39d: test ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 8cc39f: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x8cc571; continue; } // 8cc3a3: je 0x8cc571
        pc = 0x8cc3a9; continue;
      case 0x8cc3a9:
        R.push((R.ebx >>> 0)); // 8cc3a9: push ebx
        R.push(0x1); // 8cc3aa: push 1
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8cc3ac: lea edx, [esp + 0x30]
        R.push(0x25); // 8cc3b0: push 0x25
        R.push((R.edx >>> 0)); // 8cc3b2: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 8cc3b3: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cc3b8: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 8cc3bb: cmp eax, 1
        if (!R.zf) { pc = 0x8cc560; continue; } // 8cc3be: jne 0x8cc560
        pc = 0x8cc3c4; continue;
      case 0x8cc3c4:
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 8cc3c4: lea eax, [edi + edi*8]
        R.ebp = (((R.edi + R.eax * 4) | 0)) | 0; // 8cc3c7: lea ebp, [edi + eax*4]
        pc = 0x8cc3ca; continue;
      case 0x8cc3ca:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x47) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc3ca: mov ax, word ptr [esp + 0x47]
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 8cc3cf: mov ecx, dword ptr [esp + 0x26c]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cc3d6: cmp ax, cx
        if (!R.cBE) { pc = 0x8cc560; continue; } // 8cc3d9: ja 0x8cc560
        pc = 0x8cc3df; continue;
      case 0x8cc3df:
        if (!R.zf) { pc = 0x8cc3fc; continue; } // 8cc3df: jne 0x8cc3fc
        pc = 0x8cc3e1; continue;
      case 0x8cc3e1:
        R.ecx = (((R.esp + 0x45) | 0)) | 0; // 8cc3e1: lea ecx, [esp + 0x45]
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8cc3e5: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x268) | 0) >>> 0), 8); // 8cc3ea: cmp al, byte ptr [esp + 0x268]
        if (!R.cLE) { pc = 0x8cc560; continue; } // 8cc3f1: jg 0x8cc560
        pc = 0x8cc3f7; continue;
      case 0x8cc3f7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x47) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cc3f7: mov ax, word ptr [esp + 0x47]
        pc = 0x8cc3fc; continue;
      case 0x8cc3fc:
        R.ecx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8cc3fc: mov ecx, dword ptr [esp + 0x264]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cc403: cmp ax, cx
        if (!R.cBE) { pc = 0x8cc424; continue; } // 8cc406: ja 0x8cc424
        pc = 0x8cc408; continue;
      case 0x8cc408:
        if (!R.zf) { pc = 0x8cc545; continue; } // 8cc408: jne 0x8cc545
        pc = 0x8cc40e; continue;
      case 0x8cc40e:
        R.ecx = (((R.esp + 0x45) | 0)) | 0; // 8cc40e: lea ecx, [esp + 0x45]
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8cc412: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x260) | 0) >>> 0), 8); // 8cc417: cmp al, byte ptr [esp + 0x260]
        if (R.cL) { pc = 0x8cc545; continue; } // 8cc41e: jl 0x8cc545
        pc = 0x8cc424; continue;
      case 0x8cc424:
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc424: mov ecx, dword ptr [esp + 0x274]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cc42b: mov eax, dword ptr [ecx]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 8cc42d: cmp edi, eax
        if (!R.zf) { pc = 0x8cc4f2; continue; } // 8cc42f: jne 0x8cc4f2
        pc = 0x8cc435; continue;
      case 0x8cc435:
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 8cc435: add eax, 0x64
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8cc438: mov dword ptr [ecx], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc43a: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cc43c: test ecx, ecx
        if (R.zf) { pc = 0x8cc452; continue; } // 8cc43e: je 0x8cc452
        pc = 0x8cc440; continue;
      case 0x8cc440:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cc440: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8cc443: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8cc446: push eax
        R.push((R.ecx >>> 0)); // 8cc447: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8cc448: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc44d: add esp, 8
        pc = 0x8cc461; continue; // 8cc450: jmp 0x8cc461
      case 0x8cc452:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cc452: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cc455: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8cc458: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8cc459: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cc45e: add esp, 4
        pc = 0x8cc461; continue;
      case 0x8cc461:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cc461: test eax, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 8cc463: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x8cc4f2; continue; } // 8cc465: jne 0x8cc4f2
        pc = 0x8cc46b; continue;
      case 0x8cc46b:
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 8cc46b: lea eax, [esp + 0x150]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 8cc472: lea ecx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 8cc476: push eax
        R.push((R.ecx >>> 0)); // 8cc477: push ecx
        R.push(0x0); // 8cc478: push 0
        R.push(0x0); // 8cc47a: push 0
        R.push(0xa8d514); // 8cc47c: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cc481: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cc486: add esp, 0x14
        R.edx = (((R.esp + 0x150) | 0)) | 0; // 8cc489: lea edx, [esp + 0x150]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 8cc490: lea eax, [esp + 0x50]
        R.push(0xa8ecb8); // 8cc494: push 0xa8ecb8
        R.push(0x295f); // 8cc499: push 0x295f
        R.push((R.edx >>> 0)); // 8cc49e: push edx
        R.push((R.eax >>> 0)); // 8cc49f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cc4a0: call 0x90d130
        R.push((R.eax >>> 0)); // 8cc4a5: push eax
        R.push(0x9a8120); // 8cc4a6: push 0x9a8120
        R.push(0xae24d0); // 8cc4ab: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8cc4b0: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cc4b5: add esp, 0x1c
        R.push(0x9a8108); // 8cc4b8: push 0x9a8108
        R.push(0xae28bc); // 8cc4bd: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cc4c2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cc4c7: add esp, 8
        R.push(0xae24d0); // 8cc4ca: push 0xae24d0
        R.push(0x9a7ff8); // 8cc4cf: push 0x9a7ff8
        R.push(0xae26c4); // 8cc4d4: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8cc4d9: call 0x66f4e0
        R.push(0x0); // 8cc4de: push 0
        R.push(0xae26c4); // 8cc4e0: push 0xae26c4
        R.push(0xae28bc); // 8cc4e5: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8cc4ea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cc4ef: add esp, 0x18
        pc = 0x8cc4f2; continue;
      case 0x8cc4f2:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cc4f2: mov ecx, dword ptr [esi]
        R.eax = ((R.ebp >>> 0)) | 0; // 8cc4f4: mov eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8cc4f6: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8cc4f8: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8cc4fc: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x25, 32)) | 0; // 8cc4fd: add ebp, 0x25
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 8cc500: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cc502: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8cc506: mov dword ptr [eax + 4], edx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8cc509: mov ecx, dword ptr [esp + 0x30]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8cc50d: mov dword ptr [eax + 8], ecx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8cc510: mov edx, dword ptr [esp + 0x34]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8cc514: mov dword ptr [eax + 0xc], edx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cc517: mov ecx, dword ptr [esp + 0x38]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8cc51b: mov dword ptr [eax + 0x10], ecx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8cc51e: mov edx, dword ptr [esp + 0x3c]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8cc522: mov dword ptr [eax + 0x14], edx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8cc525: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8cc529: mov dword ptr [eax + 0x18], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cc52c: mov dl, byte ptr [esp + 0x44]
        R.m.w8(((R.eax + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cc530: mov byte ptr [eax + 0x1c], dl
        R.ecx = (((R.esp + 0x45) | 0)) | 0; // 8cc533: lea ecx, [esp + 0x45]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8cc537: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 8cc53b: push ecx
        R.push((R.edx >>> 0)); // 8cc53c: push edx
        R.ecx = (((R.eax + 0x1d) | 0)) | 0; // 8cc53d: lea ecx, [eax + 0x1d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cc540: call 0x417c10
        pc = 0x8cc545; continue;
      case 0x8cc545:
        R.push((R.ebx >>> 0)); // 8cc545: push ebx
        R.push(0x1); // 8cc546: push 1
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 8cc548: lea eax, [esp + 0x30]
        R.push(0x25); // 8cc54c: push 0x25
        R.push((R.eax >>> 0)); // 8cc54e: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 8cc54f: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cc554: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 8cc557: cmp eax, 1
        if (R.zf) { pc = 0x8cc3ca; continue; } // 8cc55a: je 0x8cc3ca
        pc = 0x8cc560; continue;
      case 0x8cc560:
        R.push((R.ebx >>> 0)); // 8cc560: push ebx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 8cc561: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cc566: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8cc569: mov dword ptr [esp + 0x14], 0
        pc = 0x8cc571; continue;
      case 0x8cc571:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cc571: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cc575: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cc579: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8cc57a: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8cc57b: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8cc57f: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x8cc353; continue; } // 8cc583: jne 0x8cc353
        pc = 0x8cc589; continue;
      case 0x8cc589:
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 8cc589: mov ecx, dword ptr [esp + 0x274]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 8cc590: mov dword ptr [ecx], edi
        pc = 0x8cc592; continue;
      case 0x8cc592:
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 8cc592: mov ecx, dword ptr [esp + 0x250]
        R.edi = (R.pop()) | 0; // 8cc599: pop edi
        R.esi = (R.pop()) | 0; // 8cc59a: pop esi
        R.ebp = (R.pop()) | 0; // 8cc59b: pop ebp
        R.ebx = (R.pop()) | 0; // 8cc59c: pop ebx
        /* fs */ // 8cc59d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24c, 32)) | 0; // 8cc5a4: add esp, 0x24c
        return R.ret(6); // 8cc5aa: ret 0x18
      default: throw new Error(`f_8cc030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
