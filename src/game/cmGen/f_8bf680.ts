// 0x8bf680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 600a50=5, 68d1b0=0t, 842080=2tc, 843e10=4tc, 849ce0=4tc, 84aeb0=2tc, 8c1290=1tc, 8c6220=3tc, 8c6db0=1c, 8cbf70=1tc, 8d5170=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bf680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bf680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8bf680:
        R.push((R.ecx >>> 0)); // 8bf680: push ecx
        R.push((R.ebx >>> 0)); // 8bf681: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8bf682: mov ebx, dword ptr [esp + 0xc]
        R.push((R.ebp >>> 0)); // 8bf686: push ebp
        R.push((R.esi >>> 0)); // 8bf687: push esi
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8bf688: mov esi, dword ptr [ebx]
        R.push((R.edi >>> 0)); // 8bf68a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8bf68b: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf68d: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf690: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf693: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf696: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf699: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf69e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bf6a1: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf6a2: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf6a8: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bf6ad: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8bf6b3: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf6b8: test eax, eax
        if (R.zf) { pc = 0x8bf6d2; continue; } // 8bf6ba: je 0x8bf6d2
        pc = 0x8bf6bc; continue;
      case 0x8bf6bc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bf6bc: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf6bf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf6c2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf6c5: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8bf6c7: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8bf6c9: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8bf6cc: mov dword ptr [esp + 0x18], edx
        pc = 0x8bf6da; continue; // 8bf6d0: jmp 0x8bf6da
      case 0x8bf6d2:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8bf6d2: mov dword ptr [esp + 0x18], 0
        pc = 0x8bf6da; continue;
      case 0x8bf6da:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bf6da: mov eax, dword ptr [esi + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf6dd: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf6df: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf6e2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf6e5: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bf6e7: lea eax, [ecx + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8bf6ea: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8bf6ee: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf6f2: test eax, eax
        if (R.zf) { pc = 0x8bf6fc; continue; } // 8bf6f4: je 0x8bf6fc
        pc = 0x8bf6f6; continue;
      case 0x8bf6f6:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8bf6f6: mov ecx, dword ptr [ebx]
        R.m.w8(((R.ecx + 0x2d) | 0) >>> 0, 0x1); // 8bf6f8: mov byte ptr [ecx + 0x2d], 1
        pc = 0x8bf6fc; continue;
      case 0x8bf6fc:
        R.push((R.esi >>> 0)); // 8bf6fc: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8bf6fd: mov ecx, edi
        R.call(0x8c1290, { n: 1, thisEcx: true, calleeClean: true }); // 8bf6ff: call 0x8c1290
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8bf704: mov eax, dword ptr [ebx]
        R.sub(R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 0x13, 8); // 8bf706: cmp byte ptr [eax + 0x2c], 0x13
        if (!R.zf) { pc = 0x8bf714; continue; } // 8bf70a: jne 0x8bf714
        pc = 0x8bf70c; continue;
      case 0x8bf70c:
        R.push((R.eax >>> 0)); // 8bf70c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8bf70d: mov ecx, edi
        R.call(0x8cbf70, { n: 1, thisEcx: true, calleeClean: true }); // 8bf70f: call 0x8cbf70
        pc = 0x8bf714; continue;
      case 0x8bf714:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf714: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x2); // 8bf717: mov byte ptr [esi + 0x2c], 2
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf71b: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf721: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf724: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf727: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 8bf72a: lea ebp, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf72d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8bf733: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bf734: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bf739: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8bf73f: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf744: test eax, eax
        if (R.zf) { pc = 0x8bf75a; continue; } // 8bf746: je 0x8bf75a
        pc = 0x8bf748; continue;
      case 0x8bf748:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bf748: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf74b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf74e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf751: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8bf753: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8bf755: lea ebx, [eax + edx*4]
        pc = 0x8bf75c; continue; // 8bf758: jmp 0x8bf75c
      case 0x8bf75a:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bf75a: xor ebx, ebx
        pc = 0x8bf75c; continue;
      case 0x8bf75c:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bf75c: mov eax, dword ptr [esi + 8]
        R.push((R.ebp >>> 0)); // 8bf75f: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf760: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf762: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf765: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf768: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bf76a: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bf76d: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8bf773: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bf774: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf779: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf77c: test eax, eax
        if (R.zf) { pc = 0x8bf7bf; continue; } // 8bf77e: je 0x8bf7bf
        pc = 0x8bf780; continue;
      case 0x8bf780:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bf780: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bf783: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf786: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf789: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf78e: test eax, eax
        if (R.zf) { pc = 0x8bf7bf; continue; } // 8bf790: je 0x8bf7bf
        pc = 0x8bf792; continue;
      case 0x8bf792:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bf792: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf794: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf79a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf79d: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf7a0: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8bf7a3: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bf7a6: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8bf7ac: push edx
        R.push((R.ebx >>> 0)); // 8bf7ad: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bf7ae: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf7b3: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf7b6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf7bb: test eax, eax
        if (!R.zf) { pc = 0x8bf792; continue; } // 8bf7bd: jne 0x8bf792
        pc = 0x8bf7bf; continue;
      case 0x8bf7bf:
        R.push((R.esi >>> 0)); // 8bf7bf: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8bf7c0: mov ecx, edi
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8bf7c2: call 0x8c6db0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8bf7c7: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 8bf7cb: mov ecx, edi
        R.push((R.eax >>> 0)); // 8bf7cd: push eax
        R.push((R.esi >>> 0)); // 8bf7ce: push esi
        R.call(0x8d5170, { n: 2, thisEcx: true, calleeClean: true }); // 8bf7cf: call 0x8d5170
        R.push(0x0); // 8bf7d4: push 0
        R.push(0x19); // 8bf7d6: push 0x19
        R.push((R.esi >>> 0)); // 8bf7d8: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8bf7d9: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8bf7db: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf7e0: mov al, byte ptr [esi + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8bf7e3: mov bl, 3
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bf7e5: cmp al, 2
        if (R.zf) { pc = 0x8bf7fd; continue; } // 8bf7e7: je 0x8bf7fd
        pc = 0x8bf7e9; continue;
      case 0x8bf7e9:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bf7e9: cmp al, bl
        if (R.zf) { pc = 0x8bf7fd; continue; } // 8bf7eb: je 0x8bf7fd
        pc = 0x8bf7ed; continue;
      case 0x8bf7ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bf7ed: cmp al, 0x14
        if (R.zf) { pc = 0x8bf7fd; continue; } // 8bf7ef: je 0x8bf7fd
        pc = 0x8bf7f1; continue;
      case 0x8bf7f1:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bf7f1: cmp al, 0xf
        if (R.zf) { pc = 0x8bf801; continue; } // 8bf7f3: je 0x8bf801
        pc = 0x8bf7f5; continue;
      case 0x8bf7f5:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bf7f5: cmp al, 0x10
        if (R.zf) { pc = 0x8bf7fd; continue; } // 8bf7f7: je 0x8bf7fd
        pc = 0x8bf7f9; continue;
      case 0x8bf7f9:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bf7f9: cmp al, 4
        if (!R.zf) { pc = 0x8bf86a; continue; } // 8bf7fb: jne 0x8bf86a
        pc = 0x8bf7fd; continue;
      case 0x8bf7fd:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bf7fd: cmp al, 0xf
        if (!R.zf) { pc = 0x8bf806; continue; } // 8bf7ff: jne 0x8bf806
        pc = 0x8bf801; continue;
      case 0x8bf801:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8bf801: cmp byte ptr [esi + 0x2e], bl
        if (R.cf) { pc = 0x8bf86a; continue; } // 8bf804: jb 0x8bf86a
        pc = 0x8bf806; continue;
      case 0x8bf806:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bf806: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf808: test eax, eax
        if (R.zf) { pc = 0x8bf853; continue; } // 8bf80a: je 0x8bf853
        pc = 0x8bf80c; continue;
      case 0x8bf80c:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bf80c: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bf80f: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bf812: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf814: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf819: test eax, eax
        if (R.zf) { pc = 0x8bf853; continue; } // 8bf81b: je 0x8bf853
        pc = 0x8bf81d; continue;
      case 0x8bf81d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bf81d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bf81f: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8bf821: mov ecx, dword ptr [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf824: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bf827: cmp al, 2
        if (R.zf) { pc = 0x8bf83f; continue; } // 8bf829: je 0x8bf83f
        pc = 0x8bf82b; continue;
      case 0x8bf82b:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bf82b: cmp al, bl
        if (R.zf) { pc = 0x8bf83f; continue; } // 8bf82d: je 0x8bf83f
        pc = 0x8bf82f; continue;
      case 0x8bf82f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bf82f: cmp al, 0x14
        if (R.zf) { pc = 0x8bf83f; continue; } // 8bf831: je 0x8bf83f
        pc = 0x8bf833; continue;
      case 0x8bf833:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bf833: cmp al, 0xf
        if (R.zf) { pc = 0x8bf843; continue; } // 8bf835: je 0x8bf843
        pc = 0x8bf837; continue;
      case 0x8bf837:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bf837: cmp al, 0x10
        if (R.zf) { pc = 0x8bf83f; continue; } // 8bf839: je 0x8bf83f
        pc = 0x8bf83b; continue;
      case 0x8bf83b:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bf83b: cmp al, 4
        if (!R.zf) { pc = 0x8bf86a; continue; } // 8bf83d: jne 0x8bf86a
        pc = 0x8bf83f; continue;
      case 0x8bf83f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bf83f: cmp al, 0xf
        if (!R.zf) { pc = 0x8bf848; continue; } // 8bf841: jne 0x8bf848
        pc = 0x8bf843; continue;
      case 0x8bf843:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8bf843: cmp byte ptr [ecx + 0x2e], bl
        if (R.cf) { pc = 0x8bf86a; continue; } // 8bf846: jb 0x8bf86a
        pc = 0x8bf848; continue;
      case 0x8bf848:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bf848: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf84a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf84f: test eax, eax
        if (!R.zf) { pc = 0x8bf81d; continue; } // 8bf851: jne 0x8bf81d
        pc = 0x8bf853; continue;
      case 0x8bf853:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf853: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8bf856: mov edx, dword ptr [edi + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf85c: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8bf85f: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8bf862: test al, 1
        if (R.zf) { pc = 0x8bf86a; continue; } // 8bf864: je 0x8bf86a
        pc = 0x8bf866; continue;
      case 0x8bf866:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8bf866: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bf868: mov byte ptr [ecx], al
        pc = 0x8bf86a; continue;
      case 0x8bf86a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf86a: mov cl, byte ptr [esi + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bf86d: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 8bf86f: cmp cl, 0xb
        R.push(0x0); // 8bf872: push 0
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8bf874: setne al
        R.push((R.eax >>> 0)); // 8bf877: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf878: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf87b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf87e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf881: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf884: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf889: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bf88c: mov eax, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8bf88f: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bf890: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf896: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf899: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf89b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf89e: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bf8a0: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bf8a3: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8bf8a9: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8bf8aa: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf8af: test eax, eax
        if (R.zf) { pc = 0x8bf8f5; continue; } // 8bf8b1: je 0x8bf8f5
        pc = 0x8bf8b3; continue;
      case 0x8bf8b3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bf8b3: mov dl, byte ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8bf8b5: cmp dl, 0xb
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bf8b8: mov edx, dword ptr [0xae23b4]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8bf8be: setne al
        R.push((R.eax >>> 0)); // 8bf8c1: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bf8c2: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf8c5: add edx, eax
        R.push(0x1); // 8bf8c7: push 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf8c9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8bf8cc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf8cf: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8bf8d1: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8bf8d4: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf8d5: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf8d8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf8db: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf8de: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf8e1: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf8e6: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bf8e9: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bf8ea: mov ecx, dword ptr [edi + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8bf8f0: call 0x843e10
        pc = 0x8bf8f5; continue;
      case 0x8bf8f5:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bf8f5: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bf8f8: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf8fe: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bf900: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bf903: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bf906: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bf908: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bf90b: lea edx, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf90e: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 8bf911: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf912: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf915: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf918: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf91d: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bf920: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf921: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8bf927: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf92c: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8bf92f: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf933: test eax, eax
        if (R.zf) { pc = 0x8bf981; continue; } // 8bf935: je 0x8bf981
        pc = 0x8bf937; continue;
      case 0x8bf937:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bf937: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8bf93a: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf93d: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf940: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8bf945: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8bf947: test ebp, ebp
        if (R.zf) { pc = 0x8bf981; continue; } // 8bf949: je 0x8bf981
        pc = 0x8bf94b; continue;
      case 0x8bf94b:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8bf94b: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8bf94e: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8bf94f: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf952: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf955: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf958: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf95b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf960: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bf963: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bf964: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8bf96a: call 0x4ccb30
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, 0x0); // 8bf96f: mov byte ptr [ebp + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf973: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf976: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8bf97b: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8bf97d: test ebp, ebp
        if (!R.zf) { pc = 0x8bf94b; continue; } // 8bf97f: jne 0x8bf94b
        pc = 0x8bf981; continue;
      case 0x8bf981:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf981: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf984: test eax, eax
        if (R.zf) { pc = 0x8bfa21; continue; } // 8bf986: je 0x8bfa21
        pc = 0x8bf98c; continue;
      case 0x8bf98c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8bf98c: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf990: test eax, eax
        if (R.zf) { pc = 0x8bfa21; continue; } // 8bf992: je 0x8bfa21
        pc = 0x8bf998; continue;
      case 0x8bf998:
        R.push(0x0); // 8bf998: push 0
        R.push(0x0); // 8bf99a: push 0
        R.push(0x1); // 8bf99c: push 1
        R.push(0x0); // 8bf99e: push 0
        R.push((R.eax >>> 0)); // 8bf9a0: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8bf9a1: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bf9a6: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bf9a9: test eax, eax
        if (!R.zf) { pc = 0x8bfa21; continue; } // 8bf9ab: jne 0x8bfa21
        pc = 0x8bf9ad; continue;
      case 0x8bf9ad:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf9ad: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bf9b0: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8bf9b3: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bf9b6: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bf9b9: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8bf9be: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8bf9c0: test ebp, ebp
        if (R.zf) { pc = 0x8bfa21; continue; } // 8bf9c2: je 0x8bfa21
        pc = 0x8bf9c4; continue;
      case 0x8bf9c4:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8bf9c4: mov eax, dword ptr [ebp]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8bf9c7: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 8bf9cb: push ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf9cc: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bf9cf: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf9d2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf9d5: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf9da: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bf9dd: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bf9de: mov ecx, dword ptr [edi + 0x856]
        R.call(0x842080, { n: 2, thisEcx: true, calleeClean: true }); // 8bf9e4: call 0x842080
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8bf9e9: test al, al
        if (R.zf) { pc = 0x8bfa13; continue; } // 8bf9eb: je 0x8bfa13
        pc = 0x8bf9ed; continue;
      case 0x8bf9ed:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8bf9ed: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bf9f0: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8bf9f6: push 0
        R.push(0x1); // 8bf9f8: push 1
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bf9fa: lea edx, [eax + eax*4]
        R.push((R.ebx >>> 0)); // 8bf9fd: push ebx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8bf9fe: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfa01: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8bfa04: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8bfa07: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8bfa0d: push edx
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8bfa0e: call 0x843e10
        pc = 0x8bfa13; continue;
      case 0x8bfa13:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfa13: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfa16: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8bfa1b: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8bfa1d: test ebp, ebp
        if (!R.zf) { pc = 0x8bf9c4; continue; } // 8bfa1f: jne 0x8bf9c4
        pc = 0x8bfa21; continue;
      case 0x8bfa21:
        R.edi = (R.pop()) | 0; // 8bfa21: pop edi
        R.esi = (R.pop()) | 0; // 8bfa22: pop esi
        R.ebp = (R.pop()) | 0; // 8bfa23: pop ebp
        R.ebx = (R.pop()) | 0; // 8bfa24: pop ebx
        R.ecx = (R.pop()) | 0; // 8bfa25: pop ecx
        return R.ret(3); // 8bfa26: ret 0xc
      default: throw new Error(`f_8bf680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
