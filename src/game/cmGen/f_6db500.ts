// 0x6db500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=1, 53ca90=1, 5409b0=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 5fbd00=1c, 5fbe20=3tc, 5fd480=1c, 5fd6b0=2c, 600a50=5, 600e90=1, 6dbb80=0t, 6dbc50=2tc, 8983f0=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6db500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6db500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6db500:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6db500: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 6db504: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 6db50a: push ebx
        R.push((R.ebp >>> 0)); // 6db50b: push ebp
        R.push((R.esi >>> 0)); // 6db50c: push esi
        R.push((R.edi >>> 0)); // 6db50d: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6db50e: xor edi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 6db510: mov ebp, ecx
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6db512: cmp edx, edi
        if (!R.zf) { pc = 0x6db580; continue; } // 6db514: jne 0x6db580
        pc = 0x6db516; continue;
      case 0x6db516:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6db516: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6db51a: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 6db521: push eax
        R.push((R.ecx >>> 0)); // 6db522: push ecx
        R.push((R.edi >>> 0)); // 6db523: push edi
        R.push((R.edi >>> 0)); // 6db524: push edi
        R.push(0xa15da4); // 6db525: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db52a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db52f: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6db532: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6db536: lea eax, [esp + 0x110]
        R.push(0x69); // 6db53d: push 0x69
        R.push((R.edx >>> 0)); // 6db53f: push edx
        R.push((R.eax >>> 0)); // 6db540: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db541: call 0x90d130
        R.push((R.eax >>> 0)); // 6db546: push eax
        R.push(0x9870e8); // 6db547: push 0x9870e8
        R.push(0xae24d0); // 6db54c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db551: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db556: push edi
        R.push(0xae24d0); // 6db557: push 0xae24d0
        R.push(0x9870e0); // 6db55c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db561: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db566: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db569: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db56f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db574: call 0x5a8f60
        R.push(0xffffffff); // 6db579: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db57b: call 0x945934
        pc = 0x6db580; continue;
      case 0x6db580:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 6db580: mov ecx, dword ptr [esp + 0x21c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6db587: cmp ecx, edi
        if (!R.zf) { pc = 0x6db5f5; continue; } // 6db589: jne 0x6db5f5
        pc = 0x6db58b; continue;
      case 0x6db58b:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6db58b: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6db592: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6db596: push ecx
        R.push((R.edx >>> 0)); // 6db597: push edx
        R.push((R.edi >>> 0)); // 6db598: push edi
        R.push((R.edi >>> 0)); // 6db599: push edi
        R.push(0xa15da4); // 6db59a: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db59f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db5a4: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6db5a7: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6db5ae: lea ecx, [esp + 0x10]
        R.push(0x6b); // 6db5b2: push 0x6b
        R.push((R.eax >>> 0)); // 6db5b4: push eax
        R.push((R.ecx >>> 0)); // 6db5b5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db5b6: call 0x90d130
        R.push((R.eax >>> 0)); // 6db5bb: push eax
        R.push(0x9870e8); // 6db5bc: push 0x9870e8
        R.push(0xae24d0); // 6db5c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db5c6: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db5cb: push edi
        R.push(0xae24d0); // 6db5cc: push 0xae24d0
        R.push(0x9870e0); // 6db5d1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db5d6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db5db: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db5de: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db5e4: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db5e9: call 0x5a8f60
        R.push(0xffffffff); // 6db5ee: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db5f0: call 0x945934
        pc = 0x6db5f5; continue;
      case 0x6db5f5:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 6db5f5: mov eax, dword ptr [esp + 0x220]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6db5fc: cmp eax, edi
        if (!R.zf) { pc = 0x6db66a; continue; } // 6db5fe: jne 0x6db66a
        pc = 0x6db600; continue;
      case 0x6db600:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6db600: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6db607: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6db60b: push edx
        R.push((R.eax >>> 0)); // 6db60c: push eax
        R.push((R.edi >>> 0)); // 6db60d: push edi
        R.push((R.edi >>> 0)); // 6db60e: push edi
        R.push(0xa15da4); // 6db60f: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db614: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db619: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6db61c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6db623: lea edx, [esp + 0x10]
        R.push(0x6d); // 6db627: push 0x6d
        R.push((R.ecx >>> 0)); // 6db629: push ecx
        R.push((R.edx >>> 0)); // 6db62a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db62b: call 0x90d130
        R.push((R.eax >>> 0)); // 6db630: push eax
        R.push(0x9870e8); // 6db631: push 0x9870e8
        R.push(0xae24d0); // 6db636: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db63b: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db640: push edi
        R.push(0xae24d0); // 6db641: push 0xae24d0
        R.push(0x9870e0); // 6db646: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db64b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db650: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db653: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db659: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db65e: call 0x5a8f60
        R.push(0xffffffff); // 6db663: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db665: call 0x945934
        pc = 0x6db66a; continue;
      case 0x6db66a:
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 6db66a: mov ebx, dword ptr [esp + 0x228]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6db671: cmp ebx, edi
        if (!R.zf) { pc = 0x6db6df; continue; } // 6db673: jne 0x6db6df
        pc = 0x6db675; continue;
      case 0x6db675:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6db675: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6db67c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6db680: push eax
        R.push((R.ecx >>> 0)); // 6db681: push ecx
        R.push((R.edi >>> 0)); // 6db682: push edi
        R.push((R.edi >>> 0)); // 6db683: push edi
        R.push(0xa15da4); // 6db684: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db689: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db68e: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6db691: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6db698: lea eax, [esp + 0x10]
        R.push(0x6f); // 6db69c: push 0x6f
        R.push((R.edx >>> 0)); // 6db69e: push edx
        R.push((R.eax >>> 0)); // 6db69f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db6a0: call 0x90d130
        R.push((R.eax >>> 0)); // 6db6a5: push eax
        R.push(0x9870e8); // 6db6a6: push 0x9870e8
        R.push(0xae24d0); // 6db6ab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db6b0: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db6b5: push edi
        R.push(0xae24d0); // 6db6b6: push 0xae24d0
        R.push(0x9870e0); // 6db6bb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db6c0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db6c5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db6c8: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db6ce: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db6d3: call 0x5a8f60
        R.push(0xffffffff); // 6db6d8: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db6da: call 0x945934
        pc = 0x6db6df; continue;
      case 0x6db6df:
        R.sub(R.m.u32(((R.esp + 0x22c) | 0) >>> 0), (R.edi >>> 0), 32); // 6db6df: cmp dword ptr [esp + 0x22c], edi
        if (!R.zf) { pc = 0x6db752; continue; } // 6db6e6: jne 0x6db752
        pc = 0x6db6e8; continue;
      case 0x6db6e8:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6db6e8: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6db6ef: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6db6f3: push ecx
        R.push((R.edx >>> 0)); // 6db6f4: push edx
        R.push((R.edi >>> 0)); // 6db6f5: push edi
        R.push((R.edi >>> 0)); // 6db6f6: push edi
        R.push(0xa15da4); // 6db6f7: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db6fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db701: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6db704: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6db70b: lea ecx, [esp + 0x10]
        R.push(0x71); // 6db70f: push 0x71
        R.push((R.eax >>> 0)); // 6db711: push eax
        R.push((R.ecx >>> 0)); // 6db712: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db713: call 0x90d130
        R.push((R.eax >>> 0)); // 6db718: push eax
        R.push(0x9870e8); // 6db719: push 0x9870e8
        R.push(0xae24d0); // 6db71e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db723: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db728: push edi
        R.push(0xae24d0); // 6db729: push 0xae24d0
        R.push(0x9870e0); // 6db72e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db733: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db738: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db73b: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db741: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db746: call 0x5a8f60
        R.push(0xffffffff); // 6db74b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db74d: call 0x945934
        pc = 0x6db752; continue;
      case 0x6db752:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 6db752: mov esi, dword ptr [esp + 0x218]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6db759: cmp esi, edi
        if (R.zf) { pc = 0x6db768; continue; } // 6db75b: je 0x6db768
        pc = 0x6db75d; continue;
      case 0x6db75d:
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.esi >>> 0)); // 6db75d: mov dword ptr [ebp + 0x1b], esi
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6db760: mov esi, dword ptr [esi + 0x69]
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.esi >>> 0)); // 6db763: mov dword ptr [ebp + 0x1f], esi
        pc = 0x6db76e; continue; // 6db766: jmp 0x6db76e
      case 0x6db768:
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.edi >>> 0)); // 6db768: mov dword ptr [ebp + 0x1b], edi
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.edi >>> 0)); // 6db76b: mov dword ptr [ebp + 0x1f], edi
        pc = 0x6db76e; continue;
      case 0x6db76e:
        R.m.w32(((R.ebp + 0x23) | 0) >>> 0, (R.eax >>> 0)); // 6db76e: mov dword ptr [ebp + 0x23], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db771: mov al, byte ptr [esp + 0x224]
        R.m.w8(((R.ebp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6db778: mov byte ptr [ebp + 0x18], al
        R.m.w32(((R.ebp + 0x27) | 0) >>> 0, (R.ecx >>> 0)); // 6db77b: mov dword ptr [ebp + 0x27], ecx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6db77e: movsx eax, al
        R.esi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 6db781: mov esi, dword ptr [esp + 0x230]
        R.m.w32(((R.ebp + 0x2f) | 0) >>> 0, (R.ebx >>> 0)); // 6db788: mov dword ptr [ebp + 0x2f], ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6db78b: lea ecx, [eax + eax*4]
        R.m.w32(((R.ebp + 0x12) | 0) >>> 0, (R.edx >>> 0)); // 6db78e: mov dword ptr [ebp + 0x12], edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6db791: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db794: sub ecx, eax
        R.m.w32(((R.ebp + 0x37) | 0) >>> 0, (R.esi >>> 0)); // 6db796: mov dword ptr [ebp + 0x37], esi
        R.m.w32(((R.ebp + 0x3b) | 0) >>> 0, (R.edi >>> 0)); // 6db799: mov dword ptr [ebp + 0x3b], edi
        R.m.w32(((R.ebp + 0xe) | 0) >>> 0, (R.edi >>> 0)); // 6db79c: mov dword ptr [ebp + 0xe], edi
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6db79f: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6db7a2: add eax, edx
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.edi >>> 0)); // 6db7a4: mov dword ptr [ebp + 0xa], edi
        R.m.w32(((R.ebp + 0x6) | 0) >>> 0, (R.edi >>> 0)); // 6db7a7: mov dword ptr [ebp + 6], edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6db7aa: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6db7ad: lea ecx, [eax + ecx*2 + 0x91e2]
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6db7b4: mov eax, dword ptr [esp + 0x22c]
        R.m.w32(((R.ebp + 0x2b) | 0) >>> 0, (R.ecx >>> 0)); // 6db7bb: mov dword ptr [ebp + 0x2b], ecx
        R.m.w32(((R.ebp + 0x33) | 0) >>> 0, (R.eax >>> 0)); // 6db7be: mov dword ptr [ebp + 0x33], eax
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0x1c) | 0) >>> 0), 32); // 6db7c1: cmp ebx, dword ptr [esi + 0x1c]
        if (!R.zf) { pc = 0x6db7cd; continue; } // 6db7c4: jne 0x6db7cd
        pc = 0x6db7c6; continue;
      case 0x6db7c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db7c6: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6db7c9: test al, al
        if (R.zf) { pc = 0x6db7d9; continue; } // 6db7cb: je 0x6db7d9
        pc = 0x6db7cd; continue;
      case 0x6db7cd:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0x20) | 0) >>> 0), 32); // 6db7cd: cmp ebx, dword ptr [esi + 0x20]
        if (!R.zf) { pc = 0x6db7e3; continue; } // 6db7d0: jne 0x6db7e3
        pc = 0x6db7d2; continue;
      case 0x6db7d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db7d2: mov al, byte ptr [esi + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6db7d5: test al, al
        if (!R.zf) { pc = 0x6db7e3; continue; } // 6db7d7: jne 0x6db7e3
        pc = 0x6db7d9; continue;
      case 0x6db7d9:
        R.m.w8(((R.ebp + 0x19) | 0) >>> 0, 0x1); // 6db7d9: mov byte ptr [ebp + 0x19], 1
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, 0x0); // 6db7dd: mov byte ptr [ebp + 0x1a], 0
        pc = 0x6db7eb; continue; // 6db7e1: jmp 0x6db7eb
      case 0x6db7e3:
        R.m.w8(((R.ebp + 0x19) | 0) >>> 0, 0x0); // 6db7e3: mov byte ptr [ebp + 0x19], 0
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, 0x3); // 6db7e7: mov byte ptr [ebp + 0x1a], 3
        pc = 0x6db7eb; continue;
      case 0x6db7eb:
        R.eax = (R.m.u32(((R.ebp + 0x1f) | 0) >>> 0)) | 0; // 6db7eb: mov eax, dword ptr [ebp + 0x1f]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6db7ee: cmp eax, edi
        if (R.zf) { pc = 0x6db80a; continue; } // 6db7f0: je 0x6db80a
        pc = 0x6db7f2; continue;
      case 0x6db7f2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6db7f2: mov cx, word ptr [eax + 0xa]
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6db7f6: mov word ptr [ebp], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6db7fa: mov cx, word ptr [eax + 8]
        R.m.w16(((R.ebp + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6db7fe: mov word ptr [ebp + 2], cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6db802: mov ax, word ptr [eax + 0xc]
        R.m.w16(((R.ebp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6db806: mov word ptr [ebp + 4], ax
        pc = 0x6db80a; continue;
      case 0x6db80a:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 6db80a: cmp byte ptr [edx], 0
        if (!R.zf) { pc = 0x6dba28; continue; } // 6db80d: jne 0x6dba28
        pc = 0x6db813; continue;
      case 0x6db813:
        R.push((R.ebx >>> 0)); // 6db813: push ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 6db814: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db819: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db81c: test eax, eax
        if (R.zf) { pc = 0x6dba28; continue; } // 6db81e: je 0x6dba28
        pc = 0x6db824; continue;
      case 0x6db824:
        R.push((R.edi >>> 0)); // 6db824: push edi
        R.push((R.edi >>> 0)); // 6db825: push edi
        R.push(0x1); // 6db826: push 1
        R.push((R.edi >>> 0)); // 6db828: push edi
        R.push((R.ebx >>> 0)); // 6db829: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6db82a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db82f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db832: test eax, eax
        if (R.zf) { pc = 0x6dba28; continue; } // 6db834: je 0x6dba28
        pc = 0x6db83a; continue;
      case 0x6db83a:
        R.push((R.ebx >>> 0)); // 6db83a: push ebx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 6db83b: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db840: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db843: test eax, eax
        if (R.zf) { pc = 0x6db85c; continue; } // 6db845: je 0x6db85c
        pc = 0x6db847; continue;
      case 0x6db847:
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 6db847: mov ecx, dword ptr [ebx + 0x53]
        R.push((R.ecx >>> 0)); // 6db84a: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 6db84b: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6db850: mov edx, dword ptr [eax + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db856: add esp, 4
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 6db859: mov dword ptr [ebp + 0x1b], edx
        pc = 0x6db85c; continue;
      case 0x6db85c:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 6db85c: mov eax, dword ptr [ebx + 0xcf]
        R.ecx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6db862: movsx ecx, byte ptr [ebp + 0x19]
        R.push((R.eax >>> 0)); // 6db866: push eax
        R.push((R.ebx >>> 0)); // 6db867: push ebx
        R.push((R.ecx >>> 0)); // 6db868: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6db869: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fbe20, { n: 3, thisEcx: true, calleeClean: true }); // 6db86f: call 0x5fbe20
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 6db874: mov edx, dword ptr [ebx + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6db87a: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 6db880: push edx
        R.call(0x5fbd00, { n: 1, thisEcx: false, calleeClean: true }); // 6db881: call 0x5fbd00
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6db886: cmp eax, edi
        if (R.zf) { pc = 0x6db9bb; continue; } // 6db888: je 0x6db9bb
        pc = 0x6db88e; continue;
      case 0x6db88e:
        R.edx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6db88e: mov edx, dword ptr [ebp + 0x2b]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6db891: cmp edx, edi
        if (R.zf) { pc = 0x6db9bb; continue; } // 6db893: je 0x6db9bb
        pc = 0x6db899; continue;
      case 0x6db899:
        R.ecx = (0x638) | 0; // 6db899: mov ecx, 0x638
        R.esi = ((R.eax >>> 0)) | 0; // 6db89e: mov esi, eax
        R.edi = ((R.edx >>> 0)) | 0; // 6db8a0: mov edi, edx
        R.str('rep movsd'); // 6db8a2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6db8a4: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 6db8a6: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db8a7: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6db8aa: test al, al
        if (R.zf) { pc = 0x6db994; continue; } // 6db8ac: je 0x6db994
        pc = 0x6db8b2; continue;
      case 0x6db8b2:
        R.push((R.ebx >>> 0)); // 6db8b2: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6db8b3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db8b8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db8bb: test eax, eax
        if (!R.zf) { pc = 0x6db922; continue; } // 6db8bd: jne 0x6db922
        pc = 0x6db8bf; continue;
      case 0x6db8bf:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 6db8bf: mov eax, dword ptr [ebx + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6db8c5: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6db8cb: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6db8cc: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db8d1: test eax, eax
        if (!R.zf) { pc = 0x6db994; continue; } // 6db8d3: jne 0x6db994
        pc = 0x6db8d9; continue;
      case 0x6db8d9:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6db8d9: mov ecx, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6db8dc: push ecx
        R.call(0x600e90, { n: 1, thisEcx: false, calleeClean: false }); // 6db8dd: call 0x600e90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db8e2: add esp, 4
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 6db8e5: mov dword ptr [ebp + 0x1b], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db8e8: test eax, eax
        if (R.zf) { pc = 0x6db908; continue; } // 6db8ea: je 0x6db908
        pc = 0x6db8ec; continue;
      case 0x6db8ec:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6db8ec: mov edx, dword ptr [eax + 0x69]
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6db8ef: mov eax, dword ptr [esp + 0x22c]
        R.push(0x1); // 6db8f6: push 1
        R.push((R.eax >>> 0)); // 6db8f8: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6db8f9: mov ecx, ebp
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.edx >>> 0)); // 6db8fb: mov dword ptr [ebp + 0x1f], edx
        R.call(0x6dbc50, { n: 2, thisEcx: true, calleeClean: true }); // 6db8fe: call 0x6dbc50
        pc = 0x6db99b; continue; // 6db903: jmp 0x6db99b
      case 0x6db908:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6db908: mov eax, dword ptr [esp + 0x22c]
        R.push(0x1); // 6db90f: push 1
        R.push((R.eax >>> 0)); // 6db911: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6db912: mov ecx, ebp
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, 0x0); // 6db914: mov dword ptr [ebp + 0x1f], 0
        R.call(0x6dbc50, { n: 2, thisEcx: true, calleeClean: true }); // 6db91b: call 0x6dbc50
        pc = 0x6db99b; continue; // 6db920: jmp 0x6db99b
      case 0x6db922:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db922: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6db925: test al, al
        if (R.zf) { pc = 0x6db994; continue; } // 6db927: je 0x6db994
        pc = 0x6db929; continue;
      case 0x6db929:
        R.push((R.ebx >>> 0)); // 6db929: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6db92a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db92f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db932: test eax, eax
        if (R.zf) { pc = 0x6db994; continue; } // 6db934: je 0x6db994
        pc = 0x6db936; continue;
      case 0x6db936:
        R.ecx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 6db936: mov ecx, dword ptr [ebx + 0xcf]
        R.push(0x0); // 6db93c: push 0
        R.push((R.ecx >>> 0)); // 6db93e: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6db93f: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 6db945: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db94a: test eax, eax
        if (!R.zf) { pc = 0x6db994; continue; } // 6db94c: jne 0x6db994
        pc = 0x6db94e; continue;
      case 0x6db94e:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6db94e: mov edx, dword ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 6db951: push edx
        R.call(0x600e90, { n: 1, thisEcx: false, calleeClean: false }); // 6db952: call 0x600e90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db957: add esp, 4
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 6db95a: mov dword ptr [ebp + 0x1b], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db95d: test eax, eax
        if (R.zf) { pc = 0x6db97a; continue; } // 6db95f: je 0x6db97a
        pc = 0x6db961; continue;
      case 0x6db961:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6db961: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6db968: mov eax, dword ptr [eax + 0x69]
        R.push(0x1); // 6db96b: push 1
        R.push((R.ecx >>> 0)); // 6db96d: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6db96e: mov ecx, ebp
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.eax >>> 0)); // 6db970: mov dword ptr [ebp + 0x1f], eax
        R.call(0x6dbc50, { n: 2, thisEcx: true, calleeClean: true }); // 6db973: call 0x6dbc50
        pc = 0x6db99b; continue; // 6db978: jmp 0x6db99b
      case 0x6db97a:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6db97a: mov ecx, dword ptr [esp + 0x22c]
        R.push(0x1); // 6db981: push 1
        R.push((R.ecx >>> 0)); // 6db983: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6db984: mov ecx, ebp
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, 0x0); // 6db986: mov dword ptr [ebp + 0x1f], 0
        R.call(0x6dbc50, { n: 2, thisEcx: true, calleeClean: true }); // 6db98d: call 0x6dbc50
        pc = 0x6db99b; continue; // 6db992: jmp 0x6db99b
      case 0x6db994:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6db994: mov ecx, ebp
        R.call(0x6dbb80, { n: 0, thisEcx: true, calleeClean: false }); // 6db996: call 0x6dbb80
        pc = 0x6db99b; continue;
      case 0x6db99b:
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 6db99b: mov edx, dword ptr [esp + 0x230]
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 6db9a2: mov ecx, dword ptr [esp + 0x234]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6db9a9: mov bl, al
        R.esi = ((R.edx >>> 0)) | 0; // 6db9ab: mov esi, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db9ad: mov al, byte ptr [edx + 0x4d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6db9b0: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6db9b2: add al, 0xb
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6db9b4: mov byte ptr [ecx], al
        pc = 0x6dbac0; continue; // 6db9b6: jmp 0x6dbac0
      case 0x6db9bb:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6db9bb: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6db9c2: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6db9c6: push edx
        R.push((R.eax >>> 0)); // 6db9c7: push eax
        R.push((R.edi >>> 0)); // 6db9c8: push edi
        R.push((R.edi >>> 0)); // 6db9c9: push edi
        R.push(0xa15da4); // 6db9ca: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db9cf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db9d4: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6db9d7: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6db9de: lea edx, [esp + 0x10]
        R.push(0xbc); // 6db9e2: push 0xbc
        R.push((R.ecx >>> 0)); // 6db9e7: push ecx
        R.push((R.edx >>> 0)); // 6db9e8: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db9e9: call 0x90d130
        R.push((R.eax >>> 0)); // 6db9ee: push eax
        R.push(0x9870e8); // 6db9ef: push 0x9870e8
        R.push(0xae24d0); // 6db9f4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db9f9: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db9fe: push edi
        R.push(0xae24d0); // 6db9ff: push 0xae24d0
        R.push(0x9870e0); // 6dba04: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dba09: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dba0e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6dba11: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dba17: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dba1c: call 0x5a8f60
        R.push(0xffffffff); // 6dba21: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dba23: call 0x945934
        pc = 0x6dba28; continue;
      case 0x6dba28:
        R.eax = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6dba28: mov eax, dword ptr [ebp + 0x1b]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dba2b: cmp eax, edi
        if (R.zf) { pc = 0x6dba67; continue; } // 6dba2d: je 0x6dba67
        pc = 0x6dba2f; continue;
      case 0x6dba2f:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6dba2f: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6dba35: mov ecx, dword ptr [eax]
        R.ebx = (((R.edx + -0x10) | 0)) | 0; // 6dba37: lea ebx, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6dba3a: cmp ecx, ebx
        if (R.cL) { pc = 0x6dba67; continue; } // 6dba3c: jl 0x6dba67
        pc = 0x6dba3e; continue;
      case 0x6dba3e:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6dba3e: cmp ecx, edx
        if (!R.cL) { pc = 0x6dba67; continue; } // 6dba40: jge 0x6dba67
        pc = 0x6dba42; continue;
      case 0x6dba42:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dba42: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dba45: test cl, cl
        if (R.zf) { pc = 0x6dba67; continue; } // 6dba47: je 0x6dba67
        pc = 0x6dba49; continue;
      case 0x6dba49:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dba49: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.eax >>> 0)); // 6dba4c: push eax
        R.call(0x600e90, { n: 1, thisEcx: false, calleeClean: false }); // 6dba4d: call 0x600e90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6dba52: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6dba55: cmp eax, edi
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 6dba57: mov dword ptr [ebp + 0x1b], eax
        if (R.zf) { pc = 0x6dba64; continue; } // 6dba5a: je 0x6dba64
        pc = 0x6dba5c; continue;
      case 0x6dba5c:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6dba5c: mov ecx, dword ptr [eax + 0x69]
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.ecx >>> 0)); // 6dba5f: mov dword ptr [ebp + 0x1f], ecx
        pc = 0x6dba67; continue; // 6dba62: jmp 0x6dba67
      case 0x6dba64:
        R.m.w32(((R.ebp + 0x1f) | 0) >>> 0, (R.edi >>> 0)); // 6dba64: mov dword ptr [ebp + 0x1f], edi
        pc = 0x6dba67; continue;
      case 0x6dba67:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 6dba67: mov edx, dword ptr [esp + 0x22c]
        R.push(0x2); // 6dba6e: push 2
        R.push((R.edx >>> 0)); // 6dba70: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6dba71: mov ecx, ebp
        R.call(0x6dbc50, { n: 2, thisEcx: true, calleeClean: true }); // 6dba73: call 0x6dbc50
        R.edi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 6dba78: mov edi, dword ptr [esp + 0x234]
        R.ecx = (R.m.u32(((R.ebp + 0x23) | 0) >>> 0)) | 0; // 6dba7f: mov ecx, dword ptr [ebp + 0x23]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dba82: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dba84: xor al, al
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6dba86: mov byte ptr [edi], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dba89: mov dl, byte ptr [esi + 0x4d]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6dba8c: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6dba8f: add dl, 0xb
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dba92: test dl, dl
        if (R.cLE) { pc = 0x6dbac0; continue; } // 6dba94: jle 0x6dbac0
        pc = 0x6dba96; continue;
      case 0x6dba96:
        R.edx = (((R.ecx + 0x69) | 0)) | 0; // 6dba96: lea edx, [ecx + 0x69]
        pc = 0x6dba99; continue;
      case 0x6dba99:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6dba99: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6dba9b: test ecx, ecx
        if (R.zf) { pc = 0x6dbaab; continue; } // 6dba9d: je 0x6dbaab
        pc = 0x6dba9f; continue;
      case 0x6dba9f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6dba9f: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 6dbaa1: cmp ecx, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x6dbaab; continue; } // 6dbaa7: jge 0x6dbaab
        pc = 0x6dbaa9; continue;
      case 0x6dbaa9:
        R.m.w8(((R.edi) | 0) >>> 0, R.incdec(R.m.u8(((R.edi) | 0) >>> 0), 1, 8)); // 6dbaa9: inc byte ptr [edi]
        pc = 0x6dbaab; continue;
      case 0x6dbaab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbaab: mov cl, byte ptr [esi + 0x4d]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dbaae: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6dbab0: and cl, 0xf
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6dbab3: add edx, 0x1be
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6dbab9: add cl, 0xb
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6dbabc: cmp al, cl
        if (R.cL) { pc = 0x6dba99; continue; } // 6dbabe: jl 0x6dba99
        pc = 0x6dbac0; continue;
      case 0x6dbac0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbac0: mov al, byte ptr [esi + 0x4d]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbac3: mov cl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6dbac5: shr al, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6dbac8: and al, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6dbaca: sub cl, 0xb
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6dbacd: cmp al, cl
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbacf: mov dl, al
        if (R.cL) { pc = 0x6dbad5; continue; } // 6dbad1: jl 0x6dbad5
        pc = 0x6dbad3; continue;
      case 0x6dbad3:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbad3: mov dl, cl
        pc = 0x6dbad5; continue;
      case 0x6dbad5:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6dbad5: test dl, dl
        if (R.cLE) { pc = 0x6dbae4; continue; } // 6dbad7: jle 0x6dbae4
        pc = 0x6dbad9; continue;
      case 0x6dbad9:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6dbad9: cmp al, cl
        if (R.cL) { pc = 0x6dbadf; continue; } // 6dbadb: jl 0x6dbadf
        pc = 0x6dbadd; continue;
      case 0x6dbadd:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbadd: mov al, cl
        pc = 0x6dbadf; continue;
      case 0x6dbadf:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dbadf: movsx eax, al
        pc = 0x6dbae6; continue; // 6dbae2: jmp 0x6dbae6
      case 0x6dbae4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6dbae4: xor eax, eax
        pc = 0x6dbae6; continue;
      case 0x6dbae6:
        R.edx = (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dbae6: movsx edx, byte ptr [ebp + 0x19]
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6dbaea: mov ecx, dword ptr [ebp + 0x2f]
        R.m.w8(((R.ebp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dbaed: mov byte ptr [ebp + 0x17], al
        R.eax = (((R.ebp + 0x3f) | 0)) | 0; // 6dbaf0: lea eax, [ebp + 0x3f]
        R.push((R.edx >>> 0)); // 6dbaf3: push edx
        R.push((R.eax >>> 0)); // 6dbaf4: push eax
        R.push((R.ecx >>> 0)); // 6dbaf5: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dbaf6: mov ecx, dword ptr [0xde1d08]
        R.call(0x8983f0, { n: 3, thisEcx: true, calleeClean: true }); // 6dbafc: call 0x8983f0
        R.edi = (R.pop()) | 0; // 6dbb01: pop edi
        R.esi = (R.pop()) | 0; // 6dbb02: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6dbb03: mov al, bl
        R.ebp = (R.pop()) | 0; // 6dbb05: pop ebp
        R.ebx = (R.pop()) | 0; // 6dbb06: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6dbb07: add esp, 0x200
        return R.ret(9); // 6dbb0d: ret 0x24
      default: throw new Error(`f_6db500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
