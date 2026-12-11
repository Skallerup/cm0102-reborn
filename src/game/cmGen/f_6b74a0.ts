// 0x6b74a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 547af0=3, 600a50=5, 68d1b0=0t, 72c1f0=5tc, 733a60=2tc, 735840=1tc, 759610=3tc, 7daf50=3, 8674e0=1tc, 867560=1tc, 8676d0=1tc, 8676f0=0t, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b74a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b74a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b74a0:
        R.eax = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6b74a0: mov eax, dword ptr [0xb67dc8]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6b74a5: sub esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b74a8: test eax, eax
        R.push((R.ebx >>> 0)); // 6b74aa: push ebx
        R.push((R.ebp >>> 0)); // 6b74ab: push ebp
        R.push((R.esi >>> 0)); // 6b74ac: push esi
        R.push((R.edi >>> 0)); // 6b74ad: push edi
        if (R.zf) { pc = 0x6b798d; continue; } // 6b74ae: je 0x6b798d
        pc = 0x6b74b4; continue;
      case 0x6b74b4:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 6b74b4: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6b74b7: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6b74bf: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6b74c2: mov ecx, dword ptr [0xb67dc8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 6b74c8: cmp word ptr [ecx], 0
        if (R.cLE) { pc = 0x6b798d; continue; } // 6b74cc: jle 0x6b798d
        pc = 0x6b74d2; continue;
      case 0x6b74d2:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6b74d2: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 6b74d7: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b74d9: test edi, edi
        if (R.zf) { pc = 0x6b798d; continue; } // 6b74db: je 0x6b798d
        pc = 0x6b74e1; continue;
      case 0x6b74e1:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6b74e1: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6b74e4: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b74ea: mov ebx, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b74ee: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b74f0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6b74f3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b74f6: add edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 6b74f8: mov eax, dword ptr [ebx + 0x1c]
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 6b74fb: lea esi, [ecx + edx*4]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6b74fe: cmp esi, eax
        if (R.zf) { pc = 0x6b750b; continue; } // 6b7500: je 0x6b750b
        pc = 0x6b7502; continue;
      case 0x6b7502:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x20) | 0) >>> 0), 32); // 6b7502: cmp esi, dword ptr [ebx + 0x20]
        if (!R.zf) { pc = 0x6b7973; continue; } // 6b7505: jne 0x6b7973
        pc = 0x6b750b; continue;
      case 0x6b750b:
        R.push((R.esi >>> 0)); // 6b750b: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b750c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7511: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7514: test eax, eax
        if (!R.zf) { pc = 0x6b7973; continue; } // 6b7516: jne 0x6b7973
        pc = 0x6b751c; continue;
      case 0x6b751c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b751c: mov ax, word ptr [edi + 0x13]
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 6b7520: cmp ax, 0x82
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b7524: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6b755f; continue; } // 6b7528: jne 0x6b755f
        pc = 0x6b752a; continue;
      case 0x6b752a:
        R.eax = (R.m.u32(((R.edi + 0x15) | 0) >>> 0)) | 0; // 6b752a: mov eax, dword ptr [edi + 0x15]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b752d: mov edi, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 6b752f: push ebx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7530: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b7533: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7536: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b7539: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b753e: lea edx, [eax + ecx*2]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6b7541: lea ecx, [edi + edi*4]
        R.push((R.edx >>> 0)); // 6b7544: push edx
        R.edi = (((R.edi + R.ecx * 2) | 0)) | 0; // 6b7545: lea edi, [edi + ecx*2]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b7548: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 6b754e: lea edx, [edi + edi*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b7551: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 6b7554: push eax
        R.call(0x759610, { n: 3, thisEcx: true, calleeClean: true }); // 6b7555: call 0x759610
        pc = 0x6b7973; continue; // 6b755a: jmp 0x6b7973
      case 0x6b755f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x13, 16); // 6b755f: cmp ax, 0x13
        if (!R.zf) { pc = 0x6b763f; continue; } // 6b7563: jne 0x6b763f
        pc = 0x6b7569; continue;
      case 0x6b7569:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b7569: mov eax, dword ptr [edi]
        R.push((R.esi >>> 0)); // 6b756b: push esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b756c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b756f: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b7572: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7578: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b757b: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 6b7580: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 6b7583: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b7584: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 6b7589: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6b758b: test ebp, ebp
        if (R.zf) { pc = 0x6b7973; continue; } // 6b758d: je 0x6b7973
        pc = 0x6b7593; continue;
      case 0x6b7593:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 6b7593: mov eax, dword ptr [edi + 8]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b7596: mov ecx, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7598: test eax, eax
        if (!R.zf) { pc = 0x6b75cc; continue; } // 6b759a: jne 0x6b75cc
        pc = 0x6b759c; continue;
      case 0x6b759c:
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b759c: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6b75a1: test al, 0x40
        if (R.zf) { pc = 0x6b75ae; continue; } // 6b75a3: je 0x6b75ae
        pc = 0x6b75a5; continue;
      case 0x6b75a5:
        R.push(0x40); // 6b75a5: push 0x40
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b75a7: mov ecx, ebp
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 6b75a9: call 0x8676d0
        pc = 0x6b75ae; continue;
      case 0x6b75ae:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x2000000, 32); // 6b75ae: test dword ptr [ebp + 0x45], 0x2000000
        if (R.zf) { pc = 0x6b7973; continue; } // 6b75b5: je 0x6b7973
        pc = 0x6b75bb; continue;
      case 0x6b75bb:
        R.push(0x2000000); // 6b75bb: push 0x2000000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b75c0: mov ecx, ebp
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 6b75c2: call 0x8674e0
        pc = 0x6b7973; continue; // 6b75c7: jmp 0x6b7973
      case 0x6b75cc:
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b75cc: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6b75d1: test al, 0x40
        if (R.zf) { pc = 0x6b75db; continue; } // 6b75d3: je 0x6b75db
        pc = 0x6b75d5; continue;
      case 0x6b75d5:
        R.sub(R.m.u8(((R.ebx + 0x5b) | 0) >>> 0), 0x6, 8); // 6b75d5: cmp byte ptr [ebx + 0x5b], 6
        if (R.cL) { pc = 0x6b75ec; continue; } // 6b75d9: jl 0x6b75ec
        pc = 0x6b75db; continue;
      case 0x6b75db:
        R.ecx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b75db: movsx ecx, byte ptr [ebx + 0x5b]
        R.push((R.ecx >>> 0)); // 6b75df: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b75e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b75e5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b75e8: test eax, eax
        if (!R.zf) { pc = 0x6b7622; continue; } // 6b75ea: jne 0x6b7622
        pc = 0x6b75ec; continue;
      case 0x6b75ec:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b75ec: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b75f0: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 6b75f6: push 0
        R.push((R.edx >>> 0)); // 6b75f8: push edx
        R.push(0x13); // 6b75f9: push 0x13
        R.push((R.esi >>> 0)); // 6b75fb: push esi
        R.push((R.ebx >>> 0)); // 6b75fc: push ebx
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 6b75fd: call 0x72c1f0
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x2000000, 32); // 6b7602: test dword ptr [ebp + 0x45], 0x2000000
        if (!R.zf) { pc = 0x6b7973; continue; } // 6b7609: jne 0x6b7973
        pc = 0x6b760f; continue;
      case 0x6b760f:
        R.push(0x0); // 6b760f: push 0
        R.push(0x2000000); // 6b7611: push 0x2000000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b7616: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 6b7618: call 0x867700
        pc = 0x6b7973; continue; // 6b761d: jmp 0x6b7973
      case 0x6b7622:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b7622: mov ecx, ebp
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b7624: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6b7629: test al, 0x40
        if (!R.zf) { pc = 0x6b7973; continue; } // 6b762b: jne 0x6b7973
        pc = 0x6b7631; continue;
      case 0x6b7631:
        R.push(0x40); // 6b7631: push 0x40
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b7633: mov ecx, ebp
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 6b7635: call 0x867560
        pc = 0x6b7973; continue; // 6b763a: jmp 0x6b7973
      case 0x6b763f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6b763f: cmp ax, 0xa
        if (!R.zf) { pc = 0x6b76f5; continue; } // 6b7643: jne 0x6b76f5
        pc = 0x6b7649; continue;
      case 0x6b7649:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b7649: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b764b: mov edx, dword ptr [0xae23bc]
        R.push((R.esi >>> 0)); // 6b7651: push esi
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6b7652: lea eax, [edi + edi*4]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 6b7655: lea eax, [edi + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7658: lea ecx, [eax + eax*4]
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 6b765b: lea edi, [edx + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b765e: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 6b7664: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b7665: call 0x4cf5f0
        R.ebx = ((R.eax >>> 0)) | 0; // 6b766a: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6b766c: test ebx, ebx
        if (R.zf) { pc = 0x6b7973; continue; } // 6b766e: je 0x6b7973
        pc = 0x6b7674; continue;
      case 0x6b7674:
        R.push(0x0); // 6b7674: push 0
        R.push(0x4000000); // 6b7676: push 0x4000000
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b767b: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 6b767d: call 0x867700
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 6b7682: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7685: test eax, eax
        if (R.zf) { pc = 0x6b7973; continue; } // 6b7687: je 0x6b7973
        pc = 0x6b768d; continue;
      case 0x6b768d:
        R.eax = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b768d: movsx eax, byte ptr [edi + 0x5d]
        R.push((R.eax >>> 0)); // 6b7691: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7692: call 0x90cfc0
        R.push(0x5); // 6b7697: push 5
        R.ebp = ((R.eax >>> 0)) | 0; // 6b7699: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b769b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b76a0: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6b76a3: cmp ebp, eax
        if (R.cL) { pc = 0x6b76c6; continue; } // 6b76a5: jl 0x6b76c6
        pc = 0x6b76a7; continue;
      case 0x6b76a7:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b76a7: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edi >>> 0)); // 6b76ad: push edi
        R.call(0x735840, { n: 1, thisEcx: true, calleeClean: true }); // 6b76ae: call 0x735840
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b76b3: test al, al
        if (!R.zf) { pc = 0x6b76c6; continue; } // 6b76b5: jne 0x6b76c6
        pc = 0x6b76b7; continue;
      case 0x6b76b7:
        R.ecx = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 6b76b7: mov ecx, dword ptr [ebx + 0x45]
        R.ecx = (R.sub((R.ecx >>> 0), 0x4000000, 32)) | 0; // 6b76ba: sub ecx, 0x4000000
        if (R.zf) { pc = 0x6b7973; continue; } // 6b76c0: je 0x6b7973
        pc = 0x6b76c6; continue;
      case 0x6b76c6:
        R.push(0x7d0); // 6b76c6: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b76cb: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 6b76d0: mov edx, dword ptr [edi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x1194, 32)) | 0; // 6b76d3: add eax, 0x1194
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b76d8: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b76db: movsx ecx, word ptr [edx + 0xb]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b76df: cmp ecx, eax
        if (R.cLE) { pc = 0x6b7973; continue; } // 6b76e1: jle 0x6b7973
        pc = 0x6b76e7; continue;
      case 0x6b76e7:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b76e7: mov edx, dword ptr [esp + 0x1c]
        R.push(0x0); // 6b76eb: push 0
        R.push((R.edx >>> 0)); // 6b76ed: push edx
        R.push(0xa); // 6b76ee: push 0xa
        pc = 0x6b7966; continue; // 6b76f0: jmp 0x6b7966
      case 0x6b76f5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xb, 16); // 6b76f5: cmp ax, 0xb
        if (!R.zf) { pc = 0x6b771f; continue; } // 6b76f9: jne 0x6b771f
        pc = 0x6b76fb; continue;
      case 0x6b76fb:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b76fb: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b76fd: mov edx, dword ptr [0xae23bc]
        R.push((R.ebx >>> 0)); // 6b7703: push ebx
        R.push((R.esi >>> 0)); // 6b7704: push esi
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6b7705: lea eax, [edi + edi*4]
        R.edi = (((R.edi + R.eax * 2) | 0)) | 0; // 6b7708: lea edi, [edi + eax*2]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6b770b: lea ecx, [edi + edi*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 6b770e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 6b7711: push eax
        R.call(0x7daf50, { n: 3, thisEcx: false, calleeClean: false }); // 6b7712: call 0x7daf50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b7717: add esp, 0xc
        pc = 0x6b7973; continue; // 6b771a: jmp 0x6b7973
      case 0x6b771f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e, 16); // 6b771f: cmp ax, 0x1e
        if (!R.zf) { pc = 0x6b78cf; continue; } // 6b7723: jne 0x6b78cf
        pc = 0x6b7729; continue;
      case 0x6b7729:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b7729: mov eax, dword ptr [edi]
        R.push((R.esi >>> 0)); // 6b772b: push esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b772c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b772f: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b7732: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b7738: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b773b: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 6b7740: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 6b7743: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b7744: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 6b7749: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6b774b: test ebp, ebp
        if (R.zf) { pc = 0x6b7973; continue; } // 6b774d: je 0x6b7973
        pc = 0x6b7753; continue;
      case 0x6b7753:
        R.ecx = (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b7753: movsx ecx, byte ptr [ebx + 0x5a]
        R.push((R.ecx >>> 0)); // 6b7757: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7758: call 0x90cfc0
        R.push(0xa); // 6b775d: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 6b775f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7761: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b7766: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6b7769: cmp ebx, eax
        if (!R.cL) { pc = 0x6b777b; continue; } // 6b776b: jge 0x6b777b
        pc = 0x6b776d; continue;
      case 0x6b776d:
        R.push(0x0); // 6b776d: push 0
        R.push(0x40000); // 6b776f: push 0x40000
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b7774: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 6b7776: call 0x867700
        pc = 0x6b777b; continue;
      case 0x6b777b:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b777b: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b777f: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edx >>> 0)); // 6b7785: push edx
        R.push((R.edi >>> 0)); // 6b7786: push edi
        R.call(0x733a60, { n: 2, thisEcx: true, calleeClean: true }); // 6b7787: call 0x733a60
        R.push(0x0); // 6b778c: push 0
        R.push(0x0); // 6b778e: push 0
        R.push(0x1); // 6b7790: push 1
        R.push(0x1); // 6b7792: push 1
        R.push((R.esi >>> 0)); // 6b7794: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b7795: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b779a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b779d: test eax, eax
        if (!R.zf) { pc = 0x6b784b; continue; } // 6b779f: jne 0x6b784b
        pc = 0x6b77a5; continue;
      case 0x6b77a5:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6b77a5: mov ecx, dword ptr [esi + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b77ab: test ecx, ecx
        if (R.zf) { pc = 0x6b784b; continue; } // 6b77ad: je 0x6b784b
        pc = 0x6b77b3; continue;
      case 0x6b77b3:
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6b77b3: mov eax, dword ptr [ecx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b77b6: test eax, eax
        if (R.zf) { pc = 0x6b784b; continue; } // 6b77b8: je 0x6b784b
        pc = 0x6b77be; continue;
      case 0x6b77be:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xf, 8); // 6b77be: cmp byte ptr [eax + 0x14], 0xf
        if (R.cLE) { pc = 0x6b784b; continue; } // 6b77c2: jle 0x6b784b
        pc = 0x6b77c8; continue;
      case 0x6b77c8:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b77c8: mov edi, dword ptr [edi]
        R.push(0x1); // 6b77ca: push 1
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6b77cc: lea eax, [edi + edi*4]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 6b77cf: lea eax, [edi + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b77d2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b77d5: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 6b77da: lea edx, [eax + edx*2]
        R.push((R.edx >>> 0)); // 6b77dd: push edx
        R.push((R.ecx >>> 0)); // 6b77de: push ecx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 6b77df: call 0x547af0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6b77e4: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b77ea: add esp, 0xc
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b77ed: test esi, esi
        if (R.zf) { pc = 0x6b7973; continue; } // 6b77ef: je 0x6b7973
        pc = 0x6b77f5; continue;
      case 0x6b77f5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b77f5: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b77f7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6b77fa: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b77fd: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0), 0xffce, 16)); // 6b77ff: add word ptr [eax + edx + 0xa], -0x32
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b7805: mov esi, dword ptr [esi]
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 6b7807: lea eax, [eax + edx + 0xa]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 6b780b: lea eax, [esi + esi*8]
        R.edx = (((R.esi + R.eax * 8) | 0)) | 0; // 6b780e: lea edx, [esi + eax*8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b7811: mov eax, dword ptr [ecx]
        R.ecx = (((R.edx + R.eax + 0xa) | 0)) | 0; // 6b7813: lea ecx, [edx + eax + 0xa]
        pc = 0x6b7817; continue;
      case 0x6b7817:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7817: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6b781a: cmp ax, 1
        if (!R.cL) { pc = 0x6b782d; continue; } // 6b781e: jge 0x6b782d
        pc = 0x6b7820; continue;
      case 0x6b7820:
        R.eax = (0x1) | 0; // 6b7820: mov eax, 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7825: mov word ptr [ecx], ax
        pc = 0x6b7973; continue; // 6b7828: jmp 0x6b7973
      case 0x6b782d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 6b782d: cmp ax, 0x2710
        if (R.cLE) { pc = 0x6b7840; continue; } // 6b7831: jle 0x6b7840
        pc = 0x6b7833; continue;
      case 0x6b7833:
        R.eax = (0x2710) | 0; // 6b7833: mov eax, 0x2710
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7838: mov word ptr [ecx], ax
        pc = 0x6b7973; continue; // 6b783b: jmp 0x6b7973
      case 0x6b7840:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b7840: movsx eax, ax
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7843: mov word ptr [ecx], ax
        pc = 0x6b7973; continue; // 6b7846: jmp 0x6b7973
      case 0x6b784b:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6b784b: mov ecx, dword ptr [0xb67a44]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b7851: test esi, esi
        if (R.zf) { pc = 0x6b789a; continue; } // 6b7853: je 0x6b789a
        pc = 0x6b7855; continue;
      case 0x6b7855:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b7855: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b7857: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6b785a: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b785d: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0), 0xffb5, 16)); // 6b785f: add word ptr [eax + edx + 0xa], -0x4b
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 6b7865: lea eax, [eax + edx + 0xa]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b7869: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b786b: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b786d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6b7870: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 6b7873: lea ecx, [eax + ecx + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7877: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6b787a: cmp ax, 1
        if (!R.cL) { pc = 0x6b7887; continue; } // 6b787e: jge 0x6b7887
        pc = 0x6b7880; continue;
      case 0x6b7880:
        R.eax = (0x1) | 0; // 6b7880: mov eax, 1
        pc = 0x6b7897; continue; // 6b7885: jmp 0x6b7897
      case 0x6b7887:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 6b7887: cmp ax, 0x2710
        if (R.cLE) { pc = 0x6b7894; continue; } // 6b788b: jle 0x6b7894
        pc = 0x6b788d; continue;
      case 0x6b788d:
        R.eax = (0x2710) | 0; // 6b788d: mov eax, 0x2710
        pc = 0x6b7897; continue; // 6b7892: jmp 0x6b7897
      case 0x6b7894:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b7894: movsx eax, ax
        pc = 0x6b7897; continue;
      case 0x6b7897:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7897: mov word ptr [ecx], ax
        pc = 0x6b789a; continue;
      case 0x6b789a:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 6b789a: mov ecx, dword ptr [0xb67a44]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b78a0: test esi, esi
        if (R.zf) { pc = 0x6b7973; continue; } // 6b78a2: je 0x6b7973
        pc = 0x6b78a8; continue;
      case 0x6b78a8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b78a8: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b78aa: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6b78ad: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b78b0: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), 0xffb5, 16)); // 6b78b2: add word ptr [eax + edx + 0xc], -0x4b
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b78b8: mov esi, dword ptr [esi]
        R.eax = (((R.eax + R.edx + 0xc) | 0)) | 0; // 6b78ba: lea eax, [eax + edx + 0xc]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 6b78be: lea eax, [esi + esi*8]
        R.edx = (((R.esi + R.eax * 8) | 0)) | 0; // 6b78c1: lea edx, [esi + eax*8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b78c4: mov eax, dword ptr [ecx]
        R.ecx = (((R.edx + R.eax + 0xc) | 0)) | 0; // 6b78c6: lea ecx, [edx + eax + 0xc]
        pc = 0x6b7817; continue; // 6b78ca: jmp 0x6b7817
      case 0x6b78cf:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b78cf: mov edi, dword ptr [edi]
        R.push((R.esi >>> 0)); // 6b78d1: push esi
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6b78d2: lea ecx, [edi + edi*4]
        R.eax = (((R.edi + R.ecx * 2) | 0)) | 0; // 6b78d5: lea eax, [edi + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b78d8: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b78de: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b78e1: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b78e6: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 6b78e9: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b78ea: call 0x4cf5f0
        R.ebx = ((R.eax >>> 0)) | 0; // 6b78ef: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6b78f1: test ebx, ebx
        if (R.zf) { pc = 0x6b7973; continue; } // 6b78f3: je 0x6b7973
        pc = 0x6b78f5; continue;
      case 0x6b78f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b78f5: mov al, byte ptr [edi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 6b78f8: cmp al, 0x18
        if (!R.cL) { pc = 0x6b7912; continue; } // 6b78fa: jge 0x6b7912
        pc = 0x6b78fc; continue;
      case 0x6b78fc:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xf, 8); // 6b78fc: cmp byte ptr [edi + 0x5b], 0xf
        if (!R.cL) { pc = 0x6b7912; continue; } // 6b7900: jge 0x6b7912
        pc = 0x6b7902; continue;
      case 0x6b7902:
        R.ecx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b7902: movsx ecx, byte ptr [edi + 0x5a]
        R.push((R.ecx >>> 0)); // 6b7906: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7907: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 6b790c: mov ebp, eax
        R.push(0xf); // 6b790e: push 0xf
        pc = 0x6b7924; continue; // 6b7910: jmp 0x6b7924
      case 0x6b7912:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 6b7912: cmp al, 0x20
        if (!R.cL) { pc = 0x6b7932; continue; } // 6b7914: jge 0x6b7932
        pc = 0x6b7916; continue;
      case 0x6b7916:
        R.edx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b7916: movsx edx, byte ptr [edi + 0x5a]
        R.push((R.edx >>> 0)); // 6b791a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b791b: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 6b7920: mov ebp, eax
        R.push(0x8); // 6b7922: push 8
        pc = 0x6b7924; continue;
      case 0x6b7924:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7924: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b7929: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6b792c: cmp ebp, eax
        if (!R.cL) { pc = 0x6b795a; continue; } // 6b792e: jge 0x6b795a
        pc = 0x6b7930; continue;
      case 0x6b7930:
        pc = 0x6b794c; continue; // 6b7930: jmp 0x6b794c
      case 0x6b7932:
        R.eax = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b7932: movsx eax, byte ptr [edi + 0x5a]
        R.push((R.eax >>> 0)); // 6b7936: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7937: call 0x90cfc0
        R.push(0x6); // 6b793c: push 6
        R.ebp = ((R.eax >>> 0)) | 0; // 6b793e: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7940: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b7945: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6b7948: cmp ebp, eax
        if (!R.cL) { pc = 0x6b795a; continue; } // 6b794a: jge 0x6b795a
        pc = 0x6b794c; continue;
      case 0x6b794c:
        R.push(0x0); // 6b794c: push 0
        R.push(0x40000); // 6b794e: push 0x40000
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b7953: mov ecx, ebx
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 6b7955: call 0x867700
        pc = 0x6b795a; continue;
      case 0x6b795a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b795a: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b795e: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 6b7962: push 0
        R.push((R.ecx >>> 0)); // 6b7964: push ecx
        R.push((R.edx >>> 0)); // 6b7965: push edx
        pc = 0x6b7966; continue;
      case 0x6b7966:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b7966: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.esi >>> 0)); // 6b796c: push esi
        R.push((R.edi >>> 0)); // 6b796d: push edi
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 6b796e: call 0x72c1f0
        pc = 0x6b7973; continue;
      case 0x6b7973:
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6b7973: mov ecx, dword ptr [0xb67dc8]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b7979: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b797d: inc eax
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b797e: movsx edx, word ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6b7981: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b7983: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x6b74d2; continue; } // 6b7987: jl 0x6b74d2
        pc = 0x6b798d; continue;
      case 0x6b798d:
        R.edi = (R.pop()) | 0; // 6b798d: pop edi
        R.esi = (R.pop()) | 0; // 6b798e: pop esi
        R.ebp = (R.pop()) | 0; // 6b798f: pop ebp
        R.ebx = (R.pop()) | 0; // 6b7990: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b7991: add esp, 8
        return R.ret(0); // 6b7994: ret 
      default: throw new Error(`f_6b74a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
