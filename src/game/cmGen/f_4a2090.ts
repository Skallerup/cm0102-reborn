// 0x4a2090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a2090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a2090;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a2090:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4a2090: sub esp, 0x200
        R.push((R.esi >>> 0)); // 4a2096: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a2097: mov esi, ecx
        R.push((R.edi >>> 0)); // 4a2099: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4a209a: xor edi, edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a209c: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a209e: cmp eax, edi
        if (R.zf) { pc = 0x4a20b3; continue; } // 4a20a0: je 0x4a20b3
        pc = 0x4a20a2; continue;
      case 0x4a20a2:
        R.push((R.eax >>> 0)); // 4a20a2: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4a20a3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a20a8: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 4a20ab: mov dword ptr [esi], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 4a20ad: mov dword ptr [esi + 4], edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 4a20b0: mov dword ptr [esi + 8], edi
        pc = 0x4a20b3; continue;
      case 0x4a20b3:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a20b3: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a20b6: cmp eax, edi
        if (R.zf) { pc = 0x4a22e2; continue; } // 4a20b8: je 0x4a22e2
        pc = 0x4a20be; continue;
      case 0x4a20be:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4a20be: lea ecx, [eax*8]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a20c5: mov dword ptr [esi + 4], eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a20c8: sub ecx, eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 4a20ca: mov dword ptr [esi + 8], edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 4a20cd: shl ecx, 2
        R.push((R.ecx >>> 0)); // 4a20d0: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4a20d1: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a20d6: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a20d9: cmp eax, edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4a20db: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x4a2147; continue; } // 4a20dd: jne 0x4a2147
        pc = 0x4a20df; continue;
      case 0x4a20df:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4a20df: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 4a20e3: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 4a20ea: push edx
        R.push((R.eax >>> 0)); // 4a20eb: push eax
        R.push((R.edi >>> 0)); // 4a20ec: push edi
        R.push((R.edi >>> 0)); // 4a20ed: push edi
        R.push(0x99ca94); // 4a20ee: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a20f3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a20f8: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4a20fb: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 4a20ff: lea edx, [esp + 0x108]
        R.push(0x5f7); // 4a2106: push 0x5f7
        R.push((R.ecx >>> 0)); // 4a210b: push ecx
        R.push((R.edx >>> 0)); // 4a210c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a210d: call 0x90d130
        R.push((R.eax >>> 0)); // 4a2112: push eax
        R.push(0x9870e8); // 4a2113: push 0x9870e8
        R.push(0xae24d0); // 4a2118: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a211d: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a2122: push edi
        R.push(0xae24d0); // 4a2123: push 0xae24d0
        R.push(0x9870e0); // 4a2128: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a212d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a2132: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a2135: mov dword ptr [0xb67a34], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 4a213b: mov dword ptr [esi + 4], edi
        R.edi = (R.pop()) | 0; // 4a213e: pop edi
        R.esi = (R.pop()) | 0; // 4a213f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a2140: add esp, 0x200
        return R.ret(0); // 4a2146: ret 
      case 0x4a2147:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a2147: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a214a: xor edx, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a214c: cmp eax, edi
        if (R.cLE) { pc = 0x4a22c9; continue; } // 4a214e: jle 0x4a22c9
        pc = 0x4a2154; continue;
      case 0x4a2154:
        R.push((R.ebx >>> 0)); // 4a2154: push ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a2155: xor eax, eax
        pc = 0x4a2157; continue;
      case 0x4a2157:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2157: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a215a: mov edi, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.eax + R.edi) | 0) >>> 0)) | 0; // 4a215d: mov edi, dword ptr [eax + edi]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2160: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2167: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a2169: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, (R.edi >>> 0)); // 4a216b: mov dword ptr [ecx + ebx*4], edi
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a216e: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a2171: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2174: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a217b: mov di, word ptr [eax + edi + 0x19]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2180: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a2182: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a2184: mov word ptr [ecx + ebx*4 + 4], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2189: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a218c: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a218f: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2196: mov di, word ptr [eax + edi + 0x1d]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a219b: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a219d: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x6) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a219f: mov word ptr [ecx + ebx*4 + 6], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a21a4: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a21a7: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a21aa: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a21b1: mov di, word ptr [eax + edi + 0x1f]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a21b6: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a21b8: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a21ba: mov word ptr [ecx + ebx*4 + 8], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a21bf: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a21c2: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a21c5: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a21cc: mov di, word ptr [eax + edi + 0x2d]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a21d1: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a21d3: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a21d5: mov word ptr [ecx + ebx*4 + 0xa], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a21da: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a21dd: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a21e0: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x31) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a21e7: mov di, word ptr [eax + edi + 0x31]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a21ec: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a21ee: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0xc) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a21f0: mov word ptr [ecx + ebx*4 + 0xc], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a21f5: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a21f8: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a21fb: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2202: mov di, word ptr [eax + edi + 0x33]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2207: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a2209: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0xe) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a220b: mov word ptr [ecx + ebx*4 + 0xe], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2210: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a2213: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2216: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a221d: mov di, word ptr [eax + edi + 0x41]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2222: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a2224: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a2226: mov word ptr [ecx + ebx*4 + 0x10], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a222b: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a222e: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2231: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x45) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2238: mov di, word ptr [eax + edi + 0x45]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a223d: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a223f: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x12) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a2241: mov word ptr [ecx + ebx*4 + 0x12], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2246: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a2249: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a224c: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x47) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2253: mov di, word ptr [eax + edi + 0x47]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2258: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a225a: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x14) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a225c: mov word ptr [ecx + ebx*4 + 0x14], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a2261: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a2264: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2267: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x55) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a226e: mov di, word ptr [eax + edi + 0x55]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2273: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a2275: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x16) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a2277: mov word ptr [ecx + ebx*4 + 0x16], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a227c: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a227f: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a2282: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a2289: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a228b: mov ecx, dword ptr [esi]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x59) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a228d: mov di, word ptr [eax + edi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0x76, 32)) | 0; // 4a2292: add eax, 0x76
        R.m.w16(((R.ecx + R.ebx * 4 + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a2295: mov word ptr [ecx + ebx*4 + 0x18], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a229a: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a229d: mov edi, dword ptr [esi + 0xc]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 4a22a0: lea ebx, [ecx*8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + -0x1b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a22a7: mov di, word ptr [eax + edi - 0x1b]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a22ac: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a22ae: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebx * 4 + 0x1a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 4a22b0: mov word ptr [ecx + ebx*4 + 0x1a], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a22b5: mov ecx, dword ptr [esi + 8]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a22b8: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4a22b9: inc edx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a22ba: mov dword ptr [esi + 8], ecx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a22bd: mov ecx, dword ptr [esi + 0x14]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a22c0: cmp edx, ecx
        if (R.cL) { pc = 0x4a2157; continue; } // 4a22c2: jl 0x4a2157
        pc = 0x4a22c8; continue;
      case 0x4a22c8:
        R.ebx = (R.pop()) | 0; // 4a22c8: pop ebx
        pc = 0x4a22c9; continue;
      case 0x4a22c9:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a22c9: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a22cc: mov edx, dword ptr [esi]
        R.push(0x8b4e00); // 4a22ce: push 0x8b4e00
        R.push(0x1c); // 4a22d3: push 0x1c
        R.push((R.eax >>> 0)); // 4a22d5: push eax
        R.push((R.edx >>> 0)); // 4a22d6: push edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a22d7: mov dword ptr [esi + 4], eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a22da: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a22df: add esp, 0x10
        pc = 0x4a22e2; continue;
      case 0x4a22e2:
        R.edi = (R.pop()) | 0; // 4a22e2: pop edi
        R.esi = (R.pop()) | 0; // 4a22e3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4a22e4: add esp, 0x200
        return R.ret(0); // 4a22ea: ret 
      default: throw new Error(`f_4a2090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
