// 0x76f7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53b3d0=1, 53b4f0=1, 62ec00=1c, 62ed70=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76f7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76f7d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76f7d0:
        R.eax = (0) | 0; // 76f7d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 76f7d6: push -1
        R.push(0x95de3b); // 76f7d8: push 0x95de3b
        R.push((R.eax >>> 0)); // 76f7dd: push eax
        /* fs */ // 76f7de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 76f7e5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 76f7eb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 76f7ec: mov esi, dword ptr [esp + 0xf4]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76f7f3: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f7f6: test eax, eax
        if (R.zf) { pc = 0x76f80a; continue; } // 76f7f8: je 0x76f80a
        pc = 0x76f7fa; continue;
      case 0x76f7fa:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76f7fa: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76f800: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 76f801: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f806: test eax, eax
        if (!R.zf) { pc = 0x76f884; continue; } // 76f808: jne 0x76f884
        pc = 0x76f80a; continue;
      case 0x76f80a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76f80a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76f810: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76f811: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f816: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76f818: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76fa1a; continue; } // 76f81d: je 0x76fa1a
        pc = 0x76f823; continue;
      case 0x76f823:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76f823: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76f826: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f82c: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76f82e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76f831: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f834: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76f836: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f839: test eax, eax
        if (R.zf) { pc = 0x76fa1a; continue; } // 76f83b: je 0x76fa1a
        pc = 0x76f841; continue;
      case 0x76f841:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76f841: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76f847: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76f848: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f84d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76f84f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76f86e; continue; } // 76f854: je 0x76f86e
        pc = 0x76f856; continue;
      case 0x76f856:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76f856: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76f859: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76f85f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76f862: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f865: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f867: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76f869: lea eax, [edx + ecx*4]
        pc = 0x76f870; continue; // 76f86c: jmp 0x76f870
      case 0x76f86e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76f86e: xor eax, eax
        pc = 0x76f870; continue;
      case 0x76f870:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76f870: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76f876: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 76f877: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f87c: test eax, eax
        if (R.zf) { pc = 0x76fa1a; continue; } // 76f87e: je 0x76fa1a
        pc = 0x76f884; continue;
      case 0x76f884:
        R.push(0x0); // 76f884: push 0
        R.push(0x20); // 76f886: push 0x20
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f888: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 76f88c: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76f891: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76f893: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 76f897: push eax
        R.push(0x0); // 76f898: push 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 76f89a: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f8a5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76f8aa: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 76f8ad: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76f8b0: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 76f8b4: push edx
        R.push(0x1); // 76f8b5: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f8b7: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76f8bc: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 76f8bf: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 76f8c2: push ecx
        R.push(0x2); // 76f8c3: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f8c5: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f8c9: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 76f8ce: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76f8d1: lea ecx, [esp + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 76f8d5: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 76f8d8: push eax
        R.push(0x3); // 76f8d9: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f8db: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xfc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76f8e0: mov al, byte ptr [esp + 0xfc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76f8e7: test al, al
        if (!R.zf) { pc = 0x76f900; continue; } // 76f8e9: jne 0x76f900
        pc = 0x76f8eb; continue;
      case 0x76f8eb:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76f8eb: mov ecx, dword ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 76f8f2: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76f8f3: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76f8f8: mov edx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76f8fa: add esp, 4
        R.push((R.edx >>> 0)); // 76f8fd: push edx
        pc = 0x76f939; continue; // 76f8fe: jmp 0x76f939
      case 0x76f900:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 76f900: cmp al, 1
        if (!R.zf) { pc = 0x76f926; continue; } // 76f902: jne 0x76f926
        pc = 0x76f904; continue;
      case 0x76f904:
        R.eax = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76f904: mov eax, dword ptr [esp + 0xf8]
        R.push((R.eax >>> 0)); // 76f90b: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76f90c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76f911: mov ecx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76f913: add esp, 4
        R.push((R.ecx >>> 0)); // 76f916: push ecx
        R.push(0x4); // 76f917: push 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f919: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f91d: call 0x785790
        R.push(0x1); // 76f922: push 1
        pc = 0x76f946; continue; // 76f924: jmp 0x76f946
      case 0x76f926:
        R.edx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76f926: mov edx, dword ptr [esp + 0xf8]
        R.push((R.edx >>> 0)); // 76f92d: push edx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76f92e: call 0x53b4f0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76f933: mov eax, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76f935: add esp, 4
        R.push((R.eax >>> 0)); // 76f938: push eax
        pc = 0x76f939; continue;
      case 0x76f939:
        R.push(0x4); // 76f939: push 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f93b: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f93f: call 0x785790
        R.push(0x0); // 76f944: push 0
        pc = 0x76f946; continue;
      case 0x76f946:
        R.push(0x5); // 76f946: push 5
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f948: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f94c: call 0x785790
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76f951: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 76f957: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 76f958: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f95d: test eax, eax
        if (R.zf) { pc = 0x76f981; continue; } // 76f95f: je 0x76f981
        pc = 0x76f961; continue;
      case 0x76f961:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76f961: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 76f967: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 76f968: call 0x62ed70
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76f96d: mov cl, byte ptr [eax]
        R.push((R.ecx >>> 0)); // 76f96f: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76f970: mov ecx, dword ptr [0xb63d28]
        R.call(0x62ec00, { n: 1, thisEcx: false, calleeClean: true }); // 76f976: call 0x62ec00
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76f97b: movsx edx, al
        R.push((R.edx >>> 0)); // 76f97e: push edx
        pc = 0x76f983; continue; // 76f97f: jmp 0x76f983
      case 0x76f981:
        R.push(0x0); // 76f981: push 0
        pc = 0x76f983; continue;
      case 0x76f983:
        R.push(0x6); // 76f983: push 6
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76f985: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f989: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76f98e: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f991: test eax, eax
        if (R.zf) { pc = 0x76f9a6; continue; } // 76f993: je 0x76f9a6
        pc = 0x76f995; continue;
      case 0x76f995:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76f995: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76f99b: push eax
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 76f99c: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 76f9a0: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76f9a1: call 0x7861e0
        pc = 0x76f9a6; continue;
      case 0x76f9a6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76f9a6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76f9ac: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76f9ad: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f9b2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76f9b4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76f9d3; continue; } // 76f9b9: je 0x76f9d3
        pc = 0x76f9bb; continue;
      case 0x76f9bb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76f9bb: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76f9be: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76f9c4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76f9c7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f9ca: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f9cc: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76f9ce: lea eax, [edx + ecx*4]
        pc = 0x76f9d5; continue; // 76f9d1: jmp 0x76f9d5
      case 0x76f9d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76f9d3: xor eax, eax
        pc = 0x76f9d5; continue;
      case 0x76f9d5:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 76f9d5: cmp eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x76fa1a; continue; } // 76f9d8: je 0x76fa1a
        pc = 0x76f9da; continue;
      case 0x76f9da:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76f9da: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76f9e0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76f9e1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f9e6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76f9e8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76fa07; continue; } // 76f9ed: je 0x76fa07
        pc = 0x76f9ef; continue;
      case 0x76f9ef:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76f9ef: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76f9f2: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76f9f8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76f9fb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76f9fe: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fa00: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76fa02: lea eax, [edx + ecx*4]
        pc = 0x76fa09; continue; // 76fa05: jmp 0x76fa09
      case 0x76fa07:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76fa07: xor eax, eax
        pc = 0x76fa09; continue;
      case 0x76fa09:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76fa09: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76fa0f: push eax
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 76fa10: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 76fa14: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76fa15: call 0x7861e0
        pc = 0x76fa1a; continue;
      case 0x76fa1a:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 76fa1a: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 76fa21: pop esi
        /* fs */ // 76fa22: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 76fa29: add esp, 0xec
        return R.ret(3); // 76fa2f: ret 0xc
      default: throw new Error(`f_76f7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
