// 0x578780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5788c0=1tc, 5e8290=9, 767af0=1tc, 768290=0t, 76a280=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_578780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x578780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x578780:
        R.push(0xffffffff); // 578780: push -1
        R.push(0x9584f9); // 578782: push 0x9584f9
        R.eax = (0) | 0; // 578787: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57878d: push eax
        /* fs */ // 57878e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 578795: sub esp, 0x208
        R.push((R.esi >>> 0)); // 57879b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57879c: mov esi, ecx
        R.push((R.edi >>> 0)); // 57879e: push edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 57879f: mov dword ptr [esp + 0xc], esi
        R.call(0x768290, { n: 0, thisEcx: true, calleeClean: false }); // 5787a3: call 0x768290
        R.m.w32(((R.esi) | 0) >>> 0, 0x969f38); // 5787a8: mov dword ptr [esi], 0x969f38
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5787ae: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5787b3: mov edx, dword ptr [0xae23a8]
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5787b9: mov edi, dword ptr [esp + 0x220]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5787c0: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x0); // 5787c3: mov dword ptr [esp + 0x218], 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5787ce: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5787d1: add ecx, eax
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, 0x7); // 5787d3: mov dword ptr [esi + 0x13], 7
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5787da: test edi, edi
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5787dc: lea eax, [edx + ecx*2]
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x1); // 5787df: mov byte ptr [esi + 0x12], 1
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 5787e3: mov dword ptr [esi + 0xe], eax
        if (R.zf) { pc = 0x5787f8; continue; } // 5787e6: je 0x5787f8
        pc = 0x5787e8; continue;
      case 0x5787e8:
        R.push((R.edi >>> 0)); // 5787e8: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5787e9: mov ecx, esi
        R.call(0x76a280, { n: 1, thisEcx: true, calleeClean: true }); // 5787eb: call 0x76a280
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5787f0: test eax, eax
        if (!R.zf) { pc = 0x578896; continue; } // 5787f2: jne 0x578896
        pc = 0x5787f8; continue;
      case 0x5787f8:
        R.push(0xf); // 5787f8: push 0xf
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5787fa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5787ff: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 578802: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578806: test eax, eax
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 578808: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x57881d; continue; } // 578810: je 0x57881d
        pc = 0x578812; continue;
      case 0x578812:
        R.push(0x0); // 578812: push 0
        R.ecx = ((R.eax >>> 0)) | 0; // 578814: mov ecx, eax
        R.call(0x767af0, { n: 1, thisEcx: true, calleeClean: true }); // 578816: call 0x767af0
        pc = 0x57881f; continue; // 57881b: jmp 0x57881f
      case 0x57881d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57881d: xor eax, eax
        pc = 0x57881f; continue;
      case 0x57881f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57881f: test eax, eax
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x0); // 578821: mov byte ptr [esp + 0x218], 0
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 578829: mov dword ptr [esi + 0xa], eax
        if (!R.zf) { pc = 0x57888e; continue; } // 57882c: jne 0x57888e
        pc = 0x57882e; continue;
      case 0x57882e:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57882e: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 578832: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 578839: push ecx
        R.push((R.edx >>> 0)); // 57883a: push edx
        R.push((R.eax >>> 0)); // 57883b: push eax
        R.push((R.eax >>> 0)); // 57883c: push eax
        R.push(0x9c4460); // 57883d: push 0x9c4460
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 578842: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 578847: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 57884a: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 57884e: lea ecx, [esp + 0x110]
        R.push(0x6a); // 578855: push 0x6a
        R.push((R.eax >>> 0)); // 578857: push eax
        R.push((R.ecx >>> 0)); // 578858: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 578859: call 0x90d130
        R.push((R.eax >>> 0)); // 57885e: push eax
        R.push(0x9870e8); // 57885f: push 0x9870e8
        R.push(0xae24d0); // 578864: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 578869: call 0x944c9f
        R.push(0x0); // 57886e: push 0
        R.push(0xae24d0); // 578870: push 0xae24d0
        R.push(0x9870e0); // 578875: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57887a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57887f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 578882: mov dword ptr [0xb67a34], 0
        pc = 0x578896; continue; // 57888c: jmp 0x578896
      case 0x57888e:
        R.push((R.edi >>> 0)); // 57888e: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57888f: mov ecx, esi
        R.call(0x5788c0, { n: 1, thisEcx: true, calleeClean: true }); // 578891: call 0x5788c0
        pc = 0x578896; continue;
      case 0x578896:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 578896: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 57889d: mov eax, esi
        R.edi = (R.pop()) | 0; // 57889f: pop edi
        R.esi = (R.pop()) | 0; // 5788a0: pop esi
        /* fs */ // 5788a1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5788a8: add esp, 0x214
        return R.ret(1); // 5788ae: ret 4
      default: throw new Error(`f_578780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
