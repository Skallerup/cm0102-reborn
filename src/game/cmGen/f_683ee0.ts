// 0x683ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b0700=1, 549ef0=2tc, 54c8e0=2tc, 5acee0=18tc, 683ee0=1tc, 68d020=0t, 68d040=75t, 68d0d0=2tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_683ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x683ee0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x683ee0:
        R.push(0xffffffff); // 683ee0: push -1
        R.push(0x95c9bc); // 683ee2: push 0x95c9bc
        R.eax = (0) | 0; // 683ee7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 683eed: push eax
        /* fs */ // 683eee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x120, 32)) | 0; // 683ef5: sub esp, 0x120
        R.push((R.ebx >>> 0)); // 683efb: push ebx
        R.push((R.esi >>> 0)); // 683efc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 683efd: mov esi, ecx
        R.push((R.edi >>> 0)); // 683eff: push edi
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 683f00: lea ecx, [esp + 0x3c]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 683f04: call 0x68d020
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683f09: mov al, byte ptr [esi + 0x44]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 683f0c: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 683f0e: cmp al, 0xff
        R.m.w32(((R.esp + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 683f10: mov dword ptr [esp + 0x134], ebx
        if (R.zf) { pc = 0x683f24; continue; } // 683f17: je 0x683f24
        pc = 0x683f19; continue;
      case 0x683f19:
        R.edi = (R.m.u32(((R.esp + 0x13c) | 0) >>> 0)) | 0; // 683f19: mov edi, dword ptr [esp + 0x13c]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 683f20: cmp edi, ebx
        if (!R.zf) { pc = 0x683f31; continue; } // 683f22: jne 0x683f31
        pc = 0x683f24; continue;
      case 0x683f24:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 683f24: lea eax, [esp + 0x3c]
        R.m.w32(((R.esp + 0x13c) | 0) >>> 0, (R.eax >>> 0)); // 683f28: mov dword ptr [esp + 0x13c], eax
        R.edi = ((R.eax >>> 0)) | 0; // 683f2f: mov edi, eax
        pc = 0x683f31; continue;
      case 0x683f31:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 683f31: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 683f34: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 683f36: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 683f37: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 683f3c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683f3f: test eax, eax
        if (R.zf) { pc = 0x6841ff; continue; } // 683f41: je 0x6841ff
        pc = 0x683f47; continue;
      case 0x683f47:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 683f47: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x6841ff; continue; } // 683f4b: jne 0x6841ff
        pc = 0x683f51; continue;
      case 0x683f51:
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 683f51: mov eax, dword ptr [esi + 0xba]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683f57: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683f5b: mov dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 683f5e: add cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 683f62: push ecx
        R.push((R.edx >>> 0)); // 683f63: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 683f64: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 683f68: call 0x549ef0
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 683f6d: lea eax, [esp + 0x2c]
        R.push(0x5); // 683f71: push 5
        R.push((R.eax >>> 0)); // 683f73: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 683f74: lea ecx, [esp + 0x1c]
        R.m.w8(((R.esp + 0x13c) | 0) >>> 0, 0x1); // 683f78: mov byte ptr [esp + 0x13c], 1
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 683f80: call 0x54c8e0
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 683f85: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 683f89: push eax
        R.push((R.ecx >>> 0)); // 683f8a: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 683f8b: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 683f8f: call 0x417c10
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 683f94: cmp word ptr [esi + 0x3e], bx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 683f98: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x6841ce; continue; } // 683f9c: jle 0x6841ce
        pc = 0x683fa2; continue;
      case 0x683fa2:
        R.push((R.ebp >>> 0)); // 683fa2: push ebp
        pc = 0x683fa3; continue;
      case 0x683fa3:
        R.ebp = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683fa3: movsx ebp, bx
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683fa6: mov ecx, dword ptr [esi + 0xb1]
        R.edx = (((R.ebp * 8) | 0)) | 0; // 683fac: lea edx, [ebp*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 683fb3: sub edx, ebp
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 683fb5: lea eax, [ebp + edx*4]
        R.ebp = (((R.ebp + R.eax * 2) | 0)) | 0; // 683fb9: lea ebp, [ebp + eax*2]
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 683fbd: mov edx, dword ptr [ecx + ebp]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 683fc0: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 683fc6: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 683fc7: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683fcc: test eax, eax
        if (R.zf) { pc = 0x6841be; continue; } // 683fce: je 0x6841be
        pc = 0x683fd4; continue;
      case 0x683fd4:
        R.eax = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 683fd4: mov eax, dword ptr [edi + 2]
        R.ecx = ((R.edi >>> 0)) | 0; // 683fd7: mov ecx, edi
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 683fd9: mov dword ptr [edi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 683fdc: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683fe1: test eax, eax
        if (R.zf) { pc = 0x684003; continue; } // 683fe3: je 0x684003
        pc = 0x683fe5; continue;
      case 0x683fe5:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683fe5: mov ecx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 683feb: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 683fed: mov edx, dword ptr [ecx + ebp]
        R.sub((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 683ff0: cmp eax, dword ptr [edx]
        if (R.zf) { pc = 0x6841be; continue; } // 683ff2: je 0x6841be
        pc = 0x683ff8; continue;
      case 0x683ff8:
        R.ecx = ((R.edi >>> 0)) | 0; // 683ff8: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 683ffa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683fff: test eax, eax
        if (!R.zf) { pc = 0x683fe5; continue; } // 684001: jne 0x683fe5
        pc = 0x684003; continue;
      case 0x684003:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 684003: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 684007: mov edx, dword ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 68400b: mov dword ptr [esp + 0x38], ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 68400f: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 684013: mov dword ptr [esp + 0x30], edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 684017: mov byte ptr [esp + 0x13], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68401c: call 0x68d020
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 684021: mov al, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684024: mov edx, dword ptr [esi + 0xb1]
        R.push(0x1); // 68402a: push 1
        R.push(0xffffffff); // 68402c: push -1
        R.push((R.eax >>> 0)); // 68402e: push eax
        R.eax = (R.m.u32(((R.edx + R.ebp) | 0) >>> 0)) | 0; // 68402f: mov eax, dword ptr [edx + ebp]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 684032: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 684035: lea ecx, [esp + 0x2c]
        R.push(0x0); // 684039: push 0
        R.push((R.ecx >>> 0)); // 68403b: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68403c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 68403e: mov eax, dword ptr [edx]
        R.push(0x3); // 684040: push 3
        R.push(0xffffffff); // 684042: push -1
        R.push(0xffffffff); // 684044: push -1
        R.push(0xffffffff); // 684046: push -1
        R.push(0xffffffff); // 684048: push -1
        R.push((R.ecx >>> 0)); // 68404a: push ecx
        R.push(0xffffffff); // 68404b: push -1
        R.push(0xffffffff); // 68404d: push -1
        R.push((R.eax >>> 0)); // 68404f: push eax
        R.ecx = (((R.esp + 0x4b) | 0)) | 0; // 684050: lea ecx, [esp + 0x4b]
        R.push(0x1); // 684054: push 1
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 684056: lea edx, [esp + 0x74]
        R.push((R.ecx >>> 0)); // 68405a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 68405b: mov ecx, dword ptr [0xae2a58]
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 684061: lea eax, [esp + 0x70]
        R.push((R.edx >>> 0)); // 684065: push edx
        R.push((R.eax >>> 0)); // 684066: push eax
        R.m.w8(((R.esp + 0x180) | 0) >>> 0, 0x2); // 684067: mov byte ptr [esp + 0x180], 2
        R.call(0x5acee0, { n: 18, thisEcx: true, calleeClean: true }); // 68406f: call 0x5acee0
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 684074: cmp ax, 3
        if (!R.zf) { pc = 0x6841ad; continue; } // 684078: jne 0x6841ad
        pc = 0x68407e; continue;
      case 0x68407e:
        R.push(0x0); // 68407e: push 0
        R.push(0xd); // 684080: push 0xd
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 684082: lea ecx, [esp + 0x58]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 684086: mov bl, al
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 684088: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68408d: mov ecx, dword ptr [esi + 4]
        R.m.w8(((R.esp + 0x138) | 0) >>> 0, 0x3); // 684090: mov byte ptr [esp + 0x138], 3
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 684098: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 68409a: lea ecx, [esp + 0x50]
        R.push((R.edx >>> 0)); // 68409e: push edx
        R.push(0x0); // 68409f: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6840a1: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 6840a6: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 6840ac: mov ecx, dword ptr [eax + ebp]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6840af: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 6840b1: lea ecx, [esp + 0x50]
        R.push((R.edx >>> 0)); // 6840b5: push edx
        R.push(0x1); // 6840b6: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6840b8: call 0x785790
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6840bd: movsx eax, word ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 6840c1: push eax
        R.push(0x2); // 6840c2: push 2
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 6840c4: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6840c8: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 6840cd: mov ecx, dword ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.ecx >>> 0)); // 6840d1: mov dword ptr [esp + 0x2a], ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6840d5: lea ecx, [esp + 0x20]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6840d9: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 6840de: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6840e0: test edi, edi
        if (R.zf) { pc = 0x684170; continue; } // 6840e2: je 0x684170
        pc = 0x6840e8; continue;
      case 0x6840e8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6840e8: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6840ea: mov al, bl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6840ec: mov dx, word ptr [edi + 0x2a]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 6840f0: lea ecx, [esp + 0x50]
        R.push((R.edx >>> 0)); // 6840f4: push edx
        R.push((R.eax >>> 0)); // 6840f5: push eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6840f6: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6840f8: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6840fd: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6840ff: mov al, bl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 684101: mov cx, word ptr [edi + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684105: inc bl
        R.push((R.ecx >>> 0)); // 684107: push ecx
        R.push((R.eax >>> 0)); // 684108: push eax
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 684109: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 68410d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684112: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 684118: mov eax, dword ptr [edi + 0x1c]
        R.sub(R.m.u32(((R.edx + R.ebp) | 0) >>> 0), (R.eax >>> 0), 32); // 68411b: cmp dword ptr [edx + ebp], eax
        if (!R.zf) { pc = 0x68413c; continue; } // 68411e: jne 0x68413c
        pc = 0x684120; continue;
      case 0x684120:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 684120: mov ecx, dword ptr [edi + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 684123: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684125: inc bl
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 684127: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 684129: lea ecx, [esp + 0x50]
        R.push((R.edx >>> 0)); // 68412d: push edx
        R.push((R.eax >>> 0)); // 68412e: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 68412f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 684134: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684136: inc bl
        R.push(0x1); // 684138: push 1
        pc = 0x684153; continue; // 68413a: jmp 0x684153
      case 0x68413c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68413c: mov eax, dword ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68413e: mov cl, bl
        R.push((R.eax >>> 0)); // 684140: push eax
        R.push((R.ecx >>> 0)); // 684141: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 684142: lea ecx, [esp + 0x58]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 684146: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 684148: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68414d: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68414f: inc bl
        R.push(0x0); // 684151: push 0
        pc = 0x684153; continue;
      case 0x684153:
        R.push((R.eax >>> 0)); // 684153: push eax
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 684154: lea ecx, [esp + 0x58]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 684158: call 0x785790
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 68415d: lea ecx, [esp + 0x20]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 684161: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 684166: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 684168: test edi, edi
        if (!R.zf) { pc = 0x6840e8; continue; } // 68416a: jne 0x6840e8
        pc = 0x684170; continue;
      case 0x684170:
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 684170: mov ecx, dword ptr [esi + 0xb1]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 684176: lea eax, [esp + 0x50]
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 68417a: mov edx, dword ptr [ecx + ebp]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 68417d: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 684183: push edx
        R.push((R.eax >>> 0)); // 684184: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 684185: call 0x7861e0
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68418a: mov ecx, dword ptr [esi + 0xb1]
        R.push(0x4); // 684190: push 4
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 684192: mov edx, dword ptr [ecx + ebp]
        R.ecx = (R.m.u32(((R.esp + 0x144) | 0) >>> 0)) | 0; // 684195: mov ecx, dword ptr [esp + 0x144]
        R.push((R.edx >>> 0)); // 68419c: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 68419d: call 0x68d0d0
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6841a2: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x140) | 0) >>> 0)) | 0; // 6841a6: mov edi, dword ptr [esp + 0x140]
        pc = 0x6841ad; continue;
      case 0x6841ad:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6841ad: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x138) | 0) >>> 0, 0x1); // 6841b1: mov byte ptr [esp + 0x138], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 6841b9: call 0x68d040
        pc = 0x6841be; continue;
      case 0x6841be:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6841be: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 6841bf: cmp bx, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6841c3: mov dword ptr [esp + 0x14], ebx
        if (R.cL) { pc = 0x683fa3; continue; } // 6841c7: jl 0x683fa3
        pc = 0x6841cd; continue;
      case 0x6841cd:
        R.ebp = (R.pop()) | 0; // 6841cd: pop ebp
        pc = 0x6841ce; continue;
      case 0x6841ce:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xff, 8); // 6841ce: cmp byte ptr [esi + 0x44], 0xff
        if (!R.zf) { pc = 0x6841ff; continue; } // 6841d2: jne 0x6841ff
        pc = 0x6841d4; continue;
      case 0x6841d4:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6841d4: mov eax, dword ptr [esi + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6841d7: xor bl, bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6841d9: test eax, eax
        if (R.cL) { pc = 0x6841ff; continue; } // 6841db: jl 0x6841ff
        pc = 0x6841dd; continue;
      case 0x6841dd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6841dd: xor eax, eax
        pc = 0x6841df; continue;
      case 0x6841df:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6841df: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6841e2: mov eax, dword ptr [ecx + eax*4]
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 6841e5: cmp byte ptr [eax + 0x43], 2
        if (!R.zf) { pc = 0x6841f3; continue; } // 6841e9: jne 0x6841f3
        pc = 0x6841eb; continue;
      case 0x6841eb:
        R.push((R.edi >>> 0)); // 6841eb: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 6841ec: mov ecx, eax
        R.call(0x683ee0, { n: 1, thisEcx: true, calleeClean: true }); // 6841ee: call 0x683ee0
        pc = 0x6841f3; continue;
      case 0x6841f3:
        R.ecx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 6841f3: mov ecx, dword ptr [esi + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6841f6: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6841f8: movsx eax, bl
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6841fb: cmp eax, ecx
        if (R.cLE) { pc = 0x6841df; continue; } // 6841fd: jle 0x6841df
        pc = 0x6841ff; continue;
      case 0x6841ff:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6841ff: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x134) | 0) >>> 0, 0xffffffff); // 684203: mov dword ptr [esp + 0x134], 0xffffffff
        R.call(0x68d040, { n: 75, thisEcx: true, calleeClean: false }); // 68420e: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x12c) | 0) >>> 0)) | 0; // 684213: mov ecx, dword ptr [esp + 0x12c]
        R.edi = (R.pop()) | 0; // 68421a: pop edi
        R.esi = (R.pop()) | 0; // 68421b: pop esi
        R.ebx = (R.pop()) | 0; // 68421c: pop ebx
        /* fs */ // 68421d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x12c, 32)) | 0; // 684224: add esp, 0x12c
        return R.ret(1); // 68422a: ret 4
      default: throw new Error(`f_683ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
