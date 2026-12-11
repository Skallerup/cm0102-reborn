// 0x7c47b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c47b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c47b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c47b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c47b0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7c47b4: sub esp, 0x204
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c47ba: test eax, eax
        if (!R.zf) { pc = 0x7c47f0; continue; } // 7c47bc: jne 0x7c47f0
        pc = 0x7c47be; continue;
      case 0x7c47be:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7c47be: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c47c2: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7c47c9: push eax
        R.push((R.ecx >>> 0)); // 7c47ca: push ecx
        R.push(0x0); // 7c47cb: push 0
        R.push(0x0); // 7c47cd: push 0
        R.push(0xa78310); // 7c47cf: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c47d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c47d9: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c47dc: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c47e0: lea eax, [esp + 0x104]
        R.push(0xcef); // 7c47e7: push 0xcef
        R.push((R.edx >>> 0)); // 7c47ec: push edx
        R.push((R.eax >>> 0)); // 7c47ed: push eax
        pc = 0x7c4841; continue; // 7c47ee: jmp 0x7c4841
      case 0x7c47f0:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c47f0: mov edx, dword ptr [eax]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 7c47f2: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c47f5: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c47f8: sub eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c47fa: mov edx, dword ptr [ecx + 0x30]
        R.ecx = (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c47fd: movsx ecx, byte ptr [esp + 0x20c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c4805: add eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c4807: dec ecx
        if (R.zf) { pc = 0x7c4898; continue; } // 7c4808: je 0x7c4898
        pc = 0x7c480e; continue;
      case 0x7c480e:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c480e: dec ecx
        if (R.zf) { pc = 0x7c4883; continue; } // 7c480f: je 0x7c4883
        pc = 0x7c4811; continue;
      case 0x7c4811:
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c4811: lea ecx, [esp + 0x104]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c4818: lea edx, [esp + 4]
        R.push((R.ecx >>> 0)); // 7c481c: push ecx
        R.push((R.edx >>> 0)); // 7c481d: push edx
        R.push(0x0); // 7c481e: push 0
        R.push(0x0); // 7c4820: push 0
        R.push(0xa78310); // 7c4822: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c4827: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c482c: add esp, 0x14
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c482f: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7c4836: lea ecx, [esp + 4]
        R.push(0xd07); // 7c483a: push 0xd07
        R.push((R.eax >>> 0)); // 7c483f: push eax
        R.push((R.ecx >>> 0)); // 7c4840: push ecx
        pc = 0x7c4841; continue;
      case 0x7c4841:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c4841: call 0x90d130
        R.push((R.eax >>> 0)); // 7c4846: push eax
        R.push(0x9870e8); // 7c4847: push 0x9870e8
        R.push(0xae24d0); // 7c484c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c4851: call 0x944c9f
        R.push(0x0); // 7c4856: push 0
        R.push(0xae24d0); // 7c4858: push 0xae24d0
        R.push(0x9870e0); // 7c485d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c4862: call 0x5e8290
        R.fpush(0.0); // 7c4867: fld dword ptr [0x968970]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c486d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c4870: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c487a: add esp, 0x204
        return R.ret(2); // 7c4880: ret 8
      case 0x7c4883:
        R.edx = (((R.m.u16(((R.eax + 0x22) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c4883: movsx edx, word ptr [eax + 0x22]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c4887: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c488b: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c488f: add esp, 0x204
        return R.ret(2); // 7c4895: ret 8
      case 0x7c4898:
        R.eax = (((R.m.u16(((R.eax + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c4898: movsx eax, word ptr [eax + 0x20]
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 7c489c: mov dword ptr [esp], eax
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c48a0: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c48a4: add esp, 0x204
        return R.ret(2); // 7c48aa: ret 8
      default: throw new Error(`f_7c47b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
