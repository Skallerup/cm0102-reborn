// 0x5c6740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6740;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c6740:
        R.push(0xffffffff); // 5c6740: push -1
        R.push(0x95a0f8); // 5c6742: push 0x95a0f8
        R.eax = (0) | 0; // 5c6747: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c674d: push eax
        /* fs */ // 5c674e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 5c6755: sub esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c6758: mov eax, dword ptr [esp + 0x20]
        R.push((R.ebx >>> 0)); // 5c675c: push ebx
        R.push((R.ebp >>> 0)); // 5c675d: push ebp
        R.push((R.esi >>> 0)); // 5c675e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c675f: mov esi, ecx
        R.push((R.edi >>> 0)); // 5c6761: push edi
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c6762: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 5c6766: push eax
        R.push((R.ecx >>> 0)); // 5c6767: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c6768: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c676c: mov dword ptr [esp + 0x18], esi
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5c6770: call 0x549ef0
        R.eax = (R.m.u32(((R.esi + 0x34cc) | 0) >>> 0)) | 0; // 5c6775: mov eax, dword ptr [esi + 0x34cc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5c677b: mov dword ptr [esp + 0x24], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6783: test eax, eax
        if (R.zf) { pc = 0x5c6803; continue; } // 5c6785: je 0x5c6803
        pc = 0x5c6787; continue;
      case 0x5c6787:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c6787: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c678a: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x34cc) | 0) >>> 0)) | 0; // 5c678d: mov ecx, dword ptr [esi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c6793: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6798: test eax, eax
        if (R.zf) { pc = 0x5c6803; continue; } // 5c679a: je 0x5c6803
        pc = 0x5c679c; continue;
      case 0x5c679c:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c679c: mov edi, dword ptr [esp + 0x38]
        pc = 0x5c67a0; continue;
      case 0x5c67a0:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c67a0: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c67a2: mov edx, dword ptr [esp + 0x34]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5c67a6: cmp ecx, edx
        if (!R.zf) { pc = 0x5c67f4; continue; } // 5c67a8: jne 0x5c67f4
        pc = 0x5c67aa; continue;
      case 0x5c67aa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c67aa: mov cl, byte ptr [eax + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c67ad: xor bl, bl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c67af: test cl, cl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c67b1: mov byte ptr [esp + 0x30], cl
        if (R.cLE) { pc = 0x5c67f4; continue; } // 5c67b5: jle 0x5c67f4
        pc = 0x5c67b7; continue;
      case 0x5c67b7:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c67b7: mov si, word ptr [esp + 0x16]
        pc = 0x5c67bc; continue;
      case 0x5c67bc:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c67bc: movsx ecx, bl
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5c67bf: lea edx, [ecx + ecx*4]
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 5c67c2: lea ebp, [eax + edx*4]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edx + R.ebp + 0xb) | 0) >>> 0), 16); // 5c67c5: cmp si, word ptr [edx + ebp + 0xb]
        R.edx = (((R.edx + R.ebp + 0x9) | 0)) | 0; // 5c67ca: lea edx, [edx + ebp + 9]
        if (!R.zf) { pc = 0x5c67e6; continue; } // 5c67ce: jne 0x5c67e6
        pc = 0x5c67d0; continue;
      case 0x5c67d0:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c67d0: mov bp, word ptr [esp + 0x14]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.edx) | 0) >>> 0), 16); // 5c67d5: cmp bp, word ptr [edx]
        if (!R.zf) { pc = 0x5c67e6; continue; } // 5c67d8: jne 0x5c67e6
        pc = 0x5c67da; continue;
      case 0x5c67da:
        R.ecx = (((R.ecx + R.ecx * 4 + 0x5) | 0)) | 0; // 5c67da: lea ecx, [ecx + ecx*4 + 5]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5c67de: lea edx, [eax + ecx*4]
        R.sub(R.m.u32(((R.ecx + R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 5c67e1: cmp dword ptr [ecx + edx], edi
        if (R.zf) { pc = 0x5c681a; continue; } // 5c67e4: je 0x5c681a
        pc = 0x5c67e6; continue;
      case 0x5c67e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c67e6: mov cl, byte ptr [esp + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c67ea: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5c67ec: cmp bl, cl
        if (R.cL) { pc = 0x5c67bc; continue; } // 5c67ee: jl 0x5c67bc
        pc = 0x5c67f0; continue;
      case 0x5c67f0:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c67f0: mov esi, dword ptr [esp + 0x10]
        pc = 0x5c67f4; continue;
      case 0x5c67f4:
        R.ecx = (R.m.u32(((R.esi + 0x34cc) | 0) >>> 0)) | 0; // 5c67f4: mov ecx, dword ptr [esi + 0x34cc]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c67fa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c67ff: test eax, eax
        if (!R.zf) { pc = 0x5c67a0; continue; } // 5c6801: jne 0x5c67a0
        pc = 0x5c6803; continue;
      case 0x5c6803:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6803: xor eax, eax
        pc = 0x5c6805; continue;
      case 0x5c6805:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c6805: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 5c6809: pop edi
        R.esi = (R.pop()) | 0; // 5c680a: pop esi
        R.ebp = (R.pop()) | 0; // 5c680b: pop ebp
        R.ebx = (R.pop()) | 0; // 5c680c: pop ebx
        /* fs */ // 5c680d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5c6814: add esp, 0x18
        return R.ret(4); // 5c6817: ret 0x10
      case 0x5c681a:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c681a: movsx ecx, bl
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5c681d: lea ecx, [ecx + ecx*4]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 5c6820: lea eax, [eax + ecx*4]
        R.eax = (((R.ecx + R.eax + 0x9) | 0)) | 0; // 5c6823: lea eax, [ecx + eax + 9]
        pc = 0x5c6805; continue; // 5c6827: jmp 0x5c6805
      default: throw new Error(`f_5c6740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
