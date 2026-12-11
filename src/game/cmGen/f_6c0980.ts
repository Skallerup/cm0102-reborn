// 0x6c0980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c0980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c0980;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c0980:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0980: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c0985: push ebx
        R.push((R.esi >>> 0)); // 6c0986: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c0987: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c098e: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c098f: sub eax, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0991: mov di, word ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c0996: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c0999: sub eax, edx
        R.ebx = (0x14) | 0; // 6c099b: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c09a0: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c09a3: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c09aa; continue;
      case 0x6c09aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c09aa: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c09ad: test al, al
        if (R.cL) { pc = 0x6c0a55; continue; } // 6c09af: jl 0x6c0a55
        pc = 0x6c09b5; continue;
      case 0x6c09b5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c09b5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c09b7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c09bc: test al, 1
        if (!R.zf) { pc = 0x6c0a55; continue; } // 6c09be: jne 0x6c0a55
        pc = 0x6c09c4; continue;
      case 0x6c09c4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c09c4: test al, 2
        if (R.zf) { pc = 0x6c09db; continue; } // 6c09c6: je 0x6c09db
        pc = 0x6c09c8; continue;
      case 0x6c09c8:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c09c8: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c09cb: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c09cf: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.1; // 6c09d3: fmul qword ptr [0x967880]
        pc = 0x6c0a4c; continue; // 6c09d9: jmp 0x6c0a4c
      case 0x6c09db:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c09db: test al, 4
        if (R.zf) { pc = 0x6c09f2; continue; } // 6c09dd: je 0x6c09f2
        pc = 0x6c09df; continue;
      case 0x6c09df:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c09df: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c09e2: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c09e6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.1; // 6c09ea: fmul qword ptr [0x967880]
        pc = 0x6c0a4c; continue; // 6c09f0: jmp 0x6c0a4c
      case 0x6c09f2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c09f2: test al, 8
        if (R.zf) { pc = 0x6c0a09; continue; } // 6c09f4: je 0x6c0a09
        pc = 0x6c09f6; continue;
      case 0x6c09f6:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c09f6: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c09f9: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c09fd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.235; // 6c0a01: fmul qword ptr [0x96d340]
        pc = 0x6c0a4c; continue; // 6c0a07: jmp 0x6c0a4c
      case 0x6c0a09:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c0a09: test al, 0x10
        if (R.zf) { pc = 0x6c0a20; continue; } // 6c0a0b: je 0x6c0a20
        pc = 0x6c0a0d; continue;
      case 0x6c0a0d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0a0d: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0a10: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0a14: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.68; // 6c0a18: fmul qword ptr [0x96d338]
        pc = 0x6c0a4c; continue; // 6c0a1e: jmp 0x6c0a4c
      case 0x6c0a20:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0a20: test al, 0x20
        if (R.zf) { pc = 0x6c0a37; continue; } // 6c0a22: je 0x6c0a37
        pc = 0x6c0a24; continue;
      case 0x6c0a24:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0a24: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0a27: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0a2b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 6c0a2f: fmul qword ptr [0x9689d0]
        pc = 0x6c0a4c; continue; // 6c0a35: jmp 0x6c0a4c
      case 0x6c0a37:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0a37: test al, 0x40
        if (R.zf) { pc = 0x6c0a55; continue; } // 6c0a39: je 0x6c0a55
        pc = 0x6c0a3b; continue;
      case 0x6c0a3b:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0a3b: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0a3e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0a42: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5; // 6c0a46: fmul qword ptr [0x968940]
        pc = 0x6c0a4c; continue;
      case 0x6c0a4c:
        R.ftol(); // 6c0a4c: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0a51: add word ptr [esi + 0x35], ax
        pc = 0x6c0a55; continue;
      case 0x6c0a55:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0a55: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c0a5b: dec ebx
        if (!R.zf) { pc = 0x6c09aa; continue; } // 6c0a5c: jne 0x6c09aa
        pc = 0x6c0a62; continue;
      case 0x6c0a62:
        R.edi = (R.pop()) | 0; // 6c0a62: pop edi
        R.esi = (R.pop()) | 0; // 6c0a63: pop esi
        R.ebx = (R.pop()) | 0; // 6c0a64: pop ebx
        return R.ret(2); // 6c0a65: ret 8
      default: throw new Error(`f_6c0980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
