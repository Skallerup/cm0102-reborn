// 0x62d250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 544410=2, 5444a0=2, 54c8e0=2tc, 58e340=3tc, 5e8290=9, 600a50=5, 62c680=1tc, 62dca0=3c, 62e500=2tc, 62e820=4tc, 775cd0=2tc, 7a7f20=2tc, 7e4750=3, 842b00=2tc, 8b1750=2tc, 90d130=0, 944c9f=0, 944cff=8t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62d250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62d250;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62d250:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 62d250: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 62d256: push ebx
        R.push((R.ebp >>> 0)); // 62d257: push ebp
        R.push((R.esi >>> 0)); // 62d258: push esi
        R.push((R.edi >>> 0)); // 62d259: push edi
        R.edi = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 62d25a: mov edi, dword ptr [esp + 0x23c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 62d261: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 62d263: cmp edi, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 62d265: mov esi, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 62d267: mov dword ptr [esp + 0x28], ebp
        if (!R.zf) { pc = 0x62d29f; continue; } // 62d26b: jne 0x62d29f
        pc = 0x62d26d; continue;
      case 0x62d26d:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 62d26d: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 62d271: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 62d278: push eax
        R.push((R.ecx >>> 0)); // 62d279: push ecx
        R.push((R.ebp >>> 0)); // 62d27a: push ebp
        R.push((R.ebp >>> 0)); // 62d27b: push ebp
        R.push(0x9e7f28); // 62d27c: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62d281: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62d286: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 62d289: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 62d28d: lea eax, [esp + 0x130]
        R.push(0x889); // 62d294: push 0x889
        R.push((R.edx >>> 0)); // 62d299: push edx
        pc = 0x62dc53; continue; // 62d29a: jmp 0x62dc53
      case 0x62d29f:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d29f: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62d2a1: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62d2a6: cmp ecx, eax
        if (!R.cL) { pc = 0x62dc82; continue; } // 62d2a8: jge 0x62dc82
        pc = 0x62d2ae; continue;
      case 0x62d2ae:
        R.sub(R.m.u32(((R.edi + 0x61) | 0) >>> 0), (R.ebp >>> 0), 32); // 62d2ae: cmp dword ptr [edi + 0x61], ebp
        if (!R.zf) { pc = 0x62d2e6; continue; } // 62d2b1: jne 0x62d2e6
        pc = 0x62d2b3; continue;
      case 0x62d2b3:
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 62d2b3: lea edx, [esp + 0x130]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 62d2ba: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 62d2be: push edx
        R.push((R.eax >>> 0)); // 62d2bf: push eax
        R.push((R.ebp >>> 0)); // 62d2c0: push ebp
        R.push((R.ebp >>> 0)); // 62d2c1: push ebp
        R.push(0x9e7f28); // 62d2c2: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62d2c7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62d2cc: add esp, 0x14
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 62d2cf: lea ecx, [esp + 0x130]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 62d2d6: lea edx, [esp + 0x30]
        R.push(0x896); // 62d2da: push 0x896
        R.push((R.ecx >>> 0)); // 62d2df: push ecx
        R.push((R.edx >>> 0)); // 62d2e0: push edx
        pc = 0x62dc54; continue; // 62d2e1: jmp 0x62dc54
      case 0x62d2e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d2e6: mov bl, byte ptr [esp + 0x234]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d2ed: test bl, bl
        if (R.cL) { pc = 0x62dc13; continue; } // 62d2ef: jl 0x62dc13
        pc = 0x62d2f5; continue;
      case 0x62d2f5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x52, 8); // 62d2f5: cmp bl, 0x52
        if (!R.cL) { pc = 0x62dc13; continue; } // 62d2f8: jge 0x62dc13
        pc = 0x62d2fe; continue;
      case 0x62d2fe:
        R.push((R.edi >>> 0)); // 62d2fe: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 62d2ff: mov ecx, esi
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62d301: call 0x62c680
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 62d306: mov ecx, dword ptr [0xde1f44]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 62d30c: cmp ecx, ebp
        if (R.zf) { pc = 0x62d317; continue; } // 62d30e: je 0x62d317
        pc = 0x62d310; continue;
      case 0x62d310:
        R.push((R.ebp >>> 0)); // 62d310: push ebp
        R.push((R.edi >>> 0)); // 62d311: push edi
        R.call(0x8b1750, { n: 2, thisEcx: true, calleeClean: true }); // 62d312: call 0x8b1750
        pc = 0x62d317; continue;
      case 0x62d317:
        R.sub(R.m.u32(((R.esp + 0x250) | 0) >>> 0), (R.ebp >>> 0), 32); // 62d317: cmp dword ptr [esp + 0x250], ebp
        if (R.zf) { pc = 0x62d3e3; continue; } // 62d31e: je 0x62d3e3
        pc = 0x62d324; continue;
      case 0x62d324:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d324: mov bl, byte ptr [esp + 0x24c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d32b: test bl, bl
        if (R.zf) { pc = 0x62dc82; continue; } // 62d32d: je 0x62dc82
        pc = 0x62d333; continue;
      case 0x62d333:
        R.eax = (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) << 24 >> 24)) | 0; // 62d333: movsx eax, byte ptr [esp + 0x234]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d33b: lea ecx, [eax + eax*2]
        R.sub(R.m.u32(((R.eax + R.ecx * 4 + 0x9e7ae0) | 0) >>> 0), (R.ebp >>> 0), 32); // 62d33e: cmp dword ptr [eax + ecx*4 + 0x9e7ae0], ebp
        if (R.zf) { pc = 0x62dc82; continue; } // 62d345: je 0x62dc82
        pc = 0x62d34b; continue;
      case 0x62d34b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d34b: test bl, bl
        if (!R.cL) { pc = 0x62d3a8; continue; } // 62d34d: jge 0x62d3a8
        pc = 0x62d34f; continue;
      case 0x62d34f:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d34f: movsx ecx, bl
        R.eax = (0x66666667) | 0; // 62d352: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62d357: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 62d359: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 62d35c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62d35e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d361: add edx, eax
        R.push((R.edx >>> 0)); // 62d363: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d364: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d369: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d36c: test eax, eax
        if (!R.zf) { pc = 0x62d3a6; continue; } // 62d36e: jne 0x62d3a6
        pc = 0x62d370; continue;
      case 0x62d370:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d370: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d372: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d374: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d376: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d379: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d37b: mov al, byte ptr [esp + 0x234]
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d382: mov byte ptr [ecx + edx + 0x12], al
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d386: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d388: mov edx, dword ptr [esi]
        R.ecx = ((R.edi >>> 0)) | 0; // 62d38a: mov ecx, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d38c: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 62d38f: sub ecx, edi
        R.edi = (R.pop()) | 0; // 62d391: pop edi
        R.esi = (R.pop()) | 0; // 62d392: pop esi
        R.ebp = (R.pop()) | 0; // 62d393: pop ebp
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x1); // 62d394: mov byte ptr [ecx + edx + 0x13], 1
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 62d399: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 62d39c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 62d39d: add esp, 0x220
        return R.ret(8); // 62d3a3: ret 0x20
      case 0x62d3a6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d3a6: test bl, bl
        pc = 0x62d3a8; continue;
      case 0x62d3a8:
        if (R.cLE) { pc = 0x62dc82; continue; } // 62d3a8: jle 0x62dc82
        pc = 0x62d3ae; continue;
      case 0x62d3ae:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d3ae: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d3b0: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d3b2: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d3b4: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d3b7: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d3b9: mov al, byte ptr [esp + 0x234]
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d3c0: mov byte ptr [ecx + edx + 0x12], al
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d3c4: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d3c6: mov edx, dword ptr [esi]
        R.ecx = ((R.edi >>> 0)) | 0; // 62d3c8: mov ecx, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d3ca: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 62d3cd: sub ecx, edi
        R.edi = (R.pop()) | 0; // 62d3cf: pop edi
        R.esi = (R.pop()) | 0; // 62d3d0: pop esi
        R.ebp = (R.pop()) | 0; // 62d3d1: pop ebp
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62d3d2: mov byte ptr [ecx + edx + 0x13], bl
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 62d3d6: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 62d3d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 62d3da: add esp, 0x220
        return R.ret(8); // 62d3e0: ret 0x20
      case 0x62d3e3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d3e3: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d3e5: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d3e7: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d3e9: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d3ec: sub ecx, eax
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 62d3ee: lea eax, [ecx + edx]
        R.ecx = (R.m.u32(((R.ecx + R.edx + 0xe) | 0) >>> 0)) | 0; // 62d3f1: mov ecx, dword ptr [ecx + edx + 0xe]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 62d3f5: cmp ecx, -1
        if (R.zf) { pc = 0x62d450; continue; } // 62d3f8: je 0x62d450
        pc = 0x62d3fa; continue;
      case 0x62d3fa:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4d, 8); // 62d3fa: cmp bl, 0x4d
        if (R.zf) { pc = 0x62d412; continue; } // 62d3fd: je 0x62d412
        pc = 0x62d3ff; continue;
      case 0x62d3ff:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4e, 8); // 62d3ff: cmp bl, 0x4e
        if (R.zf) { pc = 0x62d412; continue; } // 62d402: je 0x62d412
        pc = 0x62d404; continue;
      case 0x62d404:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4f, 8); // 62d404: cmp bl, 0x4f
        if (R.zf) { pc = 0x62d412; continue; } // 62d407: je 0x62d412
        pc = 0x62d409; continue;
      case 0x62d409:
        R.sub(((R.ebx >>> 0) & 0xff), 0x51, 8); // 62d409: cmp bl, 0x51
        if (!R.zf) { pc = 0x62dc82; continue; } // 62d40c: jne 0x62dc82
        pc = 0x62d412; continue;
      case 0x62d412:
        R.ebp = (((R.ecx + R.ecx * 2) | 0)) | 0; // 62d412: lea ebp, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d415: mov ecx, dword ptr [esi + 4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 62d418: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 62d41b: add ebp, ecx
        R.edx = (((R.eax + 0x18) | 0)) | 0; // 62d41d: lea edx, [eax + 0x18]
        R.push((R.ebp >>> 0)); // 62d420: push ebp
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 62d421: add eax, 0x14
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62d424: mov cx, word ptr [ebp + 0x2c]
        R.push((R.edx >>> 0)); // 62d428: push edx
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 62d429: mov word ptr [esp + 0x30], cx
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 62d42e: mov ecx, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 62d431: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 62d432: call 0x58e340
        R.m.w8(((R.ebp) | 0) >>> 0, 0xff); // 62d437: mov byte ptr [ebp], 0xff
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d43b: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d43d: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d43f: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d441: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d444: sub ecx, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 62d446: xor ebp, ebp
        R.m.w32(((R.ecx + R.edx + 0xe) | 0) >>> 0, 0xffffffff); // 62d448: mov dword ptr [ecx + edx + 0xe], 0xffffffff
        pc = 0x62d450; continue;
      case 0x62d450:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d450: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d452: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d454: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d456: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d459: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62d45b: mov byte ptr [ecx + edx + 0x1d], bl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d45f: mov ecx, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 62d462: cmp ecx, ebp
        if (R.zf) { pc = 0x62d48d; continue; } // 62d464: je 0x62d48d
        pc = 0x62d466; continue;
      case 0x62d466:
        R.ebp = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62d466: mov ebp, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62d469: xor eax, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 62d46b: test ebp, ebp
        if (R.cLE) { pc = 0x62d48d; continue; } // 62d46d: jle 0x62d48d
        pc = 0x62d46f; continue;
      case 0x62d46f:
        R.edx = ((R.ecx >>> 0)) | 0; // 62d46f: mov edx, ecx
        pc = 0x62d471; continue;
      case 0x62d471:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0xff, 8); // 62d471: cmp byte ptr [edx], 0xff
        if (R.zf) { pc = 0x62d480; continue; } // 62d474: je 0x62d480
        pc = 0x62d476; continue;
      case 0x62d476:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62d476: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x30, 32)) | 0; // 62d477: add edx, 0x30
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 62d47a: cmp eax, ebp
        if (R.cL) { pc = 0x62d471; continue; } // 62d47c: jl 0x62d471
        pc = 0x62d47e; continue;
      case 0x62d47e:
        pc = 0x62d48d; continue; // 62d47e: jmp 0x62d48d
      case 0x62d480:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62d480: cmp eax, -1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 62d483: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x62d55d; continue; } // 62d487: jne 0x62d55d
        pc = 0x62d48d; continue;
      case 0x62d48d:
        R.ebp = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62d48d: mov ebp, dword ptr [esi + 8]
        R.ebp = (R.add((R.ebp >>> 0), 0x64, 32)) | 0; // 62d490: add ebp, 0x64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62d493: test ecx, ecx
        if (R.zf) { pc = 0x62d4aa; continue; } // 62d495: je 0x62d4aa
        pc = 0x62d497; continue;
      case 0x62d497:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 62d497: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 62d49b: shl eax, 4
        R.push((R.eax >>> 0)); // 62d49e: push eax
        R.push((R.ecx >>> 0)); // 62d49f: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 62d4a0: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62d4a5: add esp, 8
        pc = 0x62d4ba; continue; // 62d4a8: jmp 0x62d4ba
      case 0x62d4aa:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 62d4aa: lea ecx, [ebp + ebp*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62d4ae: shl ecx, 4
        R.push((R.ecx >>> 0)); // 62d4b1: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 62d4b2: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d4b7: add esp, 4
        pc = 0x62d4ba; continue;
      case 0x62d4ba:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d4ba: test eax, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 62d4bc: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x62d534; continue; } // 62d4bf: jne 0x62d534
        pc = 0x62d4c1; continue;
      case 0x62d4c1:
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 62d4c1: lea edx, [esp + 0x130]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 62d4c8: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 62d4cc: push edx
        R.push((R.eax >>> 0)); // 62d4cd: push eax
        R.push(0x0); // 62d4ce: push 0
        R.push(0x0); // 62d4d0: push 0
        R.push(0x9e7f28); // 62d4d2: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62d4d7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62d4dc: add esp, 0x14
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 62d4df: lea ecx, [esp + 0x130]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 62d4e6: lea edx, [esp + 0x30]
        R.push(0x909); // 62d4ea: push 0x909
        R.push((R.ecx >>> 0)); // 62d4ef: push ecx
        R.push((R.edx >>> 0)); // 62d4f0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62d4f1: call 0x90d130
        R.push((R.eax >>> 0)); // 62d4f6: push eax
        R.push(0x9870e8); // 62d4f7: push 0x9870e8
        R.push(0xae24d0); // 62d4fc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62d501: call 0x944c9f
        R.push(0x0); // 62d506: push 0
        R.push(0xae24d0); // 62d508: push 0xae24d0
        R.push(0x9870e0); // 62d50d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62d512: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62d517: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 62d51a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 62d524: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 62d527: pop edi
        R.esi = (R.pop()) | 0; // 62d528: pop esi
        R.ebp = (R.pop()) | 0; // 62d529: pop ebp
        R.ebx = (R.pop()) | 0; // 62d52a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 62d52b: add esp, 0x220
        return R.ret(8); // 62d531: ret 0x20
      case 0x62d534:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62d534: mov edx, dword ptr [esi + 8]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 62d537: cmp edx, ebp
        if (!R.cL) { pc = 0x62d553; continue; } // 62d539: jge 0x62d553
        pc = 0x62d53b; continue;
      case 0x62d53b:
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 62d53b: lea eax, [edx + edx*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 62d53e: mov ecx, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 62d540: shl eax, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62d543: sub ecx, edx
        pc = 0x62d545; continue;
      case 0x62d545:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d545: mov edx, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x30, 32)) | 0; // 62d548: add eax, 0x30
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 62d54b: dec ecx
        R.m.w8(((R.edx + R.eax + -0x30) | 0) >>> 0, 0xff); // 62d54c: mov byte ptr [edx + eax - 0x30], 0xff
        if (!R.zf) { pc = 0x62d545; continue; } // 62d551: jne 0x62d545
        pc = 0x62d553; continue;
      case 0x62d553:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 62d553: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 62d556: mov dword ptr [esi + 8], ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 62d559: mov dword ptr [esp + 0x24], eax
        pc = 0x62d55d; continue;
      case 0x62d55d:
        R.ebp = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 62d55d: mov ebp, dword ptr [esp + 0x240]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d564: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d567: mov eax, dword ptr [esi + 4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62d56a: shl ecx, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 62d56d: test ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 62d56f: mov dword ptr [esp + 0x1c], ecx
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62d573: mov byte ptr [eax + ecx], bl
        if (R.zf) { pc = 0x62d5a7; continue; } // 62d576: je 0x62d5a7
        pc = 0x62d578; continue;
      case 0x62d578:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62d578: xor dl, dl
        pc = 0x62d57a; continue;
      case 0x62d57a:
        R.ebx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 62d57a: mov ebx, dword ptr [ebp + 0x1c]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d57d: movsx eax, dl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 62d580: shl eax, 2
        R.sub(R.m.u32(((R.ebx + R.eax + 0xd7) | 0) >>> 0), (R.edi >>> 0), 32); // 62d583: cmp dword ptr [ebx + eax + 0xd7], edi
        if (R.zf) { pc = 0x62d893; continue; } // 62d58a: je 0x62d893
        pc = 0x62d590; continue;
      case 0x62d590:
        R.ebx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 62d590: mov ebx, dword ptr [ebp + 0x20]
        R.sub(R.m.u32(((R.ebx + R.eax + 0xd7) | 0) >>> 0), (R.edi >>> 0), 32); // 62d593: cmp dword ptr [ebx + eax + 0xd7], edi
        if (R.zf) { pc = 0x62d890; continue; } // 62d59a: je 0x62d890
        pc = 0x62d5a0; continue;
      case 0x62d5a0:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62d5a0: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x32, 8); // 62d5a2: cmp dl, 0x32
        if (R.cL) { pc = 0x62d57a; continue; } // 62d5a5: jl 0x62d57a
        pc = 0x62d5a7; continue;
      case 0x62d5a7:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d5a7: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.edx + R.ecx + 0x1a) | 0) >>> 0, 0xff); // 62d5aa: mov byte ptr [edx + ecx + 0x1a], 0xff
        pc = 0x62d5af; continue;
      case 0x62d5af:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62d5af: mov eax, dword ptr [edi + 0x39]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62d5b2: xor bl, bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d5b4: test eax, eax
        if (R.zf) { pc = 0x62d612; continue; } // 62d5b6: je 0x62d612
        pc = 0x62d5b8; continue;
      case 0x62d5b8:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 62d5b8: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3); // 62d5ba: mov dword ptr [esp + 0x14], 3
        pc = 0x62d5c2; continue;
      case 0x62d5c2:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62d5c2: mov eax, dword ptr [edi + 0x39]
        R.eax = (R.m.u32(((R.eax + R.ebp + 0x1cf) | 0) >>> 0)) | 0; // 62d5c5: mov eax, dword ptr [eax + ebp + 0x1cf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d5cc: test eax, eax
        if (R.zf) { pc = 0x62d604; continue; } // 62d5ce: je 0x62d604
        pc = 0x62d5d0; continue;
      case 0x62d5d0:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 62d5d0: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d5d3: test eax, eax
        if (R.zf) { pc = 0x62d604; continue; } // 62d5d5: je 0x62d604
        pc = 0x62d5d7; continue;
      case 0x62d5d7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d5d7: mov cl, byte ptr [eax + 0x1e]
        R.push((R.ecx >>> 0)); // 62d5da: push ecx
        R.push((R.eax >>> 0)); // 62d5db: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 62d5dc: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62d5e1: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 62d5e4: cmp al, bl
        if (R.cLE) { pc = 0x62d604; continue; } // 62d5e6: jle 0x62d604
        pc = 0x62d5e8; continue;
      case 0x62d5e8:
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62d5e8: mov edx, dword ptr [edi + 0x39]
        R.eax = (R.m.u32(((R.edx + R.ebp + 0x1cf) | 0) >>> 0)) | 0; // 62d5eb: mov eax, dword ptr [edx + ebp + 0x1cf]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 62d5f2: mov eax, dword ptr [eax + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d5f5: mov cl, byte ptr [eax + 0x1e]
        R.push((R.ecx >>> 0)); // 62d5f8: push ecx
        R.push((R.eax >>> 0)); // 62d5f9: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 62d5fa: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62d5ff: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62d602: mov bl, al
        pc = 0x62d604; continue;
      case 0x62d604:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62d604: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 62d608: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 62d60b: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62d60c: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x62d5c2; continue; } // 62d610: jne 0x62d5c2
        pc = 0x62d612; continue;
      case 0x62d612:
        R.eax = (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) << 24 >> 24)) | 0; // 62d612: movsx eax, byte ptr [esp + 0x234]
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d61a: movsx ebp, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d61d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 62d620: lea eax, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62d623: mov dword ptr [esp + 0x18], eax
        R.ecx = (((R.m.u16(((R.eax + 0x9e7add) | 0) >>> 0)) << 16 >> 16)) | 0; // 62d627: movsx ecx, word ptr [eax + 0x9e7add]
        R.eax = (0x23) | 0; // 62d62e: mov eax, 0x23
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 62d633: sub eax, ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x5, 32)) | 0; // 62d635: add ebp, 5
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 62d638: imul ecx, eax
        R.eax = (0x66666667) | 0; // 62d63b: mov eax, 0x66666667
        R.push((R.ebp >>> 0)); // 62d640: push ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62d641: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 62d643: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 62d646: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 62d648: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62d64b: add edx, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 62d64d: mov ebx, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d64f: call 0x90cfc0
        R.push(0x14); // 62d654: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 62d656: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d658: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62d65d: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 62d660: cmp ebp, eax
        if (R.cLE) { pc = 0x62d672; continue; } // 62d662: jle 0x62d672
        pc = 0x62d664; continue;
      case 0x62d664:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62d664: movsx edx, bx
        R.push((R.edx >>> 0)); // 62d667: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d668: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d66d: add esp, 4
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d670: sub ebx, eax
        pc = 0x62d672; continue;
      case 0x62d672:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d672: mov cl, byte ptr [esp + 0x234]
        R.sub(((R.ecx >>> 0) & 0xff), 0x51, 8); // 62d679: cmp cl, 0x51
        if (!R.zf) { pc = 0x62d680; continue; } // 62d67c: jne 0x62d680
        pc = 0x62d67e; continue;
      case 0x62d67e:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62d67e: xor ebx, ebx
        pc = 0x62d680; continue;
      case 0x62d680:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62d680: mov ebp, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d684: mov al, byte ptr [edi + 0x18]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62d687: add ebx, ebp
        R.sub(((R.ecx >>> 0) & 0xff), 0x51, 8); // 62d689: cmp cl, 0x51
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d68c: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x62d6e6; continue; } // 62d690: je 0x62d6e6
        pc = 0x62d692; continue;
      case 0x62d692:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d692: mov ecx, dword ptr [esp + 0x18]
        R.sub(R.m.u16(((R.ecx + 0x9e7adb) | 0) >>> 0), 0xa, 16); // 62d696: cmp word ptr [ecx + 0x9e7adb], 0xa
        if (R.cLE) { pc = 0x62d6e6; continue; } // 62d69e: jle 0x62d6e6
        pc = 0x62d6a0; continue;
      case 0x62d6a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 62d6a0: cmp al, 0x1e
        if (R.cLE) { pc = 0x62d6c7; continue; } // 62d6a2: jle 0x62d6c7
        pc = 0x62d6a4; continue;
      case 0x62d6a4:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62d6a4: mov edx, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62d6a7: movsx cx, byte ptr [edx + 0x2d]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62d6ac: movsx dx, al
        R.eax = (((R.ecx + R.edx + -0x23) | 0)) | 0; // 62d6b0: lea eax, [ecx + edx - 0x23]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 62d6b4: test ax, ax
        if (R.cLE) { pc = 0x62d6c7; continue; } // 62d6b7: jle 0x62d6c7
        pc = 0x62d6b9; continue;
      case 0x62d6b9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62d6b9: movsx eax, ax
        R.push((R.eax >>> 0)); // 62d6bc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d6bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d6c2: add esp, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d6c5: add ebx, eax
        pc = 0x62d6c7; continue;
      case 0x62d6c7:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62d6c7: mov ecx, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d6ca: mov al, byte ptr [ecx + 0x2d]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 62d6cd: cmp al, 0xa
        if (R.cLE) { pc = 0x62d6e6; continue; } // 62d6cf: jle 0x62d6e6
        pc = 0x62d6d1; continue;
      case 0x62d6d1:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62d6d1: movsx ax, al
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 62d6d5: sub eax, 0xa
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62d6d8: movsx edx, ax
        R.push((R.edx >>> 0)); // 62d6db: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d6dc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d6e1: add esp, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d6e4: add ebx, eax
        pc = 0x62d6e6; continue;
      case 0x62d6e6:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d6e6: mov eax, dword ptr [esp + 0x18]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x9e7adb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62d6ea: mov bp, word ptr [eax + 0x9e7adb]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.add(((R.ebp >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 62d6f1: add bp, bx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62d6f4: xor ebx, ebx
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62d6f6: movsx eax, bp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d6f9: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 62d6fb: mov dword ptr [esp + 0x28], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62d6ff: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x62d758; continue; } // 62d703: jle 0x62d758
        pc = 0x62d705; continue;
      case 0x62d705:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d705: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 62d707: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62d70d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62d710: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d713: sub ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0), 0x64, 8); // 62d715: cmp byte ptr [ecx + edx + 0xa], 0x64
        if (!R.cf) { pc = 0x62d758; continue; } // 62d71a: jae 0x62d758
        pc = 0x62d71c; continue;
      case 0x62d71c:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62d71c: mov eax, dword ptr [edi + 0x61]
        R.eax = (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 62d71f: movsx eax, byte ptr [eax + 0x34]
        R.ecx = (((R.eax + R.eax * 4 + 0xc) | 0)) | 0; // 62d723: lea ecx, [eax + eax*4 + 0xc]
        R.push((R.ecx >>> 0)); // 62d727: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d728: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d72d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d730: test eax, eax
        if (!R.zf) { pc = 0x62d74f; continue; } // 62d732: jne 0x62d74f
        pc = 0x62d734; continue;
      case 0x62d734:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d734: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62d736: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62d739: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d73c: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 62d73e: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d743: mov cl, byte ptr [edx + eax + 0xa]
        R.eax = (((R.edx + R.eax + 0xa) | 0)) | 0; // 62d747: lea eax, [edx + eax + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62d74b: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62d74d: mov byte ptr [eax], cl
        pc = 0x62d74f; continue;
      case 0x62d74f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62d74f: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 62d753: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 62d754: cmp ebx, eax
        if (R.cL) { pc = 0x62d705; continue; } // 62d756: jl 0x62d705
        pc = 0x62d758; continue;
      case 0x62d758:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 62d758: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d75f: test eax, eax
        if (!R.zf) { pc = 0x62d7e9; continue; } // 62d761: jne 0x62d7e9
        pc = 0x62d767; continue;
      case 0x62d767:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62d767: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d76a: test eax, eax
        if (R.zf) { pc = 0x62d7b9; continue; } // 62d76c: je 0x62d7b9
        pc = 0x62d76e; continue;
      case 0x62d76e:
        R.push(0x0); // 62d76e: push 0
        R.push(0x0); // 62d770: push 0
        R.push(0x1); // 62d772: push 1
        R.push(0x0); // 62d774: push 0
        R.push((R.eax >>> 0)); // 62d776: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 62d777: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62d77c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d77f: test eax, eax
        if (!R.zf) { pc = 0x62d7b9; continue; } // 62d781: jne 0x62d7b9
        pc = 0x62d783; continue;
      case 0x62d783:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x64, 16); // 62d783: cmp bp, 0x64
        if (R.cL) { pc = 0x62d7b9; continue; } // 62d787: jl 0x62d7b9
        pc = 0x62d789; continue;
      case 0x62d789:
        R.push((R.eax >>> 0)); // 62d789: push eax
        R.push((R.edi >>> 0)); // 62d78a: push edi
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 62d78b: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62d790: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d793: test eax, eax
        if (!R.zf) { pc = 0x62d7b9; continue; } // 62d795: jne 0x62d7b9
        pc = 0x62d797; continue;
      case 0x62d797:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 62d797: mov eax, dword ptr [0xde1f54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d79c: test eax, eax
        if (R.zf) { pc = 0x62d7b9; continue; } // 62d79e: je 0x62d7b9
        pc = 0x62d7a0; continue;
      case 0x62d7a0:
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62d7a0: mov edx, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 62d7a3: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62d7a9: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 62d7ab: mov ecx, dword ptr [ecx + 0xdc]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 62d7b1: lea eax, [eax + eax*8]
        R.m.w8(((R.ecx + R.eax + 0x8) | 0) >>> 0, 0x64); // 62d7b4: mov byte ptr [ecx + eax + 8], 0x64
        pc = 0x62d7b9; continue;
      case 0x62d7b9:
        R.push(0x32); // 62d7b9: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d7bb: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d7c0: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 62d7c4: add eax, 0x1e
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d7c7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62d7ca: cmp ecx, eax
        if (R.cL) { pc = 0x62d7e9; continue; } // 62d7cc: jl 0x62d7e9
        pc = 0x62d7ce; continue;
      case 0x62d7ce:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 62d7ce: mov eax, dword ptr [0xde1f54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d7d3: test eax, eax
        if (R.zf) { pc = 0x62d7e9; continue; } // 62d7d5: je 0x62d7e9
        pc = 0x62d7d7; continue;
      case 0x62d7d7:
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 62d7d7: mov ecx, dword ptr [eax + 0x856]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62d7dd: test ecx, ecx
        if (R.zf) { pc = 0x62d7e9; continue; } // 62d7df: je 0x62d7e9
        pc = 0x62d7e1; continue;
      case 0x62d7e1:
        R.push(0x0); // 62d7e1: push 0
        R.push((R.edi >>> 0)); // 62d7e3: push edi
        R.call(0x842b00, { n: 2, thisEcx: true, calleeClean: true }); // 62d7e4: call 0x842b00
        pc = 0x62d7e9; continue;
      case 0x62d7e9:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d7e9: mov edx, dword ptr [esi + 4]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62d7ec: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62d7f0: mov eax, dword ptr [esp + 0x28]
        R.m.w16(((R.edx + R.ebp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62d7f4: mov word ptr [edx + ebp + 0x28], ax
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d7f9: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d7fc: mov edx, dword ptr [esp + 0x18]
        R.m.w16(((R.ecx + R.ebp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62d800: mov word ptr [ecx + ebp + 0x2c], ax
        R.eax = (((R.m.u8(((R.edx + 0x9e7adf) | 0) >>> 0)) << 24 >> 24)) | 0; // 62d805: movsx eax, byte ptr [edx + 0x9e7adf]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 62d80c: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 62d810: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 62d814: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 62d81a: fimul dword ptr [esp + 0x14]
        R.ftol(); // 62d81e: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d823: mov ecx, dword ptr [esi + 4]
        R.m.w16(((R.ecx + R.ebp + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62d826: mov word ptr [ecx + ebp + 0x2a], ax
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d82b: mov edx, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62d82e: mov cx, word ptr [edx + ebp + 0x28]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 62d833: lea eax, [edx + ebp]
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62d836: movsx ebx, cx
        R.edx = (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62d839: movsx edx, word ptr [eax + 0x2a]
        R.edx = (R.add((R.edx >>> 0), 0x3c, 32)) | 0; // 62d83d: add edx, 0x3c
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 62d840: cmp edx, ebx
        if (!R.cL) { pc = 0x62d84b; continue; } // 62d842: jge 0x62d84b
        pc = 0x62d844; continue;
      case 0x62d844:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffc4, 32)) | 0; // 62d844: add ecx, -0x3c
        R.m.w16(((R.eax + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 62d847: mov word ptr [eax + 0x2a], cx
        pc = 0x62d84b; continue;
      case 0x62d84b:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d84b: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 62d84e: add eax, ebp
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62d850: mov cx, word ptr [eax + 0x2a]
        R.m.w16(((R.eax + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 62d854: mov word ptr [eax + 0x2e], cx
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 62d858: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d85f: test eax, eax
        if (R.zf) { pc = 0x62d8b2; continue; } // 62d861: je 0x62d8b2
        pc = 0x62d863; continue;
      case 0x62d863:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62d863: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 62d867: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d868: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d86d: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62d870: inc eax
        R.ecx = (0xae2c90) | 0; // 62d871: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 62d876: push eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 62d877: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 62d87b: push eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 62d87c: call 0x54c8e0
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d881: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 62d884: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 62d888: push eax
        R.push((R.ecx >>> 0)); // 62d889: push ecx
        R.ecx = (((R.edx + R.ebp + 0x20) | 0)) | 0; // 62d88a: lea ecx, [edx + ebp + 0x20]
        pc = 0x62d8c3; continue; // 62d88e: jmp 0x62d8c3
      case 0x62d890:
        R.ebx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 62d890: mov ebx, dword ptr [ebp + 0x20]
        pc = 0x62d893; continue;
      case 0x62d893:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 62d893: test ebx, ebx
        if (R.zf) { pc = 0x62d5a7; continue; } // 62d895: je 0x62d5a7
        pc = 0x62d89b; continue;
      case 0x62d89b:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d89b: mov eax, dword ptr [esi + 4]
        R.ecx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 62d89e: lea ecx, [eax + ecx + 1]
        R.push((R.ecx >>> 0)); // 62d8a2: push ecx
        R.push((R.ebx >>> 0)); // 62d8a3: push ebx
        R.push((R.ebp >>> 0)); // 62d8a4: push ebp
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 62d8a5: call 0x7e4750
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62d8aa: add esp, 0xc
        pc = 0x62d5af; continue; // 62d8ad: jmp 0x62d5af
      case 0x62d8b2:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d8b2: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 62d8b5: lea eax, [esp + 0x1c]
        R.push(0xae2c90); // 62d8b9: push 0xae2c90
        R.push((R.eax >>> 0)); // 62d8be: push eax
        R.ecx = (((R.ecx + R.ebp + 0x20) | 0)) | 0; // 62d8bf: lea ecx, [ecx + ebp + 0x20]
        pc = 0x62d8c3; continue;
      case 0x62d8c3:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62d8c3: call 0x417c10
        R.push((R.edi >>> 0)); // 62d8c8: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 62d8c9: mov ecx, esi
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62d8cb: call 0x62c680
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d8d0: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 62d8d3: mov edx, dword ptr [esp + 0x248]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 62d8da: add eax, ebp
        R.push((R.edx >>> 0)); // 62d8dc: push edx
        R.push((R.eax >>> 0)); // 62d8dd: push eax
        R.push((R.edi >>> 0)); // 62d8de: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 62d8df: mov ecx, esi
        R.call(0x62dca0, { n: 3, thisEcx: false, calleeClean: true }); // 62d8e1: call 0x62dca0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d8e6: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d8e8: mov edx, dword ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d8ea: mov bl, byte ptr [esp + 0x24c]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d8f1: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d8f3: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d8f6: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62d8f8: mov eax, dword ptr [esp + 0x24]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d8fc: test bl, bl
        R.m.w32(((R.ecx + R.edx + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 62d8fe: mov dword ptr [ecx + edx + 0xe], eax
        if (R.zf) { pc = 0x62d979; continue; } // 62d902: je 0x62d979
        pc = 0x62d904; continue;
      case 0x62d904:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d904: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx + 0x9e7ae0) | 0) >>> 0)) | 0; // 62d908: mov eax, dword ptr [ecx + 0x9e7ae0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d90e: test eax, eax
        if (R.zf) { pc = 0x62d979; continue; } // 62d910: je 0x62d979
        pc = 0x62d912; continue;
      case 0x62d912:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d912: test bl, bl
        if (!R.cL) { pc = 0x62dad6; continue; } // 62d914: jge 0x62dad6
        pc = 0x62d91a; continue;
      case 0x62d91a:
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d91a: movsx ebx, bl
        R.eax = (0x66666667) | 0; // 62d91d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62d922: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 62d924: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 62d927: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62d929: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d92c: add edx, eax
        R.push((R.edx >>> 0)); // 62d92e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d92f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d934: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d937: test eax, eax
        if (!R.zf) { pc = 0x62dacd; continue; } // 62d939: jne 0x62dacd
        pc = 0x62d93f; continue;
      case 0x62d93f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d93f: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d941: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d943: mov ecx, eax
        R.push((R.ebx >>> 0)); // 62d945: push ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d946: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d949: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d94b: mov al, byte ptr [esp + 0x238]
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d952: mov byte ptr [ecx + edx + 0x12], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d956: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d95b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d95e: test eax, eax
        if (!R.zf) { pc = 0x62d972; continue; } // 62d960: jne 0x62d972
        pc = 0x62d962; continue;
      case 0x62d962:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d962: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d964: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d966: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d968: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d96b: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, 0x1); // 62d96d: mov byte ptr [ecx + edx + 0x13], 1
        pc = 0x62d972; continue;
      case 0x62d972:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d972: mov bl, byte ptr [esp + 0x24c]
        pc = 0x62d979; continue;
      case 0x62d979:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 62d979: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d97c: test eax, eax
        if (R.zf) { pc = 0x62d999; continue; } // 62d97e: je 0x62d999
        pc = 0x62d980; continue;
      case 0x62d980:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 62d980: mov ecx, dword ptr [0xb74318]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62d986: test ecx, ecx
        if (R.zf) { pc = 0x62d999; continue; } // 62d988: je 0x62d999
        pc = 0x62d98a; continue;
      case 0x62d98a:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d98a: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62d98d: mov dx, word ptr [eax + ebp + 0x28]
        R.push((R.edx >>> 0)); // 62d992: push edx
        R.push((R.edi >>> 0)); // 62d993: push edi
        R.call(0x775cd0, { n: 2, thisEcx: true, calleeClean: true }); // 62d994: call 0x775cd0
        pc = 0x62d999; continue;
      case 0x62d999:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d999: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d99b: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d99d: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d99f: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d9a2: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x1c) | 0) >>> 0, 0x0); // 62d9a4: mov byte ptr [ecx + edx + 0x1c], 0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62d9a9: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 62d9ac: add eax, ebp
        R.push((R.eax >>> 0)); // 62d9ae: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d9af: mov eax, dword ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d9b1: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d9b3: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d9b6: sub ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d9b8: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d9ba: add ecx, eax
        R.push((R.ecx >>> 0)); // 62d9bc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 62d9bd: mov ecx, esi
        R.call(0x62e500, { n: 2, thisEcx: true, calleeClean: true }); // 62d9bf: call 0x62e500
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d9c4: mov eax, dword ptr [edi]
        R.edx = ((R.eax >>> 0)) | 0; // 62d9c6: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62d9c8: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d9cb: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d9cd: mov eax, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62d9cf: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d9d1: mov dl, byte ptr [esp + 0x234]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d9d8: mov cl, byte ptr [eax + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 62d9db: cmp cl, dl
        if (!R.zf) { pc = 0x62da75; continue; } // 62d9dd: jne 0x62da75
        pc = 0x62d9e3; continue;
      case 0x62d9e3:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62d9e3: test bl, bl
        if (R.cL) { pc = 0x62da75; continue; } // 62d9e5: jl 0x62da75
        pc = 0x62d9eb; continue;
      case 0x62d9eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d9eb: mov cl, byte ptr [eax + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62d9ee: inc cl
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62d9f0: mov byte ptr [eax + 0x13], cl
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d9f3: mov eax, dword ptr [edi]
        R.edx = ((R.eax >>> 0)) | 0; // 62d9f5: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62d9f7: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d9fa: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d9fc: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d9fe: mov cl, byte ptr [edx + eax + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 62da02: cmp cl, 1
        if (R.cLE) { pc = 0x62da75; continue; } // 62da05: jle 0x62da75
        pc = 0x62da07; continue;
      case 0x62da07:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62da07: mov edx, dword ptr [esp + 0x18]
        R.eax = (0xc8) | 0; // 62da0b: mov eax, 0xc8
        R.edx = (((R.m.u16(((R.edx + 0x9e7adb) | 0) >>> 0)) << 16 >> 16)) | 0; // 62da10: movsx edx, word ptr [edx + 0x9e7adb]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62da17: sub eax, edx
        R.sub((R.eax >>> 0), 0x5, 32); // 62da19: cmp eax, 5
        R.ebx = ((R.eax >>> 0)) | 0; // 62da1c: mov ebx, eax
        if (!R.cLE) { pc = 0x62da25; continue; } // 62da1e: jg 0x62da25
        pc = 0x62da20; continue;
      case 0x62da20:
        R.ebx = (0x5) | 0; // 62da20: mov ebx, 5
        pc = 0x62da25; continue;
      case 0x62da25:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62da25: mov al, byte ptr [esp + 0x24c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62da2c: test al, al
        if (R.cLE) { pc = 0x62da3c; continue; } // 62da2e: jle 0x62da3c
        pc = 0x62da30; continue;
      case 0x62da30:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62da30: movsx edx, al
        R.eax = ((R.ebx >>> 0)) | 0; // 62da33: mov eax, ebx
        R.ebx = ((R.edx >>> 0)) | 0; // 62da35: mov ebx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 62da37: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 62da38: idiv ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 62da3a: mov ebx, eax
        pc = 0x62da3c; continue;
      case 0x62da3c:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62da3c: movsx eax, cl
        R.push((R.eax >>> 0)); // 62da3f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62da40: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 62da45: mov edx, eax
        R.push((R.ebx >>> 0)); // 62da47: push ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62da48: mov dword ptr [esp + 0x24], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62da4c: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62da51: mov ecx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62da55: add esp, 8
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62da58: cmp ecx, eax
        if (R.cLE) { pc = 0x62da75; continue; } // 62da5a: jle 0x62da75
        pc = 0x62da5c; continue;
      case 0x62da5c:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 62da5c: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62da62: test ecx, ecx
        if (R.zf) { pc = 0x62da75; continue; } // 62da64: je 0x62da75
        pc = 0x62da66; continue;
      case 0x62da66:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62da66: mov edx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62da69: mov ax, word ptr [edx + ebp + 0x2a]
        R.push((R.eax >>> 0)); // 62da6e: push eax
        R.push((R.edi >>> 0)); // 62da6f: push edi
        R.call(0x7a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 62da70: call 0x7a7f20
        pc = 0x62da75; continue;
      case 0x62da75:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62da75: mov bl, byte ptr [esp + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), 0x24, 8); // 62da79: cmp bl, 0x24
        if (R.cLE) { pc = 0x62db06; continue; } // 62da7c: jle 0x62db06
        pc = 0x62da82; continue;
      case 0x62da82:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62da82: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62da85: mov edx, dword ptr [edi + 0x61]
        R.eax = (((R.m.u16(((R.ecx + R.ebp + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62da88: movsx eax, word ptr [ecx + ebp + 0x2a]
        R.ecx = (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 62da8d: movsx ecx, byte ptr [edx + 0x2d]
        R.edx = (0x78) | 0; // 62da91: mov edx, 0x78
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62da96: sub edx, ecx
        R.ecx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62da98: movsx ecx, byte ptr [edi + 0x18]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62da9c: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62da9e: cmp eax, edx
        if (R.cLE) { pc = 0x62db06; continue; } // 62daa0: jle 0x62db06
        pc = 0x62daa2; continue;
      case 0x62daa2:
        R.push((R.eax >>> 0)); // 62daa2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62daa3: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62daa8: movsx edx, byte ptr [edi + 0x18]
        R.ecx = (0x5a) | 0; // 62daac: mov ecx, 0x5a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62dab1: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62dab4: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62dab6: cmp eax, ecx
        if (R.cLE) { pc = 0x62db06; continue; } // 62dab8: jle 0x62db06
        pc = 0x62daba; continue;
      case 0x62daba:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 62daba: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62dac0: test ecx, ecx
        if (R.zf) { pc = 0x62dbcb; continue; } // 62dac2: je 0x62dbcb
        pc = 0x62dac8; continue;
      case 0x62dac8:
        pc = 0x62dbbc; continue; // 62dac8: jmp 0x62dbbc
      case 0x62dacd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62dacd: mov bl, byte ptr [esp + 0x24c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62dad4: test bl, bl
        pc = 0x62dad6; continue;
      case 0x62dad6:
        if (R.cLE) { pc = 0x62d979; continue; } // 62dad6: jle 0x62d979
        pc = 0x62dadc; continue;
      case 0x62dadc:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62dadc: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62dade: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62dae0: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62dae2: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62dae5: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62dae7: mov al, byte ptr [esp + 0x234]
        R.m.w8(((R.ecx + R.edx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62daee: mov byte ptr [ecx + edx + 0x12], al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62daf2: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62daf4: mov edx, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62daf6: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62daf8: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62dafb: sub ecx, eax
        R.m.w8(((R.ecx + R.edx + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62dafd: mov byte ptr [ecx + edx + 0x13], bl
        pc = 0x62d979; continue; // 62db01: jmp 0x62d979
      case 0x62db06:
        R.sub(((R.ebx >>> 0) & 0xff), 0x21, 8); // 62db06: cmp bl, 0x21
        if (R.cLE) { pc = 0x62db4f; continue; } // 62db09: jle 0x62db4f
        pc = 0x62db0b; continue;
      case 0x62db0b:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62db0b: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62db0e: mov edx, dword ptr [edi + 0x61]
        R.eax = (((R.m.u16(((R.ecx + R.ebp + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62db11: movsx eax, word ptr [ecx + ebp + 0x2a]
        R.ecx = (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db16: movsx ecx, byte ptr [edx + 0x2d]
        R.edx = (0x96) | 0; // 62db1a: mov edx, 0x96
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62db1f: sub edx, ecx
        R.ecx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db21: movsx ecx, byte ptr [edi + 0x18]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62db25: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62db27: cmp eax, edx
        if (R.cLE) { pc = 0x62db4f; continue; } // 62db29: jle 0x62db4f
        pc = 0x62db2b; continue;
      case 0x62db2b:
        R.push((R.eax >>> 0)); // 62db2b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62db2c: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db31: movsx edx, byte ptr [edi + 0x18]
        R.ecx = (0x5a) | 0; // 62db35: mov ecx, 0x5a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62db3a: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62db3d: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62db3f: cmp eax, ecx
        if (R.cLE) { pc = 0x62db4f; continue; } // 62db41: jle 0x62db4f
        pc = 0x62db43; continue;
      case 0x62db43:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 62db43: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62db49: test ecx, ecx
        if (R.zf) { pc = 0x62dbcb; continue; } // 62db4b: je 0x62dbcb
        pc = 0x62db4d; continue;
      case 0x62db4d:
        pc = 0x62dbbc; continue; // 62db4d: jmp 0x62dbbc
      case 0x62db4f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1f, 8); // 62db4f: cmp bl, 0x1f
        if (R.cLE) { pc = 0x62db8f; continue; } // 62db52: jle 0x62db8f
        pc = 0x62db54; continue;
      case 0x62db54:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62db54: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db57: movsx edx, byte ptr [edi + 0x18]
        R.eax = (((R.m.u16(((R.ecx + R.ebp + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62db5b: movsx eax, word ptr [ecx + ebp + 0x2a]
        R.ecx = (0x12c) | 0; // 62db60: mov ecx, 0x12c
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62db65: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62db67: cmp eax, ecx
        if (R.cLE) { pc = 0x62db8f; continue; } // 62db69: jle 0x62db8f
        pc = 0x62db6b; continue;
      case 0x62db6b:
        R.push((R.eax >>> 0)); // 62db6b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62db6c: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db71: movsx edx, byte ptr [edi + 0x18]
        R.ecx = (0xc8) | 0; // 62db75: mov ecx, 0xc8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62db7a: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62db7d: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62db7f: cmp eax, ecx
        if (R.cLE) { pc = 0x62db8f; continue; } // 62db81: jle 0x62db8f
        pc = 0x62db83; continue;
      case 0x62db83:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 62db83: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62db89: test ecx, ecx
        if (R.zf) { pc = 0x62dbcb; continue; } // 62db8b: je 0x62dbcb
        pc = 0x62db8d; continue;
      case 0x62db8d:
        pc = 0x62dbbc; continue; // 62db8d: jmp 0x62dbbc
      case 0x62db8f:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62db8f: mov ecx, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.ecx + R.ebp + 0x2a) | 0) >>> 0), 0x1f4, 16); // 62db92: cmp word ptr [ecx + ebp + 0x2a], 0x1f4
        if (R.cLE) { pc = 0x62dbcb; continue; } // 62db99: jle 0x62dbcb
        pc = 0x62db9b; continue;
      case 0x62db9b:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62db9b: mov edx, dword ptr [edi + 0x61]
        R.eax = (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 62db9e: movsx eax, byte ptr [edx + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 62dba2: add eax, 5
        R.push((R.eax >>> 0)); // 62dba5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62dba6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62dbab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dbae: test eax, eax
        if (!R.zf) { pc = 0x62dbcb; continue; } // 62dbb0: jne 0x62dbcb
        pc = 0x62dbb2; continue;
      case 0x62dbb2:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 62dbb2: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62dbb8: test ecx, ecx
        if (R.zf) { pc = 0x62dbcb; continue; } // 62dbba: je 0x62dbcb
        pc = 0x62dbbc; continue;
      case 0x62dbbc:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62dbbc: mov edx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62dbbf: mov ax, word ptr [edx + ebp + 0x2a]
        R.push((R.eax >>> 0)); // 62dbc4: push eax
        R.push((R.edi >>> 0)); // 62dbc5: push edi
        R.call(0x7a7f20, { n: 2, thisEcx: true, calleeClean: true }); // 62dbc6: call 0x7a7f20
        pc = 0x62dbcb; continue;
      case 0x62dbcb:
        R.eax = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 62dbcb: mov eax, dword ptr [esp + 0x244]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62dbd2: test eax, eax
        if (R.zf) { pc = 0x62dc02; continue; } // 62dbd4: je 0x62dc02
        pc = 0x62dbd6; continue;
      case 0x62dbd6:
        R.eax = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 62dbd6: mov eax, dword ptr [esp + 0x234]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 62dbdd: cmp al, 1
        if (R.zf) { pc = 0x62dbe9; continue; } // 62dbdf: je 0x62dbe9
        pc = 0x62dbe1; continue;
      case 0x62dbe1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62dbe1: test al, al
        if (R.zf) { pc = 0x62dbe9; continue; } // 62dbe3: je 0x62dbe9
        pc = 0x62dbe5; continue;
      case 0x62dbe5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 62dbe5: cmp al, 2
        if (!R.zf) { pc = 0x62dc02; continue; } // 62dbe7: jne 0x62dc02
        pc = 0x62dbe9; continue;
      case 0x62dbe9:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 62dbe9: mov edi, dword ptr [edi + 0x39]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62dbec: test edi, edi
        if (R.zf) { pc = 0x62dc02; continue; } // 62dbee: je 0x62dc02
        pc = 0x62dbf0; continue;
      case 0x62dbf0:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62dbf0: mov ecx, dword ptr [edi]
        R.push(0x0); // 62dbf2: push 0
        R.push((R.ecx >>> 0)); // 62dbf4: push ecx
        R.push((R.eax >>> 0)); // 62dbf5: push eax
        R.push(0xae2c90); // 62dbf6: push 0xae2c90
        R.ecx = ((R.esi >>> 0)) | 0; // 62dbfb: mov ecx, esi
        R.call(0x62e820, { n: 4, thisEcx: true, calleeClean: true }); // 62dbfd: call 0x62e820
        pc = 0x62dc02; continue;
      case 0x62dc02:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62dc02: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 62dc06: pop edi
        R.esi = (R.pop()) | 0; // 62dc07: pop esi
        R.ebp = (R.pop()) | 0; // 62dc08: pop ebp
        R.ebx = (R.pop()) | 0; // 62dc09: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 62dc0a: add esp, 0x220
        return R.ret(8); // 62dc10: ret 0x20
      case 0x62dc13:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62dc13: movsx edx, bl
        R.push((R.edx >>> 0)); // 62dc16: push edx
        R.push(0x9e7fbc); // 62dc17: push 0x9e7fbc
        R.push(0xde1f64); // 62dc1c: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62dc21: call 0x944c9f
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 62dc26: lea eax, [esp + 0x13c]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 62dc2d: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 62dc31: push eax
        R.push((R.ecx >>> 0)); // 62dc32: push ecx
        R.push((R.ebp >>> 0)); // 62dc33: push ebp
        R.push((R.ebp >>> 0)); // 62dc34: push ebp
        R.push(0x9e7f28); // 62dc35: push 0x9e7f28
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 62dc3a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 62dc3f: add esp, 0x20
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 62dc42: lea edx, [esp + 0x130]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 62dc49: lea eax, [esp + 0x30]
        R.push(0x89e); // 62dc4d: push 0x89e
        R.push((R.edx >>> 0)); // 62dc52: push edx
        pc = 0x62dc53; continue;
      case 0x62dc53:
        R.push((R.eax >>> 0)); // 62dc53: push eax
        pc = 0x62dc54; continue;
      case 0x62dc54:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62dc54: call 0x90d130
        R.push((R.eax >>> 0)); // 62dc59: push eax
        R.push(0x9870e8); // 62dc5a: push 0x9870e8
        R.push(0xae24d0); // 62dc5f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62dc64: call 0x944c9f
        R.push((R.ebp >>> 0)); // 62dc69: push ebp
        R.push(0xae24d0); // 62dc6a: push 0xae24d0
        R.push(0x9870e0); // 62dc6f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62dc74: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62dc79: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 62dc7c: mov dword ptr [0xb67a34], ebp
        pc = 0x62dc82; continue;
      case 0x62dc82:
        R.edi = (R.pop()) | 0; // 62dc82: pop edi
        R.esi = (R.pop()) | 0; // 62dc83: pop esi
        R.ebp = (R.pop()) | 0; // 62dc84: pop ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 62dc85: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 62dc88: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 62dc89: add esp, 0x220
        return R.ret(8); // 62dc8f: ret 0x20
      default: throw new Error(`f_62d250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
