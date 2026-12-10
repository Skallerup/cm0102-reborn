// 0x8dbef0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 546ab0=2, 5b7d20=1, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 786780=1tc, 7875e0=1c, 8d1130=4tc, 8e7a70=4tc, 8e7ef0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8dbef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8dbef0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8dbef0:
        R.push(0xffffffff); // 8dbef0: push -1
        R.push(0x96455b); // 8dbef2: push 0x96455b
        R.eax = (0) | 0; // 8dbef7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8dbefd: push eax
        /* fs */ // 8dbefe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x168, 32)) | 0; // 8dbf05: sub esp, 0x168
        R.push((R.ebp >>> 0)); // 8dbf0b: push ebp
        R.push((R.esi >>> 0)); // 8dbf0c: push esi
        R.push((R.edi >>> 0)); // 8dbf0d: push edi
        R.edi = (R.m.u32(((R.esp + 0x184) | 0) >>> 0)) | 0; // 8dbf0e: mov edi, dword ptr [esp + 0x184]
        R.push(0x1e); // 8dbf15: push 0x1e
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 8dbf17: mov byte ptr [esp + 0x12], 0
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8dbf1c: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dbf1f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8dbf22: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dbf25: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8dbf2b: lea eax, [eax + eax*4]
        R.ebp = (((R.edx + R.eax * 2) | 0)) | 0; // 8dbf2e: lea ebp, [edx + eax*2]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 8dbf31: lea eax, [esp + 0x100]
        R.push((R.eax >>> 0)); // 8dbf38: push eax
        R.push(0x5f); // 8dbf39: push 0x5f
        R.push((R.edi >>> 0)); // 8dbf3b: push edi
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8dbf3c: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8dbf41: test al, al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8dbf43: mov byte ptr [esp + 0xf], al
        if (R.zf) { pc = 0x8dc356; continue; } // 8dbf47: je 0x8dc356
        pc = 0x8dbf4d; continue;
      case 0x8dbf4d:
        R.push(0x0); // 8dbf4d: push 0
        R.push(0xfa8); // 8dbf4f: push 0xfa8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dbf54: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8dbf58: call 0x77bbe0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8dbf5d: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x17c) | 0) >>> 0, 0x0); // 8dbf60: mov dword ptr [esp + 0x17c], 0
        R.push((R.ecx >>> 0)); // 8dbf6b: push ecx
        R.push(0x0); // 8dbf6c: push 0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dbf6e: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dbf72: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8dbf77: mov edx, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8dbf7a: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8dbf7e: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8dbf81: push eax
        R.push(0x1); // 8dbf82: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dbf84: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8dbf89: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dbf8c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8dbf8f: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8dbf93: push edx
        R.push(0x2); // 8dbf94: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dbf96: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8dbf9b: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8dbf9e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8dbfa1: push ecx
        R.push(0x3); // 8dbfa2: push 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dbfa4: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dbfa8: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8dbfad: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8dbfb0: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8dbfb4: push edx
        R.push(0x4); // 8dbfb5: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dbfb7: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dbfbc: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8dbfc2: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dbfc3: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dbfc8: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dbfca: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dc037; continue; } // 8dbfcf: je 0x8dc037
        pc = 0x8dbfd1; continue;
      case 0x8dbfd1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dbfd1: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dbfd4: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8dbfd7: cmp cl, 5
        if (R.zf) { pc = 0x8dc037; continue; } // 8dbfda: je 0x8dc037
        pc = 0x8dbfdc; continue;
      case 0x8dbfdc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dbfdc: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dbfdf: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dbfe5: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dbfe7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dbfea: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dbfed: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dbfef: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dbff2: test eax, eax
        if (R.zf) { pc = 0x8dc037; continue; } // 8dbff4: je 0x8dc037
        pc = 0x8dbff6; continue;
      case 0x8dbff6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dbff6: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8dbffc: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dbffd: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc002: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dc004: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dc031; continue; } // 8dc009: je 0x8dc031
        pc = 0x8dc00b; continue;
      case 0x8dc00b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc00b: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dc00e: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8dc011: cmp dl, 5
        if (R.zf) { pc = 0x8dc031; continue; } // 8dc014: je 0x8dc031
        pc = 0x8dc016; continue;
      case 0x8dc016:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dc016: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dc019: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dc01f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dc022: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc025: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc027: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dc029: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8dc02c: mov eax, dword ptr [edx + ecx*4]
        pc = 0x8dc03a; continue; // 8dc02f: jmp 0x8dc03a
      case 0x8dc031:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dc031: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dc033: mov eax, dword ptr [eax]
        pc = 0x8dc03a; continue; // 8dc035: jmp 0x8dc03a
      case 0x8dc037:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8dc037: or eax, 0xffffffff
        pc = 0x8dc03a; continue;
      case 0x8dc03a:
        R.push((R.eax >>> 0)); // 8dc03a: push eax
        R.push(0x5); // 8dc03b: push 5
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc03d: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc041: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8dc046: mov eax, dword ptr [edi + 0x1b]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8dc049: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8dc04d: push eax
        R.push(0x6); // 8dc04e: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc050: call 0x785790
        R.push(0x0); // 8dc055: push 0
        R.push(0x7); // 8dc057: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc059: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc05d: call 0x785790
        R.push(0x1); // 8dc062: push 1
        R.push(0x0); // 8dc064: push 0
        R.push(0x1); // 8dc066: push 1
        R.push(0x1); // 8dc068: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 8dc06a: mov ecx, edi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8dc06c: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8dc071: push eax
        R.push(0x8); // 8dc072: push 8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc074: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc078: call 0x785790
        R.ecx = (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8dc07d: movsx ecx, byte ptr [edi + 0x2f]
        R.push((R.ecx >>> 0)); // 8dc081: push ecx
        R.push(0x9); // 8dc082: push 9
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc084: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc088: call 0x785790
        R.edx = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8dc08d: movsx edx, byte ptr [edi + 0x11]
        R.push((R.edx >>> 0)); // 8dc091: push edx
        R.push(0xc); // 8dc092: push 0xc
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc094: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc098: call 0x785790
        R.ecx = ((R.edi >>> 0)) | 0; // 8dc09d: mov ecx, edi
        R.call(0x8e7ef0, { n: 0, thisEcx: true, calleeClean: false }); // 8dc09f: call 0x8e7ef0
        R.push((R.eax >>> 0)); // 8dc0a4: push eax
        R.push(0xd); // 8dc0a5: push 0xd
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc0a7: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc0ab: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc0b0: mov al, byte ptr [edi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8dc0b3: test al, al
        if (R.zf) { pc = 0x8dc181; continue; } // 8dc0b5: je 0x8dc181
        pc = 0x8dc0bb; continue;
      case 0x8dc0bb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dc0bb: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8dc0c1: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dc0c2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc0c7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dc0c9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dc181; continue; } // 8dc0ce: je 0x8dc181
        pc = 0x8dc0d4; continue;
      case 0x8dc0d4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc0d4: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dc0d7: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8dc0da: cmp cl, 5
        if (R.zf) { pc = 0x8dc181; continue; } // 8dc0dd: je 0x8dc181
        pc = 0x8dc0e3; continue;
      case 0x8dc0e3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dc0e3: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dc0e6: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc0ec: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dc0ee: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8dc0f1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc0f4: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8dc0f6: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc0f9: test eax, eax
        if (R.zf) { pc = 0x8dc181; continue; } // 8dc0fb: je 0x8dc181
        pc = 0x8dc101; continue;
      case 0x8dc101:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc101: mov dl, byte ptr [edi + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8dc104: and dl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 8dc107: cmp dl, 3
        if (!R.zf) { pc = 0x8dc181; continue; } // 8dc10a: jne 0x8dc181
        pc = 0x8dc10c; continue;
      case 0x8dc10c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dc10c: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8dc112: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dc113: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 8dc118: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8dc11a: test esi, esi
        if (R.zf) { pc = 0x8dc167; continue; } // 8dc11c: je 0x8dc167
        pc = 0x8dc11e; continue;
      case 0x8dc11e:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8dc11e: mov ecx, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8dc124: mov eax, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8dc129: mov dword ptr [esp + 0x14], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8dc12d: mov dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8dc132: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8dc136: mov ax, word ptr [esi + 0x2f]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8dc13a: cmp dx, ax
        if (R.cf) { pc = 0x8dc14e; continue; } // 8dc13d: jb 0x8dc14e
        pc = 0x8dc13f; continue;
      case 0x8dc13f:
        if (!R.cBE) { pc = 0x8dc167; continue; } // 8dc13f: ja 0x8dc167
        pc = 0x8dc141; continue;
      case 0x8dc141:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dc141: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 8dc143: cmp cx, word ptr [esi + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8dc147: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc14a: test eax, eax
        if (R.zf) { pc = 0x8dc167; continue; } // 8dc14c: je 0x8dc167
        pc = 0x8dc14e; continue;
      case 0x8dc14e:
        R.ecx = (((R.m.u16(((R.esi + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 8dc14e: movsx ecx, word ptr [esi + 0x2d]
        R.push((R.ecx >>> 0)); // 8dc152: push ecx
        R.push(0xa); // 8dc153: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc155: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc159: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8dc15e: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8dc160: mov dx, word ptr [esi + 0x2f]
        R.push((R.edx >>> 0)); // 8dc164: push edx
        pc = 0x8dc176; continue; // 8dc165: jmp 0x8dc176
      case 0x8dc167:
        R.push(0x0); // 8dc167: push 0
        R.push(0xa); // 8dc169: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc16b: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc16f: call 0x785790
        R.push(0x0); // 8dc174: push 0
        pc = 0x8dc176; continue;
      case 0x8dc176:
        R.push(0xb); // 8dc176: push 0xb
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8dc178: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc17c: call 0x785790
        pc = 0x8dc181; continue;
      case 0x8dc181:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dc181: mov eax, dword ptr [edi + 4]
        R.push((R.ebx >>> 0)); // 8dc184: push ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc185: test eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 8dc187: mov bl, 0xf
        if (R.zf) { pc = 0x8dc22b; continue; } // 8dc189: je 0x8dc22b
        pc = 0x8dc18f; continue;
      case 0x8dc18f:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8dc18f: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8dc192: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dc195: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dc198: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc19d: test eax, eax
        if (R.zf) { pc = 0x8dc22b; continue; } // 8dc19f: je 0x8dc22b
        pc = 0x8dc1a5; continue;
      case 0x8dc1a5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8dc1a5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8dc1a7: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8dc1ad: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8dc1b0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8dc1b3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8dc1b6: lea esi, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc1b9: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8dc1bd: cmp al, 3
        if (!R.cL) { pc = 0x8dc211; continue; } // 8dc1bf: jge 0x8dc211
        pc = 0x8dc1c1; continue;
      case 0x8dc1c1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8dc1c1: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dc1c3: mov al, bl
        R.push((R.edx >>> 0)); // 8dc1c5: push edx
        R.push((R.eax >>> 0)); // 8dc1c6: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dc1c7: lea ecx, [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc1cb: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc1cd: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8dc1d2: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dc1d5: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc1d7: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dc1d9: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8dc1dc: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8dc1e0: push edx
        R.push((R.eax >>> 0)); // 8dc1e1: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc1e2: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8dc1e7: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dc1ea: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc1ec: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dc1ee: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8dc1f1: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8dc1f5: push edx
        R.push((R.eax >>> 0)); // 8dc1f6: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc1f7: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8dc1fc: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dc1ff: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc201: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8dc203: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8dc206: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8dc20a: push edx
        R.push((R.eax >>> 0)); // 8dc20b: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc20c: call 0x785790
        pc = 0x8dc211; continue;
      case 0x8dc211:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc211: mov dl, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8dc215: mov ecx, dword ptr [edi + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc218: inc dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8dc21a: mov byte ptr [esp + 0x12], dl
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8dc21e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc223: test eax, eax
        if (!R.zf) { pc = 0x8dc1a5; continue; } // 8dc225: jne 0x8dc1a5
        pc = 0x8dc22b; continue;
      case 0x8dc22b:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 8dc22b: movsx eax, byte ptr [esp + 0x12]
        R.push((R.eax >>> 0)); // 8dc230: push eax
        R.push(0xe); // 8dc231: push 0xe
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dc233: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc237: call 0x785790
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8dc23c: mov byte ptr [esp + 0x18], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc240: inc bl
        R.push(0x3); // 8dc242: push 3
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8dc244: mov byte ptr [esp + 0x18], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8dc248: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8dc24d: mov ecx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8dc251: add esp, 4
        R.push((R.eax >>> 0)); // 8dc254: push eax
        R.push((R.ecx >>> 0)); // 8dc255: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dc256: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc25a: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8dc25f: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc262: test eax, eax
        if (R.zf) { pc = 0x8dc2e2; continue; } // 8dc264: je 0x8dc2e2
        pc = 0x8dc266; continue;
      case 0x8dc266:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8dc266: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc268: inc bl
        R.push(0x1); // 8dc26a: push 1
        R.push((R.eax >>> 0)); // 8dc26c: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dc26d: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8dc271: mov byte ptr [esp + 0x1c], bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc275: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8dc27a: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8dc280: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8dc281: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc286: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8dc288: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8dc2b2; continue; } // 8dc28d: je 0x8dc2b2
        pc = 0x8dc28f; continue;
      case 0x8dc28f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc28f: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8dc292: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8dc295: cmp dl, 5
        if (R.zf) { pc = 0x8dc2b2; continue; } // 8dc298: je 0x8dc2b2
        pc = 0x8dc29a; continue;
      case 0x8dc29a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8dc29a: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dc29d: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8dc2a3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dc2a6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc2a9: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8dc2ab: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dc2ad: lea eax, [edx + ecx*4]
        pc = 0x8dc2b4; continue; // 8dc2b0: jmp 0x8dc2b4
      case 0x8dc2b2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8dc2b2: xor eax, eax
        pc = 0x8dc2b4; continue;
      case 0x8dc2b4:
        R.push((R.eax >>> 0)); // 8dc2b4: push eax
        R.push((R.ebp >>> 0)); // 8dc2b5: push ebp
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 8dc2b6: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8dc2bb: add esp, 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8dc2be: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 8dc2c2: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8dc2c3: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 8dc2c7: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc2c8: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8dc2cd: mov ecx, dword ptr [ebp + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8dc2d0: inc bl
        R.push((R.ecx >>> 0)); // 8dc2d2: push ecx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 8dc2d3: call 0x5b7d20
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8dc2d8: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8dc2db: add esp, 4
        R.push((R.edx >>> 0)); // 8dc2de: push edx
        R.push((R.ebx >>> 0)); // 8dc2df: push ebx
        pc = 0x8dc2e9; continue; // 8dc2e0: jmp 0x8dc2e9
      case 0x8dc2e2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8dc2e2: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 8dc2e6: push 0
        R.push((R.eax >>> 0)); // 8dc2e8: push eax
        pc = 0x8dc2e9; continue;
      case 0x8dc2e9:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8dc2e9: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8dc2ed: call 0x785790
        R.edi = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8dc2f2: mov edi, dword ptr [edi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8dc2f5: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 8dc2fb: add edx, edi
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8dc2fd: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8dc300: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8dc303: add ecx, edi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8dc305: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dc308: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8dc30e: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8dc30f: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8dc314: test eax, eax
        R.ebx = (R.pop()) | 0; // 8dc316: pop ebx
        if (R.zf) { pc = 0x8dc32b; continue; } // 8dc317: je 0x8dc32b
        pc = 0x8dc319; continue;
      case 0x8dc319:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8dc319: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 8dc31d: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dc31e: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 8dc324: call 0x786780
        pc = 0x8dc356; continue; // 8dc329: jmp 0x8dc356
      case 0x8dc32b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8dc32b: mov al, byte ptr [esp + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8dc32f: test al, al
        if (R.cLE) { pc = 0x8dc356; continue; } // 8dc331: jle 0x8dc356
        pc = 0x8dc333; continue;
      case 0x8dc333:
        R.esi = (((R.esp + 0xfc) | 0)) | 0; // 8dc333: lea esi, [esp + 0xfc]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8dc33a: movsx edi, al
        pc = 0x8dc33d; continue;
      case 0x8dc33d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8dc33d: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8dc33f: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8dc345: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8dc349: push edx
        R.push((R.eax >>> 0)); // 8dc34a: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8dc34b: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8dc350: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8dc353: dec edi
        if (!R.zf) { pc = 0x8dc33d; continue; } // 8dc354: jne 0x8dc33d
        pc = 0x8dc356; continue;
      case 0x8dc356:
        R.ecx = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8dc356: mov ecx, dword ptr [esp + 0x174]
        R.edi = (R.pop()) | 0; // 8dc35d: pop edi
        R.esi = (R.pop()) | 0; // 8dc35e: pop esi
        R.ebp = (R.pop()) | 0; // 8dc35f: pop ebp
        /* fs */ // 8dc360: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x174, 32)) | 0; // 8dc367: add esp, 0x174
        return R.ret(1); // 8dc36d: ret 4
      default: throw new Error(`f_8dbef0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
