// 0x8c28c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4cf5a0=1tc, 4d0c60=5c, 5e8290=9, 600a50=5, 68d040=0t, 68d1b0=0t, 68d1f0=1tc, 843e10=4tc, 84aeb0=2tc, 8c0810=2tc, 8c2f50=1tc, 8c6220=3tc, 8c8090=2tc, 8d8e90=8tc, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c28c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c28c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c28c0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 8c28c0: sub esp, 0x214
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8c28c6: mov eax, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 8c28cd: push ebx
        R.push((R.ebp >>> 0)); // 8c28ce: push ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c28cf: xor ebx, ebx
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c28d1: mov ebp, ecx
        R.push((R.esi >>> 0)); // 8c28d3: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c28d4: cmp eax, ebx
        R.push((R.edi >>> 0)); // 8c28d6: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 8c28d7: mov dword ptr [esp + 0x1c], ebp
        if (!R.cL) { pc = 0x8c290d; continue; } // 8c28db: jge 0x8c290d
        pc = 0x8c28dd; continue;
      case 0x8c28dd:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 8c28dd: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 8c28e1: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 8c28e8: push eax
        R.push((R.ecx >>> 0)); // 8c28e9: push ecx
        R.push((R.ebx >>> 0)); // 8c28ea: push ebx
        R.push((R.ebx >>> 0)); // 8c28eb: push ebx
        R.push(0xa8d514); // 8c28ec: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c28f1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c28f6: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 8c28f9: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 8c28fd: lea eax, [esp + 0x124]
        R.push(0xf49); // 8c2904: push 0xf49
        R.push((R.edx >>> 0)); // 8c2909: push edx
        R.push((R.eax >>> 0)); // 8c290a: push eax
        pc = 0x8c2940; continue; // 8c290b: jmp 0x8c2940
      case 0x8c290d:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x4) | 0) >>> 0), 32); // 8c290d: cmp eax, dword ptr [ebp + 4]
        if (R.cL) { pc = 0x8c297b; continue; } // 8c2910: jl 0x8c297b
        pc = 0x8c2912; continue;
      case 0x8c2912:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 8c2912: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 8c2919: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 8c291d: push ecx
        R.push((R.edx >>> 0)); // 8c291e: push edx
        R.push((R.ebx >>> 0)); // 8c291f: push ebx
        R.push((R.ebx >>> 0)); // 8c2920: push ebx
        R.push(0xa8d514); // 8c2921: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c2926: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c292b: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 8c292e: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c2935: lea ecx, [esp + 0x24]
        R.push(0xf4e); // 8c2939: push 0xf4e
        R.push((R.eax >>> 0)); // 8c293e: push eax
        R.push((R.ecx >>> 0)); // 8c293f: push ecx
        pc = 0x8c2940; continue;
      case 0x8c2940:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c2940: call 0x90d130
        R.push((R.eax >>> 0)); // 8c2945: push eax
        R.push(0x9870e8); // 8c2946: push 0x9870e8
        R.push(0xae24d0); // 8c294b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c2950: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8c2955: push ebx
        R.push(0xae24d0); // 8c2956: push 0xae24d0
        R.push(0x9870e0); // 8c295b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c2960: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c2965: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8c2968: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 8c296e: pop edi
        R.esi = (R.pop()) | 0; // 8c296f: pop esi
        R.ebp = (R.pop()) | 0; // 8c2970: pop ebp
        R.ebx = (R.pop()) | 0; // 8c2971: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 8c2972: add esp, 0x214
        return R.ret(3); // 8c2978: ret 0xc
      case 0x8c297b:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c297b: mov edx, dword ptr [ebp]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8c297e: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c2981: mov dword ptr [esp + 0x14], eax
        R.esi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 8c2985: mov esi, dword ptr [eax + edx]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c2988: cmp esi, ebx
        if (R.zf) { pc = 0x8c2f3c; continue; } // 8c298a: je 0x8c2f3c
        pc = 0x8c2990; continue;
      case 0x8c2990:
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c2990: mov eax, dword ptr [esi + 0x1b]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c2993: mov ecx, dword ptr [esp + 0x228]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c299a: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c299e: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c29a1: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c29a3: cmp edx, eax
        if (!R.zf) { pc = 0x8c2cdd; continue; } // 8c29a5: jne 0x8c2cdd
        pc = 0x8c29ab; continue;
      case 0x8c29ab:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c29ab: mov eax, dword ptr [esi + 8]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x4); // 8c29ae: mov byte ptr [esi + 0x10], 4
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c29b2: mov edi, dword ptr [0xae23b4]
        R.push((R.ecx >>> 0)); // 8c29b8: push ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c29b9: lea edx, [eax + eax*8]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c29bc: mov ecx, dword ptr [0xae1050]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c29c2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c29c5: add edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c29c7: add edi, eax
        R.edi = (((R.edi + R.edx * 4) | 0)) | 0; // 8c29c9: lea edi, [edi + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 8c29cc: mov dword ptr [esp + 0x18], edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c29d0: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c29d5: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c29d7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c2a05; continue; } // 8c29dc: je 0x8c2a05
        pc = 0x8c29de; continue;
      case 0x8c29de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c29de: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c29e1: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c29e4: cmp cl, 5
        if (R.zf) { pc = 0x8c2a05; continue; } // 8c29e7: je 0x8c2a05
        pc = 0x8c29e9; continue;
      case 0x8c29e9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c29e9: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c29ec: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c29f2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c29f5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c29f8: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c29fa: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c29fc: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8c29ff: mov dword ptr [esp + 0x10], edx
        pc = 0x8c2a09; continue; // 8c2a03: jmp 0x8c2a09
      case 0x8c2a05:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c2a05: mov dword ptr [esp + 0x10], ebx
        pc = 0x8c2a09; continue;
      case 0x8c2a09:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 8c2a09: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0xf); // 8c2a10: mov byte ptr [esi + 0x2c], 0xf
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c2a14: cmp eax, ebx
        if (!R.zf) { pc = 0x8c2a36; continue; } // 8c2a16: jne 0x8c2a36
        pc = 0x8c2a18; continue;
      case 0x8c2a18:
        R.push((R.ebx >>> 0)); // 8c2a18: push ebx
        R.push((R.ebx >>> 0)); // 8c2a19: push ebx
        R.push(0x1); // 8c2a1a: push 1
        R.push(0x1); // 8c2a1c: push 1
        R.push((R.edi >>> 0)); // 8c2a1e: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c2a1f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c2a24: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2a27: test eax, eax
        if (R.zf) { pc = 0x8c2a36; continue; } // 8c2a29: je 0x8c2a36
        pc = 0x8c2a2b; continue;
      case 0x8c2a2b:
        R.sub(R.m.u8(((R.esi + 0x1f) | 0) >>> 0), 0x1, 8); // 8c2a2b: cmp byte ptr [esi + 0x1f], 1
        if (R.zf) { pc = 0x8c2a36; continue; } // 8c2a2f: je 0x8c2a36
        pc = 0x8c2a31; continue;
      case 0x8c2a31:
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 1, 8)); // 8c2a31: inc byte ptr [esi + 0x2e]
        pc = 0x8c2a3a; continue; // 8c2a34: jmp 0x8c2a3a
      case 0x8c2a36:
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x3); // 8c2a36: mov byte ptr [esi + 0x2e], 3
        pc = 0x8c2a3a; continue;
      case 0x8c2a3a:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2a3a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2a3d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c2a40: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2a43: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2a49: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2a4c: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2a51: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c2a54: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2a55: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2a5a: mov ecx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c2a60: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c2a62: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c2a7b; continue; } // 8c2a67: je 0x8c2a7b
        pc = 0x8c2a69; continue;
      case 0x8c2a69:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c2a69: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2a6c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2a6f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2a72: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c2a74: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c2a76: lea ebx, [eax + edx*4]
        pc = 0x8c2a7d; continue; // 8c2a79: jmp 0x8c2a7d
      case 0x8c2a7b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c2a7b: xor ebx, ebx
        pc = 0x8c2a7d; continue;
      case 0x8c2a7d:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2a7d: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c2a80: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2a81: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2a83: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2a86: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2a89: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c2a8b: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2a8e: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c2a94: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c2a95: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2a9a: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2a9d: test eax, eax
        if (R.zf) { pc = 0x8c2ae0; continue; } // 8c2a9f: je 0x8c2ae0
        pc = 0x8c2aa1; continue;
      case 0x8c2aa1:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c2aa1: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c2aa4: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2aa7: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2aaa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2aaf: test eax, eax
        if (R.zf) { pc = 0x8c2ae0; continue; } // 8c2ab1: je 0x8c2ae0
        pc = 0x8c2ab3; continue;
      case 0x8c2ab3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2ab3: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2ab5: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2abb: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2abe: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2ac1: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c2ac4: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2ac7: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c2acd: push edx
        R.push((R.ebx >>> 0)); // 8c2ace: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c2acf: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2ad4: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2ad7: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2adc: test eax, eax
        if (!R.zf) { pc = 0x8c2ab3; continue; } // 8c2ade: jne 0x8c2ab3
        pc = 0x8c2ae0; continue;
      case 0x8c2ae0:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2ae0: mov ebx, dword ptr [esp + 0x14]
        R.push(0x0); // 8c2ae4: push 0
        R.push(0x0); // 8c2ae6: push 0
        R.push(0x1); // 8c2ae8: push 1
        R.push(0x0); // 8c2aea: push 0
        R.push((R.ebx >>> 0)); // 8c2aec: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c2aed: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c2af2: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2af5: test eax, eax
        if (!R.zf) { pc = 0x8c2b18; continue; } // 8c2af7: jne 0x8c2b18
        pc = 0x8c2af9; continue;
      case 0x8c2af9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2af9: mov al, byte ptr [esi + 0x11]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c2afc: mov ecx, dword ptr [esp + 0x228]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8c2b03: cmp al, 0xb
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c2b05: setne al
        R.push((R.eax >>> 0)); // 8c2b08: push eax
        R.push(0x1); // 8c2b09: push 1
        R.push((R.ebx >>> 0)); // 8c2b0b: push ebx
        R.push((R.ecx >>> 0)); // 8c2b0c: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c2b0d: mov ecx, dword ptr [ebp + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c2b13: call 0x843e10
        pc = 0x8c2b18; continue;
      case 0x8c2b18:
        R.push(0x0); // 8c2b18: push 0
        R.push(0xa); // 8c2b1a: push 0xa
        R.push((R.esi >>> 0)); // 8c2b1c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2b1d: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c2b1f: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2b24: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c2b27: cmp al, 2
        if (R.zf) { pc = 0x8c2b3f; continue; } // 8c2b29: je 0x8c2b3f
        pc = 0x8c2b2b; continue;
      case 0x8c2b2b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c2b2b: cmp al, 3
        if (R.zf) { pc = 0x8c2b3f; continue; } // 8c2b2d: je 0x8c2b3f
        pc = 0x8c2b2f; continue;
      case 0x8c2b2f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2b2f: cmp al, 0x14
        if (R.zf) { pc = 0x8c2b3f; continue; } // 8c2b31: je 0x8c2b3f
        pc = 0x8c2b33; continue;
      case 0x8c2b33:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2b33: cmp al, 0xf
        if (R.zf) { pc = 0x8c2b43; continue; } // 8c2b35: je 0x8c2b43
        pc = 0x8c2b37; continue;
      case 0x8c2b37:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c2b37: cmp al, 0x10
        if (R.zf) { pc = 0x8c2b3f; continue; } // 8c2b39: je 0x8c2b3f
        pc = 0x8c2b3b; continue;
      case 0x8c2b3b:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c2b3b: cmp al, 4
        if (!R.zf) { pc = 0x8c2baf; continue; } // 8c2b3d: jne 0x8c2baf
        pc = 0x8c2b3f; continue;
      case 0x8c2b3f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2b3f: cmp al, 0xf
        if (!R.zf) { pc = 0x8c2b49; continue; } // 8c2b41: jne 0x8c2b49
        pc = 0x8c2b43; continue;
      case 0x8c2b43:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c2b43: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c2baf; continue; } // 8c2b47: jb 0x8c2baf
        pc = 0x8c2b49; continue;
      case 0x8c2b49:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c2b49: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2b4b: test eax, eax
        if (R.zf) { pc = 0x8c2b98; continue; } // 8c2b4d: je 0x8c2b98
        pc = 0x8c2b4f; continue;
      case 0x8c2b4f:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c2b4f: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c2b52: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c2b55: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2b57: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2b5c: test eax, eax
        if (R.zf) { pc = 0x8c2b98; continue; } // 8c2b5e: je 0x8c2b98
        pc = 0x8c2b60; continue;
      case 0x8c2b60:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2b60: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c2b62: mov ecx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c2b65: mov ecx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2b68: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c2b6b: cmp al, 2
        if (R.zf) { pc = 0x8c2b83; continue; } // 8c2b6d: je 0x8c2b83
        pc = 0x8c2b6f; continue;
      case 0x8c2b6f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c2b6f: cmp al, 3
        if (R.zf) { pc = 0x8c2b83; continue; } // 8c2b71: je 0x8c2b83
        pc = 0x8c2b73; continue;
      case 0x8c2b73:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2b73: cmp al, 0x14
        if (R.zf) { pc = 0x8c2b83; continue; } // 8c2b75: je 0x8c2b83
        pc = 0x8c2b77; continue;
      case 0x8c2b77:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2b77: cmp al, 0xf
        if (R.zf) { pc = 0x8c2b87; continue; } // 8c2b79: je 0x8c2b87
        pc = 0x8c2b7b; continue;
      case 0x8c2b7b:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c2b7b: cmp al, 0x10
        if (R.zf) { pc = 0x8c2b83; continue; } // 8c2b7d: je 0x8c2b83
        pc = 0x8c2b7f; continue;
      case 0x8c2b7f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c2b7f: cmp al, 4
        if (!R.zf) { pc = 0x8c2baf; continue; } // 8c2b81: jne 0x8c2baf
        pc = 0x8c2b83; continue;
      case 0x8c2b83:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2b83: cmp al, 0xf
        if (!R.zf) { pc = 0x8c2b8d; continue; } // 8c2b85: jne 0x8c2b8d
        pc = 0x8c2b87; continue;
      case 0x8c2b87:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c2b87: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8c2baf; continue; } // 8c2b8b: jb 0x8c2baf
        pc = 0x8c2b8d; continue;
      case 0x8c2b8d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c2b8d: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2b8f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2b94: test eax, eax
        if (!R.zf) { pc = 0x8c2b60; continue; } // 8c2b96: jne 0x8c2b60
        pc = 0x8c2b98; continue;
      case 0x8c2b98:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2b98: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c2b9b: mov eax, dword ptr [ebp + 0x86e]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 8c2ba1: lea ecx, [eax + edx*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2ba4: mov al, byte ptr [eax + edx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c2ba7: test al, 1
        if (R.zf) { pc = 0x8c2baf; continue; } // 8c2ba9: je 0x8c2baf
        pc = 0x8c2bab; continue;
      case 0x8c2bab:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c2bab: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c2bad: mov byte ptr [ecx], al
        pc = 0x8c2baf; continue;
      case 0x8c2baf:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2baf: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2bb2: test eax, eax
        if (R.zf) { pc = 0x8c2bf9; continue; } // 8c2bb4: je 0x8c2bf9
        pc = 0x8c2bb6; continue;
      case 0x8c2bb6:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c2bb6: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c2bb9: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2bbc: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2bbf: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2bc4: test eax, eax
        if (R.zf) { pc = 0x8c2bf9; continue; } // 8c2bc6: je 0x8c2bf9
        pc = 0x8c2bc8; continue;
      case 0x8c2bc8:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2bc8: mov edi, dword ptr [esp + 0x10]
        pc = 0x8c2bcc; continue;
      case 0x8c2bcc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c2bcc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2bce: mov ecx, dword ptr [0xae23bc]
        R.push((R.edi >>> 0)); // 8c2bd4: push edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2bd5: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2bd8: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2bdb: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c2bde: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2be1: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c2be7: push edx
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c2be8: call 0x4cca70
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2bed: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2bf0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2bf5: test eax, eax
        if (!R.zf) { pc = 0x8c2bcc; continue; } // 8c2bf7: jne 0x8c2bcc
        pc = 0x8c2bf9; continue;
      case 0x8c2bf9:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 8c2bf9: mov eax, dword ptr [esp + 0x230]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2c00: test eax, eax
        if (!R.zf) { pc = 0x8c2f32; continue; } // 8c2c02: jne 0x8c2f32
        pc = 0x8c2c08; continue;
      case 0x8c2c08:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c2c08: test ebx, ebx
        if (R.zf) { pc = 0x8c2cb3; continue; } // 8c2c0a: je 0x8c2cb3
        pc = 0x8c2c10; continue;
      case 0x8c2c10:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2c10: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2c14: test eax, eax
        if (R.zf) { pc = 0x8c2cb3; continue; } // 8c2c16: je 0x8c2cb3
        pc = 0x8c2c1c; continue;
      case 0x8c2c1c:
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c2c1c: mov ebx, dword ptr [esp + 0x228]
        R.edi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8c2c23: mov edi, dword ptr [ebx + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c2c26: test edi, edi
        if (R.zf) { pc = 0x8c2cb3; continue; } // 8c2c28: je 0x8c2cb3
        pc = 0x8c2c2e; continue;
      case 0x8c2c2e:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2c2e: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2c32: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c2c36: mov ax, word ptr [eax + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c2c3d: mov dx, word ptr [ecx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8c2c44: cmp ax, dx
        if (R.cLE) { pc = 0x8c2cb3; continue; } // 8c2c47: jle 0x8c2cb3
        pc = 0x8c2c49; continue;
      case 0x8c2c49:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c2c49: mov ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8c2c4b: sub ecx, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 8c2c4d: cmp ax, 0x1e46
        if (R.cLE) { pc = 0x8c2c6e; continue; } // 8c2c51: jle 0x8c2c6e
        pc = 0x8c2c53; continue;
      case 0x8c2c53:
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0x128e, 16); // 8c2c53: cmp word ptr [edi + 0xb], 0x128e
        if (!R.cL) { pc = 0x8c2c6e; continue; } // 8c2c59: jge 0x8c2c6e
        pc = 0x8c2c5b; continue;
      case 0x8c2c5b:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c2c5b: movsx edx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c2c5e: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c2c62: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.075; // 8c2c66: fmul qword ptr [0x96a730]
        pc = 0x8c2c98; continue; // 8c2c6c: jmp 0x8c2c98
      case 0x8c2c6e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 8c2c6e: cmp ax, 0x109a
        if (R.cLE) { pc = 0x8c2c87; continue; } // 8c2c72: jle 0x8c2c87
        pc = 0x8c2c74; continue;
      case 0x8c2c74:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c2c74: movsx eax, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c2c77: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c2c7b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.05; // 8c2c7f: fmul qword ptr [0x967888]
        pc = 0x8c2c98; continue; // 8c2c85: jmp 0x8c2c98
      case 0x8c2c87:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c2c87: movsx ecx, cx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c2c8a: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c2c8e: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.025; // 8c2c92: fmul qword ptr [0x967878]
        pc = 0x8c2c98; continue;
      case 0x8c2c98:
        R.ftol(); // 8c2c98: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 8c2c9d: add word ptr [edi + 0xb], ax
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8c2ca1: mov eax, dword ptr [ebx + 0x61]
        R.ecx = (0x2710) | 0; // 8c2ca4: mov ecx, 0x2710
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 8c2ca9: cmp word ptr [eax + 0xb], cx
        if (R.cLE) { pc = 0x8c2cb3; continue; } // 8c2cad: jle 0x8c2cb3
        pc = 0x8c2caf; continue;
      case 0x8c2caf:
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8c2caf: mov word ptr [eax + 0xb], cx
        pc = 0x8c2cb3; continue;
      case 0x8c2cb3:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c2cb3: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2cb7: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2cbb: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 8c2cbf: push edx
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 8c2cc0: mov edx, dword ptr [esp + 0x22c]
        R.push(0x0); // 8c2cc7: push 0
        R.push(0x0); // 8c2cc9: push 0
        R.push((R.esi >>> 0)); // 8c2ccb: push esi
        R.push(0x4); // 8c2ccc: push 4
        R.push((R.eax >>> 0)); // 8c2cce: push eax
        R.push((R.ecx >>> 0)); // 8c2ccf: push ecx
        R.push((R.edx >>> 0)); // 8c2cd0: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c2cd1: mov ecx, ebp
        R.call(0x8d8e90, { n: 8, thisEcx: true, calleeClean: true }); // 8c2cd3: call 0x8d8e90
        pc = 0x8c2f32; continue; // 8c2cd8: jmp 0x8c2f32
      case 0x8c2cdd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2cdd: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c2ce0: cmp eax, ebx
        if (R.zf) { pc = 0x8c2ed6; continue; } // 8c2ce2: je 0x8c2ed6
        pc = 0x8c2ce8; continue;
      case 0x8c2ce8:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c2ce8: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c2ceb: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2cee: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2cf1: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c2cf6: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c2cf8: test ebx, ebx
        if (R.zf) { pc = 0x8c2f32; continue; } // 8c2cfa: je 0x8c2f32
        pc = 0x8c2d00; continue;
      case 0x8c2d00:
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c2d00: mov edi, dword ptr [esp + 0x228]
        pc = 0x8c2d07; continue;
      case 0x8c2d07:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c2d07: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c2d09: mov eax, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c2d0b: cmp edx, eax
        if (R.zf) { pc = 0x8c2d22; continue; } // 8c2d0d: je 0x8c2d22
        pc = 0x8c2d0f; continue;
      case 0x8c2d0f:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2d0f: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c2d12: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c2d17: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c2d19: test ebx, ebx
        if (!R.zf) { pc = 0x8c2d07; continue; } // 8c2d1b: jne 0x8c2d07
        pc = 0x8c2d1d; continue;
      case 0x8c2d1d:
        pc = 0x8c2f32; continue; // 8c2d1d: jmp 0x8c2f32
      case 0x8c2d22:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2d22: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2d25: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2d2b: add edx, eax
        R.push(0x0); // 8c2d2d: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2d2f: lea ecx, [eax + eax*8]
        R.push(0xffffffff); // 8c2d32: push -1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c2d34: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2d37: add ecx, eax
        R.push(0x0); // 8c2d39: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c2d3b: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2d3e: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c2d44: push eax
        R.push((R.edi >>> 0)); // 8c2d45: push edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8c2d46: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8c2d4b: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c2d4d: mov eax, dword ptr [esi + 0xc]
        R.ebp = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c2d50: mov ebp, dword ptr [esi + 0x1b]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2d53: lea ecx, [eax + eax*4]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 8c2d56: add edi, ebp
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c2d58: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c2d5b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c2d5e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c2d63: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c2d66: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c2d67: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2d6d: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c2d72: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c2d78: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2d7d: test eax, eax
        if (R.zf) { pc = 0x8c2d93; continue; } // 8c2d7f: je 0x8c2d93
        pc = 0x8c2d81; continue;
      case 0x8c2d81:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c2d81: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2d84: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2d87: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2d8a: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c2d8c: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8c2d8e: lea ebp, [eax + edx*4]
        pc = 0x8c2d95; continue; // 8c2d91: jmp 0x8c2d95
      case 0x8c2d93:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c2d93: xor ebp, ebp
        pc = 0x8c2d95; continue;
      case 0x8c2d95:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c2d95: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 8c2d98: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2d99: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c2d9b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c2d9e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c2da1: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c2da3: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2da6: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c2da9: mov dword ptr [esp + 0x14], eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c2dad: call 0x68d1f0
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c2db2: mov ebx, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 8c2db5: cmp word ptr [ebx], 0
        if (!R.zf) { pc = 0x8c2dd6; continue; } // 8c2db9: jne 0x8c2dd6
        pc = 0x8c2dbb; continue;
      case 0x8c2dbb:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c2dbb: test ebx, ebx
        if (R.zf) { pc = 0x8c2dcf; continue; } // 8c2dbd: je 0x8c2dcf
        pc = 0x8c2dbf; continue;
      case 0x8c2dbf:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c2dbf: mov ecx, ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c2dc1: call 0x68d040
        R.push((R.ebx >>> 0)); // 8c2dc6: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c2dc7: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c2dcc: add esp, 4
        pc = 0x8c2dcf; continue;
      case 0x8c2dcf:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8c2dcf: mov dword ptr [esi + 4], 0
        pc = 0x8c2dd6; continue;
      case 0x8c2dd6:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c2dd6: mov ecx, dword ptr [esp + 0x228]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2ddd: mov ebx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c2de1: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c2de3: mov eax, dword ptr [ebx + 0x86e]
        R.eax = (((R.eax + R.edx * 8 + 0x2) | 0)) | 0; // 8c2de9: lea eax, [eax + edx*8 + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2ded: mov dl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c2def: dec dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c2df1: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 8c2df3: mov eax, dword ptr [esp + 0x230]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2dfa: test eax, eax
        if (!R.zf) { pc = 0x8c2e14; continue; } // 8c2dfc: jne 0x8c2e14
        pc = 0x8c2dfe; continue;
      case 0x8c2dfe:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2dfe: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 8c2e02: push edi
        R.push(0x0); // 8c2e03: push 0
        R.push(0x0); // 8c2e05: push 0
        R.push((R.esi >>> 0)); // 8c2e07: push esi
        R.push(0x4); // 8c2e08: push 4
        R.push((R.edx >>> 0)); // 8c2e0a: push edx
        R.push((R.ebp >>> 0)); // 8c2e0b: push ebp
        R.push((R.ecx >>> 0)); // 8c2e0c: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c2e0d: mov ecx, ebx
        R.call(0x8d8e90, { n: 8, thisEcx: true, calleeClean: true }); // 8c2e0f: call 0x8d8e90
        pc = 0x8c2e14; continue;
      case 0x8c2e14:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c2e14: test ebp, ebp
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edi >>> 0)); // 8c2e16: mov dword ptr [esi + 0x1b], edi
        if (R.zf) { pc = 0x8c2e6f; continue; } // 8c2e19: je 0x8c2e6f
        pc = 0x8c2e1b; continue;
      case 0x8c2e1b:
        R.push(0x0); // 8c2e1b: push 0
        R.push(0x0); // 8c2e1d: push 0
        R.push(0x1); // 8c2e1f: push 1
        R.push(0x0); // 8c2e21: push 0
        R.push((R.ebp >>> 0)); // 8c2e23: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c2e24: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c2e29: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2e2c: test eax, eax
        if (!R.zf) { pc = 0x8c2e6f; continue; } // 8c2e2e: jne 0x8c2e6f
        pc = 0x8c2e30; continue;
      case 0x8c2e30:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2e30: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c2e34: mov edi, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8c2e36: add eax, edi
        R.push(0x1); // 8c2e38: push 1
        R.push((R.eax >>> 0)); // 8c2e3a: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c2e3b: mov ecx, ebx
        R.call(0x8c8090, { n: 2, thisEcx: true, calleeClean: true }); // 8c2e3d: call 0x8c8090
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2e42: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c2e45: cmp al, 2
        if (R.zf) { pc = 0x8c2e5d; continue; } // 8c2e47: je 0x8c2e5d
        pc = 0x8c2e49; continue;
      case 0x8c2e49:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c2e49: cmp al, 3
        if (R.zf) { pc = 0x8c2e5d; continue; } // 8c2e4b: je 0x8c2e5d
        pc = 0x8c2e4d; continue;
      case 0x8c2e4d:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2e4d: cmp al, 0x14
        if (R.zf) { pc = 0x8c2e5d; continue; } // 8c2e4f: je 0x8c2e5d
        pc = 0x8c2e51; continue;
      case 0x8c2e51:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2e51: cmp al, 0xf
        if (R.zf) { pc = 0x8c2e65; continue; } // 8c2e53: je 0x8c2e65
        pc = 0x8c2e55; continue;
      case 0x8c2e55:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c2e55: cmp al, 0x10
        if (R.zf) { pc = 0x8c2e5d; continue; } // 8c2e57: je 0x8c2e5d
        pc = 0x8c2e59; continue;
      case 0x8c2e59:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c2e59: cmp al, 4
        if (!R.zf) { pc = 0x8c2e6f; continue; } // 8c2e5b: jne 0x8c2e6f
        pc = 0x8c2e5d; continue;
      case 0x8c2e5d:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2e5d: cmp al, 0xf
        if (!R.zf) { pc = 0x8c2f3c; continue; } // 8c2e5f: jne 0x8c2f3c
        pc = 0x8c2e65; continue;
      case 0x8c2e65:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c2e65: cmp byte ptr [esi + 0x2e], 3
        if (!R.cf) { pc = 0x8c2f3c; continue; } // 8c2e69: jae 0x8c2f3c
        pc = 0x8c2e6f; continue;
      case 0x8c2e6f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c2e6f: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 8c2e73: push 0
        R.push(0x0); // 8c2e75: push 0
        R.push(0x1); // 8c2e77: push 1
        R.push(0x0); // 8c2e79: push 0
        R.push((R.ecx >>> 0)); // 8c2e7b: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c2e7c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c2e81: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c2e84: test eax, eax
        if (!R.zf) { pc = 0x8c2f32; continue; } // 8c2e86: jne 0x8c2f32
        pc = 0x8c2e8c; continue;
      case 0x8c2e8c:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2e8c: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c2e90: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8c2e94: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 8c2e9a: push 1
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 8c2e9c: add eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 8c2e9e: push eax
        R.call(0x8c0810, { n: 2, thisEcx: true, calleeClean: true }); // 8c2e9f: call 0x8c0810
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c2ea4: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c2ea7: cmp al, 2
        if (R.zf) { pc = 0x8c2ebf; continue; } // 8c2ea9: je 0x8c2ebf
        pc = 0x8c2eab; continue;
      case 0x8c2eab:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c2eab: cmp al, 3
        if (R.zf) { pc = 0x8c2ebf; continue; } // 8c2ead: je 0x8c2ebf
        pc = 0x8c2eaf; continue;
      case 0x8c2eaf:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c2eaf: cmp al, 0x14
        if (R.zf) { pc = 0x8c2ebf; continue; } // 8c2eb1: je 0x8c2ebf
        pc = 0x8c2eb3; continue;
      case 0x8c2eb3:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2eb3: cmp al, 0xf
        if (R.zf) { pc = 0x8c2ec3; continue; } // 8c2eb5: je 0x8c2ec3
        pc = 0x8c2eb7; continue;
      case 0x8c2eb7:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c2eb7: cmp al, 0x10
        if (R.zf) { pc = 0x8c2ebf; continue; } // 8c2eb9: je 0x8c2ebf
        pc = 0x8c2ebb; continue;
      case 0x8c2ebb:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c2ebb: cmp al, 4
        if (!R.zf) { pc = 0x8c2f32; continue; } // 8c2ebd: jne 0x8c2f32
        pc = 0x8c2ebf; continue;
      case 0x8c2ebf:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c2ebf: cmp al, 0xf
        if (!R.zf) { pc = 0x8c2f3c; continue; } // 8c2ec1: jne 0x8c2f3c
        pc = 0x8c2ec3; continue;
      case 0x8c2ec3:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c2ec3: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c2f32; continue; } // 8c2ec7: jb 0x8c2f32
        pc = 0x8c2ec9; continue;
      case 0x8c2ec9:
        R.edi = (R.pop()) | 0; // 8c2ec9: pop edi
        R.esi = (R.pop()) | 0; // 8c2eca: pop esi
        R.ebp = (R.pop()) | 0; // 8c2ecb: pop ebp
        R.ebx = (R.pop()) | 0; // 8c2ecc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 8c2ecd: add esp, 0x214
        return R.ret(3); // 8c2ed3: ret 0xc
      case 0x8c2ed6:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 8c2ed6: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c2edd: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8c2ee1: push eax
        R.push((R.ecx >>> 0)); // 8c2ee2: push ecx
        R.push((R.ebx >>> 0)); // 8c2ee3: push ebx
        R.push((R.ebx >>> 0)); // 8c2ee4: push ebx
        R.push(0xa8d514); // 8c2ee5: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c2eea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c2eef: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 8c2ef2: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 8c2ef9: lea eax, [esp + 0x24]
        R.push(0x101f); // 8c2efd: push 0x101f
        R.push((R.edx >>> 0)); // 8c2f02: push edx
        R.push((R.eax >>> 0)); // 8c2f03: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c2f04: call 0x90d130
        R.push((R.eax >>> 0)); // 8c2f09: push eax
        R.push(0x9870e8); // 8c2f0a: push 0x9870e8
        R.push(0xae24d0); // 8c2f0f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c2f14: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8c2f19: push ebx
        R.push(0xae24d0); // 8c2f1a: push 0xae24d0
        R.push(0x9870e0); // 8c2f1f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c2f24: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c2f29: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8c2f2c: mov dword ptr [0xb67a34], ebx
        pc = 0x8c2f32; continue;
      case 0x8c2f32:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c2f32: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 8c2f36: push esi
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c2f37: call 0x8c2f50
        pc = 0x8c2f3c; continue;
      case 0x8c2f3c:
        R.edi = (R.pop()) | 0; // 8c2f3c: pop edi
        R.esi = (R.pop()) | 0; // 8c2f3d: pop esi
        R.ebp = (R.pop()) | 0; // 8c2f3e: pop ebp
        R.ebx = (R.pop()) | 0; // 8c2f3f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 8c2f40: add esp, 0x214
        return R.ret(3); // 8c2f46: ret 0xc
      default: throw new Error(`f_8c28c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
