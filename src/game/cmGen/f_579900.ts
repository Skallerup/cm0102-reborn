// 0x579900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 767150=2tc, 7671c0=4tc, 86f950=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579900;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x579900:
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 579900: mov eax, dword ptr [0x9cf5bc]
        R.push((R.esi >>> 0)); // 579905: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 579906: mov esi, ecx
        R.push((R.eax >>> 0)); // 579908: push eax
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 579909: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86f950, { n: 1, thisEcx: true, calleeClean: true }); // 57990f: call 0x86f950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579914: test eax, eax
        if (R.zf) { pc = 0x57993b; continue; } // 579916: je 0x57993b
        pc = 0x579918; continue;
      case 0x579918:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 579918: mov ecx, dword ptr [0xdd7f00]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57991e: mov dx, word ptr [ecx + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579922: mov cl, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 579925: push edx
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 579926: mov edx, dword ptr [eax + 0x39]
        R.push((R.ecx >>> 0)); // 579929: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57992a: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57992c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57992e: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 579931: push ecx
        R.push((R.edx >>> 0)); // 579932: push edx
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 579933: mov ecx, dword ptr [eax + 0xc]
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 579936: call 0x7671c0
        pc = 0x57993b; continue;
      case 0x57993b:
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 57993b: mov ecx, dword ptr [0x9cf5c0]
        R.push((R.ecx >>> 0)); // 579941: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 579942: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86f950, { n: 1, thisEcx: true, calleeClean: true }); // 579948: call 0x86f950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57994d: test eax, eax
        if (R.zf) { pc = 0x579974; continue; } // 57994f: je 0x579974
        pc = 0x579951; continue;
      case 0x579951:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 579951: mov ecx, dword ptr [0xdd7f00]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579957: mov dx, word ptr [ecx + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57995b: mov cl, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 57995e: push edx
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 57995f: mov edx, dword ptr [eax + 0x39]
        R.push((R.ecx >>> 0)); // 579962: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 579963: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 579965: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579967: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 57996a: push ecx
        R.push((R.edx >>> 0)); // 57996b: push edx
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 57996c: mov ecx, dword ptr [eax + 0x24]
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 57996f: call 0x7671c0
        pc = 0x579974; continue;
      case 0x579974:
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 579974: mov ecx, dword ptr [0x9cf5c4]
        R.push((R.ecx >>> 0)); // 57997a: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 57997b: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86f950, { n: 1, thisEcx: true, calleeClean: true }); // 579981: call 0x86f950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579986: test eax, eax
        if (R.zf) { pc = 0x5799ad; continue; } // 579988: je 0x5799ad
        pc = 0x57998a; continue;
      case 0x57998a:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 57998a: mov ecx, dword ptr [0xdd7f00]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579990: mov dx, word ptr [ecx + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579994: mov cl, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 579997: push edx
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 579998: mov edx, dword ptr [eax + 0x39]
        R.push((R.ecx >>> 0)); // 57999b: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57999c: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57999e: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5799a0: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5799a3: push ecx
        R.push((R.edx >>> 0)); // 5799a4: push edx
        R.ecx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 5799a5: mov ecx, dword ptr [eax + 0x3c]
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 5799a8: call 0x7671c0
        pc = 0x5799ad; continue;
      case 0x5799ad:
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5799ad: mov ecx, dword ptr [0x9cf5c8]
        R.push((R.ecx >>> 0)); // 5799b3: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5799b4: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86f950, { n: 1, thisEcx: true, calleeClean: true }); // 5799ba: call 0x86f950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5799bf: test eax, eax
        if (R.zf) { pc = 0x5799e6; continue; } // 5799c1: je 0x5799e6
        pc = 0x5799c3; continue;
      case 0x5799c3:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5799c3: mov ecx, dword ptr [0xdd7f00]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5799c9: mov dx, word ptr [ecx + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5799cd: mov cl, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 5799d0: push edx
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 5799d1: mov edx, dword ptr [eax + 0x39]
        R.push((R.ecx >>> 0)); // 5799d4: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5799d5: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5799d7: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5799d9: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5799dc: push ecx
        R.push((R.edx >>> 0)); // 5799dd: push edx
        R.ecx = (R.m.u32(((R.eax + 0x54) | 0) >>> 0)) | 0; // 5799de: mov ecx, dword ptr [eax + 0x54]
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 5799e1: call 0x7671c0
        pc = 0x5799e6; continue;
      case 0x5799e6:
        R.ecx = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 5799e6: mov ecx, dword ptr [esi + 0xe]
        R.logic(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0) & 0x4, 8); // 5799e9: test byte ptr [ecx + 0x11c], 4
        if (R.zf) { pc = 0x579a2b; continue; } // 5799f0: je 0x579a2b
        pc = 0x5799f2; continue;
      case 0x5799f2:
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5799f2: mov edx, dword ptr [0x9cf69c]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5799f8: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 5799fe: push edx
        R.call(0x86f950, { n: 1, thisEcx: true, calleeClean: true }); // 5799ff: call 0x86f950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579a04: test eax, eax
        if (R.zf) { pc = 0x579a2b; continue; } // 579a06: je 0x579a2b
        pc = 0x579a08; continue;
      case 0x579a08:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 579a08: mov ecx, dword ptr [0xdd7f00]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579a0e: mov dx, word ptr [ecx + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579a12: mov cl, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 579a15: push edx
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 579a16: mov edx, dword ptr [eax + 0x39]
        R.push((R.ecx >>> 0)); // 579a19: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 579a1a: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 579a1c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a1e: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 579a21: push ecx
        R.push((R.edx >>> 0)); // 579a22: push edx
        R.ecx = (R.m.u32(((R.eax + 0x6c) | 0) >>> 0)) | 0; // 579a23: mov ecx, dword ptr [eax + 0x6c]
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 579a26: call 0x7671c0
        pc = 0x579a2b; continue;
      case 0x579a2b:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a2b: mov ecx, dword ptr [esi + 0xa]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a2e: mov edx, dword ptr [esi + 4]
        R.push(0xffffffff); // 579a31: push -1
        R.push((R.ecx >>> 0)); // 579a33: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 579a34: mov ecx, dword ptr [edx + 0x10]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a37: call 0x767150
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a3c: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a3f: mov eax, dword ptr [esi + 0xa]
        R.push(0x14); // 579a42: push 0x14
        R.push((R.eax >>> 0)); // 579a44: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 579a45: mov ecx, dword ptr [ecx + 0x14]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a48: call 0x767150
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a4d: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a50: mov edx, dword ptr [esi + 0xa]
        R.push(0xffffffff); // 579a53: push -1
        R.push((R.edx >>> 0)); // 579a55: push edx
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 579a56: mov ecx, dword ptr [eax + 0x28]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a59: call 0x767150
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a5e: mov ecx, dword ptr [esi + 0xa]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a61: mov edx, dword ptr [esi + 4]
        R.push(0x14); // 579a64: push 0x14
        R.push((R.ecx >>> 0)); // 579a66: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 579a67: mov ecx, dword ptr [edx + 0x2c]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a6a: call 0x767150
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a6f: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a72: mov eax, dword ptr [esi + 0xa]
        R.push(0xffffffff); // 579a75: push -1
        R.push((R.eax >>> 0)); // 579a77: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 579a78: mov ecx, dword ptr [ecx + 0x40]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a7b: call 0x767150
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a80: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a83: mov edx, dword ptr [esi + 0xa]
        R.push(0x14); // 579a86: push 0x14
        R.push((R.edx >>> 0)); // 579a88: push edx
        R.ecx = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 579a89: mov ecx, dword ptr [eax + 0x44]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a8c: call 0x767150
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579a91: mov ecx, dword ptr [esi + 0xa]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579a94: mov edx, dword ptr [esi + 4]
        R.push(0xffffffff); // 579a97: push -1
        R.push((R.ecx >>> 0)); // 579a99: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x58) | 0) >>> 0)) | 0; // 579a9a: mov ecx, dword ptr [edx + 0x58]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579a9d: call 0x767150
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579aa2: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579aa5: mov eax, dword ptr [esi + 0xa]
        R.push(0x14); // 579aa8: push 0x14
        R.push((R.eax >>> 0)); // 579aaa: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x5c) | 0) >>> 0)) | 0; // 579aab: mov ecx, dword ptr [ecx + 0x5c]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579aae: call 0x767150
        R.edx = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 579ab3: mov edx, dword ptr [esi + 0xe]
        R.logic(R.m.u8(((R.edx + 0x11c) | 0) >>> 0) & 0x4, 8); // 579ab6: test byte ptr [edx + 0x11c], 4
        if (R.zf) { pc = 0x579ae1; continue; } // 579abd: je 0x579ae1
        pc = 0x579abf; continue;
      case 0x579abf:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579abf: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579ac2: mov eax, dword ptr [esi + 0xa]
        R.push(0xffffffff); // 579ac5: push -1
        R.push((R.eax >>> 0)); // 579ac7: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x70) | 0) >>> 0)) | 0; // 579ac8: mov ecx, dword ptr [ecx + 0x70]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579acb: call 0x767150
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579ad0: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 579ad3: mov edx, dword ptr [esi + 0xa]
        R.push(0x14); // 579ad6: push 0x14
        R.push((R.edx >>> 0)); // 579ad8: push edx
        R.ecx = (R.m.u32(((R.eax + 0x74) | 0) >>> 0)) | 0; // 579ad9: mov ecx, dword ptr [eax + 0x74]
        R.call(0x767150, { n: 2, thisEcx: true, calleeClean: true }); // 579adc: call 0x767150
        pc = 0x579ae1; continue;
      case 0x579ae1:
        R.esi = (R.pop()) | 0; // 579ae1: pop esi
        return R.ret(0); // 579ae2: ret 
      default: throw new Error(`f_579900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
