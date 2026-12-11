// 0x85d8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85d8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85d8a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85d8a0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 85d8a0: sub esp, 0x10
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85d8a3: mov ecx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 85d8a7: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85d8a8: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 85d8ac: mov eax, dword ptr [ecx + 0x20]
        R.sub(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), 0xa0, 16); // 85d8af: cmp word ptr [ecx + 0x30], 0xa0
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 85d8b5: mov edx, dword ptr [eax + 0x53]
        R.eax = (((R.m.u8(((R.edx + 0x7e) | 0) >>> 0)) << 24 >> 24)) | 0; // 85d8b8: movsx eax, byte ptr [edx + 0x7e]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d8bc: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85d8c0: mov eax, dword ptr [esp + 0x1c]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 85d8c4: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 85d8c8: fstp qword ptr [esp + 0xc]
        R.fpush(R.f64(((R.eax + 0x2b) | 0))); // 85d8cc: fld qword ptr [eax + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x2b) | 0)); // 85d8cf: fsub qword ptr [esi + 0x2b]
        R.fpush(R.f64(((R.eax + 0x23) | 0))); // 85d8d2: fld qword ptr [eax + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x23) | 0)); // 85d8d5: fsub qword ptr [esi + 0x23]
        R.esi = (R.pop()) | 0; // 85d8d8: pop esi
        R.fpush(R.st[0]); // 85d8d9: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 85d8db: fmul st(1)
        R.fpush(R.st[2]); // 85d8dd: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 85d8df: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 85d8e1: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 85d8e3: fsqrt 
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 85d8e5: fstp qword ptr [esp]
        R.fpop(); // 85d8e9: fstp st(0)
        R.fpop(); // 85d8eb: fstp st(0)
        if (!R.zf) { pc = 0x85d903; continue; } // 85d8ed: jne 0x85d903
        pc = 0x85d8ef; continue;
      case 0x85d8ef:
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0x5, 8); // 85d8ef: cmp byte ptr [ecx + 0x3a], 5
        if (!R.zf) { pc = 0x85d903; continue; } // 85d8f3: jne 0x85d903
        pc = 0x85d8f5; continue;
      case 0x85d8f5:
        R.fpush(R.f64(((R.esp) | 0))); // 85d8f5: fld qword ptr [esp]
        R.st[0] = R.st[0] * 0.5; // 85d8f9: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 85d8ff: fstp qword ptr [esp]
        pc = 0x85d903; continue;
      case 0x85d903:
        R.fpush(R.f64(((R.esp) | 0))); // 85d903: fld qword ptr [esp]
        R.st[0] = R.st[0] * 0.13333333333333333; // 85d907: fmul qword ptr [0x96afe0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d90d: mov al, byte ptr [ecx + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85d910: test al, al
        R.st[0] = 1.0 - R.st[0]; // 85d912: fsubr qword ptr [0x967890]
        if (!R.zf) { pc = 0x85d91e; continue; } // 85d918: jne 0x85d91e
        pc = 0x85d91a; continue;
      case 0x85d91a:
        R.fpush(R.st[0]); // 85d91a: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 85d91c: fmulp st(1)
        pc = 0x85d91e; continue;
      case 0x85d91e:
        R.fpush(R.f64(((R.esp) | 0))); // 85d91e: fld qword ptr [esp]
        R.fcom(R.st[0], 0.0); R.fpop(); // 85d922: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d928: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85d92a: test ah, 0x41
        if (!R.zf) { pc = 0x85d952; continue; } // 85d92d: jne 0x85d952
        pc = 0x85d92f; continue;
      case 0x85d92f:
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 85d92f: fld qword ptr [esp + 8]
        R.fcom(R.st[0], 0.0); R.fpop(); // 85d933: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d939: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85d93b: test ah, 0x41
        if (!R.zf) { pc = 0x85d952; continue; } // 85d93e: jne 0x85d952
        pc = 0x85d940; continue;
      case 0x85d940:
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 85d940: fld qword ptr [esp + 8]
        R.st[0] = R.st[0] + 1.0; // 85d944: fadd qword ptr [0x967890]
        R.fpush(R.st[0]); // 85d94a: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 85d94c: fmul st(1)
        R.st[2] = R.st[2] / R.st[0]; R.fpop(); // 85d94e: fdivp st(2)
        R.fpop(); // 85d950: fstp st(0)
        pc = 0x85d952; continue;
      case 0x85d952:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 85d952: fld qword ptr [esp + 0x20]
        R.fcom(R.st[0], 14.0); R.fpop(); // 85d956: fcomp qword ptr [0x969558]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d95c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85d95e: test ah, 0x41
        if (!R.zf) { pc = 0x85d994; continue; } // 85d961: jne 0x85d994
        pc = 0x85d963; continue;
      case 0x85d963:
        R.fpush(20.0); // 85d963: fld qword ptr [0x968ea8]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x20) | 0)); // 85d969: fsub qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.15; // 85d96d: fmul qword ptr [0x968f20]
        R.st[0] = 1.0 - R.st[0]; // 85d973: fsubr qword ptr [0x967890]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 85d979: fstp qword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); // 85d97d: fcom qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d981: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d983: test ah, 1
        if (R.zf) { pc = 0x85d994; continue; } // 85d986: je 0x85d994
        pc = 0x85d988; continue;
      case 0x85d988:
        R.fpop(); // 85d988: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 85d98a: fld qword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85d98e: add esp, 0x10
        return R.ret(5); // 85d991: ret 0x14
      case 0x85d994:
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0xa, 8); // 85d994: cmp byte ptr [ecx + 0x3a], 0xa
        if (!R.zf) { pc = 0x85d9b5; continue; } // 85d998: jne 0x85d9b5
        pc = 0x85d99a; continue;
      case 0x85d99a:
        R.fcom(R.st[0], 0.2); // 85d99a: fcom qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d9a0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d9a2: test ah, 1
        if (R.zf) { pc = 0x85d9b5; continue; } // 85d9a5: je 0x85d9b5
        pc = 0x85d9a7; continue;
      case 0x85d9a7:
        R.fpop(); // 85d9a7: fstp st(0)
        R.fpush(0.2); // 85d9a9: fld qword ptr [0x968918]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85d9af: add esp, 0x10
        return R.ret(5); // 85d9b2: ret 0x14
      case 0x85d9b5:
        R.fcom(R.st[0], 0.05); // 85d9b5: fcom qword ptr [0x967888]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d9bb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d9bd: test ah, 1
        if (R.zf) { pc = 0x85d9d8; continue; } // 85d9c0: je 0x85d9d8
        pc = 0x85d9c2; continue;
      case 0x85d9c2:
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 85d9c2: mov ecx, dword ptr [ecx + 0x1c]
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.edx >>> 0), 32); // 85d9c5: cmp dword ptr [ecx + 0x53], edx
        if (!R.zf) { pc = 0x85d9d8; continue; } // 85d9c8: jne 0x85d9d8
        pc = 0x85d9ca; continue;
      case 0x85d9ca:
        R.fpop(); // 85d9ca: fstp st(0)
        R.fpush(0.05); // 85d9cc: fld qword ptr [0x967888]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85d9d2: add esp, 0x10
        return R.ret(5); // 85d9d5: ret 0x14
      case 0x85d9d8:
        R.fcom(R.st[0], 0.03); // 85d9d8: fcom qword ptr [0x96d2c8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d9de: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d9e0: test ah, 1
        if (R.zf) { pc = 0x85d9ed; continue; } // 85d9e3: je 0x85d9ed
        pc = 0x85d9e5; continue;
      case 0x85d9e5:
        R.fpop(); // 85d9e5: fstp st(0)
        R.fpush(0.03); // 85d9e7: fld qword ptr [0x96d2c8]
        pc = 0x85d9ed; continue;
      case 0x85d9ed:
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85d9ed: add esp, 0x10
        return R.ret(5); // 85d9f0: ret 0x14
      default: throw new Error(`f_85d8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
