// 0x62a680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 58e280=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 62ab00=1tc, 62cf70=0t, 66f4e0=0, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62a680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62a680;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62a680:
        R.eax = (0) | 0; // 62a680: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 62a686: push -1
        R.push(0x95b06e); // 62a688: push 0x95b06e
        R.push((R.eax >>> 0)); // 62a68d: push eax
        /* fs */ // 62a68e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x674, 32)) | 0; // 62a695: sub esp, 0x674
        R.push((R.ebx >>> 0)); // 62a69b: push ebx
        R.push((R.ebp >>> 0)); // 62a69c: push ebp
        R.push((R.esi >>> 0)); // 62a69d: push esi
        R.push((R.edi >>> 0)); // 62a69e: push edi
        R.edi = (0x5858e8) | 0; // 62a69f: mov edi, dword ptr [0x967100]
        R.ebp = ((R.ecx >>> 0)) | 0; // 62a6a5: mov ebp, ecx
        pc = 0x62a6a7; continue;
      case 0x62a6a7:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 62a6a7: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 62a6ab: push eax
        R.push(0xc8); // 62a6ac: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 62a6b1: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a6b7: test eax, eax
        if (R.zf) { pc = 0x62a739; continue; } // 62a6b9: je 0x62a739
        pc = 0x62a6bb; continue;
      case 0x62a6bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62a6bb: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62a6bf: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62a6c1: test al, al
        if (R.zf) { pc = 0x62a739; continue; } // 62a6c3: je 0x62a739
        pc = 0x62a6c5; continue;
      case 0x62a6c5:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 62a6c5: lea esi, [esp + 0x14]
        pc = 0x62a6c9; continue;
      case 0x62a6c9:
        R.push((R.esi >>> 0)); // 62a6c9: push esi
        R.callInd((R.edi >>> 0)); // 62a6ca: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 62a6cc: cmp eax, 5
        if (!R.zf) { pc = 0x62a727; continue; } // 62a6cf: jne 0x62a727
        pc = 0x62a6d1; continue;
      case 0x62a6d1:
        R.push(0x65); // 62a6d1: push 0x65
        R.push(0x78); // 62a6d3: push 0x78
        R.push(0x65); // 62a6d5: push 0x65
        R.push(0x2e); // 62a6d7: push 0x2e
        R.push(0x32); // 62a6d9: push 0x32
        R.push(0x30); // 62a6db: push 0x30
        R.push(0x31); // 62a6dd: push 0x31
        R.push(0x30); // 62a6df: push 0x30
        R.push(0x6d); // 62a6e1: push 0x6d
        R.push(0x63); // 62a6e3: push 0x63
        R.push((R.esi >>> 0)); // 62a6e5: push esi
        R.ecx = (((R.esp + 0x398) | 0)) | 0; // 62a6e6: lea ecx, [esp + 0x398]
        R.push(0x987e00); // 62a6ed: push 0x987e00
        R.push((R.ecx >>> 0)); // 62a6f2: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62a6f3: call 0x944c9f
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62a6f8: xor esi, esi
        R.edx = (((R.esp + 0x5a4) | 0)) | 0; // 62a6fa: lea edx, [esp + 0x5a4]
        R.push((R.esi >>> 0)); // 62a701: push esi
        R.eax = (((R.esp + 0x3a4) | 0)) | 0; // 62a702: lea eax, [esp + 0x3a4]
        R.push((R.edx >>> 0)); // 62a709: push edx
        R.push((R.eax >>> 0)); // 62a70a: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 62a70b: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 62a710: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a713: test eax, eax
        if (R.zf) { pc = 0x62a77f; continue; } // 62a715: je 0x62a77f
        pc = 0x62a717; continue;
      case 0x62a717:
        R.ecx = (((R.esp + 0x570) | 0)) | 0; // 62a717: lea ecx, [esp + 0x570]
        R.push((R.ecx >>> 0)); // 62a71e: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 62a71f: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a724: add esp, 4
        pc = 0x62a727; continue;
      case 0x62a727:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 62a727: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62a72a: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62a72d: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 62a731: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62a735: test al, al
        if (!R.zf) { pc = 0x62a6c9; continue; } // 62a737: jne 0x62a6c9
        pc = 0x62a739; continue;
      case 0x62a739:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 62a739: lea eax, [esp + 0xdc]
        R.push(0x987df4); // 62a740: push 0x987df4
        R.push((R.eax >>> 0)); // 62a745: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 62a746: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62a74b: add esp, 8
        R.ecx = (((R.esp + 0x1a4) | 0)) | 0; // 62a74e: lea ecx, [esp + 0x1a4]
        R.push(0x987dc4); // 62a755: push 0x987dc4
        R.push((R.ecx >>> 0)); // 62a75a: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 62a75b: call 0x66f4e0
        R.edx = (((R.esp + 0x1ac) | 0)) | 0; // 62a760: lea edx, [esp + 0x1ac]
        R.push(0x1); // 62a767: push 1
        R.eax = (((R.esp + 0xe8) | 0)) | 0; // 62a769: lea eax, [esp + 0xe8]
        R.push((R.edx >>> 0)); // 62a770: push edx
        R.push((R.eax >>> 0)); // 62a771: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 62a772: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62a777: add esp, 0x14
        pc = 0x62a6a7; continue; // 62a77a: jmp 0x62a6a7
      case 0x62a77f:
        R.push(0x8); // 62a77f: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 62a781: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 62a786: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a788: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 62a78b: mov dword ptr [esp + 0x10], edi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 62a78f: cmp edi, esi
        R.m.w32(((R.esp + 0x68c) | 0) >>> 0, (R.esi >>> 0)); // 62a791: mov dword ptr [esp + 0x68c], esi
        if (R.zf) { pc = 0x62a7b8; continue; } // 62a798: je 0x62a7b8
        pc = 0x62a79a; continue;
      case 0x62a79a:
        R.push(0x2c); // 62a79a: push 0x2c
        R.push(0x9e7f54); // 62a79c: push 0x9e7f54
        R.push(0x987da0); // 62a7a1: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 62a7a6: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62a7ab: add esp, 8
        R.ecx = ((R.edi >>> 0)) | 0; // 62a7ae: mov ecx, edi
        R.push((R.eax >>> 0)); // 62a7b0: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 62a7b1: call 0x58e280
        pc = 0x62a7ba; continue; // 62a7b6: jmp 0x62a7ba
      case 0x62a7b8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62a7b8: xor eax, eax
        pc = 0x62a7ba; continue;
      case 0x62a7ba:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 62a7ba: cmp eax, esi
        R.m.w32(((R.esp + 0x68c) | 0) >>> 0, 0xffffffff); // 62a7bc: mov dword ptr [esp + 0x68c], 0xffffffff
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 62a7c7: mov dword ptr [ebp + 0xc], eax
        if (!R.zf) { pc = 0x62a83f; continue; } // 62a7ca: jne 0x62a83f
        pc = 0x62a7cc; continue;
      case 0x62a7cc:
        R.ecx = (((R.esp + 0x470) | 0)) | 0; // 62a7cc: lea ecx, [esp + 0x470]
        R.edx = (((R.esp + 0x26c) | 0)) | 0; // 62a7d3: lea edx, [esp + 0x26c]
        R.push((R.ecx >>> 0)); // 62a7da: push ecx
        R.push((R.edx >>> 0)); // 62a7db: push edx
        R.push((R.esi >>> 0)); // 62a7dc: push esi
        R.push((R.esi >>> 0)); // 62a7dd: push esi
        R.push(0x9e7f28); // 62a7de: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62a7e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62a7e8: add esp, 0x14
        R.eax = (((R.esp + 0x470) | 0)) | 0; // 62a7eb: lea eax, [esp + 0x470]
        R.ecx = (((R.esp + 0x26c) | 0)) | 0; // 62a7f2: lea ecx, [esp + 0x26c]
        R.push(0xb4); // 62a7f9: push 0xb4
        R.push((R.eax >>> 0)); // 62a7fe: push eax
        R.push((R.ecx >>> 0)); // 62a7ff: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62a800: call 0x90d130
        R.push((R.eax >>> 0)); // 62a805: push eax
        R.push(0x9870e8); // 62a806: push 0x9870e8
        R.push(0xae24d0); // 62a80b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62a810: call 0x944c9f
        R.push((R.esi >>> 0)); // 62a815: push esi
        R.push(0xae24d0); // 62a816: push 0xae24d0
        R.push(0x9870e0); // 62a81b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62a820: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62a825: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 62a828: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 62a82e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 62a833: call 0x5a8f60
        R.push(0xffffffff); // 62a838: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 62a83a: call 0x945934
        pc = 0x62a83f; continue;
      case 0x62a83f:
        R.eax = (R.m.u32(((R.esp + 0x694) | 0) >>> 0)) | 0; // 62a83f: mov eax, dword ptr [esp + 0x694]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 62a846: mov dword ptr [ebp + 4], esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 62a849: cmp eax, esi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 62a84b: mov dword ptr [ebp + 8], esi
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 62a84e: mov dword ptr [ebp + 0x10], esi
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 62a851: mov dword ptr [ebp + 0x14], esi
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62a854: mov dword ptr [ebp + 0x18], esi
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 62a857: mov dword ptr [ebp + 0x1c], esi
        R.m.w32(((R.ebp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 62a85a: mov dword ptr [ebp + 0x20], esi
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 62a85d: mov dword ptr [ebp + 0x24], esi
        R.m.w32(((R.ebp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 62a860: mov dword ptr [ebp + 0x28], esi
        if (R.zf) { pc = 0x62a871; continue; } // 62a863: je 0x62a871
        pc = 0x62a865; continue;
      case 0x62a865:
        R.push((R.eax >>> 0)); // 62a865: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 62a866: mov ecx, ebp
        R.call(0x62ab00, { n: 1, thisEcx: true, calleeClean: true }); // 62a868: call 0x62ab00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a86d: test eax, eax
        if (!R.zf) { pc = 0x62a878; continue; } // 62a86f: jne 0x62a878
        pc = 0x62a871; continue;
      case 0x62a871:
        R.ecx = ((R.ebp >>> 0)) | 0; // 62a871: mov ecx, ebp
        R.call(0x62cf70, { n: 0, thisEcx: true, calleeClean: false }); // 62a873: call 0x62cf70
        pc = 0x62a878; continue;
      case 0x62a878:
        R.ecx = (R.m.u32(((R.esp + 0x684) | 0) >>> 0)) | 0; // 62a878: mov ecx, dword ptr [esp + 0x684]
        R.edi = (R.pop()) | 0; // 62a87f: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 62a880: mov eax, ebp
        R.esi = (R.pop()) | 0; // 62a882: pop esi
        R.ebp = (R.pop()) | 0; // 62a883: pop ebp
        R.ebx = (R.pop()) | 0; // 62a884: pop ebx
        /* fs */ // 62a885: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x680, 32)) | 0; // 62a88c: add esp, 0x680
        return R.ret(1); // 62a892: ret 4
      default: throw new Error(`f_62a680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
