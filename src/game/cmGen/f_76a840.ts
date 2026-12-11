// 0x76a840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b620=1, 53c190=5, 5e8290=9, 76abf0=0t, 76c120=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=0, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76a840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76a840;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76a840:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 76a840: sub esp, 0x208
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a846: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 76a84b: push ebx
        R.push((R.ebp >>> 0)); // 76a84c: push ebp
        R.push((R.esi >>> 0)); // 76a84d: push esi
        R.push((R.edi >>> 0)); // 76a84e: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76a84f: xor ebx, ebx
        R.push(0x6e); // 76a851: push 0x6e
        R.esi = ((R.ecx >>> 0)) | 0; // 76a853: mov esi, ecx
        R.push((R.eax >>> 0)); // 76a855: push eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 76a856: xor ebp, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 76a858: mov dword ptr [esp + 0x18], ebx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 76a85c: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76a861: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76a864: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 76a866: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x76a8d2; continue; } // 76a869: jne 0x76a8d2
        pc = 0x76a86b; continue;
      case 0x76a86b:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76a86b: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 76a86f: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 76a876: push ecx
        R.push((R.edx >>> 0)); // 76a877: push edx
        R.push((R.ebx >>> 0)); // 76a878: push ebx
        R.push((R.ebx >>> 0)); // 76a879: push ebx
        R.push(0xa5b2a4); // 76a87a: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76a87f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76a884: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76a887: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 76a88b: lea ecx, [esp + 0x118]
        R.push(0xd9); // 76a892: push 0xd9
        R.push((R.eax >>> 0)); // 76a897: push eax
        R.push((R.ecx >>> 0)); // 76a898: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76a899: call 0x90d130
        R.push((R.eax >>> 0)); // 76a89e: push eax
        R.push(0x9870e8); // 76a89f: push 0x9870e8
        R.push(0xae24d0); // 76a8a4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76a8a9: call 0x944c9f
        R.push((R.ebx >>> 0)); // 76a8ae: push ebx
        R.push(0xae24d0); // 76a8af: push 0xae24d0
        R.push(0x9870e0); // 76a8b4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76a8b9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76a8be: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 76a8c1: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 76a8c7: pop edi
        R.esi = (R.pop()) | 0; // 76a8c8: pop esi
        R.ebp = (R.pop()) | 0; // 76a8c9: pop ebp
        R.ebx = (R.pop()) | 0; // 76a8ca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 76a8cb: add esp, 0x208
        return R.ret(0); // 76a8d1: ret 
      case 0x76a8d2:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a8d2: mov edx, dword ptr [0xae2350]
        R.eax = (((R.edx * 4) | 0)) | 0; // 76a8d8: lea eax, [edx*4]
        R.push((R.eax >>> 0)); // 76a8df: push eax
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 76a8e0: call 0x944e46
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 76a8e5: mov dword ptr [esi + 8], eax
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a8e8: mov ecx, dword ptr [0xae2350]
        R.push((R.ecx >>> 0)); // 76a8ee: push ecx
        R.push(0x1); // 76a8ef: push 1
        R.call(0x945501, { n: 3, thisEcx: false, calleeClean: false }); // 76a8f1: call 0x945501
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 76a8f6: mov dword ptr [esi + 0x36], eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76a8f9: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76a8fe: mov edi, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76a904: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a907: test eax, eax
        if (R.cLE) { pc = 0x76a95e; continue; } // 76a909: jle 0x76a95e
        pc = 0x76a90b; continue;
      case 0x76a90b:
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 76a90b: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a90e: test eax, eax
        if (R.zf) { pc = 0x76a927; continue; } // 76a910: je 0x76a927
        pc = 0x76a912; continue;
      case 0x76a912:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76a912: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a914: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76a917: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76a91a: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76a91d: lea eax, [eax + eax*4]
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 1, 16)); // 76a920: inc word ptr [ecx + eax*2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 76a924: lea eax, [ecx + eax*2]
        pc = 0x76a927; continue;
      case 0x76a927:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 76a927: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a92a: test eax, eax
        if (R.zf) { pc = 0x76a951; continue; } // 76a92c: je 0x76a951
        pc = 0x76a92e; continue;
      case 0x76a92e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76a92e: mov dl, byte ptr [edi + 0x28]
        R.push((R.edx >>> 0)); // 76a931: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 76a932: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76a937: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a93a: test eax, eax
        if (R.zf) { pc = 0x76a951; continue; } // 76a93c: je 0x76a951
        pc = 0x76a93e; continue;
      case 0x76a93e:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 76a93e: mov eax, dword ptr [edi + 0x24]
        R.push(0x0); // 76a941: push 0
        R.push(0x1); // 76a943: push 1
        R.push(0x0); // 76a945: push 0
        R.push((R.edi >>> 0)); // 76a947: push edi
        R.push((R.eax >>> 0)); // 76a948: push eax
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 76a949: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76a94e: add esp, 0x14
        pc = 0x76a951; continue;
      case 0x76a951:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 76a951: mov eax, dword ptr [0xae2364]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 76a956: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 76a957: add edi, 0x6e
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 76a95a: cmp ebx, eax
        if (R.cL) { pc = 0x76a90b; continue; } // 76a95c: jl 0x76a90b
        pc = 0x76a95e; continue;
      case 0x76a95e:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76a95e: mov eax, dword ptr [0xae2350]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76a963: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76a965: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76a967: mov dword ptr [esp + 0x14], ecx
        if (R.cLE) { pc = 0x76aa8d; continue; } // 76a96b: jle 0x76aa8d
        pc = 0x76a971; continue;
      case 0x76a971:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76a971: xor eax, eax
        pc = 0x76a973; continue;
      case 0x76a973:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a973: mov edx, dword ptr [esi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 76a976: mov bl, 0x1e
        R.m.w32(((R.eax + R.edx + 0x4) | 0) >>> 0, 0xffffffff); // 76a978: mov dword ptr [eax + edx + 4], 0xffffffff
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76a980: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0xffffffff); // 76a983: mov dword ptr [edx + ecx*4], 0xffffffff
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a98a: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.eax + R.ecx + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 76a98d: mov dword ptr [eax + ecx + 8], ebp
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a991: mov edx, dword ptr [esi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76a994: add edx, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76a996: mov cx, word ptr [edx]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x64, 16); // 76a999: cmp cx, 0x64
        if (!R.cL) { pc = 0x76a9b7; continue; } // 76a99d: jge 0x76a9b7
        pc = 0x76a99f; continue;
      case 0x76a99f:
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76a99f: movsx edi, cx
        R.sub((R.edi >>> 0), 0xa, 32); // 76a9a2: cmp edi, 0xa
        if (!R.cL) { pc = 0x76a9ae; continue; } // 76a9a5: jge 0x76a9ae
        pc = 0x76a9a7; continue;
      case 0x76a9a7:
        R.ecx = (0xa) | 0; // 76a9a7: mov ecx, 0xa
        pc = 0x76a9bc; continue; // 76a9ac: jmp 0x76a9bc
      case 0x76a9ae:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x64, 16); // 76a9ae: cmp cx, 0x64
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76a9b2: movsx ecx, cx
        if (R.cL) { pc = 0x76a9bc; continue; } // 76a9b5: jl 0x76a9bc
        pc = 0x76a9b7; continue;
      case 0x76a9b7:
        R.ecx = (0x64) | 0; // 76a9b7: mov ecx, 0x64
        pc = 0x76a9bc; continue;
      case 0x76a9bc:
        R.m.w8(((R.edx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76a9bc: mov byte ptr [edx + 0xc], cl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a9bf: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.eax + R.ecx) | 0)) | 0; // 76a9c2: lea edx, [eax + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76a9c5: mov cl, byte ptr [eax + ecx + 0xc]
        R.edi = ((R.ecx >>> 0)) | 0; // 76a9c9: mov edi, ecx
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 76a9cb: and edi, 0xff
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 76a9d1: add ebp, edi
        R.sub(((R.ecx >>> 0) & 0xff), 0x64, 8); // 76a9d3: cmp cl, 0x64
        if (!R.cf) { pc = 0x76a9dd; continue; } // 76a9d6: jae 0x76a9dd
        pc = 0x76a9d8; continue;
      case 0x76a9d8:
        R.m.w8(((R.edx + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76a9d8: mov byte ptr [edx + 0xe], cl
        pc = 0x76a9f6; continue; // 76a9db: jmp 0x76a9f6
      case 0x76a9dd:
        R.m.w8(((R.edx + 0xe) | 0) >>> 0, 0xa); // 76a9dd: mov byte ptr [edx + 0xe], 0xa
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a9e1: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.edx + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76a9e4: mov byte ptr [eax + edx + 0x12], bl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a9e8: mov ecx, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.ecx + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76a9eb: mov byte ptr [eax + ecx + 0x16], bl
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a9ef: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.edx + 0x1a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76a9f2: mov byte ptr [eax + edx + 0x1a], bl
        pc = 0x76a9f6; continue;
      case 0x76a9f6:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76a9f6: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76a9f9: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.ecx + 0x1d) | 0) >>> 0, (R.edx >>> 0)); // 76a9fd: mov dword ptr [eax + ecx + 0x1d], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76aa01: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.eax + R.ecx) | 0)) | 0; // 76aa04: lea edx, [eax + ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76aa07: mov cx, word ptr [eax + ecx]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x32, 16); // 76aa0b: cmp cx, 0x32
        if (!R.cL) { pc = 0x76aa29; continue; } // 76aa0f: jge 0x76aa29
        pc = 0x76aa11; continue;
      case 0x76aa11:
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76aa11: movsx edi, cx
        R.sub((R.edi >>> 0), 0xa, 32); // 76aa14: cmp edi, 0xa
        if (!R.cL) { pc = 0x76aa20; continue; } // 76aa17: jge 0x76aa20
        pc = 0x76aa19; continue;
      case 0x76aa19:
        R.ecx = (0xa) | 0; // 76aa19: mov ecx, 0xa
        pc = 0x76aa2e; continue; // 76aa1e: jmp 0x76aa2e
      case 0x76aa20:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x32, 16); // 76aa20: cmp cx, 0x32
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76aa24: movsx ecx, cx
        if (R.cL) { pc = 0x76aa2e; continue; } // 76aa27: jl 0x76aa2e
        pc = 0x76aa29; continue;
      case 0x76aa29:
        R.ecx = (0x32) | 0; // 76aa29: mov ecx, 0x32
        pc = 0x76aa2e; continue;
      case 0x76aa2e:
        R.m.w8(((R.edx + 0x21) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76aa2e: mov byte ptr [edx + 0x21], cl
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76aa31: mov edx, dword ptr [esi + 4]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76aa34: mov ebx, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76aa38: add edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76aa3a: mov cl, byte ptr [edx + 0x21]
        R.edi = ((R.ecx >>> 0)) | 0; // 76aa3d: mov edi, ecx
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 76aa3f: and edi, 0xff
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 76aa45: add ebx, edi
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 76aa47: cmp cl, 0x32
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 76aa4a: mov dword ptr [esp + 0x10], ebx
        if (!R.cf) { pc = 0x76aa58; continue; } // 76aa4e: jae 0x76aa58
        pc = 0x76aa50; continue;
      case 0x76aa50:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76aa50: mov cl, byte ptr [edx + 0xc]
        R.m.w8(((R.edx + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76aa53: mov byte ptr [edx + 0x23], cl
        pc = 0x76aa73; continue; // 76aa56: jmp 0x76aa73
      case 0x76aa58:
        R.m.w8(((R.edx + 0x23) | 0) >>> 0, 0x5); // 76aa58: mov byte ptr [edx + 0x23], 5
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76aa5c: mov edx, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 76aa5f: mov cl, 0xf
        R.m.w8(((R.eax + R.edx + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76aa61: mov byte ptr [eax + edx + 0x27], cl
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76aa65: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.edx + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76aa68: mov byte ptr [eax + edx + 0x2b], cl
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76aa6c: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.edx + 0x2f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76aa6f: mov byte ptr [eax + edx + 0x2f], cl
        pc = 0x76aa73; continue;
      case 0x76aa73:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76aa73: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76aa77: mov edx, dword ptr [0xae2350]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 76aa7d: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 76aa7e: add eax, 0x6e
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76aa81: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76aa83: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x76a973; continue; } // 76aa87: jl 0x76a973
        pc = 0x76aa8d; continue;
      case 0x76aa8d:
        R.push(0x4); // 76aa8d: push 4
        R.push((R.ebp >>> 0)); // 76aa8f: push ebp
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 76aa90: mov dword ptr [esi + 0x14], ebp
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 76aa93: call 0x945501
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76aa98: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76aa9a: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76aa9d: cmp eax, edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 76aa9f: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x76aad4; continue; } // 76aaa2: jne 0x76aad4
        pc = 0x76aaa4; continue;
      case 0x76aaa4:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 76aaa4: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76aaab: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 76aaaf: push eax
        R.push((R.ecx >>> 0)); // 76aab0: push ecx
        R.push((R.edi >>> 0)); // 76aab1: push edi
        R.push((R.edi >>> 0)); // 76aab2: push edi
        R.push(0xa5b2a4); // 76aab3: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76aab8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76aabd: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 76aac0: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76aac7: lea eax, [esp + 0x18]
        R.push(0x12c); // 76aacb: push 0x12c
        R.push((R.edx >>> 0)); // 76aad0: push edx
        R.push((R.eax >>> 0)); // 76aad1: push eax
        pc = 0x76ab17; continue; // 76aad2: jmp 0x76ab17
      case 0x76aad4:
        R.push(0x4); // 76aad4: push 4
        R.push((R.ebp >>> 0)); // 76aad6: push ebp
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 76aad7: mov dword ptr [esi + 0x18], ebp
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 76aada: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76aadf: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76aae2: cmp eax, edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76aae4: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x76ab50; continue; } // 76aae7: jne 0x76ab50
        pc = 0x76aae9; continue;
      case 0x76aae9:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 76aae9: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 76aaf0: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 76aaf4: push ecx
        R.push((R.edx >>> 0)); // 76aaf5: push edx
        R.push((R.edi >>> 0)); // 76aaf6: push edi
        R.push((R.edi >>> 0)); // 76aaf7: push edi
        R.push(0xa5b2a4); // 76aaf8: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76aafd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76ab02: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 76ab05: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76ab0c: lea ecx, [esp + 0x18]
        R.push(0x137); // 76ab10: push 0x137
        R.push((R.eax >>> 0)); // 76ab15: push eax
        R.push((R.ecx >>> 0)); // 76ab16: push ecx
        pc = 0x76ab17; continue;
      case 0x76ab17:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76ab17: call 0x90d130
        R.push((R.eax >>> 0)); // 76ab1c: push eax
        R.push(0x9870e8); // 76ab1d: push 0x9870e8
        R.push(0xae24d0); // 76ab22: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76ab27: call 0x944c9f
        R.push((R.edi >>> 0)); // 76ab2c: push edi
        R.push(0xae24d0); // 76ab2d: push 0xae24d0
        R.push(0x9870e0); // 76ab32: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76ab37: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76ab3c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 76ab3f: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 76ab45: pop edi
        R.esi = (R.pop()) | 0; // 76ab46: pop esi
        R.ebp = (R.pop()) | 0; // 76ab47: pop ebp
        R.ebx = (R.pop()) | 0; // 76ab48: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 76ab49: add esp, 0x208
        return R.ret(0); // 76ab4f: ret 
      case 0x76ab50:
        R.ecx = ((R.esi >>> 0)) | 0; // 76ab50: mov ecx, esi
        R.call(0x76abf0, { n: 0, thisEcx: true, calleeClean: false }); // 76ab52: call 0x76abf0
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76ab57: mov eax, dword ptr [0xae2350]
        R.ebx = (0x1) | 0; // 76ab5c: mov ebx, 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76ab61: cmp eax, ebx
        if (R.cLE) { pc = 0x76abe1; continue; } // 76ab63: jle 0x76abe1
        pc = 0x76ab65; continue;
      case 0x76ab65:
        R.edi = (0x6e) | 0; // 76ab65: mov edi, 0x6e
        R.ebp = (0x122) | 0; // 76ab6a: mov ebp, 0x122
        pc = 0x76ab6f; continue;
      case 0x76ab6f:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 76ab6f: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.edx + R.ebp + 0x71) | 0) >>> 0)) | 0; // 76ab75: mov ecx, dword ptr [edx + ebp + 0x71]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 76ab79: lea eax, [edx + ebp]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76ab7c: test ecx, ecx
        if (R.zf) { pc = 0x76abce; continue; } // 76ab7e: je 0x76abce
        pc = 0x76ab80; continue;
      case 0x76ab80:
        R.push(0x0); // 76ab80: push 0
        R.push(0x0); // 76ab82: push 0
        R.push(0xae2c90); // 76ab84: push 0xae2c90
        R.push(0x0); // 76ab89: push 0
        R.push((R.eax >>> 0)); // 76ab8b: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 76ab8c: mov ecx, esi
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76ab8e: call 0x76c120
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 76ab93: mov eax, dword ptr [0xae23a8]
        R.push(0x0); // 76ab98: push 0
        R.push(0x0); // 76ab9a: push 0
        R.push(0xae2c90); // 76ab9c: push 0xae2c90
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 76aba1: lea ecx, [eax + ebp]
        R.push(0x2); // 76aba4: push 2
        R.push((R.ecx >>> 0)); // 76aba6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 76aba7: mov ecx, esi
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76aba9: call 0x76c120
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76abae: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.edi + R.edx + 0x43) | 0) >>> 0, 0x0); // 76abb1: mov byte ptr [edi + edx + 0x43], 0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76abb6: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.edi + R.eax + 0x6b) | 0) >>> 0, 0x0); // 76abb9: mov byte ptr [edi + eax + 0x6b], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76abbe: mov ecx, dword ptr [esi + 4]
        R.m.w8(((R.edi + R.ecx + 0x56) | 0) >>> 0, 0x18); // 76abc1: mov byte ptr [edi + ecx + 0x56], 0x18
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76abc6: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.edi + R.edx + 0x57) | 0) >>> 0, 0x0); // 76abc9: mov byte ptr [edi + edx + 0x57], 0
        pc = 0x76abce; continue;
      case 0x76abce:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 76abce: mov eax, dword ptr [0xae2350]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 76abd3: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x122, 32)) | 0; // 76abd4: add ebp, 0x122
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 76abda: add edi, 0x6e
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 76abdd: cmp ebx, eax
        if (R.cL) { pc = 0x76ab6f; continue; } // 76abdf: jl 0x76ab6f
        pc = 0x76abe1; continue;
      case 0x76abe1:
        R.edi = (R.pop()) | 0; // 76abe1: pop edi
        R.esi = (R.pop()) | 0; // 76abe2: pop esi
        R.ebp = (R.pop()) | 0; // 76abe3: pop ebp
        R.ebx = (R.pop()) | 0; // 76abe4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 76abe5: add esp, 0x208
        return R.ret(0); // 76abeb: ret 
      default: throw new Error(`f_76a840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
