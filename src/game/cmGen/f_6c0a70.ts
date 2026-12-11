// 0x6c0a70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c0a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c0a70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c0a70:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0a70: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c0a75: push ebx
        R.push((R.esi >>> 0)); // 6c0a76: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c0a77: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c0a7e: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0a7f: sub eax, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0a81: mov di, word ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c0a86: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0a89: sub eax, edx
        R.ebx = (0x14) | 0; // 6c0a8b: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c0a90: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c0a93: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c0a9a; continue;
      case 0x6c0a9a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0a9a: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c0a9d: test al, al
        if (R.cL) { pc = 0x6c0b57; continue; } // 6c0a9f: jl 0x6c0b57
        pc = 0x6c0aa5; continue;
      case 0x6c0aa5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c0aa5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c0aa7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c0aac: test al, 1
        if (R.zf) { pc = 0x6c0ac6; continue; } // 6c0aae: je 0x6c0ac6
        pc = 0x6c0ab0; continue;
      case 0x6c0ab0:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0ab0: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0ab3: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0ab7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.16; // 6c0abb: fmul qword ptr [0x96d330]
        pc = 0x6c0b4e; continue; // 6c0ac1: jmp 0x6c0b4e
      case 0x6c0ac6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c0ac6: test al, 2
        if (R.zf) { pc = 0x6c0add; continue; } // 6c0ac8: je 0x6c0add
        pc = 0x6c0aca; continue;
      case 0x6c0aca:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0aca: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0acd: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0ad1: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 6c0ad5: fmul qword ptr [0x968968]
        pc = 0x6c0b4e; continue; // 6c0adb: jmp 0x6c0b4e
      case 0x6c0add:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c0add: test al, 4
        if (R.zf) { pc = 0x6c0af4; continue; } // 6c0adf: je 0x6c0af4
        pc = 0x6c0ae1; continue;
      case 0x6c0ae1:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0ae1: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0ae4: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0ae8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 6c0aec: fmul qword ptr [0x968968]
        pc = 0x6c0b4e; continue; // 6c0af2: jmp 0x6c0b4e
      case 0x6c0af4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c0af4: test al, 8
        if (R.zf) { pc = 0x6c0b0b; continue; } // 6c0af6: je 0x6c0b0b
        pc = 0x6c0af8; continue;
      case 0x6c0af8:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0af8: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0afb: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0aff: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 6c0b03: fmul qword ptr [0x968968]
        pc = 0x6c0b4e; continue; // 6c0b09: jmp 0x6c0b4e
      case 0x6c0b0b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c0b0b: test al, 0x10
        if (R.zf) { pc = 0x6c0b22; continue; } // 6c0b0d: je 0x6c0b22
        pc = 0x6c0b0f; continue;
      case 0x6c0b0f:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0b0f: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0b12: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0b16: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 6c0b1a: fmul qword ptr [0x968968]
        pc = 0x6c0b4e; continue; // 6c0b20: jmp 0x6c0b4e
      case 0x6c0b22:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0b22: test al, 0x20
        if (R.zf) { pc = 0x6c0b39; continue; } // 6c0b24: je 0x6c0b39
        pc = 0x6c0b26; continue;
      case 0x6c0b26:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0b26: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0b29: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0b2d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.35; // 6c0b31: fmul qword ptr [0x969510]
        pc = 0x6c0b4e; continue; // 6c0b37: jmp 0x6c0b4e
      case 0x6c0b39:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0b39: test al, 0x40
        if (R.zf) { pc = 0x6c0b57; continue; } // 6c0b3b: je 0x6c0b57
        pc = 0x6c0b3d; continue;
      case 0x6c0b3d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0b3d: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0b40: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0b44: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 6c0b48: fmul qword ptr [0x968918]
        pc = 0x6c0b4e; continue;
      case 0x6c0b4e:
        R.ftol(); // 6c0b4e: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0b53: add word ptr [esi + 0x35], ax
        pc = 0x6c0b57; continue;
      case 0x6c0b57:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0b57: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c0b5d: dec ebx
        if (!R.zf) { pc = 0x6c0a9a; continue; } // 6c0b5e: jne 0x6c0a9a
        pc = 0x6c0b64; continue;
      case 0x6c0b64:
        R.edi = (R.pop()) | 0; // 6c0b64: pop edi
        R.esi = (R.pop()) | 0; // 6c0b65: pop esi
        R.ebx = (R.pop()) | 0; // 6c0b66: pop ebx
        return R.ret(2); // 6c0b67: ret 8
      default: throw new Error(`f_6c0a70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
