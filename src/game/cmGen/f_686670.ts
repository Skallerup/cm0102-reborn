// 0x686670 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 77bbe0=2tc, 785790=2tc, 786090=6c, 7861e0=2c, 7862d0=2tc, 7863f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_686670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x686670;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x686670:
        R.push(0xffffffff); // 686670: push -1
        R.push(0x95ca8b); // 686672: push 0x95ca8b
        R.eax = (0) | 0; // 686677: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68667d: push eax
        /* fs */ // 68667e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 686685: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 68668b: push ebx
        R.push((R.ebp >>> 0)); // 68668c: push ebp
        R.push((R.esi >>> 0)); // 68668d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68668e: mov esi, ecx
        R.push((R.edi >>> 0)); // 686690: push edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 686691: mov byte ptr [esp + 0x10], 0xff
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 686696: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686699: mov ax, word ptr [esi + 0x3a]
        R.push((R.ecx >>> 0)); // 68669d: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 68669e: mov ecx, dword ptr [0xae2c74]
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6866a4: mov word ptr [esp + 0x18], ax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6866a9: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6866ae: test eax, eax
        if (R.zf) { pc = 0x6866b9; continue; } // 6866b0: je 0x6866b9
        pc = 0x6866b2; continue;
      case 0x6866b2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6866b2: xor eax, eax
        pc = 0x686917; continue; // 6866b4: jmp 0x686917
      case 0x6866b9:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6866b9: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6866bc: mov ecx, dword ptr [0xadadfc]
        R.ebx = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 6866c2: mov ebx, dword ptr [esp + 0x10c]
        R.ebp = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 6866c9: mov ebp, dword ptr [esp + 0x108]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6866d0: mov eax, dword ptr [edx]
        R.push(0x0); // 6866d2: push 0
        R.push(0x0); // 6866d4: push 0
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6866d6: mov ecx, dword ptr [ecx + eax*4]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6866d9: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6866dd: push eax
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 6866de: mov eax, dword ptr [esp + 0x11c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6866e5: mov edx, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 6866e7: push eax
        R.push((R.ebx >>> 0)); // 6866e8: push ebx
        R.push((R.ebp >>> 0)); // 6866e9: push ebp
        R.callInd(R.m.u32(((R.edx + 0x44) | 0) >>> 0)); // 6866ea: call dword ptr [edx + 0x44]
        R.edi = ((R.eax >>> 0)) | 0; // 6866ed: mov edi, eax
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 6866ef: cmp edi, -1
        if (!R.zf) { pc = 0x6866fb; continue; } // 6866f2: jne 0x6866fb
        pc = 0x6866f4; continue;
      case 0x6866f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6866f4: xor eax, eax
        pc = 0x686917; continue; // 6866f6: jmp 0x686917
      case 0x6866fb:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 6866fb: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x68671e; continue; } // 6866ff: jne 0x68671e
        pc = 0x686701; continue;
      case 0x686701:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686701: mov al, byte ptr [esp + 0x110]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 686708: cmp al, 0xff
        if (R.zf) { pc = 0x68671e; continue; } // 68670a: je 0x68671e
        pc = 0x68670c; continue;
      case 0x68670c:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 68670c: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68670f: movsx ecx, al
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 686712: mov eax, dword ptr [edx + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686715: mov cx, word ptr [eax + 0x3a]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 686719: mov word ptr [esp + 0x14], cx
        pc = 0x68671e; continue;
      case 0x68671e:
        R.push(0x0); // 68671e: push 0
        R.push(0xc); // 686720: push 0xc
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 686722: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 686726: call 0x77bbe0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 68672b: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68672e: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 686732: push edx
        R.push(0x0); // 686733: push 0
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, 0x0); // 686735: mov dword ptr [esp + 0x108], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686740: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 686745: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 686748: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 68674a: push ecx
        R.push(0x1); // 68674b: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 68674d: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686751: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 686756: movsx edx, byte ptr [esp + 0x110]
        R.push((R.edx >>> 0)); // 68675e: push edx
        R.push(0x2); // 68675f: push 2
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 686761: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686765: call 0x785790
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68676a: movsx eax, bl
        R.push((R.eax >>> 0)); // 68676d: push eax
        R.push(0x3); // 68676e: push 3
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 686770: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686774: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 686779: movsx ecx, word ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 68677e: push ecx
        R.push(0x4); // 68677f: push 4
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 686781: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686785: call 0x785790
        R.push((R.edi >>> 0)); // 68678a: push edi
        R.push(0x5); // 68678b: push 5
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 68678d: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 686791: call 0x785790
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0xff, 8); // 686796: cmp byte ptr [esp + 0x10], 0xff
        if (R.zf) { pc = 0x6867cc; continue; } // 68679b: je 0x6867cc
        pc = 0x68679d; continue;
      case 0x68679d:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 68679d: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6867a0: test eax, eax
        if (R.zf) { pc = 0x6867a9; continue; } // 6867a2: je 0x6867a9
        pc = 0x6867a4; continue;
      case 0x6867a4:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 6867a4: mov ecx, dword ptr [eax + 0x71]
        pc = 0x6867ab; continue; // 6867a7: jmp 0x6867ab
      case 0x6867a9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6867a9: xor ecx, ecx
        pc = 0x6867ab; continue;
      case 0x6867ab:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6867ab: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 6867af: push edx
        R.push((R.ecx >>> 0)); // 6867b0: push ecx
        R.push((R.eax >>> 0)); // 6867b1: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6867b2: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 6867b5: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6867b6: lea ecx, [esp + 0x28]
        R.push((R.ebp >>> 0)); // 6867ba: push ebp
        R.push((R.ecx >>> 0)); // 6867bb: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6867bc: mov ecx, dword ptr [0xb7431c]
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 6867c2: call 0x786090
        pc = 0x686912; continue; // 6867c7: jmp 0x686912
      case 0x6867cc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6867cc: cmp bl, 5
        if (!R.zf) { pc = 0x6867f9; continue; } // 6867cf: jne 0x6867f9
        pc = 0x6867d1; continue;
      case 0x6867d1:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6867d1: mov eax, dword ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6867d4: mov edx, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6867d7: cmp eax, -1
        if (!R.zf) { pc = 0x68688c; continue; } // 6867da: jne 0x68688c
        pc = 0x6867e0; continue;
      case 0x6867e0:
        R.eax = (R.m.u32(((R.edx + 0x5d) | 0) >>> 0)) | 0; // 6867e0: mov eax, dword ptr [edx + 0x5d]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6867e3: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6867e7: push eax
        R.push((R.ecx >>> 0)); // 6867e8: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6867e9: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 6867ef: call 0x7863f0
        pc = 0x686912; continue; // 6867f4: jmp 0x686912
      case 0x6867f9:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6867f9: test bl, bl
        if (!R.zf) { pc = 0x686854; continue; } // 6867fb: jne 0x686854
        pc = 0x6867fd; continue;
      case 0x6867fd:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6867fd: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 686800: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 686804: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 686805: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 68680b: push edx
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 68680c: call 0x7862d0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 686811: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 686814: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68681a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 68681c: mov eax, dword ptr [edx + ecx*4]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 68681f: mov eax, dword ptr [eax + 0x1c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 686822: cmp eax, -1
        if (R.zf) { pc = 0x686912; continue; } // 686825: je 0x686912
        pc = 0x68682b; continue;
      case 0x68682b:
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 68682b: mov esi, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 686831: lea ecx, [eax + eax*2]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 686834: lea edx, [esp + 0x18]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 686838: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 68683b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68683e: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 686840: add ecx, esi
        R.push((R.ecx >>> 0)); // 686842: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 686843: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 686849: push edx
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 68684a: call 0x7862d0
        pc = 0x686912; continue; // 68684f: jmp 0x686912
      case 0x686854:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 686854: cmp bl, 7
        if (R.zf) { pc = 0x686901; continue; } // 686857: je 0x686901
        pc = 0x68685d; continue;
      case 0x68685d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 68685d: cmp bl, 6
        if (R.zf) { pc = 0x686901; continue; } // 686860: je 0x686901
        pc = 0x686866; continue;
      case 0x686866:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 686866: cmp bl, 1
        if (!R.zf) { pc = 0x686884; continue; } // 686869: jne 0x686884
        pc = 0x68686b; continue;
      case 0x68686b:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68686b: mov eax, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68686e: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 686872: push eax
        R.push((R.ecx >>> 0)); // 686873: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 686874: mov ecx, dword ptr [0xb7431c]
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 68687a: call 0x7862d0
        pc = 0x686912; continue; // 68687f: jmp 0x686912
      case 0x686884:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 686884: cmp bl, 2
        if (!R.zf) { pc = 0x68689f; continue; } // 686887: jne 0x68689f
        pc = 0x686889; continue;
      case 0x686889:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 686889: mov edx, dword ptr [esi + 4]
        pc = 0x68688c; continue;
      case 0x68688c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 68688c: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 686892: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 686896: push edx
        R.push((R.eax >>> 0)); // 686897: push eax
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 686898: call 0x7862d0
        pc = 0x686912; continue; // 68689d: jmp 0x686912
      case 0x68689f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 68689f: cmp bl, 3
        if (!R.zf) { pc = 0x6868f4; continue; } // 6868a2: jne 0x6868f4
        pc = 0x6868a4; continue;
      case 0x6868a4:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6868a4: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6868a7: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6868ab: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6868ac: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 6868b2: push edx
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 6868b3: call 0x7862d0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6868b8: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6868bb: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6868c1: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6868c3: mov eax, dword ptr [edx + ecx*4]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6868c6: mov eax, dword ptr [eax + 0x20]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6868c9: cmp eax, -1
        if (R.zf) { pc = 0x686912; continue; } // 6868cc: je 0x686912
        pc = 0x6868ce; continue;
      case 0x6868ce:
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6868ce: mov esi, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6868d4: lea ecx, [eax + eax*2]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6868d7: lea edx, [esp + 0x18]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6868db: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6868de: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6868e1: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6868e3: add ecx, esi
        R.push((R.ecx >>> 0)); // 6868e5: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6868e6: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 6868ec: push edx
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 6868ed: call 0x7862d0
        pc = 0x686912; continue; // 6868f2: jmp 0x686912
      case 0x6868f4:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfe, 8); // 6868f4: cmp bl, 0xfe
        if (!R.zf) { pc = 0x686912; continue; } // 6868f7: jne 0x686912
        pc = 0x6868f9; continue;
      case 0x6868f9:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6868f9: lea eax, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 6868fd: push ebp
        R.push((R.eax >>> 0)); // 6868fe: push eax
        pc = 0x686907; continue; // 6868ff: jmp 0x686907
      case 0x686901:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 686901: lea ecx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 686905: push ebp
        R.push((R.ecx >>> 0)); // 686906: push ecx
        pc = 0x686907; continue;
      case 0x686907:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 686907: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 68690d: call 0x7861e0
        pc = 0x686912; continue;
      case 0x686912:
        R.eax = (0x1) | 0; // 686912: mov eax, 1
        pc = 0x686917; continue;
      case 0x686917:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 686917: mov ecx, dword ptr [esp + 0xf8]
        R.edi = (R.pop()) | 0; // 68691e: pop edi
        R.esi = (R.pop()) | 0; // 68691f: pop esi
        R.ebp = (R.pop()) | 0; // 686920: pop ebp
        R.ebx = (R.pop()) | 0; // 686921: pop ebx
        /* fs */ // 686922: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 686929: add esp, 0xf4
        return R.ret(5); // 68692f: ret 0x14
      default: throw new Error(`f_686670: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
