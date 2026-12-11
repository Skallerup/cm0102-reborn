// 0x6c3a00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c3a00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c3a00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c3a00:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c3a00: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c3a05: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c3a06: xor bl, bl
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c3a08: lea eax, [edx*8]
        R.push((R.ebp >>> 0)); // 6c3a0f: push ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c3a10: sub eax, edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6c3a12: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c3a16: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c3a19: sub eax, edx
        R.push((R.esi >>> 0)); // 6c3a1b: push esi
        R.push((R.edi >>> 0)); // 6c3a1c: push edi
        R.edi = (0x14) | 0; // 6c3a1d: mov edi, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c3a22: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c3a25: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c3a2c; continue;
      case 0x6c3a2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3a2c: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3a2f: test al, al
        if (R.cL) { pc = 0x6c3a7f; continue; } // 6c3a31: jl 0x6c3a7f
        pc = 0x6c3a33; continue;
      case 0x6c3a33:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3a33: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3a35: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3a3a: cmp ax, 1
        if (R.zf) { pc = 0x6c3a7f; continue; } // 6c3a3e: je 0x6c3a7f
        pc = 0x6c3a40; continue;
      case 0x6c3a40:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3a40: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3a44: test al, al
        if (!R.zf) { pc = 0x6c3a4f; continue; } // 6c3a46: jne 0x6c3a4f
        pc = 0x6c3a48; continue;
      case 0x6c3a48:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3a48: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3a4b: test al, al
        if (!R.zf) { pc = 0x6c3a7f; continue; } // 6c3a4d: jne 0x6c3a7f
        pc = 0x6c3a4f; continue;
      case 0x6c3a4f:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c3a4f: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 6c3a53: push ecx
        R.push((R.ebp >>> 0)); // 6c3a54: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3a55: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3a57: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3a5c: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3a62: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3a64: test ah, 0x40
        if (R.zf) { pc = 0x6c3a70; continue; } // 6c3a67: je 0x6c3a70
        pc = 0x6c3a69; continue;
      case 0x6c3a69:
        R.fpop(); // 6c3a69: fstp st(0)
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6c3a6b: add bl, 3
        pc = 0x6c3a7f; continue; // 6c3a6e: jmp 0x6c3a7f
      case 0x6c3a70:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6c3a70: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3a76: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c3a78: test ah, 0x41
        if (R.zf) { pc = 0x6c3a7f; continue; } // 6c3a7b: je 0x6c3a7f
        pc = 0x6c3a7d; continue;
      case 0x6c3a7d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c3a7d: inc bl
        pc = 0x6c3a7f; continue;
      case 0x6c3a7f:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3a7f: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6c3a85: dec edi
        if (!R.zf) { pc = 0x6c3a2c; continue; } // 6c3a86: jne 0x6c3a2c
        pc = 0x6c3a88; continue;
      case 0x6c3a88:
        R.edi = (R.pop()) | 0; // 6c3a88: pop edi
        R.esi = (R.pop()) | 0; // 6c3a89: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3a8a: mov al, bl
        R.ebp = (R.pop()) | 0; // 6c3a8c: pop ebp
        R.ebx = (R.pop()) | 0; // 6c3a8d: pop ebx
        return R.ret(4); // 6c3a8e: ret 0x10
      default: throw new Error(`f_6c3a00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
