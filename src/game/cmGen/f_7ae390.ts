// 0x7ae390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549f70=4tc, 54a110=0t, 806450=0t, 81b800=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ae390:
        R.push(0xffffffff); // 7ae390: push -1
        R.push(0x95f2ea); // 7ae392: push 0x95f2ea
        R.eax = (0) | 0; // 7ae397: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7ae39d: push eax
        /* fs */ // 7ae39e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 7ae3a5: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 7ae3a8: push ebx
        R.push((R.esi >>> 0)); // 7ae3a9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ae3aa: mov esi, ecx
        R.push((R.edi >>> 0)); // 7ae3ac: push edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7ae3ad: mov dword ptr [esp + 0xc], esi
        R.ecx = (((R.esi + 0x184) | 0)) | 0; // 7ae3b1: lea ecx, [esi + 0x184]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7ae3b7: call 0x54a110
        R.edi = (((R.esi + 0x1a5) | 0)) | 0; // 7ae3bc: lea edi, [esi + 0x1a5]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7ae3c2: xor ebx, ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 7ae3c4: mov ecx, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 7ae3c6: mov dword ptr [esp + 0x28], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7ae3ca: call 0x54a110
        R.ecx = (((R.esi + 0x1ad) | 0)) | 0; // 7ae3cf: lea ecx, [esi + 0x1ad]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 7ae3d5: mov byte ptr [esp + 0x28], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7ae3da: call 0x54a110
        R.ecx = (((R.esi + 0x1b6) | 0)) | 0; // 7ae3df: lea ecx, [esi + 0x1b6]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x2); // 7ae3e5: mov byte ptr [esp + 0x28], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7ae3ea: call 0x54a110
        R.ecx = (((R.esi + 0x1be) | 0)) | 0; // 7ae3ef: lea ecx, [esi + 0x1be]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x3); // 7ae3f5: mov byte ptr [esp + 0x28], 3
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7ae3fa: call 0x54a110
        R.ecx = (((R.esi + 0x1fa) | 0)) | 0; // 7ae3ff: lea ecx, [esi + 0x1fa]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x4); // 7ae405: mov byte ptr [esp + 0x28], 4
        R.call(0x806450, { n: 0, thisEcx: true, calleeClean: false }); // 7ae40a: call 0x806450
        R.ecx = (((R.esi + 0x293) | 0)) | 0; // 7ae40f: lea ecx, [esi + 0x293]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x5); // 7ae415: mov byte ptr [esp + 0x28], 5
        R.call(0x81b800, { n: 0, thisEcx: true, calleeClean: false }); // 7ae41a: call 0x81b800
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7ae41f: or eax, 0xffffffff
        R.m.w32(((R.esi + 0x5) | 0) >>> 0, 0x24a9e); // 7ae422: mov dword ptr [esi + 5], 0x24a9e
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7ae429: mov dword ptr [esi], eax
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ae42b: mov byte ptr [esi + 4], al
        R.m.w8(((R.esi + 0x9) | 0) >>> 0, 0x1); // 7ae42e: mov byte ptr [esi + 9], 1
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, 0x4); // 7ae432: mov byte ptr [esi + 0xa], 4
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ae436: mov byte ptr [esi + 0xb], bl
        R.m.w8(((R.esi + 0x70) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ae439: mov byte ptr [esi + 0x70], bl
        R.m.w8(((R.esi + 0x139) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ae43c: mov byte ptr [esi + 0x139], bl
        R.ecx = (R.m.u32(((0xdd7120) | 0) >>> 0)) | 0; // 7ae442: mov ecx, dword ptr [0xdd7120]
        R.push((R.eax >>> 0)); // 7ae448: push eax
        R.push(0x7b1); // 7ae449: push 0x7b1
        R.m.w32(((R.esi + 0x16c) | 0) >>> 0, (R.ecx >>> 0)); // 7ae44e: mov dword ptr [esi + 0x16c], ecx
        R.push(0x4); // 7ae454: push 4
        R.push(0x1b); // 7ae456: push 0x1b
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7ae458: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x6); // 7ae45c: mov byte ptr [esp + 0x38], 6
        R.m.w32(((R.esi + 0x180) | 0) >>> 0, (R.eax >>> 0)); // 7ae461: mov dword ptr [esi + 0x180], eax
        R.m.w32(((R.esi + 0x18c) | 0) >>> 0, (R.eax >>> 0)); // 7ae467: mov dword ptr [esi + 0x18c], eax
        R.m.w8(((R.esi + 0x194) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ae46d: mov byte ptr [esi + 0x194], al
        R.m.w32(((R.esi + 0x190) | 0) >>> 0, (R.eax >>> 0)); // 7ae473: mov dword ptr [esi + 0x190], eax
        R.m.w32(((R.esi + 0x195) | 0) >>> 0, (R.eax >>> 0)); // 7ae479: mov dword ptr [esi + 0x195], eax
        R.m.w32(((R.esi + 0x199) | 0) >>> 0, (R.ebx >>> 0)); // 7ae47f: mov dword ptr [esi + 0x199], ebx
        R.m.w32(((R.esi + 0x19d) | 0) >>> 0, (R.ebx >>> 0)); // 7ae485: mov dword ptr [esi + 0x19d], ebx
        R.m.w32(((R.esi + 0x1a1) | 0) >>> 0, (R.eax >>> 0)); // 7ae48b: mov dword ptr [esi + 0x1a1], eax
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7ae491: call 0x549f70
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7ae496: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 7ae49a: push eax
        R.push((R.edx >>> 0)); // 7ae49b: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 7ae49c: mov ecx, edi
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x7); // 7ae49e: mov byte ptr [esp + 0x30], 7
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7ae4a3: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ae4a8: mov ecx, dword ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x1b5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ae4ac: mov byte ptr [esi + 0x1b5], bl
        R.m.w32(((R.esi + 0x1ee) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4b2: mov dword ptr [esi + 0x1ee], ebx
        R.m.w32(((R.esi + 0x1f2) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4b8: mov dword ptr [esi + 0x1f2], ebx
        R.m.w32(((R.esi + 0x1f6) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4be: mov dword ptr [esi + 0x1f6], ebx
        R.m.w32(((R.esi + 0x2a4) | 0) >>> 0, 0x1); // 7ae4c4: mov dword ptr [esi + 0x2a4], 1
        R.m.w32(((R.esi + 0x2a8) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4ce: mov dword ptr [esi + 0x2a8], ebx
        R.m.w32(((R.esi + 0x2ac) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4d4: mov dword ptr [esi + 0x2ac], ebx
        R.m.w32(((R.esi + 0x170) | 0) >>> 0, (R.ebx >>> 0)); // 7ae4da: mov dword ptr [esi + 0x170], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 7ae4e0: mov eax, esi
        R.edi = (R.pop()) | 0; // 7ae4e2: pop edi
        R.esi = (R.pop()) | 0; // 7ae4e3: pop esi
        R.ebx = (R.pop()) | 0; // 7ae4e4: pop ebx
        /* fs */ // 7ae4e5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7ae4ec: add esp, 0x20
        return R.ret(0); // 7ae4ef: ret 
      default: throw new Error(`f_7ae390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
