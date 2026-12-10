// 0x8c9390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448760=1tc, 4cf5a0=1tc, 600a50=5, 68d1b0=0t, 6978f0=1tc, 84aeb0=2tc, 85a470=2tc, 85add0=2c, 86cd70=1tc, 8c6220=3tc, 8c6db0=1c, 8c91e0=1tc, 8c9720=3tc, 8ca8a0=1tc, 8e4f20=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c9390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c9390;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c9390:
        R.push((R.ecx >>> 0)); // 8c9390: push ecx
        R.push((R.ebx >>> 0)); // 8c9391: push ebx
        R.push((R.ebp >>> 0)); // 8c9392: push ebp
        R.push((R.esi >>> 0)); // 8c9393: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c9394: mov esi, dword ptr [esp + 0x14]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c9398: mov ebp, ecx
        R.push((R.edi >>> 0)); // 8c939a: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c939b: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c939e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c93a1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c93a4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c93a7: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c93ac: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c93af: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c93b2: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 8c93b8: push edi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c93b9: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c93bc: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c93be: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c93c1: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c93c3: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c93c6: mov ecx, dword ptr [0xae1050]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c93cc: mov dword ptr [esp + 0x14], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c93d0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c93d5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c93d7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c9405; continue; } // 8c93dc: je 0x8c9405
        pc = 0x8c93de; continue;
      case 0x8c93de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c93de: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c93e1: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c93e4: cmp cl, 5
        if (R.zf) { pc = 0x8c9405; continue; } // 8c93e7: je 0x8c9405
        pc = 0x8c93e9; continue;
      case 0x8c93e9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c93e9: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c93ec: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c93f2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c93f5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c93f8: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c93fa: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c93fc: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c93ff: mov dword ptr [esp + 0x18], edx
        pc = 0x8c940d; continue; // 8c9403: jmp 0x8c940d
      case 0x8c9405:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8c9405: mov dword ptr [esp + 0x18], 0
        pc = 0x8c940d; continue;
      case 0x8c940d:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c940d: mov ecx, dword ptr [0xb67a44]
        R.push((R.esi >>> 0)); // 8c9413: push esi
        R.call(0x6978f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9414: call 0x6978f0
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c9419: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c941c: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9422: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c9424: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c9427: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c942a: add ecx, eax
        R.eax = (((R.ebp + 0x8ac) | 0)) | 0; // 8c942c: lea eax, [ebp + 0x8ac]
        R.edx = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 8c9432: mov edx, dword ptr [edx + ecx*4 + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c9436: xor cl, cl
        pc = 0x8c9438; continue;
      case 0x8c9438:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c9438: mov ebx, dword ptr [eax]
        R.sub(R.m.u32(((R.ebx + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8c943a: cmp dword ptr [ebx + 0xa], edx
        if (R.zf) { pc = 0x8c944b; continue; } // 8c943d: je 0x8c944b
        pc = 0x8c943f; continue;
      case 0x8c943f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c943f: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8c9441: add eax, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x1c, 8); // 8c9444: cmp cl, 0x1c
        if (R.cL) { pc = 0x8c9438; continue; } // 8c9447: jl 0x8c9438
        pc = 0x8c9449; continue;
      case 0x8c9449:
        pc = 0x8c9465; continue; // 8c9449: jmp 0x8c9465
      case 0x8c944b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c944b: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c944d: test eax, eax
        if (R.zf) { pc = 0x8c9465; continue; } // 8c944f: je 0x8c9465
        pc = 0x8c9451; continue;
      case 0x8c9451:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9451: mov cl, byte ptr [esi + 0x1f]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c9454: mov edx, dword ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c9456: test cl, cl
        R.push((R.esi >>> 0)); // 8c9458: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 8c9459: mov ecx, eax
        if (!R.zf) { pc = 0x8c9462; continue; } // 8c945b: jne 0x8c9462
        pc = 0x8c945d; continue;
      case 0x8c945d:
        R.callInd(R.m.u32(((R.edx + 0x4) | 0) >>> 0)); // 8c945d: call dword ptr [edx + 4]
        pc = 0x8c9465; continue; // 8c9460: jmp 0x8c9465
      case 0x8c9462:
        R.callInd(R.m.u32(((R.edx + 0x8) | 0) >>> 0)); // 8c9462: call dword ptr [edx + 8]
        pc = 0x8c9465; continue;
      case 0x8c9465:
        R.push((R.esi >>> 0)); // 8c9465: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c9466: mov ecx, ebp
        R.call(0x8c91e0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9468: call 0x8c91e0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c946d: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9471: test eax, eax
        if (R.zf) { pc = 0x8c947d; continue; } // 8c9473: je 0x8c947d
        pc = 0x8c9475; continue;
      case 0x8c9475:
        R.push((R.esi >>> 0)); // 8c9475: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c9476: mov ecx, ebp
        R.call(0x8ca8a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9478: call 0x8ca8a0
        pc = 0x8c947d; continue;
      case 0x8c947d:
        R.sub(R.m.u8(((R.esi + 0x1f) | 0) >>> 0), 0x1, 8); // 8c947d: cmp byte ptr [esi + 0x1f], 1
        if (R.zf) { pc = 0x8c948f; continue; } // 8c9481: je 0x8c948f
        pc = 0x8c9483; continue;
      case 0x8c9483:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 8c9483: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 8c9489: push esi
        R.call(0x86cd70, { n: 1, thisEcx: true, calleeClean: true }); // 8c948a: call 0x86cd70
        pc = 0x8c948f; continue;
      case 0x8c948f:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 8c948f: mov ecx, dword ptr [0xad9dac]
        R.push((R.esi >>> 0)); // 8c9495: push esi
        R.call(0x448760, { n: 1, thisEcx: true, calleeClean: true }); // 8c9496: call 0x448760
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c949b: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c949e: test eax, eax
        if (R.zf) { pc = 0x8c94ec; continue; } // 8c94a0: je 0x8c94ec
        pc = 0x8c94a2; continue;
      case 0x8c94a2:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c94a2: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c94a5: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c94a8: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c94ab: call 0x68d1b0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c94b0: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c94b2: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c94b8: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c94bb: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c94be: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2 + 0x39) | 0) >>> 0)) | 0; // 8c94c1: mov edx, dword ptr [ecx + eax*2 + 0x39]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c94c5: lea ecx, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c94c8: xor al, al
        pc = 0x8c94ca; continue;
      case 0x8c94ca:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c94ca: movsx ebx, al
        R.sub(R.m.u32(((R.edx + R.ebx * 4 + 0xd7) | 0) >>> 0), (R.ecx >>> 0), 32); // 8c94cd: cmp dword ptr [edx + ebx*4 + 0xd7], ecx
        if (R.zf) { pc = 0x8c94de; continue; } // 8c94d4: je 0x8c94de
        pc = 0x8c94d6; continue;
      case 0x8c94d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c94d6: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8c94d8: cmp al, 0x32
        if (R.cL) { pc = 0x8c94ca; continue; } // 8c94da: jl 0x8c94ca
        pc = 0x8c94dc; continue;
      case 0x8c94dc:
        pc = 0x8c94ec; continue; // 8c94dc: jmp 0x8c94ec
      case 0x8c94de:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c94de: movsx eax, al
        R.m.w32(((R.edx + R.eax * 4 + 0xd7) | 0) >>> 0, 0x0); // 8c94e1: mov dword ptr [edx + eax*4 + 0xd7], 0
        pc = 0x8c94ec; continue;
      case 0x8c94ec:
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c94ec: mov eax, dword ptr [esi + 0x1b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c94ef: test eax, eax
        if (R.zf) { pc = 0x8c9502; continue; } // 8c94f1: je 0x8c9502
        pc = 0x8c94f3; continue;
      case 0x8c94f3:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 8c94f3: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c94f6: test eax, eax
        if (!R.zf) { pc = 0x8c9502; continue; } // 8c94f8: jne 0x8c9502
        pc = 0x8c94fa; continue;
      case 0x8c94fa:
        R.push((R.esi >>> 0)); // 8c94fa: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c94fb: mov ecx, ebp
        R.call(0x8e4f20, { n: 1, thisEcx: false, calleeClean: true }); // 8c94fd: call 0x8e4f20
        pc = 0x8c9502; continue;
      case 0x8c9502:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c9502: mov ebx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 8c9506: push esi
        R.push((R.ebx >>> 0)); // 8c9507: push ebx
        R.push((R.edi >>> 0)); // 8c9508: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c9509: mov ecx, ebp
        R.call(0x8c9720, { n: 3, thisEcx: true, calleeClean: true }); // 8c950b: call 0x8c9720
        R.push(0x0); // 8c9510: push 0
        R.push(0x0); // 8c9512: push 0
        R.push(0x1); // 8c9514: push 1
        R.push(0x1); // 8c9516: push 1
        R.push((R.ebx >>> 0)); // 8c9518: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c9519: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c951e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9521: test eax, eax
        if (!R.zf) { pc = 0x8c9544; continue; } // 8c9523: jne 0x8c9544
        pc = 0x8c9525; continue;
      case 0x8c9525:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c9525: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 8c952b: push eax
        R.push((R.ebx >>> 0)); // 8c952c: push ebx
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 8c952d: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9532: test eax, eax
        if (R.zf) { pc = 0x8c9544; continue; } // 8c9534: je 0x8c9544
        pc = 0x8c9536; continue;
      case 0x8c9536:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c9536: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 8c953c: push 0
        R.push((R.ebx >>> 0)); // 8c953e: push ebx
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 8c953f: call 0x85a470
        pc = 0x8c9544; continue;
      case 0x8c9544:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c9544: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9547: test eax, eax
        if (R.zf) { pc = 0x8c95c2; continue; } // 8c9549: je 0x8c95c2
        pc = 0x8c954b; continue;
      case 0x8c954b:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c954b: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c954e: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c9551: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c9554: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9559: test eax, eax
        if (R.zf) { pc = 0x8c958a; continue; } // 8c955b: je 0x8c958a
        pc = 0x8c955d; continue;
      case 0x8c955d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c955d: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c955f: mov edx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 8c9563: push esi
        R.push((R.edx >>> 0)); // 8c9564: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9565: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c9568: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c956b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c956e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9573: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c9576: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c9577: mov ecx, ebp
        R.call(0x8c9720, { n: 3, thisEcx: true, calleeClean: true }); // 8c9579: call 0x8c9720
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c957e: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c9581: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9586: test eax, eax
        if (!R.zf) { pc = 0x8c955d; continue; } // 8c9588: jne 0x8c955d
        pc = 0x8c958a; continue;
      case 0x8c958a:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c958a: mov edi, dword ptr [esp + 0x18]
        R.push(0x0); // 8c958e: push 0
        R.push(0x0); // 8c9590: push 0
        R.push(0x1); // 8c9592: push 1
        R.push(0x1); // 8c9594: push 1
        R.push((R.edi >>> 0)); // 8c9596: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c9597: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c959c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c959f: test eax, eax
        if (!R.zf) { pc = 0x8c95c2; continue; } // 8c95a1: jne 0x8c95c2
        pc = 0x8c95a3; continue;
      case 0x8c95a3:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c95a3: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 8c95a9: push eax
        R.push((R.edi >>> 0)); // 8c95aa: push edi
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 8c95ab: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c95b0: test eax, eax
        if (R.zf) { pc = 0x8c95c2; continue; } // 8c95b2: je 0x8c95c2
        pc = 0x8c95b4; continue;
      case 0x8c95b4:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 8c95b4: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 8c95ba: push 0
        R.push((R.edi >>> 0)); // 8c95bc: push edi
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 8c95bd: call 0x85a470
        pc = 0x8c95c2; continue;
      case 0x8c95c2:
        R.push(0x0); // 8c95c2: push 0
        R.push(0xa); // 8c95c4: push 0xa
        R.push((R.esi >>> 0)); // 8c95c6: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c95c7: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x14); // 8c95c9: mov byte ptr [esi + 0x2c], 0x14
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c95cd: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c95d2: mov al, byte ptr [esi + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8c95d5: mov bl, 3
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c95d7: cmp al, 2
        if (R.zf) { pc = 0x8c95ef; continue; } // 8c95d9: je 0x8c95ef
        pc = 0x8c95db; continue;
      case 0x8c95db:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c95db: cmp al, bl
        if (R.zf) { pc = 0x8c95ef; continue; } // 8c95dd: je 0x8c95ef
        pc = 0x8c95df; continue;
      case 0x8c95df:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c95df: cmp al, 0x14
        if (R.zf) { pc = 0x8c95ef; continue; } // 8c95e1: je 0x8c95ef
        pc = 0x8c95e3; continue;
      case 0x8c95e3:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c95e3: cmp al, 0xf
        if (R.zf) { pc = 0x8c95f3; continue; } // 8c95e5: je 0x8c95f3
        pc = 0x8c95e7; continue;
      case 0x8c95e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c95e7: cmp al, 0x10
        if (R.zf) { pc = 0x8c95ef; continue; } // 8c95e9: je 0x8c95ef
        pc = 0x8c95eb; continue;
      case 0x8c95eb:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c95eb: cmp al, 4
        if (!R.zf) { pc = 0x8c965d; continue; } // 8c95ed: jne 0x8c965d
        pc = 0x8c95ef; continue;
      case 0x8c95ef:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c95ef: cmp al, 0xf
        if (!R.zf) { pc = 0x8c95f8; continue; } // 8c95f1: jne 0x8c95f8
        pc = 0x8c95f3; continue;
      case 0x8c95f3:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c95f3: cmp byte ptr [esi + 0x2e], bl
        if (R.cf) { pc = 0x8c965d; continue; } // 8c95f6: jb 0x8c965d
        pc = 0x8c95f8; continue;
      case 0x8c95f8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c95f8: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c95fa: test eax, eax
        if (R.zf) { pc = 0x8c9646; continue; } // 8c95fc: je 0x8c9646
        pc = 0x8c95fe; continue;
      case 0x8c95fe:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c95fe: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c9601: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9604: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c9606: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c960b: test eax, eax
        if (R.zf) { pc = 0x8c9646; continue; } // 8c960d: je 0x8c9646
        pc = 0x8c960f; continue;
      case 0x8c960f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c960f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c9611: mov ecx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c9614: mov ecx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9617: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c961a: cmp al, 2
        if (R.zf) { pc = 0x8c9632; continue; } // 8c961c: je 0x8c9632
        pc = 0x8c961e; continue;
      case 0x8c961e:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c961e: cmp al, bl
        if (R.zf) { pc = 0x8c9632; continue; } // 8c9620: je 0x8c9632
        pc = 0x8c9622; continue;
      case 0x8c9622:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c9622: cmp al, 0x14
        if (R.zf) { pc = 0x8c9632; continue; } // 8c9624: je 0x8c9632
        pc = 0x8c9626; continue;
      case 0x8c9626:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c9626: cmp al, 0xf
        if (R.zf) { pc = 0x8c9636; continue; } // 8c9628: je 0x8c9636
        pc = 0x8c962a; continue;
      case 0x8c962a:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c962a: cmp al, 0x10
        if (R.zf) { pc = 0x8c9632; continue; } // 8c962c: je 0x8c9632
        pc = 0x8c962e; continue;
      case 0x8c962e:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c962e: cmp al, 4
        if (!R.zf) { pc = 0x8c965d; continue; } // 8c9630: jne 0x8c965d
        pc = 0x8c9632; continue;
      case 0x8c9632:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c9632: cmp al, 0xf
        if (!R.zf) { pc = 0x8c963b; continue; } // 8c9634: jne 0x8c963b
        pc = 0x8c9636; continue;
      case 0x8c9636:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c9636: cmp byte ptr [ecx + 0x2e], bl
        if (R.cf) { pc = 0x8c965d; continue; } // 8c9639: jb 0x8c965d
        pc = 0x8c963b; continue;
      case 0x8c963b:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c963b: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c963d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9642: test eax, eax
        if (!R.zf) { pc = 0x8c960f; continue; } // 8c9644: jne 0x8c960f
        pc = 0x8c9646; continue;
      case 0x8c9646:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c9646: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c9649: mov eax, dword ptr [ebp + 0x86e]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 8c964f: lea ecx, [eax + edx*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9652: mov al, byte ptr [eax + edx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c9655: test al, 1
        if (R.zf) { pc = 0x8c965d; continue; } // 8c9657: je 0x8c965d
        pc = 0x8c9659; continue;
      case 0x8c9659:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c9659: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c965b: mov byte ptr [ecx], al
        pc = 0x8c965d; continue;
      case 0x8c965d:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c965d: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c9660: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c9663: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c9666: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c966c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c966f: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c9674: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c9677: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c9678: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c967d: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c9683: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9688: test eax, eax
        if (R.zf) { pc = 0x8c969e; continue; } // 8c968a: je 0x8c969e
        pc = 0x8c968c; continue;
      case 0x8c968c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c968c: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c968f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c9692: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9695: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c9697: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c9699: lea ebx, [eax + edx*4]
        pc = 0x8c96a0; continue; // 8c969c: jmp 0x8c96a0
      case 0x8c969e:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c969e: xor ebx, ebx
        pc = 0x8c96a0; continue;
      case 0x8c96a0:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c96a0: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c96a3: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c96a4: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c96a6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c96a9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c96ac: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c96ae: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c96b1: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c96b7: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c96b8: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c96bd: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c96c0: test eax, eax
        if (R.zf) { pc = 0x8c9703; continue; } // 8c96c2: je 0x8c9703
        pc = 0x8c96c4; continue;
      case 0x8c96c4:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c96c4: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c96c7: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c96ca: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c96cd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c96d2: test eax, eax
        if (R.zf) { pc = 0x8c9703; continue; } // 8c96d4: je 0x8c9703
        pc = 0x8c96d6; continue;
      case 0x8c96d6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c96d6: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c96d8: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c96de: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c96e1: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c96e4: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c96e7: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c96ea: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c96f0: push edx
        R.push((R.ebx >>> 0)); // 8c96f1: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c96f2: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c96f7: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c96fa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c96ff: test eax, eax
        if (!R.zf) { pc = 0x8c96d6; continue; } // 8c9701: jne 0x8c96d6
        pc = 0x8c9703; continue;
      case 0x8c9703:
        R.push((R.esi >>> 0)); // 8c9703: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c9704: mov ecx, ebp
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c9706: call 0x8c6db0
        R.edi = (R.pop()) | 0; // 8c970b: pop edi
        R.esi = (R.pop()) | 0; // 8c970c: pop esi
        R.ebp = (R.pop()) | 0; // 8c970d: pop ebp
        R.ebx = (R.pop()) | 0; // 8c970e: pop ebx
        R.ecx = (R.pop()) | 0; // 8c970f: pop ecx
        return R.ret(1); // 8c9710: ret 4
      default: throw new Error(`f_8c9390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
