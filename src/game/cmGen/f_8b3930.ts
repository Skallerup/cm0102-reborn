// 0x8b3930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b3930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b3930;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b3930:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8b3930: mov edx, dword ptr [esp + 4]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3934: mov eax, dword ptr [0xae2364]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8b3939: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8b393f: push esi
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8b3940: mov esi, dword ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 8b3942: sub eax, esi
        R.esi = (R.pop()) | 0; // 8b3944: pop esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3945: dec eax
        if (R.sf) { pc = 0x8b397e; continue; } // 8b3946: js 0x8b397e
        pc = 0x8b3948; continue;
      case 0x8b3948:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b3948: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b397e; continue; } // 8b394b: jge 0x8b397e
        pc = 0x8b394d; continue;
      case 0x8b394d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b394d: mov dl, byte ptr [esp + 0x208]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8b3954: test dl, dl
        if (R.cL) { pc = 0x8b395d; continue; } // 8b3956: jl 0x8b395d
        pc = 0x8b3958; continue;
      case 0x8b3958:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 8b3958: cmp dl, 0xa
        if (R.cL) { pc = 0x8b395f; continue; } // 8b395b: jl 0x8b395f
        pc = 0x8b395d; continue;
      case 0x8b395d:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b395d: mov dl, 1
        pc = 0x8b395f; continue;
      case 0x8b395f:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b395f: movsx edx, dl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3962: lea eax, [eax + eax*4]
        R.edx = (((R.edx + R.eax * 2 + 0x7) | 0)) | 0; // 8b3965: lea edx, [edx + eax*2 + 7]
        R.eax = ((R.edx >>> 0)) | 0; // 8b3969: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b396b: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b396e: sub eax, edx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 8b3970: lea ecx, [ecx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3973: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3975: add esp, 0x200
        return R.ret(2); // 8b397b: ret 8
      case 0x8b397e:
        R.edx = (((R.esp) | 0)) | 0; // 8b397e: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 8b3982: lea eax, [esp + 0x100]
        R.push((R.edx >>> 0)); // 8b3989: push edx
        R.push((R.eax >>> 0)); // 8b398a: push eax
        R.push(0x0); // 8b398b: push 0
        R.push(0x0); // 8b398d: push 0
        R.push(0xa8ccd0); // 8b398f: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3994: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3999: add esp, 0x14
        R.ecx = (((R.esp) | 0)) | 0; // 8b399c: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 8b39a0: lea edx, [esp + 0x100]
        R.push(0x68f); // 8b39a7: push 0x68f
        R.push((R.ecx >>> 0)); // 8b39ac: push ecx
        R.push((R.edx >>> 0)); // 8b39ad: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b39ae: call 0x90d130
        R.push((R.eax >>> 0)); // 8b39b3: push eax
        R.push(0x9870e8); // 8b39b4: push 0x9870e8
        R.push(0xae24d0); // 8b39b9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b39be: call 0x944c9f
        R.push(0x0); // 8b39c3: push 0
        R.push(0xae24d0); // 8b39c5: push 0xae24d0
        R.push(0x9870e0); // 8b39ca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b39cf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b39d4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b39d7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b39e1: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b39e3: add esp, 0x200
        return R.ret(2); // 8b39e9: ret 8
      default: throw new Error(`f_8b3930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
