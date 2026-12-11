// 0x59a370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5961d0=1tc, 59b2a0=1tc, 5e8290=9, 66f4e0=0, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59a370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59a370;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59a370:
        R.push(0xffffffff); // 59a370: push -1
        R.push(0x95900e); // 59a372: push 0x95900e
        R.eax = (0) | 0; // 59a377: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 59a37d: push eax
        /* fs */ // 59a37e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x678, 32)) | 0; // 59a385: sub esp, 0x678
        R.push((R.ebx >>> 0)); // 59a38b: push ebx
        R.push((R.ebp >>> 0)); // 59a38c: push ebp
        R.push((R.esi >>> 0)); // 59a38d: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 59a38e: mov ebp, ecx
        R.push((R.edi >>> 0)); // 59a390: push edi
        R.edi = (0x5858e8) | 0; // 59a391: mov edi, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 59a397: mov dword ptr [esp + 0x10], ebp
        pc = 0x59a39b; continue;
      case 0x59a39b:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 59a39b: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 59a39f: push eax
        R.push(0xc8); // 59a3a0: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 59a3a5: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a3ab: test eax, eax
        if (R.zf) { pc = 0x59a42c; continue; } // 59a3ad: je 0x59a42c
        pc = 0x59a3af; continue;
      case 0x59a3af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59a3af: mov al, byte ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 59a3b3: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59a3b5: test al, al
        if (R.zf) { pc = 0x59a42c; continue; } // 59a3b7: je 0x59a42c
        pc = 0x59a3b9; continue;
      case 0x59a3b9:
        R.esi = (((R.esp + 0x18) | 0)) | 0; // 59a3b9: lea esi, [esp + 0x18]
        pc = 0x59a3bd; continue;
      case 0x59a3bd:
        R.push((R.esi >>> 0)); // 59a3bd: push esi
        R.callInd((R.edi >>> 0)); // 59a3be: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 59a3c0: cmp eax, 5
        if (!R.zf) { pc = 0x59a41a; continue; } // 59a3c3: jne 0x59a41a
        pc = 0x59a3c5; continue;
      case 0x59a3c5:
        R.push(0x65); // 59a3c5: push 0x65
        R.push(0x78); // 59a3c7: push 0x78
        R.push(0x65); // 59a3c9: push 0x65
        R.push(0x2e); // 59a3cb: push 0x2e
        R.push(0x32); // 59a3cd: push 0x32
        R.push(0x30); // 59a3cf: push 0x30
        R.push(0x31); // 59a3d1: push 0x31
        R.push(0x30); // 59a3d3: push 0x30
        R.push(0x6d); // 59a3d5: push 0x6d
        R.push(0x63); // 59a3d7: push 0x63
        R.push((R.esi >>> 0)); // 59a3d9: push esi
        R.ecx = (((R.esp + 0x39c) | 0)) | 0; // 59a3da: lea ecx, [esp + 0x39c]
        R.push(0x987e00); // 59a3e1: push 0x987e00
        R.push((R.ecx >>> 0)); // 59a3e6: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59a3e7: call 0x944c9f
        R.edx = (((R.esp + 0x5a8) | 0)) | 0; // 59a3ec: lea edx, [esp + 0x5a8]
        R.push(0x0); // 59a3f3: push 0
        R.eax = (((R.esp + 0x3a8) | 0)) | 0; // 59a3f5: lea eax, [esp + 0x3a8]
        R.push((R.edx >>> 0)); // 59a3fc: push edx
        R.push((R.eax >>> 0)); // 59a3fd: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 59a3fe: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 59a403: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a406: test eax, eax
        if (R.zf) { pc = 0x59a472; continue; } // 59a408: je 0x59a472
        pc = 0x59a40a; continue;
      case 0x59a40a:
        R.ecx = (((R.esp + 0x574) | 0)) | 0; // 59a40a: lea ecx, [esp + 0x574]
        R.push((R.ecx >>> 0)); // 59a411: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 59a412: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a417: add esp, 4
        pc = 0x59a41a; continue;
      case 0x59a41a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 59a41a: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59a41d: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59a420: mov al, byte ptr [esp + edx + 0x18]
        R.esi = (((R.esp + R.edx + 0x18) | 0)) | 0; // 59a424: lea esi, [esp + edx + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59a428: test al, al
        if (!R.zf) { pc = 0x59a3bd; continue; } // 59a42a: jne 0x59a3bd
        pc = 0x59a42c; continue;
      case 0x59a42c:
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 59a42c: lea eax, [esp + 0xe0]
        R.push(0x987df4); // 59a433: push 0x987df4
        R.push((R.eax >>> 0)); // 59a438: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 59a439: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59a43e: add esp, 8
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 59a441: lea ecx, [esp + 0x1a8]
        R.push(0x987dc4); // 59a448: push 0x987dc4
        R.push((R.ecx >>> 0)); // 59a44d: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 59a44e: call 0x66f4e0
        R.edx = (((R.esp + 0x1b0) | 0)) | 0; // 59a453: lea edx, [esp + 0x1b0]
        R.push(0x1); // 59a45a: push 1
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 59a45c: lea eax, [esp + 0xec]
        R.push((R.edx >>> 0)); // 59a463: push edx
        R.push((R.eax >>> 0)); // 59a464: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 59a465: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a46a: add esp, 0x14
        pc = 0x59a39b; continue; // 59a46d: jmp 0x59a39b
      case 0x59a472:
        R.esi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59a472: mov esi, dword ptr [0xae235c]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 59a478: lea eax, [esi + esi*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a47b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 59a47e: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 59a481: sub ecx, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 59a483: add ecx, 4
        R.push((R.ecx >>> 0)); // 59a486: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 59a487: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a48c: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59a48f: mov dword ptr [esp + 0x14], eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59a493: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 59a495: cmp eax, edi
        R.m.w32(((R.esp + 0x690) | 0) >>> 0, (R.edi >>> 0)); // 59a497: mov dword ptr [esp + 0x690], edi
        if (R.zf) { pc = 0x59a4bb; continue; } // 59a49e: je 0x59a4bb
        pc = 0x59a4a0; continue;
      case 0x59a4a0:
        R.push(0x5a8f60); // 59a4a0: push 0x5a8f60
        R.push(0x5961c0); // 59a4a5: push 0x5961c0
        R.edi = (((R.eax + 0x4) | 0)) | 0; // 59a4aa: lea edi, [eax + 4]
        R.push((R.esi >>> 0)); // 59a4ad: push esi
        R.push(0x167); // 59a4ae: push 0x167
        R.push((R.edi >>> 0)); // 59a4b3: push edi
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 59a4b4: mov dword ptr [eax], esi
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 59a4b6: call 0x9463af
        pc = 0x59a4bb; continue;
      case 0x59a4bb:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 59a4bb: xor esi, esi
        R.m.w32(((R.esp + 0x690) | 0) >>> 0, 0xffffffff); // 59a4bd: mov dword ptr [esp + 0x690], 0xffffffff
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 59a4c8: cmp edi, esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 59a4ca: mov dword ptr [ebp], edi
        if (!R.zf) { pc = 0x59a54e; continue; } // 59a4cd: jne 0x59a54e
        pc = 0x59a4cf; continue;
      case 0x59a4cf:
        R.edx = (((R.esp + 0x474) | 0)) | 0; // 59a4cf: lea edx, [esp + 0x474]
        R.eax = (((R.esp + 0x270) | 0)) | 0; // 59a4d6: lea eax, [esp + 0x270]
        R.push((R.edx >>> 0)); // 59a4dd: push edx
        R.push((R.eax >>> 0)); // 59a4de: push eax
        R.push((R.esi >>> 0)); // 59a4df: push esi
        R.push((R.esi >>> 0)); // 59a4e0: push esi
        R.push(0x9c8784); // 59a4e1: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59a4e6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a4eb: add esp, 0x14
        R.ecx = (((R.esp + 0x474) | 0)) | 0; // 59a4ee: lea ecx, [esp + 0x474]
        R.edx = (((R.esp + 0x270) | 0)) | 0; // 59a4f5: lea edx, [esp + 0x270]
        R.push(0xf1d); // 59a4fc: push 0xf1d
        R.push((R.ecx >>> 0)); // 59a501: push ecx
        R.push((R.edx >>> 0)); // 59a502: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59a503: call 0x90d130
        R.push((R.eax >>> 0)); // 59a508: push eax
        R.push(0x9870e8); // 59a509: push 0x9870e8
        R.push(0xae24d0); // 59a50e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59a513: call 0x944c9f
        R.push((R.esi >>> 0)); // 59a518: push esi
        R.push(0xae24d0); // 59a519: push 0xae24d0
        R.push(0x9870e0); // 59a51e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59a523: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59a528: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 59a52b: mov dword ptr [0xb67a34], esi
        pc = 0x59a531; continue;
      case 0x59a531:
        R.eax = ((R.ebp >>> 0)) | 0; // 59a531: mov eax, ebp
        pc = 0x59a533; continue;
      case 0x59a533:
        R.ecx = (R.m.u32(((R.esp + 0x688) | 0) >>> 0)) | 0; // 59a533: mov ecx, dword ptr [esp + 0x688]
        R.edi = (R.pop()) | 0; // 59a53a: pop edi
        R.esi = (R.pop()) | 0; // 59a53b: pop esi
        R.ebp = (R.pop()) | 0; // 59a53c: pop ebp
        R.ebx = (R.pop()) | 0; // 59a53d: pop ebx
        /* fs */ // 59a53e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 59a545: add esp, 0x684
        return R.ret(1); // 59a54b: ret 4
      case 0x59a54e:
        R.eax = (R.m.u32(((R.esp + 0x698) | 0) >>> 0)) | 0; // 59a54e: mov eax, dword ptr [esp + 0x698]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 59a555: cmp eax, esi
        if (R.zf) { pc = 0x59a565; continue; } // 59a557: je 0x59a565
        pc = 0x59a559; continue;
      case 0x59a559:
        R.push((R.eax >>> 0)); // 59a559: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 59a55a: mov ecx, ebp
        R.call(0x59b2a0, { n: 1, thisEcx: true, calleeClean: true }); // 59a55c: call 0x59b2a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a561: test eax, eax
        if (!R.zf) { pc = 0x59a531; continue; } // 59a563: jne 0x59a531
        pc = 0x59a565; continue;
      case 0x59a565:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59a565: mov eax, dword ptr [0xae235c]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a56a: mov edi, dword ptr [0xae23b4]
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59a570: mov ebp, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a573: test eax, eax
        if (R.cLE) { pc = 0x59a595; continue; } // 59a575: jle 0x59a595
        pc = 0x59a577; continue;
      case 0x59a577:
        R.push((R.edi >>> 0)); // 59a577: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 59a578: mov ecx, ebp
        R.call(0x5961d0, { n: 1, thisEcx: true, calleeClean: true }); // 59a57a: call 0x5961d0
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59a57f: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 59a584: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 59a585: add edi, 0x245
        R.ebp = (R.add((R.ebp >>> 0), 0x167, 32)) | 0; // 59a58b: add ebp, 0x167
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 59a591: cmp esi, eax
        if (R.cL) { pc = 0x59a577; continue; } // 59a593: jl 0x59a577
        pc = 0x59a595; continue;
      case 0x59a595:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59a595: mov eax, dword ptr [esp + 0x10]
        pc = 0x59a533; continue; // 59a599: jmp 0x59a533
      default: throw new Error(`f_59a370: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
