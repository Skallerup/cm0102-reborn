// 0x8c2180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4196a0=1tc, 4cf5a0=1tc, 4d01e0=1tc, 53c590=3, 540980=0, 54a110=0t, 5563f0=1tc, 5e8290=9, 600a50=7, 68d1b0=0t, 842080=2tc, 842b00=2tc, 843e10=4tc, 84aeb0=2tc, 85a470=2tc, 85a850=3c, 85add0=2c, 86da20=3tc, 8c2f50=1tc, 8c6220=3tc, 8c6db0=1c, 8cb810=1tc, 8d8e90=8tc, 8e1f10=2c, 8e23d0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c2180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c2180;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c2180:
        R.eax = (0) | 0; // 8c2180: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8c2186: push -1
        R.push(0x963beb); // 8c2188: push 0x963beb
        R.push((R.eax >>> 0)); // 8c218d: push eax
        /* fs */ // 8c218e: mov dword ptr fs:[0], esp
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2195: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.sub((R.esp >>> 0), 0x23c, 32)) | 0; // 8c2199: sub esp, 0x23c
        R.push((R.ebx >>> 0)); // 8c219f: push ebx
        R.push((R.ebp >>> 0)); // 8c21a0: push ebp
        R.push((R.esi >>> 0)); // 8c21a1: push esi
        R.push((R.edi >>> 0)); // 8c21a2: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c21a3: xor edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c21a5: mov ebp, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c21a7: cmp eax, edi
        if (!R.cL) { pc = 0x8c21db; continue; } // 8c21a9: jge 0x8c21db
        pc = 0x8c21ab; continue;
      case 0x8c21ab:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 8c21ab: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 8c21af: lea ecx, [esp + 0x14c]
        R.push((R.eax >>> 0)); // 8c21b6: push eax
        R.push((R.ecx >>> 0)); // 8c21b7: push ecx
        R.push((R.edi >>> 0)); // 8c21b8: push edi
        R.push((R.edi >>> 0)); // 8c21b9: push edi
        R.push(0xa8d514); // 8c21ba: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c21bf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c21c4: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 8c21c7: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 8c21cb: lea eax, [esp + 0x14c]
        R.push(0xe0c); // 8c21d2: push 0xe0c
        R.push((R.edx >>> 0)); // 8c21d7: push edx
        R.push((R.eax >>> 0)); // 8c21d8: push eax
        pc = 0x8c220e; continue; // 8c21d9: jmp 0x8c220e
      case 0x8c21db:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x4) | 0) >>> 0), 32); // 8c21db: cmp eax, dword ptr [ebp + 4]
        if (R.cL) { pc = 0x8c2241; continue; } // 8c21de: jl 0x8c2241
        pc = 0x8c21e0; continue;
      case 0x8c21e0:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 8c21e0: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 8c21e7: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 8c21eb: push ecx
        R.push((R.edx >>> 0)); // 8c21ec: push edx
        R.push((R.edi >>> 0)); // 8c21ed: push edi
        R.push((R.edi >>> 0)); // 8c21ee: push edi
        R.push(0xa8d514); // 8c21ef: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c21f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c21f9: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 8c21fc: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8c2203: lea ecx, [esp + 0x4c]
        R.push(0xe11); // 8c2207: push 0xe11
        R.push((R.eax >>> 0)); // 8c220c: push eax
        R.push((R.ecx >>> 0)); // 8c220d: push ecx
        pc = 0x8c220e; continue;
      case 0x8c220e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c220e: call 0x90d130
        R.push((R.eax >>> 0)); // 8c2213: push eax
        R.push(0x9870e8); // 8c2214: push 0x9870e8
        R.push(0xae24d0); // 8c2219: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c221e: call 0x944c9f
        R.push((R.edi >>> 0)); // 8c2223: push edi
        R.push(0xae24d0); // 8c2224: push 0xae24d0
        R.push(0x9870e0); // 8c2229: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c222e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c2233: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8c2236: mov dword ptr [0xb67a34], edi
        pc = 0x8c28a1; continue; // 8c223c: jmp 0x8c28a1
      case 0x8c2241:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c2241: mov edx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8c2244: mov esi, dword ptr [edx + eax*4]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 8c2247: cmp esi, edi
        if (R.zf) { pc = 0x8c28a1; continue; } // 8c2249: je 0x8c28a1
        pc = 0x8c224f; continue;
      case 0x8c224f:
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 8c224f: mov ebx, dword ptr [esp + 0x25c]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2256: mov ecx, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x0); // 8c2259: mov byte ptr [esi + 0x2e], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c225d: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c225f: cmp eax, ecx
        if (!R.zf) { pc = 0x8c22d8; continue; } // 8c2261: jne 0x8c22d8
        pc = 0x8c2263; continue;
      case 0x8c2263:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2263: mov eax, dword ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2266: mov cl, byte ptr [esp + 0x268]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x2); // 8c226d: mov byte ptr [esi + 0x10], 2
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c2271: mov byte ptr [esi + 0x11], cl
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2274: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c227a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c227d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2280: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2282: add ecx, eax
        R.push((R.ebx >>> 0)); // 8c2284: push ebx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x2); // 8c2285: mov byte ptr [esp + 0x1c], 2
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c228a: lea edi, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c228d: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2293: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2298: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c229a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c22cb; continue; } // 8c229f: je 0x8c22cb
        pc = 0x8c22a1; continue;
      case 0x8c22a1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c22a1: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c22a4: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c22a7: cmp dl, 5
        if (R.zf) { pc = 0x8c22cb; continue; } // 8c22aa: je 0x8c22cb
        pc = 0x8c22ac; continue;
      case 0x8c22ac:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c22ac: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c22af: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c22b5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c22b8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c22bb: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c22bd: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c22bf: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c22c2: mov dword ptr [esp + 0x1c], eax
        pc = 0x8c23e6; continue; // 8c22c6: jmp 0x8c23e6
      case 0x8c22cb:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 8c22cb: mov dword ptr [esp + 0x1c], 0
        pc = 0x8c23e6; continue; // 8c22d3: jmp 0x8c23e6
      case 0x8c22d8:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c22d8: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c22db: cmp eax, edi
        if (R.zf) { pc = 0x8c237f; continue; } // 8c22dd: je 0x8c237f
        pc = 0x8c22e3; continue;
      case 0x8c22e3:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c22e3: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c22e6: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c22e9: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c22ec: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c22f1: cmp eax, edi
        if (R.zf) { pc = 0x8c23e2; continue; } // 8c22f3: je 0x8c23e2
        pc = 0x8c22f9; continue;
      case 0x8c22f9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c22f9: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c22fb: mov ecx, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8c22fd: cmp edx, ecx
        if (R.zf) { pc = 0x8c2312; continue; } // 8c22ff: je 0x8c2312
        pc = 0x8c2301; continue;
      case 0x8c2301:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2301: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2304: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c2309: cmp eax, edi
        if (!R.zf) { pc = 0x8c22f9; continue; } // 8c230b: jne 0x8c22f9
        pc = 0x8c230d; continue;
      case 0x8c230d:
        pc = 0x8c23e2; continue; // 8c230d: jmp 0x8c23e2
      case 0x8c2312:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2312: mov cl, byte ptr [esp + 0x268]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 8c2319: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c231d: mov byte ptr [eax + 6], cl
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2320: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2323: mov ecx, dword ptr [0xae23bc]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x2); // 8c2329: mov byte ptr [esp + 0x18], 2
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c232e: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2331: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2334: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c2337: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c233a: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c2340: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2341: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2346: mov ecx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c234c: cmp eax, edi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c234e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c2367; continue; } // 8c2353: je 0x8c2367
        pc = 0x8c2355; continue;
      case 0x8c2355:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c2355: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2358: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c235b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c235e: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c2360: add eax, ecx
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 8c2362: lea edi, [eax + edx*4]
        pc = 0x8c2369; continue; // 8c2365: jmp 0x8c2369
      case 0x8c2367:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c2367: xor edi, edi
        pc = 0x8c2369; continue;
      case 0x8c2369:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2369: mov eax, dword ptr [esi + 8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c236c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c236f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2372: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2374: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c2376: lea eax, [ecx + edx*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c2379: mov dword ptr [esp + 0x1c], eax
        pc = 0x8c23e6; continue; // 8c237d: jmp 0x8c23e6
      case 0x8c237f:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 8c237f: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 8c2386: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 8c238a: push ecx
        R.push((R.edx >>> 0)); // 8c238b: push edx
        R.push(0x0); // 8c238c: push 0
        R.push(0x0); // 8c238e: push 0
        R.push(0xa8d514); // 8c2390: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c2395: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c239a: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 8c239d: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8c23a4: lea ecx, [esp + 0x4c]
        R.push(0xe4d); // 8c23a8: push 0xe4d
        R.push((R.eax >>> 0)); // 8c23ad: push eax
        R.push((R.ecx >>> 0)); // 8c23ae: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c23af: call 0x90d130
        R.push((R.eax >>> 0)); // 8c23b4: push eax
        R.push(0x9870e8); // 8c23b5: push 0x9870e8
        R.push(0xae24d0); // 8c23ba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c23bf: call 0x944c9f
        R.push(0x0); // 8c23c4: push 0
        R.push(0xae24d0); // 8c23c6: push 0xae24d0
        R.push(0x9870e0); // 8c23cb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c23d0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c23d5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8c23d8: mov dword ptr [0xb67a34], 0
        pc = 0x8c23e2; continue;
      case 0x8c23e2:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c23e2: mov edi, dword ptr [esp + 0x14]
        pc = 0x8c23e6; continue;
      case 0x8c23e6:
        R.sub(R.m.u8(((R.esi + 0x1f) | 0) >>> 0), 0x1, 8); // 8c23e6: cmp byte ptr [esi + 0x1f], 1
        if (!R.zf) { pc = 0x8c2879; continue; } // 8c23ea: jne 0x8c2879
        pc = 0x8c23f0; continue;
      case 0x8c23f0:
        R.push(0x0); // 8c23f0: push 0
        R.push(0x0); // 8c23f2: push 0
        R.push((R.edi >>> 0)); // 8c23f4: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8c23f5: mov dword ptr [esp + 0x20], 0
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 8c23fd: call 0x53c590
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c2402: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c2405: add esp, 0xc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8c2408: inc edx
        R.sub((R.edx >>> 0), 0x32, 32); // 8c2409: cmp edx, 0x32
        if (R.cLE) { pc = 0x8c241c; continue; } // 8c240c: jle 0x8c241c
        pc = 0x8c240e; continue;
      case 0x8c240e:
        R.eax = (0x4) | 0; // 8c240e: mov eax, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c2413: mov dword ptr [esp + 0x14], eax
        pc = 0x8c24a0; continue; // 8c2417: jmp 0x8c24a0
      case 0x8c241c:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8c241c: mov edx, dword ptr [edi + 0x53]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8c241f: mov byte ptr [esp + 0x13], 0
        R.eax = (((R.ebp + 0x8ac) | 0)) | 0; // 8c2424: lea eax, [ebp + 0x8ac]
        pc = 0x8c242a; continue;
      case 0x8c242a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c242a: mov ecx, dword ptr [eax]
        R.sub(R.m.u32(((R.ecx + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8c242c: cmp dword ptr [ecx + 0xa], edx
        if (R.zf) { pc = 0x8c2445; continue; } // 8c242f: je 0x8c2445
        pc = 0x8c2431; continue;
      case 0x8c2431:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2431: mov cl, byte ptr [esp + 0x13]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8c2435: add eax, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c2438: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1c, 8); // 8c243a: cmp cl, 0x1c
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c243d: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x8c242a; continue; } // 8c2441: jl 0x8c242a
        pc = 0x8c2443; continue;
      case 0x8c2443:
        pc = 0x8c2493; continue; // 8c2443: jmp 0x8c2493
      case 0x8c2445:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2445: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2447: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c2449: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x8c2493; continue; } // 8c244d: je 0x8c2493
        pc = 0x8c244f; continue;
      case 0x8c244f:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c244f: mov edx, dword ptr [eax]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8c2451: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8c2455: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2456: mov eax, dword ptr [esi + 0xc]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2459: mov ebx, dword ptr [0xae23b4]
        R.push(0x0); // 8c245f: push 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2461: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c2464: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2467: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c246d: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c2470: lea eax, [ecx + eax*2]
        R.push((R.eax >>> 0)); // 8c2473: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2474: mov eax, dword ptr [esi + 8]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2477: add ebx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2479: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c247c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c247f: add ecx, eax
        R.eax = (((R.ebx + R.ecx * 4) | 0)) | 0; // 8c2481: lea eax, [ebx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c2484: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 8c2488: push eax
        R.callInd(R.m.u32(((R.edx + 0x20) | 0) >>> 0)); // 8c2489: call dword ptr [edx + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 8c248c: mov ebx, dword ptr [esp + 0x25c]
        pc = 0x8c2493; continue;
      case 0x8c2493:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2493: mov eax, dword ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8c2497: test ax, ax
        if (R.zf) { pc = 0x8c260b; continue; } // 8c249a: je 0x8c260b
        pc = 0x8c24a0; continue;
      case 0x8c24a0:
        R.push((R.eax >>> 0)); // 8c24a0: push eax
        R.push((R.esi >>> 0)); // 8c24a1: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c24a2: mov ecx, ebp
        R.call(0x8e23d0, { n: 2, thisEcx: false, calleeClean: true }); // 8c24a4: call 0x8e23d0
        R.push((R.esi >>> 0)); // 8c24a9: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c24aa: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8c24ac: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c24b0: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c24b5: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c24b8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c24bb: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c24be: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c24c4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c24c7: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c24cc: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c24cf: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c24d0: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c24d5: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c24db: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c24e0: test eax, eax
        if (R.zf) { pc = 0x8c24f6; continue; } // 8c24e2: je 0x8c24f6
        pc = 0x8c24e4; continue;
      case 0x8c24e4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c24e4: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c24e7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c24ea: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c24ed: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c24ef: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c24f1: lea ebx, [eax + edx*4]
        pc = 0x8c24f8; continue; // 8c24f4: jmp 0x8c24f8
      case 0x8c24f6:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c24f6: xor ebx, ebx
        pc = 0x8c24f8; continue;
      case 0x8c24f8:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c24f8: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c24fb: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c24fc: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c24fe: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2501: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2504: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c2506: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2509: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c250f: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c2510: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2515: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2518: test eax, eax
        if (R.zf) { pc = 0x8c255b; continue; } // 8c251a: je 0x8c255b
        pc = 0x8c251c; continue;
      case 0x8c251c:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c251c: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c251f: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2522: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2525: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c252a: test eax, eax
        if (R.zf) { pc = 0x8c255b; continue; } // 8c252c: je 0x8c255b
        pc = 0x8c252e; continue;
      case 0x8c252e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c252e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2530: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2536: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2539: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c253c: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c253f: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2542: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c2548: push edx
        R.push((R.ebx >>> 0)); // 8c2549: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c254a: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c254f: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2552: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2557: test eax, eax
        if (!R.zf) { pc = 0x8c252e; continue; } // 8c2559: jne 0x8c252e
        pc = 0x8c255b; continue;
      case 0x8c255b:
        R.push(0x0); // 8c255b: push 0
        R.push(0x5); // 8c255d: push 5
        R.push((R.esi >>> 0)); // 8c255f: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2560: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c2562: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2567: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c256a: cmp al, 2
        if (R.zf) { pc = 0x8c2586; continue; } // 8c256c: je 0x8c2586
        pc = 0x8c256e; continue;
      case 0x8c256e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c256e: cmp al, 3
        if (R.zf) { pc = 0x8c2586; continue; } // 8c2570: je 0x8c2586
        pc = 0x8c2572; continue;
      case 0x8c2572:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2572: cmp al, 0x14
        if (R.zf) { pc = 0x8c2586; continue; } // 8c2574: je 0x8c2586
        pc = 0x8c2576; continue;
      case 0x8c2576:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2576: cmp al, 0xf
        if (R.zf) { pc = 0x8c258a; continue; } // 8c2578: je 0x8c258a
        pc = 0x8c257a; continue;
      case 0x8c257a:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c257a: cmp al, 0x10
        if (R.zf) { pc = 0x8c2586; continue; } // 8c257c: je 0x8c2586
        pc = 0x8c257e; continue;
      case 0x8c257e:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c257e: cmp al, 4
        if (!R.zf) { pc = 0x8c28a1; continue; } // 8c2580: jne 0x8c28a1
        pc = 0x8c2586; continue;
      case 0x8c2586:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2586: cmp al, 0xf
        if (!R.zf) { pc = 0x8c2594; continue; } // 8c2588: jne 0x8c2594
        pc = 0x8c258a; continue;
      case 0x8c258a:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c258a: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c28a1; continue; } // 8c258e: jb 0x8c28a1
        pc = 0x8c2594; continue;
      case 0x8c2594:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c2594: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2596: test eax, eax
        if (R.zf) { pc = 0x8c25eb; continue; } // 8c2598: je 0x8c25eb
        pc = 0x8c259a; continue;
      case 0x8c259a:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c259a: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c259d: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c25a0: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c25a2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c25a7: test eax, eax
        if (R.zf) { pc = 0x8c25eb; continue; } // 8c25a9: je 0x8c25eb
        pc = 0x8c25ab; continue;
      case 0x8c25ab:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c25ab: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c25ad: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8c25b0: mov ecx, dword ptr [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c25b3: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c25b6: cmp al, 2
        if (R.zf) { pc = 0x8c25d2; continue; } // 8c25b8: je 0x8c25d2
        pc = 0x8c25ba; continue;
      case 0x8c25ba:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c25ba: cmp al, 3
        if (R.zf) { pc = 0x8c25d2; continue; } // 8c25bc: je 0x8c25d2
        pc = 0x8c25be; continue;
      case 0x8c25be:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c25be: cmp al, 0x14
        if (R.zf) { pc = 0x8c25d2; continue; } // 8c25c0: je 0x8c25d2
        pc = 0x8c25c2; continue;
      case 0x8c25c2:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c25c2: cmp al, 0xf
        if (R.zf) { pc = 0x8c25d6; continue; } // 8c25c4: je 0x8c25d6
        pc = 0x8c25c6; continue;
      case 0x8c25c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c25c6: cmp al, 0x10
        if (R.zf) { pc = 0x8c25d2; continue; } // 8c25c8: je 0x8c25d2
        pc = 0x8c25ca; continue;
      case 0x8c25ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c25ca: cmp al, 4
        if (!R.zf) { pc = 0x8c28a1; continue; } // 8c25cc: jne 0x8c28a1
        pc = 0x8c25d2; continue;
      case 0x8c25d2:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c25d2: cmp al, 0xf
        if (!R.zf) { pc = 0x8c25e0; continue; } // 8c25d4: jne 0x8c25e0
        pc = 0x8c25d6; continue;
      case 0x8c25d6:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c25d6: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8c28a1; continue; } // 8c25da: jb 0x8c28a1
        pc = 0x8c25e0; continue;
      case 0x8c25e0:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c25e0: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c25e2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c25e7: test eax, eax
        if (!R.zf) { pc = 0x8c25ab; continue; } // 8c25e9: jne 0x8c25ab
        pc = 0x8c25eb; continue;
      case 0x8c25eb:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c25eb: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c25ee: mov edx, dword ptr [ebp + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c25f4: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8c25f7: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c25fa: test al, 1
        if (R.zf) { pc = 0x8c28a1; continue; } // 8c25fc: je 0x8c28a1
        pc = 0x8c2602; continue;
      case 0x8c2602:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c2602: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c2604: mov byte ptr [ecx], al
        pc = 0x8c28a1; continue; // 8c2606: jmp 0x8c28a1
      case 0x8c260b:
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8c260b: mov eax, dword ptr [esp + 0x264]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2612: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8c2614: push eax
        R.push((R.esi >>> 0)); // 8c2615: push esi
        R.call(0x8e1f10, { n: 2, thisEcx: false, calleeClean: true }); // 8c2616: call 0x8e1f10
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c261b: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c261e: mov edx, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8c2624: mov byte ptr [esp + 0x13], 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2629: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c262c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c262f: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2631: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c2633: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 8c2636: mov ecx, dword ptr [edx + ecx*4 + 0x53]
        R.eax = (((R.ebp + 0x8ac) | 0)) | 0; // 8c263a: lea eax, [ebp + 0x8ac]
        pc = 0x8c2640; continue;
      case 0x8c2640:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2640: mov edx, dword ptr [eax]
        R.sub(R.m.u32(((R.edx + 0xa) | 0) >>> 0), (R.ecx >>> 0), 32); // 8c2642: cmp dword ptr [edx + 0xa], ecx
        if (R.zf) { pc = 0x8c265b; continue; } // 8c2645: je 0x8c265b
        pc = 0x8c2647; continue;
      case 0x8c2647:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2647: mov dl, byte ptr [esp + 0x13]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8c264b: add eax, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c264e: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x1c, 8); // 8c2650: cmp dl, 0x1c
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c2653: mov byte ptr [esp + 0x13], dl
        if (R.cL) { pc = 0x8c2640; continue; } // 8c2657: jl 0x8c2640
        pc = 0x8c2659; continue;
      case 0x8c2659:
        pc = 0x8c2676; continue; // 8c2659: jmp 0x8c2676
      case 0x8c265b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c265b: mov ecx, dword ptr [eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c265d: test ecx, ecx
        if (R.zf) { pc = 0x8c2676; continue; } // 8c265f: je 0x8c2676
        pc = 0x8c2661; continue;
      case 0x8c2661:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2661: mov al, byte ptr [esi + 0x1f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c2664: test al, al
        if (!R.zf) { pc = 0x8c2670; continue; } // 8c2666: jne 0x8c2670
        pc = 0x8c2668; continue;
      case 0x8c2668:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c2668: mov eax, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 8c266a: push esi
        R.callInd(R.m.u32(((R.eax + 0x4) | 0) >>> 0)); // 8c266b: call dword ptr [eax + 4]
        pc = 0x8c2676; continue; // 8c266e: jmp 0x8c2676
      case 0x8c2670:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c2670: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 8c2672: push esi
        R.callInd(R.m.u32(((R.edx + 0x8) | 0) >>> 0)); // 8c2673: call dword ptr [edx + 8]
        pc = 0x8c2676; continue;
      case 0x8c2676:
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 8c2676: mov eax, dword ptr [esp + 0x264]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c267d: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c2683: push eax
        R.call(0x4d01e0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2684: call 0x4d01e0
        R.sub(R.m.u8(((R.ebx + 0x6d) | 0) >>> 0), 0x2, 8); // 8c2689: cmp byte ptr [ebx + 0x6d], 2
        if (!R.zf) { pc = 0x8c2693; continue; } // 8c268d: jne 0x8c2693
        pc = 0x8c268f; continue;
      case 0x8c268f:
        R.m.w8(((R.ebx + 0x6d) | 0) >>> 0, 0x10); // 8c268f: mov byte ptr [ebx + 0x6d], 0x10
        pc = 0x8c2693; continue;
      case 0x8c2693:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2693: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 8c2697: push edi
        R.push((R.ecx >>> 0)); // 8c2698: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 8c2699: mov ecx, dword ptr [0xdd7f00]
        R.push((R.ebx >>> 0)); // 8c269f: push ebx
        R.call(0x86da20, { n: 3, thisEcx: true, calleeClean: true }); // 8c26a0: call 0x86da20
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c26a5: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edi >>> 0)); // 8c26ab: push edi
        R.push((R.ebx >>> 0)); // 8c26ac: push ebx
        R.call(0x842080, { n: 2, thisEcx: true, calleeClean: true }); // 8c26ad: call 0x842080
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c26b2: test al, al
        if (R.zf) { pc = 0x8c26c7; continue; } // 8c26b4: je 0x8c26c7
        pc = 0x8c26b6; continue;
      case 0x8c26b6:
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c26b6: mov ecx, dword ptr [ebp + 0x856]
        R.push(0x0); // 8c26bc: push 0
        R.push(0x5); // 8c26be: push 5
        R.push((R.edi >>> 0)); // 8c26c0: push edi
        R.push((R.ebx >>> 0)); // 8c26c1: push ebx
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c26c2: call 0x843e10
        pc = 0x8c26c7; continue;
      case 0x8c26c7:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c26c7: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c26ca: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c26d0: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c26d3: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c26d6: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c26d9: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 8c26dc: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 8c26e2: push edx
        R.call(0x5563f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c26e3: call 0x5563f0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c26e8: mov eax, dword ptr [esi + 0xc]
        R.push(0x0); // 8c26eb: push 0
        R.push((R.edi >>> 0)); // 8c26ed: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c26ee: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c26f1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c26f4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c26f7: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c26fc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c26ff: push ecx
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c2700: mov ecx, dword ptr [0xdd7ef0]
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 8c2706: call 0x85a850
        R.push(0x1); // 8c270b: push 1
        R.push((R.ebx >>> 0)); // 8c270d: push ebx
        R.call(0x540980, { n: 0, thisEcx: false, calleeClean: false }); // 8c270e: call 0x540980
        R.push(0x0); // 8c2713: push 0
        R.push(0x0); // 8c2715: push 0
        R.push(0x1); // 8c2717: push 1
        R.push(0x0); // 8c2719: push 0
        R.push((R.edi >>> 0)); // 8c271b: push edi
        R.call(0x600a50, { n: 7, thisEcx: false, calleeClean: false }); // 8c271c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c2721: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2724: test eax, eax
        if (!R.zf) { pc = 0x8c2746; continue; } // 8c2726: jne 0x8c2746
        pc = 0x8c2728; continue;
      case 0x8c2728:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c2728: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 8c272e: push eax
        R.push((R.edi >>> 0)); // 8c272f: push edi
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 8c2730: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2735: test eax, eax
        if (R.zf) { pc = 0x8c2746; continue; } // 8c2737: je 0x8c2746
        pc = 0x8c2739; continue;
      case 0x8c2739:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c2739: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebx >>> 0)); // 8c273f: push ebx
        R.push((R.edi >>> 0)); // 8c2740: push edi
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 8c2741: call 0x85a470
        pc = 0x8c2746; continue;
      case 0x8c2746:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8c2746: mov ecx, dword ptr [0xad9c6c]
        R.push((R.ebx >>> 0)); // 8c274c: push ebx
        R.call(0x4196a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c274d: call 0x4196a0
        R.ecx = (((R.esp + 0x41) | 0)) | 0; // 8c2752: lea ecx, [esp + 0x41]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c2756: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c275b: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c275f: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 8c2761: mov dword ptr [esp + 0x34], edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8c2765: lea edx, [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2769: mov ecx, dword ptr [eax]
        R.push(0xae2c90); // 8c276b: push 0xae2c90
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 8c2770: mov dword ptr [esp + 0x3c], ecx
        R.push((R.edx >>> 0)); // 8c2774: push edx
        R.ecx = (((R.esp + 0x49) | 0)) | 0; // 8c2775: lea ecx, [esp + 0x49]
        R.m.w32(((R.esp + 0x25c) | 0) >>> 0, 0x0); // 8c2779: mov dword ptr [esp + 0x25c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c2784: call 0x417c10
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c2789: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c278b: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c278e: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8c2792: mov eax, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8c2795: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8c2798: mov dword ptr [esp + 0x28], edx
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8c279c: mov ecx, dword ptr [eax + 0x33]
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8c279f: mov edx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 8c27a2: mov dword ptr [esp + 0x2c], ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c27a6: lea ecx, [esp + 0x24]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8c27aa: mov eax, dword ptr [edx + 0x33]
        R.push((R.ecx >>> 0)); // 8c27ad: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c27ae: mov ecx, ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 8c27b0: mov dword ptr [esp + 0x34], eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x2); // 8c27b4: mov byte ptr [esp + 0x44], 2
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 8c27b9: mov dword ptr [esp + 0x40], 0
        R.call(0x8cb810, { n: 1, thisEcx: true, calleeClean: true }); // 8c27c1: call 0x8cb810
        R.push(0x0); // 8c27c6: push 0
        R.push(0x5); // 8c27c8: push 5
        R.push((R.esi >>> 0)); // 8c27ca: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c27cb: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x14); // 8c27cd: mov byte ptr [esi + 0x2c], 0x14
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c27d1: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c27d6: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c27d9: cmp al, 2
        if (R.zf) { pc = 0x8c27f1; continue; } // 8c27db: je 0x8c27f1
        pc = 0x8c27dd; continue;
      case 0x8c27dd:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c27dd: cmp al, 3
        if (R.zf) { pc = 0x8c27f1; continue; } // 8c27df: je 0x8c27f1
        pc = 0x8c27e1; continue;
      case 0x8c27e1:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c27e1: cmp al, 0x14
        if (R.zf) { pc = 0x8c27f1; continue; } // 8c27e3: je 0x8c27f1
        pc = 0x8c27e5; continue;
      case 0x8c27e5:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c27e5: cmp al, 0xf
        if (R.zf) { pc = 0x8c27f5; continue; } // 8c27e7: je 0x8c27f5
        pc = 0x8c27e9; continue;
      case 0x8c27e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c27e9: cmp al, 0x10
        if (R.zf) { pc = 0x8c27f1; continue; } // 8c27eb: je 0x8c27f1
        pc = 0x8c27ed; continue;
      case 0x8c27ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c27ed: cmp al, 4
        if (!R.zf) { pc = 0x8c2861; continue; } // 8c27ef: jne 0x8c2861
        pc = 0x8c27f1; continue;
      case 0x8c27f1:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c27f1: cmp al, 0xf
        if (!R.zf) { pc = 0x8c27fb; continue; } // 8c27f3: jne 0x8c27fb
        pc = 0x8c27f5; continue;
      case 0x8c27f5:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c27f5: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c2861; continue; } // 8c27f9: jb 0x8c2861
        pc = 0x8c27fb; continue;
      case 0x8c27fb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c27fb: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c27fd: test eax, eax
        if (R.zf) { pc = 0x8c284a; continue; } // 8c27ff: je 0x8c284a
        pc = 0x8c2801; continue;
      case 0x8c2801:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c2801: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c2804: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c2807: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2809: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c280e: test eax, eax
        if (R.zf) { pc = 0x8c284a; continue; } // 8c2810: je 0x8c284a
        pc = 0x8c2812; continue;
      case 0x8c2812:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2812: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c2814: mov ecx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c2817: mov ecx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c281a: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c281d: cmp al, 2
        if (R.zf) { pc = 0x8c2835; continue; } // 8c281f: je 0x8c2835
        pc = 0x8c2821; continue;
      case 0x8c2821:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c2821: cmp al, 3
        if (R.zf) { pc = 0x8c2835; continue; } // 8c2823: je 0x8c2835
        pc = 0x8c2825; continue;
      case 0x8c2825:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2825: cmp al, 0x14
        if (R.zf) { pc = 0x8c2835; continue; } // 8c2827: je 0x8c2835
        pc = 0x8c2829; continue;
      case 0x8c2829:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2829: cmp al, 0xf
        if (R.zf) { pc = 0x8c2839; continue; } // 8c282b: je 0x8c2839
        pc = 0x8c282d; continue;
      case 0x8c282d:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c282d: cmp al, 0x10
        if (R.zf) { pc = 0x8c2835; continue; } // 8c282f: je 0x8c2835
        pc = 0x8c2831; continue;
      case 0x8c2831:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c2831: cmp al, 4
        if (!R.zf) { pc = 0x8c2861; continue; } // 8c2833: jne 0x8c2861
        pc = 0x8c2835; continue;
      case 0x8c2835:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2835: cmp al, 0xf
        if (!R.zf) { pc = 0x8c283f; continue; } // 8c2837: jne 0x8c283f
        pc = 0x8c2839; continue;
      case 0x8c2839:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c2839: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8c2861; continue; } // 8c283d: jb 0x8c2861
        pc = 0x8c283f; continue;
      case 0x8c283f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c283f: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2841: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2846: test eax, eax
        if (!R.zf) { pc = 0x8c2812; continue; } // 8c2848: jne 0x8c2812
        pc = 0x8c284a; continue;
      case 0x8c284a:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c284a: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c284d: mov eax, dword ptr [ebp + 0x86e]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 8c2853: lea ecx, [eax + edx*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2856: mov al, byte ptr [eax + edx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c2859: test al, 1
        if (R.zf) { pc = 0x8c2861; continue; } // 8c285b: je 0x8c2861
        pc = 0x8c285d; continue;
      case 0x8c285d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c285d: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c285f: mov byte ptr [ecx], al
        pc = 0x8c2861; continue;
      case 0x8c2861:
        R.push((R.esi >>> 0)); // 8c2861: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2862: mov ecx, ebp
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c2864: call 0x8c6db0
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2869: mov ecx, dword ptr [ebp + 0x856]
        R.push(0x1); // 8c286f: push 1
        R.push((R.ebx >>> 0)); // 8c2871: push ebx
        R.call(0x842b00, { n: 2, thisEcx: true, calleeClean: true }); // 8c2872: call 0x842b00
        pc = 0x8c28a1; continue; // 8c2877: jmp 0x8c28a1
      case 0x8c2879:
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 8c2879: mov ecx, dword ptr [esp + 0x26c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c2880: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2884: mov eax, dword ptr [esp + 0x1c]
        R.push(0x0); // 8c2888: push 0
        R.push((R.ecx >>> 0)); // 8c288a: push ecx
        R.push(0x0); // 8c288b: push 0
        R.push((R.esi >>> 0)); // 8c288d: push esi
        R.push((R.edx >>> 0)); // 8c288e: push edx
        R.push((R.eax >>> 0)); // 8c288f: push eax
        R.push((R.edi >>> 0)); // 8c2890: push edi
        R.push((R.ebx >>> 0)); // 8c2891: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2892: mov ecx, ebp
        R.call(0x8d8e90, { n: 8, thisEcx: true, calleeClean: true }); // 8c2894: call 0x8d8e90
        R.push((R.esi >>> 0)); // 8c2899: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c289a: mov ecx, ebp
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c289c: call 0x8c2f50
        pc = 0x8c28a1; continue;
      case 0x8c28a1:
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 8c28a1: mov ecx, dword ptr [esp + 0x24c]
        R.edi = (R.pop()) | 0; // 8c28a8: pop edi
        R.esi = (R.pop()) | 0; // 8c28a9: pop esi
        R.ebp = (R.pop()) | 0; // 8c28aa: pop ebp
        R.ebx = (R.pop()) | 0; // 8c28ab: pop ebx
        /* fs */ // 8c28ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x248, 32)) | 0; // 8c28b3: add esp, 0x248
        return R.ret(5); // 8c28b9: ret 0x14
      default: throw new Error(`f_8c2180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
