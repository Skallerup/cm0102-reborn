// 0x449590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_4496a8_1u = [0x0, 0x1, 0x4, 0x4, 0x4, 0x0, 0x4, 0x1, 0x4, 0x4, 0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x0, 0x1, 0x4, 0x4, 0x2, 0x0, 0x1, 0x0, 0x1, 0x3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x53, 0x8b, 0x9c, 0x24, 0x14, 0x2, 0x0, 0x0, 0x55, 0x56, 0x57, 0x33, 0xff, 0x3b, 0xdf, 0x8b, 0xe9, 0x75, 0x30, 0x8d, 0x44, 0x24, 0x10, 0x8d, 0x8c, 0x24, 0x10, 0x1, 0x0, 0x0, 0x50, 0x51, 0x57, 0x57, 0x68, 0xa0, 0xb6, 0x98, 0x0, 0xe8, 0xfd, 0xb5, 0x4f, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x10, 0x8d, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0x68, 0x5f, 0x9, 0x0, 0x0, 0x52, 0x50, 0xeb, 0x4c, 0x8b, 0xcb, 0xe8, 0x20, 0x63, 0x6, 0x0, 0x68, 0xc, 0xba, 0x98, 0x0, 0x8b, 0xcb, 0xe8, 0x34, 0x4f, 0x6, 0x0, 0x8b, 0xb4, 0x24, 0x14, 0x2, 0x0, 0x0, 0x3b, 0xf7, 0x75, 0x6b, 0x8d, 0x8c, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x54, 0x24, 0x10, 0x51, 0x52, 0x57, 0x57, 0x68, 0xa0, 0xb6, 0x98, 0x0, 0xe8, 0xaf, 0xb5, 0x4f, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x84, 0x24, 0x10, 0x1, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x10, 0x68, 0x6b, 0x9, 0x0, 0x0, 0x50, 0x51, 0xe8, 0xc6, 0x39, 0x4c, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x25, 0xb5, 0x4f, 0x0, 0x57, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0x6, 0xeb, 0x19, 0x0, 0x83, 0xc4, 0x24, 0x89, 0x3d, 0x34, 0x7a, 0xb6, 0x0, 0x33, 0xc0, 0x5f, 0x5e, 0x5d, 0x5b, 0x81, 0xc4, 0x0, 0x2, 0x0, 0x0, 0xc2, 0x10, 0x0, 0x8a, 0x84, 0x24, 0x18, 0x2, 0x0];

export function f_449590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x449590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x449590:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 449590: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 449594: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44959a: test eax, eax
        if (!R.zf) { pc = 0x44960c; continue; } // 44959c: jne 0x44960c
        pc = 0x44959e; continue;
      case 0x44959e:
        R.eax = (((R.esp) | 0)) | 0; // 44959e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 4495a2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 4495a9: push eax
        R.push((R.ecx >>> 0)); // 4495aa: push ecx
        R.push(0x0); // 4495ab: push 0
        R.push(0x0); // 4495ad: push 0
        R.push(0x98b6a0); // 4495af: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4495b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4495b9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 4495bc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 4495c0: lea eax, [esp + 0x100]
        R.push(0x892); // 4495c7: push 0x892
        R.push((R.edx >>> 0)); // 4495cc: push edx
        R.push((R.eax >>> 0)); // 4495cd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4495ce: call 0x90d130
        R.push((R.eax >>> 0)); // 4495d3: push eax
        R.push(0x9870e8); // 4495d4: push 0x9870e8
        R.push(0xae24d0); // 4495d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4495de: call 0x944c9f
        R.push(0x0); // 4495e3: push 0
        R.push(0xae24d0); // 4495e5: push 0xae24d0
        R.push(0x9870e0); // 4495ea: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4495ef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4495f4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4495f7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 449601: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 449603: add esp, 0x200
        return R.ret(3); // 449609: ret 0xc
      case 0x44960c:
        R.ecx = (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) << 24 >> 24)) | 0; // 44960c: movsx ecx, byte ptr [esp + 0x204]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 449614: dec ecx
        R.sub((R.ecx >>> 0), 0x1f, 32); // 449615: cmp ecx, 0x1f
        if (!R.cBE) { pc = 0x449684; continue; } // 449618: ja 0x449684
        pc = 0x44961a; continue;
      case 0x44961a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 44961a: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4496a8_1u, 0x4496a8, 1, ((R.ecx + 0x4496a8) | 0))) & 0xff) << 0)) | 0; // 44961c: mov dl, byte ptr [ecx + 0x4496a8]
        pc = [0x449629, 0x44966c, 0x449641, 0x449657, 0x449684][R.edx >>> 0]; continue; // 449622: jmp dword ptr [edx*4 + 0x449694]
      case 0x449629:
        R.push((R.eax >>> 0)); // 449629: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 44962a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44962f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 449632: test eax, eax
        if (R.zf) { pc = 0x449684; continue; } // 449634: je 0x449684
        pc = 0x449636; continue;
      case 0x449636:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 449636: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 449638: add esp, 0x200
        return R.ret(3); // 44963e: ret 0xc
      case 0x449641:
        R.push((R.eax >>> 0)); // 449641: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 449642: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 449647: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44964a: test eax, eax
        if (!R.zf) { pc = 0x449684; continue; } // 44964c: jne 0x449684
        pc = 0x44964e; continue;
      case 0x44964e:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 44964e: add esp, 0x200
        return R.ret(3); // 449654: ret 0xc
      case 0x449657:
        R.sub(R.m.u8(((R.esp + 0x20c) | 0) >>> 0), 0x1, 8); // 449657: cmp byte ptr [esp + 0x20c], 1
        if (!R.zf) { pc = 0x44966c; continue; } // 44965f: jne 0x44966c
        pc = 0x449661; continue;
      case 0x449661:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 449661: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 449663: add esp, 0x200
        return R.ret(3); // 449669: ret 0xc
      case 0x44966c:
        R.push((R.eax >>> 0)); // 44966c: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 44966d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 449672: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 449675: test eax, eax
        if (R.zf) { pc = 0x449684; continue; } // 449677: je 0x449684
        pc = 0x449679; continue;
      case 0x449679:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 449679: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 44967b: add esp, 0x200
        return R.ret(3); // 449681: ret 0xc
      case 0x449684:
        R.eax = (0x1) | 0; // 449684: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 449689: add esp, 0x200
        return R.ret(3); // 44968f: ret 0xc
      default: throw new Error(`f_449590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
