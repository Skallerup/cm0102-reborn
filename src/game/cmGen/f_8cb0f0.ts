// 0x8cb0f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448ad0=3tc, 4cf5a0=1tc, 4d0c60=5c, 599800=2tc, 599890=2tc, 5a0590=1tc, 68d1b0=0t, 8db3a0=4c, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb0f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb0f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb0f0:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 8cb0f0: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 8cb0f3: push ebx
        R.push((R.ebp >>> 0)); // 8cb0f4: push ebp
        R.push((R.esi >>> 0)); // 8cb0f5: push esi
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cb0f6: mov esi, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 8cb0fa: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8cb0fb: mov edi, ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb0fd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cb103: push esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 8cb104: mov dword ptr [esp + 0x14], edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb108: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb10d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb10f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb334; continue; } // 8cb114: je 0x8cb334
        pc = 0x8cb11a; continue;
      case 0x8cb11a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb11a: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb11d: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb123: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb125: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb128: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb12b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb12d: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb130: test eax, eax
        if (R.zf) { pc = 0x8cb334; continue; } // 8cb132: je 0x8cb334
        pc = 0x8cb138; continue;
      case 0x8cb138:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cb138: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb13a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cb140: push esi
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 8cb141: mov dword ptr [esp + 0x21], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb145: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb14a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb14c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb16b; continue; } // 8cb151: je 0x8cb16b
        pc = 0x8cb153; continue;
      case 0x8cb153:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb153: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb156: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb15c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb15f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb162: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb164: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb166: lea eax, [edx + ecx*4]
        pc = 0x8cb16d; continue; // 8cb169: jmp 0x8cb16d
      case 0x8cb16b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cb16b: xor eax, eax
        pc = 0x8cb16d; continue;
      case 0x8cb16d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cb16d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0x888) | 0) >>> 0)) | 0; // 8cb16f: mov ecx, dword ptr [edi + 0x888]
        R.edx = (R.m.u32(((R.edi + 0x880) | 0) >>> 0)) | 0; // 8cb175: mov edx, dword ptr [edi + 0x880]
        R.push(0x8e54d0); // 8cb17b: push 0x8e54d0
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 8cb180: mov dword ptr [esp + 0x19], eax
        R.push(0xd); // 8cb184: push 0xd
        R.push((R.ecx >>> 0)); // 8cb186: push ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8cb187: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8cb18b: push edx
        R.push((R.eax >>> 0)); // 8cb18c: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8cb18d: call 0x946464
        R.ebx = ((R.eax >>> 0)) | 0; // 8cb192: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cb194: add esp, 0x14
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cb197: test ebx, ebx
        if (R.zf) { pc = 0x8cb334; continue; } // 8cb199: je 0x8cb334
        pc = 0x8cb19f; continue;
      case 0x8cb19f:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cb19f: mov edi, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8cb1a3: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0xc) | 0) >>> 0), 32); // 8cb1a5: cmp ecx, dword ptr [edi + 0xc]
        if (!R.zf) { pc = 0x8cb1ed; continue; } // 8cb1a8: jne 0x8cb1ed
        pc = 0x8cb1aa; continue;
      case 0x8cb1aa:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cb1aa: mov eax, dword ptr [edi + 4]
        R.esi = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8cb1ad: mov esi, dword ptr [edi + 0x1b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb1b0: test eax, eax
        if (R.zf) { pc = 0x8cb1e6; continue; } // 8cb1b2: je 0x8cb1e6
        pc = 0x8cb1b4; continue;
      case 0x8cb1b4:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8cb1b4: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8cb1b7: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cb1ba: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cb1bd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb1c2: test eax, eax
        if (R.zf) { pc = 0x8cb1e6; continue; } // 8cb1c4: je 0x8cb1e6
        pc = 0x8cb1c6; continue;
      case 0x8cb1c6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cb1c6: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cb1c8: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cb1cb: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8cb1ce: mov ecx, dword ptr [edi + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cb1d1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cb1d4: mov eax, dword ptr [0xae23bc]
        R.esi = (R.add((R.esi >>> 0), R.m.u32(((R.eax + R.edx * 2 + 0x52) | 0) >>> 0), 32)) | 0; // 8cb1d9: add esi, dword ptr [eax + edx*2 + 0x52]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cb1dd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb1e2: test eax, eax
        if (!R.zf) { pc = 0x8cb1c6; continue; } // 8cb1e4: jne 0x8cb1c6
        pc = 0x8cb1e6; continue;
      case 0x8cb1e6:
        R.ebp = (0x1) | 0; // 8cb1e6: mov ebp, 1
        pc = 0x8cb233; continue; // 8cb1eb: jmp 0x8cb233
      case 0x8cb1ed:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb1ed: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cb1f3: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb1f4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb1f9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb1fb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb21a; continue; } // 8cb200: je 0x8cb21a
        pc = 0x8cb202; continue;
      case 0x8cb202:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb202: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb205: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb20b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb20e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb211: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb213: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb215: lea eax, [edx + ecx*4]
        pc = 0x8cb21c; continue; // 8cb218: jmp 0x8cb21c
      case 0x8cb21a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cb21a: xor eax, eax
        pc = 0x8cb21c; continue;
      case 0x8cb21c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb21c: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8cb222: push 0
        R.push(0xffffffff); // 8cb224: push -1
        R.push(0x0); // 8cb226: push 0
        R.push((R.eax >>> 0)); // 8cb228: push eax
        R.push((R.esi >>> 0)); // 8cb229: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8cb22a: call 0x4d0c60
        R.esi = ((R.eax >>> 0)) | 0; // 8cb22f: mov esi, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8cb231: xor ebp, ebp
        pc = 0x8cb233; continue;
      case 0x8cb233:
        R.ecx = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 8cb233: movsx ecx, byte ptr [ebx]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8cb236: imul ecx, esi
        R.eax = (0x51eb851f) | 0; // 8cb239: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8cb23e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8cb240: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8cb243: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8cb245: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb248: add edx, eax
        R.esi = ((R.edx >>> 0)) | 0; // 8cb24a: mov esi, edx
        R.sub((R.esi >>> 0), 0x3e8, 32); // 8cb24c: cmp esi, 0x3e8
        if (R.cL) { pc = 0x8cb334; continue; } // 8cb252: jl 0x8cb334
        pc = 0x8cb258; continue;
      case 0x8cb258:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cb258: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 8cb25c: push ebp
        R.push((R.edi >>> 0)); // 8cb25d: push edi
        R.push((R.esi >>> 0)); // 8cb25e: push esi
        R.push((R.ebx >>> 0)); // 8cb25f: push ebx
        R.call(0x8db3a0, { n: 4, thisEcx: false, calleeClean: true }); // 8cb260: call 0x8db3a0
        R.eax = (R.m.u32(((R.ebx + 0x5) | 0) >>> 0)) | 0; // 8cb265: mov eax, dword ptr [ebx + 5]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb268: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb26e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb270: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb273: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb276: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb278: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cb27b: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8cb281: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cb282: call 0x5a0590
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8cb287: mov edi, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb28b: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8cb291: push edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8cb292: mov dword ptr [esp + 0x30], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb296: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb29b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb29d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb2bc; continue; } // 8cb2a2: je 0x8cb2bc
        pc = 0x8cb2a4; continue;
      case 0x8cb2a4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb2a4: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb2a7: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb2ad: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb2b0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb2b3: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb2b5: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb2b7: lea eax, [edx + ecx*4]
        pc = 0x8cb2be; continue; // 8cb2ba: jmp 0x8cb2be
      case 0x8cb2bc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cb2bc: xor eax, eax
        pc = 0x8cb2be; continue;
      case 0x8cb2be:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cb2be: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8cb2c4: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cb2c5: call 0x5a0590
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb2ca: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8cb2d0: push edi
        R.ebp = ((R.eax >>> 0)) | 0; // 8cb2d1: mov ebp, eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb2d3: call 0x4cf5a0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb2d8: mov edx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb2de: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb2e3: test eax, eax
        if (R.zf) { pc = 0x8cb2f9; continue; } // 8cb2e5: je 0x8cb2f9
        pc = 0x8cb2e7; continue;
      case 0x8cb2e7:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb2e7: mov eax, dword ptr [eax + 4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb2ea: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb2ed: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb2f0: add ecx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8cb2f2: add eax, edx
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cb2f4: lea ecx, [eax + ecx*4]
        pc = 0x8cb2fb; continue; // 8cb2f7: jmp 0x8cb2fb
      case 0x8cb2f9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb2f9: xor ecx, ecx
        pc = 0x8cb2fb; continue;
      case 0x8cb2fb:
        R.eax = (R.m.u32(((R.ebx + 0x5) | 0) >>> 0)) | 0; // 8cb2fb: mov eax, dword ptr [ebx + 5]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb2fe: add edx, eax
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb300: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 8cb303: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb306: add edi, eax
        R.edx = (((R.edx + R.edi * 4) | 0)) | 0; // 8cb308: lea edx, [edx + edi*4]
        R.push((R.edx >>> 0)); // 8cb30b: push edx
        R.push((R.ecx >>> 0)); // 8cb30c: push ecx
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 8cb30d: mov ecx, dword ptr [0xad9dac]
        R.push((R.esi >>> 0)); // 8cb313: push esi
        R.call(0x448ad0, { n: 3, thisEcx: true, calleeClean: true }); // 8cb314: call 0x448ad0
        R.eax = ((R.esi >>> 0)) | 0; // 8cb319: mov eax, esi
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cb31b: mov ecx, dword ptr [esp + 0x2c]
        R.edx = R.eax < 0 ? -1 : 0; // 8cb31f: cdq 
        R.edi = ((R.edx >>> 0)) | 0; // 8cb320: mov edi, edx
        R.esi = ((R.eax >>> 0)) | 0; // 8cb322: mov esi, eax
        R.push((R.edi >>> 0)); // 8cb324: push edi
        R.push((R.esi >>> 0)); // 8cb325: push esi
        R.call(0x599800, { n: 2, thisEcx: true, calleeClean: true }); // 8cb326: call 0x599800
        R.push((R.edi >>> 0)); // 8cb32b: push edi
        R.push((R.esi >>> 0)); // 8cb32c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cb32d: mov ecx, ebp
        R.call(0x599890, { n: 2, thisEcx: true, calleeClean: true }); // 8cb32f: call 0x599890
        pc = 0x8cb334; continue;
      case 0x8cb334:
        R.edi = (R.pop()) | 0; // 8cb334: pop edi
        R.esi = (R.pop()) | 0; // 8cb335: pop esi
        R.ebp = (R.pop()) | 0; // 8cb336: pop ebp
        R.ebx = (R.pop()) | 0; // 8cb337: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cb338: add esp, 0x14
        return R.ret(2); // 8cb33b: ret 8
      default: throw new Error(`f_8cb0f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
