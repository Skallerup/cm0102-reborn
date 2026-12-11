// 0x519690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afeb0=3, 4b0890=2, 5c6710=1tc, 77bbe0=2tc, 785790=2tc, 786090=6c, 7861e0=2c, 786860=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_519690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x519690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x519690:
        R.push(0xffffffff); // 519690: push -1
        R.push(0x9575db); // 519692: push 0x9575db
        R.eax = (0) | 0; // 519697: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51969d: push eax
        /* fs */ // 51969e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 5196a5: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 5196ab: push ebx
        R.push((R.ebp >>> 0)); // 5196ac: push ebp
        R.push((R.esi >>> 0)); // 5196ad: push esi
        R.push((R.edi >>> 0)); // 5196ae: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5196af: mov edi, ecx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 5196b1: mov byte ptr [esp + 0x10], 0xff
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5196b6: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5196bc: mov eax, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 5196bf: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5196c0: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5196c5: test eax, eax
        if (R.zf) { pc = 0x5196d0; continue; } // 5196c7: je 0x5196d0
        pc = 0x5196c9; continue;
      case 0x5196c9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5196c9: xor eax, eax
        pc = 0x51984c; continue; // 5196cb: jmp 0x51984c
      case 0x5196d0:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5196d0: mov ecx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5196d3: mov eax, dword ptr [0xadadfc]
        R.esi = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 5196d8: mov esi, dword ptr [esp + 0x114]
        R.ebp = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 5196df: mov ebp, dword ptr [esp + 0x108]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5196e6: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5196e8: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.esp + 0x118) | 0) >>> 0)) | 0; // 5196eb: mov eax, dword ptr [esp + 0x118]
        R.push((R.eax >>> 0)); // 5196f2: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5196f3: lea eax, [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5196f7: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 5196f9: push esi
        R.push((R.eax >>> 0)); // 5196fa: push eax
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 5196fb: mov eax, dword ptr [esp + 0x11c]
        R.push((R.eax >>> 0)); // 519702: push eax
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 519703: mov eax, dword ptr [esp + 0x11c]
        R.push((R.eax >>> 0)); // 51970a: push eax
        R.push((R.ebp >>> 0)); // 51970b: push ebp
        R.callInd(R.m.u32(((R.edx + 0x44) | 0) >>> 0)); // 51970c: call dword ptr [edx + 0x44]
        R.ebx = ((R.eax >>> 0)) | 0; // 51970f: mov ebx, eax
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 519711: cmp ebx, -1
        if (!R.zf) { pc = 0x51971d; continue; } // 519714: jne 0x51971d
        pc = 0x519716; continue;
      case 0x519716:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519716: xor eax, eax
        pc = 0x51984c; continue; // 519718: jmp 0x51984c
      case 0x51971d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 51971d: test esi, esi
        if (!R.zf) { pc = 0x519728; continue; } // 51971f: jne 0x519728
        pc = 0x519721; continue;
      case 0x519721:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519721: xor eax, eax
        pc = 0x51984c; continue; // 519723: jmp 0x51984c
      case 0x519728:
        R.push(0x0); // 519728: push 0
        R.push(0x10); // 51972a: push 0x10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51972c: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 519730: call 0x77bbe0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 519735: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 519738: mov dword ptr [esp + 0x100], 0
        R.push((R.ecx >>> 0)); // 519743: push ecx
        R.push(0x0); // 519744: push 0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 519746: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51974a: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 51974f: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 519752: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 519756: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 519758: push eax
        R.push(0x1); // 519759: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51975b: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 519760: movsx ecx, byte ptr [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 519768: push ecx
        R.push(0x2); // 519769: push 2
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 51976b: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 51976f: call 0x785790
        R.push((R.esi >>> 0)); // 519774: push esi
        R.push((R.ebp >>> 0)); // 519775: push ebp
        R.call(0x4b0890, { n: 2, thisEcx: false, calleeClean: false }); // 519776: call 0x4b0890
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51977b: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51977e: add esp, 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 519781: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 519785: push edx
        R.push(0x3); // 519786: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 519788: call 0x785790
        R.push((R.ebx >>> 0)); // 51978d: push ebx
        R.push(0x4); // 51978e: push 4
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 519790: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 519794: call 0x785790
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 519799: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 51979d: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5197a1: push eax
        R.push((R.ecx >>> 0)); // 5197a2: push ecx
        R.push((R.esi >>> 0)); // 5197a3: push esi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x5); // 5197a4: mov byte ptr [esp + 0x20], 5
        R.call(0x4afeb0, { n: 3, thisEcx: false, calleeClean: false }); // 5197a9: call 0x4afeb0
        R.edx = (((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5197ae: movsx edx, word ptr [edi + 0x3c]
        R.eax = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5197b2: movsx eax, word ptr [esi + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5197b6: add esp, 0xc
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5197b9: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5197ba: cmp eax, edx
        if (!R.cL) { pc = 0x5197e0; continue; } // 5197bc: jge 0x5197e0
        pc = 0x5197be; continue;
      case 0x5197be:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5197be: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5197c1: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.edi + 0xa3) | 0) >>> 0)) | 0; // 5197c4: mov eax, dword ptr [edi + 0xa3]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 8 + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5197ca: mov ax, word ptr [eax + edx*8 + 0x6f]
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 5197cf: cmp ax, 0x8c
        if (R.zf) { pc = 0x5197e0; continue; } // 5197d3: je 0x5197e0
        pc = 0x5197d5; continue;
      case 0x5197d5:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5197d5: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5197d9: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 5197dc: push ecx
        R.push((R.edx >>> 0)); // 5197dd: push edx
        pc = 0x5197e7; continue; // 5197de: jmp 0x5197e7
      case 0x5197e0:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5197e0: mov eax, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 5197e4: push -1
        R.push((R.eax >>> 0)); // 5197e6: push eax
        pc = 0x5197e7; continue;
      case 0x5197e7:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5197e7: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5197eb: call 0x785790
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0xff, 8); // 5197f0: cmp byte ptr [esp + 0x10], 0xff
        if (R.zf) { pc = 0x519823; continue; } // 5197f5: je 0x519823
        pc = 0x5197f7; continue;
      case 0x5197f7:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 5197f7: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5197fa: test eax, eax
        if (R.zf) { pc = 0x519803; continue; } // 5197fc: je 0x519803
        pc = 0x5197fe; continue;
      case 0x5197fe:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5197fe: mov ecx, dword ptr [eax + 0x71]
        pc = 0x519805; continue; // 519801: jmp 0x519805
      case 0x519803:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 519803: xor ecx, ecx
        pc = 0x519805; continue;
      case 0x519805:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 519805: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 519809: push edx
        R.push((R.ecx >>> 0)); // 51980a: push ecx
        R.push((R.eax >>> 0)); // 51980b: push eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 51980c: mov eax, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 51980f: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 519810: lea ecx, [esp + 0x28]
        R.push((R.ebp >>> 0)); // 519814: push ebp
        R.push((R.ecx >>> 0)); // 519815: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 519816: mov ecx, dword ptr [0xb7431c]
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 51981c: call 0x786090
        pc = 0x519847; continue; // 519821: jmp 0x519847
      case 0x519823:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 519823: mov al, byte ptr [esp + 0x10c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 51982a: cmp al, 1
        if (!R.zf) { pc = 0x519867; continue; } // 51982c: jne 0x519867
        pc = 0x51982e; continue;
      case 0x51982e:
        R.sub(R.m.u16(((R.esi + 0x30) | 0) >>> 0), 0x96, 16); // 51982e: cmp word ptr [esi + 0x30], 0x96
        if (R.zf) { pc = 0x519873; continue; } // 519834: je 0x519873
        pc = 0x519836; continue;
      case 0x519836:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 519836: lea ecx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 51983a: push ebp
        R.push((R.ecx >>> 0)); // 51983b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 51983c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 519842: call 0x7861e0
        pc = 0x519847; continue;
      case 0x519847:
        R.eax = (0x1) | 0; // 519847: mov eax, 1
        pc = 0x51984c; continue;
      case 0x51984c:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 51984c: mov ecx, dword ptr [esp + 0xf8]
        R.edi = (R.pop()) | 0; // 519853: pop edi
        R.esi = (R.pop()) | 0; // 519854: pop esi
        R.ebp = (R.pop()) | 0; // 519855: pop ebp
        R.ebx = (R.pop()) | 0; // 519856: pop ebx
        /* fs */ // 519857: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 51985e: add esp, 0xf4
        return R.ret(5); // 519864: ret 0x14
      case 0x519867:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 519867: cmp al, 3
        if (!R.zf) { pc = 0x519836; continue; } // 519869: jne 0x519836
        pc = 0x51986b; continue;
      case 0x51986b:
        R.sub(R.m.u16(((R.esi + 0x30) | 0) >>> 0), 0x8c, 16); // 51986b: cmp word ptr [esi + 0x30], 0x8c
        if (!R.zf) { pc = 0x519836; continue; } // 519871: jne 0x519836
        pc = 0x519873; continue;
      case 0x519873:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 519873: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 519876: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 51987c: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 519880: push edx
        R.push((R.eax >>> 0)); // 519881: push eax
        R.call(0x786860, { n: 2, thisEcx: false, calleeClean: true }); // 519882: call 0x786860
        pc = 0x519847; continue; // 519887: jmp 0x519847
      default: throw new Error(`f_519690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
