// 0x448260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4485d0=0t, 448620=0t, 448670=0t, 450d40=5t, 54a110=0t, 645800=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448260;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448260:
        R.push(0xffffffff); // 448260: push -1
        R.push(0x955441); // 448262: push 0x955441
        R.eax = (0) | 0; // 448267: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 44826d: push eax
        /* fs */ // 44826e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 448275: sub esp, 8
        R.push((R.esi >>> 0)); // 448278: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 448279: mov esi, ecx
        R.push((R.edi >>> 0)); // 44827b: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 44827c: mov dword ptr [esp + 8], esi
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 448280: lea ecx, [esi + 0x12]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 448283: call 0x54a110
        R.ecx = (((R.esi + 0x35) | 0)) | 0; // 448288: lea ecx, [esi + 0x35]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 44828b: mov dword ptr [esp + 0x18], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 448293: call 0x54a110
        R.ecx = (((R.esi + 0x58) | 0)) | 0; // 448298: lea ecx, [esi + 0x58]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 44829b: mov byte ptr [esp + 0x18], 1
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482a0: call 0x645800
        R.ecx = (((R.esi + 0x7d) | 0)) | 0; // 4482a5: lea ecx, [esi + 0x7d]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x2); // 4482a8: mov byte ptr [esp + 0x18], 2
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482ad: call 0x645800
        R.ecx = (((R.esi + 0x9c) | 0)) | 0; // 4482b2: lea ecx, [esi + 0x9c]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x3); // 4482b8: mov byte ptr [esp + 0x18], 3
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482bd: call 0x645800
        R.ecx = (((R.esi + 0xbb) | 0)) | 0; // 4482c2: lea ecx, [esi + 0xbb]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 4482c8: mov byte ptr [esp + 0x18], 4
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482cd: call 0x645800
        R.ecx = (((R.esi + 0xda) | 0)) | 0; // 4482d2: lea ecx, [esi + 0xda]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x5); // 4482d8: mov byte ptr [esp + 0x18], 5
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482dd: call 0x645800
        R.ecx = (((R.esi + 0xf9) | 0)) | 0; // 4482e2: lea ecx, [esi + 0xf9]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x6); // 4482e8: mov byte ptr [esp + 0x18], 6
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 4482ed: call 0x645800
        R.ecx = (((R.esi + 0x118) | 0)) | 0; // 4482f2: lea ecx, [esi + 0x118]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x7); // 4482f8: mov byte ptr [esp + 0x18], 7
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 4482fd: call 0x448670
        R.ecx = (((R.esi + 0x12c) | 0)) | 0; // 448302: lea ecx, [esi + 0x12c]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x8); // 448308: mov byte ptr [esp + 0x18], 8
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 44830d: call 0x448670
        R.ecx = (((R.esi + 0x140) | 0)) | 0; // 448312: lea ecx, [esi + 0x140]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x9); // 448318: mov byte ptr [esp + 0x18], 9
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 44831d: call 0x448670
        R.ecx = (((R.esi + 0x154) | 0)) | 0; // 448322: lea ecx, [esi + 0x154]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xa); // 448328: mov byte ptr [esp + 0x18], 0xa
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 44832d: call 0x448670
        R.ecx = (((R.esi + 0x169) | 0)) | 0; // 448332: lea ecx, [esi + 0x169]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xb); // 448338: mov byte ptr [esp + 0x18], 0xb
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 44833d: call 0x450d40
        R.ecx = (((R.esi + 0x184) | 0)) | 0; // 448342: lea ecx, [esi + 0x184]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xc); // 448348: mov byte ptr [esp + 0x18], 0xc
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 44834d: call 0x450d40
        R.edi = (((R.esi + 0x19e) | 0)) | 0; // 448352: lea edi, [esi + 0x19e]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xd); // 448358: mov byte ptr [esp + 0x18], 0xd
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 44835d: mov dword ptr [esp + 0xc], edi
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 448361: lea ecx, [edi + 1]
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 448364: call 0x450d40
        R.ecx = (((R.edi + 0x19) | 0)) | 0; // 448369: lea ecx, [edi + 0x19]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xe); // 44836c: mov byte ptr [esp + 0x18], 0xe
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 448371: call 0x645800
        R.ecx = (((R.esi + 0x1d7) | 0)) | 0; // 448376: lea ecx, [esi + 0x1d7]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xf); // 44837c: mov byte ptr [esp + 0x18], 0xf
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 448381: call 0x450d40
        R.ecx = (((R.esi + 0x1f5) | 0)) | 0; // 448386: lea ecx, [esi + 0x1f5]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x10); // 44838c: mov byte ptr [esp + 0x18], 0x10
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 448391: call 0x450d40
        R.ecx = (((R.esi + 0x211) | 0)) | 0; // 448396: lea ecx, [esi + 0x211]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x11); // 44839c: mov byte ptr [esp + 0x18], 0x11
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 4483a1: call 0x450d40
        R.ecx = (((R.esi + 0x22d) | 0)) | 0; // 4483a6: lea ecx, [esi + 0x22d]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x12); // 4483ac: mov byte ptr [esp + 0x18], 0x12
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 4483b1: call 0x450d40
        R.ecx = (((R.esi + 0x249) | 0)) | 0; // 4483b6: lea ecx, [esi + 0x249]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x13); // 4483bc: mov byte ptr [esp + 0x18], 0x13
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 4483c1: call 0x450d40
        R.ecx = (((R.esi + 0x263) | 0)) | 0; // 4483c6: lea ecx, [esi + 0x263]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x14); // 4483cc: mov byte ptr [esp + 0x18], 0x14
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 4483d1: call 0x450d40
        R.edi = (((R.esi + 0x27b) | 0)) | 0; // 4483d6: lea edi, [esi + 0x27b]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x15); // 4483dc: mov byte ptr [esp + 0x18], 0x15
        R.ecx = ((R.edi >>> 0)) | 0; // 4483e1: mov ecx, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 4483e3: mov dword ptr [esp + 0xc], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4483e7: call 0x54a110
        R.ecx = (((R.edi + 0x8) | 0)) | 0; // 4483ec: lea ecx, [edi + 8]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x16); // 4483ef: mov byte ptr [esp + 0x18], 0x16
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 4483f4: call 0x450d40
        R.ecx = (((R.edi + 0x20) | 0)) | 0; // 4483f9: lea ecx, [edi + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x17); // 4483fc: mov byte ptr [esp + 0x18], 0x17
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 448401: call 0x645800
        R.edi = (((R.esi + 0x2ba) | 0)) | 0; // 448406: lea edi, [esi + 0x2ba]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x18); // 44840c: mov byte ptr [esp + 0x18], 0x18
        R.ecx = ((R.edi >>> 0)) | 0; // 448411: mov ecx, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 448413: mov dword ptr [esp + 0xc], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 448417: call 0x54a110
        R.ecx = (((R.edi + 0x8) | 0)) | 0; // 44841c: lea ecx, [edi + 8]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x19); // 44841f: mov byte ptr [esp + 0x18], 0x19
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 448424: call 0x450d40
        R.ecx = (((R.edi + 0x20) | 0)) | 0; // 448429: lea ecx, [edi + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1a); // 44842c: mov byte ptr [esp + 0x18], 0x1a
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 448431: call 0x645800
        R.ecx = (((R.esi + 0x2fb) | 0)) | 0; // 448436: lea ecx, [esi + 0x2fb]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1b); // 44843c: mov byte ptr [esp + 0x18], 0x1b
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 448441: call 0x450d40
        R.ecx = (((R.esi + 0x313) | 0)) | 0; // 448446: lea ecx, [esi + 0x313]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1c); // 44844c: mov byte ptr [esp + 0x18], 0x1c
        R.call(0x4485d0, { n: 0, thisEcx: true, calleeClean: false }); // 448451: call 0x4485d0
        R.ecx = (((R.esi + 0x33c) | 0)) | 0; // 448456: lea ecx, [esi + 0x33c]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1d); // 44845c: mov byte ptr [esp + 0x18], 0x1d
        R.call(0x448620, { n: 0, thisEcx: true, calleeClean: false }); // 448461: call 0x448620
        R.ecx = (((R.esi + 0x371) | 0)) | 0; // 448466: lea ecx, [esi + 0x371]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1e); // 44846c: mov byte ptr [esp + 0x18], 0x1e
        R.call(0x450d40, { n: 5, thisEcx: true, calleeClean: false }); // 448471: call 0x450d40
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 448476: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.esi >>> 0)) | 0; // 44847a: mov eax, esi
        R.edi = (R.pop()) | 0; // 44847c: pop edi
        R.esi = (R.pop()) | 0; // 44847d: pop esi
        /* fs */ // 44847e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 448485: add esp, 0x14
        return R.ret(0); // 448488: ret 
      default: throw new Error(`f_448260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
