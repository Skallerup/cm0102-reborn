// 0x4d01e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc810=1tc, 53bd10=6, 540a50=3, 542740=1, 54a110=0t, 598370=138t, 5a0590=1tc, 5e8290=9, 7c5fe0=6tc, 896c60=4tc, 90d130=0, 90d860=2tc, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d01e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d01e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d01e0:
        R.push(0xffffffff); // 4d01e0: push -1
        R.push(0x956e1b); // 4d01e2: push 0x956e1b
        R.eax = (0) | 0; // 4d01e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4d01ed: push eax
        /* fs */ // 4d01ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 4d01f5: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 4d01fb: push ebx
        R.push((R.ebp >>> 0)); // 4d01fc: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 4d01fd: mov ebx, ecx
        R.push((R.esi >>> 0)); // 4d01ff: push esi
        R.push((R.edi >>> 0)); // 4d0200: push edi
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4d0201: lea ecx, [esp + 0x24]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4d0205: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 4d020a: mov esi, dword ptr [esp + 0x23c]
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, 0x0); // 4d0211: mov dword ptr [esp + 0x234], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d021c: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d021e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d0221: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0224: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d0227: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 4d022c: lea ebp, [eax + edx*2]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4d022f: test ebp, ebp
        if (!R.zf) { pc = 0x4d0237; continue; } // 4d0231: jne 0x4d0237
        pc = 0x4d0233; continue;
      case 0x4d0233:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0233: xor eax, eax
        pc = 0x4d026f; continue; // 4d0235: jmp 0x4d026f
      case 0x4d0237:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d0237: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d023a: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d0240: cmp eax, ecx
        if (R.cL) { pc = 0x4d0248; continue; } // 4d0242: jl 0x4d0248
        pc = 0x4d0244; continue;
      case 0x4d0244:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0244: xor eax, eax
        pc = 0x4d026f; continue; // 4d0246: jmp 0x4d026f
      case 0x4d0248:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0248: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d024e: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d0251: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0254: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4d0256: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0259: test eax, eax
        if (!R.cL) { pc = 0x4d0261; continue; } // 4d025b: jge 0x4d0261
        pc = 0x4d025d; continue;
      case 0x4d025d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d025d: xor eax, eax
        pc = 0x4d026f; continue; // 4d025f: jmp 0x4d026f
      case 0x4d0261:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4d0261: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0267: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d026a: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4d026d: add eax, dword ptr [ecx]
        pc = 0x4d026f; continue;
      case 0x4d026f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d026f: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4d0271: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4d07b9; continue; } // 4d0276: je 0x4d07b9
        pc = 0x4d027c; continue;
      case 0x4d027c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4d027c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d027f: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0285: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d0287: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d028a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d028d: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4d028f: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0292: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4d0294: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x4d07b9; continue; } // 4d0298: je 0x4d07b9
        pc = 0x4d029e; continue;
      case 0x4d029e:
        R.eax = (((R.ebp + 0x3e) | 0)) | 0; // 4d029e: lea eax, [ebp + 0x3e]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4d02a1: lea edx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4d02a5: push eax
        R.push((R.edx >>> 0)); // 4d02a6: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 4d02a7: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d02ab: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d02b0: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d02b3: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d02b9: add edx, eax
        R.push(0x0); // 4d02bb: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d02bd: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d02c0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d02c3: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 4d02c5: mov eax, dword ptr [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4d02c8: push eax
        R.push(0x1); // 4d02c9: push 1
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d02cb: lea edi, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4d02ce: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 4d02d4: push 0
        R.push(0xffffffff); // 4d02d6: push -1
        R.push((R.ebp >>> 0)); // 4d02d8: push ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 4d02d9: mov dword ptr [esp + 0x34], edi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 4d02dd: call 0x7c5fe0
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4d02e2: test ebp, ebp
        if (R.zf) { pc = 0x4d0318; continue; } // 4d02e4: je 0x4d0318
        pc = 0x4d02e6; continue;
      case 0x4d02e6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d02e6: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d02e9: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d02ef: cmp eax, ecx
        if (!R.cL) { pc = 0x4d0318; continue; } // 4d02f1: jge 0x4d0318
        pc = 0x4d02f3; continue;
      case 0x4d02f3:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d02f3: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d02f9: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d02fc: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d02ff: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4d0301: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0304: test eax, eax
        if (R.cL) { pc = 0x4d0318; continue; } // 4d0306: jl 0x4d0318
        pc = 0x4d0308; continue;
      case 0x4d0308:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d0308: mov ecx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d030a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d030d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4d0310: add eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4d0312: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x4d0380; continue; } // 4d0316: jne 0x4d0380
        pc = 0x4d0318; continue;
      case 0x4d0318:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4d0318: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 4d031c: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 4d0323: push eax
        R.push((R.ecx >>> 0)); // 4d0324: push ecx
        R.push(0x0); // 4d0325: push 0
        R.push(0x0); // 4d0327: push 0
        R.push(0x9a8190); // 4d0329: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d032e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d0333: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 4d0336: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 4d033a: lea eax, [esp + 0x12c]
        R.push(0x16a9); // 4d0341: push 0x16a9
        R.push((R.edx >>> 0)); // 4d0346: push edx
        R.push((R.eax >>> 0)); // 4d0347: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d0348: call 0x90d130
        R.push((R.eax >>> 0)); // 4d034d: push eax
        R.push(0x9870e8); // 4d034e: push 0x9870e8
        R.push(0xae24d0); // 4d0353: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d0358: call 0x944c9f
        R.push(0x0); // 4d035d: push 0
        R.push(0xae24d0); // 4d035f: push 0xae24d0
        R.push(0x9870e0); // 4d0364: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d0369: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d036e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4d0371: mov dword ptr [0xb67a34], 0
        pc = 0x4d07b9; continue; // 4d037b: jmp 0x4d07b9
      case 0x4d0380:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4d0380: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 4d0384: push ecx
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 4d0385: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d038a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d038d: test eax, eax
        if (R.zf) { pc = 0x4d03a3; continue; } // 4d038f: je 0x4d03a3
        pc = 0x4d0391; continue;
      case 0x4d0391:
        R.logic(R.m.u8(((R.ebp + 0x5e) | 0) >>> 0) & 0x1, 8); // 4d0391: test byte ptr [ebp + 0x5e], 1
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4d0395: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0399: mov cl, byte ptr [eax + 0x35]
        if (!R.zf) { pc = 0x4d03d6; continue; } // 4d039c: jne 0x4d03d6
        pc = 0x4d039e; continue;
      case 0x4d039e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 4d039e: or cl, 0x40
        pc = 0x4d03d9; continue; // 4d03a1: jmp 0x4d03d9
      case 0x4d03a3:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4d03a3: mov edx, dword ptr [esp + 0x18]
        R.push(0x1); // 4d03a7: push 1
        R.push(0x0); // 4d03a9: push 0
        R.push((R.edx >>> 0)); // 4d03ab: push edx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4d03ac: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d03b1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d03b4: test eax, eax
        if (R.zf) { pc = 0x4d03cf; continue; } // 4d03b6: je 0x4d03cf
        pc = 0x4d03b8; continue;
      case 0x4d03b8:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4d03b8: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 4d03bc: mov ecx, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d03bf: cmp eax, ecx
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4d03c1: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d03c5: mov cl, byte ptr [eax + 0x35]
        if (R.zf) { pc = 0x4d03d6; continue; } // 4d03c8: je 0x4d03d6
        pc = 0x4d03ca; continue;
      case 0x4d03ca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 4d03ca: or cl, 0x40
        pc = 0x4d03d9; continue; // 4d03cd: jmp 0x4d03d9
      case 0x4d03cf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4d03cf: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d03d3: mov cl, byte ptr [eax + 0x35]
        pc = 0x4d03d6; continue;
      case 0x4d03d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 4d03d6: and cl, 0xbf
        pc = 0x4d03d9; continue;
      case 0x4d03d9:
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d03d9: mov byte ptr [eax + 0x35], cl
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 4d03dc: mov ecx, dword ptr [0xde2f70]
        R.push(0x0); // 4d03e2: push 0
        R.push((R.edi >>> 0)); // 4d03e4: push edi
        R.call(0x90d860, { n: 2, thisEcx: true, calleeClean: true }); // 4d03e5: call 0x90d860
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 4d03ea: mov ecx, dword ptr [ebp + 0x39]
        R.push(0x1); // 4d03ed: push 1
        R.push(0x0); // 4d03ef: push 0
        R.push((R.ebp >>> 0)); // 4d03f1: push ebp
        R.push((R.ecx >>> 0)); // 4d03f2: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4d03f3: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4d03f9: call 0x896c60
        R.edx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 4d03fe: mov edx, dword ptr [ebp + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4d0401: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 4d0407: push 1
        R.push(0x1); // 4d0409: push 1
        R.push((R.ebp >>> 0)); // 4d040b: push ebp
        R.push((R.edx >>> 0)); // 4d040c: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4d040d: call 0x896c60
        R.push(0x0); // 4d0412: push 0
        R.push(0x1); // 4d0414: push 1
        R.push(0xae2c90); // 4d0416: push 0xae2c90
        R.push(0xb); // 4d041b: push 0xb
        R.push((R.ebp >>> 0)); // 4d041d: push ebp
        R.push((R.edi >>> 0)); // 4d041e: push edi
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 4d041f: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4d0424: add esp, 0x18
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 4d0427: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d042b: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4d042f: push eax
        R.push((R.ecx >>> 0)); // 4d0430: push ecx
        R.ecx = (((R.ebp + 0x3e) | 0)) | 0; // 4d0431: lea ecx, [ebp + 0x3e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d0434: call 0x417c10
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d0439: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d043c: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d043f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0442: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0444: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x4) | 0) >>> 0)) | 0; // 4d0449: mov eax, dword ptr [edx + eax + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4d044d: cmp eax, -1
        if (R.cLE) { pc = 0x4d056b; continue; } // 4d0450: jle 0x4d056b
        pc = 0x4d0456; continue;
      case 0x4d0456:
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d0456: mov ebp, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d0458: mov ecx, dword ptr [esi]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d045a: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4d045d: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 4d0460: add edi, ebp
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 4d0462: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d0464: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4d0467: mov dword ptr [edi + 4], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d046a: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4d046d: mov dword ptr [edi + 8], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d0470: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4d0473: mov dword ptr [edi + 0xc], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4d0476: mov ecx, esi
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 4d0478: lea eax, [edi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4d047b: sub ecx, edi
        R.edx = (0x3) | 0; // 4d047d: mov edx, 3
        pc = 0x4d0482; continue;
      case 0x4d0482:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4d0482: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 4d0485: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4d0487: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4d048a: dec edx
        if (!R.zf) { pc = 0x4d0482; continue; } // 4d048b: jne 0x4d0482
        pc = 0x4d048d; continue;
      case 0x4d048d:
        R.ebp = (0xffffffe4) | 0; // 4d048d: mov ebp, 0xffffffe4
        R.eax = (((R.edi + 0x1c) | 0)) | 0; // 4d0492: lea eax, [edi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 4d0495: sub ebp, edi
        pc = 0x4d0497; continue;
      case 0x4d0497:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0497: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d049a: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4d049c: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4d049d: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4d04a0: cmp edx, 5
        if (R.cf) { pc = 0x4d0497; continue; } // 4d04a3: jb 0x4d0497
        pc = 0x4d04a5; continue;
      case 0x4d04a5:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4d04a5: mov eax, dword ptr [esi + 0x21]
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4d04a8: lea ecx, [esi + 0x25]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4d04ab: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4d04af: push ecx
        R.push((R.edx >>> 0)); // 4d04b0: push edx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4d04b1: lea ecx, [edi + 0x25]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4d04b4: mov dword ptr [edi + 0x21], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d04b7: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 4d04bc: lea eax, [esi + 0x2d]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d04bf: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4d04c3: push eax
        R.push((R.ecx >>> 0)); // 4d04c4: push ecx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4d04c5: lea ecx, [edi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d04c8: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d04cd: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d04d0: mov al, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4d04d3: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4d04d6: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04d9: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4d04db: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04de: xor cl, al
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d04e0: mov byte ptr [edi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d04e3: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4d04e6: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4d04e8: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04ea: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4d04ec: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04ee: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d04f0: mov byte ptr [edi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d04f3: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04f6: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4d04f8: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d04fa: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d04fc: mov byte ptr [edi + 0x35], al
        R.edx = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 4d04ff: mov edx, dword ptr [esi + 0x36]
        R.m.w32(((R.edi + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 4d0502: mov dword ptr [edi + 0x36], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0505: mov al, byte ptr [esi + 0x3a]
        R.m.w8(((R.edi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0508: mov byte ptr [edi + 0x3a], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4d050b: mov cx, word ptr [esi + 0x3b]
        R.m.w16(((R.edi + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4d050f: mov word ptr [edi + 0x3b], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0513: mov dl, byte ptr [esi + 0x3d]
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d0516: mov byte ptr [edi + 0x3d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0519: mov al, byte ptr [esi + 0x3e]
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d051c: mov byte ptr [edi + 0x3e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d051f: mov cl, byte ptr [esi + 0x3f]
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d0522: mov byte ptr [edi + 0x3f], cl
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 4d0525: mov edx, dword ptr [esi + 0x40]
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 4d0528: mov dword ptr [edi + 0x40], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d052b: mov al, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d052e: mov byte ptr [edi + 0x44], al
        R.ecx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4d0531: mov ecx, dword ptr [esi + 0x45]
        R.m.w32(((R.edi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 4d0534: mov dword ptr [edi + 0x45], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0537: mov dl, byte ptr [esi + 0x49]
        R.m.w8(((R.edi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d053a: mov byte ptr [edi + 0x49], dl
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 4d053d: mov eax, dword ptr [esi + 0x4a]
        R.m.w32(((R.edi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 4d0540: mov dword ptr [edi + 0x4a], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0543: mov cl, byte ptr [esi + 0x4e]
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d0546: mov byte ptr [edi + 0x4e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0549: mov cl, byte ptr [edi + 0x4f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d054c: mov bl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d054f: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0551: xor al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d0553: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0555: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0557: mov byte ptr [edi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d055a: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d055d: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d055f: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0561: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0563: mov byte ptr [edi + 0x4f], al
        pc = 0x4d078b; continue; // 4d0566: jmp 0x4d078b
      case 0x4d056b:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4d056b: mov eax, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d056e: mov edx, dword ptr [ebx]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4d0570: xor ecx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4d0572: mov edi, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0574: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4d0576: mov dword ptr [esp + 0x10], ecx
        if (R.cLE) { pc = 0x4d058d; continue; } // 4d057a: jle 0x4d058d
        pc = 0x4d057c; continue;
      case 0x4d057c:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0xffffffff, 32); // 4d057c: cmp dword ptr [edi], -1
        if (R.zf) { pc = 0x4d05bb; continue; } // 4d057f: je 0x4d05bb
        pc = 0x4d0581; continue;
      case 0x4d0581:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4d0581: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x50, 32)) | 0; // 4d0582: add edi, 0x50
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4d0585: cmp ecx, eax
        if (R.cL) { pc = 0x4d057c; continue; } // 4d0587: jl 0x4d057c
        pc = 0x4d0589; continue;
      case 0x4d0589:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4d0589: mov dword ptr [esp + 0x10], ecx
        pc = 0x4d058d; continue;
      case 0x4d058d:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4d058d: mov ecx, dword ptr [ebx + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d0590: cmp eax, ecx
        if (R.cL) { pc = 0x4d075b; continue; } // 4d0592: jl 0x4d075b
        pc = 0x4d0598; continue;
      case 0x4d0598:
        R.eax = (((R.ecx + 0x64) | 0)) | 0; // 4d0598: lea eax, [ecx + 0x64]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4d059b: test edx, edx
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4d059d: mov dword ptr [ebx + 4], eax
        if (R.zf) { pc = 0x4d06e3; continue; } // 4d05a0: je 0x4d06e3
        pc = 0x4d05a6; continue;
      case 0x4d05a6:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d05a6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d05a9: shl eax, 4
        R.push((R.eax >>> 0)); // 4d05ac: push eax
        R.push((R.edx >>> 0)); // 4d05ad: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4d05ae: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4d05b3: add esp, 8
        pc = 0x4d06f2; continue; // 4d05b6: jmp 0x4d06f2
      case 0x4d05bb:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d05bb: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4d05bd: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 4d05c1: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d05c3: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4d05c6: mov dword ptr [edi + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d05c9: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4d05cc: mov dword ptr [edi + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d05cf: mov edx, dword ptr [esi + 0xc]
        R.ecx = ((R.esi >>> 0)) | 0; // 4d05d2: mov ecx, esi
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4d05d4: mov dword ptr [edi + 0xc], edx
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 4d05d7: lea eax, [edi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4d05da: sub ecx, edi
        R.edx = (0x3) | 0; // 4d05dc: mov edx, 3
        pc = 0x4d05e1; continue;
      case 0x4d05e1:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4d05e1: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 4d05e4: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4d05e6: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4d05e9: dec edx
        if (!R.zf) { pc = 0x4d05e1; continue; } // 4d05ea: jne 0x4d05e1
        pc = 0x4d05ec; continue;
      case 0x4d05ec:
        R.edx = (0xffffffe4) | 0; // 4d05ec: mov edx, 0xffffffe4
        R.eax = (((R.edi + 0x1c) | 0)) | 0; // 4d05f1: lea eax, [edi + 0x1c]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 4d05f4: sub edx, edi
        pc = 0x4d05f6; continue;
      case 0x4d05f6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d05f6: mov bl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d05f9: mov byte ptr [eax], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4d05fb: inc eax
        R.ebx = (((R.edx + R.eax) | 0)) | 0; // 4d05fc: lea ebx, [edx + eax]
        R.sub((R.ebx >>> 0), 0x5, 32); // 4d05ff: cmp ebx, 5
        if (R.cf) { pc = 0x4d05f6; continue; } // 4d0602: jb 0x4d05f6
        pc = 0x4d0604; continue;
      case 0x4d0604:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4d0604: mov eax, dword ptr [esi + 0x21]
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4d0607: lea ecx, [esi + 0x25]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4d060a: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 4d060e: push ecx
        R.push((R.edx >>> 0)); // 4d060f: push edx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4d0610: lea ecx, [edi + 0x25]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4d0613: mov dword ptr [edi + 0x21], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d0616: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 4d061b: lea eax, [esi + 0x2d]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4d061e: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4d0622: push eax
        R.push((R.ecx >>> 0)); // 4d0623: push ecx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4d0624: lea ecx, [edi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4d0627: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d062c: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d062f: mov al, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4d0632: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4d0635: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0638: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4d063a: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d063d: xor cl, al
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d063f: mov byte ptr [edi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0642: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4d0645: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4d0647: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0649: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4d064b: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d064d: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d064f: mov byte ptr [edi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0652: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0655: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4d0657: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0659: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d065b: mov byte ptr [edi + 0x35], al
        R.edx = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 4d065e: mov edx, dword ptr [esi + 0x36]
        R.m.w32(((R.edi + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 4d0661: mov dword ptr [edi + 0x36], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0664: mov al, byte ptr [esi + 0x3a]
        R.m.w8(((R.edi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0667: mov byte ptr [edi + 0x3a], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4d066a: mov cx, word ptr [esi + 0x3b]
        R.m.w16(((R.edi + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4d066e: mov word ptr [edi + 0x3b], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0672: mov dl, byte ptr [esi + 0x3d]
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d0675: mov byte ptr [edi + 0x3d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0678: mov al, byte ptr [esi + 0x3e]
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d067b: mov byte ptr [edi + 0x3e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d067e: mov cl, byte ptr [esi + 0x3f]
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d0681: mov byte ptr [edi + 0x3f], cl
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 4d0684: mov edx, dword ptr [esi + 0x40]
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 4d0687: mov dword ptr [edi + 0x40], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d068a: mov al, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d068d: mov byte ptr [edi + 0x44], al
        R.ecx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4d0690: mov ecx, dword ptr [esi + 0x45]
        R.m.w32(((R.edi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 4d0693: mov dword ptr [edi + 0x45], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0696: mov dl, byte ptr [esi + 0x49]
        R.m.w8(((R.edi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d0699: mov byte ptr [edi + 0x49], dl
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 4d069c: mov eax, dword ptr [esi + 0x4a]
        R.m.w32(((R.edi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 4d069f: mov dword ptr [edi + 0x4a], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d06a2: mov cl, byte ptr [esi + 0x4e]
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4d06a5: mov byte ptr [edi + 0x4e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d06a8: mov cl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d06ab: mov dl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d06ae: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d06b0: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d06b2: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d06b4: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d06b6: mov byte ptr [edi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d06b9: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d06bc: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d06be: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d06c0: xor al, cl
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4d06c2: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d06c6: mov byte ptr [edi + 0x4f], al
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d06c9: mov ebp, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d06cc: mov eax, dword ptr [0xae2d0c]
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 4d06d1: lea edx, [ebp + ebp*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d06d5: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4d06d8: sub edx, ebp
        R.m.w32(((R.edx + R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4d06da: mov dword ptr [edx + eax + 4], ecx
        pc = 0x4d07b9; continue; // 4d06de: jmp 0x4d07b9
      case 0x4d06e3:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d06e3: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d06e6: shl ecx, 4
        R.push((R.ecx >>> 0)); // 4d06e9: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4d06ea: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d06ef: add esp, 4
        pc = 0x4d06f2; continue;
      case 0x4d06f2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d06f2: test eax, eax
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 4d06f4: mov dword ptr [ebx], eax
        if (!R.zf) { pc = 0x4d075b; continue; } // 4d06f6: jne 0x4d075b
        pc = 0x4d06f8; continue;
      case 0x4d06f8:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 4d06f8: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4d06ff: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 4d0703: push edx
        R.push((R.eax >>> 0)); // 4d0704: push eax
        R.push(0x0); // 4d0705: push 0
        R.push(0x0); // 4d0707: push 0
        R.push(0x9a8190); // 4d0709: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d070e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d0713: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 4d0716: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 4d071d: lea edx, [esp + 0x2c]
        R.push(0x1708); // 4d0721: push 0x1708
        R.push((R.ecx >>> 0)); // 4d0726: push ecx
        R.push((R.edx >>> 0)); // 4d0727: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d0728: call 0x90d130
        R.push((R.eax >>> 0)); // 4d072d: push eax
        R.push(0x9870e8); // 4d072e: push 0x9870e8
        R.push(0xae24d0); // 4d0733: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d0738: call 0x944c9f
        R.push(0x0); // 4d073d: push 0
        R.push(0xae24d0); // 4d073f: push 0xae24d0
        R.push(0x9870e0); // 4d0744: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d0749: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d074e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4d0751: mov dword ptr [0xb67a34], 0
        pc = 0x4d075b; continue;
      case 0x4d075b:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d075b: mov ebp, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d075e: mov edx, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4d0764: mov ecx, dword ptr [ebx + 8]
        R.push((R.esi >>> 0)); // 4d0767: push esi
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 4d0768: lea eax, [ebp + ebp*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d076c: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 4d076f: sub eax, ebp
        R.m.w32(((R.eax + R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4d0771: mov dword ptr [eax + edx + 4], ecx
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4d0775: mov eax, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d0778: mov edx, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d077a: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d077d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4d0780: add ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4d0782: inc eax
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4d0783: mov dword ptr [ebx + 8], eax
        R.call(0x4cc810, { n: 1, thisEcx: true, calleeClean: true }); // 4d0786: call 0x4cc810
        pc = 0x4d078b; continue;
      case 0x4d078b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4d078b: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d078f: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 4d0795: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d0796: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4d079b: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4d079d: call 0x598370
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4d07a2: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 4d07a6: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d07a7: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d07ad: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4d07b2: mov ecx, eax
        R.call(0x598370, { n: 138, thisEcx: true, calleeClean: false }); // 4d07b4: call 0x598370
        pc = 0x4d07b9; continue;
      case 0x4d07b9:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 4d07b9: mov ecx, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 4d07c0: pop edi
        R.esi = (R.pop()) | 0; // 4d07c1: pop esi
        R.ebp = (R.pop()) | 0; // 4d07c2: pop ebp
        R.ebx = (R.pop()) | 0; // 4d07c3: pop ebx
        /* fs */ // 4d07c4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 4d07cb: add esp, 0x228
        return R.ret(1); // 4d07d1: ret 4
      default: throw new Error(`f_4d01e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
