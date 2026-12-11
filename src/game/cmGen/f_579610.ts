// 0x579610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 669340=1, 7672e0=1tc, 768310=1tc, 768940=3c, 768cf0=10c, 7698f0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579610;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x579610:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 579610: sub esp, 0x10
        R.push((R.esi >>> 0)); // 579613: push esi
        R.push((R.edi >>> 0)); // 579614: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 579615: mov edi, dword ptr [esp + 0x1c]
        R.push(0xffffffff); // 579619: push -1
        R.esi = ((R.ecx >>> 0)) | 0; // 57961b: mov esi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57961d: mov ax, word ptr [edi + 2]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 579621: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 579625: push eax
        R.push(0x3); // 579626: push 3
        R.push(0x5); // 579628: push 5
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57962a: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57962f: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579631: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 579634: mov dword ptr [esp + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579638: mov dx, word ptr [esp + 0xa]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x2) | 0) >>> 0), 16); // 57963d: cmp dx, word ptr [edi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 579641: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x57970f; continue; } // 579645: jne 0x57970f
        pc = 0x57964b; continue;
      case 0x57964b:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 57964b: cmp cx, word ptr [edi]
        if (!R.zf) { pc = 0x57970f; continue; } // 57964e: jne 0x57970f
        pc = 0x579654; continue;
      case 0x579654:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579654: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 579657: mov edx, dword ptr [0x9cf5bc]
        R.push(0xffffffff); // 57965d: push -1
        R.push(0xffffffff); // 57965f: push -1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 579661: mov ecx, dword ptr [eax]
        R.push(0xffffffff); // 579663: push -1
        R.push(0xffffffff); // 579665: push -1
        R.push(0x11); // 579667: push 0x11
        R.push(0x0); // 579669: push 0
        R.push(0xffffffff); // 57966b: push -1
        R.push((R.ecx >>> 0)); // 57966d: push ecx
        R.push((R.edi >>> 0)); // 57966e: push edi
        R.push((R.edx >>> 0)); // 57966f: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 579670: mov ecx, esi
        R.call(0x768cf0, { n: 10, thisEcx: false, calleeClean: true }); // 579672: call 0x768cf0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579677: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 57967a: mov edx, dword ptr [0x9cf5bc]
        R.push(0xffffffff); // 579680: push -1
        R.push(0xffffffff); // 579682: push -1
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579684: mov ecx, dword ptr [eax + 4]
        R.push(0xffffffff); // 579687: push -1
        R.push(0xffffffff); // 579689: push -1
        R.push(0x11); // 57968b: push 0x11
        R.push(0x0); // 57968d: push 0
        R.push(0x15); // 57968f: push 0x15
        R.push((R.ecx >>> 0)); // 579691: push ecx
        R.push((R.edi >>> 0)); // 579692: push edi
        R.push((R.edx >>> 0)); // 579693: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 579694: mov ecx, esi
        R.call(0x768cf0, { n: 10, thisEcx: false, calleeClean: true }); // 579696: call 0x768cf0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57969b: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 57969e: mov edx, dword ptr [0x9cf5bc]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 5796a4: mov ecx, dword ptr [eax + 0x1c]
        R.push((R.ecx >>> 0)); // 5796a7: push ecx
        R.push((R.edx >>> 0)); // 5796a8: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5796a9: mov ecx, esi
        R.call(0x7698f0, { n: 2, thisEcx: false, calleeClean: true }); // 5796ab: call 0x7698f0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5796b0: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 5796b3: mov edx, dword ptr [0x9cf5c0]
        R.ecx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 5796b9: mov ecx, dword ptr [eax + 0x34]
        R.push((R.ecx >>> 0)); // 5796bc: push ecx
        R.push((R.edx >>> 0)); // 5796bd: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5796be: mov ecx, esi
        R.call(0x7698f0, { n: 2, thisEcx: false, calleeClean: true }); // 5796c0: call 0x7698f0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5796c5: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 5796c8: mov edx, dword ptr [0x9cf5c4]
        R.ecx = (R.m.u32(((R.eax + 0x4c) | 0) >>> 0)) | 0; // 5796ce: mov ecx, dword ptr [eax + 0x4c]
        R.push((R.ecx >>> 0)); // 5796d1: push ecx
        R.push((R.edx >>> 0)); // 5796d2: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5796d3: mov ecx, esi
        R.call(0x7698f0, { n: 2, thisEcx: false, calleeClean: true }); // 5796d5: call 0x7698f0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5796da: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5796dd: mov edx, dword ptr [0x9cf5c8]
        R.ecx = (R.m.u32(((R.eax + 0x64) | 0) >>> 0)) | 0; // 5796e3: mov ecx, dword ptr [eax + 0x64]
        R.push((R.ecx >>> 0)); // 5796e6: push ecx
        R.push((R.edx >>> 0)); // 5796e7: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5796e8: mov ecx, esi
        R.call(0x7698f0, { n: 2, thisEcx: false, calleeClean: true }); // 5796ea: call 0x7698f0
        R.eax = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 5796ef: mov eax, dword ptr [esi + 0xe]
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x4, 8); // 5796f2: test byte ptr [eax + 0x11c], 4
        if (R.zf) { pc = 0x57970f; continue; } // 5796f9: je 0x57970f
        pc = 0x5796fb; continue;
      case 0x5796fb:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5796fb: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5796fe: mov eax, dword ptr [0x9cf69c]
        R.edx = (R.m.u32(((R.ecx + 0x7c) | 0) >>> 0)) | 0; // 579703: mov edx, dword ptr [ecx + 0x7c]
        R.ecx = ((R.esi >>> 0)) | 0; // 579706: mov ecx, esi
        R.push((R.edx >>> 0)); // 579708: push edx
        R.push((R.eax >>> 0)); // 579709: push eax
        R.call(0x7698f0, { n: 2, thisEcx: false, calleeClean: true }); // 57970a: call 0x7698f0
        pc = 0x57970f; continue;
      case 0x57970f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57970f: mov ax, word ptr [edi + 2]
        R.push(0xffffffff); // 579713: push -1
        R.push((R.eax >>> 0)); // 579715: push eax
        R.push(0x4); // 579716: push 4
        R.push(0x1e); // 579718: push 0x1e
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 57971a: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57971e: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 579723: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579725: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 579728: mov dword ptr [esp + 8], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57972c: mov ax, word ptr [esp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x2) | 0) >>> 0), 16); // 579731: cmp ax, word ptr [edi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 579735: mov dword ptr [esp + 0xc], edx
        if (!R.zf) { pc = 0x5797ba; continue; } // 579739: jne 0x5797ba
        pc = 0x57973b; continue;
      case 0x57973b:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 57973b: cmp cx, word ptr [edi]
        if (!R.zf) { pc = 0x5797ba; continue; } // 57973e: jne 0x5797ba
        pc = 0x579740; continue;
      case 0x579740:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579740: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 579743: mov ecx, dword ptr [0x9cf5bc]
        R.push((R.ecx >>> 0)); // 579749: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 57974a: mov ecx, esi
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 57974c: mov eax, dword ptr [edx + 0x18]
        R.push((R.eax >>> 0)); // 57974f: push eax
        R.push((R.edi >>> 0)); // 579750: push edi
        R.call(0x768940, { n: 3, thisEcx: false, calleeClean: true }); // 579751: call 0x768940
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579756: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 579759: mov ecx, dword ptr [0x9cf5c0]
        R.push((R.ecx >>> 0)); // 57975f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 579760: mov ecx, esi
        R.eax = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 579762: mov eax, dword ptr [edx + 0x30]
        R.push((R.eax >>> 0)); // 579765: push eax
        R.push((R.edi >>> 0)); // 579766: push edi
        R.call(0x768940, { n: 3, thisEcx: false, calleeClean: true }); // 579767: call 0x768940
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57976c: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 57976f: mov ecx, dword ptr [0x9cf5c4]
        R.push((R.ecx >>> 0)); // 579775: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 579776: mov ecx, esi
        R.eax = (R.m.u32(((R.edx + 0x48) | 0) >>> 0)) | 0; // 579778: mov eax, dword ptr [edx + 0x48]
        R.push((R.eax >>> 0)); // 57977b: push eax
        R.push((R.edi >>> 0)); // 57977c: push edi
        R.call(0x768940, { n: 3, thisEcx: false, calleeClean: true }); // 57977d: call 0x768940
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579782: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 579785: mov ecx, dword ptr [0x9cf5c8]
        R.push((R.ecx >>> 0)); // 57978b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 57978c: mov ecx, esi
        R.eax = (R.m.u32(((R.edx + 0x60) | 0) >>> 0)) | 0; // 57978e: mov eax, dword ptr [edx + 0x60]
        R.push((R.eax >>> 0)); // 579791: push eax
        R.push((R.edi >>> 0)); // 579792: push edi
        R.call(0x768940, { n: 3, thisEcx: false, calleeClean: true }); // 579793: call 0x768940
        R.ecx = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 579798: mov ecx, dword ptr [esi + 0xe]
        R.logic(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0) & 0x4, 8); // 57979b: test byte ptr [ecx + 0x11c], 4
        if (R.zf) { pc = 0x5797ba; continue; } // 5797a2: je 0x5797ba
        pc = 0x5797a4; continue;
      case 0x5797a4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5797a4: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5797a7: mov edx, dword ptr [0x9cf69c]
        R.push((R.edx >>> 0)); // 5797ad: push edx
        R.ecx = (R.m.u32(((R.eax + 0x78) | 0) >>> 0)) | 0; // 5797ae: mov ecx, dword ptr [eax + 0x78]
        R.push((R.ecx >>> 0)); // 5797b1: push ecx
        R.push((R.edi >>> 0)); // 5797b2: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5797b3: mov ecx, esi
        R.call(0x768940, { n: 3, thisEcx: false, calleeClean: true }); // 5797b5: call 0x768940
        pc = 0x5797ba; continue;
      case 0x5797ba:
        R.edx = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 5797ba: mov edx, dword ptr [esi + 0xe]
        R.push((R.ebp >>> 0)); // 5797bd: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5797be: mov bp, word ptr [edi]
        R.push((R.edx >>> 0)); // 5797c1: push edx
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 5797c2: call 0x669340
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5797c7: movsx eax, al
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5797ca: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5797cc: add esp, 4
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5797cf: lea eax, [eax + eax*8]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5797d2: movsx edx, bp
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax * 8 + 0xb63d75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5797d5: mov cx, word ptr [eax*8 + 0xb63d75]
        R.ebp = (R.pop()) | 0; // 5797dd: pop ebp
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5797de: cmp edx, ecx
        if (!R.zf) { pc = 0x5798e2; continue; } // 5797e0: jne 0x5798e2
        pc = 0x5797e6; continue;
      case 0x5797e6:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5797e6: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5797e9: mov ax, word ptr [edi + 2]
        R.push((R.eax >>> 0)); // 5797ed: push eax
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 5797ee: mov ecx, dword ptr [ecx + 0xc]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 5797f1: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5797f6: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5797f9: mov dx, word ptr [edi + 2]
        R.push((R.edx >>> 0)); // 5797fd: push edx
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 5797fe: mov ecx, dword ptr [eax + 0x24]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579801: call 0x7672e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579806: mov cx, word ptr [edi + 2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57980a: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 57980d: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x3c) | 0) >>> 0)) | 0; // 57980e: mov ecx, dword ptr [edx + 0x3c]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579811: call 0x7672e0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579816: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579819: mov ax, word ptr [edi + 2]
        R.push((R.eax >>> 0)); // 57981d: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x54) | 0) >>> 0)) | 0; // 57981e: mov ecx, dword ptr [ecx + 0x54]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579821: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579826: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579829: mov dx, word ptr [edi + 2]
        R.push((R.edx >>> 0)); // 57982d: push edx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 57982e: mov ecx, dword ptr [eax + 0x10]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579831: call 0x7672e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579836: mov cx, word ptr [edi + 2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57983a: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 57983d: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 57983e: mov ecx, dword ptr [edx + 0x14]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579841: call 0x7672e0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579846: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579849: mov ax, word ptr [edi + 2]
        R.push((R.eax >>> 0)); // 57984d: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 57984e: mov ecx, dword ptr [ecx + 0x28]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579851: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579856: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579859: mov dx, word ptr [edi + 2]
        R.push((R.edx >>> 0)); // 57985d: push edx
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 57985e: mov ecx, dword ptr [eax + 0x2c]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579861: call 0x7672e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579866: mov cx, word ptr [edi + 2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57986a: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 57986d: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x40) | 0) >>> 0)) | 0; // 57986e: mov ecx, dword ptr [edx + 0x40]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579871: call 0x7672e0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579876: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579879: mov ax, word ptr [edi + 2]
        R.push((R.eax >>> 0)); // 57987d: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x44) | 0) >>> 0)) | 0; // 57987e: mov ecx, dword ptr [ecx + 0x44]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579881: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579886: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579889: mov dx, word ptr [edi + 2]
        R.push((R.edx >>> 0)); // 57988d: push edx
        R.ecx = (R.m.u32(((R.eax + 0x58) | 0) >>> 0)) | 0; // 57988e: mov ecx, dword ptr [eax + 0x58]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 579891: call 0x7672e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579896: mov cx, word ptr [edi + 2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57989a: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 57989d: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x5c) | 0) >>> 0)) | 0; // 57989e: mov ecx, dword ptr [edx + 0x5c]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 5798a1: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 5798a6: mov eax, dword ptr [esi + 0xe]
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x4, 8); // 5798a9: test byte ptr [eax + 0x11c], 4
        if (R.zf) { pc = 0x5798e2; continue; } // 5798b0: je 0x5798e2
        pc = 0x5798b2; continue;
      case 0x5798b2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5798b2: mov cx, word ptr [edi + 2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5798b6: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5798b9: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x70) | 0) >>> 0)) | 0; // 5798ba: mov ecx, dword ptr [edx + 0x70]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 5798bd: call 0x7672e0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5798c2: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5798c5: mov ax, word ptr [edi + 2]
        R.push((R.eax >>> 0)); // 5798c9: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x74) | 0) >>> 0)) | 0; // 5798ca: mov ecx, dword ptr [ecx + 0x74]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 5798cd: call 0x7672e0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5798d2: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5798d5: mov dx, word ptr [edi + 2]
        R.push((R.edx >>> 0)); // 5798d9: push edx
        R.ecx = (R.m.u32(((R.eax + 0x6c) | 0) >>> 0)) | 0; // 5798da: mov ecx, dword ptr [eax + 0x6c]
        R.call(0x7672e0, { n: 1, thisEcx: true, calleeClean: true }); // 5798dd: call 0x7672e0
        pc = 0x5798e2; continue;
      case 0x5798e2:
        R.push((R.edi >>> 0)); // 5798e2: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5798e3: mov ecx, esi
        R.call(0x768310, { n: 1, thisEcx: true, calleeClean: true }); // 5798e5: call 0x768310
        R.edi = (R.pop()) | 0; // 5798ea: pop edi
        R.esi = (R.pop()) | 0; // 5798eb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5798ec: add esp, 0x10
        return R.ret(1); // 5798ef: ret 4
      default: throw new Error(`f_579610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
