// 0x931690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_931690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x931690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x931690:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 931690: sub esp, 0x210
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 931696: mov eax, dword ptr [esp + 0x218]
        R.push((R.ebx >>> 0)); // 93169d: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93169e: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 9316a0: push ebp
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9316a1: mov eax, dword ptr [eax]
        R.push((R.esi >>> 0)); // 9316a3: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9316a4: cmp eax, ebx
        R.push((R.edi >>> 0)); // 9316a6: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 9316a7: mov esi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 9316a9: mov dword ptr [esp + 0x18], ebx
        if (R.cL) { pc = 0x9316bc; continue; } // 9316ad: jl 0x9316bc
        pc = 0x9316af; continue;
      case 0x9316af:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 9316af: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9316b5: mov edx, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 9316b8: mov dword ptr [esp + 0x18], edx
        pc = 0x9316bc; continue;
      case 0x9316bc:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 9316bc: mov ebp, dword ptr [esp + 0x224]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 9316c3: mov dword ptr [esp + 0x14], ebx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9316c7: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 9316ca: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 9316cd: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 9316d0: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 9316d3: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 9316d9: lea edx, [ecx + edx*2]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9316dc: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 9316de: mov dword ptr [esp + 0x1c], edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9316e2: mov edx, dword ptr [esi + 4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 9316e5: cmp edx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 9316e7: mov edi, ecx
        if (R.cLE) { pc = 0x93170a; continue; } // 9316e9: jle 0x93170a
        pc = 0x9316eb; continue;
      case 0x9316eb:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.eax >>> 0), 32); // 9316eb: cmp dword ptr [edi], eax
        if (R.zf) { pc = 0x9318af; continue; } // 9316ed: je 0x9318af
        pc = 0x9316f3; continue;
      case 0x9316f3:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9316f3: mov ebp, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x15, 32)) | 0; // 9316f7: add edi, 0x15
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9316fa: inc ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 9316fb: mov dword ptr [esp + 0x14], ebp
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 9316ff: cmp ebp, edx
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 931701: mov ebp, dword ptr [esp + 0x224]
        if (R.cL) { pc = 0x9316eb; continue; } // 931708: jl 0x9316eb
        pc = 0x93170a; continue;
      case 0x93170a:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93170a: mov eax, dword ptr [esi + 8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 93170d: cmp edx, eax
        if (!R.zf) { pc = 0x9317bf; continue; } // 93170f: jne 0x9317bf
        pc = 0x931715; continue;
      case 0x931715:
        R.eax = (R.add((R.eax >>> 0), 0x190, 32)) | 0; // 931715: add eax, 0x190
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 93171a: cmp ecx, ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 93171c: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x931738; continue; } // 93171f: jne 0x931738
        pc = 0x931721; continue;
      case 0x931721:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 931721: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 931728: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 93172a: lea eax, [ecx + ecx*2]
        R.push((R.eax >>> 0)); // 93172d: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 93172e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 931733: add esp, 4
        pc = 0x93174e; continue; // 931736: jmp 0x93174e
      case 0x931738:
        R.edx = (((R.eax * 8) | 0)) | 0; // 931738: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93173f: sub edx, eax
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 931741: lea edx, [edx + edx*2]
        R.push((R.edx >>> 0)); // 931744: push edx
        R.push((R.ecx >>> 0)); // 931745: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 931746: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93174b: add esp, 8
        pc = 0x93174e; continue;
      case 0x93174e:
        R.ecx = ((R.eax >>> 0)) | 0; // 93174e: mov ecx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 931750: mov dword ptr [esi], eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 931752: cmp ecx, ebx
        if (!R.zf) { pc = 0x9317bf; continue; } // 931754: jne 0x9317bf
        pc = 0x931756; continue;
      case 0x931756:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 931756: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 93175a: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 931761: push eax
        R.push((R.ecx >>> 0)); // 931762: push ecx
        R.push((R.ebx >>> 0)); // 931763: push ebx
        R.push((R.ebx >>> 0)); // 931764: push ebx
        R.push(0xad6a38); // 931765: push 0xad6a38
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 93176a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93176f: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 931772: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 931776: lea eax, [esp + 0x120]
        R.push(0x113); // 93177d: push 0x113
        R.push((R.edx >>> 0)); // 931782: push edx
        R.push((R.eax >>> 0)); // 931783: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 931784: call 0x90d130
        R.push((R.eax >>> 0)); // 931789: push eax
        R.push(0x9870e8); // 93178a: push 0x9870e8
        R.push(0xae24d0); // 93178f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 931794: call 0x944c9f
        R.push((R.ebx >>> 0)); // 931799: push ebx
        R.push(0xae24d0); // 93179a: push 0xae24d0
        R.push(0x9870e0); // 93179f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9317a4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9317a9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9317ac: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 9317b2: pop edi
        R.esi = (R.pop()) | 0; // 9317b3: pop esi
        R.ebp = (R.pop()) | 0; // 9317b4: pop ebp
        R.ebx = (R.pop()) | 0; // 9317b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 9317b6: add esp, 0x210
        return R.ret(3); // 9317bc: ret 0xc
      case 0x9317bf:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9317bf: mov edx, dword ptr [esi + 4]
        R.eax = (((R.edx * 8) | 0)) | 0; // 9317c2: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9317c9: sub eax, edx
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9317cb: mov edx, dword ptr [ebp]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 9317ce: lea ecx, [ecx + eax*2]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 9317d1: mov dword ptr [eax + ecx], edx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9317d4: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 9317d8: mov eax, dword ptr [eax + 0x1a]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9317db: cmp eax, ebx
        if (R.zf) { pc = 0x9317e3; continue; } // 9317dd: je 0x9317e3
        pc = 0x9317df; continue;
      case 0x9317df:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9317df: mov edx, dword ptr [eax]
        pc = 0x9317e6; continue; // 9317e1: jmp 0x9317e6
      case 0x9317e3:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 9317e3: or edx, 0xffffffff
        pc = 0x9317e6; continue;
      case 0x9317e6:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9317e6: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 9317e9: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9317f0: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 9317f2: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9317f5: mov eax, dword ptr [esi]
        R.m.w32(((R.ecx + R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 9317f7: mov dword ptr [ecx + eax + 4], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9317fb: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9317fe: mov edx, dword ptr [esi]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 931800: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 931807: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 931809: lea ecx, [eax + eax*2]
        R.m.w16(((R.ecx + R.edx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93180c: mov word ptr [ecx + edx + 8], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 931811: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 931814: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93181b: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93181d: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 93181f: lea eax, [eax + eax*2]
        R.m.w16(((R.eax + R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 931822: mov word ptr [eax + ecx + 0xa], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 931827: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 93182a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 931831: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 931833: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931836: mov eax, dword ptr [esi]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 931838: mov word ptr [edx + eax + 0xc], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93183d: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931840: mov edx, dword ptr [esi]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 931842: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 931849: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 93184b: lea ecx, [eax + eax*2]
        R.m.w16(((R.ecx + R.edx + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93184e: mov word ptr [ecx + edx + 0xf], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 931853: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 931856: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93185d: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93185f: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 931861: lea eax, [eax + eax*2]
        R.m.w16(((R.eax + R.ecx + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 931864: mov word ptr [eax + ecx + 0x11], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 931869: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 93186c: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 931873: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 931875: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931878: mov eax, dword ptr [esi]
        R.m.w16(((R.edx + R.eax + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 93187a: mov word ptr [edx + eax + 0x13], bx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93187f: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931882: mov edx, dword ptr [esi]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 931884: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93188b: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 93188d: lea ecx, [eax + eax*2]
        R.m.w8(((R.ecx + R.edx + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 931890: mov byte ptr [ecx + edx + 0xe], bl
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 931894: mov edi, dword ptr [esi + 4]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 931897: inc edi
        R.ecx = ((R.edi >>> 0)) | 0; // 931898: mov ecx, edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93189a: mov dword ptr [esi + 4], edi
        R.eax = (((R.ecx * 8) | 0)) | 0; // 93189d: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9318a4: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9318a6: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 9318a8: lea eax, [eax + eax*2]
        R.edi = (((R.eax + R.ecx + -0x15) | 0)) | 0; // 9318ab: lea edi, [eax + ecx - 0x15]
        pc = 0x9318af; continue;
      case 0x9318af:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 9318af: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 9318b6: mov eax, dword ptr [edx + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9318b9: cmp eax, ebx
        if (R.zf) { pc = 0x931921; continue; } // 9318bb: je 0x931921
        pc = 0x9318bd; continue;
      case 0x9318bd:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 9318bd: mov ecx, dword ptr [esp + 0x22c]
        R.esi = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 9318c4: movsx esi, word ptr [ecx + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 9318cb: movsx ecx, word ptr [eax + 0x69]
        R.eax = (0x10624dd3) | 0; // 9318cf: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9318d4: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 9318d6: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 9318d9: mov eax, edx
        R.esi = (R.add((R.esi >>> 0), 0xffffec78, 32)) | 0; // 9318db: add esi, 0xffffec78
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 9318e1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9318e4: add edx, eax
        R.eax = (0x66666667) | 0; // 9318e6: mov eax, 0x66666667
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 9318eb: imul ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9318ee: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 9318f0: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 9318f3: mov ecx, edx
        R.eax = (0x134679ad) | 0; // 9318f5: mov eax, 0x134679ad
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 9318fa: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9318fd: add edx, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 9318ff: mov ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 931901: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x7, 32)) | 0; // 931903: sar edx, 7
        R.eax = ((R.edx >>> 0)) | 0; // 931906: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 931908: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93190b: add edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93190d: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 93190f: cmp cl, 1
        if (!R.cL) { pc = 0x931918; continue; } // 931912: jge 0x931918
        pc = 0x931914; continue;
      case 0x931914:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 931914: mov cl, 1
        pc = 0x931925; continue; // 931916: jmp 0x931925
      case 0x931918:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 931918: cmp cl, 0x14
        if (R.cLE) { pc = 0x931925; continue; } // 93191b: jle 0x931925
        pc = 0x93191d; continue;
      case 0x93191d:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 93191d: mov cl, 0x14
        pc = 0x931925; continue; // 93191f: jmp 0x931925
      case 0x931921:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 931921: mov cl, byte ptr [esp + 0x13]
        pc = 0x931925; continue;
      case 0x931925:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 931925: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 931929: cmp eax, ebx
        if (!R.zf) { pc = 0x93199b; continue; } // 93192b: jne 0x93199b
        pc = 0x93192d; continue;
      case 0x93192d:
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 93192d: mov esi, dword ptr [esp + 0x22c]
        R.eax = (0x10624dd3) | 0; // 931934: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 931939: movsx ecx, word ptr [esi + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 931940: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 931942: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 931945: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 931947: mov eax, edx
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 931949: mov edx, dword ptr [esi + 0x53]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 93194c: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93194f: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931951: mov cx, word ptr [edx + 0x8e]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1b58, 16); // 931958: cmp cx, 0x1b58
        if (R.cLE) { pc = 0x931967; continue; } // 93195d: jle 0x931967
        pc = 0x93195f; continue;
      case 0x93195f:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 93195f: movsx ecx, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 931962: shl ecx, 4
        pc = 0x931979; continue; // 931965: jmp 0x931979
      case 0x931967:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfa0, 16); // 931967: cmp cx, 0xfa0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 93196c: movsx ecx, al
        if (R.cLE) { pc = 0x931976; continue; } // 93196f: jle 0x931976
        pc = 0x931971; continue;
      case 0x931971:
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 931971: shl ecx, 3
        pc = 0x931979; continue; // 931974: jmp 0x931979
      case 0x931976:
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 931976: shl ecx, 2
        pc = 0x931979; continue;
      case 0x931979:
        R.eax = (0x66666667) | 0; // 931979: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 93197e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 931980: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 931983: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 931985: mov eax, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 931987: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93198a: add eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93198c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93198e: mov dl, byte ptr [ebp + 0x35]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 931991: movsx eax, al
        R.esi = ((R.edx >>> 0)) | 0; // 931994: mov esi, edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 931996: imul esi, eax
        pc = 0x9319b6; continue; // 931999: jmp 0x9319b6
      case 0x93199b:
        R.eax = (((R.m.u8(((R.eax + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 93199b: movsx eax, byte ptr [eax + 0x42]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 93199f: sub eax, 2
        if (R.zf) { pc = 0x931a10; continue; } // 9319a2: je 0x931a10
        pc = 0x9319a4; continue;
      case 0x9319a4:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 9319a4: sub eax, 2
        if (R.zf) { pc = 0x9319ec; continue; } // 9319a7: je 0x9319ec
        pc = 0x9319a9; continue;
      case 0x9319a9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9319a9: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9319ab: mov al, byte ptr [ebp + 0x35]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9319ae: movsx ecx, cl
        R.esi = ((R.eax >>> 0)) | 0; // 9319b1: mov esi, eax
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 9319b3: imul esi, ecx
        pc = 0x9319b6; continue;
      case 0x9319b6:
        R.eax = (0x66666667) | 0; // 9319b6: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9319bb: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 9319bd: mov ecx, edx
        R.eax = (0x88888889) | 0; // 9319bf: mov eax, 0x88888889
        R.ecx = (R.sar((R.ecx >>> 0), 0x3, 32)) | 0; // 9319c4: sar ecx, 3
        R.edx = ((R.ecx >>> 0)) | 0; // 9319c7: mov edx, ecx
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 9319c9: shr edx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 9319cc: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9319ce: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 9319d0: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 9319d2: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 9319d5: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 9319d7: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 9319d9: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 9319dc: add ebx, eax
        R.eax = (0x66666667) | 0; // 9319de: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9319e3: imul esi
        R.eax = ((R.edx >>> 0)) | 0; // 9319e5: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 9319e7: sar eax, 5
        pc = 0x931a3e; continue; // 9319ea: jmp 0x931a3e
      case 0x9319ec:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9319ec: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9319ee: mov dl, byte ptr [ebp + 0x35]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9319f1: movsx eax, cl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 9319f4: imul edx, eax
        R.eax = (0x66666667) | 0; // 9319f7: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9319fc: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 9319fe: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 931a01: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 931a03: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 931a06: add edx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 931a08: mov eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 931a0a: mov cl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 931a0c: mov bl, al
        pc = 0x931a45; continue; // 931a0e: jmp 0x931a45
      case 0x931a10:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 931a10: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 931a12: mov dl, byte ptr [ebp + 0x35]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 931a15: movsx eax, cl
        R.esi = ((R.edx >>> 0)) | 0; // 931a18: mov esi, edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 931a1a: imul esi, eax
        R.eax = (0x66666667) | 0; // 931a1d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 931a22: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 931a24: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 931a27: mov ecx, edx
        R.eax = (0x66666667) | 0; // 931a29: mov eax, 0x66666667
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 931a2e: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 931a31: add edx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 931a33: mov cl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 931a35: mov bl, dl
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 931a37: imul esi
        R.eax = ((R.edx >>> 0)) | 0; // 931a39: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 931a3b: sar eax, 4
        pc = 0x931a3e; continue;
      case 0x931a3e:
        R.edx = ((R.eax >>> 0)) | 0; // 931a3e: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 931a40: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 931a43: add eax, edx
        pc = 0x931a45; continue;
      case 0x931a45:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 931a45: movsx cx, cl
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 931a49: add word ptr [edi + 8], cx
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 931a4d: movsx dx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 931a51: mov bl, byte ptr [edi + 0xe]
        R.m.w16(((R.edi + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xa) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 931a54: add word ptr [edi + 0xa], dx
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 931a58: movsx ax, al
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xc) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 931a5c: add word ptr [edi + 0xc], ax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 931a60: inc bl
        R.m.w8(((R.edi + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 931a62: mov byte ptr [edi + 0xe], bl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x21) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931a65: movzx cx, byte ptr [ebp + 0x21]
        R.m.w16(((R.edi + 0xf) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xf) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 931a6a: add word ptr [edi + 0xf], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931a6e: movzx dx, byte ptr [ebp + 0x27]
        R.m.w16(((R.edi + 0x11) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x11) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 931a73: add word ptr [edi + 0x11], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931a77: movzx ax, byte ptr [ebp + 0x2d]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931a7c: movzx cx, byte ptr [ebp + 0x2c]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 931a81: lea edx, [ecx + eax*2]
        R.m.w16(((R.edi + 0x13) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x13) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 931a84: add word ptr [edi + 0x13], dx
        R.edi = (R.pop()) | 0; // 931a88: pop edi
        R.esi = (R.pop()) | 0; // 931a89: pop esi
        R.ebp = (R.pop()) | 0; // 931a8a: pop ebp
        R.ebx = (R.pop()) | 0; // 931a8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 931a8c: add esp, 0x210
        return R.ret(3); // 931a92: ret 0xc
      default: throw new Error(`f_931690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
