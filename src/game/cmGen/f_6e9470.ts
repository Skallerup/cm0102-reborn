// 0x6e9470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e9470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e9470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e9470:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6e9470: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 6e9474: push esi
        R.push((R.edi >>> 0)); // 6e9475: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6e9476: mov edi, dword ptr [esp + 0x10]
        R.esi = ((R.ecx >>> 0)) | 0; // 6e947a: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e947c: test edi, edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 6e947e: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 6e9480: mov dword ptr [esi + 4], edi
        if (R.zf) { pc = 0x6e9534; continue; } // 6e9483: je 0x6e9534
        pc = 0x6e9489; continue;
      case 0x6e9489:
        R.push(0x15e); // 6e9489: push 0x15e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e948e: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e9493: movsx ecx, word ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9497: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e949a: cmp ecx, eax
        if (R.cLE) { pc = 0x6e94a9; continue; } // 6e949c: jle 0x6e94a9
        pc = 0x6e949e; continue;
      case 0x6e949e:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1e46); // 6e949e: mov word ptr [esi + 8], 0x1e46
        R.edi = (R.pop()) | 0; // 6e94a4: pop edi
        R.esi = (R.pop()) | 0; // 6e94a5: pop esi
        return R.ret(2); // 6e94a6: ret 8
      case 0x6e94a9:
        R.push(0x12c); // 6e94a9: push 0x12c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e94ae: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e94b3: movsx edx, word ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e94b7: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6e94ba: cmp edx, eax
        if (R.cLE) { pc = 0x6e94c9; continue; } // 6e94bc: jle 0x6e94c9
        pc = 0x6e94be; continue;
      case 0x6e94be:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1c52); // 6e94be: mov word ptr [esi + 8], 0x1c52
        R.edi = (R.pop()) | 0; // 6e94c4: pop edi
        R.esi = (R.pop()) | 0; // 6e94c5: pop esi
        return R.ret(2); // 6e94c6: ret 8
      case 0x6e94c9:
        R.push(0xfa); // 6e94c9: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e94ce: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e94d3: movsx ecx, word ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e94d7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e94da: cmp ecx, eax
        if (R.cLE) { pc = 0x6e94e9; continue; } // 6e94dc: jle 0x6e94e9
        pc = 0x6e94de; continue;
      case 0x6e94de:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1a5e); // 6e94de: mov word ptr [esi + 8], 0x1a5e
        R.edi = (R.pop()) | 0; // 6e94e4: pop edi
        R.esi = (R.pop()) | 0; // 6e94e5: pop esi
        return R.ret(2); // 6e94e6: ret 8
      case 0x6e94e9:
        R.push(0xc8); // 6e94e9: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e94ee: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e94f3: movsx edx, word ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e94f7: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6e94fa: cmp edx, eax
        if (R.cLE) { pc = 0x6e9509; continue; } // 6e94fc: jle 0x6e9509
        pc = 0x6e94fe; continue;
      case 0x6e94fe:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x186a); // 6e94fe: mov word ptr [esi + 8], 0x186a
        R.edi = (R.pop()) | 0; // 6e9504: pop edi
        R.esi = (R.pop()) | 0; // 6e9505: pop esi
        return R.ret(2); // 6e9506: ret 8
      case 0x6e9509:
        R.push(0x96); // 6e9509: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e950e: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e9513: movsx ecx, word ptr [edi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9517: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e951a: cmp ecx, eax
        if (R.cLE) { pc = 0x6e9529; continue; } // 6e951c: jle 0x6e9529
        pc = 0x6e951e; continue;
      case 0x6e951e:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1676); // 6e951e: mov word ptr [esi + 8], 0x1676
        R.edi = (R.pop()) | 0; // 6e9524: pop edi
        R.esi = (R.pop()) | 0; // 6e9525: pop esi
        return R.ret(2); // 6e9526: ret 8
      case 0x6e9529:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1482); // 6e9529: mov word ptr [esi + 8], 0x1482
        R.edi = (R.pop()) | 0; // 6e952f: pop edi
        R.esi = (R.pop()) | 0; // 6e9530: pop esi
        return R.ret(2); // 6e9531: ret 8
      case 0x6e9534:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1388); // 6e9534: mov word ptr [esi + 8], 0x1388
        R.edi = (R.pop()) | 0; // 6e953a: pop edi
        R.esi = (R.pop()) | 0; // 6e953b: pop esi
        return R.ret(2); // 6e953c: ret 8
      default: throw new Error(`f_6e9470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
