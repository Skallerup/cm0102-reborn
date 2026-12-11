// 0x53a1b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a1b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a1b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53a1b0:
        R.push((R.ecx >>> 0)); // 53a1b0: push ecx
        R.push((R.ebx >>> 0)); // 53a1b1: push ebx
        R.push((R.ebp >>> 0)); // 53a1b2: push ebp
        R.push((R.esi >>> 0)); // 53a1b3: push esi
        R.push((R.edi >>> 0)); // 53a1b4: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 53a1b5: mov edi, dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 53a1b9: or bl, 0xff
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 53a1bc: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 53a1be: mov dword ptr [esp + 0x10], 0
        if (R.zf) { pc = 0x53a24d; continue; } // 53a1c6: je 0x53a24d
        pc = 0x53a1cc; continue;
      case 0x53a1cc:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 53a1cc: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53a1ce: mov ecx, dword ptr [0xae2338]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 53a1d4: lea eax, [eax + eax*8]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a1d7: lea ecx, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 53a1da: mov eax, dword ptr [ecx + 0x1c]
        R.sub((R.eax >>> 0), 0x64, 32); // 53a1dd: cmp eax, 0x64
        if (R.cLE) { pc = 0x53a28a; continue; } // 53a1e0: jle 0x53a28a
        pc = 0x53a1e6; continue;
      case 0x53a1e6:
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 53a1e6: mov esi, dword ptr [ecx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 53a1e9: mov dword ptr [esp + 0x18], 0x14
        R.edx = R.eax < 0 ? -1 : 0; // 53a1f1: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 53a1f2: mov edi, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 53a1f4: mov ebp, edx
        pc = 0x53a1f6; continue;
      case 0x53a1f6:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a1f6: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 53a1fb: cdq 
        R.push((R.ebp >>> 0)); // 53a1fc: push ebp
        R.push((R.edi >>> 0)); // 53a1fd: push edi
        R.push((R.edx >>> 0)); // 53a1fe: push edx
        R.push((R.eax >>> 0)); // 53a1ff: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 53a200: call 0x945e40
        R.push(0x0); // 53a205: push 0
        R.push(0x8000); // 53a207: push 0x8000
        R.push((R.edx >>> 0)); // 53a20c: push edx
        R.push((R.eax >>> 0)); // 53a20d: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a20e: call 0x945e80
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a213: mov edx, dword ptr [0xae23f4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 53a219: add eax, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 53a21b: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 53a21e: lea ecx, [ecx + ecx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a221: mov cl, byte ptr [edx + ecx*4 + 0x3b]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 53a225: cmp cl, bl
        if (R.cLE) { pc = 0x53a22f; continue; } // 53a227: jle 0x53a22f
        pc = 0x53a229; continue;
      case 0x53a229:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 53a229: mov bl, cl
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 53a22b: mov dword ptr [esp + 0x10], eax
        pc = 0x53a22f; continue;
      case 0x53a22f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 53a22f: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 53a233: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 53a234: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x53a1f6; continue; } // 53a238: jne 0x53a1f6
        pc = 0x53a23a; continue;
      case 0x53a23a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53a23a: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 53a23e: pop edi
        R.esi = (R.pop()) | 0; // 53a23f: pop esi
        R.ebp = (R.pop()) | 0; // 53a240: pop ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a241: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 53a244: pop ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53a245: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 53a248: lea eax, [edx + eax*4]
        R.ecx = (R.pop()) | 0; // 53a24b: pop ecx
        return R.ret(0); // 53a24c: ret 
      case 0x53a24d:
        R.esi = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 53a24d: mov esi, dword ptr [0xae239c]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 53a253: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x53a260; continue; } // 53a259: jle 0x53a260
        pc = 0x53a25b; continue;
      case 0x53a25b:
        R.esi = (0x7fff) | 0; // 53a25b: mov esi, 0x7fff
        pc = 0x53a260; continue;
      case 0x53a260:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a260: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a265: imul esi
        R.push(0x0); // 53a267: push 0
        R.push(0x8000); // 53a269: push 0x8000
        R.push((R.edx >>> 0)); // 53a26e: push edx
        R.push((R.eax >>> 0)); // 53a26f: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a270: call 0x945e80
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a275: mov edx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a27b: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 53a27e: pop edi
        R.esi = (R.pop()) | 0; // 53a27f: pop esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 53a280: lea ecx, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 53a283: pop ebp
        R.ebx = (R.pop()) | 0; // 53a284: pop ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 53a285: lea eax, [edx + ecx*4]
        R.ecx = (R.pop()) | 0; // 53a288: pop ecx
        return R.ret(0); // 53a289: ret 
      case 0x53a28a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a28a: mov al, byte ptr [edi + 0x77]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 53a28d: test al, al
        if (!R.zf) { pc = 0x53a2be; continue; } // 53a28f: jne 0x53a2be
        pc = 0x53a291; continue;
      case 0x53a291:
        R.esi = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 53a291: mov esi, dword ptr [0xae239c]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 53a297: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x53a2a4; continue; } // 53a29d: jle 0x53a2a4
        pc = 0x53a29f; continue;
      case 0x53a29f:
        R.esi = (0x7fff) | 0; // 53a29f: mov esi, 0x7fff
        pc = 0x53a2a4; continue;
      case 0x53a2a4:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a2a4: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a2a9: imul esi
        R.push(0x0); // 53a2ab: push 0
        R.push(0x8000); // 53a2ad: push 0x8000
        R.push((R.edx >>> 0)); // 53a2b2: push edx
        R.push((R.eax >>> 0)); // 53a2b3: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a2b4: call 0x945e80
        pc = 0x53a513; continue; // 53a2b9: jmp 0x53a513
      case 0x53a2be:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53a2be: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 53a2c1: dec eax
        R.ebp = (0x5) | 0; // 53a2c2: mov ebp, 5
        R.sub((R.eax >>> 0), 0x1f, 32); // 53a2c7: cmp eax, 0x1f
        if (!R.cBE) { pc = 0x53a455; continue; } // 53a2ca: ja 0x53a455
        pc = 0x53a2d0; continue;
      case 0x53a2d0:
        pc = [0x53a2d7, 0x53a2f1, 0x53a3b9, 0x53a2fb, 0x53a3c7, 0x53a305, 0x53a30f, 0x53a319, 0x53a323, 0x53a32d, 0x53a337, 0x53a341, 0x53a34b, 0x53a355, 0x53a35f, 0x53a369, 0x53a373, 0x53a3a4, 0x53a3ab, 0x53a3b2, 0x53a3b9, 0x53a3c0, 0x53a3c7, 0x53a3ce, 0x53a3d5, 0x53a3dc, 0x53a3e3, 0x53a3ea, 0x53a3f1, 0x53a3f8, 0x53a3ff, 0x53a406][R.eax >>> 0]; continue; // 53a2d0: jmp dword ptr [eax*4 + 0x53a528]
      case 0x53a2d7:
        R.eax = (R.m.u32(((0x9cf204) | 0) >>> 0)) | 0; // 53a2d7: mov eax, dword ptr [0x9cf204]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 53a2dc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 53a2df: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 53a2e2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 53a2e4: mov eax, dword ptr [0xae23a8]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 53a2e9: lea esi, [eax + edx*2]
        pc = 0x53a41c; continue; // 53a2ec: jmp 0x53a41c
      case 0x53a2f1:
        R.eax = (R.m.u32(((0x9cf458) | 0) >>> 0)) | 0; // 53a2f1: mov eax, dword ptr [0x9cf458]
        pc = 0x53a40b; continue; // 53a2f6: jmp 0x53a40b
      case 0x53a2fb:
        R.eax = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 53a2fb: mov eax, dword ptr [0x9cf298]
        pc = 0x53a40b; continue; // 53a300: jmp 0x53a40b
      case 0x53a305:
        R.eax = (R.m.u32(((0x9cf2b8) | 0) >>> 0)) | 0; // 53a305: mov eax, dword ptr [0x9cf2b8]
        pc = 0x53a40b; continue; // 53a30a: jmp 0x53a40b
      case 0x53a30f:
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 53a30f: mov eax, dword ptr [0x9cf338]
        pc = 0x53a40b; continue; // 53a314: jmp 0x53a40b
      case 0x53a319:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 53a319: mov eax, dword ptr [0x9cf2e4]
        pc = 0x53a40b; continue; // 53a31e: jmp 0x53a40b
      case 0x53a323:
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 53a323: mov eax, dword ptr [0x9cf2fc]
        pc = 0x53a40b; continue; // 53a328: jmp 0x53a40b
      case 0x53a32d:
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 53a32d: mov eax, dword ptr [0x9cf300]
        pc = 0x53a40b; continue; // 53a332: jmp 0x53a40b
      case 0x53a337:
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 53a337: mov eax, dword ptr [0x9cf314]
        pc = 0x53a40b; continue; // 53a33c: jmp 0x53a40b
      case 0x53a341:
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 53a341: mov eax, dword ptr [0x9cf31c]
        pc = 0x53a40b; continue; // 53a346: jmp 0x53a40b
      case 0x53a34b:
        R.eax = (R.m.u32(((0x9cf35c) | 0) >>> 0)) | 0; // 53a34b: mov eax, dword ptr [0x9cf35c]
        pc = 0x53a40b; continue; // 53a350: jmp 0x53a40b
      case 0x53a355:
        R.eax = (R.m.u32(((0x9cf344) | 0) >>> 0)) | 0; // 53a355: mov eax, dword ptr [0x9cf344]
        pc = 0x53a40b; continue; // 53a35a: jmp 0x53a40b
      case 0x53a35f:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 53a35f: mov eax, dword ptr [0x9cf360]
        pc = 0x53a40b; continue; // 53a364: jmp 0x53a40b
      case 0x53a369:
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 53a369: mov eax, dword ptr [0x9cf36c]
        pc = 0x53a40b; continue; // 53a36e: jmp 0x53a40b
      case 0x53a373:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a373: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 53a378: cdq 
        R.push(0x0); // 53a379: push 0
        R.push(0x2); // 53a37b: push 2
        R.push((R.edx >>> 0)); // 53a37d: push edx
        R.push((R.eax >>> 0)); // 53a37e: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 53a37f: call 0x945e40
        R.push(0x0); // 53a384: push 0
        R.push(0x8000); // 53a386: push 0x8000
        R.push((R.edx >>> 0)); // 53a38b: push edx
        R.push((R.eax >>> 0)); // 53a38c: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a38d: call 0x945e80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53a392: test eax, eax
        if (R.zf) { pc = 0x53a39d; continue; } // 53a394: je 0x53a39d
        pc = 0x53a396; continue;
      case 0x53a396:
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 53a396: mov eax, dword ptr [0x9cf484]
        pc = 0x53a40b; continue; // 53a39b: jmp 0x53a40b
      case 0x53a39d:
        R.eax = (R.m.u32(((0x9cf404) | 0) >>> 0)) | 0; // 53a39d: mov eax, dword ptr [0x9cf404]
        pc = 0x53a40b; continue; // 53a3a2: jmp 0x53a40b
      case 0x53a3a4:
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 53a3a4: mov eax, dword ptr [0x9cf430]
        pc = 0x53a40b; continue; // 53a3a9: jmp 0x53a40b
      case 0x53a3ab:
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 53a3ab: mov eax, dword ptr [0x9cf434]
        pc = 0x53a40b; continue; // 53a3b0: jmp 0x53a40b
      case 0x53a3b2:
        R.eax = (R.m.u32(((0x9cf444) | 0) >>> 0)) | 0; // 53a3b2: mov eax, dword ptr [0x9cf444]
        pc = 0x53a40b; continue; // 53a3b7: jmp 0x53a40b
      case 0x53a3b9:
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 53a3b9: mov eax, dword ptr [0x9cf448]
        pc = 0x53a40b; continue; // 53a3be: jmp 0x53a40b
      case 0x53a3c0:
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 53a3c0: mov eax, dword ptr [0x9cf408]
        pc = 0x53a40b; continue; // 53a3c5: jmp 0x53a40b
      case 0x53a3c7:
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 53a3c7: mov eax, dword ptr [0x9cf2ac]
        pc = 0x53a40b; continue; // 53a3cc: jmp 0x53a40b
      case 0x53a3ce:
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 53a3ce: mov eax, dword ptr [0x9cf488]
        pc = 0x53a40b; continue; // 53a3d3: jmp 0x53a40b
      case 0x53a3d5:
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 53a3d5: mov eax, dword ptr [0x9cf4dc]
        pc = 0x53a40b; continue; // 53a3da: jmp 0x53a40b
      case 0x53a3dc:
        R.eax = (R.m.u32(((0x9cf270) | 0) >>> 0)) | 0; // 53a3dc: mov eax, dword ptr [0x9cf270]
        pc = 0x53a40b; continue; // 53a3e1: jmp 0x53a40b
      case 0x53a3e3:
        R.eax = (R.m.u32(((0x9cf3b8) | 0) >>> 0)) | 0; // 53a3e3: mov eax, dword ptr [0x9cf3b8]
        pc = 0x53a40b; continue; // 53a3e8: jmp 0x53a40b
      case 0x53a3ea:
        R.eax = (R.m.u32(((0x9cf428) | 0) >>> 0)) | 0; // 53a3ea: mov eax, dword ptr [0x9cf428]
        pc = 0x53a40b; continue; // 53a3ef: jmp 0x53a40b
      case 0x53a3f1:
        R.eax = (R.m.u32(((0x9cf470) | 0) >>> 0)) | 0; // 53a3f1: mov eax, dword ptr [0x9cf470]
        pc = 0x53a40b; continue; // 53a3f6: jmp 0x53a40b
      case 0x53a3f8:
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 53a3f8: mov eax, dword ptr [0x9cf4a8]
        pc = 0x53a40b; continue; // 53a3fd: jmp 0x53a40b
      case 0x53a3ff:
        R.eax = (R.m.u32(((0x9cf348) | 0) >>> 0)) | 0; // 53a3ff: mov eax, dword ptr [0x9cf348]
        pc = 0x53a40b; continue; // 53a404: jmp 0x53a40b
      case 0x53a406:
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 53a406: mov eax, dword ptr [0x9cf2c0]
        pc = 0x53a40b; continue;
      case 0x53a40b:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 53a40b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 53a411: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 53a414: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 53a417: add ecx, eax
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 53a419: lea esi, [edx + ecx*2]
        pc = 0x53a41c; continue;
      case 0x53a41c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53a41c: test esi, esi
        if (R.zf) { pc = 0x53a455; continue; } // 53a41e: je 0x53a455
        pc = 0x53a420; continue;
      case 0x53a420:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a420: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 53a425: cdq 
        R.push(0x0); // 53a426: push 0
        R.push(0x14); // 53a428: push 0x14
        R.push((R.edx >>> 0)); // 53a42a: push edx
        R.push((R.eax >>> 0)); // 53a42b: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 53a42c: call 0x945e40
        R.push(0x0); // 53a431: push 0
        R.push(0x8000); // 53a433: push 0x8000
        R.push((R.edx >>> 0)); // 53a438: push edx
        R.push((R.eax >>> 0)); // 53a439: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a43a: call 0x945e80
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53a43f: mov ecx, dword ptr [0xae2338]
        R.ebx = ((R.eax >>> 0)) | 0; // 53a445: mov ebx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53a447: mov eax, dword ptr [esi]
        R.ebx = (R.add((R.ebx >>> 0), 0xf, 32)) | 0; // 53a449: add ebx, 0xf
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 53a44c: lea eax, [eax + eax*8]
        R.sub(R.m.u32(((R.ecx + R.eax * 4 + 0x1c) | 0) >>> 0), (R.ebx >>> 0), 32); // 53a44f: cmp dword ptr [ecx + eax*4 + 0x1c], ebx
        if (!R.cL) { pc = 0x53a4a8; continue; } // 53a453: jge 0x53a4a8
        pc = 0x53a455; continue;
      case 0x53a455:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53a455: xor bl, bl
        pc = 0x53a457; continue;
      case 0x53a457:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a457: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((0xae2350) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a45c: imul dword ptr [0xae2350]
        R.push(0x0); // 53a462: push 0
        R.push(0x8000); // 53a464: push 0x8000
        R.push((R.edx >>> 0)); // 53a469: push edx
        R.push((R.eax >>> 0)); // 53a46a: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a46b: call 0x945e80
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 53a470: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 53a476: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 53a479: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 53a47c: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a47e: mov al, byte ptr [edx + ecx*2 + 0x77]
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 53a482: lea esi, [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a485: mov cl, byte ptr [edi + 0x77]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 53a488: cmp al, cl
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53a48a: mov ecx, dword ptr [0xae2338]
        if (!R.zf) { pc = 0x53a49d; continue; } // 53a490: jne 0x53a49d
        pc = 0x53a492; continue;
      case 0x53a492:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53a492: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 53a494: lea edx, [eax + eax*8]
        R.sub(R.m.u32(((R.ecx + R.edx * 4 + 0x18) | 0) >>> 0), (R.ebp >>> 0), 32); // 53a497: cmp dword ptr [ecx + edx*4 + 0x18], ebp
        if (!R.cLE) { pc = 0x53a4a4; continue; } // 53a49b: jg 0x53a4a4
        pc = 0x53a49d; continue;
      case 0x53a49d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53a49d: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x28, 8); // 53a49f: cmp bl, 0x28
        if (R.cL) { pc = 0x53a457; continue; } // 53a4a2: jl 0x53a457
        pc = 0x53a4a4; continue;
      case 0x53a4a4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53a4a4: test esi, esi
        if (R.zf) { pc = 0x53a4bc; continue; } // 53a4a6: je 0x53a4bc
        pc = 0x53a4a8; continue;
      case 0x53a4a8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53a4a8: mov eax, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 53a4aa: lea eax, [eax + eax*8]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + 0x1c) | 0) >>> 0)) | 0; // 53a4ad: mov edi, dword ptr [ecx + eax*4 + 0x1c]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a4b1: lea eax, [ecx + eax*4]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 53a4b4: cmp edi, ebp
        if (R.cL) { pc = 0x53a4bc; continue; } // 53a4b6: jl 0x53a4bc
        pc = 0x53a4b8; continue;
      case 0x53a4b8:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53a4b8: test esi, esi
        if (!R.zf) { pc = 0x53a4f9; continue; } // 53a4ba: jne 0x53a4f9
        pc = 0x53a4bc; continue;
      case 0x53a4bc:
        R.esi = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 53a4bc: mov esi, dword ptr [0xae239c]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 53a4c2: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x53a4cf; continue; } // 53a4c8: jle 0x53a4cf
        pc = 0x53a4ca; continue;
      case 0x53a4ca:
        R.esi = (0x7fff) | 0; // 53a4ca: mov esi, 0x7fff
        pc = 0x53a4cf; continue;
      case 0x53a4cf:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a4cf: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a4d4: imul esi
        R.push(0x0); // 53a4d6: push 0
        R.push(0x8000); // 53a4d8: push 0x8000
        R.push((R.edx >>> 0)); // 53a4dd: push edx
        R.push((R.eax >>> 0)); // 53a4de: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a4df: call 0x945e80
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a4e4: mov edx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a4ea: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 53a4ed: pop edi
        R.esi = (R.pop()) | 0; // 53a4ee: pop esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 53a4ef: lea ecx, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 53a4f2: pop ebp
        R.ebx = (R.pop()) | 0; // 53a4f3: pop ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 53a4f4: lea eax, [edx + ecx*4]
        R.ecx = (R.pop()) | 0; // 53a4f7: pop ecx
        return R.ret(0); // 53a4f8: ret 
      case 0x53a4f9:
        R.esi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 53a4f9: mov esi, dword ptr [eax + 4]
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a4fc: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a501: imul edi
        R.push(0x0); // 53a503: push 0
        R.push(0x8000); // 53a505: push 0x8000
        R.push((R.edx >>> 0)); // 53a50a: push edx
        R.push((R.eax >>> 0)); // 53a50b: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a50c: call 0x945e80
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 53a511: add eax, esi
        pc = 0x53a513; continue;
      case 0x53a513:
        R.ecx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a513: mov ecx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a519: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 53a51c: pop edi
        R.esi = (R.pop()) | 0; // 53a51d: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53a51e: lea eax, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 53a521: pop ebp
        R.ebx = (R.pop()) | 0; // 53a522: pop ebx
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a523: lea eax, [ecx + eax*4]
        R.ecx = (R.pop()) | 0; // 53a526: pop ecx
        return R.ret(0); // 53a527: ret 
      default: throw new Error(`f_53a1b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
