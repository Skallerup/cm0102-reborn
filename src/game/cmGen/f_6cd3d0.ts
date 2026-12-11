// 0x6cd3d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 70dfd0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd3d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd3d0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6cd3d0: sub esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6cd3d3: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6cd3d7: push ebx
        R.push((R.ebp >>> 0)); // 6cd3d8: push ebp
        R.push((R.esi >>> 0)); // 6cd3d9: push esi
        R.push((R.edi >>> 0)); // 6cd3da: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6cd3db: mov dword ptr [esp + 0x14], ecx
        R.edi = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd3df: movsx edi, byte ptr [esp + 0x1c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6cd3e4: xor ebp, ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6cd3e6: mov byte ptr [esp + 0x13], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd3eb: mov cl, byte ptr [edi + eax + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd3ef: test cl, cl
        if (R.cLE) { pc = 0x6cd44d; continue; } // 6cd3f1: jle 0x6cd44d
        pc = 0x6cd3f3; continue;
      case 0x6cd3f3:
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6cd3f3: lea ecx, [edi + edi*4]
        R.edx = (((R.edi + R.ecx * 2) | 0)) | 0; // 6cd3f6: lea edx, [edi + ecx*2]
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 6cd3f9: lea ebx, [eax + edx*4]
        pc = 0x6cd3fc; continue;
      case 0x6cd3fc:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6cd3fc: mov esi, dword ptr [ebx]
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6cd3fe: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6cd440; continue; } // 6cd402: jg 0x6cd440
        pc = 0x6cd404; continue;
      case 0x6cd404:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd404: mov cl, byte ptr [esi + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd407: test cl, cl
        if (R.cL) { pc = 0x6cd440; continue; } // 6cd409: jl 0x6cd440
        pc = 0x6cd40b; continue;
      case 0x6cd40b:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x2, 8); // 6cd40b: cmp byte ptr [esp + 0x2c], 2
        if (!R.zf) { pc = 0x6cd418; continue; } // 6cd410: jne 0x6cd418
        pc = 0x6cd412; continue;
      case 0x6cd412:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 6cd412: inc byte ptr [esp + 0x13]
        pc = 0x6cd440; continue; // 6cd416: jmp 0x6cd440
      case 0x6cd418:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6cd418: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cd41c: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cd420: mov edx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 6cd424: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cd425: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6cd429: push ecx
        R.push((R.edx >>> 0)); // 6cd42a: push edx
        R.push((R.eax >>> 0)); // 6cd42b: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6cd42c: mov ecx, esi
        R.call(0x70dfd0, { n: 4, thisEcx: true, calleeClean: true }); // 6cd42e: call 0x70dfd0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd433: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cd436: dec eax
        if (R.zf) { pc = 0x6cd471; continue; } // 6cd437: je 0x6cd471
        pc = 0x6cd439; continue;
      case 0x6cd439:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cd439: dec eax
        if (R.zf) { pc = 0x6cd45b; continue; } // 6cd43a: je 0x6cd45b
        pc = 0x6cd43c; continue;
      case 0x6cd43c:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cd43c: mov eax, dword ptr [esp + 0x20]
        pc = 0x6cd440; continue;
      case 0x6cd440:
        R.ecx = (((R.m.u8(((R.edi + R.eax + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd440: movsx ecx, byte ptr [edi + eax + 0x58]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6cd445: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6cd446: add ebx, 4
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 6cd449: cmp ebp, ecx
        if (R.cL) { pc = 0x6cd3fc; continue; } // 6cd44b: jl 0x6cd3fc
        pc = 0x6cd44d; continue;
      case 0x6cd44d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd44d: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6cd451: pop edi
        R.esi = (R.pop()) | 0; // 6cd452: pop esi
        R.ebp = (R.pop()) | 0; // 6cd453: pop ebp
        R.ebx = (R.pop()) | 0; // 6cd454: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd455: add esp, 8
        return R.ret(7); // 6cd458: ret 0x1c
      case 0x6cd45b:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cd45b: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 6cd45f: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6cd460: mov al, 2
        R.m.w32(((R.edx + 0xf5ae) | 0) >>> 0, (R.esi >>> 0)); // 6cd462: mov dword ptr [edx + 0xf5ae], esi
        R.esi = (R.pop()) | 0; // 6cd468: pop esi
        R.ebp = (R.pop()) | 0; // 6cd469: pop ebp
        R.ebx = (R.pop()) | 0; // 6cd46a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd46b: add esp, 8
        return R.ret(7); // 6cd46e: ret 0x1c
      case 0x6cd471:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd471: mov al, byte ptr [esi + 0x12]
        R.edi = (R.pop()) | 0; // 6cd474: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cd475: inc al
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd477: mov byte ptr [esi + 0x12], al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6cd47a: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0xf5ae) | 0) >>> 0, (R.esi >>> 0)); // 6cd47e: mov dword ptr [eax + 0xf5ae], esi
        R.esi = (R.pop()) | 0; // 6cd484: pop esi
        R.ebp = (R.pop()) | 0; // 6cd485: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd486: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cd488: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cd489: add esp, 8
        return R.ret(7); // 6cd48c: ret 0x1c
      default: throw new Error(`f_6cd3d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
