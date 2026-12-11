// 0x57c620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 57c1d0=0t, 57c710=0t, 6847c0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57c620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57c620;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57c620:
        R.eax = (0) | 0; // 57c620: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 57c626: push -1
        R.push(0x958828); // 57c628: push 0x958828
        R.push((R.eax >>> 0)); // 57c62d: push eax
        /* fs */ // 57c62e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 57c635: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 57c638: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 57c639: mov ebx, dword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 57c63d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57c63e: mov esi, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 57c640: test ebx, ebx
        if (!R.zf) { pc = 0x57c662; continue; } // 57c642: jne 0x57c662
        pc = 0x57c644; continue;
      case 0x57c644:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 57c644: mov eax, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 57c648: push ebx
        R.push((R.eax >>> 0)); // 57c649: push eax
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 57c64a: call 0x6847c0
        R.esi = (R.pop()) | 0; // 57c64f: pop esi
        R.ebx = (R.pop()) | 0; // 57c650: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57c651: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 57c655: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 57c65c: add esp, 0x1c
        return R.ret(2); // 57c65f: ret 8
      case 0x57c662:
        R.push((R.edi >>> 0)); // 57c662: push edi
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 57c663: mov edi, dword ptr [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57c667: xor ecx, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c669: mov ax, word ptr [edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x13e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c66c: mov cx, word ptr [esi + 0x13e]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57c673: movsx edx, ax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 57c676: cmp ecx, edx
        if (!R.zf) { pc = 0x57c69d; continue; } // 57c678: jne 0x57c69d
        pc = 0x57c67a; continue;
      case 0x57c67a:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57c67a: movsx edx, word ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c67e: mov ax, word ptr [edi + 2]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57c682: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x140) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c684: mov cx, word ptr [esi + 0x140]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 57c68b: and eax, 0xffff
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 57c690: add ecx, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 57c692: cmp ecx, eax
        if (!R.zf) { pc = 0x57c69d; continue; } // 57c694: jne 0x57c69d
        pc = 0x57c696; continue;
      case 0x57c696:
        R.ecx = ((R.esi >>> 0)) | 0; // 57c696: mov ecx, esi
        R.call(0x57c710, { n: 0, thisEcx: true, calleeClean: false }); // 57c698: call 0x57c710
        pc = 0x57c69d; continue;
      case 0x57c69d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c69d: mov ax, word ptr [esi + 0xb8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c6a4: mov cx, word ptr [esi + 0xb6]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 57c6ab: add ax, word ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 57c6af: push eax
        R.push((R.ecx >>> 0)); // 57c6b0: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 57c6b1: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 57c6b5: call 0x549ef0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 57c6ba: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 57c6bc: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57c6bf: mov dword ptr [esp + 0xc], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c6c3: mov cx, word ptr [esp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x16) | 0) >>> 0), 16); // 57c6c8: cmp cx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 57c6cd: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 57c6d5: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x57c6f3; continue; } // 57c6d9: jne 0x57c6f3
        pc = 0x57c6db; continue;
      case 0x57c6db:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 57c6db: cmp ax, word ptr [esp + 0x14]
        if (!R.zf) { pc = 0x57c6f3; continue; } // 57c6e0: jne 0x57c6f3
        pc = 0x57c6e2; continue;
      case 0x57c6e2:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 57c6e2: mov eax, dword ptr [esi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57c6e8: test eax, eax
        if (!R.zf) { pc = 0x57c6f3; continue; } // 57c6ea: jne 0x57c6f3
        pc = 0x57c6ec; continue;
      case 0x57c6ec:
        R.ecx = ((R.esi >>> 0)) | 0; // 57c6ec: mov ecx, esi
        R.call(0x57c1d0, { n: 0, thisEcx: true, calleeClean: false }); // 57c6ee: call 0x57c1d0
        pc = 0x57c6f3; continue;
      case 0x57c6f3:
        R.push((R.ebx >>> 0)); // 57c6f3: push ebx
        R.push((R.edi >>> 0)); // 57c6f4: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57c6f5: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 57c6f7: call 0x6847c0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 57c6fc: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 57c700: pop edi
        R.esi = (R.pop()) | 0; // 57c701: pop esi
        R.ebx = (R.pop()) | 0; // 57c702: pop ebx
        /* fs */ // 57c703: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 57c70a: add esp, 0x1c
        return R.ret(2); // 57c70d: ret 8
      default: throw new Error(`f_57c620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
