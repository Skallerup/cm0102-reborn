// 0x5e18a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afb40=2, 51c800=1tc, 522e00=15tc, 5e8290=9, 6826d0=1tc, 6827d0=1tc, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e18a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e18a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e18a0:
        R.push(0xffffffff); // 5e18a0: push -1
        R.push(0x95a8bc); // 5e18a2: push 0x95a8bc
        R.eax = (0) | 0; // 5e18a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5e18ad: push eax
        /* fs */ // 5e18ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x414, 32)) | 0; // 5e18b5: sub esp, 0x414
        R.push((R.ebx >>> 0)); // 5e18bb: push ebx
        R.push((R.ebp >>> 0)); // 5e18bc: push ebp
        R.push((R.esi >>> 0)); // 5e18bd: push esi
        R.push((R.edi >>> 0)); // 5e18be: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5e18bf: mov ebp, ecx
        R.push(0xee); // 5e18c1: push 0xee
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e18c6: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e18c8: xor ebx, ebx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e18ca: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e18cf: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e18d2: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e18d6: cmp eax, esi
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.esi >>> 0)); // 5e18d8: mov dword ptr [esp + 0x42c], esi
        if (R.zf) { pc = 0x5e1929; continue; } // 5e18df: je 0x5e1929
        pc = 0x5e18e1; continue;
      case 0x5e18e1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e18e1: mov cx, word ptr [ebp + 0x40]
        R.push(0x2); // 5e18e5: push 2
        R.push((R.esi >>> 0)); // 5e18e7: push esi
        R.push(0xffffffff); // 5e18e8: push -1
        R.push(0x2); // 5e18ea: push 2
        R.push((R.esi >>> 0)); // 5e18ec: push esi
        R.push(0x1); // 5e18ed: push 1
        R.push((R.esi >>> 0)); // 5e18ef: push esi
        R.push((R.esi >>> 0)); // 5e18f0: push esi
        R.push(0xfffffffe); // 5e18f1: push -2
        R.push((R.ecx >>> 0)); // 5e18f3: push ecx
        R.edx = (((R.ebp + 0xbe) | 0)) | 0; // 5e18f4: lea edx, [ebp + 0xbe]
        R.ecx = (((R.ebp + 0xc5) | 0)) | 0; // 5e18fa: lea ecx, [ebp + 0xc5]
        R.push((R.edx >>> 0)); // 5e1900: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1901: mov dl, byte ptr [ebp + 0xc3]
        R.push((R.ecx >>> 0)); // 5e1907: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1908: mov cl, byte ptr [ebp + 0xc2]
        R.push((R.esi >>> 0)); // 5e190e: push esi
        R.push((R.edx >>> 0)); // 5e190f: push edx
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5e1910: mov edx, dword ptr [ebp + 4]
        R.push((R.ecx >>> 0)); // 5e1913: push ecx
        R.push((R.esi >>> 0)); // 5e1914: push esi
        R.push((R.esi >>> 0)); // 5e1915: push esi
        R.push((R.edx >>> 0)); // 5e1916: push edx
        R.push((R.esi >>> 0)); // 5e1917: push esi
        R.push((R.esi >>> 0)); // 5e1918: push esi
        R.push(0x3); // 5e1919: push 3
        R.push((R.ebp >>> 0)); // 5e191b: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 5e191c: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 5e191e: call 0x68b100
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e1923: mov dword ptr [esp + 0x14], eax
        pc = 0x5e192d; continue; // 5e1927: jmp 0x5e192d
      case 0x5e1929:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5e1929: mov dword ptr [esp + 0x14], esi
        pc = 0x5e192d; continue;
      case 0x5e192d:
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, 0xffffffff); // 5e192d: mov dword ptr [esp + 0x42c], 0xffffffff
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5e1938: or dl, 0xff
        pc = 0x5e193b; continue;
      case 0x5e193b:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 5e193b: cmp dl, 0xff
        if (!R.zf) { pc = 0x5e195a; continue; } // 5e193e: jne 0x5e195a
        pc = 0x5e1940; continue;
      case 0x5e1940:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1940: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 5e1944: mov esi, dword ptr [ebp + 0xb1]
        R.esi = (R.add((R.esi >>> 0), 0x76, 32)) | 0; // 5e194a: add esi, 0x76
        R.ecx = (0xe) | 0; // 5e194d: mov ecx, 0xe
        R.edi = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 5e1952: mov edi, dword ptr [eax + 0xb1]
        pc = 0x5e198d; continue; // 5e1958: jmp 0x5e198d
      case 0x5e195a:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e195a: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e195d: movsx eax, dl
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5e1960: mov ecx, dword ptr [ecx + eax*4]
        R.esi = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 5e1963: mov esi, dword ptr [ecx + 0xb1]
        R.esi = (R.add((R.esi >>> 0), 0x76, 32)) | 0; // 5e1969: add esi, 0x76
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e196c: inc eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 5e196d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1974: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5e1976: lea ecx, [eax + ecx*4]
        R.edi = (((R.eax + R.ecx * 2) | 0)) | 0; // 5e1979: lea edi, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e197c: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 5e1980: mov ecx, dword ptr [eax + 0xb1]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e1986: add edi, ecx
        R.ecx = (0xe) | 0; // 5e1988: mov ecx, 0xe
        pc = 0x5e198d; continue;
      case 0x5e198d:
        R.str('rep movsd'); // 5e198d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e198f: movsx eax, dl
        R.str('movsw'); // 5e1992: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 5e1994: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e199b: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5e199d: inc dl
        R.str('movsb'); // 5e199f: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5e19a0: lea ecx, [eax + ecx*4]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 5e19a3: cmp dl, 2
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5e19a6: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e19a9: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 5e19ad: mov ecx, dword ptr [ecx + 0xb1]
        R.m.w32(((R.eax + R.ecx + 0x44) | 0) >>> 0, 0x0); // 5e19b3: mov dword ptr [eax + ecx + 0x44], 0
        if (R.cL) { pc = 0x5e193b; continue; } // 5e19bb: jl 0x5e193b
        pc = 0x5e19c1; continue;
      case 0x5e19c1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e19c1: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 5e19c5: push 0
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e19c7: call 0x6827d0
        R.push(0x20); // 5e19cc: push 0x20
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e19ce: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 5e19d3: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e19d5: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e19d8: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5e19da: mov dword ptr [esp + 0x18], edi
        if (!R.zf) { pc = 0x5e1a13; continue; } // 5e19de: jne 0x5e1a13
        pc = 0x5e19e0; continue;
      case 0x5e19e0:
        R.edx = (((R.esp + 0x224) | 0)) | 0; // 5e19e0: lea edx, [esp + 0x224]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5e19e7: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 5e19eb: push edx
        R.push((R.eax >>> 0)); // 5e19ec: push eax
        R.push((R.edi >>> 0)); // 5e19ed: push edi
        R.push((R.edi >>> 0)); // 5e19ee: push edi
        R.push(0x9cd640); // 5e19ef: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e19f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e19f9: add esp, 0x14
        R.ecx = (((R.esp + 0x224) | 0)) | 0; // 5e19fc: lea ecx, [esp + 0x224]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5e1a03: lea edx, [esp + 0x24]
        R.push(0x30b); // 5e1a07: push 0x30b
        R.push((R.ecx >>> 0)); // 5e1a0c: push ecx
        R.push((R.edx >>> 0)); // 5e1a0d: push edx
        pc = 0x5e1c65; continue; // 5e1a0e: jmp 0x5e1c65
      case 0x5e1a13:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5e1a13: or al, 0xff
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1a15: mov byte ptr [esp + 0x10], al
        pc = 0x5e1a1f; continue; // 5e1a19: jmp 0x5e1a1f
      case 0x5e1a1b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1a1b: mov al, byte ptr [esp + 0x10]
        pc = 0x5e1a1f; continue;
      case 0x5e1a1f:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5e1a1f: cmp al, 0xff
        if (!R.zf) { pc = 0x5e1a27; continue; } // 5e1a21: jne 0x5e1a27
        pc = 0x5e1a23; continue;
      case 0x5e1a23:
        R.esi = ((R.ebp >>> 0)) | 0; // 5e1a23: mov esi, ebp
        pc = 0x5e1a30; continue; // 5e1a25: jmp 0x5e1a30
      case 0x5e1a27:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e1a27: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e1a2a: movsx eax, al
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5e1a2d: mov esi, dword ptr [ecx + eax*4]
        pc = 0x5e1a30; continue;
      case 0x5e1a30:
        R.push(0x0); // 5e1a30: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1a32: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1a34: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1a39: mov eax, dword ptr [eax]
        R.push(0x1); // 5e1a3b: push 1
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1a3d: movsx edx, bx
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1a40: mov ecx, esi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e1a42: inc ebx
        R.m.w32(((R.edi + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5e1a43: mov dword ptr [edi + edx*4], eax
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1a46: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1a4b: mov edx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1a4d: mov al, byte ptr [esp + 0x10]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1a51: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e1a54: inc ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5e1a55: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5e1a57: cmp al, 2
        R.m.w32(((R.edi + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 5e1a59: mov dword ptr [edi + ecx*4], edx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1a5c: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x5e1a1b; continue; } // 5e1a60: jl 0x5e1a1b
        pc = 0x5e1a62; continue;
      case 0x5e1a62:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1a62: mov edi, dword ptr [esp + 0x14]
        R.push(0x0); // 5e1a66: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 5e1a68: mov ecx, edi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1a6a: call 0x6826d0
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e1a6f: mov esi, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1a73: mov edx, dword ptr [eax]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1a75: movsx ecx, bx
        R.push(0x1); // 5e1a78: push 1
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e1a7a: inc ebx
        R.m.w32(((R.esi + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 5e1a7b: mov dword ptr [esi + ecx*4], edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5e1a7e: mov ecx, edi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1a80: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1a85: mov edx, dword ptr [eax]
        R.push(0x3); // 5e1a87: push 3
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1a89: movsx ecx, bx
        R.push(0x3); // 5e1a8c: push 3
        R.push(0x3); // 5e1a8e: push 3
        R.m.w32(((R.esi + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 5e1a90: mov dword ptr [esi + ecx*4], edx
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5e1a93: mov esi, dword ptr [ebp]
        R.push(0xffffffff); // 5e1a96: push -1
        R.push(0x2); // 5e1a98: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 5e1a9a: mov ecx, edi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1a9c: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1aa1: mov eax, dword ptr [eax]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e1aa3: mov ecx, ebp
        R.push((R.eax >>> 0)); // 5e1aa5: push eax
        R.callInd(R.m.u32(((R.esi + 0x68) | 0) >>> 0)); // 5e1aa6: call dword ptr [esi + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5e1aa9: or al, 0xff
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1aab: mov byte ptr [esp + 0x10], al
        pc = 0x5e1ab9; continue; // 5e1aaf: jmp 0x5e1ab9
      case 0x5e1ab1:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1ab1: mov edi, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1ab5: mov al, byte ptr [esp + 0x10]
        pc = 0x5e1ab9; continue;
      case 0x5e1ab9:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5e1ab9: cmp al, 0xff
        if (!R.zf) { pc = 0x5e1ac1; continue; } // 5e1abb: jne 0x5e1ac1
        pc = 0x5e1abd; continue;
      case 0x5e1abd:
        R.esi = ((R.ebp >>> 0)) | 0; // 5e1abd: mov esi, ebp
        pc = 0x5e1aca; continue; // 5e1abf: jmp 0x5e1aca
      case 0x5e1ac1:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e1ac1: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e1ac4: movsx ecx, al
        R.esi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5e1ac7: mov esi, dword ptr [edx + ecx*4]
        pc = 0x5e1aca; continue;
      case 0x5e1aca:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e1aca: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1acc: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x94) | 0) >>> 0)); // 5e1ace: call dword ptr [eax + 0x94]
        R.push(0x2); // 5e1ad4: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1ad6: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1ad8: call 0x6826d0
        R.push(0x0); // 5e1add: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 5e1adf: mov ecx, edi
        R.ebx = ((R.eax >>> 0)) | 0; // 5e1ae1: mov ebx, eax
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1ae3: call 0x6826d0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e1ae8: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1aea: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5e1aec: cmp ecx, edx
        if (R.zf) { pc = 0x5e1b27; continue; } // 5e1aee: je 0x5e1b27
        pc = 0x5e1af0; continue;
      case 0x5e1af0:
        R.push(0x2); // 5e1af0: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1af2: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1af4: call 0x6826d0
        R.push(0x1); // 5e1af9: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 5e1afb: mov ecx, edi
        R.ebx = ((R.eax >>> 0)) | 0; // 5e1afd: mov ebx, eax
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1aff: call 0x6826d0
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e1b04: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1b06: mov ecx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5e1b08: cmp edx, ecx
        if (R.zf) { pc = 0x5e1b27; continue; } // 5e1b0a: je 0x5e1b27
        pc = 0x5e1b0c; continue;
      case 0x5e1b0c:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e1b0c: mov ebx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e1b10: mov edi, dword ptr [esi]
        R.push(0x0); // 5e1b12: push 0
        R.push(0x0); // 5e1b14: push 0
        R.push((R.ebx >>> 0)); // 5e1b16: push ebx
        R.push(0xfffffffe); // 5e1b17: push -2
        R.push(0x2); // 5e1b19: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1b1b: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1b1d: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1b22: mov eax, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5e1b24: push eax
        pc = 0x5e1b4e; continue; // 5e1b25: jmp 0x5e1b4e
      case 0x5e1b27:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1b27: mov bl, byte ptr [esi + 0xbe]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e1b2d: mov edi, dword ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5e1b2f: inc bl
        R.push(0x0); // 5e1b31: push 0
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e1b33: mov byte ptr [esi + 0xbe], bl
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1b39: mov ebx, dword ptr [esp + 0x14]
        R.push(0x0); // 5e1b3d: push 0
        R.push((R.ebx >>> 0)); // 5e1b3f: push ebx
        R.push(0x6); // 5e1b40: push 6
        R.push(0x2); // 5e1b42: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1b44: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1b46: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1b4b: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5e1b4d: push ecx
        pc = 0x5e1b4e; continue;
      case 0x5e1b4e:
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1b4e: mov ecx, esi
        R.callInd(R.m.u32(((R.edi + 0x40) | 0) >>> 0)); // 5e1b50: call dword ptr [edi + 0x40]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e1b53: mov edi, dword ptr [esi]
        R.push(0x0); // 5e1b55: push 0
        R.push(0x0); // 5e1b57: push 0
        R.push((R.ebx >>> 0)); // 5e1b59: push ebx
        R.push(0xfffffffe); // 5e1b5a: push -2
        R.push(0x3); // 5e1b5c: push 3
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1b5e: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e1b60: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1b65: mov edx, dword ptr [eax]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1b67: mov ecx, esi
        R.push((R.edx >>> 0)); // 5e1b69: push edx
        R.callInd(R.m.u32(((R.edi + 0x40) | 0) >>> 0)); // 5e1b6a: call dword ptr [edi + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1b6d: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5e1b71: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5e1b73: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1b75: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x5e1ab1; continue; } // 5e1b79: jl 0x5e1ab1
        pc = 0x5e1b7f; continue;
      case 0x5e1b7f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1b7f: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e1b83: test ecx, ecx
        if (R.zf) { pc = 0x5e1b8d; continue; } // 5e1b85: je 0x5e1b8d
        pc = 0x5e1b87; continue;
      case 0x5e1b87:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5e1b87: mov eax, dword ptr [ecx]
        R.push(0x1); // 5e1b89: push 1
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 5e1b8b: call dword ptr [eax]
        pc = 0x5e1b8d; continue;
      case 0x5e1b8d:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e1b8d: mov edi, dword ptr [esp + 0x18]
        R.push(0x8); // 5e1b91: push 8
        R.push((R.edi >>> 0)); // 5e1b93: push edi
        R.call(0x4afb40, { n: 2, thisEcx: false, calleeClean: false }); // 5e1b94: call 0x4afb40
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5e1b99: mov edx, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e1b9c: add esp, 8
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5e1b9f: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5e1ba3: lea ecx, [esp + 0x1c]
        R.push(0x0); // 5e1ba7: push 0
        R.push((R.eax >>> 0)); // 5e1ba9: push eax
        R.push((R.ecx >>> 0)); // 5e1baa: push ecx
        R.push(0x2); // 5e1bab: push 2
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e1bad: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 5e1baf: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 5e1bb2: push 0xb2
        R.esi = ((R.eax >>> 0)) | 0; // 5e1bb7: mov esi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e1bb9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e1bbe: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e1bc1: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e1bc5: test eax, eax
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, 0x1); // 5e1bc7: mov dword ptr [esp + 0x42c], 1
        if (R.zf) { pc = 0x5e1c03; continue; } // 5e1bd2: je 0x5e1c03
        pc = 0x5e1bd4; continue;
      case 0x5e1bd4:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e1bd4: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1bd8: mov cx, word ptr [ebp + 0x40]
        R.push(0x0); // 5e1bdc: push 0
        R.push(0x0); // 5e1bde: push 0
        R.push(0x0); // 5e1be0: push 0
        R.push(0x0); // 5e1be2: push 0
        R.push(0x14); // 5e1be4: push 0x14
        R.push((R.edx >>> 0)); // 5e1be6: push edx
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5e1be7: mov edx, dword ptr [ebp + 4]
        R.push(0x4); // 5e1bea: push 4
        R.push(0x2); // 5e1bec: push 2
        R.push((R.ecx >>> 0)); // 5e1bee: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e1bef: mov ecx, dword ptr [esp + 0x40]
        R.push((R.esi >>> 0)); // 5e1bf3: push esi
        R.push((R.edx >>> 0)); // 5e1bf4: push edx
        R.push((R.ecx >>> 0)); // 5e1bf5: push ecx
        R.push((R.edi >>> 0)); // 5e1bf6: push edi
        R.push(0x8); // 5e1bf7: push 8
        R.push((R.ebp >>> 0)); // 5e1bf9: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 5e1bfa: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 5e1bfc: call 0x522e00
        pc = 0x5e1c05; continue; // 5e1c01: jmp 0x5e1c05
      case 0x5e1c03:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e1c03: xor eax, eax
        pc = 0x5e1c05; continue;
      case 0x5e1c05:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e1c05: mov edx, dword ptr [ebp + 0xc]
        R.push((R.edi >>> 0)); // 5e1c08: push edi
        R.m.w32(((R.esp + 0x430) | 0) >>> 0, 0xffffffff); // 5e1c09: mov dword ptr [esp + 0x430], 0xffffffff
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5e1c14: mov dword ptr [edx + 8], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5e1c17: call 0x9452ca
        R.push((R.esi >>> 0)); // 5e1c1c: push esi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 5e1c1d: call 0x9452ca
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e1c22: mov eax, dword ptr [ebp + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e1c25: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5e1c28: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e1c2b: test ecx, ecx
        if (!R.zf) { pc = 0x5e1c9a; continue; } // 5e1c2d: jne 0x5e1c9a
        pc = 0x5e1c2f; continue;
      case 0x5e1c2f:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 5e1c2f: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x324) | 0)) | 0; // 5e1c36: lea edx, [esp + 0x324]
        R.push((R.ecx >>> 0)); // 5e1c3d: push ecx
        R.push((R.edx >>> 0)); // 5e1c3e: push edx
        R.push(0x0); // 5e1c3f: push 0
        R.push(0x0); // 5e1c41: push 0
        R.push(0x9cd640); // 5e1c43: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e1c48: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e1c4d: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 5e1c50: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x324) | 0)) | 0; // 5e1c57: lea ecx, [esp + 0x324]
        R.push(0x35e); // 5e1c5e: push 0x35e
        R.push((R.eax >>> 0)); // 5e1c63: push eax
        R.push((R.ecx >>> 0)); // 5e1c64: push ecx
        pc = 0x5e1c65; continue;
      case 0x5e1c65:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e1c65: call 0x90d130
        R.push((R.eax >>> 0)); // 5e1c6a: push eax
        R.push(0x9870e8); // 5e1c6b: push 0x9870e8
        R.push(0xae24d0); // 5e1c70: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e1c75: call 0x944c9f
        R.push(0x0); // 5e1c7a: push 0
        R.push(0xae24d0); // 5e1c7c: push 0xae24d0
        R.push(0x9870e0); // 5e1c81: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e1c86: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e1c8b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5e1c8e: mov dword ptr [0xb67a34], 0
        pc = 0x5e1ca8; continue; // 5e1c98: jmp 0x5e1ca8
      case 0x5e1c9a:
        R.push(0x0); // 5e1c9a: push 0
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 5e1c9c: call 0x51c800
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, 0x2); // 5e1ca1: mov dword ptr [ebp + 0x30], 2
        pc = 0x5e1ca8; continue;
      case 0x5e1ca8:
        R.ecx = (R.m.u32(((R.esp + 0x424) | 0) >>> 0)) | 0; // 5e1ca8: mov ecx, dword ptr [esp + 0x424]
        R.edi = (R.pop()) | 0; // 5e1caf: pop edi
        R.esi = (R.pop()) | 0; // 5e1cb0: pop esi
        R.ebp = (R.pop()) | 0; // 5e1cb1: pop ebp
        R.ebx = (R.pop()) | 0; // 5e1cb2: pop ebx
        /* fs */ // 5e1cb3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x420, 32)) | 0; // 5e1cba: add esp, 0x420
        return R.ret(0); // 5e1cc0: ret 
      default: throw new Error(`f_5e18a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
