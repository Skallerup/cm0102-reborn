// 0x403350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 403600=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403350:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 403350: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 403356: push ebx
        R.push((R.ebp >>> 0)); // 403357: push ebp
        R.push((R.esi >>> 0)); // 403358: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 403359: mov esi, ecx
        R.push((R.edi >>> 0)); // 40335b: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x20e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40335c: mov ax, word ptr [esi + 0x20e]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 403363: cmp ax, 0xffff
        if (R.zf) { pc = 0x403392; continue; } // 403367: je 0x403392
        pc = 0x403369; continue;
      case 0x403369:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 403369: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 40336c: mov eax, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40336e: mov dx, word ptr [esi + 0xb72]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403375: shl eax, 5
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 403378: xor ebx, ebx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 40337a: add eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0x208) | 0) >>> 0)) | 0; // 40337c: mov ecx, dword ptr [esi + 0x208]
        R.m.w32(((R.esi + 0xbe9) | 0) >>> 0, (R.ebx >>> 0)); // 403382: mov dword ptr [esi + 0xbe9], ebx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 403388: lea eax, [eax + eax*2]
        R.m.w16(((R.ecx + R.eax * 4 + 0x7c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 40338b: mov word ptr [ecx + eax*4 + 0x7c], dx
        pc = 0x403394; continue; // 403390: jmp 0x403394
      case 0x403392:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 403392: xor ebx, ebx
        pc = 0x403394; continue;
      case 0x403394:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 403394: mov ecx, dword ptr [esi + 0x18]
        R.m.w16(((R.esi + 0xb76) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 403397: mov word ptr [esi + 0xb76], bx
        R.logic((R.ecx >>> 0) & 0x80000, 32); // 40339e: test ecx, 0x80000
        if (!R.zf) { pc = 0x4035ec; continue; } // 4033a4: jne 0x4035ec
        pc = 0x4033aa; continue;
      case 0x4033aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4033aa: mov al, byte ptr [esi + 0xbab]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4033b0: test al, al
        if (R.zf) { pc = 0x4035ec; continue; } // 4033b2: je 0x4035ec
        pc = 0x4033b8; continue;
      case 0x4033b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 4033b8: cmp al, 0x1e
        if (R.cBE) { pc = 0x4033ec; continue; } // 4033ba: jbe 0x4033ec
        pc = 0x4033bc; continue;
      case 0x4033bc:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4033bc: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 4033c0: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 4033c7: push eax
        R.push((R.ecx >>> 0)); // 4033c8: push ecx
        R.push((R.ebx >>> 0)); // 4033c9: push ebx
        R.push((R.ebx >>> 0)); // 4033ca: push ebx
        R.push(0x9873c0); // 4033cb: push 0x9873c0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4033d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4033d5: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4033d8: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4033dc: lea eax, [esp + 0x11c]
        R.push(0x1f1); // 4033e3: push 0x1f1
        R.push((R.edx >>> 0)); // 4033e8: push edx
        R.push((R.eax >>> 0)); // 4033e9: push eax
        pc = 0x40342c; continue; // 4033ea: jmp 0x40342c
      case 0x4033ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4033ec: mov al, byte ptr [esi + 0xbac]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4033f2: test al, al
        if (R.zf) { pc = 0x4035ec; continue; } // 4033f4: je 0x4035ec
        pc = 0x4033fa; continue;
      case 0x4033fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 4033fa: cmp al, 0x1e
        if (R.cBE) { pc = 0x403465; continue; } // 4033fc: jbe 0x403465
        pc = 0x4033fe; continue;
      case 0x4033fe:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 4033fe: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 403405: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 403409: push ecx
        R.push((R.edx >>> 0)); // 40340a: push edx
        R.push((R.ebx >>> 0)); // 40340b: push ebx
        R.push((R.ebx >>> 0)); // 40340c: push ebx
        R.push(0x9873c0); // 40340d: push 0x9873c0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 403412: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 403417: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 40341a: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 403421: lea ecx, [esp + 0x1c]
        R.push(0x1fb); // 403425: push 0x1fb
        R.push((R.eax >>> 0)); // 40342a: push eax
        R.push((R.ecx >>> 0)); // 40342b: push ecx
        pc = 0x40342c; continue;
      case 0x40342c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40342c: call 0x90d130
        R.push((R.eax >>> 0)); // 403431: push eax
        R.push(0x9870e8); // 403432: push 0x9870e8
        R.push(0xae24d0); // 403437: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40343c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 403441: push ebx
        R.push(0xae24d0); // 403442: push 0xae24d0
        R.push(0x9870e0); // 403447: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40344c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 403451: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 403454: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 40345a: pop edi
        R.esi = (R.pop()) | 0; // 40345b: pop esi
        R.ebp = (R.pop()) | 0; // 40345c: pop ebp
        R.ebx = (R.pop()) | 0; // 40345d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 40345e: add esp, 0x20c
        return R.ret(0); // 403464: ret 
      case 0x403465:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 403465: test cl, 1
        if (R.zf) { pc = 0x403472; continue; } // 403468: je 0x403472
        pc = 0x40346a; continue;
      case 0x40346a:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 40346a: xor ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 40346c: mov dword ptr [esp + 0x10], ebx
        pc = 0x40348c; continue; // 403470: jmp 0x40348c
      case 0x403472:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 403472: test cl, 0x10
        R.ebp = (0x2) | 0; // 403475: mov ebp, 2
        if (!R.zf) { pc = 0x403488; continue; } // 40347a: jne 0x403488
        pc = 0x40347c; continue;
      case 0x40347c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 40347c: cmp al, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x8); // 40347e: mov dword ptr [esp + 0x10], 8
        if (!R.zf) { pc = 0x40348c; continue; } // 403486: jne 0x40348c
        pc = 0x403488; continue;
      case 0x403488:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 403488: mov dword ptr [esp + 0x10], ebp
        pc = 0x40348c; continue;
      case 0x40348c:
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 40348c: mov edi, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 40348f: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.ebp + R.ebp) | 0)) | 0; // 403493: lea edx, [ebp + ebp]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 403497: and eax, 0xff
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 40349c: sub edi, edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 40349e: mov edx, dword ptr [esi]
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 4034a0: neg ecx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 4034a2: sub edi, edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4034a4: mov edx, dword ptr [esi + 4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4034a7: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4034a9: sub ecx, edx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4034ab: mov edx, dword ptr [esi + 0xc]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4034ae: inc edi
        R.ecx = (((R.ecx + R.edx + 0x1) | 0)) | 0; // 4034af: lea ecx, [ecx + edx + 1]
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4034b3: mov edx, dword ptr [esi + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4034b6: inc edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4034b7: mov dword ptr [esp + 0x14], ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4034bb: cmp edx, eax
        if (R.cLE) { pc = 0x4034cf; continue; } // 4034bd: jle 0x4034cf
        pc = 0x4034bf; continue;
      case 0x4034bf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4034bf: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 4034c3: mov ecx, esi
        R.push((R.eax >>> 0)); // 4034c5: push eax
        R.push((R.ebp >>> 0)); // 4034c6: push ebp
        R.call(0x403600, { n: 2, thisEcx: true, calleeClean: true }); // 4034c7: call 0x403600
        R.edi = (R.sub((R.edi >>> 0), 0x16, 32)) | 0; // 4034cc: sub edi, 0x16
        pc = 0x4034cf; continue;
      case 0x4034cf:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4034cf: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4034d1: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4034d3: mov dl, byte ptr [esi + 0xbab]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4034d9: dec edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4034da: test edx, edx
        if (R.cL) { pc = 0x4034ee; continue; } // 4034dc: jl 0x4034ee
        pc = 0x4034de; continue;
      case 0x4034de:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4034de: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0xbad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4034e0: mov cl, byte ptr [esi + eax + 0xbad]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4034e7: add ebx, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4034e9: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4034ea: cmp eax, edx
        if (R.cLE) { pc = 0x4034de; continue; } // 4034ec: jle 0x4034de
        pc = 0x4034ee; continue;
      case 0x4034ee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4034ee: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4034f0: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4034f2: test edx, edx
        if (R.cL) { pc = 0x403559; continue; } // 4034f4: jl 0x403559
        pc = 0x4034f6; continue;
      case 0x4034f6:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4034f6: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0xbad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4034f8: mov dl, byte ptr [esi + ecx + 0xbad]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4034ff: add eax, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 403501: test ecx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 403503: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x40350e; continue; } // 403507: jne 0x40350e
        pc = 0x403509; continue;
      case 0x403509:
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 403509: mov dword ptr [esi + 0x1c], ebp
        pc = 0x40351c; continue; // 40350c: jmp 0x40351c
      case 0x40350e:
        R.edx = (R.m.u32(((R.esi + R.ecx * 4 + 0x108) | 0) >>> 0)) | 0; // 40350e: mov edx, dword ptr [esi + ecx*4 + 0x108]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 403515: add edx, 2
        R.m.w32(((R.esi + R.ecx * 4 + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 403518: mov dword ptr [esi + ecx*4 + 0x1c], edx
        pc = 0x40351c; continue;
      case 0x40351c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 40351c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40351e: mov dl, byte ptr [esi + 0xbab]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 403524: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 403525: cmp ecx, edx
        if (!R.cL) { pc = 0x403540; continue; } // 403527: jge 0x403540
        pc = 0x403529; continue;
      case 0x403529:
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 403529: imul eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 40352c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 40352d: idiv ebx
        R.eax = (((R.eax + R.ebp + -0x1) | 0)) | 0; // 40352f: lea eax, [eax + ebp - 1]
        R.m.w32(((R.esi + R.ecx * 4 + 0x10c) | 0) >>> 0, (R.eax >>> 0)); // 403533: mov dword ptr [esi + ecx*4 + 0x10c], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 40353a: mov eax, dword ptr [esp + 0x18]
        pc = 0x40354b; continue; // 40353e: jmp 0x40354b
      case 0x403540:
        R.edx = (((R.edi + R.ebp + -0x1) | 0)) | 0; // 403540: lea edx, [edi + ebp - 1]
        R.m.w32(((R.esi + R.ecx * 4 + 0x10c) | 0) >>> 0, (R.edx >>> 0)); // 403544: mov dword ptr [esi + ecx*4 + 0x10c], edx
        pc = 0x40354b; continue;
      case 0x40354b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 40354b: xor edx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 40354d: inc ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40354e: mov dl, byte ptr [esi + 0xbab]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 403554: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 403555: cmp ecx, edx
        if (R.cLE) { pc = 0x4034f6; continue; } // 403557: jle 0x4034f6
        pc = 0x403559; continue;
      case 0x403559:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 403559: xor edx, edx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 40355b: xor ebp, ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40355d: mov dl, byte ptr [esi + 0xbac]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 403563: xor eax, eax
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 403565: dec edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 403566: test edx, edx
        if (R.cL) { pc = 0x40357a; continue; } // 403568: jl 0x40357a
        pc = 0x40356a; continue;
      case 0x40356a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 40356a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0xbcb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40356c: mov cl, byte ptr [esi + eax + 0xbcb]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 403573: add ebp, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 403575: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 403576: cmp eax, edx
        if (R.cLE) { pc = 0x40356a; continue; } // 403578: jle 0x40356a
        pc = 0x40357a; continue;
      case 0x40357a:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 40357a: xor edi, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 40357c: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 40357e: test edx, edx
        if (R.cL) { pc = 0x4035ec; continue; } // 403580: jl 0x4035ec
        pc = 0x403582; continue;
      case 0x403582:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 403582: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0xbcb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403584: mov dl, byte ptr [esi + ecx + 0xbcb]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 40358b: add edi, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 40358d: test ecx, ecx
        if (!R.zf) { pc = 0x40359d; continue; } // 40358f: jne 0x40359d
        pc = 0x403591; continue;
      case 0x403591:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 403591: mov ebx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0x94) | 0) >>> 0, (R.ebx >>> 0)); // 403595: mov dword ptr [esi + 0x94], ebx
        pc = 0x4035b2; continue; // 40359b: jmp 0x4035b2
      case 0x40359d:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + 0x180) | 0) >>> 0)) | 0; // 40359d: mov eax, dword ptr [esi + ecx*4 + 0x180]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4035a4: mov ebx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4035a8: add eax, 2
        R.m.w32(((R.esi + R.ecx * 4 + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 4035ab: mov dword ptr [esi + ecx*4 + 0x94], eax
        pc = 0x4035b2; continue;
      case 0x4035b2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4035b2: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4035b4: mov dl, byte ptr [esi + 0xbac]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4035ba: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4035bb: cmp ecx, edx
        if (!R.cL) { pc = 0x4035cf; continue; } // 4035bd: jge 0x4035cf
        pc = 0x4035bf; continue;
      case 0x4035bf:
        R.eax = ((R.edi >>> 0)) | 0; // 4035bf: mov eax, edi
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4035c1: imul eax, dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 4035c6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4035c7: idiv ebp
        R.eax = (((R.eax + R.ebx + -0x1) | 0)) | 0; // 4035c9: lea eax, [eax + ebx - 1]
        pc = 0x4035d7; continue; // 4035cd: jmp 0x4035d7
      case 0x4035cf:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4035cf: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.edx + R.ebx + -0x1) | 0)) | 0; // 4035d3: lea eax, [edx + ebx - 1]
        pc = 0x4035d7; continue;
      case 0x4035d7:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4035d7: xor edx, edx
        R.m.w32(((R.esi + R.ecx * 4 + 0x184) | 0) >>> 0, (R.eax >>> 0)); // 4035d9: mov dword ptr [esi + ecx*4 + 0x184], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4035e0: mov dl, byte ptr [esi + 0xbac]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4035e6: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4035e7: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4035e8: cmp ecx, edx
        if (R.cLE) { pc = 0x403582; continue; } // 4035ea: jle 0x403582
        pc = 0x4035ec; continue;
      case 0x4035ec:
        R.edi = (R.pop()) | 0; // 4035ec: pop edi
        R.esi = (R.pop()) | 0; // 4035ed: pop esi
        R.ebp = (R.pop()) | 0; // 4035ee: pop ebp
        R.ebx = (R.pop()) | 0; // 4035ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4035f0: add esp, 0x20c
        return R.ret(0); // 4035f6: ret 
      default: throw new Error(`f_403350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
