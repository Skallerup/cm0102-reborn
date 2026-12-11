// 0x40f3d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40f3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40f3d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40f3d0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 40f3d0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 40f3d6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40f3d7: mov esi, ecx
        R.push(0xec); // 40f3d9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 40f3de: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40f3e4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40f3e9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 40f3ec: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40f3f2: test eax, eax
        if (!R.zf) { pc = 0x40f463; continue; } // 40f3f4: jne 0x40f463
        pc = 0x40f3f6; continue;
      case 0x40f3f6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 40f3f6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 40f3fa: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 40f401: push eax
        R.push((R.ecx >>> 0)); // 40f402: push ecx
        R.push(0x0); // 40f403: push 0
        R.push(0x0); // 40f405: push 0
        R.push(0x987ba0); // 40f407: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40f40c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40f411: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 40f414: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 40f418: lea eax, [esp + 0x108]
        R.push(0x1e4); // 40f41f: push 0x1e4
        R.push((R.edx >>> 0)); // 40f424: push edx
        R.push((R.eax >>> 0)); // 40f425: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40f426: call 0x90d130
        R.push((R.eax >>> 0)); // 40f42b: push eax
        R.push(0x9870e8); // 40f42c: push 0x9870e8
        R.push(0xae24d0); // 40f431: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40f436: call 0x944c9f
        R.push(0x0); // 40f43b: push 0
        R.push(0xae24d0); // 40f43d: push 0xae24d0
        R.push(0x9870e0); // 40f442: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40f447: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40f44c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 40f44f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40f459: xor eax, eax
        R.esi = (R.pop()) | 0; // 40f45b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 40f45c: add esp, 0x204
        return R.ret(0); // 40f462: ret 
      case 0x40f463:
        R.push((R.ebx >>> 0)); // 40f463: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 40f464: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 40f466: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f46b: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x40f49e; continue; } // 40f46f: jle 0x40f49e
        pc = 0x40f471; continue;
      case 0x40f471:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40f471: mov edx, dword ptr [esi + 0xee]
        R.push(0x0); // 40f477: push 0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 40f479: movsx ecx, bl
        R.push(0x0); // 40f47c: push 0
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 40f47e: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 40f481: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 40f485: push eax
        R.push((R.ecx >>> 0)); // 40f486: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 40f487: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 40f489: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 40f48e: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 40f490: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 40f494: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f498: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x40f471; continue; } // 40f49c: jl 0x40f471
        pc = 0x40f49e; continue;
      case 0x40f49e:
        R.ecx = ((R.esi >>> 0)) | 0; // 40f49e: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 40f4a0: call 0x684230
        R.ebx = (R.pop()) | 0; // 40f4a5: pop ebx
        R.eax = (0x1) | 0; // 40f4a6: mov eax, 1
        R.esi = (R.pop()) | 0; // 40f4ab: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 40f4ac: add esp, 0x204
        return R.ret(0); // 40f4b2: ret 
      default: throw new Error(`f_40f3d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
