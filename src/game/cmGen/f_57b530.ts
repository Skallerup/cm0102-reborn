// 0x57b530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=128t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57b530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57b530;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57b530:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57b530: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 57b536: push ebx
        R.push((R.esi >>> 0)); // 57b537: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57b538: mov esi, ecx
        R.push(0xec); // 57b53a: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 57b53f: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57b545: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57b54a: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57b54c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57b54f: cmp eax, ebx
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 57b551: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x57b5c2; continue; } // 57b557: jne 0x57b5c2
        pc = 0x57b559; continue;
      case 0x57b559:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57b559: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57b55d: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 57b564: push eax
        R.push((R.ecx >>> 0)); // 57b565: push ecx
        R.push((R.ebx >>> 0)); // 57b566: push ebx
        R.push((R.ebx >>> 0)); // 57b567: push ebx
        R.push(0x9c4638); // 57b568: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57b56d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57b572: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 57b575: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57b579: lea eax, [esp + 0x108]
        R.push(0x208); // 57b580: push 0x208
        R.push((R.edx >>> 0)); // 57b585: push edx
        R.push((R.eax >>> 0)); // 57b586: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57b587: call 0x90d130
        R.push((R.eax >>> 0)); // 57b58c: push eax
        R.push(0x9870e8); // 57b58d: push 0x9870e8
        R.push(0xae24d0); // 57b592: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57b597: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57b59c: push ebx
        R.push(0xae24d0); // 57b59d: push 0xae24d0
        R.push(0x9870e0); // 57b5a2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57b5a7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57b5ac: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57b5af: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57b5b5: xor eax, eax
        R.esi = (R.pop()) | 0; // 57b5b7: pop esi
        R.ebx = (R.pop()) | 0; // 57b5b8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57b5b9: add esp, 0x200
        return R.ret(1); // 57b5bf: ret 4
      case 0x57b5c2:
        R.push((R.ebp >>> 0)); // 57b5c2: push ebp
        R.push((R.edi >>> 0)); // 57b5c3: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57b5c4: xor edi, edi
        pc = 0x57b5c6; continue;
      case 0x57b5c6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x4, 16); // 57b5c6: cmp bx, 4
        if (!R.cL) { pc = 0x57b611; continue; } // 57b5ca: jge 0x57b611
        pc = 0x57b5cc; continue;
      case 0x57b5cc:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57b5cc: mov ecx, dword ptr [esp + 0x214]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57b5d3: movsx eax, di
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 57b5d6: lea edx, [ecx + eax*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57b5d9: mov cl, byte ptr [eax + edx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 57b5dd: add eax, edx
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 57b5df: cmp cl, 1
        if (!R.zf) { pc = 0x57b60a; continue; } // 57b5e2: jne 0x57b60a
        pc = 0x57b5e4; continue;
      case 0x57b5e4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57b5e4: mov eax, dword ptr [eax]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 57b5e6: mov ebp, dword ptr [0xae23b4]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 57b5ec: add ebp, eax
        R.push(0x0); // 57b5ee: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57b5f0: lea edx, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57b5f3: mov cl, bl
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57b5f5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57b5f8: add edx, eax
        R.push(0x0); // 57b5fa: push 0
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 57b5fc: inc ebx
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 57b5fd: lea eax, [ebp + edx*4]
        R.push((R.eax >>> 0)); // 57b601: push eax
        R.push((R.ecx >>> 0)); // 57b602: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 57b603: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 57b605: call 0x687430
        pc = 0x57b60a; continue;
      case 0x57b60a:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 57b60a: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x10, 16); // 57b60b: cmp di, 0x10
        if (R.cL) { pc = 0x57b5c6; continue; } // 57b60f: jl 0x57b5c6
        pc = 0x57b611; continue;
      case 0x57b611:
        R.ecx = ((R.esi >>> 0)) | 0; // 57b611: mov ecx, esi
        R.call(0x684230, { n: 128, thisEcx: true, calleeClean: false }); // 57b613: call 0x684230
        R.edi = (R.pop()) | 0; // 57b618: pop edi
        R.ebp = (R.pop()) | 0; // 57b619: pop ebp
        R.esi = (R.pop()) | 0; // 57b61a: pop esi
        R.eax = (0x1) | 0; // 57b61b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 57b620: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57b621: add esp, 0x200
        return R.ret(1); // 57b627: ret 4
      default: throw new Error(`f_57b530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
