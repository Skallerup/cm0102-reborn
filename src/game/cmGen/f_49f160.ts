// 0x49f160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448670=0t, 450d40=0t, 49f390=0t, 49f3f0=5t, 54a110=0t, 645800=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f160;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49f160:
        R.push(0xffffffff); // 49f160: push -1
        R.push(0x9565d4); // 49f162: push 0x9565d4
        R.eax = (0) | 0; // 49f167: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f16d: push eax
        /* fs */ // 49f16e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 49f175: sub esp, 8
        R.push((R.esi >>> 0)); // 49f178: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f179: mov esi, ecx
        R.push((R.edi >>> 0)); // 49f17b: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 49f17c: mov dword ptr [esp + 8], esi
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 49f180: lea ecx, [esi + 0x29]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f183: call 0x54a110
        R.ecx = (((R.esi + 0x4c) | 0)) | 0; // 49f188: lea ecx, [esi + 0x4c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 49f18b: mov dword ptr [esp + 0x18], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f193: call 0x54a110
        R.ecx = (((R.esi + 0x75) | 0)) | 0; // 49f198: lea ecx, [esi + 0x75]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 49f19b: mov byte ptr [esp + 0x18], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f1a0: call 0x54a110
        R.ecx = (((R.esi + 0x94) | 0)) | 0; // 49f1a5: lea ecx, [esi + 0x94]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x2); // 49f1ab: mov byte ptr [esp + 0x18], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f1b0: call 0x54a110
        R.ecx = (((R.esi + 0xb3) | 0)) | 0; // 49f1b5: lea ecx, [esi + 0xb3]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x3); // 49f1bb: mov byte ptr [esp + 0x18], 3
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49f1c0: call 0x448670
        R.ecx = (((R.esi + 0xcb) | 0)) | 0; // 49f1c5: lea ecx, [esi + 0xcb]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 49f1cb: mov byte ptr [esp + 0x18], 4
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49f1d0: call 0x448670
        R.ecx = (((R.esi + 0xe3) | 0)) | 0; // 49f1d5: lea ecx, [esi + 0xe3]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x5); // 49f1db: mov byte ptr [esp + 0x18], 5
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49f1e0: call 0x448670
        R.ecx = (((R.esi + 0xfb) | 0)) | 0; // 49f1e5: lea ecx, [esi + 0xfb]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x6); // 49f1eb: mov byte ptr [esp + 0x18], 6
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49f1f0: call 0x448670
        R.ecx = (((R.esi + 0x124) | 0)) | 0; // 49f1f5: lea ecx, [esi + 0x124]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x7); // 49f1fb: mov byte ptr [esp + 0x18], 7
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f200: call 0x54a110
        R.edi = (((R.esi + 0x132) | 0)) | 0; // 49f205: lea edi, [esi + 0x132]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x8); // 49f20b: mov byte ptr [esp + 0x18], 8
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 49f210: mov dword ptr [esp + 0xc], edi
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 49f214: lea ecx, [edi + 1]
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 49f217: call 0x450d40
        R.ecx = (((R.edi + 0x19) | 0)) | 0; // 49f21c: lea ecx, [edi + 0x19]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x9); // 49f21f: mov byte ptr [esp + 0x18], 9
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 49f224: call 0x645800
        R.ecx = (((R.esi + 0x16b) | 0)) | 0; // 49f229: lea ecx, [esi + 0x16b]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xa); // 49f22f: mov byte ptr [esp + 0x18], 0xa
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 49f234: call 0x450d40
        R.ecx = (((R.esi + 0x18d) | 0)) | 0; // 49f239: lea ecx, [esi + 0x18d]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xb); // 49f23f: mov byte ptr [esp + 0x18], 0xb
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 49f244: call 0x450d40
        R.ecx = (((R.esi + 0x1ad) | 0)) | 0; // 49f249: lea ecx, [esi + 0x1ad]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xc); // 49f24f: mov byte ptr [esp + 0x18], 0xc
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 49f254: call 0x450d40
        R.ecx = (((R.esi + 0x1cd) | 0)) | 0; // 49f259: lea ecx, [esi + 0x1cd]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xd); // 49f25f: mov byte ptr [esp + 0x18], 0xd
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 49f264: call 0x450d40
        R.ecx = (((R.esi + 0x1eb) | 0)) | 0; // 49f269: lea ecx, [esi + 0x1eb]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xe); // 49f26f: mov byte ptr [esp + 0x18], 0xe
        R.call(0x49f390, { n: 0, thisEcx: true, calleeClean: false }); // 49f274: call 0x49f390
        R.ecx = (((R.esi + 0x22a) | 0)) | 0; // 49f279: lea ecx, [esi + 0x22a]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xf); // 49f27f: mov byte ptr [esp + 0x18], 0xf
        R.call(0x49f3f0, { n: 5, thisEcx: true, calleeClean: false }); // 49f284: call 0x49f3f0
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 49f289: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.esi >>> 0)) | 0; // 49f28d: mov eax, esi
        R.edi = (R.pop()) | 0; // 49f28f: pop edi
        R.esi = (R.pop()) | 0; // 49f290: pop esi
        /* fs */ // 49f291: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 49f298: add esp, 0x14
        return R.ret(0); // 49f29b: ret 
      default: throw new Error(`f_49f160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
