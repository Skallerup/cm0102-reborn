// 0x6c3950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c3950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c3950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c3950:
        R.push((R.ecx >>> 0)); // 6c3950: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c3951: movsx edx, byte ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 6c3956: push ebx
        R.push((R.ebp >>> 0)); // 6c3957: push ebp
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c3958: lea eax, [edx*8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c395f: mov ebp, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c3963: sub eax, edx
        R.push((R.esi >>> 0)); // 6c3965: push esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c3966: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c3969: sub eax, edx
        R.push((R.edi >>> 0)); // 6c396b: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c396c: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x459c4000); // 6c3970: mov dword ptr [esp + 0x10], 0x459c4000
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c3978: lea eax, [eax + eax*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c397b: xor bl, bl
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c397d: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c3984; continue;
      case 0x6c3984:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3984: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3987: test al, al
        if (R.cL) { pc = 0x6c39ce; continue; } // 6c3989: jl 0x6c39ce
        pc = 0x6c398b; continue;
      case 0x6c398b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c398b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c398d: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c3992: test al, 1
        if (!R.zf) { pc = 0x6c39ce; continue; } // 6c3994: jne 0x6c39ce
        pc = 0x6c3996; continue;
      case 0x6c3996:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3996: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c399a: test al, al
        if (!R.zf) { pc = 0x6c39a5; continue; } // 6c399c: jne 0x6c39a5
        pc = 0x6c399e; continue;
      case 0x6c399e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c399e: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c39a1: test al, al
        if (!R.zf) { pc = 0x6c39ce; continue; } // 6c39a3: jne 0x6c39ce
        pc = 0x6c39a5; continue;
      case 0x6c39a5:
        R.push((R.ebp >>> 0)); // 6c39a5: push ebp
        R.push((R.edi >>> 0)); // 6c39a6: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c39a7: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c39a9: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c39ae: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c39b4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c39b6: test ah, 0x40
        if (!R.zf) { pc = 0x6c39e7; continue; } // 6c39b9: jne 0x6c39e7
        pc = 0x6c39bb; continue;
      case 0x6c39bb:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c39bb: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c39bf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c39c1: test ah, 1
        if (R.zf) { pc = 0x6c39cc; continue; } // 6c39c4: je 0x6c39cc
        pc = 0x6c39c6; continue;
      case 0x6c39c6:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c39c6: fstp dword ptr [esp + 0x10]
        pc = 0x6c39ce; continue; // 6c39ca: jmp 0x6c39ce
      case 0x6c39cc:
        R.fpop(); // 6c39cc: fstp st(0)
        pc = 0x6c39ce; continue;
      case 0x6c39ce:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c39ce: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c39d0: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c39d6: cmp bl, 0x14
        if (R.cL) { pc = 0x6c3984; continue; } // 6c39d9: jl 0x6c3984
        pc = 0x6c39db; continue;
      case 0x6c39db:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6c39db: fld dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6c39df: pop edi
        R.esi = (R.pop()) | 0; // 6c39e0: pop esi
        R.ebp = (R.pop()) | 0; // 6c39e1: pop ebp
        R.ebx = (R.pop()) | 0; // 6c39e2: pop ebx
        R.ecx = (R.pop()) | 0; // 6c39e3: pop ecx
        return R.ret(4); // 6c39e4: ret 0x10
      case 0x6c39e7:
        R.edi = (R.pop()) | 0; // 6c39e7: pop edi
        R.esi = (R.pop()) | 0; // 6c39e8: pop esi
        R.fpop(); // 6c39e9: fstp st(0)
        R.fpush(0.0); // 6c39eb: fld dword ptr [0x968970]
        R.ebp = (R.pop()) | 0; // 6c39f1: pop ebp
        R.ebx = (R.pop()) | 0; // 6c39f2: pop ebx
        R.ecx = (R.pop()) | 0; // 6c39f3: pop ecx
        return R.ret(4); // 6c39f4: ret 0x10
      default: throw new Error(`f_6c3950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
