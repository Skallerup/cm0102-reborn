// 0x527240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 539c60=0, 53a1b0=2t, 540a50=3, 54a130=4tc, 5e8290=9, 90d130=0, 944c9f=3, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_527240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x527240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x527240:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 527240: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 527246: push ebx
        R.push((R.ebp >>> 0)); // 527247: push ebp
        R.push((R.esi >>> 0)); // 527248: push esi
        R.push((R.edi >>> 0)); // 527249: push edi
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 52724a: mov edi, dword ptr [0xae2364]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 527250: xor ebp, ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527252: xor eax, eax
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 527254: cmp edi, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 527256: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x52730e; continue; } // 52725a: jle 0x52730e
        pc = 0x527260; continue;
      case 0x527260:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527260: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 527263: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 527266: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 527269: mov ecx, dword ptr [0xae23bc]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 52726f: lea esi, [ecx + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 527272: mov cl, byte ptr [ecx + edx*2 + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 527276: cmp cl, 8
        if (!R.zf) { pc = 0x527305; continue; } // 527279: jne 0x527305
        pc = 0x52727f; continue;
      case 0x52727f:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 52727f: mov edx, dword ptr [esi + 0x39]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 527282: cmp edx, ebp
        if (R.zf) { pc = 0x527305; continue; } // 527284: je 0x527305
        pc = 0x527286; continue;
      case 0x527286:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 527286: xor ecx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x19f, 32)) | 0; // 527288: add edx, 0x19f
        pc = 0x52728e; continue;
      case 0x52728e:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.esi >>> 0), 32); // 52728e: cmp dword ptr [edx], esi
        if (R.zf) { pc = 0x52729b; continue; } // 527290: je 0x52729b
        pc = 0x527292; continue;
      case 0x527292:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 527292: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 527293: add edx, 4
        R.sub((R.ecx >>> 0), 0x5, 32); // 527296: cmp ecx, 5
        if (R.cL) { pc = 0x52728e; continue; } // 527299: jl 0x52728e
        pc = 0x52729b; continue;
      case 0x52729b:
        R.sub((R.ecx >>> 0), 0x5, 32); // 52729b: cmp ecx, 5
        if (!R.zf) { pc = 0x527305; continue; } // 52729e: jne 0x527305
        pc = 0x5272a0; continue;
      case 0x5272a0:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5272a0: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5272a4: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 5272ab: push edx
        R.push((R.eax >>> 0)); // 5272ac: push eax
        R.push((R.ebp >>> 0)); // 5272ad: push ebp
        R.push((R.ebp >>> 0)); // 5272ae: push ebp
        R.push(0x9b5ac8); // 5272af: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5272b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5272b9: add esp, 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5272bc: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5272c0: lea edx, [esp + 0x128]
        R.push(0x62f); // 5272c7: push 0x62f
        R.push((R.ecx >>> 0)); // 5272cc: push ecx
        R.push((R.edx >>> 0)); // 5272cd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5272ce: call 0x90d130
        R.push((R.eax >>> 0)); // 5272d3: push eax
        R.push(0x9870e8); // 5272d4: push 0x9870e8
        R.push(0xae24d0); // 5272d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5272de: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5272e3: push ebp
        R.push(0xae24d0); // 5272e4: push 0xae24d0
        R.push(0x9870e0); // 5272e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5272ee: call 0x5e8290
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5272f3: mov edi, dword ptr [0xae2364]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5272f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5272fc: mov dword ptr [0xb67a34], ebp
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 527302: lea eax, [edi - 1]
        pc = 0x527305; continue;
      case 0x527305:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527305: inc eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 527306: cmp eax, edi
        if (R.cL) { pc = 0x527260; continue; } // 527308: jl 0x527260
        pc = 0x52730e; continue;
      case 0x52730e:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 52730e: mov edx, dword ptr [0xae235c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 527314: mov dword ptr [esp + 0x1c], ebp
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 527318: cmp edx, ebp
        if (R.cLE) { pc = 0x5275db; continue; } // 52731a: jle 0x5275db
        pc = 0x527320; continue;
      case 0x527320:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 527320: xor edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 527322: mov dword ptr [esp + 0x20], edi
        pc = 0x527326; continue;
      case 0x527326:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 527326: mov eax, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 52732b: add edi, eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 52732d: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 527330: cmp eax, ebp
        if (R.zf) { pc = 0x52734f; continue; } // 527332: je 0x52734f
        pc = 0x527334; continue;
      case 0x527334:
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 527334: mov ecx, dword ptr [0x9cf2e4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 52733a: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 52733c: cmp esi, ecx
        if (!R.zf) { pc = 0x52734f; continue; } // 52733e: jne 0x52734f
        pc = 0x527340; continue;
      case 0x527340:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1f4, 16); // 527340: cmp word ptr [edi + 0x80], 0x1f4
        if (R.cLE) { pc = 0x5275bc; continue; } // 527349: jle 0x5275bc
        pc = 0x52734f; continue;
      case 0x52734f:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 52734f: cmp edi, ebp
        if (!R.zf) { pc = 0x5273b7; continue; } // 527351: jne 0x5273b7
        pc = 0x527353; continue;
      case 0x527353:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527353: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 52735a: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 52735e: push edx
        R.push((R.eax >>> 0)); // 52735f: push eax
        R.push((R.ebp >>> 0)); // 527360: push ebp
        R.push((R.ebp >>> 0)); // 527361: push ebp
        R.push(0x9b5ac8); // 527362: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527367: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52736c: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 52736f: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 527376: lea edx, [esp + 0x28]
        R.push(0x349f); // 52737a: push 0x349f
        R.push((R.ecx >>> 0)); // 52737f: push ecx
        R.push((R.edx >>> 0)); // 527380: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527381: call 0x90d130
        R.push((R.eax >>> 0)); // 527386: push eax
        R.push(0x9870e8); // 527387: push 0x9870e8
        R.push(0xae24d0); // 52738c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527391: call 0x944c9f
        R.push((R.ebp >>> 0)); // 527396: push ebp
        R.push(0xae24d0); // 527397: push 0xae24d0
        R.push(0x9870e0); // 52739c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5273a1: call 0x5e8290
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5273a6: mov edx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5273ac: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5273af: mov dword ptr [0xb67a34], ebp
        pc = 0x5273cd; continue; // 5273b5: jmp 0x5273cd
      case 0x5273b7:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5273b7: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 5273bc: lea ecx, [eax + eax]
        R.eax = ((R.edx >>> 0)) | 0; // 5273bf: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5273c1: sub eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5273c3: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5273c5: cmp ecx, eax
        if (!R.cL) { pc = 0x5275bc; continue; } // 5273c7: jge 0x5275bc
        pc = 0x5273cd; continue;
      case 0x5273cd:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5273cd: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5273d0: cmp eax, ebp
        if (R.zf) { pc = 0x5275bc; continue; } // 5273d2: je 0x5275bc
        pc = 0x5273d8; continue;
      case 0x5273d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5273d8: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5273de: test cl, cl
        if (R.zf) { pc = 0x5275bc; continue; } // 5273e0: je 0x5275bc
        pc = 0x5273e6; continue;
      case 0x5273e6:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5273e6: lea ecx, [esp + 0x24]
        R.push(0x1); // 5273ea: push 1
        R.push((R.ecx >>> 0)); // 5273ec: push ecx
        R.push((R.edi >>> 0)); // 5273ed: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5273ee: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5273f3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5273f6: test eax, eax
        if (R.zf) { pc = 0x527404; continue; } // 5273f8: je 0x527404
        pc = 0x5273fa; continue;
      case 0x5273fa:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), (R.ebp >>> 0), 32); // 5273fa: cmp dword ptr [esp + 0x24], ebp
        if (!R.zf) { pc = 0x5275b4; continue; } // 5273fe: jne 0x5275b4
        pc = 0x527404; continue;
      case 0x527404:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 527404: xor edx, edx
        R.ebx = (((R.edi + 0x19f) | 0)) | 0; // 527406: lea ebx, [edi + 0x19f]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 52740c: mov dword ptr [esp + 0x18], edx
        R.eax = ((R.ebx >>> 0)) | 0; // 527410: mov eax, ebx
        R.ecx = (0x5) | 0; // 527412: mov ecx, 5
        pc = 0x527417; continue;
      case 0x527417:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 527417: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x52741c; continue; } // 527419: je 0x52741c
        pc = 0x52741b; continue;
      case 0x52741b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 52741b: inc edx
        pc = 0x52741c; continue;
      case 0x52741c:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 52741c: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 52741f: dec ecx
        if (!R.zf) { pc = 0x527417; continue; } // 527420: jne 0x527417
        pc = 0x527422; continue;
      case 0x527422:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 527422: movsx eax, word ptr [edi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 527429: add eax, 0x1f4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 52742e: mov dword ptr [esp + 0x18], edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527432: lea ecx, [eax + eax*4]
        R.eax = (0x68db8bad) | 0; // 527435: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 52743a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 52743c: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 52743f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 527441: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 527444: add edx, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 527446: mov ebp, edx
        R.sub((R.ebp >>> 0), 0x1, 32); // 527448: cmp ebp, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 52744b: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x527458; continue; } // 52744f: jle 0x527458
        pc = 0x527451; continue;
      case 0x527451:
        R.sub((R.ebp >>> 0), 0x5, 32); // 527451: cmp ebp, 5
        if (!R.cL) { pc = 0x52745f; continue; } // 527454: jge 0x52745f
        pc = 0x527456; continue;
      case 0x527456:
        pc = 0x527468; continue; // 527456: jmp 0x527468
      case 0x527458:
        R.ebp = (0x1) | 0; // 527458: mov ebp, 1
        pc = 0x527464; continue; // 52745d: jmp 0x527464
      case 0x52745f:
        R.ebp = (0x5) | 0; // 52745f: mov ebp, 5
        pc = 0x527464; continue;
      case 0x527464:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 527464: mov dword ptr [esp + 0x14], ebp
        pc = 0x527468; continue;
      case 0x527468:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 527468: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.eax >>> 0)) | 0; // 52746c: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52746e: inc eax
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 52746f: cmp ecx, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 527471: mov dword ptr [esp + 0x18], eax
        if (!R.cL) { pc = 0x5275b4; continue; } // 527475: jge 0x5275b4
        pc = 0x52747b; continue;
      case 0x52747b:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x59d8, 32); // 52747b: cmp dword ptr [esp + 0x10], 0x59d8
        if (!R.cL) { pc = 0x527687; continue; } // 527483: jge 0x527687
        pc = 0x527489; continue;
      case 0x527489:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 527489: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52748e: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 527492: sub eax, edx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 527494: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.sub((R.eax >>> 0), 0x11, 32)) | 0; // 52749a: sub eax, 0x11
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 52749d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5274a0: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5274a3: mov edx, dword ptr [edi + 0x53]
        R.push((R.edx >>> 0)); // 5274a6: push edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5274a7: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 5274aa: lea esi, [ecx + eax*2]
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 5274ad: call 0x539c60
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5274b2: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5274b5: mov eax, dword ptr [edi + 0x53]
        R.push((R.eax >>> 0)); // 5274b8: push eax
        R.call(0x53a1b0, { n: 2, thisEcx: true, calleeClean: false }); // 5274b9: call 0x53a1b0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5274be: mov dword ptr [esi + 8], eax
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 5274c1: mov eax, dword ptr [0x9b59b4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5274c6: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5274c9: cmp eax, -1
        if (!R.zf) { pc = 0x527529; continue; } // 5274cc: jne 0x527529
        pc = 0x5274ce; continue;
      case 0x5274ce:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 5274ce: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5274d4: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5274d6: test edx, edx
        if (R.cLE) { pc = 0x5274fb; continue; } // 5274d8: jle 0x5274fb
        pc = 0x5274da; continue;
      case 0x5274da:
        R.ebp = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 5274da: mov ebp, dword ptr [0xae23f8]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5274e0: mov ecx, ebp
        pc = 0x5274e2; continue;
      case 0x5274e2:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 5274e2: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x5274f1; continue; } // 5274e5: je 0x5274f1
        pc = 0x5274e7; continue;
      case 0x5274e7:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5274e7: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 5274e8: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5274eb: cmp eax, edx
        if (R.cL) { pc = 0x5274e2; continue; } // 5274ed: jl 0x5274e2
        pc = 0x5274ef; continue;
      case 0x5274ef:
        pc = 0x5274fb; continue; // 5274ef: jmp 0x5274fb
      case 0x5274f1:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5274f1: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 5274f4: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x527519; continue; } // 5274f9: jne 0x527519
        pc = 0x5274fb; continue;
      case 0x5274fb:
        R.push((R.edx >>> 0)); // 5274fb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5274fc: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527501: mov edx, dword ptr [0xae23f8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 527507: mov ebp, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 52750b: lea eax, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52750e: add esp, 4
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527511: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527514: lea eax, [edx + ecx*4]
        pc = 0x527538; continue; // 527517: jmp 0x527538
      case 0x527519:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527519: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 52751c: lea eax, [eax + eax*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 52751f: lea eax, [ebp + eax*4]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 527523: mov ebp, dword ptr [esp + 0x14]
        pc = 0x527538; continue; // 527527: jmp 0x527538
      case 0x527529:
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527529: mov edx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 52752f: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527532: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527535: lea eax, [edx + ecx*4]
        pc = 0x527538; continue;
      case 0x527538:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 527538: mov dword ptr [esi + 0xc], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 52753b: mov eax, dword ptr [edi + 0x53]
        R.push(0xffffffff); // 52753e: push -1
        R.push(0x1a); // 527540: push 0x1a
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 527542: mov dword ptr [esi + 0x1a], eax
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x1); // 527545: mov byte ptr [esi + 0x5f], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527549: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52754e: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 527551: add eax, 0x794
        R.push((R.eax >>> 0)); // 527556: push eax
        R.push(0xb); // 527557: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527559: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52755e: add esp, 4
        R.push((R.eax >>> 0)); // 527561: push eax
        R.push(0x1b); // 527562: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527564: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527569: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52756c: inc eax
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 52756d: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 527570: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 527571: call 0x54a130
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527576: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 527578: mov ecx, ebx
        pc = 0x52757a; continue;
      case 0x52757a:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 52757a: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x52758a; continue; } // 52757d: je 0x52758a
        pc = 0x52757f; continue;
      case 0x52757f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52757f: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 527580: add ecx, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 527583: cmp eax, 5
        if (R.cL) { pc = 0x52757a; continue; } // 527586: jl 0x52757a
        pc = 0x527588; continue;
      case 0x527588:
        pc = 0x527598; continue; // 527588: jmp 0x527598
      case 0x52758a:
        R.m.w32(((R.edi + R.eax * 4 + 0x19f) | 0) >>> 0, (R.esi >>> 0)); // 52758a: mov dword ptr [edi + eax*4 + 0x19f], esi
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 527591: mov dword ptr [esi + 0x39], edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x8); // 527594: mov byte ptr [esi + 0x3d], 8
        pc = 0x527598; continue;
      case 0x527598:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527598: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 52759c: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5275a0: inc esi
        R.ecx = ((R.eax >>> 0)) | 0; // 5275a1: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5275a3: inc eax
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5275a4: cmp ecx, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5275a6: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5275aa: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x52747b; continue; } // 5275ae: jl 0x52747b
        pc = 0x5275b4; continue;
      case 0x5275b4:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5275b4: mov edx, dword ptr [0xae235c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5275ba: xor ebp, ebp
        pc = 0x5275bc; continue;
      case 0x5275bc:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5275bc: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5275c0: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5275c4: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 5275c5: add edi, 0x245
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5275cb: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5275cd: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5275d1: mov dword ptr [esp + 0x20], edi
        if (R.cL) { pc = 0x527326; continue; } // 5275d5: jl 0x527326
        pc = 0x5275db; continue;
      case 0x5275db:
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5275db: cmp edx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5275dd: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x5278dc; continue; } // 5275e1: jle 0x5278dc
        pc = 0x5275e7; continue;
      case 0x5275e7:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5275e7: mov dword ptr [esp + 0x18], ebp
        pc = 0x5275eb; continue;
      case 0x5275eb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5275eb: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5275ef: mov ecx, dword ptr [0xae23b4]
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 5275f5: lea edi, [eax + ecx]
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x53) | 0) >>> 0)) | 0; // 5275f8: mov eax, dword ptr [eax + ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5275fc: test eax, eax
        if (R.zf) { pc = 0x52761b; continue; } // 5275fe: je 0x52761b
        pc = 0x527600; continue;
      case 0x527600:
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 527600: mov ecx, dword ptr [0x9cf2e4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 527606: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 527608: cmp esi, ecx
        if (!R.zf) { pc = 0x52761b; continue; } // 52760a: jne 0x52761b
        pc = 0x52760c; continue;
      case 0x52760c:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1f4, 16); // 52760c: cmp word ptr [edi + 0x80], 0x1f4
        if (R.cLE) { pc = 0x5278bb; continue; } // 527615: jle 0x5278bb
        pc = 0x52761b; continue;
      case 0x52761b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 52761b: test edi, edi
        if (!R.zf) { pc = 0x5276bb; continue; } // 52761d: jne 0x5276bb
        pc = 0x527623; continue;
      case 0x527623:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527623: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 52762a: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 52762e: push edx
        R.push((R.eax >>> 0)); // 52762f: push eax
        R.push((R.edi >>> 0)); // 527630: push edi
        R.push((R.edi >>> 0)); // 527631: push edi
        R.push(0x9b5ac8); // 527632: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527637: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52763c: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 52763f: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 527646: lea edx, [esp + 0x28]
        R.push(0x349f); // 52764a: push 0x349f
        R.push((R.ecx >>> 0)); // 52764f: push ecx
        R.push((R.edx >>> 0)); // 527650: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527651: call 0x90d130
        R.push((R.eax >>> 0)); // 527656: push eax
        R.push(0x9870e8); // 527657: push 0x9870e8
        R.push(0xae24d0); // 52765c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527661: call 0x944c9f
        R.push((R.edi >>> 0)); // 527666: push edi
        R.push(0xae24d0); // 527667: push 0xae24d0
        R.push(0x9870e0); // 52766c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 527671: call 0x5e8290
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527676: mov edx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52767c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 52767f: mov dword ptr [0xb67a34], edi
        pc = 0x5276d1; continue; // 527685: jmp 0x5276d1
      case 0x527687:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527687: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 52768e: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 527692: push edx
        R.push((R.eax >>> 0)); // 527693: push eax
        R.push(0x0); // 527694: push 0
        R.push(0x0); // 527696: push 0
        R.push(0x9b5ac8); // 527698: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52769d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5276a2: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5276a5: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5276ac: lea edx, [esp + 0x28]
        R.push(0x65f); // 5276b0: push 0x65f
        R.push((R.ecx >>> 0)); // 5276b5: push ecx
        pc = 0x527cb0; continue; // 5276b6: jmp 0x527cb0
      case 0x5276bb:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5276bb: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 5276c0: lea ecx, [eax + eax]
        R.eax = ((R.edx >>> 0)) | 0; // 5276c3: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5276c5: sub eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5276c7: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5276c9: cmp ecx, eax
        if (!R.cL) { pc = 0x5278bb; continue; } // 5276cb: jge 0x5278bb
        pc = 0x5276d1; continue;
      case 0x5276d1:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5276d1: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5276d4: test eax, eax
        if (R.zf) { pc = 0x5278bb; continue; } // 5276d6: je 0x5278bb
        pc = 0x5276dc; continue;
      case 0x5276dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5276dc: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5276e2: test cl, cl
        if (R.zf) { pc = 0x5278bb; continue; } // 5276e4: je 0x5278bb
        pc = 0x5276ea; continue;
      case 0x5276ea:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5276ea: lea ecx, [esp + 0x24]
        R.push(0x1); // 5276ee: push 1
        R.push((R.ecx >>> 0)); // 5276f0: push ecx
        R.push((R.edi >>> 0)); // 5276f1: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5276f2: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5276f7: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5276fa: test eax, eax
        if (R.zf) { pc = 0x52770a; continue; } // 5276fc: je 0x52770a
        pc = 0x5276fe; continue;
      case 0x5276fe:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5276fe: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 527702: test eax, eax
        if (!R.zf) { pc = 0x5278b5; continue; } // 527704: jne 0x5278b5
        pc = 0x52770a; continue;
      case 0x52770a:
        R.ebx = (((R.edi + 0x1b3) | 0)) | 0; // 52770a: lea ebx, [edi + 0x1b3]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 527710: xor esi, esi
        R.eax = ((R.ebx >>> 0)) | 0; // 527712: mov eax, ebx
        R.ecx = (0x7) | 0; // 527714: mov ecx, 7
        pc = 0x527719; continue;
      case 0x527719:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 527719: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x52771f; continue; } // 52771c: je 0x52771f
        pc = 0x52771e; continue;
      case 0x52771e:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 52771e: inc esi
        pc = 0x52771f; continue;
      case 0x52771f:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 52771f: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 527722: dec ecx
        if (!R.zf) { pc = 0x527719; continue; } // 527723: jne 0x527719
        pc = 0x527725; continue;
      case 0x527725:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 527725: movsx eax, word ptr [edi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 52772c: add eax, 0x1f4
        R.ecx = (((R.eax * 8) | 0)) | 0; // 527731: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 527738: sub ecx, eax
        R.eax = (0x68db8bad) | 0; // 52773a: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 52773f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 527741: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 527744: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 527746: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 527749: add edx, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 52774b: mov ebp, edx
        R.sub((R.ebp >>> 0), 0x1, 32); // 52774d: cmp ebp, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 527750: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x52775d; continue; } // 527754: jle 0x52775d
        pc = 0x527756; continue;
      case 0x527756:
        R.sub((R.ebp >>> 0), 0x7, 32); // 527756: cmp ebp, 7
        if (!R.cL) { pc = 0x527764; continue; } // 527759: jge 0x527764
        pc = 0x52775b; continue;
      case 0x52775b:
        pc = 0x52776d; continue; // 52775b: jmp 0x52776d
      case 0x52775d:
        R.ebp = (0x1) | 0; // 52775d: mov ebp, 1
        pc = 0x527769; continue; // 527762: jmp 0x527769
      case 0x527764:
        R.ebp = (0x7) | 0; // 527764: mov ebp, 7
        pc = 0x527769; continue;
      case 0x527769:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 527769: mov dword ptr [esp + 0x14], ebp
        pc = 0x52776d; continue;
      case 0x52776d:
        R.ecx = ((R.esi >>> 0)) | 0; // 52776d: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 52776f: inc esi
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 527770: cmp ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 527772: mov dword ptr [esp + 0x20], esi
        if (!R.cL) { pc = 0x5278b5; continue; } // 527776: jge 0x5278b5
        pc = 0x52777c; continue;
      case 0x52777c:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x59d8, 32); // 52777c: cmp dword ptr [esp + 0x10], 0x59d8
        if (!R.cL) { pc = 0x527988; continue; } // 527784: jge 0x527988
        pc = 0x52778a; continue;
      case 0x52778a:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 52778a: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52778f: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 527793: sub eax, edx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 527795: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.sub((R.eax >>> 0), 0x11, 32)) | 0; // 52779b: sub eax, 0x11
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 52779e: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5277a1: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5277a4: mov edx, dword ptr [edi + 0x53]
        R.push((R.edx >>> 0)); // 5277a7: push edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5277a8: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 5277ab: lea esi, [ecx + eax*2]
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 5277ae: call 0x539c60
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5277b3: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5277b6: mov eax, dword ptr [edi + 0x53]
        R.push((R.eax >>> 0)); // 5277b9: push eax
        R.call(0x53a1b0, { n: 2, thisEcx: true, calleeClean: false }); // 5277ba: call 0x53a1b0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5277bf: mov dword ptr [esi + 8], eax
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 5277c2: mov eax, dword ptr [0x9b59b4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5277c7: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5277ca: cmp eax, -1
        if (!R.zf) { pc = 0x52782a; continue; } // 5277cd: jne 0x52782a
        pc = 0x5277cf; continue;
      case 0x5277cf:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 5277cf: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5277d5: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5277d7: test edx, edx
        if (R.cLE) { pc = 0x5277fc; continue; } // 5277d9: jle 0x5277fc
        pc = 0x5277db; continue;
      case 0x5277db:
        R.ebp = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 5277db: mov ebp, dword ptr [0xae23f8]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5277e1: mov ecx, ebp
        pc = 0x5277e3; continue;
      case 0x5277e3:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 5277e3: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x5277f2; continue; } // 5277e6: je 0x5277f2
        pc = 0x5277e8; continue;
      case 0x5277e8:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5277e8: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 5277e9: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5277ec: cmp eax, edx
        if (R.cL) { pc = 0x5277e3; continue; } // 5277ee: jl 0x5277e3
        pc = 0x5277f0; continue;
      case 0x5277f0:
        pc = 0x5277fc; continue; // 5277f0: jmp 0x5277fc
      case 0x5277f2:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5277f2: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 5277f5: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x52781a; continue; } // 5277fa: jne 0x52781a
        pc = 0x5277fc; continue;
      case 0x5277fc:
        R.push((R.edx >>> 0)); // 5277fc: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5277fd: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527802: mov edx, dword ptr [0xae23f8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 527808: mov ebp, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 52780c: lea eax, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52780f: add esp, 4
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527812: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527815: lea eax, [edx + ecx*4]
        pc = 0x527839; continue; // 527818: jmp 0x527839
      case 0x52781a:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 52781a: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 52781d: lea eax, [eax + eax*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 527820: lea eax, [ebp + eax*4]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 527824: mov ebp, dword ptr [esp + 0x14]
        pc = 0x527839; continue; // 527828: jmp 0x527839
      case 0x52782a:
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 52782a: mov edx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527830: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527833: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527836: lea eax, [edx + ecx*4]
        pc = 0x527839; continue;
      case 0x527839:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 527839: mov dword ptr [esi + 0xc], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 52783c: mov eax, dword ptr [edi + 0x53]
        R.push(0xffffffff); // 52783f: push -1
        R.push(0x1a); // 527841: push 0x1a
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 527843: mov dword ptr [esi + 0x1a], eax
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x1); // 527846: mov byte ptr [esi + 0x5f], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 52784a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52784f: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 527852: add eax, 0x794
        R.push((R.eax >>> 0)); // 527857: push eax
        R.push(0xb); // 527858: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 52785a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52785f: add esp, 4
        R.push((R.eax >>> 0)); // 527862: push eax
        R.push(0x1b); // 527863: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527865: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52786a: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52786d: inc eax
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 52786e: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 527871: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 527872: call 0x54a130
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527877: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 527879: mov ecx, ebx
        pc = 0x52787b; continue;
      case 0x52787b:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 52787b: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x52788b; continue; } // 52787e: je 0x52788b
        pc = 0x527880; continue;
      case 0x527880:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527880: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 527881: add ecx, 4
        R.sub((R.eax >>> 0), 0x7, 32); // 527884: cmp eax, 7
        if (R.cL) { pc = 0x52787b; continue; } // 527887: jl 0x52787b
        pc = 0x527889; continue;
      case 0x527889:
        pc = 0x527899; continue; // 527889: jmp 0x527899
      case 0x52788b:
        R.m.w32(((R.edi + R.eax * 4 + 0x1b3) | 0) >>> 0, (R.esi >>> 0)); // 52788b: mov dword ptr [edi + eax*4 + 0x1b3], esi
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 527892: mov dword ptr [esi + 0x39], edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x9); // 527895: mov byte ptr [esi + 0x3d], 9
        pc = 0x527899; continue;
      case 0x527899:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527899: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 52789d: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5278a1: inc esi
        R.ecx = ((R.eax >>> 0)) | 0; // 5278a2: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5278a4: inc eax
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5278a5: cmp ecx, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5278a7: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5278ab: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x52777c; continue; } // 5278af: jl 0x52777c
        pc = 0x5278b5; continue;
      case 0x5278b5:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5278b5: mov edx, dword ptr [0xae235c]
        pc = 0x5278bb; continue;
      case 0x5278bb:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5278bb: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5278bf: mov esi, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5278c3: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 5278c4: add esi, 0x245
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5278ca: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5278cc: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5278d0: mov dword ptr [esp + 0x18], esi
        if (R.cL) { pc = 0x5275eb; continue; } // 5278d4: jl 0x5275eb
        pc = 0x5278da; continue;
      case 0x5278da:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5278da: xor ebp, ebp
        pc = 0x5278dc; continue;
      case 0x5278dc:
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5278dc: cmp edx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5278de: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x527bd7; continue; } // 5278e2: jle 0x527bd7
        pc = 0x5278e8; continue;
      case 0x5278e8:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5278e8: mov dword ptr [esp + 0x18], ebp
        pc = 0x5278ec; continue;
      case 0x5278ec:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5278ec: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5278f0: mov ecx, dword ptr [0xae23b4]
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 5278f6: lea edi, [eax + ecx]
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x53) | 0) >>> 0)) | 0; // 5278f9: mov eax, dword ptr [eax + ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5278fd: test eax, eax
        if (R.zf) { pc = 0x52791c; continue; } // 5278ff: je 0x52791c
        pc = 0x527901; continue;
      case 0x527901:
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 527901: mov ecx, dword ptr [0x9cf2e4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 527907: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 527909: cmp esi, ecx
        if (!R.zf) { pc = 0x52791c; continue; } // 52790b: jne 0x52791c
        pc = 0x52790d; continue;
      case 0x52790d:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1f4, 16); // 52790d: cmp word ptr [edi + 0x80], 0x1f4
        if (R.cLE) { pc = 0x527bb6; continue; } // 527916: jle 0x527bb6
        pc = 0x52791c; continue;
      case 0x52791c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 52791c: test edi, edi
        if (!R.zf) { pc = 0x5279bc; continue; } // 52791e: jne 0x5279bc
        pc = 0x527924; continue;
      case 0x527924:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527924: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 52792b: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 52792f: push edx
        R.push((R.eax >>> 0)); // 527930: push eax
        R.push((R.edi >>> 0)); // 527931: push edi
        R.push((R.edi >>> 0)); // 527932: push edi
        R.push(0x9b5ac8); // 527933: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527938: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52793d: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 527940: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 527947: lea edx, [esp + 0x28]
        R.push(0x349f); // 52794b: push 0x349f
        R.push((R.ecx >>> 0)); // 527950: push ecx
        R.push((R.edx >>> 0)); // 527951: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527952: call 0x90d130
        R.push((R.eax >>> 0)); // 527957: push eax
        R.push(0x9870e8); // 527958: push 0x9870e8
        R.push(0xae24d0); // 52795d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527962: call 0x944c9f
        R.push((R.edi >>> 0)); // 527967: push edi
        R.push(0xae24d0); // 527968: push 0xae24d0
        R.push(0x9870e0); // 52796d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 527972: call 0x5e8290
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527977: mov edx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52797d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 527980: mov dword ptr [0xb67a34], edi
        pc = 0x5279d2; continue; // 527986: jmp 0x5279d2
      case 0x527988:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527988: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 52798f: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 527993: push edx
        R.push((R.eax >>> 0)); // 527994: push eax
        R.push(0x0); // 527995: push 0
        R.push(0x0); // 527997: push 0
        R.push(0x9b5ac8); // 527999: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52799e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5279a3: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5279a6: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5279ad: lea edx, [esp + 0x28]
        R.push(0x6aa); // 5279b1: push 0x6aa
        R.push((R.ecx >>> 0)); // 5279b6: push ecx
        pc = 0x527cb0; continue; // 5279b7: jmp 0x527cb0
      case 0x5279bc:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5279bc: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 5279c1: lea ecx, [eax + eax]
        R.eax = ((R.edx >>> 0)) | 0; // 5279c4: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5279c6: sub eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5279c8: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5279ca: cmp ecx, eax
        if (!R.cL) { pc = 0x527bb6; continue; } // 5279cc: jge 0x527bb6
        pc = 0x5279d2; continue;
      case 0x5279d2:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5279d2: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5279d5: test eax, eax
        if (R.zf) { pc = 0x527bb6; continue; } // 5279d7: je 0x527bb6
        pc = 0x5279dd; continue;
      case 0x5279dd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5279dd: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5279e3: test cl, cl
        if (R.zf) { pc = 0x527bb6; continue; } // 5279e5: je 0x527bb6
        pc = 0x5279eb; continue;
      case 0x5279eb:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5279eb: lea ecx, [esp + 0x24]
        R.push(0x1); // 5279ef: push 1
        R.push((R.ecx >>> 0)); // 5279f1: push ecx
        R.push((R.edi >>> 0)); // 5279f2: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5279f3: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5279f8: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5279fb: test eax, eax
        if (R.zf) { pc = 0x527a0b; continue; } // 5279fd: je 0x527a0b
        pc = 0x5279ff; continue;
      case 0x5279ff:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5279ff: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 527a03: test eax, eax
        if (!R.zf) { pc = 0x527bb0; continue; } // 527a05: jne 0x527bb0
        pc = 0x527a0b; continue;
      case 0x527a0b:
        R.ebx = (((R.edi + 0x1cf) | 0)) | 0; // 527a0b: lea ebx, [edi + 0x1cf]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 527a11: xor esi, esi
        R.eax = ((R.ebx >>> 0)) | 0; // 527a13: mov eax, ebx
        R.ecx = (0x3) | 0; // 527a15: mov ecx, 3
        pc = 0x527a1a; continue;
      case 0x527a1a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 527a1a: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x527a20; continue; } // 527a1d: je 0x527a20
        pc = 0x527a1f; continue;
      case 0x527a1f:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 527a1f: inc esi
        pc = 0x527a20; continue;
      case 0x527a20:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 527a20: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 527a23: dec ecx
        if (!R.zf) { pc = 0x527a1a; continue; } // 527a24: jne 0x527a1a
        pc = 0x527a26; continue;
      case 0x527a26:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 527a26: movsx eax, word ptr [edi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 527a2d: add eax, 0x1f4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 527a32: lea ecx, [eax + eax*2]
        R.eax = (0x68db8bad) | 0; // 527a35: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 527a3a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 527a3c: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 527a3f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 527a41: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 527a44: add edx, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 527a46: mov ebp, edx
        R.sub((R.ebp >>> 0), 0x1, 32); // 527a48: cmp ebp, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 527a4b: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x527a58; continue; } // 527a4f: jle 0x527a58
        pc = 0x527a51; continue;
      case 0x527a51:
        R.sub((R.ebp >>> 0), 0x3, 32); // 527a51: cmp ebp, 3
        if (!R.cL) { pc = 0x527a5f; continue; } // 527a54: jge 0x527a5f
        pc = 0x527a56; continue;
      case 0x527a56:
        pc = 0x527a68; continue; // 527a56: jmp 0x527a68
      case 0x527a58:
        R.ebp = (0x1) | 0; // 527a58: mov ebp, 1
        pc = 0x527a64; continue; // 527a5d: jmp 0x527a64
      case 0x527a5f:
        R.ebp = (0x3) | 0; // 527a5f: mov ebp, 3
        pc = 0x527a64; continue;
      case 0x527a64:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 527a64: mov dword ptr [esp + 0x14], ebp
        pc = 0x527a68; continue;
      case 0x527a68:
        R.ecx = ((R.esi >>> 0)) | 0; // 527a68: mov ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 527a6a: inc esi
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 527a6b: cmp ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 527a6d: mov dword ptr [esp + 0x20], esi
        if (!R.cL) { pc = 0x527bb0; continue; } // 527a71: jge 0x527bb0
        pc = 0x527a77; continue;
      case 0x527a77:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x59d8, 32); // 527a77: cmp dword ptr [esp + 0x10], 0x59d8
        if (!R.cL) { pc = 0x527c81; continue; } // 527a7f: jge 0x527c81
        pc = 0x527a85; continue;
      case 0x527a85:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 527a85: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527a8a: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 527a8e: sub eax, edx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 527a90: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.sub((R.eax >>> 0), 0x11, 32)) | 0; // 527a96: sub eax, 0x11
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 527a99: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 527a9c: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 527a9f: mov edx, dword ptr [edi + 0x53]
        R.push((R.edx >>> 0)); // 527aa2: push edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 527aa3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 527aa6: lea esi, [ecx + eax*2]
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 527aa9: call 0x539c60
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 527aae: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 527ab1: mov eax, dword ptr [edi + 0x53]
        R.push((R.eax >>> 0)); // 527ab4: push eax
        R.call(0x53a1b0, { n: 2, thisEcx: true, calleeClean: false }); // 527ab5: call 0x53a1b0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 527aba: mov dword ptr [esi + 8], eax
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 527abd: mov eax, dword ptr [0x9b59b4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 527ac2: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 527ac5: cmp eax, -1
        if (!R.zf) { pc = 0x527b25; continue; } // 527ac8: jne 0x527b25
        pc = 0x527aca; continue;
      case 0x527aca:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 527aca: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527ad0: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 527ad2: test edx, edx
        if (R.cLE) { pc = 0x527af7; continue; } // 527ad4: jle 0x527af7
        pc = 0x527ad6; continue;
      case 0x527ad6:
        R.ebp = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527ad6: mov ebp, dword ptr [0xae23f8]
        R.ecx = ((R.ebp >>> 0)) | 0; // 527adc: mov ecx, ebp
        pc = 0x527ade; continue;
      case 0x527ade:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 527ade: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x527aed; continue; } // 527ae1: je 0x527aed
        pc = 0x527ae3; continue;
      case 0x527ae3:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527ae3: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 527ae4: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 527ae7: cmp eax, edx
        if (R.cL) { pc = 0x527ade; continue; } // 527ae9: jl 0x527ade
        pc = 0x527aeb; continue;
      case 0x527aeb:
        pc = 0x527af7; continue; // 527aeb: jmp 0x527af7
      case 0x527aed:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 527aed: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 527af0: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x527b15; continue; } // 527af5: jne 0x527b15
        pc = 0x527af7; continue;
      case 0x527af7:
        R.push((R.edx >>> 0)); // 527af7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527af8: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527afd: mov edx, dword ptr [0xae23f8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 527b03: mov ebp, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527b07: lea eax, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527b0a: add esp, 4
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527b0d: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527b10: lea eax, [edx + ecx*4]
        pc = 0x527b34; continue; // 527b13: jmp 0x527b34
      case 0x527b15:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527b15: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 527b18: lea eax, [eax + eax*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 527b1b: lea eax, [ebp + eax*4]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 527b1f: mov ebp, dword ptr [esp + 0x14]
        pc = 0x527b34; continue; // 527b23: jmp 0x527b34
      case 0x527b25:
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527b25: mov edx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527b2b: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527b2e: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527b31: lea eax, [edx + ecx*4]
        pc = 0x527b34; continue;
      case 0x527b34:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 527b34: mov dword ptr [esi + 0xc], eax
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 527b37: mov eax, dword ptr [edi + 0x53]
        R.push(0xffffffff); // 527b3a: push -1
        R.push(0x1a); // 527b3c: push 0x1a
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 527b3e: mov dword ptr [esi + 0x1a], eax
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x1); // 527b41: mov byte ptr [esi + 0x5f], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527b45: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527b4a: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 527b4d: add eax, 0x794
        R.push((R.eax >>> 0)); // 527b52: push eax
        R.push(0xb); // 527b53: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527b55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527b5a: add esp, 4
        R.push((R.eax >>> 0)); // 527b5d: push eax
        R.push(0x1b); // 527b5e: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527b60: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527b65: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527b68: inc eax
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 527b69: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 527b6c: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 527b6d: call 0x54a130
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527b72: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 527b74: mov ecx, ebx
        pc = 0x527b76; continue;
      case 0x527b76:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 527b76: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x527b86; continue; } // 527b79: je 0x527b86
        pc = 0x527b7b; continue;
      case 0x527b7b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527b7b: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 527b7c: add ecx, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 527b7f: cmp eax, 3
        if (R.cL) { pc = 0x527b76; continue; } // 527b82: jl 0x527b76
        pc = 0x527b84; continue;
      case 0x527b84:
        pc = 0x527b94; continue; // 527b84: jmp 0x527b94
      case 0x527b86:
        R.m.w32(((R.edi + R.eax * 4 + 0x1cf) | 0) >>> 0, (R.esi >>> 0)); // 527b86: mov dword ptr [edi + eax*4 + 0x1cf], esi
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 527b8d: mov dword ptr [esi + 0x39], edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xa); // 527b90: mov byte ptr [esi + 0x3d], 0xa
        pc = 0x527b94; continue;
      case 0x527b94:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527b94: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 527b98: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 527b9c: inc esi
        R.ecx = ((R.eax >>> 0)) | 0; // 527b9d: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527b9f: inc eax
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 527ba0: cmp ecx, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 527ba2: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 527ba6: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x527a77; continue; } // 527baa: jl 0x527a77
        pc = 0x527bb0; continue;
      case 0x527bb0:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527bb0: mov edx, dword ptr [0xae235c]
        pc = 0x527bb6; continue;
      case 0x527bb6:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 527bb6: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 527bba: mov esi, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527bbe: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 527bbf: add esi, 0x245
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 527bc5: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 527bc7: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 527bcb: mov dword ptr [esp + 0x18], esi
        if (R.cL) { pc = 0x5278ec; continue; } // 527bcf: jl 0x5278ec
        pc = 0x527bd5; continue;
      case 0x527bd5:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 527bd5: xor ebp, ebp
        pc = 0x527bd7; continue;
      case 0x527bd7:
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 527bd7: cmp edx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 527bd9: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x527eb9; continue; } // 527bdd: jle 0x527eb9
        pc = 0x527be3; continue;
      case 0x527be3:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527be3: mov ebx, dword ptr [esp + 0x10]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 527be7: xor ebp, ebp
        pc = 0x527be9; continue;
      case 0x527be9:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 527be9: mov eax, dword ptr [0xae23b4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 527bee: xor esi, esi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 527bf0: add eax, ebp
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 527bf2: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 527bf5: cmp ecx, esi
        if (R.zf) { pc = 0x527c12; continue; } // 527bf7: je 0x527c12
        pc = 0x527bf9; continue;
      case 0x527bf9:
        R.edi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 527bf9: mov edi, dword ptr [0x9cf2e4]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 527bff: cmp dword ptr [ecx], edi
        if (!R.zf) { pc = 0x527c12; continue; } // 527c01: jne 0x527c12
        pc = 0x527c03; continue;
      case 0x527c03:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1f4, 16); // 527c03: cmp word ptr [eax + 0x80], 0x1f4
        if (R.cLE) { pc = 0x527e24; continue; } // 527c0c: jle 0x527e24
        pc = 0x527c12; continue;
      case 0x527c12:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 527c12: cmp eax, esi
        if (!R.zf) { pc = 0x527cf1; continue; } // 527c14: jne 0x527cf1
        pc = 0x527c1a; continue;
      case 0x527c1a:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 527c1a: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 527c21: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 527c25: push ecx
        R.push((R.edx >>> 0)); // 527c26: push edx
        R.push((R.esi >>> 0)); // 527c27: push esi
        R.push((R.esi >>> 0)); // 527c28: push esi
        R.push(0x9b5ac8); // 527c29: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527c2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 527c33: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 527c36: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 527c3d: lea ecx, [esp + 0x28]
        R.push(0x349f); // 527c41: push 0x349f
        R.push((R.eax >>> 0)); // 527c46: push eax
        R.push((R.ecx >>> 0)); // 527c47: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527c48: call 0x90d130
        R.push((R.eax >>> 0)); // 527c4d: push eax
        R.push(0x9870e8); // 527c4e: push 0x9870e8
        R.push(0xae24d0); // 527c53: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527c58: call 0x944c9f
        R.push((R.esi >>> 0)); // 527c5d: push esi
        R.push(0xae24d0); // 527c5e: push 0xae24d0
        R.push(0x9870e0); // 527c63: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 527c68: call 0x5e8290
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527c6d: mov edx, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 527c73: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 527c76: mov dword ptr [0xb67a34], esi
        pc = 0x527d03; continue; // 527c7c: jmp 0x527d03
      case 0x527c81:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527c81: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 527c88: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 527c8c: push edx
        R.push((R.eax >>> 0)); // 527c8d: push eax
        R.push(0x0); // 527c8e: push 0
        R.push(0x0); // 527c90: push 0
        R.push(0x9b5ac8); // 527c92: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527c97: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 527c9c: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 527c9f: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 527ca6: lea edx, [esp + 0x28]
        R.push(0x6f5); // 527caa: push 0x6f5
        R.push((R.ecx >>> 0)); // 527caf: push ecx
        pc = 0x527cb0; continue;
      case 0x527cb0:
        R.push((R.edx >>> 0)); // 527cb0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527cb1: call 0x90d130
        R.push((R.eax >>> 0)); // 527cb6: push eax
        R.push(0x9870e8); // 527cb7: push 0x9870e8
        R.push(0xae24d0); // 527cbc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527cc1: call 0x944c9f
        R.push(0x0); // 527cc6: push 0
        R.push(0xae24d0); // 527cc8: push 0xae24d0
        R.push(0x9870e0); // 527ccd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 527cd2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 527cd7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 527cda: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527ce4: xor eax, eax
        R.edi = (R.pop()) | 0; // 527ce6: pop edi
        R.esi = (R.pop()) | 0; // 527ce7: pop esi
        R.ebp = (R.pop()) | 0; // 527ce8: pop ebp
        R.ebx = (R.pop()) | 0; // 527ce9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 527cea: add esp, 0x218
        return R.ret(0); // 527cf0: ret 
      case 0x527cf1:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 527cf1: mov ecx, dword ptr [0xae2350]
        R.edi = ((R.edx >>> 0)) | 0; // 527cf7: mov edi, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 527cf9: add ecx, ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 527cfb: sub edi, ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 527cfd: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 527cff: cmp ecx, edi
        if (!R.cL) { pc = 0x527d37; continue; } // 527d01: jge 0x527d37
        pc = 0x527d03; continue;
      case 0x527d03:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 527d03: mov eax, dword ptr [0xae23b4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 527d08: add eax, ebp
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 527d0a: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 527d0d: cmp ecx, esi
        if (R.zf) { pc = 0x527d28; continue; } // 527d0f: je 0x527d28
        pc = 0x527d11; continue;
      case 0x527d11:
        R.sub(R.m.u32(((R.eax + 0x57) | 0) >>> 0), (R.esi >>> 0), 32); // 527d11: cmp dword ptr [eax + 0x57], esi
        if (R.zf) { pc = 0x527d28; continue; } // 527d14: je 0x527d28
        pc = 0x527d16; continue;
      case 0x527d16:
        R.sub(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0), 0x0, 8); // 527d16: cmp byte ptr [ecx + 0x11c], 0
        if (R.zf) { pc = 0x527d28; continue; } // 527d1d: je 0x527d28
        pc = 0x527d1f; continue;
      case 0x527d1f:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 527d1f: cmp word ptr [eax + 0x80], si
        if (!R.zf) { pc = 0x527d37; continue; } // 527d26: jne 0x527d37
        pc = 0x527d28; continue;
      case 0x527d28:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1d4c, 16); // 527d28: cmp word ptr [eax + 0x80], 0x1d4c
        if (R.cLE) { pc = 0x527e24; continue; } // 527d31: jle 0x527e24
        pc = 0x527d37; continue;
      case 0x527d37:
        R.sub(R.m.u32(((R.eax + 0xcf) | 0) >>> 0), (R.esi >>> 0), 32); // 527d37: cmp dword ptr [eax + 0xcf], esi
        if (!R.zf) { pc = 0x527e24; continue; } // 527d3d: jne 0x527e24
        pc = 0x527d43; continue;
      case 0x527d43:
        R.sub((R.ebx >>> 0), 0x59d8, 32); // 527d43: cmp ebx, 0x59d8
        if (!R.cL) { pc = 0x527e4c; continue; } // 527d49: jge 0x527e4c
        pc = 0x527d4f; continue;
      case 0x527d4f:
        R.edi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 527d4f: mov edi, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 527d52: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 527d57: sub eax, ebx
        R.push((R.edi >>> 0)); // 527d59: push edi
        R.eax = (R.sub((R.eax >>> 0), 0x11, 32)) | 0; // 527d5a: sub eax, 0x11
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527d5d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 527d60: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 527d63: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 527d66: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 527d6b: lea esi, [eax + edx*2]
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 527d6e: call 0x539c60
        R.push((R.edi >>> 0)); // 527d73: push edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 527d74: mov dword ptr [esi + 4], eax
        R.call(0x53a1b0, { n: 2, thisEcx: true, calleeClean: false }); // 527d77: call 0x53a1b0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 527d7c: mov dword ptr [esi + 8], eax
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 527d7f: mov eax, dword ptr [0x9b59b4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 527d84: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 527d87: cmp eax, -1
        if (!R.zf) { pc = 0x527dc6; continue; } // 527d8a: jne 0x527dc6
        pc = 0x527d8c; continue;
      case 0x527d8c:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 527d8c: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527d92: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 527d94: test edx, edx
        if (R.cLE) { pc = 0x527dbd; continue; } // 527d96: jle 0x527dbd
        pc = 0x527d98; continue;
      case 0x527d98:
        R.edi = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527d98: mov edi, dword ptr [0xae23f8]
        R.ecx = ((R.edi >>> 0)) | 0; // 527d9e: mov ecx, edi
        pc = 0x527da0; continue;
      case 0x527da0:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 527da0: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x527daf; continue; } // 527da3: je 0x527daf
        pc = 0x527da5; continue;
      case 0x527da5:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527da5: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 527da6: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 527da9: cmp eax, edx
        if (R.cL) { pc = 0x527da0; continue; } // 527dab: jl 0x527da0
        pc = 0x527dad; continue;
      case 0x527dad:
        pc = 0x527dbd; continue; // 527dad: jmp 0x527dbd
      case 0x527daf:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 527daf: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 527db2: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x527e41; continue; } // 527db7: jne 0x527e41
        pc = 0x527dbd; continue;
      case 0x527dbd:
        R.push((R.edx >>> 0)); // 527dbd: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527dbe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527dc3: add esp, 4
        pc = 0x527dc6; continue;
      case 0x527dc6:
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 527dc6: mov edx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527dcc: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 527dcf: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 527dd2: lea eax, [edx + ecx*4]
        pc = 0x527dd5; continue;
      case 0x527dd5:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 527dd5: mov dword ptr [esi + 0xc], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527dd8: xor eax, eax
        R.push(0xffffffff); // 527dda: push -1
        R.push(0x1a); // 527ddc: push 0x1a
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x1); // 527dde: mov byte ptr [esi + 0x5f], 1
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x5); // 527de2: mov byte ptr [esi + 0x3d], 5
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 527de6: mov dword ptr [esi + 0x39], eax
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 527de9: mov dword ptr [esi + 0x24], eax
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x5); // 527dec: mov byte ptr [esi + 0x28], 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527df0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527df5: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 527df8: add eax, 0x794
        R.push((R.eax >>> 0)); // 527dfd: push eax
        R.push(0xb); // 527dfe: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527e00: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527e05: add esp, 4
        R.push((R.eax >>> 0)); // 527e08: push eax
        R.push(0x1b); // 527e09: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 527e0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 527e10: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527e13: inc eax
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 527e14: lea ecx, [esi + 0x10]
        R.push((R.eax >>> 0)); // 527e17: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 527e18: call 0x54a130
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 527e1d: mov edx, dword ptr [0xae235c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 527e23: inc ebx
        pc = 0x527e24; continue;
      case 0x527e24:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 527e24: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x245, 32)) | 0; // 527e28: add ebp, 0x245
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 527e2e: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 527e2f: cmp eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 527e31: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x527be9; continue; } // 527e35: jl 0x527be9
        pc = 0x527e3b; continue;
      case 0x527e3b:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 527e3b: mov dword ptr [esp + 0x10], ebx
        pc = 0x527eb9; continue; // 527e3f: jmp 0x527eb9
      case 0x527e41:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 527e41: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 527e44: lea eax, [eax + eax*4]
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 527e47: lea eax, [edi + eax*4]
        pc = 0x527dd5; continue; // 527e4a: jmp 0x527dd5
      case 0x527e4c:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 527e4c: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 527e53: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 527e57: push eax
        R.push((R.ecx >>> 0)); // 527e58: push ecx
        R.push((R.esi >>> 0)); // 527e59: push esi
        R.push((R.esi >>> 0)); // 527e5a: push esi
        R.push(0x9b5ac8); // 527e5b: push 0x9b5ac8
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 527e60: mov dword ptr [esp + 0x24], ebx
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 527e64: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 527e69: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 527e6c: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 527e73: lea eax, [esp + 0x28]
        R.push(0x734); // 527e77: push 0x734
        R.push((R.edx >>> 0)); // 527e7c: push edx
        R.push((R.eax >>> 0)); // 527e7d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 527e7e: call 0x90d130
        R.push((R.eax >>> 0)); // 527e83: push eax
        R.push(0x9870e8); // 527e84: push 0x9870e8
        R.push(0xae24d0); // 527e89: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 527e8e: call 0x944c9f
        R.push((R.esi >>> 0)); // 527e93: push esi
        R.push(0xae24d0); // 527e94: push 0xae24d0
        R.push(0x9870e0); // 527e99: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 527e9e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 527ea3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 527ea6: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 527eac: xor eax, eax
        R.edi = (R.pop()) | 0; // 527eae: pop edi
        R.esi = (R.pop()) | 0; // 527eaf: pop esi
        R.ebp = (R.pop()) | 0; // 527eb0: pop ebp
        R.ebx = (R.pop()) | 0; // 527eb1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 527eb2: add esp, 0x218
        return R.ret(0); // 527eb8: ret 
      case 0x527eb9:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 527eb9: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 527ebd: push ecx
        R.push(0x9b5b10); // 527ebe: push 0x9b5b10
        R.push(0xde1f64); // 527ec3: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 527ec8: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 527ecd: add esp, 0xc
        R.eax = (0x1) | 0; // 527ed0: mov eax, 1
        R.edi = (R.pop()) | 0; // 527ed5: pop edi
        R.esi = (R.pop()) | 0; // 527ed6: pop esi
        R.ebp = (R.pop()) | 0; // 527ed7: pop ebp
        R.ebx = (R.pop()) | 0; // 527ed8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 527ed9: add esp, 0x218
        return R.ret(0); // 527edf: ret 
      default: throw new Error(`f_527240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
