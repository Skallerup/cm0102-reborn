// 0x7fc5e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7fef10=0t, 90ba90=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fc5e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fc5e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7fc5e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7fc5e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 7fc5e3: push ebx
        R.push((R.ebp >>> 0)); // 7fc5e4: push ebp
        R.push((R.esi >>> 0)); // 7fc5e5: push esi
        R.push((R.edi >>> 0)); // 7fc5e6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7fc5e7: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7fc5e9: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 7fc5eb: mov dword ptr [esp + 0x14], ebp
        R.eax = (((R.edi + 0x380a) | 0)) | 0; // 7fc5ef: lea eax, [edi + 0x380a]
        R.ebx = (((R.edi + 0x7e2) | 0)) | 0; // 7fc5f5: lea ebx, [edi + 0x7e2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7fc5fb: mov dword ptr [esp + 0x10], eax
        pc = 0x7fc5ff; continue;
      case 0x7fc5ff:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7fc5ff: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7fc603: xor esi, esi
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 7fc605: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x7fc65b; continue; } // 7fc608: jle 0x7fc65b
        pc = 0x7fc60a; continue;
      case 0x7fc60a:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 7fc60a: test si, si
        R.m.w16(((R.edi + 0x382a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 7fc60d: mov word ptr [edi + 0x382a], bp
        if (R.zf) { pc = 0x7fc63b; continue; } // 7fc614: je 0x7fc63b
        pc = 0x7fc616; continue;
      case 0x7fc616:
        R.edx = (((R.ebx + -0xe) | 0)) | 0; // 7fc616: lea edx, [ebx - 0xe]
        R.push(0x30); // 7fc619: push 0x30
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7fc61b: movsx eax, si
        R.push((R.edx >>> 0)); // 7fc61e: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7fc61f: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7fc623: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fc625: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7fc628: shl eax, 4
        R.ecx = (((R.eax + R.edi + 0x7d4) | 0)) | 0; // 7fc62b: lea ecx, [eax + edi + 0x7d4]
        R.push((R.ecx >>> 0)); // 7fc632: push ecx
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 7fc633: call 0x90ba90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7fc638: add esp, 0xc
        pc = 0x7fc63b; continue;
      case 0x7fc63b:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7fc63b: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fc63d: test eax, eax
        if (R.zf) { pc = 0x7fc64a; continue; } // 7fc63f: je 0x7fc64a
        pc = 0x7fc641; continue;
      case 0x7fc641:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7fc641: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7fc644: test eax, eax
        if (R.zf) { pc = 0x7fc64a; continue; } // 7fc646: je 0x7fc64a
        pc = 0x7fc648; continue;
      case 0x7fc648:
        R.callInd((R.eax >>> 0)); // 7fc648: call eax
        pc = 0x7fc64a; continue;
      case 0x7fc64a:
        R.ecx = ((R.edi >>> 0)) | 0; // 7fc64a: mov ecx, edi
        R.call(0x7fef10, { n: 0, thisEcx: true, calleeClean: false }); // 7fc64c: call 0x7fef10
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7fc651: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7fc655: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edx) | 0) >>> 0), 16); // 7fc656: cmp si, word ptr [edx]
        if (R.cL) { pc = 0x7fc60a; continue; } // 7fc659: jl 0x7fc60a
        pc = 0x7fc65b; continue;
      case 0x7fc65b:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7fc65b: mov esi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7fc65f: mov edx, dword ptr [esp + 0x14]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7fc663: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 7fc664: add esi, 2
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 7fc667: add edx, 0x10
        R.ebx = (R.add((R.ebx >>> 0), 0x300, 32)) | 0; // 7fc66a: add ebx, 0x300
        R.sub(((R.ebp >>> 0) & 0xffff), 0x10, 16); // 7fc670: cmp bp, 0x10
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7fc674: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7fc678: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x7fc5ff; continue; } // 7fc67c: jl 0x7fc5ff
        pc = 0x7fc67e; continue;
      case 0x7fc67e:
        R.edi = (R.pop()) | 0; // 7fc67e: pop edi
        R.esi = (R.pop()) | 0; // 7fc67f: pop esi
        R.ebp = (R.pop()) | 0; // 7fc680: pop ebp
        R.ebx = (R.pop()) | 0; // 7fc681: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7fc682: add esp, 8
        return R.ret(0); // 7fc685: ret 
      default: throw new Error(`f_7fc5e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
