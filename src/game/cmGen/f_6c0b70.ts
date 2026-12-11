// 0x6c0b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c0b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c0b70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c0b70:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0b70: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c0b75: push ebx
        R.push((R.esi >>> 0)); // 6c0b76: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c0b77: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c0b7e: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0b7f: sub eax, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0b81: mov di, word ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c0b86: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0b89: sub eax, edx
        R.ebx = (0x14) | 0; // 6c0b8b: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c0b90: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c0b93: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c0b9a; continue;
      case 0x6c0b9a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0b9a: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c0b9d: test al, al
        if (R.cL) { pc = 0x6c0c4d; continue; } // 6c0b9f: jl 0x6c0c4d
        pc = 0x6c0ba5; continue;
      case 0x6c0ba5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c0ba5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c0ba7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c0bac: test al, 1
        if (R.zf) { pc = 0x6c0bc2; continue; } // 6c0bae: je 0x6c0bc2
        pc = 0x6c0bb0; continue;
      case 0x6c0bb0:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0bb0: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0bb3: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0bb7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.st[0]; // 6c0bbb: fadd st(0), st(0)
        pc = 0x6c0c44; continue; // 6c0bbd: jmp 0x6c0c44
      case 0x6c0bc2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c0bc2: test al, 2
        if (R.zf) { pc = 0x6c0bd9; continue; } // 6c0bc4: je 0x6c0bd9
        pc = 0x6c0bc6; continue;
      case 0x6c0bc6:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0bc6: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0bc9: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0bcd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.25; // 6c0bd1: fmul qword ptr [0x9689e0]
        pc = 0x6c0c44; continue; // 6c0bd7: jmp 0x6c0c44
      case 0x6c0bd9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c0bd9: test al, 4
        if (R.zf) { pc = 0x6c0bf0; continue; } // 6c0bdb: je 0x6c0bf0
        pc = 0x6c0bdd; continue;
      case 0x6c0bdd:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0bdd: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0be0: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0be4: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 6c0be8: fmul qword ptr [0x968918]
        pc = 0x6c0c44; continue; // 6c0bee: jmp 0x6c0c44
      case 0x6c0bf0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c0bf0: test al, 8
        if (R.zf) { pc = 0x6c0c07; continue; } // 6c0bf2: je 0x6c0c07
        pc = 0x6c0bf4; continue;
      case 0x6c0bf4:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0bf4: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0bf7: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0bfb: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.15; // 6c0bff: fmul qword ptr [0x968f20]
        pc = 0x6c0c44; continue; // 6c0c05: jmp 0x6c0c44
      case 0x6c0c07:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c0c07: test al, 0x10
        if (R.zf) { pc = 0x6c0c1e; continue; } // 6c0c09: je 0x6c0c1e
        pc = 0x6c0c0b; continue;
      case 0x6c0c0b:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0c0b: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0c0e: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0c12: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 6c0c16: fmul qword ptr [0x967888]
        pc = 0x6c0c44; continue; // 6c0c1c: jmp 0x6c0c44
      case 0x6c0c1e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0c1e: test al, 0x20
        if (R.zf) { pc = 0x6c0c2f; continue; } // 6c0c20: je 0x6c0c2f
        pc = 0x6c0c22; continue;
      case 0x6c0c22:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0c22: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0c25: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0c29: fild dword ptr [esp + 0x10]
        pc = 0x6c0c3e; continue; // 6c0c2d: jmp 0x6c0c3e
      case 0x6c0c2f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0c2f: test al, 0x40
        if (R.zf) { pc = 0x6c0c4d; continue; } // 6c0c31: je 0x6c0c4d
        pc = 0x6c0c33; continue;
      case 0x6c0c33:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0c33: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0c36: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0c3a: fild dword ptr [esp + 0x10]
        pc = 0x6c0c3e; continue;
      case 0x6c0c3e:
        R.st[0] = R.st[0] * 0.02; // 6c0c3e: fmul qword ptr [0x968a98]
        pc = 0x6c0c44; continue;
      case 0x6c0c44:
        R.ftol(); // 6c0c44: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0c49: add word ptr [esi + 0x35], ax
        pc = 0x6c0c4d; continue;
      case 0x6c0c4d:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0c4d: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c0c53: dec ebx
        if (!R.zf) { pc = 0x6c0b9a; continue; } // 6c0c54: jne 0x6c0b9a
        pc = 0x6c0c5a; continue;
      case 0x6c0c5a:
        R.edi = (R.pop()) | 0; // 6c0c5a: pop edi
        R.esi = (R.pop()) | 0; // 6c0c5b: pop esi
        R.ebx = (R.pop()) | 0; // 6c0c5c: pop ebx
        return R.ret(2); // 6c0c5d: ret 8
      default: throw new Error(`f_6c0b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
