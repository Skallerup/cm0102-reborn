// 0x568290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 77ac30=3tc, 90d130=0, 944c9f=6, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_568290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x568290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x568290:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 568290: mov eax, dword ptr [0xae2900]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 568295: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x1, 32); // 56829b: cmp eax, 1
        R.m.w32(((0xae28fc) | 0) >>> 0, 0x0); // 56829e: mov dword ptr [0xae28fc], 0
        if (!R.cf) { pc = 0x56830f; continue; } // 5682a8: jae 0x56830f
        pc = 0x5682aa; continue;
      case 0x5682aa:
        R.eax = (((R.esp) | 0)) | 0; // 5682aa: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5682ae: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5682b5: push eax
        R.push((R.ecx >>> 0)); // 5682b6: push ecx
        R.push(0x0); // 5682b7: push 0
        R.push(0x0); // 5682b9: push 0
        R.push(0x9c3734); // 5682bb: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5682c0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5682c5: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 5682c8: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5682cc: lea eax, [esp + 0x100]
        R.push(0x85); // 5682d3: push 0x85
        R.push((R.edx >>> 0)); // 5682d8: push edx
        R.push((R.eax >>> 0)); // 5682d9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5682da: call 0x90d130
        R.push((R.eax >>> 0)); // 5682df: push eax
        R.push(0x9870e8); // 5682e0: push 0x9870e8
        R.push(0xae24d0); // 5682e5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5682ea: call 0x944c9f
        R.push(0x0); // 5682ef: push 0
        R.push(0xae24d0); // 5682f1: push 0xae24d0
        R.push(0x9870e0); // 5682f6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5682fb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 568300: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 568303: mov dword ptr [0xb67a34], 0
        pc = 0x568323; continue; // 56830d: jmp 0x568323
      case 0x56830f:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56830f: mov ecx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x5); // 568315: mov byte ptr [ecx], 5
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 568318: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56831d: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56831e: mov dword ptr [0xae28fc], eax
        pc = 0x568323; continue;
      case 0x568323:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 568323: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 568328: mov ecx, dword ptr [0xae2900]
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 56832e: lea edx, [eax + 1]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 568331: cmp edx, ecx
        if (R.cBE) { pc = 0x56839a; continue; } // 568333: jbe 0x56839a
        pc = 0x568335; continue;
      case 0x568335:
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 568335: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 56833c: lea ecx, [esp]
        R.push((R.eax >>> 0)); // 568340: push eax
        R.push((R.ecx >>> 0)); // 568341: push ecx
        R.push(0x0); // 568342: push 0
        R.push(0x0); // 568344: push 0
        R.push(0x9c3734); // 568346: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56834b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 568350: add esp, 0x14
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 568353: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 56835a: lea eax, [esp]
        R.push(0x85); // 56835e: push 0x85
        R.push((R.edx >>> 0)); // 568363: push edx
        R.push((R.eax >>> 0)); // 568364: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 568365: call 0x90d130
        R.push((R.eax >>> 0)); // 56836a: push eax
        R.push(0x9870e8); // 56836b: push 0x9870e8
        R.push(0xae24d0); // 568370: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 568375: call 0x944c9f
        R.push(0x0); // 56837a: push 0
        R.push(0xae24d0); // 56837c: push 0xae24d0
        R.push(0x9870e0); // 568381: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 568386: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56838b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 56838e: mov dword ptr [0xb67a34], 0
        pc = 0x5683b5; continue; // 568398: jmp 0x5683b5
      case 0x56839a:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56839a: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5683a0: mov cl, byte ptr [esp + 0x20c]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5683a7: mov byte ptr [eax + edx], cl
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5683aa: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5683af: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5683b0: mov dword ptr [0xae28fc], eax
        pc = 0x5683b5; continue;
      case 0x5683b5:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5683b5: mov eax, dword ptr [esp + 0x208]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5683bc: mov ecx, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5683c2: mov edx, dword ptr [0xae28f8]
        R.push((R.eax >>> 0)); // 5683c8: push eax
        R.push((R.ecx >>> 0)); // 5683c9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5683ca: mov ecx, dword ptr [esp + 0x20c]
        R.push((R.edx >>> 0)); // 5683d1: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 5683d2: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5683d7: test eax, eax
        if (!R.zf) { pc = 0x568461; continue; } // 5683d9: jne 0x568461
        pc = 0x5683df; continue;
      case 0x5683df:
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5683df: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 5683e6: lea ecx, [esp]
        R.push((R.eax >>> 0)); // 5683ea: push eax
        R.push((R.ecx >>> 0)); // 5683eb: push ecx
        R.push(0x0); // 5683ec: push 0
        R.push(0x0); // 5683ee: push 0
        R.push(0x9c36ec); // 5683f0: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5683f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5683fa: add esp, 0x14
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5683fd: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 568404: lea eax, [esp]
        R.push(0xc52); // 568408: push 0xc52
        R.push((R.edx >>> 0)); // 56840d: push edx
        R.push((R.eax >>> 0)); // 56840e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56840f: call 0x90d130
        R.push((R.eax >>> 0)); // 568414: push eax
        R.push(0x9870e8); // 568415: push 0x9870e8
        R.push(0xae24d0); // 56841a: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 56841f: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 568424: add esp, 0x18
        R.push(0x9c3814); // 568427: push 0x9c3814
        R.push(0xae28bc); // 56842c: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 568431: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 568436: add esp, 8
        R.push(0xae24d0); // 568439: push 0xae24d0
        R.push(0x9c37b0); // 56843e: push 0x9c37b0
        R.push(0xae26c4); // 568443: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 568448: call 0x66f4e0
        R.push(0x0); // 56844d: push 0
        R.push(0xae26c4); // 56844f: push 0xae26c4
        R.push(0xae28bc); // 568454: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 568459: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 56845e: add esp, 0x18
        pc = 0x568461; continue;
      case 0x568461:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 568461: add esp, 0x200
        return R.ret(3); // 568467: ret 0xc
      default: throw new Error(`f_568290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
