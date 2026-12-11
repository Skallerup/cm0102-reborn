// 0x90e0a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 539c60=0, 53a1b0=2t, 53ab90=2, 53b900=1, 549ef0=2tc, 54a110=0t, 85add0=2c, 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90e0a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90e0a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90e0a0:
        R.push(0xffffffff); // 90e0a0: push -1
        R.push(0x9655a0); // 90e0a2: push 0x9655a0
        R.eax = (0) | 0; // 90e0a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90e0ad: push eax
        /* fs */ // 90e0ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 90e0b5: sub esp, 0x28
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e0b8: mov eax, dword ptr [0xae236c]
        R.sub((R.eax >>> 0), 0x7530, 32); // 90e0bd: cmp eax, 0x7530
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 90e0c2: mov dword ptr [esp], eax
        if (R.cL) { pc = 0x90e0d0; continue; } // 90e0c6: jl 0x90e0d0
        pc = 0x90e0c8; continue;
      case 0x90e0c8:
        R.m.w32(((R.esp) | 0) >>> 0, 0x7530); // 90e0c8: mov dword ptr [esp], 0x7530
        pc = 0x90e0d0; continue;
      case 0x90e0d0:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 90e0d0: mov ecx, dword ptr [esp + 0x40]
        R.push((R.ebx >>> 0)); // 90e0d4: push ebx
        R.push((R.ebp >>> 0)); // 90e0d5: push ebp
        R.push((R.esi >>> 0)); // 90e0d6: push esi
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 90e0d7: lea eax, [ecx + ecx*4]
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90e0da: mov esi, dword ptr [esp + 0x44]
        R.push((R.edi >>> 0)); // 90e0de: push edi
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 90e0df: lea eax, [ecx + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 90e0e2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 90e0e5: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 90e0ea: lea ebp, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 90e0ed: mov edx, dword ptr [esp + 0x54]
        R.eax = (((R.edx * 8) | 0)) | 0; // 90e0f1: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90e0f8: sub eax, edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 90e0fa: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 90e0fd: mov eax, dword ptr [0xae23c4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 90e102: lea edx, [eax + edx*2]
        R.eax = (0x55555556) | 0; // 90e105: mov eax, 0x55555556
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 90e10a: mov dword ptr [esp + 0x50], edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 90e10e: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90e110: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 90e117: mov dword ptr [ebp], ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e11a: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 90e11c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 90e11e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e121: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90e123: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e126: test eax, eax
        R.ebx = (((R.edx + R.edx * 2) | 0)) | 0; // 90e128: lea ebx, [edx + edx*2]
        if (R.zf) { pc = 0x90e150; continue; } // 90e12b: je 0x90e150
        pc = 0x90e12d; continue;
      case 0x90e12d:
        R.push((R.eax >>> 0)); // 90e12d: push eax
        R.call(0x539c60, { n: 0, thisEcx: false, calleeClean: false }); // 90e12e: call 0x539c60
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 90e133: mov dword ptr [ebp + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90e136: mov ecx, dword ptr [esi + 0x53]
        R.push((R.ecx >>> 0)); // 90e139: push ecx
        R.call(0x53a1b0, { n: 2, thisEcx: true, calleeClean: false }); // 90e13a: call 0x53a1b0
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 90e13f: mov dword ptr [ebp + 8], eax
        R.edx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 90e142: mov edx, dword ptr [0xae23f8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90e148: add esp, 8
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 90e14b: mov dword ptr [ebp + 0xc], edx
        pc = 0x90e1ae; continue; // 90e14e: jmp 0x90e1ae
      case 0x90e150:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e150: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((0xae2398) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e155: imul dword ptr [0xae2398]
        R.push(0x0); // 90e15b: push 0
        R.push(0x8000); // 90e15d: push 0x8000
        R.push((R.edx >>> 0)); // 90e162: push edx
        R.push((R.eax >>> 0)); // 90e163: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e164: call 0x945e80
        R.ecx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 90e169: mov ecx, dword ptr [0xae23f0]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 90e16f: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e172: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 90e175: lea edx, [ecx + eax*4]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 90e178: mov dword ptr [ebp + 4], edx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e17b: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((0xae239c) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e180: imul dword ptr [0xae239c]
        R.push(0x0); // 90e186: push 0
        R.push(0x8000); // 90e188: push 0x8000
        R.push((R.edx >>> 0)); // 90e18d: push edx
        R.push((R.eax >>> 0)); // 90e18e: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e18f: call 0x945e80
        R.ecx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 90e194: mov ecx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 90e19a: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e19d: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 90e1a0: lea edx, [ecx + eax*4]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 90e1a3: mov dword ptr [ebp + 8], edx
        R.eax = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 90e1a6: mov eax, dword ptr [0xae23f8]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 90e1ab: mov dword ptr [ebp + 0xc], eax
        pc = 0x90e1ae; continue;
      case 0x90e1ae:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 90e1ae: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e1b2: test eax, eax
        if (R.zf) { pc = 0x90e1f5; continue; } // 90e1b4: je 0x90e1f5
        pc = 0x90e1b6; continue;
      case 0x90e1b6:
        R.ecx = (((R.ebx + -0x11) | 0)) | 0; // 90e1b6: lea ecx, [ebx - 0x11]
        R.push((R.ecx >>> 0)); // 90e1b9: push ecx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e1ba: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e1bf: cdq 
        R.push(0x0); // 90e1c0: push 0
        R.push(0x16d); // 90e1c2: push 0x16d
        R.push((R.edx >>> 0)); // 90e1c7: push edx
        R.push((R.eax >>> 0)); // 90e1c8: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e1c9: call 0x945e40
        R.push(0x0); // 90e1ce: push 0
        R.push(0x8000); // 90e1d0: push 0x8000
        R.push((R.edx >>> 0)); // 90e1d5: push edx
        R.push((R.eax >>> 0)); // 90e1d6: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e1d7: call 0x945e80
        R.push((R.eax >>> 0)); // 90e1dc: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90e1dd: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 90e1e1: call 0x549ef0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 90e1e6: mov dword ptr [esp + 0x40], 0
        R.push((R.eax >>> 0)); // 90e1ee: push eax
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 90e1ef: lea edx, [esp + 0x24]
        pc = 0x90e255; continue; // 90e1f3: jmp 0x90e255
      case 0x90e1f5:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e1f5: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e1fa: cdq 
        R.push(0x0); // 90e1fb: push 0
        R.push(0xe); // 90e1fd: push 0xe
        R.push((R.edx >>> 0)); // 90e1ff: push edx
        R.push((R.eax >>> 0)); // 90e200: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e201: call 0x945e40
        R.push(0x0); // 90e206: push 0
        R.push(0x8000); // 90e208: push 0x8000
        R.push((R.edx >>> 0)); // 90e20d: push edx
        R.push((R.eax >>> 0)); // 90e20e: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e20f: call 0x945e80
        R.ecx = ((R.ebx >>> 0)) | 0; // 90e214: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e216: sub ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), 0x11, 32)) | 0; // 90e218: sub ecx, 0x11
        R.push((R.ecx >>> 0)); // 90e21b: push ecx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e21c: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e221: cdq 
        R.push(0x0); // 90e222: push 0
        R.push(0x16d); // 90e224: push 0x16d
        R.push((R.edx >>> 0)); // 90e229: push edx
        R.push((R.eax >>> 0)); // 90e22a: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e22b: call 0x945e40
        R.push(0x0); // 90e230: push 0
        R.push(0x8000); // 90e232: push 0x8000
        R.push((R.edx >>> 0)); // 90e237: push edx
        R.push((R.eax >>> 0)); // 90e238: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e239: call 0x945e80
        R.push((R.eax >>> 0)); // 90e23e: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 90e23f: lea ecx, [esp + 0x28]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 90e243: call 0x549ef0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 90e248: mov dword ptr [esp + 0x40], 1
        R.push((R.eax >>> 0)); // 90e250: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 90e251: lea edx, [esp + 0x1c]
        pc = 0x90e255; continue;
      case 0x90e255:
        R.push((R.edx >>> 0)); // 90e255: push edx
        R.ecx = (((R.ebp + 0x10) | 0)) | 0; // 90e256: lea ecx, [ebp + 0x10]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 90e259: call 0x417c10
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 90e25e: or edi, 0xffffffff
        R.push(0xae2c90); // 90e261: push 0xae2c90
        R.push((R.ebp >>> 0)); // 90e266: push ebp
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 90e267: mov dword ptr [esp + 0x48], edi
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 90e26b: call 0x53ab90
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90e270: movsx ax, al
        R.m.w16(((R.ebp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90e274: mov word ptr [ebp + 0x18], ax
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90e278: mov ecx, dword ptr [esi + 0x53]
        R.m.w32(((R.ebp + 0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 90e27b: mov dword ptr [ebp + 0x1a], ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90e27e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9d0120) | 0) >>> 0)) | 0; // 90e280: mov ecx, dword ptr [0x9d0120]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90e286: add esp, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90e289: cmp eax, ecx
        if (R.zf) { pc = 0x90e2b6; continue; } // 90e28b: je 0x90e2b6
        pc = 0x90e28d; continue;
      case 0x90e28d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 90e28d: cmp eax, dword ptr [0x9d0134]
        if (R.zf) { pc = 0x90e2b6; continue; } // 90e293: je 0x90e2b6
        pc = 0x90e295; continue;
      case 0x90e295:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 90e295: cmp eax, dword ptr [0x9d0128]
        if (R.zf) { pc = 0x90e2b6; continue; } // 90e29b: je 0x90e2b6
        pc = 0x90e29d; continue;
      case 0x90e29d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 90e29d: cmp eax, dword ptr [0x9d01a0]
        if (R.zf) { pc = 0x90e2b6; continue; } // 90e2a3: je 0x90e2b6
        pc = 0x90e2a5; continue;
      case 0x90e2a5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 90e2a5: cmp eax, dword ptr [0x9d0124]
        if (R.zf) { pc = 0x90e2b6; continue; } // 90e2ab: je 0x90e2b6
        pc = 0x90e2ad; continue;
      case 0x90e2ad:
        R.m.w32(((R.ebp + 0x1e) | 0) >>> 0, 0x0); // 90e2ad: mov dword ptr [ebp + 0x1e], 0
        pc = 0x90e2ce; continue; // 90e2b4: jmp 0x90e2ce
      case 0x90e2b6:
        R.eax = (R.m.u32(((0x9cf424) | 0) >>> 0)) | 0; // 90e2b6: mov eax, dword ptr [0x9cf424]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 90e2bb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 90e2be: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e2c1: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 90e2c3: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 90e2c8: lea ecx, [eax + edx*2]
        R.m.w32(((R.ebp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 90e2cb: mov dword ptr [ebp + 0x1e], ecx
        pc = 0x90e2ce; continue;
      case 0x90e2ce:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90e2ce: lea ecx, [esp + 0x20]
        R.m.w8(((R.ebp + 0x22) | 0) >>> 0, 0x0); // 90e2d2: mov byte ptr [ebp + 0x22], 0
        R.m.w8(((R.ebp + 0x23) | 0) >>> 0, 0x0); // 90e2d6: mov byte ptr [ebp + 0x23], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 90e2da: call 0x54a110
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90e2df: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 90e2e3: push eax
        R.push((R.edx >>> 0)); // 90e2e4: push edx
        R.ecx = (((R.ebp + 0x29) | 0)) | 0; // 90e2e5: lea ecx, [ebp + 0x29]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x2); // 90e2e8: mov dword ptr [esp + 0x48], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 90e2f0: call 0x417c10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90e2f5: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 90e2f9: mov dword ptr [esp + 0x40], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 90e2fd: call 0x54a110
        R.push((R.eax >>> 0)); // 90e302: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 90e303: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 90e307: push eax
        R.ecx = (((R.ebp + 0x31) | 0)) | 0; // 90e308: lea ecx, [ebp + 0x31]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x3); // 90e30b: mov dword ptr [esp + 0x48], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 90e313: call 0x417c10
        R.push((R.esi >>> 0)); // 90e318: push esi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 90e319: mov dword ptr [esp + 0x44], edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90e31d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90e322: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e325: test eax, eax
        if (R.zf) { pc = 0x90e33d; continue; } // 90e327: je 0x90e33d
        pc = 0x90e329; continue;
      case 0x90e329:
        R.m.w32(((R.ebp + 0x39) | 0) >>> 0, 0x0); // 90e329: mov dword ptr [ebp + 0x39], 0
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 90e330: mov dword ptr [ebp + 0x24], esi
        R.m.w8(((R.ebp + 0x3d) | 0) >>> 0, 0x0); // 90e333: mov byte ptr [ebp + 0x3d], 0
        R.m.w8(((R.ebp + 0x28) | 0) >>> 0, 0xb); // 90e337: mov byte ptr [ebp + 0x28], 0xb
        pc = 0x90e34f; continue; // 90e33b: jmp 0x90e34f
      case 0x90e33d:
        R.m.w32(((R.ebp + 0x39) | 0) >>> 0, (R.esi >>> 0)); // 90e33d: mov dword ptr [ebp + 0x39], esi
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, 0x0); // 90e340: mov dword ptr [ebp + 0x24], 0
        R.m.w8(((R.ebp + 0x3d) | 0) >>> 0, 0xb); // 90e347: mov byte ptr [ebp + 0x3d], 0xb
        R.m.w8(((R.ebp + 0x28) | 0) >>> 0, 0x0); // 90e34b: mov byte ptr [ebp + 0x28], 0
        pc = 0x90e34f; continue;
      case 0x90e34f:
        R.ecx = (((R.ebx + -0x1) | 0)) | 0; // 90e34f: lea ecx, [ebx - 1]
        R.push((R.ecx >>> 0)); // 90e352: push ecx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e353: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e358: cdq 
        R.push(0x0); // 90e359: push 0
        R.push(0x16d); // 90e35b: push 0x16d
        R.push((R.edx >>> 0)); // 90e360: push edx
        R.push((R.eax >>> 0)); // 90e361: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e362: call 0x945e40
        R.push(0x0); // 90e367: push 0
        R.push(0x8000); // 90e369: push 0x8000
        R.push((R.edx >>> 0)); // 90e36e: push edx
        R.push((R.eax >>> 0)); // 90e36f: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e370: call 0x945e80
        R.push((R.eax >>> 0)); // 90e375: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 90e376: lea ecx, [esp + 0x28]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 90e37a: call 0x549ef0
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90e37f: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 90e383: push eax
        R.push((R.edx >>> 0)); // 90e384: push edx
        R.ecx = (((R.ebp + 0x3e) | 0)) | 0; // 90e385: lea ecx, [ebp + 0x3e]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x4); // 90e388: mov dword ptr [esp + 0x48], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 90e390: call 0x417c10
        R.ebx = (R.add((R.ebx >>> 0), 0x6, 32)) | 0; // 90e395: add ebx, 6
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 90e398: mov dword ptr [esp + 0x40], edi
        R.push((R.ebx >>> 0)); // 90e39c: push ebx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e39d: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e3a2: cdq 
        R.push(0x0); // 90e3a3: push 0
        R.push(0x16d); // 90e3a5: push 0x16d
        R.push((R.edx >>> 0)); // 90e3aa: push edx
        R.push((R.eax >>> 0)); // 90e3ab: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e3ac: call 0x945e40
        R.push(0x0); // 90e3b1: push 0
        R.push(0x8000); // 90e3b3: push 0x8000
        R.push((R.edx >>> 0)); // 90e3b8: push edx
        R.push((R.eax >>> 0)); // 90e3b9: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e3ba: call 0x945e80
        R.push((R.eax >>> 0)); // 90e3bf: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 90e3c0: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 90e3c4: call 0x549ef0
        R.push((R.eax >>> 0)); // 90e3c9: push eax
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 90e3ca: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 90e3ce: push eax
        R.ecx = (((R.ebp + 0x46) | 0)) | 0; // 90e3cf: lea ecx, [ebp + 0x46]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x5); // 90e3d2: mov dword ptr [esp + 0x48], 5
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 90e3da: call 0x417c10
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 90e3df: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x66666667) | 0; // 90e3e6: mov eax, 0x66666667
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 90e3eb: mov dword ptr [esp + 0x40], edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e3ef: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 90e3f1: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 90e3f3: mov ecx, edx
        R.m.w32(((R.ebp + 0x52) | 0) >>> 0, 0x0); // 90e3f5: mov dword ptr [ebp + 0x52], 0
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 90e3fc: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 90e3ff: add edx, ecx
        R.m.w32(((R.ebp + 0x4e) | 0) >>> 0, (R.edx >>> 0)); // 90e401: mov dword ptr [ebp + 0x4e], edx
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e404: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e409: cdq 
        R.ebx = (0xa) | 0; // 90e40a: mov ebx, 0xa
        R.push(0x0); // 90e40f: push 0
        R.push((R.ebx >>> 0)); // 90e411: push ebx
        R.push((R.edx >>> 0)); // 90e412: push edx
        R.push((R.eax >>> 0)); // 90e413: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e414: call 0x945e40
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 90e419: xor edi, edi
        R.push((R.edi >>> 0)); // 90e41b: push edi
        R.push(0x8000); // 90e41c: push 0x8000
        R.push((R.edx >>> 0)); // 90e421: push edx
        R.push((R.eax >>> 0)); // 90e422: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e423: call 0x945e80
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90e428: inc al
        R.m.w8(((R.ebp + 0x57) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e42a: mov byte ptr [ebp + 0x57], bl
        R.m.w8(((R.ebp + 0x56) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90e42d: mov byte ptr [ebp + 0x56], al
        R.m.w8(((R.ebp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e430: mov byte ptr [ebp + 0x58], bl
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e433: mov byte ptr [ebp + 0x59], bl
        R.m.w8(((R.ebp + 0x5a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e436: mov byte ptr [ebp + 0x5a], bl
        R.m.w8(((R.ebp + 0x5b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e439: mov byte ptr [ebp + 0x5b], bl
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e43c: mov byte ptr [ebp + 0x5c], bl
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90e43f: mov edx, dword ptr [esp + 0x50]
        R.push((R.esi >>> 0)); // 90e443: push esi
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90e444: mov byte ptr [ebp + 0x5d], bl
        R.m.w8(((R.ebp + 0x5f) | 0) >>> 0, 0x2); // 90e447: mov byte ptr [ebp + 0x5f], 2
        R.m.w32(((R.ebp + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 90e44b: mov dword ptr [ebp + 0x61], edx
        R.m.w32(((R.ebp + 0x65) | 0) >>> 0, (R.edi >>> 0)); // 90e44e: mov dword ptr [ebp + 0x65], edi
        R.m.w32(((R.ebp + 0x69) | 0) >>> 0, (R.edi >>> 0)); // 90e451: mov dword ptr [ebp + 0x69], edi
        R.m.w8(((R.ebp + 0x6d) | 0) >>> 0, 0x0); // 90e454: mov byte ptr [ebp + 0x6d], 0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90e458: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90e45d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e460: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 90e462: mov eax, dword ptr [esp + 0x5c]
        if (R.zf) { pc = 0x90e478; continue; } // 90e466: je 0x90e478
        pc = 0x90e468; continue;
      case 0x90e468:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 90e468: cmp eax, edi
        if (R.zf) { pc = 0x90e472; continue; } // 90e46a: je 0x90e472
        pc = 0x90e46c; continue;
      case 0x90e46c:
        R.m.w8(((R.ebp + 0x5e) | 0) >>> 0, 0x8); // 90e46c: mov byte ptr [ebp + 0x5e], 8
        pc = 0x90e486; continue; // 90e470: jmp 0x90e486
      case 0x90e472:
        R.m.w8(((R.ebp + 0x5e) | 0) >>> 0, 0x4); // 90e472: mov byte ptr [ebp + 0x5e], 4
        pc = 0x90e486; continue; // 90e476: jmp 0x90e486
      case 0x90e478:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 90e478: cmp eax, edi
        if (R.zf) { pc = 0x90e482; continue; } // 90e47a: je 0x90e482
        pc = 0x90e47c; continue;
      case 0x90e47c:
        R.m.w8(((R.ebp + 0x5e) | 0) >>> 0, 0x2); // 90e47c: mov byte ptr [ebp + 0x5e], 2
        pc = 0x90e486; continue; // 90e480: jmp 0x90e486
      case 0x90e482:
        R.m.w8(((R.ebp + 0x5e) | 0) >>> 0, 0x1); // 90e482: mov byte ptr [ebp + 0x5e], 1
        pc = 0x90e486; continue;
      case 0x90e486:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 90e486: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90e48a: xor esi, esi
        R.edi = (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 90e48c: movsx edi, byte ptr [esp + 0x4c]
        R.edx = R.eax < 0 ? -1 : 0; // 90e491: cdq 
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 90e492: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 90e496: mov dword ptr [esp + 0x14], edx
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 90e49a: mov bl, 0xf
        pc = 0x90e49c; continue;
      case 0x90e49c:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e49c: call 0x946a04
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90e4a1: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 90e4a5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90e4a6: mov ecx, dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 90e4aa: cdq 
        R.push((R.ecx >>> 0)); // 90e4ab: push ecx
        R.push((R.edx >>> 0)); // 90e4ac: push edx
        R.push((R.eax >>> 0)); // 90e4ad: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e4ae: call 0x945e40
        R.push(0x0); // 90e4b3: push 0
        R.push(0x8000); // 90e4b5: push 0x8000
        R.push((R.edx >>> 0)); // 90e4ba: push edx
        R.push((R.eax >>> 0)); // 90e4bb: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e4bc: call 0x945e80
        R.ecx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 90e4c1: mov ecx, dword ptr [0xae23c4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90e4c7: inc esi
        R.sub((R.edi >>> 0), 0x7, 32); // 90e4c8: cmp edi, 7
        if (!R.cBE) { pc = 0x90e5c4; continue; } // 90e4cb: ja 0x90e5c4
        pc = 0x90e4d1; continue;
      case 0x90e4d1:
        pc = [0x90e4d8, 0x90e4f4, 0x90e542, 0x90e51b, 0x90e55e, 0x90e57a, 0x90e596, 0x90e5b2][R.edi >>> 0]; continue; // 90e4d1: jmp dword ptr [edi*4 + 0x90e740]
      case 0x90e4d8:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e4d8: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e4df: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e4e1: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0xf) | 0) >>> 0), 0x14, 8); // 90e4e4: cmp byte ptr [ecx + edx*2 + 0xf], 0x14
        if (R.zf) { pc = 0x90e5d0; continue; } // 90e4e9: je 0x90e5d0
        pc = 0x90e4ef; continue;
      case 0x90e4ef:
        pc = 0x90e5c4; continue; // 90e4ef: jmp 0x90e5c4
      case 0x90e4f4:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e4f4: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e4fb: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e4fd: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x11) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e500: cmp byte ptr [ecx + edx*2 + 0x11], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e504: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e507: jl 0x90e5c4
        pc = 0x90e50d; continue;
      case 0x90e50d:
        R.sub(R.m.u8(((R.edx + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e50d: cmp byte ptr [edx + 0x18], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e510: jge 0x90e5d0
        pc = 0x90e516; continue;
      case 0x90e516:
        pc = 0x90e5c4; continue; // 90e516: jmp 0x90e5c4
      case 0x90e51b:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e51b: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e522: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e524: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x11) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e527: cmp byte ptr [ecx + edx*2 + 0x11], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e52b: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e52e: jl 0x90e5c4
        pc = 0x90e534; continue;
      case 0x90e534:
        R.sub(R.m.u8(((R.edx + 0x19) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e534: cmp byte ptr [edx + 0x19], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e537: jge 0x90e5d0
        pc = 0x90e53d; continue;
      case 0x90e53d:
        pc = 0x90e5c4; continue; // 90e53d: jmp 0x90e5c4
      case 0x90e542:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e542: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e549: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e54b: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x11) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e54e: cmp byte ptr [ecx + edx*2 + 0x11], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e552: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e555: jl 0x90e5c4
        pc = 0x90e557; continue;
      case 0x90e557:
        R.sub(R.m.u8(((R.edx + 0x17) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e557: cmp byte ptr [edx + 0x17], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e55a: jge 0x90e5d0
        pc = 0x90e55c; continue;
      case 0x90e55c:
        pc = 0x90e5c4; continue; // 90e55c: jmp 0x90e5c4
      case 0x90e55e:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e55e: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e565: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e567: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x13) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e56a: cmp byte ptr [ecx + edx*2 + 0x13], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e56e: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e571: jl 0x90e5c4
        pc = 0x90e573; continue;
      case 0x90e573:
        R.sub(R.m.u8(((R.edx + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e573: cmp byte ptr [edx + 0x18], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e576: jge 0x90e5d0
        pc = 0x90e578; continue;
      case 0x90e578:
        pc = 0x90e5c4; continue; // 90e578: jmp 0x90e5c4
      case 0x90e57a:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e57a: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e581: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e583: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x13) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e586: cmp byte ptr [ecx + edx*2 + 0x13], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e58a: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e58d: jl 0x90e5c4
        pc = 0x90e58f; continue;
      case 0x90e58f:
        R.sub(R.m.u8(((R.edx + 0x19) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e58f: cmp byte ptr [edx + 0x19], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e592: jge 0x90e5d0
        pc = 0x90e594; continue;
      case 0x90e594:
        pc = 0x90e5c4; continue; // 90e594: jmp 0x90e5c4
      case 0x90e596:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e596: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e59d: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e59f: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x13) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e5a2: cmp byte ptr [ecx + edx*2 + 0x13], bl
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 90e5a6: lea edx, [ecx + edx*2]
        if (R.cL) { pc = 0x90e5c4; continue; } // 90e5a9: jl 0x90e5c4
        pc = 0x90e5ab; continue;
      case 0x90e5ab:
        R.sub(R.m.u8(((R.edx + 0x17) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e5ab: cmp byte ptr [edx + 0x17], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e5ae: jge 0x90e5d0
        pc = 0x90e5b0; continue;
      case 0x90e5b0:
        pc = 0x90e5c4; continue; // 90e5b0: jmp 0x90e5c4
      case 0x90e5b2:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e5b2: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e5b9: sub edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 90e5bb: lea edx, [edx + edx*4]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x15) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90e5be: cmp byte ptr [ecx + edx*2 + 0x15], bl
        if (!R.cL) { pc = 0x90e5d0; continue; } // 90e5c2: jge 0x90e5d0
        pc = 0x90e5c4; continue;
      case 0x90e5c4:
        R.sub((R.esi >>> 0), 0x3e8, 32); // 90e5c4: cmp esi, 0x3e8
        if (R.cL) { pc = 0x90e49c; continue; } // 90e5ca: jl 0x90e49c
        pc = 0x90e5d0; continue;
      case 0x90e5d0:
        R.edx = (((R.eax * 8) | 0)) | 0; // 90e5d0: lea edx, [eax*8]
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90e5d7: mov edi, dword ptr [esp + 0x50]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e5db: sub edx, eax
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 90e5dd: mov ebx, dword ptr [esp + 0x48]
        R.push((R.ebx >>> 0)); // 90e5e1: push ebx
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 90e5e2: lea eax, [edx + edx*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 90e5e5: lea esi, [ecx + eax*2]
        R.ecx = (0x11) | 0; // 90e5e8: mov ecx, 0x11
        R.str('rep movsd'); // 90e5ed: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 90e5ef: movsw word ptr es:[edi], word ptr [esi]
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90e5f1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90e5f6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e5f9: test eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90e5fb: mov ax, word ptr [ebx + 0x80]
        if (!R.zf) { pc = 0x90e638; continue; } // 90e602: jne 0x90e638
        pc = 0x90e604; continue;
      case 0x90e604:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 90e604: cmp ax, 0x1388
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e608: movsx ecx, ax
        if (R.cLE) { pc = 0x90e623; continue; } // 90e60b: jle 0x90e623
        pc = 0x90e60d; continue;
      case 0x90e60d:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 90e60d: mov dword ptr [esp + 0x4c], ecx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 90e611: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.016; // 90e615: fmul qword ptr [0x970a80]
        R.st[0] = R.st[0] + 20.0; // 90e61b: fadd qword ptr [0x968ea8]
        pc = 0x90e66d; continue; // 90e621: jmp 0x90e66d
      case 0x90e623:
        R.eax = (0x51eb851f) | 0; // 90e623: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e628: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 90e62a: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 90e62d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 90e62f: shr eax, 0x1f
        R.esi = (((R.edx + R.eax + -0x64) | 0)) | 0; // 90e632: lea esi, [edx + eax - 0x64]
        pc = 0x90e674; continue; // 90e636: jmp 0x90e674
      case 0x90e638:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 90e638: cmp ax, 0x1388
        if (R.cLE) { pc = 0x90e656; continue; } // 90e63c: jle 0x90e656
        pc = 0x90e63e; continue;
      case 0x90e63e:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e63e: movsx ecx, ax
        R.eax = (0x51eb851f) | 0; // 90e641: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90e646: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 90e648: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 90e64b: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 90e64d: shr ecx, 0x1f
        R.esi = (((R.edx + R.ecx + 0x28) | 0)) | 0; // 90e650: lea esi, [edx + ecx + 0x28]
        pc = 0x90e674; continue; // 90e654: jmp 0x90e674
      case 0x90e656:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e656: movsx edx, ax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 90e659: mov dword ptr [esp + 0x4c], edx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 90e65d: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.052; // 90e661: fmul qword ptr [0x970a78]
        R.st[0] = R.st[0] - 150.0; // 90e667: fsub qword ptr [0x968f50]
        pc = 0x90e66d; continue;
      case 0x90e66d:
        R.ftol(); // 90e66d: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 90e672: mov esi, eax
        pc = 0x90e674; continue;
      case 0x90e674:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 90e674: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e678: test eax, eax
        if (R.zf) { pc = 0x90e6a4; continue; } // 90e67a: je 0x90e6a4
        pc = 0x90e67c; continue;
      case 0x90e67c:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e67c: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e681: cdq 
        R.push(0x0); // 90e682: push 0
        R.push(0x29); // 90e684: push 0x29
        R.push((R.edx >>> 0)); // 90e686: push edx
        R.push((R.eax >>> 0)); // 90e687: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e688: call 0x945e40
        R.push(0x0); // 90e68d: push 0
        R.push(0x8000); // 90e68f: push 0x8000
        R.push((R.edx >>> 0)); // 90e694: push edx
        R.push((R.eax >>> 0)); // 90e695: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e696: call 0x945e80
        R.ecx = (0xffffffe2) | 0; // 90e69b: mov ecx, 0xffffffe2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e6a0: sub ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90e6a2: add esi, ecx
        pc = 0x90e6a4; continue;
      case 0x90e6a4:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 90e6a4: mov eax, dword ptr [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e6a8: test eax, eax
        if (R.zf) { pc = 0x90e6d4; continue; } // 90e6aa: je 0x90e6d4
        pc = 0x90e6ac; continue;
      case 0x90e6ac:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90e6ac: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 90e6b1: cdq 
        R.push(0x0); // 90e6b2: push 0
        R.push(0x29); // 90e6b4: push 0x29
        R.push((R.edx >>> 0)); // 90e6b6: push edx
        R.push((R.eax >>> 0)); // 90e6b7: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 90e6b8: call 0x945e40
        R.push(0x0); // 90e6bd: push 0
        R.push(0x8000); // 90e6bf: push 0x8000
        R.push((R.edx >>> 0)); // 90e6c4: push edx
        R.push((R.eax >>> 0)); // 90e6c5: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 90e6c6: call 0x945e80
        R.edx = (0xffffffe2) | 0; // 90e6cb: mov edx, 0xffffffe2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e6d0: sub edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 90e6d2: add esi, edx
        pc = 0x90e6d4; continue;
      case 0x90e6d4:
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90e6d4: mov edi, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 90e6d8: mov eax, dword ptr [esp + 0x54]
        R.m.w16(((R.edi + 0x5) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90e6dc: mov word ptr [edi + 5], si
        R.m.w16(((R.edi + 0x7) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90e6e0: mov word ptr [edi + 7], si
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90e6e4: xor esi, esi
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 90e6e6: mov dword ptr [edi], eax
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90e6e8: mov word ptr [edi + 9], si
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90e6ec: mov word ptr [edi + 0xb], si
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90e6f0: mov word ptr [edi + 0xd], si
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 90e6f4: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.esi >>> 0)); // 90e6fa: push esi
        R.push((R.ebx >>> 0)); // 90e6fb: push ebx
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 90e6fc: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e701: test eax, eax
        if (R.zf) { pc = 0x90e70e; continue; } // 90e703: je 0x90e70e
        pc = 0x90e705; continue;
      case 0x90e705:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90e705: mov cl, byte ptr [esp + 0x60]
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90e709: mov byte ptr [edi + 4], cl
        pc = 0x90e712; continue; // 90e70c: jmp 0x90e712
      case 0x90e70e:
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 90e70e: mov byte ptr [edi + 4], 0
        pc = 0x90e712; continue;
      case 0x90e712:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90e712: xor al, al
        R.ecx = (((R.ebx + 0xd7) | 0)) | 0; // 90e714: lea ecx, [ebx + 0xd7]
        pc = 0x90e71a; continue;
      case 0x90e71a:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.esi >>> 0), 32); // 90e71a: cmp dword ptr [ecx], esi
        if (R.zf) { pc = 0x90e729; continue; } // 90e71c: je 0x90e729
        pc = 0x90e71e; continue;
      case 0x90e71e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90e71e: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 90e720: add ecx, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 90e723: cmp al, 0x32
        if (R.cL) { pc = 0x90e71a; continue; } // 90e725: jl 0x90e71a
        pc = 0x90e727; continue;
      case 0x90e727:
        pc = 0x90e72b; continue; // 90e727: jmp 0x90e72b
      case 0x90e729:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 90e729: mov dword ptr [ecx], ebp
        pc = 0x90e72b; continue;
      case 0x90e72b:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 90e72b: mov ecx, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 90e72f: pop edi
        R.esi = (R.pop()) | 0; // 90e730: pop esi
        R.ebp = (R.pop()) | 0; // 90e731: pop ebp
        R.ebx = (R.pop()) | 0; // 90e732: pop ebx
        /* fs */ // 90e733: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 90e73a: add esp, 0x34
        return R.ret(7); // 90e73d: ret 0x1c
      default: throw new Error(`f_90e0a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
