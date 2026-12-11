// 0x5c15e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c15e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c15e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c15e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5c15e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5c15e6: push ebx
        R.push((R.esi >>> 0)); // 5c15e7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c15e8: mov esi, ecx
        R.push(0x24); // 5c15ea: push 0x24
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x3); // 5c15ec: mov byte ptr [esi + 8], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5c15f0: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c15f5: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c15f7: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c15fa: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5c15fc: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5c1663; continue; } // 5c15ff: jne 0x5c1663
        pc = 0x5c1601; continue;
      case 0x5c1601:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5c1601: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5c1605: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5c160c: push eax
        R.push((R.ecx >>> 0)); // 5c160d: push ecx
        R.push((R.ebx >>> 0)); // 5c160e: push ebx
        R.push((R.ebx >>> 0)); // 5c160f: push ebx
        R.push(0x9cccf4); // 5c1610: push 0x9cccf4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c1615: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c161a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5c161d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5c1621: lea eax, [esp + 0x108]
        R.push(0x4f); // 5c1628: push 0x4f
        R.push((R.edx >>> 0)); // 5c162a: push edx
        R.push((R.eax >>> 0)); // 5c162b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c162c: call 0x90d130
        R.push((R.eax >>> 0)); // 5c1631: push eax
        R.push(0x9870e8); // 5c1632: push 0x9870e8
        R.push(0xae24d0); // 5c1637: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c163c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c1641: push ebx
        R.push(0xae24d0); // 5c1642: push 0xae24d0
        R.push(0x9870e0); // 5c1647: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c164c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c1651: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c1654: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 5c165a: pop esi
        R.ebx = (R.pop()) | 0; // 5c165b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5c165c: add esp, 0x200
        return R.ret(0); // 5c1662: ret 
      case 0x5c1663:
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5c1663: mov dl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c1665: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0x9); // 5c1667: mov byte ptr [eax], 9
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c166a: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 5c166d: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1e); // 5c1671: mov byte ptr [eax + 3], 0x1e
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c1675: mov byte ptr [eax + 4], dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c1678: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c167b: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x9); // 5c167e: mov byte ptr [eax + 6], 9
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5c1682: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c1685: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x3); // 5c1688: mov byte ptr [eax + 2], 3
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 5c168c: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 5c1690: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c1694: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c1697: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 5c169a: add eax, 0xc
        R.m.w8(((R.eax) | 0) >>> 0, 0x9); // 5c169d: mov byte ptr [eax], 9
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c16a0: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c16a3: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c16a6: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x8); // 5c16a9: mov byte ptr [eax + 4], 8
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c16ad: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c16b0: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0x9); // 5c16b3: mov byte ptr [eax + 0x12], 9
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 5c16b7: add eax, 0x12
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c16ba: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c16bd: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 5c16c0: mov byte ptr [eax + 3], 0x14
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 5c16c4: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c16c8: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c16cb: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 5c16ce: add eax, 0x18
        R.m.w8(((R.eax) | 0) >>> 0, 0x9); // 5c16d1: mov byte ptr [eax], 9
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5c16d4: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5c16d8: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x15); // 5c16dc: mov byte ptr [eax + 3], 0x15
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 5c16e0: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c16e4: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c16e7: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c16ea: mov byte ptr [eax + 0x22], bl
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 5c16ed: add eax, 0x1e
        R.esi = (R.pop()) | 0; // 5c16f0: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c16f1: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x9); // 5c16f4: mov byte ptr [eax], 9
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5c16f7: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c16fb: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xa); // 5c16fe: mov byte ptr [eax + 3], 0xa
        R.ebx = (R.pop()) | 0; // 5c1702: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5c1703: add esp, 0x200
        return R.ret(0); // 5c1709: ret 
      default: throw new Error(`f_5c15e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
