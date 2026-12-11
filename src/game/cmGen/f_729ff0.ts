// 0x729ff0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 59af40=2tc, 5b2ae0=2tc, 5e8290=9, 85a470=2tc, 85a760=2c, 85add0=2c, 897590=3tc, 90d130=0, 923010=2tc, 944c9f=0, 944cff=5t, 945333=4, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_72a9f4_1u = [0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x2, 0x3, 0x4, 0x90, 0x90, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x4, 0x81, 0xec, 0x4, 0x2, 0x0, 0x0, 0x53, 0x33, 0xdb, 0x56, 0x57, 0x3b, 0xc3, 0x8b, 0xf9, 0x75, 0x6a, 0x8d, 0x44, 0x24, 0x10, 0x8d, 0x8c, 0x24, 0x10, 0x1, 0x0, 0x0, 0x50, 0x51, 0x53, 0x53, 0x68, 0xa0, 0x7b, 0xa1, 0x0, 0xe8, 0x51, 0xa2, 0x21, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x10, 0x8d, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0x68, 0x96, 0x4, 0x0, 0x0, 0x52, 0x50, 0xe8, 0x68, 0x26, 0x1e, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0xc7, 0xa1, 0x21, 0x0, 0x53, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0xa8, 0xd7, 0xeb, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x1d, 0x34, 0x7a, 0xb6, 0x0, 0x33, 0xc0, 0x5f];

export function f_729ff0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x729ff0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x729ff0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb6b7c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 729ff0: mov al, byte ptr [0xb6b7c4]
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 729ff5: sub esp, 0x218
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 729ffb: test al, 1
        R.push((R.ebx >>> 0)); // 729ffd: push ebx
        R.push((R.esi >>> 0)); // 729ffe: push esi
        R.push((R.edi >>> 0)); // 729fff: push edi
        if (!R.zf) { pc = 0x72a02b; continue; } // 72a000: jne 0x72a02b
        pc = 0x72a002; continue;
      case 0x72a002:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a002: mov bl, al
        R.push(0x7b4); // 72a004: push 0x7b4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 72a009: or bl, 1
        R.push(0x29); // 72a00c: push 0x29
        R.ecx = (0xb6b7b8) | 0; // 72a00e: mov ecx, 0xb6b7b8
        R.m.w8(((0xb6b7c4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 72a013: mov byte ptr [0xb6b7c4], bl
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 72a019: call 0x549ef0
        R.push(0x72aa70); // 72a01e: push 0x72aa70
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 72a023: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72a028: add esp, 4
        pc = 0x72a02b; continue;
      case 0x72a02b:
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 72a02b: mov edi, dword ptr [esp + 0x228]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 72a032: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 72a034: cmp edi, ebx
        if (!R.zf) { pc = 0x72a068; continue; } // 72a036: jne 0x72a068
        pc = 0x72a038; continue;
      case 0x72a038:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 72a038: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 72a03c: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 72a043: push eax
        R.push((R.ecx >>> 0)); // 72a044: push ecx
        R.push((R.ebx >>> 0)); // 72a045: push ebx
        R.push((R.ebx >>> 0)); // 72a046: push ebx
        R.push(0xa17ba0); // 72a047: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72a04c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72a051: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 72a054: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 72a058: lea eax, [esp + 0x124]
        R.push(0x2bd); // 72a05f: push 0x2bd
        R.push((R.edx >>> 0)); // 72a064: push edx
        R.push((R.eax >>> 0)); // 72a065: push eax
        pc = 0x72a0a1; continue; // 72a066: jmp 0x72a0a1
      case 0x72a068:
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a068: mov esi, dword ptr [esp + 0x22c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 72a06f: cmp esi, ebx
        if (!R.zf) { pc = 0x72a0dd; continue; } // 72a071: jne 0x72a0dd
        pc = 0x72a073; continue;
      case 0x72a073:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 72a073: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 72a07a: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 72a07e: push ecx
        R.push((R.edx >>> 0)); // 72a07f: push edx
        R.push((R.ebx >>> 0)); // 72a080: push ebx
        R.push((R.ebx >>> 0)); // 72a081: push ebx
        R.push(0xa17ba0); // 72a082: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72a087: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72a08c: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 72a08f: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 72a096: lea ecx, [esp + 0x24]
        R.push(0x2c5); // 72a09a: push 0x2c5
        R.push((R.eax >>> 0)); // 72a09f: push eax
        R.push((R.ecx >>> 0)); // 72a0a0: push ecx
        pc = 0x72a0a1; continue;
      case 0x72a0a1:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 72a0a1: call 0x90d130
        R.push((R.eax >>> 0)); // 72a0a6: push eax
        R.push(0x9870e8); // 72a0a7: push 0x9870e8
        R.push(0xae24d0); // 72a0ac: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 72a0b1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 72a0b6: push ebx
        R.push(0xae24d0); // 72a0b7: push 0xae24d0
        R.push(0x9870e0); // 72a0bc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 72a0c1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 72a0c6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 72a0c9: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72a0cf: xor eax, eax
        R.edi = (R.pop()) | 0; // 72a0d1: pop edi
        R.esi = (R.pop()) | 0; // 72a0d2: pop esi
        R.ebx = (R.pop()) | 0; // 72a0d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 72a0d4: add esp, 0x218
        return R.ret(3); // 72a0da: ret 0xc
      case 0x72a0dd:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a0dd: mov edx, dword ptr [edi + 0x4792]
        R.push((R.ebp >>> 0)); // 72a0e3: push ebp
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 72a0e4: mov eax, dword ptr [edx + 0xc]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 72a0e7: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a0e9: mov ecx, dword ptr [edi + 0x4792]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 72a0ef: mov edx, dword ptr [ecx + 0x10]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 72a0f2: mov dword ptr [esi + 4], edx
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a0f5: mov eax, dword ptr [edi + 0x4792]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a0fb: mov cx, word ptr [eax + 0x2a]
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a0ff: mov word ptr [esi + 8], cx
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a103: mov edx, dword ptr [edi + 0x4792]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a109: mov ax, word ptr [edx + 0x28]
        R.edx = (0x5) | 0; // 72a10d: mov edx, 5
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a112: mov word ptr [esi + 0xa], ax
        R.ecx = (R.m.u32(((R.edi + 0xf634) | 0) >>> 0)) | 0; // 72a116: mov ecx, dword ptr [edi + 0xf634]
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 72a11c: mov dword ptr [esi + 0x34], ecx
        R.ecx = (((R.esi + 0x16) | 0)) | 0; // 72a11f: lea ecx, [esi + 0x16]
        R.eax = (((R.edi + 0x200) | 0)) | 0; // 72a122: lea eax, [edi + 0x200]
        pc = 0x72a128; continue;
      case 0x72a128:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + -0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a128: mov bp, word ptr [eax - 0xa]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 72a12c: add eax, 2
        R.m.w16(((R.ecx + -0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 72a12f: mov word ptr [ecx - 0xa], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a133: mov bp, word ptr [eax - 2]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 72a137: mov word ptr [ecx], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a13a: mov bp, word ptr [eax + 8]
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 72a13e: mov word ptr [ecx + 0xa], bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a142: mov bp, word ptr [eax + 0x12]
        R.m.w16(((R.ecx + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 72a146: mov word ptr [ecx + 0x14], bp
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 72a14a: add ecx, 2
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 72a14d: dec edx
        if (!R.zf) { pc = 0x72a128; continue; } // 72a14e: jne 0x72a128
        pc = 0x72a150; continue;
      case 0x72a150:
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 72a150: mov dword ptr [esi + 0x38], ebx
        R.eax = (R.m.u32(((R.edi + 0x477a) | 0) >>> 0)) | 0; // 72a153: mov eax, dword ptr [edi + 0x477a]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 72a159: or ecx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 72a15c: cmp eax, ecx
        if (R.cLE) { pc = 0x72a17e; continue; } // 72a15e: jle 0x72a17e
        pc = 0x72a160; continue;
      case 0x72a160:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72a160: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 72a163: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 72a166: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 72a16c: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.edx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 72a16f: mov eax, dword ptr [edx + eax*2 + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 72a173: cmp eax, ebx
        if (R.zf) { pc = 0x72a17e; continue; } // 72a175: je 0x72a17e
        pc = 0x72a177; continue;
      case 0x72a177:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72a177: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 72a179: mov dword ptr [esi + 0x3c], eax
        pc = 0x72a181; continue; // 72a17c: jmp 0x72a181
      case 0x72a17e:
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 72a17e: mov dword ptr [esi + 0x3c], ecx
        pc = 0x72a181; continue;
      case 0x72a181:
        R.eax = (R.m.u32(((R.edi + 0xf5b6) | 0) >>> 0)) | 0; // 72a181: mov eax, dword ptr [edi + 0xf5b6]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 72a187: cmp eax, ebx
        if (R.zf) { pc = 0x72a1a1; continue; } // 72a189: je 0x72a1a1
        pc = 0x72a18b; continue;
      case 0x72a18b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 72a18b: cmp dword ptr [eax], ecx
        if (R.cLE) { pc = 0x72a1a1; continue; } // 72a18d: jle 0x72a1a1
        pc = 0x72a18f; continue;
      case 0x72a18f:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 72a18f: cmp eax, ebx
        if (R.zf) { pc = 0x72a19a; continue; } // 72a191: je 0x72a19a
        pc = 0x72a193; continue;
      case 0x72a193:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72a193: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 72a195: mov dword ptr [esi + 0x40], eax
        pc = 0x72a1a4; continue; // 72a198: jmp 0x72a1a4
      case 0x72a19a:
        R.eax = ((R.ecx >>> 0)) | 0; // 72a19a: mov eax, ecx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 72a19c: mov dword ptr [esi + 0x40], eax
        pc = 0x72a1a4; continue; // 72a19f: jmp 0x72a1a4
      case 0x72a1a1:
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 72a1a1: mov dword ptr [esi + 0x40], ecx
        pc = 0x72a1a4; continue;
      case 0x72a1a4:
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 72a1a4: movsx ecx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 72a1ab: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 72a1b0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 72a1b2: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 72a1b4: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 72a1b6: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 72a1b9: add edx, ecx
        R.m.w16(((R.esi + 0x4d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a1bb: mov word ptr [esi + 0x4d], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a1bf: mov dx, word ptr [edi + 0x8ed4]
        R.m.w16(((R.esi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a1c6: mov word ptr [esi + 0x4f], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a1ca: mov ax, word ptr [edi + 0x8ed2]
        R.m.w16(((R.esi + 0x51) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a1d1: mov word ptr [esi + 0x51], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a1d5: mov cl, byte ptr [edi]
        R.m.w8(((R.esi + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a1d7: mov byte ptr [esi + 0x4c], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a1da: mov al, byte ptr [edi + 0x8eb3]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 72a1e0: cmp al, 1
        if (R.zf) { pc = 0x72a1ed; continue; } // 72a1e2: je 0x72a1ed
        pc = 0x72a1e4; continue;
      case 0x72a1e4:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 72a1e4: cmp al, 4
        if (R.zf) { pc = 0x72a1ed; continue; } // 72a1e6: je 0x72a1ed
        pc = 0x72a1e8; continue;
      case 0x72a1e8:
        R.m.w32(((R.esi + 0x53) | 0) >>> 0, (R.ebx >>> 0)); // 72a1e8: mov dword ptr [esi + 0x53], ebx
        pc = 0x72a1f4; continue; // 72a1eb: jmp 0x72a1f4
      case 0x72a1ed:
        R.m.w32(((R.esi + 0x53) | 0) >>> 0, 0x1); // 72a1ed: mov dword ptr [esi + 0x53], 1
        pc = 0x72a1f4; continue;
      case 0x72a1f4:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a1f4: mov edx, dword ptr [edi + 0x4792]
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 72a1fa: mov ecx, dword ptr [0xde2f74]
        R.eax = (((R.esi + 0xd76) | 0)) | 0; // 72a200: lea eax, [esi + 0xd76]
        R.push((R.edx >>> 0)); // 72a206: push edx
        R.push((R.eax >>> 0)); // 72a207: push eax
        R.call(0x923010, { n: 2, thisEcx: true, calleeClean: true }); // 72a208: call 0x923010
        R.sub(R.m.u32(((R.esp + 0x234) | 0) >>> 0), (R.ebx >>> 0), 32); // 72a20d: cmp dword ptr [esp + 0x234], ebx
        if (!R.zf) { pc = 0x72a22f; continue; } // 72a214: jne 0x72a22f
        pc = 0x72a216; continue;
      case 0x72a216:
        R.ecx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 72a216: mov ecx, dword ptr [esi + 0x34]
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 72a219: mov eax, dword ptr [edi + 0x4792]
        R.push((R.ecx >>> 0)); // 72a21f: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 72a220: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 72a226: push eax
        R.call(0x59af40, { n: 2, thisEcx: true, calleeClean: true }); // 72a227: call 0x59af40
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 72a22c: mov dword ptr [esi + 0x38], eax
        pc = 0x72a22f; continue;
      case 0x72a22f:
        R.edi = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 72a22f: mov edi, dword ptr [edi + 0x8f7a]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 72a235: cmp edi, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 72a237: mov dword ptr [esp + 0x1c], edi
        if (R.zf) { pc = 0x72a4c9; continue; } // 72a23b: je 0x72a4c9
        pc = 0x72a241; continue;
      case 0x72a241:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a241: mov cx, word ptr [edi + 6]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 72a245: mov dword ptr [esp + 0x18], ebx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 72a249: cmp cx, bx
        if (R.cLE) { pc = 0x72a4c9; continue; } // 72a24c: jle 0x72a4c9
        pc = 0x72a252; continue;
      case 0x72a252:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a252: mov eax, dword ptr [esp + 0x230]
        R.edx = (((R.eax + 0x5a) | 0)) | 0; // 72a259: lea edx, [eax + 0x5a]
        R.ebp = (((R.eax + 0x59) | 0)) | 0; // 72a25c: lea ebp, [eax + 0x59]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 72a25f: mov dword ptr [esp + 0x10], edx
        R.esi = (((R.eax + 0x58) | 0)) | 0; // 72a263: lea esi, [eax + 0x58]
        R.edi = (((R.eax + 0x57) | 0)) | 0; // 72a266: lea edi, [eax + 0x57]
        pc = 0x72a269; continue;
      case 0x72a269:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72a269: mov eax, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 72a26d: test ax, ax
        if (R.cL) { pc = 0x72a290; continue; } // 72a270: jl 0x72a290
        pc = 0x72a272; continue;
      case 0x72a272:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 72a272: cmp ax, cx
        if (!R.cL) { pc = 0x72a290; continue; } // 72a275: jge 0x72a290
        pc = 0x72a277; continue;
      case 0x72a277:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72a277: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 72a27b: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 72a27e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 72a285: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 2 + 0x720) | 0)) | 0; // 72a287: lea eax, [edx + ecx*2 + 0x720]
        pc = 0x72a292; continue; // 72a28e: jmp 0x72a292
      case 0x72a290:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72a290: xor eax, eax
        pc = 0x72a292; continue;
      case 0x72a292:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 72a292: movsx ecx, word ptr [eax]
        R.sub((R.ecx >>> 0), 0x1ff8, 32); // 72a295: cmp ecx, 0x1ff8
        if (!R.cLE) { pc = 0x72a398; continue; } // 72a29b: jg 0x72a398
        pc = 0x72a2a1; continue;
      case 0x72a2a1:
        R.sub((R.ecx >>> 0), 0x1ff5, 32); // 72a2a1: cmp ecx, 0x1ff5
        if (!R.cL) { pc = 0x72a36f; continue; } // 72a2a7: jge 0x72a36f
        pc = 0x72a2ad; continue;
      case 0x72a2ad:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffe0aa, 32)) | 0; // 72a2ad: add ecx, 0xffffe0aa
        R.sub((R.ecx >>> 0), 0x79, 32); // 72a2b3: cmp ecx, 0x79
        if (!R.cBE) { pc = 0x72a473; continue; } // 72a2b6: ja 0x72a473
        pc = 0x72a2bc; continue;
      case 0x72a2bc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 72a2bc: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_72a9f4_1u, 0x72a9f4, 1, ((R.ecx + 0x72a9f4) | 0))) & 0xff) << 0)) | 0; // 72a2be: mov dl, byte ptr [ecx + 0x72a9f4]
        pc = [0x72a346, 0x72a439, 0x72a31d, 0x72a2cb, 0x72a2f4, 0x72a473][R.edx >>> 0]; continue; // 72a2c4: jmp dword ptr [edx*4 + 0x72a9dc]
      case 0x72a2cb:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a2cb: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a2ce: je 0x72a473
        pc = 0x72a2d4; continue;
      case 0x72a2d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a2d4: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a2d7: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a2d9: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a2db: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a2de: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a2e0: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a2e2: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a2e4: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a2e6: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a2e9: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x4); // 72a2eb: mov byte ptr [ebp], 4
        pc = 0x72a459; continue; // 72a2ef: jmp 0x72a459
      case 0x72a2f4:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a2f4: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a2f7: je 0x72a473
        pc = 0x72a2fd; continue;
      case 0x72a2fd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a2fd: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a300: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a302: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a304: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a307: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a309: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a30b: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a30d: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a30f: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a312: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 72a314: mov byte ptr [ebp], 3
        pc = 0x72a459; continue; // 72a318: jmp 0x72a459
      case 0x72a31d:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a31d: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a320: je 0x72a473
        pc = 0x72a326; continue;
      case 0x72a326:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a326: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a329: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a32b: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a32d: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a330: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a332: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a334: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a336: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a338: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a33b: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x2); // 72a33d: mov byte ptr [ebp], 2
        pc = 0x72a459; continue; // 72a341: jmp 0x72a459
      case 0x72a346:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a346: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a349: je 0x72a473
        pc = 0x72a34f; continue;
      case 0x72a34f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a34f: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a352: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a354: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a356: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a359: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a35b: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a35d: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a35f: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a361: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a364: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x6); // 72a366: mov byte ptr [ebp], 6
        pc = 0x72a459; continue; // 72a36a: jmp 0x72a459
      case 0x72a36f:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a36f: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a372: je 0x72a473
        pc = 0x72a378; continue;
      case 0x72a378:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a378: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a37b: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a37d: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a37f: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a382: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a384: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a386: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a388: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a38a: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a38d: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x5); // 72a38f: mov byte ptr [ebp], 5
        pc = 0x72a459; continue; // 72a393: jmp 0x72a459
      case 0x72a398:
        R.sub((R.ecx >>> 0), 0x201b, 32); // 72a398: cmp ecx, 0x201b
        if (!R.cLE) { pc = 0x72a431; continue; } // 72a39e: jg 0x72a431
        pc = 0x72a3a4; continue;
      case 0x72a3a4:
        R.sub((R.ecx >>> 0), 0x2013, 32); // 72a3a4: cmp ecx, 0x2013
        if (!R.cL) { pc = 0x72a439; continue; } // 72a3aa: jge 0x72a439
        pc = 0x72a3b0; continue;
      case 0x72a3b0:
        R.ecx = (R.sub((R.ecx >>> 0), 0x2000, 32)) | 0; // 72a3b0: sub ecx, 0x2000
        if (R.zf) { pc = 0x72a3fb; continue; } // 72a3b6: je 0x72a3fb
        pc = 0x72a3b8; continue;
      case 0x72a3b8:
        R.ecx = (R.sub((R.ecx >>> 0), 0x8, 32)) | 0; // 72a3b8: sub ecx, 8
        if (!R.zf) { pc = 0x72a473; continue; } // 72a3bb: jne 0x72a473
        pc = 0x72a3c1; continue;
      case 0x72a3c1:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a3c1: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a3c4: je 0x72a473
        pc = 0x72a3ca; continue;
      case 0x72a3ca:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a3ca: mov ecx, dword ptr [esp + 0x230]
        R.m.w32(((R.ecx + 0x53) | 0) >>> 0, 0x1); // 72a3d1: mov dword ptr [ecx + 0x53], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a3d8: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a3db: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a3dd: mov cl, bl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a3df: setne dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a3e2: inc cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a3e4: shl cl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a3e6: or dl, cl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a3e8: mov byte ptr [edi], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a3ea: mov dl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a3ed: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a3f1: mov byte ptr [esi], dl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x8); // 72a3f3: mov byte ptr [ebp], 8
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 72a3f7: mov byte ptr [eax], bl
        pc = 0x72a462; continue; // 72a3f9: jmp 0x72a462
      case 0x72a3fb:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a3fb: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a3fe: je 0x72a473
        pc = 0x72a400; continue;
      case 0x72a400:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a400: mov ecx, dword ptr [esp + 0x230]
        R.m.w32(((R.ecx + 0x53) | 0) >>> 0, 0x1); // 72a407: mov dword ptr [ecx + 0x53], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a40e: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a411: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a413: mov cl, bl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a415: setne dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a418: inc cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a41a: shl cl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a41c: or dl, cl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a41e: mov byte ptr [edi], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a420: mov dl, byte ptr [eax + 5]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a423: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a427: mov byte ptr [esi], dl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x7); // 72a429: mov byte ptr [ebp], 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 72a42d: mov byte ptr [eax], bl
        pc = 0x72a462; continue; // 72a42f: jmp 0x72a462
      case 0x72a431:
        R.sub((R.ecx >>> 0), 0x2114, 32); // 72a431: cmp ecx, 0x2114
        if (!R.zf) { pc = 0x72a473; continue; } // 72a437: jne 0x72a473
        pc = 0x72a439; continue;
      case 0x72a439:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a439: cmp ebx, 0x32
        if (R.zf) { pc = 0x72a473; continue; } // 72a43c: je 0x72a473
        pc = 0x72a43e; continue;
      case 0x72a43e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a43e: mov dl, byte ptr [eax + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a441: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a443: mov dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a445: setne cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a448: inc dl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 72a44a: shl dl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 72a44c: or cl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a44e: mov byte ptr [edi], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a450: mov cl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a453: mov byte ptr [esi], cl
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 72a455: mov byte ptr [ebp], 1
        pc = 0x72a459; continue;
      case 0x72a459:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a459: mov dl, byte ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a45c: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a460: mov byte ptr [eax], dl
        pc = 0x72a462; continue;
      case 0x72a462:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 72a462: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 72a463: add esi, 4
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 72a466: add edi, 4
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 72a469: add ebp, 4
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 72a46c: add eax, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 72a46f: mov dword ptr [esp + 0x10], eax
        pc = 0x72a473; continue;
      case 0x72a473:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72a473: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72a477: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 72a47b: inc eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a47c: mov cx, word ptr [ecx + 6]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 72a480: mov dword ptr [esp + 0x18], eax
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 72a484: movsx edx, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 72a487: cmp eax, edx
        if (R.cL) { pc = 0x72a269; continue; } // 72a489: jl 0x72a269
        pc = 0x72a48f; continue;
      case 0x72a48f:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 72a48f: test ebx, ebx
        if (R.cLE) { pc = 0x72a4c4; continue; } // 72a491: jle 0x72a4c4
        pc = 0x72a493; continue;
      case 0x72a493:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a493: mov eax, dword ptr [esp + 0x230]
        R.push(0x72b160); // 72a49a: push 0x72b160
        R.push(0x4); // 72a49f: push 4
        R.push((R.ebx >>> 0)); // 72a4a1: push ebx
        R.esi = (((R.eax + 0x57) | 0)) | 0; // 72a4a2: lea esi, [eax + 0x57]
        R.push((R.esi >>> 0)); // 72a4a5: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 72a4a6: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 72a4ab: add esp, 0x10
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 72a4ae: test ebx, ebx
        if (R.cLE) { pc = 0x72a4c4; continue; } // 72a4b0: jle 0x72a4c4
        pc = 0x72a4b2; continue;
      case 0x72a4b2:
        R.eax = ((R.esi >>> 0)) | 0; // 72a4b2: mov eax, esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 72a4b4: mov ecx, ebx
        pc = 0x72a4b6; continue;
      case 0x72a4b6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a4b6: mov dl, byte ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 72a4b8: add eax, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 72a4bb: and dl, 1
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 72a4be: dec ecx
        R.m.w8(((R.eax + -0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a4bf: mov byte ptr [eax - 4], dl
        if (!R.zf) { pc = 0x72a4b6; continue; } // 72a4c2: jne 0x72a4b6
        pc = 0x72a4c4; continue;
      case 0x72a4c4:
        R.sub((R.ebx >>> 0), 0x32, 32); // 72a4c4: cmp ebx, 0x32
        if (!R.cL) { pc = 0x72a4d5; continue; } // 72a4c7: jge 0x72a4d5
        pc = 0x72a4c9; continue;
      case 0x72a4c9:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a4c9: mov ecx, dword ptr [esp + 0x230]
        R.m.w8(((R.ecx + R.ebx * 4 + 0x57) | 0) >>> 0, 0xff); // 72a4d0: mov byte ptr [ecx + ebx*4 + 0x57], 0xff
        pc = 0x72a4d5; continue;
      case 0x72a4d5:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 72a4d5: xor ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 72a4d7: mov dword ptr [esp + 0x1c], ebx
        pc = 0x72a4e1; continue; // 72a4db: jmp 0x72a4e1
      case 0x72a4dd:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72a4dd: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x72a4e1; continue;
      case 0x72a4e1:
        R.edx = ((R.ebx >>> 0)) | 0; // 72a4e1: mov edx, ebx
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 72a4e3: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 72a4e6: add edx, ebx
        R.eax = (((R.ebx + R.edx * 2) | 0)) | 0; // 72a4e8: lea eax, [ebx + edx*2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 72a4eb: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 72a4ee: mov eax, dword ptr [esp + 0x230]
        R.edx = (((R.eax + R.ebx) | 0)) | 0; // 72a4f5: lea edx, [eax + ebx]
        R.esi = (((R.edx + R.ecx * 4 + 0x11f) | 0)) | 0; // 72a4f8: lea esi, [edx + ecx*4 + 0x11f]
        R.edx = ((R.ebx >>> 0)) | 0; // 72a4ff: mov edx, ebx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(54); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 72a501: imul edx, edx, 0x36
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a504: mov ecx, dword ptr [esp + 0x22c]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 72a50b: test ebx, ebx
        R.edi = (((R.edx + R.ecx + 0xf5bc) | 0)) | 0; // 72a50d: lea edi, [edx + ecx + 0xf5bc]
        if (!R.zf) { pc = 0x72a53d; continue; } // 72a514: jne 0x72a53d
        pc = 0x72a516; continue;
      case 0x72a516:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72a516: mov eax, dword ptr [eax]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 72a518: mov ebp, dword ptr [0xae23b4]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 72a51e: add ebp, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 72a520: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 72a523: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 72a526: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 72a528: mov eax, dword ptr [ecx + 0x4792]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72a52e: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x40) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 72a530: cmp byte ptr [eax + 0x40], cl
        R.edx = (((R.ebp + R.edx * 4) | 0)) | 0; // 72a533: lea edx, [ebp + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 72a537: mov dword ptr [esp + 0x10], edx
        pc = 0x72a563; continue; // 72a53b: jmp 0x72a563
      case 0x72a53d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 72a53d: mov eax, dword ptr [eax + 4]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 72a540: mov ebp, dword ptr [0xae23b4]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 72a546: add ebp, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 72a548: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 72a54b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 72a54e: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 72a550: mov eax, dword ptr [ecx + 0x4792]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72a556: xor ecx, ecx
        R.sub(R.m.u8(((R.eax + 0x41) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 72a558: cmp byte ptr [eax + 0x41], cl
        R.edx = (((R.ebp + R.edx * 4) | 0)) | 0; // 72a55b: lea edx, [ebp + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 72a55f: mov dword ptr [esp + 0x10], edx
        pc = 0x72a563; continue;
      case 0x72a563:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a563: sete cl
        R.eax = ((R.ecx >>> 0)) | 0; // 72a566: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a568: test eax, eax
        if (!R.zf) { pc = 0x72a582; continue; } // 72a56a: jne 0x72a582
        pc = 0x72a56c; continue;
      case 0x72a56c:
        R.push((R.ecx >>> 0)); // 72a56c: push ecx
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 72a56d: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.edx >>> 0)); // 72a573: push edx
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 72a574: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a579: test eax, eax
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 72a57b: mov byte ptr [esp + 0x17], 1
        if (!R.zf) { pc = 0x72a587; continue; } // 72a580: jne 0x72a587
        pc = 0x72a582; continue;
      case 0x72a582:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 72a582: mov byte ptr [esp + 0x17], 0
        pc = 0x72a587; continue;
      case 0x72a587:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a587: mov dl, byte ptr [edi + 1]
        R.ebp = (((R.esi + 0x24) | 0)) | 0; // 72a58a: lea ebp, [esi + 0x24]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a58d: mov byte ptr [esi], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a58f: mov al, byte ptr [edi]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a591: mov byte ptr [esi + 1], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a594: mov cl, byte ptr [edi + 4]
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a597: mov byte ptr [esi + 3], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a59a: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a59d: mov byte ptr [esi + 4], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5a0: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a5a3: mov byte ptr [esi + 2], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5a6: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a5a9: mov byte ptr [esi + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5ac: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a5af: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5b2: mov al, byte ptr [edi + 9]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a5b5: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5b8: mov cl, byte ptr [edi + 2]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a5bb: mov byte ptr [esi + 8], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5be: mov dl, byte ptr [edi + 3]
        R.m.w8(((R.esi + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a5c1: mov byte ptr [esi + 9], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5c4: mov al, byte ptr [edi + 0xb]
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a5c7: mov byte ptr [esi + 0xa], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5ca: mov cl, byte ptr [edi + 0xa]
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a5cd: mov byte ptr [esi + 0xb], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5d0: mov dl, byte ptr [edi + 0xc]
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a5d3: mov byte ptr [esi + 0xc], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5d6: mov al, byte ptr [edi + 0xd]
        R.m.w8(((R.esi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a5d9: mov byte ptr [esi + 0xd], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5dc: mov cl, byte ptr [edi + 0xe]
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a5df: mov byte ptr [esi + 0xe], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5e2: mov dl, byte ptr [edi + 0x10]
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a5e5: mov byte ptr [esi + 0xf], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a5e8: mov al, byte ptr [edi + 0xf]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a5eb: mov byte ptr [esi + 0x10], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a5ee: mov cx, word ptr [edi + 0x26]
        R.m.w16(((R.esi + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a5f2: mov word ptr [esi + 0x11], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a5f6: mov dx, word ptr [edi + 0x28]
        R.m.w16(((R.esi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a5fa: mov word ptr [esi + 0x13], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a5fe: mov ax, word ptr [edi + 0x2a]
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a602: mov word ptr [esi + 0x15], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a606: mov cx, word ptr [edi + 0x2c]
        R.m.w16(((R.esi + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a60a: mov word ptr [esi + 0x17], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a60e: mov dx, word ptr [edi + 0x2e]
        R.m.w16(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a612: mov word ptr [esi + 0x19], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a616: mov ax, word ptr [edi + 0x30]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a61a: mov word ptr [esi + 0x1b], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a61e: mov cx, word ptr [edi + 0x34]
        R.m.w16(((R.esi + 0x1d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a622: mov word ptr [esi + 0x1d], cx
        R.eax = (((R.edi + 0x21) | 0)) | 0; // 72a626: lea eax, [edi + 0x21]
        R.ecx = (0x5) | 0; // 72a629: mov ecx, 5
        pc = 0x72a62e; continue;
      case 0x72a62e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a62e: mov dl, byte ptr [eax - 0xf]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 72a631: inc eax
        R.m.w8(((R.ebp + -0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a632: mov byte ptr [ebp - 5], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a635: mov dl, byte ptr [eax - 1]
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a638: mov byte ptr [ebp], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a63b: mov dl, byte ptr [eax - 6]
        R.m.w8(((R.ebp + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a63e: mov byte ptr [ebp + 5], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a641: mov dl, byte ptr [eax - 0xb]
        R.m.w8(((R.ebp + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a644: mov byte ptr [ebp + 0xa], dl
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 72a647: inc ebp
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 72a648: dec ecx
        if (!R.zf) { pc = 0x72a62e; continue; } // 72a649: jne 0x72a62e
        pc = 0x72a64b; continue;
      case 0x72a64b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 72a64b: test bl, bl
        if (!R.zf) { pc = 0x72a65e; continue; } // 72a64d: jne 0x72a65e
        pc = 0x72a64f; continue;
      case 0x72a64f:
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a64f: mov ebp, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8d4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a656: mov al, byte ptr [ebp + 0x8d4f]
        pc = 0x72a672; continue; // 72a65c: jmp 0x72a672
      case 0x72a65e:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a65e: mov eax, dword ptr [esp + 0x22c]
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a665: mov ebp, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8d50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a66c: mov al, byte ptr [eax + 0x8d50]
        pc = 0x72a672; continue;
      case 0x72a672:
        R.m.w8(((R.esi + 0x33) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a672: mov byte ptr [esi + 0x33], al
        R.eax = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 72a675: mov eax, dword ptr [esp + 0x234]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a67c: test eax, eax
        if (R.zf) { pc = 0x72a6e5; continue; } // 72a67e: je 0x72a6e5
        pc = 0x72a680; continue;
      case 0x72a680:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 72a680: mov ecx, dword ptr [ebp + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 72a686: test bl, bl
        if (R.zf) { pc = 0x72a699; continue; } // 72a688: je 0x72a699
        pc = 0x72a68a; continue;
      case 0x72a68a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a68a: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 72a68d: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72a690: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a692: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a694: sete al
        pc = 0x72a6a6; continue; // 72a697: jmp 0x72a6a6
      case 0x72a699:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a699: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 72a69c: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72a69f: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 72a6a1: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 72a6a3: sete al
        pc = 0x72a6a6; continue;
      case 0x72a6a6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a6a6: movsx edx, al
        R.push(0x0); // 72a6a9: push 0
        R.push((R.edx >>> 0)); // 72a6ab: push edx
        R.push((R.ecx >>> 0)); // 72a6ac: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 72a6ad: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 72a6b3: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a6b8: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a6bb: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72a6be: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 72a6c1: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 72a6c4: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 72a6cb: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 72a6cd: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 72a6d0: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + R.ecx * 2 + 0x4796) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a6d2: mov dl, byte ptr [ebp + ecx*2 + 0x4796]
        R.eax = (((R.ebp + R.ecx * 2 + 0x4796) | 0)) | 0; // 72a6d9: lea eax, [ebp + ecx*2 + 0x4796]
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a6e0: mov byte ptr [esi + 0x34], dl
        pc = 0x72a6eb; continue; // 72a6e3: jmp 0x72a6eb
      case 0x72a6e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a6e5: mov al, byte ptr [edi + 0x11]
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a6e8: mov byte ptr [esi + 0x34], al
        pc = 0x72a6eb; continue;
      case 0x72a6eb:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a6eb: movsx edi, bl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 72a6ee: xor ebp, ebp
        R.ebx = (((R.esi + 0x4b) | 0)) | 0; // 72a6f0: lea ebx, [esi + 0x4b]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 72a6f3: lea ecx, [edi + edi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 72a6f6: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 72a6f9: sub ecx, edi
        R.eax = (((R.edi + R.ecx * 4) | 0)) | 0; // 72a6fb: lea eax, [edi + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72a6fe: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a701: mov eax, dword ptr [esp + 0x22c]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 72a708: add eax, edi
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 72a70a: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 72a70d: mov dword ptr [esp + 0x18], ecx
        pc = 0x72a711; continue;
      case 0x72a711:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72a711: mov edx, dword ptr [esp + 0x18]
        R.push(0x0); // 72a715: push 0
        R.push((R.ebp >>> 0)); // 72a717: push ebp
        R.ecx = (((R.edx + 0xc3a8) | 0)) | 0; // 72a718: lea ecx, [edx + 0xc3a8]
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 72a71e: call 0x5b2ae0
        R.m.w16(((R.ebx + -0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a723: mov word ptr [ebx - 0x16], ax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72a727: mov eax, dword ptr [esp + 0x18]
        R.push(0x1); // 72a72b: push 1
        R.push((R.ebp >>> 0)); // 72a72d: push ebp
        R.ecx = (((R.eax + 0xc3a8) | 0)) | 0; // 72a72e: lea ecx, [eax + 0xc3a8]
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 72a734: call 0x5b2ae0
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a739: mov word ptr [ebx], ax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 72a73c: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 72a73d: add ebx, 2
        R.sub((R.ebp >>> 0), 0xb, 32); // 72a740: cmp ebp, 0xb
        if (R.cL) { pc = 0x72a711; continue; } // 72a743: jl 0x72a711
        pc = 0x72a745; continue;
      case 0x72a745:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 72a745: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 72a749: lea eax, [edi + edi*2]
        R.edx = (R.m.u32(((R.ecx + 0xc92c) | 0) >>> 0)) | 0; // 72a74c: mov edx, dword ptr [ecx + 0xc92c]
        R.ecx = (((R.edi + R.eax * 4) | 0)) | 0; // 72a752: lea ecx, [edi + eax*4]
        R.edi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 72a755: mov edi, dword ptr [esp + 0x22c]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 72a75c: mov dword ptr [esi + 0x61], edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 72a75f: shl ecx, 4
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 72a762: lea eax, [ecx + edi]
        R.ecx = (R.m.u32(((R.ecx + R.edi + 0x904d) | 0) >>> 0)) | 0; // 72a765: mov ecx, dword ptr [ecx + edi + 0x904d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 72a76c: test ecx, ecx
        if (R.zf) { pc = 0x72a794; continue; } // 72a76e: je 0x72a794
        pc = 0x72a770; continue;
      case 0x72a770:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 72a770: mov edx, dword ptr [ecx]
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.edx >>> 0)); // 72a772: mov dword ptr [esi + 0x65], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9032) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a775: mov cx, word ptr [eax + 0x9032]
        R.m.w16(((R.esi + 0x69) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a77c: mov word ptr [esi + 0x69], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x9034) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a780: mov dx, word ptr [eax + 0x9034]
        R.m.w16(((R.esi + 0x6b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a787: mov word ptr [esi + 0x6b], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x9036) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a78b: mov ax, word ptr [eax + 0x9036]
        pc = 0x72a7a2; continue; // 72a792: jmp 0x72a7a2
      case 0x72a794:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 72a794: or eax, 0xffffffff
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 72a797: mov dword ptr [esi + 0x65], eax
        R.m.w16(((R.esi + 0x69) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a79a: mov word ptr [esi + 0x69], ax
        R.m.w16(((R.esi + 0x6b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a79e: mov word ptr [esi + 0x6b], ax
        pc = 0x72a7a2; continue;
      case 0x72a7a2:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 72a7a2: mov ebp, dword ptr [esp + 0x1c]
        R.m.w16(((R.esi + 0x6d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a7a6: mov word ptr [esi + 0x6d], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 72a7aa: xor ebx, ebx
        R.esi = (R.add((R.esi >>> 0), 0x8d, 32)) | 0; // 72a7ac: add esi, 0x8d
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + R.ebp * 2 + 0x1d6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a7b2: mov cx, word ptr [edi + ebp*2 + 0x1d6]
        R.eax = (((R.ebp * 8) | 0)) | 0; // 72a7ba: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 72a7c1: sub eax, ebp
        R.m.w16(((R.esi + -0x1e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a7c3: mov word ptr [esi - 0x1e], cx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 72a7c7: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 72a7ca: sub eax, ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 72a7cc: lea edx, [eax + eax*4]
        R.edi = (((R.edi + R.edx * 8 + 0x47ff) | 0)) | 0; // 72a7cf: lea edi, [edi + edx*8 + 0x47ff]
        pc = 0x72a7d6; continue;
      case 0x72a7d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a7d6: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 72a7da: test al, al
        if (R.zf) { pc = 0x72a838; continue; } // 72a7dc: je 0x72a838
        pc = 0x72a7de; continue;
      case 0x72a7de:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 72a7de: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a7e1: test eax, eax
        if (R.zf) { pc = 0x72a845; continue; } // 72a7e3: je 0x72a845
        pc = 0x72a7e5; continue;
      case 0x72a7e5:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a7e5: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72a7e9: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 72a7eb: push eax
        R.push((R.ecx >>> 0)); // 72a7ec: push ecx
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 72a7ed: mov ecx, dword ptr [0xdd7ef0]
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 72a7f3: call 0x85a760
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a7f8: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 72a7fb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 72a7fc: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 72a7fe: sub eax, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 72a800: test al, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a802: mov byte ptr [esi], al
        if (!R.zf) { pc = 0x72a848; continue; } // 72a804: jne 0x72a848
        pc = 0x72a806; continue;
      case 0x72a806:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72a806: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a808: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 72a80c: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.edx >>> 0)); // 72a812: push edx
        R.push((R.eax >>> 0)); // 72a813: push eax
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 72a814: call 0x85a470
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 72a819: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72a81d: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 72a81f: push ecx
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 72a820: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.edx >>> 0)); // 72a826: push edx
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 72a827: call 0x85a760
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72a82c: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 72a82f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 72a830: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 72a832: sub eax, edx
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a834: mov byte ptr [esi], al
        pc = 0x72a848; continue; // 72a836: jmp 0x72a848
      case 0x72a838:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 72a838: cmp dword ptr [edi], 0
        if (R.zf) { pc = 0x72a845; continue; } // 72a83b: je 0x72a845
        pc = 0x72a83d; continue;
      case 0x72a83d:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 72a83d: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 72a83f: inc al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a841: mov byte ptr [esi], al
        pc = 0x72a848; continue; // 72a843: jmp 0x72a848
      case 0x72a845:
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 72a845: mov byte ptr [esi], 0
        pc = 0x72a848; continue;
      case 0x72a848:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72a848: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a84a: test eax, eax
        if (R.zf) { pc = 0x72a852; continue; } // 72a84c: je 0x72a852
        pc = 0x72a84e; continue;
      case 0x72a84e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72a84e: mov eax, dword ptr [eax]
        pc = 0x72a855; continue; // 72a850: jmp 0x72a855
      case 0x72a852:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 72a852: or eax, 0xffffffff
        pc = 0x72a855; continue;
      case 0x72a855:
        R.m.w32(((R.esi + -0x1c) | 0) >>> 0, (R.eax >>> 0)); // 72a855: mov dword ptr [esi - 0x1c], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a858: mov cl, byte ptr [edi - 0x50]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a85b: mov byte ptr [esi + 1], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a85e: mov dl, byte ptr [edi - 0x4f]
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a861: mov byte ptr [esi + 2], dl
        R.eax = (R.m.u32(((R.esi + -0x1c) | 0) >>> 0)) | 0; // 72a864: mov eax, dword ptr [esi - 0x1c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 72a867: cmp eax, -1
        if (R.cLE) { pc = 0x72a9a6; continue; } // 72a86a: jle 0x72a9a6
        pc = 0x72a870; continue;
      case 0x72a870:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 72a870: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a873: test eax, eax
        if (R.zf) { pc = 0x72a87b; continue; } // 72a875: je 0x72a87b
        pc = 0x72a877; continue;
      case 0x72a877:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 72a877: mov eax, dword ptr [eax]
        pc = 0x72a87e; continue; // 72a879: jmp 0x72a87e
      case 0x72a87b:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 72a87b: or eax, 0xffffffff
        pc = 0x72a87e; continue;
      case 0x72a87e:
        R.m.w32(((R.esi + -0x18) | 0) >>> 0, (R.eax >>> 0)); // 72a87e: mov dword ptr [esi - 0x18], eax
        R.eax = (R.m.u32(((R.edi + -0xc) | 0) >>> 0)) | 0; // 72a881: mov eax, dword ptr [edi - 0xc]
        R.m.w32(((R.esi + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 72a884: mov dword ptr [esi - 0x14], eax
        R.ecx = (R.m.u32(((R.edi + -0x8) | 0) >>> 0)) | 0; // 72a887: mov ecx, dword ptr [edi - 8]
        R.m.w32(((R.esi + -0x10) | 0) >>> 0, (R.ecx >>> 0)); // 72a88a: mov dword ptr [esi - 0x10], ecx
        R.edx = (R.m.u32(((R.edi + -0x4) | 0) >>> 0)) | 0; // 72a88d: mov edx, dword ptr [edi - 4]
        R.m.w32(((R.esi + -0xc) | 0) >>> 0, (R.edx >>> 0)); // 72a890: mov dword ptr [esi - 0xc], edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 72a893: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72a895: test eax, eax
        if (R.zf) { pc = 0x72a89e; continue; } // 72a897: je 0x72a89e
        pc = 0x72a899; continue;
      case 0x72a899:
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 72a899: add eax, 0x10
        pc = 0x72a8a3; continue; // 72a89c: jmp 0x72a8a3
      case 0x72a89e:
        R.eax = (0xb6b7b8) | 0; // 72a89e: mov eax, 0xb6b7b8
        pc = 0x72a8a3; continue;
      case 0x72a8a3:
        R.push((R.eax >>> 0)); // 72a8a3: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 72a8a4: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 72a8a8: push eax
        R.ecx = (((R.esi + -0x8) | 0)) | 0; // 72a8a9: lea ecx, [esi - 8]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 72a8ac: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8b1: mov cl, byte ptr [edi - 0x4d]
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a8b4: mov byte ptr [esi + 3], cl
        R.fpush(R.f32(((R.edi + -0x1c) | 0))); // 72a8b7: fld dword ptr [edi - 0x1c]
        R.st[0] = R.st[0] * 0.01; // 72a8ba: fmul qword ptr [0x967898]
        R.ftol(); // 72a8c0: call 0x945640
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a8c5: mov byte ptr [esi + 4], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8c8: mov dl, byte ptr [edi - 0x5d]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a8cb: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8ce: mov al, byte ptr [edi - 0x5a]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a8d1: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8d4: mov cl, byte ptr [edi - 0x5c]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a8d7: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8da: mov dl, byte ptr [edi - 0x5b]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a8dd: mov byte ptr [esi + 8], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8e0: mov al, byte ptr [edi - 0x5f]
        R.m.w8(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a8e3: mov byte ptr [esi + 9], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8e6: mov cl, byte ptr [edi - 0x5e]
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a8e9: mov byte ptr [esi + 0xa], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8ec: mov dl, byte ptr [edi - 0x59]
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a8ef: mov byte ptr [esi + 0xb], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8f2: mov al, byte ptr [edi - 0x58]
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a8f5: mov byte ptr [esi + 0xc], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x55) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8f8: mov cl, byte ptr [edi - 0x55]
        R.m.w8(((R.esi + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a8fb: mov byte ptr [esi + 0xd], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a8fe: mov dl, byte ptr [edi - 0x54]
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a901: mov byte ptr [esi + 0xe], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a904: mov al, byte ptr [edi - 0x56]
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a907: mov byte ptr [esi + 0xf], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a90a: mov cl, byte ptr [edi - 0x45]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a90d: mov byte ptr [esi + 0x10], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a910: mov dl, byte ptr [edi - 0x46]
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a913: mov byte ptr [esi + 0x11], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a916: mov al, byte ptr [edi - 0x44]
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a919: mov byte ptr [esi + 0x12], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a91c: mov cl, byte ptr [edi - 0x43]
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a91f: mov byte ptr [esi + 0x13], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a922: mov dl, byte ptr [edi - 0x4a]
        R.m.w8(((R.esi + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a925: mov byte ptr [esi + 0x16], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a928: mov al, byte ptr [edi - 0x47]
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a92b: mov byte ptr [esi + 0x17], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a92e: mov cl, byte ptr [edi - 0x49]
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a931: mov byte ptr [esi + 0x14], cl
        R.fpush(R.f32(((R.edi + -0x18) | 0))); // 72a934: fld dword ptr [edi - 0x18]
        R.ftol(); // 72a937: call 0x945640
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a93c: mov word ptr [esi + 0x1a], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a940: mov dl, byte ptr [edi - 0x52]
        R.m.w8(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a943: mov byte ptr [esi + 0x15], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a946: mov al, byte ptr [edi - 0x48]
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a949: mov byte ptr [esi + 0x18], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + -0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a94c: mov cx, word ptr [edi - 0x22]
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 72a950: mov word ptr [esi + 0x1c], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + -0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a954: mov dx, word ptr [edi - 0x20]
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 72a958: mov word ptr [esi + 0x1e], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + -0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 72a95c: mov ax, word ptr [edi - 0x1e]
        R.m.w16(((R.esi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 72a960: mov word ptr [esi + 0x20], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a964: mov cl, byte ptr [edi - 0x4e]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a967: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a96a: mov dl, byte ptr [edi - 0x68]
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a96d: mov byte ptr [esi + 0x22], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a970: mov al, byte ptr [edi - 0x67]
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a973: mov byte ptr [esi + 0x23], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x66) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a976: mov cl, byte ptr [edi - 0x66]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a979: mov byte ptr [esi + 0x24], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x65) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a97c: mov dl, byte ptr [edi - 0x65]
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a97f: mov byte ptr [esi + 0x25], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a982: mov al, byte ptr [edi - 0x64]
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a985: mov byte ptr [esi + 0x26], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x63) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a988: mov cl, byte ptr [edi - 0x63]
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a98b: mov byte ptr [esi + 0x27], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x62) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a98e: mov dl, byte ptr [edi - 0x62]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a991: mov byte ptr [esi + 0x28], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a994: mov al, byte ptr [edi - 0x61]
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72a997: mov byte ptr [esi + 0x29], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + -0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a99a: mov cl, byte ptr [edi - 0x60]
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 72a99d: mov byte ptr [esi + 0x2a], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72a9a0: mov dl, byte ptr [edi - 0x57]
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 72a9a3: mov byte ptr [esi + 0x2b], dl
        pc = 0x72a9a6; continue;
      case 0x72a9a6:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 72a9a6: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 72a9a7: add edi, 0x1be
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 72a9ad: add esi, 0x49
        R.sub((R.ebx >>> 0), 0x14, 32); // 72a9b0: cmp ebx, 0x14
        if (R.cL) { pc = 0x72a7d6; continue; } // 72a9b3: jl 0x72a7d6
        pc = 0x72a9b9; continue;
      case 0x72a9b9:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 72a9b9: inc ebp
        R.sub((R.ebp >>> 0), 0x2, 32); // 72a9ba: cmp ebp, 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 72a9bd: mov dword ptr [esp + 0x1c], ebp
        if (R.cL) { pc = 0x72a4dd; continue; } // 72a9c1: jl 0x72a4dd
        pc = 0x72a9c7; continue;
      case 0x72a9c7:
        R.ebp = (R.pop()) | 0; // 72a9c7: pop ebp
        R.edi = (R.pop()) | 0; // 72a9c8: pop edi
        R.esi = (R.pop()) | 0; // 72a9c9: pop esi
        R.eax = (0x1) | 0; // 72a9ca: mov eax, 1
        R.ebx = (R.pop()) | 0; // 72a9cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 72a9d0: add esp, 0x218
        return R.ret(3); // 72a9d6: ret 0xc
      default: throw new Error(`f_729ff0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
