// 0x447430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 449590=3c, 452710=2tc, 4528d0=2tc, 452cb0=2tc, 48d200=1tc, 53b900=1, 5e8290=9, 600a50=5, 669950=1t, 6827d0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_447430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x447430;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x447430:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 447430: sub esp, 0x220
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 447436: mov eax, dword ptr [esp + 0x224]
        R.push((R.ebx >>> 0)); // 44743d: push ebx
        R.push((R.esi >>> 0)); // 44743e: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 44743f: xor esi, esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 447441: mov ebx, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 447443: cmp eax, esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 447445: mov dword ptr [esp + 0xc], ebx
        if (!R.zf) { pc = 0x44747b; continue; } // 447449: jne 0x44747b
        pc = 0x44744b; continue;
      case 0x44744b:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 44744b: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 44744f: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 447456: push eax
        R.push((R.ecx >>> 0)); // 447457: push ecx
        R.push((R.esi >>> 0)); // 447458: push esi
        R.push((R.esi >>> 0)); // 447459: push esi
        R.push(0x98b6a0); // 44745a: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 44745f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 447464: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 447467: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 44746b: lea eax, [esp + 0x128]
        R.push(0x4e9); // 447472: push 0x4e9
        R.push((R.edx >>> 0)); // 447477: push edx
        R.push((R.eax >>> 0)); // 447478: push eax
        pc = 0x4474af; continue; // 447479: jmp 0x4474af
      case 0x44747b:
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xff, 8); // 44747b: cmp byte ptr [eax + 0x44], 0xff
        if (R.zf) { pc = 0x4474ea; continue; } // 44747f: je 0x4474ea
        pc = 0x447481; continue;
      case 0x447481:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 447481: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 447488: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 44748c: push ecx
        R.push((R.edx >>> 0)); // 44748d: push edx
        R.push((R.esi >>> 0)); // 44748e: push esi
        R.push((R.esi >>> 0)); // 44748f: push esi
        R.push(0x98b6a0); // 447490: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 447495: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 44749a: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 44749d: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4474a4: lea ecx, [esp + 0x28]
        R.push(0x4f1); // 4474a8: push 0x4f1
        R.push((R.eax >>> 0)); // 4474ad: push eax
        R.push((R.ecx >>> 0)); // 4474ae: push ecx
        pc = 0x4474af; continue;
      case 0x4474af:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4474af: call 0x90d130
        R.push((R.eax >>> 0)); // 4474b4: push eax
        R.push(0x9870e8); // 4474b5: push 0x9870e8
        R.push(0xae24d0); // 4474ba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4474bf: call 0x944c9f
        R.push((R.esi >>> 0)); // 4474c4: push esi
        R.push(0xae24d0); // 4474c5: push 0xae24d0
        R.push(0x9870e0); // 4474ca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4474cf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4474d4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 4474d7: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4474dd: xor eax, eax
        R.esi = (R.pop()) | 0; // 4474df: pop esi
        R.ebx = (R.pop()) | 0; // 4474e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 4474e1: add esp, 0x220
        return R.ret(2); // 4474e7: ret 8
      case 0x4474ea:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4474ea: mov edx, dword ptr [eax + 4]
        R.push((R.ebp >>> 0)); // 4474ed: push ebp
        R.ebp = ((R.eax >>> 0)) | 0; // 4474ee: mov ebp, eax
        R.push((R.edi >>> 0)); // 4474f0: push edi
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4474f1: mov edi, dword ptr [edx]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 4474f3: mov dword ptr [esp + 0x2c], ebp
        pc = 0x4474f7; continue;
      case 0x4474f7:
        R.esi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 4474f7: mov esi, dword ptr [esp + 0x234]
        R.push(0x0); // 4474fe: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 447500: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 447502: call 0x6827d0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 447507: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 447509: cmp word ptr [esi + 0x3e], ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 44750d: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x447836; continue; } // 447511: jle 0x447836
        pc = 0x447517; continue;
      case 0x447517:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 447517: mov dword ptr [esp + 0x1c], eax
        pc = 0x447528; continue; // 44751b: jmp 0x447528
      case 0x44751d:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 44751d: mov ebx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 447521: mov esi, dword ptr [esp + 0x234]
        pc = 0x447528; continue;
      case 0x447528:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 447528: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44752e: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 447532: add eax, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447534: mov cl, byte ptr [eax + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 447537: test cl, cl
        if (R.zf) { pc = 0x447805; continue; } // 447539: je 0x447805
        pc = 0x44753f; continue;
      case 0x44753f:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44753f: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 447541: test esi, esi
        if (R.zf) { pc = 0x447805; continue; } // 447543: je 0x447805
        pc = 0x447549; continue;
      case 0x447549:
        R.push(0x1); // 447549: push 1
        R.push((R.esi >>> 0)); // 44754b: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 44754c: mov ecx, ebx
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 44754e: call 0x4528d0
        R.push(0x1); // 447553: push 1
        R.push((R.esi >>> 0)); // 447555: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 447556: mov ecx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 447558: mov dword ptr [esp + 0x20], eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 44755c: call 0x452710
        R.ebp = ((R.eax >>> 0)) | 0; // 447561: mov ebp, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 447563: mov eax, dword ptr [esi]
        R.push((R.esi >>> 0)); // 447565: push esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 447566: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 447569: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 44756c: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 44756e: sub edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 447570: mov eax, dword ptr [ebx + 0x1c]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 447573: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 447576: mov dword ptr [esp + 0x28], ecx
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 44757a: call 0x669950
        R.edx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 44757f: mov edx, dword ptr [esp + 0x238]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 447586: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44758a: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 44758d: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 447591: mov eax, dword ptr [edx + 0xb1]
        R.push(0x1); // 447597: push 1
        R.push((R.esi >>> 0)); // 447599: push esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44759a: mov dl, byte ptr [eax + ecx + 4]
        R.push(0x1); // 44759e: push 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 4475a0: mov ecx, ebx
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4475a2: mov byte ptr [esp + 0x1f], dl
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4475a6: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4475ab: test eax, eax
        if (R.zf) { pc = 0x4476d0; continue; } // 4475ad: je 0x4476d0
        pc = 0x4475b3; continue;
      case 0x4475b3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4475b3: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x1) | 0) >>> 0)) | 0; // 4475b7: mov eax, dword ptr [eax + 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4475ba: test eax, eax
        if (R.cL) { pc = 0x4475f6; continue; } // 4475bc: jl 0x4475f6
        pc = 0x4475be; continue;
      case 0x4475be:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4475be: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 4475c1: mov edx, dword ptr [0xae23d0]
        R.ebx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4475c7: lea ebx, [ecx + ecx*8]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 4475ca: lea ecx, [edi + edi*2]
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 4475cd: shl ebx, 2
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4475d0: lea ecx, [ecx + ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4475d3: sub ebx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 4475d5: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4475d8: sub ecx, edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4475da: mov cx, word ptr [ecx + edx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edx + 0x69) | 0) >>> 0), 16); // 4475df: cmp cx, word ptr [ebx + edx + 0x69]
        if (!R.cLE) { pc = 0x4475f6; continue; } // 4475e4: jg 0x4475f6
        pc = 0x4475e6; continue;
      case 0x4475e6:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 4475e6: cmp edi, eax
        if (!R.zf) { pc = 0x44760f; continue; } // 4475e8: jne 0x44760f
        pc = 0x4475ea; continue;
      case 0x4475ea:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4475ea: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4475ee: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax) | 0) >>> 0), 8); // 4475f2: cmp cl, byte ptr [eax]
        if (!R.cf) { pc = 0x44760f; continue; } // 4475f4: jae 0x44760f
        pc = 0x4475f6; continue;
      case 0x4475f6:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4475f6: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4475fa: mov dl, byte ptr [esp + 0x13]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4475fe: mov byte ptr [eax], dl
        R.m.w32(((R.eax + 0x1) | 0) >>> 0, (R.edi >>> 0)); // 447600: mov dword ptr [eax + 1], edi
        R.m.w16(((R.eax + 0x5) | 0) >>> 0, 0x0); // 447603: mov word ptr [eax + 5], 0
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 447609: mov edx, dword ptr [0xae23d0]
        pc = 0x44760f; continue;
      case 0x44760f:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 44760f: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447616: test eax, eax
        if (R.zf) { pc = 0x4476d0; continue; } // 447618: je 0x4476d0
        pc = 0x44761e; continue;
      case 0x44761e:
        R.eax = (R.m.u32(((R.ebp + 0x1) | 0) >>> 0)) | 0; // 44761e: mov eax, dword ptr [ebp + 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447621: test eax, eax
        if (R.cL) { pc = 0x44765e; continue; } // 447623: jl 0x44765e
        pc = 0x447625; continue;
      case 0x447625:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2378) | 0) >>> 0), 32); // 447625: cmp eax, dword ptr [0xae2378]
        if (!R.cLE) { pc = 0x44765e; continue; } // 44762b: jg 0x44765e
        pc = 0x44762d; continue;
      case 0x44762d:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 44762d: lea ecx, [eax + eax*2]
        R.ebx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 447630: lea ebx, [ecx + ecx*8]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 447633: lea ecx, [edi + edi*2]
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 447636: shl ebx, 2
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 447639: lea ecx, [ecx + ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 44763c: sub ebx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 44763e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 447641: sub ecx, edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447643: mov cx, word ptr [ecx + edx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edx + 0x69) | 0) >>> 0), 16); // 447648: cmp cx, word ptr [ebx + edx + 0x69]
        if (!R.cLE) { pc = 0x44765e; continue; } // 44764d: jg 0x44765e
        pc = 0x44764f; continue;
      case 0x44764f:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 44764f: cmp edi, eax
        if (!R.zf) { pc = 0x4476d0; continue; } // 447651: jne 0x4476d0
        pc = 0x447653; continue;
      case 0x447653:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447653: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447657: mov al, byte ptr [ebp]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 44765a: cmp dl, al
        if (!R.cf) { pc = 0x4476d0; continue; } // 44765c: jae 0x4476d0
        pc = 0x44765e; continue;
      case 0x44765e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44765e: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447662: mov cx, word ptr [esp + 0x20]
        R.push(0x0); // 447667: push 0
        R.push(0x0); // 447669: push 0
        R.push(0x1); // 44766b: push 1
        R.push(0x0); // 44766d: push 0
        R.push((R.esi >>> 0)); // 44766f: push esi
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 447670: mov byte ptr [ebp], al
        R.m.w32(((R.ebp + 0x1) | 0) >>> 0, (R.edi >>> 0)); // 447673: mov dword ptr [ebp + 1], edi
        R.m.w16(((R.ebp + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447676: mov word ptr [ebp + 5], cx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 44767a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 44767f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447682: test eax, eax
        if (!R.zf) { pc = 0x447693; continue; } // 447684: jne 0x447693
        pc = 0x447686; continue;
      case 0x447686:
        R.push((R.esi >>> 0)); // 447686: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 447687: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44768c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44768f: test eax, eax
        if (R.zf) { pc = 0x4476d0; continue; } // 447691: je 0x4476d0
        pc = 0x447693; continue;
      case 0x447693:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 447693: mov edx, dword ptr [esp + 0x24]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x5, 16); // 447697: cmp word ptr [edx + 0x68], 5
        if (R.cL) { pc = 0x4476d0; continue; } // 44769c: jl 0x4476d0
        pc = 0x44769e; continue;
      case 0x44769e:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 44769e: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4476a2: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4476a4: mov edx, dword ptr [eax + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4476a7: test edx, edx
        if (R.cLE) { pc = 0x4476c2; continue; } // 4476a9: jle 0x4476c2
        pc = 0x4476ab; continue;
      case 0x4476ab:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4476ab: mov ebx, dword ptr [esi]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 4476ad: mov eax, dword ptr [eax + 0x24]
        pc = 0x4476b0; continue;
      case 0x4476b0:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 4476b0: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x4476ba; continue; } // 4476b2: jne 0x4476ba
        pc = 0x4476b4; continue;
      case 0x4476b4:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1, 8); // 4476b4: cmp byte ptr [eax + 4], 1
        if (R.zf) { pc = 0x4476d0; continue; } // 4476b8: je 0x4476d0
        pc = 0x4476ba; continue;
      case 0x4476ba:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4476ba: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4476bb: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4476be: cmp ecx, edx
        if (R.cL) { pc = 0x4476b0; continue; } // 4476c0: jl 0x4476b0
        pc = 0x4476c2; continue;
      case 0x4476c2:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4476c2: mov ecx, dword ptr [esi]
        R.push(0x1); // 4476c4: push 1
        R.push((R.ecx >>> 0)); // 4476c6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4476c7: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4476cb: call 0x452cb0
        pc = 0x4476d0; continue;
      case 0x4476d0:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4476d0: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 4476d4: push 1
        R.push((R.esi >>> 0)); // 4476d6: push esi
        R.push(0x2); // 4476d7: push 2
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4476d9: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4476de: test eax, eax
        if (R.zf) { pc = 0x447805; continue; } // 4476e0: je 0x447805
        pc = 0x4476e6; continue;
      case 0x4476e6:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4476e6: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 4476ea: mov eax, dword ptr [edx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4476ed: test eax, eax
        if (R.cL) { pc = 0x44772a; continue; } // 4476ef: jl 0x44772a
        pc = 0x4476f1; continue;
      case 0x4476f1:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4476f1: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 4476f4: mov edx, dword ptr [0xae23d0]
        R.ebx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4476fa: lea ebx, [ecx + ecx*8]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 4476fd: lea ecx, [edi + edi*2]
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 447700: shl ebx, 2
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 447703: lea ecx, [ecx + ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 447706: sub ebx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 447708: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 44770b: sub ecx, edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44770d: mov cx, word ptr [ecx + edx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edx + 0x69) | 0) >>> 0), 16); // 447712: cmp cx, word ptr [ebx + edx + 0x69]
        if (R.cL) { pc = 0x44772a; continue; } // 447717: jl 0x44772a
        pc = 0x447719; continue;
      case 0x447719:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 447719: cmp edi, eax
        if (!R.zf) { pc = 0x447744; continue; } // 44771b: jne 0x447744
        pc = 0x44771d; continue;
      case 0x44771d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44771d: mov ecx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447721: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.ecx + 0x7) | 0) >>> 0), 8); // 447725: cmp al, byte ptr [ecx + 7]
        if (R.cBE) { pc = 0x447744; continue; } // 447728: jbe 0x447744
        pc = 0x44772a; continue;
      case 0x44772a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44772a: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44772e: mov dl, byte ptr [esp + 0x13]
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447732: mov byte ptr [eax + 7], dl
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 447735: mov dword ptr [eax + 8], edi
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, 0x0); // 447738: mov word ptr [eax + 0xc], 0
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 44773e: mov edx, dword ptr [0xae23d0]
        pc = 0x447744; continue;
      case 0x447744:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 447744: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44774b: test eax, eax
        if (R.zf) { pc = 0x447805; continue; } // 44774d: je 0x447805
        pc = 0x447753; continue;
      case 0x447753:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 447753: mov eax, dword ptr [ebp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447756: test eax, eax
        if (R.cL) { pc = 0x447793; continue; } // 447758: jl 0x447793
        pc = 0x44775a; continue;
      case 0x44775a:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2378) | 0) >>> 0), 32); // 44775a: cmp eax, dword ptr [0xae2378]
        if (!R.cLE) { pc = 0x447793; continue; } // 447760: jg 0x447793
        pc = 0x447762; continue;
      case 0x447762:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 447762: lea ecx, [eax + eax*2]
        R.ebx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 447765: lea ebx, [ecx + ecx*8]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 447768: lea ecx, [edi + edi*2]
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 44776b: shl ebx, 2
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 44776e: lea ecx, [ecx + ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 447771: sub ebx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 447773: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 447776: sub ecx, edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447778: mov cx, word ptr [ecx + edx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edx + 0x69) | 0) >>> 0), 16); // 44777d: cmp cx, word ptr [ebx + edx + 0x69]
        if (R.cL) { pc = 0x447793; continue; } // 447782: jl 0x447793
        pc = 0x447784; continue;
      case 0x447784:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 447784: cmp edi, eax
        if (!R.zf) { pc = 0x447805; continue; } // 447786: jne 0x447805
        pc = 0x447788; continue;
      case 0x447788:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447788: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44778c: mov al, byte ptr [ebp + 7]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 44778f: cmp dl, al
        if (R.cBE) { pc = 0x447805; continue; } // 447791: jbe 0x447805
        pc = 0x447793; continue;
      case 0x447793:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447793: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447797: mov cx, word ptr [esp + 0x20]
        R.push(0x0); // 44779c: push 0
        R.push(0x0); // 44779e: push 0
        R.push(0x1); // 4477a0: push 1
        R.push(0x0); // 4477a2: push 0
        R.push((R.esi >>> 0)); // 4477a4: push esi
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4477a5: mov byte ptr [ebp + 7], al
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 4477a8: mov dword ptr [ebp + 8], edi
        R.m.w16(((R.ebp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4477ab: mov word ptr [ebp + 0xc], cx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4477af: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4477b4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4477b7: test eax, eax
        if (!R.zf) { pc = 0x4477c8; continue; } // 4477b9: jne 0x4477c8
        pc = 0x4477bb; continue;
      case 0x4477bb:
        R.push((R.esi >>> 0)); // 4477bb: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4477bc: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4477c1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4477c4: test eax, eax
        if (R.zf) { pc = 0x447805; continue; } // 4477c6: je 0x447805
        pc = 0x4477c8; continue;
      case 0x4477c8:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4477c8: mov edx, dword ptr [esp + 0x24]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x5, 16); // 4477cc: cmp word ptr [edx + 0x68], 5
        if (R.cL) { pc = 0x447805; continue; } // 4477d1: jl 0x447805
        pc = 0x4477d3; continue;
      case 0x4477d3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4477d3: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4477d7: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4477d9: mov edx, dword ptr [eax + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4477dc: test edx, edx
        if (R.cLE) { pc = 0x4477f7; continue; } // 4477de: jle 0x4477f7
        pc = 0x4477e0; continue;
      case 0x4477e0:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4477e0: mov ebx, dword ptr [esi]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 4477e2: mov eax, dword ptr [eax + 0x24]
        pc = 0x4477e5; continue;
      case 0x4477e5:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 4477e5: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x4477ef; continue; } // 4477e7: jne 0x4477ef
        pc = 0x4477e9; continue;
      case 0x4477e9:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x2, 8); // 4477e9: cmp byte ptr [eax + 4], 2
        if (R.zf) { pc = 0x447805; continue; } // 4477ed: je 0x447805
        pc = 0x4477ef; continue;
      case 0x4477ef:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4477ef: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4477f0: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4477f3: cmp ecx, edx
        if (R.cL) { pc = 0x4477e5; continue; } // 4477f5: jl 0x4477e5
        pc = 0x4477f7; continue;
      case 0x4477f7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4477f7: mov ecx, dword ptr [esi]
        R.push(0x2); // 4477f9: push 2
        R.push((R.ecx >>> 0)); // 4477fb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4477fc: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 447800: call 0x452cb0
        pc = 0x447805; continue;
      case 0x447805:
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 447805: mov edx, dword ptr [esp + 0x234]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 44780c: mov eax, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447810: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 447814: inc eax
        R.ecx = (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 447815: movsx ecx, word ptr [edx + 0x3e]
        R.esi = (R.add((R.esi >>> 0), 0x3b, 32)) | 0; // 447819: add esi, 0x3b
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 44781c: cmp eax, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 44781e: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 447822: mov dword ptr [esp + 0x1c], esi
        if (R.cL) { pc = 0x44751d; continue; } // 447826: jl 0x44751d
        pc = 0x44782c; continue;
      case 0x44782c:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 44782c: mov ebp, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 447830: mov ebx, dword ptr [esp + 0x14]
        R.esi = ((R.edx >>> 0)) | 0; // 447834: mov esi, edx
        pc = 0x447836; continue;
      case 0x447836:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 447836: movsx eax, byte ptr [esi + 0x44]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x30) | 0) >>> 0), 32); // 44783a: cmp eax, dword ptr [ebp + 0x30]
        if (!R.cL) { pc = 0x447864; continue; } // 44783d: jge 0x447864
        pc = 0x44783f; continue;
      case 0x44783f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44783f: inc eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 447840: mov ecx, ebp
        R.push((R.eax >>> 0)); // 447842: push eax
        R.call(0x48d200, { n: 1, thisEcx: true, calleeClean: true }); // 447843: call 0x48d200
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 447848: cmp byte ptr [eax + 0x43], 2
        if (!R.zf) { pc = 0x447864; continue; } // 44784c: jne 0x447864
        pc = 0x44784e; continue;
      case 0x44784e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44784e: mov dx, word ptr [eax + 0x3e]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 447852: cmp dx, word ptr [esi + 0x3e]
        if (!R.zf) { pc = 0x447864; continue; } // 447856: jne 0x447864
        pc = 0x447858; continue;
      case 0x447858:
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.eax >>> 0)); // 447858: mov dword ptr [esp + 0x234], eax
        pc = 0x4474f7; continue; // 44785f: jmp 0x4474f7
      case 0x447864:
        R.edi = (R.pop()) | 0; // 447864: pop edi
        R.ebp = (R.pop()) | 0; // 447865: pop ebp
        R.esi = (R.pop()) | 0; // 447866: pop esi
        R.eax = (0x1) | 0; // 447867: mov eax, 1
        R.ebx = (R.pop()) | 0; // 44786c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 44786d: add esp, 0x220
        return R.ret(2); // 447873: ret 8
      default: throw new Error(`f_447430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
