// 0x8c91e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 8cb0f0=2tc, 8cb340=4tc, 8cb4f0=1tc, 8cb590=1tc, 8cb630=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c91e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c91e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c91e0:
        R.push((R.ebx >>> 0)); // 8c91e0: push ebx
        R.push((R.ebp >>> 0)); // 8c91e1: push ebp
        R.push((R.esi >>> 0)); // 8c91e2: push esi
        R.push((R.edi >>> 0)); // 8c91e3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c91e4: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 8c91e8: mov esi, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c91ea: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c91ed: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c91f0: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8c91f3: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c91f6: mov ecx, dword ptr [0xae23bc]
        R.ebp = (((R.ecx + R.edx * 2) | 0)) | 0; // 8c91fc: lea ebp, [ecx + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c91ff: mov edx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.edx + R.eax * 8) | 0) >>> 0) & 0x8, 8); // 8c9205: test byte ptr [edx + eax*8], 8
        if (R.zf) { pc = 0x8c921c; continue; } // 8c9209: je 0x8c921c
        pc = 0x8c920b; continue;
      case 0x8c920b:
        R.push((R.edi >>> 0)); // 8c920b: push edi
        R.push((R.ebp >>> 0)); // 8c920c: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c920d: mov ecx, esi
        R.call(0x8cb0f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c920f: call 0x8cb0f0
        R.push((R.ebp >>> 0)); // 8c9214: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9215: mov ecx, esi
        R.call(0x8cb4f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9217: call 0x8cb4f0
        pc = 0x8c921c; continue;
      case 0x8c921c:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c921c: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c921f: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x2, 8); // 8c9225: test byte ptr [ecx + eax*8], 2
        if (R.zf) { pc = 0x8c9252; continue; } // 8c9229: je 0x8c9252
        pc = 0x8c922b; continue;
      case 0x8c922b:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c922b: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9231: lea edx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 8c9234: push edi
        R.push(0x2); // 8c9235: push 2
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9237: lea eax, [eax + edx*2]
        R.push(0xffffffff); // 8c923a: push -1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c923c: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c923f: lea edx, [ecx + eax*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9242: mov ecx, esi
        R.push((R.edx >>> 0)); // 8c9244: push edx
        R.call(0x8cb340, { n: 4, thisEcx: true, calleeClean: true }); // 8c9245: call 0x8cb340
        R.push((R.ebp >>> 0)); // 8c924a: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c924b: mov ecx, esi
        R.call(0x8cb590, { n: 1, thisEcx: true, calleeClean: true }); // 8c924d: call 0x8cb590
        pc = 0x8c9252; continue;
      case 0x8c9252:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c9252: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c9255: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x4, 8); // 8c925b: test byte ptr [ecx + eax*8], 4
        if (R.zf) { pc = 0x8c9288; continue; } // 8c925f: je 0x8c9288
        pc = 0x8c9261; continue;
      case 0x8c9261:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9261: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9267: lea edx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 8c926a: push edi
        R.push(0x5); // 8c926b: push 5
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c926d: lea eax, [eax + edx*2]
        R.push(0xffffffff); // 8c9270: push -1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9272: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c9275: lea edx, [ecx + eax*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9278: mov ecx, esi
        R.push((R.edx >>> 0)); // 8c927a: push edx
        R.call(0x8cb340, { n: 4, thisEcx: true, calleeClean: true }); // 8c927b: call 0x8cb340
        R.push((R.ebp >>> 0)); // 8c9280: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9281: mov ecx, esi
        R.call(0x8cb630, { n: 1, thisEcx: true, calleeClean: true }); // 8c9283: call 0x8cb630
        pc = 0x8c9288; continue;
      case 0x8c9288:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c9288: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c928b: test eax, eax
        if (R.zf) { pc = 0x8c937d; continue; } // 8c928d: je 0x8c937d
        pc = 0x8c9293; continue;
      case 0x8c9293:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c9293: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c9296: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c9299: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c929c: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c92a1: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c92a3: test ebx, ebx
        if (R.zf) { pc = 0x8c937d; continue; } // 8c92a5: je 0x8c937d
        pc = 0x8c92ab; continue;
      case 0x8c92ab:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c92ab: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c92ad: mov edx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.edx + R.eax * 8) | 0) >>> 0) & 0x8, 8); // 8c92b3: test byte ptr [edx + eax*8], 8
        if (R.zf) { pc = 0x8c92db; continue; } // 8c92b7: je 0x8c92db
        pc = 0x8c92b9; continue;
      case 0x8c92b9:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c92b9: lea ecx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 8c92bc: push edi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c92bd: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c92c0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c92c3: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c92c8: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c92cb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c92cc: mov ecx, esi
        R.call(0x8cb0f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c92ce: call 0x8cb0f0
        R.push((R.ebp >>> 0)); // 8c92d3: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c92d4: mov ecx, esi
        R.call(0x8cb4f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c92d6: call 0x8cb4f0
        pc = 0x8c92db; continue;
      case 0x8c92db:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c92db: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c92dd: mov edx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.edx + R.eax * 8) | 0) >>> 0) & 0x2, 8); // 8c92e3: test byte ptr [edx + eax*8], 2
        if (R.zf) { pc = 0x8c9323; continue; } // 8c92e7: je 0x8c9323
        pc = 0x8c92e9; continue;
      case 0x8c92e9:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c92e9: lea ecx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 8c92ec: push edi
        R.push(0x2); // 8c92ed: push 2
        R.push(0xffffffff); // 8c92ef: push -1
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c92f1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c92f4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c92f7: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c92fc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c92ff: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9300: mov ecx, esi
        R.call(0x8cb340, { n: 4, thisEcx: true, calleeClean: true }); // 8c9302: call 0x8cb340
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c9307: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9309: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c930f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9312: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9315: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c9318: lea edx, [ecx + eax*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c931b: mov ecx, esi
        R.push((R.edx >>> 0)); // 8c931d: push edx
        R.call(0x8cb590, { n: 1, thisEcx: true, calleeClean: true }); // 8c931e: call 0x8cb590
        pc = 0x8c9323; continue;
      case 0x8c9323:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c9323: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c9325: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x4, 8); // 8c932b: test byte ptr [ecx + eax*8], 4
        if (R.zf) { pc = 0x8c936b; continue; } // 8c932f: je 0x8c936b
        pc = 0x8c9331; continue;
      case 0x8c9331:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c9331: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9337: lea edx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 8c933a: push edi
        R.push(0x5); // 8c933b: push 5
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c933d: lea eax, [eax + edx*2]
        R.push(0xffffffff); // 8c9340: push -1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9342: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c9345: lea edx, [ecx + eax*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9348: mov ecx, esi
        R.push((R.edx >>> 0)); // 8c934a: push edx
        R.call(0x8cb340, { n: 4, thisEcx: true, calleeClean: true }); // 8c934b: call 0x8cb340
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c9350: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9352: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c9355: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9358: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c935b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9360: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c9363: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c9364: mov ecx, esi
        R.call(0x8cb630, { n: 1, thisEcx: true, calleeClean: true }); // 8c9366: call 0x8cb630
        pc = 0x8c936b; continue;
      case 0x8c936b:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c936b: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c936e: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c9373: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c9375: test ebx, ebx
        if (!R.zf) { pc = 0x8c92ab; continue; } // 8c9377: jne 0x8c92ab
        pc = 0x8c937d; continue;
      case 0x8c937d:
        R.edi = (R.pop()) | 0; // 8c937d: pop edi
        R.esi = (R.pop()) | 0; // 8c937e: pop esi
        R.ebp = (R.pop()) | 0; // 8c937f: pop ebp
        R.ebx = (R.pop()) | 0; // 8c9380: pop ebx
        return R.ret(1); // 8c9381: ret 4
      default: throw new Error(`f_8c91e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
