// 0x6f55c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f44a0=0t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f55c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f55c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f55c0:
        R.push((R.ecx >>> 0)); // 6f55c0: push ecx
        R.push((R.esi >>> 0)); // 6f55c1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f55c2: mov esi, ecx
        R.call(0x6f44a0, { n: 0, thisEcx: true, calleeClean: false }); // 6f55c4: call 0x6f44a0
        R.push(0xb); // 6f55c9: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f55cb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f55d0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f55d3: test eax, eax
        if (!R.zf) { pc = 0x6f56bc; continue; } // 6f55d5: jne 0x6f56bc
        pc = 0x6f55db; continue;
      case 0x6f55db:
        R.eax = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f55db: movsx eax, byte ptr [esi + 0x100]
        R.edx = R.eax < 0 ? -1 : 0; // 6f55e2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f55e3: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f55e5: mov edx, dword ptr [esi + 0x6d]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f55e8: sar eax, 1
        R.edx = (((R.m.u8(((R.edx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f55ea: movsx edx, byte ptr [edx + 0x25]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xff) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f55ee: mov cl, byte ptr [esi + 0xff]
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 6f55f4: lea eax, [eax + edx + 0xa]
        R.edx = R.eax < 0 ? -1 : 0; // 6f55f8: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6f55f9: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f55fc: add eax, edx
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f55fe: movsx edx, cl
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6f5601: sar eax, 2
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f5604: cmp edx, eax
        if (R.cLE) { pc = 0x6f5610; continue; } // 6f5606: jle 0x6f5610
        pc = 0x6f5608; continue;
      case 0x6f5608:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f5608: dec cl
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f560a: mov byte ptr [esi + 0xff], cl
        pc = 0x6f5610; continue;
      case 0x6f5610:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f5610: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x59) | 0)); // 6f5613: fadd dword ptr [esi + 0x59]
        R.sub(R.m.u32(((R.esi + 0x59) | 0) >>> 0), 0x3f800000, 32); // 6f5616: cmp dword ptr [esi + 0x59], 0x3f800000
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f561d: fstp dword ptr [esi + 0x4d]
        if (!R.zf) { pc = 0x6f562b; continue; } // 6f5620: jne 0x6f562b
        pc = 0x6f5622; continue;
      case 0x6f5622:
        R.m.w32(((R.esi + 0x59) | 0) >>> 0, 0x0); // 6f5622: mov dword ptr [esi + 0x59], 0
        pc = 0x6f5637; continue; // 6f5629: jmp 0x6f5637
      case 0x6f562b:
        R.fpush(R.f32(((R.esi + 0x59) | 0))); // 6f562b: fld dword ptr [esi + 0x59]
        R.st[0] = R.st[0] * 0.5; // 6f562e: fmul qword ptr [0x968968]
        R.m.wf32(((R.esi + 0x59) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5634: fstp dword ptr [esi + 0x59]
        pc = 0x6f5637; continue;
      case 0x6f5637:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5637: mov al, byte ptr [esi + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 6f563a: cmp al, 0x32
        if (R.cBE) { pc = 0x6f567e; continue; } // 6f563c: jbe 0x6f567e
        pc = 0x6f563e; continue;
      case 0x6f563e:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f563e: and eax, 0xff
        R.eax = (R.sub((R.eax >>> 0), 0x32, 32)) | 0; // 6f5643: sub eax, 0x32
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6f5646: mov dword ptr [esp + 4], eax
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 6f564a: fild dword ptr [esp + 4]
        R.fpush(1.25); // 6f564e: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6f5654: call 0x945ff0
        R.st[0] = R.st[0] * 0.25; // 6f5659: fmul dword ptr [0x96d22c]
        R.fcom(R.st[0], 25.0); // 6f565f: fcom qword ptr [0x968890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5665: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f5667: test ah, 0x41
        if (!R.zf) { pc = 0x6f5674; continue; } // 6f566a: jne 0x6f5674
        pc = 0x6f566c; continue;
      case 0x6f566c:
        R.fpop(); // 6f566c: fstp st(0)
        R.fpush(25.0); // 6f566e: fld dword ptr [0x96af88]
        pc = 0x6f5674; continue;
      case 0x6f5674:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f5674: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] - R.st[1]; // 6f5677: fsub st(1)
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5679: fstp dword ptr [esi + 0x4d]
        R.fpop(); // 6f567c: fstp st(0)
        pc = 0x6f567e; continue;
      case 0x6f567e:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f567e: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f5681: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5687: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f5689: test ah, 1
        if (R.zf) { pc = 0x6f569a; continue; } // 6f568c: je 0x6f569a
        pc = 0x6f568e; continue;
      case 0x6f568e:
        R.fpush(1.0); // 6f568e: fld qword ptr [0x967890]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f5694: fstp dword ptr [esi + 0x4d]
        R.esi = (R.pop()) | 0; // 6f5697: pop esi
        R.ecx = (R.pop()) | 0; // 6f5698: pop ecx
        return R.ret(0); // 6f5699: ret 
      case 0x6f569a:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f569a: fld dword ptr [esi + 0x4d]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 6f569d: fcomp qword ptr [0x968910]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f56a3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f56a5: test ah, 0x41
        if (!R.zf) { pc = 0x6f56b6; continue; } // 6f56a8: jne 0x6f56b6
        pc = 0x6f56aa; continue;
      case 0x6f56aa:
        R.fpush(10000.0); // 6f56aa: fld qword ptr [0x968910]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f56b0: fstp dword ptr [esi + 0x4d]
        R.esi = (R.pop()) | 0; // 6f56b3: pop esi
        R.ecx = (R.pop()) | 0; // 6f56b4: pop ecx
        return R.ret(0); // 6f56b5: ret 
      case 0x6f56b6:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f56b6: fld dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); R.fpop(); // 6f56b9: fstp dword ptr [esi + 0x4d]
        pc = 0x6f56bc; continue;
      case 0x6f56bc:
        R.esi = (R.pop()) | 0; // 6f56bc: pop esi
        R.ecx = (R.pop()) | 0; // 6f56bd: pop ecx
        return R.ret(0); // 6f56be: ret 
      default: throw new Error(`f_6f55c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
