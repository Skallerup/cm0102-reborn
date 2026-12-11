// 0x6c07a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c07a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c07a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c07a0:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c07a0: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c07a5: push ebx
        R.push((R.esi >>> 0)); // 6c07a6: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c07a7: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c07ae: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c07af: sub eax, edx
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c07b1: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c07b5: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c07b8: sub eax, edx
        R.ebx = (0x14) | 0; // 6c07ba: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c07bf: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c07c2: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c07c9; continue;
      case 0x6c07c9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c07c9: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c07cc: test al, al
        if (R.cL) { pc = 0x6c0876; continue; } // 6c07ce: jl 0x6c0876
        pc = 0x6c07d4; continue;
      case 0x6c07d4:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c07d4: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c07d6: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c07db: test al, 1
        if (R.zf) { pc = 0x6c07f2; continue; } // 6c07dd: je 0x6c07f2
        pc = 0x6c07df; continue;
      case 0x6c07df:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c07df: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c07e2: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c07e6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.16; // 6c07ea: fmul qword ptr [0x96d330]
        pc = 0x6c086d; continue; // 6c07f0: jmp 0x6c086d
      case 0x6c07f2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c07f2: test al, 2
        if (R.zf) { pc = 0x6c0809; continue; } // 6c07f4: je 0x6c0809
        pc = 0x6c07f6; continue;
      case 0x6c07f6:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c07f6: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c07f9: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c07fd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.05; // 6c0801: fmul qword ptr [0x9689b8]
        pc = 0x6c086d; continue; // 6c0807: jmp 0x6c086d
      case 0x6c0809:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c0809: test al, 4
        if (R.zf) { pc = 0x6c0813; continue; } // 6c080b: je 0x6c0813
        pc = 0x6c080d; continue;
      case 0x6c080d:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 6c080d: add word ptr [esi + 0x35], di
        pc = 0x6c0876; continue; // 6c0811: jmp 0x6c0876
      case 0x6c0813:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c0813: test al, 8
        if (R.zf) { pc = 0x6c082a; continue; } // 6c0815: je 0x6c082a
        pc = 0x6c0817; continue;
      case 0x6c0817:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0817: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c081a: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c081e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.85; // 6c0822: fmul qword ptr [0x969520]
        pc = 0x6c086d; continue; // 6c0828: jmp 0x6c086d
      case 0x6c082a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c082a: test al, 0x10
        if (R.zf) { pc = 0x6c0841; continue; } // 6c082c: je 0x6c0841
        pc = 0x6c082e; continue;
      case 0x6c082e:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c082e: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0831: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0835: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.4; // 6c0839: fmul qword ptr [0x968e00]
        pc = 0x6c086d; continue; // 6c083f: jmp 0x6c086d
      case 0x6c0841:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0841: test al, 0x20
        if (R.zf) { pc = 0x6c0858; continue; } // 6c0843: je 0x6c0858
        pc = 0x6c0845; continue;
      case 0x6c0845:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0845: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0848: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c084c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.15; // 6c0850: fmul qword ptr [0x968f20]
        pc = 0x6c086d; continue; // 6c0856: jmp 0x6c086d
      case 0x6c0858:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0858: test al, 0x40
        if (R.zf) { pc = 0x6c0876; continue; } // 6c085a: je 0x6c0876
        pc = 0x6c085c; continue;
      case 0x6c085c:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c085c: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c085f: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0863: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 6c0867: fmul qword ptr [0x967888]
        pc = 0x6c086d; continue;
      case 0x6c086d:
        R.ftol(); // 6c086d: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0872: add word ptr [esi + 0x35], ax
        pc = 0x6c0876; continue;
      case 0x6c0876:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0876: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c087c: dec ebx
        if (!R.zf) { pc = 0x6c07c9; continue; } // 6c087d: jne 0x6c07c9
        pc = 0x6c0883; continue;
      case 0x6c0883:
        R.edi = (R.pop()) | 0; // 6c0883: pop edi
        R.esi = (R.pop()) | 0; // 6c0884: pop esi
        R.ebx = (R.pop()) | 0; // 6c0885: pop ebx
        return R.ret(2); // 6c0886: ret 8
      default: throw new Error(`f_6c07a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
