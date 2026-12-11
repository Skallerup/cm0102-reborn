// 0x91f640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 6826d0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91f640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91f640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91f640:
        R.eax = (0) | 0; // 91f640: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 91f646: push -1
        R.push(0x965b5e); // 91f648: push 0x965b5e
        R.push((R.eax >>> 0)); // 91f64d: push eax
        /* fs */ // 91f64e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 91f655: sub esp, 0x40c
        R.push((R.esi >>> 0)); // 91f65b: push esi
        R.push((R.edi >>> 0)); // 91f65c: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 91f65d: mov esi, ecx
        R.push(0x8); // 91f65f: push 8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91f661: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 91f666: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f668: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 91f66b: test edi, edi
        if (!R.zf) { pc = 0x91f6a2; continue; } // 91f66d: jne 0x91f6a2
        pc = 0x91f66f; continue;
      case 0x91f66f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 91f66f: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 91f673: lea ecx, [esp + 0x214]
        R.push((R.eax >>> 0)); // 91f67a: push eax
        R.push((R.ecx >>> 0)); // 91f67b: push ecx
        R.push((R.edi >>> 0)); // 91f67c: push edi
        R.push((R.edi >>> 0)); // 91f67d: push edi
        R.push(0xad4afc); // 91f67e: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f683: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f688: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 91f68b: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 91f68f: lea eax, [esp + 0x214]
        R.push(0x3ce); // 91f696: push 0x3ce
        R.push((R.edx >>> 0)); // 91f69b: push edx
        R.push((R.eax >>> 0)); // 91f69c: push eax
        pc = 0x91f78e; continue; // 91f69d: jmp 0x91f78e
      case 0x91f6a2:
        R.push((R.ebx >>> 0)); // 91f6a2: push ebx
        R.push(0x0); // 91f6a3: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 91f6a5: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91f6a7: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91f6ac: mov ecx, dword ptr [eax]
        R.push(0x0); // 91f6ae: push 0
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 91f6b0: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f6b2: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 91f6b5: mov ecx, dword ptr [edx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91f6b7: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91f6bc: mov eax, dword ptr [eax]
        R.push(0x0); // 91f6be: push 0
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 91f6c0: mov dword ptr [edi + 4], eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91f6c3: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 91f6c5: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 91f6c9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 91f6cd: push eax
        R.push((R.ecx >>> 0)); // 91f6ce: push ecx
        R.push(0x1); // 91f6cf: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 91f6d1: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 91f6d3: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 91f6d6: push 0xb2
        R.ebx = ((R.eax >>> 0)) | 0; // 91f6db: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91f6dd: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f6e2: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 91f6e5: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f6e9: test eax, eax
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0x0); // 91f6eb: mov dword ptr [esp + 0x420], 0
        if (R.zf) { pc = 0x91f727; continue; } // 91f6f6: je 0x91f727
        pc = 0x91f6f8; continue;
      case 0x91f6f8:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91f6f8: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f6fc: mov cx, word ptr [esi + 0x40]
        R.push(0x0); // 91f700: push 0
        R.push(0x0); // 91f702: push 0
        R.push(0x0); // 91f704: push 0
        R.push(0x0); // 91f706: push 0
        R.push(0x14); // 91f708: push 0x14
        R.push((R.edx >>> 0)); // 91f70a: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91f70b: mov edx, dword ptr [esi + 4]
        R.push(0x4); // 91f70e: push 4
        R.push(0x1); // 91f710: push 1
        R.push((R.ecx >>> 0)); // 91f712: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 91f713: mov ecx, dword ptr [esp + 0x30]
        R.push((R.ebx >>> 0)); // 91f717: push ebx
        R.push((R.edx >>> 0)); // 91f718: push edx
        R.push((R.ecx >>> 0)); // 91f719: push ecx
        R.push((R.edi >>> 0)); // 91f71a: push edi
        R.push(0x2); // 91f71b: push 2
        R.push((R.esi >>> 0)); // 91f71d: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91f71e: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 91f720: call 0x522e00
        pc = 0x91f729; continue; // 91f725: jmp 0x91f729
      case 0x91f727:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f727: xor eax, eax
        pc = 0x91f729; continue;
      case 0x91f729:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f729: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 91f72c: push edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 91f72d: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 91f738: mov dword ptr [edx + 4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 91f73b: call 0x9452ca
        R.push((R.ebx >>> 0)); // 91f740: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 91f741: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f746: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 91f749: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 91f74c: mov ecx, dword ptr [eax + 4]
        R.ebx = (R.pop()) | 0; // 91f74f: pop ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 91f750: test ecx, ecx
        if (!R.zf) { pc = 0x91f7d8; continue; } // 91f752: jne 0x91f7d8
        pc = 0x91f758; continue;
      case 0x91f758:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 91f758: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x314) | 0)) | 0; // 91f75f: lea edx, [esp + 0x314]
        R.push((R.ecx >>> 0)); // 91f766: push ecx
        R.push((R.edx >>> 0)); // 91f767: push edx
        R.push(0x0); // 91f768: push 0
        R.push(0x0); // 91f76a: push 0
        R.push(0xad4afc); // 91f76c: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f771: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f776: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 91f779: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x314) | 0)) | 0; // 91f780: lea ecx, [esp + 0x314]
        R.push(0x3e3); // 91f787: push 0x3e3
        R.push((R.eax >>> 0)); // 91f78c: push eax
        R.push((R.ecx >>> 0)); // 91f78d: push ecx
        pc = 0x91f78e; continue;
      case 0x91f78e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f78e: call 0x90d130
        R.push((R.eax >>> 0)); // 91f793: push eax
        R.push(0x9870e8); // 91f794: push 0x9870e8
        R.push(0xae24d0); // 91f799: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f79e: call 0x944c9f
        R.push(0x0); // 91f7a3: push 0
        R.push(0xae24d0); // 91f7a5: push 0xae24d0
        R.push(0x9870e0); // 91f7aa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91f7af: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91f7b4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91f7b7: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 91f7c1: pop edi
        R.esi = (R.pop()) | 0; // 91f7c2: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x40c) | 0) >>> 0)) | 0; // 91f7c3: mov ecx, dword ptr [esp + 0x40c]
        /* fs */ // 91f7ca: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 91f7d1: add esp, 0x418
        return R.ret(0); // 91f7d7: ret 
      case 0x91f7d8:
        R.push(0x0); // 91f7d8: push 0
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 91f7da: call 0x51c800
        R.ecx = (R.m.u32(((R.esp + 0x414) | 0) >>> 0)) | 0; // 91f7df: mov ecx, dword ptr [esp + 0x414]
        R.edi = (R.pop()) | 0; // 91f7e6: pop edi
        R.esi = (R.pop()) | 0; // 91f7e7: pop esi
        /* fs */ // 91f7e8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 91f7ef: add esp, 0x418
        return R.ret(0); // 91f7f5: ret 
      default: throw new Error(`f_91f640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
