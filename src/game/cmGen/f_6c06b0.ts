// 0x6c06b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c06b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c06b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c06b0:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c06b0: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c06b5: push ebx
        R.push((R.esi >>> 0)); // 6c06b6: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c06b7: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c06be: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c06bf: sub eax, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c06c1: mov di, word ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c06c6: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c06c9: sub eax, edx
        R.ebx = (0x14) | 0; // 6c06cb: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c06d0: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c06d3: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c06da; continue;
      case 0x6c06da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c06da: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c06dd: test al, al
        if (R.cL) { pc = 0x6c0785; continue; } // 6c06df: jl 0x6c0785
        pc = 0x6c06e5; continue;
      case 0x6c06e5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c06e5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c06e7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c06ec: test al, 1
        if (!R.zf) { pc = 0x6c0785; continue; } // 6c06ee: jne 0x6c0785
        pc = 0x6c06f4; continue;
      case 0x6c06f4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c06f4: test al, 2
        if (R.zf) { pc = 0x6c070b; continue; } // 6c06f6: je 0x6c070b
        pc = 0x6c06f8; continue;
      case 0x6c06f8:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c06f8: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c06fb: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c06ff: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 6c0703: fmul qword ptr [0x968918]
        pc = 0x6c077c; continue; // 6c0709: jmp 0x6c077c
      case 0x6c070b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c070b: test al, 4
        if (R.zf) { pc = 0x6c0722; continue; } // 6c070d: je 0x6c0722
        pc = 0x6c070f; continue;
      case 0x6c070f:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c070f: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0712: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0716: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.15; // 6c071a: fmul qword ptr [0x968f20]
        pc = 0x6c077c; continue; // 6c0720: jmp 0x6c077c
      case 0x6c0722:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c0722: test al, 8
        if (R.zf) { pc = 0x6c0739; continue; } // 6c0724: je 0x6c0739
        pc = 0x6c0726; continue;
      case 0x6c0726:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0726: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0729: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c072d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.255; // 6c0731: fmul qword ptr [0x96d328]
        pc = 0x6c077c; continue; // 6c0737: jmp 0x6c077c
      case 0x6c0739:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c0739: test al, 0x10
        if (R.zf) { pc = 0x6c0750; continue; } // 6c073b: je 0x6c0750
        pc = 0x6c073d; continue;
      case 0x6c073d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c073d: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0740: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0744: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c0748: fmul qword ptr [0x969040]
        pc = 0x6c077c; continue; // 6c074e: jmp 0x6c077c
      case 0x6c0750:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0750: test al, 0x20
        if (R.zf) { pc = 0x6c0767; continue; } // 6c0752: je 0x6c0767
        pc = 0x6c0754; continue;
      case 0x6c0754:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0754: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0757: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c075b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.2; // 6c075f: fmul qword ptr [0x968978]
        pc = 0x6c077c; continue; // 6c0765: jmp 0x6c077c
      case 0x6c0767:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0767: test al, 0x40
        if (R.zf) { pc = 0x6c0785; continue; } // 6c0769: je 0x6c0785
        pc = 0x6c076b; continue;
      case 0x6c076b:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c076b: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c076e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0772: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.02; // 6c0776: fmul qword ptr [0x968f88]
        pc = 0x6c077c; continue;
      case 0x6c077c:
        R.ftol(); // 6c077c: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0781: add word ptr [esi + 0x35], ax
        pc = 0x6c0785; continue;
      case 0x6c0785:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0785: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c078b: dec ebx
        if (!R.zf) { pc = 0x6c06da; continue; } // 6c078c: jne 0x6c06da
        pc = 0x6c0792; continue;
      case 0x6c0792:
        R.edi = (R.pop()) | 0; // 6c0792: pop edi
        R.esi = (R.pop()) | 0; // 6c0793: pop esi
        R.ebx = (R.pop()) | 0; // 6c0794: pop ebx
        return R.ret(2); // 6c0795: ret 8
      default: throw new Error(`f_6c06b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
