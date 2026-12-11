// 0x905f00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 786520=2tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_905f00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x905f00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x905f00:
        R.push(0xffffffff); // 905f00: push -1
        R.push(0x96528b); // 905f02: push 0x96528b
        R.eax = (0) | 0; // 905f07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 905f0d: push eax
        /* fs */ // 905f0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xa4c, 32)) | 0; // 905f15: sub esp, 0xa4c
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 905f1b: mov eax, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 905f20: mov ecx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 905f26: push ebx
        R.push((R.ebp >>> 0)); // 905f27: push ebp
        R.edx = (((R.eax + R.eax) | 0)) | 0; // 905f28: lea edx, [eax + eax]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 905f2b: mov eax, dword ptr [0xae235c]
        R.push((R.esi >>> 0)); // 905f30: push esi
        R.push((R.edi >>> 0)); // 905f31: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 905f32: sub eax, edx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 905f34: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 905f36: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 905f38: xor bl, bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905f3a: test eax, eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 905f3c: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 905f41: mov byte ptr [esp + 0x13], 0
        if (R.cLE) { pc = 0x905f86; continue; } // 905f46: jle 0x905f86
        pc = 0x905f48; continue;
      case 0x905f48:
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 905f48: mov ebp, dword ptr [0x9cfa10]
        pc = 0x905f4e; continue;
      case 0x905f4e:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 905f4e: mov edx, dword ptr [ecx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 905f51: test edx, edx
        if (R.zf) { pc = 0x905f7d; continue; } // 905f53: je 0x905f7d
        pc = 0x905f55; continue;
      case 0x905f55:
        R.sub(R.m.u32(((R.ecx + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 905f55: cmp dword ptr [ecx + 0x1db], -1
        if (R.zf) { pc = 0x905f7d; continue; } // 905f5c: je 0x905f7d
        pc = 0x905f5e; continue;
      case 0x905f5e:
        R.sub(R.m.u8(((R.edx + 0x11c) | 0) >>> 0), 0x0, 8); // 905f5e: cmp byte ptr [edx + 0x11c], 0
        if (R.zf) { pc = 0x905f7d; continue; } // 905f65: je 0x905f7d
        pc = 0x905f67; continue;
      case 0x905f67:
        R.edx = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 905f67: mov edx, dword ptr [edx + 0x71]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 905f6a: test edx, edx
        if (R.zf) { pc = 0x905f7d; continue; } // 905f6c: je 0x905f7d
        pc = 0x905f6e; continue;
      case 0x905f6e:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebp >>> 0), 32); // 905f6e: cmp dword ptr [edx], ebp
        if (!R.zf) { pc = 0x905f7d; continue; } // 905f70: jne 0x905f7d
        pc = 0x905f72; continue;
      case 0x905f72:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 905f72: movsx edx, si
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 905f75: inc esi
        R.m.w32(((R.esp + R.edx * 4 + 0xfc) | 0) >>> 0, (R.ecx >>> 0)); // 905f76: mov dword ptr [esp + edx*4 + 0xfc], ecx
        pc = 0x905f7d; continue;
      case 0x905f7d:
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 905f7d: add ecx, 0x245
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 905f83: dec eax
        if (!R.zf) { pc = 0x905f4e; continue; } // 905f84: jne 0x905f4e
        pc = 0x905f86; continue;
      case 0x905f86:
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 905f86: movsx esi, si
        R.push(0x906410); // 905f89: push 0x906410
        R.push(0x4); // 905f8e: push 4
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 905f90: lea eax, [esp + 0x104]
        R.push((R.esi >>> 0)); // 905f97: push esi
        R.push((R.eax >>> 0)); // 905f98: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 905f99: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 905f9e: add esp, 0x10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 905fa1: lea ecx, [esp + 0x1c]
        R.push(0x0); // 905fa5: push 0
        R.push(0x2f); // 905fa7: push 0x2f
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 905fa9: call 0x77bbe0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 905fae: xor ecx, ecx
        R.m.w32(((R.esp + 0xa64) | 0) >>> 0, 0x0); // 905fb0: mov dword ptr [esp + 0xa64], 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 905fbb: mov cx, word ptr [0xae2c92]
        R.push((R.ecx >>> 0)); // 905fc2: push ecx
        R.push(0x1e); // 905fc3: push 0x1e
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 905fc5: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 905fc9: call 0x785790
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 905fce: test esi, esi
        if (R.cLE) { pc = 0x90610d; continue; } // 905fd0: jle 0x90610d
        pc = 0x905fd6; continue;
      case 0x905fd6:
        R.ebp = (((R.esp + 0xfc) | 0)) | 0; // 905fd6: lea ebp, [esp + 0xfc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 905fdd: mov dword ptr [esp + 0x18], esi
        pc = 0x905fe1; continue;
      case 0x905fe1:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 905fe1: mov esi, dword ptr [ebp]
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 905fe4: cmp dword ptr [esi + 0x53], edi
        if (R.zf) { pc = 0x90604d; continue; } // 905fe7: je 0x90604d
        pc = 0x905fe9; continue;
      case 0x905fe9:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 905fe9: test edi, edi
        if (R.zf) { pc = 0x90603c; continue; } // 905feb: je 0x90603c
        pc = 0x905fed; continue;
      case 0x905fed:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905fed: mov edx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 905ff1: push -1
        R.push((R.edx >>> 0)); // 905ff3: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 905ff4: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 905ff8: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905ffd: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 906001: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 906003: add al, 0xa
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 906005: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 906009: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 90600a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90600f: mov al, bl
        R.push(0xffffffff); // 906011: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 906013: add al, 0x14
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 906015: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 906019: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 90601a: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 90601f: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 906025: lea eax, [esp + 0x1c]
        R.push((R.edi >>> 0)); // 906029: push edi
        R.push((R.eax >>> 0)); // 90602a: push eax
        R.call(0x786520, { n: 2, thisEcx: true, calleeClean: true }); // 90602b: call 0x786520
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 906030: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 906035: mov byte ptr [esp + 0x13], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90603a: xor bl, bl
        pc = 0x90603c; continue;
      case 0x90603c:
        R.edi = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90603c: mov edi, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 90603f: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 906041: push ecx
        R.push(0x1f); // 906042: push 0x1f
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 906044: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 906048: call 0x785790
        pc = 0x90604d; continue;
      case 0x90604d:
        R.eax = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 90604d: mov eax, dword ptr [esi + 0x1db]
        R.ecx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 906053: mov ecx, dword ptr [0x9cf6e8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 906059: cmp eax, ecx
        if (!R.zf) { pc = 0x906078; continue; } // 90605b: jne 0x906078
        pc = 0x90605d; continue;
      case 0x90605d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90605d: mov cl, byte ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 906061: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 906063: mov al, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 906065: inc cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 906067: mov byte ptr [esp + 0x14], cl
        R.push((R.edx >>> 0)); // 90606b: push edx
        R.push((R.eax >>> 0)); // 90606c: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 90606d: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 906071: call 0x785790
        pc = 0x9060b5; continue; // 906076: jmp 0x9060b5
      case 0x906078:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f0) | 0) >>> 0), 32); // 906078: cmp eax, dword ptr [0x9cf6f0]
        if (!R.zf) { pc = 0x90609a; continue; } // 90607e: jne 0x90609a
        pc = 0x906080; continue;
      case 0x906080:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 906080: mov cl, byte ptr [esp + 0x13]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 906084: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 906086: add cl, 0xa
        R.push((R.eax >>> 0)); // 906089: push eax
        R.push((R.ecx >>> 0)); // 90608a: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 90608b: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 90608f: call 0x785790
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 906094: inc byte ptr [esp + 0x13]
        pc = 0x9060b5; continue; // 906098: jmp 0x9060b5
      case 0x90609a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 90609a: cmp eax, dword ptr [0x9cf6f8]
        if (!R.zf) { pc = 0x9060b5; continue; } // 9060a0: jne 0x9060b5
        pc = 0x9060a2; continue;
      case 0x9060a2:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9060a2: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 9060a4: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 9060a6: add al, 0x14
        R.push((R.edx >>> 0)); // 9060a8: push edx
        R.push((R.eax >>> 0)); // 9060a9: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 9060aa: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 9060ae: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9060b3: inc bl
        pc = 0x9060b5; continue;
      case 0x9060b5:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9060b5: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 9060b9: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9060bc: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9060bd: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x905fe1; continue; } // 9060c1: jne 0x905fe1
        pc = 0x9060c7; continue;
      case 0x9060c7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9060c7: test edi, edi
        if (R.zf) { pc = 0x90610d; continue; } // 9060c9: je 0x90610d
        pc = 0x9060cb; continue;
      case 0x9060cb:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9060cb: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 9060cf: push -1
        R.push((R.ecx >>> 0)); // 9060d1: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 9060d2: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 9060d6: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9060db: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 9060df: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 9060e1: add al, 0xa
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 9060e3: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 9060e7: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 9060e8: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 9060ed: add bl, 0x14
        R.push(0xffffffff); // 9060f0: push -1
        R.push((R.ebx >>> 0)); // 9060f2: push ebx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 9060f3: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 9060f7: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 9060fc: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 906102: lea edx, [esp + 0x1c]
        R.push((R.edi >>> 0)); // 906106: push edi
        R.push((R.edx >>> 0)); // 906107: push edx
        R.call(0x786520, { n: 2, thisEcx: true, calleeClean: true }); // 906108: call 0x786520
        pc = 0x90610d; continue;
      case 0x90610d:
        R.ecx = (R.m.u32(((R.esp + 0xa5c) | 0) >>> 0)) | 0; // 90610d: mov ecx, dword ptr [esp + 0xa5c]
        R.edi = (R.pop()) | 0; // 906114: pop edi
        R.esi = (R.pop()) | 0; // 906115: pop esi
        R.ebp = (R.pop()) | 0; // 906116: pop ebp
        R.ebx = (R.pop()) | 0; // 906117: pop ebx
        /* fs */ // 906118: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xa58, 32)) | 0; // 90611f: add esp, 0xa58
        return R.ret(0); // 906125: ret 
      default: throw new Error(`f_905f00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
