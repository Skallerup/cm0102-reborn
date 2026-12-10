// 0x7b0050 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 53e990=5, 5407e0=3, 54a110=0t, 54c5b0=2tc, 54c770=2tc, 5a8f60=0, 5acbe0=9tc, 5cc7d0=0, 5e8290=9, 68d020=0t, 68d040=0t, 68d1b0=0t, 6e2f20=17, 795750=2tc, 7a7eb0=1c, 7bca90=3, 7e4920=2, 846920=6tcf, 8cca10=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7b0050(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7b0050;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7b0050:
        R.push(0xffffffff); // 7b0050: push -1
        R.push(0x95f412); // 7b0052: push 0x95f412
        R.eax = (0) | 0; // 7b0057: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7b005d: push eax
        /* fs */ // 7b005e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x290, 32)) | 0; // 7b0065: sub esp, 0x290
        R.push((R.ebx >>> 0)); // 7b006b: push ebx
        R.push((R.ebp >>> 0)); // 7b006c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7b006d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7b006f: push esi
        R.push((R.edi >>> 0)); // 7b0070: push edi
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 7b0071: lea ecx, [esp + 0x68]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b0075: call 0x54a110
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b007a: xor esi, esi
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 7b007c: lea ecx, [esp + 0x70]
        R.m.w32(((R.esp + 0x2a8) | 0) >>> 0, (R.esi >>> 0)); // 7b0080: mov dword ptr [esp + 0x2a8], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b0087: call 0x54a110
        R.eax = (R.m.u32(((R.ebp + 0x180) | 0) >>> 0)) | 0; // 7b008c: mov eax, dword ptr [ebp + 0x180]
        R.m.w32(((R.esp + 0x2a8) | 0) >>> 0, 0x1); // 7b0092: mov dword ptr [esp + 0x2a8], 1
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b009d: cmp eax, -1
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.esi >>> 0)); // 7b00a0: mov dword ptr [esp + 0x40], esi
        if (R.cLE) { pc = 0x7b0100; continue; } // 7b00a4: jle 0x7b0100
        pc = 0x7b00a6; continue;
      case 0x7b00a6:
        R.edx = (R.m.u32(((R.ebp + 0x17c) | 0) >>> 0)) | 0; // 7b00a6: mov edx, dword ptr [ebp + 0x17c]
        R.ecx = (((R.ebp + 0x184) | 0)) | 0; // 7b00ac: lea ecx, [ebp + 0x184]
        R.push((R.ecx >>> 0)); // 7b00b2: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x178) | 0) >>> 0)) | 0; // 7b00b3: mov ecx, dword ptr [ebp + 0x178]
        R.push((R.edx >>> 0)); // 7b00b9: push edx
        R.edx = (R.m.u32(((R.ebp + 0x174) | 0) >>> 0)) | 0; // 7b00ba: mov edx, dword ptr [ebp + 0x174]
        R.push((R.ecx >>> 0)); // 7b00c0: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b00c1: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7b00c4: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7b00c5: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b00c8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b00cb: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7b00d0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7b00d3: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7b00d4: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b00d9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b00dc: test eax, eax
        if (R.zf) { pc = 0x7b0100; continue; } // 7b00de: je 0x7b0100
        pc = 0x7b00e0; continue;
      case 0x7b00e0:
        R.eax = (R.m.u32(((R.ebp + 0x180) | 0) >>> 0)) | 0; // 7b00e0: mov eax, dword ptr [ebp + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b00e6: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b00ec: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b00ef: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b00f2: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b00f5: lea eax, [ecx + eax*2]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b00f8: cmp eax, esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 7b00fa: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x7b0136; continue; } // 7b00fe: jne 0x7b0136
        pc = 0x7b0100; continue;
      case 0x7b0100:
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 7b0100: lea edx, [esp + 0xa0]
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7b0107: lea eax, [esp + 0x1a0]
        R.push((R.edx >>> 0)); // 7b010e: push edx
        R.push((R.eax >>> 0)); // 7b010f: push eax
        R.push((R.esi >>> 0)); // 7b0110: push esi
        R.push((R.esi >>> 0)); // 7b0111: push esi
        R.push(0xa701b0); // 7b0112: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b0117: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b011c: add esp, 0x14
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 7b011f: lea ecx, [esp + 0xa0]
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7b0126: lea edx, [esp + 0x1a0]
        R.push(0x4bc); // 7b012d: push 0x4bc
        R.push((R.ecx >>> 0)); // 7b0132: push ecx
        R.push((R.edx >>> 0)); // 7b0133: push edx
        pc = 0x7b0175; continue; // 7b0134: jmp 0x7b0175
      case 0x7b0136:
        R.ebx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7b0136: mov ebx, dword ptr [eax + 0x39]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7b0139: cmp ebx, esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 7b013b: mov dword ptr [esp + 0x34], ebx
        if (!R.zf) { pc = 0x7b01aa; continue; } // 7b013f: jne 0x7b01aa
        pc = 0x7b0141; continue;
      case 0x7b0141:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7b0141: lea eax, [esp + 0x1a0]
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 7b0148: lea ecx, [esp + 0xa0]
        R.push((R.eax >>> 0)); // 7b014f: push eax
        R.push((R.ecx >>> 0)); // 7b0150: push ecx
        R.push((R.esi >>> 0)); // 7b0151: push esi
        R.push((R.esi >>> 0)); // 7b0152: push esi
        R.push(0xa701b0); // 7b0153: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b0158: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b015d: add esp, 0x14
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7b0160: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 7b0167: lea eax, [esp + 0xa0]
        R.push(0x4c6); // 7b016e: push 0x4c6
        R.push((R.edx >>> 0)); // 7b0173: push edx
        R.push((R.eax >>> 0)); // 7b0174: push eax
        pc = 0x7b0175; continue;
      case 0x7b0175:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7b0175: call 0x90d130
        R.push((R.eax >>> 0)); // 7b017a: push eax
        R.push(0x9870e8); // 7b017b: push 0x9870e8
        R.push(0xae24d0); // 7b0180: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7b0185: call 0x944c9f
        R.push((R.esi >>> 0)); // 7b018a: push esi
        R.push(0xae24d0); // 7b018b: push 0xae24d0
        R.push(0x9870e0); // 7b0190: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7b0195: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7b019a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7b019d: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b01a3: xor eax, eax
        pc = 0x7b0e18; continue; // 7b01a5: jmp 0x7b0e18
      case 0x7b01aa:
        R.push((R.esi >>> 0)); // 7b01aa: push esi
        R.push((R.esi >>> 0)); // 7b01ab: push esi
        R.push((R.ebx >>> 0)); // 7b01ac: push ebx
        R.call(0x7bca90, { n: 3, thisEcx: false, calleeClean: false }); // 7b01ad: call 0x7bca90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b01b2: add esp, 0xc
        R.sub((R.eax >>> 0), 0x6d6, 32); // 7b01b5: cmp eax, 0x6d6
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7b01ba: mov dword ptr [esp + 0x3c], eax
        if (!R.cL) { pc = 0x7b01ca; continue; } // 7b01be: jge 0x7b01ca
        pc = 0x7b01c0; continue;
      case 0x7b01c0:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x6d6); // 7b01c0: mov dword ptr [esp + 0x3c], 0x6d6
        pc = 0x7b01d9; continue; // 7b01c8: jmp 0x7b01d9
      case 0x7b01ca:
        R.sub((R.eax >>> 0), 0x88b8, 32); // 7b01ca: cmp eax, 0x88b8
        if (R.cLE) { pc = 0x7b01d9; continue; } // 7b01cf: jle 0x7b01d9
        pc = 0x7b01d1; continue;
      case 0x7b01d1:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x88b8); // 7b01d1: mov dword ptr [esp + 0x3c], 0x88b8
        pc = 0x7b01d9; continue;
      case 0x7b01d9:
        R.eax = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b01d9: mov eax, dword ptr [ebp + 0x1ee]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b01df: cmp eax, esi
        if (R.zf) { pc = 0x7b01f2; continue; } // 7b01e1: je 0x7b01f2
        pc = 0x7b01e3; continue;
      case 0x7b01e3:
        R.push((R.eax >>> 0)); // 7b01e3: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7b01e4: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b01e9: add esp, 4
        R.m.w32(((R.ebp + 0x1ee) | 0) >>> 0, (R.esi >>> 0)); // 7b01ec: mov dword ptr [ebp + 0x1ee], esi
        pc = 0x7b01f2; continue;
      case 0x7b01f2:
        R.edi = (((R.ebp + 0x1c6) | 0)) | 0; // 7b01f2: lea edi, [ebp + 0x1c6]
        R.ecx = (0xa) | 0; // 7b01f8: mov ecx, 0xa
        R.eax = (0x7fffffff) | 0; // 7b01fd: mov eax, 0x7fffffff
        R.m.w32(((R.ebp + 0x1f2) | 0) >>> 0, (R.esi >>> 0)); // 7b0202: mov dword ptr [ebp + 0x1f2], esi
        R.m.w32(((R.ebp + 0x1f6) | 0) >>> 0, (R.esi >>> 0)); // 7b0208: mov dword ptr [ebp + 0x1f6], esi
        R.m.w32(((R.ebp + 0x2a4) | 0) >>> 0, (R.esi >>> 0)); // 7b020e: mov dword ptr [ebp + 0x2a4], esi
        R.str('rep stosd'); // 7b0214: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.ebp + 0x19d) | 0) >>> 0)) | 0; // 7b0216: mov eax, dword ptr [ebp + 0x19d]
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.esi >>> 0)); // 7b021c: mov dword ptr [esp + 0x8c], esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b0223: cmp eax, esi
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.esi >>> 0)); // 7b0225: mov dword ptr [esp + 0x88], esi
        if (R.zf) { pc = 0x7b033d; continue; } // 7b022c: je 0x7b033d
        pc = 0x7b0232; continue;
      case 0x7b0232:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b0232: lea ecx, [esp + 0x48]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7b0236: call 0x68d020
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7b023b: lea ecx, [esp + 0x20]
        R.push(0x1); // 7b023f: push 1
        R.push((R.ecx >>> 0)); // 7b0241: push ecx
        R.ecx = (0xae2c90) | 0; // 7b0242: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x2); // 7b0247: mov byte ptr [esp + 0x2b0], 2
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7b024f: call 0x54c5b0
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7b0254: lea edx, [esp + 0x2c]
        R.push(0x8); // 7b0258: push 8
        R.push((R.edx >>> 0)); // 7b025a: push edx
        R.ecx = (0xae2c90) | 0; // 7b025b: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x3); // 7b0260: mov byte ptr [esp + 0x2b0], 3
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 7b0268: call 0x54c770
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b026d: mov si, word ptr [eax + 2]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7b0271: lea eax, [esp + 0x40]
        R.push(0x8); // 7b0275: push 8
        R.push((R.eax >>> 0)); // 7b0277: push eax
        R.ecx = (0xae2c90) | 0; // 7b0278: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x2b0) | 0) >>> 0, 0x4); // 7b027d: mov byte ptr [esp + 0x2b0], 4
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 7b0285: call 0x54c770
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7b028a: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b028c: mov ax, word ptr [eax]
        R.push(0x1); // 7b028f: push 1
        R.push(0xfffffffe); // 7b0291: push -2
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 7b0293: lea ecx, [esp + 0x50]
        R.push(0xffffffff); // 7b0297: push -1
        R.push((R.ecx >>> 0)); // 7b0299: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7b029a: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 7b029e: push edx
        R.push((R.esi >>> 0)); // 7b029f: push esi
        R.push((R.eax >>> 0)); // 7b02a0: push eax
        R.eax = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 7b02a1: mov eax, dword ptr [esp + 0x3e]
        R.push((R.eax >>> 0)); // 7b02a5: push eax
        R.push((R.ecx >>> 0)); // 7b02a6: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7b02a7: mov ecx, dword ptr [0xae2a58]
        R.m.w8(((R.esp + 0x2cc) | 0) >>> 0, 0x5); // 7b02ad: mov byte ptr [esp + 0x2cc], 5
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 7b02b5: call 0x5acbe0
        R.sub(R.m.u16(((R.esp + 0x48) | 0) >>> 0), 0x0, 16); // 7b02ba: cmp word ptr [esp + 0x48], 0
        R.m.w8(((R.esp + 0x2a8) | 0) >>> 0, 0x3); // 7b02c0: mov byte ptr [esp + 0x2a8], 3
        if (R.zf) { pc = 0x7b030a; continue; } // 7b02c8: je 0x7b030a
        pc = 0x7b02ca; continue;
      case 0x7b02ca:
        R.edx = (R.m.u32(((R.esp + 0x4a) | 0) >>> 0)) | 0; // 7b02ca: mov edx, dword ptr [esp + 0x4a]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b02ce: lea ecx, [esp + 0x48]
        R.m.w32(((R.esp + 0x52) | 0) >>> 0, (R.edx >>> 0)); // 7b02d2: mov dword ptr [esp + 0x52], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7b02d6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b02db: test eax, eax
        if (R.zf) { pc = 0x7b030a; continue; } // 7b02dd: je 0x7b030a
        pc = 0x7b02df; continue;
      case 0x7b02df:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 7b02df: cmp byte ptr [eax + 0x43], 0xff
        if (R.zf) { pc = 0x7b02f4; continue; } // 7b02e3: je 0x7b02f4
        pc = 0x7b02e5; continue;
      case 0x7b02e5:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b02e5: lea ecx, [esp + 0x48]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7b02e9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b02ee: test eax, eax
        if (!R.zf) { pc = 0x7b02df; continue; } // 7b02f0: jne 0x7b02df
        pc = 0x7b02f2; continue;
      case 0x7b02f2:
        pc = 0x7b030a; continue; // 7b02f2: jmp 0x7b030a
      case 0x7b02f4:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 7b02f4: mov ecx, dword ptr [eax + 0x1c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7b02f7: cmp ecx, ebx
        if (!R.zf) { pc = 0x7b0300; continue; } // 7b02f9: jne 0x7b0300
        pc = 0x7b02fb; continue;
      case 0x7b02fb:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 7b02fb: mov eax, dword ptr [eax + 0x20]
        pc = 0x7b0302; continue; // 7b02fe: jmp 0x7b0302
      case 0x7b0300:
        R.eax = ((R.ecx >>> 0)) | 0; // 7b0300: mov eax, ecx
        pc = 0x7b0302; continue;
      case 0x7b0302:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0302: test eax, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 7b0304: mov dword ptr [esp + 0x40], eax
        if (!R.zf) { pc = 0x7b0322; continue; } // 7b0308: jne 0x7b0322
        pc = 0x7b030a; continue;
      case 0x7b030a:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b030a: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x2a8) | 0) >>> 0, 0x1); // 7b030e: mov byte ptr [esp + 0x2a8], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7b0316: call 0x68d040
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b031b: xor eax, eax
        pc = 0x7b0e18; continue; // 7b031d: jmp 0x7b0e18
      case 0x7b0322:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7b0322: mov eax, dword ptr [eax]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b0324: lea ecx, [esp + 0x48]
        R.m.w32(((R.ebp + 0x1a1) | 0) >>> 0, (R.eax >>> 0)); // 7b0328: mov dword ptr [ebp + 0x1a1], eax
        R.m.w8(((R.esp + 0x2a8) | 0) >>> 0, 0x1); // 7b032e: mov byte ptr [esp + 0x2a8], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7b0336: call 0x68d040
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b033b: xor esi, esi
        pc = 0x7b033d; continue;
      case 0x7b033d:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7b033d: mov ecx, dword ptr [0xae2364]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b0343: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7b0345: cmp ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7b0347: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x7b0a28; continue; } // 7b034b: jle 0x7b0a28
        pc = 0x7b0351; continue;
      case 0x7b0351:
        pc = 0x7b0357; continue; // 7b0351: jmp 0x7b0357
      case 0x7b0353:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0353: mov ebx, dword ptr [esp + 0x34]
        pc = 0x7b0357; continue;
      case 0x7b0357:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0357: lea ecx, [eax + eax*4]
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7b035a: mov edi, dword ptr [esp + 0x40]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7b035e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7b0361: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0367: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b036a: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 7b036f: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 7b0372: push esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 7b0373: mov dword ptr [esp + 0x30], esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7b0377: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b037c: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 7b037e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7b039d; continue; } // 7b0383: je 0x7b039d
        pc = 0x7b0385; continue;
      case 0x7b0385:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7b0385: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7b0388: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7b038e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7b0391: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b0394: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b0396: add edx, eax
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 7b0398: lea ecx, [edx + ecx*4]
        pc = 0x7b039f; continue; // 7b039b: jmp 0x7b039f
      case 0x7b039d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7b039d: xor ecx, ecx
        pc = 0x7b039f; continue;
      case 0x7b039f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b039f: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7b03a2: cmp al, 0xb
        if (R.zf) { pc = 0x7b03b6; continue; } // 7b03a4: je 0x7b03b6
        pc = 0x7b03a6; continue;
      case 0x7b03a6:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7b03a6: cmp al, 0xf
        if (R.zf) { pc = 0x7b03b6; continue; } // 7b03a8: je 0x7b03b6
        pc = 0x7b03aa; continue;
      case 0x7b03aa:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 7b03aa: cmp al, 0xc
        if (R.zf) { pc = 0x7b03b6; continue; } // 7b03ac: je 0x7b03b6
        pc = 0x7b03ae; continue;
      case 0x7b03ae:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 7b03ae: cmp al, 0xd
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b03b0: jne 0x7b0a0f
        pc = 0x7b03b6; continue;
      case 0x7b03b6:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7b03b6: cmp ecx, ebx
        if (R.zf) { pc = 0x7b0a0f; continue; } // 7b03b8: je 0x7b0a0f
        pc = 0x7b03be; continue;
      case 0x7b03be:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7b03be: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b03c1: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7b03c3: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x7b0a0f; continue; } // 7b03c7: je 0x7b0a0f
        pc = 0x7b03cd; continue;
      case 0x7b03cd:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 7b03cd: mov ecx, dword ptr [0xb7434c]
        R.push((R.esi >>> 0)); // 7b03d3: push esi
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 7b03d4: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7b03d9: test al, al
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b03db: jne 0x7b0a0f
        pc = 0x7b03e1; continue;
      case 0x7b03e1:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x10, 8); // 7b03e1: cmp byte ptr [esi + 0x3d], 0x10
        if (R.zf) { pc = 0x7b0a0f; continue; } // 7b03e5: je 0x7b0a0f
        pc = 0x7b03eb; continue;
      case 0x7b03eb:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7b03eb: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 7b03f1: push 0
        R.push((R.esi >>> 0)); // 7b03f3: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 7b03f4: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b03f9: test eax, eax
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b03fb: jne 0x7b0a0f
        pc = 0x7b0401; continue;
      case 0x7b0401:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7b0401: test edi, edi
        if (R.zf) { pc = 0x7b040e; continue; } // 7b0403: je 0x7b040e
        pc = 0x7b0405; continue;
      case 0x7b0405:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 7b0405: cmp dword ptr [esi + 0x39], edi
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b0408: jne 0x7b0a0f
        pc = 0x7b040e; continue;
      case 0x7b040e:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7b040e: mov edi, dword ptr [esp + 0x2c]
        R.push(0x1f4); // 7b0412: push 0x1f4
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 7b0417: mov eax, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b041a: mov cl, byte ptr [eax + 0x36]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b041d: mov bl, byte ptr [eax + 0x1b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0420: mov dl, byte ptr [eax + 0x3f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b0423: add cl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0425: mov bl, byte ptr [eax + 0x44]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b0428: mov byte ptr [esp + 0x17], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b042c: mov cl, byte ptr [eax + 0x3d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b042f: add bl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0431: mov dl, byte ptr [eax + 0x3c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b0434: add bl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0436: mov cl, byte ptr [eax + 0x2e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b0439: add bl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b043b: add bl, cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b043d: call 0x90cfc0
        R.push(0x1f4); // 7b0442: push 0x1f4
        R.esi = ((R.eax >>> 0)) | 0; // 7b0447: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b0449: call 0x90cfc0
        R.push(0x0); // 7b044e: push 0
        R.push(0x0); // 7b0450: push 0
        R.push(0x0); // 7b0452: push 0
        R.push(0x0); // 7b0454: push 0
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7b0456: mov ecx, dword ptr [esp + 0x38]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7b045a: sub esi, eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 7b045c: mov eax, dword ptr [esp + 0x50]
        R.push(0x0); // 7b0460: push 0
        R.push(0x0); // 7b0462: push 0
        R.push(0xffffffff); // 7b0464: push -1
        R.push((R.eax >>> 0)); // 7b0466: push eax
        R.push(0x0); // 7b0467: push 0
        R.push(0x0); // 7b0469: push 0
        R.push(0x1e82); // 7b046b: push 0x1e82
        R.push(0x0); // 7b0470: push 0
        R.push(0x0); // 7b0472: push 0
        R.push((R.ecx >>> 0)); // 7b0474: push ecx
        R.push((R.edi >>> 0)); // 7b0475: push edi
        R.call(0x6e2f20, { n: 17, thisEcx: false, calleeClean: false }); // 7b0476: call 0x6e2f20
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 7b047b: add esp, 0x44
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7b047e: add esi, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x4b, 8); // 7b0480: cmp bl, 0x4b
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b0483: mov dword ptr [esp + 0x18], esi
        if (R.cLE) { pc = 0x7b049c; continue; } // 7b0487: jle 0x7b049c
        pc = 0x7b0489; continue;
      case 0x7b0489:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x1e, 8); // 7b0489: cmp byte ptr [esp + 0x13], 0x1e
        if (R.cLE) { pc = 0x7b049c; continue; } // 7b048e: jle 0x7b049c
        pc = 0x7b0490; continue;
      case 0x7b0490:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b0490: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.2; // 7b0494: fmul qword ptr [0x968978]
        pc = 0x7b04ca; continue; // 7b049a: jmp 0x7b04ca
      case 0x7b049c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x41, 8); // 7b049c: cmp bl, 0x41
        if (R.cLE) { pc = 0x7b04b4; continue; } // 7b049f: jle 0x7b04b4
        pc = 0x7b04a1; continue;
      case 0x7b04a1:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x18, 8); // 7b04a1: cmp byte ptr [esp + 0x13], 0x18
        if (R.cLE) { pc = 0x7b04b4; continue; } // 7b04a6: jle 0x7b04b4
        pc = 0x7b04a8; continue;
      case 0x7b04a8:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b04a8: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.1; // 7b04ac: fmul qword ptr [0x9689c0]
        pc = 0x7b04ca; continue; // 7b04b2: jmp 0x7b04ca
      case 0x7b04b4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 7b04b4: cmp bl, 0x32
        if (R.cLE) { pc = 0x7b04d5; continue; } // 7b04b7: jle 0x7b04d5
        pc = 0x7b04b9; continue;
      case 0x7b04b9:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x18, 8); // 7b04b9: cmp byte ptr [esp + 0x13], 0x18
        if (R.cLE) { pc = 0x7b04d5; continue; } // 7b04be: jle 0x7b04d5
        pc = 0x7b04c0; continue;
      case 0x7b04c0:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b04c0: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.05; // 7b04c4: fmul qword ptr [0x9689b8]
        pc = 0x7b04ca; continue;
      case 0x7b04ca:
        R.ftol(); // 7b04ca: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 7b04cf: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b04d1: mov dword ptr [esp + 0x18], esi
        pc = 0x7b04d5; continue;
      case 0x7b04d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b04d5: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7b04d9: cmp al, 0xf
        if (!R.cL) { pc = 0x7b04e9; continue; } // 7b04db: jge 0x7b04e9
        pc = 0x7b04dd; continue;
      case 0x7b04dd:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b04dd: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.75; // 7b04e1: fmul qword ptr [0x969040]
        pc = 0x7b04f7; continue; // 7b04e7: jmp 0x7b04f7
      case 0x7b04e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7b04e9: cmp al, 0x14
        if (!R.cL) { pc = 0x7b0502; continue; } // 7b04eb: jge 0x7b0502
        pc = 0x7b04ed; continue;
      case 0x7b04ed:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b04ed: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.95; // 7b04f1: fmul qword ptr [0x9689d0]
        pc = 0x7b04f7; continue;
      case 0x7b04f7:
        R.ftol(); // 7b04f7: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 7b04fc: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b04fe: mov dword ptr [esp + 0x18], esi
        pc = 0x7b0502; continue;
      case 0x7b0502:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 7b0502: cmp bl, 0x19
        if (!R.cL) { pc = 0x7b0513; continue; } // 7b0505: jge 0x7b0513
        pc = 0x7b0507; continue;
      case 0x7b0507:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b0507: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.85; // 7b050b: fmul qword ptr [0x969520]
        pc = 0x7b0522; continue; // 7b0511: jmp 0x7b0522
      case 0x7b0513:
        R.sub(((R.ebx >>> 0) & 0xff), 0x28, 8); // 7b0513: cmp bl, 0x28
        if (!R.cL) { pc = 0x7b052d; continue; } // 7b0516: jge 0x7b052d
        pc = 0x7b0518; continue;
      case 0x7b0518:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b0518: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.95; // 7b051c: fmul qword ptr [0x9689d0]
        pc = 0x7b0522; continue;
      case 0x7b0522:
        R.ftol(); // 7b0522: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 7b0527: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b0529: mov dword ptr [esp + 0x18], esi
        pc = 0x7b052d; continue;
      case 0x7b052d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b052d: mov al, byte ptr [edi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 7b0530: cmp al, 0x22
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0532: mov byte ptr [esp + 0x1f], al
        if (R.cLE) { pc = 0x7b054d; continue; } // 7b0536: jle 0x7b054d
        pc = 0x7b0538; continue;
      case 0x7b0538:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b0538: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.85; // 7b053c: fmul qword ptr [0x969520]
        R.ftol(); // 7b0542: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 7b0547: mov esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b0549: mov dword ptr [esp + 0x18], esi
        pc = 0x7b054d; continue;
      case 0x7b054d:
        R.sub(R.m.u8(((R.esp + 0x1f) | 0) >>> 0), 0x19, 8); // 7b054d: cmp byte ptr [esp + 0x1f], 0x19
        if (!R.cL) { pc = 0x7b06c4; continue; } // 7b0552: jge 0x7b06c4
        pc = 0x7b0558; continue;
      case 0x7b0558:
        R.push(0x1f4); // 7b0558: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b055d: call 0x90cfc0
        R.push(0x1f4); // 7b0562: push 0x1f4
        R.edi = ((R.eax >>> 0)) | 0; // 7b0567: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b0569: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7b056e: mov edx, dword ptr [esp + 0x40]
        R.push(0x0); // 7b0572: push 0
        R.push(0x0); // 7b0574: push 0
        R.push(0x0); // 7b0576: push 0
        R.push(0x0); // 7b0578: push 0
        R.push(0x0); // 7b057a: push 0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7b057c: mov ecx, dword ptr [esp + 0x48]
        R.push(0x0); // 7b0580: push 0
        R.push(0xffffffff); // 7b0582: push -1
        R.push((R.edx >>> 0)); // 7b0584: push edx
        R.push(0x0); // 7b0585: push 0
        R.push(0x0); // 7b0587: push 0
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7b0589: sub edi, eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 7b058b: mov eax, dword ptr [esp + 0x50]
        R.push(0x1f00); // 7b058f: push 0x1f00
        R.push(0x0); // 7b0594: push 0
        R.push(0x0); // 7b0596: push 0
        R.push((R.eax >>> 0)); // 7b0598: push eax
        R.push((R.ecx >>> 0)); // 7b0599: push ecx
        R.call(0x6e2f20, { n: 17, thisEcx: false, calleeClean: false }); // 7b059a: call 0x6e2f20
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7b059f: add edi, eax
        R.eax = (R.m.u32(((R.ebp + 0x199) | 0) >>> 0)) | 0; // 7b05a1: mov eax, dword ptr [ebp + 0x199]
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 7b05a7: add esp, 0x44
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b05aa: mov dword ptr [esp + 0x14], edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b05ae: test eax, eax
        if (R.zf) { pc = 0x7b0614; continue; } // 7b05b0: je 0x7b0614
        pc = 0x7b05b2; continue;
      case 0x7b05b2:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b05b2: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b05b6: movsx eax, word ptr [edx + 7]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7b05ba: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7b05bd: lea edx, [eax + ecx*8]
        R.eax = (0x55555556) | 0; // 7b05c0: mov eax, 0x55555556
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 7b05c5: lea ecx, [edi + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 7b05c8: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7b05ca: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 7b05cc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7b05ce: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b05d1: add edx, eax
        R.sub((R.esi >>> 0), 0x1482, 32); // 7b05d3: cmp esi, 0x1482
        R.edi = ((R.edx >>> 0)) | 0; // 7b05d9: mov edi, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b05db: mov dword ptr [esp + 0x14], edi
        if (!R.cL) { pc = 0x7b05ed; continue; } // 7b05df: jge 0x7b05ed
        pc = 0x7b05e1; continue;
      case 0x7b05e1:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b05e1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 7b05e5: fmul qword ptr [0x969520]
        pc = 0x7b0609; continue; // 7b05eb: jmp 0x7b0609
      case 0x7b05ed:
        R.sub((R.esi >>> 0), 0x1b58, 32); // 7b05ed: cmp esi, 0x1b58
        if (!R.cL) { pc = 0x7b0614; continue; } // 7b05f3: jge 0x7b0614
        pc = 0x7b05f5; continue;
      case 0x7b05f5:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7b05f5: mov ecx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.ecx + 0x18) | 0) >>> 0), 0x13, 8); // 7b05f9: cmp byte ptr [ecx + 0x18], 0x13
        if (R.cLE) { pc = 0x7b0614; continue; } // 7b05fd: jle 0x7b0614
        pc = 0x7b05ff; continue;
      case 0x7b05ff:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b05ff: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 7b0603: fmul qword ptr [0x9689d8]
        pc = 0x7b0609; continue;
      case 0x7b0609:
        R.ftol(); // 7b0609: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b060e: mov edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b0610: mov dword ptr [esp + 0x14], edi
        pc = 0x7b0614; continue;
      case 0x7b0614:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0614: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7b0618: cmp al, 0xf
        if (!R.cL) { pc = 0x7b0628; continue; } // 7b061a: jge 0x7b0628
        pc = 0x7b061c; continue;
      case 0x7b061c:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b061c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 7b0620: fmul qword ptr [0x969040]
        pc = 0x7b0636; continue; // 7b0626: jmp 0x7b0636
      case 0x7b0628:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7b0628: cmp al, 0x18
        if (!R.cL) { pc = 0x7b0641; continue; } // 7b062a: jge 0x7b0641
        pc = 0x7b062c; continue;
      case 0x7b062c:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b062c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 7b0630: fmul qword ptr [0x9689d0]
        pc = 0x7b0636; continue;
      case 0x7b0636:
        R.ftol(); // 7b0636: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b063b: mov edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b063d: mov dword ptr [esp + 0x14], edi
        pc = 0x7b0641; continue;
      case 0x7b0641:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 7b0641: cmp bl, 0x1e
        if (!R.cL) { pc = 0x7b0652; continue; } // 7b0644: jge 0x7b0652
        pc = 0x7b0646; continue;
      case 0x7b0646:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0646: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 7b064a: fmul qword ptr [0x969040]
        pc = 0x7b0661; continue; // 7b0650: jmp 0x7b0661
      case 0x7b0652:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2d, 8); // 7b0652: cmp bl, 0x2d
        if (!R.cL) { pc = 0x7b066c; continue; } // 7b0655: jge 0x7b066c
        pc = 0x7b0657; continue;
      case 0x7b0657:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0657: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 7b065b: fmul qword ptr [0x9689d8]
        pc = 0x7b0661; continue;
      case 0x7b0661:
        R.ftol(); // 7b0661: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b0666: mov edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b0668: mov dword ptr [esp + 0x14], edi
        pc = 0x7b066c; continue;
      case 0x7b066c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b066c: mov al, byte ptr [esp + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4b, 8); // 7b0670: cmp bl, 0x4b
        if (R.cLE) { pc = 0x7b068c; continue; } // 7b0673: jle 0x7b068c
        pc = 0x7b0675; continue;
      case 0x7b0675:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 7b0675: cmp al, 0x1e
        if (R.cLE) { pc = 0x7b068c; continue; } // 7b0677: jle 0x7b068c
        pc = 0x7b0679; continue;
      case 0x7b0679:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0679: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.2; // 7b067d: fmul qword ptr [0x968978]
        R.ftol(); // 7b0683: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b0688: mov edi, eax
        pc = 0x7b06c6; continue; // 7b068a: jmp 0x7b06c6
      case 0x7b068c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x41, 8); // 7b068c: cmp bl, 0x41
        if (R.cLE) { pc = 0x7b06a8; continue; } // 7b068f: jle 0x7b06a8
        pc = 0x7b0691; continue;
      case 0x7b0691:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7b0691: cmp al, 0x18
        if (R.cLE) { pc = 0x7b06a8; continue; } // 7b0693: jle 0x7b06a8
        pc = 0x7b0695; continue;
      case 0x7b0695:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0695: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 7b0699: fmul qword ptr [0x9689c0]
        R.ftol(); // 7b069f: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b06a4: mov edi, eax
        pc = 0x7b06c6; continue; // 7b06a6: jmp 0x7b06c6
      case 0x7b06a8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 7b06a8: cmp bl, 0x32
        if (R.cLE) { pc = 0x7b06ca; continue; } // 7b06ab: jle 0x7b06ca
        pc = 0x7b06ad; continue;
      case 0x7b06ad:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 7b06ad: cmp al, 0x18
        if (R.cLE) { pc = 0x7b06ca; continue; } // 7b06af: jle 0x7b06ca
        pc = 0x7b06b1; continue;
      case 0x7b06b1:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b06b1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 7b06b5: fmul qword ptr [0x9689b8]
        R.ftol(); // 7b06bb: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 7b06c0: mov edi, eax
        pc = 0x7b06c6; continue; // 7b06c2: jmp 0x7b06c6
      case 0x7b06c4:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b06c4: xor edi, edi
        pc = 0x7b06c6; continue;
      case 0x7b06c6:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b06c6: mov dword ptr [esp + 0x14], edi
        pc = 0x7b06ca; continue;
      case 0x7b06ca:
        R.eax = (R.m.u32(((R.ebp + 0x199) | 0) >>> 0)) | 0; // 7b06ca: mov eax, dword ptr [ebp + 0x199]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b06d0: test eax, eax
        if (R.zf) { pc = 0x7b06e7; continue; } // 7b06d2: je 0x7b06e7
        pc = 0x7b06d4; continue;
      case 0x7b06d4:
        R.sub(R.m.u8(((R.esp + 0x1f) | 0) >>> 0), 0x18, 8); // 7b06d4: cmp byte ptr [esp + 0x1f], 0x18
        if (R.cLE) { pc = 0x7b06e7; continue; } // 7b06d9: jle 0x7b06e7
        pc = 0x7b06db; continue;
      case 0x7b06db:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b06db: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b06dd: xor edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7b06df: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7b06e3: mov dword ptr [esp + 0x14], edi
        pc = 0x7b06e7; continue;
      case 0x7b06e7:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7b06e7: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b06eb: test eax, eax
        if (!R.zf) { pc = 0x7b0751; continue; } // 7b06ed: jne 0x7b0751
        pc = 0x7b06ef; continue;
      case 0x7b06ef:
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 7b06ef: fild dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.6; // 7b06f3: fmul qword ptr [0x968e48]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b06f9: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7b06fd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b06ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b0701: test ah, 0x41
        if (R.zf) { pc = 0x7b071b; continue; } // 7b0704: je 0x7b071b
        pc = 0x7b0706; continue;
      case 0x7b0706:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0706: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7b070a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b070c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b070e: test ah, 0x41
        R.fpop(); // 7b0711: fstp st(0)
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b0713: jne 0x7b0a0f
        pc = 0x7b0719; continue;
      case 0x7b0719:
        pc = 0x7b071d; continue; // 7b0719: jmp 0x7b071d
      case 0x7b071b:
        R.fpop(); // 7b071b: fstp st(0)
        pc = 0x7b071d; continue;
      case 0x7b071d:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7b071d: mov edx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0723: mov eax, dword ptr [esp + 0x34]
        R.push(0x0); // 7b0727: push 0
        R.push(0x1); // 7b0729: push 1
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 7b072b: mov ecx, dword ptr [edx + 0x856]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0731: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 7b0735: push 0
        R.push(0x1); // 7b0737: push 1
        R.push((R.eax >>> 0)); // 7b0739: push eax
        R.push((R.edx >>> 0)); // 7b073a: push edx
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 7b073b: call 0x846920
        R.fcom(R.st[0], 3.15); R.fpop(); // 7b0740: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0746: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7b0748: test ah, 1
        if (!R.zf) { pc = 0x7b0a0f; continue; } // 7b074b: jne 0x7b0a0f
        pc = 0x7b0751; continue;
      case 0x7b0751:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7b0751: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7b0755: lea eax, [esp + 0x58]
        R.push((R.eax >>> 0)); // 7b0759: push eax
        R.push((R.ebx >>> 0)); // 7b075a: push ebx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 7b075b: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7b0760: add esp, 8
        R.ecx = (((R.esp + 0x98) | 0)) | 0; // 7b0763: lea ecx, [esp + 0x98]
        R.push(0xae2c90); // 7b076a: push 0xae2c90
        R.push((R.ecx >>> 0)); // 7b076f: push ecx
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7b0770: lea ecx, [esp + 0x78]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b0774: call 0x417c10
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7b0779: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b077c: mov ecx, dword ptr [0xae23bc]
        R.push((R.ebx >>> 0)); // 7b0782: push ebx
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0x1); // 7b0783: mov byte ptr [esp + 0x7c], 1
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0788: lea edx, [eax + eax*4]
        R.m.w32(((R.esp + 0x7d) | 0) >>> 0, (R.esi >>> 0)); // 7b078b: mov dword ptr [esp + 0x7d], esi
        R.m.w32(((R.esp + 0x81) | 0) >>> 0, (R.edi >>> 0)); // 7b078f: mov dword ptr [esp + 0x81], edi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b0796: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0799: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b079c: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb7433c) | 0) >>> 0)) | 0; // 7b079f: mov ecx, dword ptr [0xb7433c]
        R.push((R.eax >>> 0)); // 7b07a5: push eax
        R.call(0x795750, { n: 2, thisEcx: true, calleeClean: true }); // 7b07a6: call 0x795750
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b07ab: test eax, eax
        if (R.zf) { pc = 0x7b07be; continue; } // 7b07ad: je 0x7b07be
        pc = 0x7b07af; continue;
      case 0x7b07af:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x113) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b07af: mov dl, byte ptr [eax + 0x113]
        R.m.w8(((R.esp + 0x84) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b07b5: mov byte ptr [esp + 0x84], dl
        pc = 0x7b07c6; continue; // 7b07bc: jmp 0x7b07c6
      case 0x7b07be:
        R.m.w8(((R.esp + 0x84) | 0) >>> 0, 0xff); // 7b07be: mov byte ptr [esp + 0x84], 0xff
        pc = 0x7b07c6; continue;
      case 0x7b07c6:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7b07c6: fild dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b07ca: mov edx, dword ptr [esp + 0x34]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 7b07ce: fstp qword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 7b07d2: fild dword ptr [esp + 0x3c]
        R.fpush(R.st[0]); // 7b07d6: fld st(0)
        R.st[0] = R.st[0] * 1.2; // 7b07d8: fmul qword ptr [0x968978]
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 7b07de: fstp qword ptr [esp + 0x2c]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7b07e2: fld qword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f64(((R.esp + 0x2c) | 0))); R.fpop(); // 7b07e6: fcomp qword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b07ea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b07ec: test ah, 0x41
        if (!R.zf) { pc = 0x7b0807; continue; } // 7b07ef: jne 0x7b0807
        pc = 0x7b07f1; continue;
      case 0x7b07f1:
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b07f1: movsx eax, word ptr [edx + 0x80]
        R.ecx = (((R.eax + R.eax + 0x31ce) | 0)) | 0; // 7b07f8: lea ecx, [eax + eax + 0x31ce]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 7b07ff: cmp esi, ecx
        if (R.cLE) { pc = 0x7b0807; continue; } // 7b0801: jle 0x7b0807
        pc = 0x7b0803; continue;
      case 0x7b0803:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7b0803: mov cl, 5
        pc = 0x7b0871; continue; // 7b0805: jmp 0x7b0871
      case 0x7b0807:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 7b0807: fld qword ptr [esp + 0x20]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7b080b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b080d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b080f: test ah, 0x41
        if (!R.zf) { pc = 0x7b082a; continue; } // 7b0812: jne 0x7b082a
        pc = 0x7b0814; continue;
      case 0x7b0814:
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b0814: movsx eax, word ptr [edx + 0x80]
        R.ecx = (((R.eax + R.eax + 0x29fe) | 0)) | 0; // 7b081b: lea ecx, [eax + eax + 0x29fe]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 7b0822: cmp esi, ecx
        if (R.cLE) { pc = 0x7b082a; continue; } // 7b0824: jle 0x7b082a
        pc = 0x7b0826; continue;
      case 0x7b0826:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7b0826: mov cl, 4
        pc = 0x7b0871; continue; // 7b0828: jmp 0x7b0871
      case 0x7b082a:
        R.fpush(R.st[0]); // 7b082a: fld st(0)
        R.st[0] = R.st[0] * 0.8; // 7b082c: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 7b0832: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0836: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7b0838: test ah, 1
        if (R.zf) { pc = 0x7b0841; continue; } // 7b083b: je 0x7b0841
        pc = 0x7b083d; continue;
      case 0x7b083d:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7b083d: mov cl, 3
        pc = 0x7b0871; continue; // 7b083f: jmp 0x7b0871
      case 0x7b0841:
        R.fpush(R.st[0]); // 7b0841: fld st(0)
        R.st[0] = R.st[0] * 0.7; // 7b0843: fmul qword ptr [0x968e40]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 7b0849: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b084d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7b084f: test ah, 1
        if (R.zf) { pc = 0x7b0858; continue; } // 7b0852: je 0x7b0858
        pc = 0x7b0854; continue;
      case 0x7b0854:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7b0854: mov cl, 2
        pc = 0x7b0871; continue; // 7b0856: jmp 0x7b0871
      case 0x7b0858:
        R.fpush(R.st[0]); // 7b0858: fld st(0)
        R.st[0] = R.st[0] * 0.6; // 7b085a: fmul qword ptr [0x968e48]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); R.fpop(); // 7b0860: fcomp qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0864: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7b0866: test ah, 1
        if (R.zf) { pc = 0x7b086f; continue; } // 7b0869: je 0x7b086f
        pc = 0x7b086b; continue;
      case 0x7b086b:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7b086b: mov cl, 1
        pc = 0x7b0871; continue; // 7b086d: jmp 0x7b0871
      case 0x7b086f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b086f: xor cl, cl
        pc = 0x7b0871; continue;
      case 0x7b0871:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7b0871: fild dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x81) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b0875: mov byte ptr [esp + 0x81], cl
        R.fcom(R.st[0], R.f64(((R.esp + 0x2c) | 0))); // 7b087c: fcom qword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0880: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b0882: test ah, 0x41
        if (!R.zf) { pc = 0x7b08a1; continue; } // 7b0885: jne 0x7b08a1
        pc = 0x7b0887; continue;
      case 0x7b0887:
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b0887: movsx eax, word ptr [edx + 0x80]
        R.eax = (((R.eax + R.eax + 0x31ce) | 0)) | 0; // 7b088e: lea eax, [eax + eax + 0x31ce]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7b0895: cmp edi, eax
        if (R.cLE) { pc = 0x7b08a1; continue; } // 7b0897: jle 0x7b08a1
        pc = 0x7b0899; continue;
      case 0x7b0899:
        R.fpop(); // 7b0899: fstp st(0)
        R.fpop(); // 7b089b: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7b089d: mov al, 5
        pc = 0x7b0913; continue; // 7b089f: jmp 0x7b0913
      case 0x7b08a1:
        R.fcom(R.st[0], R.st[1]); // 7b08a1: fcom st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b08a3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b08a5: test ah, 0x41
        if (!R.zf) { pc = 0x7b08c4; continue; } // 7b08a8: jne 0x7b08c4
        pc = 0x7b08aa; continue;
      case 0x7b08aa:
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b08aa: movsx edx, word ptr [edx + 0x80]
        R.eax = (((R.edx + R.edx + 0x2904) | 0)) | 0; // 7b08b1: lea eax, [edx + edx + 0x2904]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7b08b8: cmp edi, eax
        if (R.cLE) { pc = 0x7b08c4; continue; } // 7b08ba: jle 0x7b08c4
        pc = 0x7b08bc; continue;
      case 0x7b08bc:
        R.fpop(); // 7b08bc: fstp st(0)
        R.fpop(); // 7b08be: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7b08c0: mov al, 4
        pc = 0x7b0913; continue; // 7b08c2: jmp 0x7b0913
      case 0x7b08c4:
        R.fpush(R.st[1]); // 7b08c4: fld st(1)
        R.st[0] = R.st[0] * 0.8; // 7b08c6: fmul qword ptr [0x9689b0]
        R.fpush(R.st[1]); // 7b08cc: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7b08ce: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b08d0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b08d2: test ah, 0x41
        if (!R.zf) { pc = 0x7b08df; continue; } // 7b08d5: jne 0x7b08df
        pc = 0x7b08d7; continue;
      case 0x7b08d7:
        R.fpop(); // 7b08d7: fstp st(0)
        R.fpop(); // 7b08d9: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7b08db: mov al, 3
        pc = 0x7b0913; continue; // 7b08dd: jmp 0x7b0913
      case 0x7b08df:
        R.fpush(R.st[1]); // 7b08df: fld st(1)
        R.st[0] = R.st[0] * 0.7; // 7b08e1: fmul qword ptr [0x968e40]
        R.fpush(R.st[1]); // 7b08e7: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7b08e9: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b08eb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b08ed: test ah, 0x41
        if (!R.zf) { pc = 0x7b08fa; continue; } // 7b08f0: jne 0x7b08fa
        pc = 0x7b08f2; continue;
      case 0x7b08f2:
        R.fpop(); // 7b08f2: fstp st(0)
        R.fpop(); // 7b08f4: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7b08f6: mov al, 2
        pc = 0x7b0913; continue; // 7b08f8: jmp 0x7b0913
      case 0x7b08fa:
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 7b08fa: fxch st(1)
        R.st[0] = R.st[0] * 0.6; // 7b08fc: fmul qword ptr [0x968e48]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 7b0902: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7b0904: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0906: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7b0908: test ah, 0x41
        if (!R.zf) { pc = 0x7b0911; continue; } // 7b090b: jne 0x7b0911
        pc = 0x7b090d; continue;
      case 0x7b090d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7b090d: mov al, 1
        pc = 0x7b0913; continue; // 7b090f: jmp 0x7b0913
      case 0x7b0911:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b0911: xor al, al
        pc = 0x7b0913; continue;
      case 0x7b0913:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7b0913: test cl, cl
        R.m.w8(((R.esp + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0915: mov byte ptr [esp + 0x82], al
        if (R.zf) { pc = 0x7b0925; continue; } // 7b091c: je 0x7b0925
        pc = 0x7b091e; continue;
      case 0x7b091e:
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x8c) | 0) >>> 0), 1, 32)); // 7b091e: inc dword ptr [esp + 0x8c]
        pc = 0x7b0925; continue;
      case 0x7b0925:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7b0925: test al, al
        if (R.zf) { pc = 0x7b0930; continue; } // 7b0927: je 0x7b0930
        pc = 0x7b0929; continue;
      case 0x7b0929:
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x88) | 0) >>> 0), 1, 32)); // 7b0929: inc dword ptr [esp + 0x88]
        pc = 0x7b0930; continue;
      case 0x7b0930:
        R.eax = (R.m.u32(((R.ebp + 0x1f2) | 0) >>> 0)) | 0; // 7b0930: mov eax, dword ptr [ebp + 0x1f2]
        R.ecx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0936: mov ecx, dword ptr [ebp + 0x1f6]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7b093c: cmp ecx, eax
        if (!R.zf) { pc = 0x7b096f; continue; } // 7b093e: jne 0x7b096f
        pc = 0x7b0940; continue;
      case 0x7b0940:
        R.edx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0940: mov edx, dword ptr [ebp + 0x1ee]
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 7b0946: add eax, 0xfa
        R.m.w32(((R.ebp + 0x1f2) | 0) >>> 0, (R.eax >>> 0)); // 7b094b: mov dword ptr [ebp + 0x1f2], eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0951: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7b0954: lea ecx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 7b0957: push ecx
        R.push((R.edx >>> 0)); // 7b0958: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7b0959: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7b095e: add esp, 8
        R.m.w32(((R.ebp + 0x1ee) | 0) >>> 0, (R.eax >>> 0)); // 7b0961: mov dword ptr [ebp + 0x1ee], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0967: test eax, eax
        if (R.zf) { pc = 0x7b0ae4; continue; } // 7b0969: je 0x7b0ae4
        pc = 0x7b096f; continue;
      case 0x7b096f:
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b096f: mov eax, dword ptr [ebp + 0x1f6]
        R.ecx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0975: mov ecx, dword ptr [ebp + 0x1ee]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b097b: lea eax, [eax + eax*4]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 7b097e: lea edi, [eax + eax*8]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7b0981: mov eax, dword ptr [esp + 0x58]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7b0985: add edi, ecx
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 7b0987: mov dword ptr [edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 7b0989: mov ecx, dword ptr [esp + 0x5c]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7b098d: mov dword ptr [edi + 4], ecx
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 7b0990: mov edx, dword ptr [esp + 0x60]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7b0994: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7b0997: mov eax, dword ptr [esp + 0x64]
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 7b099b: lea ecx, [esp + 0x68]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 7b099f: lea edx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 7b09a6: push ecx
        R.push((R.edx >>> 0)); // 7b09a7: push edx
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 7b09a8: lea ecx, [edi + 0x10]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7b09ab: mov dword ptr [edi + 0xc], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b09ae: call 0x417c10
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 7b09b3: lea eax, [esp + 0x70]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7b09b7: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 7b09bb: push eax
        R.push((R.ecx >>> 0)); // 7b09bc: push ecx
        R.ecx = (((R.edi + 0x18) | 0)) | 0; // 7b09bd: lea ecx, [edi + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b09c0: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b09c5: mov dl, byte ptr [esp + 0x78]
        R.m.w8(((R.edi + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b09c9: mov byte ptr [edi + 0x20], dl
        R.eax = (R.m.u32(((R.esp + 0x79) | 0) >>> 0)) | 0; // 7b09cc: mov eax, dword ptr [esp + 0x79]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 7b09d0: mov dword ptr [edi + 0x21], eax
        R.ecx = (R.m.u32(((R.esp + 0x7d) | 0) >>> 0)) | 0; // 7b09d3: mov ecx, dword ptr [esp + 0x7d]
        R.m.w32(((R.edi + 0x25) | 0) >>> 0, (R.ecx >>> 0)); // 7b09d7: mov dword ptr [edi + 0x25], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x81) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b09da: mov dl, byte ptr [esp + 0x81]
        R.m.w8(((R.edi + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b09e1: mov byte ptr [edi + 0x29], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b09e4: mov al, byte ptr [esp + 0x82]
        R.m.w8(((R.edi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b09eb: mov byte ptr [edi + 0x2a], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x83) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b09ee: mov cl, byte ptr [esp + 0x83]
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b09f5: mov byte ptr [edi + 0x2b], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x84) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b09f8: mov dl, byte ptr [esp + 0x84]
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b09ff: mov byte ptr [edi + 0x2c], dl
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0a02: mov eax, dword ptr [ebp + 0x1f6]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7b0a08: inc eax
        R.m.w32(((R.ebp + 0x1f6) | 0) >>> 0, (R.eax >>> 0)); // 7b0a09: mov dword ptr [ebp + 0x1f6], eax
        pc = 0x7b0a0f; continue;
      case 0x7b0a0f:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7b0a0f: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7b0a13: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7b0a19: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7b0a1a: cmp eax, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7b0a1c: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x7b0353; continue; } // 7b0a20: jl 0x7b0353
        pc = 0x7b0a26; continue;
      case 0x7b0a26:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b0a26: xor esi, esi
        pc = 0x7b0a28; continue;
      case 0x7b0a28:
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0a28: mov eax, dword ptr [ebp + 0x1f6]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b0a2e: cmp eax, esi
        if (R.zf) { pc = 0x7b0e13; continue; } // 7b0a30: je 0x7b0e13
        pc = 0x7b0a36; continue;
      case 0x7b0a36:
        R.ecx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0a36: mov ecx, dword ptr [ebp + 0x1ee]
        R.push(0x7bce80); // 7b0a3c: push 0x7bce80
        R.push(0x2d); // 7b0a41: push 0x2d
        R.push((R.eax >>> 0)); // 7b0a43: push eax
        R.push((R.ecx >>> 0)); // 7b0a44: push ecx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 7b0a45: call 0x945333
        R.edx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0a4a: mov edx, dword ptr [ebp + 0x1f6]
        R.eax = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0a50: mov eax, dword ptr [ebp + 0x1ee]
        R.push(0x7bceb0); // 7b0a56: push 0x7bceb0
        R.push(0x2d); // 7b0a5b: push 0x2d
        R.push((R.edx >>> 0)); // 7b0a5d: push edx
        R.push((R.eax >>> 0)); // 7b0a5e: push eax
        R.call(0x945333, { n: 8, thisEcx: false, calleeClean: false }); // 7b0a5f: call 0x945333
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0a64: mov eax, dword ptr [ebp + 0x1f6]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7b0a6a: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7b0a6c: add esp, 0x20
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7b0a6f: cmp eax, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 7b0a71: mov dword ptr [esp + 0x28], ebx
        if (R.cLE) { pc = 0x7b0ceb; continue; } // 7b0a75: jle 0x7b0ceb
        pc = 0x7b0a7b; continue;
      case 0x7b0a7b:
        R.edx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0a7b: mov edx, dword ptr [ebp + 0x1ee]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7b0a81: mov ecx, ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7b0a83: add ecx, edx
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 7b0a85: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0a88: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b0a8b: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b0a8e: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0a94: lea eax, [eax + eax*4]
        R.edi = (R.m.u32(((R.edx + R.eax * 2 + 0x39) | 0) >>> 0)) | 0; // 7b0a97: mov edi, dword ptr [edx + eax*2 + 0x39]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 7b0a9b: lea esi, [edx + eax*2]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7b0a9e: test edi, edi
        if (R.zf) { pc = 0x7b0aa9; continue; } // 7b0aa0: je 0x7b0aa9
        pc = 0x7b0aa2; continue;
      case 0x7b0aa2:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 7b0aa2: mov edx, dword ptr [edi + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7b0aa5: test edx, edx
        if (!R.zf) { pc = 0x7b0aac; continue; } // 7b0aa7: jne 0x7b0aac
        pc = 0x7b0aa9; continue;
      case 0x7b0aa9:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7b0aa9: mov edx, dword ptr [esi + 0x1a]
        pc = 0x7b0aac; continue;
      case 0x7b0aac:
        R.eax = (R.m.u32(((R.ebp + 0x18c) | 0) >>> 0)) | 0; // 7b0aac: mov eax, dword ptr [ebp + 0x18c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7b0ab2: mov dword ptr [esp + 0x20], edx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b0ab6: cmp eax, -1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 7b0ab9: mov dword ptr [esp + 0x2c], 0
        if (R.cLE) { pc = 0x7b0b5e; continue; } // 7b0ac1: jle 0x7b0b5e
        pc = 0x7b0ac7; continue;
      case 0x7b0ac7:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7b0ac7: test edx, edx
        if (R.zf) { pc = 0x7b0b5e; continue; } // 7b0ac9: je 0x7b0b5e
        pc = 0x7b0acf; continue;
      case 0x7b0acf:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 7b0acf: cmp dword ptr [edx], eax
        if (!R.zf) { pc = 0x7b0b5e; continue; } // 7b0ad1: jne 0x7b0b5e
        pc = 0x7b0ad7; continue;
      case 0x7b0ad7:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 7b0ad7: mov dword ptr [esp + 0x2c], 1
        pc = 0x7b0bef; continue; // 7b0adf: jmp 0x7b0bef
      case 0x7b0ae4:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7b0ae4: lea eax, [esp + 0x1a0]
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 7b0aeb: lea ecx, [esp + 0xa0]
        R.push((R.eax >>> 0)); // 7b0af2: push eax
        R.push((R.ecx >>> 0)); // 7b0af3: push ecx
        R.push(0x0); // 7b0af4: push 0
        R.push(0x0); // 7b0af6: push 0
        R.push(0xa701b0); // 7b0af8: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b0afd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b0b02: add esp, 0x14
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7b0b05: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 7b0b0c: lea eax, [esp + 0xa0]
        R.push(0x60c); // 7b0b13: push 0x60c
        R.push((R.edx >>> 0)); // 7b0b18: push edx
        R.push((R.eax >>> 0)); // 7b0b19: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7b0b1a: call 0x90d130
        R.push((R.eax >>> 0)); // 7b0b1f: push eax
        R.push(0x9870e8); // 7b0b20: push 0x9870e8
        R.push(0xae24d0); // 7b0b25: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7b0b2a: call 0x944c9f
        R.push(0x0); // 7b0b2f: push 0
        R.push(0xae24d0); // 7b0b31: push 0xae24d0
        R.push(0x9870e0); // 7b0b36: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7b0b3b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7b0b40: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7b0b43: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7b0b4d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7b0b52: call 0x5a8f60
        R.push(0xffffffff); // 7b0b57: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7b0b59: call 0x945934
        pc = 0x7b0b5e; continue;
      case 0x7b0b5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0b5e: mov al, byte ptr [ebp + 0x194]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7b0b64: cmp al, 0xff
        if (R.cLE) { pc = 0x7b0b7b; continue; } // 7b0b66: jle 0x7b0b7b
        pc = 0x7b0b68; continue;
      case 0x7b0b68:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7b0b68: test edx, edx
        if (R.zf) { pc = 0x7b0b7b; continue; } // 7b0b6a: je 0x7b0b7b
        pc = 0x7b0b6c; continue;
      case 0x7b0b6c:
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7b0b6c: cmp byte ptr [edx + 0x76], al
        if (!R.zf) { pc = 0x7b0b7b; continue; } // 7b0b6f: jne 0x7b0b7b
        pc = 0x7b0b71; continue;
      case 0x7b0b71:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 7b0b71: mov dword ptr [esp + 0x2c], 1
        pc = 0x7b0bef; continue; // 7b0b79: jmp 0x7b0bef
      case 0x7b0b7b:
        R.eax = (R.m.u32(((R.ebp + 0x199) | 0) >>> 0)) | 0; // 7b0b7b: mov eax, dword ptr [ebp + 0x199]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0b81: test eax, eax
        if (R.zf) { pc = 0x7b0c16; continue; } // 7b0b83: je 0x7b0c16
        pc = 0x7b0b89; continue;
      case 0x7b0b89:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x14, 8); // 7b0b89: cmp byte ptr [esi + 0x18], 0x14
        if (!R.cL) { pc = 0x7b0c16; continue; } // 7b0b8d: jge 0x7b0c16
        pc = 0x7b0b93; continue;
      case 0x7b0b93:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b0b93: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0b97: test eax, eax
        if (R.zf) { pc = 0x7b0baa; continue; } // 7b0b99: je 0x7b0baa
        pc = 0x7b0b9b; continue;
      case 0x7b0b9b:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0b9b: mov edx, dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0b9f: mov al, byte ptr [eax + 0x76]
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7b0ba2: mov edx, dword ptr [edx + 0x53]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x76) | 0) >>> 0), 8); // 7b0ba5: cmp al, byte ptr [edx + 0x76]
        if (R.zf) { pc = 0x7b0bb3; continue; } // 7b0ba8: je 0x7b0bb3
        pc = 0x7b0baa; continue;
      case 0x7b0baa:
        R.sub(R.m.u32(((R.ecx + 0x25) | 0) >>> 0), 0x8235, 32); // 7b0baa: cmp dword ptr [ecx + 0x25], 0x8235
        if (R.cLE) { pc = 0x7b0c16; continue; } // 7b0bb1: jle 0x7b0c16
        pc = 0x7b0bb3; continue;
      case 0x7b0bb3:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7b0bb3: test edi, edi
        if (R.zf) { pc = 0x7b0be3; continue; } // 7b0bb5: je 0x7b0be3
        pc = 0x7b0bb7; continue;
      case 0x7b0bb7:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7b0bb7: mov ecx, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0bbd: mov edx, dword ptr [esp + 0x34]
        R.push(0x0); // 7b0bc1: push 0
        R.push(0x5); // 7b0bc3: push 5
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 7b0bc5: mov ecx, dword ptr [ecx + 0x856]
        R.push(0x0); // 7b0bcb: push 0
        R.push(0x0); // 7b0bcd: push 0
        R.push((R.edx >>> 0)); // 7b0bcf: push edx
        R.push((R.esi >>> 0)); // 7b0bd0: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 7b0bd1: call 0x846920
        R.fcom(R.st[0], 3.5); R.fpop(); // 7b0bd6: fcomp qword ptr [0x968e38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7b0bdc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7b0bde: test ah, 1
        if (!R.zf) { pc = 0x7b0c16; continue; } // 7b0be1: jne 0x7b0c16
        pc = 0x7b0be3; continue;
      case 0x7b0be3:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b0be3: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 7b0be7: mov dword ptr [esp + 0x2c], 1
        pc = 0x7b0bef; continue;
      case 0x7b0bef:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b0bef: mov eax, dword ptr [esp + 0x34]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x53) | 0) >>> 0), 32); // 7b0bf3: cmp edx, dword ptr [eax + 0x53]
        if (!R.zf) { pc = 0x7b0c16; continue; } // 7b0bf6: jne 0x7b0c16
        pc = 0x7b0bf8; continue;
      case 0x7b0bf8:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7b0bf8: mov ecx, dword ptr [esp + 0x38]
        R.push(0x0); // 7b0bfc: push 0
        R.push((R.ecx >>> 0)); // 7b0bfe: push ecx
        R.push((R.esi >>> 0)); // 7b0bff: push esi
        R.call(0x5407e0, { n: 3, thisEcx: false, calleeClean: false }); // 7b0c00: call 0x5407e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b0c05: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 7b0c08: cmp ax, 0xfa0
        if (R.cL) { pc = 0x7b0c16; continue; } // 7b0c0c: jl 0x7b0c16
        pc = 0x7b0c0e; continue;
      case 0x7b0c0e:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 7b0c0e: mov dword ptr [esp + 0x2c], 0
        pc = 0x7b0c16; continue;
      case 0x7b0c16:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7b0c16: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0c1a: test eax, eax
        if (!R.zf) { pc = 0x7b0cd1; continue; } // 7b0c1c: jne 0x7b0cd1
        pc = 0x7b0c22; continue;
      case 0x7b0c22:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7b0c22: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b0c26: test eax, eax
        if (!R.zf) { pc = 0x7b0cd1; continue; } // 7b0c28: jne 0x7b0cd1
        pc = 0x7b0c2e; continue;
      case 0x7b0c2e:
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0c2e: mov eax, dword ptr [ebp + 0x1f6]
        R.esi = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0c34: mov esi, dword ptr [ebp + 0x1ee]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0c3a: lea edi, [eax + eax*4]
        R.edx = (((R.esi + R.edi * 8) | 0)) | 0; // 7b0c3d: lea edx, [esi + edi*8]
        R.eax = (R.m.u32(((R.edi + R.edx + -0x2d) | 0) >>> 0)) | 0; // 7b0c40: mov eax, dword ptr [edi + edx - 0x2d]
        R.edi = (((R.edi + R.edx + -0x2d) | 0)) | 0; // 7b0c44: lea edi, [edi + edx - 0x2d]
        R.m.w32(((R.ebx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7b0c48: mov dword ptr [ebx + esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7b0c4b: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.ebx + R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7b0c4e: mov dword ptr [ebx + esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 7b0c52: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.ebx + R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7b0c55: mov dword ptr [ebx + esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7b0c59: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 7b0c5c: lea ecx, [edi + 0x10]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 7b0c5f: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 7b0c63: push ecx
        R.push((R.edx >>> 0)); // 7b0c64: push edx
        R.ecx = (((R.ebx + R.esi + 0x10) | 0)) | 0; // 7b0c65: lea ecx, [ebx + esi + 0x10]
        R.m.w32(((R.ebx + R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7b0c69: mov dword ptr [ebx + esi + 0xc], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b0c6d: call 0x417c10
        R.eax = (((R.edi + 0x18) | 0)) | 0; // 7b0c72: lea eax, [edi + 0x18]
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 7b0c75: lea ecx, [esp + 0x90]
        R.push((R.eax >>> 0)); // 7b0c7c: push eax
        R.push((R.ecx >>> 0)); // 7b0c7d: push ecx
        R.ecx = (((R.ebx + R.esi + 0x18) | 0)) | 0; // 7b0c7e: lea ecx, [ebx + esi + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b0c82: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0c87: mov dl, byte ptr [edi + 0x20]
        R.m.w8(((R.ebx + R.esi + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b0c8a: mov byte ptr [ebx + esi + 0x20], dl
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 7b0c8e: mov eax, dword ptr [edi + 0x21]
        R.m.w32(((R.ebx + R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 7b0c91: mov dword ptr [ebx + esi + 0x21], eax
        R.ecx = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 7b0c95: mov ecx, dword ptr [edi + 0x25]
        R.m.w32(((R.ebx + R.esi + 0x25) | 0) >>> 0, (R.ecx >>> 0)); // 7b0c98: mov dword ptr [ebx + esi + 0x25], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0c9c: mov dl, byte ptr [edi + 0x29]
        R.m.w8(((R.ebx + R.esi + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b0c9f: mov byte ptr [ebx + esi + 0x29], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0ca3: mov al, byte ptr [edi + 0x2a]
        R.m.w8(((R.ebx + R.esi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0ca6: mov byte ptr [ebx + esi + 0x2a], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0caa: mov cl, byte ptr [edi + 0x2b]
        R.m.w8(((R.ebx + R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b0cad: mov byte ptr [ebx + esi + 0x2b], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0cb1: mov dl, byte ptr [edi + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7b0cb4: mov ecx, dword ptr [esp + 0x28]
        R.m.w8(((R.ebx + R.esi + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b0cb8: mov byte ptr [ebx + esi + 0x2c], dl
        R.edx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0cbc: mov edx, dword ptr [ebp + 0x1f6]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7b0cc2: dec edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7b0cc3: dec ecx
        R.m.w32(((R.ebp + 0x1f6) | 0) >>> 0, (R.edx >>> 0)); // 7b0cc4: mov dword ptr [ebp + 0x1f6], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7b0cca: mov dword ptr [esp + 0x28], ecx
        R.ebx = (R.sub((R.ebx >>> 0), 0x2d, 32)) | 0; // 7b0cce: sub ebx, 0x2d
        pc = 0x7b0cd1; continue;
      case 0x7b0cd1:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7b0cd1: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0cd5: mov ecx, dword ptr [ebp + 0x1f6]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7b0cdb: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x2d, 32)) | 0; // 7b0cdc: add ebx, 0x2d
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7b0cdf: cmp eax, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7b0ce1: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x7b0a7b; continue; } // 7b0ce5: jl 0x7b0a7b
        pc = 0x7b0ceb; continue;
      case 0x7b0ceb:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7b0ceb: mov esi, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7b0cef: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b0cf2: movsx ecx, word ptr [eax + 4]
        R.eax = (0x55555556) | 0; // 7b0cf6: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7b0cfb: imul ecx
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7b0cfd: movsx eax, byte ptr [esi + 0x5b]
        R.ecx = ((R.edx >>> 0)) | 0; // 7b0d01: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7b0d03: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7b0d06: add edx, ecx
        R.ecx = (((R.edx + R.eax * 2 + 0x14) | 0)) | 0; // 7b0d08: lea ecx, [edx + eax*2 + 0x14]
        R.push((R.ecx >>> 0)); // 7b0d0c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b0d0d: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 7b0d12: mov ebx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0d14: mov eax, dword ptr [ebp + 0x1f6]
        R.ebx = (R.add((R.ebx >>> 0), 0x32, 32)) | 0; // 7b0d1a: add ebx, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b0d1d: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7b0d20: cmp eax, ebx
        if (R.cLE) { pc = 0x7b0dd3; continue; } // 7b0d22: jle 0x7b0dd3
        pc = 0x7b0d28; continue;
      case 0x7b0d28:
        R.edx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0d28: mov edx, dword ptr [ebp + 0x1f6]
        R.push((R.edx >>> 0)); // 7b0d2e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7b0d2f: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0d34: mov edx, dword ptr [ebp + 0x1f6]
        R.ecx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0d3a: mov ecx, dword ptr [ebp + 0x1ee]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7b0d40: lea edi, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b0d43: add esp, 4
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 7b0d46: lea edx, [edx + edx*4]
        R.eax = (((R.ecx + R.edi * 8) | 0)) | 0; // 7b0d49: lea eax, [ecx + edi*8]
        R.esi = (((R.ecx + R.edx * 8) | 0)) | 0; // 7b0d4c: lea esi, [ecx + edx*8]
        R.ecx = (R.m.u32(((R.edx + R.esi + -0x2d) | 0) >>> 0)) | 0; // 7b0d4f: mov ecx, dword ptr [edx + esi - 0x2d]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7b0d53: add edi, eax
        R.esi = (((R.edx + R.esi + -0x2d) | 0)) | 0; // 7b0d55: lea esi, [edx + esi - 0x2d]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 7b0d59: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7b0d5b: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7b0d5e: mov dword ptr [edi + 4], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7b0d61: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7b0d64: mov dword ptr [edi + 8], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7b0d67: mov ecx, dword ptr [esi + 0xc]
        R.edx = (((R.esi + 0x10) | 0)) | 0; // 7b0d6a: lea edx, [esi + 0x10]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 7b0d6d: lea eax, [esp + 0x48]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 7b0d71: mov dword ptr [edi + 0xc], ecx
        R.push((R.edx >>> 0)); // 7b0d74: push edx
        R.push((R.eax >>> 0)); // 7b0d75: push eax
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 7b0d76: lea ecx, [edi + 0x10]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b0d79: call 0x417c10
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 7b0d7e: lea ecx, [esi + 0x18]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 7b0d81: lea edx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 7b0d88: push ecx
        R.push((R.edx >>> 0)); // 7b0d89: push edx
        R.ecx = (((R.edi + 0x18) | 0)) | 0; // 7b0d8a: lea ecx, [edi + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b0d8d: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0d92: mov al, byte ptr [esi + 0x20]
        R.m.w8(((R.edi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0d95: mov byte ptr [edi + 0x20], al
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 7b0d98: mov ecx, dword ptr [esi + 0x21]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 7b0d9b: mov dword ptr [edi + 0x21], ecx
        R.edx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 7b0d9e: mov edx, dword ptr [esi + 0x25]
        R.m.w32(((R.edi + 0x25) | 0) >>> 0, (R.edx >>> 0)); // 7b0da1: mov dword ptr [edi + 0x25], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0da4: mov al, byte ptr [esi + 0x29]
        R.m.w8(((R.edi + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0da7: mov byte ptr [edi + 0x29], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0daa: mov cl, byte ptr [esi + 0x2a]
        R.m.w8(((R.edi + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b0dad: mov byte ptr [edi + 0x2a], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0db0: mov dl, byte ptr [esi + 0x2b]
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b0db3: mov byte ptr [edi + 0x2b], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b0db6: mov al, byte ptr [esi + 0x2c]
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b0db9: mov byte ptr [edi + 0x2c], al
        R.ecx = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0dbc: mov ecx, dword ptr [ebp + 0x1f6]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7b0dc2: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7b0dc3: mov eax, ecx
        R.m.w32(((R.ebp + 0x1f6) | 0) >>> 0, (R.ecx >>> 0)); // 7b0dc5: mov dword ptr [ebp + 0x1f6], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7b0dcb: cmp eax, ebx
        if (!R.cLE) { pc = 0x7b0d28; continue; } // 7b0dcd: jg 0x7b0d28
        pc = 0x7b0dd3; continue;
      case 0x7b0dd3:
        R.eax = (R.m.u32(((R.ebp + 0x1f6) | 0) >>> 0)) | 0; // 7b0dd3: mov eax, dword ptr [ebp + 0x1f6]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b0dd9: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b0ddb: cmp eax, esi
        if (R.zf) { pc = 0x7b0df8; continue; } // 7b0ddd: je 0x7b0df8
        pc = 0x7b0ddf; continue;
      case 0x7b0ddf:
        R.ecx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0ddf: mov ecx, dword ptr [ebp + 0x1ee]
        R.push(0x7bce50); // 7b0de5: push 0x7bce50
        R.push(0x2d); // 7b0dea: push 0x2d
        R.push((R.eax >>> 0)); // 7b0dec: push eax
        R.push((R.ecx >>> 0)); // 7b0ded: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7b0dee: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7b0df3: add esp, 0x10
        pc = 0x7b0e13; continue; // 7b0df6: jmp 0x7b0e13
      case 0x7b0df8:
        R.edx = (R.m.u32(((R.ebp + 0x1ee) | 0) >>> 0)) | 0; // 7b0df8: mov edx, dword ptr [ebp + 0x1ee]
        R.push((R.edx >>> 0)); // 7b0dfe: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7b0dff: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b0e04: add esp, 4
        R.m.w32(((R.ebp + 0x1ee) | 0) >>> 0, (R.esi >>> 0)); // 7b0e07: mov dword ptr [ebp + 0x1ee], esi
        R.m.w32(((R.ebp + 0x1f2) | 0) >>> 0, (R.esi >>> 0)); // 7b0e0d: mov dword ptr [ebp + 0x1f2], esi
        pc = 0x7b0e13; continue;
      case 0x7b0e13:
        R.eax = (0x1) | 0; // 7b0e13: mov eax, 1
        pc = 0x7b0e18; continue;
      case 0x7b0e18:
        R.ecx = (R.m.u32(((R.esp + 0x2a0) | 0) >>> 0)) | 0; // 7b0e18: mov ecx, dword ptr [esp + 0x2a0]
        R.edi = (R.pop()) | 0; // 7b0e1f: pop edi
        R.esi = (R.pop()) | 0; // 7b0e20: pop esi
        R.ebp = (R.pop()) | 0; // 7b0e21: pop ebp
        R.ebx = (R.pop()) | 0; // 7b0e22: pop ebx
        /* fs */ // 7b0e23: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x29c, 32)) | 0; // 7b0e2a: add esp, 0x29c
        return R.ret(0); // 7b0e30: ret 
      default: throw new Error(`f_7b0050: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
