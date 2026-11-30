// 0x867560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d8610=1tc, 5e8290=9, 866f60=0t, 8c1870=1tc, 8cca10=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_867560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x867560;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x867560:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 867560: sub esp, 0x200
        R.push((R.esi >>> 0)); // 867566: push esi
        R.push((R.edi >>> 0)); // 867567: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 867568: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 86756f: mov esi, ecx
        R.sub((R.edi >>> 0), 0x1000, 32); // 867571: cmp edi, 0x1000
        if (R.cLE) { pc = 0x8675dc; continue; } // 867577: jle 0x8675dc
        pc = 0x867579; continue;
      case 0x867579:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 867579: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 86757d: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 867584: push eax
        R.push((R.ecx >>> 0)); // 867585: push ecx
        R.push(0x0); // 867586: push 0
        R.push(0x0); // 867588: push 0
        R.push(0xa8360c); // 86758a: push 0xa8360c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86758f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 867594: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 867597: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 86759b: lea eax, [esp + 0x108]
        R.push(0x1eee); // 8675a2: push 0x1eee
        R.push((R.edx >>> 0)); // 8675a7: push edx
        R.push((R.eax >>> 0)); // 8675a8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8675a9: call 0x90d130
        R.push((R.eax >>> 0)); // 8675ae: push eax
        R.push(0x9870e8); // 8675af: push 0x9870e8
        R.push(0xae24d0); // 8675b4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8675b9: call 0x944c9f
        R.push(0x0); // 8675be: push 0
        R.push(0xae24d0); // 8675c0: push 0xae24d0
        R.push(0x9870e0); // 8675c5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8675ca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8675cf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8675d2: mov dword ptr [0xb67a34], 0
        pc = 0x8675dc; continue;
      case 0x8675dc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8675dc: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 8675de: mov edx, dword ptr [esi + 0x40]
        R.edx = (R.logic((R.edx >>> 0) | (R.edi >>> 0), 32)) | 0; // 8675e1: or edx, edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8675e3: lea ecx, [eax + eax*4]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 8675e6: mov dword ptr [esi + 0x40], edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8675e9: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8675ec: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8675ef: mov eax, dword ptr [0xae23bc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8675f4: mov al, byte ptr [eax + edx*2 + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 8675f8: cmp al, 0xc
        if (R.zf) { pc = 0x8676c4; continue; } // 8675fa: je 0x8676c4
        pc = 0x867600; continue;
      case 0x867600:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 867600: cmp al, 0xd
        if (R.zf) { pc = 0x8676c4; continue; } // 867602: je 0x8676c4
        pc = 0x867608; continue;
      case 0x867608:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 867608: cmp al, 0xf
        if (R.zf) { pc = 0x8676c4; continue; } // 86760a: je 0x8676c4
        pc = 0x867610; continue;
      case 0x867610:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 867610: mov al, byte ptr [esi + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 867613: test al, al
        if (R.zf) { pc = 0x8676c4; continue; } // 867615: je 0x8676c4
        pc = 0x86761b; continue;
      case 0x86761b:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86761b: movsx ecx, al
        R.logic((R.ecx >>> 0) & 0x10000, 32); // 86761e: test ecx, 0x10000
        if (!R.zf) { pc = 0x8676c4; continue; } // 867624: jne 0x8676c4
        pc = 0x86762a; continue;
      case 0x86762a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86762a: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86762d: test al, al
        if (!R.zf) { pc = 0x8676c4; continue; } // 86762f: jne 0x8676c4
        pc = 0x867635; continue;
      case 0x867635:
        R.ecx = ((R.esi >>> 0)) | 0; // 867635: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 867637: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86763c: test eax, eax
        if (R.zf) { pc = 0x8676c4; continue; } // 86763e: je 0x8676c4
        pc = 0x867644; continue;
      case 0x867644:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867644: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 867646: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 86764c: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86764e: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 867651: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 867654: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 867657: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86765a: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 867660: push edx
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 867661: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 867666: test eax, eax
        if (!R.zf) { pc = 0x8676c4; continue; } // 867668: jne 0x8676c4
        pc = 0x86766a; continue;
      case 0x86766a:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x9, 8); // 86766a: test byte ptr [esi + 0x4e], 9
        if (!R.zf) { pc = 0x8676c4; continue; } // 86766e: jne 0x8676c4
        pc = 0x867670; continue;
      case 0x867670:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867670: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 867672: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 867675: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 867678: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86767b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 867680: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 867683: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 867684: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 86768a: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86768f: test eax, eax
        if (!R.zf) { pc = 0x8676c4; continue; } // 867691: jne 0x8676c4
        pc = 0x867693; continue;
      case 0x867693:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 867693: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 867695: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86769b: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86769e: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8676a1: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 8676a4: lea eax, [ecx + eax*2]
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x14, 8); // 8676a7: cmp byte ptr [eax + 0x18], 0x14
        if (!R.cLE) { pc = 0x8676b8; continue; } // 8676ab: jg 0x8676b8
        pc = 0x8676ad; continue;
      case 0x8676ad:
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8676ad: mov edx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x109a, 16); // 8676b0: cmp word ptr [edx + 0xb], 0x109a
        if (R.cLE) { pc = 0x8676c4; continue; } // 8676b6: jle 0x8676c4
        pc = 0x8676b8; continue;
      case 0x8676b8:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8676b8: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8676be: push esi
        R.call(0x4d8610, { n: 1, thisEcx: true, calleeClean: true }); // 8676bf: call 0x4d8610
        pc = 0x8676c4; continue;
      case 0x8676c4:
        R.edi = (R.pop()) | 0; // 8676c4: pop edi
        R.esi = (R.pop()) | 0; // 8676c5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8676c6: add esp, 0x200
        return R.ret(1); // 8676cc: ret 4
      default: throw new Error(`f_867560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
