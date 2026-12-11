// 0x76a4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 58cea0=1tc, 5e8290=9, 66f4e0=0, 68d020=0t, 76a840=317t, 7763b0=1tc, 7a30c0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76a4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76a4e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76a4e0:
        R.push(0xffffffff); // 76a4e0: push -1
        R.push(0x95dcac); // 76a4e2: push 0x95dcac
        R.eax = (0) | 0; // 76a4e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76a4ed: push eax
        /* fs */ // 76a4ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4e8, 32)) | 0; // 76a4f5: sub esp, 0x4e8
        R.push((R.ebx >>> 0)); // 76a4fb: push ebx
        R.push((R.ebp >>> 0)); // 76a4fc: push ebp
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 76a4fd: mov dword ptr [esp + 8], ecx
        R.push((R.esi >>> 0)); // 76a501: push esi
        R.ecx = (R.add((R.ecx >>> 0), 0x28, 32)) | 0; // 76a502: add ecx, 0x28
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 76a505: call 0x68d020
        R.ebp = (0x5858e8) | 0; // 76a50a: mov ebp, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x4fc) | 0) >>> 0, 0x0); // 76a510: mov dword ptr [esp + 0x4fc], 0
        pc = 0x76a51b; continue;
      case 0x76a51b:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 76a51b: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 76a51f: push eax
        R.push(0xc8); // 76a520: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 76a525: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a52b: test eax, eax
        if (R.zf) { pc = 0x76a5ac; continue; } // 76a52d: je 0x76a5ac
        pc = 0x76a52f; continue;
      case 0x76a52f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76a52f: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76a533: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76a535: test al, al
        if (R.zf) { pc = 0x76a5ac; continue; } // 76a537: je 0x76a5ac
        pc = 0x76a539; continue;
      case 0x76a539:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 76a539: lea esi, [esp + 0x14]
        pc = 0x76a53d; continue;
      case 0x76a53d:
        R.push((R.esi >>> 0)); // 76a53d: push esi
        R.callInd((R.ebp >>> 0)); // 76a53e: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 76a540: cmp eax, 5
        if (!R.zf) { pc = 0x76a59a; continue; } // 76a543: jne 0x76a59a
        pc = 0x76a545; continue;
      case 0x76a545:
        R.push(0x65); // 76a545: push 0x65
        R.push(0x78); // 76a547: push 0x78
        R.push(0x65); // 76a549: push 0x65
        R.push(0x2e); // 76a54b: push 0x2e
        R.push(0x32); // 76a54d: push 0x32
        R.push(0x30); // 76a54f: push 0x30
        R.push(0x31); // 76a551: push 0x31
        R.push(0x30); // 76a553: push 0x30
        R.push(0x6d); // 76a555: push 0x6d
        R.push(0x63); // 76a557: push 0x63
        R.push((R.esi >>> 0)); // 76a559: push esi
        R.ecx = (((R.esp + 0x308) | 0)) | 0; // 76a55a: lea ecx, [esp + 0x308]
        R.push(0x987e00); // 76a561: push 0x987e00
        R.push((R.ecx >>> 0)); // 76a566: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76a567: call 0x944c9f
        R.edx = (((R.esp + 0x414) | 0)) | 0; // 76a56c: lea edx, [esp + 0x414]
        R.push(0x0); // 76a573: push 0
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 76a575: lea eax, [esp + 0x314]
        R.push((R.edx >>> 0)); // 76a57c: push edx
        R.push((R.eax >>> 0)); // 76a57d: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 76a57e: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 76a583: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a586: test eax, eax
        if (R.zf) { pc = 0x76a5f2; continue; } // 76a588: je 0x76a5f2
        pc = 0x76a58a; continue;
      case 0x76a58a:
        R.ecx = (((R.esp + 0x3e0) | 0)) | 0; // 76a58a: lea ecx, [esp + 0x3e0]
        R.push((R.ecx >>> 0)); // 76a591: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 76a592: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a597: add esp, 4
        pc = 0x76a59a; continue;
      case 0x76a59a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 76a59a: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76a59d: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76a5a0: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 76a5a4: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76a5a8: test al, al
        if (!R.zf) { pc = 0x76a53d; continue; } // 76a5aa: jne 0x76a53d
        pc = 0x76a5ac; continue;
      case 0x76a5ac:
        R.eax = (((R.esp + 0x1dc) | 0)) | 0; // 76a5ac: lea eax, [esp + 0x1dc]
        R.push(0x987df4); // 76a5b3: push 0x987df4
        R.push((R.eax >>> 0)); // 76a5b8: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 76a5b9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76a5be: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 76a5c1: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 76a5c8: push 0x987dc4
        R.push((R.ecx >>> 0)); // 76a5cd: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 76a5ce: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 76a5d3: lea edx, [esp + 0xe4]
        R.push(0x1); // 76a5da: push 1
        R.eax = (((R.esp + 0x1e8) | 0)) | 0; // 76a5dc: lea eax, [esp + 0x1e8]
        R.push((R.edx >>> 0)); // 76a5e3: push edx
        R.push((R.eax >>> 0)); // 76a5e4: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 76a5e5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76a5ea: add esp, 0x14
        pc = 0x76a51b; continue; // 76a5ed: jmp 0x76a51b
      case 0x76a5f2:
        R.esi = (R.m.u32(((R.esp + 0x504) | 0) >>> 0)) | 0; // 76a5f2: mov esi, dword ptr [esp + 0x504]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76a5f9: test esi, esi
        if (!R.zf) { pc = 0x76a608; continue; } // 76a5fb: jne 0x76a608
        pc = 0x76a5fd; continue;
      case 0x76a5fd:
        R.push((R.esi >>> 0)); // 76a5fd: push esi
        R.push(0x4); // 76a5fe: push 4
        R.call(0x7a30c0, { n: 2, thisEcx: false, calleeClean: false }); // 76a600: call 0x7a30c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76a605: add esp, 8
        pc = 0x76a608; continue;
      case 0x76a608:
        R.push(0xd); // 76a608: push 0xd
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 76a60a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a60f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76a612: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a616: test eax, eax
        R.m.w8(((R.esp + 0x4fc) | 0) >>> 0, 0x1); // 76a618: mov byte ptr [esp + 0x4fc], 1
        if (R.zf) { pc = 0x76a62c; continue; } // 76a620: je 0x76a62c
        pc = 0x76a622; continue;
      case 0x76a622:
        R.push((R.esi >>> 0)); // 76a622: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 76a623: mov ecx, eax
        R.call(0x58cea0, { n: 1, thisEcx: true, calleeClean: true }); // 76a625: call 0x58cea0
        pc = 0x76a62e; continue; // 76a62a: jmp 0x76a62e
      case 0x76a62c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76a62c: xor eax, eax
        pc = 0x76a62e; continue;
      case 0x76a62e:
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 76a62e: mov ebx, dword ptr [esp + 0xc]
        R.push(0x6); // 76a632: push 6
        R.m.w8(((R.esp + 0x500) | 0) >>> 0, 0x0); // 76a634: mov byte ptr [esp + 0x500], 0
        R.m.w32(((R.ebx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 76a63c: mov dword ptr [ebx + 0x1c], eax
        R.m.w32(((R.ebx) | 0) >>> 0, 0x0); // 76a63f: mov dword ptr [ebx], 0
        R.m.w32(((R.ebx + 0x24) | 0) >>> 0, 0x0); // 76a645: mov dword ptr [ebx + 0x24], 0
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a64c: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 76a652: mov eax, dword ptr [0xae235c]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 76a657: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 76a65a: sub eax, edx
        R.push((R.eax >>> 0)); // 76a65c: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 76a65d: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76a662: add esp, 8
        R.m.w32(((R.ebx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 76a665: mov dword ptr [ebx + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a668: test eax, eax
        if (!R.zf) { pc = 0x76a6d3; continue; } // 76a66a: jne 0x76a6d3
        pc = 0x76a66c; continue;
      case 0x76a66c:
        R.ecx = (((R.esp + 0x1dc) | 0)) | 0; // 76a66c: lea ecx, [esp + 0x1dc]
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 76a673: lea edx, [esp + 0xdc]
        R.push((R.ecx >>> 0)); // 76a67a: push ecx
        R.push((R.edx >>> 0)); // 76a67b: push edx
        R.push((R.eax >>> 0)); // 76a67c: push eax
        R.push((R.eax >>> 0)); // 76a67d: push eax
        R.push(0xa5b2a4); // 76a67e: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76a683: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76a688: add esp, 0x14
        R.eax = (((R.esp + 0x1dc) | 0)) | 0; // 76a68b: lea eax, [esp + 0x1dc]
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 76a692: lea ecx, [esp + 0xdc]
        R.push(0x2163); // 76a699: push 0x2163
        R.push((R.eax >>> 0)); // 76a69e: push eax
        R.push((R.ecx >>> 0)); // 76a69f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76a6a0: call 0x90d130
        R.push((R.eax >>> 0)); // 76a6a5: push eax
        R.push(0x9870e8); // 76a6a6: push 0x9870e8
        R.push(0xae24d0); // 76a6ab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76a6b0: call 0x944c9f
        R.push(0x0); // 76a6b5: push 0
        R.push(0xae24d0); // 76a6b7: push 0xae24d0
        R.push(0x9870e0); // 76a6bc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76a6c1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76a6c6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 76a6c9: mov dword ptr [0xb67a34], 0
        pc = 0x76a6d3; continue;
      case 0x76a6d3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76a6d3: test esi, esi
        if (R.zf) { pc = 0x76a6e3; continue; } // 76a6d5: je 0x76a6e3
        pc = 0x76a6d7; continue;
      case 0x76a6d7:
        R.push((R.esi >>> 0)); // 76a6d7: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 76a6d8: mov ecx, ebx
        R.call(0x7763b0, { n: 1, thisEcx: true, calleeClean: true }); // 76a6da: call 0x7763b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a6df: test eax, eax
        if (!R.zf) { pc = 0x76a6ea; continue; } // 76a6e1: jne 0x76a6ea
        pc = 0x76a6e3; continue;
      case 0x76a6e3:
        R.ecx = ((R.ebx >>> 0)) | 0; // 76a6e3: mov ecx, ebx
        R.call(0x76a840, { n: 317, thisEcx: true, calleeClean: false }); // 76a6e5: call 0x76a840
        pc = 0x76a6ea; continue;
      case 0x76a6ea:
        R.ecx = (R.m.u32(((R.esp + 0x4f4) | 0) >>> 0)) | 0; // 76a6ea: mov ecx, dword ptr [esp + 0x4f4]
        R.esi = (R.pop()) | 0; // 76a6f1: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 76a6f2: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 76a6f4: pop ebp
        R.ebx = (R.pop()) | 0; // 76a6f5: pop ebx
        /* fs */ // 76a6f6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4f4, 32)) | 0; // 76a6fd: add esp, 0x4f4
        return R.ret(1); // 76a703: ret 4
      default: throw new Error(`f_76a4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
