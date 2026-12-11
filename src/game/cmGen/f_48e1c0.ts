// 0x48e1c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48e1c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48e1c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48e1c0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 48e1c0: sub esp, 0x208
        R.push((R.ebp >>> 0)); // 48e1c6: push ebp
        R.push((R.esi >>> 0)); // 48e1c7: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 48e1c8: mov ebp, ecx
        R.push(0x320); // 48e1ca: push 0x320
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 48e1cf: mov dword ptr [esp + 0x10], ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 48e1d3: xor esi, esi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 48e1d5: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48e1da: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 48e1dd: cmp eax, esi
        if (!R.zf) { pc = 0x48e254; continue; } // 48e1df: jne 0x48e254
        pc = 0x48e1e1; continue;
      case 0x48e1e1:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 48e1e1: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 48e1e5: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 48e1ec: push eax
        R.push((R.ecx >>> 0)); // 48e1ed: push ecx
        R.push((R.esi >>> 0)); // 48e1ee: push esi
        R.push((R.esi >>> 0)); // 48e1ef: push esi
        R.push(0x99b80c); // 48e1f0: push 0x99b80c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 48e1f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 48e1fa: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 48e1fd: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 48e201: lea eax, [esp + 0x110]
        R.push(0x681); // 48e208: push 0x681
        R.push((R.edx >>> 0)); // 48e20d: push edx
        R.push((R.eax >>> 0)); // 48e20e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 48e20f: call 0x90d130
        R.push((R.eax >>> 0)); // 48e214: push eax
        R.push(0x9870e8); // 48e215: push 0x9870e8
        R.push(0xae24d0); // 48e21a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 48e21f: call 0x944c9f
        R.push((R.esi >>> 0)); // 48e224: push esi
        R.push(0xae24d0); // 48e225: push 0xae24d0
        R.push(0x9870e0); // 48e22a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 48e22f: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 48e234: mov ecx, dword ptr [esp + 0x238]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 48e23b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 48e23e: mov dword ptr [0xb67a34], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 48e244: xor ax, ax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 48e247: mov dword ptr [ecx], esi
        R.esi = (R.pop()) | 0; // 48e249: pop esi
        R.ebp = (R.pop()) | 0; // 48e24a: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 48e24b: add esp, 0x208
        return R.ret(2); // 48e251: ret 8
      case 0x48e254:
        R.edx = (R.m.u32(((R.ebp + 0x30) | 0) >>> 0)) | 0; // 48e254: mov edx, dword ptr [ebp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 48e257: or cl, 0xff
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 48e25a: cmp edx, -1
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48e25d: mov byte ptr [esp + 0xb], cl
        if (R.cL) { pc = 0x48e33b; continue; } // 48e261: jl 0x48e33b
        pc = 0x48e267; continue;
      case 0x48e267:
        R.push((R.ebx >>> 0)); // 48e267: push ebx
        R.push((R.edi >>> 0)); // 48e268: push edi
        pc = 0x48e269; continue;
      case 0x48e269:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 48e269: cmp cl, 0xff
        if (!R.zf) { pc = 0x48e272; continue; } // 48e26c: jne 0x48e272
        pc = 0x48e26e; continue;
      case 0x48e26e:
        R.edi = ((R.ebp >>> 0)) | 0; // 48e26e: mov edi, ebp
        pc = 0x48e27b; continue; // 48e270: jmp 0x48e27b
      case 0x48e272:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 48e272: mov edi, dword ptr [ebp + 0xc]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48e275: movsx edx, cl
        R.edi = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 48e278: mov edi, dword ptr [edi + edx*4]
        pc = 0x48e27b; continue;
      case 0x48e27b:
        R.sub(R.m.u8(((R.edi + 0x43) | 0) >>> 0), 0x2, 8); // 48e27b: cmp byte ptr [edi + 0x43], 2
        if (!R.zf) { pc = 0x48e2d8; continue; } // 48e27f: jne 0x48e2d8
        pc = 0x48e281; continue;
      case 0x48e281:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 48e281: xor ebx, ebx
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 48e283: cmp word ptr [edi + 0x3e], bx
        if (R.cLE) { pc = 0x48e325; continue; } // 48e287: jle 0x48e325
        pc = 0x48e28d; continue;
      case 0x48e28d:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e28d: movsx ecx, bx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 48e290: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 48e297: sub edx, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 48e299: lea edx, [ecx + edx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 48e29c: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 48e29f: mov edx, dword ptr [edi + 0xb1]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 48e2a5: mov edx, dword ptr [ecx + edx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48e2a8: test edx, edx
        if (R.zf) { pc = 0x48e2cf; continue; } // 48e2aa: je 0x48e2cf
        pc = 0x48e2ac; continue;
      case 0x48e2ac:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 48e2ac: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 48e2ae: test si, si
        if (R.cLE) { pc = 0x48e2c1; continue; } // 48e2b1: jle 0x48e2c1
        pc = 0x48e2b3; continue;
      case 0x48e2b3:
        R.ebp = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e2b3: movsx ebp, cx
        R.sub(R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0), (R.edx >>> 0), 32); // 48e2b6: cmp dword ptr [eax + ebp*4], edx
        if (R.zf) { pc = 0x48e2cf; continue; } // 48e2b9: je 0x48e2cf
        pc = 0x48e2bb; continue;
      case 0x48e2bb:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 48e2bb: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 48e2bc: cmp cx, si
        if (R.cL) { pc = 0x48e2b3; continue; } // 48e2bf: jl 0x48e2b3
        pc = 0x48e2c1; continue;
      case 0x48e2c1:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 48e2c1: cmp si, 0xc8
        if (!R.cL) { pc = 0x48e2cf; continue; } // 48e2c6: jge 0x48e2cf
        pc = 0x48e2c8; continue;
      case 0x48e2c8:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e2c8: movsx ecx, si
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48e2cb: inc esi
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 48e2cc: mov dword ptr [eax + ecx*4], edx
        pc = 0x48e2cf; continue;
      case 0x48e2cf:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 48e2cf: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 48e2d0: cmp bx, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x48e28d; continue; } // 48e2d4: jl 0x48e28d
        pc = 0x48e2d6; continue;
      case 0x48e2d6:
        pc = 0x48e31d; continue; // 48e2d6: jmp 0x48e31d
      case 0x48e2d8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 48e2d8: xor ebx, ebx
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 48e2da: cmp word ptr [edi + 0x3e], bx
        if (R.cLE) { pc = 0x48e325; continue; } // 48e2de: jle 0x48e325
        pc = 0x48e2e0; continue;
      case 0x48e2e0:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e2e0: movsx ecx, bx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 48e2e3: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 48e2e6: mov ecx, dword ptr [edi + 0xa7]
        R.edx = (R.m.u32(((R.ecx + R.edx * 2) | 0) >>> 0)) | 0; // 48e2ec: mov edx, dword ptr [ecx + edx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48e2ef: test edx, edx
        if (R.zf) { pc = 0x48e316; continue; } // 48e2f1: je 0x48e316
        pc = 0x48e2f3; continue;
      case 0x48e2f3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 48e2f3: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 48e2f5: test si, si
        if (R.cLE) { pc = 0x48e308; continue; } // 48e2f8: jle 0x48e308
        pc = 0x48e2fa; continue;
      case 0x48e2fa:
        R.ebp = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e2fa: movsx ebp, cx
        R.sub(R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0), (R.edx >>> 0), 32); // 48e2fd: cmp dword ptr [eax + ebp*4], edx
        if (R.zf) { pc = 0x48e316; continue; } // 48e300: je 0x48e316
        pc = 0x48e302; continue;
      case 0x48e302:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 48e302: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 48e303: cmp cx, si
        if (R.cL) { pc = 0x48e2fa; continue; } // 48e306: jl 0x48e2fa
        pc = 0x48e308; continue;
      case 0x48e308:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 48e308: cmp si, 0xc8
        if (!R.cL) { pc = 0x48e316; continue; } // 48e30d: jge 0x48e316
        pc = 0x48e30f; continue;
      case 0x48e30f:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48e30f: movsx ecx, si
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48e312: inc esi
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 48e313: mov dword ptr [eax + ecx*4], edx
        pc = 0x48e316; continue;
      case 0x48e316:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 48e316: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 48e317: cmp bx, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x48e2e0; continue; } // 48e31b: jl 0x48e2e0
        pc = 0x48e31d; continue;
      case 0x48e31d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e31d: mov cl, byte ptr [esp + 0x13]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48e321: mov ebp, dword ptr [esp + 0x14]
        pc = 0x48e325; continue;
      case 0x48e325:
        R.edi = (R.m.u32(((R.ebp + 0x30) | 0) >>> 0)) | 0; // 48e325: mov edi, dword ptr [ebp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48e328: inc cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48e32a: movsx edx, cl
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 48e32d: cmp edx, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 48e32f: mov byte ptr [esp + 0x13], cl
        if (R.cLE) { pc = 0x48e269; continue; } // 48e333: jle 0x48e269
        pc = 0x48e339; continue;
      case 0x48e339:
        R.edi = (R.pop()) | 0; // 48e339: pop edi
        R.ebx = (R.pop()) | 0; // 48e33a: pop ebx
        pc = 0x48e33b; continue;
      case 0x48e33b:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 48e33b: mov ecx, dword ptr [esp + 0x214]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 48e342: mov dword ptr [ecx], eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 48e344: mov ax, si
        R.esi = (R.pop()) | 0; // 48e347: pop esi
        R.ebp = (R.pop()) | 0; // 48e348: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 48e349: add esp, 0x208
        return R.ret(2); // 48e34f: ret 8
      default: throw new Error(`f_48e1c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
