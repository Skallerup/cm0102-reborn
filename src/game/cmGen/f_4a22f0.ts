// 0x4a22f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 9452ca=1t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a22f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a22f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4a22f0:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 4a22f0: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 4a22f3: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 4a22f4: mov ebx, ecx
        R.push((R.esi >>> 0)); // 4a22f6: push esi
        R.push((R.edi >>> 0)); // 4a22f7: push edi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4a22f8: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a22fa: test eax, eax
        if (R.zf) { pc = 0x4a2438; continue; } // 4a22fc: je 0x4a2438
        pc = 0x4a2302; continue;
      case 0x4a2302:
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4a2302: mov edx, dword ptr [ebx + 8]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 4a2305: mov edi, dword ptr [esp + 0x3c]
        R.push(0x8b4e00); // 4a2309: push 0x8b4e00
        R.push(0x1c); // 4a230e: push 0x1c
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a2310: mov ecx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 4a2312: push edx
        R.push((R.eax >>> 0)); // 4a2313: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4a2314: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 4a2318: push eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 4a2319: mov dword ptr [esp + 0x30], ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 4a231d: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 4a2322: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a2324: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4a2327: test esi, esi
        if (R.zf) { pc = 0x4a2438; continue; } // 4a2329: je 0x4a2438
        pc = 0x4a232f; continue;
      case 0x4a232f:
        R.ecx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a232f: movsx ecx, word ptr [esi + 4]
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, (R.ecx >>> 0)); // 4a2333: mov dword ptr [edi + 0x19], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2336: mov dx, word ptr [esi + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a233a: mov ax, word ptr [esi + 6]
        R.push((R.edx >>> 0)); // 4a233e: push edx
        R.push((R.eax >>> 0)); // 4a233f: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4a2340: lea ecx, [esp + 0x14]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4a2344: call 0x549ef0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4a2349: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4a234d: push eax
        R.push((R.ecx >>> 0)); // 4a234e: push ecx
        R.ecx = (((R.edi + 0x1d) | 0)) | 0; // 4a234f: lea ecx, [edi + 0x1d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a2352: call 0x417c10
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4a2357: lea edx, [esp + 0x14]
        R.push(0xae2c90); // 4a235b: push 0xae2c90
        R.push((R.edx >>> 0)); // 4a2360: push edx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4a2361: lea ecx, [edi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a2364: call 0x417c10
        R.eax = (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a2369: movsx eax, word ptr [esi + 0xa]
        R.m.w32(((R.edi + 0x2d) | 0) >>> 0, (R.eax >>> 0)); // 4a236d: mov dword ptr [edi + 0x2d], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2370: mov cx, word ptr [esi + 0xe]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a2374: mov dx, word ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 4a2378: push ecx
        R.push((R.edx >>> 0)); // 4a2379: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4a237a: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4a237e: call 0x549ef0
        R.push((R.eax >>> 0)); // 4a2383: push eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a2384: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4a2388: push eax
        R.ecx = (((R.edi + 0x31) | 0)) | 0; // 4a2389: lea ecx, [edi + 0x31]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a238c: call 0x417c10
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4a2391: lea ecx, [esp + 0x14]
        R.push(0xae2c90); // 4a2395: push 0xae2c90
        R.push((R.ecx >>> 0)); // 4a239a: push ecx
        R.ecx = (((R.edi + 0x39) | 0)) | 0; // 4a239b: lea ecx, [edi + 0x39]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a239e: call 0x417c10
        R.edx = (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a23a3: movsx edx, word ptr [esi + 0x10]
        R.m.w32(((R.edi + 0x41) | 0) >>> 0, (R.edx >>> 0)); // 4a23a7: mov dword ptr [edi + 0x41], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a23aa: mov ax, word ptr [esi + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a23ae: mov cx, word ptr [esi + 0x12]
        R.push((R.eax >>> 0)); // 4a23b2: push eax
        R.push((R.ecx >>> 0)); // 4a23b3: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4a23b4: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4a23b8: call 0x549ef0
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4a23bd: lea edx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4a23c1: push eax
        R.push((R.edx >>> 0)); // 4a23c2: push edx
        R.ecx = (((R.edi + 0x45) | 0)) | 0; // 4a23c3: lea ecx, [edi + 0x45]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a23c6: call 0x417c10
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4a23cb: lea eax, [esp + 0x14]
        R.push(0xae2c90); // 4a23cf: push 0xae2c90
        R.push((R.eax >>> 0)); // 4a23d4: push eax
        R.ecx = (((R.edi + 0x4d) | 0)) | 0; // 4a23d5: lea ecx, [edi + 0x4d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a23d8: call 0x417c10
        R.ecx = (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a23dd: movsx ecx, word ptr [esi + 0x16]
        R.m.w32(((R.edi + 0x55) | 0) >>> 0, (R.ecx >>> 0)); // 4a23e1: mov dword ptr [edi + 0x55], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a23e4: mov dx, word ptr [esi + 0x1a]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a23e8: mov ax, word ptr [esi + 0x18]
        R.push((R.edx >>> 0)); // 4a23ec: push edx
        R.push((R.eax >>> 0)); // 4a23ed: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4a23ee: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4a23f2: call 0x549ef0
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4a23f7: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4a23fb: push eax
        R.push((R.ecx >>> 0)); // 4a23fc: push ecx
        R.ecx = (((R.edi + 0x59) | 0)) | 0; // 4a23fd: lea ecx, [edi + 0x59]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a2400: call 0x417c10
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4a2405: lea edx, [esp + 0x14]
        R.push(0xae2c90); // 4a2409: push 0xae2c90
        R.push((R.edx >>> 0)); // 4a240e: push edx
        R.ecx = (((R.edi + 0x61) | 0)) | 0; // 4a240f: lea ecx, [edi + 0x61]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a2412: call 0x417c10
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4a2417: mov eax, dword ptr [ebx + 8]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4a241a: dec eax
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4a241b: mov dword ptr [ebx + 8], eax
        if (!R.zf) { pc = 0x4a2438; continue; } // 4a241e: jne 0x4a2438
        pc = 0x4a2420; continue;
      case 0x4a2420:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4a2420: mov eax, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 4a2422: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4a2423: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a2428: add esp, 4
        R.m.w32(((R.ebx) | 0) >>> 0, 0x0); // 4a242b: mov dword ptr [ebx], 0
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, 0x0); // 4a2431: mov dword ptr [ebx + 4], 0
        pc = 0x4a2438; continue;
      case 0x4a2438:
        R.edi = (R.pop()) | 0; // 4a2438: pop edi
        R.esi = (R.pop()) | 0; // 4a2439: pop esi
        R.ebx = (R.pop()) | 0; // 4a243a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 4a243b: add esp, 0x2c
        return R.ret(1); // 4a243e: ret 4
      default: throw new Error(`f_4a22f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
