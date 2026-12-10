// 0x859fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 540a50=3, 600a50=5, 6e2000=15, 85a470=2tc, 85a760=2c, 85a850=3c, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859fe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859fe0:
        R.esp = (R.sub((R.esp >>> 0), 0x290, 32)) | 0; // 859fe0: sub esp, 0x290
        R.push((R.ebx >>> 0)); // 859fe6: push ebx
        R.push((R.ebp >>> 0)); // 859fe7: push ebp
        R.push((R.esi >>> 0)); // 859fe8: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 859fe9: mov ebp, ecx
        R.push((R.edi >>> 0)); // 859feb: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 859fec: xor bl, bl
        R.ecx = (0x32) | 0; // 859fee: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859ff3: xor eax, eax
        R.edi = (((R.esp + 0x110) | 0)) | 0; // 859ff5: lea edi, [esp + 0x110]
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 859ffc: mov esi, dword ptr [0xae2364]
        R.str('rep stosd'); // 85a002: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 85a004: mov ecx, 0x32
        R.edi = (((R.esp + 0x48) | 0)) | 0; // 85a009: lea edi, [esp + 0x48]
        R.str('rep stosd'); // 85a00d: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x2a4) | 0) >>> 0)) | 0; // 85a00f: mov edi, dword ptr [esp + 0x2a4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 85a016: mov dword ptr [esp + 0x1c], ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 85a01a: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 85a01f: mov byte ptr [esp + 0x12], 0xff
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a024: mov byte ptr [esp + 0x14], bl
        R.ecx = (((R.edi + 0xd7) | 0)) | 0; // 85a028: lea ecx, [edi + 0xd7]
        R.edx = (0x32) | 0; // 85a02e: mov edx, 0x32
        pc = 0x85a033; continue;
      case 0x85a033:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85a033: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a035: test eax, eax
        if (R.zf) { pc = 0x85a04d; continue; } // 85a037: je 0x85a04d
        pc = 0x85a039; continue;
      case 0x85a039:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 85a039: cmp dword ptr [eax], esi
        if (!R.cL) { pc = 0x85a04d; continue; } // 85a03b: jge 0x85a04d
        pc = 0x85a03d; continue;
      case 0x85a03d:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a03d: movsx ebp, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a040: inc bl
        R.m.w32(((R.esp + R.ebp * 4 + 0x1d8) | 0) >>> 0, (R.eax >>> 0)); // 85a042: mov dword ptr [esp + ebp*4 + 0x1d8], eax
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85a049: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x85a04d; continue;
      case 0x85a04d:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 85a04d: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 85a050: dec edx
        if (!R.zf) { pc = 0x85a033; continue; } // 85a051: jne 0x85a033
        pc = 0x85a053; continue;
      case 0x85a053:
        R.push(0x1); // 85a053: push 1
        R.push(0x0); // 85a055: push 0
        R.push((R.edi >>> 0)); // 85a057: push edi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a058: mov byte ptr [esp + 0x20], bl
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85a05c: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85a061: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a064: test eax, eax
        if (R.zf) { pc = 0x85a0a2; continue; } // 85a066: je 0x85a0a2
        pc = 0x85a068; continue;
      case 0x85a068:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a068: mov esi, dword ptr [0xae2364]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a06e: xor dl, dl
        pc = 0x85a070; continue;
      case 0x85a070:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 85a070: cmp bl, 0x32
        if (!R.cL) { pc = 0x85a09e; continue; } // 85a073: jge 0x85a09e
        pc = 0x85a075; continue;
      case 0x85a075:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a075: movsx ecx, dl
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4 + 0xd7) | 0) >>> 0)) | 0; // 85a078: mov ecx, dword ptr [eax + ecx*4 + 0xd7]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85a07f: test ecx, ecx
        if (R.zf) { pc = 0x85a097; continue; } // 85a081: je 0x85a097
        pc = 0x85a083; continue;
      case 0x85a083:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 85a083: cmp dword ptr [ecx], esi
        if (!R.cL) { pc = 0x85a097; continue; } // 85a085: jge 0x85a097
        pc = 0x85a087; continue;
      case 0x85a087:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a087: movsx ebp, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a08a: inc bl
        R.m.w32(((R.esp + R.ebp * 4 + 0x1d8) | 0) >>> 0, (R.ecx >>> 0)); // 85a08c: mov dword ptr [esp + ebp*4 + 0x1d8], ecx
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85a093: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x85a097; continue;
      case 0x85a097:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a097: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x32, 8); // 85a099: cmp dl, 0x32
        if (R.cL) { pc = 0x85a070; continue; } // 85a09c: jl 0x85a070
        pc = 0x85a09e; continue;
      case 0x85a09e:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a09e: mov byte ptr [esp + 0x14], bl
        pc = 0x85a0a2; continue;
      case 0x85a0a2:
        R.push(0x0); // 85a0a2: push 0
        R.eax = (0x204) | 0; // 85a0a4: mov eax, 0x204
        R.push(0x0); // 85a0a9: push 0
        R.push(0x0); // 85a0ab: push 0
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a0ad: mov word ptr [esp + 0x34], ax
        R.m.w16(((R.esp + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a0b2: mov word ptr [esp + 0x36], ax
        R.push(0x0); // 85a0b7: push 0
        R.edx = (0x1) | 0; // 85a0b9: mov edx, 1
        R.eax = (0x240) | 0; // 85a0be: mov eax, 0x240
        R.push(0x0); // 85a0c3: push 0
        R.ecx = (0x210) | 0; // 85a0c5: mov ecx, 0x210
        R.push(0x0); // 85a0ca: push 0
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85a0cc: mov word ptr [esp + 0x38], dx
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a0d1: mov word ptr [esp + 0x48], ax
        R.m.w16(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a0d6: mov word ptr [esp + 0x4a], ax
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85a0db: mov word ptr [esp + 0x50], dx
        R.push(0x0); // 85a0e0: push 0
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85a0e2: mov word ptr [esp + 0x42], cx
        R.m.w16(((R.esp + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85a0e7: mov word ptr [esp + 0x4a], cx
        R.eax = (0x40) | 0; // 85a0ec: mov eax, 0x40
        R.push((R.edi >>> 0)); // 85a0f1: push edi
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 85a0f2: lea edx, [esp + 0x68]
        R.ecx = (0x10) | 0; // 85a0f6: mov ecx, 0x10
        R.push(0x5840); // 85a0fb: push 0x5840
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a100: mov word ptr [esp + 0x60], ax
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a105: mov word ptr [esp + 0x62], ax
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a10a: mov word ptr [esp + 0x68], ax
        R.push((R.edx >>> 0)); // 85a10f: push edx
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85a110: mov word ptr [esp + 0x5e], cx
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85a115: mov word ptr [esp + 0x68], cx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85a11a: mov ecx, dword ptr [esp + 0x3c]
        R.push(0x9); // 85a11e: push 9
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 85a120: lea eax, [esp + 0x4c]
        R.push(0xb); // 85a124: push 0xb
        R.push((R.eax >>> 0)); // 85a126: push eax
        R.edx = (((R.esp + 0x20c) | 0)) | 0; // 85a127: lea edx, [esp + 0x20c]
        R.esi = (0x4) | 0; // 85a12e: mov esi, 4
        R.push((R.ecx >>> 0)); // 85a133: push ecx
        R.push((R.edx >>> 0)); // 85a134: push edx
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, 0x804); // 85a135: mov word ptr [esp + 0x5e], 0x804
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, 0x84); // 85a13c: mov word ptr [esp + 0x60], 0x84
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, 0x810); // 85a143: mov word ptr [esp + 0x68], 0x810
        R.m.w16(((R.esp + 0x70) | 0) >>> 0, 0x90); // 85a14a: mov word ptr [esp + 0x70], 0x90
        R.m.w16(((R.esp + 0x76) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85a151: mov word ptr [esp + 0x76], si
        R.m.w16(((R.esp + 0x7e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85a156: mov word ptr [esp + 0x7e], si
        R.m.w16(((R.esp + 0x82) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85a15b: mov word ptr [esp + 0x82], si
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 85a163: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 85a168: add esp, 0x3c
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 85a16b: test bl, bl
        if (R.cLE) { pc = 0x85a1c0; continue; } // 85a16d: jle 0x85a1c0
        pc = 0x85a16f; continue;
      case 0x85a16f:
        R.edx = (((R.esp + 0x1d8) | 0)) | 0; // 85a16f: lea edx, [esp + 0x1d8]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a176: movsx esi, bl
        pc = 0x85a179; continue;
      case 0x85a179:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 85a179: mov ecx, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a17b: xor al, al
        pc = 0x85a17d; continue;
      case 0x85a17d:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a17d: movsx ebx, al
        R.sub(R.m.u32(((R.esp + R.ebx * 4 + 0x48) | 0) >>> 0), (R.ecx >>> 0), 32); // 85a180: cmp dword ptr [esp + ebx*4 + 0x48], ecx
        if (R.zf) { pc = 0x85a1b5; continue; } // 85a184: je 0x85a1b5
        pc = 0x85a186; continue;
      case 0x85a186:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a186: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 85a188: cmp al, 0x14
        if (R.cL) { pc = 0x85a17d; continue; } // 85a18a: jl 0x85a17d
        pc = 0x85a18c; continue;
      case 0x85a18c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a18c: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 85a190: cmp al, 0x32
        if (!R.cL) { pc = 0x85a1b5; continue; } // 85a192: jge 0x85a1b5
        pc = 0x85a194; continue;
      case 0x85a194:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a194: movsx ebx, al
        R.sub(R.m.u32(((R.esp + R.ebx * 4 + 0x48) | 0) >>> 0), 0x0, 32); // 85a197: cmp dword ptr [esp + ebx*4 + 0x48], 0
        if (R.zf) { pc = 0x85a1aa; continue; } // 85a19c: je 0x85a1aa
        pc = 0x85a19e; continue;
      case 0x85a19e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a19e: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 85a1a0: cmp al, 0x32
        if (R.cL) { pc = 0x85a194; continue; } // 85a1a2: jl 0x85a194
        pc = 0x85a1a4; continue;
      case 0x85a1a4:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85a1a4: mov byte ptr [esp + 0x13], al
        pc = 0x85a1b5; continue; // 85a1a8: jmp 0x85a1b5
      case 0x85a1aa:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85a1aa: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a1ae: movsx eax, al
        R.m.w32(((R.esp + R.eax * 4 + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 85a1b1: mov dword ptr [esp + eax*4 + 0x48], ecx
        pc = 0x85a1b5; continue;
      case 0x85a1b5:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 85a1b5: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 85a1b8: dec esi
        if (!R.zf) { pc = 0x85a179; continue; } // 85a1b9: jne 0x85a179
        pc = 0x85a1bb; continue;
      case 0x85a1bb:
        R.esi = (0x4) | 0; // 85a1bb: mov esi, 4
        pc = 0x85a1c0; continue;
      case 0x85a1c0:
        R.push(0x540130); // 85a1c0: push 0x540130
        R.push((R.esi >>> 0)); // 85a1c5: push esi
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 85a1c6: lea ecx, [esp + 0xa0]
        R.push(0x1e); // 85a1cd: push 0x1e
        R.push((R.ecx >>> 0)); // 85a1cf: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85a1d0: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85a1d5: add esp, 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a1d8: xor al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a1da: xor cl, cl
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 85a1dc: lea edx, [esp + 0x48]
        pc = 0x85a1e0; continue;
      case 0x85a1e0:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 85a1e0: mov esi, dword ptr [edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85a1e2: test esi, esi
        if (R.zf) { pc = 0x85a20f; continue; } // 85a1e4: je 0x85a20f
        pc = 0x85a1e6; continue;
      case 0x85a1e6:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 85a1e6: cmp cl, al
        if (R.cLE) { pc = 0x85a20f; continue; } // 85a1e8: jle 0x85a20f
        pc = 0x85a1ea; continue;
      case 0x85a1ea:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a1ea: movsx ebx, al
        R.sub(R.m.u32(((R.esp + R.ebx * 4 + 0x48) | 0) >>> 0), 0x0, 32); // 85a1ed: cmp dword ptr [esp + ebx*4 + 0x48], 0
        if (R.zf) { pc = 0x85a1fc; continue; } // 85a1f2: je 0x85a1fc
        pc = 0x85a1f4; continue;
      case 0x85a1f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a1f4: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 85a1f6: cmp al, cl
        if (R.cL) { pc = 0x85a1ea; continue; } // 85a1f8: jl 0x85a1ea
        pc = 0x85a1fa; continue;
      case 0x85a1fa:
        pc = 0x85a20f; continue; // 85a1fa: jmp 0x85a20f
      case 0x85a1fc:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 85a1fc: cmp al, cl
        if (!R.cL) { pc = 0x85a20f; continue; } // 85a1fe: jge 0x85a20f
        pc = 0x85a200; continue;
      case 0x85a200:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a200: movsx ebx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a203: inc al
        R.m.w32(((R.esp + R.ebx * 4 + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 85a205: mov dword ptr [esp + ebx*4 + 0x48], esi
        R.m.w32(((R.edx) | 0) >>> 0, 0x0); // 85a209: mov dword ptr [edx], 0
        pc = 0x85a20f; continue;
      case 0x85a20f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a20f: inc cl
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 85a211: add edx, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 85a214: cmp cl, 0x32
        if (R.cL) { pc = 0x85a1e0; continue; } // 85a217: jl 0x85a1e0
        pc = 0x85a219; continue;
      case 0x85a219:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 85a219: or cl, 0xff
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 85a21c: xor esi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 85a21e: mov dword ptr [esp + 0x1c], 1
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85a226: mov byte ptr [esp + 0x14], cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 85a22a: mov dword ptr [esp + 0x18], esi
        pc = 0x85a22e; continue;
      case 0x85a22e:
        R.eax = (R.m.u32(((R.esp + R.esi + 0x48) | 0) >>> 0)) | 0; // 85a22e: mov eax, dword ptr [esp + esi + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a232: test eax, eax
        if (R.zf) { pc = 0x85a373; continue; } // 85a234: je 0x85a373
        pc = 0x85a23a; continue;
      case 0x85a23a:
        R.sub(((R.ecx >>> 0) & 0xff), 0xeb, 8); // 85a23a: cmp cl, 0xeb
        if (!R.cL) { pc = 0x85a271; continue; } // 85a23d: jge 0x85a271
        pc = 0x85a23f; continue;
      case 0x85a23f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a23f: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 85a245: push edi
        R.push((R.eax >>> 0)); // 85a246: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 85a247: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a24c: test eax, eax
        if (R.zf) { pc = 0x85a25d; continue; } // 85a24e: je 0x85a25d
        pc = 0x85a250; continue;
      case 0x85a250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a250: mov al, byte ptr [eax + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 85a253: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x60, 8); // 85a255: cmp al, 0x60
        if (R.zf) { pc = 0x85a25d; continue; } // 85a257: je 0x85a25d
        pc = 0x85a259; continue;
      case 0x85a259:
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 85a259: cmp al, 0x70
        if (!R.zf) { pc = 0x85a271; continue; } // 85a25b: jne 0x85a271
        pc = 0x85a25d; continue;
      case 0x85a25d:
        R.edx = (R.m.u32(((R.esp + R.esi + 0x48) | 0) >>> 0)) | 0; // 85a25d: mov edx, dword ptr [esp + esi + 0x48]
        R.push(0x0); // 85a261: push 0
        R.push((R.edi >>> 0)); // 85a263: push edi
        R.push((R.edx >>> 0)); // 85a264: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a265: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a267: call 0x85a850
        pc = 0x85a373; continue; // 85a26c: jmp 0x85a373
      case 0x85a271:
        R.eax = (R.m.u32(((R.esp + R.esi + 0x48) | 0) >>> 0)) | 0; // 85a271: mov eax, dword ptr [esp + esi + 0x48]
        R.push((R.edi >>> 0)); // 85a275: push edi
        R.push((R.eax >>> 0)); // 85a276: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a277: mov ecx, ebp
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 85a279: call 0x85a760
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a27e: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 85a281: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 85a282: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 85a284: xor ebx, edx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 85a286: sub ebx, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 85a288: test bl, bl
        if (R.zf) { pc = 0x85a338; continue; } // 85a28a: je 0x85a338
        pc = 0x85a290; continue;
      case 0x85a290:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a290: movsx ecx, bl
        R.eax = (R.m.u32(((R.esp + R.ecx * 4 + 0x10c) | 0) >>> 0)) | 0; // 85a293: mov eax, dword ptr [esp + ecx*4 + 0x10c]
        R.esi = (((R.esp + R.ecx * 4 + 0x10c) | 0)) | 0; // 85a29a: lea esi, [esp + ecx*4 + 0x10c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a2a1: test eax, eax
        if (R.zf) { pc = 0x85a2bd; continue; } // 85a2a3: je 0x85a2bd
        pc = 0x85a2a5; continue;
      case 0x85a2a5:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a2a5: mov edx, dword ptr [esp + 0x18]
        R.push(0x0); // 85a2a9: push 0
        R.push((R.edi >>> 0)); // 85a2ab: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a2ac: mov ecx, ebp
        R.eax = (R.m.u32(((R.esp + R.edx + 0x50) | 0) >>> 0)) | 0; // 85a2ae: mov eax, dword ptr [esp + edx + 0x50]
        R.push((R.eax >>> 0)); // 85a2b2: push eax
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a2b3: call 0x85a850
        pc = 0x85a373; continue; // 85a2b8: jmp 0x85a373
      case 0x85a2bd:
        R.eax = (R.m.u32(((R.esp + 0x2a8) | 0) >>> 0)) | 0; // 85a2bd: mov eax, dword ptr [esp + 0x2a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a2c4: test eax, eax
        if (!R.zf) { pc = 0x85a306; continue; } // 85a2c6: jne 0x85a306
        pc = 0x85a2c8; continue;
      case 0x85a2c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a2c8: mov al, byte ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 85a2cc: cmp bl, 0xc
        if (!R.cL) { pc = 0x85a2ed; continue; } // 85a2cf: jge 0x85a2ed
        pc = 0x85a2d1; continue;
      case 0x85a2d1:
        R.sub(((R.eax >>> 0) & 0xff), 0xf5, 8); // 85a2d1: cmp al, 0xf5
        if (!R.cL) { pc = 0x85a31c; continue; } // 85a2d3: jge 0x85a31c
        pc = 0x85a2d5; continue;
      case 0x85a2d5:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a2d5: mov ecx, dword ptr [esp + 0x18]
        R.push(0x0); // 85a2d9: push 0
        R.push((R.edi >>> 0)); // 85a2db: push edi
        R.edx = (R.m.u32(((R.esp + R.ecx + 0x50) | 0) >>> 0)) | 0; // 85a2dc: mov edx, dword ptr [esp + ecx + 0x50]
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a2e0: mov ecx, ebp
        R.push((R.edx >>> 0)); // 85a2e2: push edx
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a2e3: call 0x85a850
        pc = 0x85a373; continue; // 85a2e8: jmp 0x85a373
      case 0x85a2ed:
        R.sub(((R.eax >>> 0) & 0xff), 0xf4, 8); // 85a2ed: cmp al, 0xf4
        if (R.cLE) { pc = 0x85a31c; continue; } // 85a2ef: jle 0x85a31c
        pc = 0x85a2f1; continue;
      case 0x85a2f1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a2f1: mov eax, dword ptr [esp + 0x18]
        R.push(0x0); // 85a2f5: push 0
        R.push((R.edi >>> 0)); // 85a2f7: push edi
        R.ecx = (R.m.u32(((R.esp + R.eax + 0x50) | 0) >>> 0)) | 0; // 85a2f8: mov ecx, dword ptr [esp + eax + 0x50]
        R.push((R.ecx >>> 0)); // 85a2fc: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a2fd: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a2ff: call 0x85a850
        pc = 0x85a373; continue; // 85a304: jmp 0x85a373
      case 0x85a306:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a306: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85a30a: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a30c: neg dl
        R.ecx = (R.m.u32(((R.esp + R.eax + 0x48) | 0) >>> 0)) | 0; // 85a30e: mov ecx, dword ptr [esp + eax + 0x48]
        R.push((R.edx >>> 0)); // 85a312: push edx
        R.push((R.edi >>> 0)); // 85a313: push edi
        R.push((R.ecx >>> 0)); // 85a314: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a315: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a317: call 0x85a850
        pc = 0x85a31c; continue;
      case 0x85a31c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 85a31c: test bl, bl
        if (R.cLE) { pc = 0x85a373; continue; } // 85a31e: jle 0x85a373
        pc = 0x85a320; continue;
      case 0x85a320:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a320: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + R.edx + 0x48) | 0) >>> 0)) | 0; // 85a324: mov eax, dword ptr [esp + edx + 0x48]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 85a328: mov dword ptr [esi], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a32a: mov al, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 85a32e: cmp bl, al
        if (R.cLE) { pc = 0x85a373; continue; } // 85a330: jle 0x85a373
        pc = 0x85a332; continue;
      case 0x85a332:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a332: mov byte ptr [esp + 0x12], bl
        pc = 0x85a373; continue; // 85a336: jmp 0x85a373
      case 0x85a338:
        R.eax = (R.m.u32(((R.esp + R.esi + 0x110) | 0) >>> 0)) | 0; // 85a338: mov eax, dword ptr [esp + esi + 0x110]
        R.ecx = (((R.esp + R.esi + 0x110) | 0)) | 0; // 85a33f: lea ecx, [esp + esi + 0x110]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a346: test eax, eax
        if (!R.zf) { pc = 0x85a373; continue; } // 85a348: jne 0x85a373
        pc = 0x85a34a; continue;
      case 0x85a34a:
        R.eax = (R.m.u32(((R.esp + R.esi + 0x48) | 0) >>> 0)) | 0; // 85a34a: mov eax, dword ptr [esp + esi + 0x48]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 85a34e: mov dword ptr [ecx], eax
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85a350: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 85a354: push ecx
        R.push((R.edi >>> 0)); // 85a355: push edi
        R.push((R.eax >>> 0)); // 85a356: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a357: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a359: call 0x85a850
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 85a35e: movsx eax, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85a363: mov ecx, dword ptr [esp + 0x1c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85a367: cmp ecx, eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85a369: mov byte ptr [esp + 0x12], cl
        if (!R.cLE) { pc = 0x85a373; continue; } // 85a36d: jg 0x85a373
        pc = 0x85a36f; continue;
      case 0x85a36f:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85a36f: mov byte ptr [esp + 0x12], al
        pc = 0x85a373; continue;
      case 0x85a373:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a373: mov cl, byte ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a377: mov esi, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85a37b: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85a37f: dec cl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 85a381: add esi, 4
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 85a384: inc edx
        R.sub(((R.ecx >>> 0) & 0xff), 0xcd, 8); // 85a385: cmp cl, 0xcd
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85a388: mov byte ptr [esp + 0x14], cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 85a38c: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 85a390: mov dword ptr [esp + 0x1c], edx
        if (!R.cLE) { pc = 0x85a22e; continue; } // 85a394: jg 0x85a22e
        pc = 0x85a39a; continue;
      case 0x85a39a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a39a: xor bl, bl
        R.esi = (((R.esp + 0x48) | 0)) | 0; // 85a39c: lea esi, [esp + 0x48]
        pc = 0x85a3a0; continue;
      case 0x85a3a0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a3a0: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a3a2: test eax, eax
        if (R.zf) { pc = 0x85a3e3; continue; } // 85a3a4: je 0x85a3e3
        pc = 0x85a3a6; continue;
      case 0x85a3a6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x28, 8); // 85a3a6: cmp bl, 0x28
        if (!R.cL) { pc = 0x85a3e3; continue; } // 85a3a9: jge 0x85a3e3
        pc = 0x85a3ab; continue;
      case 0x85a3ab:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a3ab: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 85a3b1: push edi
        R.push((R.eax >>> 0)); // 85a3b2: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 85a3b3: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a3b8: test eax, eax
        if (R.zf) { pc = 0x85a3e3; continue; } // 85a3ba: je 0x85a3e3
        pc = 0x85a3bc; continue;
      case 0x85a3bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a3bc: mov al, byte ptr [eax + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 85a3bf: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x60, 8); // 85a3c1: cmp al, 0x60
        if (R.zf) { pc = 0x85a3e3; continue; } // 85a3c3: je 0x85a3e3
        pc = 0x85a3c5; continue;
      case 0x85a3c5:
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 85a3c5: cmp al, 0x70
        if (R.zf) { pc = 0x85a3e3; continue; } // 85a3c7: je 0x85a3e3
        pc = 0x85a3c9; continue;
      case 0x85a3c9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a3c9: mov edx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 85a3cb: push edi
        R.push((R.edx >>> 0)); // 85a3cc: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a3cd: mov ecx, ebp
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 85a3cf: call 0x85a760
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a3d4: test al, al
        if (!R.zf) { pc = 0x85a3e3; continue; } // 85a3d6: jne 0x85a3e3
        pc = 0x85a3d8; continue;
      case 0x85a3d8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a3d8: mov eax, dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a3da: mov ecx, ebp
        R.push((R.eax >>> 0)); // 85a3dc: push eax
        R.push((R.edi >>> 0)); // 85a3dd: push edi
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 85a3de: call 0x85a470
        pc = 0x85a3e3; continue;
      case 0x85a3e3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a3e3: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 85a3e5: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 85a3e8: cmp bl, 0x32
        if (R.cL) { pc = 0x85a3a0; continue; } // 85a3eb: jl 0x85a3a0
        pc = 0x85a3ed; continue;
      case 0x85a3ed:
        R.push(0x0); // 85a3ed: push 0
        R.push(0x0); // 85a3ef: push 0
        R.push(0x1); // 85a3f1: push 1
        R.push(0x0); // 85a3f3: push 0
        R.push((R.edi >>> 0)); // 85a3f5: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 85a3f6: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85a3fb: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a3fe: test eax, eax
        if (R.zf) { pc = 0x85a436; continue; } // 85a400: je 0x85a436
        pc = 0x85a402; continue;
      case 0x85a402:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a402: xor bl, bl
        R.esi = (((R.esp + 0x110) | 0)) | 0; // 85a404: lea esi, [esp + 0x110]
        pc = 0x85a40b; continue;
      case 0x85a40b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a40b: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a40d: test eax, eax
        if (R.zf) { pc = 0x85a41f; continue; } // 85a40f: je 0x85a41f
        pc = 0x85a411; continue;
      case 0x85a411:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85a411: mov cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a413: inc cl
        R.push((R.ecx >>> 0)); // 85a415: push ecx
        R.push((R.edi >>> 0)); // 85a416: push edi
        R.push((R.eax >>> 0)); // 85a417: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a418: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a41a: call 0x85a850
        pc = 0x85a41f; continue;
      case 0x85a41f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a41f: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 85a421: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 85a424: cmp bl, 0x32
        if (R.cL) { pc = 0x85a40b; continue; } // 85a427: jl 0x85a40b
        pc = 0x85a429; continue;
      case 0x85a429:
        R.edi = (R.pop()) | 0; // 85a429: pop edi
        R.esi = (R.pop()) | 0; // 85a42a: pop esi
        R.ebp = (R.pop()) | 0; // 85a42b: pop ebp
        R.ebx = (R.pop()) | 0; // 85a42c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x290, 32)) | 0; // 85a42d: add esp, 0x290
        return R.ret(2); // 85a433: ret 8
      case 0x85a436:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 85a436: or bl, 0xff
        R.esi = (((R.esp + 0x110) | 0)) | 0; // 85a439: lea esi, [esp + 0x110]
        pc = 0x85a440; continue;
      case 0x85a440:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a440: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a442: test eax, eax
        if (R.zf) { pc = 0x85a450; continue; } // 85a444: je 0x85a450
        pc = 0x85a446; continue;
      case 0x85a446:
        R.push((R.ebx >>> 0)); // 85a446: push ebx
        R.push((R.edi >>> 0)); // 85a447: push edi
        R.push((R.eax >>> 0)); // 85a448: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 85a449: mov ecx, ebp
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a44b: call 0x85a850
        pc = 0x85a450; continue;
      case 0x85a450:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85a450: dec bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 85a452: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0xcd, 8); // 85a455: cmp bl, 0xcd
        if (!R.cLE) { pc = 0x85a440; continue; } // 85a458: jg 0x85a440
        pc = 0x85a45a; continue;
      case 0x85a45a:
        R.edi = (R.pop()) | 0; // 85a45a: pop edi
        R.esi = (R.pop()) | 0; // 85a45b: pop esi
        R.ebp = (R.pop()) | 0; // 85a45c: pop ebp
        R.ebx = (R.pop()) | 0; // 85a45d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x290, 32)) | 0; // 85a45e: add esp, 0x290
        return R.ret(2); // 85a464: ret 8
      default: throw new Error(`f_859fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
